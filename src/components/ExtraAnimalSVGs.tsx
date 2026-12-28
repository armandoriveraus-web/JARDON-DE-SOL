import { renderPetsFarmSafari } from './animals/PetsFarmSafariSVGs';
import { renderJungleForestArctic } from './animals/JungleForestArcticSVGs';
import { renderOceanBirds } from './animals/OceanBirdsSVGs';
import { renderBugsWorld } from './animals/BugsWorldSVGs';
import { renderDesertReptilesNight } from './animals/DesertReptilesNightSVGs';

interface ExtraAnimalSVGProps {
  id: string;
  className?: string;
}

export function ExtraAnimalSVG({ id, className = 'w-[90%] h-[90%]' }: ExtraAnimalSVGProps) {
  const custom =
    renderPetsFarmSafari(id, className) ||
    renderJungleForestArctic(id, className) ||
    renderOceanBirds(id, className) ||
    renderBugsWorld(id, className) ||
    renderDesertReptilesNight(id, className);
  if (custom) return custom;

  if (id === 'donkey') {
    return (
      <svg viewBox="0 0 220 220" className={className} role="img" aria-hidden="true">
        <defs>
          <radialGradient id="donkeyCoat" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#B8BCC4" />
            <stop offset="100%" stopColor="#7C838F" />
          </radialGradient>
          <linearGradient id="donkeyEar" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#949AA5" />
            <stop offset="100%" stopColor="#6B727E" />
          </linearGradient>
          <radialGradient id="donkeyMuzzle" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#F5EFE6" />
            <stop offset="100%" stopColor="#DCD2C3" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="110" cy="196" rx="58" ry="11" fill="#D8CEBF" opacity="0.65" />

        {/* Back body & legs */}
        <ellipse cx="110" cy="158" rx="46" ry="34" fill="#7D8490" />
        <rect x="78" y="168" width="18" height="28" rx="9" fill="#6F7682" />
        <rect x="124" y="168" width="18" height="28" rx="9" fill="#6F7682" />
        <rect x="78" y="186" width="18" height="10" rx="5" fill="#4B515C" />
        <rect x="124" y="186" width="18" height="10" rx="5" fill="#4B515C" />

        {/* Belly patch */}
        <ellipse cx="110" cy="164" rx="28" ry="22" fill="#E3DBD0" />

        {/* Long friendly donkey ears */}
        <g transform="rotate(-18 76 74)">
          <ellipse cx="72" cy="48" rx="14" ry="36" fill="url(#donkeyEar)" />
          <ellipse cx="72" cy="52" rx="7.5" ry="25" fill="#EBC7CB" />
        </g>
        <g transform="rotate(18 144 74)">
          <ellipse cx="148" cy="48" rx="14" ry="36" fill="url(#donkeyEar)" />
          <ellipse cx="148" cy="52" rx="7.5" ry="25" fill="#EBC7CB" />
        </g>

        {/* Fluffy neck mane tuft */}
        <path
          d="M90 66 Q104 48 112 62 Q122 46 130 68 Q112 76 90 66 Z"
          fill="#4E5561"
        />

        {/* Head */}
        <ellipse cx="110" cy="106" rx="46" ry="42" fill="url(#donkeyCoat)" />

        {/* Cream muzzle */}
        <ellipse cx="110" cy="126" rx="31" ry="23" fill="url(#donkeyMuzzle)" />

        {/* Rosy cheeks */}
        <ellipse cx="76" cy="116" rx="10" ry="6.5" fill="#EC9A9E" opacity="0.55" />
        <ellipse cx="144" cy="116" rx="10" ry="6.5" fill="#EC9A9E" opacity="0.55" />

        {/* Expressive eyes */}
        <circle cx="91" cy="96" r="8.5" fill="#2A2F38" />
        <circle cx="88.5" cy="93" r="2.8" fill="#FFFFFF" />
        <circle cx="129" cy="96" r="8.5" fill="#2A2F38" />
        <circle cx="126.5" cy="93" r="2.8" fill="#FFFFFF" />

        {/* Soft eyebrows */}
        <path d="M81 83 Q91 79 99 83" stroke="#535A66" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M121 83 Q129 79 139 83" stroke="#535A66" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Nostrils & warm smile */}
        <ellipse cx="100" cy="123" rx="4" ry="2.8" fill="#5D534C" />
        <ellipse cx="120" cy="123" rx="4" ry="2.8" fill="#5D534C" />
        <path
          d="M96 135 Q110 144 124 135"
          stroke="#5D534C"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Little red bandana scarf for storybook charm */}
        <path
          d="M78 144 Q110 158 142 144 L110 166 Z"
          fill="#DC6458"
        />
        <path
          d="M79 144 Q110 155 141 144"
          stroke="#F4C77B"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  if (id === 'crow') {
    return (
      <svg viewBox="0 0 220 220" className={className} role="img" aria-hidden="true">
        <defs>
          <radialGradient id="crowBody" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#586680" />
            <stop offset="55%" stopColor="#2F384C" />
            <stop offset="100%" stopColor="#1F2533" />
          </radialGradient>
          <linearGradient id="crowWing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A5A78" />
            <stop offset="100%" stopColor="#232B3B" />
          </linearGradient>
          <linearGradient id="crowBeak" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4BC5B" />
            <stop offset="100%" stopColor="#CF8A2A" />
          </linearGradient>
        </defs>

        {/* Ground shadow & warm twig */}
        <ellipse cx="110" cy="196" rx="54" ry="10" fill="#D5D2E0" opacity="0.65" />
        <path d="M52 178 Q110 173 172 178" stroke="#9E7B5A" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M150 176 L162 162" stroke="#9E7B5A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="166" cy="158" rx="9" ry="5" transform="rotate(-30 166 158)" fill="#7EB56B" />

        {/* Little feet on branch */}
        <path d="M92 162 L92 176 M84 176 L100 176 M126 162 L126 176 M118 176 L134 176" stroke="#C98A3A" strokeWidth="6" strokeLinecap="round" />

        {/* Tail feathers */}
        <path d="M62 132 L30 156 L46 168 L74 148 Z" fill="#232A3A" />
        <path d="M68 136 L44 166 L62 172 L82 146 Z" fill="#2E374B" />

        {/* Round plump crow body */}
        <ellipse cx="110" cy="126" rx="52" ry="48" fill="url(#crowBody)" />

        {/* Subtle blue-violet feather sheen */}
        <ellipse cx="114" cy="134" rx="34" ry="26" fill="#5D6F91" opacity="0.28" />

        {/* Layered wing */}
        <path
          d="M72 114 C56 138 78 164 120 150 C106 138 96 122 86 106 Z"
          fill="url(#crowWing)"
        />
        <path d="M76 134 Q90 144 106 142" stroke="#6E82A6" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />

        {/* Head */}
        <circle cx="114" cy="78" r="36" fill="url(#crowBody)" />

        {/* Cute feather crest */}
        <path d="M98 46 Q104 30 116 44 Q124 32 128 48 Z" fill="#2B3447" />

        {/* Expressive friendly eyes with warm rim */}
        <circle cx="102" cy="76" r="9.5" fill="#F8F9FC" />
        <circle cx="104" cy="76" r="5.8" fill="#1D222E" />
        <circle cx="106" cy="73.5" r="2.2" fill="#FFFFFF" />

        <circle cx="132" cy="76" r="9.5" fill="#F8F9FC" />
        <circle cx="134" cy="76" r="5.8" fill="#1D222E" />
        <circle cx="136" cy="73.5" r="2.2" fill="#FFFFFF" />

        {/* Soft rosy cheeks */}
        <ellipse cx="90" cy="89" rx="7" ry="4.5" fill="#E89CA8" opacity="0.45" />
        <ellipse cx="144" cy="89" rx="7" ry="4.5" fill="#E89CA8" opacity="0.45" />

        {/* Rounded warm beak */}
        <path d="M114 82 L144 92 L114 104 Q109 93 114 82 Z" fill="url(#crowBeak)" />
        <path d="M115 94 L138 93" stroke="#9B6319" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'whale') {
    return (
      <svg viewBox="0 0 220 220" className={className} role="img" aria-hidden="true">
        <defs>
          <radialGradient id="whaleBack" cx="42%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#6EAAD4" />
            <stop offset="65%" stopColor="#3E7EAD" />
            <stop offset="100%" stopColor="#2C5E87" />
          </radialGradient>
          <linearGradient id="whaleBelly" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F4F9FC" />
            <stop offset="100%" stopColor="#C8DFEE" />
          </linearGradient>
        </defs>

        {/* Soft water ripples underneath */}
        <ellipse cx="110" cy="184" rx="76" ry="13" fill="#B5DCF0" opacity="0.65" />
        <path d="M40 182 Q70 174 100 182 T160 182 T186 180" stroke="#85C2E3" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Cheerful water spout droplets */}
        <path d="M108 62 Q98 38 78 36" stroke="#8CD0F0" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M114 62 Q124 38 144 36" stroke="#8CD0F0" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="72" cy="30" r="5" fill="#99D8F5" />
        <circle cx="150" cy="30" r="5" fill="#99D8F5" />
        <circle cx="111" cy="24" r="4.5" fill="#BCE8FC" />

        {/* Flipper tail */}
        <path d="M158 134 Q182 128 192 106 Q198 118 186 136 Q204 140 202 154 Q180 156 158 144 Z" fill="#3B79A8" />

        {/* Main rounded whale body */}
        <path
          d="M32 132 C32 82 76 62 124 66 C158 70 178 96 178 128 C178 158 146 176 98 176 C56 176 32 160 32 132 Z"
          fill="url(#whaleBack)"
        />

        {/* Cream striped belly */}
        <path
          d="M36 134 C46 164 80 176 116 172 C142 168 158 156 164 144 C136 150 86 148 36 134 Z"
          fill="url(#whaleBelly)"
        />
        <path d="M62 150 Q78 164 98 168" stroke="#9AC2DC" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M84 150 Q100 163 122 166" stroke="#9AC2DC" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M108 149 Q124 159 142 160" stroke="#9AC2DC" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />

        {/* Side flipper */}
        <path d="M110 144 Q124 166 102 170 Q92 160 98 144 Z" fill="#356F9C" />

        {/* Subtle polka highlight spots on back */}
        <circle cx="92" cy="84" r="5" fill="#A6D4F0" opacity="0.45" />
        <circle cx="114" cy="78" r="3.5" fill="#A6D4F0" opacity="0.4" />
        <circle cx="132" cy="90" r="4.5" fill="#A6D4F0" opacity="0.35" />

        {/* Friendly eyes */}
        <circle cx="66" cy="116" r="7.5" fill="#1D2B3A" />
        <circle cx="64" cy="113.5" r="2.5" fill="#FFFFFF" />
        <ellipse cx="52" cy="127" rx="8.5" ry="5" fill="#F29EA8" opacity="0.55" />

        {/* Big sweet whale smile */}
        <path
          d="M42 135 Q64 148 92 138"
          stroke="#254C6E"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  // Default: eagle (Águila)
  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id="eagleWing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C6B43" />
          <stop offset="100%" stopColor="#654126" />
        </linearGradient>
        <radialGradient id="eagleHead" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EFE6D8" />
        </radialGradient>
        <linearGradient id="eagleBeak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8C652" />
          <stop offset="100%" stopColor="#D69222" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="110" cy="196" rx="54" ry="10" fill="#DCCCB8" opacity="0.65" />

      {/* Warm perched branch */}
      <path d="M56 178 Q110 172 164 178" stroke="#8C6747" strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* Feet gripping branch */}
      <path d="M90 162 L90 176 M82 176 L98 176 M130 162 L130 176 M122 176 L138 176" stroke="#DF9E2D" strokeWidth="7" strokeLinecap="round" />

      {/* Spread wings peeking heroically behind body */}
      <path d="M68 112 Q28 84 22 124 Q34 150 68 144 Z" fill="url(#eagleWing)" />
      <path d="M152 112 Q192 84 198 124 Q186 150 152 144 Z" fill="url(#eagleWing)" />
      <path d="M36 128 Q50 132 62 128" stroke="#BA885E" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M158 128 Q170 132 184 128" stroke="#BA885E" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* Body */}
      <ellipse cx="110" cy="134" rx="46" ry="44" fill="url(#eagleWing)" />

      {/* Warm chestnut belly feathers */}
      <ellipse cx="110" cy="144" rx="28" ry="26" fill="#A97950" opacity="0.6" />

      {/* Scalloped white neck ruff */}
      <path
        d="M72 102 Q82 118 92 108 Q102 122 110 110 Q118 122 128 108 Q138 118 148 102 L144 82 L76 82 Z"
        fill="#EFE6D8"
      />

      {/* Snowy eagle head */}
      <circle cx="110" cy="74" r="36" fill="url(#eagleHead)" />

      {/* Friendly brow tufts */}
      <path d="M78 66 Q90 56 102 64" stroke="#8C623E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M118 64 Q130 56 142 66" stroke="#8C623E" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Bright friendly eyes */}
      <circle cx="94" cy="74" r="8" fill="#2A211A" />
      <circle cx="92" cy="71.5" r="2.6" fill="#FFFFFF" />
      <circle cx="126" cy="74" r="8" fill="#2A211A" />
      <circle cx="124" cy="71.5" r="2.6" fill="#FFFFFF" />

      {/* Rosy cheeks */}
      <ellipse cx="81" cy="84" rx="7" ry="4.5" fill="#EC9E98" opacity="0.45" />
      <ellipse cx="139" cy="84" rx="7" ry="4.5" fill="#EC9E98" opacity="0.45" />

      {/* Iconic rounded golden curved beak */}
      <path
        d="M97 80 Q110 74 123 80 Q125 96 110 105 Q106 96 97 92 Z"
        fill="url(#eagleBeak)"
      />
      <path d="M100 88 Q110 92 120 88" stroke="#A66A12" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
