import { Link, useParams } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Wallet,
} from 'lucide-react';
import MatchStamp from '../components/MatchStamp';
import EmptyState from '../components/EmptyState';
import { useApp } from '../state/AppContext';
import { useToast } from '../components/Toast';
import { CATEGORY_LABELS } from '../components/Filters';
import { formatDate, formatINR, formatWeeks, matchLabel } from '../lib/format';

const BREAKDOWN_ROWS = [
  { key: 'skill' as const, label: 'Skill match', weight: '50% weight' },
  { key: 'interest' as const, label: 'Interest match', weight: '25% weight' },
  { key: 'experience' as const, label: 'Experience match', weight: '15% weight' },
  { key: 'location' as const, label: 'Location match', weight: '10% weight' },
];

export default function Detail() {
  const { id } = useParams();
  const { profile, scoredInternships, savedIds, toggleSave, applications, apply } = useApp();
  const toast = useToast();
  const scored = scoredInternships.find((item) => item.id === id);

  if (!scored) {
    return (
      <div className="py-10">
        <EmptyState
          title="Internship not found"
          body="This listing does not exist. Head back to Discover to see what is available."
          actionLabel="Back to Discover"
          actionTo="/discover"
        />
      </div>
    );
  }

  const saved = savedIds.includes(scored.id);
  const applied = applications.some((a) => a.internshipId === scored.id);
  const { match } = scored;

  const handleSave = () => {
    toggleSave(scored.id);
    toast(saved ? 'Removed from saved.' : 'Internship saved.');
  };

  const handleApply = () => {
    apply(scored.id);
    toast('Application submitted.');
  };

  return (
    <div className="py-10">
      <Link to="/discover" className="font-body text-sm font-medium text-signal hover:underline">
        ← Back to Discover
      </Link>

      <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_340px]">
        <article>
          <p className="font-mono text-xs text-ink/55">
            {scored.company} · {CATEGORY_LABELS[scored.category] ?? scored.category}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{scored.title}</h1>

          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-body text-[15px] text-ink/70">
            <div className="flex items-center gap-1.5">
              <MapPin size={15} aria-hidden="true" />
              <dt className="sr-only">Location</dt>
              <dd>{scored.location} · {scored.mode}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Wallet size={15} aria-hidden="true" />
              <dt className="sr-only">Stipend</dt>
              <dd className="font-mono">{formatINR(scored.stipendMonthly)}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={15} aria-hidden="true" />
              <dt className="sr-only">Duration</dt>
              <dd>{formatWeeks(scored.durationWeeks)}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <CalendarDays size={15} aria-hidden="true" />
              <dt className="sr-only">Deadline</dt>
              <dd className="font-mono">Apply by {formatDate(scored.deadline)}</dd>
            </div>
          </dl>

          <section aria-labelledby="about-heading" className="mt-8">
            <h2 id="about-heading" className="font-display text-xl font-semibold">
              What you will do
            </h2>
            <p className="mt-2 max-w-[62ch] font-body text-base leading-relaxed text-ink/80">
              {scored.description}
            </p>
            <ul className="mt-4 max-w-[62ch] list-disc space-y-1.5 pl-5 font-body text-[15px] text-ink/75">
              {scored.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="skills-heading" className="mt-8">
            <h2 id="skills-heading" className="font-display text-xl font-semibold">
              Skills needed
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Required skills">
              {scored.skills.map((skill) => (
                <li key={skill} className="bg-mist px-3 py-1.5 font-mono text-sm">
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="perks-heading" className="mt-8">
            <h2 id="perks-heading" className="font-display text-xl font-semibold">
              Perks
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Perks">
              {scored.perks.map((perk) => (
                <li key={perk} className="border border-ink/20 px-3 py-1.5 font-body text-sm">
                  {perk}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="company-heading" className="mt-8 border-t border-mist pt-6">
            <h2 id="company-heading" className="font-display text-xl font-semibold">
              About {scored.company}
            </h2>
            <p className="mt-2 max-w-[62ch] font-body text-[15px] leading-relaxed text-ink/70">
              {scored.companyAbout}
            </p>
            <p className="mt-3 font-mono text-xs text-ink/50">
              DEMO LISTING · FOR PROTOTYPE EVALUATION
            </p>
          </section>
        </article>

        <aside aria-label="Match and application" className="lg:sticky lg:top-4 lg:self-start">
          <div className="border border-mist p-6">
            <div className="flex items-center gap-5">
              <MatchStamp score={match.total} />
              <div>
                <p className="font-display text-lg font-semibold">{matchLabel(match.total)}</p>
                <p className="font-body text-sm text-ink/65">
                  {profile
                    ? 'Transparent score from your profile.'
                    : 'Sample score — your profile will personalize it.'}
                </p>
              </div>
            </div>

            {profile ? (
              <>
                <section aria-labelledby="breakdown-heading" className="mt-6">
                  <h2 id="breakdown-heading" className="font-mono text-xs text-ink/55">
                    WHY THIS SCORE
                  </h2>
                  <ul className="mt-3 space-y-3">
                    {BREAKDOWN_ROWS.map((row) => {
                      const value = match.breakdown[row.key];
                      const pct = Math.round(value * 100);
                      return (
                        <li key={row.key}>
                          <div className="flex items-baseline justify-between gap-2 font-body text-sm">
                            <span>
                              {row.label}{' '}
                              <span className="font-mono text-xs text-ink/50">{row.weight}</span>
                            </span>
                            <span className="font-mono text-sm font-medium tabular-nums">
                              {pct}%
                            </span>
                          </div>
                          <div
                            className="mt-1 h-1.5 w-full bg-mist"
                            role="img"
                            aria-label={`${row.label}: ${pct} percent`}
                          >
                            <div className="h-1.5 bg-ink" style={{ width: `${pct}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                <section aria-labelledby="gaps-heading" className="mt-6">
                  <h2 id="gaps-heading" className="font-mono text-xs text-ink/55">
                    SKILL GAPS
                  </h2>
                  {match.missingSkills.length === 0 ? (
                    <p className="mt-2 font-body text-[15px] text-ink/75">
                      Your current skills cover the requirements.
                    </p>
                  ) : (
                    <>
                      <p className="mt-2 font-body text-[15px] text-ink/75">
                        You could strengthen your application by developing:
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Missing skills">
                        {match.missingSkills.map((skill) => (
                          <li
                            key={skill}
                            className="border border-dashed border-signal/60 px-3 py-1.5 font-mono text-sm text-ink"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>
              </>
            ) : (
              <section aria-label="Create your profile" className="mt-6 bg-mist p-4">
                <p className="font-display text-base font-semibold">
                  Create your profile to see your personalized match.
                </p>
                <Link
                  to="/start"
                  className="mt-3 inline-flex min-h-[44px] items-center bg-signal px-5 font-body text-[15px] font-semibold text-white hover:bg-ink"
                >
                  Create profile
                </Link>
              </section>
            )}

            <div className="mt-6 space-y-2">
              {applied ? (
                <>
                  <p className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 bg-pine font-body text-base font-semibold text-white">
                    <Check size={18} aria-hidden="true" /> Applied
                  </p>
                  <Link
                    to="/applications"
                    className="inline-flex min-h-[44px] w-full items-center justify-center font-body text-[15px] font-medium text-signal hover:underline"
                  >
                    View application
                  </Link>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleApply}
                  className="min-h-[48px] w-full bg-signal font-body text-base font-semibold text-white hover:bg-ink"
                >
                  Apply now
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                aria-pressed={saved}
                aria-label={saved ? `Unsave ${scored.title} at ${scored.company}` : `Save ${scored.title} at ${scored.company}`}
                className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 border font-body text-[15px] font-medium ${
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
                {saved ? 'Saved' : 'Save for later'}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
