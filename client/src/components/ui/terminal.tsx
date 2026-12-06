import * as React from 'react';
import { cn } from '@/lib/utils';

interface TerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export function Terminal({ title = 'zsh · DuduRPP', className, children, ...props }: TerminalProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-[#222B3A] bg-[var(--bg-terminal)] text-[#E6ECF5] font-mono shadow-xs',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-white/8 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E06C5A]/80" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#D9A94E]/80" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5F9E72]/80" aria-hidden="true" />
        <span className="ml-1.5 text-[10.5px] tracking-wide text-[#8A97AB]">{title}</span>
      </div>
      <div className="px-3.5 py-3 text-[11px] leading-relaxed sm:text-[11.5px]">{children}</div>
    </div>
  );
}
