import { Inbox } from 'lucide-react';
import EmptyState from '../components/EmptyState';

const columns = ['Applied', 'Reviewing', 'Interview', 'Offer', 'Rejected'] as const;

// P0 structural tracker — application state lands in P3.
export default function Applications() {
  return (
    <div className="py-10">
      <p className="font-mono text-xs text-pine">TRACKER</p>
      <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Applications</h1>
      <p className="mt-2 font-body text-base text-ink/65">
        Every application, from first click to offer. Nothing gets lost.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3 xl:grid-cols-5">
        {columns.map((status) => (
          <section key={status} aria-label={`${status} applications`} className="border-t-2 border-ink pt-2">
            <h2 className="flex items-center justify-between font-mono text-xs text-ink/60">
              {status.toUpperCase()}
              <span className="bg-mist px-2 py-0.5 font-mono text-xs">0</span>
            </h2>
            <div className="mt-3">
              <EmptyState
                title="Nothing here yet"
                body={`Internships you move to ${status.toLowerCase()} will land here.`}
                icon={<Inbox size={18} aria-hidden="true" />}
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
