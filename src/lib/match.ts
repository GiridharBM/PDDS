import { internships } from '../data/seed';
import type {
  ExperienceLevel,
  Internship,
  MatchResult,
  ProfileReadiness,
  SkillGap,
  StudentProfile,
} from '../types';

/**
 * Deterministic matching engine (no AI, no network).
 *
 *   total = 50·skill + 25·interest + 15·experience + 10·location  → 0–100
 *
 * - skill:      normalized overlap |student ∩ job| / |job|
 * - interest:   1.0 direct category hit, 0.3 related category, else 0
 * - experience: exact 1.0, one level apart 0.6, two levels 0.2
 * - location:   mode hit 0.6 + location hit 0.4; mode miss + location hit 0.4; else 0.1
 *
 * Null profile (visitor browsing before onboarding) returns a neutral 50
 * with every breakdown at 0.5 — "no signal yet", never a fake precision score.
 */

// --- Normalization (centralized) -------------------------------------------

const SKILL_ALIASES: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  reactjs: 'react',
  'react.js': 'react',
  node: 'node.js',
  nodejs: 'node.js',
  'node js': 'node.js',
  ml: 'machine learning',
  ai: 'artificial intelligence',
  py: 'python',
  k8s: 'kubernetes',
  postgres: 'postgresql',
  postgresql: 'postgresql',
  mongo: 'mongodb',
};

export function normalizeSkill(raw: string): string {
  const key = raw.toLowerCase().trim().replace(/\s+/g, ' ');
  return SKILL_ALIASES[key] ?? key;
}

function normalizeToken(raw: string): string {
  return raw.toLowerCase().trim();
}

// --- Interest / category mapping (explicit, no fuzzy similarity) ------------

const INTEREST_TO_CATEGORY: Record<string, string> = {
  frontend: 'frontend',
  backend: 'backend',
  data: 'data',
  'data analytics': 'data',
  'data science': 'data',
  'ai/ml': 'ai-ml',
  'ai-ml': 'ai-ml',
  ml: 'ai-ml',
  ai: 'ai-ml',
  product: 'product',
  'product management': 'product',
  design: 'design',
  'ui/ux': 'design',
  'uiux': 'design',
  cybersecurity: 'cybersecurity',
  security: 'cybersecurity',
  cloud: 'devops',
  devops: 'devops',
  software: 'software',
  'software engineering': 'software',
  sde: 'software',
  'full-stack': 'software',
  fullstack: 'software',
  mobile: 'software',
  marketing: 'marketing',
};

const RELATED_CATEGORIES: Record<string, string[]> = {
  frontend: ['design', 'software'],
  backend: ['software', 'devops', 'data'],
  software: ['frontend', 'backend'],
  data: ['ai-ml', 'backend', 'product'],
  'ai-ml': ['data', 'software'],
  design: ['frontend', 'product'],
  product: ['design', 'data', 'software', 'marketing'],
  marketing: ['product'],
  devops: ['backend', 'software', 'cybersecurity'],
  cybersecurity: ['devops', 'backend'],
};

function canonicalCategory(raw: string): string {
  const key = normalizeToken(raw);
  if (INTEREST_TO_CATEGORY[key]) return INTEREST_TO_CATEGORY[key];
  return key.replace(/[^a-z0-9]/g, '');
}

// --- Experience --------------------------------------------------------------

const LEVEL_ORDER: ExperienceLevel[] = ['beginner', 'intermediate', 'advanced'];

function experienceScore(student: ExperienceLevel, required: ExperienceLevel): number {
  const diff = Math.abs(LEVEL_ORDER.indexOf(student) - LEVEL_ORDER.indexOf(required));
  if (diff === 0) return 1.0;
  if (diff === 1) return 0.6;
  return 0.2;
}

// --- Main scorer (pure) -------------------------------------------------------

