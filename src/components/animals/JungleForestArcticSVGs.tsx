import { Cheeks, Eyes, Shadow, Smile } from './helpers';

export function renderJungleForestArctic(id: string, className: string) {
  switch (id) {
    case 'monkey':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFCBB8" />
          <path d="M148 164 Q188 144 176 108 Q166 96 158 110" stroke="#9C6438" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="160" rx="40" ry="32" fill="#9C6438" />
          <ellipse cx="110" cy="164" rx="24" ry="22" fill="#F0CFA8" />
          <circle cx="62" cy="96" r="18" fill="#9C6438" />
          <circle cx="62" cy="96" r="10" fill="#F0CFA8" />
          <circle cx="158" cy="96" r="18" fill="#9C6438" />
          <circle cx="158" cy="96" r="10" fill="#F0CFA8" />
          <ellipse cx="110" cy="98" rx="44" ry="40" fill="#9C6438" />
          <path d="M74 96 C74 72 104 68 110 82 C116 68 146 72 146 96 C146 124 126 134 110 134 C94 134 74 124 74 96 Z" fill="#F3D5B0" />
          <Eyes lx={94} rx={126} y={94} />
          <Cheeks lx={78} rx={142} y={108} />
          <Smile y={116} w={16} d={9} color="#5B391E" />
        </svg>
      );
    case 'tiger':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EBD0B3" />
          <circle cx="72" cy="68" r="14" fill="#EB8C34" />
          <circle cx="72" cy="68" r="7" fill="#3B2A20" />
          <circle cx="148" cy="68" r="14" fill="#EB8C34" />
          <circle cx="148" cy="68" r="7" fill="#3B2A20" />
          <ellipse cx="110" cy="158" rx="44" ry="34" fill="#F0943C" />
          <ellipse cx="110" cy="166" rx="25" ry="22" fill="#FFF2E0" />
          <ellipse cx="110" cy="100" rx="46" ry="41" fill="#F59B42" />
          <path d="M110 59 L110 76 M96 63 L102 74 M124 63 L118 74 M66 94 L82 96 M154 94 L138 96 M68 108 L82 108 M152 108 L138 108" stroke="#36241B" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="110" cy="116" rx="24" ry="16" fill="#FFF2E0" />
          <path d="M102 108 L118 108 L110 116 Z" fill="#4A2F24" />
          <Eyes lx={91} rx={129} y={92} />
          <Cheeks lx={74} rx={146} y={108} opacity={0.4} />
          <Smile y={121} w={12} d={6} color="#4A2F24" />
        </svg>
      );
    case 'gorilla':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#CFCFD6" />
          <ellipse cx="110" cy="158" rx="54" ry="38" fill="#383B45" />
          <ellipse cx="110" cy="162" rx="34" ry="28" fill="#5D6270" />
          <circle cx="64" cy="96" r="12" fill="#4B4F5C" />
          <circle cx="156" cy="96" r="12" fill="#4B4F5C" />
          <ellipse cx="110" cy="94" rx="44" ry="42" fill="#3E414D" />
          <path d="M74 96 C74 74 146 74 146 96 C146 122 128 134 110 134 C92 134 74 122 74 96 Z" fill="#636878" />
          <circle cx="100" cy="110" r="4" fill="#2A2C34" />
          <circle cx="120" cy="110" r="4" fill="#2A2C34" />
          <Eyes lx={93} rx={127} y={90} r={7} color="#1A1C22" />
          <Smile y={120} w={16} d={7} color="#262830" />
        </svg>
      );
    case 'toucan':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D3D6DC" />
          <path d="M58 178 Q110 172 164 178" stroke="#8C6643" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="100" cy="128" rx="44" ry="46" fill="#242933" />
          <path d="M74 98 C74 134 94 146 116 146 C126 126 126 98 110 86 Z" fill="#FFF07C" />
          <path d="M112 72 C154 64 188 78 190 100 C166 108 134 106 112 100 Z" fill="#F79B2D" />
          <path d="M168 78 C184 82 190 92 190 100 L166 102 Z" fill="#242933" />
          <path d="M112 88 L156 88" stroke="#E04E36" strokeWidth="5" strokeLinecap="round" />
          <circle cx="96" cy="82" r="10" fill="#5DB2DB" />
          <circle cx="96" cy="82" r="5.5" fill="#1C2029" />
          <circle cx="98" cy="80" r="2" fill="#FFFFFF" />
        </svg>
      );
    case 'sloth':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DCD3C7" />
          <path d="M40 168 L180 154" stroke="#8D6947" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="110" cy="138" rx="48" ry="40" fill="#A68C72" />
          <ellipse cx="110" cy="96" rx="44" ry="38" fill="#B59B82" />
          <ellipse cx="110" cy="100" rx="34" ry="27" fill="#F3EADF" />
          <ellipse cx="89" cy="95" rx="13" ry="9" transform="rotate(-14 89 95)" fill="#705944" />
          <ellipse cx="131" cy="95" rx="13" ry="9" transform="rotate(14 131 95)" fill="#705944" />
          <circle cx="110" cy="106" r="6" fill="#4B3B2E" />
          <Eyes lx={91} rx={129} y={95} r={5.5} color="#1E1814" />
          <Cheeks lx={79} rx={141} y={108} opacity={0.4} />
          <Smile y={114} w={15} d={8} color="#4B3B2E" />
        </svg>
      );
    case 'bear':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DECBB8" />
          <circle cx="72" cy="68" r="17" fill="#7D4E2E" />
          <circle cx="72" cy="68" r="9" fill="#B5835B" />
          <circle cx="148" cy="68" r="17" fill="#7D4E2E" />
          <circle cx="148" cy="68" r="9" fill="#B5835B" />
          <ellipse cx="110" cy="158" rx="48" ry="36" fill="#7D4E2E" />
          <ellipse cx="110" cy="162" rx="28" ry="24" fill="#B5835B" />
          <ellipse cx="110" cy="102" rx="46" ry="42" fill="#8C5935" />
          <ellipse cx="110" cy="116" rx="24" ry="18" fill="#E3BA91" />
          <ellipse cx="110" cy="108" rx="9" ry="6.5" fill="#3B2418" />
          <Eyes lx={91} rx={129} y={92} />
          <Cheeks lx={73} rx={147} y={108} opacity={0.45} />
          <Smile y={120} w={12} d={7} color="#3B2418" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#EDD0B8" />
          <path d="M138 170 Q188 156 178 122 Q160 132 146 150 Z" fill="#EB732E" />
          <path d="M178 122 Q170 130 166 138 L178 140 Z" fill="#FFF7EE" />
          <ellipse cx="110" cy="158" rx="40" ry="32" fill="#E86F2A" />
          <ellipse cx="110" cy="164" rx="22" ry="20" fill="#FFF5EA" />
          <path d="M70 84 L58 34 L102 64 Z" fill="#E86F2A" />
          <path d="M74 74 L68 48 L92 64 Z" fill="#FFF5EA" />
          <path d="M150 84 L162 34 L118 64 Z" fill="#E86F2A" />
          <path d="M146 74 L152 48 L128 64 Z" fill="#FFF5EA" />
          <path d="M62 100 C62 64 158 64 158 100 C150 128 110 144 110 144 C110 144 70 128 62 100 Z" fill="#F07B36" />
          <path d="M64 102 Q88 108 110 124 Q132 108 156 102 Q142 132 110 144 Q78 132 64 102 Z" fill="#FFF7EE" />
          <circle cx="110" cy="134" r="7" fill="#2E2623" />
          <Eyes lx={89} rx={131} y={96} r={7} />
          <Cheeks lx={76} rx={144} y={110} opacity={0.45} />
        </svg>
      );
    case 'deer':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DFCBB8" />
          <path d="M88 64 L78 24 M78 44 L66 36 M132 64 L142 24 M142 44 L154 36" stroke="#855834" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="66" cy="82" rx="18" ry="10" transform="rotate(-18 66 82)" fill="#C68E57" />
          <ellipse cx="154" cy="82" rx="18" ry="10" transform="rotate(18 154 82)" fill="#C68E57" />
          <ellipse cx="110" cy="160" rx="40" ry="32" fill="#C9915A" />
          <circle cx="96" cy="154" r="4.5" fill="#FFF2E0" />
          <circle cx="124" cy="162" r="4.5" fill="#FFF2E0" />
          <ellipse cx="110" cy="100" rx="38" ry="42" fill="#D59E66" />
          <ellipse cx="110" cy="122" rx="22" ry="16" fill="#F8E7D2" />
          <ellipse cx="110" cy="116" rx="8" ry="5.5" fill="#3B2B22" />
          <Eyes lx={92} rx={128} y={94} />
          <Cheeks lx={76} rx={144} y={108} />
          <Smile y={124} w={10} d={5} color="#4A3428" />
        </svg>
      );
    case 'squirrel':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#E2CDB8" />
          <path d="M138 176 C192 162 198 84 150 76 C140 94 148 128 130 156 Z" fill="#CC7739" />
          <ellipse cx="102" cy="156" rx="40" ry="34" fill="#D68344" />
          <ellipse cx="102" cy="162" rx="22" ry="22" fill="#FAE4C8" />
          <path d="M72 78 L66 46 L94 64 Z" fill="#C66E30" />
          <path d="M128 78 L134 46 L106 64 Z" fill="#C66E30" />
          <circle cx="100" cy="96" r="38" fill="#E08F4F" />
          <ellipse cx="100" cy="108" rx="22" ry="16" fill="#FBE8D0" />
          <circle cx="100" cy="103" r="5" fill="#472E1E" />
          <Eyes lx={84} rx={116} y={90} r={7} />
          <Cheeks lx={72} rx={128} y={102} />
          <Smile y={112} w={10} d={6} color="#523522" />
        </svg>
      );
    case 'hedgehog':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#DDD0C2" />
          <path d="M40 144 L54 114 L48 92 L76 80 L88 52 L110 64 L132 52 L144 80 L172 92 L166 114 L180 144 Z" fill="#785842" />
          <ellipse cx="110" cy="144" rx="58" ry="44" fill="#916E54" />
          <ellipse cx="110" cy="150" rx="44" ry="34" fill="#F0D8BE" />
          <circle cx="110" cy="144" r="7" fill="#3B2B22" />
          <Eyes lx={88} rx={132} y={132} r={7} />
          <Cheeks lx={74} rx={146} y={146} />
          <Smile y={155} w={10} d={6} color="#523E30" />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C8D6E3" />
          <ellipse cx="90" cy="184" rx="16" ry="8" fill="#F4A036" />
          <ellipse cx="130" cy="184" rx="16" ry="8" fill="#F4A036" />
          <ellipse cx="62" cy="134" rx="14" ry="34" transform="rotate(22 62 134)" fill="#2B3648" />
          <ellipse cx="158" cy="134" rx="14" ry="34" transform="rotate(-22 158 134)" fill="#2B3648" />
          <ellipse cx="110" cy="122" rx="48" ry="62" fill="#2B3648" />
          <ellipse cx="110" cy="132" rx="34" ry="46" fill="#FFFFFF" />
          <circle cx="95" cy="92" r="14" fill="#FFFFFF" />
          <circle cx="125" cy="92" r="14" fill="#FFFFFF" />
          <path d="M98 100 L122 100 L110 116 Z" fill="#F5A631" />
          <Eyes lx={95} rx={125} y={90} r={6.5} />
          <Cheeks lx={80} rx={140} y={106} opacity={0.48} />
        </svg>
      );
    case 'polarbear':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C9DBE8" />
          <circle cx="72" cy="68" r="16" fill="#F2F6FA" stroke="#D7E2EC" strokeWidth="2" />
          <circle cx="148" cy="68" r="16" fill="#F2F6FA" stroke="#D7E2EC" strokeWidth="2" />
          <ellipse cx="110" cy="158" rx="48" ry="36" fill="#F4F8FC" stroke="#D7E2EC" strokeWidth="2" />
          <ellipse cx="110" cy="102" rx="46" ry="42" fill="#FFFFFF" stroke="#D7E2EC" strokeWidth="2" />
          <ellipse cx="110" cy="118" rx="24" ry="17" fill="#EBF2F7" />
          <ellipse cx="110" cy="109" rx="9" ry="6.5" fill="#2D3640" />
          <Eyes lx={91} rx={129} y={92} />
          <Cheeks lx={73} rx={147} y={108} color="#9ACDF0" opacity={0.4} />
          <Smile y={120} w={12} d={7} color="#3A4754" />
          <path d="M78 140 Q110 152 142 140" stroke="#4BA2DB" strokeWidth="10" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'seal':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C6D5DF" />
          <ellipse cx="62" cy="166" rx="20" ry="10" transform="rotate(-18 62 166)" fill="#8999A8" />
          <ellipse cx="158" cy="166" rx="20" ry="10" transform="rotate(18 158 166)" fill="#8999A8" />
          <ellipse cx="110" cy="148" rx="50" ry="38" fill="#9EACB9" />
          <circle cx="110" cy="96" r="42" fill="#B1BDC9" />
          <ellipse cx="98" cy="114" rx="14" ry="10" fill="#E8EEF2" />
          <ellipse cx="122" cy="114" rx="14" ry="10" fill="#E8EEF2" />
          <circle cx="110" cy="106" r="6" fill="#2B323A" />
          <path d="M68 112 L88 112 M68 120 L88 116 M152 112 L132 112 M152 120 L132 116" stroke="#535F6B" strokeWidth="2.4" strokeLinecap="round" />
          <Eyes lx={90} rx={130} y={90} />
          <Cheeks lx={74} rx={146} y={104} opacity={0.4} />
        </svg>
      );
    case 'walrus':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#C9C5BF" />
          <ellipse cx="110" cy="156" rx="52" ry="36" fill="#8C6D5E" />
          <circle cx="110" cy="98" r="44" fill="#9E7E6E" />
          <path d="M90 120 L84 166 L96 164 L98 122 Z" fill="#F8F1E4" />
          <path d="M130 120 L136 166 L124 164 L122 122 Z" fill="#F8F1E4" />
          <ellipse cx="96" cy="116" rx="18" ry="14" fill="#C9AA96" />
          <ellipse cx="124" cy="116" rx="18" ry="14" fill="#C9AA96" />
          <circle cx="110" cy="104" r="6" fill="#47332A" />
          <Eyes lx={90} rx={130} y={88} r={7} />
          <Cheeks lx={74} rx={146} y={102} opacity={0.35} />
        </svg>
      );
    case 'reindeer':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <Shadow color="#D7C8BC" />
          <path d="M84 62 Q72 28 54 24 M74 44 L86 30 M136 62 Q148 28 166 24 M146 44 L134 30" stroke="#7A5236" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="64" cy="84" rx="18" ry="10" transform="rotate(-14 64 84)" fill="#9E6E48" />
          <ellipse cx="156" cy="84" rx="18" ry="10" transform="rotate(14 156 84)" fill="#9E6E48" />
          <ellipse cx="110" cy="160" rx="42" ry="32" fill="#9E6E48" />
          <ellipse cx="110" cy="104" rx="40" ry="42" fill="#B07D55" />
          <ellipse cx="110" cy="122" rx="26" ry="18" fill="#EED7BF" />
          <circle cx="110" cy="116" r="9.5" fill="#E0433E" />
          <Eyes lx={91} rx={129} y={94} />
          <Cheeks lx={76} rx={144} y={108} opacity={0.38} />
          <Smile y={128} w={11} d={6} color="#4A2E1E" />
        </svg>
      );
    default:
      return null;
  }
}
