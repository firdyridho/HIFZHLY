/**
 * ScholarlyStats — Color-blocked 2x2 architectural tone mosaic
 * Zero icon boxes, zero pill badges, zero resting shadows.
 * Animated via GSAP ScrollTrigger clip-path shutter + rolling tabular counter in LandingPage.
 */

export default function ScholarlyStats() {
  const STATS = [
    {
      target: '5.75',
      suffix: '%',
      decimals: 2,
      prefix: '',
      label: 'Word Error Rate (WER)',
      desc: 'Presisi model Whisper fine-tuned khusus fonetik dan makhraj bacaan tartil.',
      bgClass: 'bg-[#043D2E] text-white',
      mutedClass: 'text-emerald-200/80',
      labelClass: 'text-emerald-300',
    },
    {
      target: '47.3',
      suffix: '%',
      decimals: 1,
      prefix: '+',
      label: 'Retensi Memori Terbukti',
      desc: 'Keunggulan pengulangan berjarak adaptif berdasarkan meta-analisis 254 riset kognitif.',
      bgClass: 'bg-[#0F172A] text-white',
      mutedClass: 'text-slate-300',
      labelClass: 'text-emerald-400',
    },
    {
      target: '3',
      suffix: ' dtk',
      decimals: 0,
      prefix: '< ',
      label: 'Umpan Balik Instan',
      desc: 'Kecepatan penyelarasan Levenshtein per ayat menjaga kekhusyukan alur talaqqi.',
      bgClass: 'bg-slate-200/80 text-slate-900',
      mutedClass: 'text-slate-600',
      labelClass: 'text-emerald-900',
    },
    {
      target: '100',
      suffix: '%',
      decimals: 0,
      prefix: '',
      label: 'Mushaf Standar Kemenag',
      desc: 'Rasm Utsmani resmi EQuran.id v2 terintegrasi peta Mutasyabihat Tarteel QUL.',
      bgClass: 'bg-emerald-800 text-white',
      mutedClass: 'text-emerald-100/85',
      labelClass: 'text-emerald-200',
    },
  ];

  return (
    <section
      aria-labelledby="stats-heading"
      className="stats-mosaic-section py-20 sm:py-28 bg-[#FAF9F6] text-slate-900 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Anchor */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2
                id="stats-heading"
                className="stats-heading-reveal text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.08]"
              >
                Presisi Algoritma, Terukur Secara Ilmiah.
              </h2>
              <p className="stats-desc-reveal text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-[44ch]">
                Setiap baris kode di Hifzhly dirancang untuk menggantikan kira-kira dalam murojaah dengan perhitungan retensi dan keselarasan fonetik yang bisa diaudit.
              </p>
            </div>

            <div className="pt-4">
              <p className="text-[14px] font-semibold text-slate-800">
                Standar Rujukan Ilmiah
              </p>
              <p className="text-[14px] text-slate-500 mt-1 leading-relaxed max-w-[40ch]">
                Menggabungkan Distributed Practice (Cepeda et al.), Free Spaced Repetition Scheduler (FSRS), dan standar pentashihan LPMQ.
              </p>
            </div>
          </div>

          {/* Right 2x2 Tonal Color-Blocked Mosaic */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 rounded-3xl overflow-hidden">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className={`stats-mosaic-tile p-7 sm:p-8 flex flex-col justify-between min-h-[210px] sm:min-h-[240px] ${stat.bgClass}`}
              >
                <div className="space-y-2">
                  <div className="text-[clamp(2.5rem,4.5vw,3.75rem)] font-black tracking-tight leading-none tabular-nums">
                    {stat.prefix && <span>{stat.prefix}</span>}
                    <span
                      className="stats-counter-num"
                      data-target={stat.target}
                      data-decimals={stat.decimals}
                    >
                      {stat.target}
                    </span>
                    {stat.suffix && <span>{stat.suffix}</span>}
                  </div>
                  <p className={`text-sm font-bold ${stat.labelClass}`}>
                    {stat.label}
                  </p>
                </div>

                <p className={`text-[14px] leading-relaxed mt-6 ${stat.mutedClass}`}>
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
