import type { AnimalItem } from './gameData';

type ExtraDef = [
  id: string,
  levelNum: number,
  article: 'el' | 'la',
  name: string,
  nameEn: string,
  soundLabel: string,
  phrase: string,
  phraseEn: string,
  bg: string,
  border: string,
  shadow: string
];

const EXTRA_DEFS: ExtraDef[] = [
  // Nivel 4 · Mascotas de Casa
  ['dog', 4, 'el', 'Perro', 'Dog', '¡Guau!', 'El perro hace guau', 'The dog says woof!', 'bg-[#FFF5E6]', 'border-[#D9A262]', 'shadow-[0_7px_0_#B88142]'],
  ['cat', 4, 'el', 'Gato', 'Cat', '¡Miau!', 'El gato hace miau', 'The cat says meow!', 'bg-[#FFF3E8]', 'border-[#E6A365]', 'shadow-[0_7px_0_#C28044]'],
  ['rabbit', 4, 'el', 'Conejo', 'Rabbit', '¡Boing!', 'El conejo salta boing', 'The rabbit hops!', 'bg-[#FAF7FB]', 'border-[#C8B8D4]', 'shadow-[0_7px_0_#A694B5]'],
  ['hamster', 4, 'el', 'Hámster', 'Hamster', '¡Ñam!', 'El hámster come semillas', 'The hamster nibbles!', 'bg-[#FFF8EB]', 'border-[#DBB074]', 'shadow-[0_7px_0_#B88D52]'],
  ['turtle', 4, 'la', 'Tortuga', 'Turtle', 'Despacio', 'La tortuga camina despacio', 'The turtle walks slowly!', 'bg-[#F0FAF0]', 'border-[#6FA868]', 'shadow-[0_7px_0_#4F8548]'],

  // Nivel 5 · Más de la Granja
  ['pig', 5, 'el', 'Cerdo', 'Pig', '¡Oinc!', 'El cerdo hace oinc', 'The pig says oink!', 'bg-[#FFF0F4]', 'border-[#E698AC]', 'shadow-[0_7px_0_#C4758A]'],
  ['goat', 5, 'la', 'Cabra', 'Goat', '¡Meee!', 'La cabra hace meee', 'The goat says bleat!', 'bg-[#FAF6F0]', 'border-[#BFAEA0]', 'shadow-[0_7px_0_#9C8B7D]'],
  ['hen', 5, 'la', 'Gallina', 'Hen', '¡Cocó!', 'La gallina hace cocó', 'The hen says cluck!', 'bg-[#FFF8EE]', 'border-[#E0AD6E]', 'shadow-[0_7px_0_#BD8A4C]'],
  ['chick', 5, 'el', 'Pollito', 'Chick', '¡Pío-pío!', 'El pollito hace pío-pío', 'The chick says peep!', 'bg-[#FFFBE0]', 'border-[#EBCA46]', 'shadow-[0_7px_0_#C9A626]'],
  ['turkey', 5, 'el', 'Pavo', 'Turkey', '¡Glú-glú!', 'El pavo hace glú-glú', 'The turkey says gobble!', 'bg-[#FFF2EB]', 'border-[#CF7E56]', 'shadow-[0_7px_0_#AB5D38]'],

  // Nivel 6 · Gigantes de la Sabana
  ['giraffe', 6, 'la', 'Jirafa', 'Giraffe', '¡Alta!', 'La jirafa es muy alta', 'The giraffe is very tall!', 'bg-[#FFF9E3]', 'border-[#E3B84F]', 'shadow-[0_7px_0_#BF9530]'],
  ['zebra', 6, 'la', 'Cebra', 'Zebra', '¡Rayas!', 'La cebra tiene rayas', 'The zebra has stripes!', 'bg-[#F5F7F9]', 'border-[#8D98A6]', 'shadow-[0_7px_0_#6B7685]'],
  ['hippo', 6, 'el', 'Hipopótamo', 'Hippo', '¡Chap!', 'El hipopótamo ama el agua', 'The hippo loves water!', 'bg-[#F5F1FA]', 'border-[#A293BC]', 'shadow-[0_7px_0_#807199]'],
  ['rhino', 6, 'el', 'Rinoceronte', 'Rhino', '¡Fuerte!', 'El rinoceronte es fuerte', 'The rhino is strong!', 'bg-[#F2F5F7]', 'border-[#8F9EAA]', 'shadow-[0_7px_0_#6D7C87]'],
  ['cheetah', 6, 'el', 'Guepardo', 'Cheetah', '¡Rápido!', 'El guepardo corre rápido', 'The cheetah runs fast!', 'bg-[#FFF7E2]', 'border-[#E3AD4B]', 'shadow-[0_7px_0_#BF8A2B]'],

  // Nivel 7 · Amigos de la Selva
  ['monkey', 7, 'el', 'Mono', 'Monkey', '¡Uh-uh-ah!', 'El mono salta feliz', 'The monkey jumps happily!', 'bg-[#FBF3EA]', 'border-[#B88254]', 'shadow-[0_7px_0_#946136]'],
  ['tiger', 7, 'el', 'Tigre', 'Tiger', '¡Grrr!', 'El tigre tiene rayas', 'The tiger has stripes!', 'bg-[#FFF2E6]', 'border-[#E68F3C]', 'shadow-[0_7px_0_#C26E20]'],
  ['gorilla', 7, 'el', 'Gorila', 'Gorilla', '¡Um-um!', 'El gorila es grandote', 'The gorilla is big!', 'bg-[#F2F3F7]', 'border-[#6E7485]', 'shadow-[0_7px_0_#4E5463]'],
  ['toucan', 7, 'el', 'Tucán', 'Toucan', '¡Pico!', 'El tucán tiene pico grande', 'The toucan has a big beak!', 'bg-[#FFF7E8]', 'border-[#F09B3E]', 'shadow-[0_7px_0_#CC7B22]'],
  ['sloth', 7, 'el', 'Perezoso', 'Sloth', '¡Zzz!', 'El perezoso descansa feliz', 'The sloth loves to rest!', 'bg-[#F7F3EE]', 'border-[#AD9378]', 'shadow-[0_7px_0_#8A7157]'],

  // Nivel 8 · Bosque Encantado
  ['bear', 8, 'el', 'Oso', 'Bear', '¡Grrr!', 'El oso ama la miel', 'The bear loves honey!', 'bg-[#FAF2EA]', 'border-[#A6744C]', 'shadow-[0_7px_0_#825330]'],
  ['fox', 8, 'el', 'Zorro', 'Fox', '¡Yip-yip!', 'El zorro es muy listo', 'The fox is very clever!', 'bg-[#FFF2E8]', 'border-[#E67B3E]', 'shadow-[0_7px_0_#C25B22]'],
  ['deer', 8, 'el', 'Venado', 'Deer', '¡Salta!', 'El venado vive en el bosque', 'The deer lives in the forest!', 'bg-[#FAF3EB]', 'border-[#C99664]', 'shadow-[0_7px_0_#A67444]'],
  ['squirrel', 8, 'la', 'Ardilla', 'Squirrel', '¡Chic!', 'La ardilla busca nueces', 'The squirrel finds nuts!', 'bg-[#FFF3E8]', 'border-[#D4854C]', 'shadow-[0_7px_0_#B06530]'],
  ['hedgehog', 8, 'el', 'Erizo', 'Hedgehog', '¡Púas!', 'El erizo es redondito', 'The hedgehog is cute and round!', 'bg-[#F7F2EC]', 'border-[#9C7B63]', 'shadow-[0_7px_0_#7A5C46]'],

  // Nivel 9 · Viaje al Polo Frío
  ['penguin', 9, 'el', 'Pingüino', 'Penguin', '¡Splish!', 'El pingüino camina feliz', 'The penguin waddles happily!', 'bg-[#EEF4FA]', 'border-[#5F7896]', 'shadow-[0_7px_0_#405875]'],
  ['polarbear', 9, 'el', 'Oso polar', 'Polar bear', '¡Frío!', 'El oso polar vive en la nieve', 'The polar bear loves snow!', 'bg-[#F0F7FC]', 'border-[#8EBAD9]', 'shadow-[0_7px_0_#6B98B8]'],
  ['seal', 9, 'la', 'Foca', 'Seal', '¡Arf-arf!', 'La foca aplaude contenta', 'The seal claps happily!', 'bg-[#F0F4F8]', 'border-[#91A3B5]', 'shadow-[0_7px_0_#6F8194]'],
  ['walrus', 9, 'la', 'Morsa', 'Walrus', '¡Colmillos!', 'La morsa nada en el hielo', 'The walrus swims in icy water!', 'bg-[#F7F2EE]', 'border-[#A68674]', 'shadow-[0_7px_0_#856756]'],
  ['reindeer', 9, 'el', 'Reno', 'Reindeer', '¡Jingle!', 'El reno corre en la nieve', 'The reindeer runs in snow!', 'bg-[#FAF2EC]', 'border-[#B8845C]', 'shadow-[0_7px_0_#94633E]'],

  // Nivel 10 · Peces del Océano
  ['clownfish', 10, 'el', 'Pez payaso', 'Clownfish', '¡Glup!', 'El pez payaso nada en el mar', 'The clownfish swims in the sea!', 'bg-[#FFF3EB]', 'border-[#F08642]', 'shadow-[0_7px_0_#CC6625]'],
  ['shark', 10, 'el', 'Tiburón', 'Shark', '¡Glup!', 'El tiburón nada rápido', 'The shark swims fast!', 'bg-[#EEF4F9]', 'border-[#6E8CA8]', 'shadow-[0_7px_0_#4E6C87]'],
  ['octopus', 10, 'el', 'Pulpo', 'Octopus', '¡8 brazos!', 'El pulpo tiene ocho brazos', 'The octopus has eight arms!', 'bg-[#F9F0FC]', 'border-[#BE7CD1]', 'shadow-[0_7px_0_#9C5AAE]'],
  ['starfish', 10, 'la', 'Estrella de mar', 'Starfish', '¡Brilla!', 'La estrella descansa en el mar', 'The starfish rests by the sea!', 'bg-[#FFF1EC]', 'border-[#EE826A]', 'shadow-[0_7px_0_#CC624B]'],
  ['seahorse', 10, 'el', 'Caballito de mar', 'Seahorse', '¡Flota!', 'El caballito flota suave', 'The seahorse floats gently!', 'bg-[#FFFBE6]', 'border-[#EBC352]', 'shadow-[0_7px_0_#C9A032]'],

  // Nivel 11 · Tesoros del Mar
  ['crab', 11, 'el', 'Cangrejo', 'Crab', '¡Clic-clac!', 'El cangrejo camina de lado', 'The crab walks sideways!', 'bg-[#FFF0EE]', 'border-[#E35D54]', 'shadow-[0_7px_0_#BF3F36]'],
  ['jellyfish', 11, 'la', 'Medusa', 'Jellyfish', '¡Boing!', 'La medusa flota en el agua', 'The jellyfish floats in water!', 'bg-[#FDF0FC]', 'border-[#E68AD8]', 'shadow-[0_7px_0_#C466B6]'],
  ['lobster', 11, 'la', 'Langosta', 'Lobster', '¡Pinzas!', 'La langosta vive en el mar', 'The lobster lives in the sea!', 'bg-[#FFF0EE]', 'border-[#D95648]', 'shadow-[0_7px_0_#B5392C]'],
  ['seaturtle', 11, 'la', 'Tortuga marina', 'Sea turtle', '¡Nada!', 'La tortuga marina nada lejos', 'The sea turtle swims far!', 'bg-[#EDF9F6]', 'border-[#54AD9C]', 'shadow-[0_7px_0_#368A7A]'],
  ['stingray', 11, 'la', 'Mantarraya', 'Stingray', '¡Vuela!', 'La mantarraya planea en el mar', 'The stingray glides in water!', 'bg-[#EFF5FA]', 'border-[#6E8CA8]', 'shadow-[0_7px_0_#4E6C87]'],

  // Nivel 12 · Aves de Colores
  ['parrot', 12, 'el', 'Loro', 'Parrot', '¡Hola!', 'El loro repite hola', 'The parrot says hello!', 'bg-[#F0FAF2]', 'border-[#40A868]', 'shadow-[0_7px_0_#26854B]'],
  ['flamingo', 12, 'el', 'Flamenco', 'Flamingo', '¡Rosa!', 'El flamenco es muy rosa', 'The flamingo is bright pink!', 'bg-[#FFF0F6]', 'border-[#ED8CB0]', 'shadow-[0_7px_0_#CC6A8E]'],
  ['peacock', 12, 'el', 'Pavo real', 'Peacock', '¡Plumas!', 'El pavo real abre su cola', 'The peacock shows its feathers!', 'bg-[#EDF9F5]', 'border-[#33A37A]', 'shadow-[0_7px_0_#1E805C]'],
  ['swan', 12, 'el', 'Cisne', 'Swan', '¡Suave!', 'El cisne nada en el lago', 'The swan swims in the lake!', 'bg-[#F2F7FB]', 'border-[#9AB5CC]', 'shadow-[0_7px_0_#7693AB]'],
  ['hummingbird', 12, 'el', 'Colibrí', 'Hummingbird', '¡Zum-zum!', 'El colibrí es pequeñito', 'The hummingbird is tiny!', 'bg-[#EEFBF7]', 'border-[#3BB886]', 'shadow-[0_7px_0_#229466]'],

  // Nivel 13 · Aves del Mundo
  ['pelican', 13, 'el', 'Pelícano', 'Pelican', '¡Pico!', 'El pelícano busca peces', 'The pelican scoops up fish!', 'bg-[#FBF9F4]', 'border-[#D9BA82]', 'shadow-[0_7px_0_#B59760]'],
  ['woodpecker', 13, 'el', 'Pájaro carpintero', 'Woodpecker', '¡Toc-toc!', 'El pájaro carpintero hace toc-toc', 'The woodpecker taps tap-tap!', 'bg-[#F9F3EE]', 'border-[#B87D58]', 'shadow-[0_7px_0_#945C3A]'],
  ['pigeon', 13, 'la', 'Paloma', 'Pigeon', '¡Currucú!', 'La paloma vuela en la plaza', 'The pigeon flies in the park!', 'bg-[#F2F5F8]', 'border-[#94A6BA]', 'shadow-[0_7px_0_#728599]'],
  ['ostrich', 13, 'el', 'Avestruz', 'Ostrich', '¡Corre!', 'El avestruz corre muy rápido', 'The ostrich runs so fast!', 'bg-[#F8F3EE]', 'border-[#A68A7C]', 'shadow-[0_7px_0_#85695B]'],
  ['stork', 13, 'la', 'Cigüeña', 'Stork', '¡Clac-clac!', 'La cigüeña vuela alto', 'The stork flies high!', 'bg-[#FFF5F4]', 'border-[#DC786E]', 'shadow-[0_7px_0_#BA564C]'],

  // Nivel 14 · Bichitos del Jardín
  ['butterfly', 14, 'la', 'Mariposa', 'Butterfly', '¡Vuela!', 'La mariposa vuela en flores', 'The butterfly flies on flowers!', 'bg-[#FAF0FC]', 'border-[#B57CD9]', 'shadow-[0_7px_0_#9259B5]'],
  ['bee', 14, 'la', 'Abeja', 'Bee', '¡Bzzz!', 'La abeja hace miel dulce', 'The bee makes sweet honey!', 'bg-[#FFFBE3]', 'border-[#ECC638]', 'shadow-[0_7px_0_#CAA41E]'],
  ['ladybug', 14, 'la', 'Mariquita', 'Ladybug', '¡Puntos!', 'La mariquita tiene puntos', 'The ladybug has little spots!', 'bg-[#FFF0EE]', 'border-[#E04E48]', 'shadow-[0_7px_0_#BD312C]'],
  ['snail', 14, 'el', 'Caracol', 'Snail', '¡Lento!', 'El caracol lleva su casita', 'The snail carries its shell!', 'bg-[#FAF4EC]', 'border-[#C99666]', 'shadow-[0_7px_0_#A67446]'],
  ['ant', 14, 'la', 'Hormiga', 'Ant', '¡Paso!', 'La hormiga trabaja en equipo', 'The ant works with friends!', 'bg-[#FAF1EE]', 'border-[#B56554]', 'shadow-[0_7px_0_#914636]'],

  // Nivel 15 · Más Insectos
  ['dragonfly', 15, 'la', 'Libélula', 'Dragonfly', '¡Zuum!', 'La libélula vuela en el lago', 'The dragonfly zooms by water!', 'bg-[#EDF9F8]', 'border-[#4BB8B2]', 'shadow-[0_7px_0_#2E948F]'],
  ['caterpillar', 15, 'la', 'Oruga', 'Caterpillar', '¡Ñam!', 'La oruga come hojitas', 'The caterpillar eats leaves!', 'bg-[#F1FAF0]', 'border-[#74C466]', 'shadow-[0_7px_0_#53A146]'],
  ['grasshopper', 15, 'el', 'Saltamontes', 'Grasshopper', '¡Boing!', 'El saltamontes da saltotes', 'The grasshopper leaps high!', 'bg-[#F2FAF0]', 'border-[#6AB554]', 'shadow-[0_7px_0_#4A9136]'],
  ['firefly', 15, 'la', 'Luciérnaga', 'Firefly', '¡Luz!', 'La luciérnaga brilla de noche', 'The firefly glows at night!', 'bg-[#FFFBE6]', 'border-[#E6CE45]', 'shadow-[0_7px_0_#C4AC25]'],
  ['beetle', 15, 'el', 'Escarabajo', 'Beetle', '¡Clic!', 'El escarabajo es brillante', 'The beetle is shiny and cool!', 'bg-[#EDF6F8]', 'border-[#428999]', 'shadow-[0_7px_0_#286878]'],

  // Nivel 16 · Aventura en Australia
  ['kangaroo', 16, 'el', 'Canguro', 'Kangaroo', '¡Boing!', 'El canguro salta muy lejos', 'The kangaroo jumps far!', 'bg-[#FBF3EA]', 'border-[#CF925A]', 'shadow-[0_7px_0_#AD713C]'],
  ['koala', 16, 'el', 'Koala', 'Koala', '¡Abracito!', 'El koala duerme en el árbol', 'The koala naps in trees!', 'bg-[#F2F4F6]', 'border-[#929CA6]', 'shadow-[0_7px_0_#707B85]'],
  ['platypus', 16, 'el', 'Ornitorrinco', 'Platypus', '¡Chap!', 'El ornitorrinco nada feliz', 'The platypus swims happily!', 'bg-[#F7F1EB]', 'border-[#A67F62]', 'shadow-[0_7px_0_#856045]'],
  ['wombat', 16, 'el', 'Wombat', 'Wombat', '¡Suave!', 'El wombat es muy tierno', 'The wombat is very cuddly!', 'bg-[#F7F2EC]', 'border-[#A68C78]', 'shadow-[0_7px_0_#856B58]'],
  ['emu', 16, 'el', 'Emú', 'Emu', '¡Corre!', 'El emú camina muy alto', 'The emu walks tall and fast!', 'bg-[#F6F2EC]', 'border-[#968372]', 'shadow-[0_7px_0_#756352]'],

  // Nivel 17 · Amigos de Asia
  ['panda', 17, 'el', 'Panda', 'Panda', '¡Bambú!', 'El panda come bambú rico', 'The panda eats yummy bamboo!', 'bg-[#F4F6F4]', 'border-[#6E7570]', 'shadow-[0_7px_0_#4E5450]'],
  ['redpanda', 17, 'el', 'Panda rojo', 'Red panda', '¡Cola!', 'El panda rojo es esponjoso', 'The red panda is so fluffy!', 'bg-[#FFF2EC]', 'border-[#D46B42]', 'shadow-[0_7px_0_#B04D27]'],
  ['yak', 17, 'el', 'Yak', 'Yak', '¡Lana!', 'El yak vive en montañas frías', 'The yak lives on snowy hills!', 'bg-[#F4F1EE]', 'border-[#7D6659]', 'shadow-[0_7px_0_#5C483D]'],
  ['cobra', 17, 'la', 'Cobra', 'Cobra', '¡Sss!', 'La cobra se enrosca suave', 'The cobra curls up gently!', 'bg-[#F2FAF0]', 'border-[#72AD5E]', 'shadow-[0_7px_0_#528A3F]'],
  ['crane', 17, 'la', 'Grulla', 'Crane', '¡Baila!', 'La grulla baila elegante', 'The crane dances gracefully!', 'bg-[#F5F7FA]', 'border-[#929FAD]', 'shadow-[0_7px_0_#707E8C]'],

  // Nivel 18 · Desierto Soleado
  ['camel', 18, 'el', 'Camello', 'Camel', '¡Arena!', 'El camello camina en arena', 'The camel walks in the sand!', 'bg-[#FFF6E8]', 'border-[#D9A668]', 'shadow-[0_7px_0_#B58348]'],
  ['meerkat', 18, 'la', 'Suricata', 'Meerkat', '¡Vigía!', 'La suricata mira el sol', 'The meerkat watches the sun!', 'bg-[#FAF4EA]', 'border-[#CCAE82]', 'shadow-[0_7px_0_#A88A5E]'],
  ['scorpion', 18, 'el', 'Escorpión', 'Scorpion', '¡Arena!', 'El escorpión vive en el sol', 'The scorpion lives in the desert!', 'bg-[#FFF2E8]', 'border-[#D48448]', 'shadow-[0_7px_0_#B0642C]'],
  ['iguana', 18, 'la', 'Iguana', 'Iguana', '¡Sol!', 'La iguana toma el sol', 'The iguana loves sunshine!', 'bg-[#F0FAF0]', 'border-[#64B56C]', 'shadow-[0_7px_0_#44914B]'],
  ['armadillo', 18, 'el', 'Armadillo', 'Armadillo', '¡Bola!', 'El armadillo se enrolla feliz', 'The armadillo curls up tight!', 'bg-[#F7F1EC]', 'border-[#AC917F]', 'shadow-[0_7px_0_#8A705F]'],

  // Nivel 19 · Reptiles y Agua Dulce
  ['crocodile', 19, 'el', 'Cocodrilo', 'Crocodile', '¡Snap!', 'El cocodrilo nada en el río', 'The crocodile swims in rivers!', 'bg-[#EFFAF0]', 'border-[#5CA864]', 'shadow-[0_7px_0_#3F8546]'],
  ['chameleon', 19, 'el', 'Camaleón', 'Chameleon', '¡Colores!', 'El camaleón cambia de color', 'The chameleon changes colors!', 'bg-[#EDFAF3]', 'border-[#45BF88]', 'shadow-[0_7px_0_#289C68]'],
  ['gecko', 19, 'el', 'Geco', 'Gecko', '¡Sube!', 'El geco camina por paredes', 'The gecko climbs up walls!', 'bg-[#F4FCEB]', 'border-[#84CC4A]', 'shadow-[0_7px_0_#63A62C]'],
  ['beaver', 19, 'el', 'Castor', 'Beaver', '¡Dientes!', 'El castor construye casitas', 'The beaver builds cozy dams!', 'bg-[#F7F0E8]', 'border-[#9E704D]', 'shadow-[0_7px_0_#7A5031]'],
  ['otter', 19, 'la', 'Nutria', 'Otter', '¡Flota!', 'La nutria flota de espaldas', 'The otter floats on its back!', 'bg-[#FAF3EC]', 'border-[#B08663]', 'shadow-[0_7px_0_#8C6544]'],

  // Nivel 20 · Súper Amigos Nocturnos
  ['raccoon', 20, 'el', 'Mapache', 'Raccoon', '¡Antifaz!', 'El mapache lleva antifaz', 'The raccoon wears a mask!', 'bg-[#F2F4F7]', 'border-[#89929E]', 'shadow-[0_7px_0_#67717D]'],
  ['badger', 20, 'el', 'Tejón', 'Badger', '¡Rayas!', 'El tejón es muy tranquilo', 'The badger is calm and cozy!', 'bg-[#F3F4F6]', 'border-[#6E727A]', 'shadow-[0_7px_0_#4E525A]'],
  ['skunk', 20, 'el', 'Zorrillo', 'Skunk', '¡Cola!', 'El zorrillo tiene raya blanca', 'The skunk has a white stripe!', 'bg-[#F4F3F6]', 'border-[#686470]', 'shadow-[0_7px_0_#48454F]'],
  ['bat', 20, 'el', 'Murciélago', 'Bat', '¡Noche!', 'El murciélago vuela de noche', 'The bat flies at night!', 'bg-[#F4F0FA]', 'border-[#7E6B99]', 'shadow-[0_7px_0_#5D4B78]'],
  ['llama', 20, 'la', 'Llama', 'Llama', '¡Suave!', 'La llama es suave y linda', 'The llama is fluffy and sweet!', 'bg-[#FCF8F2]', 'border-[#D4B898]', 'shadow-[0_7px_0_#B09474]'],
];

const numToDifficulty = (n: number): 'easy' | 'medium' | 'hard' =>
  n <= 5 ? 'easy' : n <= 12 ? 'medium' : 'hard';

export const EXTRA_ANIMALS: AnimalItem[] = EXTRA_DEFS.map(
  ([id, levelNum, article, name, nameEn, soundLabel, phrase, phraseEn, accentBg, accentBorder, shadowColor]) => ({
    id,
    level: numToDifficulty(levelNum),
    article,
    name,
    nameEn,
    soundLabel,
    phrase,
    phraseEn,
    findPrompt: `¿Dónde está ${article} ${name.toLowerCase()}?`,
    findPromptEn: `Where is the ${nameEn.toLowerCase()}?`,
    hasAudio: false,
    accentBg,
    accentBorder,
    shadowColor,
  })
);
