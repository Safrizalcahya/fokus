import { PracticeTrackType, WritingKindType } from '../types/models';

export interface QuizQuestion {
  id: string;
  track: PracticeTrackType;
  subCategory: string;
  passage?: string;
  prompt: string;
  options: { label: string; text: string; tkpScore?: number }[];
  correctIndex: number; // ignored for TKP where tkpScore 1..5 applies
  isWeightedTkp?: boolean;
  explanation: string;
}

export interface QuizPack {
  id: string;
  track: PracticeTrackType;
  title: string;
  subLabel: string;
  yearTag: string;
  recommendedMinutes: number;
  passingInfo: string;
  description: string;
  questions: QuizQuestion[];
}

export interface WritingPrompt {
  id: string;
  kind: WritingKindType;
  title: string;
  timeMinutes: number;
  minWords: number;
  instruction: string;
  keyData?: string[];
  tips: string[];
  rubric: string[];
}

const PASSAGE_URBAN_COOLING = `As Southeast Asian cities continue to expand rapidly, urban heat island effects have become an urgent public health concern. Temperatures in densely built metropolitan districts can exceed those of surrounding rural areas by as much as 4°C, largely because dark asphalt and concrete absorb and re-emit solar radiation throughout the evening. In response, several municipal governments have introduced "cool corridor" initiatives—combining high-albedo reflective road coatings with layered native tree canopies along pedestrian walkways. Preliminary pilot studies conducted over eighteen months indicate that shaded corridors lowered peak afternoon street-level temperatures by 1.8°C to 2.6°C and reduced electricity demand for air conditioning in adjacent low-rise buildings by roughly 9 percent. However, urban planners caution that reflective pavements alone cannot offset rising humidity or poor airflow caused by high-rise clustering, stressing that integrated ventilation zoning remains indispensable.`;

const PASSAGE_OPEN_SCIENCE = `Over the past decade, universities have increasingly adopted open-access publishing mandates in an effort to accelerate scientific discovery and broaden public accountability. By removing paywalls, research funded by taxpayers becomes immediately accessible to educators, clinicians, and policymakers in low- and middle-income regions. Nevertheless, critics observe that many prestigious journals have shifted costs from readers to authors through article processing charges (APCs), which can surpass USD 3,000 per paper. While institutional agreements sometimes waive these fees, independent scholars and smaller universities often struggle to bear the financial burden. Consequently, several regional consortia are now experimenting with "diamond open access" models—publicly subsidized journals that charge neither readers nor authors—though sustaining peer-review quality and long-term digital archiving without commercial revenue remains an active governance challenge.`;

const PASSAGE_MICROPLASTICS = `Microplastics—plastic fragments smaller than five millimetres—were initially viewed primarily as an oceanic pollution issue linked to degraded packaging. Recent atmospheric sampling, however, has documented airborne synthetic fibres settling across remote alpine glaciers and inland agricultural plains thousands of kilometres from coastal cities. Researchers note that domestic laundry wastewater and vehicle tyre abrasion constitute two major terrestrial sources that conventional filtration plants capture only partially. Once embedded in farm soils, high concentrations of microplastics appear to alter soil porosity and disrupt symbiotic root fungi, although definitive long-term crop yield projections remain inconclusive. Regulatory agencies in several economies have consequently pivoted from end-of-pipe cleanup campaigns toward upstream design standards, including biodegradable textile blends and compulsory microfibre traps in newly manufactured washing machines.`;

const PASSAGE_HYBRID_WORK = `Following the widespread adoption of remote working tools, economists have debated whether hybrid schedules raise or erode organisational productivity. A longitudinal field study tracking 1,600 technical staff across two years found that employees permitted to work from home two days per week reported higher job satisfaction and a 33 percent decline in voluntary turnover, while meeting the same output targets as peers working exclusively on-site. In contrast, surveys of newly hired graduates suggest that fully remote arrangements can slow informal mentoring and cross-team problem solving. Managers interviewed during the study emphasized that performance differences depended less on physical location than on whether teams established explicit documentation norms, predictable overlap hours, and structured feedback cycles.`;

