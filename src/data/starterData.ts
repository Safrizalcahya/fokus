import {
  addDaysIso,
  ChecklistCategoryType,
  PracticeLinkType,
  PriorityType,
  StudyModeType,
  TimeSlotType,
  TrackType,
  UniversityStatusType,
} from '../types/models';

export interface ScheduleTemplate {
  title: string;
  track: TrackType;
  dayOfWeek: number;
  timeSlot: TimeSlotType;
  durationMinutes: number;
  priority: PriorityType;
  notes: string;
  practiceTrack: PracticeLinkType;
}

export interface UniversityTemplate {
  name: string;
  program: string;
  country: string;
  intake: string;
  ieltsRequired: number;
  deadline: string;
  status: UniversityStatusType;
  notes: string;
}

export interface ChecklistTemplate {
  category: ChecklistCategoryType;
  title: string;
  description: string;
  dueDate: string;
}

export function defaultProfileDates() {
  return {
    ieltsTargetDate: addDaysIso(24),
    lpdpTargetDate: addDaysIso(38),
    loaTargetDate: addDaysIso(32),
    cpnsTargetDate: addDaysIso(75),
  };
}

export function buildRecommendedSchedule(mode: StudyModeType): ScheduleTemplate[] {
  const scale = mode === 'santai' ? 0.7 : mode === 'sprint' ? 1.25 : 1;
  const dur = (mins: number) => Math.max(15, Math.round((mins * scale) / 5) * 5);

  const base: ScheduleTemplate[] = [
    // SENIN — Kunci IELTS Reading + Cross-training Kuantitatif
    {
      title: 'IELTS Reading: True/False/Not Given & Skimming',
      track: 'ielts',
      dayOfWeek: 1,
      timeSlot: 'pagi',
      durationMinutes: dur(50),
      priority: 'p0',
      notes: 'Pahami teknik scanning kata kunci dan parafrasa. Catat 10 kosakata akademik baru.',
      practiceTrack: 'ielts',
    },
    {
      title: 'Cross-Training: TIU Numerik & TBS Kuantitatif',
      track: 'lpdp',
      dayOfWeek: 1,
      timeSlot: 'siang',
      durationMinutes: dur(45),
      priority: 'p1',
      notes: 'Satu sesi melatih dua tes sekaligus: pecahan, rasio, persentase, dan deret angka.',
      practiceTrack: 'tbs',
    },
    {
      title: 'Riset & Daftar Jadwal Tes IELTS Resmi (Booking)',
      track: 'loa',
      dayOfWeek: 1,
      timeSlot: 'malam',
      durationMinutes: dur(30),
      priority: 'p0',
      notes: 'Kunci tanggal tes minimal 10–14 hari sebelum batas pendaftaran LPDP Batch 1.',
      practiceTrack: 'none',
    },

    // SELASA — IELTS Writing + Berkas LPDP + TWK
    {
      title: 'IELTS Writing Task 2: Struktur Paragraf & Kohesi',
      track: 'ielts',
      dayOfWeek: 2,
      timeSlot: 'pagi',
      durationMinutes: dur(55),
      priority: 'p0',
      notes: 'Tulis minimal 250 kata dengan timer 40 menit, lalu cek rubrik penilaian mandiri.',
      practiceTrack: 'writing',
    },
    {
      title: 'Rapikan Berkas LPDP: KTP, Ijazah, Transkrip & SK',
      track: 'lpdp',
      dayOfWeek: 2,
      timeSlot: 'siang',
      durationMinutes: dur(40),
      priority: 'p1',
      notes: 'Scan PDF jernih sesuai batas ukuran file resmi LPDP agar tidak kejar tayang.',
      practiceTrack: 'none',
    },
    {
      title: 'Drill CPNS TWK: Pilar Negara & Integritas',
      track: 'cpns',
      dayOfWeek: 2,
      timeSlot: 'malam',
      durationMinutes: dur(30),
      priority: 'p2',
      notes: 'Fokus pada soal studi kasus HOTS, bukan sekadar hafalan pasal.',
      practiceTrack: 'cpns',
    },

    // RABU — IELTS Academic Language + Kampus LoA + TKP
    {
      title: 'IELTS Listening Trap & Academic Paraphrasing',
      track: 'ielts',
      dayOfWeek: 3,
      timeSlot: 'pagi',
      durationMinutes: dur(45),
      priority: 'p0',
      notes: 'Latih kepekaan terhadap distractor, sinonim akademik, dan ketepatan grammar.',
      practiceTrack: 'ielts',
    },
    {
      title: 'Susun Draft Esai Komitmen & Rencana Studi LPDP',
      track: 'lpdp',
      dayOfWeek: 3,
      timeSlot: 'siang',
      durationMinutes: dur(50),
      priority: 'p1',
      notes: 'Gunakan alur: Masalah Indonesia → Gap Diri → Studi → Dampak Nyata.',
      practiceTrack: 'writing',
    },
    {
      title: 'Drill CPNS TKP: Pelayanan Publik & Profesionalisme',
      track: 'cpns',
      dayOfWeek: 3,
      timeSlot: 'malam',
      durationMinutes: dur(25),
      priority: 'p2',
      notes: 'Latih intuisi memilih opsi skor 5 (solutif, proaktif, sesuai prosedur).',
      practiceTrack: 'cpns',
    },

    // KAMIS — Follow-up LoA + Cross-training Penalaran Verbal
    {
      title: 'Follow-up & Submit Aplikasi LoA Kampus Target',
      track: 'loa',
      dayOfWeek: 4,
      timeSlot: 'pagi',
      durationMinutes: dur(50),
      priority: 'p0',
      notes: 'Cek syarat IELTS minimal & siapkan email konfirmasi ke admissions officer.',
      practiceTrack: 'none',
    },
    {
      title: 'Cross-Training: Silogisme & Penalaran Verbal (TIU/TBS)',
      track: 'cpns',
      dayOfWeek: 4,
      timeSlot: 'siang',
      durationMinutes: dur(45),
      priority: 'p1',
      notes: 'Targetkan waktu < 45 detik per soal logika dan analogi.',
      practiceTrack: 'tbs',
    },
    {
      title: 'IELTS Speaking Part 2 (Rekam 2 Menit Mandiri)',
      track: 'ielts',
      dayOfWeek: 4,
      timeSlot: 'malam',
      durationMinutes: dur(30),
      priority: 'p0',
      notes: 'Rekam suara di ponsel, cek jeda filler (um/uh), variasi tenses, dan struktur ide.',
      practiceTrack: 'none',
    },

    // JUMAT — IELTS Writing Task 1 + Surat Rekomendasi LPDP + TWK
    {
      title: 'IELTS Writing Task 1: Ringkasan Tren & Komparasi Data',
      track: 'ielts',
      dayOfWeek: 5,
      timeSlot: 'pagi',
      durationMinutes: dur(45),
      priority: 'p0',
      notes: 'Wajib ada Overview yang jelas tanpa memasukkan opini pribadi. Minimal 150 kata.',
      practiceTrack: 'writing',
    },
    {
      title: 'Koordinasi Surat Rekomendasi Atasan / Dosen',
      track: 'lpdp',
      dayOfWeek: 5,
      timeSlot: 'siang',
      durationMinutes: dur(35),
      priority: 'p1',
      notes: 'Kirim poin pencapaian & draf panduan ke pemberi rekomendasi jauh hari.',
      practiceTrack: 'none',
    },
    {
      title: 'Drill CPNS TWK: Nasionalisme & Bela Negara',
      track: 'cpns',
      dayOfWeek: 5,
      timeSlot: 'malam',
      durationMinutes: dur(30),
      priority: 'p2',
      notes: 'Catat pola kesalahan yang sering terulang di riwayat latihan.',
      practiceTrack: 'cpns',
    },

    // SABTU — Simulasi Mini Terpadu
    {
      title: 'Simulasi Mini IELTS Reading & Evaluasi Kesalahan',
      track: 'ielts',
      dayOfWeek: 6,
      timeSlot: 'pagi',
      durationMinutes: dur(60),
      priority: 'p0',
      notes: 'Kerjakan dengan mode fokus penuh tanpa membuka kamus selama timer berjalan.',
      practiceTrack: 'ielts',
    },
    {
      title: 'Simulasi Mini SKD CPNS (TWK + TIU + TKP)',
      track: 'cpns',
      dayOfWeek: 6,
      timeSlot: 'siang',
      durationMinutes: dur(50),
      priority: 'p1',
      notes: 'Latih manajemen waktu agar tidak kehabisan detik di soal hitungan.',
      practiceTrack: 'cpns',
    },

    // MINGGU — Recovery & Review Ringan
    {
      title: 'Review Mingguan, Evaluasi Skor & Istirahat Terjadwal',
      track: 'lpdp',
      dayOfWeek: 7,
      timeSlot: 'pagi',
      durationMinutes: dur(35),
      priority: 'p1',
      notes: 'Tandai progres dokumen LoA/LPDP minggu ini dan istirahat cukup agar bebas burnout.',
      practiceTrack: 'none',
    },
  ];

  return base;
}

