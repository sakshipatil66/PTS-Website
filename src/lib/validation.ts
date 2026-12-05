import type { KeyboardEvent } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function hasMinNameLength(value: string, minLength = 2): boolean {
  return value.trim().length >= minLength;
}

export function countPhoneDigits(value: string): number {
  return value.replace(/\D/g, "").length;
}

export function isValidPhone(value: string, minDigits = 6): boolean {
  const digits = countPhoneDigits(value);
  return digits >= minDigits && digits <= 15;
}

export function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function handleTablistKeyDown(event: KeyboardEvent<HTMLElement>): void {
  const key = event.key;
  if (
    key !== "ArrowLeft" &&
    key !== "ArrowRight" &&
    key !== "ArrowUp" &&
    key !== "ArrowDown" &&
    key !== "Home" &&
    key !== "End"
  ) {
    return;
  }

  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]:not([disabled])'
    )
  );
  if (tabs.length < 2) return;

  const activeEl = document.activeElement as HTMLElement | null;
  const currentIndex = tabs.findIndex(
    (tab) => tab === activeEl || tab.getAttribute("aria-selected") === "true"
  );
  if (currentIndex === -1) return;

  let nextIndex = currentIndex;
  if (key === "ArrowRight" || key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % tabs.length;
  } else if (key === "ArrowLeft" || key === "ArrowUp") {
    nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  } else if (key === "Home") {
    nextIndex = 0;
  } else if (key === "End") {
    nextIndex = tabs.length - 1;
  }

  if (nextIndex === currentIndex) return;
  event.preventDefault();
  const target = tabs[nextIndex];
  target.focus();
  target.click();
}
