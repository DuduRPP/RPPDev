import * as React from 'react';
import { cn } from '@/lib/utils';

export function BentoGrid({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('grid grid-cols-1 gap-4 md:grid-cols-2', className)}
      {...props}
    >
      {children}
    </div>
  );
}
