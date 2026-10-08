import { ArrowRight } from 'lucide-react';

const skillOptions = ['Java', 'Python', 'SQL', 'React', 'TypeScript', 'Git', 'Excel', 'Figma'];
const interestOptions = ['Frontend', 'Backend', 'Data', 'Design', 'Marketing', 'Product'];

// P0 structural onboarding — persistence lands in P1/P2.
export default function Onboarding() {
  return (
    <div className="max-w-2xl py-10">
      <p className="font-mono text-xs text-pine">STEP 1 OF 1 · TAKES 2 MINUTES</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Create your profile</h1>
      <p className="mt-2 font-body text-base text-ink/65">
        This powers every match stamp. You can edit it any time.
      </p>

      <form className="mt-8 space-y-8" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="font-display text-lg font-semibold">Basics</legend>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ob-name" className="mb-1 block font-mono text-xs text-ink/60">Full name</label>
              <input id="ob-name" name="name" type="text" placeholder="Aarav Sharma" autoComplete="name"
                className="min-h-[44px] w-full border border-ink/20 px-3 font-body text-[15px] outline-none placeholder:text-ink/40 focus:border-signal" />
            </div>
            <div>
              <label htmlFor="ob-uni" className="mb-1 block font-mono text-xs text-ink/60">University</label>
              <input id="ob-uni" name="university" type="text" placeholder="Pune Institute of Technology" autoComplete="organization"
                className="min-h-[44px] w-full border border-ink/20 px-3 font-body text-[15px] outline-none placeholder:text-ink/40 focus:border-signal" />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Skills + interests</legend>
          <p className="mt-1 font-body text-sm text-ink/60">Pick everything you can use today — matching counts real overlap.</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Skills">
            {skillOptions.map((skill) => (
              <label key={skill} className="inline-flex min-h-[44px] cursor-pointer items-center border border-ink/20 px-4 font-mono text-sm has-checked:border-signal has-checked:bg-signal/5">
                <input type="checkbox" name="skills" value={skill} className="mr-2 h-4 w-4 accent-[#FF4D00]" />
                {skill}
              </label>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Interests">
            {interestOptions.map((interest) => (
              <label key={interest} className="inline-flex min-h-[44px] cursor-pointer items-center bg-mist px-4 font-body text-sm has-checked:outline has-checked:outline-signal">
                <input type="checkbox" name="interests" value={interest} className="mr-2 h-4 w-4 accent-[#0E5E3A]" />
                {interest}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Location + work mode</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Preferred work mode">
            {['Remote', 'Hybrid', 'Onsite'].map((mode) => (
              <label key={mode} className="inline-flex min-h-[44px] cursor-pointer items-center border border-ink/20 px-4 font-body text-sm has-checked:border-signal">
                <input type="checkbox" name="modes" value={mode} className="mr-2 h-4 w-4 accent-[#FF4D00]" />
                {mode}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Experience</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Experience level">
            {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <label key={level} className="inline-flex min-h-[44px] cursor-pointer items-center border border-ink/20 px-4 font-body text-sm has-checked:border-pine">
                <input type="radio" name="experience" value={level} className="mr-2 h-4 w-4 accent-[#0E5E3A]" />
                {level}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled
          title="Profile saving activates in the next phase"
          className="inline-flex min-h-[48px] cursor-not-allowed items-center gap-2 bg-ink/20 px-6 font-body text-base font-semibold text-white"
        >
          Save and see my matches <ArrowRight size={18} aria-hidden="true" />
        </button>
        <p className="font-mono text-xs text-ink/50">Saving activates in the next phase — structure only for P0.</p>
      </form>
    </div>
  );
}
