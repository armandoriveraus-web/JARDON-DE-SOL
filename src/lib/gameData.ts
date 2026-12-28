import { AnimalId } from './audio';
import { DifficultyLevel } from './storage';
import { EXTRA_ANIMALS } from './extraAnimalsData';

export const MEADOW_BG = '/src/assets/images/meadow_home_bg_1798353392736.jpg';

export type ActivityId = 'home' | 'animals' | 'colors' | 'shapes' | 'music' | 'counting' | 'english';

export interface AnimalItem {
  id: AnimalId;
  level: DifficultyLevel;
  article: 'el' | 'la';
  name: string;
  nameEn: string;
  soundLabel: string;
  phrase: string;
  phraseEn: string;
  findPrompt: string;
  findPromptEn: string;
  image?: string;
  hasAudio?: boolean;
  accentBg: string;
  accentBorder: string;
  shadowColor: string;
}

export const ANIMALS: AnimalItem[] = [
  // Nivel 1: Fáciles (5 animales clásicos)
  {
    id: 'lion',
    level: 'easy',
    article: 'el',
    name: 'León',
    nameEn: 'Lion',
    soundLabel: '¡Grrrr!',
    phrase: 'El león hace grrrr',
    phraseEn: 'The lion says roar!',
    findPrompt: '¿Dónde está el león?',
    findPromptEn: 'Where is the lion?',
    image: '/src/assets/images/animal_lion_1798353392967.jpg',
    accentBg: 'bg-[#FFF9E8]',
    accentBorder: 'border-[#E6B84C]',
    shadowColor: 'shadow-[0_7px_0_#D8A12F]',
  },
  {
    id: 'cow',
    level: 'easy',
    article: 'la',
    name: 'Vaca',
    nameEn: 'Cow',
    soundLabel: '¡Muuu!',
    phrase: 'La vaca hace muuu',
    phraseEn: 'The cow says moo!',
    findPrompt: '¿Dónde está la vaca?',
    findPromptEn: 'Where is the cow?',
    image: '/src/assets/images/animal_cow_1798353393993.jpg',
    accentBg: 'bg-[#FBF7F2]',
    accentBorder: 'border-[#BFA18A]',
    shadowColor: 'shadow-[0_7px_0_#A6846B]',
  },
  {
    id: 'elephant',
    level: 'easy',
    article: 'el',
    name: 'Elefante',
    nameEn: 'Elephant',
    soundLabel: '¡Prrrr!',
    phrase: 'El elefante hace prrrr',
    phraseEn: 'The elephant trumpets!',
    findPrompt: '¿Dónde está el elefante?',
    findPromptEn: 'Where is the elephant?',
    image: '/src/assets/images/animal_elephant_1798353393630.jpg',
    accentBg: 'bg-[#F0F7FC]',
    accentBorder: 'border-[#7FA8C9]',
    shadowColor: 'shadow-[0_7px_0_#5E8BB0]',
  },
  {
    id: 'frog',
    level: 'easy',
    article: 'la',
    name: 'Rana',
    nameEn: 'Frog',
    soundLabel: '¡Croac!',
    phrase: 'La rana hace croac',
    phraseEn: 'The frog says ribbit!',
    findPrompt: '¿Dónde está la rana?',
    findPromptEn: 'Where is the frog?',
    image: '/src/assets/images/animal_frog_1798353394557.jpg',
    accentBg: 'bg-[#EFFAF0]',
    accentBorder: 'border-[#65B36E]',
    shadowColor: 'shadow-[0_7px_0_#489451]',
  },
  {
    id: 'duck',
    level: 'easy',
    article: 'el',
    name: 'Patito',
    nameEn: 'Duck',
    soundLabel: '¡Cuac!',
    phrase: 'El patito hace cuac',
    phraseEn: 'The duck says quack!',
    findPrompt: '¿Dónde está el patito?',
    findPromptEn: 'Where is the duck?',
    image: '/src/assets/images/animal_duck_1798353394257.jpg',
    accentBg: 'bg-[#FFFBE6]',
    accentBorder: 'border-[#E8C538]',
    shadowColor: 'shadow-[0_7px_0_#CFA91E]',
  },

  // Nivel 2: Medio (5 nuevos animales de granja y bosque)
  {
    id: 'rooster',
    level: 'medium',
    article: 'el',
    name: 'Gallo',
    nameEn: 'Rooster',
    soundLabel: '¡Kikirikí!',
    phrase: 'El gallo hace kikirikí',
    phraseEn: 'The rooster crows cock-a-doodle-doo!',
    findPrompt: '¿Dónde está el gallo?',
    findPromptEn: 'Where is the rooster?',
    image: '/src/assets/images/animal_rooster_1798354847686.jpg',
    accentBg: 'bg-[#FFF3EC]',
    accentBorder: 'border-[#E08A68]',
    shadowColor: 'shadow-[0_7px_0_#C26947]',
  },
  {
    id: 'horse',
    level: 'medium',
    article: 'el',
    name: 'Caballo',
    nameEn: 'Horse',
    soundLabel: '¡Hiiiii!',
    phrase: 'El caballo relincha',
    phraseEn: 'The horse says neigh!',
    findPrompt: '¿Dónde está el caballo?',
    findPromptEn: 'Where is the horse?',
    image: '/src/assets/images/animal_horse_1798354848050.jpg',
    accentBg: 'bg-[#FBF4EC]',
    accentBorder: 'border-[#C6956A]',
    shadowColor: 'shadow-[0_7px_0_#A37349]',
  },
  {
    id: 'sheep',
    level: 'medium',
    article: 'la',
    name: 'Oveja',
    nameEn: 'Sheep',
    soundLabel: '¡Beeee!',
    phrase: 'La oveja hace beeee',
    phraseEn: 'The sheep says baa!',
    findPrompt: '¿Dónde está la oveja?',
    findPromptEn: 'Where is the sheep?',
    image: '/src/assets/images/animal_sheep_1798354848611.jpg',
    accentBg: 'bg-[#F7F9F5]',
    accentBorder: 'border-[#A7B8A0]',
    shadowColor: 'shadow-[0_7px_0_#81967A]',
  },
  {
    id: 'owl',
    level: 'medium',
    article: 'el',
    name: 'Búho',
    nameEn: 'Owl',
    soundLabel: '¡Uh-uh!',
    phrase: 'El búho hace uh-uh',
    phraseEn: 'The owl says hoot!',
    findPrompt: '¿Dónde está el búho?',
    findPromptEn: 'Where is the owl?',
    image: '/src/assets/images/animal_owl_1798354849022.jpg',
    accentBg: 'bg-[#F6F2FB]',
    accentBorder: 'border-[#A992C9]',
    shadowColor: 'shadow-[0_7px_0_#866FA6]',
  },
  {
    id: 'wolf',
    level: 'medium',
    article: 'el',
    name: 'Lobo',
    nameEn: 'Wolf',
    soundLabel: '¡Auuuu!',
    phrase: 'El lobo aúlla auuuu',
    phraseEn: 'The wolf howls!',
    findPrompt: '¿Dónde está el lobo?',
    findPromptEn: 'Where is the wolf?',
    image: '/src/assets/images/animal_wolf_1798354849109.jpg',
    accentBg: 'bg-[#F1F4F8]',
    accentBorder: 'border-[#8C9EB5]',
    shadowColor: 'shadow-[0_7px_0_#6B7E96]',
  },

  // Nivel 3: Reto (5 animales más difíciles de aprender)
  {
    id: 'dolphin',
    level: 'hard',
    article: 'el',
    name: 'Delfín',
    nameEn: 'Dolphin',
    soundLabel: '¡Iii-iii!',
    phrase: 'El delfín silba y salta',
    phraseEn: 'The dolphin whistles!',
    findPrompt: '¿Dónde está el delfín?',
    findPromptEn: 'Where is the dolphin?',
    image: '/src/assets/images/animal_dolphin_1798354849768.jpg',
    accentBg: 'bg-[#ECF9FC]',
    accentBorder: 'border-[#5FB0C9]',
    shadowColor: 'shadow-[0_7px_0_#3F8FA8]',
  },
  {
    id: 'donkey',
    level: 'hard',
    article: 'el',
    name: 'Burro',
    nameEn: 'Donkey',
    soundLabel: '¡Hi-jaw!',
    phrase: 'El burro rebuzna hi-jaw',
    phraseEn: 'The donkey says hee-haw!',
    findPrompt: '¿Dónde está el burro?',
    findPromptEn: 'Where is the donkey?',
    accentBg: 'bg-[#F5F4F2]',
    accentBorder: 'border-[#9BA1AB]',
    shadowColor: 'shadow-[0_7px_0_#767D88]',
  },
  {
    id: 'crow',
    level: 'hard',
    article: 'el',
    name: 'Cuervo',
    nameEn: 'Crow',
    soundLabel: '¡Caw-caw!',
    phrase: 'El cuervo hace caw-caw',
    phraseEn: 'The crow says caw!',
    findPrompt: '¿Dónde está el cuervo?',
    findPromptEn: 'Where is the crow?',
    accentBg: 'bg-[#F0F1F7]',
    accentBorder: 'border-[#6D7896]',
    shadowColor: 'shadow-[0_7px_0_#4E5873]',
  },
  {
    id: 'whale',
    level: 'hard',
    article: 'la',
    name: 'Ballena',
    nameEn: 'Whale',
    soundLabel: '¡Oooo-uu!',
    phrase: 'La ballena canta en el mar',
    phraseEn: 'The whale sings in the ocean!',
    findPrompt: '¿Dónde está la ballena?',
    findPromptEn: 'Where is the whale?',
    accentBg: 'bg-[#EAF4FB]',
    accentBorder: 'border-[#5A97C4]',
    shadowColor: 'shadow-[0_7px_0_#3D76A3]',
  },
  {
    id: 'eagle',
    level: 'hard',
    article: 'el',
    name: 'Águila',
    nameEn: 'Eagle',
    soundLabel: '¡Kiii-iii!',
    phrase: 'El águila chilla en el cielo',
    phraseEn: 'The eagle cries in the sky!',
    findPrompt: '¿Dónde está el águila?',
    findPromptEn: 'Where is the eagle?',
    accentBg: 'bg-[#FCF5EC]',
    accentBorder: 'border-[#C99B63]',
    shadowColor: 'shadow-[0_7px_0_#A37641]',
  },
  ...EXTRA_ANIMALS,
];

