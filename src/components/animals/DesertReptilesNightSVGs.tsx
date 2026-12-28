import { Cheeks, Eyes, Shadow, Smile } from './helpers';

export function renderDesertReptilesNight(id: string, className: string) {
  switch (id) {
    case 'camel':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E8D8BC" />
          <ellipse cx="110" cy="126" rx="34" ry="34" fill="#D49C5C" />
          <ellipse cx="110" cy="154" rx="52" ry="32" fill="#DEAA6A" />
          <rect x="86" y="76" width="28" height="62" rx="14" fill="#E6B476" />
          <ellipse cx="100" cy="70" rx="28" ry="24" fill="#E8B87D" />
          <circle cx="76" cy="56" r="9" fill="#C98E4E" />
          <circle cx="122" cy="56" r="9" fill="#C98E4E" />
          <Eyes lx={88} rx={112} y={66} r={5.5} />
          <Cheeks lx={80} rx={120} y={76} opacity={0.4} />
          <Smile x={100} y={82} w={9} d={5} color="#6B4A2A" />
        </svg>
      );
    case 'meerkat':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E4D4BE" />
          <ellipse cx="110" cy="148" rx="30" ry="44" fill="#DFBE92" />
          <circle cx="110" cy="82" r="32" fill="#E8CAA2" />
          <ellipse cx="94" cy="78" rx="10" ry="8" fill="#594333" />
          <ellipse cx="126" cy="78" rx="10" ry="8" fill="#594333" />
          <circle cx="110" cy="92" r="5" fill="#3B2B20" />
          <Eyes lx={94} rx={126} y={78} r={4.5} color="#FFFFFF" />
          <Smile y={100} w={9} d={5} color="#4A3528" />
        </svg>
      );
    case 'scorpion':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E8D2BD" />
          <path d="M128 148 Q186 144 176 80 Q168 48 144 58" stroke="#C97336" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M72 132 L44 102 C30 82 62 66 72 94 Z" fill="#D98242" />
          <ellipse cx="106" cy="142" rx="40" ry="28" fill="#E08E4F" />
          <Eyes lx={88} rx={104} y={134} r={5.5} />
          <Smile x={96} y={148} w={9} d={5} color="#5C2D12" />
        </svg>
      );
    case 'iguana':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CBE3BE" />
          <path d="M76 62 L86 44 L96 60 L108 42 L118 60 L130 44 L140 62" stroke="#E89A32" strokeWidth="6" strokeLinejoin="round" fill="none" />
          <ellipse cx="110" cy="154" rx="48" ry="30" fill="#5CB064" />
          <circle cx="110" cy="96" r="40" fill="#6EC476" />
          <ellipse cx="110" cy="132" rx="18" ry="22" fill="#E69D48" />
          <Eyes lx={90} rx={130} y={88} r={7.5} />
          <Smile y={108} w={16} d={7} color="#28592E" />
        </svg>
      );
    case 'armadillo':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFCFC2" />
          <path d="M46 156 C46 84 174 84 174 156 Z" fill="#9E8272" />
          <path d="M84 96 L84 154 M110 92 L110 154 M136 96 L136 154" stroke="#6E574B" strokeWidth="5" />
          <ellipse cx="110" cy="116" rx="28" ry="24" fill="#D5B8A6" />
          <ellipse cx="90" cy="86" rx="10" ry="18" transform="rotate(-14 90 86)" fill="#C4A490" />
          <ellipse cx="130" cy="86" rx="10" ry="18" transform="rotate(14 130 86)" fill="#C4A490" />
          <Eyes lx={98} rx={122} y={110} r={5.5} />
          <Cheeks lx={88} rx={132} y={122} opacity={0.45} />
        </svg>
      );
    case 'crocodile':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C4DFBE" />
          <ellipse cx="110" cy="158" rx="54" ry="30" fill="#4A9954" />
          <circle cx="84" cy="82" r="14" fill="#5CB066" />
          <circle cx="136" cy="82" r="14" fill="#5CB066" />
          <ellipse cx="110" cy="122" rx="52" ry="32" fill="#63BA6E" />
          <path d="M68 128 Q110 144 152 128" stroke="#2D6634" strokeWidth="4" fill="none" />
          <path d="M82 132 L88 142 L94 134 M126 134 L132 142 L138 132" fill="#FFFFFF" />
          <Eyes lx={84} rx={136} y={82} r={7} />
          <Cheeks lx={72} rx={148} y={114} opacity={0.4} />
        </svg>
      );
    case 'chameleon':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C4E6D0" />
          <path d="M148 148 Q186 144 176 112 Q160 100 154 118" stroke="#2EB8A2" strokeWidth="14" strokeLinecap="round" fill="none" />
          <ellipse cx="106" cy="128" rx="46" ry="38" fill="#42C98A" />
          <path d="M68 106 L84 68 L114 88 Z" fill="#F5C442" />
          <circle cx="82" cy="116" r="16" fill="#F2F7F4" stroke="#2B9E69" strokeWidth="4" />
          <circle cx="82" cy="116" r="6" fill="#1C2922" />
          <Smile x={72} y={142} w={10} d={6} color="#1E6644" />
        </svg>
      );
    case 'gecko':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D6E6B8" />
          <ellipse cx="110" cy="144" rx="42" ry="36" fill="#8CD44C" />
          <circle cx="94" cy="140" r="6" fill="#F59B33" />
          <circle cx="128" cy="152" r="7" fill="#F59B33" />
          <circle cx="110" cy="94" r="36" fill="#9EE05C" />
          <Eyes lx={90} rx={130} y={88} r={9} color="#F28A2E" />
          <circle cx="90" cy="88" r="4.5" fill="#1E1C1A" />
          <circle cx="130" cy="88" r="4.5" fill="#1E1C1A" />
          <Smile y={108} w={14} d={7} color="#3A631A" />
        </svg>
      );
    case 'beaver':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DBC9B8" />
          <ellipse cx="164" cy="158" rx="28" ry="16" transform="rotate(-14 164 158)" fill="#5C402B" />
          <ellipse cx="104" cy="156" rx="44" ry="34" fill="#8C5E3C" />
          <ellipse cx="104" cy="102" rx="44" ry="38" fill="#9E6C47" />
          <circle cx="70" cy="74" r="11" fill="#7D5233" />
          <circle cx="138" cy="74" r="11" fill="#7D5233" />
          <rect x="92" y="122" width="11" height="14" rx="2" fill="#FFFFFF" stroke="#D9D2C8" strokeWidth="1.5" />
          <rect x="105" y="122" width="11" height="14" rx="2" fill="#FFFFFF" stroke="#D9D2C8" strokeWidth="1.5" />
          <ellipse cx="104" cy="112" rx="10" ry="7" fill="#3B271A" />
          <Eyes lx={86} rx={122} y={94} />
          <Cheeks lx={72} rx={136} y={108} opacity={0.4} />
        </svg>
      );
    case 'otter':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D6CEC6" />
          <ellipse cx="110" cy="158" rx="40" ry="36" fill="#9C7150" />
          <ellipse cx="110" cy="162" rx="26" ry="26" fill="#EEDBC6" />
          <circle cx="72" cy="76" r="11" fill="#8C6242" />
          <circle cx="148" cy="76" r="11" fill="#8C6242" />
          <ellipse cx="110" cy="100" rx="42" ry="36" fill="#AD815E" />
          <ellipse cx="110" cy="110" rx="26" ry="18" fill="#F5E6D3" />
          <ellipse cx="110" cy="104" rx="8" ry="6" fill="#3D2B1F" />
          <Eyes lx={90} rx={130} y={90} />
          <Cheeks lx={74} rx={146} y={104} opacity={0.45} />
          <Smile y={116} w={11} d={6} color="#4A3222" />
        </svg>
      );
    case 'raccoon':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CFD4D9" />
          <path d="M144 166 Q186 150 176 112" stroke="#8C939C" strokeWidth="22" strokeLinecap="round" fill="none" />
          <path d="M158 144 L178 134 M168 122 L184 114" stroke="#2D3238" strokeWidth="8" strokeLinecap="round" />
          <path d="M72 78 L64 46 L96 64 Z" fill="#808892" />
          <path d="M148 78 L156 46 L124 64 Z" fill="#808892" />
          <ellipse cx="110" cy="158" rx="42" ry="34" fill="#9299A3" />
          <ellipse cx="110" cy="102" rx="46" ry="38" fill="#A6ADB7" />
          <path d="M68 92 Q110 82 152 92 Q144 118 110 108 Q76 118 68 92 Z" fill="#2B3036" />
          <ellipse cx="110" cy="118" rx="22" ry="14" fill="#F2F4F7" />
          <circle cx="110" cy="112" r="6" fill="#2B3036" />
          <Eyes lx={89} rx={131} y={96} r={5.5} color="#FFFFFF" />
        </svg>
      );
    case 'badger':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CFCFD4" />
          <circle cx="72" cy="70" r="12" fill="#2B2C30" />
          <circle cx="148" cy="70" r="12" fill="#2B2C30" />
          <ellipse cx="110" cy="156" rx="46" ry="34" fill="#63666E" />
          <ellipse cx="110" cy="104" rx="44" ry="38" fill="#FFFFFF" stroke="#DCDFE3" strokeWidth="2" />
          <path d="M78 72 L96 122 L76 118 Z M142 72 L124 122 L144 118 Z" fill="#2B2C30" />
          <circle cx="110" cy="120" r="7" fill="#2B2C30" />
          <Eyes lx={88} rx={132} y={98} r={5.5} color="#FFFFFF" />
        </svg>
      );
    case 'skunk':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D2D2D6" />
          <path d="M138 164 C194 148 192 68 148 64 C132 82 146 124 126 150 Z" fill="#26262B" />
          <path d="M150 74 Q168 112 144 144" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="104" cy="156" rx="40" ry="32" fill="#26262B" />
          <ellipse cx="104" cy="102" rx="40" ry="36" fill="#26262B" />
          <path d="M104 66 Q94 94 104 122 Q114 94 104 66 Z" fill="#FFFFFF" />
          <circle cx="104" cy="118" r="6" fill="#1A1A1E" />
          <Eyes lx={86} rx={122} y={96} r={5.5} color="#FFFFFF" />
          <Cheeks lx={74} rx={134} y={110} opacity={0.45} />
        </svg>
      );
    case 'bat':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D4CEE0" />
          <path d="M72 118 Q28 74 22 132 Q42 126 56 144 Q64 134 76 142 Z" fill="#5A4B6E" />
          <path d="M148 118 Q192 74 198 132 Q178 126 164 144 Q156 134 144 142 Z" fill="#5A4B6E" />
          <ellipse cx="110" cy="134" rx="34" ry="38" fill="#6F5E85" />
          <path d="M84 82 L76 44 L104 72 Z M136 82 L144 44 L116 72 Z" fill="#5A4B6E" />
          <circle cx="110" cy="96" r="32" fill="#7B6994" />
          <Eyes lx={96} rx={124} y={94} r={7} color="#FCE17B" />
          <circle cx="96" cy="94" r="3.5" fill="#2A2036" />
          <circle cx="124" cy="94" r="3.5" fill="#2A2036" />
          <Smile y={108} w={9} d={5} color="#2A2036" />
        </svg>
      );
    case 'llama':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E2D8CE" />
          <ellipse cx="110" cy="162" rx="44" ry="32" fill="#F7F1E8" />
          <rect x="88" y="96" width="44" height="62" rx="22" fill="#FBF7F0" />
          <ellipse cx="88" cy="48" rx="9" ry="26" transform="rotate(-14 88 48)" fill="#EFE6D8" />
          <ellipse cx="132" cy="48" rx="9" ry="26" transform="rotate(14 132 48)" fill="#EFE6D8" />
          <ellipse cx="110" cy="84" rx="34" ry="30" fill="#FFFFFF" stroke="#E5DDD2" strokeWidth="2" />
          <ellipse cx="110" cy="98" rx="18" ry="13" fill="#EAE0D2" />
          <Eyes lx={94} rx={126} y={78} />
          <Cheeks lx={80} rx={140} y={90} />
          <Smile y={102} w={9} d={5} color="#5D4D42" />
          <path d="M84 138 Q110 154 136 138" stroke="#DE5A68" strokeWidth="10" strokeLinecap="round" fill="none" />
        </svg>
      );
    default:
      return null;
  }
}
