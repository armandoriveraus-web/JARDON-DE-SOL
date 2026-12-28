import { useEffect, useState } from 'react';

interface Piece {
  id: number;
  tx: number;
  ty: number;
  rot: number;
  color: string;
  size: number;
  shape: 'circle' | 'star' | 'rect';
}

const COLORS = ['#F59E0B', '#EF4444', '#22C55E', '#3B82F6', '#EC4899', '#8B5CF6'];

export function CelebrationBurst({ trigger, originX = 50, originY = 42 }: { trigger: number; originX?: number; originY?: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (trigger === 0) return;
    const generated: Piece[] = Array.from({ length: 18 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
      const dist = 70 + Math.random() * 140;
      return {
        id: trigger * 100 + i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 40,
        rot: Math.floor(Math.random() * 360 - 180),
        color: COLORS[i % COLORS.length],
        size: 10 + Math.floor(Math.random() * 10),
        shape: i % 3 === 0 ? 'star' : i % 3 === 1 ? 'circle' : 'rect',
      };
    });
    setPieces(generated);
    const timer = window.setTimeout(() => setPieces([]), 950);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (pieces.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${originX}%`,
            top: `${originY}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.shape === 'star' ? 'transparent' : p.color,
            borderRadius: p.shape === 'circle' ? '9999px' : '4px',
            color: p.color,
            ['--tx' as string]: `${p.tx}px`,
            ['--ty' as string]: `${p.ty}px`,
            ['--rot' as string]: `${p.rot}deg`,
            animation: 'confetti-burst 850ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        >
          {p.shape === 'star' && (
            <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