export function buildRecommendedUniversities(loaTargetDate: string): UniversityTemplate[] {
  return [
    {
      name: 'Contoh: Kampus Tujuan 1 (Sesuai List LPDP)',
      program: 'Master of Public Policy / Data Science',
      country: 'Belanda / Inggris',
      intake: 'September 2027',
      ieltsRequired: 6.5,
      deadline: loaTargetDate,
      status: 'riset',
      notes: 'Ganti dengan kampus tujuanmu di daftar resmi LPDP. Cek apakah bisa jalur tanpa GRE.',
    },
    {
      name: 'Contoh: Kampus Tujuan 2 (Cadangan Cepat LoA)',
      program: 'Master of Science (Related Field)',
      country: 'Australia / Eropa',
      intake: 'Semester 2 / Fall',
      ieltsRequired: 6.5,
      deadline: loaTargetDate,
      status: 'riset',
      notes: 'Pilih minimal 1 kampus dengan waktu proses LoA lebih cepat (2–4 minggu) sebagai jaring pengaman.',
    },
  ];
}

export function buildRecommendedChecklist(
  ieltsTargetDate: string,
  lpdpTargetDate: string
): ChecklistTemplate[] {
  return [
    // IELTS (P0)
    {
      category: 'ielts_prep',
      title: 'Tentukan & bayar jadwal tes IELTS resmi',
      description: 'Pilih komputer (CD-IELTS) agar hasil keluar cepat (3–5 hari kerja) sebelum penutupan LPDP.',
      dueDate: addDaysIso(5),
    },
    {
      category: 'ielts_prep',
      title: 'Capai skor simulasi Reading & Listening stabil',
      description: 'Targetkan akurasi minimal 70–75% secara konsisten pada latihan berwaktu.',
      dueDate: addDaysIso(14),
    },
    {
      category: 'ielts_prep',
      title: 'Siapkan 3 latihan Writing Task 2 dengan review rubrik',
      description: 'Pastikan struktur 4 paragraf, kohesi antar kalimat, dan panjang ≥ 250 kata.',
      dueDate: ieltsTargetDate,
    },

    // LPDP Berkas
    {
      category: 'lpdp_doc',
      title: 'Scan KTP, Ijazah & Transkrip Nilai Resmi',
      description: 'Gunakan format PDF tajam dan pastikan IPK serta nama sesuai dokumen identitas.',
      dueDate: addDaysIso(10),
    },
    {
      category: 'lpdp_doc',
      title: 'Unggah Sertifikat Bahasa Asing (IELTS / TOEFL iBT)',
      description: 'Pastikan masa berlaku sertifikat masih aktif (maksimal 2 tahun saat pendaftaran).',
      dueDate: lpdpTargetDate,
    },
    {
      category: 'lpdp_doc',
      title: 'Amankan Surat Rekomendasi Akademik / Tokoh / Atasan',
      description: 'Minta maksimal 1 bulan sebelumnya dan konfirmasi tanda tangan resmi/bermeterai sesuai ketentuan.',
      dueDate: addDaysIso(21),
    },
    {
      category: 'lpdp_doc',
      title: 'Siapkan LoA Unconditional (jika daftar jalur LoA)',
      description: 'Pastikan program studi dan waktu intake sesuai dengan ketentuan buku panduan LPDP.',
      dueDate: lpdpTargetDate,
    },

    // LPDP Esai & TBS
    {
      category: 'lpdp_essay',
      title: 'Finalisasi Esai Komitmen Kembali & Rencana Kontribusi',
      description: 'Hubungkan pengalaman nyata dengan kontribusi konkret di sektor prioritas nasional.',
      dueDate: addDaysIso(25),
    },
    {
      category: 'lpdp_essay',
      title: 'Latihan TBS LPDP (Verbal, Kuantitatif & Pemecahan Masalah)',
      description: 'Gunakan cross-training dengan materi TIU CPNS untuk menghemat waktu persiapan.',
      dueDate: addDaysIso(30),
    },

    // CPNS Admin & SKD
    {
      category: 'cpns_admin',
      title: 'Pantau formasi & syarat khusus instansi incaran',
      description: 'Catat syarat akreditasi, sertifikat pendukung, dan linieritas jurusan lebih awal.',
      dueDate: addDaysIso(35),
    },
    {
      category: 'cpns_admin',
      title: 'Amankan ambang batas simulasi SKD (TWK≥65, TIU≥80, TKP≥166)',
      description: 'Gunakan sesi latihan singkat 25–30 menit rutin agar performa tidak turun drastis.',
      dueDate: addDaysIso(50),
    },
  ];
}
