export interface AnimalSVGProps {
  id: string;
  className?: string;
}

export function Shadow({ cx = 110, cy = 196, rx = 56, ry = 10, color = '#D8CFC0' }: { cx?: number; cy?: number; rx?: number; ry?: number; color?: string }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} opacity="0.58" />;
}

export function Eyes({
  lx = 92,
  rx = 128,
  y = 94,
  r = 7.5,
  color = '#242329',
}: {
  lx?: number;
  rx?: number;
  y?: number;
  r?: number;
  color?: string;
}) {
  return (
    <g>
      <circle cx={lx} cy={y} r={r} fill={color} />
      <circle cx={lx - r * 0.28} cy={y - r * 0.3} r={r * 0.33} fill="#FFFFFF" />
      <circle cx={rx} cy={y} r={r} fill={color} />
      <circle cx={rx - r * 0.28} cy={y - r * 0.3} r={r * 0.33} fill="#FFFFFF" />
    </g>
  );
}

export function Cheeks({
  lx = 76,
  rx = 144,
  y = 110,
  color = '#F29CA4',
  opacity = 0.5,
}: {
  lx?: number;
  rx?: number;
  y?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <ellipse cx={lx} cy={y} rx="9.5" ry="6" fill={color} />
      <ellipse cx={rx} cy={y} rx="9.5" ry="6" fill={color} />
    </g>
  );
}

export function Smile({
  x = 110,
  y = 118,
  w = 14,
  d = 9,
  color = '#52423B',
}: {
  x?: number;
  y?: number;
  w?: number;
  d?: number;
  color?: string;
}) {
  return (
    <path
      d={`M${x - w} ${y} Q${x} ${y + d} ${x + w} ${y}`}
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
  );
}
