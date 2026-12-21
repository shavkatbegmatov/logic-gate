// Kurslar va darslar progress holati — bosh yuklamaga faqat shu kichik modul kiradi (kontent alohida lazy).
import { computed, effect, signal } from '@preact/signals';
import { load, save } from '../storage';
import { isNum, isObj } from '../validate';

export const COURSE_KEY = 'lg.courses.v1';
export const TOTAL_COURSE_STEPS = 114;

export const COURSE_XP = {
  learn: 10,
  explore: 20,
  predict: 15,
  build: 25,
  lessonBonus: 50,
} as const;

export const RANK_THRESHOLDS = [0, 60, 150, 280, 460, 700, 1000, 1380, 1850, 2400] as const;

export interface CourseProgressData {
  done: Record<string, number>;
  xp: number;
  bestCombo: number;
  lastLesson: string | null;
  lessonsDone: Record<string, number>;
}

const emptyData = (): CourseProgressData => ({
  done: {},
  xp: 0,
  bestCombo: 0,
  lastLesson: null,
  lessonsDone: {},
});

function cleanNumMap(v: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!isObj(v)) return out;
  for (const [k, val] of Object.entries(v)) {
    if (k === '__proto__') continue;
    if (isNum(val) && val >= 0) out[k] = val;
  }
  return out;
}

function cleanProgress(v: unknown): CourseProgressData | null {
  if (!isObj(v)) return null;
  return {
    done: cleanNumMap(v.done),
    xp: isNum(v.xp) && v.xp >= 0 ? Math.floor(v.xp) : 0,
    bestCombo: isNum(v.bestCombo) && v.bestCombo >= 0 ? Math.floor(v.bestCombo) : 0,
    lastLesson: typeof v.lastLesson === 'string' ? v.lastLesson : null,
    lessonsDone: cleanNumMap(v.lessonsDone),
  };
}

export const courseProgress = signal<CourseProgressData>(load(COURSE_KEY, emptyData(), cleanProgress));

effect(() => {
  save(COURSE_KEY, courseProgress.value);
});

export const courseStepsDone = computed(() => Object.keys(courseProgress.value.done).length);

export function completeStep(
  stepId: string,
  lessonId: string,
  baseXp: number,
  combo: number,
): { firstTime: boolean; earned: number } {
  const cur = courseProgress.peek();
  const firstTime = !(stepId in cur.done);
  const earned = firstTime ? Math.max(0, Math.floor(baseXp)) : 0;
  const now = Date.now();
  courseProgress.value = {
    ...cur,
    done: firstTime ? { ...cur.done, [stepId]: now } : cur.done,
    xp: cur.xp + earned,
    bestCombo: Math.max(cur.bestCombo, Math.max(0, Math.floor(combo))),
    lastLesson: lessonId,
  };
  return { firstTime, earned };
}

export function completeLessonBonus(lessonId: string): { firstTime: boolean; earned: number } {
  const cur = courseProgress.peek();
  const firstTime = !(lessonId in cur.lessonsDone);
  const earned = firstTime ? COURSE_XP.lessonBonus : 0;
  if (!firstTime) return { firstTime: false, earned: 0 };
  courseProgress.value = {
    ...cur,
    lessonsDone: { ...cur.lessonsDone, [lessonId]: Date.now() },
    xp: cur.xp + earned,
    lastLesson: lessonId,
  };
  return { firstTime: true, earned };
}

export function setLastLesson(lessonId: string): void {
  const cur = courseProgress.peek();
  if (cur.lastLesson === lessonId) return;
  courseProgress.value = { ...cur, lastLesson: lessonId };
}

export function academyRank(xp: number): { level: number; current: number; next: number; pct: number } {
  const safe = Math.max(0, xp);
  let idx = 0;
  for (let i = 0; i < RANK_THRESHOLDS.length; i++) {
    if (safe >= RANK_THRESHOLDS[i]) idx = i;
  }
  const current = RANK_THRESHOLDS[idx];
  const isMax = idx === RANK_THRESHOLDS.length - 1;
  const next = isMax ? RANK_THRESHOLDS[idx] : RANK_THRESHOLDS[idx + 1];
  const span = Math.max(1, next - current);
  const pct = isMax ? 100 : Math.min(100, Math.max(0, Math.round(((safe - current) / span) * 100)));
  return { level: idx + 1, current, next, pct };
}

export function resetCourses(): void {
  courseProgress.value = emptyData();
}
