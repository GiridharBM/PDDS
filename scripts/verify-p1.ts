// P1 verification: small executable assertion script (no test framework).
// Run with: npx -y tsx scripts/verify-p1.ts
import {
  applyToList,
  toggleInList,
  updateStatusInList,
} from '../src/state/AppContext';
import { internships } from '../src/data/seed';
import {
  getProfileReadiness,
  getSkillGaps,
  normalizeSkill,
  scoreMatch,
} from '../src/lib/match';
import type { Internship, StudentProfile } from '../src/types';

let failures = 0;
function check(name: string, cond: boolean, detail = '') {
  if (cond) console.log(`  ok   ${name}`);
  else {
    failures += 1;
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

const base: StudentProfile = {
  id: 'stu-verify',
  name: 'Aarav Sharma',
  university: 'Pune Institute of Technology',
  gradYear: 2027,
  skills: ['Java', 'Python', 'SQL', 'Git'],
  interests: ['backend'],
  preferredModes: ['onsite'],
  preferredLocations: ['Pune'],
  experienceLevel: 'beginner',
  learningList: [],
};

const javaJob: Internship = {
  id: 'verify-java',
  title: 'Backend Intern (Java)',
  company: 'Verify Co',
  companyAbout: 'Fixture.',
  description: 'Fixture.',
  responsibilities: ['a', 'b', 'c'],
  category: 'backend',
  skills: ['Java', 'Python', 'SQL', 'React'],
  location: 'Pune',
  mode: 'onsite',
  stipendMonthly: 30000,
  durationWeeks: 12,
  experienceRequired: 'beginner',
  deadline: '2026-12-01',
  perks: ['a', 'b'],
};

console.log('match engine');
const full = scoreMatch(base, javaJob);
check('1. exact skill matches increase score',
  full.total > scoreMatch({ ...base, skills: ['Figma'] }, javaJob).total,
  `full=${full.total}`);
check('2. missing skills identified (React only)',
  JSON.stringify(full.missingSkills) === JSON.stringify(['React']),
  `got=${JSON.stringify(full.missingSkills)}`);
check('3. matching interests increase score',
  full.total > scoreMatch({ ...base, interests: ['design'] }, javaJob).total);
check('4. experience differences affect score',
  full.total > scoreMatch({ ...base, experienceLevel: 'advanced' }, javaJob).total);
check('5. preferred location/mode affects score',
  full.total >
    scoreMatch(
      { ...base, preferredModes: ['remote'], preferredLocations: ['Remote'] },
      javaJob,
    ).total);
check('aliases normalize (js/ts/reactjs/node/ml)',
  normalizeSkill('JS') === 'javascript' &&
    normalizeSkill('reactjs') === 'react' &&
    normalizeSkill('ML') === 'machine learning');

console.log('bounds + null profile');
let inBounds = true;
const probes: (StudentProfile | null)[] = [
  base,
  null,
  { ...base, skills: [], interests: [] },
  { ...base, experienceLevel: 'advanced', preferredModes: [], preferredLocations: [] },
];
for (const p of probes) {
  for (const job of internships) {
    const r = scoreMatch(p, job);
    if (r.total < 0 || r.total > 100 || !Number.isInteger(r.total)) inBounds = false;
  }
}
check('6. score always an integer 0–100', inBounds);
let nullOk = true;
try {
  const r = scoreMatch(null, javaJob);
  nullOk = r.total === 50 && r.missingSkills.length === 4;
} catch {
  nullOk = false;
}
check('7. null profile returns neutral 50 without crashing', nullOk);

console.log('readiness + gaps');
const ready = getProfileReadiness(base);
check('readiness: complete profile scores 100', ready.score === 100 && ready.missing.length === 0,
  `got=${ready.score}`);
const empty = getProfileReadiness(null);
check('readiness: null profile scores 0 with 7 missing',
  empty.score === 0 && empty.missing.length === 7);
const partial = getProfileReadiness({ ...base, skills: [], interests: [] });
check('readiness: partial profile is between 0 and 100',
  partial.score > 0 && partial.score < 100 && partial.missing.includes('skills'));
const gaps = getSkillGaps(base, internships);
const have = new Set(base.skills.map(normalizeSkill));
check('gaps: non-empty and sorted by frequency',
  gaps.length > 0 && gaps.every((g, i) => i === 0 || gaps[i - 1].count >= g.count),
  `got=${JSON.stringify(gaps)}`);
check('gaps: none owned by the student', gaps.every((g) => !have.has(normalizeSkill(g.skill))));
check('gaps: null profile returns []', getSkillGaps(null, internships).length === 0);

console.log('application + saved transitions');
const once = applyToList([], 'job-a');
const twice = applyToList(once, 'job-a');
check('8. duplicate apply blocked', once.length === 1 && twice === once);
const moved = updateStatusInList(once, once[0].id, 'interview');
check('9. status changes work', moved[0].status === 'interview');
check('9b. invalid status ignored',
  updateStatusInList(once, once[0].id, 'hired' as never) === once);
check('9c. unknown application id untouched',
  updateStatusInList(once, 'nope', 'offer') === once);
check('10. saved toggle adds then removes',
  JSON.stringify(toggleInList(toggleInList([], 'x'), 'x')) === JSON.stringify([]));

console.log('storage');
const backing: Record<string, string> = {
  ic_profile_v1: '{corrupted json',
  ic_applications_v1: '"not-an-array"',
  ic_saved_v1: '[1,2]',
};
(globalThis as unknown as Record<string, unknown>).localStorage = {
  getItem: (k: string) => (k in backing ? backing[k] : null),
  setItem: (k: string, v: string) => {
    backing[k] = v;
  },
  removeItem: (k: string) => {
    delete backing[k];
  },
};
const storage = await import('../src/lib/storage');
let storageOk = true;
try {
  storageOk =
    storage.loadProfile() === null &&
    Array.isArray(storage.loadApplications()) &&
    storage.loadApplications().length === 0 &&
    Array.isArray(storage.loadSavedIds()) &&
    storage.loadSavedIds().length === 0;
} catch {
  storageOk = false;
}
check('11. corrupted localStorage falls back without crashing', storageOk);
storage.saveProfile(base);
storage.saveApplications(once);
storage.saveSavedIds(['x']);
check('11b. round-trip persists',
  storage.loadProfile()?.id === 'stu-verify' &&
    storage.loadApplications().length === 1 &&
    storage.loadSavedIds().length === 1);

console.log('seed data');
check('16 internships', internships.length === 16, `got=${internships.length}`);
const cutoff = new Date('2026-10-01').getTime();
const shapeOk = internships.every(
  (j) =>
    j.title && j.company && j.companyAbout && j.description &&
    j.responsibilities.length >= 3 && j.responsibilities.length <= 6 &&
    j.skills.length >= 4 && j.skills.length <= 8 &&
    j.perks.length >= 2 && j.perks.length <= 4 &&
    j.stipendMonthly >= 15000 && j.stipendMonthly <= 60000 &&
    new Date(j.deadline).getTime() > cutoff &&
    !/lorem|xyz|placeholder|test company/i.test(
      `${j.title} ${j.company} ${j.description}`,
    ),
);
check('all rows credible + future deadlines (Nov 2026–Jan 2027)', shapeOk);
check('mixed modes + locations',
  new Set(internships.map((j) => j.mode)).size === 3 &&
    new Set(internships.map((j) => j.location)).size >= 5);

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll P1 checks passed.');
