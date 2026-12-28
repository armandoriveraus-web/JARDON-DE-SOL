import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { SHAPES, ShapeId, ShapeItem } from '../lib/gameData';
import { sound } from '../lib/audio';
import { DifficultyLevel, LanguageMode } from '../lib/storage';
import { ToyShapeSVG } from './ToyShapes';
import { CelebrationBurst } from './CelebrationBurst';

interface ShapesGameProps {
  difficulty: DifficultyLevel;
  language: LanguageMode;
  onEarnStar: (amount?: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ShapesGame({ difficulty, language, onEarnStar }: ShapesGameProps) {
  const [roundSet, setRoundSet] = useState<ShapeItem[]>([]);
  const [trayOrder, setTrayOrder] = useState<ShapeItem[]>([]);
  const [matched, setMatched] = useState<ShapeId[]>([]);
  const [selected, setSelected] = useState<ShapeId | null>(null);
  const [nudgeSlot, setNudgeSlot] = useState<ShapeId | null>(null);
  const [roundIndex, setRoundIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [burst, setBurst] = useState(0);

  const setupRound = useCallback(
    (idx: number) => {
      let picked: ShapeItem[];
      if (difficulty === 'easy') {
        const start = (idx % 3) * 2;
        picked = SHAPES.slice(start, start + 2);
      } else if (difficulty === 'medium') {
        const start = (idx % 2) * 3;
        picked = SHAPES.slice(start, start + 3);
      } else {
        picked = [...SHAPES];
      }
      setRoundSet(picked);
      setTrayOrder(shuffle(picked));
      setMatched([]);
      setSelected(null);
      setMessage(
        language === 'en'
          ? 'Tap a shape and match its spot'
          : 'Toca una forma y ponla en su lugar'
      );
    },
    [difficulty, language]
  );

  useEffect(() => {
    setupRound(roundIndex);
  }, [roundIndex, difficulty, setupRound]);

  const tryPlaceShape = (shapeId: ShapeId, slotId: ShapeId) => {
    if (matched.includes(slotId)) return;

    if (shapeId === slotId) {
      const item = SHAPES.find((s) => s.id === slotId)!;
      const updated = [...matched, slotId];
      setMatched(updated);
      setSelected(null);
      sound.playWoodClack();
      setBurst((b) => b + 1);
      setMessage(
        language === 'both'
          ? `¡${item.name}! / ${item.nameEn}`
          : language === 'en'
          ? `Great! ${item.nameEn}`
          : `¡Muy bien! ${item.name}`
      );

      if (updated.length === roundSet.length) {
        sound.playCelebration();
        onEarnStar(difficulty === 'hard' ? 3 : difficulty === 'medium' ? 2 : 1);
        setMessage(
          language === 'en' ? 'You matched all shapes!' : '¡Completaste todas las formas!'
        );
        sound.speakBilingual(
          `¡Muy bien! ${item.name}. ¡Completaste todas las formas!`,
          `Great job! ${item.nameEn}. You matched all shapes!`,
          language
        );
        window.setTimeout(() => {
          setRoundIndex((r) => r + 1);
        }, language === 'both' ? 3400 : 2200);
      } else {
        sound.speakBilingual(item.name, item.nameEn, language);
      }
    } else {
      sound.playSoftNudge();
      setNudgeSlot(slotId);
      window.setTimeout(() => setNudgeSlot(null), 380);
      const target = SHAPES.find((s) => s.id === slotId)!;
      setMessage(
        language === 'en'
          ? `That spot is for the ${target.nameEn.toLowerCase()}. Try again!`
          : `Ese es el ${target.name.toLowerCase()}. ¡Prueba otra vez!`
      );
      sound.speakBilingual(
        `Ese lugar es para ${target.name.toLowerCase()}`,
        `That spot is for the ${target.nameEn.toLowerCase()}`,
        language
      );
    }
  };

  const handleSelectTray = (shape: ShapeItem) => {
    if (matched.includes(shape.id)) return;
    sound.playTap();
    setSelected(shape.id);
    setMessage(
      language === 'en'
        ? `Now tap the ${shape.nameEn.toLowerCase()} spot`
        : `Ahora toca el lugar del ${shape.name.toLowerCase()}`
    );
    sound.speakBilingual(shape.name, shape.nameEn, language);
  };

  const handleSlotClick = (slot: ShapeItem) => {
    if (matched.includes(slot.id)) return;
    if (selected) {
      tryPlaceShape(selected, slot.id);
    } else {
      sound.playTap();
      setMessage(
        language === 'en'
          ? `Find the ${slot.nameEn.toLowerCase()}`
          : `Busca el ${slot.name.toLowerCase()}`
      );
      sound.speakBilingual(
        `Busca el ${slot.name.toLowerCase()}`,
        `Find the ${slot.nameEn.toLowerCase()}`,
        language
      );
    }
  };

  const gridCols = difficulty === 'easy' ? 'grid-cols-2 max-w-xl mx-auto' : 'grid-cols-3';

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pb-10">
      <CelebrationBurst trigger={burst} originX={50} originY={38} />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3A2D] text-center sm:text-left">
          {message}
        </h2>
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            setRoundIndex((r) => r + 1);
          }}
          className="toy-press flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white text-[#1B3A2D] border-2 border-[#D4DFCE] shadow-[0_4px_0_#C1D0B9] font-display font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className="w-5 h-5" />
          {language === 'en' ? 'More shapes' : 'Otras formas'}
        </button>
      </div>

