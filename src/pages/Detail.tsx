import { Link, useParams } from 'react-router-dom';
import { Bookmark, MapPin, Wallet, Clock, CalendarDays } from 'lucide-react';
import MatchStamp from '../components/MatchStamp';
import { previewInternships } from '../data/seed';
import { previewScore } from '../lib/match';
import EmptyState from '../components/EmptyState';

// P0 structural Detail — real matching/gaps/apply land in P2.
export default function Detail() {
  const { id } = useParams();
  const internship = previewInternships.find((item) => item.id === id);

  if (!internship) {
    return (
      <div className="py-10">
        <EmptyState
          title="Internship not found"
          body="This preview listing does not exist. Head back to Discover to see what is available."
          actionLabel="Back to Discover"
          actionTo="/discover"
        />
      </div>
    );
  }

  const score = previewScore(internship.id);

  return (
    <div className="py-10">
      <Link to="/discover" className="font-body text-sm font-medium text-signal hover:underline">
        ← Back to Discover
      </Link>

      <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_340px]">
        <article>
          <p className="font-mono text-xs text-ink/55">{internship.company} · {internship.category}</p>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{internship.title}</h1>

          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-body text-[15px] text-ink/70">
            <div className="flex items-center gap-1.5"><MapPin size={15} aria-hidden="true" /><dt className="sr-only">Location</dt><dd>{internship.location} · {internship.mode}</dd></div>
            <div className="flex items-center gap-1.5"><Wallet size={15} aria-hidden="true" /><dt className="sr-only">Stipend</dt><dd className="font-mono">₹{internship.stipendMonthly.toLocaleString('en-IN')}/mo</dd></div>
            <div className="flex items-center gap-1.5"><Clock size={15} aria-hidden="true" /><dt className="sr-only">Duration</dt><dd>12 weeks</dd></div>
            <div className="flex items-center gap-1.5"><CalendarDays size={15} aria-hidden="true" /><dt className="sr-only">Deadline</dt><dd className="font-mono">15 Dec 2026</dd></div>
          </dl>

          <section aria-labelledby="about-heading" className="mt-8">
            <h2 id="about-heading" className="font-display text-xl font-semibold">What you will do</h2>
            <p className="mt-2 max-w-[62ch] font-body text-base leading-relaxed text-ink/75">
              Full role description, responsibilities and company background land with
              the P1 seed. This region holds the editorial JD layout.
            </p>
          </section>

          <section aria-labelledby="skills-heading" className="mt-8">
            <h2 id="skills-heading" className="font-display text-xl font-semibold">Skills needed</h2>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Required skills">
              {internship.skills.map((skill) => (
                <li key={skill} className="bg-mist px-3 py-1.5 font-mono text-sm">{skill}</li>
              ))}
            </ul>
          </section>
        </article>

        <aside aria-label="Match and application" className="lg:sticky lg:top-4 lg:self-start">
          <div className="border border-mist p-6">
            <div className="flex items-center gap-5">
              <MatchStamp score={score} />
              <div>
                <p className="font-display text-lg font-semibold">Your match</p>
                <p className="font-body text-sm text-ink/65">Transparent score from your profile.</p>
              </div>
            </div>

            <section aria-labelledby="breakdown-heading" className="mt-6">
              <h2 id="breakdown-heading" className="font-mono text-xs text-ink/55">MATCH BREAKDOWN</h2>
              <ul className="mt-2 space-y-2 font-body text-sm text-ink/70">
                <li className="flex justify-between"><span>Skills · 50%</span><span className="font-mono">—</span></li>
                <li className="flex justify-between"><span>Interests · 25%</span><span className="font-mono">—</span></li>
                <li className="flex justify-between"><span>Experience · 15%</span><span className="font-mono">—</span></li>
                <li className="flex justify-between"><span>Location · 10%</span><span className="font-mono">—</span></li>
              </ul>
              <p className="mt-2 font-mono text-xs text-ink/50">Live breakdown activates with the P1 algorithm.</p>
            </section>

            <div className="mt-6 space-y-2">
              <button
                type="button"
                disabled
                title="Applying activates in the next phase"
                className="min-h-[48px] w-full cursor-not-allowed bg-ink/20 font-body text-base font-semibold text-white"
              >
                Apply now
              </button>
              <button
                type="button"
                disabled
                title="Saving activates in the next phase"
                className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 border border-ink/15 font-body text-[15px] font-medium text-ink/50"
              >
                <Bookmark size={16} aria-hidden="true" /> Save for later
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
