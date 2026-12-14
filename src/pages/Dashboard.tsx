import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, Inbox, Plus, X } from 'lucide-react';
import { learningResource } from '../data/learning';
import Stat from '../components/Stat';
import InternshipRow from '../components/InternshipRow';
import ApplicationRow from '../components/ApplicationRow';
import EmptyState from '../components/EmptyState';
import { useApp } from '../state/AppContext';
import { useToast } from '../components/Toast';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const {
    profile,
    saveProfile,
    profileReadiness,
    applications,
    scoredInternships,
    skillGaps,
  } = useApp();
  const toast = useToast();

  if (!profile) {
    return (
      <div className="py-10">
        <EmptyState
          title="Build your profile to unlock your dashboard."
          body="Tell us your skills, interests and preferences, and we will stamp every internship with your personal match score."
          actionLabel="Create my profile"
          actionTo="/start"
          icon={<BookOpen size={18} aria-hidden="true" />}
        />
      </div>
    );
  }

  const firstName = profile.name.split(' ')[0];
  const countBy = (status: string) => applications.filter((a) => a.status === status).length;
  const matchOf = (internshipId: string): number | null =>
    scoredInternships.find((job) => job.id === internshipId)?.match.total ?? null;
  const jobOf = (internshipId: string) =>
    scoredInternships.find((job) => job.id === internshipId);
  const recent = [...applications]
    .sort((a, b) => b.appliedAt.localeCompare(a.appliedAt))
    .slice(0, 3);
  const learning = profile.learningList;

  const toggleLearning = (skill: string) => {
    const exists = learning.includes(skill);
    saveProfile({
      ...profile,
      learningList: exists
        ? learning.filter((item) => item !== skill)
        : [...learning, skill],
    });
    toast(
      exists
        ? `Removed ${skill} from learning list.`
        : `Added ${skill} — learn it free at ${learningResource(skill).source}.`,
    );
  };

  return (
    <div className="py-10">
      <p className="font-mono text-xs text-pine">DASHBOARD</p>
      <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
        {greeting()}, {firstName}
      </h1>
      <p className="mt-2 font-body text-base text-ink/65">
        Your next opportunity is closer than yesterday. Keep the momentum.
      </p>

      <section aria-labelledby="readiness-heading" className="mt-8 border border-mist p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="readiness-heading" className="font-display text-xl font-semibold">
              Profile readiness
            </h2>
            <p className="mt-1 font-body text-sm text-ink/65">
              {profileReadiness.score === 100
                ? 'Your profile is ready for matching.'
                : 'Complete these items to improve your matches.'}
            </p>
          </div>
          <p
            className="font-mono text-4xl font-bold text-pine"
            aria-label={`Profile ${profileReadiness.score} percent complete`}
          >
            {profileReadiness.score}%
          </p>
        </div>
        <div
          className="mt-4 h-2 w-full bg-mist"
          role="progressbar"
          aria-valuenow={profileReadiness.score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Profile readiness"
        >
          <div className="h-2 bg-pine" style={{ width: `${profileReadiness.score}%` }} />
        </div>
        {profileReadiness.missing.length > 0 ? (
          <p className="mt-3 font-body text-sm text-ink/70">
            Missing: {profileReadiness.missing.join(' · ')}
          </p>
        ) : null}
        <Link
          to="/start"
          className="mt-3 inline-block font-body text-[15px] font-medium text-signal hover:underline"
        >
          Edit profile →
        </Link>
      </section>

      <section aria-labelledby="stats-heading" className="mt-8">
        <h2 id="stats-heading" className="sr-only">
          Application statistics
        </h2>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          <Stat value={String(applications.length)} label="Total applications" />
          <Stat value={String(countBy('reviewing'))} label="Reviewing" />
          <Stat value={String(countBy('interview'))} label="Interviews" />
          <Stat value={String(countBy('offer'))} label="Offers" />
        </div>
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <section aria-labelledby="rec-heading">
          <div className="flex items-end justify-between gap-4">
            <h2 id="rec-heading" className="font-display text-xl font-semibold">
              Your top matches
            </h2>
            <Link
              to="/discover"
              className="inline-flex min-h-[44px] items-center font-body text-[15px] font-medium text-signal hover:underline"
            >
              See all
            </Link>
          </div>
          <ul className="mt-2">
            {scoredInternships.slice(0, 4).map((job) => (
              <InternshipRow key={job.id} job={job} />
            ))}
          </ul>
        </section>

        <div className="space-y-10">
          <section aria-labelledby="gap-heading">
            <h2 id="gap-heading" className="font-display text-xl font-semibold">
              Skill gaps to close
            </h2>
            {skillGaps.length === 0 ? (
              <p className="mt-3 border border-dashed border-ink/25 p-4 font-body text-[15px] text-ink/70">
                Your current skills cover the requirements of your strongest matches.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {skillGaps.map((gap) => {
                  const added = learning.includes(gap.skill);
                  return (
                    <li
                      key={gap.skill}
                      className="flex items-center justify-between gap-3 border border-mist px-4 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm font-medium">{gap.skill}</p>
                        <p className="font-mono text-xs text-ink/55">
                          Required by {gap.count} of your top 5
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLearning(gap.skill)}
                        aria-pressed={added}
                        aria-label={added ? `Remove ${gap.skill} from learning list` : `Add ${gap.skill} to learning list`}
                        className={`inline-flex min-h-[44px] shrink-0 items-center gap-1 px-3 font-body text-sm font-medium ${
                          added
                            ? 'bg-pine text-white'
                            : 'border border-ink/20 hover:border-signal hover:text-signal'
                        }`}
                      >
                        {added ? (
                          <>Added</>
                        ) : (
                          <>
                            <Plus size={15} aria-hidden="true" /> Learn
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {learning.length > 0 && (
              <div className="mt-4">
                <h3 className="font-mono text-xs text-ink/55">YOUR LEARNING LIST</h3>
                <ul className="mt-2 space-y-2" aria-label="Learning list">
                  {learning.map((skill) => {
                    const resource = learningResource(skill);
                    return (
                      <li
                        key={skill}
                        className="flex min-h-[44px] items-center justify-between gap-2 border border-mist px-3 py-1.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs font-medium">{skill}</p>
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Learn ${skill} free at ${resource.source} (opens in a new tab)`}
                            className="inline-flex items-center gap-1 font-body text-xs font-medium text-signal hover:underline"
                          >
                            {resource.source} <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleLearning(skill)}
                          aria-label={`Remove ${skill} from learning list`}
                          className="inline-flex min-h-[32px] min-w-[32px] shrink-0 items-center justify-center hover:text-signal"
                        >
                          <X size={14} aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </section>

          <section aria-labelledby="recent-heading">
            <div className="flex items-end justify-between gap-4">
              <h2 id="recent-heading" className="font-display text-xl font-semibold">
                Recent applications
              </h2>
              <Link
                to="/applications"
                className="inline-flex min-h-[44px] items-center gap-1 font-body text-[15px] font-medium text-signal hover:underline"
              >
                View all <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            {recent.length === 0 ? (
              <div className="mt-3 border border-dashed border-ink/25 p-4 text-center">
                <Inbox size={18} aria-hidden="true" className="mx-auto text-ink/50" />
                <p className="mt-2 font-body text-[15px] text-ink/70">
                  No applications yet. Your stamped shortlist is waiting.
                </p>
                <Link
                  to="/discover"
                  className="mt-3 inline-flex min-h-[44px] items-center bg-ink px-5 font-body text-[15px] font-medium text-paper hover:bg-signal"
                >
                  Explore internships
                </Link>
              </div>
            ) : (
              <ul className="mt-2">
                {recent.map((application) => (
                  <ApplicationRow
                    key={application.id}
                    application={application}
                    job={jobOf(application.internshipId)}
                    matchTotal={matchOf(application.internshipId)}
                    variant="compact"
                  />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
