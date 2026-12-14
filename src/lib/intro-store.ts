/**
 * Tiny external store: "has the intro (preloader) finished?"
 * The hero waits for this before playing its reveal.
 */
let done = false;
const listeners = new Set<() => void>();

export const introStore = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get(): boolean {
    return done;
  },
  finish(): void {
    if (done) return;
    done = true;
    listeners.forEach((l) => l());
  },
};
