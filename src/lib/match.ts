// P0 scaffold — matching algorithm lands in P1.
// Shape is fixed now so components can depend on it:
//
//   skill 50% + interest 25% + experience 15% + location/mode 10% → 0–100
//   returns { total, breakdown } — UI must render from this, never hardcode.

export interface MatchBreakdown {
  skill: number;
  interest: number;
  experience: number;
  location: number;
}

export interface MatchResult {
  total: number;
  breakdown: MatchBreakdown;
}

// Static placeholder for P0 layout only. P1 replaces with real calculation.
export function previewScore(id: string): number {
  const map: Record<string, number> = {
    'preview-1': 92,
    'preview-2': 68,
    'preview-3': 44,
  };
  return map[id] ?? 61;
}