export interface ColorItem {
  id: string;
  name: string;
  nameEn: string;
  fill: string;
  highlight: string;
  rim: string;
  text: string;
}

export const BUBBLE_COLORS: ColorItem[] = [
  { id: 'rojo', name: 'Rojo', nameEn: 'Red', fill: '#EF4444', highlight: '#FCA5A5', rim: '#B91C1C', text: '#991B1B' },
  { id: 'azul', name: 'Azul', nameEn: 'Blue', fill: '#2563EB', highlight: '#93C5FD', rim: '#1D4ED8', text: '#1E3A8A' },
  { id: 'amarillo', name: 'Amarillo', nameEn: 'Yellow', fill: '#F59E0B', highlight: '#FDE68A', rim: '#B45309', text: '#78350F' },
  { id: 'verde', name: 'Verde', nameEn: 'Green', fill: '#16A34A', highlight: '#86EFAC', rim: '#15803D', text: '#14532D' },
  { id: 'naranja', name: 'Naranja', nameEn: 'Orange', fill: '#EA580C', highlight: '#FDBA74', rim: '#C2410C', text: '#7C2D12' },
  { id: 'morado', name: 'Morado', nameEn: 'Purple', fill: '#7C3AED', highlight: '#C4B5FD', rim: '#5B21B6', text: '#4C1D95' },
];

