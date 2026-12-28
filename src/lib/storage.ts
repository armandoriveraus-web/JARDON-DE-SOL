export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type LanguageMode = 'es' | 'both' | 'en';

export interface GameProgress {
  stars: number;
  muted: boolean;
  stickers: string[];
  difficulty: DifficultyLevel;
  language: LanguageMode;
  unlockedAnimalLevels: number;
  passedAnimalLevels: DifficultyLevel[];
  animalLevel: number;
  unlockedAnimalLevel: number;
  passedAnimalLevelNums: number[];
}

const STORAGE_KEY = 'jardin_de_sol_progress_v1';

const DEFAULT_PROGRESS: GameProgress = {
  stars: 0,
  muted: false,
  stickers: [],
  difficulty: 'easy',
  language: 'es',
  unlockedAnimalLevels: 1,
  passedAnimalLevels: [],
  animalLevel: 1,
  unlockedAnimalLevel: 1,
  passedAnimalLevelNums: [],
};

export function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    const difficulty: DifficultyLevel =
      parsed.difficulty === 'easy' || parsed.difficulty === 'medium' || parsed.difficulty === 'hard'
        ? parsed.difficulty
        : 'easy';
    const language: LanguageMode =
      parsed.language === 'es' || parsed.language === 'both' || parsed.language === 'en'
        ? parsed.language
        : 'es';
    const legacyUnlocked =
      typeof parsed.unlockedAnimalLevels === 'number' &&
      parsed.unlockedAnimalLevels >= 1 &&
      parsed.unlockedAnimalLevels <= 3
        ? Math.floor(parsed.unlockedAnimalLevels)
        : 1;
    const passedAnimalLevels = Array.isArray(parsed.passedAnimalLevels)
      ? parsed.passedAnimalLevels.filter(
          (lvl): lvl is DifficultyLevel => lvl === 'easy' || lvl === 'medium' || lvl === 'hard'
        )
      : [];

    // Migrate legacy 1–3 progress seamlessly into the 1–20 roadmap
    const legacyPassedNums = passedAnimalLevels.map((lvl) =>
      lvl === 'easy' ? 1 : lvl === 'medium' ? 2 : 3
    );
    const passedAnimalLevelNums = Array.from(
      new Set([
        ...(Array.isArray(parsed.passedAnimalLevelNums)
          ? parsed.passedAnimalLevelNums.filter(
              (n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 20
            )
          : []),
        ...legacyPassedNums,
      ])
    ).sort((a, b) => a - b);

    const unlockedAnimalLevel = Math.min(
      20,
      Math.max(
        1,
        typeof parsed.unlockedAnimalLevel === 'number' && Number.isFinite(parsed.unlockedAnimalLevel)
          ? Math.floor(parsed.unlockedAnimalLevel)
          : 1,
        legacyUnlocked
      )
    );

    const rawAnimalLevel =
      typeof parsed.animalLevel === 'number' && Number.isFinite(parsed.animalLevel)
        ? Math.floor(parsed.animalLevel)
        : 1;
    const animalLevel = Math.min(unlockedAnimalLevel, Math.max(1, rawAnimalLevel));

    return {
      stars: typeof parsed.stars === 'number' && Number.isFinite(parsed.stars) ? parsed.stars : 0,
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : false,
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
      difficulty,
      language,
      unlockedAnimalLevels: legacyUnlocked,
      passedAnimalLevels,
      animalLevel,
      unlockedAnimalLevel,
      passedAnimalLevelNums,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: GameProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
