const MAX_SCROLL_HISTORY = 80;
const scrollPositions = new Map<string, number>();

export interface PendingScrollAction {
  key: string;
  pathname: string;
  mode: "top" | "restore" | "hash";
  targetY: number;
  hash: string;
}

let pendingScroll: PendingScrollAction | null = null;
let activeHashCleanup: (() => void) | null = null;

export function saveScrollPosition(key: string, y: number): void {
  if (!key || typeof window === "undefined") return;
  if (scrollPositions.has(key)) {
    scrollPositions.delete(key);
  }
  scrollPositions.set(key, Math.max(0, y));
  if (scrollPositions.size > MAX_SCROLL_HISTORY) {
    const oldestKey = scrollPositions.keys().next().value;
    if (oldestKey) scrollPositions.delete(oldestKey);
  }
}

export function getSavedScrollPosition(key: string): number | undefined {
  return scrollPositions.get(key);
}

export function forceInstantScrollTo(top = 0): void {
  if (typeof window === "undefined") return;
  const clamped = Math.max(0, top);
  try {
    window.scrollTo({
      top: clamped,
      left: 0,
      behavior: "instant" as ScrollBehavior,
    });
  } catch {
    window.scrollTo(0, clamped);
  }
  if (document.documentElement) {
    document.documentElement.scrollTop = clamped;
  }
  if (document.body) {
    document.body.scrollTop = clamped;
  }
}

export function cancelActiveHashScroll(): void {
  if (activeHashCleanup) {
    activeHashCleanup();
    activeHashCleanup = null;
  }
}

export function scrollToHashElement(
  hash: string,
  prefersReduced = false
): void {
  if (typeof window === "undefined" || !hash) return;
  const rawId = hash.startsWith("#") ? hash.slice(1) : hash;
  const targetId = decodeURIComponent(rawId);
  if (!targetId) return;

  cancelActiveHashScroll();

  let cancelled = false;
  let attempts = 0;
  let timerId: number | null = null;
  let verifyTimerId: number | null = null;
  let rafId: number | null = null;

  const getHeaderOffset = (): number => {
    const header = document.querySelector("header");
    if (!header) return 96;
    return Math.round(header.getBoundingClientRect().height) + 20;
  };

  const scrollWindowToTarget = (el: HTMLElement) => {
    const offset = getHeaderOffset();
    const targetTop = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - offset
    );
    const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";
    window.scrollTo({ top: targetTop, left: 0, behavior });
  };

  const tryScroll = (): boolean => {
    if (cancelled) return true;
    const el = document.getElementById(targetId);
    if (!el) return false;

    scrollWindowToTarget(el);

    // Re-check once after GSAP ScrollTrigger.refresh() (~180ms) in case layout/refresh interrupted smooth scroll
    verifyTimerId = window.setTimeout(() => {
      if (cancelled) return;
      const latestEl = document.getElementById(targetId);
      if (!latestEl) return;
      const offset = getHeaderOffset();
      const delta = Math.abs(latestEl.getBoundingClientRect().top - offset);
      if (delta > 160) {
        scrollWindowToTarget(latestEl);
      }
      activeHashCleanup = null;
    }, 240);

    return true;
  };

  const step = () => {
    if (cancelled) return;
    if (tryScroll()) {
      return;
    }
    attempts += 1;
    if (attempts >= 50) {
      activeHashCleanup = null;
      return;
    }
    timerId = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(step);
    }, 50);
  };

  rafId = window.requestAnimationFrame(step);

  activeHashCleanup = () => {
    cancelled = true;
    if (timerId !== null) window.clearTimeout(timerId);
    if (verifyTimerId !== null) window.clearTimeout(verifyTimerId);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  };
}

export function setPendingRouteScroll(action: PendingScrollAction | null): void {
  pendingScroll = action;
}

export function applyPendingRouteScroll(pathname: string): void {
  if (!pendingScroll || pendingScroll.pathname !== pathname) return;
  const action = pendingScroll;

  if (action.mode === "top") {
    forceInstantScrollTo(0);
    window.requestAnimationFrame(() => {
      if (pendingScroll?.key === action.key && pendingScroll.mode === "top") {
        forceInstantScrollTo(0);
        pendingScroll = null;
      }
    });
    return;
  }

  if (action.mode === "restore") {
    forceInstantScrollTo(action.targetY);
    window.requestAnimationFrame(() => {
      if (pendingScroll?.key === action.key && pendingScroll.mode === "restore") {
        forceInstantScrollTo(action.targetY);
        pendingScroll = null;
      }
    });
    return;
  }

  if (action.mode === "hash" && action.hash) {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollToHashElement(action.hash, prefersReduced);
    pendingScroll = null;
  }
}
