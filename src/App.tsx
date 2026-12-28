import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Crown,
  Flower2,
  Languages,
  Rainbow,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ActivityId,
  ANIMALS,
  DIFFICULTY_META,
  MEADOW_BG,
  STICKERS,
  XYLOPHONE_NOTES,
} from './lib/gameData';
import { sound } from './lib/audio';
import { DifficultyLevel, LanguageMode, loadProgress, saveProgress } from './lib/storage';
import { AnimalsGame } from './components/AnimalsGame';
import { ColorsGame } from './components/ColorsGame';
import { ShapesGame } from './components/ShapesGame';
import { MusicGame } from './components/MusicGame';
import { CountingGame } from './components/CountingGame';
import { EnglishGame } from './components/EnglishGame';
import { CountingItemSVG, SunMascot, ToyShapeSVG } from './components/ToyShapes';

interface GameCardConfig {
  id: Exclude<ActivityId, 'home'>;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  spokenEs: string;
  spokenEn: string;
  bg: string;
  border: string;
  shadow: string;
}

const GAME_CARDS: GameCardConfig[] = [
  {
    id: 'animals',
    title: 'Animales',
    titleEn: 'Animals',
    subtitle: 'Escucha y busca',
    subtitleEn: 'Listen and find',
    spokenEs: '¡Vamos a jugar con los animales!',
    spokenEn: "Let's play with the animals!",
    bg: 'bg-[#FFF9E8]',
    border: 'border-[#E6B84C]',
    shadow: 'shadow-[0_8px_0_#D8A12F]',
  },
  {
    id: 'colors',
    title: 'Colores',
    titleEn: 'Colors',
    subtitle: 'Explota burbujas',
    subtitleEn: 'Pop bubbles',
    spokenEs: '¡Vamos a explotar burbujas de colores!',
    spokenEn: "Let's pop colorful bubbles!",
    bg: 'bg-[#EFF8FF]',
    border: 'border-[#6CA8E0]',
    shadow: 'shadow-[0_8px_0_#4688C7]',
  },
  {
    id: 'shapes',
    title: 'Formas',
    titleEn: 'Shapes',
    subtitle: 'Encaja cada pieza',
    subtitleEn: 'Match every piece',
    spokenEs: '¡Vamos a encajar las formas!',
    spokenEn: "Let's match the shapes!",
    bg: 'bg-[#FDF4E7]',
    border: 'border-[#D7A972]',
    shadow: 'shadow-[0_8px_0_#BA8B52]',
  },
  {
    id: 'music',
    title: 'Música',
    titleEn: 'Music',
    subtitle: 'Toca el xilófono',
    subtitleEn: 'Play the xylophone',
    spokenEs: '¡Vamos a hacer música!',
    spokenEn: "Let's make music!",
    bg: 'bg-[#F6F1FF]',
    border: 'border-[#A78BFA]',
    shadow: 'shadow-[0_8px_0_#8263DC]',
  },
  {
    id: 'counting',
    title: 'Contar',
    titleEn: 'Counting',
    subtitle: 'Números y frutas',
    subtitleEn: 'Numbers and fruits',
    spokenEs: '¡Vamos a contar juntos!',
    spokenEn: "Let's count together!",
    bg: 'bg-[#EFFAF0]',
    border: 'border-[#68B872]',
    shadow: 'shadow-[0_8px_0_#4A9854]',
  },
  {
    id: 'english',
    title: 'Inglés',
    titleEn: 'English',
    subtitle: 'Primeras palabras',
    subtitleEn: 'First words',
    spokenEs: '¡Vamos a aprender palabras en inglés!',
    spokenEn: "Let's learn English words!",
    bg: 'bg-[#FFF1F5]',
    border: 'border-[#EC7BA3]',
    shadow: 'shadow-[0_8px_0_#CF5682]',
  },
];

const DIFFICULTIES: DifficultyLevel[] = ['easy', 'medium', 'hard'];
const LANGUAGES: { id: LanguageMode; label: string }[] = [
  { id: 'es', label: 'Español' },
  { id: 'both', label: 'ES + EN' },
  { id: 'en', label: 'English' },
];

function StickerIcon({ id, unlocked }: { id: string; unlocked: boolean }) {
  const cls = `w-7 h-7 ${unlocked ? '' : 'opacity-30'}`;
  if (id === 'sol') return <Sun className={cls} />;
  if (id === 'flor') return <Flower2 className={cls} />;
  if (id === 'arcoiris') return <Rainbow className={cls} />;
  if (id === 'estrella') return <Sparkles className={cls} />;
  if (id === 'corona') return <Crown className={cls} />;
  if (id === 'trofeo') return <Trophy className={cls} />;
  return <Award className={cls} />;
}

