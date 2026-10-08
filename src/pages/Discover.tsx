import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import Filters, { EMPTY_FILTERS } from '../components/Filters';
import type { FilterState } from '../components/Filters';
import InternshipRow from '../components/InternshipRow';
import { useToast } from '../components/Toast';
import { useApp } from '../state/AppContext';

export default function Discover() {
  const { profile, scoredInternships } = useApp();
  const toast = useToast();
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = scoredInternships.filter((job) => {
      if (filters.category !== 'all' && job.category !== filters.category) return false;
      if (filters.mode !== 'all' && job.mode !== filters.mode) return false;
      if (filters.location !== 'all' && job.location !== filters.location) return false;
      if (job.stipendMonthly < filters.minStipend) return false;
      if (q !== '') {
        const haystack =
          `${job.title} ${job.company} ${job.category} ${job.location} ${job.skills.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (filters.sort === 'deadline') return a.deadline.localeCompare(b.deadline);
      if (filters.sort === 'stipend') return b.stipendMonthly - a.stipendMonthly;
      return b.match.total - a.match.total;
    });
  }, [scoredInternships, filters]);

  const clearFilters = () => {
    setFilters(EMPTY_FILTERS);
    toast('Filters cleared.');
  };

  const sortLabel =
    filters.sort === 'deadline' ? 'DEADLINE' : filters.sort === 'stipend' ? 'STIPEND' : 'MATCH';

  return (
    <div className="py-10">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Discover internships</h1>
      <p className="mt-2 font-body text-base text-ink/65">
        {profile
          ? `Stamped for ${profile.name.split(' ')[0]}. Filtered by what matters.`
          : 'Stamped by match. Filtered by what matters.'}
      </p>

      {!profile && (
        <section
          aria-label="Create your profile"
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-signal/40 bg-signal/5 p-5"
        >
          <div>
            <h2 className="font-display text-lg font-semibold">See your personalized matches</h2>
            <p className="mt-1 font-body text-[15px] text-ink/65">
              Build your profile to unlock personalized matches. Browsing works either way.
            </p>
          </div>
          <Link
            to="/start"
            className="inline-flex min-h-[44px] items-center bg-signal px-5 font-body text-[15px] font-semibold text-white hover:bg-ink"
          >
            Create profile
          </Link>
        </section>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr]">
        {/* Mobile: collapsible filters. Desktop: sticky rail. */}
        <details className="group border border-mist lg:hidden">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-2 px-4 font-body text-[15px] font-medium [&::-webkit-details-marker]:hidden">
            <SlidersHorizontal size={17} aria-hidden="true" />
            Filters and search
            <span aria-hidden="true" className="ml-auto font-mono text-xs text-ink/50 group-open:hidden">
              SHOW
            </span>
            <span aria-hidden="true" className="ml-auto hidden font-mono text-xs text-ink/50 group-open:inline">
              HIDE
            </span>
          </summary>
          <div className="border-t border-mist p-4">
            <Filters
              value={filters}
              onChange={setFilters}
              onClear={clearFilters}
              idPrefix="m"
            />
          </div>
        </details>
        <aside aria-label="Search and filters" className="hidden lg:block lg:sticky lg:top-4 lg:self-start">
          <Filters
            value={filters}
            onChange={setFilters}
            onClear={clearFilters}
            idPrefix="d"
          />
        </aside>

        <section aria-label="Internship results">
          <p className="font-mono text-xs text-ink/55" role="status">
            {results.length} OF {scoredInternships.length} · SORTED BY {sortLabel}
          </p>
          {results.length === 0 ? (
            <div className="mt-4 border border-dashed border-ink/25 px-6 py-10 text-center">
              <h2 className="font-display text-lg font-semibold">No internships match these filters.</h2>
              <p className="mx-auto mt-1 max-w-[46ch] font-body text-[15px] text-ink/65">
                Try widening the search or clearing a filter or two.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 inline-flex min-h-[44px] items-center bg-ink px-5 font-body text-[15px] font-medium text-paper hover:bg-signal"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="mt-2">
              {results.map((job) => (
                <InternshipRow key={job.id} job={job} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
