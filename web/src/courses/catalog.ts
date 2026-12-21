import { COURSES_1_2 } from './data-1-2';
import { COURSES_3_4 } from './data-3-4';
import { COURSES_5_6 } from './data-5-6';
import type { CourseDef, CourseLesson } from './types';

export const COURSES: CourseDef[] = [...COURSES_1_2, ...COURSES_3_4, ...COURSES_5_6];

export const ALL_LESSONS: CourseLesson[] = COURSES.flatMap((c) => c.lessons);

export function courseById(id: string): CourseDef | undefined {
  return COURSES.find((c) => c.id === id);
}

export function lessonById(id: string): CourseLesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function nextLessonAfter(lessonId: string): CourseLesson | undefined {
  const i = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  return i >= 0 && i + 1 < ALL_LESSONS.length ? ALL_LESSONS[i + 1] : undefined;
}

export function courseStepCount(course: CourseDef): number {
  return course.lessons.reduce((sum, l) => sum + l.steps.length, 0);
}

export function lessonDoneCount(lesson: CourseLesson, done: Record<string, number>): number {
  return lesson.steps.reduce((sum, s) => sum + (s.id in done ? 1 : 0), 0);
}

export function courseDoneCount(course: CourseDef, done: Record<string, number>): number {
  return course.lessons.reduce((sum, l) => sum + lessonDoneCount(l, done), 0);
}

export function recommendedLesson(done: Record<string, number>, lastLesson: string | null): CourseLesson {
  if (lastLesson) {
    const l = lessonById(lastLesson);
    if (l && lessonDoneCount(l, done) < l.steps.length) return l;
  }
  return ALL_LESSONS.find((l) => lessonDoneCount(l, done) < l.steps.length) ?? ALL_LESSONS[0];
}
