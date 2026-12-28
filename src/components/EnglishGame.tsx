import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Hand } from 'lucide-react';
import { ANIMALS, ENGLISH_CARDS, EnglishCard } from '../lib/gameData';
import { sound } from '../lib/audio';
import { DifficultyLevel, LanguageMode } from '../lib/storage';
import { CelebrationBurst } from './CelebrationBurst';
import { CountingItemSVG, SunMascot, ToyShapeSVG } from './ToyShapes';
import { ExtraAnimalSVG } from './ExtraAnimalSVGs';

interface EnglishGameProps {
  difficulty: DifficultyLevel;
  language: LanguageMode;
  onEarnStar: (amount?: number) => void;
}

function CardVisual({ card }: { card: EnglishCard }) {
  const animal = ANIMALS.find((a) => a.id === card.visual);
  if (animal) {
    if (animal.image) {
      return (
        <img
          src={animal.image}
          alt={card.en}
          referrerPolicy="no-referrer"
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain mix-blend-multiply"
        />
      );
    }
    return <ExtraAnimalSVG id={animal.id} className="w-24 h-24 sm:w-28 sm:h-28" />;
  }
  if (card.visual === 'sun') return <SunMascot className="w-24 h-24 sm:w-28 sm:h-28" />;
  if (card.visual === 'hello') {
    return (
      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FDE68A] flex items-center justify-center text-[#B45309] shadow-inner">
        <Hand className="w-14 h-14 stroke-[2.2]" />
      </div>
    );
  }
  if (card.visual === 'heart') return <ToyShapeSVG shape="heart" fill="#EC4899" stroke="#BE185D" className="w-24 h-24 sm:w-28 sm:h-28" />;
  if (card.visual === 'star') return <ToyShapeSVG shape="star" fill="#F59E0B" stroke="#B45309" className="w-24 h-24 sm:w-28 sm:h-28" />;
  if (card.visual === 'moon') return <ToyShapeSVG shape="moon" fill="#7C3AED" stroke="#5B21B6" className="w-24 h-24 sm:w-28 sm:h-28" />;
  if (card.visual === 'apple' || card.visual === 'orange' || card.visual === 'pear' || card.visual === 'butterfly') {
    return <CountingItemSVG kind={card.visual} counted={true} className="w-24 h-24 sm:w-28 sm:h-28" />;
  }
  const colorMap: Record<string, { fill: string; rim: string }> = {
    red: { fill: '#EF4444', rim: '#B91C1C' },
    blue: { fill: '#2563EB', rim: '#1D4ED8' },
    yellow: { fill: '#F59E0B', rim: '#B45309' },
    green: { fill: '#16A34A', rim: '#15803D' },
  };
  const swatch = colorMap[card.visual];
  if (swatch) {
    return (
      <span
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-md"
        style={{ backgroundColor: swatch.fill, boxShadow: `0 6px 0 ${swatch.rim}` }}
        aria-hidden="true"
      />
    );
  }
  return <SunMascot className="w-24 h-24" />;
}

