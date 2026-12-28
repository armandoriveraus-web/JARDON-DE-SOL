import { useEffect, useMemo, useRef, useState } from 'react';
import { Music, Play, Square } from 'lucide-react';
import { GUIDED_SONGS, GuidedSong, XYLOPHONE_NOTES, XylophoneNote } from '../lib/gameData';
import { sound } from '../lib/audio';
import { DifficultyLevel, LanguageMode } from '../lib/storage';
import { CelebrationBurst } from './CelebrationBurst';

interface FloatingNote {
  id: number;
  x: number;
  color: string;
}

interface MusicGameProps {
  difficulty: DifficultyLevel;
  language: LanguageMode;
  onEarnStar: (amount?: number) => void;
}

export function MusicGame({ difficulty, language, onEarnStar }: MusicGameProps) {
  const [pressedId, setPressedId] = useState<string | null>(null);
  const [activeSong, setActiveSong] = useState<GuidedSong | null>(null);
  const [songStep, setSongStep] = useState(0);
  const [notes, setNotes] = useState<FloatingNote[]>([]);
  const [burst, setBurst] = useState(0);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [previewStep, setPreviewStep] = useState<number | null>(null);
  const [previewSlow, setPreviewSlow] = useState(false);
  const [showSongs, setShowSongs] = useState(true);
  const isPointerDownRef = useRef(false);
  const noteIdRef = useRef(1);
  const previewTimersRef = useRef<number[]>([]);

  const visibleNotes = useMemo(() => {
    return difficulty === 'easy' ? XYLOPHONE_NOTES.slice(0, 6) : XYLOPHONE_NOTES;
  }, [difficulty]);

  const availableSongs = useMemo(() => {
    return GUIDED_SONGS.filter((s) => s.minDifficulty === difficulty);
  }, [difficulty]);

  const stopPreview = () => {
    previewTimersRef.current.forEach((t) => window.clearTimeout(t));
    previewTimersRef.current = [];
    setIsPreviewing(false);
    setPreviewStep(null);
  };

  useEffect(() => {
    return () => {
      previewTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (activeSong && activeSong.minDifficulty !== difficulty) {
      stopPreview();
      setActiveSong(null);
      setSongStep(0);
    }
  }, [difficulty, activeSong]);

  const highlightedNoteId =
    isPreviewing && activeSong && previewStep !== null
      ? activeSong.notes[previewStep]
      : activeSong && !isPreviewing
      ? activeSong.notes[songStep]
      : null;

  const emitFloatingNote = (note: XylophoneNote, idx: number) => {
    const stepWidth = 88 / Math.max(visibleNotes.length, 1);
    const newNote: FloatingNote = {
      id: noteIdRef.current++,
      x: 6 + idx * stepWidth,
      color: note.color,
    };
    setNotes((prev) => [...prev.slice(-10), newNote]);
    window.setTimeout(() => {
      setNotes((prev) => prev.filter((n) => n.id !== newNote.id));
    }, 900);
  };

  const triggerNote = (note: XylophoneNote, idx: number) => {
    sound.playXylophone(note.freq);
    setPressedId(note.id);
    window.setTimeout(() => setPressedId((prev) => (prev === note.id ? null : prev)), 180);
    emitFloatingNote(note, idx);

    if (activeSong && !isPreviewing && note.id === activeSong.notes[songStep]) {
      const nextStep = songStep + 1;
      if (nextStep >= activeSong.notes.length) {
        sound.playCelebration();
        setBurst((b) => b + 1);
        onEarnStar(difficulty === 'hard' ? 3 : 2);
        sound.speakBilingual(
          `¡Bravo! Tocaste ${activeSong.title}`,
          `Bravo! You played ${activeSong.titleEn}`,
          language
        );
        setSongStep(0);
      } else {
        setSongStep(nextStep);
      }
    }
  };

  const handlePlayExample = (song: GuidedSong) => {
    if (isPreviewing) {
      stopPreview();
      return;
    }
    stopPreview();
    setIsPreviewing(true);
    setSongStep(0);

    const bpm = (song.tempoBpm ?? 116) * (previewSlow ? 0.7 : 1);
    const beatMs = 60000 / bpm;

    let elapsedMs = 0;
    song.notes.forEach((nId, i) => {
      const durationBeats = song.beats?.[i] ?? 1;
      const startAt = Math.round(elapsedMs);
      elapsedMs += durationBeats * beatMs;

      const timer = window.setTimeout(() => {
        const barIdx = visibleNotes.findIndex((n) => n.id === nId);
        const note = barIdx >= 0 ? visibleNotes[barIdx] : XYLOPHONE_NOTES.find((n) => n.id === nId);
        if (!note) return;
        setPreviewStep(i);
        sound.playXylophone(note.freq);
        setPressedId(note.id);
        emitFloatingNote(note, barIdx >= 0 ? barIdx : 0);

        const releaseMs = Math.max(120, Math.min(260, Math.round(durationBeats * beatMs * 0.72)));
        const releaseTimer = window.setTimeout(() => {
          setPressedId((prev) => (prev === note.id ? null : prev));
        }, releaseMs);
        previewTimersRef.current.push(releaseTimer);

        if (i === song.notes.length - 1) {
          const doneTimer = window.setTimeout(
            () => {
              setIsPreviewing(false);
              setPreviewStep(null);
            },
            Math.max(450, Math.round(durationBeats * beatMs))
          );
          previewTimersRef.current.push(doneTimer);
        }
      }, startAt);

      previewTimersRef.current.push(timer);
    });
  };

  const displayedStep = isPreviewing && previewStep !== null ? previewStep : songStep;

  return (
    <div
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-10 select-none"
      onPointerUp={() => { isPointerDownRef.current = false; }}
      onPointerLeave={() => { isPointerDownRef.current = false; }}
    >
      <CelebrationBurst trigger={burst} originX={50} originY={40} />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3A2D]">
            {activeSong
              ? isPreviewing
                ? language === 'en'
                  ? `Listening · ${activeSong.titleEn}`
                  : `Escuchando · ${activeSong.title}`
                : language === 'en'
                ? `Follow the light · ${activeSong.titleEn}`
                : `Sigue la luz · ${activeSong.title}`
              : language === 'en'
              ? 'Play the rainbow xylophone!'
              : '¡Toca el xilófono arcoíris!'}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 p-1.5 bg-white/90 rounded-2xl shadow-sm border border-[#DCE5D8] shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              stopPreview();
              setActiveSong(null);
              setSongStep(0);
            }}
            className={`px-4 py-2 rounded-xl font-display text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              !activeSong ? 'bg-[#16A34A] text-white shadow-[0_3px_0_#15803D]' : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            {language === 'en' ? 'Free' : 'Libre'}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setShowSongs((prev) => !prev);
            }}
            className={`px-4 py-2 rounded-xl font-display text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              showSongs || activeSong
                ? 'bg-[#7C3AED] text-white shadow-[0_3px_0_#5B21B6]'
                : 'text-[#3F5E4E] hover:bg-[#EFF5EC]'
            }`}
          >
            {language === 'en'
              ? `Songs (${availableSongs.length})`
              : `Canciones (${availableSongs.length})`}
          </button>
        </div>
      </div>

      {/* Prominent Example / Rhythm Guide Bar whenever a song is selected */}
      {activeSong && (
        <div className="mb-4 flex flex-wrap items-center justify-center sm:justify-between gap-3 px-4 py-3 rounded-2xl bg-[#FFF9E8] border-2 border-[#E6B84C] shadow-sm">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handlePlayExample(activeSong)}
              className={`toy-press inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display text-base font-bold text-white whitespace-nowrap shrink-0 cursor-pointer ${
                isPreviewing
                  ? 'bg-[#EF4444] shadow-[0_4px_0_#B91C1C]'
                  : 'bg-[#F59E0B] shadow-[0_4px_0_#B45309]'
              }`}
              aria-label={isPreviewing ? 'Detener ejemplo' : 'Escuchar ejemplo de la canción'}
            >
              {isPreviewing ? (
                <Square className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
              {isPreviewing
                ? language === 'en'
                  ? 'Stop example'
                  : 'Parar ejemplo'
                : language === 'en'
                ? 'Hear example'
                : 'Escuchar ejemplo'}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playTap();
                if (isPreviewing) stopPreview();
                setPreviewSlow((s) => !s);
              }}
              className={`px-3.5 py-2.5 rounded-xl font-display text-sm font-bold whitespace-nowrap shrink-0 border-2 cursor-pointer transition-colors ${
                previewSlow
                  ? 'bg-[#16A34A] border-[#15803D] text-white'
                  : 'bg-white border-[#DEC386] text-[#6B4E1A] hover:bg-[#FFF2CC]'
              }`}
            >
              {previewSlow
                ? language === 'en'
                  ? 'Slow'
                  : 'Lento'
                : language === 'en'
                ? 'Normal'
                : 'Normal'}
            </button>
          </div>

          <span className="text-sm font-bold text-[#6B4E1A]">
            {isPreviewing
              ? language === 'en'
                ? 'Watch the glowing bars to follow the rhythm'
                : 'Mira las barras que brillan para seguir el ritmo'
              : language === 'en'
              ? 'Tap the button to hear how the rhythm goes'
              : 'Úsalo como guía para escuchar el ritmo de la canción'}
          </span>
        </div>
      )}

      {/* Tidy wrapped song shelf for easy picking */}
      {showSongs && (
        <div className="mb-5 p-3 bg-white/88 rounded-2xl border border-[#DCE5D8] shadow-sm">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {availableSongs.map((song) => {
              const isSelected = activeSong?.id === song.id;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => {
                    sound.playTap();
                    stopPreview();
                    setActiveSong(song);
                    setSongStep(0);
                    sound.speakBilingual(
                      `Vamos a tocar ${song.title}`,
                      `Let's play ${song.titleEn}`,
                      language
                    );
                  }}
                  className={`px-3.5 py-2 rounded-xl font-display text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white shadow-[0_3px_0_#5B21B6]'
                      : 'bg-[#F3F7F1] text-[#324F40] hover:bg-[#E5EFE0]'
                  }`}
                >
                  {language === 'en' ? song.titleEn : song.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="relative rounded-[34px] border-4 border-[#DEC39C] bg-[#F6E4C6] shadow-[0_10px_0_#C7A574] px-4 sm:px-8 pt-10 pb-8">
        <div className="pointer-events-none absolute inset-x-0 -top-6 h-24 overflow-visible" aria-hidden="true">
          {notes.map((n) => (
            <span
              key={n.id}
              style={{ left: `${n.x}%`, color: n.color }}
              className="absolute bottom-0 animate-note-float"
            >
              <Music className="w-10 h-10 stroke-[2.8]" />
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 sm:gap-3.5 h-[290px] sm:h-[340px]">
          {visibleNotes.map((note, idx) => {
            const isPressed = pressedId === note.id;
            const isNext = highlightedNoteId === note.id;
            return (
              <button
                key={note.id}
                type="button"
                onPointerDown={() => {
                  if (isPreviewing) stopPreview();
                  isPointerDownRef.current = true;
                  triggerNote(note, idx);
                }}
                onPointerEnter={() => {
                  if (!isPreviewing && isPointerDownRef.current) triggerNote(note, idx);
                }}
                style={{
                  height: `${note.heightPercent}%`,
                  backgroundColor: note.color,
                  boxShadow: isPressed
                    ? `0 2px 0 ${note.dark}`
                    : `0 8px 0 ${note.dark}`,
                  transform: isPressed ? 'translateY(6px) scale(0.98)' : undefined,
                }}
                aria-label={`Nota ${note.label}`}
                className={`relative flex-1 rounded-[22px] flex flex-col items-center justify-between py-5 text-white cursor-pointer transition-transform duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1B3A2D]/40 ${
                  isNext ? 'ring-4 ring-white animate-pulse-ring' : ''
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-[#FDE68A] border-2 border-[#B45309]/50" aria-hidden="true" />
                <span className="font-display text-lg sm:text-2xl font-bold drop-shadow-sm">
                  {note.label}
                </span>
                <span className="w-4 h-4 rounded-full bg-[#FDE68A] border-2 border-[#B45309]/50" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Visual Rhythm Progress Dots: wider pill shapes visually represent longer held notes! */}
        {activeSong && (
          <div className="mt-6 flex flex-wrap justify-center items-center gap-2" aria-label="Progreso de la canción">
            {activeSong.notes.map((nId, i) => {
              const barColor = XYLOPHONE_NOTES.find((n) => n.id === nId)?.color || '#999';
              const beats = activeSong.beats?.[i] ?? 1;
              const widthClass = beats >= 1.75 ? 'w-7' : beats >= 1.25 ? 'w-5' : 'w-3.5';
              return (
                <span
                  key={`${nId}-${i}`}
                  style={{
                    backgroundColor: i <= displayedStep ? barColor : 'rgba(138, 102, 58, 0.25)',
                    transform: i === displayedStep ? 'scale(1.28)' : 'scale(1)',
                  }}
                  className={`${widthClass} h-3.5 rounded-full transition-transform duration-150`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
