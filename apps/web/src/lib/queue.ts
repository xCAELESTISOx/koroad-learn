// Session helpers: how long a session is, putting a miss back into it, shuffling.

export const SESSION_SIZE = 20;

/** Puts a missed card back a few places later, so it comes round again in the same session. */
export function requeue(queue: string[], index: number, id: string, gap = 5): string[] {
  const next = queue.slice();
  next.splice(Math.min(index + 1 + gap, next.length), 0, id);
  return next;
}

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