export type ShapeId = 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'moon';

export interface ShapeItem {
  id: ShapeId;
  name: string;
  nameEn: string;
  color: string;
  dark: string;
  light: string;
}

export const SHAPES: ShapeItem[] = [
  { id: 'circle', name: 'Círculo', nameEn: 'Circle', color: '#EF4444', dark: '#B91C1C', light: '#FEE2E2' },
  { id: 'square', name: 'Cuadrado', nameEn: 'Square', color: '#2563EB', dark: '#1D4ED8', light: '#DBEAFE' },
  { id: 'triangle', name: 'Triángulo', nameEn: 'Triangle', color: '#16A34A', dark: '#15803D', light: '#DCFCE7' },
  { id: 'star', name: 'Estrella', nameEn: 'Star', color: '#F59E0B', dark: '#B45309', light: '#FEF3C7' },
  { id: 'heart', name: 'Corazón', nameEn: 'Heart', color: '#EC4899', dark: '#BE185D', light: '#FCE7F3' },
  { id: 'moon', name: 'Luna', nameEn: 'Moon', color: '#7C3AED', dark: '#5B21B6', light: '#EDE9FE' },
];

export interface XylophoneNote {
  id: string;
  label: string;
  freq: number;
  color: string;
  dark: string;
  heightPercent: number;
}

