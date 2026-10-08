import { createContext, useContext, useMemo } from 'react';
import { internships } from '../data/seed';
import { getProfileReadiness, getSkillGaps, scoreMatch } from '../lib/match';
import {
  clearStorage,
  loadApplications,
  loadProfile,
  loadSavedIds,
  saveApplications,
  saveProfile as persistProfile,
  saveSavedIds,
} from '../lib/storage';
import type {
  Application,
  ApplicationStatus,
  ProfileReadiness,
  ScoredInternship,
  SkillGap,
  StudentProfile,
} from '../types';
import { usePersistentState } from './hooks';

export const ALLOWED_STATUSES: ApplicationStatus[] = [
  'applied',
  'reviewing',
  'interview',
  'offer',
  'rejected',
];

function newId(prefix: string): string {
  try {
    const uuid = globalThis.crypto?.randomUUID?.();
    if (uuid) return `${prefix}-${uuid}`;
  } catch {
    // fall through to timestamp fallback
  }
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
}

// --- Pure list transitions (exported so they stay testable) ------------------

export function applyToList(list: Application[], internshipId: string): Application[] {
  if (list.some((a) => a.internshipId === internshipId)) return list; // no duplicates
  return [
    ...list,
    {
      id: newId('app'),
      internshipId,
      appliedAt: new Date().toISOString(),
      status: 'applied' as ApplicationStatus,
    },
  ];
}

export function updateStatusInList(
  list: Application[],
  applicationId: string,
  status: ApplicationStatus,
): Application[] {
  if (!ALLOWED_STATUSES.includes(status)) return list;
  let changed = false;
  const next = list.map((a) => {
    if (a.id !== applicationId) return a;
    changed = true;
    return { ...a, status };
  });
  return changed ? next : list;
}

export function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

// --- Context -------------------------------------------------------------------

export interface AppContextValue {
  profile: StudentProfile | null;
  saveProfile: (profile: StudentProfile) => void;
  clearProfile: () => void;
  applications: Application[];
  apply: (internshipId: string) => void;
  updateStatus: (applicationId: string, status: ApplicationStatus) => void;
  withdraw: (applicationId: string) => void;
  savedIds: string[];
  toggleSave: (internshipId: string) => void;
  resetAll: () => void;
  scoredInternships: ScoredInternship[];
  profileReadiness: ProfileReadiness;
  skillGaps: SkillGap[];
}

export const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = usePersistentState(loadProfile, persistProfile);
  const [applications, setApplications] = usePersistentState(loadApplications, saveApplications);
  const [savedIds, setSavedIds] = usePersistentState(loadSavedIds, saveSavedIds);

  const value: AppContextValue = useMemo(
    () => ({
      profile,
      saveProfile: (next: StudentProfile) => setProfile(next),
      clearProfile: () => setProfile(null),
      applications,
      apply: (internshipId: string) => setApplications((prev) => applyToList(prev, internshipId)),
      updateStatus: (applicationId: string, status: ApplicationStatus) =>
        setApplications((prev) => updateStatusInList(prev, applicationId, status)),
      withdraw: (applicationId: string) =>
        setApplications((prev) => prev.filter((a) => a.id !== applicationId)),
      savedIds,
      toggleSave: (internshipId: string) => setSavedIds((prev) => toggleInList(prev, internshipId)),
      resetAll: () => {
        clearStorage();
        setProfile(null);
        setApplications([]);
        setSavedIds([]);
      },
      // Derived only — never persisted.
      scoredInternships: internships
        .map((job) => ({ ...job, match: scoreMatch(profile, job) }))
        .sort((a, b) => b.match.total - a.match.total),
      profileReadiness: getProfileReadiness(profile),
      skillGaps: getSkillGaps(profile, internships),
    }),
    [profile, applications, savedIds, setProfile, setApplications, setSavedIds],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
