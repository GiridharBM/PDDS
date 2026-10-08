import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useApp } from '../state/AppContext';
import { useToast } from '../components/Toast';
import { normalizeSkill } from '../lib/match';
import type { ExperienceLevel, StudentProfile, WorkMode } from '../types';

const SKILL_OPTIONS = [
  'Java', 'Python', 'JavaScript', 'TypeScript', 'React', 'Node.js',
  'SQL', 'Git', 'C++', 'C', 'Machine Learning', 'Artificial Intelligence',
  'Data Analysis', 'Figma', 'UI/UX', 'AWS', 'Docker', 'Spring Boot',
  'Cybersecurity',
];

const INTEREST_OPTIONS = [
  'Software Engineering', 'Frontend', 'Backend', 'Data Analytics', 'AI/ML',
  'Cybersecurity', 'Cloud/DevOps', 'Product', 'UI/UX',
];

const MODE_OPTIONS: { label: string; value: WorkMode }[] = [
  { label: 'Remote', value: 'remote' },
  { label: 'Hybrid', value: 'hybrid' },
  { label: 'Onsite', value: 'onsite' },
];

const LOCATION_OPTIONS = [
  'Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai', 'Delhi NCR', 'Remote',
];

const EXPERIENCE_OPTIONS: { label: string; value: ExperienceLevel }[] = [
  { label: 'Beginner', value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' },
  { label: 'Advanced', value: 'advanced' },
];

function toggle(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
}

function dedupeSkills(skills: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of skills) {
    const skill = raw.trim();
    const key = normalizeSkill(skill);
    if (!skill || seen.has(key)) continue;
    seen.add(key);
    out.push(skill);
  }
  return out;
}

interface ChipProps {
  selected: boolean;
  onToggle: () => void;
  label: string;
}

// Toggle chip — a real button with aria-pressed, keyboard operable.
function Chip({ selected, onToggle, label }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`inline-flex min-h-[44px] cursor-pointer items-center px-4 font-mono text-sm transition-colors ${
        selected
          ? 'bg-ink text-paper'
          : 'border border-ink/20 text-ink hover:border-ink'
      }`}
    >
      {label}
    </button>
  );
}

const inputClass =
  'min-h-[44px] w-full border border-ink/20 px-3 font-body text-[15px] outline-none placeholder:text-ink/40 focus:border-signal';

