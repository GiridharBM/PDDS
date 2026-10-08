import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Internship } from '../data/seed';
import { previewScore } from '../lib/match';
import MatchStamp from './MatchStamp';

interface InternshipRowProps {
  internship: Internship;
}

// Transit-board row: full-width, ruled, stamp on the right.
// P0 is structural — the row links to Detail; Apply/Save arrive in P2.
export default function InternshipRow({ internship }: InternshipRowProps) {
  return (
    <li className="border-b border-mist py-5 first:border-t">
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-ink/55">
            {internship.company} · {internship.location} · {internship.mode}
          </p>
          <Link
            to={`/internships/${internship.id}`}
            className="mt-1 block font-display text-xl font-semibold leading-tight hover:underline"
          >
            {internship.title}
          </Link>
          <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Required skills">
            {internship.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex min-h-[28px] items-center bg-mist px-2.5 font-mono text-xs text-ink"
              >
                {skill}
              </span>
            ))}
          </div>
          <p className="mt-2 font-mono text-sm font-medium">
            ₹{internship.stipendMonthly.toLocaleString('en-IN')}/mo
          </p>
        </div>
        <MatchStamp score={previewScore(internship.id)} size={72} />
        <Link
          to={`/internships/${internship.id}`}
          aria-label={`View ${internship.title} at ${internship.company}`}
          className="hidden min-h-[44px] min-w-[44px] items-center justify-center border border-ink/20 hover:border-signal hover:text-signal sm:inline-flex"
        >
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}
