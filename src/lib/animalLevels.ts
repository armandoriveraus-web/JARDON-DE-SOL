import type { AnimalId } from './audio';

export interface AnimalLevelConfig {
  num: number;
  stage: 1 | 2 | 3 | 4;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  animalIds: AnimalId[];
  testLength: number;
  passScore: number;
  bonusStars: number;
}

export const STAGE_META: Record<
  1 | 2 | 3 | 4,
  {
    nameEs: string;
    nameEn: string;
    color: string;
    activeClass: string;
    badgeClass: string;
    range: string;
  }
> = {
  1: {
    nameEs: 'Casa y Granja',
    nameEn: 'Home & Farm',
    color: '#16A34A',
    activeClass: 'bg-[#16A34A] text-white shadow-[0_3px_0_#15803D]',
    badgeClass: 'bg-[#EFFAF0] text-[#15803D] border-[#86EFAC]',
    range: '1–5',
  },
  2: {
    nameEs: 'Sabana y Frío',
    nameEn: 'Safari & Polar',
    color: '#F59E0B',
    activeClass: 'bg-[#F59E0B] text-white shadow-[0_3px_0_#B45309]',
    badgeClass: 'bg-[#FFFBEB] text-[#B45309] border-[#FCD34D]',
    range: '6–10',
  },
  3: {
    nameEs: 'Mar, Aves y Bichos',
    nameEn: 'Sea, Birds & Bugs',
    color: '#2563EB',
    activeClass: 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]',
    badgeClass: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#93C5FD]',
    range: '11–15',
  },
  4: {
    nameEs: 'Viaje por el Mundo',
    nameEn: 'Around the World',
    color: '#7C3AED',
    activeClass: 'bg-[#7C3AED] text-white shadow-[0_3px_0_#5B21B6]',
    badgeClass: 'bg-[#F5F3FF] text-[#5B21B6] border-[#C4B5FD]',
    range: '16–20',
  },
};

export const TOTAL_ANIMAL_LEVELS = 20;

