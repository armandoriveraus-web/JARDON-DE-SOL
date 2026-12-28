import { Cheeks, Eyes, Shadow, Smile } from './helpers';

export function renderPetsFarmSafari(id: string, className: string) {
  switch (id) {
    case 'dog':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFCEB9" />
          <path d="M148 164 Q182 146 176 122" stroke="#C88E52" strokeWidth="12" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="158" rx="44" ry="34" fill="#D59A5C" />
          <ellipse cx="110" cy="164" rx="26" ry="22" fill="#F8E7CD" />
          <rect x="82" y="168" width="17" height="28" rx="8.5" fill="#C4884A" />
          <rect x="121" y="168" width="17" height="28" rx="8.5" fill="#C4884A" />
          <ellipse cx="64" cy="108" rx="18" ry="34" transform="rotate(14 64 108)" fill="#8B5832" />
          <ellipse cx="156" cy="108" rx="18" ry="34" transform="rotate(-14 156 108)" fill="#8B5832" />
          <circle cx="110" cy="96" r="44" fill="#DFA566" />
          <ellipse cx="110" cy="112" rx="26" ry="20" fill="#FAECD6" />
          <ellipse cx="110" cy="104" rx="10" ry="7" fill="#3B2A24" />
          <path d="M104 118 Q110 130 116 118" fill="#EB7B82" />
          <Eyes lx={91} rx={129} y={88} />
          <Cheeks lx={76} rx={144} y={104} />
          <Smile y={114} w={13} d={8} color="#4A342A" />
          <path d="M78 138 Q110 150 142 138" stroke="#E05A47" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="110" cy="148" r="7" fill="#F5C249" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E3D1C2" />
          <path d="M148 168 Q186 154 180 120" stroke="#EB9F5A" strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="158" rx="42" ry="34" fill="#F0A763" />
          <ellipse cx="110" cy="166" rx="25" ry="22" fill="#FFF0DC" />
          <path d="M72 86 L64 38 L102 64 Z" fill="#E8964D" />
          <path d="M76 76 L72 50 L94 64 Z" fill="#F7C2C7" />
          <path d="M148 86 L156 38 L118 64 Z" fill="#E8964D" />
          <path d="M144 76 L148 50 L126 64 Z" fill="#F7C2C7" />
          <ellipse cx="110" cy="96" rx="45" ry="40" fill="#F5B272" />
          <path d="M98 60 Q102 74 106 60 M112 58 Q116 74 120 58" stroke="#C97634" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="112" rx="22" ry="15" fill="#FFF3E4" />
          <path d="M103 103 L117 103 L110 111 Z" fill="#EB8C96" />
          <path d="M62 104 L82 108 M60 114 L82 114 M158 104 L138 108 M160 114 L138 114" stroke="#856552" strokeWidth="2.4" strokeLinecap="round" />
          <Eyes lx={90} rx={130} y={90} />
          <Cheeks lx={74} rx={146} y={102} />
          <Smile y={115} w={11} d={6} color="#634232" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFDDE6" />
          <circle cx="152" cy="166" r="14" fill="#FFFFFF" />
          <ellipse cx="110" cy="158" rx="42" ry="34" fill="#F5F3F7" />
          <ellipse cx="110" cy="166" rx="25" ry="20" fill="#FFFFFF" />
          <ellipse cx="86" cy="52" rx="14" ry="38" transform="rotate(-10 86 52)" fill="#F2EFF4" />
          <ellipse cx="86" cy="54" rx="7.5" ry="26" transform="rotate(-10 86 54)" fill="#F4BDC6" />
          <ellipse cx="134" cy="52" rx="14" ry="38" transform="rotate(10 134 52)" fill="#F2EFF4" />
          <ellipse cx="134" cy="54" rx="7.5" ry="26" transform="rotate(10 134 54)" fill="#F4BDC6" />
          <ellipse cx="110" cy="106" rx="44" ry="40" fill="#FFFFFF" stroke="#E5E0EA" strokeWidth="2" />
          <path d="M104 110 L116 110 L110 117 Z" fill="#F094A4" />
          <rect x="103" y="122" width="14" height="9" rx="3" fill="#FFFFFF" stroke="#E0DAE5" strokeWidth="1.5" />
          <Eyes lx={91} rx={129} y={98} />
          <Cheeks lx={75} rx={145} y={110} />
          <Smile y={120} w={11} d={6} color="#7A6A72" />
        </svg>
      );
    case 'hamster':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E5D6C5" />
          <ellipse cx="110" cy="134" rx="58" ry="58" fill="#E8B478" />
          <ellipse cx="110" cy="148" rx="42" ry="42" fill="#FFF3E0" />
          <circle cx="72" cy="76" r="14" fill="#D99B58" />
          <circle cx="72" cy="76" r="8" fill="#F3BFC4" />
          <circle cx="148" cy="76" r="14" fill="#D99B58" />
          <circle cx="148" cy="76" r="8" fill="#F3BFC4" />
          <ellipse cx="70" cy="126" rx="22" ry="18" fill="#F9DFC2" />
          <ellipse cx="150" cy="126" rx="22" ry="18" fill="#F9DFC2" />
          <circle cx="110" cy="116" r="6" fill="#E88B98" />
          <ellipse cx="88" cy="186" rx="12" ry="7" fill="#E8B0AC" />
          <ellipse cx="132" cy="186" rx="12" ry="7" fill="#E8B0AC" />
          <Eyes lx={88} rx={132} y={102} r={8} />
          <Cheeks lx={68} rx={152} y={122} opacity={0.62} />
          <Smile y={127} w={12} d={7} color="#63483A" />
        </svg>
      );
    case 'turtle':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C8D9C1" />
          <rect x="64" y="158" width="24" height="28" rx="12" fill="#77B067" />
          <rect x="132" y="158" width="24" height="28" rx="12" fill="#77B067" />
          <path d="M52 152 C52 94 168 94 168 152 Z" fill="#4D8A55" />
          <path d="M74 128 L94 114 L126 114 L146 128 L138 148 L82 148 Z" fill="#6BB067" opacity="0.65" />
          <rect x="44" y="148" width="132" height="16" rx="8" fill="#E3C784" />
          <ellipse cx="110" cy="108" rx="28" ry="25" fill="#82BC71" />
          <path d="M168 148 Q186 150 184 160 L166 156 Z" fill="#6BA15B" />
          <Eyes lx={98} rx={122} y={102} r={6.5} />
          <Cheeks lx={88} rx={132} y={114} />
          <Smile y={120} w={11} d={6} color="#3A5B32" />
        </svg>
      );
    case 'pig':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EBD0D6" />
          <ellipse cx="110" cy="156" rx="48" ry="36" fill="#F4A9B8" />
          <rect x="78" y="170" width="18" height="24" rx="8" fill="#E68DA0" />
          <rect x="124" y="170" width="18" height="24" rx="8" fill="#E68DA0" />
          <path d="M72 78 L58 46 L94 62 Z" fill="#EC96A8" />
          <path d="M148 78 L162 46 L126 62 Z" fill="#EC96A8" />
          <circle cx="110" cy="102" r="46" fill="#F7B2C0" />
          <ellipse cx="110" cy="116" rx="22" ry="15" fill="#FCD0DA" stroke="#DF8398" strokeWidth="2.5" />
          <ellipse cx="102" cy="116" rx="3.5" ry="5" fill="#B55B70" />
          <ellipse cx="118" cy="116" rx="3.5" ry="5" fill="#B55B70" />
          <Eyes lx={89} rx={131} y={92} />
          <Cheeks lx={72} rx={148} y={108} color="#EC7E96" opacity={0.45} />
          <Smile y={136} w={10} d={5} color="#A65569" />
        </svg>
      );
    case 'goat':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DCD4CA" />
          <path d="M88 64 Q80 34 66 30" stroke="#9B8268" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M132 64 Q140 34 154 30" stroke="#9B8268" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="158" rx="44" ry="34" fill="#EFE8DE" />
          <ellipse cx="66" cy="96" rx="20" ry="10" transform="rotate(-18 66 96)" fill="#DDD3C5" />
          <ellipse cx="154" cy="96" rx="20" ry="10" transform="rotate(18 154 96)" fill="#DDD3C5" />
          <ellipse cx="110" cy="104" rx="40" ry="42" fill="#F7F2EA" />
          <path d="M98 140 Q110 162 122 140 Z" fill="#C9C0B4" />
          <ellipse cx="110" cy="122" rx="22" ry="16" fill="#E9E0D4" />
          <circle cx="103" cy="120" r="3" fill="#6B5E54" />
          <circle cx="117" cy="120" r="3" fill="#6B5E54" />
          <Eyes lx={92} rx={128} y={96} />
          <Cheeks lx={77} rx={143} y={108} />
          <Smile y={130} w={11} d={6} color="#5D4E44" />
        </svg>
      );
    case 'hen':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E5D5C4" />
          <path d="M96 164 L96 184 M88 184 L104 184 M124 164 L124 184 M116 184 L132 184" stroke="#E89D32" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="110" cy="136" rx="52" ry="44" fill="#F7EFE4" />
          <path d="M62 126 Q50 156 84 156 Q78 136 62 126 Z" fill="#E3D4C0" />
          <path d="M158 126 Q170 156 136 156 Q142 136 158 126 Z" fill="#E3D4C0" />
          <path d="M92 56 Q96 34 108 46 Q116 28 126 48 Q134 38 132 58 Z" fill="#DF4C43" />
          <circle cx="110" cy="84" r="32" fill="#FFF8EE" />
          <ellipse cx="110" cy="106" rx="7" ry="10" fill="#DF4C43" />
          <path d="M96 90 L124 90 L110 104 Z" fill="#F4AE3C" />
          <Eyes lx={96} rx={124} y={80} r={6.5} />
          <Cheeks lx={84} rx={136} y={92} />
        </svg>
      );
    case 'chick':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EDE3B8" />
          <path d="M98 168 L98 188 M90 188 L106 188 M122 168 L122 188 M114 188 L130 188" stroke="#E8942C" strokeWidth="6" strokeLinecap="round" />
          <path d="M104 52 Q108 34 114 48 Q120 34 122 54" stroke="#F4B724" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="128" rx="54" ry="52" fill="#FDE05A" />
          <ellipse cx="60" cy="134" rx="14" ry="24" transform="rotate(20 60 134)" fill="#F5C932" />
          <ellipse cx="160" cy="134" rx="14" ry="24" transform="rotate(-20 160 134)" fill="#F5C932" />
          <path d="M98 112 L122 112 L110 126 Z" fill="#F08A28" />
          <Eyes lx={90} rx={130} y={102} r={7.5} />
          <Cheeks lx={74} rx={146} y={116} opacity={0.6} />
        </svg>
      );
    case 'turkey':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFCBB9" />
          {[-60, -40, -20, 0, 20, 40, 60].map((deg, i) => (
            <ellipse
              key={deg}
              cx="110"
              cy="88"
              rx="18"
              ry="58"
              transform={`rotate(${deg} 110 128)`}
              fill={i % 3 === 0 ? '#D9643A' : i % 3 === 1 ? '#E69F34' : '#9B5E38'}
            />
          ))}
          <ellipse cx="110" cy="142" rx="44" ry="40" fill="#7D4C31" />
          <circle cx="110" cy="100" r="28" fill="#C97268" />
          <path d="M98 106 L122 106 L110 120 Z" fill="#F2AE3B" />
          <ellipse cx="119" cy="116" rx="5" ry="12" fill="#DE4747" />
          <Eyes lx={98} rx={122} y={95} r={6} />
          <Cheeks lx={88} rx={132} y={106} opacity={0.4} />
        </svg>
      );
    case 'giraffe':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E9D8B5" />
          <rect x="92" y="108" width="36" height="86" rx="16" fill="#F4C95D" />
          <circle cx="102" cy="142" r="7" fill="#C27D38" />
          <circle cx="118" cy="164" r="8" fill="#C27D38" />
          <circle cx="106" cy="178" r="6" fill="#C27D38" />
          <line x1="94" y1="62" x2="88" y2="32" stroke="#C27D38" strokeWidth="6" strokeLinecap="round" />
          <circle cx="88" cy="30" r="7" fill="#9E5E24" />
          <line x1="126" y1="62" x2="132" y2="32" stroke="#C27D38" strokeWidth="6" strokeLinecap="round" />
          <circle cx="132" cy="30" r="7" fill="#9E5E24" />
          <ellipse cx="64" cy="76" rx="18" ry="10" transform="rotate(-18 64 76)" fill="#F0C04E" />
          <ellipse cx="156" cy="76" rx="18" ry="10" transform="rotate(18 156 76)" fill="#F0C04E" />
          <ellipse cx="110" cy="84" rx="38" ry="34" fill="#F8D26E" />
          <ellipse cx="110" cy="100" rx="24" ry="17" fill="#FFF0CB" />
          <circle cx="88" cy="68" r="6" fill="#C27D38" />
          <circle cx="134" cy="72" r="5" fill="#C27D38" />
          <circle cx="102" cy="98" r="3" fill="#6B4A2E" />
          <circle cx="118" cy="98" r="3" fill="#6B4A2E" />
          <Eyes lx={92} rx={128} y={80} />
          <Cheeks lx={78} rx={142} y={92} />
          <Smile y={106} w={11} d={6} color="#6B4A2E" />
        </svg>
      );
    case 'zebra':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D7D9DC" />
          <ellipse cx="110" cy="158" rx="44" ry="34" fill="#FFFFFF" stroke="#D9DDE0" strokeWidth="2" />
          <path d="M74 148 Q110 156 146 148 M78 166 Q110 174 142 166" stroke="#2D323A" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M96 62 L110 38 L124 62 Z" fill="#2D323A" />
          <ellipse cx="74" cy="68" rx="12" ry="20" transform="rotate(-18 74 68)" fill="#F7F8FA" />
          <ellipse cx="146" cy="68" rx="12" ry="20" transform="rotate(18 146 68)" fill="#F7F8FA" />
          <ellipse cx="110" cy="100" rx="40" ry="42" fill="#FFFFFF" stroke="#E0E4E8" strokeWidth="2" />
          <path d="M76 80 L96 86 M144 80 L124 86 M74 96 L92 100 M146 96 L128 100 M110 58 L110 74" stroke="#2D323A" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="110" cy="122" rx="26" ry="19" fill="#5D6470" />
          <circle cx="101" cy="120" r="3.5" fill="#282C33" />
          <circle cx="119" cy="120" r="3.5" fill="#282C33" />
          <Eyes lx={92} rx={128} y={94} />
          <Cheeks lx={76} rx={144} y={108} opacity={0.4} />
          <Smile y={129} w={11} d={6} color="#E2E5E9" />
        </svg>
      );
    case 'hippo':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D4CEE0" />
          <circle cx="76" cy="68" r="12" fill="#8C82A3" />
          <circle cx="144" cy="68" r="12" fill="#8C82A3" />
          <ellipse cx="110" cy="158" rx="50" ry="36" fill="#8C82A3" />
          <ellipse cx="110" cy="96" rx="44" ry="38" fill="#9D93B5" />
          <ellipse cx="110" cy="126" rx="52" ry="30" fill="#B5ABC9" />
          <ellipse cx="92" cy="120" rx="6" ry="4" fill="#5D5570" />
          <ellipse cx="128" cy="120" rx="6" ry="4" fill="#5D5570" />
          <rect x="90" y="138" width="10" height="8" rx="2" fill="#FFFFFF" />
          <rect x="120" y="138" width="10" height="8" rx="2" fill="#FFFFFF" />
          <Eyes lx={90} rx={130} y={88} />
          <Cheeks lx={72} rx={148} y={104} opacity={0.48} />
          <Smile y={136} w={22} d={7} color="#584F6A" />
        </svg>
      );
    case 'rhino':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D0D6DC" />
          <ellipse cx="110" cy="158" rx="48" ry="34" fill="#8794A0" />
          <path d="M68 72 L58 50 L84 62 Z" fill="#76838F" />
          <path d="M152 72 L162 50 L136 62 Z" fill="#76838F" />
          <ellipse cx="110" cy="108" rx="46" ry="42" fill="#96A3B0" />
          <ellipse cx="110" cy="128" rx="32" ry="22" fill="#A9B5C2" />
          <path d="M98 116 L110 72 L122 116 Z" fill="#EDE6D8" />
          <path d="M104 128 L110 108 L116 128 Z" fill="#DDD4C3" />
          <Eyes lx={84} rx={136} y={96} r={7} />
          <Cheeks lx={72} rx={148} y={114} opacity={0.35} />
          <Smile y={138} w={16} d={6} color="#4F5A64" />
        </svg>
      );
    case 'cheetah':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E8D8B8" />
          <circle cx="72" cy="68" r="14" fill="#E6AE48" />
          <circle cx="148" cy="68" r="14" fill="#E6AE48" />
          <ellipse cx="110" cy="158" rx="42" ry="34" fill="#F0BA54" />
          <circle cx="94" cy="154" r="5" fill="#4B3423" />
          <circle cx="126" cy="162" r="5" fill="#4B3423" />
          <circle cx="110" cy="144" r="4" fill="#4B3423" />
          <ellipse cx="110" cy="100" rx="45" ry="40" fill="#F5C362" />
          <circle cx="88" cy="74" r="4" fill="#4B3423" />
          <circle cx="132" cy="74" r="4" fill="#4B3423" />
          <circle cx="110" cy="68" r="4" fill="#4B3423" />
          <path d="M92 98 Q98 118 96 128 M128 98 Q122 118 124 128" stroke="#3D2B1D" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="116" rx="20" ry="15" fill="#FFF0CF" />
          <path d="M103 108 L117 108 L110 116 Z" fill="#4A3528" />
          <Eyes lx={91} rx={129} y={92} />
          <Cheeks lx={74} rx={146} y={108} opacity={0.35} />
          <Smile y={120} w={11} d={6} color="#4A3528" />
        </svg>
      );
    default:
      return null;
  }
}
