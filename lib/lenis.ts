import type Lenis from "lenis";

/** Lets any component reach the single Lenis instance created in SmoothScroll. */
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function getLenis() {
  return instance;
}
