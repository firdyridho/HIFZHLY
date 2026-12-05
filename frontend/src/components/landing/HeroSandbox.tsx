import { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';

interface RecitationWord {
  arabic: string;
  transliteration: string;
  rule: string;
  status: 'pending' | 'active' | 'correct' | 'substituted';
  mistakeInfo?: string;
}

const ACCURATE_WORDS: RecitationWord[] = [
  { arabic: 'عَمَّ', transliteration: "'Amma", rule: 'Ghunnah Musyaddadah', status: 'pending' },
  { arabic: 'يَتَسَآءَلُونَ', transliteration: 'Yatasaa-aluun', rule: 'Madd Wajib Muttashil', status: 'pending' },
  { arabic: 'عَنِ', transliteration: "'Ani", rule: 'Harf Jar', status: 'pending' },
  { arabic: 'النَّبَإِ', transliteration: 'An-Naba-i', rule: 'Al-Syamsiyyah', status: 'pending' },
  { arabic: 'الْعَظِيمِ', transliteration: "Al-'Azhiim", rule: "Madd 'Aridh Lissukun", status: 'pending' },
];

const MISTAKE_SIMULATION_WORDS: RecitationWord[] = [
  { arabic: 'عَمَّ', transliteration: "'Amma", rule: 'Ghunnah Musyaddadah', status: 'pending' },
  {
    arabic: 'يَتَسَآءَلُونَ',
    transliteration: 'Yatasaa-aluu',
    rule: 'Madd Wajib Muttashil',
    status: 'pending',
    mistakeInfo: 'Pelafalan: يَتَسَاءَلُ (Huruf nun akhir terlewat)',
  },
  { arabic: 'عَنِ', transliteration: "'Ani", rule: 'Harf Jar', status: 'pending' },
  { arabic: 'النَّبَإِ', transliteration: 'An-Naba-i', rule: 'Al-Syamsiyyah', status: 'pending' },
  { arabic: 'الْعَظِيمِ', transliteration: "Al-'Azhiim", rule: "Madd 'Aridh Lissukun", status: 'pending' },
];

export default function HeroSandbox() {
  const [simulationMode, setSimulationMode] = useState<'accurate' | 'mistake'>('accurate');
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [accuracyScore, setAccuracyScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [inspectedWordIdx, setInspectedWordIdx] = useState<number | null>(null);

  const words = simulationMode === 'accurate' ? ACCURATE_WORDS : MISTAKE_SIMULATION_WORDS;
  const targetScore = simulationMode === 'accurate' ? 98.8 : 84.5;

  useEffect(() => {
    if (!isPlaying || isCompleted) return;

    const timer = setTimeout(() => {
      if (currentWordIndex < words.length) {
        setCurrentWordIndex((prev) => prev + 1);
        const progressRatio = (currentWordIndex + 1) / words.length;
        setAccuracyScore(Math.round(progressRatio * targetScore * 10) / 10);
      } else {
        setIsCompleted(true);
        setIsPlaying(false);
      }
    }, 950);

    return () => clearTimeout(timer);
  }, [isPlaying, currentWordIndex, isCompleted, words.length, targetScore]);

  const handleRestart = () => {
    setCurrentWordIndex(0);
    setAccuracyScore(0);
    setIsCompleted(false);
    setIsPlaying(true);
    setInspectedWordIdx(null);
  };

  const toggleMode = (mode: 'accurate' | 'mistake') => {
    setSimulationMode(mode);
    setCurrentWordIndex(0);
    setAccuracyScore(0);
    setIsCompleted(false);
    setIsPlaying(true);
    setInspectedWordIdx(null);
  };

  const activeWordIndexToShow =
    inspectedWordIdx !== null
      ? inspectedWordIdx
      : isPlaying && currentWordIndex < words.length
        ? currentWordIndex
        : words.length - 1;

  const inspectedWord = words[activeWordIndexToShow] || words[0];
  const inspectedIsMistake = simulationMode === 'mistake' && activeWordIndexToShow === 1;

  return (
    <div
      data-ui="true"
      className="w-full max-w-xl bg-white text-slate-900 rounded-3xl p-4 sm:p-6"
    >
      {/* Top Status & Live Audio Waveform Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-200 ${
              isPlaying ? 'bg-emerald-600' : 'bg-slate-400'
            }`}
          />
          <span className="text-[13px] font-semibold text-slate-900 truncate">
            {isPlaying
              ? 'Menyimak Pelafalan...'
              : isCompleted
                ? 'Evaluasi Selesai'
                : 'Simulasi Dijeda'}
          </span>
          <span className="text-[12px] text-slate-400 hidden sm:inline">
            16 kHz Mono
          </span>
        </div>

        {/* Waveform Bars */}
        <div className="flex items-end space-x-1 h-5 px-1 shrink-0" aria-hidden="true">
          {[40, 75, 55, 95, 60, 85, 45, 100, 65, 80, 50, 70].map((h, i) => (
            <span
              key={i}
              className={`w-0.5 rounded-full transition-[height,background-color] duration-200 ${
                isPlaying ? 'bg-emerald-700' : 'bg-slate-300'
              }`}
              style={{
                height: isPlaying
                  ? `${Math.max(20, (h * (((i + currentWordIndex) % 3) + 1)) / 3)}%`
                  : '20%',
              }}
            />
          ))}
        </div>
      </div>

      {/* Surah Label & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 text-[13px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-slate-900">QS. An-Naba' [78: 1–2]</span>
          <span className="text-slate-300">·</span>
          <span>Juz 'Amma</span>
        </div>

        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => toggleMode('accurate')}
            className={`px-2.5 py-1 text-[12px] font-semibold rounded-md transition-colors cursor-pointer ${
              simulationMode === 'accurate'
                ? 'bg-white text-emerald-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tartil Standar
          </button>
          <button
            type="button"
            onClick={() => toggleMode('mistake')}
            className={`px-2.5 py-1 text-[12px] font-semibold rounded-md transition-colors cursor-pointer ${
              simulationMode === 'mistake'
                ? 'bg-white text-emerald-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Uji Koreksi AI
          </button>
        </div>
      </div>

      {/* Quranic Verse Interactive Stage (Fully Contained — Zero Horizontal Clipping on 360px!) */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-4 sm:p-5 mb-4">
        <div
          className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-3 font-quran text-3xl sm:text-4xl text-slate-900 select-none leading-[2.1] text-center"
          dir="rtl"
        >
          {words.map((item, index) => {
            const isWordActive = index === currentWordIndex && isPlaying;
            const isWordEvaluated = index < currentWordIndex || isCompleted;
            const isMistake = simulationMode === 'mistake' && index === 1;
            const isInspected = inspectedWordIdx === index;

            let wordClass = 'text-slate-400 bg-transparent';
            if (isWordActive) {
              wordClass = 'text-emerald-950 bg-emerald-100 ring-2 ring-emerald-600';
            } else if (isWordEvaluated) {
              wordClass = isMistake
                ? 'text-rose-950 bg-rose-100 ring-1 ring-rose-400'
                : 'text-slate-900 bg-white border border-slate-200/80';
            }

            if (isInspected && !isWordActive) {
              wordClass += ' ring-2 ring-slate-900';
            }

            return (
              <span key={index} className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => setInspectedWordIdx(index)}
                  onMouseEnter={() => setInspectedWordIdx(index)}
                  onMouseLeave={() => setInspectedWordIdx(null)}
                  className={`px-2.5 sm:px-3 py-0.5 rounded-xl cursor-pointer transition-colors duration-200 ${wordClass}`}
                  aria-label={`Periksa kata ${item.transliteration}`}
                >
                  {item.arabic}
                </button>
                {index === 1 && (
                  <span
                    className="inline-block text-amber-700 mx-1.5 text-xl sm:text-2xl font-sans"
                    title="Akhir Ayat 1"
                  >
                    ۝١
                  </span>
                )}
                {index === 4 && (
                  <span
                    className="inline-block text-amber-700 mx-1.5 text-xl sm:text-2xl font-sans"
                    title="Akhir Ayat 2"
                  >
                    ۝٢
                  </span>
                )}
              </span>
            );
          })}
        </div>

        {/* Inline Responsive Word Inspection Panel (Never clips outside 360px screens!) */}
        <div className="mt-4 p-3 rounded-xl bg-white flex flex-wrap items-center justify-between gap-2 text-left text-[13px]">
          <div className="min-w-0 flex-1">
            <span className="font-bold text-slate-900 mr-2">
              {inspectedWord.transliteration}
            </span>
            <span className="text-slate-600">
              {inspectedWord.mistakeInfo || inspectedWord.rule}
            </span>
          </div>
          <span
            className={`text-[12px] font-bold shrink-0 ${
              inspectedIsMistake ? 'text-rose-700' : 'text-emerald-800'
            }`}
          >
            {inspectedIsMistake ? 'Perlu Koreksi' : 'Presisi'}
          </span>
        </div>

        <p className="text-[13px] text-slate-500 mt-2.5 leading-relaxed font-sans">
          "Tentang apakah mereka saling bertanya-tanya? Tentang berita yang besar (hari berbangkit)."
        </p>
      </div>

      {/* Live AI Metrics (Responsive Grid) */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 text-center font-sans">
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
          <span className="block text-[12px] text-slate-500 font-medium truncate">
            Akurasi
          </span>
          <span className="text-sm sm:text-lg font-bold text-slate-900 tabular-nums">
            {accuracyScore}%
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
          <span className="block text-[12px] text-slate-500 font-medium truncate">
            Algoritma
          </span>
          <span className="text-sm sm:text-lg font-bold text-slate-900 truncate block">
            Levenshtein
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
          <span className="block text-[12px] text-slate-500 font-medium truncate">
            Jadwal SRS
          </span>
          <span className="text-sm sm:text-lg font-bold text-emerald-800 tabular-nums">
            {simulationMode === 'accurate' ? '+3 Hari' : '+1 Hari'}
          </span>
        </div>
      </div>

      {isCompleted && (
        <div
          className={`p-3 rounded-xl mb-4 flex items-start gap-2.5 text-[13px] ${
            simulationMode === 'accurate'
              ? 'bg-emerald-50 text-emerald-950 border border-emerald-200'
              : 'bg-amber-50 text-amber-950 border border-amber-200'
          }`}
        >
          {simulationMode === 'accurate' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          )}
          <p className="leading-snug">
            {simulationMode === 'accurate'
              ? 'Hafalan lancar dan makhraj tepat. Ayat diproyeksikan otomatis ke interval review 3 hari berikutnya.'
              : 'Terdeteksi 1 ketidaksesuaian fonetik pada ayat 1. Jadwal murojaah diatur besok pagi untuk penguatan.'}
          </p>
        </div>
      )}

      {/* Controls Bar (Flex Wrap Prevents 360px Cramping) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-[13px] text-slate-600 font-sans">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold transition-colors cursor-pointer"
            title="Ulangi simulasi dari awal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-[12px] text-slate-600">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Suara Memory-Only</span>
        </div>
      </div>
    </div>
  );
}