export const XYLOPHONE_NOTES: XylophoneNote[] = [
  { id: 'do1', label: 'Do', freq: 261.63, color: '#EF4444', dark: '#B91C1C', heightPercent: 100 },
  { id: 're', label: 'Re', freq: 293.66, color: '#F97316', dark: '#C2410C', heightPercent: 93 },
  { id: 'mi', label: 'Mi', freq: 329.63, color: '#EAB308', dark: '#A16207', heightPercent: 86 },
  { id: 'fa', label: 'Fa', freq: 349.23, color: '#22C55E', dark: '#15803D', heightPercent: 80 },
  { id: 'sol', label: 'Sol', freq: 392.0, color: '#06B6D4', dark: '#0E7490', heightPercent: 74 },
  { id: 'la', label: 'La', freq: 440.0, color: '#3B82F6', dark: '#1D4ED8', heightPercent: 68 },
  { id: 'si', label: 'Si', freq: 493.88, color: '#8B5CF6', dark: '#6D28D9', heightPercent: 62 },
  { id: 'do2', label: 'Do', freq: 523.25, color: '#EC4899', dark: '#BE185D', heightPercent: 56 },
];

export interface GuidedSong {
  id: string;
  title: string;
  titleEn: string;
  notes: string[];
  beats?: number[];
  tempoBpm?: number;
  minDifficulty: DifficultyLevel;
}

