// Shared display helpers — single place for currency, dates, match labels.
import type { ApplicationStatus } from '../types';

export const STATUS_ORDER: ApplicationStatus[] = [
  'applied',
  'reviewing',
  'interview',
  'offer',
  'rejected',
];

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  applied: 'Applied',
  reviewing: 'Reviewing',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

export function statusLabel(status: ApplicationStatus): string {
  return STATUS_LABELS[status];
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}/mo`;
}

export function formatDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatWeeks(weeks: number): string {
  return `${weeks} weeks`;
}

// Human-readable match label. The numeric score is always the primary truth;
// this text never replaces it, and color is never the only signal.
export function matchLabel(total: number): string {
  if (total >= 90) return 'Excellent match';
  if (total >= 75) return 'Strong match';
  if (total >= 55) return 'Good potential';
  return 'Needs development';
}
