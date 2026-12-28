import { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COUNTING_ROUNDS, NUMBER_WORDS, NUMBER_WORDS_EN } from '../lib/gameData';
import { sound } from '../lib/audio';
import { DifficultyLevel, LanguageMode } from '../lib/storage';
import { CountingItemSVG } from './ToyShapes';
import { CelebrationBurst } from './CelebrationBurst';

interface CountingGameProps {
  difficulty: DifficultyLevel;
  language: LanguageMode;
  onEarnStar: (amount?: number) => void;
}

export function CountingGame({ difficulty, language, onEarnStar }: CountingGameProps) {
  const maxRounds = useMemo(() => {
    return difficulty === 'easy' ? 3 : difficulty === 'medium' ? 5 : 10;
  }, [difficulty]);

  const availableRounds = useMemo(() => COUNTING_ROUNDS.slice(0, maxRounds), [maxRounds]);

  const [roundIdx, setRoundIdx] = useState(0);
  const safeRoundIdx = roundIdx < availableRounds.length ? roundIdx : 0;
  const round = availableRounds[safeRoundIdx];

  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [numberLabels, setNumberLabels] = useState<Record<number, number>>({});
  const [burst, setBurst] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (roundIdx >= availableRounds.length) {
      setRoundIdx(0);
    }
  }, [availableRounds.length, roundIdx]);

  useEffect(() => {
    setCountedIndices([]);
    setNumberLabels({});
    setFinished(false);
  }, [safeRoundIdx, round.count, round.plural, round.singular, round.pluralEn, round.singularEn, language]);

  const handleTapItem = (idx: number) => {
    if (countedIndices.includes(idx)) {
      const assignedNum = numberLabels[idx];
      if (assignedNum) {
        sound.playTap();
        sound.speakBilingual(
          NUMBER_WORDS[assignedNum - 1],
          NUMBER_WORDS_EN[assignedNum - 1],
          language
        );
      }
      return;
    }

    const nextNum = countedIndices.length + 1;
    const scaleFreq = 261.63 * Math.pow(1.12246, nextNum - 1);
    sound.playXylophone(scaleFreq);

    setCountedIndices((prev) => [...prev, idx]);
    setNumberLabels((prev) => ({ ...prev, [idx]: nextNum }));

    if (nextNum === round.count) {
      setFinished(true);
      setBurst((b) => b + 1);
      onEarnStar(difficulty === 'hard' ? 2 : 1);
      sound.playCelebration();
      const labelEs = round.count === 1 ? round.singular : round.plural;
      const labelEn = round.count === 1 ? round.singularEn : round.pluralEn;
      sound.speakBilingual(
        `¡${NUMBER_WORDS[nextNum - 1]}! ¡Muy bien, contaste ${round.word.toLowerCase()} ${labelEs}!`,
        `${NUMBER_WORDS_EN[nextNum - 1]}! Great job, you counted ${round.wordEn.toLowerCase()} ${labelEn}!`,
        language
      );
    } else {
      sound.speakBilingual(NUMBER_WORDS[nextNum - 1], NUMBER_WORDS_EN[nextNum - 1], language);
    }
  };

  const handleNextRound = () => {
    sound.playTap();
    const nextIdx = (safeRoundIdx + 1) % availableRounds.length;
    const nextRound = availableRounds[nextIdx];
    setRoundIdx(nextIdx);
    const labelEs = nextRound.count === 1 ? nextRound.singular : nextRound.plural;
    const labelEn = nextRound.count === 1 ? nextRound.singularEn : nextRound.pluralEn;
    sound.speakBilingual(`Vamos a contar ${labelEs}`, `Let's count the ${labelEn}`, language);
  };

  const currentWordEs = countedIndices.length > 0 ? NUMBER_WORDS[countedIndices.length - 1] : '';
  const currentWordEn = countedIndices.length > 0 ? NUMBER_WORDS_EN[countedIndices.length - 1] : '';

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-10">
      <CelebrationBurst trigger={burst} originX={50} originY={42} />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3A2D]">
          {finished
            ? language === 'en'
              ? `${round.wordEn}! ${round.count === 1 ? round.singularEn : round.pluralEn}`
              : `¡${round.word}! ${round.count === 1 ? round.singular : round.plural}`
            : language === 'en'
            ? `Tap to count (${countedIndices.length}/${round.count})`
            : `Toca para contar (${countedIndices.length}/${round.count})`}
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-white/90 rounded-2xl shadow-sm border border-[#DCE5D8]">
          {availableRounds.map((r, i) => (
            <button
              key={r.count}
              type="button"
              onClick={() => {
                sound.playTap();
                setRoundIdx(i);
              }}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl font-display text-base sm:text-lg font-bold transition-colors cursor-pointer ${
                safeRoundIdx === i
                  ? 'bg-[#EA580C] text-white shadow-[0_3px_0_#C2410C]'
                  : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
              }`}
              aria-label={`Contar hasta ${r.count}`}
            >
              {r.count}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[34px] border-2 border-[#D4E2CE] bg-white/92 shadow-[0_10px_0_#CBD9C4] p-6 sm:p-10 min-h-[340px] flex flex-col items-center justify-center gap-8">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {Array.from({ length: round.count }).map((_, idx) => {
            const isCounted = countedIndices.includes(idx);
            const assignedNum = numberLabels[idx];
            const sizeCls =
              round.count > 6
                ? 'w-22 h-22 sm:w-28 sm:h-28 rounded-[24px]'
                : 'w-28 h-28 sm:w-36 sm:h-36 rounded-[30px]';
            return (
              <button
                key={`${safeRoundIdx}-${idx}`}
                type="button"
                onClick={() => handleTapItem(idx)}
                aria-label={isCounted ? `Número ${assignedNum}` : 'Tocar para contar'}
                className={`toy-press relative ${sizeCls} flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/25 ${
                  isCounted
                    ? 'bg-[#FFFBE6] border-4 border-[#F59E0B] shadow-[0_6px_0_#D97706] animate-happy-wiggle'
                    : 'bg-[#F4F8F2] border-4 border-[#E0EADF] shadow-[0_6px_0_#CBD9C4] hover:-translate-y-1'
                }`}
              >
                <CountingItemSVG
                  kind={round.kind}
                  counted={isCounted}
                  className={round.count > 6 ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-20 h-20 sm:w-28 sm:h-28'}
                />
                {isCounted && (
                  <span className="absolute -top-3 -right-3 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1B3A2D] text-[#FDE68A] font-display text-xl sm:text-2xl font-bold flex items-center justify-center shadow-md animate-star-pop">
                    {assignedNum}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="font-display text-4xl sm:text-5xl font-bold text-[#1B3A2D] tabular-nums min-h-[58px] flex items-center">
            {countedIndices.length > 0 ? (
              <span className="animate-star-pop">
                {language === 'both'
                  ? `${currentWordEs} · ${currentWordEn}`
                  : language === 'en'
                  ? currentWordEn
                  : currentWordEs}
              </span>
            ) : (
              <span className="text-[#8FA598] text-2xl sm:text-3xl">
                {language === 'en' ? 'Tap a picture' : 'Toca un dibujo'}
              </span>
            )}
          </div>

          {finished && (
            <button
              type="button"
              onClick={handleNextRound}
              className="toy-press flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#16A34A] text-white font-display text-2xl font-bold shadow-[0_6px_0_#15803D] cursor-pointer animate-star-pop"
            >
              {language === 'en' ? 'Next' : 'Siguiente'}
              <ArrowRight className="w-7 h-7" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
