import { useCallback, useEffect, useState } from 'react';

/**
 * Deterministic 32-bit PRNG (Mulberry32) so card ordering and media selection
 * stay consistent per seed without repeating adjacent assets.
 */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Seeded Fisher-Yates shuffle returning a new array.
 */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const copy = [...items];
  const rand = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Shuffles items with a seed and repairs any adjacent slots that share the same
 * media key (e.g. image URL), guaranteeing neighboring cards never match.
 */
export function shuffleNonRepeating<T>(
  items: readonly T[],
  getKey: (item: T) => string,
  seed: number
): T[] {
  if (items.length <= 1) return [...items];
  const arranged = seededShuffle(items, seed);

  for (let i = 1; i < arranged.length; i++) {
    const prevKey = getKey(arranged[i - 1]);
    if (getKey(arranged[i]) === prevKey) {
      for (let j = i + 1; j < arranged.length; j++) {
        if (getKey(arranged[j]) !== prevKey) {
          const tmp = arranged[i];
          arranged[i] = arranged[j];
          arranged[j] = tmp;
          break;
        }
      }
    }
  }
  return arranged;
}

export interface AssignedMediaSlot<T> {
  item: T;
  angleIndex: number;
  src: string;
}

/**
 * Orders items via seeded shuffle and assigns each card a candidate image index
 * that cycles with `step` while strictly avoiding the previous card's image URL.
 */
export function assignNonRepeatingMedia<T>(
  items: readonly T[],
  getCandidates: (item: T) => readonly string[],
  seed: number,
  step = 0
): AssignedMediaSlot<T>[] {
  if (items.length === 0) return [];
  const shuffled = shuffleNonRepeating(
    items,
    (item) => {
      const cands = getCandidates(item);
      if (cands.length === 0) return '';
      return cands[Math.abs(step) % cands.length] ?? cands[0] ?? '';
    },
    seed
  );

  const rand = mulberry32(seed ^ (step * 2654435761));
  let prevSrc = '';

  return shuffled.map((item, idx) => {
    const candidates = getCandidates(item).filter(Boolean);
    if (candidates.length === 0) {
      return { item, angleIndex: 0, src: '' };
    }

    const startOffset = (Math.floor(rand() * candidates.length) + step + idx) % candidates.length;
    let chosenIdx = startOffset;
    let chosenSrc = candidates[chosenIdx];

    if (chosenSrc === prevSrc && candidates.length > 1) {
      for (let offset = 1; offset < candidates.length; offset++) {
        const testIdx = (startOffset + offset) % candidates.length;
        if (candidates[testIdx] !== prevSrc) {
          chosenIdx = testIdx;
          chosenSrc = candidates[testIdx];
          break;
        }
      }
    }

    prevSrc = chosenSrc;
    return {
      item,
      angleIndex: chosenIdx,
      src: chosenSrc,
    };
  });
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useDocumentHidden(): boolean {
  const [hidden, setHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return hidden;
}

/**
 * Timed + manual seeded cycle controller.
 * Pauses automatically on hover/reveal, hidden tabs, or `prefers-reduced-motion`.
 */
export function useSeededCycle(
  initialSeed: number,
  intervalMs: number,
  paused = false
) {
  const [seed, setSeed] = useState(initialSeed);
  const [step, setStep] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const docHidden = useDocumentHidden();

  useEffect(() => {
    if (paused || reducedMotion || docHidden || intervalMs <= 0) return;
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
      setSeed((prev) => ((prev * 1664525 + 1013904223) >>> 0) || initialSeed);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, docHidden, intervalMs, initialSeed]);

  const triggerShuffle = useCallback((salt = 0) => {
    setStep((prev) => prev + 1);
    setSeed(
      (prev) =>
        (((prev ^ (Date.now() & 0xffff)) * 1664525 + 1013904223 + salt) >>> 0) ||
        initialSeed
    );
  }, [initialSeed]);

  return { seed, step, triggerShuffle, reducedMotion };
}
