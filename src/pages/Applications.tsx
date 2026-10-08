import { Link } from 'react-router-dom';
import { Inbox } from 'lucide-react';
import ApplicationRow from '../components/ApplicationRow';
import EmptyState from '../components/EmptyState';
import { useApp } from '../state/AppContext';
import { STATUS_ORDER, statusLabel } from '../lib/format';

export default function Applications() {
  const { applications, scoredInternships } = useApp();

  const matchOf = (internshipId: string): number | null =>
    scoredInternships.find((job) => job.id === internshipId)?.match.total ?? null;
  const jobOf = (internshipId: string) =>
    scoredInternships.find((job) => job.id === internshipId);

  const byStatus = (status: string) =>
    [...applications]
      .filter((a) => a.status === status)
      .sort((a, b) => b.appliedAt.localeCompare(a.appliedAt));

  if (applications.length === 0) {
    return (
      <div className="py-10">
        <p className="font-mono text-xs text-pine">TRACKER</p>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Applications</h1>
        <div className="mt-6">
          <EmptyState
            title="You haven't applied to any internships yet."
            body="Every application lands here, from first click to offer. Start with your strongest matches."
            actionLabel="Explore internships"
            actionTo="/discover"
            icon={<Inbox size={18} aria-hidden="true" />}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="py-10">
      <p className="font-mono text-xs text-pine">TRACKER</p>
      <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Applications</h1>
      <p className="mt-2 font-body text-base text-ink/65" role="status">
        {applications.length} application{applications.length === 1 ? '' : 's'} · from
        first click to offer. Nothing gets lost.
      </p>

      <div className="mt-8 space-y-10">
        {STATUS_ORDER.map((status) => {
          const group = byStatus(status);
          if (group.length === 0) return null;
          return (
            <section key={status} aria-label={`${statusLabel(status)} applications`}>
              <h2 className="flex items-center justify-between border-t-2 border-ink pt-2 font-mono text-xs text-ink/60">
                {statusLabel(status).toUpperCase()}
                <span className="bg-mist px-2 py-0.5 font-mono text-xs tabular-nums">
                  {group.length}
                </span>
              </h2>
              <ul className="mt-2">
                {group.map((application) => (
                  <ApplicationRow
                    key={application.id}
                    application={application}
                    job={jobOf(application.internshipId)}
                    matchTotal={matchOf(application.internshipId)}
                    variant="full"
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <p className="mt-10 font-body text-[15px] text-ink/60">
        Looking for more?{' '}
        <Link to="/discover" className="font-medium text-signal hover:underline">
          Explore internships
        </Link>
      </p>
    </div>
  );
}
