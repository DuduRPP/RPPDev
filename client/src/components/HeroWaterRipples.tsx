import { useEffect, useState } from 'react';
import { useMotionAllowed } from '@/lib/use-motion-allowed';

interface Position {
  x: number;
  y: number;
}

interface Drop extends Position {
  id: number;
}

function pickPosition(previous: Position | undefined): Position {
  let position: Position;
  let attempts = 0;
  do {
    position = { x: 10 + Math.random() * 80, y: 14 + Math.random() * 72 };
    attempts += 1;
  } while (
    attempts < 8 &&
    previous &&
    Math.hypot(position.x - previous.x, position.y - previous.y) < 18
  );
  return position;
}

export function HeroWaterRipples() {
  const motionAllowed = useMotionAllowed();
  const [drops, setDrops] = useState<Drop[]>([]);

  useEffect(() => {
    if (!motionAllowed) {
      setDrops([]);
      return;
    }

    const expiryTimers = new Set<number>();
    let nextId = 0;
    let previous: Position | undefined;
    let nextDropTimer = window.setTimeout(spawnDrop, 180);

    function spawnDrop() {
      if (expiryTimers.size < 3) {
        previous = pickPosition(previous);
        const drop = { id: nextId++, ...previous };
        setDrops((active) => [...active, drop]);

        const expiryTimer = window.setTimeout(() => {
          expiryTimers.delete(expiryTimer);
          setDrops((active) => active.filter(({ id }) => id !== drop.id));
        }, 4200);
        expiryTimers.add(expiryTimer);
      }

      nextDropTimer = window.setTimeout(spawnDrop, 1800 + Math.random() * 1400);
    }

    return () => {
      window.clearTimeout(nextDropTimer);
      expiryTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [motionAllowed]);

  return (
    <div
      data-motif="water-ripples"
      data-hero-water-ripples
      data-motion-active={String(motionAllowed)}
      aria-hidden="true"
      className="hero-water-ripples no-print pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {motionAllowed && drops.map((drop) => (
        <svg
          key={drop.id}
          data-water-ripple
          aria-hidden="true"
          viewBox="-110 -110 220 220"
          className="hero-water-drop pointer-events-none absolute h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 md:h-[216px] md:w-[216px]"
          style={{ left: `${drop.x}%`, top: `${drop.y}%` }}
        >
          {[1, 2, 3].map((ring) => (
            <circle
              key={ring}
              className="hero-ripple-ring"
              cx="0"
              cy="0"
              r="96"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
