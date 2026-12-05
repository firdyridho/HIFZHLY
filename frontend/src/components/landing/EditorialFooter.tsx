import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { lenisScrollTo } from '@/lib/lenis';

export default function EditorialFooter() {
  const scrollToTop = () => {
    lenisScrollTo(0, { duration: 1.3 });
  };

  return (
    <footer className="bg-white text-slate-800 py-16 sm:py-24 selection:bg-emerald-100 selection:text-emerald-900 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
        {/* Quranic Verse — Quiet Scholarly Anchor */}
        <div className="max-w-3xl space-y-3">
          <p className="font-quran text-3xl sm:text-4xl text-emerald-950 leading-[2]" dir="rtl">
            وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            "Dan sungguh, telah Kami mudahkan Al-Qur'an untuk peringatan, maka adakah orang yang mau mengambil pelajaran?" — QS. Al-Qamar: 17
          </p>
        </div>

        {/* 4-Column Typographic Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-sm text-slate-600">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <img
                src="/logo saja.png"
                alt="Hifzhly"
                className="w-8 h-8 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-black text-slate-900 tracking-tight text-lg">
                Hifzhly
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-slate-600 max-w-sm">
              Platform asistensi murojaah Al-Qur'an berbasis pengenalan suara kata demi kata dan kurva retensi FSRS untuk menjaga kemutqinan hafalan.
            </p>
            <p className="text-[13px] text-slate-500 pt-1">
              Standar Mushaf Madinah &amp; Rasm Utsmani Lajnah Pentashihan Kemenag RI.
            </p>
          </div>

          {/* Col 2: Pilar Layanan */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Pilar Layanan</h3>
            <ul className="space-y-2.5 text-[14px] text-slate-600">
              <li>
                <Link to="/app/murojaah" className="hover:text-emerald-800 transition-colors block">
                  Murojaah Suara AI
                </Link>
              </li>
              <li>
                <Link to="/app/mushaf" className="hover:text-emerald-800 transition-colors block">
                  Mushaf Madinah &amp; Audio Offline
                </Link>
              </li>
              <li>
                <Link to="/app/tajwid" className="hover:text-emerald-800 transition-colors block">
                  Tajwid Academy Interaktif
                </Link>
              </li>
              <li>
                <Link to="/app/mutabaah" className="hover:text-emerald-800 transition-colors block">
                  Mutabaah &amp; Retensi FSRS
                </Link>
              </li>
              <li>
                <Link to="/app/doa" className="hover:text-emerald-800 transition-colors block">
                  Kumpulan Doa &amp; Adab
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Tim Pengembang */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Tim Pengembang</h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <Link to="/developers" className="group block">
                  <span className="font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors block">
                    Faeyza Ardellein Yaradhitya
                  </span>
                  <span className="text-[13px] text-slate-500 block mt-0.5">
                    Product Designer &amp; Islamic UX
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/developers" className="group block">
                  <span className="font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors block">
                    Firdy Ridho Fillah
                  </span>
                  <span className="text-[13px] text-slate-500 block mt-0.5">
                    Fullstack AI &amp; Systems Architect
                  </span>
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  to="/developers"
                  className="text-[14px] font-semibold text-emerald-800 hover:text-emerald-950 transition-colors inline-flex items-center gap-1"
                >
                  <span>Profil Pengembang</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Akses & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Akses &amp; Legal</h3>
            <ul className="space-y-2.5 text-[14px] text-slate-600">
              <li>
                <Link to="/download" className="hover:text-emerald-800 transition-colors block">
                  Unduh Aplikasi
                </Link>
              </li>
              <li>
                <Link to="/login?role=admin" className="hover:text-emerald-800 transition-colors block">
                  Portal Musyrif
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-emerald-800 transition-colors block">
                  Ketentuan Layanan
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-emerald-800 transition-colors block">
                  Privasi Suara Memory-Only
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-slate-500">
          <p>
            &copy; 2026 Hifzhly — Dikembangkan oleh{' '}
            <Link to="/developers" className="text-slate-800 hover:text-emerald-800 font-semibold transition-colors">
              Faeyza Ardellein Yaradhitya
            </Link>{' '}
            &amp;{' '}
            <Link to="/developers" className="text-slate-800 hover:text-emerald-800 font-semibold transition-colors">
              Firdy Ridho Fillah
            </Link>
            .
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="text-[13px] font-bold text-slate-600 hover:text-emerald-800 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
