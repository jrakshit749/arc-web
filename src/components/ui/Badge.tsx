import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium',
        variant === 'default' &&
          'bg-surface text-text-secondary border border-border-default',
        variant === 'accent' &&
          'bg-accent-music/10 text-accent-music border border-accent-music/20',
        className,
      )}
    >
      {children}
    </span>
  );
}
