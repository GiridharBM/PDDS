import type { Application, StudentProfile } from '../types';

// Approved localStorage keys (frozen in P0).
export const STORAGE_KEYS = {
  profile: 'ic_profile_v1',
  applications: 'ic_applications_v1',
  saved: 'ic_saved_v1',
} as const;

function store(): Storage | null {
  try {
    if (typeof globalThis.localStorage === 'undefined') return null;
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

function readJSON(key: string): unknown {
  const s = store();
  if (!s) return undefined;
  try {
    const raw = s.getItem(key);
    if (raw == null) return undefined;
    return JSON.parse(raw) as unknown;
  } catch {
    return undefined; // corrupted data → safe fallback, never crash
  }
}

function writeJSON(key: string, value: unknown): void {
  const s = store();
  if (!s) return;
  try {
    s.setItem(key, JSON.stringify(value));
  } catch {
    // Quota or privacy mode — in-memory state still works for the session.
  }
}

function isProfile(value: unknown): value is StudentProfile {
  if (typeof value !== 'object' || value === null) return false;
  const p = value as Record<string, unknown>;
  return typeof p.id === 'string' && Array.isArray(p.skills) && Array.isArray(p.interests);
}

export function loadProfile(): StudentProfile | null {
  const value = readJSON(STORAGE_KEYS.profile);
  return isProfile(value) ? value : null;
}

export function loadApplications(): Application[] {
  const value = readJSON(STORAGE_KEYS.applications);
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Application =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as Application).id === 'string' &&
      typeof (item as Application).internshipId === 'string',
  );
}

export function loadSavedIds(): string[] {
  const value = readJSON(STORAGE_KEYS.saved);
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

export function saveProfile(value: StudentProfile | null): void {
  const s = store();
  if (!s) return;
  try {
    if (value == null) s.removeItem(STORAGE_KEYS.profile);
    else s.setItem(STORAGE_KEYS.profile, JSON.stringify(value));
  } catch {
    // ignore — session state still works
  }
}

export function saveApplications(value: Application[]): void {
  writeJSON(STORAGE_KEYS.applications, value);
}

export function saveSavedIds(value: string[]): void {
  writeJSON(STORAGE_KEYS.saved, value);
}

export function clearStorage(): void {
  const s = store();
  if (!s) return;
  try {
    s.removeItem(STORAGE_KEYS.profile);
    s.removeItem(STORAGE_KEYS.applications);
    s.removeItem(STORAGE_KEYS.saved);
  } catch {
    // ignore
  }
}