// 20 completely distinct levels × 5 unique animals = 100 unique animals (zero duplicates!)
export const ANIMAL_LEVELS: AnimalLevelConfig[] = [
  // Etapa 1: Casa y Granja (1–5)
  {
    num: 1,
    stage: 1,
    titleEs: 'Primeros Amigos',
    titleEn: 'First Friends',
    subtitleEs: '5 animales clásicos',
    subtitleEn: '5 classic animals',
    animalIds: ['lion', 'cow', 'elephant', 'frog', 'duck'],
    testLength: 5,
    passScore: 4,
    bonusStars: 2,
  },
  {
    num: 2,
    stage: 1,
    titleEs: 'Granja y Bosque',
    titleEn: 'Farm & Forest',
    subtitleEs: '5 animales con sonido real',
    subtitleEn: '5 animals with real sounds',
    animalIds: ['rooster', 'horse', 'sheep', 'owl', 'wolf'],
    testLength: 5,
    passScore: 4,
    bonusStars: 2,
  },
  {
    num: 3,
    stage: 1,
    titleEs: 'Mar y Cielo',
    titleEn: 'Sea & Sky',
    subtitleEs: '5 animales con sonido real',
    subtitleEn: '5 animals with real sounds',
    animalIds: ['dolphin', 'donkey', 'crow', 'whale', 'eagle'],
    testLength: 5,
    passScore: 4,
    bonusStars: 2,
  },
  {
    num: 4,
    stage: 1,
    titleEs: 'Mascotas de Casa',
    titleEn: 'Home Pets',
    subtitleEs: '5 mascotas tiernas',
    subtitleEn: '5 cute pets',
    animalIds: ['dog', 'cat', 'rabbit', 'hamster', 'turtle'],
    testLength: 5,
    passScore: 4,
    bonusStars: 2,
  },
  {
    num: 5,
    stage: 1,
    titleEs: 'Más de la Granja',
    titleEn: 'More Farm Friends',
    subtitleEs: '5 amigos de granja',
    subtitleEn: '5 farm friends',
    animalIds: ['pig', 'goat', 'hen', 'chick', 'turkey'],
    testLength: 5,
    passScore: 4,
    bonusStars: 2,
  },

  // Etapa 2: Sabana y Frío (6–10)
  {
    num: 6,
    stage: 2,
    titleEs: 'Gigantes de la Sabana',
    titleEn: 'Safari Giants',
    subtitleEs: '5 animales de la sabana',
    subtitleEn: '5 safari animals',
    animalIds: ['giraffe', 'zebra', 'hippo', 'rhino', 'cheetah'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 7,
    stage: 2,
    titleEs: 'Amigos de la Selva',
    titleEn: 'Jungle Friends',
    subtitleEs: '5 animales tropicales',
    subtitleEn: '5 jungle animals',
    animalIds: ['monkey', 'tiger', 'gorilla', 'toucan', 'sloth'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 8,
    stage: 2,
    titleEs: 'Bosque Encantado',
    titleEn: 'Woodland Friends',
    subtitleEs: '5 animales del bosque',
    subtitleEn: '5 woodland animals',
    animalIds: ['bear', 'fox', 'deer', 'squirrel', 'hedgehog'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 9,
    stage: 2,
    titleEs: 'Viaje al Polo Frío',
    titleEn: 'Polar Trip',
    subtitleEs: '5 animales de la nieve',
    subtitleEn: '5 snow animals',
    animalIds: ['penguin', 'polarbear', 'seal', 'walrus', 'reindeer'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 10,
    stage: 2,
    titleEs: 'Peces del Océano',
    titleEn: 'Ocean Swimmers',
    subtitleEs: '5 amigos del agua',
    subtitleEn: '5 ocean friends',
    animalIds: ['clownfish', 'shark', 'octopus', 'starfish', 'seahorse'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },

  // Etapa 3: Mar, Aves y Bichos (11–15)
  {
    num: 11,
    stage: 3,
    titleEs: 'Tesoros del Mar',
    titleEn: 'Sea Treasures',
    subtitleEs: '5 criaturas marinas',
    subtitleEn: '5 sea creatures',
    animalIds: ['crab', 'jellyfish', 'lobster', 'seaturtle', 'stingray'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 12,
    stage: 3,
    titleEs: 'Aves de Colores',
    titleEn: 'Colorful Birds',
    subtitleEs: '5 aves hermosas',
    subtitleEn: '5 colorful birds',
    animalIds: ['parrot', 'flamingo', 'peacock', 'swan', 'hummingbird'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 13,
    stage: 3,
    titleEs: 'Aves del Mundo',
    titleEn: 'World Birds',
    subtitleEs: '5 aves increíbles',
    subtitleEn: '5 amazing birds',
    animalIds: ['pelican', 'woodpecker', 'pigeon', 'ostrich', 'stork'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 14,
    stage: 3,
    titleEs: 'Bichitos del Jardín',
    titleEn: 'Garden Bugs',
    subtitleEs: '5 bichitos lindos',
    subtitleEn: '5 cute garden bugs',
    animalIds: ['butterfly', 'bee', 'ladybug', 'snail', 'ant'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },
  {
    num: 15,
    stage: 3,
    titleEs: 'Más Insectos',
    titleEn: 'More Bugs',
    subtitleEs: '5 insectos mágicos',
    subtitleEn: '5 tiny insects',
    animalIds: ['dragonfly', 'caterpillar', 'grasshopper', 'firefly', 'beetle'],
    testLength: 5,
    passScore: 4,
    bonusStars: 3,
  },

  // Etapa 4: Viaje por el Mundo (16–20)
  {
    num: 16,
    stage: 4,
    titleEs: 'Aventura en Australia',
    titleEn: 'Australia Trip',
    subtitleEs: '5 amigos de Australia',
    subtitleEn: '5 Aussie friends',
    animalIds: ['kangaroo', 'koala', 'platypus', 'wombat', 'emu'],
    testLength: 5,
    passScore: 4,
    bonusStars: 4,
  },
  {
    num: 17,
    stage: 4,
    titleEs: 'Amigos de Asia',
    titleEn: 'Asia Friends',
    subtitleEs: '5 animales de Asia',
    subtitleEn: '5 Asian animals',
    animalIds: ['panda', 'redpanda', 'yak', 'cobra', 'crane'],
    testLength: 5,
    passScore: 4,
    bonusStars: 4,
  },
  {
    num: 18,
    stage: 4,
    titleEs: 'Desierto Soleado',
    titleEn: 'Sunny Desert',
    subtitleEs: '5 animales del desierto',
    subtitleEn: '5 desert animals',
    animalIds: ['camel', 'meerkat', 'scorpion', 'iguana', 'armadillo'],
    testLength: 5,
    passScore: 4,
    bonusStars: 4,
  },
  {
    num: 19,
    stage: 4,
    titleEs: 'Reptiles y Agua Dulce',
    titleEn: 'Rivers & Reptiles',
    subtitleEs: '5 amigos del río',
    subtitleEn: '5 river friends',
    animalIds: ['crocodile', 'chameleon', 'gecko', 'beaver', 'otter'],
    testLength: 5,
    passScore: 4,
    bonusStars: 4,
  },
  {
    num: 20,
    stage: 4,
    titleEs: 'Amigos Nocturnos',
    titleEn: 'Night Friends',
    subtitleEs: '¡Los últimos 5 animales!',
    subtitleEn: 'Final 5 animals!',
    animalIds: ['raccoon', 'badger', 'skunk', 'bat', 'llama'],
    testLength: 5,
    passScore: 4,
    bonusStars: 5,
  },
];