export const GUIDED_SONGS: GuidedSong[] = [
  // Fácil (solo usan Do, Re, Mi, Fa, Sol — compatibles con las 5 barras)
  {
    id: 'estrellita_facil',
    title: 'Estrellita',
    titleEn: 'Twinkle Star',
    notes: ['do1', 'do1', 'sol', 'sol', 'la', 'la', 'sol', 'fa', 'fa', 'mi', 'mi', 're', 're', 'do1'],
    beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
    tempoBpm: 112,
    minDifficulty: 'easy',
  },
  {
    id: 'ovejita',
    title: 'Ovejita',
    titleEn: 'Mary Had a Lamb',
    notes: ['mi', 're', 'do1', 're', 'mi', 'mi', 'mi', 're', 're', 're', 'mi', 'sol', 'sol', 'mi', 're', 'do1', 're', 'mi', 'mi', 'mi', 're', 're', 'mi', 're', 'do1'],
    beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
    tempoBpm: 120,
    minDifficulty: 'medium',
  },
  {
    id: 'alegria',
    title: 'Oda a la Alegría',
    titleEn: 'Ode to Joy',
    notes: ['mi', 'mi', 'fa', 'sol', 'sol', 'fa', 'mi', 're', 'do1', 'do1', 're', 'mi', 'mi', 're', 're'],
    beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 0.5, 2],
    tempoBpm: 116,
    minDifficulty: 'medium',
  },
  {
    id: 'panecillos',
    title: 'Panecillos',
    titleEn: 'Hot Cross Buns',
    notes: ['mi', 're', 'do1', 'mi', 're', 'do1', 'do1', 'do1', 'do1', 'do1', 're', 're', 're', 're', 'mi', 're', 'do1'],
    beats: [1, 1, 2, 1, 1, 2, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1, 1, 2],
    tempoBpm: 116,
    minDifficulty: 'medium',
  },
  {
    id: 'fray_santiago',
    title: 'Fray Santiago',
    titleEn: 'Frère Jacques',
    notes: ['do1', 're', 'mi', 'do1', 'do1', 're', 'mi', 'do1', 'mi', 'fa', 'sol', 'mi', 'fa', 'sol'],
    beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2],
    tempoBpm: 120,
    minDifficulty: 'easy',
  },
  {
    id: 'llueve',
    title: 'Llueve',
    titleEn: 'Rain Rain',
    notes: ['sol', 'mi', 'sol', 'sol', 'mi', 'sol', 'sol', 'mi', 'fa', 'mi', 're', 're', 'do1'],
    beats: [1, 1, 1, 1, 1, 1, 0.5, 0.5, 1, 1, 1, 1, 2],
    tempoBpm: 116,
    minDifficulty: 'easy',
  },

  // Medio (usan las 8 barras)
  {
    id: 'alegre',
    title: 'Paseo Alegre',
    titleEn: 'Happy Walk',
    notes: ['do1', 're', 'mi', 'do1', 'mi', 'fa', 'sol', 'sol', 'la', 'sol', 'fa', 'mi', 'do1'],
    beats: [1, 1, 1, 1, 1, 1, 1.5, 1, 1, 1, 1, 1, 2],
    tempoBpm: 120,
    minDifficulty: 'medium',
  },
  {
    id: 'puente_londres',
    title: 'Puente de Londres',
    titleEn: 'London Bridge',
    notes: ['sol', 'la', 'sol', 'fa', 'mi', 'fa', 'sol', 're', 'mi', 'fa', 'mi', 'fa', 'sol', 'sol', 'la', 'sol', 'fa', 'mi', 'fa', 'sol', 're', 'sol', 'mi', 'do1'],
    beats: [1.5, 0.5, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2, 1.5, 0.5, 1, 1, 1, 1, 2, 2, 2, 1, 2],
    tempoBpm: 128,
    minDifficulty: 'hard',
  },
  {
    id: 'la_granja',
    title: 'La Granja',
    titleEn: 'Old MacDonald',
    notes: ['sol', 'sol', 'sol', 're', 'mi', 'mi', 're', 'si', 'si', 'la', 'la', 'sol'],
    beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2],
    tempoBpm: 124,
    minDifficulty: 'medium',
  },
  {
    id: 'rema_bote',
    title: 'Rema tu Bote',
    titleEn: 'Row Your Boat',
    notes: ['do1', 'do1', 'do1', 're', 'mi', 'mi', 're', 'mi', 'fa', 'sol', 'do2', 'do2', 'sol', 'sol', 'mi', 'mi', 'do1', 'do1', 'sol', 'fa', 'mi', 're', 'do1'],
    beats: [1.5, 1.5, 1, 0.5, 1.5, 1, 0.5, 1, 0.5, 2, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1, 0.5, 1, 0.5, 2],
    tempoBpm: 122,
    minDifficulty: 'hard',
  },

  // Difícil (canciones más largas)
  {
    id: 'cumple',
    title: 'Cumpleaños',
    titleEn: 'Happy Birthday',
    notes: ['do1', 'do1', 're', 'do1', 'fa', 'mi', 'do1', 'do1', 're', 'do1', 'sol', 'fa', 'do1', 'do1', 'do2', 'la', 'fa', 'mi', 're'],
    beats: [0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 1, 2],
    tempoBpm: 112,
    minDifficulty: 'hard',
  },
  {
    id: 'campanitas',
    title: 'Campanitas',
    titleEn: 'Jingle Bells',
    notes: ['mi', 'mi', 'mi', 'mi', 'mi', 'mi', 'mi', 'sol', 'do1', 're', 'mi', 'fa', 'fa', 'fa', 'fa', 'fa', 'mi', 'mi', 'mi', 'mi', 're', 're', 'mi', 're', 'sol'],
    beats: [1, 1, 2, 1, 1, 2, 1, 1, 1.5, 0.5, 3, 1, 1, 1.5, 0.5, 1, 1, 1, 0.5, 0.5, 1, 1, 1, 2, 2],
    tempoBpm: 132,
    minDifficulty: 'hard',
  },
  {
    id: 'arana',
    title: 'Arañita',
    titleEn: 'Itsy Bitsy Spider',
    notes: [
      'do1', 'do1', 'do1', 're', 'mi', 'mi', 'mi', 're', 'do1', 're', 'mi', 'do1',
      'mi', 'mi', 'fa', 'sol', 'sol', 'fa', 'mi', 'fa', 'sol', 'mi',
      'do1', 'do1', 're', 'mi', 'mi', 're', 'do1', 're', 'mi', 'do1',
      'do1', 'do1', 'do1', 're', 'mi', 'mi', 'mi', 're', 'do1', 're', 'mi', 'do1',
    ],
    beats: [
      1, 0.5, 1, 0.5, 1.5, 1, 0.5, 1, 0.5, 1, 0.5, 3,
      1.5, 1, 0.5, 2.5, 0.5, 1, 0.5, 1, 0.5, 3,
      1.5, 1, 0.5, 2.5, 0.5, 1, 0.5, 1, 0.5, 3,
      1, 0.5, 1, 0.5, 1.5, 1, 0.5, 1, 0.5, 1, 0.5, 3,
    ],
    tempoBpm: 165,
    minDifficulty: 'hard',
  },
];

