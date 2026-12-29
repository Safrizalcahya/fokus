import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi di server (Settings > Secrets).');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const VALID_MODES = new Set([
  'ielts_reading',
  'ielts_language',
  'cpns_twk',
  'cpns_tiu',
  'cpns_tkp',
  'tbs_lpdp',
]);

app.post('/api/generate-questions', async (req, res) => {
  try {
    const mode = String(req.body?.mode || '');
    const style = String(req.body?.style || 'terbaru').slice(0, 40);
    const topic = String(req.body?.topic || '').trim().slice(0, 140);
    const countRaw = Number(req.body?.count);
    const count = Number.isFinite(countRaw)
      ? Math.min(10, Math.max(3, Math.round(countRaw)))
      : 5;

    if (!VALID_MODES.has(mode)) {
      res.status(400).json({ error: 'Jenis paket soal tidak valid.' });
      return;
    }

    const ai = getGeminiClient();

    const styleDesc =
      style === '2024'
        ? 'mengikuti gaya soal, tingkat kesulitan, dan topik hangat ujian tahun 2024–2025'
        : style === 'hots'
        ? 'level HOTS/sulit berbasis studi kasus dan jebakan distractor tinggi'
        : style === 'dasar'
        ? 'level penguatan konsep inti dengan langkah pembahasan sangat jelas'
        : 'mengikuti kisi-kisi dan pola soal terbaru 2025–2026';

    let track: 'ielts' | 'cpns' | 'tbs' = 'cpns';
    let isTkp = false;
    let modeInstructions = '';

    if (mode === 'ielts_reading') {
      track = 'ielts';
      modeInstructions = `Buat ${count} soal IELTS Academic Reading dalam bahasa Inggris dengan 1 teks bacaan akademik realistis sepanjang 130–180 kata (taruh teks yang sama di field "passage" untuk semua soal), terdiri dari campuran TRUE/FALSE/NOT GIVEN (3 opsi: A TRUE, B FALSE, C NOT GIVEN) dan pilihan ganda inferensi/detail/kosakata (4 opsi A–D). Field "explanation" WAJIB dalam bahasa Indonesia yang jernih.`;
    } else if (mode === 'ielts_language') {
      track = 'ielts';
      modeInstructions = `Buat ${count} soal IELTS Academic Grammar, Paraphrasing, Collocations, dan Listening Self-Correction Traps dalam bahasa Inggris (4 opsi A–D). Field "explanation" WAJIB dalam bahasa Indonesia.`;
    } else if (mode === 'cpns_twk') {
      track = 'cpns';
      modeInstructions = `Buat ${count} soal SKD CPNS TWK (Nasionalisme, Integritas, Bela Negara, Pilar Negara Pancasila/UUD 1945/NKRI/Bhinneka Tunggal Ika, atau Bahasa Indonesia EYD V) berbasis studi kasus aktual (5 opsi A–E, tepat satu jawaban paling benar). Field "explanation" dalam bahasa Indonesia.`;
    } else if (mode === 'cpns_tiu') {
      track = 'cpns';
      modeInstructions = `Buat ${count} soal SKD CPNS TIU (Analogi, Silogisme, Deret Angka/Huruf, Perbandingan Kuantitatif/Berbalik Nilai, Aritmatika Sosial, atau Soal Cerita) dengan 5 opsi A–E. Pastikan perhitungan matematika benar 100% dan tuliskan langkah hitung jelas di "explanation".`;
    } else if (mode === 'cpns_tkp') {
      track = 'cpns';
      isTkp = true;
      modeInstructions = `Buat ${count} soal SKD CPNS TKP (Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, atau Anti-Radikalisme) dengan 5 opsi A–E. WAJIB beri field "tkpScore" unik bernilai 1, 2, 3, 4, dan 5 (masing-masing satu per soal, acak urutannya jangan selalu di A/E!). "correctIndex" harus indeks (0..4) dari opsi berskor 5. Field "explanation" jelaskan mengapa opsi berskor 5 paling tepat.`;
    } else {
      track = 'tbs';
      modeInstructions = `Buat ${count} soal TBS LPDP (campuran Penalaran Verbal, Penalaran Kuantitatif, Analisis Data/Persentase, dan Pemecahan Masalah Logis) dengan 5 opsi A–E. Pastikan perhitungan matematika dan logika 100% akurat dan dijelaskan langkah demi langkah di "explanation" dalam bahasa Indonesia.`;
    }

    const topicLine = topic
      ? `Fokus topik tambahan dari pengguna: "${topic}".`
      : 'Variasikan sub-topik secara merata sesuai kisi-kisi resmi.';

    const prompt = `${modeInstructions}
Tingkat dan pola: ${styleDesc}.
${topicLine}

Catatan penting:
- Soal harus ORISINAL (bukan salinan bocoran soal rahasia), akurat secara faktual dan matematis.
- Pastikan indeks "correctIndex" (0-based) benar-benar cocok dengan jawaban pada "explanation".
- Kembalikan JSON sesuai skema yang diberikan tanpa markdown tambahan.`;

    const optionProperties: Record<string, object> = {
      label: { type: 'string', description: 'Huruf opsi: A, B, C, D, atau E' },
      text: { type: 'string', description: 'Teks pilihan jawaban' },
    };
    const optionRequired = ['label', 'text'];

    if (isTkp) {
      optionProperties.tkpScore = {
        type: 'integer',
        description: 'Skor TKP unik antara 1 sampai 5',
      };
      optionRequired.push('tkpScore');
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'Anda adalah penyusun soal latihan profesional untuk IELTS Academic, SKD CPNS (BKN), dan TBS LPDP di Indonesia. Anda selalu memverifikasi ulang perhitungan matematika, logika silogisme, fakta UUD/Pancasila, dan konsistensi correctIndex sebelum menjawab.',
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Judul singkat paket soal' },
            subLabel: { type: 'string', description: 'Ringkasan cakupan subtopik' },
            questions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  subCategory: { type: 'string' },
                  passage: { type: 'string', description: 'Hanya diisi untuk IELTS Reading; kosongkan string jika tidak perlu' },
                  prompt: { type: 'string' },
                  options: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: optionProperties,
                      required: optionRequired,
                    },
                  },
                  correctIndex: { type: 'integer' },
                  explanation: { type: 'string' },
                },
                required: ['subCategory', 'prompt', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['title', 'subLabel', 'questions'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Respons model kosong. Silakan coba beberapa saat lagi.' });
      return;
    }

    const parsed = JSON.parse(raw) as {
      title: string;
      subLabel: string;
      questions: Array<{
        subCategory: string;
        passage?: string;
        prompt: string;
        options: Array<{ label: string; text: string; tkpScore?: number }>;
        correctIndex: number;
        explanation: string;
      }>;
    };

    if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
      res.status(502).json({ error: 'Format soal dari server tidak lengkap. Silakan coba ulang.' });
      return;
    }

    const stamp = Date.now();
    const sanitizedQuestions = parsed.questions.slice(0, 10).map((q, idx) => {
      const options = Array.isArray(q.options) && q.options.length >= 2 ? q.options : [];
      const maxIdx = Math.max(0, options.length - 1);
      let correctIndex = Number.isInteger(q.correctIndex)
        ? Math.min(maxIdx, Math.max(0, q.correctIndex))
        : 0;

      if (isTkp) {
        const idxFive = options.findIndex((o) => o.tkpScore === 5);
        if (idxFive >= 0) correctIndex = idxFive;
      }

      return {
        id: `gen-${stamp}-${idx}`,
        track,
        subCategory: String(q.subCategory || 'Latihan').slice(0, 80),
        passage: q.passage && q.passage.trim().length > 20 ? q.passage.trim() : undefined,
        prompt: String(q.prompt || ''),
        options: options.map((o, oi) => ({
          label: String(o.label || String.fromCharCode(65 + oi)),
          text: String(o.text || ''),
          ...(isTkp
            ? {
                tkpScore:
                  typeof o.tkpScore === 'number' && o.tkpScore >= 1 && o.tkpScore <= 5
                    ? Math.round(o.tkpScore)
                    : oi === correctIndex
                    ? 5
                    : Math.max(1, 4 - (oi % 4)),
              }
            : {}),
        })),
        correctIndex,
        isWeightedTkp: isTkp || undefined,
        explanation: String(q.explanation || 'Pelajari kembali konsep utama pada soal ini.'),
      };
    });

    res.json({
      id: `gen-pack-${stamp}`,
      track,
      title: String(parsed.title || 'Paket Latihan Baru').slice(0, 100),
      subLabel: String(parsed.subLabel || 'Soal Orisinal Berbasis Kisi-kisi').slice(0, 100),
      yearTag:
        style === '2024'
          ? 'Pola 2024–2025'
          : style === 'hots'
          ? 'HOTS / Studi Kasus'
          : style === 'dasar'
          ? 'Penguatan Konsep'
          : 'Pola Terbaru 2025–2026',
      recommendedMinutes: Math.max(5, Math.round(sanitizedQuestions.length * 1.5)),
      passingInfo:
        track === 'ielts'
          ? `Target Band 6.5–7.0: benar ≥ ${Math.ceil(sanitizedQuestions.length * 0.72)} dari ${sanitizedQuestions.length} soal`
          : isTkp
          ? `Sistem bobot 1–5 seperti CAT BKN (maks. ${sanitizedQuestions.length * 5})`
          : `Skor benar +5 per soal (target ≥ 75%)`,
      description: 'Paket soal segar yang baru saja dibuat sesuai pilihanmu lengkap dengan pembahasan.',
      questions: sanitizedQuestions,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal membuat paket soal baru.';
    console.error('generate-questions error:', message);
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('GEMINI_API_KEY')) {
      res.status(400).json({
        error: 'Kunci API belum aktif. Silakan cek pengaturan di menu Settings > Secrets.',
      });
      return;
    }
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      res.status(429).json({
        error: 'Kuota permintaan sedang penuh. Tunggu sebentar lalu coba lagi.',
      });
      return;
    }
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

void startServer();
