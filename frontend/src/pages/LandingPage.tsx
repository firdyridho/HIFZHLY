import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import LandingNavbar from '@/components/lightswind-pro/tubelight-navbar';
import HeroSandbox from '../components/landing/HeroSandbox';
import ScholarlyStats from '../components/landing/ScholarlyStats';
import MushafScrollytelling from '../components/landing/MushafScrollytelling';
import BentoFeatures from '../components/landing/BentoFeatures';
import TimelineWorkflow from '../components/landing/TimelineWorkflow';
import FaqSection from '../components/landing/FaqSection';
import ClosingCtaBanner from '../components/landing/ClosingCtaBanner';
import EditorialFooter from '../components/landing/EditorialFooter';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // Orchestrate 7 distinct Lenis-driven GSAP ScrollTrigger experiences
  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Animate motion only when user has not opted into reduced motion
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // SCENE 1: Hero Masked Line Entrance (under 1.0s settle)
        gsap.fromTo(
          '.hero-line-inner',
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.11,
            delay: 0.08,
          }
        );

        gsap.fromTo(
          '.hero-fade-group',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.08,
            delay: 0.25,
          }
        );

        // Hero shutter reveal on Emerald UI Stage (wrapper keeps inner chamfer polygon intact)
        gsap.fromTo(
          '.hero-stage-shell',
          { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0, y: 24 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: 'expo.out',
            delay: 0.15,
            clearProps: 'clipPath',
          }
        );

        // Hero subtle parallax drift across layers on scroll
        gsap.to('.hero-watermark-parallax', {
          yPercent: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: '#simulasi',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        // SCENE 2: Velocity-Reactive Dual-Track Marquee Ribbon
        gsap.to('.marquee-track-left', {
          xPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-marquee-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        gsap.to('.marquee-track-right', {
          xPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-marquee-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        const skewSetter = gsap.quickTo('.marquee-velocity-wrap', 'skewX', {
          duration: 0.35,
          ease: 'power3.out',
        });

        ScrollTrigger.create({
          trigger: '.kinetic-marquee-section',
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const clampedSkew = gsap.utils.clamp(-3.5, 3.5, self.getVelocity() / -350);
            skewSetter(clampedSkew);
          },
          onLeave: () => skewSetter(0),
          onLeaveBack: () => skewSetter(0),
        });

        // SCENE 3: Color-Blocked Stats Mosaic Shutter + Tabular Counter
        gsap.fromTo(
          '.stats-mosaic-tile',
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.95,
            ease: 'expo.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: '.stats-mosaic-section',
              start: 'top 78%',
              once: true,
            },
          }
        );

        const counters = pageRef.current?.querySelectorAll('.stats-counter-num');
        counters?.forEach((el) => {
          const target = parseFloat(el.getAttribute('data-target') || '0');
          const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
          const proxy = { val: 0 };
          gsap.to(proxy, {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.stats-mosaic-section',
              start: 'top 78%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = decimals > 0 ? proxy.val.toFixed(decimals) : Math.round(proxy.val).toString();
            },
          });
        });

        // SCENE 4: Bento Capabilities Scroll-Linked Retention Meter
        gsap.fromTo(
          '.bento-retention-bar',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.bento-retention-bar',
              start: 'top 88%',
              once: true,
            },
          }
        );

        // SCENE 6: Manifesto Word-by-Word Luminance Scrub + Watermark Drift
        const quoteWords = pageRef.current?.querySelectorAll('.manifesto-word');
        if (quoteWords && quoteWords.length > 0) {
          gsap.fromTo(
            quoteWords,
            { color: 'rgba(255, 255, 255, 0.22)' },
            {
              color: 'rgba(255, 255, 255, 0.98)',
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: '.manifesto-quote-wrap',
                start: 'top 80%',
                end: 'bottom 45%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.to('.manifesto-watermark-drift', {
          yPercent: -28,
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });

        // SCENE 7: Closing CTA Fanned Physical Card Separation
        gsap.fromTo(
          '.cta-card-back',
          { rotate: -4, y: 18 },
          {
            rotate: -11,
            y: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.closing-cta-section',
              start: 'top bottom',
              end: 'bottom center',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '.cta-card-front',
          { rotate: 2, y: 24 },
          {
            rotate: 7,
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '.closing-cta-section',
              start: 'top bottom',
              end: 'bottom center',
              scrub: 0.9,
            },
          }
        );

        // FAQ tiles subtle stagger rise
        gsap.fromTo(
          '.faq-tile-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.06,
            scrollTrigger: {
              trigger: '.faq-section',
              start: 'top 80%',
              once: true,
            },
          }
        );
      });

      // Desktop-only 3D perspective & split-stage enhancements (>= 1024px)
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-stage-shell', {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#simulasi',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.fromTo(
          '.bento-card-item',
          { rotateX: 8, y: 36, opacity: 0 },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'expo.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: '.bento-grid-container',
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.workflow-step-item',
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: '.workflow-section',
              start: 'top 78%',
              once: true,
            },
          }
        );
      });

      // Mobile & Tablet graceful non-overflow reveals (< 1024px)
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.bento-card-item',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: '.bento-grid-container',
              start: 'top 86%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.workflow-step-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.07,
            scrollTrigger: {
              trigger: '.workflow-section',
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const refreshId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(refreshId);
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const navItems = [
    { name: 'Simulasi AI', url: '#simulasi' },
    { name: 'Statistik', url: '#statistik' },
    { name: 'Instrumen', url: '#fitur' },
    { name: 'Arsitektur', url: '#arsitektur' },
    { name: 'Alur', url: '#alur' },
    { name: 'FAQ', url: '#faq' },
    { name: 'Pengembang', url: '/developers' },
  ];

  const rightActions = (
    <div className="flex items-center gap-2">
      <Link
        to="/download"
        className="text-[13px] font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg transition-colors"
      >
        Unduh
      </Link>
      <Link
        to="/login"
        className="text-[13px] font-semibold text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-lg transition-colors"
      >
        Masuk
      </Link>
      <Link
        to="/register"
        className="text-[13px] font-bold text-white bg-emerald-800 hover:bg-emerald-900 px-4 py-2 rounded-xl transition-colors"
      >
        Daftar Santri
      </Link>
    </div>
  );

  return (
    <div
      ref={pageRef}
      className="min-h-dvh bg-[#FAF9F6] text-slate-900 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-950 overflow-x-clip pt-16"
    >
      {/* Top Navbar with Lenis Scroll Progress Track */}
      <LandingNavbar items={navItems} rightActions={rightActions} />

      {/* ── SCENE 1: Editorial Split Hero + Chamfered Madinah Emerald Stage ── */}
      <section
        id="simulasi"
        className="relative scroll-mt-20 pt-10 sm:pt-14 lg:pt-20 pb-16 sm:pb-24 bg-[#FAF9F6] overflow-x-clip"
      >
        {/* Subtle Arabic Calligraphy Watermark */}
        <div
          aria-hidden="true"
          className="hero-watermark-parallax absolute right-0 sm:right-6 top-6 font-quran text-7xl sm:text-[130px] text-emerald-950/[0.035] pointer-events-none select-none whitespace-nowrap z-0"
        >
          اقْرَأْ وَارْتَقِ وَرَتِّلْ
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Typography & Action */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 sm:space-y-7 text-left">
              <h1 className="text-[clamp(2rem,4.9vw,4.25rem)] font-black text-slate-900 tracking-[-0.03em] leading-[1.06]">
                <span className="block overflow-hidden pb-1.5 -mb-1.5">
                  <span className="hero-line-inner block">Hafalan Kuat.</span>
                </span>
                <span className="block overflow-hidden pb-1.5 -mb-1.5 text-emerald-900">
                  <span className="hero-line-inner block">Presisi Per Kata.</span>
                </span>
              </h1>

              <p className="hero-fade-group text-base sm:text-lg text-slate-600 leading-relaxed max-w-[44ch]">
                Pendamping murojaah Al-Qur'an berbasis pengenalan suara real-time yang mendeteksi keliru huruf serta harakat, dipadukan jadwal ulang kurva memori FSRS ilmiah.
              </p>

              {/* Flat Rectangular Primary & Secondary Actions */}
              <div className="hero-fade-group pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/app"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[15px] transition-colors"
                >
                  <span>Mulai Murojaah Mandiri</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/app/tajwid"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-[15px] transition-colors"
                >
                  Tajwid Academy
                </Link>
              </div>

              {/* Clean Trust Indicators */}
              <div className="hero-fade-group pt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] text-slate-600 font-medium">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Standar Kemenag RI</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Peta Mutasyabihat Tarteel</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Privasi Suara Memory-Only</span>
                </span>
              </div>
            </div>

            {/* Right Column: Chamfered Deep Emerald Stage with Live Sandbox Fragment */}
            <div className="lg:col-span-6 w-full hero-stage-shell">
              <div
                className="relative bg-[#043D2E] p-5 sm:p-7 lg:p-8 rounded-3xl"
                style={{
                  clipPath: 'polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px)',
                }}
              >
                <div className="flex justify-center">
                  <HeroSandbox />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCENE 2: Velocity-Reactive Dual-Direction Kinetic Marquee Ribbon ── */}
      <section
        aria-label="Sorotan Teknologi Hifzhly"
        className="kinetic-marquee-section py-9 sm:py-12 bg-[#090D12] text-white overflow-hidden select-none"
      >
        <div className="marquee-velocity-wrap space-y-3 sm:space-y-4 will-change-transform">
          {/* Track 1: Bold Telemetry Words — Scrubs Left */}
          <div className="marquee-track-left flex whitespace-nowrap gap-6 sm:gap-8 text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white/15">
            <span>TARTIL AL-QUR'AN</span>
            <span className="text-emerald-400/50">/</span>
            <span>SPEECH RECOGNITION</span>
            <span className="text-emerald-400/50">/</span>
            <span>FSRS RETENTION</span>
            <span className="text-emerald-400/50">/</span>
            <span>RASM UTSMANI</span>
            <span className="text-emerald-400/50">/</span>
            <span>MEMORY-ONLY AUDIO</span>
            <span className="text-emerald-400/50">/</span>
            <span>TARTIL AL-QUR'AN</span>
            <span className="text-emerald-400/50">/</span>
            <span>SPEECH RECOGNITION</span>
          </div>

          {/* Track 2: Classical Arabic Calligraphy Ribbon — Scrubs Right */}
          <div
            className="marquee-track-right flex whitespace-nowrap gap-8 font-quran text-2xl sm:text-3xl lg:text-4xl text-emerald-400/35 -translate-x-12"
            dir="rtl"
          >
            <span>وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</span>
            <span className="text-white/25 font-sans">۞</span>
            <span>حِفْظُ اللِّسَانِ</span>
            <span className="text-white/25 font-sans">۞</span>
            <span>سَنَدُ الرِّوَايَةِ</span>
            <span className="text-white/25 font-sans">۞</span>
            <span>إِتْقَانُ التِّلَاوَةِ</span>
            <span className="text-white/25 font-sans">۞</span>
            <span>تَثْبِيتُ الصُّدُورِ</span>
            <span className="text-white/25 font-sans">۞</span>
            <span>وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</span>
          </div>
        </div>
      </section>

      {/* ── SCENE 3: Color-Blocked Scholarly Metrics Mosaic ── */}
      <div id="statistik" className="scroll-mt-20">
        <ScholarlyStats />
      </div>

      {/* ── SCENE 4: Interactive Capability Specimens ── */}
      <div id="fitur" className="scroll-mt-20">
        <BentoFeatures />
      </div>

      {/* ── SCENE 5: Pinned Split-Stage Evaluation Architecture ── */}
      <div id="arsitektur" className="scroll-mt-20">
        <MushafScrollytelling />
      </div>

      {/* ── SCENE 6: Word-by-Word Luminance Scrub Manifesto ── */}
      <section
        aria-label="Manifesto Talaqqi"
        className="manifesto-section py-24 sm:py-32 bg-[#090D12] text-white relative overflow-hidden select-none"
      >
        <div
          aria-hidden="true"
          className="manifesto-watermark-drift absolute -right-12 top-1/2 -translate-y-1/2 font-quran text-[110px] sm:text-[190px] text-white/[0.025] pointer-events-none whitespace-nowrap"
          dir="rtl"
        >
          إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 space-y-8">
          <p className="text-sm font-bold text-emerald-400">
            Manifesto Ilmiah &amp; Adab Talaqqi
          </p>

          <div className="manifesto-quote-wrap max-w-4xl">
            <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.24] text-slate-600">
              {[
                '"Al-Qur\'an',
                'diturunkan',
                'dengan',
                'tartil,',
                'dihafal',
                'dengan',
                'dawam,',
                'dan',
                'dijaga',
                'dengan',
                'sanad',
                'yang',
                'bersambung."',
              ].map((word, wIdx) => (
                <span key={wIdx} className="manifesto-word inline-block mr-2.5 sm:mr-3">
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <p className="text-base sm:text-lg text-slate-300 max-w-[54ch] leading-relaxed">
            Kecerdasan buatan kami hadirkan bukan untuk menggantikan Ustadz dan Musyrif, melainkan menjadi cermin mandiri yang menyimak lisan santri di sepertiga malam tanpa sebutir data suara pun tersimpan di server luar.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-slate-400 font-medium">
            <span>Riwayat Hafsh 'an 'Ashim</span>
            <span>Evaluasi Suara Memory-Only</span>
            <span>Penjadwalan FSRS v4.5</span>
          </div>
        </div>
      </section>

      {/* ── Interactive 4-Step Daily Murojaah Workflow ── */}
      <div id="alur" className="scroll-mt-20">
        <TimelineWorkflow />
      </div>

      {/* ── Sticky Editorial FAQ Section ── */}
      <div id="faq" className="scroll-mt-20">
        <FaqSection />
      </div>

      {/* ── SCENE 7: Closing CTA Banner with Fanned Card Parallax ── */}
      <ClosingCtaBanner />

      {/* ── Editorial Scholarly Footer ── */}
      <EditorialFooter />
    </div>
  );
}