export interface CountingRound {
  count: number;
  word: string;
  wordEn: string;
  singular: string;
  plural: string;
  singularEn: string;
  pluralEn: string;
  kind: 'apple' | 'strawberry' | 'orange' | 'pear' | 'butterfly';
  accent: string;
}

export const COUNTING_ROUNDS: CountingRound[] = [
  { count: 1, word: 'Uno', wordEn: 'One', singular: 'manzana', plural: 'manzanas', singularEn: 'apple', pluralEn: 'apples', kind: 'apple', accent: '#EF4444' },
  { count: 2, word: 'Dos', wordEn: 'Two', singular: 'fresa', plural: 'fresas', singularEn: 'strawberry', pluralEn: 'strawberries', kind: 'strawberry', accent: '#E11D48' },
  { count: 3, word: 'Tres', wordEn: 'Three', singular: 'naranja', plural: 'naranjas', singularEn: 'orange', pluralEn: 'oranges', kind: 'orange', accent: '#EA580C' },
  { count: 4, word: 'Cuatro', wordEn: 'Four', singular: 'pera', plural: 'peras', singularEn: 'pear', pluralEn: 'pears', kind: 'pear', accent: '#16A34A' },
  { count: 5, word: 'Cinco', wordEn: 'Five', singular: 'mariposa', plural: 'mariposas', singularEn: 'butterfly', pluralEn: 'butterflies', kind: 'butterfly', accent: '#7C3AED' },
  { count: 6, word: 'Seis', wordEn: 'Six', singular: 'manzana', plural: 'manzanas', singularEn: 'apple', pluralEn: 'apples', kind: 'apple', accent: '#EF4444' },
  { count: 7, word: 'Siete', wordEn: 'Seven', singular: 'fresa', plural: 'fresas', singularEn: 'strawberry', pluralEn: 'strawberries', kind: 'strawberry', accent: '#E11D48' },
  { count: 8, word: 'Ocho', wordEn: 'Eight', singular: 'naranja', plural: 'naranjas', singularEn: 'orange', pluralEn: 'oranges', kind: 'orange', accent: '#EA580C' },
  { count: 9, word: 'Nueve', wordEn: 'Nine', singular: 'pera', plural: 'peras', singularEn: 'pear', pluralEn: 'pears', kind: 'pear', accent: '#16A34A' },
  { count: 10, word: 'Diez', wordEn: 'Ten', singular: 'mariposa', plural: 'mariposas', singularEn: 'butterfly', pluralEn: 'butterflies', kind: 'butterfly', accent: '#7C3AED' },
];

export const NUMBER_WORDS = ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez'];
export const NUMBER_WORDS_EN = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

