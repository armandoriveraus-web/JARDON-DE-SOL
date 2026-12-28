import { ShapeId } from '../lib/gameData';

export function ToyShapeSVG({
  shape,
  fill,
  stroke,
  dashed = false,
  className = 'w-20 h-20',
}: {
  shape: ShapeId;
  fill: string;
  stroke?: string;
  dashed?: boolean;
  className?: string;
}) {
  const strokeProps = {
    stroke: stroke || 'none',
    strokeWidth: dashed ? 5 : stroke ? 4 : 0,
    strokeDasharray: dashed ? '10 8' : undefined,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {shape === 'circle' && <circle cx="60" cy="60" r="44" fill={fill} {...strokeProps} />}
      {shape === 'square' && <rect x="18" y="18" width="84" height="84" rx="16" fill={fill} {...strokeProps} />}
      {shape === 'triangle' && (
        <path
          d="M60 16 L104 96 Q107 102 100 102 L20 102 Q13 102 16 96 Z"
          fill={fill}
          {...strokeProps}
        />
      )}
      {shape === 'star' && (
        <path
          d="M60 13 L73.5 42.5 L105.5 46 L81.8 68.2 L88.2 100 L60 84.2 L31.8 100 L38.2 68.2 L14.5 46 L46.5 42.5 Z"
          fill={fill}
          {...strokeProps}
        />
      )}
      {shape === 'heart' && (
        <path
          d="M60 102 C60 102 14 73 14 42 C14 25 27 14 42 14 C50.5 14 57 18.5 60 25 C63 18.5 69.5 14 78 14 C93 14 106 25 106 42 C106 73 60 102 60 102 Z"
          fill={fill}
          {...strokeProps}
        />
      )}
      {shape === 'moon' && (
        <path
          d="M78 16 C50 18 28 41 28 69 C28 91 44 107 65 107 C82 107 96 97 102 82 C95 85 88 86 80 86 C58 86 42 70 42 49 C42 35 52 22 66 17 C70 16 74 16 78 16 Z"
          fill={fill}
          {...strokeProps}
        />
      )}
      {!dashed && (
        <>
          <circle cx="48" cy="54" r="4" fill="rgba(255,255,255,0.38)" />
        </>
      )}
    </svg>
  );
}

export function CountingItemSVG({
  kind,
  counted,
  className = 'w-24 h-24',
}: {
  kind: 'apple' | 'strawberry' | 'orange' | 'pear' | 'butterfly';
  counted: boolean;
  className?: string;
}) {
  const glow = counted ? 1 : 0.94;
  return (
    <svg viewBox="0 0 120 120" className={className} style={{ opacity: glow }} aria-hidden="true">
      {kind === 'apple' && (
        <>
          <path d="M60 28 C60 18 68 12 76 12" stroke="#6B4423" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M62 24 C74 14 88 18 86 28 C78 32 68 30 62 24 Z" fill="#4ADE80" />
          <path d="M60 34 C44 26 22 38 22 64 C22 90 42 108 56 104 C59 103 61 103 64 104 C78 108 98 90 98 64 C98 38 76 26 60 34 Z" fill="#EF4444" />
          <ellipse cx="42" cy="52" rx="7" ry="12" transform="rotate(-18 42 52)" fill="rgba(255,255,255,0.32)" />
        </>
      )}
      {kind === 'strawberry' && (
        <>
          <path d="M60 24 L46 16 L54 28 L34 26 L50 35 L60 40 L70 35 L86 26 L66 28 L74 16 Z" fill="#22C55E" />
          <path d="M60 106 C38 98 22 72 24 50 C26 36 42 30 60 30 C78 30 94 36 96 50 C98 72 82 98 60 106 Z" fill="#E11D48" />
          <circle cx="44" cy="52" r="3" fill="#FDE68A" />
          <circle cx="60" cy="48" r="3" fill="#FDE68A" />
          <circle cx="76" cy="52" r="3" fill="#FDE68A" />
          <circle cx="52" cy="68" r="3" fill="#FDE68A" />
          <circle cx="68" cy="68" r="3" fill="#FDE68A" />
          <circle cx="60" cy="84" r="3" fill="#FDE68A" />
        </>
      )}
      {kind === 'orange' && (
        <>
          <path d="M60 22 C68 12 80 14 82 22 C74 26 66 26 60 22 Z" fill="#16A34A" />
          <circle cx="60" cy="64" r="40" fill="#F97316" />
          <circle cx="60" cy="64" r="34" fill="#FB923C" opacity="0.45" />
          <ellipse cx="44" cy="48" rx="8" ry="11" transform="rotate(-24 44 48)" fill="rgba(255,255,255,0.34)" />
          <circle cx="72" cy="76" r="2.2" fill="#C2410C" opacity="0.4" />
          <circle cx="62" cy="84" r="2.2" fill="#C2410C" opacity="0.4" />
          <circle cx="78" cy="62" r="2.2" fill="#C2410C" opacity="0.4" />
        </>
      )}
      {kind === 'pear' && (
        <>
          <path d="M60 26 C60 16 64 10 70 10" stroke="#6B4423" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M60 22 C70 14 82 16 80 24 C73 28 65 26 60 22 Z" fill="#15803D" />
          <path d="M60 24 C48 24 42 38 40 50 C38 62 24 70 24 84 C24 100 40 108 60 108 C80 108 96 100 96 84 C96 70 82 62 80 50 C78 38 72 24 60 24 Z" fill="#65A30D" />
          <ellipse cx="46" cy="74" rx="7" ry="14" transform="rotate(-12 46 74)" fill="rgba(255,255,255,0.28)" />
        </>
      )}
      {kind === 'butterfly' && (
        <>
          <path d="M55 44 C48 28 38 22 34 22" stroke="#4C1D95" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M65 44 C72 28 82 22 86 22" stroke="#4C1D95" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <ellipse cx="38" cy="48" rx="24" ry="20" transform="rotate(-20 38 48)" fill="#8B5CF6" />
          <ellipse cx="82" cy="48" rx="24" ry="20" transform="rotate(20 82 48)" fill="#8B5CF6" />
          <ellipse cx="42" cy="78" rx="18" ry="16" transform="rotate(22 42 78)" fill="#EC4899" />
          <ellipse cx="78" cy="78" rx="18" ry="16" transform="rotate(-22 78 78)" fill="#EC4899" />
          <circle cx="34" cy="46" r="7" fill="#FDE68A" opacity="0.85" />
          <circle cx="86" cy="46" r="7" fill="#FDE68A" opacity="0.85" />
          <rect x="54" y="42" width="12" height="48" rx="6" fill="#4C1D95" />
        </>
      )}
    </svg>
  );
}

export function SunMascot({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <rect
          key={angle}
          x="45"
          y="4"
          width="10"
          height="18"
          rx="5"
          fill="#F59E0B"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="28" fill="#FBBF24" />
      <circle cx="40" cy="46" r="3.6" fill="#1B3A2D" />
      <circle cx="60" cy="46" r="3.6" fill="#1B3A2D" />
      <circle cx="33" cy="55" r="4.5" fill="#F87171" opacity="0.45" />
      <circle cx="67" cy="55" r="4.5" fill="#F87171" opacity="0.45" />
      <path d="M40 58 Q50 67 60 58" stroke="#1B3A2D" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
