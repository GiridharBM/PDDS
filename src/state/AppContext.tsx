import { createContext } from 'react';

// P0 scaffold — real AppContext provider with localStorage lands in P1.
// This context exists so pages/components compile against the final shape.
export interface AppContextValue {
  ready: boolean;
}

export const AppContext = createContext<AppContextValue>({ ready: false });