export interface EnglishCard {
  id: string;
  en: string;
  es: string;
  phraseEn: string;
  phraseEs: string;
  kind: 'greeting' | 'animal' | 'color' | 'shape' | 'fruit' | 'nature';
  visual: 'sun' | 'hello' | 'bye' | 'heart' | 'water' | 'star' | 'lion' | 'cow' | 'elephant' | 'frog' | 'duck' | 'red' | 'blue' | 'yellow' | 'green' | 'apple' | 'orange' | 'moon' | 'butterfly' | 'pear';
  bg: string;
  border: string;
  shadow: string;
  level: DifficultyLevel;
}

export const ENGLISH_CARDS: EnglishCard[] = [
  // Fácil: Saludos y palabras básicas
  { id: 'hello', en: 'Hello', es: 'Hola', phraseEn: 'Hello, friend!', phraseEs: 'Hola, amigo', kind: 'greeting', visual: 'hello', bg: 'bg-[#FFF9E8]', border: 'border-[#E6B84C]', shadow: 'shadow-[0_7px_0_#D8A12F]', level: 'easy' },
  { id: 'sun', en: 'Sun', es: 'Sol', phraseEn: 'The sun is bright!', phraseEs: 'El sol brilla', kind: 'nature', visual: 'sun', bg: 'bg-[#FFFBE6]', border: 'border-[#EAB308]', shadow: 'shadow-[0_7px_0_#CA8A04]', level: 'easy' },
  { id: 'apple', en: 'Apple', es: 'Manzana', phraseEn: 'A red apple', phraseEs: 'Una manzana roja', kind: 'fruit', visual: 'apple', bg: 'bg-[#FEF2F2]', border: 'border-[#F87171]', shadow: 'shadow-[0_7px_0_#DC2626]', level: 'easy' },
  { id: 'heart', en: 'Love', es: 'Amor', phraseEn: 'I love you!', phraseEs: 'Te quiero', kind: 'greeting', visual: 'heart', bg: 'bg-[#FDF2F8]', border: 'border-[#F472B6]', shadow: 'shadow-[0_7px_0_#DB2777]', level: 'easy' },

  // Medio: Animales y colores
  { id: 'lion', en: 'Lion', es: 'León', phraseEn: 'Lion!', phraseEs: 'León', kind: 'animal', visual: 'lion', bg: 'bg-[#FFF9E8]', border: 'border-[#E6B84C]', shadow: 'shadow-[0_7px_0_#D8A12F]', level: 'medium' },
  { id: 'cow', en: 'Cow', es: 'Vaca', phraseEn: 'Cow!', phraseEs: 'Vaca', kind: 'animal', visual: 'cow', bg: 'bg-[#FBF7F2]', border: 'border-[#BFA18A]', shadow: 'shadow-[0_7px_0_#A6846B]', level: 'medium' },
  { id: 'red', en: 'Red', es: 'Rojo', phraseEn: 'This color is red', phraseEs: 'Este color es rojo', kind: 'color', visual: 'red', bg: 'bg-[#FEF2F2]', border: 'border-[#EF4444]', shadow: 'shadow-[0_7px_0_#B91C1C]', level: 'medium' },
  { id: 'blue', en: 'Blue', es: 'Azul', phraseEn: 'This color is blue', phraseEs: 'Este color es azul', kind: 'color', visual: 'blue', bg: 'bg-[#EFF6FF]', border: 'border-[#3B82F6]', shadow: 'shadow-[0_7px_0_#1D4ED8]', level: 'medium' },
  { id: 'yellow', en: 'Yellow', es: 'Amarillo', phraseEn: 'This color is yellow', phraseEs: 'Este color es amarillo', kind: 'color', visual: 'yellow', bg: 'bg-[#FEFCE8]', border: 'border-[#F59E0B]', shadow: 'shadow-[0_7px_0_#B45309]', level: 'medium' },
  { id: 'green', en: 'Green', es: 'Verde', phraseEn: 'This color is green', phraseEs: 'Este color es verde', kind: 'color', visual: 'green', bg: 'bg-[#F0FDF4]', border: 'border-[#22C55E]', shadow: 'shadow-[0_7px_0_#15803D]', level: 'medium' },

  // Reto: Mundo y vocabulario amplio
  { id: 'elephant', en: 'Elephant', es: 'Elefante', phraseEn: 'Big elephant!', phraseEs: 'Elefante grande', kind: 'animal', visual: 'elephant', bg: 'bg-[#F0F7FC]', border: 'border-[#7FA8C9]', shadow: 'shadow-[0_7px_0_#5E8BB0]', level: 'hard' },
  { id: 'frog', en: 'Frog', es: 'Rana', phraseEn: 'Little green frog', phraseEs: 'Ranita verde', kind: 'animal', visual: 'frog', bg: 'bg-[#EFFAF0]', border: 'border-[#65B36E]', shadow: 'shadow-[0_7px_0_#489451]', level: 'hard' },
  { id: 'duck', en: 'Duck', es: 'Patito', phraseEn: 'Yellow duck', phraseEs: 'Patito amarillo', kind: 'animal', visual: 'duck', bg: 'bg-[#FFFBE6]', border: 'border-[#E8C538]', shadow: 'shadow-[0_7px_0_#CFA91E]', level: 'hard' },
  { id: 'star', en: 'Star', es: 'Estrella', phraseEn: 'Twinkle star', phraseEs: 'Estrella brillante', kind: 'shape', visual: 'star', bg: 'bg-[#FFFBEB]', border: 'border-[#F59E0B]', shadow: 'shadow-[0_7px_0_#B45309]', level: 'hard' },
  { id: 'moon', en: 'Moon', es: 'Luna', phraseEn: 'Good night, moon!', phraseEs: 'Buenas noches, luna', kind: 'nature', visual: 'moon', bg: 'bg-[#F5F3FF]', border: 'border-[#8B5CF6]', shadow: 'shadow-[0_7px_0_#6D28D9]', level: 'hard' },
  { id: 'butterfly', en: 'Butterfly', es: 'Mariposa', phraseEn: 'Pretty butterfly', phraseEs: 'Linda mariposa', kind: 'nature', visual: 'butterfly', bg: 'bg-[#FDF4FF]', border: 'border-[#C084FC]', shadow: 'shadow-[0_7px_0_#9333EA]', level: 'hard' },
  { id: 'orange', en: 'Orange', es: 'Naranja', phraseEn: 'Sweet orange', phraseEs: 'Naranja dulce', kind: 'fruit', visual: 'orange', bg: 'bg-[#FFF7ED]', border: 'border-[#FB923C]', shadow: 'shadow-[0_7px_0_#C2410C]', level: 'hard' },
  { id: 'pear', en: 'Pear', es: 'Pera', phraseEn: 'Yummy green pear', phraseEs: 'Rica pera verde', kind: 'fruit', visual: 'pear', bg: 'bg-[#F7FEE7]', border: 'border-[#84CC16]', shadow: 'shadow-[0_7px_0_#4D7C0F]', level: 'hard' },
];

export const STICKERS = [
  { id: 'sol', label: 'Sol', labelEn: 'Sun', needed: 1, color: '#F59E0B' },
  { id: 'flor', label: 'Flor', labelEn: 'Flower', needed: 3, color: '#EC4899' },
  { id: 'arcoiris', label: 'Arcoíris', labelEn: 'Rainbow', needed: 6, color: '#3B82F6' },
  { id: 'estrella', label: 'Estrella', labelEn: 'Star', needed: 10, color: '#EAB308' },
  { id: 'corona', label: 'Corona', labelEn: 'Crown', needed: 15, color: '#7C3AED' },
  { id: 'trofeo', label: 'Campeón', labelEn: 'Champion', needed: 25, color: '#16A34A' },
];

export const DIFFICULTY_META: Record<DifficultyLevel, { label: string; labelEn: string; stars: number }> = {
  easy: { label: 'Fácil', labelEn: 'Easy', stars: 1 },
  medium: { label: 'Medio', labelEn: 'Medium', stars: 2 },
  hard: { label: 'Difícil', labelEn: 'Hard', stars: 3 },
};
