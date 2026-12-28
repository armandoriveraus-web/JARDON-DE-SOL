import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Lock,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import { ANIMALS, AnimalItem } from '../lib/gameData';
import {
  ANIMAL_LEVELS,
  AnimalLevelConfig,
  STAGE_META,
  TOTAL_ANIMAL_LEVELS,
} from '../lib/animalLevels';
import { sound } from '../lib/audio';
import { LanguageMode } from '../lib/storage';
import { CelebrationBurst } from './CelebrationBurst';
import { ExtraAnimalSVG } from './ExtraAnimalSVGs';

interface AnimalsGameProps {
  currentLevel: number;
  unlockedLevel: number;
  passedLevels: number[];
  language: LanguageMode;
  onEarnStar: (amount?: number) => void;
  onSelectLevel: (levelNum: number) => void;
  onPassLevel: (levelNum: number) => void;
}

type QuestionOutcome = 'pending' | 'correct' | 'wrong';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function AnimalsGame({
  currentLevel,
  unlockedLevel,
  passedLevels,
  language,
  onEarnStar,
  onSelectLevel,
  onPassLevel,
}: AnimalsGameProps) {
  const safeLevelNum = Math.min(Math.max(1, currentLevel), unlockedLevel, TOTAL_ANIMAL_LEVELS);
  const levelConfig = ANIMAL_LEVELS[safeLevelNum - 1] ?? ANIMAL_LEVELS[0];
  const stageMeta = STAGE_META[levelConfig.stage];
  const nextLevelConfig =
    safeLevelNum < TOTAL_ANIMAL_LEVELS ? ANIMAL_LEVELS[safeLevelNum] : null;

  const [mode, setMode] = useState<'explore' | 'test'>('explore');
  const [showMap, setShowMap] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [nudgeId, setNudgeId] = useState<string | null>(null);
  const [revealCorrectId, setRevealCorrectId] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const [burstPos, setBurstPos] = useState({ x: 50, y: 45 });

  // Simple baby-friendly test state: always "¿Dónde está [animal]?"
  const [questions, setQuestions] = useState<AnimalItem[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<QuestionOutcome[]>([]);
  const [testDone, setTestDone] = useState(false);
  const [lockedInput, setLockedInput] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);
  const promptTimerRef = useRef<number | null>(null);

  const visibleAnimals = useMemo(() => {
    const byId = new Map(ANIMALS.map((a) => [a.id, a]));
    return levelConfig.animalIds
      .map((id) => byId.get(id))
      .filter((a): a is AnimalItem => Boolean(a));
  }, [levelConfig]);

  const [message, setMessage] = useState<string>(
    language === 'en' ? 'Tap an animal to learn it' : 'Toca un animal para escucharlo'
  );

  const clearTimers = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (promptTimerRef.current) {
      window.clearTimeout(promptTimerRef.current);
      promptTimerRef.current = null;
    }
  }, []);

  const speakFindQuestion = useCallback(
    (animal: AnimalItem) => {
      sound.speakBilingual(animal.findPrompt, animal.findPromptEn, language);
    },
    [language]
  );

  const goToExplore = useCallback(() => {
    clearTimers();
    sound.stopSpeech();
    setMode('explore');
    setTestDone(false);
    setLockedInput(false);
    setRevealCorrectId(null);
    setMessage(
      language === 'en' ? 'Tap an animal to learn it' : 'Toca un animal para escucharlo'
    );
  }, [clearTimers, language]);

  const startTest = useCallback(
    (targetConfig: AnimalLevelConfig = levelConfig) => {
      clearTimers();
      sound.stopSpeech();
      setShowMap(false);
      const byId = new Map(ANIMALS.map((a) => [a.id, a]));
      const pool = targetConfig.animalIds
        .map((id) => byId.get(id))
        .filter((a): a is AnimalItem => Boolean(a));
      const nextQuestions = shuffle(pool);
      setQuestions(nextQuestions);
      setQuestionIndex(0);
      setOutcomes(nextQuestions.map(() => 'pending'));
      setTestDone(false);
      setLockedInput(false);
      setRevealCorrectId(null);
      setMode('test');

      const first = nextQuestions[0];
      if (first) {
        setMessage(language === 'en' ? first.findPromptEn : first.findPrompt);
        promptTimerRef.current = window.setTimeout(() => speakFindQuestion(first), 220);
      }
    },
    [levelConfig, clearTimers, language, speakFindQuestion]
  );

  // Reset cleanly when selected level or language changes
  useEffect(() => {
    clearTimers();
    setMode('explore');
    setTestDone(false);
    setLockedInput(false);
    setRevealCorrectId(null);
    setMessage(
      language === 'en' ? 'Tap an animal to learn it' : 'Toca un animal para escucharlo'
    );
    return clearTimers;
  }, [safeLevelNum, language, clearTimers]);

  const currentTarget = questions[questionIndex];
  const score = outcomes.filter((o) => o === 'correct').length;
  const passedTest = testDone && score >= levelConfig.passScore;

  const handleTryPickLevel = (lvlNum: number) => {
    if (lvlNum > unlockedLevel) {
      sound.playSoftNudge();
      const prev = lvlNum - 1;
      const hintEs = `Pasa el test del Nivel ${prev} para desbloquear el Nivel ${lvlNum}`;
      const hintEn = `Pass the Level ${prev} test to unlock Level ${lvlNum}`;
      setMessage(language === 'en' ? hintEn : hintEs);
      sound.speakBilingual(hintEs, hintEn, language);
      return;
    }
    clearTimers();
    sound.stopSpeech();
    sound.playTap();
    setShowMap(false);
    onSelectLevel(lvlNum);
  };

  const finishTest = (finalOutcomes: QuestionOutcome[]) => {
    const finalScore = finalOutcomes.filter((o) => o === 'correct').length;
    setTestDone(true);
    setLockedInput(false);
    setRevealCorrectId(null);

    if (finalScore >= levelConfig.passScore) {
      onPassLevel(safeLevelNum);
      onEarnStar(levelConfig.bonusStars);
      setBurstPos({ x: 50, y: 38 });
      setBurst((b) => b + 1);
      sound.playCelebration();

      if (nextLevelConfig) {
        const es = `¡Muy bien! Pasaste el Nivel ${safeLevelNum} y desbloqueaste el Nivel ${nextLevelConfig.num}.`;
        const en = `Awesome! You passed Level ${safeLevelNum} and unlocked Level ${nextLevelConfig.num}!`;
        setMessage(
          language === 'en'
            ? `Level ${nextLevelConfig.num} unlocked!`
            : `¡Nivel ${nextLevelConfig.num} desbloqueado!`
        );
        sound.speakBilingual(es, en, language);
      } else {
        const es = '¡Increíble! ¡Conociste los 100 animales y completaste los 20 niveles!';
        const en = 'Amazing! You learned all 100 animals and finished all 20 levels!';
        setMessage(
          language === 'en'
            ? 'You beat all 20 levels!'
            : '¡Completaste los 20 niveles!'
        );
        sound.speakBilingual(es, en, language);
      }
    } else {
      sound.playSoftNudge();
      const es = `Lograste ${finalScore} de ${levelConfig.testLength}. Repasa los animales e inténtalo otra vez.`;
      const en = `You got ${finalScore} out of ${levelConfig.testLength}. Practice the animals and try again!`;
      setMessage(language === 'en' ? 'Almost there! Try again' : '¡Casi lo logras!');
      sound.speakBilingual(es, en, language);
    }
  };

  const handleTapAnimal = (animal: AnimalItem, event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

    if (mode === 'explore') {
      setActiveId(animal.id);
      window.setTimeout(() => setActiveId((prev) => (prev === animal.id ? null : prev)), 560);
      setMessage(
        language === 'both'
          ? `${animal.name} / ${animal.nameEn}`
          : language === 'en'
          ? `${animal.nameEn} · ${animal.soundLabel}`
          : `${animal.name} · ${animal.soundLabel}`
      );
      setBurstPos({ x, y });
      setBurst((b) => b + 1);
      clearTimers();
      sound.playAnimalSound(animal.id, () => {
        sound.speakBilingual(animal.phrase, animal.phraseEn, language);
      });
      return;
    }

    if (testDone || lockedInput || !currentTarget) return;

    setLockedInput(true);
    clearTimers();
    const isCorrect = animal.id === currentTarget.id;
    const updatedOutcomes = [...outcomes];
    updatedOutcomes[questionIndex] = isCorrect ? 'correct' : 'wrong';
    setOutcomes(updatedOutcomes);

    if (isCorrect) {
      setActiveId(animal.id);
      window.setTimeout(() => setActiveId((prev) => (prev === animal.id ? null : prev)), 620);
      setRevealCorrectId(animal.id);
      setBurstPos({ x, y });
      setBurst((b) => b + 1);
      sound.playCelebration();
      onEarnStar(1);
      setMessage(
        language === 'en' ? `Yay! ${animal.nameEn}!` : `¡Muy bien! ${animal.name}`
      );
      sound.playAnimalSound(animal.id, () => {
        sound.speakBilingual(
          `¡Muy bien! ${animal.phrase}`,
          `Great job! ${animal.phraseEn}`,
          language
        );
      });
    } else {
      sound.playSoftNudge();
      setNudgeId(animal.id);
      window.setTimeout(() => setNudgeId((prev) => (prev === animal.id ? null : prev)), 420);
      setRevealCorrectId(currentTarget.id);
      const pickedLabel = `${animal.article === 'la' ? 'la' : 'el'} ${animal.name.toLowerCase()}`;
      const correctLabel = `${currentTarget.article === 'la' ? 'la' : 'el'} ${currentTarget.name.toLowerCase()}`;
      setMessage(
        language === 'en'
          ? `That was ${animal.nameEn}. Here is ${currentTarget.nameEn}!`
          : `Ese era ${pickedLabel}. ¡Aquí está ${correctLabel}!`
      );
      sound.speakBilingual(
        `${animal.article === 'la' ? 'Esa era' : 'Ese era'} ${pickedLabel}. Aquí está ${correctLabel}.`,
        `That was the ${animal.nameEn.toLowerCase()}. Here is the ${currentTarget.nameEn.toLowerCase()}.`,
        language
      );
    }

    const delayMs = isCorrect
      ? language === 'both'
        ? 4400
        : 3200
      : language === 'both'
      ? 4000
      : 3000;

    advanceTimerRef.current = window.setTimeout(() => {
      setRevealCorrectId(null);
      if (questionIndex + 1 < questions.length) {
        const nextIdx = questionIndex + 1;
        const nextA = questions[nextIdx];
        setQuestionIndex(nextIdx);
        setLockedInput(false);
        setMessage(language === 'en' ? nextA.findPromptEn : nextA.findPrompt);
        promptTimerRef.current = window.setTimeout(() => speakFindQuestion(nextA), 180);
      } else {
        finishTest(updatedOutcomes);
      }
    }, delayMs);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-10">
      <CelebrationBurst trigger={burst} originX={burstPos.x} originY={burstPos.y} />

      {/* Compact 20-Level Header Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-5 bg-white/92 rounded-2xl p-3 border border-[#DCE5D8] shadow-sm">
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
          <button
            type="button"
            disabled={safeLevelNum <= 1}
            onClick={() => handleTryPickLevel(safeLevelNum - 1)}
            aria-label={language === 'en' ? 'Previous level' : 'Nivel anterior'}
            className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
              safeLevelNum <= 1
                ? 'bg-[#F4F6F3] border-[#E2E8DF] text-[#B3C0B7] cursor-not-allowed'
                : 'toy-press bg-white border-[#CBD9C6] text-[#1B3A2D] shadow-[0_3px_0_#C2D2BA] cursor-pointer'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className={`px-3.5 py-1.5 rounded-xl font-display text-base font-bold ${stageMeta.activeClass}`}>
            {language === 'en'
              ? `Level ${safeLevelNum} / ${TOTAL_ANIMAL_LEVELS}`
              : `Nivel ${safeLevelNum} / ${TOTAL_ANIMAL_LEVELS}`}
          </div>

          <button
            type="button"
            disabled={safeLevelNum >= TOTAL_ANIMAL_LEVELS}
            onClick={() => handleTryPickLevel(safeLevelNum + 1)}
            aria-label={language === 'en' ? 'Next level' : 'Siguiente nivel'}
            className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
              safeLevelNum >= TOTAL_ANIMAL_LEVELS
                ? 'bg-[#F4F6F3] border-[#E2E8DF] text-[#B3C0B7] cursor-not-allowed'
                : safeLevelNum + 1 > unlockedLevel
                ? 'bg-[#F4F6F3] border-[#D9E2D6] text-[#8FA095] cursor-pointer'
                : 'toy-press bg-white border-[#CBD9C6] text-[#1B3A2D] shadow-[0_3px_0_#C2D2BA] cursor-pointer'
            }`}
          >
            {safeLevelNum + 1 > unlockedLevel && safeLevelNum < TOTAL_ANIMAL_LEVELS ? (
              <Lock className="w-4 h-4" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )}
          </button>

          <div className="pl-1 text-center sm:text-left">
            <div className="font-display text-lg font-bold text-[#1B3A2D] leading-tight">
              {language === 'en' ? levelConfig.titleEn : levelConfig.titleEs}
            </div>
            <div className="text-xs font-bold text-[#5C7567]">
              {language === 'en' ? levelConfig.subtitleEn : levelConfig.subtitleEs} ·{' '}
              {language === 'en'
                ? `Pass ${levelConfig.passScore}/${levelConfig.testLength}`
                : `Pasar ${levelConfig.passScore}/${levelConfig.testLength}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs sm:text-sm font-bold text-[#4F6D5D] tabular-nums whitespace-nowrap">
            {passedLevels.length}/{TOTAL_ANIMAL_LEVELS}{' '}
            {language === 'en' ? 'passed' : 'completados'}
          </span>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setShowMap((prev) => !prev);
            }}
            className={`toy-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-display text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer border-2 ${
              showMap
                ? 'bg-[#1B3A2D] border-[#0F241B] text-white shadow-[0_3px_0_#0F241B]'
                : 'bg-[#EFF5EC] border-[#C9D8C3] text-[#1B3A2D] shadow-[0_3px_0_#BACBB4]'
            }`}
          >
            <MapIcon className="w-4 h-4" />
            {showMap
              ? language === 'en'
                ? 'Hide Map'
                : 'Ocultar'
              : language === 'en'
              ? '20 Levels'
              : 'Mapa (20)'}
          </button>
        </div>
      </div>

      {/* Expandable 20-Level Adventure Map (100 unique animals!) */}
      {showMap && (
        <div className="mb-6 bg-white/95 rounded-[28px] border-2 border-[#D2DFCC] p-4 sm:p-5 shadow-[0_7px_0_#C7D6C0]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {([1, 2, 3, 4] as const).map((stageNum) => {
              const sMeta = STAGE_META[stageNum];
              const levels = ANIMAL_LEVELS.filter((l) => l.stage === stageNum);
              return (
                <div key={stageNum} className="rounded-2xl bg-[#F8FBF6] border border-[#E2EBDD] p-3">
                  <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                    <span className="font-display text-sm font-bold text-[#1B3A2D]">
                      {language === 'en' ? sMeta.nameEn : sMeta.nameEs}
                    </span>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-lg border ${sMeta.badgeClass}`}
                    >
                      {sMeta.range}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {levels.map((lvl) => {
                      const isUnlocked = lvl.num <= unlockedLevel;
                      const isPassed = passedLevels.includes(lvl.num);
                      const isCurrent = lvl.num === safeLevelNum;
                      return (
                        <button
                          key={lvl.num}
                          type="button"
                          onClick={() => handleTryPickLevel(lvl.num)}
                          title={language === 'en' ? lvl.titleEn : lvl.titleEs}
                          className={`relative h-12 rounded-xl font-display text-base font-bold flex items-center justify-center transition-all cursor-pointer border-2 ${
                            isCurrent
                              ? `${sMeta.activeClass} border-transparent scale-105`
                              : isPassed
                              ? 'bg-[#EFFAF0] border-[#65B36E] text-[#15803D] shadow-[0_2px_0_#489451]'
                              : isUnlocked
                              ? 'bg-white border-[#CBD8C6] text-[#1B3A2D] hover:bg-[#EFF5EC] shadow-[0_2px_0_#C2D2BA]'
                              : 'bg-[#F0F2EF] border-[#DFE4DC] text-[#98A69D]'
                          }`}
                        >
                          {!isUnlocked ? (
                            <Lock className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <>
                              <span>{lvl.num}</span>
                              {isPassed && !isCurrent && (
                                <Check
                                  className="w-3.5 h-3.5 stroke-[3] text-[#16A34A] absolute top-0.5 right-0.5"
                                  aria-hidden="true"
                                />
                              )}
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Prompt + Explore / Take Test toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3A2D] leading-snug">
            {message}
          </h2>
          {mode === 'test' && !testDone && currentTarget && (
            <button
              type="button"
              onClick={() => speakFindQuestion(currentTarget)}
              className="toy-press shrink-0 w-12 h-12 rounded-2xl bg-[#F59E0B] text-white flex items-center justify-center shadow-[0_4px_0_#B45309] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]/40 cursor-pointer"
              aria-label={language === 'en' ? 'Repeat question' : 'Repetir pregunta'}
            >
              <Volume2 className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 p-1.5 bg-white/90 rounded-2xl shadow-sm border border-[#DCE5D8] shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              goToExplore();
            }}
            className={`px-5 py-2.5 rounded-xl font-display text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'explore'
                ? 'bg-[#16A34A] text-white shadow-[0_3px_0_#15803D]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            {language === 'en' ? 'Explore' : 'Explorar'}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              startTest(levelConfig);
            }}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-display text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'test'
                ? 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            <ClipboardCheck className="w-5 h-5" />
            {language === 'en' ? 'Take Test' : 'Hacer Test'}
          </button>
        </div>
      </div>

      {/* Test progress bar */}
      {mode === 'test' && !testDone && questions.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-5 bg-white/88 border border-[#DCE5D8] rounded-2xl px-4 py-3 shadow-sm">
          <span className="font-display text-base font-bold text-[#1B3A2D]">
            {language === 'en'
              ? `Q ${questionIndex + 1} / ${questions.length}`
              : `Pregunta ${questionIndex + 1} de ${questions.length}`}
          </span>

          <div className="flex flex-wrap justify-center items-center gap-2" aria-label="Progreso del test">
            {outcomes.map((outcome, i) => {
              const isCurrent = i === questionIndex;
              return (
                <span
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-sm font-bold border-2 transition-all ${
                    outcome === 'correct'
                      ? 'bg-[#16A34A] border-[#15803D] text-white'
                      : outcome === 'wrong'
                      ? 'bg-[#EF4444] border-[#B91C1C] text-white'
                      : isCurrent
                      ? 'bg-[#F59E0B] border-[#B45309] text-white scale-110'
                      : 'bg-[#EFF5EC] border-[#C9D7C4] text-[#5C7567]'
                  }`}
                >
                  {outcome === 'correct' ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : outcome === 'wrong' ? (
                    <X className="w-4 h-4 stroke-[3]" />
                  ) : (
                    i + 1
                  )}
                </span>
              );
            })}
          </div>

          <span className="text-sm font-bold text-[#4F6D5D] tabular-nums">
            {language === 'en'
              ? `Pass: ${levelConfig.passScore}/${levelConfig.testLength}`
              : `Para pasar: ${levelConfig.passScore}/${levelConfig.testLength}`}
          </span>
        </div>
      )}

      {/* Test Summary Screen */}
      {mode === 'test' && testDone ? (
        <div className="max-w-xl mx-auto rounded-[32px] border-2 bg-white/95 p-7 sm:p-9 text-center shadow-[0_10px_0_#D5E1CF] border-[#C7D9BF]">
          <div
            className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center mb-4 ${
              passedTest
                ? 'bg-[#FEF3C7] text-[#D97706] shadow-[0_5px_0_#F59E0B]'
                : 'bg-[#EFF6FF] text-[#2563EB] shadow-[0_5px_0_#93C5FD]'
            }`}
          >
            {passedTest ? (
              nextLevelConfig ? (
                <Sparkles className="w-10 h-10" />
              ) : (
                <Trophy className="w-10 h-10" />
              )
            ) : (
              <RotateCcw className="w-10 h-10" />
            )}
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1B3A2D] mb-2">
            {passedTest
              ? nextLevelConfig
                ? language === 'en'
                  ? `Level ${nextLevelConfig.num} unlocked!`
                  : `¡Desbloqueaste el Nivel ${nextLevelConfig.num}!`
                : language === 'en'
                ? 'You beat all 20 levels!'
                : '¡Completaste los 20 niveles!'
              : language === 'en'
              ? 'Keep practicing!'
              : '¡Sigue practicando!'}
          </h3>

          <p className="font-display text-2xl font-bold text-[#16A34A] mb-4 tabular-nums">
            {language === 'en'
              ? `Score: ${score} / ${levelConfig.testLength}`
              : `Aciertos: ${score} de ${levelConfig.testLength}`}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
            {outcomes.map((o, i) => (
              <span
                key={i}
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold border-2 ${
                  o === 'correct'
                    ? 'bg-[#16A34A] border-[#15803D] text-white'
                    : 'bg-[#EF4444] border-[#B91C1C] text-white'
                }`}
              >
                {o === 'correct' ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : (
                  <X className="w-4 h-4 stroke-[3]" />
                )}
              </span>
            ))}
          </div>

          <p className="text-base font-bold text-[#4F6D5D] mb-7">
            {passedTest
              ? nextLevelConfig
                ? language === 'en'
                  ? `You earned ${levelConfig.bonusStars} stars and unlocked "${nextLevelConfig.titleEn}".`
                  : `Ganaste ${levelConfig.bonusStars} estrellas y ya puedes conocer "${nextLevelConfig.titleEs}".`
                : language === 'en'
                ? `You met all 100 animals! You earned ${levelConfig.bonusStars} bonus stars.`
                : `¡Conociste los 100 animales! Ganaste ${levelConfig.bonusStars} estrellas extra.`
              : language === 'en'
              ? `You need ${levelConfig.passScore} out of ${levelConfig.testLength} to unlock the next level.`
              : `Necesitas ${levelConfig.passScore} de ${levelConfig.testLength} aciertos para desbloquear el siguiente nivel.`}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {passedTest && nextLevelConfig && (
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  onSelectLevel(nextLevelConfig.num);
                }}
                className="toy-press inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#16A34A] text-white font-display text-lg font-bold shadow-[0_5px_0_#15803D] cursor-pointer"
              >
                {language === 'en'
                  ? `Go to Level ${nextLevelConfig.num}`
                  : `Ir al Nivel ${nextLevelConfig.num}`}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.playTap();
                startTest(levelConfig);
              }}
              className="toy-press inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#2563EB] text-white font-display text-lg font-bold shadow-[0_5px_0_#1D4ED8] cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              {language === 'en' ? 'Retry Test' : 'Reintentar Test'}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playTap();
                goToExplore();
              }}
              className="toy-press inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white border-2 border-[#C8D8C2] text-[#1B3A2D] font-display text-lg font-bold shadow-[0_5px_0_#B7CAAF] cursor-pointer"
            >
              {language === 'en' ? 'Practice Animals' : 'Repasar Animales'}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 5 Unique Animal Cards per Level */}
          <div className="flex flex-wrap justify-center gap-5 sm:gap-7">
            {visibleAnimals.map((animal) => {
              const isActive = activeId === animal.id;
              const isNudging = nudgeId === animal.id;
              const isRevealed = revealCorrectId === animal.id;
              const primaryLabel = language === 'en' ? animal.nameEn : animal.name;
              const secondaryLabel = language === 'both' ? animal.nameEn : animal.soundLabel;

              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={(e) => handleTapAnimal(animal, e)}
                  className={`toy-press group relative w-[45%] sm:w-[30%] max-w-[270px] rounded-[28px] p-4 sm:p-5 gap-2 border-2 ${
                    isRevealed
                      ? 'border-[#16A34A] ring-4 ring-[#16A34A]/40 bg-[#EFFAF0]'
                      : `${animal.accentBorder} ${animal.accentBg}`
                  } ${animal.shadowColor} flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/25 ${
                    isActive ? 'animate-happy-wiggle' : ''
                  } ${isNudging ? 'animate-gentle-nudge' : ''} ${
                    lockedInput && !isRevealed && !isNudging ? 'opacity-70' : ''
                  }`}
                >
                  <div className="w-full aspect-square flex items-center justify-center overflow-hidden rounded-2xl bg-white/75 p-1">
                    {animal.image ? (
                      <img
                        src={animal.image}
                        alt={primaryLabel}
                        referrerPolicy="no-referrer"
                        className="w-[92%] h-[92%] object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <ExtraAnimalSVG
                        id={animal.id}
                        className="w-[92%] h-[92%] transition-transform duration-200 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="text-center pt-1">
                    <span className="block font-display text-2xl font-bold text-[#1B3A2D] leading-tight">
                      {primaryLabel}
                    </span>
                    <span className="block text-sm font-bold text-[#5C7567]">
                      {secondaryLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {mode === 'explore' && (
            <div className="mt-8 flex flex-col items-center gap-2 text-center">
              <p className="text-sm font-bold text-[#4F6D5D]">
                {nextLevelConfig && safeLevelNum >= unlockedLevel
                  ? language === 'en'
                    ? `Pass the test (${levelConfig.passScore}/${levelConfig.testLength}) to unlock Level ${nextLevelConfig.num}`
                    : `Pasa el test (${levelConfig.passScore}/${levelConfig.testLength}) para desbloquear el Nivel ${nextLevelConfig.num}`
                  : language === 'en'
                  ? `Ready for the Level ${safeLevelNum} test?`
                  : `¿Listo para el test del Nivel ${safeLevelNum}?`}
              </p>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  startTest(levelConfig);
                }}
                className="toy-press inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#2563EB] text-white font-display text-lg font-bold shadow-[0_5px_0_#1D4ED8] cursor-pointer"
              >
                <ClipboardCheck className="w-5 h-5" />
                {language === 'en'
                  ? `Start Level ${safeLevelNum} Test`
                  : `Hacer Test del Nivel ${safeLevelNum}`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
