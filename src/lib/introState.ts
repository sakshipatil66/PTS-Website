export const INTRO_SESSION_KEY = "pts_intro_seen_v1";

let activeRuntimeIntro = false;

export function isIntroActive(): boolean {
  return activeRuntimeIntro;
}

export function setIntroActive(active: boolean): void {
  activeRuntimeIntro = active;
}

export function shouldPlayInitialIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
  } catch {
    return false;
  }
}