export function scoreMatch(
  profile: StudentProfile | null,
  internship: Internship,
): MatchResult {
  if (!profile) {
    return {
      total: 50,
      breakdown: { skill: 0.5, interest: 0.5, experience: 0.5, location: 0.5 },
      missingSkills: [...internship.skills],
    };
  }

  // Skill: normalized overlap over required skills.
  const have = new Set(profile.skills.map(normalizeSkill));
  const required = internship.skills.map((s) => ({ raw: s, norm: normalizeSkill(s) }));
  const hits = required.filter((r) => have.has(r.norm)).length;
  const skill = required.length === 0 ? 1 : hits / required.length;

  // Interest: direct hit 1.0, related 0.3, else 0.
  const jobCat = canonicalCategory(internship.category);
  const interests = profile.interests.map(canonicalCategory);
  const interest = interests.includes(jobCat)
    ? 1.0
    : interests.some((i) => (RELATED_CATEGORIES[i] ?? []).includes(jobCat))
      ? 0.3
      : 0;

  // Experience: distance on the beginner→advanced ladder.
  const experience = experienceScore(profile.experienceLevel, internship.experienceRequired);

  // Location: mode hit 0.6, plus 0.4 for a location hit (or remote-preferred remote).
  const modes = profile.preferredModes.map(normalizeToken);
  const places = profile.preferredLocations.map(normalizeToken);
  const modeHit = modes.includes(normalizeToken(internship.mode));
  const placeHit =
    places.includes(normalizeToken(internship.location)) ||
    (normalizeToken(internship.mode) === 'remote' && modes.includes('remote')) ||
    (normalizeToken(internship.location) === 'remote' && modes.includes('remote'));
  const location = modeHit && placeHit ? 1.0 : modeHit ? 0.6 : placeHit ? 0.4 : 0.1;

  const total = Math.max(
    0,
    Math.min(100, Math.round(50 * skill + 25 * interest + 15 * experience + 10 * location)),
  );

  return {
    total,
    breakdown: { skill, interest, experience, location },
    missingSkills: required.filter((r) => !have.has(r.norm)).map((r) => r.raw),
  };
}

// P0-era helper: now derived from the real engine with a null profile,
// so structural UI never shows a hardcoded number.
export function previewScore(id: string): number {
  const found = internships.find((item) => item.id === id);
  if (!found) return 50;
  return scoreMatch(null, found).total;
}

// --- Profile readiness (reusable, never hardcoded) -----------------------------

export function getProfileReadiness(profile: StudentProfile | null): ProfileReadiness {
  if (!profile) {
    return {
      score: 0,
      missing: [
        'name',
        'university',
        'graduation year',
        'skills',
        'interests',
        'location or work mode',
        'experience level',
      ],
    };
  }
  const checks: [boolean, string][] = [
    [profile.name.trim().length > 0, 'name'],
    [profile.university.trim().length > 0, 'university'],
    [Number.isFinite(profile.gradYear) && profile.gradYear > 0, 'graduation year'],
    [profile.skills.length > 0, 'skills'],
    [profile.interests.length > 0, 'interests'],
    [
      profile.preferredModes.length > 0 || profile.preferredLocations.length > 0,
      'location or work mode',
    ],
    [LEVEL_ORDER.includes(profile.experienceLevel), 'experience level'],
  ];
  const missing = checks.filter(([done]) => !done).map(([, label]) => label);
  return { score: Math.round((100 * (checks.length - missing.length)) / checks.length), missing };
}

// --- Skill-gap aggregation ------------------------------------------------------
// Scores every internship, takes the top 5, and counts required skills the
// student lacks — most frequent first. Powers the Dashboard (P3).

export function getSkillGaps(
  profile: StudentProfile | null,
  list: Internship[],
  topN = 5,
  limit = 6,
): SkillGap[] {
  if (!profile) return [];
  const top = [...list]
    .map((job) => ({ job, total: scoreMatch(profile, job).total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, topN);
  const have = new Set(profile.skills.map(normalizeSkill));
  const freq = new Map<string, { display: string; count: number }>();
  for (const { job } of top) {
    for (const raw of job.skills) {
      const norm = normalizeSkill(raw);
      if (have.has(norm) || freq.has(norm)) {
        const entry = freq.get(norm);
        if (entry) entry.count += 1;
        continue;
      }
      freq.set(norm, { display: raw, count: 1 });
    }
  }
  return [...freq.values()]
    .sort((a, b) => b.count - a.count || a.display.localeCompare(b.display))
    .slice(0, limit)
    .map(({ display, count }) => ({ skill: display, count }));
}
