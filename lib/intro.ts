import { useSyncExternalStore } from "react";

/**
 * Tiny shared flag: "has the loader finished?"
 * Loader sets it, Hero/RevealLine wait for it, SmoothScroll unlocks scrolling on it.
 */
let ready = false;
const listeners = new Set<() => void>();

export function getIntroReady() {
  return ready;
}

export function setIntroReady(value = true) {
  if (ready === value) return;
  ready = value;
  listeners.forEach((listener) => listener());
}

export function subscribeIntro(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** React hook. Always false on the server and during hydration. */
export function useIntroReady() {
  return useSyncExternalStore(subscribeIntro, getIntroReady, () => false);
}