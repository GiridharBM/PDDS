import { Link } from 'react-router-dom';
import Stat from '../components/Stat';
import InternshipRow from '../components/InternshipRow';
import { useApp } from '../state/AppContext';

// P0 structural Dashboard — real stats/readiness/gaps land in P3.
// (P2: rows render live data for compile compatibility; no new functionality.)
export default function Dashboard() {
  const { scoredInternships } = useApp();
  return (
    <div className="py-10">
      <p className="font-mono text-xs text-pine">DASHBOARD</p>
      <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Good evening, Aarav</h1>
      <p className="mt-2 font-body text-base text-ink/65">Your momentum at a glance.</p>

      <section aria-labelledby="readiness-heading" className="mt-8 border border-mist p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="readiness-heading" className="font-display text-xl font-semibold">Profile readiness</h2>
            <p className="mt-1 font-body text-sm text-ink/65">Complete your profile to unlock honest match scores.</p>
          </div>
          <p className="font-mono text-4xl font-bold text-pine" aria-label="Profile 40 percent complete">40%</p>
        </div>
        <div className="mt-4 h-2 w-full bg-mist" role="progressbar" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} aria-label="Profile readiness">
          <div className="h-2 bg-pine" style={{ width: '40%' }} />
        </div>
        <Link to="/start" className="mt-3 inline-block font-body text-[15px] font-medium text-signal hover:underline">
          Finish your profile →
        </Link>
      </section>

      <section aria-labelledby="stats-heading" className="mt-8">
        <h2 id="stats-heading" className="sr-only">Statistics</h2>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          <Stat value="0" label="Applications sent" />
          <Stat value="0" label="Saved internships" />
          <Stat value="92" label="Best match score" />
          <Stat value="2" label="Skills to close" />
        </div>
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="rec-heading">
          <h2 id="rec-heading" className="font-display text-xl font-semibold">Recommended for you</h2>
          <ul className="mt-2">
            {scoredInternships.slice(0, 2).map((job) => (
              <InternshipRow key={job.id} job={job} />
            ))}
          </ul>
        </section>
        <section aria-labelledby="gap-heading">
          <h2 id="gap-heading" className="font-display text-xl font-semibold">Skill gaps to close</h2>
          <ul className="mt-4 space-y-2">
            {['React — wanted by 6 of your top matches', 'SQL — wanted by 4 of your top matches'].map((gap) => (
              <li key={gap} className="flex items-center justify-between gap-3 border border-mist px-4 py-3">
                <span className="font-body text-[15px]">{gap}</span>
                <span className="font-mono text-xs text-ink/50">P3</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-xs text-ink/50">Live gap analysis activates in the next phase.</p>
        </section>
      </div>
    </div>
  );
}
