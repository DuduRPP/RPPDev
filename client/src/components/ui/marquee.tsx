import * as React from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
  repeat?: number;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  repeat = 2,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        'marquee-group flex overflow-hidden [--duration:36s] [--gap:1.5rem] [gap:var(--gap)]',
        '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        !pauseOnHover && '[&_.animate-marquee]:![animation-play-state:running]',
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, index) => (
        <div
          key={index}
          aria-hidden={index > 0 ? true : undefined}
          className={cn(
            'animate-marquee flex shrink-0 items-center [gap:var(--gap)]',
            index > 0 && 'marquee-track-duplicate',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
