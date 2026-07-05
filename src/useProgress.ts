import { useCallback, useEffect, useState } from "react";
import { LEVELS } from "./levels";

export interface Attempt {
  score: number;
  total: number;
  date: string;
}

export type ProgressMap = Record<string, Attempt[]>;

const STORAGE_KEY = "bruce-math-progress";
const UNLOCK_THRESHOLD_RATIO = 0.7;

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(loadProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const recordAttempt = useCallback(
    (levelId: string, score: number, total: number) => {
      setProgress((prev) => {
        const attempts = prev[levelId] ?? [];
        const attempt: Attempt = { score, total, date: new Date().toISOString() };
        return { ...prev, [levelId]: [...attempts, attempt] };
      });
    },
    [],
  );

  const getBestScore = useCallback(
    (levelId: string): Attempt | undefined => {
      const attempts = progress[levelId];
      if (!attempts || attempts.length === 0) return undefined;
      return attempts.reduce((best, attempt) =>
        attempt.score / attempt.total > best.score / best.total ? attempt : best,
      );
    },
    [progress],
  );

  const isUnlocked = useCallback(
    (levelId: string): boolean => {
      const index = LEVELS.findIndex((level) => level.id === levelId);
      if (index <= 0) return true;
      const previousLevel = LEVELS[index - 1];
      const previousBest = getBestScore(previousLevel.id);
      if (!previousBest) return false;
      return previousBest.score / previousBest.total >= UNLOCK_THRESHOLD_RATIO;
    },
    [getBestScore],
  );

  return { progress, recordAttempt, getBestScore, isUnlocked };
}