export default function Onboarding() {
  const { profile, saveProfile } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const summaryRef = useRef<HTMLDivElement>(null);
  const isEditing = profile !== null;

  const [name, setName] = useState(profile?.name ?? '');
  const [university, setUniversity] = useState(profile?.university ?? '');
  const [gradYear, setGradYear] = useState(profile ? String(profile.gradYear) : '');
  const [skills, setSkills] = useState<string[]>(profile?.skills ?? []);
  const [customSkill, setCustomSkill] = useState('');
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [modes, setModes] = useState<WorkMode[]>(profile?.preferredModes ?? []);
  const [locations, setLocations] = useState<string[]>(profile?.preferredLocations ?? []);
  const [experience, setExperience] = useState<ExperienceLevel | ''>(
    profile?.experienceLevel ?? '',
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addCustomSkill = () => {
    const next = dedupeSkills([...skills, customSkill]);
    if (next.length === skills.length) return; // empty or duplicate
    setSkills(next);
    setCustomSkill('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim() === '') nextErrors.name = 'Enter your name.';
    if (university.trim() === '') nextErrors.university = 'Enter your university.';
    const year = Number(gradYear);
    if (!/^\d{4}$/.test(gradYear.trim()) || year < 2024 || year > 2032) {
      nextErrors.gradYear = 'Enter a 4-digit graduation year between 2024 and 2032.';
    }
    if (skills.length === 0) nextErrors.skills = 'Pick at least one skill.';
    if (interests.length === 0) nextErrors.interests = 'Pick at least one interest.';
    if (modes.length === 0) nextErrors.modes = 'Pick at least one work mode.';
    if (locations.length === 0) nextErrors.locations = 'Pick at least one location.';
    if (experience === '') nextErrors.experience = 'Choose your experience level.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      summaryRef.current?.focus();
      return;
    }

    const next: StudentProfile = {
      id: profile?.id ?? `stu-${Date.now()}`,
      name: name.trim(),
      university: university.trim(),
      gradYear: Number(gradYear),
      skills: dedupeSkills(skills),
      interests,
      preferredModes: modes,
      preferredLocations: locations,
      experienceLevel: experience as ExperienceLevel,
      learningList: profile?.learningList ?? [],
    };
    saveProfile(next);
    toast(isEditing ? 'Profile updated.' : 'Profile saved — here are your matches.');
    navigate('/discover');
  };

  const errorIds = Object.keys(errors);
  const fieldError = (id: string, key: string) =>
    errors[key] ? (
      <p id={id} role="alert" className="mt-1 font-body text-sm text-signal">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="max-w-2xl py-10">
      <p className="font-mono text-xs text-pine">
        {isEditing ? 'PROFILE · EDIT MODE' : 'STEP 1 OF 1 · TAKES 2 MINUTES'}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
        {isEditing ? 'Edit your profile' : 'Create your profile'}
      </h1>
      <p className="mt-2 font-body text-base text-ink/65">
        This powers every match stamp. You can edit it any time.
      </p>

      {errorIds.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-label="Form errors"
          className="mt-6 border border-signal p-4 outline-none"
        >
          <p className="font-display text-base font-semibold">
            {errorIds.length} thing{errorIds.length > 1 ? 's need' : ' needs'} your attention
          </p>
          <ul className="mt-1 list-disc pl-5 font-body text-[15px]">
            {errorIds.map((key) => (
              <li key={key}>{errors[key]}</li>
            ))}
          </ul>
        </div>
      )}

      <form className="mt-8 space-y-8" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend className="font-display text-lg font-semibold">Basics</legend>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ob-name" className="mb-1 block font-mono text-xs text-ink/60">
                Full name
              </label>
              <input
                id="ob-name"
                type="text"
                placeholder="Aarav Sharma"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'ob-name-error' : undefined}
                className={inputClass}
              />
              {fieldError('ob-name-error', 'name')}
            </div>
            <div>
              <label htmlFor="ob-uni" className="mb-1 block font-mono text-xs text-ink/60">
                University
              </label>
              <input
                id="ob-uni"
                type="text"
                placeholder="Pune Institute of Technology"
                autoComplete="organization"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                aria-invalid={Boolean(errors.university)}
                aria-describedby={errors.university ? 'ob-uni-error' : undefined}
                className={inputClass}
              />
              {fieldError('ob-uni-error', 'university')}
            </div>
            <div>
              <label htmlFor="ob-year" className="mb-1 block font-mono text-xs text-ink/60">
                Graduation year
              </label>
              <input
                id="ob-year"
                type="text"
                inputMode="numeric"
                placeholder="2027"
                value={gradYear}
                onChange={(e) => setGradYear(e.target.value)}
                aria-invalid={Boolean(errors.gradYear)}
                aria-describedby={errors.gradYear ? 'ob-year-error' : undefined}
                className={inputClass}
              />
              {fieldError('ob-year-error', 'gradYear')}
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Skills</legend>
          <p className="mt-1 font-body text-sm text-ink/60">
            Pick everything you can use today — matching counts real overlap.
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Skills">
            {SKILL_OPTIONS.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                selected={skills.includes(skill)}
                onToggle={() => setSkills(toggle(skills, skill))}
              />
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <label htmlFor="ob-custom-skill" className="sr-only">
              Add a custom skill
            </label>
            <input
              id="ob-custom-skill"
              type="text"
              placeholder="Add your own skill, e.g. Rust"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomSkill();
                }
              }}
              className={inputClass}
            />
            <button
              type="button"
              onClick={addCustomSkill}
              aria-label="Add custom skill"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-ink/20 hover:border-signal hover:text-signal"
            >
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>
          {skills.length > 0 && (
            <p className="mt-2 font-mono text-xs text-ink/55" aria-live="polite">
              {skills.length} SELECTED: {skills.join(', ')}
            </p>
          )}
          {fieldError('ob-skills-error', 'skills')}
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Interests</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Interests">
            {INTEREST_OPTIONS.map((interest) => (
              <Chip
                key={interest}
                label={interest}
                selected={interests.includes(interest)}
                onToggle={() => setInterests(toggle(interests, interest))}
              />
            ))}
          </div>
          {fieldError('ob-interests-error', 'interests')}
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Work mode</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Preferred work mode">
            {MODE_OPTIONS.map((mode) => (
              <Chip
                key={mode.value}
                label={mode.label}
                selected={modes.includes(mode.value)}
                onToggle={() => setModes(toggle(modes as string[], mode.value) as WorkMode[])}
              />
            ))}
          </div>
          {fieldError('ob-modes-error', 'modes')}
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Locations</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Preferred locations">
            {LOCATION_OPTIONS.map((loc) => (
              <Chip
                key={loc}
                label={loc}
                selected={locations.includes(loc)}
                onToggle={() => setLocations(toggle(locations, loc))}
              />
            ))}
          </div>
          {fieldError('ob-locations-error', 'locations')}
        </fieldset>

        <fieldset>
          <legend className="font-display text-lg font-semibold">Experience</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Experience level">
            {EXPERIENCE_OPTIONS.map((level) => (
              <button
                key={level.value}
                type="button"
                role="radio"
                aria-checked={experience === level.value}
                onClick={() => setExperience(level.value)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center px-4 font-body text-[15px] transition-colors ${
                  experience === level.value
                    ? 'bg-pine text-white'
                    : 'border border-ink/20 hover:border-ink'
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
          {fieldError('ob-experience-error', 'experience')}
        </fieldset>

        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center gap-2 bg-signal px-6 font-body text-base font-semibold text-white hover:bg-ink"
        >
          {isEditing ? 'Save changes' : 'Save and see my matches'}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
