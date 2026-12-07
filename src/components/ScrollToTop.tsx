import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import {
  cancelActiveHashScroll,
  forceInstantScrollTo,
  getSavedScrollPosition,
  saveScrollPosition,
  scrollToHashElement,
  setPendingRouteScroll,
} from "@/lib/scrollManager";

const ScrollToTop = () => {
  const { key, pathname, hash, search } = useLocation();
  const navigationType = useNavigationType();
  const prevPathnameRef = useRef<string>(pathname);
  const currentKeyRef = useRef<string>(key);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    let rafPending = false;
    const handleScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        saveScrollPosition(currentKeyRef.current, window.scrollY);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useLayoutEffect(() => {
    const prevKey = currentKeyRef.current;
    if (prevKey && prevKey !== key) {
      saveScrollPosition(prevKey, window.scrollY);
    }
    currentKeyRef.current = key;

    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (hash) {
      if (pathnameChanged) {
        forceInstantScrollTo(0);
      }
      setPendingRouteScroll({
        key,
        pathname,
        mode: "hash",
        targetY: 0,
        hash,
      });
      scrollToHashElement(hash, prefersReduced);
      return;
    }

    cancelActiveHashScroll();

    // Respect query-driven contact tool tabs (?tab=estimator / ?tab=roi) which scroll to #contact-hub-tabs
    const params = new URLSearchParams(search);
    const contactTab = params.get("tab");
    if (
      pathname === "/contact" &&
      (contactTab === "estimator" || contactTab === "roi")
    ) {
      if (pathnameChanged) {
        forceInstantScrollTo(0);
      }
      setPendingRouteScroll(null);
      return;
    }

    if (navigationType === "POP") {
      const savedY = getSavedScrollPosition(key) ?? 0;
      setPendingRouteScroll({
        key,
        pathname,
        mode: "restore",
        targetY: savedY,
        hash: "",
      });
      forceInstantScrollTo(savedY);
      return;
    }

    setPendingRouteScroll({
      key,
      pathname,
      mode: "top",
      targetY: 0,
      hash: "",
    });
    forceInstantScrollTo(0);
  }, [key, pathname, hash, search, navigationType]);

  return null;
};

export default ScrollToTop;