export function EnglishGame({ difficulty, language, onEarnStar }: EnglishGameProps) {
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [nudgeId, setNudgeId] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const [burstPos, setBurstPos] = useState({ x: 50, y: 45 });
  const nextTimerRef = useRef<number | null>(null);

  const deck = useMemo(() => {
    if (difficulty === 'easy') return ENGLISH_CARDS.filter((c) => c.level === 'easy');
    if (difficulty === 'medium') return ENGLISH_CARDS.filter((c) => c.level === 'medium');
    return ENGLISH_CARDS.filter((c) => c.level === 'hard').slice(0, 6);
  }, [difficulty]);

  const [target, setTarget] = useState<EnglishCard>(deck[0]);
  const [message, setMessage] = useState('Toca una tarjeta para escuchar inglés');

  const pickNextQuiz = useCallback(
    (excludeId?: string) => {
      const pool = deck.filter((c) => c.id !== excludeId);
      const chosen = pool[Math.floor(Math.random() * pool.length)] || deck[0];
      setTarget(chosen);
      setMessage(`Find: ${chosen.en}`);
      window.setTimeout(() => {
        sound.speak(`Find: ${chosen.en}`, { lang: 'en-US' });
      }, 220);
    },
    [deck]
  );

  useEffect(() => {
    if (mode === 'quiz') {
      pickNextQuiz();
    } else {
      setMessage(
        language === 'en'
          ? 'Tap a card to learn words!'
          : 'Toca una tarjeta para escuchar inglés'
      );
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
    }
    return () => {
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
    };
  }, [mode, difficulty, language, pickNextQuiz]);

  const handleTapCard = (card: EnglishCard, event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

    setActiveId(card.id);
    window.setTimeout(() => setActiveId((prev) => (prev === card.id ? null : prev)), 560);

    if (mode === 'learn') {
      sound.playTap();
      setMessage(`${card.en} · ${card.es}`);
      setBurstPos({ x, y });
      setBurst((b) => b + 1);
      // Always speak the English word clearly first, then Spanish meaning
      sound.speakBilingual(card.es, `${card.en}. ${card.phraseEn}`, 'both');
      return;
    }

    if (card.id === target.id) {
      sound.playCelebration();
      setBurstPos({ x, y });
      setBurst((b) => b + 1);
      setMessage(`¡Awesome! ${card.en} = ${card.es}`);
      onEarnStar(difficulty === 'hard' ? 2 : 1);
      sound.speak(`Awesome! ${card.en}!`, { lang: 'en-US' });

      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = window.setTimeout(() => {
        pickNextQuiz(card.id);
      }, 2200);
    } else {
      sound.playSoftNudge();
      setNudgeId(card.id);
      window.setTimeout(() => setNudgeId((prev) => (prev === card.id ? null : prev)), 380);
      setMessage(`That is ${card.en} (${card.es}). Find: ${target.en}`);
      sound.speak(`That is ${card.en}. Find ${target.en}`, { lang: 'en-US' });
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-10">
      <CelebrationBurst trigger={burst} originX={burstPos.x} originY={burstPos.y} />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3A2D]">
            {message}
          </h2>
          {mode === 'quiz' && (
            <button
              type="button"
              onClick={() => sound.speak(`Find: ${target.en}`, { lang: 'en-US' })}
              className="toy-press shrink-0 w-12 h-12 rounded-2xl bg-[#F59E0B] text-white flex items-center justify-center shadow-[0_4px_0_#B45309] cursor-pointer"
              aria-label="Listen again"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 p-1.5 bg-white/90 rounded-2xl shadow-sm border border-[#DCE5D8]">
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setMode('learn');
            }}
            className={`px-5 py-2.5 rounded-xl font-display text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'learn'
                ? 'bg-[#16A34A] text-white shadow-[0_3px_0_#15803D]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            Aprender
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setMode('quiz');
            }}
            className={`px-5 py-2.5 rounded-xl font-display text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'quiz'
                ? 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            Quiz
          </button>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
        {deck.map((card) => {
          const isActive = activeId === card.id;
          const isNudging = nudgeId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={(e) => handleTapCard(card, e)}
              className={`toy-press group w-[45%] sm:w-[30%] max-w-[260px] rounded-[28px] border-2 ${card.border} ${card.bg} ${card.shadow} p-4 sm:p-5 flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/25 ${
                isActive ? 'animate-happy-wiggle' : ''
              } ${isNudging ? 'animate-gentle-nudge' : ''}`}
            >
              <div className="w-full h-28 sm:h-32 rounded-2xl bg-white/75 flex items-center justify-center overflow-hidden p-2">
                <CardVisual card={card} />
              </div>
              <div className="text-center pt-1">
                <span className="block font-display text-2xl font-bold text-[#1B3A2D] leading-tight">
                  {card.en}
                </span>
                <span className="block text-sm font-bold text-[#5C7567]">
                  {card.es}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
