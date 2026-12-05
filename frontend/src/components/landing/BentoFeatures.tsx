import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  Check,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export default function BentoFeatures() {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isActiveWave, setIsActiveWave] = useState(false);

  return (
    <section
      aria-labelledby="features-heading"
      className="bento-features-section py-20 sm:py-28 bg-white text-slate-900 overflow-x-clip relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Editorial 2-Column Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <h2
              id="features-heading"
              className="bento-heading-reveal text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.08] max-w-[18ch]"
            >
              Empat Instrumen Inti Penjaga Kemutqinan.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-[44ch]">
              Integrasi penuh antara pengenalan suara on-device, mushaf standar Kemenag RI, dan penjadwalan kognitif FSRS dalam satu ekosistem latihan.
            </p>
          </div>
        </div>

        {/* Asymmetric Interactive Showcase Grid */}
        <div className="bento-grid-container grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 perspective-1000">
          {/* SPECIMEN 1 (7-col): Voice Levenshtein Alignment + Live Frequency Waveform */}
          <div className="bento-card-item lg:col-span-7 bg-[#FAF9F6] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div
              onMouseEnter={() => setIsActiveWave(true)}
              onMouseLeave={() => setIsActiveWave(false)}
              onClick={() => setIsActiveWave((p) => !p)}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Evaluasi Suara Kata demi Kata
                </h3>
                <span className="text-[13px] font-semibold text-emerald-800">
                  Akurasi WER &lt; 5.75%
                </span>
              </div>

              <p className="text-[15px] text-slate-600 leading-relaxed max-w-[54ch]">
                Penyejajaran Levenshtein memetakan substitusi huruf, keliru harakat, maupun kata yang terlewat secara langsung dalam hitungan detik.
              </p>

              {/* Real Working Product UI Fragment */}
              <div
                data-ui="true"
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 space-y-3 cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span className="font-semibold text-slate-800">
                    Visualizer Gelombang 16 kHz Mono
                  </span>
                  <span className="text-emerald-800 font-semibold">
                    {isActiveWave ? 'Menangkap Frekuensi Vokal' : 'Ketuk atau Arahkan Kursor'}
                  </span>
                </div>

                <div
                  className="flex items-center justify-between h-11 px-1 gap-1 sm:gap-1.5"
                  aria-hidden="true"
                >
                  {[28, 55, 40, 85, 70, 35, 80, 95, 55, 45, 65, 75, 50, 60, 38, 80, 65, 48].map(
                    (h, i) => (
                      <span
                        key={i}
                        className={`w-full rounded-full transition-[height,background-color] duration-300 ${
                          isActiveWave ? 'bg-emerald-700' : 'bg-slate-300'
                        }`}
                        style={{
                          height: isActiveWave
                            ? `${Math.min(100, Math.max(25, h + Math.sin(i + 1) * 22))}%`
                            : `${h * 0.42}%`,
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-[13px] text-slate-600 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Zero Server Audio Storage</span>
              </div>
              <Link
                to="/app"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-900 text-white font-semibold text-[13px] transition-colors"
              >
                <span>Uji Murojaah</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* SPECIMEN 2 (5-col): Mutasyabihat Twin-Verse Comparator */}
          <div className="bento-card-item lg:col-span-5 bg-[#043D2E] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Peringatan Mutasyabihat
                </h3>
                <span className="text-[13px] font-semibold text-emerald-200">
                  Tarteel QUL
                </span>
              </div>

              <p className="text-[15px] text-emerald-100/85 leading-relaxed">
                Mencegah ayat berirama serupa tertukar atau melompat surah dengan indikator pembanding tepat sebelum lisan tergelincir.
              </p>

              {/* Twin Verse Panel */}
              <div
                data-ui="true"
                className="p-4 sm:p-5 rounded-2xl bg-emerald-950/70 border border-emerald-700/60 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-semibold text-emerald-200">
                  <span>QS. An-Naba' 78:1</span>
                  <span className="text-emerald-400">vs</span>
                  <span>QS. Al-Mursalat 77:1</span>
                </div>
                <p
                  className="font-quran text-xl sm:text-2xl text-right text-white leading-[2]"
                  dir="rtl"
                >
                  عَمَّ يَتَسَآءَلُونَ ۝١{' '}
                  <span className="text-emerald-500 font-sans text-sm px-1">|</span>{' '}
                  وَالْمُرْسَلَٰتِ عُرْفًا ۝١
                </p>
                <p className="text-[13px] text-emerald-100/80 leading-relaxed">
                  Penanda wazan pembuka juz muncul seketika agar hafalan tetap pada jalur surah target.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[13px] text-emerald-200/80 font-medium">
                Standar Rasm Utsmani
              </span>
              <Link
                to="/app/mushaf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-semibold text-[13px] transition-colors"
              >
                <span>Buka Mushaf</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* SPECIMEN 3 (5-col): Mutabaah Dawam & Scroll-Scrubbed Retention Bar */}
          <div className="bento-card-item lg:col-span-5 bg-[#FAF9F6] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Mutabaah Yaumi Otomatis
                </h3>
                <span className="text-[13px] font-semibold text-emerald-800">
                  Kurva FSRS
                </span>
              </div>

              <p className="text-[15px] text-slate-600 leading-relaxed">
                Rekaman tilawah dan murojaah langsung terarsip tanpa pencatatan manual, memetakan ayat mutqin dan jadwal ulang optimal.
              </p>

              {/* 7-Day Streak Widget */}
              <div
                data-ui="true"
                className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 space-y-4"
              >
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-slate-800">Konsistensi Pekanan</span>
                  <span className="font-bold text-emerald-800 tabular-nums">
                    7 Hari Beruntun
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-1 sm:gap-2">
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Ahd'].map((day, idx) => (
                    <div key={day} className="flex flex-col items-center gap-1.5">
                      <span className="text-[12px] text-slate-500 font-medium">{day}</span>
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                          idx <= 5
                            ? 'bg-emerald-700 text-white'
                            : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[13px] text-slate-700">
                    <span>Indeks Retensi</span>
                    <span className="font-bold text-slate-900 tabular-nums">88%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bento-retention-bar bg-emerald-700 h-full rounded-full origin-left"
                      style={{ width: '88%' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[13px] text-slate-600 font-medium">
                Buku Mutabaah Digital
              </span>
              <Link
                to="/app/mutabaah"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-900 text-white font-semibold text-[13px] transition-colors"
              >
                <span>Lihat Mutabaah</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* SPECIMEN 4 (7-col): Tajwid Academy Interactive Question */}
          <div className="bento-card-item lg:col-span-7 bg-[#FAF9F6] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Tajwid Academy &amp; Kaidah Lisan
                </h3>
                <span className="text-[13px] font-semibold text-emerald-800">
                  Makharijul Huruf
                </span>
              </div>

              <p className="text-[15px] text-slate-600 leading-relaxed max-w-[54ch]">
                Dilengkapi latihan interaktif hukum nun sukun, mim sukun, mad, dan qalqalah beserta audio rujukan makhraj per kaidah.
              </p>

              {/* Interactive Quiz Fragment */}
              <div
                data-ui="true"
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span className="font-semibold text-slate-800">
                    Uji Kaidah Langsung
                  </span>
                  <span className="text-slate-500">Bab Nun Sukun &amp; Tanwin</span>
                </div>

                <p className="text-[14px] sm:text-[15px] font-semibold text-slate-800 leading-relaxed">
                  Pada lafal{' '}
                  <span
                    className="font-quran text-2xl px-2.5 py-0.5 bg-slate-50 rounded-lg border border-slate-200 font-normal inline-block align-middle mx-1"
                    dir="rtl"
                  >
                    مَن يَقُولُ
                  </span>
                  hukum tajwid apa yang berlaku?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 0, label: 'Idgham Bighunnah', correct: true },
                    { id: 1, label: 'Idzhar Halqi', correct: false },
                    { id: 2, label: 'Ikhfa Haqiqi', correct: false },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOption(opt.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-left transition-colors border cursor-pointer ${
                        selectedOption === opt.id
                          ? opt.correct
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-rose-700 text-white border-rose-700'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {selectedOption !== null && (
                  <div
                    className={`p-3 rounded-xl text-[13px] leading-relaxed ${
                      selectedOption === 0
                        ? 'bg-emerald-50 text-emerald-950 border border-emerald-200'
                        : 'bg-amber-50 text-amber-950 border border-amber-200'
                    }`}
                  >
                    {selectedOption === 0 ? (
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <strong>Tepat.</strong> Nun sukun (نْ) bertemu huruf ya (ي) dibaca melebur disertai dengung ghunnah 2 harakat.
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <strong>Kurang tepat.</strong> Nun sukun bertemu huruf ya (ي) merupakan kaidah Idgham Bighunnah.
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[13px] text-slate-600 font-medium">
                8 Kaidah Tajwid Interaktif
              </span>
              <Link
                to="/app/tajwid"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-900 text-white font-semibold text-[13px] transition-colors"
              >
                <span>Buka Tajwid Academy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
