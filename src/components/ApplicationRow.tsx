import { useState } from 'react';
import { Link } from 'react-router-dom';
import MatchStamp from './MatchStamp';
import { useApp } from '../state/AppContext';
import { useToast } from './Toast';
import { formatDate, formatINR, statusLabel } from '../lib/format';
import type { Application, ApplicationStatus, Internship } from '../types';

interface ApplicationRowProps {
  application: Application;
  job: Internship | undefined;
  matchTotal: number | null;
  variant: 'full' | 'compact';
}

const STATUS_OPTIONS: ApplicationStatus[] = [
  'applied',
  'reviewing',
  'interview',
  'offer',
  'rejected',
];

// One application, two densities. Full (tracker) carries the status select
// and two-step withdraw; compact (dashboard preview) is read-only.
export default function ApplicationRow({ application, job, matchTotal, variant }: ApplicationRowProps) {
  const { updateStatus, withdraw } = useApp();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  const appliedDate = formatDate(application.appliedAt.slice(0, 10));

  const handleStatus = (status: ApplicationStatus) => {
    updateStatus(application.id, status);
    toast(`Moved to ${statusLabel(status)}.`);
  };

  const handleWithdraw = () => {
    withdraw(application.id);
    toast('Application withdrawn.');
  };

  if (!job) {
    return (
      <li className="border-b border-mist py-5 first:border-t">
        <p className="font-display text-lg font-semibold">Listing unavailable</p>
        <p className="mt-1 font-body text-sm text-ink/65">
          This internship was removed from the demo data. Applied {appliedDate}.
        </p>
        {variant === 'full' && (
          <button
            type="button"
            onClick={handleWithdraw}
            className="mt-3 inline-flex min-h-[44px] items-center border border-ink/20 px-4 font-body text-[15px] hover:border-signal hover:text-signal"
          >
            Withdraw
          </button>
        )}
      </li>
    );
  }

  if (variant === 'compact') {
    return (
      <li className="border-b border-mist py-3 first:border-t">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/internships/${job.id}`}
              className="block truncate font-display text-base font-semibold hover:underline"
            >
              {job.title}
            </Link>
            <p className="mt-0.5 font-mono text-xs text-ink/55">
              {job.company} · {statusLabel(application.status)} · {appliedDate}
              {matchTotal !== null ? ` · ${matchTotal}% match` : ''}
            </p>
          </div>
          <Link
            to={`/internships/${job.id}`}
            aria-label={`View ${job.title} at ${job.company}`}
            className="inline-flex min-h-[44px] shrink-0 items-center font-body text-sm font-medium text-signal hover:underline"
          >
            View
          </Link>
        </div>
      </li>
    );
  }

  return (
    <li className="border-b border-mist py-5 first:border-t">
      <div className="flex items-start gap-4 sm:gap-5">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-ink/55">
            {job.company} · {job.location} · {job.mode}
          </p>
          <Link
            to={`/internships/${job.id}`}
            className="mt-1 block font-display text-xl font-semibold leading-tight hover:underline"
          >
            {job.title}
          </Link>
          <p className="mt-1.5 font-mono text-sm text-ink/65">
            Applied {appliedDate} · {formatINR(job.stipendMonthly)}
            {matchTotal !== null ? ` · ${matchTotal}% match` : ''}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <label
              htmlFor={`status-${application.id}`}
              className="font-mono text-xs text-ink/60"
            >
              STATUS
            </label>
            <select
              id={`status-${application.id}`}
              value={application.status}
              onChange={(e) => handleStatus(e.target.value as ApplicationStatus)}
              className="min-h-[44px] border border-ink/20 bg-paper px-2 font-body text-[15px]"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {statusLabel(status)}
                </option>
              ))}
            </select>
            {!confirming ? (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="inline-flex min-h-[44px] items-center border border-ink/20 px-4 font-body text-[15px] text-ink/70 hover:border-signal hover:text-signal"
              >
                Withdraw
              </button>
            ) : (
              <span className="inline-flex flex-wrap items-center gap-2" role="group" aria-label="Confirm withdrawal">
                <span className="font-body text-sm">Withdraw this application?</span>
                <button
                  type="button"
                  onClick={handleWithdraw}
                  className="inline-flex min-h-[44px] items-center bg-signal px-4 font-body text-[15px] font-semibold text-white hover:bg-ink"
                >
                  Yes, withdraw
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="inline-flex min-h-[44px] items-center border border-ink/20 px-4 font-body text-[15px] hover:border-ink"
                >
                  Keep
                </button>
              </span>
            )}
          </div>
        </div>
        {matchTotal !== null && <MatchStamp score={matchTotal} size={64} />}
      </div>
    </li>
  );
}
