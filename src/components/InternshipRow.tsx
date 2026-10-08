import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Check } from 'lucide-react';
import type { ScoredInternship } from '../types';
import { useApp } from '../state/AppContext';
import { useToast } from './Toast';
import MatchStamp from './MatchStamp';
import { formatDate, formatINR, formatWeeks } from '../lib/format';

interface InternshipRowProps {
  job: ScoredInternship;
}

// Transit-board row: full-width, ruled, stamp on the right.
// Save + Apply are live — backed by AppContext, persisted to localStorage.
export default function InternshipRow({ job }: InternshipRowProps) {
  const { savedIds, toggleSave, applications, apply } = useApp();
  const toast = useToast();
  const saved = savedIds.includes(job.id);
  const applied = applications.some((a) => a.internshipId === job.id);

  const handleSave = () => {
    toggleSave(job.id);
    toast(saved ? 'Removed from saved.' : 'Internship saved.');
  };

  const handleApply = () => {
    apply(job.id);
    toast('Application submitted.');
  };

  return (
    <li className="border-b border-mist py-5 first:border-t">
      <div className="flex items-start gap-4 sm:gap-6">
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
          <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Required skills">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex min-h-[28px] items-center bg-mist px-2.5 font-mono text-xs text-ink"
              >
                {skill}
              </span>
            ))}
          </div>
          <p className="mt-2 font-mono text-sm">
            <span className="font-medium">{formatINR(job.stipendMonthly)}</span>
            <span className="text-ink/55">
              {' '}· {formatWeeks(job.durationWeeks)} · Apply by {formatDate(job.deadline)}
            </span>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {applied ? (
              <>
                <span className="inline-flex min-h-[44px] items-center gap-1.5 bg-pine px-4 font-body text-[15px] font-semibold text-white">
                  <Check size={16} aria-hidden="true" /> Applied
                </span>
                <Link
                  to="/applications"
                  className="inline-flex min-h-[44px] items-center font-body text-[15px] font-medium text-signal hover:underline"
                >
                  View application
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={handleApply}
                className="inline-flex min-h-[44px] items-center bg-signal px-5 font-body text-[15px] font-semibold text-white hover:bg-ink"
              >
                Apply now
              </button>
            )}
            <button
              type="button"
              onClick={handleSave}
              aria-pressed={saved}
              aria-label={saved ? `Unsave ${job.title} at ${job.company}` : `Save ${job.title} at ${job.company}`}
              className={`inline-flex min-h-[44px] items-center gap-1.5 border px-4 font-body text-[15px] font-medium ${
                saved
                  ? 'border-pine text-pine'
                  : 'border-ink/20 text-ink/70 hover:border-ink'
              }`}
            >
              {saved ? (
                <BookmarkCheck size={16} aria-hidden="true" />
              ) : (
                <Bookmark size={16} aria-hidden="true" />
              )}
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
        <MatchStamp score={job.match.total} size={72} />
      </div>
    </li>
  );
}
