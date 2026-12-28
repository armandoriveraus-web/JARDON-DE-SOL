import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { BUBBLE_COLORS, ColorItem } from '../lib/gameData';
import { sound } from '../lib/audio';
import { DifficultyLevel, LanguageMode } from '../lib/storage';
import { CelebrationBurst } from './CelebrationBurst';

type BalloonShape = 'classic' | 'heart' | 'star' | 'flower' | 'bear' | 'oval';

const BALLOON_SHAPES: BalloonShape[] = ['classic', 'heart', 'star', 'flower', 'bear', 'oval'];

interface Balloon {
  id: number;
  color: ColorItem;
  shape: BalloonShape;
  left: number;
  size: number;
  duration: number;
  delay: number;
  popping: boolean;
}

interface ColorsGameProps {
  difficulty: DifficultyLevel;
  language: LanguageMode;
  onEarnStar: (amount?: number) => void;
}

function BalloonGraphic({ balloon }: { balloon: Balloon }) {
  const gradId = `bln-${balloon.id}`;
  const { highlight, fill, rim } = balloon.color;

  return (
    <svg viewBox="0 0 120 154" className="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(0,0,0,0.12)]" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor={highlight} />
          <stop offset="68%" stopColor={fill} />
          <stop offset="100%" stopColor={rim} />
        </radialGradient>
      </defs>

      {/* Curly balloon string */}
      <path
        d="M60 106 Q53 119 62 130 Q68 139 58 150"
        stroke={rim}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.72"
      />

      {/* Balloon knot */}
      <path d="M54 104 L66 104 L62 96 L58 96 Z" fill={rim} />

      {/* 6 joyful balloon shapes */}
      {balloon.shape === 'classic' && (
        <>
          <path
            d="M60 10 C89 10 106 31 106 56 C106 81 82 99 60 100 C38 99 14 81 14 56 C14 31 31 10 60 10 Z"
            fill={`url(#${gradId})`}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeOpacity="0.65"
          />
          <ellipse cx="41" cy="34" rx="9" ry="15" transform="rotate(-24 41 34)" fill="#FFFFFF" opacity="0.58" />
        </>
      )}

      {balloon.shape === 'oval' && (
        <>
          <ellipse
            cx="60"
            cy="55"
            rx="38"
            ry="46"
            fill={`url(#${gradId})`}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeOpacity="0.65"
          />
          <ellipse cx="44" cy="32" rx="7.5" ry="14" transform="rotate(-18 44 32)" fill="#FFFFFF" opacity="0.58" />
        </>
      )}

      {balloon.shape === 'heart' && (
        <>
          <path
            d="M60 98 C24 78 12 52 16 32 C20 14 44 8 60 28 C76 8 100 14 104 32 C108 52 96 78 60 98 Z"
            fill={`url(#${gradId})`}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeOpacity="0.65"
          />
          <ellipse cx="36" cy="34" rx="7" ry="11" transform="rotate(-28 36 34)" fill="#FFFFFF" opacity="0.6" />
        </>
      )}

      {balloon.shape === 'star' && (
        <>
          <path
            d="M60 8 L74 34 L103 38 L82 59 L87 88 L60 76 L33 88 L38 59 L17 38 L46 34 Z"
            fill={`url(#${gradId})`}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="40" r="6" fill="#FFFFFF" opacity="0.55" />
        </>
      )}

      {balloon.shape === 'flower' && (
        <>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="60"
              cy="30"
              rx="18"
              ry="24"
              transform={`rotate(${deg} 60 55)`}
              fill={`url(#${gradId})`}
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeOpacity="0.6"
            />
          ))}
          <circle cx="60" cy="55" r="16" fill="#FFF7D6" opacity="0.92" />
          <circle cx="55" cy="50" r="4" fill="#FFFFFF" opacity="0.7" />
        </>
      )}

      {balloon.shape === 'bear' && (
        <>
          <circle cx="28" cy="24" r="17" fill={`url(#${gradId})`} stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.65" />
          <circle cx="92" cy="24" r="17" fill={`url(#${gradId})`} stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.65" />
          <ellipse cx="60" cy="58" rx="44" ry="40" fill={`url(#${gradId})`} stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.65" />
          <ellipse cx="42" cy="40" rx="8" ry="12" transform="rotate(-22 42 40)" fill="#FFFFFF" opacity="0.52" />
        </>
      )}
    </svg>
  );
}

