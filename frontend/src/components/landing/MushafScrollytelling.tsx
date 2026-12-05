import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Mic, AlertTriangle, Calendar, Award } from 'lucide-react';
import { lenisScrollTo } from '@/lib/lenis';

gsap.registerPlugin(ScrollTrigger);

interface ArchStage {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Mic;
  accentBg: string;
  preview: React.ReactNode;
}

const STAGES: ArchStage[] = [
  {
    id: 'arch-stage-1',
    tag: 'Tahap Pertama',
    title: 'Penyejajaran Levenshtein Kata demi Kata',
    subtitle: 'Evaluasi Fonetik & Rasm Utsmani',
    description:
      'Setiap suku kata Arab yang dilafalkan dinormalisasi dan disejajarkan terhadap naskah Mushaf Madinah. Kekeliruan harakat atau huruf terlewat langsung ditandai tanpa jeda panjang.',
    icon: Mic,
    accentBg: 'bg-emerald-800 text-white',
    preview: (
      <div data-ui="true" className="space-y-3 font-sans">
        <div
          className="bg-slate-50 rounded-2xl p-4 sm:p-5 text-center border border-slate-200/80 font-quran text-2xl sm:text-3xl leading-[2.1]"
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
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-emerald-900 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Skor Presisi: 100/100 (Substitusi 0, Delesi 0, Insersi 0)</span>
        </div>
      </div>
    ),
  },
  {
    id: 'arch-stage-2',
    tag: 'Tahap Kedua',
    title: 'Peringatan Dini Ayat Mutasyabihat',
    subtitle: 'Standar Tarteel QUL (Quranic Universal Library)',
    description:
      'Penghafal kerap terpeleset pada ayat dengan lafal awal atau rima penutup serupa. Hifzhly menampilkan pembanding visual seketika sebelum lisan terlanjur berpindah surah.',
    icon: AlertTriangle,
    accentBg: 'bg-amber-700 text-white',
    preview: (
      <div data-ui="true" className="space-y-2.5 font-sans">
        <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-[13px] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-amber-950">
            <span>QS. An-Naba' [78: 1]</span>
            <span className="text-amber-700">vs</span>
            <span>QS. Al-Mursalat [77: 1]</span>
          </div>
          <p className="font-quran text-xl sm:text-2xl text-right text-slate-900 leading-[2]" dir="rtl">
            عَمَّ يَتَسَآءَلُونَ ۝١{' '}
            <span className="text-slate-400 font-sans text-sm px-1">|</span>{' '}
            وَالْمُرْسَلَٰتِ عُرْفًا ۝١
          </p>
        </div>
        <p className="text-[13px] text-slate-600">
          Catatan wazan serupa pada Juz 30 ditandai otomatis agar bacaan tidak melompat surah.
        </p>
      </div>
    ),
  },
  {
    id: 'arch-stage-3',
    tag: 'Tahap Ketiga',
    title: 'Jadwal Murojaah Adaptif FSRS',
    subtitle: 'Sains Kognitif & Kurva Lupa Ilmiah',
    description:
      'Mengacu riset Distributed Practice (Cepeda et al., 2006), sistem memproyeksikan jadwal ulang per ayat sebelum ingatan turun melewati ambang kelupaan kritis.',
    icon: Calendar,
    accentBg: 'bg-teal-800 text-white',
    preview: (
      <div data-ui="true" className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 text-[13px] text-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2 font-semibold">
          <span className="text-teal-950">Ease Factor (EF): 2.50 naik ke 2.60</span>
          <span className="font-bold text-emerald-800 tabular-nums">Interval: +7 Hari</span>
        </div>
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
          <div className="bg-teal-700 h-full rounded-full" style={{ width: '72%' }} />
        </div>
      </div>
    ),
  },
  {
    id: 'arch-stage-4',
    tag: 'Tahap Keempat',
    title: 'Mutabaah Digital & Status Mutqin',
    subtitle: 'Rekam Jejak Otomatis & Konsistensi',
    description:
      'Setiap sesi evaluasi memperbarui buku mutabaah secara otomatis. Menghitung konsistensi harian serta membedakan ayat yang telah kokoh mutqin dan ayat yang perlu perhatian.',
    icon: Award,
    accentBg: 'bg-slate-900 text-white',
    preview: (
      <div data-ui="true" className="flex flex-wrap items-center justify-between gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-[13px] font-sans">
        <span className="text-slate-600 font-medium">Status Kemutqinan Ayat</span>
        <span className="font-bold text-emerald-800">Terkonfirmasi Mutqin (Tier A)</span>
      </div>
    ),
  },
];

export default function MushafScrollytelling() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Scrub the vertical rail 1:1 with scroll through the section
      if (railFillRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 55%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.scrolly-stage-card', sectionRef.current);

      cards.forEach((card, idx) => {
        // Track active stage across both desktop and mobile
        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        // Subtle scroll-linked scale/opacity spotlight
        mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            card,
            { opacity: 0.55, scale: 0.96, y: 24 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.5,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 78%',
                end: 'top 35%',
                scrub: 0.6,
              },
            }
          );
        });

        mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToStage = (id: string, idx: number) => {
    setActiveIndex(idx);
    lenisScrollTo(`#${id}`, { offset: -96 });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="arsitektur-heading"
      className="py-20 sm:py-28 bg-[#FAF9F6] text-slate-900 overflow-x-clip relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Narrative & Stage Rail (Desktop Pinned Anchor) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <h2
                id="arsitektur-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-[1.08]"
              >
                Arsitektur Evaluasi Kata demi Kata.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-[42ch]">
                Gulir untuk menyelami cara kerja pengenalan fonetik, deteksi kemiripan ayat, hingga penjadwalan ulang otomatis.
              </p>
            </div>

            {/* Interactive Desktop/Tablet Stage Index with Vertical Scrubbed Beam */}
            <div className="relative pl-6 space-y-3 hidden lg:block">
              <div className="absolute left-1 top-1 bottom-1 w-[2px] bg-slate-200 rounded-full overflow-hidden">
                <div
                  ref={railFillRef}
                  className="w-full h-full bg-emerald-700 origin-top"
                  style={{ transform: 'scaleY(0)' }}
                />
              </div>

              {STAGES.map((st, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => jumpToStage(st.id, idx)}
                    className={`w-full text-left py-2.5 px-3.5 rounded-xl transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <span
                      className={`block text-[12px] font-semibold ${
                        isActive ? 'text-emerald-800' : 'text-slate-400'
                      }`}
                    >
                      {st.tag}
                    </span>
                    <span
                      className={`block text-sm font-bold leading-snug mt-0.5 ${
                        isActive ? 'text-slate-900' : 'text-slate-600'
                      }`}
                    >
                      {st.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Quick Jump Strip */}
            <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {STAGES.map((st, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => jumpToStage(st.id, idx)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-emerald-800 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {st.tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Scrollable Stage Cards */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-10">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isCurrent = activeIndex === idx;
              return (
                <article
                  key={stage.id}
                  id={stage.id}
                  className={`scrolly-stage-card scroll-mt-24 rounded-3xl p-6 sm:p-8 bg-white transition-colors duration-300 ${
                    isCurrent ? 'ring-2 ring-emerald-700/20' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${stage.accentBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[13px] font-bold text-emerald-800">
                          {stage.tag}
                        </span>
                        <span className="block text-[13px] text-slate-500">
                          {stage.subtitle}
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-3">
                    {stage.title}
                  </h3>

                  <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mb-6">
                    {stage.description}
                  </p>

                  {stage.preview}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
