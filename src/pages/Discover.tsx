import Filters from '../components/Filters';
import InternshipRow from '../components/InternshipRow';
import { previewInternships } from '../data/seed';

// P0 structural Discover — search/filter logic lands in P2.
export default function Discover() {
  return (
    <div className="py-10">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Discover internships</h1>
      <p className="mt-2 font-body text-base text-ink/65">
        Stamped by match. Filtered by what matters.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside aria-label="Search and filters" className="lg:sticky lg:top-4 lg:self-start">
          <Filters />
        </aside>
        <section aria-label="Internship results">
          <p className="font-mono text-xs text-ink/55" role="status">
            {previewInternships.length} PREVIEW LISTINGS · SORTED BY MATCH
          </p>
          <ul className="mt-2">
            {previewInternships.map((internship) => (
              <InternshipRow key={internship.id} internship={internship} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
