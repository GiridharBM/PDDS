// Central domain types for InternConnect. Single source of truth —
// feature files import from here instead of redeclaring.

export type WorkMode = 'remote' | 'hybrid' | 'onsite';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface StudentProfile {
  id: string;
  name: string;
  university: string;
  gradYear: number;
  skills: string[];
  interests: string[];
  preferredModes: WorkMode[];
  preferredLocations: string[];
  experienceLevel: ExperienceLevel;
  learningList: string[];
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  companyAbout: string;
  description: string;
  responsibilities: string[];
  category: string;
  skills: string[];
  location: string;
  mode: WorkMode;
  stipendMonthly: number;
  durationWeeks: number;
  experienceRequired: ExperienceLevel;
  deadline: string; // ISO date
  perks: string[];
}

export type ApplicationStatus =
  | 'applied'
  | 'reviewing'
  | 'interview'
  | 'offer'
  | 'rejected';

export interface Application {
  id: string;
  internshipId: string;
  appliedAt: string; // ISO timestamp
  status: ApplicationStatus;
  notes?: string;
}

export interface MatchBreakdown {
  skill: number; // 0–1
  interest: number; // 0–1
  experience: number; // 0–1
  location: number; // 0–1
}

export interface MatchResult {
  total: number; // 0–100 integer
  breakdown: MatchBreakdown;
  missingSkills: string[];
}

export interface ScoredInternship extends Internship {
  match: MatchResult;
}

export interface ProfileReadiness {
  score: number; // 0–100 integer
  missing: string[];
}

export interface SkillGap {
  skill: string;
  count: number; // how many of the top matches require it
}
