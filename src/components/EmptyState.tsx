import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  body: string;
  actionLabel?: string;
  actionTo?: string;
  icon?: ReactNode;
}

export default function EmptyState({ title, body, actionLabel, actionTo, icon }: EmptyStateProps) {
  return (
    <div className="border border-dashed border-ink/25 bg-paper px-6 py-10 text-center">
      {icon && (
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-mist text-ink/70" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mx-auto mt-1 max-w-[46ch] font-body text-[15px] text-ink/65">{body}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-4 inline-flex min-h-[44px] items-center bg-ink px-5 font-body text-[15px] font-medium text-paper hover:bg-signal"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