export const QUIZ_PACKS: QuizPack[] = [
  // ==================== IELTS (3 PACKS / 24 QUESTIONS) ====================
  {
    id: 'ielts-reading-1',
    track: 'ielts',
    title: 'IELTS Reading Academic · Set 1',
    subLabel: 'True/False/Not Given & Inference',
    yearTag: 'Pola Terbaru 2025–2026',
    recommendedMinutes: 14,
    passingInfo: 'Target Band 6.5–7.0: benar ≥ 6 dari 8 soal',
    description:
      'Dua teks akademik (Urban Cooling & Open Science) dengan gaya soal T/F/NG, detail angka jebakan, inferensi, dan kosakata konteks.',
    questions: [
      {
        id: 'ir-1',
        track: 'ielts',
        subCategory: 'Reading · Urban Cooling',
        passage: PASSAGE_URBAN_COOLING,
        prompt:
          'Statement: Dark asphalt and concrete release trapped solar heat only during morning hours.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 1,
        explanation:
          'Teks menyatakan aspal gelap dan beton menyerap serta memancarkan kembali radiasi matahari "throughout the evening", bukan hanya pagi hari. Jadi FALSE.',
      },
      {
        id: 'ir-2',
        track: 'ielts',
        subCategory: 'Reading · Urban Cooling',
        passage: PASSAGE_URBAN_COOLING,
        prompt:
          'What was the reported reduction in air-conditioning electricity demand near pilot cool corridors?',
        options: [
          { label: 'A', text: 'Around 4 percent' },
          { label: 'B', text: 'Between 1.8 and 2.6 percent' },
          { label: 'C', text: 'Approximately 9 percent' },
          { label: 'D', text: 'More than 18 percent' },
        ],
        correctIndex: 2,
        explanation:
          '4°C adalah selisih suhu kota vs desa, 1.8–2.6°C adalah penurunan suhu jalan, dan 18 bulan durasi studi. Permintaan listrik AC turun "by roughly 9 percent".',
      },
      {
        id: 'ir-3',
        track: 'ielts',
        subCategory: 'Reading · Urban Cooling',
        passage: PASSAGE_URBAN_COOLING,
        prompt:
          'Statement: Reflective road coatings by themselves completely solve elevated urban humidity.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 1,
        explanation:
          'Teks menegaskan "reflective pavements alone cannot offset rising humidity or poor airflow", sehingga pernyataan tersebut bertentangan (FALSE).',
      },
      {
        id: 'ir-4',
        track: 'ielts',
        subCategory: 'Reading · Urban Cooling',
        passage: PASSAGE_URBAN_COOLING,
        prompt:
          'In the context of the passage, the word "indispensable" is closest in meaning to:',
        options: [
          { label: 'A', text: 'Optional' },
          { label: 'B', text: 'Essential' },
          { label: 'C', text: 'Expensive' },
          { label: 'D', text: 'Temporary' },
        ],
        correctIndex: 1,
        explanation:
          '"Indispensable" berarti sangat penting / mutlak diperlukan (essential).',
      },
      {
        id: 'ir-5',
        track: 'ielts',
        subCategory: 'Reading · Open Science',
        passage: PASSAGE_OPEN_SCIENCE,
        prompt:
          'Statement: Every independent researcher receives automatic APC waivers from major international publishers.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 1,
        explanation:
          'Teks menyebut perjanjian institusional "sometimes waive these fees", sementara peneliti independen "often struggle" menanggung biaya. Jadi FALSE.',
      },
      {
        id: 'ir-6',
        track: 'ielts',
        subCategory: 'Reading · Open Science',
        passage: PASSAGE_OPEN_SCIENCE,
        prompt:
          'What distinguishes "diamond open access" journals from author-pays open-access models?',
        options: [
          { label: 'A', text: 'They charge only readers outside the country.' },
          { label: 'B', text: 'They are subsidized publicly and charge neither readers nor authors.' },
          { label: 'C', text: 'They remove peer review entirely to save costs.' },
          { label: 'D', text: 'They only accept papers from European consortia.' },
        ],
        correctIndex: 1,
        explanation:
          'Jurnal diamond open access didefinisikan langsung sebagai jurnal bersubsidi publik yang "charge neither readers nor authors".',
      },
      {
        id: 'ir-7',
        track: 'ielts',
        subCategory: 'Reading · Open Science',
        passage: PASSAGE_OPEN_SCIENCE,
        prompt:
          'Statement: Most diamond open access journals have already achieved higher impact factors than commercial journals.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 2,
        explanation:
          'Teks tidak membandingkan impact factor jurnal diamond open access vs komersial, sehingga NOT GIVEN.',
      },
      {
        id: 'ir-8',
        track: 'ielts',
        subCategory: 'Reading · Open Science',
        passage: PASSAGE_OPEN_SCIENCE,
        prompt:
          'According to the final sentence, what remains a challenge for diamond open access models?',
        options: [
          { label: 'A', text: 'Persuading taxpayers to read academic papers' },
          { label: 'B', text: 'Eliminating institutional agreements' },
          { label: 'C', text: 'Maintaining peer-review quality and long-term digital archiving' },
          { label: 'D', text: 'Increasing article processing charges above USD 3,000' },
        ],
        correctIndex: 2,
        explanation:
          'Kalimat akhir menyebutkan tantangannya adalah "sustaining peer-review quality and long-term digital archiving without commercial revenue".',
      },
    ],
  },
  {
    id: 'ielts-reading-2',
    track: 'ielts',
    title: 'IELTS Reading Academic · Set 2',
    subLabel: 'YES/NO/NOT GIVEN, Paraphrase & Main Idea',
    yearTag: 'Pola 2024–2026',
    recommendedMinutes: 14,
    passingInfo: 'Target Band 6.5–7.0: benar ≥ 6 dari 8 soal',
    description:
      'Dua teks akademik (Microplastics & Hybrid Work) melatih identifikasi gagasan utama, sumber data, dan nuansa klaim hati-hati.',
    questions: [
      {
        id: 'ir2-1',
        track: 'ielts',
        subCategory: 'Reading · Microplastics',
        passage: PASSAGE_MICROPLASTICS,
        prompt:
          'Statement: Airborne synthetic fibres have only been detected in densely populated coastal cities.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 1,
        explanation:
          'Teks menyatakan serat sintetis di udara ditemukan "across remote alpine glaciers and inland agricultural plains thousands of kilometres from coastal cities". Jadi FALSE.',
      },
      {
        id: 'ir2-2',
        track: 'ielts',
        subCategory: 'Reading · Microplastics',
        passage: PASSAGE_MICROPLASTICS,
        prompt:
          'Which two land-based sources of microplastics are explicitly mentioned in the passage?',
        options: [
          { label: 'A', text: 'Fishing nets and offshore drilling' },
          { label: 'B', text: 'Domestic laundry wastewater and vehicle tyre abrasion' },
          { label: 'C', text: 'Glass recycling and railway steel' },
          { label: 'D', text: 'Biodegradable textiles and agricultural fertilizers' },
        ],
        correctIndex: 1,
        explanation:
          'Teks menyebut secara eksplisit: "domestic laundry wastewater and vehicle tyre abrasion constitute two major terrestrial sources".',
      },
      {
        id: 'ir2-3',
        track: 'ielts',
        subCategory: 'Reading · Microplastics',
        passage: PASSAGE_MICROPLASTICS,
        prompt:
          'What does the author imply about long-term crop yield forecasts caused by microplastics in soil?',
        options: [
          { label: 'A', text: 'Global wheat harvests will halve within five years.' },
          { label: 'B', text: 'They have not yet been definitively established.' },
          { label: 'C', text: 'Soil porosity always increases crop production.' },
          { label: 'D', text: 'Regulatory agencies banned all plastic research.' },
        ],
        correctIndex: 1,
        explanation:
          'Frasa "definitive long-term crop yield projections remain inconclusive" menunjukkan proyeksi jangka panjang belum pasti/belum final.',
      },
      {
        id: 'ir2-4',
        track: 'ielts',
        subCategory: 'Reading · Microplastics',
        passage: PASSAGE_MICROPLASTICS,
        prompt:
          'How has the regulatory focus shifted in several economies?',
        options: [
          { label: 'A', text: 'From prevention toward ocean cleanup only' },
          { label: 'B', text: 'From downstream cleanup toward upstream product design standards' },
          { label: 'C', text: 'From banning washing machines toward closing filtration plants' },
          { label: 'D', text: 'From public funding toward unregulated manufacturing' },
        ],
        correctIndex: 1,
        explanation:
          '"pivoted from end-of-pipe cleanup campaigns toward upstream design standards" → beralih dari pembersihan hilir ke standar desain produk di hulu.',
      },
      {
        id: 'ir2-5',
        track: 'ielts',
        subCategory: 'Reading · Hybrid Work',
        passage: PASSAGE_HYBRID_WORK,
        prompt:
          'In the two-year field study, what happened to voluntary staff turnover under the two-day hybrid model?',
        options: [
          { label: 'A', text: 'It rose by 33 percent.' },
          { label: 'B', text: 'It remained unchanged.' },
          { label: 'C', text: 'It fell by 33 percent.' },
          { label: 'D', text: 'It dropped to zero.' },
        ],
        correctIndex: 2,
        explanation:
          'Teks menyebutkan "a 33 percent decline in voluntary turnover" bagi pegawai yang bekerja dari rumah dua hari per minggu.',
      },
      {
        id: 'ir2-6',
        track: 'ielts',
        subCategory: 'Reading · Hybrid Work',
        passage: PASSAGE_HYBRID_WORK,
        prompt:
          'Statement: Fully remote onboarding proved more effective than in-person mentoring for new graduates in the surveys.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 1,
        explanation:
          'Sebaliknya, teks menyatakan "fully remote arrangements can slow informal mentoring and cross-team problem solving". Jadi FALSE.',
      },
      {
        id: 'ir2-7',
        track: 'ielts',
        subCategory: 'Reading · Hybrid Work',
        passage: PASSAGE_HYBRID_WORK,
        prompt:
          'According to the managers interviewed, what mattered MOST for team performance?',
        options: [
          { label: 'A', text: 'Mandating five days inside the office' },
          { label: 'B', text: 'Hiring only senior technical workers' },
          { label: 'C', text: 'Clear documentation, predictable overlap hours, and structured feedback' },
          { label: 'D', text: 'Eliminating video meetings entirely' },
        ],
        correctIndex: 2,
        explanation:
          'Kalimat terakhir menekankan kinerja bergantung pada "explicit documentation norms, predictable overlap hours, and structured feedback cycles", bukan semata lokasi fisik.',
      },
      {
        id: 'ir2-8',
        track: 'ielts',
        subCategory: 'Reading · Hybrid Work',
        passage: PASSAGE_HYBRID_WORK,
        prompt:
          'Statement: Companies offering hybrid schedules reported a 20 percent saving on office rent.',
        options: [
          { label: 'A', text: 'TRUE' },
          { label: 'B', text: 'FALSE' },
          { label: 'C', text: 'NOT GIVEN' },
        ],
        correctIndex: 2,
        explanation:
          'Teks sama sekali tidak membahas biaya sewa kantor atau penghematan 20 persen. Jadi NOT GIVEN.',
      },
    ],
  },
  {
    id: 'ielts-lang-1',
    track: 'ielts',
    title: 'IELTS Language, Grammar & Listening Traps',
    subLabel: 'Akurasi Kalimat Akademik & Jebakan Koreksi Diri',
    yearTag: 'Pola 2024–2026',
    recommendedMinutes: 10,
    passingInfo: 'Target Band 6.5+: benar ≥ 6 dari 8 soal',
    description:
      'Latih struktur kalimat kompleks, parafrasa Task 1/2, kolokasi akademik, serta jebakan audio Listening Part 1–3.',
    questions: [
      {
        id: 'il-1',
        track: 'ielts',
        subCategory: 'Grammar · Complex Sentence',
        prompt: 'Choose the most accurate academic sentence for IELTS Writing Task 2:',
        options: [
          { label: 'A', text: 'Although renewable energy is costly at first, but it reduces emissions long term.' },
          { label: 'B', text: 'Although renewable energy is costly at first, it reduces emissions over the long term.' },
          { label: 'C', text: 'Despite renewable energy is costly at first, it reduces emissions.' },
          { label: 'D', text: 'Even though the high cost of renewable energy, it reduces emissions.' },
        ],
        correctIndex: 1,
        explanation:
          '"Although" tidak boleh dipasangkan dengan "but". "Despite" diikuti noun phrase, sedangkan "Even though" diikuti klausa lengkap.',
      },
      {
        id: 'il-2',
        track: 'ielts',
        subCategory: 'Task 1 · Trend Precision',
        prompt:
          'Select the best paraphrase of: "From 2018 to 2024, transit ridership went up a lot."',
        options: [
          { label: 'A', text: 'Transit ridership climbed very muchly between 2018 and 2024.' },
          { label: 'B', text: 'Between 2018 and 2024, public transit usage experienced a substantial increase.' },
          { label: 'C', text: 'In 2018 to 2024, ridership gets higher dramatically.' },
          { label: 'D', text: 'Ridership of transit was going up bigly from 2018.' },
        ],
        correctIndex: 1,
        explanation:
          'Gunakan kolokasi akademik "experienced a substantial increase" dengan past tense untuk periode masa lalu.',
      },
      {
        id: 'il-3',
        track: 'ielts',
        subCategory: 'Grammar · Subject-Verb Agreement',
        prompt: 'Identify the grammatically correct sentence:',
        options: [
          { label: 'A', text: 'A sharp rise in fuel prices have affected rural commuters.' },
          { label: 'B', text: 'The number of postgraduate applicants are rising annually.' },
          { label: 'C', text: 'A growing number of graduates prefer remote employment.' },
          { label: 'D', text: 'Each of the policy recommendations were reviewed carefully.' },
        ],
        correctIndex: 2,
        explanation:
          '"A number of + plural noun" memakai kata kerja jamak (prefer). Sebaliknya "The number of...", "A sharp rise...", dan "Each of..." tunggal.',
      },
      {
        id: 'il-4',
        track: 'ielts',
        subCategory: 'Lexical · Academic Collocation',
        prompt: 'Governments must ____ effective measures to curb deforestation.',
        options: [
          { label: 'A', text: 'implement' },
          { label: 'B', text: 'perform' },
          { label: 'C', text: 'make' },
          { label: 'D', text: 'commit' },
        ],
        correctIndex: 0,
        explanation:
          'Kolokasi akademik yang tepat untuk kebijakan resmi adalah "implement measures" atau "adopt measures".',
      },
      {
        id: 'il-5',
        track: 'ielts',
        subCategory: 'Listening Trap · Self-Correction',
        prompt:
          'Audio script: "I originally booked the 9 a.m. workshop, but since it clashed with my lab, they shifted me to the session two hours later." Which time is correct?',
        options: [
          { label: 'A', text: '7:00 a.m.' },
          { label: 'B', text: '9:00 a.m.' },
          { label: 'C', text: '11:00 a.m.' },
          { label: 'D', text: '2:00 p.m.' },
        ],
        correctIndex: 2,
        explanation:
          'Jebakan koreksi diri: 9 a.m. adalah distractor awal, kemudian digeser dua jam lebih lambat → 11:00 a.m.',
      },
      {
        id: 'il-6',
        track: 'ielts',
        subCategory: 'Cohesion · Linking Devices',
        prompt:
          '"Digital textbooks lower printing costs; ____, they require reliable electricity and devices."',
        options: [
          { label: 'A', text: 'consequently' },
          { label: 'B', text: 'moreover' },
          { label: 'C', text: 'nonetheless' },
          { label: 'D', text: 'namely' },
        ],
        correctIndex: 2,
        explanation:
          '"Nonetheless" (namun demikian) menghubungkan dua ide yang berkontras secara formal.',
      },
      {
        id: 'il-7',
        track: 'ielts',
        subCategory: 'Listening Trap · Word Limit',
        prompt:
          'Instruction says: "Write NO MORE THAN TWO WORDS AND/OR A NUMBER." Which answer will be marked WRONG even if factually correct?',
        options: [
          { label: 'A', text: '14 March' },
          { label: 'B', text: 'library desk' },
          { label: 'C', text: 'the main library desk' },
          { label: 'D', text: 'central station' },
        ],
        correctIndex: 2,
        explanation:
          '"the main library desk" terdiri dari 4 kata sehingga langsung salah karena melanggar batas maksimal dua kata (termasuk artikel "the").',
      },
      {
        id: 'il-8',
        track: 'ielts',
        subCategory: 'Grammar · Articles & Prepositions',
        prompt: 'Choose the most accurate Task 1 phrase:',
        options: [
          { label: 'A', text: 'The figure increased in 12% over the decade.' },
          { label: 'B', text: 'The figure increased by 12% over the decade.' },
          { label: 'C', text: 'The figure increased of 12% over the decade.' },
          { label: 'D', text: 'The figure increased at 12% over the decade.' },
        ],
        correctIndex: 1,
        explanation:
          'Gunakan "increase BY + jumlah perubahan" (mis. increased by 12%) dan "increase TO + angka akhir" (mis. increased to 60%).',
      },
    ],
  },

  // ==================== CPNS SKD (6 PACKS / 46 QUESTIONS) ====================
  {
    id: 'cpns-twk-1',
    track: 'cpns',
    title: 'CPNS SKD · TWK Set 1 (HOTS)',
    subLabel: 'Nasionalisme, Integritas, Bela Negara & Pilar',
    yearTag: 'Pola SKD 2024',
    recommendedMinutes: 12,
    passingInfo: 'Passing grade SKD TWK: ≥ 65 (benar +5, salah 0)',
    description:
      'Latihan penalaran kasus TWK sesuai kisi-kisi seleksi kompetensi dasar CPNS tahun lalu.',
    questions: [
      {
        id: 'twk-1',
        track: 'cpns',
        subCategory: 'Integritas',
        prompt:
          'Seorang pejabat pengadaan menolak hadiah bingkisan bernilai tinggi dari vendor pemenang tender meskipun pemberian tersebut dilakukan di luar jam kerja dan proyek sudah selesai. Sikap ini paling mencerminkan nilai integritas...',
        options: [
          { label: 'A', text: 'Kerja keras' },
          { label: 'B', text: 'Sederhana' },
          { label: 'C', text: 'Jujur dan anti-gratifikasi' },
          { label: 'D', text: 'Mandiri' },
          { label: 'E', text: 'Berani mengambil risiko' },
        ],
        correctIndex: 2,
        explanation:
          'Pemberian hadiah yang berhubungan dengan jabatan (meski proyek selesai) termasuk potensi gratifikasi. Menolaknya mencerminkan sikap jujur dan anti-gratifikasi.',
      },
      {
        id: 'twk-2',
        track: 'cpns',
        subCategory: 'Pilar Negara · UUD 1945',
        prompt:
          'Lembaga negara yang berwenang memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD 1945 adalah...',
        options: [
          { label: 'A', text: 'Mahkamah Agung' },
          { label: 'B', text: 'Mahkamah Konstitusi' },
          { label: 'C', text: 'Komisi Yudisial' },
          { label: 'D', text: 'MPR' },
          { label: 'E', text: 'DPD' },
        ],
        correctIndex: 1,
        explanation:
          'Sesuai Pasal 24C ayat (1) UUD 1945, Mahkamah Konstitusi berwenang memutus sengketa kewenangan antarlembaga negara.',
      },
      {
        id: 'twk-3',
        track: 'cpns',
        subCategory: 'Nasionalisme',
        prompt:
          'Ketika hoaks bernuansa SARA menyebar cepat di grup warga menjelang pemilihan daerah, tindakan nasionalisme paling relevan bagi ASN muda adalah...',
        options: [
          { label: 'A', text: 'Membalas perdebatan dengan emosi di media sosial' },
          { label: 'B', text: 'Keluar dari seluruh grup warga tanpa klarifikasi' },
          { label: 'C', text: 'Memverifikasi fakta, menjaga netralitas, dan menyebarkan narasi pemersatu dari sumber resmi' },
          { label: 'D', text: 'Meneruskan pesan dengan tulisan "belum tentu benar"' },
          { label: 'E', text: 'Mendukung salah satu kubu demi stabilitas lokal' },
        ],
        correctIndex: 2,
        explanation:
          'Nasionalisme era digital dan asas netralitas ASN menuntut verifikasi fakta, sikap netral, dan upaya aktif menjaga persatuan.',
      },
      {
        id: 'twk-4',
        track: 'cpns',
        subCategory: 'Bela Negara',
        prompt:
          'Peneliti bioteknologi Indonesia mengembangkan benih pangan tahan kekeringan agar ketergantungan impor menurun. Ini merupakan bentuk bela negara melalui...',
        options: [
          { label: 'A', text: 'Pelatihan dasar kemiliteran' },
          { label: 'B', text: 'Pengabdian sesuai profesi' },
          { label: 'C', text: 'Pendidikan kewarganegaraan formal' },
          { label: 'D', text: 'Pengabdian sebagai prajurit cadangan' },
          { label: 'E', text: 'Diplomasi pertahanan luar negeri' },
        ],
        correctIndex: 1,
        explanation:
          'Sesuai UU No. 23 Tahun 2019, kontribusi warga sipil melalui keahlian dan inovasi kerja merupakan pengabdian sesuai profesi.',
      },
      {
        id: 'twk-5',
        track: 'cpns',
        subCategory: 'Bahasa Indonesia',
        prompt: 'Manakah penulisan kalimat baku yang paling sesuai dengan EYD V?',
        options: [
          { label: 'A', text: 'Analisa kebijakan tersebut akan di laksanakan di bulan Februari.' },
          { label: 'B', text: 'Analisis kebijakan tersebut akan dilaksanakan pada bulan Februari.' },
          { label: 'C', text: 'Analisis kebijakan tersebut akan di laksanakan pada Februari.' },
          { label: 'D', text: 'Analisanya kebijakan tersebut dilaksanakan dibulan Pebruari.' },
          { label: 'E', text: 'Analisis daripada kebijakan tersebut akan dilaksanakan pada bulan Februari.' },
        ],
        correctIndex: 1,
        explanation:
          'Bentuk baku: "analisis", "dilaksanakan" (imbuhan serangkai), preposisi waktu "pada", dan "Februari".',
      },
      {
        id: 'twk-6',
        track: 'cpns',
        subCategory: 'Pilar Negara · Pancasila',
        prompt:
          'Pemerintah daerah membangun akses jalan dan layanan kesehatan dasar di pulau terluar setara kota besar. Kebijakan ini paling kuat mengejawantahkan sila...',
        options: [
          { label: 'A', text: 'Pertama' },
          { label: 'B', text: 'Kedua' },
          { label: 'C', text: 'Ketiga' },
          { label: 'D', text: 'Keempat' },
          { label: 'E', text: 'Kelima' },
        ],
        correctIndex: 4,
        explanation:
          'Pemerataan pembangunan dan akses layanan dasar untuk seluruh wilayah mencerminkan Keadilan Sosial bagi Seluruh Rakyat Indonesia (sila kelima).',
      },
      {
        id: 'twk-7',
        track: 'cpns',
        subCategory: 'Integritas · Benturan Kepentingan',
        prompt:
          'Seorang panitia seleksi beasiswa daerah mengetahui salah satu pelamar adalah keponakannya sendiri. Langkah paling berintegritas adalah...',
        options: [
          { label: 'A', text: 'Tetap menilai secara subjektif asalkan skornya tidak terlalu mencolok' },
          { label: 'B', text: 'Melaporkan hubungan keluarga dan mengundurkan diri dari penilaian kandidat tersebut (recusal)' },
          { label: 'C', text: 'Menyembunyikan fakta tersebut karena merasa yakin bisa objektif' },
          { label: 'D', text: 'Sengaja memberi nilai rendah agar terlihat adil' },
          { label: 'E', text: 'Meminta rekan panitia meloloskan kandidat lain saja' },
        ],
        correctIndex: 1,
        explanation:
          'Prinsip penanganan benturan kepentingan (conflict of interest) menuntut pengungkapan transparan dan pengunduran diri dari pengambilan keputusan terkait.',
      },
      {
        id: 'twk-8',
        track: 'cpns',
        subCategory: 'Bhinneka Tunggal Ika',
        prompt:
          'Konsep Bhinneka Tunggal Ika menolak asimilasi paksa yang menghilangkan budaya lokal karena makna dasarnya adalah...',
        options: [
          { label: 'A', text: 'Penyeragaman seluruh adat demi efisiensi birokrasi' },
          { label: 'B', text: 'Menghargai keberagaman identitas sekaligus memelihara persatuan bangsa' },
          { label: 'C', text: 'Memisahkan wilayah berdasarkan kesamaan bahasa daerah' },
          { label: 'D', text: 'Mengutamakan budaya mayoritas dalam seluruh kebijakan nasional' },
          { label: 'E', text: 'Menolak interaksi budaya global sama sekali' },
        ],
        correctIndex: 1,
        explanation:
          'Bhinneka Tunggal Ika mengakui kemajemukan sebagai kekayaan sekaligus menyatukannya dalam tujuan kebangsaan bersama.',
      },
    ],
  },
  {
    id: 'cpns-twk-2',
    track: 'cpns',
    title: 'CPNS SKD · TWK Set 2 (Pendalaman)',
    subLabel: 'NKRI, Amandemen UUD, Sejarah & Kalimat Efektif',
    yearTag: 'Pola Terbaru 2025–2026',
    recommendedMinutes: 12,
    passingInfo: 'Latihan penguatan isu aktual TWK & Bahasa Indonesia',
    description:
      'Memperkuat pemahaman perbedaan kewenangan negara, otonomi daerah, sumpah pemuda, serta efektivitas paragraf.',
    questions: [
      {
        id: 'twk2-1',
        track: 'cpns',
        subCategory: 'Pilar Negara · Otonomi Daerah',
        prompt:
          'Berikut ini yang tetap menjadi urusan pemerintahan absolut (kewenangan pemerintah pusat, bukan daerah) adalah...',
        options: [
          { label: 'A', text: 'Pendidikan dasar dan menengah' },
          { label: 'B', text: 'Pertahanan dan politik luar negeri' },
          { label: 'C', text: 'Pengelolaan sampah perkotaan' },
          { label: 'D', text: 'Pariwisata daerah' },
          { label: 'E', text: 'Koperasi dan UMKM lokal' },
        ],
        correctIndex: 1,
        explanation:
          'Menurut UU Pemerintahan Daerah, 6 urusan absolut pemerintah pusat meliputi politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama.',
      },
      {
        id: 'twk2-2',
        track: 'cpns',
        subCategory: 'Pilar Negara · UUD 1945',
        prompt:
          'Berapa kali UUD NRI Tahun 1945 telah mengalami perubahan (amandemen) sejak masa reformasi?',
        options: [
          { label: 'A', text: 'Dua kali' },
          { label: 'B', text: 'Tiga kali' },
          { label: 'C', text: 'Empat kali (1999–2002)' },
          { label: 'D', text: 'Lima kali' },
          { label: 'E', text: 'Enam kali' },
        ],
        correctIndex: 2,
        explanation:
          'UUD 1945 diamandemen empat kali oleh MPR pada tahun 1999, 2000, 2001, dan 2002.',
      },
      {
        id: 'twk2-3',
        track: 'cpns',
        subCategory: 'Nasionalisme · Sejarah',
        prompt:
          'Momentum Sumpah Pemuda 28 Oktober 1928 menandai pergeseran strategi perjuangan bangsa Indonesia dari...',
        options: [
          { label: 'A', text: 'Diplomasi internasional menuju konflik senjata penuh' },
          { label: 'B', text: 'Kedaerahan menuju kesadaran identitas nasional bersama' },
          { label: 'C', text: 'Gerakan mahasiswa menuju partai tunggal' },
          { label: 'D', text: 'Ekonomi maritim menuju ekonomi agraris' },
          { label: 'E', text: 'Sistem kerajaan menuju federalisme' },
        ],
        correctIndex: 1,
        explanation:
          'Sumpah Pemuda menyatukan berbagai organisasi pemuda kedaerahan ke dalam satu tanah air, satu bangsa, dan satu bahasa persatuan.',
      },
      {
        id: 'twk2-4',
        track: 'cpns',
        subCategory: 'Bahasa Indonesia · Kalimat Efektif',
        prompt: 'Manakah kalimat yang paling efektif dan tidak pleonastis?',
        options: [
          { label: 'A', text: 'Para hadirin sekalian dimohon agar supaya duduk di tempatnya masing-masing.' },
          { label: 'B', text: 'Hadirin dimohon duduk di tempat masing-masing.' },
          { label: 'C', text: 'Demi untuk meningkatkan kualitas, maka tim harus bekerja keras.' },
          { label: 'D', text: 'Rapat itu membicarakan tentang anggaran tahun depan.' },
          { label: 'E', text: 'Semua peserta-peserta wajib hadir tepat waktu.' },
        ],
        correctIndex: 1,
        explanation:
          'Opsi B menghilangkan pemborosan kata ("para hadirin sekalian", "agar supaya", "demi untuk", "membicarakan tentang", "semua peserta-peserta").',
      },
      {
        id: 'twk2-5',
        track: 'cpns',
        subCategory: 'Integritas · Anti-Korupsi',
        prompt:
          'Penggunaan kendaraan dinas untuk berlibur keluarga di akhir pekan tanpa izin dan kepentingan tugas bertentangan dengan nilai integritas...',
        options: [
          { label: 'A', text: 'Peduli' },
          { label: 'B', text: 'Disiplin dan tanggung jawab terhadap aset negara' },
          { label: 'C', text: 'Kerja keras' },
          { label: 'D', text: 'Berani' },
          { label: 'E', text: 'Sederhana semata' },
        ],
        correctIndex: 1,
        explanation:
          'Aset negara wajib digunakan sesuai peruntukan dinas. Memakainya untuk keperluan pribadi melanggar disiplin dan tanggung jawab publik.',
      },
      {
        id: 'twk2-6',
        track: 'cpns',
        subCategory: 'Bela Negara · Ancaman Non-Militer',
        prompt:
          'Contoh nyata peran aktif warga sipil menghadapi ancaman non-militer di ruang siber adalah...',
        options: [
          { label: 'A', text: 'Membagikan ulang tautan hadiah undian agar teman ikut mencoba' },
          { label: 'B', text: 'Menjaga keamanan kata sandi, mengaktifkan autentikasi dua faktor, dan tidak menyebarkan data pribadi warga' },
          { label: 'C', text: 'Menonaktifkan sistem pembaruan keamanan agar perangkat lebih ringan' },
          { label: 'D', text: 'Menggunakan kata sandi yang sama di semua akun layanan publik' },
          { label: 'E', text: 'Mengunduh perangkat lunak bajakan untuk keperluan kantor' },
        ],
        correctIndex: 1,
        explanation:
          'Literasi keamanan digital dan perlindungan data merupakan bagian penting ketahanan siber sebagai wujud bela negara modern.',
      },
      {
        id: 'twk2-7',
        track: 'cpns',
        subCategory: 'Pilar Negara · Hubungan Internasional',
        prompt:
          'Prinsip politik luar negeri "bebas aktif" Indonesia berarti...',
        options: [
          { label: 'A', text: 'Menutup diri dari kerja sama ekonomi multilateral' },
          { label: 'B', text: 'Tidak memihak blok kekuatan tertentu dan aktif memperjuangkan perdamaian dunia' },
          { label: 'C', text: 'Bebas melanggar konvensi internasional demi keuntungan sendiri' },
          { label: 'D', text: 'Mengikuti seluruh keputusan negara adidaya' },
          { label: 'E', text: 'Hanya berdiplomasi dengan negara satu kawasan' },
        ],
        correctIndex: 1,
        explanation:
          'Bebas berarti tidak terikat blok kekuatan dunia; aktif berarti turut serta mewujudkan ketertiban dan perdamaian dunia sesuai Pembukaan UUD 1945.',
      },
      {
        id: 'twk2-8',
        track: 'cpns',
        subCategory: 'Bahasa Indonesia · Ide Pokok',
        prompt:
          'Paragraf yang menempatkan kalimat utamanya di akhir paragraf disebut paragraf...',
        options: [
          { label: 'A', text: 'Deduktif' },
          { label: 'B', text: 'Induktif' },
          { label: 'C', text: 'Campuran' },
          { label: 'D', text: 'Ineratif' },
          { label: 'E', text: 'Deskriptif' },
        ],
        correctIndex: 1,
        explanation:
          'Deduktif = awal paragraf; Induktif = akhir paragraf; Ineratif = tengah paragraf; Campuran = awal dan ditegaskan lagi di akhir.',
      },
    ],
  },
  {
    id: 'cpns-tiu-1',
    track: 'cpns',
    title: 'CPNS SKD · TIU Set 1 (Verbal & Logika)',
    subLabel: 'Analogi, Silogisme & Deret (Cross-Training TBS)',
    yearTag: 'Pola SKD 2024',
    recommendedMinutes: 12,
    passingInfo: 'Passing grade SKD TIU: ≥ 80 · Sangat beririsan dengan TBS LPDP',
    description:
      'Satu sesi melatih dua tes sekaligus: ketajaman silogisme, analogi kata, dan pola barisan angka.',
    questions: [
      {
        id: 'tiu-1',
        track: 'cpns',
        subCategory: 'Silogisme',
        prompt:
          'Semua peserta lolos tahap administrasi mengikuti tes substansi. Sebagian peserta yang mengikuti tes substansi memperoleh nilai di atas ambang batas. Simpulan yang paling sah adalah...',
        options: [
          { label: 'A', text: 'Semua peserta lolos administrasi memperoleh nilai di atas ambang batas.' },
          { label: 'B', text: 'Sebagian peserta yang memperoleh nilai di atas ambang batas mungkin bukan peserta lolos administrasi.' },
          { label: 'C', text: 'Tidak ada peserta lolos administrasi yang gagal tes substansi.' },
          { label: 'D', text: 'Semua yang mengikuti tes substansi lolos administrasi.' },
          { label: 'E', text: 'Semua yang tidak lulus ambang batas tidak lolos administrasi.' },
        ],
        correctIndex: 1,
        explanation:
          'Karena implikasi satu arah (A → B) tidak memastikan semua B adalah A, simpulan paling hati-hati dan sah adalah opsi B.',
      },
      {
        id: 'tiu-2',
        track: 'cpns',
        subCategory: 'Deret Angka',
        prompt: 'Tentukan angka berikutnya: 4, 9, 19, 39, 79, ...',
        options: [
          { label: 'A', text: '119' },
          { label: 'B', text: '139' },
          { label: 'C', text: '149' },
          { label: 'D', text: '159' },
          { label: 'E', text: '169' },
        ],
        correctIndex: 3,
        explanation:
          'Selisih berlipat dua: +5, +10, +20, +40, maka berikutnya +80 → 79 + 80 = 159.',
      },
      {
        id: 'tiu-3',
        track: 'cpns',
        subCategory: 'Analogi Verbal',
        prompt: 'Kompas : Arah  =  Barometer : ...',
        options: [
          { label: 'A', text: 'Suhu' },
          { label: 'B', text: 'Tekanan udara' },
          { label: 'C', text: 'Kecepatan angin' },
          { label: 'D', text: 'Kedalaman laut' },
          { label: 'E', text: 'Kelembapan tanah' },
        ],
        correctIndex: 1,
        explanation:
          'Kompas menentukan arah, barometer mengukur tekanan udara.',
      },
      {
        id: 'tiu-4',
        track: 'cpns',
        subCategory: 'Analogi Kalimat',
        prompt: 'Hubungan makna yang sejajar dengan "Vaksin : Imunitas" adalah...',
        options: [
          { label: 'A', text: 'Latihan : Stamina' },
          { label: 'B', text: 'Pintu : Jendela' },
          { label: 'C', text: 'Sungai : Muara' },
          { label: 'D', text: 'Kertas : Pensil' },
          { label: 'E', text: 'Meja : Kursi' },
        ],
        correctIndex: 0,
        explanation:
          'Vaksin diberikan untuk meningkatkan imunitas; latihan dilakukan untuk meningkatkan stamina.',
      },
      {
        id: 'tiu-5',
        track: 'cpns',
        subCategory: 'Deret Bertingkat',
        prompt: 'Tentukan angka berikutnya: 3, 6, 8, 16, 18, 36, ...',
        options: [
          { label: 'A', text: '38' },
          { label: 'B', text: '40' },
          { label: 'C', text: '42' },
          { label: 'D', text: '72' },
          { label: 'E', text: '74' },
        ],
        correctIndex: 0,
        explanation:
          'Pola selang-seling: ×2, +2, ×2, +2, ×2, maka berikutnya +2 → 36 + 2 = 38.',
      },
      {
        id: 'tiu-6',
        track: 'cpns',
        subCategory: 'Deret Huruf',
        prompt: 'Tentukan huruf berikutnya: A, C, F, J, O, ...',
        options: [
          { label: 'A', text: 'S' },
          { label: 'B', text: 'T' },
          { label: 'C', text: 'U' },
          { label: 'D', text: 'V' },
          { label: 'E', text: 'W' },
        ],
        correctIndex: 2,
        explanation:
          'Posisi huruf: 1 (A), 3 (C), 6 (F), 10 (J), 15 (O). Selisih +2, +3, +4, +5, berikutnya +6 → 15 + 6 = 21 = U.',
      },
      {
        id: 'tiu-7',
        track: 'cpns',
        subCategory: 'Silogisme Negasi',
        prompt:
          'Jika hari hujan lebat, maka pertandingan ditunda. Hari ini pertandingan tidak ditunda. Simpulan yang tepat adalah...',
        options: [
          { label: 'A', text: 'Hari ini hujan lebat.' },
          { label: 'B', text: 'Hari ini tidak hujan lebat.' },
          { label: 'C', text: 'Pertandingan akan dipercepat.' },
          { label: 'D', text: 'Penonton tidak datang.' },
          { label: 'E', text: 'Tidak dapat disimpulkan.' },
        ],
        correctIndex: 1,
        explanation:
          'Modus Tollens: (P → Q) dan ~Q maka ~P. Karena pertandingan tidak ditunda, maka hari ini tidak hujan lebat.',
      },
      {
        id: 'tiu-8',
        track: 'cpns',
        subCategory: 'Deret Fibonacci',
        prompt: 'Tentukan dua angka berikutnya: 2, 3, 5, 8, 13, 21, ...',
        options: [
          { label: 'A', text: '32 dan 51' },
          { label: 'B', text: '34 dan 55' },
          { label: 'C', text: '33 dan 54' },
          { label: 'D', text: '35 dan 56' },
          { label: 'E', text: '36 dan 57' },
        ],
        correctIndex: 1,
        explanation:
          'Deret Fibonacci (jumlah dua suku sebelumnya): 13 + 21 = 34, lalu 21 + 34 = 55.',
      },
    ],
  },
  {
    id: 'cpns-tiu-2',
    track: 'cpns',
    title: 'CPNS SKD · TIU Set 2 (Numerik Cepat)',
    subLabel: 'Perbandingan, Diskon, Kecepatan & Aljabar',
    yearTag: 'Pola Terbaru 2025–2026',
    recommendedMinutes: 12,
    passingInfo: 'Target kecepatan: < 60 detik per soal',
    description:
      'Latihan hitung praktis yang paling sering keluar dan memakan waktu di TIU CPNS serta TBS Kuantitatif LPDP.',
    questions: [
      {
        id: 'tiu2-1',
        track: 'cpns',
        subCategory: 'Perbandingan Berbalik Nilai',
        prompt:
          'Sebuah tim 6 orang menyelesaikan pengarsipan berkas dalam 10 hari. Jika 4 orang tambahan bergabung dengan kecepatan sama, berapa hari selesai?',
        options: [
          { label: 'A', text: '4 hari' },
          { label: 'B', text: '5 hari' },
          { label: 'C', text: '6 hari' },
          { label: 'D', text: '7 hari' },
          { label: 'E', text: '8 hari' },
        ],
        correctIndex: 2,
        explanation:
          'Total beban = 6 × 10 = 60 orang-hari. Setelah ditambah 4 orang = 10 orang → 60 ÷ 10 = 6 hari.',
      },
      {
        id: 'tiu2-2',
        track: 'cpns',
        subCategory: 'Aritmatika Sosial',
        prompt:
          'Buku IELTS seharga Rp250.000 mendapat diskon 20%, lalu potongan tambahan 10% dari harga setelah diskon. Total bayar adalah...',
        options: [
          { label: 'A', text: 'Rp175.000' },
          { label: 'B', text: 'Rp180.000' },
          { label: 'C', text: 'Rp185.000' },
          { label: 'D', text: 'Rp190.000' },
          { label: 'E', text: 'Rp200.000' },
        ],
        correctIndex: 1,
        explanation:
          'Setelah 20%: 0,8 × 250.000 = 200.000. Potongan 10% dari 200.000 = 20.000 → Rp180.000.',
      },
      {
        id: 'tiu2-3',
        track: 'cpns',
        subCategory: 'Aljabar Cepat',
        prompt: 'Jika 3x − 5 = 2x + 7, maka nilai dari 2x − 4 adalah...',
        options: [
          { label: 'A', text: '12' },
          { label: 'B', text: '16' },
          { label: 'C', text: '20' },
          { label: 'D', text: '24' },
          { label: 'E', text: '28' },
        ],
        correctIndex: 2,
        explanation:
          '3x − 2x = 7 + 5 → x = 12. Substitusi: 2(12) − 4 = 20.',
      },
      {
        id: 'tiu2-4',
        track: 'cpns',
        subCategory: 'Pecahan & Desimal',
        prompt: 'Hasil dari 25% × 0,8 + 3/5 adalah...',
        options: [
          { label: 'A', text: '0,6' },
          { label: 'B', text: '0,7' },
          { label: 'C', text: '0,8' },
          { label: 'D', text: '0,9' },
          { label: 'E', text: '1,0' },
        ],
        correctIndex: 2,
        explanation:
          '25% × 0,8 = 0,25 × 0,8 = 0,2. Ditambah 3/5 (0,6) → 0,2 + 0,6 = 0,8.',
      },
      {
        id: 'tiu2-5',
        track: 'cpns',
        subCategory: 'Berpapasan',
        prompt:
          'Dua kendaraan berangkat pukul 08.00 dari dua kota berjarak 240 km menuju satu sama lain dengan kecepatan 50 km/jam dan 70 km/jam. Pukul berapa mereka berpapasan?',
        options: [
          { label: 'A', text: '09.30' },
          { label: 'B', text: '10.00' },
          { label: 'C', text: '10.30' },
          { label: 'D', text: '11.00' },
          { label: 'E', text: '11.30' },
        ],
        correctIndex: 1,
        explanation:
          'Kecepatan gabungan = 50 + 70 = 120 km/jam. Waktu berpapasan = 240 ÷ 120 = 2 jam → 08.00 + 2 jam = 10.00.',
      },
      {
        id: 'tiu2-6',
        track: 'cpns',
        subCategory: 'Perbandingan Rasio',
        prompt:
          'Perbandingan waktu belajar Dini dan Raka adalah 3 : 5. Jika selisih waktu belajar mereka 40 menit, berapa total waktu belajar keduanya?',
        options: [
          { label: 'A', text: '120 menit' },
          { label: 'B', text: '140 menit' },
          { label: 'C', text: '160 menit' },
          { label: 'D', text: '180 menit' },
          { label: 'E', text: '200 menit' },
        ],
        correctIndex: 2,
        explanation:
          'Selisih rasio = 5 − 3 = 2 bagian = 40 menit → 1 bagian = 20 menit. Total rasio = 3 + 5 = 8 bagian → 8 × 20 = 160 menit.',
      },
      {
        id: 'tiu2-7',
        track: 'cpns',
        subCategory: 'Perbandingan P vs Q',
        prompt: 'Jika P = (15² − 14²) dan Q = 30, maka hubungan yang benar adalah...',
        options: [
          { label: 'A', text: 'P > Q' },
          { label: 'B', text: 'P < Q' },
          { label: 'C', text: 'P = Q' },
          { label: 'D', text: 'P = 2Q' },
          { label: 'E', text: 'Tidak dapat ditentukan' },
        ],
        correctIndex: 1,
        explanation:
          'Gunakan sifat a² − b² = (a − b)(a + b): P = (15 − 14)(15 + 14) = 1 × 29 = 29. Karena Q = 30, maka P < Q.',
      },
      {
        id: 'tiu2-8',
        track: 'cpns',
        subCategory: 'Peluang Dasar',
        prompt:
          'Sebuah dadu bersisi enam dilempar sekali. Peluang munculnya mata dadu bilangan prima genap adalah...',
        options: [
          { label: 'A', text: '1/6' },
          { label: 'B', text: '1/3' },
          { label: 'C', text: '1/2' },
          { label: 'D', text: '2/3' },
          { label: 'E', text: '5/6' },
        ],
        correctIndex: 0,
        explanation:
          'Bilangan prima pada dadu adalah {2, 3, 5}. Yang genap hanya satu angka yaitu {2}. Jadi peluangnya = 1/6.',
      },
    ],
  },
  {
    id: 'cpns-tkp-1',
    track: 'cpns',
    title: 'CPNS SKD · TKP Set 1 (Skor 1–5)',
    subLabel: 'Pelayanan Publik, TIK & Profesionalisme',
    yearTag: 'Pola SKD 2024',
    recommendedMinutes: 10,
    passingInfo: 'Passing grade SKD TKP: ≥ 166 · Sistem bobot skor 1 sampai 5',
    description:
      'Latih intuisi memilih opsi skor 5 seperti sistem CAT BKN asli dengan ulasan alasan tiap skenario.',
    questions: [
      {
        id: 'tkp-1',
        track: 'cpns',
        subCategory: 'Pelayanan Publik',
        isWeightedTkp: true,
        correctIndex: 2,
        prompt:
          'Sistem antrean daring gangguan sehingga warga lansia kebingungan di ruang tunggu. Tindakan Anda sebagai petugas adalah...',
        options: [
          { label: 'A', text: 'Meminta warga pulang dan kembali esok hari hingga server pulih.', tkpScore: 1 },
          { label: 'B', text: 'Menunggu tim IT tanpa memberi pengumuman terlebih dahulu.', tkpScore: 2 },
          { label: 'C', text: 'Menjelaskan dengan tenang, membuka antrean manual sementara, memprioritaskan lansia, dan berkoordinasi dengan tim IT.', tkpScore: 5 },
          { label: 'D', text: 'Menjelaskan gangguan lalu melanjutkan pekerjaan internal.', tkpScore: 3 },
          { label: 'E', text: 'Mencatat antrean manual namun tidak berkoordinasi dengan tim teknis.', tkpScore: 4 },
        ],
        explanation:
          'Skor 5 menunjukkan empati, komunikasi jelas, solusi darurat tertib bagi kelompok rentan, dan koordinasi lintas tim.',
      },
      {
        id: 'tkp-2',
        track: 'cpns',
        subCategory: 'TIK & Adaptabilitas',
        isWeightedTkp: true,
        correctIndex: 3,
        prompt:
          'Unit Anda beralih ke dashboard pelaporan baru dalam 2 minggu. Rekan senior tampak kewalahan. Sikap Anda...',
        options: [
          { label: 'A', text: 'Mengabaikannya karena tiap pegawai bertanggung jawab sendiri.', tkpScore: 1 },
          { label: 'B', text: 'Mengerjakan sendiri laporan milik rekan tersebut agar cepat selesai.', tkpScore: 2 },
          { label: 'C', text: 'Melaporkan rekan tersebut tidak mampu mengikuti teknologi.', tkpScore: 3 },
          { label: 'D', text: 'Mempelajari panduan cepat lalu menawarkan sesi berbagi singkat agar rekan mandiri memakai sistem baru.', tkpScore: 5 },
          { label: 'E', text: 'Menyarankan menonton tutorial sendiri tanpa pendampingan.', tkpScore: 4 },
        ],
        explanation:
          'Opsi skor 5 menggabungkan adaptasi teknologi, kolaborasi, dan pemberdayaan rekan kerja.',
      },
      {
        id: 'tkp-3',
        track: 'cpns',
        subCategory: 'Profesionalisme',
        isWeightedTkp: true,
        correctIndex: 1,
        prompt:
          'Dua jam sebelum tenggat laporan penting, Anda menemukan data tim lain tidak cocok. Langkah Anda...',
        options: [
          { label: 'A', text: 'Mengirim laporan apa adanya agar tepat waktu.', tkpScore: 1 },
          { label: 'B', text: 'Segera memverifikasi ke sumber data, mengabari progres ke atasan, dan menandai bagian yang sedang dikonfirmasi.', tkpScore: 5 },
          { label: 'C', text: 'Menunda pengiriman tanpa memberi tahu atasan.', tkpScore: 2 },
          { label: 'D', text: 'Menebak angka rata-rata bulan lalu agar tabel penuh.', tkpScore: 3 },
          { label: 'E', text: 'Mengembalikan dokumen dengan nada menegur tanpa solusi.', tkpScore: 4 },
        ],
        explanation:
          'Akurasi data, komunikasi transparan dengan atasan, dan kecepatan koordinasi adalah inti skor 5 Profesionalisme.',
      },
      {
        id: 'tkp-4',
        track: 'cpns',
        subCategory: 'Pelayanan Publik · Keluhan',
        isWeightedTkp: true,
        correctIndex: 0,
        prompt:
          'Seorang warga marah karena merasa berkasnya dipersulit padahal ada satu dokumen wajib yang belum dilampirkan. Sikap Anda...',
        options: [
          { label: 'A', text: 'Mendengarkan dengan tenang, berempati, lalu menjelaskan dengan jelas daftar dokumen yang kurang beserta cara tercepat melengkapinya.', tkpScore: 5 },
          { label: 'B', text: 'Membantah langsung dengan suara lebih keras agar warga tertib.', tkpScore: 1 },
          { label: 'C', text: 'Meloloskan berkas tanpa dokumen wajib agar warga segera pergi.', tkpScore: 2 },
          { label: 'D', text: 'Menyuruh warga membaca papan pengumuman sendiri di luar ruangan.', tkpScore: 3 },
          { label: 'E', text: 'Diam saja sampai emosinya mereda tanpa memberi kepastian solusi.', tkpScore: 4 },
        ],
        explanation:
          'Skor 5 menjaga ketenangan, mematuhi SOP (tidak meloloskan berkas kurang), dan memberi kejelasan solusi.',
      },
      {
        id: 'tkp-5',
        track: 'cpns',
        subCategory: 'TIK · Keamanan Data',
        isWeightedTkp: true,
        correctIndex: 4,
        prompt:
          'Rekan kerja meminta Anda mengirim rekap data kependudukan warga melalui grup chat publik tidak terenkripsi agar cepat dibaca. Tindakan Anda...',
        options: [
          { label: 'A', text: 'Langsung mengirim seluruh file ke grup agar dianggap sigap.', tkpScore: 1 },
          { label: 'B', text: 'Mengirim tanpa password tetapi menghapusnya setelah 1 jam.', tkpScore: 2 },
          { label: 'C', text: 'Menolak keras tanpa menjelaskan alasan atau menawarkan alternatif.', tkpScore: 3 },
          { label: 'D', text: 'Mengirim tangkapan layar sebagian data ke grup publik.', tkpScore: 4 },
          { label: 'E', text: 'Menolak dengan sopan demi perlindungan data pribadi lalu membagikan file melalui portal/drive resmi instansi yang berizin.', tkpScore: 5 },
        ],
        explanation:
          'Skor 5 menyeimbangkan kecepatan kerja dengan kepatuhan mutlak terhadap keamanan informasi dan perlindungan data pribadi.',
      },
      {
        id: 'tkp-6',
        track: 'cpns',
        subCategory: 'Profesionalisme · Lembur',
        isWeightedTkp: true,
        correctIndex: 2,
        prompt:
          'Atasan meminta revisi laporan mendadak 15 menit sebelum jam pulang padahal Anda memiliki rencana pribadi yang bisa dijadwalkan ulang. Sikap Anda...',
        options: [
          { label: 'A', text: 'Pulang tepat waktu dan mematikan ponsel.', tkpScore: 1 },
          { label: 'B', text: 'Mengerjakan setengah hati agar segera selesai.', tkpScore: 2 },
          { label: 'C', text: 'Menyelesaikan revisi penting terlebih dahulu sambil mengonfirmasi estimasi waktu selesai dan memprioritaskan kualitas.', tkpScore: 5 },
          { label: 'D', text: 'Mengeluh kepada rekan kerja lalu baru mengerjakan.', tkpScore: 3 },
          { label: 'E', text: 'Menyanggupi tetapi meminta seluruh tim ikut lembur padahal bisa dikerjakan sendiri.', tkpScore: 4 },
        ],
        explanation:
          'Komitmen tanggung jawab tugas dan komunikasi estimasi waktu yang sehat menghasilkan skor tertinggi.',
      },
      {
        id: 'tkp-7',
        track: 'cpns',
        subCategory: 'Pelayanan Publik · Inklusi',
        isWeightedTkp: true,
        correctIndex: 1,
        prompt:
          'Seorang pemohon penyandang disabilitas tunarungu datang meminta informasi perizinan. Tidak ada penerjemah bahasa isyarat di lokasi. Tindakan Anda...',
        options: [
          { label: 'A', text: 'Memintanya datang lain kali membawa pendamping sendiri.', tkpScore: 1 },
          { label: 'B', text: 'Melayani dengan ramah menggunakan komunikasi tertulis yang jelas/digital dan memastikan seluruh alur layanan dipahami.', tkpScore: 5 },
          { label: 'C', text: 'Berbicara sangat keras di depan wajahnya.', tkpScore: 2 },
          { label: 'D', text: 'Memberinya brosur tebal tanpa penjelasan tambahan.', tkpScore: 3 },
          { label: 'E', text: 'Meminta petugas lain menggantikan padahal saya sedang bertugas.', tkpScore: 4 },
        ],
        explanation:
          'Pelayanan inklusif menuntut kreativitas komunikasi ramah tanpa diskriminasi.',
      },
    ],
  },
  {
    id: 'cpns-tkp-2',
    track: 'cpns',
    title: 'CPNS SKD · TKP Set 2 (Jejaring & Radikalisme)',
    subLabel: 'Sosial Budaya, Jejaring Kerja & Anti-Radikalisme',
    yearTag: 'Pola Terbaru 2025–2026',
    recommendedMinutes: 10,
    passingInfo: 'Aspek pembeda utama di SKD CPNS terbaru',
    description:
      'Skenario keberagaman tempat kerja, koordinasi lintas instansi, dan ketegasan ideologi Pancasila.',
    questions: [
      {
        id: 'tkp2-1',
        track: 'cpns',
        subCategory: 'Sosial Budaya',
        isWeightedTkp: true,
        correctIndex: 4,
        prompt:
          'Anda ditugaskan di daerah dengan bahasa lokal dan budaya komunikasi yang sangat berbeda. Langkah awal terbaik adalah...',
        options: [
          { label: 'A', text: 'Meminta mutasi segera ke kota asal.', tkpScore: 1 },
          { label: 'B', text: 'Tetap memakai gaya komunikasi daerah asal karena merasa paling efisien.', tkpScore: 2 },
          { label: 'C', text: 'Menjaga jarak dan berinteraksi sebatas urusan formal.', tkpScore: 3 },
          { label: 'D', text: 'Mengamati saja tanpa berinteraksi lebih dekat.', tkpScore: 4 },
          { label: 'E', text: 'Aktif mendengarkan, mempelajari etika lokal, dan menghormati keberagaman sambil menjaga kinerja pelayanan.', tkpScore: 5 },
        ],
        explanation:
          'Keterbukaan kultural, empati, dan adaptasi tanpa mengorbankan standar kerja bernilai 5.',
      },
      {
        id: 'tkp2-2',
        track: 'cpns',
        subCategory: 'Anti-Radikalisme',
        isWeightedTkp: true,
        correctIndex: 0,
        prompt:
          'Dalam rapat santai, seorang rekan merendahkan kelompok minoritas dan mempertanyakan keberlakuan Pancasila. Sikap paling tepat adalah...',
        options: [
          { label: 'A', text: 'Menyampaikan secara tegas namun sopan bahwa ruang kerja ASN berlandaskan Pancasila dan menghargai seluruh warga tanpa diskriminasi.', tkpScore: 5 },
          { label: 'B', text: 'Diam saja dan mengganti topik agar nyaman.', tkpScore: 3 },
          { label: 'C', text: 'Ikut tertawa sekadar menghargai rekan kerja.', tkpScore: 1 },
          { label: 'D', text: 'Menyindirnya di media sosial.', tkpScore: 2 },
          { label: 'E', text: 'Melapor diam-diam tanpa pernah mengingatkan prinsip dasar.', tkpScore: 4 },
        ],
        explanation:
          'Skor 5 menegaskan prinsip Pancasila secara asertif, elegan, dan non-diskriminatif.',
      },
      {
        id: 'tkp2-3',
        track: 'cpns',
        subCategory: 'Jejaring Kerja',
        isWeightedTkp: true,
        correctIndex: 2,
        prompt:
          'Program baru instansi Anda membutuhkan dukungan data dari dua dinas berbeda yang selama ini kurang lancar berkomunikasi. Langkah Anda...',
        options: [
          { label: 'A', text: 'Menunggu kedua dinas tersebut menghubungi saya lebih dulu.', tkpScore: 1 },
          { label: 'B', text: 'Membuat asumsi data sendiri tanpa melibatkan mereka.', tkpScore: 2 },
          { label: 'C', text: 'Menginisiasi pertemuan koordinasi bersama, menjelaskan manfaat program bagi semua pihak, dan menyepakati alur berbagi data.', tkpScore: 5 },
          { label: 'D', text: 'Mengirim surat resmi sekali lalu pasif menunggu balasan.', tkpScore: 4 },
          { label: 'E', text: 'Mengeluhkan lambannya dinas lain dalam rapat pimpinan.', tkpScore: 3 },
        ],
        explanation:
          'Jejaring kerja bernilai 5 selalu bersifat proaktif, membangun win-win collaboration, dan membuka jalur komunikasi jelas.',
      },
      {
        id: 'tkp2-4',
        track: 'cpns',
        subCategory: 'Anti-Radikalisme · Media Sosial',
        isWeightedTkp: true,
        correctIndex: 3,
        prompt:
          'Anda melihat unggahan ajakan intoleransi di grup alumni kampus yang melibatkan sesama aparatur muda. Tindakan Anda...',
        options: [
          { label: 'A', text: 'Menekan tombol suka agar tidak terlihat kaku.', tkpScore: 1 },
          { label: 'B', text: 'Ikut membagikan ulang ke grup kerja.', tkpScore: 1 },
          { label: 'C', text: 'Memaki pengunggah di kolom komentar.', tkpScore: 2 },
          { label: 'D', text: 'Mengingatkan dengan data/prinsip persatuan secara santun dan bila berlanjut ke ujaran kebencian ekstrem melaporkannya melalui saluran resmi.', tkpScore: 5 },
          { label: 'E', text: 'Langsung keluar grup tanpa memberi pesan penyejuk sama sekali.', tkpScore: 4 },
        ],
        explanation:
          'Menangkal radikalisme dilakukan lewat dialog berbasis fakta yang santun dan mekanisme pelaporan resmi bila melewati batas hukum.',
      },
      {
        id: 'tkp2-5',
        track: 'cpns',
        subCategory: 'Jejaring Kerja · Konflik Ide',
        isWeightedTkp: true,
        correctIndex: 1,
        prompt:
          'Dalam tim lintas divisi, usulan Anda ditolak dan tim sepakat memakai gagasan rekan lain yang cukup berbeda. Sikap Anda...',
        options: [
          { label: 'A', text: 'Menarik diri dari tugas karena merasa tidak dihargai.', tkpScore: 1 },
          { label: 'B', text: 'Mendukung keputusan bersama secara profesional dan membantu menyempurnakan implementasinya agar target tercapai.', tkpScore: 5 },
          { label: 'C', text: 'Mengerjakan seadanya sambil berharap usulan itu gagal.', tkpScore: 2 },
          { label: 'D', text: 'Tetap menjalankan versi ide saya sendiri secara diam-diam.', tkpScore: 2 },
          { label: 'E', text: 'Menerima keputusan namun enggan memberi masukan lanjutan.', tkpScore: 3 },
        ],
        explanation:
          'Kedewasaan berkolaborasi terlihat dari komitmen terhadap keputusan kolektif demi hasil organisasi.',
      },
      {
        id: 'tkp2-6',
        track: 'cpns',
        subCategory: 'Sosial Budaya · Jadwal Ibadah',
        isWeightedTkp: true,
        correctIndex: 0,
        prompt:
          'Jadwal rapat proyek bentrok dengan waktu ibadah rekan kerja dari keyakinan berbeda. Sebagai koordinator, tindakan Anda...',
        options: [
          { label: 'A', text: 'Menyesuaikan jadwal rapat agar seluruh anggota dapat menjalankan ibadah dan tetap berpartisipasi penuh.', tkpScore: 5 },
          { label: 'B', text: 'Tetap memaksa rapat berjalan dan menandai rekan tersebut absen.', tkpScore: 1 },
          { label: 'C', text: 'Menyarankan rekan tersebut melewatkan ibadah demi proyek.', tkpScore: 1 },
          { label: 'D', text: 'Tetap rapat namun menyuruh rekan menyusul belakangan tanpa rangkuman.', tkpScore: 3 },
          { label: 'E', text: 'Menunda rapat tanpa memberi kepastian tanggal pengganti.', tkpScore: 2 },
        ],
        explanation:
          'Toleransi beragama yang aktif dan tetap menjaga efektivitas kerja adalah indikator skor 5.',
      },
      {
        id: 'tkp2-7',
        track: 'cpns',
        subCategory: 'Jejaring Kerja · Mentor Baru',
        isWeightedTkp: true,
        correctIndex: 4,
        prompt:
          'Seorang pegawai baru terlihat sungkan bertanya saat mengalami kendala alur koordinasi antarunit. Sikap Anda...',
        options: [
          { label: 'A', text: 'Membiarkan ia belajar sendiri dari kesalahan fatal.', tkpScore: 1 },
          { label: 'B', text: 'Menegurnya di depan forum rapat besar.', tkpScore: 2 },
          { label: 'C', text: 'Menunggu ia datang sendiri ke meja saya.', tkpScore: 3 },
          { label: 'D', text: 'Menyuruhnya membaca dokumen SOP tebal saja.', tkpScore: 4 },
          { label: 'E', text: 'Menyapa lebih dulu, mengenalkan kontak penting lintas unit, dan membuka ruang bertanya yang aman.', tkpScore: 5 },
        ],
        explanation:
          'Membangun jejaring dan psikologis tim yang aman mempercepat integrasi anggota baru.',
      },
    ],
  },

  // ==================== TBS LPDP (2 PACKS / 16 QUESTIONS) ====================
  {
    id: 'tbs-lpdp-1',
    track: 'tbs',
    title: 'TBS LPDP · Set 1 (Verbal & Analitik)',
    subLabel: 'Penalaran Verbal, Logika & Pemecahan Masalah',
    yearTag: 'Pola TBS 2024–2025',
    recommendedMinutes: 14,
    passingInfo: 'Latihan terpadu Seleksi Bakat Skolastik LPDP',
    description:
      'Menguji kejelian menyusun urutan, menganalisis argumen logis, dan analogi konsep akademik.',
    questions: [
      {
        id: 'tbs-1',
        track: 'tbs',
        subCategory: 'Pemecahan Masalah',
        prompt:
          'Lima kandidat (A, B, C, D, E) diwawancara berurutan pukul 08.00–12.00 (urutan 1–5). Diketahui: (1) E di urutan pertama; (2) A tepat sebelum C; (3) B lebih awal dari D. Jika C di urutan kelima, siapa di urutan kedua?',
        options: [
          { label: 'A', text: 'A' },
          { label: 'B', text: 'B' },
          { label: 'C', text: 'D' },
          { label: 'D', text: 'E' },
          { label: 'E', text: 'Tidak dapat ditentukan' },
        ],
        correctIndex: 1,
        explanation:
          'Urutan 1 = E, urutan 5 = C. Karena A tepat sebelum C, maka urutan 4 = A. Tersisa urutan 2 dan 3 untuk B dan D. Karena B sebelum D, maka urutan 2 = B.',
      },
      {
        id: 'tbs-2',
        track: 'tbs',
        subCategory: 'Penalaran Verbal · Analogi',
        prompt: 'HIPOTESIS : EKSPERIMEN  =  ...',
        options: [
          { label: 'A', text: 'Rancangan : Evaluasi' },
          { label: 'B', text: 'Gejala : Penyakit' },
          { label: 'C', text: 'Teori : Penerbit' },
          { label: 'D', text: 'Kamera : Fotografer' },
          { label: 'E', text: 'Tinta : Kertas' },
        ],
        correctIndex: 0,
        explanation:
          'Hipotesis diuji lewat eksperimen, sebagaimana rancangan/proposal diuji lewat evaluasi.',
      },
      {
        id: 'tbs-3',
        track: 'tbs',
        subCategory: 'Logika Penalaran',
        prompt:
          'Jika pendaftar tidak melengkapi sertifikat bahasa asing, maka tidak lolos seleksi administrasi. Dito dinyatakan lolos seleksi administrasi. Simpulan PASTI benar adalah...',
        options: [
          { label: 'A', text: 'Dito memiliki skor IELTS 7,5.' },
          { label: 'B', text: 'Dito sudah mengantongi LoA Unconditional.' },
          { label: 'C', text: 'Dito melengkapi sertifikat bahasa asing.' },
          { label: 'D', text: 'Dito pasti lulus wawancara.' },
          { label: 'E', text: 'Dito berasal dari jalur afirmasi.' },
        ],
        correctIndex: 2,
        explanation:
          'Kontraposisi (~P → ~Q) ≡ (Q → P): karena Dito lolos admin, pasti ia melengkapi sertifikat bahasa asing.',
      },
      {
        id: 'tbs-4',
        track: 'tbs',
        subCategory: 'Analogi Akademik',
        prompt: 'PREMIS : SIMPULAN  =  DATA : ...',
        options: [
          { label: 'A', text: 'Arsip' },
          { label: 'B', text: 'Temuan / Analisis' },
          { label: 'C', text: 'Printer' },
          { label: 'D', text: 'Kuesioner' },
          { label: 'E', text: 'Formulir' },
        ],
        correctIndex: 1,
        explanation:
          'Premis diolah menjadi simpulan logis; data diolah menjadi temuan/analisis.',
      },
      {
        id: 'tbs-5',
        track: 'tbs',
        subCategory: 'Pemecahan Masalah · Jadwal',
        prompt:
          'Rina harus belajar 4 mata pelajaran (IELTS, TWK, TIU, TKP) Senin–Kamis, satu per hari. Diketahui: IELTS dijadwalkan tepat sehari sebelum TIU; TKP tidak pada hari Senin; TWK pada hari Kamis. Hari apakah Rina belajar TIU?',
        options: [
          { label: 'A', text: 'Senin' },
          { label: 'B', text: 'Selasa' },
          { label: 'C', text: 'Rabu' },
          { label: 'D', text: 'Kamis' },
          { label: 'E', text: 'Tidak dapat ditentukan' },
        ],
        correctIndex: 1,
        explanation:
          'Kamis = TWK. Tersisa Senin–Rabu untuk pasangan berurutan (IELTS, TIU) dan TKP. Karena TKP tidak di Senin, TKP harus di Rabu! Maka Senin = IELTS dan Selasa = TIU.',
      },
      {
        id: 'tbs-6',
        track: 'tbs',
        subCategory: 'Logika Kuantor',
        prompt:
          'Semua penerima beasiswa riset wajib publikasi jurnal. Tidak ada peserta yang terlambat mendaftar yang menjadi penerima beasiswa riset. Pernyataan yang PASTI salah adalah...',
        options: [
          { label: 'A', text: 'Sebagian peserta yang publikasi jurnal tidak terlambat mendaftar.' },
          { label: 'B', text: 'Ada peserta terlambat mendaftar yang menjadi penerima beasiswa riset.' },
          { label: 'C', text: 'Sebagian peserta tepat waktu tidak menerima beasiswa riset.' },
          { label: 'D', text: 'Peserta terlambat mendaftar bisa saja publikasi jurnal secara mandiri.' },
          { label: 'E', text: 'Semua penerima beasiswa riset mendaftar tepat waktu.' },
        ],
        correctIndex: 1,
        explanation:
          'Opsi B secara langsung menyangkal premis kedua ("Tidak ada peserta yang terlambat mendaftar yang menjadi penerima beasiswa riset").',
      },
      {
        id: 'tbs-7',
        track: 'tbs',
        subCategory: 'Evaluasi Argumen',
        prompt:
          'Kota X menambah jalur sepeda lalu jumlah pengendara sepeda meningkat 40%. Pengamat menyimpulkan: "Menambah jalur sepeda selalu menurunkan kemacetan mobil hingga 40%." Kelemahan utama argumen tersebut adalah...',
        options: [
          { label: 'A', text: 'Tidak menyebutkan warna cat jalur sepeda.' },
          { label: 'B', text: 'Mengasumsikan kenaikan pesepeda 40% otomatis mengurangi mobil 40% tanpa data volume kendaraan bermotor.' },
          { label: 'C', text: 'Menganggap sepeda lebih lambat dari bus.' },
          { label: 'D', text: 'Hanya berlaku di musim panas.' },
          { label: 'E', text: 'Tidak menghitung biaya pembangunan trotoar.' },
        ],
        correctIndex: 1,
        explanation:
          'Ini contoh kekeliruan lompatan kausalitas/angka: bisa saja pengguna sepeda baru berasal dari pejalan kaki atau transportasi umum, bukan pengendara mobil.',
      },
      {
        id: 'tbs-8',
        track: 'tbs',
        subCategory: 'Sinonim Akademik',
        prompt: 'Kata "EKSPLISIT" memiliki makna terdekat dengan...',
        options: [
          { label: 'A', text: 'Tersirat' },
          { label: 'B', text: 'Samar' },
          { label: 'C', text: 'Tersurat / jelas dan tegas' },
          { label: 'D', text: 'Ganda' },
          { label: 'E', text: 'Berbelit' },
        ],
        correctIndex: 2,
        explanation:
          'Eksplisit = tersurat, dinyatakan dengan terang-terangan/tegas (antonimnya implisit/tersirat).',
      },
    ],
  },
  {
    id: 'tbs-lpdp-2',
    track: 'tbs',
    title: 'TBS LPDP · Set 2 (Kuantitatif & Data)',
    subLabel: 'Rata-rata, Persentase, Kecepatan & Kecukupan Data',
    yearTag: 'Pola Terbaru 2025–2026',
    recommendedMinutes: 14,
    passingInfo: 'Target: selesaikan tepat waktu dengan akurasi ≥ 75%',
    description:
      'Latihan hitung kuantitatif khas TBS LPDP termasuk interpretasi anggaran dan perbandingan data.',
    questions: [
      {
        id: 'tbs2-1',
        track: 'tbs',
        subCategory: 'Rata-rata Gabungan',
        prompt:
          'Rata-rata nilai simulasi 4 sesi IELTS seorang peserta adalah 6,5. Setelah sesi ke-5, rata-ratanya menjadi 6,7. Berapa nilai sesi ke-5?',
        options: [
          { label: 'A', text: '7,0' },
          { label: 'B', text: '7,2' },
          { label: 'C', text: '7,5' },
          { label: 'D', text: '7,7' },
          { label: 'E', text: '8,0' },
        ],
        correctIndex: 2,
        explanation:
          'Total 4 sesi = 4 × 6,5 = 26,0. Total 5 sesi = 5 × 6,7 = 33,5. Nilai sesi ke-5 = 33,5 − 26,0 = 7,5.',
      },
      {
        id: 'tbs2-2',
        track: 'tbs',
        subCategory: 'Analisis Persentase',
        prompt:
          'Anggaran pendidikan daerah: 40% untuk pelatihan guru dan 25% untuk infrastruktur digital. Sisa Rp70 miliar dipakai untuk beasiswa lokal. Berapa total anggarannya?',
        options: [
          { label: 'A', text: 'Rp140 miliar' },
          { label: 'B', text: 'Rp175 miliar' },
          { label: 'C', text: 'Rp200 miliar' },
          { label: 'D', text: 'Rp210 miliar' },
          { label: 'E', text: 'Rp250 miliar' },
        ],
        correctIndex: 2,
        explanation:
          'Sisa = 100% − 65% = 35%. Jika 35% = Rp70 miliar, maka 100% = (70 ÷ 35) × 100 = Rp200 miliar.',
      },
      {
        id: 'tbs2-3',
        track: 'tbs',
        subCategory: 'Kecepatan & Waktu',
        prompt:
          'Kereta berangkat pukul 07.15 dengan kecepatan 80 km/jam menuju kota berjarak 220 km dan berhenti 15 menit di stasiun tengah. Pukul berapa kereta tiba?',
        options: [
          { label: 'A', text: '09.45' },
          { label: 'B', text: '10.00' },
          { label: 'C', text: '10.15' },
          { label: 'D', text: '10.30' },
          { label: 'E', text: '10.45' },
        ],
        correctIndex: 2,
        explanation:
          'Waktu tempuh bersih = 220 ÷ 80 = 2,75 jam (2 jam 45 menit) + 15 menit berhenti = 3 jam penuh → tiba 10.15.',
      },
      {
        id: 'tbs2-4',
        track: 'tbs',
        subCategory: 'Perbandingan Campuran',
        prompt:
          'Harga sebuah kursus naik 20% tahun lalu, lalu tahun ini diberi diskon 20% dari harga yang baru. Dibandingkan harga mula-mula, harga sekarang adalah...',
        options: [
          { label: 'A', text: 'Sama persis (100%)' },
          { label: 'B', text: 'Turun 4% (96%)' },
          { label: 'C', text: 'Naik 4% (104%)' },
          { label: 'D', text: 'Turun 2% (98%)' },
          { label: 'E', text: 'Turun 10% (90%)' },
        ],
        correctIndex: 1,
        explanation:
          'Misal harga awal 100 → naik 20% = 120 → turun 20% dari 120 (24) = 96. Jadi harga turun 4% dari harga awal.',
      },
      {
        id: 'tbs2-5',
        track: 'tbs',
        subCategory: 'Diagram Venn',
        prompt:
          'Dari 60 pelamar: 35 orang sedang belajar IELTS, 30 orang sedang belajar CPNS, dan 10 orang tidak belajar keduanya. Berapa orang yang belajar KEDUANYA?',
        options: [
          { label: 'A', text: '10 orang' },
          { label: 'B', text: '15 orang' },
          { label: 'C', text: '20 orang' },
          { label: 'D', text: '25 orang' },
          { label: 'E', text: '30 orang' },
        ],
        correctIndex: 1,
        explanation:
          'Yang belajar minimal satu = 60 − 10 = 50. Gunakan rumus: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) → 50 = 35 + 30 − x → x = 15 orang.',
      },
      {
        id: 'tbs2-6',
        track: 'tbs',
        subCategory: 'Kecukupan Data',
        prompt:
          'Apakah bilangan bulat positif x lebih besar dari 10?\n(1) x kelipatan 6.\n(2) x lebih kecil dari 18.',
        options: [
          { label: 'A', text: 'Pernyataan (1) saja cukup' },
          { label: 'B', text: 'Pernyataan (2) saja cukup' },
          { label: 'C', text: 'Dua pernyataan bersama-sama cukup' },
          { label: 'D', text: 'Masing-masing saja cukup' },
          { label: 'E', text: 'Kedua pernyataan bersama-sama tetap TIDAK cukup' },
        ],
        correctIndex: 4,
        explanation:
          'Dari (1) & (2), x bisa bernilai 6 (≤ 10) atau 12 (> 10). Karena masih ada dua kemungkinan jawaban Ya/Tidak, kedua pernyataan tetap belum cukup.',
      },
      {
        id: 'tbs2-7',
        track: 'tbs',
        subCategory: 'Laju Kerja Bersama',
        prompt:
          'Printer A mencetak laporan dalam 6 menit, Printer B dalam 3 menit. Jika keduanya digunakan bersamaan, berapa menit waktu yang diperlukan?',
        options: [
          { label: 'A', text: '1,5 menit' },
          { label: 'B', text: '2 menit' },
          { label: 'C', text: '2,5 menit' },
          { label: 'D', text: '4,5 menit' },
          { label: 'E', text: '9 menit' },
        ],
        correctIndex: 1,
        explanation:
          'Laju gabungan = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 pekerjaan per menit → selesai dalam 2 menit.',
      },
      {
        id: 'tbs2-8',
        track: 'tbs',
        subCategory: 'Deret Kuantitatif',
        prompt: 'Nilai x yang memenuhi 2^(x + 1) = 32 adalah...',
        options: [
          { label: 'A', text: '2' },
          { label: 'B', text: '3' },
          { label: 'C', text: '4' },
          { label: 'D', text: '5' },
          { label: 'E', text: '6' },
        ],
        correctIndex: 2,
        explanation:
          '32 = 2^5, sehingga x + 1 = 5 → x = 4.',
      },
    ],
  },
];

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: 'ielts-t2-remote',
    kind: 'ielts_task2',
    title: 'IELTS Task 2 · Remote Learning vs Campus Experience',
    timeMinutes: 40,
    minWords: 250,
    instruction:
      'Some people believe that postgraduate universities should deliver most coursework online to reduce tuition and widen access, while others argue that in-person campus learning produces far stronger outcomes. Discuss both views and give your own opinion.',
    tips: [
      'Gunakan 4 paragraf jelas: Introduction (parafrasa + posisi), Body 1 (sisi daring), Body 2 (sisi tatap muka + opinimu), Conclusion.',
      'Targetkan 260–290 kata agar aman di atas batas minimum tanpa membuang waktu editing.',
      'Sisakan 3–5 menit terakhir khusus memeriksa subject-verb agreement, articles (a/an/the), dan ejaan.',
    ],
    rubric: [
      'Menjawab kedua sisi pandangan AND menyatakan opini pribadi dengan jelas',
      'Minimal 250 kata dan setiap paragraf memiliki 1 ide pokok (topic sentence)',
      'Memakai variasi kata hubung formal (however, moreover, consequently, nonetheless)',
      'Memakai minimal 3 kalimat kompleks (although, which, whereas, if-clauses)',
      'Tidak ada pengulangan kata sederhana yang berlebihan (gunakan sinonim akademik)',
      'Kesimpulan selaras dengan opini di paragraf pembuka tanpa ide baru',
    ],
  },
  {
    id: 'ielts-t2-public-transport',
    kind: 'ielts_task2',
    title: 'IELTS Task 2 · Public Transport Investment vs Road Expansion',
    timeMinutes: 40,
    minWords: 250,
    instruction:
      'The most effective way to reduce urban traffic congestion is to invest heavily in public transport rather than building wider roads. To what extent do you agree or disagree?',
    tips: [
      'Pilih posisi tegas sejak paragraf pertama (agree / strongly agree / partly agree) dan pertahankan konsistensi hingga akhir.',
      'Dukung argumen dengan contoh kebijakan nyata (induced demand, bus rapid transit, tarif terintegrasi).',
      'Gunakan sinonim: congestion / gridlock / traffic jams; commuters / urban residents.',
    ],
    rubric: [
      'Posisi setuju/tidak setuju dinyatakan jelas sejak pendahuluan',
      'Dua argumen utama dikembangkan dengan alasan & contoh konkret',
      'Minimal 250 kata dan koheren antarparagraf',
      'Menggunakan kosakata spesifik tema transportasi & kebijakan publik',
      'Variasi struktur kalimat (pasif, klausa relatif, kondisional)',
      'Kesimpulan merangkum alasan utama tanpa menambah argumen baru',
    ],
  },
  {
    id: 'ielts-t1-energy',
    kind: 'ielts_task1',
    title: 'IELTS Task 1 · Renewable Share Summary (2015–2025)',
    timeMinutes: 20,
    minWords: 150,
    instruction:
      'Summarize the information below by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    keyData: [
      'Solar Power: 2015 = 6% · 2020 = 14% · 2025 = 26%',
      'Wind Power: 2015 = 18% · 2020 = 24% · 2025 = 29%',
      'Hydroelectric: 2015 = 31% · 2020 = 28% · 2025 = 22%',
      'Coal & Gas: 2015 = 45% · 2020 = 34% · 2025 = 23%',
    ],
    tips: [
      'Wajib menulis 1 paragraf Overview yang merangkum tren terbesar (surya & angin naik tajam, fosil turun separuh) tanpa angka detail.',
      'Jangan menulis opini pribadi di luar data.',
      'Kelompokkan data berdasarkan arah tren (meningkat vs menurun).',
    ],
    rubric: [
      'Paragraf pembuka memparafrasakan topik & periode waktu (2015–2025)',
      'Terdapat paragraf Overview yang jelas merangkum tren utama',
      'Menyebutkan angka kunci dan perbandingan secara akurat',
      'Minimal 150 kata tanpa opini pribadi di luar data',
      'Variasi kata kerja tren (surged, declined, overtook, dipped)',
      'Konsisten memakai past tense untuk tahun yang sudah lewat',
    ],
  },
  {
    id: 'ielts-t1-graduates',
    kind: 'ielts_task1',
    title: 'IELTS Task 1 · Postgraduate Destinations (2020 vs 2025)',
    timeMinutes: 20,
    minWords: 150,
    instruction:
      'The data below shows the percentage of master’s graduates entering four career sectors in 2020 and 2025. Summarize the key features and make relevant comparisons.',
    keyData: [
      'Technology & Data: 2020 = 24% · 2025 = 36%',
      'Public Sector & Policy: 2020 = 22% · 2025 = 25%',
      'Finance & Consulting: 2020 = 31% · 2025 = 23%',
      'Education & Research: 2020 = 23% · 2025 = 16%',
    ],
    tips: [
      'Soroti pergeseran peringkat: Finance tertinggi di 2020, sedangkan Technology mengambil alih puncak di 2025.',
      'Sebutkan perbedaan poin persentase (percentage points) dengan cermat.',
    ],
    rubric: [
      'Pendahuluan memparafrasakan judul tanpa menyalin kata per kata',
      'Overview merangkum perubahan pemimpin kategori dari 2020 ke 2025',
      'Perbandingan angka antar sektor dan antartahun akurat',
      'Minimal 150 kata',
      'Menggunakan frasa perbandingan (whereas, while, by contrast, overtook)',
      'Akurasi grammar dan tanda baca baik',
    ],
  },
  {
    id: 'lpdp-essay-contrib',
    kind: 'lpdp_essay',
    title: 'LPDP · Kerangka Esai Komitmen Kembali & Kontribusi',
    timeMinutes: 45,
    minWords: 300,
    instruction:
      'Tuliskan kerangka atau draf utuh esai "Komitmen Kembali ke Indonesia, Rencana Pasca-Studi, dan Kontribusi untuk Indonesia" yang konkret, terukur, dan terhubung langsung dengan pengalamanmu.',
    tips: [
      'Hindari narasi umum seperti "saya ingin membangun Indonesia yang lebih baik". Sebutkan sektor, daerah, atau masalah spesifik.',
      'Gunakan pola: Masalah Nyata → Bukti Kontribusi Sebelumnya → Gap Ilmu yang Dibutuhkan → Rencana 1–3–5 Tahun Pasca-Studi.',
      'Pastikan program studi & universitas tujuan relevan langsung dengan rencana pasca-studi.',
    ],
    rubric: [
      'Masalah nasional/daerah yang diangkat spesifik dan didukung data atau pengalaman nyata',
      'Menjelaskan bukti nyata dampak/kepemimpinan yang sudah dilakukan sebelumnya',
      'Menunjukkan alasan kuat mengapa studi S2/S3 ini tidak tergantikan untuk menutup gap kompetensi',
      'Rencana kontribusi pasca-studi terbagi jelas (jangka pendek, menengah, panjang)',
      'Selaras dengan tema/kebijakan prioritas pembangunan Indonesia',
      'Bahasa lugas, reflektif, rendah hati, dan tidak melebih-lebihkan klaim',
    ],
  },
];
