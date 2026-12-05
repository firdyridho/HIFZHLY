import { useState } from 'react';
import { Calendar, Mic, Sparkles, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Step {
  id: number;
  orderLabel: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: typeof Calendar;
  mockupTitle: string;
  mockupContent: React.ReactNode;
}

export default function TimelineWorkflow() {
  const [activeStep, setActiveStep] = useState(0);

  const STEPS: Step[] = [
    {
      id: 0,
      orderLabel: 'Pertama',
      title: 'Buka Antrean Murojaah Hari Ini',
      subtitle: 'Tidak perlu bingung memilih surah yang harus diulang.',
      desc: 'Setiap kali membuka Hifzhly, penjadwalan Spaced Repetition langsung mengelompokkan ayat-ayat yang jatuh tempo sesuai riwayat kekuatan ingatan Anda.',
      icon: Calendar,
      mockupTitle: 'Antrean SRS Murojaah Hari Ini',
      mockupContent: (
        <div className="space-y-3 font-sans text-[13px]">
          <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-bold text-slate-900 block">QS. An-Naba' [78: 1–10]</span>
              <span className="text-slate-600 text-[12px]">Interval terakhir: 3 hari lalu</span>
            </div>
            <span className="px-2.5 py-1 bg-emerald-800 text-white font-semibold rounded-lg text-[12px]">
              Jatuh Tempo
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-bold text-slate-800 block">QS. An-Nazi'at [79: 1–5]</span>
              <span className="text-slate-500 text-[12px]">Interval terakhir: 7 hari lalu</span>
            </div>
            <span className="px-2.5 py-1 bg-slate-200 text-slate-700 font-semibold rounded-lg text-[12px]">
              Besok
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 1,
      orderLabel: 'Kedua',
      title: 'Lafalkan Bacaan Melalui Mikrofon',
      subtitle: 'Audio 16 kHz Mono dengan pemangkasan jeda otomatis.',
      desc: 'Ketuk tombol mikrofon dan mulai membaca. Sistem memangkas keheningan antar napas dan mengolah suara secara lokal di memori tanpa disimpan permanen.',
      icon: Mic,
      mockupTitle: 'Sesi Talaqqi Mandiri',
      mockupContent: (
        <div className="space-y-4 font-sans text-[13px] text-center py-2">
          <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-600/40 flex items-center justify-center text-emerald-800 mx-auto">
            <Mic className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="font-bold text-slate-900 block text-sm">Menyimak Ayat 1...</span>
            <span className="text-slate-500 text-[12px]">Durasi: 00:04 · 16.000 Hz Mono</span>
          </div>
          <p className="font-quran text-2xl text-slate-900 leading-[2]" dir="rtl">
            عَمَّ يَتَسَآءَلُونَ ۝١
          </p>
        </div>
      ),
    },
    {
      id: 2,
      orderLabel: 'Ketiga',
      title: 'Evaluasi Kata demi Kata Seketika',
      subtitle: 'Penyejajaran Levenshtein menganalisis ketepatan lafal.',
      desc: 'Dalam waktu kurang dari tiga detik, kata yang tepat, tertukar, atau terlewat ditandai jelas lengkap dengan persentase akurasi fonetik.',
      icon: Sparkles,
      mockupTitle: 'Laporan Evaluasi Instan',
      mockupContent: (
        <div className="space-y-3 font-sans text-[13px]">
          <div
            className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center font-quran text-2xl leading-[2]"
            dir="rtl"
          >
            <span className="text-emerald-950 bg-emerald-100 px-2.5 py-0.5 rounded-lg inline-block">
              عَمَّ
            </span>{' '}
            <span className="text-emerald-950 bg-emerald-100 px-2.5 py-0.5 rounded-lg inline-block">
              يَتَسَآءَلُونَ
            </span>{' '}
            <span className="text-amber-700 font-sans text-lg inline-block">۝١</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
              <span className="text-[12px] text-slate-600 block">Akurasi Kata</span>
              <span className="text-base font-bold text-emerald-900 tabular-nums">100%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[12px] text-slate-600 block">Keliru Huruf</span>
              <span className="text-base font-bold text-slate-900 tabular-nums">0 Kata</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      orderLabel: 'Keempat',
      title: 'Kurva Memori & Streak Bertambah',
      subtitle: 'Hafalan makin kokoh dan tercatat otomatis ke mutabaah.',
      desc: 'Ketika bacaan lancar, jadwal ulang otomatis didorong lebih panjang ke 7 hingga 14 hari ke depan. Konsistensi harian tetap terjaga tanpa beban.',
      icon: TrendingUp,
      mockupTitle: 'Pembaruan Kurva Mutqin',
      mockupContent: (
        <div className="space-y-3 font-sans text-[13px]">
          <div className="p-3.5 bg-teal-50 rounded-xl border border-teal-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" />
              <div>
                <span className="font-bold text-teal-950 block">Interval Diperbarui</span>
                <span className="text-teal-800 text-[12px]">Review berikutnya: +7 Hari</span>
              </div>
            </div>
            <span className="font-bold text-teal-900 tabular-nums">Mutqin 5/5</span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-700 font-medium">Konsistensi Harian</span>
            <span className="font-bold text-emerald-800 tabular-nums">+1 Hari (Total 8 Hari)</span>
          </div>
        </div>
      ),
    },
  ];

  const CurrentIcon = STEPS[activeStep].icon;

  return (
    <section
      aria-labelledby="workflow-heading"
      className="workflow-section py-20 sm:py-28 bg-white text-slate-900 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Balanced Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <h2
              id="workflow-heading"
              className="workflow-heading-reveal text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-[1.08] max-w-[18ch]"
            >
              Empat Langkah Menuju Hafalan yang Melekat.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-slate-600 leading-relaxed max-w-[42ch]">
              Rutinitas terstruktur lima belas menit setiap hari terbukti lebih menjaga kemutqinan dibanding menghafal tanpa jadwal pengulangan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Interactive Steps List */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStep(idx);
                    }
                  }}
                  aria-expanded={isActive}
                  className={`workflow-step-item p-5 sm:p-6 rounded-2xl transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#043D2E] text-white'
                      : 'bg-[#FAF9F6] text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-emerald-700 text-white'
                          : 'bg-white text-slate-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <span
                        className={`block text-[13px] font-semibold ${
                          isActive ? 'text-emerald-200' : 'text-emerald-800'
                        }`}
                      >
                        {step.orderLabel}
                      </span>
                      <h3 className="font-bold text-base sm:text-lg leading-snug">
                        {step.title}
                      </h3>
                      <p
                        className={`text-[14px] leading-relaxed ${
                          isActive ? 'text-emerald-100/90' : 'text-slate-600'
                        }`}
                      >
                        {isActive ? step.desc : step.subtitle}
                      </p>

                      {/* Inline Live UI Preview directly visible on Mobile & Tablet (< 1024px) when clicked */}
                      {isActive && (
                        <div className="lg:hidden mt-4 pt-4">
                          <div
                            data-ui="true"
                            className="bg-white text-slate-900 rounded-2xl p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between text-[13px] pb-1">
                              <span className="font-bold text-slate-900">{step.mockupTitle}</span>
                            </div>
                            {step.mockupContent}
                            <div className="pt-2">
                              <Link
                                to="/app"
                                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-800 hover:text-emerald-950"
                              >
                                <span>Coba Alur Ini</span>
                                <ArrowRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Live Simulation Screen on Desktop (>= 1024px) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div
              data-ui="true"
              className="workflow-preview-panel bg-[#FAF9F6] rounded-3xl border border-slate-200/90 p-7 space-y-6"
            >
              <div className="flex items-center justify-between pb-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center">
                    <CurrentIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {STEPS[activeStep].mockupTitle}
                  </span>
                </div>
                <span className="text-[13px] text-slate-500 font-medium">
                  Pratinjau Alur
                </span>
              </div>

              <div className="min-h-[220px] flex flex-col justify-center bg-white rounded-2xl p-5 border border-slate-200/70">
                {STEPS[activeStep].mockupContent}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[13px] text-slate-600 font-medium">
                  Tahap {activeStep + 1} dari {STEPS.length}
                </span>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm transition-colors"
                >
                  <span>Coba Alur Ini</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
