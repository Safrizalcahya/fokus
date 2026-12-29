import { ArrowRight, CalendarDays, CheckCircle2, Compass, Target } from 'lucide-react';

interface LandingAuthViewProps {
  onSignIn: () => void;
  signingIn: boolean;
  authError: string | null;
}

const HERO_IMAGE = '/src/assets/images/study_workspace_calm_1798542181860.jpg';

export function LandingAuthView({
  onSignIn,
  signingIn,
  authError,
}: LandingAuthViewProps) {
  return (
    <div className="min-h-screen bg-[#F6F8FA] text-[#0F172A] flex flex-col">
      {/* Top Bar — 3-Zone Contract */}
      <header className="w-full border-b border-[#E2E8F0] bg-white">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <span className="text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0">
            JalurFokus
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
            <a href="#strategi" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              Strategi Triage
            </a>
            <a href="#jadwal" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              Jadwal Harian
            </a>
            <a href="#latihan" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              Lab Latihan
            </a>
          </nav>
          <button
            type="button"
            onClick={onSignIn}
            disabled={signingIn}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {signingIn ? 'Menghubungkan...' : 'Masuk dengan Google'}
          </button>
        </div>
      </header>

      {/* Main Split Hero */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 lg:py-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#475569] mb-3 tracking-wide">
              IELTS · LoA Unconditional · LPDP Batch 1 · SKD CPNS
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F172A] leading-[1.15] mb-5">
              Empat target besar sekaligus, tanpa panik dan tetap terarah.
            </h1>
            <p className="text-base text-[#475569] leading-relaxed mb-8 max-w-xl">
              Susun ulang prioritas belajarmu dari yang paling mendesak: kunci skor IELTS lebih dulu, rapikan jalur LoA dan berkas LPDP Batch 1, lalu manfaatkan latihan silang TBS LPDP dan TIU CPNS agar hemat waktu dan bebas burnout.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onSignIn}
                disabled={signingIn}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <span>{signingIn ? 'Menghubungkan akun...' : 'Mulai Atur Jadwal Saya'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#strategi"
                className="px-4 py-3 text-sm font-medium text-[#334155] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
              >
                Lihat cara kerja
              </a>
            </div>

            {authError && (
              <p className="mt-4 text-sm text-[#B91C1C]" role="alert">
                {authError}
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-gradient-to-br from-[#E2E8F0] to-[#F1F5F9] relative">
              <img
                src={HERO_IMAGE}
                alt="Meja belajar minimalis dan tenang untuk persiapan IELTS, LPDP, dan CPNS"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Full-width 4-column Triage Summary */}
        <section id="strategi" className="mt-16 pt-10 border-t border-[#E2E8F0]">
          <div className="max-w-2xl mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0F172A] mb-2">
              Urutan prioritas yang bikin pikiran lebih tenang
            </h2>
            <p className="text-sm text-[#475569]">
              Bukan semua dikerjakan berat bersamaan. Sistem membagi porsi energi harian sesuai bottleneck nyata.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <div className="text-xs font-mono font-medium text-[#1D4ED8] mb-2 tabular-nums">
                01. Prioritas P0 · IELTS
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                Kunci skor lebih dulu
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                IELTS adalah pintu masuk utama untuk LPDP Batch 1 sekaligus syarat mengubah Conditional menjadi Unconditional LoA.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <div className="text-xs font-mono font-medium text-[#047857] mb-2 tabular-nums">
                02. Prioritas P0/P1 · LoA
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                Lacak status kampus
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Pantau tenggat pendaftaran, syarat band minimal, dan simpan minimal 1 kampus cadangan dengan proses LoA cepat.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <div className="text-xs font-mono font-medium text-[#B45309] mb-2 tabular-nums">
                03. Irisan Cerdas · LPDP
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                TBS LPDP ≡ TIU CPNS
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Satu sesi latihan penalaran verbal dan kuantitatif otomatis melatih dua ujian sekaligus agar hemat jam belajar.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <div className="text-xs font-mono font-medium text-[#6D28D9] mb-2 tabular-nums">
                04. Ritme Harian · CPNS
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                Cicil TWK & TKP ringan
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Latihan singkat 25–30 menit rutin untuk menjaga insting pelayanan publik dan logika kebangsaan tanpa menguras energi.
              </p>
            </div>
          </div>
        </section>

        {/* Feature Overview */}
        <section id="jadwal" className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <CalendarDays className="w-5 h-5 text-[#1E3A5F] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                Jadwal Mingguan Adaptif
              </h3>
              <p className="text-sm text-[#475569]">
                Pilih Mode Santai, Seimbang, atau Sprint sesuai waktu luangmu, lengkap dengan timer fokus per sesi.
              </p>
            </div>
          </div>
          <div id="latihan" className="flex items-start gap-3">
            <Target className="w-5 h-5 text-[#1E3A5F] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                Latihan Soal + Pembahasan
              </h3>
              <p className="text-sm text-[#475569]">
                Simulasi mini IELTS Reading, Grammar, CPNS TWK, TIU, TKP bobot 1–5, TBS LPDP, hingga Writing Studio.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#1E3A5F] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                Tersimpan Otomatis
              </h3>
              <p className="text-sm text-[#475569]">
                Semua progres checklist, draf esai, dan riwayat skor latihan terhubung aman ke akun Google milikmu.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4" />
            <span>JalurFokus — Ruang persiapan terpadu beasiswa & karier ASN</span>
          </div>
          <span>Data pribadi tersimpan per akun & hanya dapat diakses oleh Anda.</span>
        </div>
      </footer>
    </div>
  );
}
