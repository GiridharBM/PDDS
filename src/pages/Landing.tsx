import { Link } from 'react-router-dom';
import { ArrowRight, Route, Stamp, Target } from 'lucide-react';
import MatchStamp from '../components/MatchStamp';
import InternshipRow from '../components/InternshipRow';
import { useApp } from '../state/AppContext';

const steps = [
  {
    icon: <Target size={18} aria-hidden="true" />,
    title: 'Tell us your skills',
    body: 'Two minutes: skills, interests, preferred mode and experience level.',
  },
  {
    icon: <Stamp size={18} aria-hidden="true" />,
    title: 'See your match stamp',
    body: 'Every internship gets a transparent 0–100 score from your actual profile.',
  },
  {
    icon: <Route size={18} aria-hidden="true" />,
    title: 'Apply and track',
    body: 'Apply in one click, follow Applied to Offer, and close skill gaps.',
  },
];

export default function Landing() {
  const { profile, scoredInternships } = useApp();
  const preview = scoredInternships.slice(0, 3);
  return (
    <div>
      {/* Hero — one orchestrated trajectory line, no gradients */}
      <section aria-labelledby="hero-heading" className="border-b border-mist py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-mono text-xs text-pine">Built for students · No fake listings</p>
            <h1 id="hero-heading" className="mt-3 font-display text-4xl font-bold sm:text-6xl">
              Stop scrolling.
              <br />
              Start matching.
            </h1>
            <p className="mt-4 max-w-[52ch] font-body text-lg text-ink/70">
              InternConnect reads your skills, interests and preferences, then stamps
              every internship with an honest match score — so you apply where you
              can actually win.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={profile ? '/discover' : '/start'}
                className="inline-flex min-h-[48px] items-center gap-2 bg-signal px-6 font-body text-base font-semibold text-white hover:bg-ink"
              >
                Find my match <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/discover"
                className="inline-flex min-h-[48px] items-center border border-ink/25 px-6 font-body text-base font-medium hover:border-ink"
              >
                Browse internships
              </Link>
            </div>
            <svg
              className="mt-8 h-10 w-full max-w-md"
              viewBox="0 0 320 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 34 C 80 34, 110 8, 170 12 S 270 30, 316 8"
                stroke="#FF4D00"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="320"
                style={{ animation: 'trajectory-draw 1.4s ease-out both' }}
              />
              <circle cx="316" cy="8" r="4" fill="#0E5E3A" />
            </svg>
          </div>

          <div className="border border-mist p-6" aria-label="Match stamp example">
            <div className="flex items-center gap-5">
              <MatchStamp score={92} />
              <div>
                <p className="font-mono text-xs text-ink/55">YOUR STAMP MEANS</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  92 — apply with confidence
                </p>
                <p className="mt-1 font-body text-sm text-ink/65">
                  Computed from skills, interests, experience and location. Always shown with its reasons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live preview rows */}
      <section aria-labelledby="preview-heading" className="py-10">
        <div className="flex items-end justify-between gap-4">
          <h2 id="preview-heading" className="font-display text-2xl font-bold">
            Today&apos;s departures
          </h2>
          <Link to="/discover" className="font-body text-[15px] font-medium text-signal hover:underline">
            See all
          </Link>
        </div>
        <ul className="mt-2">
          {preview.map((job) => (
            <InternshipRow key={job.id} job={job} />
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="border-t border-mist py-10">
        <h2 id="how-heading" className="font-display text-2xl font-bold">
          How it works
        </h2>
        <ol className="mt-6 grid gap-px border border-mist bg-mist sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-paper p-6">
              <p className="flex items-center gap-2 font-mono text-xs text-signal">
                <span aria-hidden="true">{step.icon}</span> STEP {i + 1}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 font-body text-[15px] text-ink/65">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