      <div className="rounded-[34px] border-4 border-[#DEC39C] bg-[#F7E8CF] shadow-[0_10px_0_#C7A574] p-5 sm:p-9">
        <div className={`grid ${gridCols} gap-4 sm:gap-6 mb-8 sm:mb-10`}>
          {roundSet.map((slot) => {
            const isMatched = matched.includes(slot.id);
            const isNudging = nudgeSlot === slot.id;
            const isHighlighted = selected === slot.id && !isMatched;
            const label = language === 'en' ? slot.nameEn : slot.name;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => handleSlotClick(slot)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const draggedId = e.dataTransfer.getData('text/plain') as ShapeId;
                  if (draggedId) tryPlaceShape(draggedId, slot.id);
                }}
                aria-label={label}
                className={`toy-press aspect-square rounded-[26px] flex flex-col items-center justify-center p-2.5 sm:p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/30 ${
                  isMatched
                    ? 'bg-white border-4 border-white shadow-[0_6px_0_#C7A574] animate-star-pop'
                    : isHighlighted
                    ? 'bg-[#FFFDF5] border-4 border-[#F59E0B] shadow-inner'
                    : 'bg-[#E5CEAA]/80 border-4 border-dashed border-[#B59264] shadow-inner'
                } ${isNudging ? 'animate-gentle-nudge' : ''}`}
              >
                <ToyShapeSVG
                  shape={slot.id}
                  fill={isMatched ? slot.color : 'rgba(138, 102, 58, 0.2)'}
                  stroke={isMatched ? slot.dark : '#9A7749'}
                  dashed={!isMatched}
                  className={difficulty === 'hard' ? 'w-16 h-16 sm:w-22 sm:h-22' : 'w-20 h-20 sm:w-28 sm:h-28'}
                />
                <span className="mt-1.5 font-display text-xs sm:text-base font-bold text-[#5E4528]">
                  {language === 'both' ? `${slot.name} · ${slot.nameEn}` : label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-6 border-t-2 border-[#DEC39C]">
          <div className={`grid ${gridCols} gap-4 sm:gap-6`}>
            {trayOrder.map((shape) => {
              const isPlaced = matched.includes(shape.id);
              const isSelected = selected === shape.id;
              return (
                <div key={shape.id} className="flex items-center justify-center">
                  {isPlaced ? (
                    <div className="w-full aspect-square rounded-[26px] border-2 border-dashed border-[#D3B68B] opacity-40" />
                  ) : (
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', shape.id);
                        setSelected(shape.id);
                        sound.playTap();
                      }}
                      onClick={() => handleSelectTray(shape)}
                      aria-label={language === 'en' ? shape.nameEn : shape.name}
                      className={`toy-press w-full aspect-square rounded-[26px] bg-white border-4 flex flex-col items-center justify-center p-2.5 sm:p-4 cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/30 ${
                        isSelected
                          ? 'border-[#F59E0B] shadow-[0_8px_0_#D97706] -translate-y-2'
                          : 'border-[#F1EAE0] shadow-[0_8px_0_#C7A574] hover:-translate-y-1'
                      }`}
                    >
                      <ToyShapeSVG
                        shape={shape.id}
                        fill={shape.color}
                        stroke={shape.dark}
                        className={difficulty === 'hard' ? 'w-16 h-16 sm:w-22 sm:h-22' : 'w-20 h-20 sm:w-28 sm:h-28'}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
