import { useState } from 'react';
import { Plus } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: 'Bagaimana kecerdasan buatan mengevaluasi suara tanpa ustadz tatap muka?',
    a: 'Hifzhly memadukan model speech recognition Whisper yang dioptimalkan untuk fonetik Al-Qur’an dengan algoritma jarak edit Levenshtein. Sistem menormalisasi teks Arab dan membandingkan setiap kata dengan rujukan Mushaf Madinah secara objektif untuk mendeteksi kata yang tertukar, terlewat, atau berlebih.',
  },
  {
    q: 'Apakah rekaman suara saya disimpan secara permanen di server?',
    a: 'Tidak. Privasi suara pengguna adalah prinsip utama kami. Audio rekaman hanya diproses di dalam memori selama evaluasi Levenshtein berlangsung (di bawah 3 detik) lalu langsung dibersihkan. Tidak ada arsip rekaman mentah yang disimpan ke database.',
  },
  {
    q: 'Apa perbedaan utama Hifzhly dengan aplikasi Al-Qur’an biasa?',
    a: 'Aplikasi konvensional berfungsi sebagai mushaf statis dan pemutar audio. Hifzhly adalah pendamping adaptif: menyimak bacaan Anda, menyorot kata yang keliru, menjadwalkan ulang ayat yang melemah lewat algoritma FSRS, serta memberi peringatan dini pada ayat Mutasyabihat.',
  },
  {
    q: 'Bagaimana fitur Mutasyabihat membantu menjaga hafalan agar tidak tertukar?',
    a: 'Ayat Mutasyabihat memiliki lafal awal, tengah, atau akhir yang mirip di surah berbeda. Mengacu pemetaan Tarteel QUL, Hifzhly menghadirkan indikator pembeda visual tepat sebelum kesalahan pindah surah terjadi.',
  },
  {
    q: 'Apakah platform Hifzhly nyaman dipakai di layar ponsel sekaligus mendukung audio offline?',
    a: 'Ya. Seluruh antarmuka dibangun responsif dari layar ponsel 360 px hingga monitor desktop lebar, dilengkapi unduhan audio per-surah ke penyimpanan perangkat agar tetap bisa dimurojaah tanpa koneksi internet.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="faq-section py-20 sm:py-28 bg-[#FAF9F6] text-slate-900 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Left Heading Column on Desktop */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-[1.08]"
            >
              Pertanyaan Umum.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-[38ch]">
              Penjelasan transparan mengenai cara kerja evaluasi fonetik, privasi suara memory-only, dan sains penjadwalan hafalan.
            </p>
          </div>

          {/* Right Filled Accordion Tiles */}
          <div className="lg:col-span-8 space-y-2.5 sm:space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className={`faq-tile-item rounded-2xl transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#043D2E] text-white'
                      : 'bg-white text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[68px] px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg cursor-pointer"
                  >
                    <span className="leading-snug">{faq.q}</span>
                    <Plus
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-emerald-200' : 'text-slate-500'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-6 text-[15px] text-emerald-100/90 leading-relaxed max-w-[64ch]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
