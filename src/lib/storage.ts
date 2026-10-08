// P0 scaffold — localStorage persistence lands in P1.
// Keys are frozen now so P1 only fills in the logic.
export const STORAGE_KEYS = {
  profile: 'ic_profile_v1',
  applications: 'ic_applications_v1',
  saved: 'ic_saved_v1',
} as const;
