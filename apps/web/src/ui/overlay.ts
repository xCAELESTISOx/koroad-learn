import { useSyncExternalStore } from "react";

// One toast for the whole app, shown from anywhere.

type State = { toast?: { text: string; action?: { label: string; run: () => void } } };
let state: State = {};
const listeners = new Set<() => void>();
const set = (next: State) => {
  state = next;
  listeners.forEach((l) => l());
};
let toastTimer: ReturnType<typeof setTimeout> | undefined;

export function toast(text: string, ms = 2400, action?: { label: string; run: () => void }) {
  clearTimeout(toastTimer);
  set({ toast: { text, action } });
  if (ms > 0) toastTimer = setTimeout(() => set({ toast: undefined }), ms);
}
export const useOverlay = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