export default function App() {
  const [activity, setActivity] = useState<ActivityId>('home');
  const [progress, setProgress] = useState(() => loadProgress());
  const [starPop, setStarPop] = useState(false);

  useEffect(() => {
    sound.setMuted(progress.muted);
    saveProgress(progress);
  }, [progress]);

  const handleEarnStar = (amount = 1) => {
    setProgress((prev) => {
      const nextStars = prev.stars + amount;
      const unlocked = STICKERS.filter((s) => nextStars >= s.needed).map((s) => s.id);
      return { ...prev, stars: nextStars, stickers: unlocked };
    });
    setStarPop(true);
    window.setTimeout(() => setStarPop(false), 500);
  };

  const handleToggleMute = () => {
    setProgress((prev) => {
      const nextMuted = !prev.muted;
      sound.setMuted(nextMuted);
      if (!nextMuted) {
        sound.playTap();
      }
      return { ...prev, muted: nextMuted };
    });
  };

  const handleSetDifficulty = (level: DifficultyLevel, silent = false) => {
    if (!silent) sound.playTap();
    setProgress((prev) => ({ ...prev, difficulty: level }));
    if (!silent) {
      const meta = DIFFICULTY_META[level];
      sound.speakBilingual(`Nivel ${meta.label.toLowerCase()}`, `${meta.labelEn} level`, progress.language);
    }
  };

  const handleSelectAnimalLevel = (levelNum: number) => {
    setProgress((prev) => {
      const clamped = Math.min(prev.unlockedAnimalLevel, Math.max(1, levelNum));
      return { ...prev, animalLevel: clamped };
    });
  };

  const handlePassAnimalLevel = (levelNum: number) => {
    setProgress((prev) => {
      const nextPassedNums = prev.passedAnimalLevelNums.includes(levelNum)
        ? prev.passedAnimalLevelNums
        : [...prev.passedAnimalLevelNums, levelNum].sort((a, b) => a - b);
      const nextUnlocked = Math.min(20, Math.max(prev.unlockedAnimalLevel, levelNum + 1));
      return {
        ...prev,
        passedAnimalLevelNums: nextPassedNums,
        unlockedAnimalLevel: nextUnlocked,
      };
    });
  };

  const handleSetLanguage = (lang: LanguageMode) => {
    sound.playTap();
    setProgress((prev) => ({ ...prev, language: lang }));
    if (lang === 'es') sound.speak('Modo español', { lang: 'es-MX' });
    else if (lang === 'en') sound.speak('English mode!', { lang: 'en-US' });
    else sound.speakBilingual('Español', 'and English!', 'both');
  };

  const openActivity = (id: ActivityId, card?: GameCardConfig) => {
    sound.playTap();
    setActivity(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (card) {
      sound.speakBilingual(card.spokenEs, card.spokenEn, progress.language);
    } else if (id === 'home') {
      sound.stopSpeech();
    }
  };

  const lang = progress.language;
  const diff = progress.difficulty;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F6F9F4]">
      {/* Sunlit storybook watercolor meadow backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src={MEADOW_BG}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFDF8]/72 via-[#F6F9F4]/60 to-[#EEF4E8]/80" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Clean 3-zone top bar */}
        <header className="w-full border-b border-[#D9E5D4]/80 bg-white/75 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-8">
            <button
              type="button"
              onClick={() => openActivity('home')}
              className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#1B3A2D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/20 rounded-xl px-1"
            >
              Jardín de Sol
            </button>

            <nav className="hidden md:flex items-center gap-5 text-[15px] font-bold text-[#466355]" aria-label="Actividades">
              {GAME_CARDS.map((card) => {
                const isActive = activity === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openActivity(card.id, card)}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive ? 'text-[#1B3A2D]' : 'hover:text-[#1B3A2D]'
                    }`}
                  >
                    {lang === 'en' ? card.titleEn : card.title}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-[#F59E0B]" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-4 shrink-0">
              <div
                className={`flex items-center gap-1.5 font-display text-lg font-bold text-[#1B3A2D] tabular-nums transition-transform ${
                  starPop ? 'scale-125' : 'scale-100'
                }`}
                aria-label={`${progress.stars} estrellas`}
              >
                <Star className="w-6 h-6 fill-[#F59E0B] text-[#D97706]" aria-hidden="true" />
                <span>{progress.stars}</span>
              </div>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={progress.muted ? 'Activar sonido' : 'Silenciar sonido'}
                className="toy-press w-11 h-11 rounded-2xl bg-[#1B3A2D] text-white flex items-center justify-center shadow-[0_3px_0_#0F241B] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/30 shrink-0"
              >
                {progress.muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Workspace toolbar: Back button (when inside game) + Difficulty & Language selectors */}
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-2 flex flex-wrap items-center justify-between gap-3">
          {activity !== 'home' ? (
            <button
              type="button"
              onClick={() => openActivity('home')}
              className="toy-press inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border-2 border-[#D4E1CE] text-[#1B3A2D] font-display text-base sm:text-lg font-bold shadow-[0_4px_0_#C2D2BA] cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
              {lang === 'en' ? 'Home' : 'Inicio'}
            </button>
          ) : (
            <div />
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            {/* Difficulty segmented control (hidden in Animales where progressive locked levels live) */}
            {activity !== 'animals' && (
              <div className="flex items-center gap-1 p-1 bg-white/88 rounded-2xl border border-[#DCE5D8] shadow-sm" role="group" aria-label="Nivel de dificultad">
                {DIFFICULTIES.map((level) => {
                  const meta = DIFFICULTY_META[level];
                  const isSelected = diff === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => handleSetDifficulty(level)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-display text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F59E0B] text-white shadow-[0_2px_0_#B45309]'
                          : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
                      }`}
                    >
                      <span>{lang === 'en' ? meta.labelEn : meta.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Language segmented control */}
            <div className="flex items-center gap-1 p-1 bg-white/88 rounded-2xl border border-[#DCE5D8] shadow-sm" role="group" aria-label="Idioma">
              {LANGUAGES.map((item) => {
                const isSelected = lang === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSetLanguage(item.id)}
                    className={`px-3 py-1.5 rounded-xl font-display text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B3A2D] text-white shadow-[0_2px_0_#0F241B]'
                        : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main stage */}
        <main className="flex-1 flex flex-col justify-center py-5 sm:py-7">
          {activity === 'home' && (
            <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col items-center text-center mb-7 sm:mb-9">
                <button
                  type="button"
                  onClick={() => {
                    sound.playCelebration();
                    sound.speakBilingual(
                      '¡Hola! Soy Sol. ¿Qué quieres jugar hoy?',
                      'Hello! I am Sun. What do you want to play today?',
                      lang
                    );
                  }}
                  aria-label="Saludar al sol"
                  className="toy-press animate-gentle-bob mb-3 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]/40 rounded-full"
                >
                  <SunMascot className="w-20 h-20 sm:w-24 sm:h-24" />
                </button>
                <h1
                  className="font-display text-3xl sm:text-5xl font-bold text-[#1B3A2D] leading-tight max-w-xl"
                  style={{ textWrap: 'balance' }}
                >
                  {lang === 'en'
                    ? 'Hello! What do you want to play?'
                    : '¡Hola! ¿Qué quieres jugar hoy?'}
                </h1>
              </div>

              {/* Balanced 3x2 grid of 6 joyful activity cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-7">
                {GAME_CARDS.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openActivity(card.id, card)}
                    className={`toy-press group w-full rounded-[30px] border-2 ${card.border} ${card.bg} ${card.shadow} p-4 sm:p-6 flex flex-col items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/25 hover:-translate-y-1`}
                  >
                    <div className="w-full h-26 sm:h-34 rounded-2xl bg-white/75 flex items-center justify-center overflow-hidden p-2">
                      {card.id === 'animals' && (
                        <img
                          src={ANIMALS[0].image}
                          alt="León sonriendo"
                          referrerPolicy="no-referrer"
                          className="w-24 h-24 sm:w-30 sm:h-30 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
                        />
                      )}
                      {card.id === 'colors' && (
                        <div className="relative w-28 h-24 sm:w-32 sm:h-28">
                          <span className="absolute left-1 bottom-1 w-14 h-14 rounded-full bg-gradient-to-br from-[#FCA5A5] via-[#EF4444] to-[#B91C1C] border-2 border-white/80 shadow-sm" />
                          <span className="absolute right-1 bottom-2 w-12 h-12 rounded-full bg-gradient-to-br from-[#93C5FD] via-[#2563EB] to-[#1D4ED8] border-2 border-white/80 shadow-sm" />
                          <span className="absolute left-1/2 -translate-x-1/2 top-0 w-13 h-13 rounded-full bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#B45309] border-2 border-white/80 shadow-sm" />
                        </div>
                      )}
                      {card.id === 'shapes' && (
                        <div className="flex items-center justify-center gap-1">
                          <ToyShapeSVG shape="circle" fill="#EF4444" stroke="#B91C1C" className="w-12 h-12 sm:w-14 sm:h-14" />
                          <ToyShapeSVG shape="star" fill="#F59E0B" stroke="#B45309" className="w-14 h-14 sm:w-16 sm:h-16 -mx-2 -mt-3" />
                          <ToyShapeSVG shape="triangle" fill="#16A34A" stroke="#15803D" className="w-12 h-12 sm:w-14 sm:h-14" />
                        </div>
                      )}
                      {card.id === 'music' && (
                        <div className="flex items-end justify-center gap-1.5 h-22">
                          {XYLOPHONE_NOTES.slice(0, 5).map((n, i) => (
                            <span
                              key={n.id}
                              style={{
                                backgroundColor: n.color,
                                height: `${92 - i * 11}%`,
                              }}
                              className="w-4 sm:w-5 rounded-lg border-b-4 border-black/15"
                            />
                          ))}
                        </div>
                      )}
                      {card.id === 'counting' && (
                        <div className="flex items-center justify-center gap-1">
                          <CountingItemSVG kind="apple" counted={true} className="w-12 h-12 sm:w-16 sm:h-16" />
                          <span className="font-display text-3xl sm:text-5xl font-bold text-[#1B3A2D] leading-none">
                            {diff === 'hard' ? '1–10' : diff === 'medium' ? '1–5' : '1–3'}
                          </span>
                        </div>
                      )}
                      {card.id === 'english' && (
                        <div className="flex flex-col items-center justify-center gap-1.5">
                          <div className="w-14 h-14 rounded-2xl bg-[#EC7BA3]/20 text-[#CF5682] flex items-center justify-center">
                            <Languages className="w-9 h-9 stroke-[2.4]" />
                          </div>
                          <span className="font-display text-xl sm:text-2xl font-bold text-[#1B3A2D]">
                            Hello · Hola
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="text-center">
                      <span className="block font-display text-xl sm:text-[26px] font-bold text-[#1B3A2D] leading-tight">
                        {lang === 'en' ? card.titleEn : card.title}
                      </span>
                      <span className="block text-xs sm:text-sm font-bold text-[#557061]">
                        {lang === 'en' ? card.subtitleEn : card.subtitle}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Persistent reward sticker shelf */}
              <section
                className="mt-10 sm:mt-12 pt-6 border-t border-[#D6E3D1] flex flex-col items-center gap-4"
                aria-label="Premios del jardín"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#466355]">
                  <span>{lang === 'en' ? 'Your stickers' : 'Tus premios'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{progress.stickers.length}/{STICKERS.length}</span>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
                  {STICKERS.map((sticker) => {
                    const unlocked = progress.stars >= sticker.needed;
                    return (
                      <div key={sticker.id} className="flex flex-col items-center gap-1.5">
                        <div
                          style={
                            unlocked
                              ? {
                                  backgroundColor: `${sticker.color}20`,
                                  color: sticker.color,
                                  borderColor: sticker.color,
                                }
                              : undefined
                          }
                          className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-transform ${
                            unlocked
                              ? 'shadow-sm animate-star-pop'
                              : 'bg-white/60 border-[#DCE5D8] text-[#8FA396]'
                          }`}
                        >
                          <StickerIcon id={sticker.id} unlocked={unlocked} />
                        </div>
                        <span className="text-xs font-bold text-[#466355]">
                          {lang === 'en' ? sticker.labelEn : sticker.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {activity === 'animals' && (
            <AnimalsGame
              currentLevel={progress.animalLevel}
              unlockedLevel={progress.unlockedAnimalLevel}
              passedLevels={progress.passedAnimalLevelNums}
              language={lang}
              onEarnStar={handleEarnStar}
              onSelectLevel={handleSelectAnimalLevel}
              onPassLevel={handlePassAnimalLevel}
            />
          )}
          {activity === 'colors' && (
            <ColorsGame difficulty={diff} language={lang} onEarnStar={handleEarnStar} />
          )}
          {activity === 'shapes' && (
            <ShapesGame difficulty={diff} language={lang} onEarnStar={handleEarnStar} />
          )}
          {activity === 'music' && (
            <MusicGame difficulty={diff} language={lang} onEarnStar={handleEarnStar} />
          )}
          {activity === 'counting' && (
            <CountingGame difficulty={diff} language={lang} onEarnStar={handleEarnStar} />
          )}
          {activity === 'english' && (
            <EnglishGame difficulty={diff} language={lang} onEarnStar={handleEarnStar} />
          )}
        </main>

        <footer className="py-4 text-center text-xs font-bold text-[#5C7567]">
          Jardín de Sol · {lang === 'en' ? 'Interactive game for kids' : 'Juego interactivo para peques'}
        </footer>
      </div>
    </div>
  );
}