export function ColorsGame({ difficulty, language, onEarnStar }: ColorsGameProps) {
  const [mode, setMode] = useState<'free' | 'target'>('free');
  const [bubbles, setBubbles] = useState<Balloon[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [burst, setBurst] = useState(0);
  const [burstPos, setBurstPos] = useState({ x: 50, y: 50 });
  const idRef = useRef(1);
  const poppedIdsRef = useRef<Set<number>>(new Set());
  const nextTargetTimerRef = useRef<number | null>(null);
  const speakTimerRef = useRef<number | null>(null);

  const activeColors = useMemo(() => {
    if (difficulty === 'easy') return BUBBLE_COLORS.slice(0, 3);
    if (difficulty === 'medium') return BUBBLE_COLORS.slice(0, 4);
    return BUBBLE_COLORS;
  }, [difficulty]);

  const [target, setTarget] = useState<ColorItem>(activeColors[0]);
  const [message, setMessage] = useState(
    language === 'en' ? 'Tap the balloons to pop them' : 'Toca los globos para explotarlos'
  );

  const clearTimers = useCallback(() => {
    if (nextTargetTimerRef.current) {
      window.clearTimeout(nextTargetTimerRef.current);
      nextTargetTimerRef.current = null;
    }
    if (speakTimerRef.current) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
  }, []);

  const createBalloon = useCallback(
    (forcedColor?: ColorItem, forcedShape?: BalloonShape): Balloon => {
      const color = forcedColor || activeColors[Math.floor(Math.random() * activeColors.length)];
      const shape = forcedShape || BALLOON_SHAPES[Math.floor(Math.random() * BALLOON_SHAPES.length)];
      const id = idRef.current++;
      // Slightly bigger minimum hit size on hard mode so kids can tap every moving balloon easily
      const sizeBase = difficulty === 'easy' ? 104 : difficulty === 'medium' ? 92 : 84;
      const speedBase = difficulty === 'easy' ? 10.5 : difficulty === 'medium' ? 8.4 : 6.8;
      return {
        id,
        color,
        shape,
        left: 11 + Math.random() * 78,
        size: sizeBase + Math.floor(Math.random() * 24),
        duration: speedBase + Math.random() * 3.0,
        delay: Math.random() * 0.35,
        popping: false,
      };
    },
    [activeColors, difficulty]
  );

  const speakTarget = useCallback(
    (next: ColorItem) => {
      sound.speakBilingual(
        `¡Explota un globo ${next.name.toLowerCase()}!`,
        `Pop a ${next.nameEn.toLowerCase()} balloon!`,
        language
      );
    },
    [language]
  );

  const chooseNewTarget = useCallback(
    (excludeId?: string) => {
      const pool = activeColors.filter((c) => c.id !== excludeId);
      const next = pool[Math.floor(Math.random() * pool.length)] || activeColors[0];
      setTarget(next);
      setMessage(
        language === 'en'
          ? `Pop a ${next.nameEn.toLowerCase()} balloon!`
          : `¡Explota un globo ${next.name.toLowerCase()}!`
      );
      if (speakTimerRef.current) window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = window.setTimeout(() => speakTarget(next), 200);

      setBubbles((prev) => {
        const hasTarget = prev.filter((b) => b.color.id === next.id && !b.popping).length;
        if (hasTarget >= 2) return prev;
        return [...prev.slice(-8), createBalloon(next), createBalloon(next)];
      });
    },
    [activeColors, createBalloon, language, speakTarget]
  );

  useEffect(() => {
    poppedIdsRef.current.clear();
    const initial = Array.from({ length: 8 }, (_, idx) => {
      const b = createBalloon(
        activeColors[idx % activeColors.length],
        BALLOON_SHAPES[idx % BALLOON_SHAPES.length]
      );
      return { ...b, delay: idx * 0.34 };
    });
    setBubbles(initial);
  }, [activeColors, createBalloon]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBubbles((prev) => {
        // Keep balloons currently in their 240ms pop burst so the animation always completes cleanly
        const liveCount = prev.filter((b) => !b.popping).length;
        const cap = difficulty === 'hard' ? 11 : 9;
        if (liveCount >= cap) return prev;
        const shouldForceTarget =
          mode === 'target' &&
          prev.filter((b) => !b.popping && b.color.id === target.id).length < 2;
        return [...prev, createBalloon(shouldForceTarget ? target : undefined)];
      });
    }, difficulty === 'hard' ? 1150 : 1500);
    return () => window.clearInterval(interval);
  }, [createBalloon, difficulty, mode, target]);

  useEffect(() => {
    clearTimers();
    if (mode === 'target') {
      chooseNewTarget();
    } else {
      setMessage(
        language === 'en' ? 'Tap the balloons to pop them' : 'Toca los globos para explotarlos'
      );
    }
    return clearTimers;
  }, [mode, difficulty, language, chooseNewTarget, clearTimers]);

  const handlePop = (bubble: Balloon, event: React.PointerEvent<HTMLButtonElement>) => {
    // Use onPointerDown so fast-moving balloons on Difícil mode ALWAYS pop instantaneously!
    event.preventDefault();
    event.stopPropagation();
    if (bubble.popping || poppedIdsRef.current.has(bubble.id)) return;
    poppedIdsRef.current.add(bubble.id);

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

    setBubbles((prev) => prev.map((b) => (b.id === bubble.id ? { ...b, popping: true } : b)));
    window.setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
      poppedIdsRef.current.delete(bubble.id);
    }, 250);

    sound.playBubblePop();
    setBurstPos({ x, y });
    setBurst((b) => b + 1);
    setPoppedCount((c) => c + 1);

    if (mode === 'free') {
      setMessage(
        language === 'both'
          ? `${bubble.color.name} / ${bubble.color.nameEn}`
          : language === 'en'
          ? `${bubble.color.nameEn}!`
          : `¡${bubble.color.name}!`
      );
      sound.speakBilingual(bubble.color.name, bubble.color.nameEn, language);
      if ((poppedCount + 1) % 5 === 0) {
        onEarnStar(1);
      }
    } else {
      if (bubble.color.id === target.id) {
        sound.playCelebration();
        const reward = difficulty === 'hard' ? 2 : 1;
        setMessage(
          language === 'en'
            ? `Great! ${bubble.color.nameEn}!`
            : `¡Muy bien! ${bubble.color.name}`
        );
        sound.speakBilingual(
          `¡Muy bien! ${bubble.color.name}`,
          `Great job! ${bubble.color.nameEn}`,
          language
        );
        onEarnStar(reward);
        if (nextTargetTimerRef.current) window.clearTimeout(nextTargetTimerRef.current);
        nextTargetTimerRef.current = window.setTimeout(
          () => chooseNewTarget(bubble.color.id),
          language === 'both' ? 2600 : 1600
        );
      } else {
        setMessage(
          language === 'en'
            ? `That is ${bubble.color.nameEn.toLowerCase()}. Find ${target.nameEn.toLowerCase()}`
            : `Ese es ${bubble.color.name.toLowerCase()}. Busca ${target.name.toLowerCase()}`
        );
        sound.speakBilingual(
          `Ese es ${bubble.color.name.toLowerCase()}. Busca ${target.name.toLowerCase()}`,
          `That is ${bubble.color.nameEn.toLowerCase()}. Find ${target.nameEn.toLowerCase()}`,
          language
        );
      }
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-8">
      <CelebrationBurst trigger={burst} originX={burstPos.x} originY={burstPos.y} />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          {mode === 'target' && (
            <span
              className="w-11 h-11 rounded-full shrink-0 shadow-sm border-4 border-white"
              style={{ backgroundColor: target.fill }}
              aria-hidden="true"
            />
          )}
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3A2D]">
            {message}
          </h2>
          {mode === 'target' && (
            <button
              type="button"
              onClick={() => speakTarget(target)}
              className="toy-press shrink-0 w-12 h-12 rounded-2xl bg-[#F59E0B] text-white flex items-center justify-center shadow-[0_4px_0_#B45309] cursor-pointer"
              aria-label="Repetir color"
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
              setMode('free');
            }}
            className={`px-5 py-2.5 rounded-xl font-display text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'free'
                ? 'bg-[#16A34A] text-white shadow-[0_3px_0_#15803D]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            {language === 'en' ? 'Free' : 'Libre'}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setMode('target');
            }}
            className={`px-5 py-2.5 rounded-xl font-display text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'target'
                ? 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            {language === 'en' ? 'Find color' : 'Buscar color'}
          </button>
        </div>
      </div>

      <div className="relative w-full h-[430px] sm:h-[490px] rounded-[32px] overflow-hidden border-2 border-[#D2E3DC] bg-gradient-to-b from-[#DFF4FC]/90 via-[#EFF9F2]/85 to-[#E3F1D6]/90 shadow-inner select-none">
        {bubbles.map((bubble) => (
          <button
            key={bubble.id}
            type="button"
            onPointerDown={(e) => handlePop(bubble, e)}
            onClick={(e) => {
              // Keyboard accessibility fallback (Enter/Space) when pointer didn't already pop it
              if (e.detail === 0 && !bubble.popping && !poppedIdsRef.current.has(bubble.id)) {
                handlePop(bubble, e as unknown as React.PointerEvent<HTMLButtonElement>);
              }
            }}
            aria-label={
              language === 'en'
                ? `${bubble.color.nameEn} balloon`
                : `Globo ${bubble.color.name}`
            }
            style={{
              left: `${bubble.left}%`,
              bottom: '-150px',
              width: `${bubble.size}px`,
              height: `${Math.round(bubble.size * 1.28)}px`,
              animation: `bubble-rise ${bubble.duration}s linear ${bubble.delay}s infinite`,
              animationPlayState: bubble.popping ? 'paused' : 'running',
            }}
            className={`absolute -translate-x-1/2 p-1.5 bg-transparent border-0 cursor-pointer touch-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/30 rounded-full ${
              bubble.popping ? 'pointer-events-none' : ''
            }`}
          >
            <div className={`w-full h-full pointer-events-none ${bubble.popping ? 'animate-balloon-pop' : ''}`}>
              <BalloonGraphic balloon={bubble} />
            </div>
          </button>
        ))}

        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 sm:gap-5 px-5 py-2.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-white">
          {activeColors.map((c) => (
            <div key={c.id} className="flex items-center gap-1.5">
              <span
                className="w-4 h-4 rounded-full shrink-0"
                style={{ backgroundColor: c.fill }}
                aria-hidden="true"
              />
              <span className="hidden sm:inline text-xs font-bold text-[#1B3A2D]">
                {language === 'en' ? c.nameEn : c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
