import { Cheeks, Eyes, Shadow, Smile } from './helpers';

export function renderBugsWorld(id: string, className: string) {
  switch (id) {
    case 'butterfly':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E0D2EB" />
          <ellipse cx="70" cy="88" rx="42" ry="32" transform="rotate(-18 70 88)" fill="#9E6AD9" />
          <ellipse cx="150" cy="88" rx="42" ry="32" transform="rotate(18 150 88)" fill="#9E6AD9" />
          <ellipse cx="78" cy="144" rx="34" ry="28" transform="rotate(18 78 144)" fill="#F291C2" />
          <ellipse cx="142" cy="144" rx="34" ry="28" transform="rotate(-18 142 144)" fill="#F291C2" />
          <circle cx="64" cy="84" r="10" fill="#FDE05A" />
          <circle cx="156" cy="84" r="10" fill="#FDE05A" />
          <path d="M100 62 Q90 36 80 34 M120 62 Q130 36 140 34" stroke="#4D3663" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="96" y="64" width="28" height="104" rx="14" fill="#4D3663" />
          <Eyes lx={103} rx={117} y={84} r={4} color="#FFFFFF" />
        </svg>
      );
    case 'bee':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EBE1B8" />
          <ellipse cx="82" cy="68" rx="28" ry="18" transform="rotate(-24 82 68)" fill="#E4F4FC" stroke="#9FCDE3" strokeWidth="3" />
          <ellipse cx="138" cy="68" rx="28" ry="18" transform="rotate(24 138 68)" fill="#E4F4FC" stroke="#9FCDE3" strokeWidth="3" />
          <ellipse cx="110" cy="126" rx="56" ry="44" fill="#FCD63B" />
          <rect x="92" y="84" width="16" height="84" rx="6" fill="#2E2924" />
          <rect x="122" y="88" width="16" height="76" rx="6" fill="#2E2924" />
          <Eyes lx={72} rx={86} y={116} r={5.5} />
          <Cheeks lx={68} rx={92} y={130} opacity={0.55} />
          <Smile x={78} y={136} w={8} d={5} color="#2E2924" />
        </svg>
      );
    case 'ladybug':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#ECC9C6" />
          <circle cx="110" cy="68" r="24" fill="#262424" />
          <circle cx="110" cy="128" r="56" fill="#E63935" />
          <line x1="110" y1="72" x2="110" y2="184" stroke="#262424" strokeWidth="5" />
          <circle cx="84" cy="108" r="10" fill="#262424" />
          <circle cx="136" cy="108" r="10" fill="#262424" />
          <circle cx="86" cy="148" r="10" fill="#262424" />
          <circle cx="134" cy="148" r="10" fill="#262424" />
          <Eyes lx={100} rx={120} y={64} r={4.5} color="#FFFFFF" />
        </svg>
      );
    case 'snail':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E0D3C3" />
          <path d="M40 162 Q110 174 176 160 C186 146 166 130 144 134 L46 142 Z" fill="#F0C89B" />
          <circle cx="100" cy="112" r="46" fill="#C98A54" />
          <path d="M100 112 m-24 0 a24 24 0 1 1 48 0 a16 16 0 1 1 -32 0 a8 8 0 1 1 16 0" stroke="#7A4C28" strokeWidth="6" fill="none" strokeLinecap="round" />
          <line x1="164" y1="138" x2="174" y2="108" stroke="#E0B07E" strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="136" x2="152" y2="106" stroke="#E0B07E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="174" cy="106" r="6" fill="#2B241E" />
          <circle cx="152" cy="104" r="6" fill="#2B241E" />
        </svg>
      );
    case 'ant':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFC9C4" />
          <path d="M78 134 L54 166 M110 134 L110 170 M142 134 L166 166" stroke="#4D241C" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="64" cy="124" rx="28" ry="22" fill="#8C3728" />
          <circle cx="110" cy="122" r="22" fill="#A64432" />
          <circle cx="152" cy="112" r="26" fill="#B84D39" />
          <path d="M162 88 Q174 64 186 68 M148 86 Q152 60 140 58" stroke="#5E2419" strokeWidth="4" strokeLinecap="round" fill="none" />
          <Eyes lx={142} rx={162} y={108} r={5.5} />
        </svg>
      );
    case 'dragonfly':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C6E4E2" />
          <ellipse cx="62" cy="84" rx="44" ry="14" transform="rotate(-12 62 84)" fill="#D2F3FC" stroke="#6AC4DB" strokeWidth="3" />
          <ellipse cx="158" cy="84" rx="44" ry="14" transform="rotate(12 158 84)" fill="#D2F3FC" stroke="#6AC4DB" strokeWidth="3" />
          <ellipse cx="68" cy="114" rx="38" ry="12" transform="rotate(12 68 114)" fill="#D2F3FC" stroke="#6AC4DB" strokeWidth="3" />
          <ellipse cx="152" cy="114" rx="38" ry="12" transform="rotate(-12 152 114)" fill="#D2F3FC" stroke="#6AC4DB" strokeWidth="3" />
          <rect x="102" y="72" width="16" height="114" rx="8" fill="#2BA6A0" />
          <circle cx="110" cy="64" r="20" fill="#32BFAA" />
          <Eyes lx={98} rx={122} y={60} r={7.5} />
        </svg>
      );
    case 'caterpillar':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C9E3BE" />
          {[50, 82, 114, 146].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 === 0 ? 132 : 124} r="24" fill={i % 2 === 0 ? '#65C45E' : '#8AD968'} />
          ))}
          <circle cx="166" cy="108" r="28" fill="#F26E63" />
          <path d="M158 82 L152 62 M174 82 L182 62" stroke="#5C2D28" strokeWidth="4" strokeLinecap="round" />
          <Eyes lx={156} rx={176} y={102} r={5.5} />
          <Smile x={166} y={116} w={9} d={5} color="#5C2D28" />
        </svg>
      );
    case 'grasshopper':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CBE3BF" />
          <path d="M98 134 L142 74 L168 158" stroke="#4D943A" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="110" cy="128" rx="56" ry="24" fill="#6BB84D" />
          <circle cx="66" cy="104" r="24" fill="#78C758" />
          <path d="M58 82 L42 52 M72 82 L68 50" stroke="#427A2E" strokeWidth="3.5" strokeLinecap="round" />
          <Eyes lx={56} rx={76} y={98} r={5.5} />
        </svg>
      );
    case 'firefly':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EDE6BC" />
          <circle cx="110" cy="150" r="46" fill="#FEF08A" opacity="0.55" />
          <ellipse cx="74" cy="94" rx="28" ry="14" transform="rotate(-24 74 94)" fill="#DCE8F2" />
          <ellipse cx="146" cy="94" rx="28" ry="14" transform="rotate(24 146 94)" fill="#DCE8F2" />
          <ellipse cx="110" cy="144" rx="28" ry="30" fill="#FDE047" />
          <ellipse cx="110" cy="106" rx="28" ry="26" fill="#4B3E35" />
          <Eyes lx={98} rx={122} y={100} r={6} color="#FFFFFF" />
        </svg>
      );
    case 'beetle':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C8D6D9" />
          <path d="M62 118 L34 102 M62 140 L32 148 M158 118 L186 102 M158 140 L188 148" stroke="#1E3A40" strokeWidth="7" strokeLinecap="round" />
          <path d="M98 78 L86 42 L106 60 Z M122 78 L134 42 L114 60 Z" fill="#1E3A40" />
          <ellipse cx="110" cy="128" rx="48" ry="52" fill="#2A7A8C" />
          <line x1="110" y1="84" x2="110" y2="180" stroke="#174550" strokeWidth="4" />
          <ellipse cx="110" cy="84" rx="26" ry="22" fill="#1F5966" />
          <Eyes lx={98} rx={122} y={78} r={5} color="#FFFFFF" />
        </svg>
      );
    case 'kangaroo':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E5D0B8" />
          <ellipse cx="110" cy="158" rx="44" ry="38" fill="#CF8F54" />
          <ellipse cx="110" cy="166" rx="26" ry="22" fill="#F2D2B0" />
          <circle cx="110" cy="152" r="14" fill="#B8763C" />
          <ellipse cx="86" cy="54" rx="12" ry="32" transform="rotate(-14 86 54)" fill="#C68449" />
          <ellipse cx="134" cy="54" rx="12" ry="32" transform="rotate(14 134 54)" fill="#C68449" />
          <ellipse cx="110" cy="96" rx="38" ry="36" fill="#D99B62" />
          <ellipse cx="110" cy="112" rx="20" ry="14" fill="#F7DEC4" />
          <circle cx="110" cy="106" r="5" fill="#4A2E1A" />
          <Eyes lx={93} rx={127} y={90} />
          <Cheeks lx={78} rx={142} y={102} />
        </svg>
      );
    case 'koala':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D3D6DB" />
          <circle cx="58" cy="86" r="24" fill="#8C959E" />
          <circle cx="58" cy="86" r="13" fill="#E6E9EC" />
          <circle cx="162" cy="86" r="24" fill="#8C959E" />
          <circle cx="162" cy="86" r="13" fill="#E6E9EC" />
          <ellipse cx="110" cy="160" rx="44" ry="34" fill="#8C959E" />
          <ellipse cx="110" cy="104" rx="44" ry="40" fill="#9FA8B2" />
          <ellipse cx="110" cy="114" rx="12" ry="19" fill="#2E3238" />
          <Eyes lx={88} rx={132} y={98} r={7} />
          <Cheeks lx={74} rx={146} y={114} opacity={0.45} />
        </svg>
      );
    case 'platypus':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D8CFC6" />
          <ellipse cx="110" cy="158" rx="46" ry="32" fill="#8C6244" />
          <ellipse cx="110" cy="102" rx="42" ry="36" fill="#9E7150" />
          <ellipse cx="110" cy="124" rx="34" ry="18" fill="#5D646E" />
          <Eyes lx={90} rx={130} y={92} r={7} />
          <Cheeks lx={74} rx={146} y={104} opacity={0.4} />
        </svg>
      );
    case 'wombat':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D9CFC5" />
          <circle cx="72" cy="76" r="14" fill="#8D7360" />
          <circle cx="148" cy="76" r="14" fill="#8D7360" />
          <ellipse cx="110" cy="152" rx="54" ry="38" fill="#9C816D" />
          <ellipse cx="110" cy="104" rx="48" ry="40" fill="#AA8F7A" />
          <ellipse cx="110" cy="118" rx="14" ry="10" fill="#3B2E26" />
          <Eyes lx={88} rx={132} y={98} />
          <Cheeks lx={72} rx={148} y={114} opacity={0.4} />
        </svg>
      );
    case 'emu':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D6CFC4" />
          <ellipse cx="110" cy="152" rx="48" ry="34" fill="#706154" />
          <rect x="96" y="70" width="28" height="72" rx="14" fill="#8A7A6B" />
          <circle cx="110" cy="64" r="26" fill="#5C4E42" />
          <path d="M98 70 L122 70 L110 86 Z" fill="#473F38" />
          <Eyes lx={96} rx={124} y={60} r={6} color="#F2B83B" />
        </svg>
      );
    case 'panda':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D7DCD8" />
          <circle cx="70" cy="68" r="16" fill="#2A2A2D" />
          <circle cx="150" cy="68" r="16" fill="#2A2A2D" />
          <ellipse cx="110" cy="158" rx="46" ry="36" fill="#2A2A2D" />
          <ellipse cx="110" cy="164" rx="30" ry="26" fill="#FFFFFF" />
          <ellipse cx="110" cy="102" rx="46" ry="42" fill="#FFFFFF" stroke="#E0E4E1" strokeWidth="2" />
          <ellipse cx="88" cy="96" rx="14" ry="12" transform="rotate(-16 88 96)" fill="#2A2A2D" />
          <ellipse cx="132" cy="96" rx="14" ry="12" transform="rotate(16 132 96)" fill="#2A2A2D" />
          <ellipse cx="110" cy="112" rx="9" ry="6" fill="#2A2A2D" />
          <Eyes lx={89} rx={131} y={96} r={5} color="#FFFFFF" />
          <Cheeks lx={72} rx={148} y={114} />
          <Smile y={124} w={11} d={6} color="#2A2A2D" />
        </svg>
      );
    case 'redpanda':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EAD2C0" />
          <path d="M144 166 Q190 144 176 106" stroke="#C9562E" strokeWidth="22" strokeLinecap="round" fill="none" />
          <path d="M158 144 L178 134 M168 122 L184 114" stroke="#6E301C" strokeWidth="7" strokeLinecap="round" />
          <circle cx="72" cy="68" r="16" fill="#FFFFFF" />
          <circle cx="72" cy="68" r="10" fill="#B84B28" />
          <circle cx="148" cy="68" r="16" fill="#FFFFFF" />
          <circle cx="148" cy="68" r="10" fill="#B84B28" />
          <ellipse cx="110" cy="158" rx="42" ry="34" fill="#D46036" />
          <ellipse cx="110" cy="100" rx="44" ry="40" fill="#D46036" />
          <ellipse cx="110" cy="114" rx="28" ry="18" fill="#FFFFFF" />
          <circle cx="110" cy="110" r="6" fill="#2B211E" />
          <Eyes lx={91} rx={129} y={94} />
          <Cheeks lx={74} rx={146} y={108} opacity={0.45} />
        </svg>
      );
    case 'yak':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CFC9C4" />
          <path d="M74 68 Q46 58 48 34 M146 68 Q174 58 172 34" stroke="#EDE4D5" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="156" rx="52" ry="38" fill="#4A3930" />
          <ellipse cx="110" cy="102" rx="46" ry="42" fill="#5C473C" />
          <path d="M72 78 Q110 56 148 78 Q134 94 110 86 Q86 94 72 78 Z" fill="#3A2B24" />
          <ellipse cx="110" cy="124" rx="24" ry="16" fill="#B8A394" />
          <Eyes lx={90} rx={130} y={98} r={6.5} />
        </svg>
      );
    case 'cobra':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D7DFC6" />
          <ellipse cx="110" cy="176" rx="56" ry="16" fill="#5F8C4F" />
          <ellipse cx="110" cy="160" rx="42" ry="14" fill="#70A35E" />
          <path d="M74 128 C58 68 162 68 146 128 Q110 144 74 128 Z" fill="#7AB066" />
          <rect x="96" y="74" width="28" height="90" rx="14" fill="#8BC476" />
          <circle cx="110" cy="74" r="24" fill="#8BC476" />
          <path d="M110 92 L110 106 L104 112 M110 106 L116 112" stroke="#E05248" strokeWidth="3" fill="none" />
          <Eyes lx={98} rx={122} y={70} r={6} />
        </svg>
      );
    case 'crane':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D5DCE2" />
          <path d="M100 156 L100 192 M120 156 L120 192" stroke="#363B42" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="110" cy="138" rx="42" ry="30" fill="#FFFFFF" stroke="#DCE2E8" strokeWidth="2" />
          <path d="M98 122 L98 62 L122 62 L122 122 Z" fill="#2A2E36" />
          <circle cx="110" cy="58" r="20" fill="#FFFFFF" stroke="#DCE2E8" strokeWidth="2" />
          <path d="M100 42 Q110 34 120 42 Z" fill="#DE3C34" />
          <path d="M126 58 L162 64 L126 68 Z" fill="#F2B83B" />
          <circle cx="114" cy="56" r="4.5" fill="#1C1F24" />
        </svg>
      );
    default:
      return null;
  }
}
