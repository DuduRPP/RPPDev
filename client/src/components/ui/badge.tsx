import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default:
          'border-[var(--border-default)] bg-[var(--bg-card)] text-[var(--text-primary)]',
        muted:
          'border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-muted)]',
        accent:
          'border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent-text-dark)]',
        dashed:
          'border-dashed border-[var(--border-strong)] bg-transparent text-[var(--text-muted)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
