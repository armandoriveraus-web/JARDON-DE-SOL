import { Cheeks, Eyes, Shadow, Smile } from './helpers';

export function renderOceanBirds(id: string, className: string) {
  switch (id) {
    case 'clownfish':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C1DFEB" />
          <path d="M156 112 L192 80 L192 144 Z" fill="#F2722E" />
          <ellipse cx="106" cy="112" rx="64" ry="44" fill="#F77F34" />
          <path d="M84 70 Q94 112 84 154" stroke="#FFFFFF" strokeWidth="14" fill="none" />
          <path d="M126 76 Q134 112 126 148" stroke="#FFFFFF" strokeWidth="12" fill="none" />
          <path d="M84 70 Q94 112 84 154" stroke="#2B2420" strokeWidth="2.5" fill="none" opacity="0.5" />
          <circle cx="64" cy="102" r="8" fill="#1E1C1A" />
          <circle cx="62" cy="99.5" r="2.6" fill="#FFFFFF" />
          <Smile x={56} y={122} w={9} d={5} color="#782E0F" />
        </svg>
      );
    case 'shark':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C0D3DF" />
          <path d="M98 78 L118 32 L134 80 Z" fill="#68849E" />
          <path d="M158 116 L196 86 L186 118 L196 148 Z" fill="#68849E" />
          <ellipse cx="106" cy="116" rx="68" ry="42" fill="#7D98B2" />
          <path d="M40 120 Q100 156 168 128 Q110 132 40 120 Z" fill="#F2F6FA" />
          <circle cx="68" cy="104" r="7" fill="#1C2630" />
          <circle cx="66" cy="101.5" r="2.4" fill="#FFFFFF" />
          <path d="M52 128 Q74 138 92 128" stroke="#364859" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'octopus':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFC6E6" />
          {[-56, -34, -12, 12, 34, 56].map((dx, i) => (
            <path
              key={dx}
              d={`M${110 + dx * 0.5} 126 Q${110 + dx * 1.1} 162 ${110 + dx * 0.85} ${i % 2 === 0 ? 184 : 176}`}
              stroke="#B46FC7"
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <circle cx="110" cy="96" r="48" fill="#C882D9" />
          <circle cx="90" cy="70" r="8" fill="#E3B3EE" opacity="0.55" />
          <circle cx="134" cy="76" r="5" fill="#E3B3EE" opacity="0.55" />
          <Eyes lx={92} rx={128} y={96} r={8.5} />
          <Cheeks lx={76} rx={144} y={110} opacity={0.55} />
          <Smile y={114} w={10} d={6} color="#5B2C69" />
        </svg>
      );
    case 'starfish':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EED2C6" />
          <path
            d="M110 26 L132 82 L192 86 L146 124 L162 184 L110 150 L58 184 L74 124 L28 86 L88 82 Z"
            fill="#F47D64"
            stroke="#DB5E44"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="54" r="4.5" fill="#FDE1A6" />
          <circle cx="164" cy="96" r="4.5" fill="#FDE1A6" />
          <circle cx="56" cy="96" r="4.5" fill="#FDE1A6" />
          <Eyes lx={94} rx={126} y={108} r={7} />
          <Cheeks lx={80} rx={140} y={120} color="#FDE1A6" opacity={0.7} />
          <Smile y={125} w={12} d={7} color="#7A2E1F" />
        </svg>
      );
    case 'seahorse':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C8E3DC" />
          <path
            d="M108 164 Q138 192 104 190 Q86 184 96 170"
            stroke="#F2B84B"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M96 64 C138 64 148 118 118 164 C90 152 84 108 96 64 Z" fill="#F7C95C" />
          <path d="M88 68 L62 76 L62 84 L92 82 Z" fill="#F2B84B" />
          <circle cx="106" cy="64" r="24" fill="#FAD26E" />
          <path d="M118 46 Q138 56 124 72" fill="#52B6B0" />
          <circle cx="102" cy="60" r="6" fill="#29241D" />
          <circle cx="100" cy="58" r="2" fill="#FFFFFF" />
          <Cheeks lx={96} rx={116} y={70} opacity={0.45} />
        </svg>
      );
    case 'crab':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EBCAC6" />
          <path d="M52 106 L32 82 C20 62 48 44 64 68 Z" fill="#DE453C" />
          <path d="M168 106 L188 82 C200 62 172 44 156 68 Z" fill="#DE453C" />
          <path d="M62 146 L38 168 M72 158 L54 182 M158 146 L182 168 M148 158 L166 182" stroke="#C93830" strokeWidth="8" strokeLinecap="round" />
          <line x1="90" y1="98" x2="86" y2="72" stroke="#C93830" strokeWidth="6" />
          <line x1="130" y1="98" x2="134" y2="72" stroke="#C93830" strokeWidth="6" />
          <ellipse cx="110" cy="130" rx="54" ry="38" fill="#EB5248" />
          <circle cx="86" cy="68" r="9" fill="#FFFFFF" />
          <circle cx="86" cy="68" r="5" fill="#1C1C1C" />
          <circle cx="134" cy="68" r="9" fill="#FFFFFF" />
          <circle cx="134" cy="68" r="5" fill="#1C1C1C" />
          <Cheeks lx={76} rx={144} y={132} color="#FDE1A6" opacity={0.55} />
          <Smile y={138} w={18} d={8} color="#7A1D19" />
        </svg>
      );
    case 'jellyfish':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E1CCF0" />
          {[74, 92, 110, 128, 146].map((x, i) => (
            <path
              key={x}
              d={`M${x} 118 Q${x + (i % 2 === 0 ? -12 : 12)} 150 ${x} 184`}
              stroke="#EC8CE0"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <path d="M52 118 C52 54 168 54 168 118 Z" fill="#F29BE6" />
          <ellipse cx="110" cy="118" rx="58" ry="12" fill="#DE76D0" />
          <Eyes lx={92} rx={128} y={92} r={7} color="#52264E" />
          <Cheeks lx={78} rx={142} y={104} color="#FFFFFF" opacity={0.55} />
          <Smile y={105} w={10} d={6} color="#63295E" />
        </svg>
      );
    case 'lobster':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#ECC5C0" />
          <ellipse cx="110" cy="128" rx="34" ry="52" fill="#D9483B" />
          <path d="M74 176 L110 164 L146 176 L132 194 L110 184 L88 194 Z" fill="#BD382B" />
          <path d="M78 100 L44 68 C26 48 64 28 74 62 Z" fill="#E85848" />
          <path d="M142 100 L176 68 C194 48 156 28 146 62 Z" fill="#E85848" />
          <path d="M98 76 Q74 42 54 34 M122 76 Q146 42 166 34" stroke="#C93B2D" strokeWidth="3.5" fill="none" />
          <Eyes lx={96} rx={124} y={92} r={6.5} />
          <Smile y={108} w={12} d={6} color="#661913" />
        </svg>
      );
    case 'seaturtle':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#BCE0DA" />
          <ellipse cx="52" cy="122" rx="32" ry="14" transform="rotate(-24 52 122)" fill="#4FA695" />
          <ellipse cx="168" cy="122" rx="32" ry="14" transform="rotate(24 168 122)" fill="#4FA695" />
          <ellipse cx="110" cy="130" rx="46" ry="40" fill="#3B8273" />
          <ellipse cx="110" cy="130" rx="28" ry="24" fill="#6BBFB0" opacity="0.55" />
          <circle cx="110" cy="76" r="24" fill="#5CB5A4" />
          <Eyes lx={100} rx={120} y={70} r={5.5} />
          <Cheeks lx={92} rx={128} y={80} opacity={0.45} />
          <Smile y={84} w={9} d={5} color="#24544B" />
        </svg>
      );
    case 'stingray':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C4D7E6" />
          <path d="M110 154 L110 194" stroke="#5E7A94" strokeWidth="8" strokeLinecap="round" />
          <path d="M110 42 L188 120 Q110 176 32 120 Z" fill="#6D8CA8" />
          <circle cx="74" cy="116" r="5" fill="#A6C2D9" />
          <circle cx="146" cy="116" r="5" fill="#A6C2D9" />
          <Eyes lx={92} rx={128} y={102} r={7} />
          <Cheeks lx={80} rx={140} y={114} opacity={0.4} />
          <Smile y={120} w={13} d={7} color="#2D3E4E" />
        </svg>
      );
    case 'parrot':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CDE6C8" />
          <path d="M58 178 L164 178" stroke="#8C6747" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="110" cy="128" rx="40" ry="48" fill="#E64B3C" />
          <ellipse cx="78" cy="134" rx="18" ry="34" transform="rotate(14 78 134)" fill="#2FA85A" />
          <ellipse cx="142" cy="134" rx="18" ry="34" transform="rotate(-14 142 134)" fill="#347CD6" />
          <circle cx="110" cy="78" r="32" fill="#EC584A" />
          <circle cx="96" cy="76" r="10" fill="#FFFFFF" />
          <circle cx="124" cy="76" r="10" fill="#FFFFFF" />
          <path d="M98 84 Q110 74 122 84 Q122 104 110 108 Q104 96 98 84 Z" fill="#F5C242" />
          <Eyes lx={96} rx={124} y={76} r={5.5} />
        </svg>
      );
    case 'flamingo':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#F0D0DC" />
          <path d="M104 156 L104 192 M118 156 L130 174 L116 178" stroke="#E87AA0" strokeWidth="6" strokeLinecap="round" fill="none" />
          <ellipse cx="112" cy="138" rx="42" ry="28" fill="#F58CB2" />
          <path d="M100 124 Q82 78 112 58" stroke="#F58CB2" strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="116" cy="58" r="20" fill="#F79AC0" />
          <path d="M132 58 Q154 60 150 78 L130 72 Z" fill="#FFFFFF" />
          <path d="M142 64 L152 68 L148 80 L138 74 Z" fill="#2A2629" />
          <circle cx="118" cy="56" r="4.5" fill="#1E1C1E" />
        </svg>
      );
    case 'peacock':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C2E0DA" />
          {[-64, -42, -20, 0, 20, 42, 64].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 110 132)`}>
              <ellipse cx="110" cy="70" rx="16" ry="54" fill="#2FA87A" />
              <circle cx="110" cy="44" r="9" fill="#275EC9" />
              <circle cx="110" cy="44" r="4" fill="#F5CA42" />
            </g>
          ))}
          <ellipse cx="110" cy="144" rx="34" ry="38" fill="#2268B5" />
          <circle cx="110" cy="96" r="24" fill="#2A74C4" />
          <path d="M102 100 L118 100 L110 112 Z" fill="#F5B83B" />
          <Eyes lx={100} rx={120} y={92} r={5} />
        </svg>
      );
    case 'swan':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D2E3EE" />
          <ellipse cx="114" cy="148" rx="58" ry="30" fill="#FFFFFF" stroke="#DCE6EE" strokeWidth="2" />
          <path d="M74 134 Q54 78 92 60" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" fill="none" />
          <circle cx="98" cy="60" r="18" fill="#FFFFFF" stroke="#DCE6EE" strokeWidth="1.5" />
          <path d="M114 58 L138 66 L112 72 Z" fill="#F59B33" />
          <circle cx="102" cy="57" r="4.5" fill="#1F2429" />
        </svg>
      );
    case 'hummingbird':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C8E6DC" />
          <path d="M112 106 Q162 42 184 74 Q158 106 112 116 Z" fill="#52C4B4" opacity="0.85" />
          <path d="M98 112 Q64 56 44 84 Q72 112 98 122 Z" fill="#3BA89A" opacity="0.85" />
          <ellipse cx="104" cy="126" rx="28" ry="38" fill="#2FA86E" />
          <ellipse cx="104" cy="108" rx="18" ry="18" fill="#EC4E86" />
          <circle cx="104" cy="84" r="22" fill="#2FA86E" />
          <path d="M122 82 L176 74 L122 90 Z" fill="#383430" />
          <circle cx="108" cy="80" r="4.5" fill="#1A1A1A" />
        </svg>
      );
    case 'pelican':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DCE2E8" />
          <ellipse cx="98" cy="136" rx="46" ry="38" fill="#F4F2EE" stroke="#DDD8CF" strokeWidth="2" />
          <circle cx="96" cy="84" r="28" fill="#FAF8F4" stroke="#DDD8CF" strokeWidth="2" />
          <path d="M114 82 L182 88 L174 96 C154 128 118 118 108 98 Z" fill="#F4AE42" />
          <circle cx="100" cy="78" r="5.5" fill="#212429" />
        </svg>
      );
    case 'woodpecker':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D8CFC4" />
          <rect x="132" y="28" width="28" height="164" rx="12" fill="#8C623E" />
          <ellipse cx="106" cy="126" rx="28" ry="44" fill="#2B3038" />
          <ellipse cx="98" cy="130" rx="16" ry="32" fill="#F7F7F7" />
          <path d="M88 64 Q108 42 122 66 Z" fill="#DE3C34" />
          <circle cx="106" cy="78" r="22" fill="#FFFFFF" />
          <path d="M124 76 L154 82 L124 88 Z" fill="#4B525E" />
          <circle cx="110" cy="76" r="5" fill="#1C1F24" />
        </svg>
      );
    case 'pigeon':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D3D8DE" />
          <path d="M98 164 L98 184 M122 164 L122 184" stroke="#DC7488" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="110" cy="136" rx="46" ry="38" fill="#A0B0C2" />
          <ellipse cx="110" cy="112" rx="34" ry="20" fill="#77B5A6" opacity="0.55" />
          <circle cx="110" cy="82" r="28" fill="#B1C0D0" />
          <path d="M100 88 L120 88 L110 102 Z" fill="#4E5866" />
          <Eyes lx={96} rx={124} y={78} r={6} />
        </svg>
      );
    case 'ostrich':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DED6CC" />
          <path d="M98 152 L98 190 M122 152 L122 190" stroke="#E0A99B" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="110" cy="144" rx="48" ry="30" fill="#32353D" />
          <rect x="98" y="64" width="24" height="68" rx="12" fill="#E8B2A4" />
          <circle cx="110" cy="60" r="24" fill="#F0BEB0" />
          <path d="M96 66 L124 66 L110 80 Z" fill="#E89D32" />
          <Eyes lx={98} rx={122} y={56} r={6.5} />
        </svg>
      );
    case 'stork':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D7DFE4" />
          <path d="M100 154 L100 192 M120 154 L120 192" stroke="#DE4E40" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="110" cy="136" rx="44" ry="30" fill="#FFFFFF" stroke="#DCE2E8" strokeWidth="2" />
          <path d="M68 136 Q90 158 148 144 Z" fill="#2A2E36" />
          <rect x="98" y="68" width="24" height="58" rx="12" fill="#FFFFFF" stroke="#DCE2E8" strokeWidth="2" />
          <circle cx="110" cy="64" r="22" fill="#FFFFFF" stroke="#DCE2E8" strokeWidth="2" />
          <path d="M124 64 L182 72 L124 76 Z" fill="#DE4E40" />
          <circle cx="114" cy="60" r="5" fill="#1F2429" />
        </svg>
      );
    default:
      return null;
  }
}
