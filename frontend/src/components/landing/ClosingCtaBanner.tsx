import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ClosingCtaBanner() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="closing-cta-section py-16 sm:py-20 bg-[#FAF9F6] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[32px] bg-[#043D2E] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Copy & Primary Action */}
            <div className="lg:col-span-7 p-7 sm:p-12 lg:p-14 flex flex-col justify-center text-left space-y-5 sm:space-y-6">
              <h2
                id="cta-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-[1.08] max-w-[16ch]"
              >
                Jaga Hafalan Tetap Mutqin Setiap Hari.
              </h2>

              <p className="text-emerald-100/90 text-base leading-relaxed max-w-[44ch]">
                Mulai sesi murojaah mandiri dengan evaluasi bacaan kata demi kata, rujukan Mushaf Kemenag RI, dan penjadwalan kognitif FSRS secara gratis.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-bold text-[15px] transition-colors w-full sm:w-auto"
                >
                  <span>Daftar Akun Santri</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/app"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-800 text-white font-semibold text-[15px] transition-colors w-full sm:w-auto"
                >
                  Buka Aplikasi
                </Link>
              </div>
            </div>

            {/* Right Column: Centered Physical Santri Cards (Zero Horizontal Overflow on 360px Mobile) */}
            <div className="lg:col-span-5 relative w-full h-[270px] sm:h-[340px] lg:h-[400px] overflow-hidden select-none pointer-events-none">
              <div className="relative w-full h-full flex items-end justify-center lg:justify-end">
                {/* Back Card */}
                <div
                  data-ui="true"
                  className="cta-card-back absolute bottom-[-36px] left-1/2 -translate-x-[62%] lg:left-auto lg:right-[112px] lg:translate-x-0 w-56 sm:w-64 h-[290px] sm:h-[340px] rounded-3xl bg-slate-100 border border-white p-5 flex flex-col justify-between text-slate-900 origin-bottom"
                  style={{ transform: 'rotate(-9deg)' }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/logo saja.png" alt="Hifzhly" className="w-5 h-5 object-contain" />
                      <span className="font-bold text-slate-800 text-[13px]">AI Evaluator</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 my-auto">
                    <div className="flex items-center gap-1 h-8" aria-hidden="true">
                      {[40, 75, 55, 90, 60, 85, 45, 95, 70, 50].map((h, i) => (
                        <div
                          key={i}
                          className="w-1.5 bg-emerald-700/70 rounded-full"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <p className="text-[13px] text-slate-600 font-semibold">
                      Phoneme Match: 98.4%
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[13px] text-slate-600">
                    <span>FSRS Engine</span>
                    <span className="font-bold text-emerald-800">Level 5</span>
                  </div>
                </div>

                {/* Front Card */}
                <div
                  data-ui="true"
                  className="cta-card-front absolute bottom-[-40px] left-1/2 -translate-x-[30%] lg:left-auto lg:right-[24px] lg:translate-x-0 w-56 sm:w-64 h-[290px] sm:h-[340px] rounded-3xl bg-white border border-slate-100 p-5 flex flex-col justify-between text-slate-900 z-10 origin-bottom"
                  style={{ transform: 'rotate(5deg)' }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/logo saja.png" alt="Hifzhly" className="w-5 h-5 object-contain" />
                      <span className="font-black text-emerald-950 text-sm">Hifzhly</span>
                    </div>
                    <span className="text-[12px] font-bold text-emerald-800">Juz 30</span>
                  </div>

                  <div className="space-y-1 my-auto">
                    <p className="text-[13px] text-slate-500 font-medium">
                      Nomor Induk Santri
                    </p>
                    <p className="text-base font-black tracking-wide text-slate-900 tabular-nums">
                      HIF-2026-0891
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[12px] text-slate-500 font-medium">
                        Santri Mutqin
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        Ahmad Rayhan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
