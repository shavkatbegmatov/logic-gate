import { beforeEach, describe, expect, it } from 'vitest';
import { check, compile, evaluate, replay, validate } from '../sim/sim';
import { ALL_LESSONS, courseById, COURSES, courseStepCount, lessonById, nextLessonAfter, nextStep, recommendedLesson } from './catalog';
import {
  academyRank,
  completeLessonBonus,
  completeStep,
  COURSE_XP,
  courseProgress,
  mergeCourses,
  resetCourses,
  stepXp,
  TOTAL_COURSE_STEPS,
  type CourseProgressData,
} from './state';
import { stepToLevel, type BiText } from './types';

function checkBi(bt: BiText | string, label: string) {
  if (typeof bt === 'string') {
    expect(bt.trim().length, label).toBeGreaterThan(0);
    return;
  }
  expect(bt.uz.trim().length, `${label}.uz`).toBeGreaterThan(0);
  expect(bt.ru.trim().length, `${label}.ru`).toBeGreaterThan(0);
}

describe('kurslar tuzilmasi va tarjimalari', () => {
  it('6 kurs, 22 dars va jami TOTAL_COURSE_STEPS (114) ta bosqich', () => {
    expect(COURSES).toHaveLength(6);
    expect(ALL_LESSONS).toHaveLength(22);
    const total = COURSES.reduce((s, c) => s + courseStepCount(c), 0);
    expect(total).toBe(TOTAL_COURSE_STEPS);
    expect(total).toBe(114);
  });

  it("barcha ID lar yagona va uz/ru matnlar to'liq", () => {
    const courseIds = new Set<string>();
    const lessonIds = new Set<string>();
    const stepIds = new Set<string>();
    for (const c of COURSES) {
      expect(courseIds.has(c.id), `dup course ${c.id}`).toBe(false);
      courseIds.add(c.id);
      checkBi(c.title, `course:${c.id}.title`);
      checkBi(c.sub, `course:${c.id}.sub`);
      checkBi(c.levelTag, `course:${c.id}.levelTag`);
      for (const l of c.lessons) {
        expect(lessonIds.has(l.id), `dup lesson ${l.id}`).toBe(false);
        lessonIds.add(l.id);
        expect(l.courseId).toBe(c.id);
        expect(l.minutes).toBeGreaterThan(0);
        checkBi(l.title, `lesson:${l.id}.title`);
        checkBi(l.sub, `lesson:${l.id}.sub`);
        for (const s of l.steps) {
          expect(stepIds.has(s.id), `dup step ${s.id}`).toBe(false);
          stepIds.add(s.id);
          checkBi(s.title, `step:${s.id}.title`);
          if (s.kind === 'learn') {
            checkBi(s.body, `${s.id}.body`);
            checkBi(s.analogy, `${s.id}.analogy`);
            checkBi(s.takeaway, `${s.id}.takeaway`);
          } else if (s.kind === 'explore') {
            checkBi(s.prompt, `${s.id}.prompt`);
            if (s.seqGoals) for (const g of s.seqGoals) checkBi(g.label, `${s.id}.goal.${g.id}`);
          } else if (s.kind === 'predict') {
            checkBi(s.prompt, `${s.id}.prompt`);
            checkBi(s.explain, `${s.id}.explain`);
            checkBi(s.wrongHint, `${s.id}.wrongHint`);
            expect(s.options.length, s.id).toBeGreaterThanOrEqual(2);
            expect(s.answer, s.id).toBeGreaterThanOrEqual(0);
            expect(s.answer, s.id).toBeLessThan(s.options.length);
            for (const o of s.options) checkBi(o, `${s.id}.opt`);
          } else {
            checkBi(s.task, `${s.id}.task`);
            checkBi(s.hint, `${s.id}.hint`);
            if (s.starterLabel) checkBi(s.starterLabel, `${s.id}.starterLabel`);
          }
        }
      }
    }
  });

  it("explore bosqichlaridagi boshlang'ich sxemalar xatosiz ishlaydi", () => {
    for (const l of ALL_LESSONS) {
      for (const s of l.steps) {
        if (s.kind !== 'explore') continue;
        expect(validate(s.spec, s.circuit), s.id).toBeNull();
        const maxRows = 1 << s.spec.inputs.length;
        if (s.targets) {
          expect(s.targets.length, s.id).toBeGreaterThan(0);
          for (const r of s.targets) {
            expect(r, s.id).toBeGreaterThanOrEqual(0);
            expect(r, s.id).toBeLessThan(maxRows);
          }
        } else {
          expect(s.seqGoals?.length ?? 0, s.id).toBeGreaterThan(0);
        }
      }
    }
  });

  it("har bir build bosqichi yechimi 3 yulduz bilan o'tadi va starter tayyor yechim emas", () => {
    for (const l of ALL_LESSONS) {
      for (const s of l.steps) {
        if (s.kind !== 'build') continue;
        const lv = stepToLevel(s, 'uz');
        const res = check(lv, s.solution);
        expect(res.ok, `${s.id}: ${JSON.stringify(res)}`).toBe(true);
        if (res.ok) {
          expect(res.gates, `${s.id} gates <= goal`).toBeLessThanOrEqual(s.goal);
          expect(res.stars, `${s.id} stars`).toBe(3);
        }
        if (s.starter) {
          const compiled = compile(lv, s.starter);
          expect(compiled.spec.inputs.length, s.id).toBe(s.inputs.length);
          expect(check(lv, s.starter).ok, `${s.id} starter should not already pass`).toBe(false);
        }
      }
    }
  });

  it("ketma-ket (DFF) build bosqichlari taktlar bo'yicha to'g'ri ishlaydi", () => {
    const run = (id: string, seq: number[]) => {
      const s = ALL_LESSONS.flatMap((l) => l.steps).find((x) => x.id === id);
      if (!s || s.kind !== 'build') throw new Error(`missing ${id}`);
      const c = compile({ inputs: s.inputs, outputs: s.outputs, gates: s.gates }, s.solution);
      return seq.map((row, idx) => evaluate(c, [row], replay(c, seq.slice(0, idx))).outputs[0]);
    };
    // 1-takt kechikish: [0,1,1,0] -> [0,0,1,1]
    expect(run('c6l1_b1', [0, 1, 1, 0])).toEqual([0, 0, 1, 1]);
    // Teskari xotira: boshida 0, keyin prev(!D)
    expect(run('c6l1_b2', [0, 1, 0, 1])).toEqual([0, 1, 0, 1]);
    // Signalizatsiya: bir marta 1 bo'lsa keyin 0 da ham 1 qoladi
    expect(run('c6l2_b1', [0, 1, 0, 0, 0])).toEqual([0, 0, 1, 1, 1]);
    // Toggle: T=1 da ag'dariladi, T=0 da ushlab turadi
    expect(run('c6l2_b2', [0, 1, 0, 1, 1, 0])).toEqual([0, 0, 1, 1, 0, 1]);
    // 2-takt kechikish: [1,0,0,1] -> [0,0,1,0,0]
    expect(run('c6l3_b1', [1, 0, 0, 1, 0])).toEqual([0, 0, 1, 0, 0]);
    // Front detektori: 0->1 da 1, 1->1 da 0
    expect(run('c6l3_b2', [0, 1, 1, 0, 1, 0])).toEqual([0, 1, 0, 0, 1, 0]);
  });

  it('katalog qidiruv yordamchilari ishlaydi', () => {
    expect(courseById('c1')?.num).toBe(1);
    expect(lessonById('c1l1')?.courseId).toBe('c1');
    expect(nextLessonAfter('c1l4')?.id).toBe('c2l1');
    expect(nextLessonAfter('c6l3')).toBeUndefined();
    expect(recommendedLesson({}, null).id).toBe('c1l1');
  });
});

describe('kurs progress holati va XP', () => {
  beforeEach(() => resetCourses());

  it('XP birinchi marta beriladi, takrorlashda 0; bestCombo va lastLesson yangilanadi', () => {
    const first = completeStep('c1l1_l1', 'c1l1', COURSE_XP.learn, 2);
    expect(first).toEqual({ firstTime: true, earned: 10 });
    expect(courseProgress.value.xp).toBe(10);
    expect(courseProgress.value.bestCombo).toBe(2);
    expect(courseProgress.value.lastLesson).toBe('c1l1');

    const replay = completeStep('c1l1_l1', 'c1l1', COURSE_XP.learn, 4);
    expect(replay).toEqual({ firstTime: false, earned: 0 });
    expect(courseProgress.value.xp).toBe(10);
    expect(courseProgress.value.bestCombo).toBe(4);
  });

  it('dars bonusi (+50 XP) faqat bir marta beriladi', () => {
    expect(completeLessonBonus('c1l1')).toEqual({ firstTime: true, earned: 50 });
    expect(completeLessonBonus('c1l1')).toEqual({ firstTime: false, earned: 0 });
    expect(courseProgress.value.xp).toBe(50);
  });

  it("academyRank darajalari bir tekis o'sadi", () => {
    const r0 = academyRank(0);
    expect(r0.level).toBe(1);
    expect(r0.pct).toBe(0);
    expect(academyRank(30).pct).toBe(50);
    expect(academyRank(60).level).toBe(2);
    expect(academyRank(3000).level).toBe(10);
    expect(academyRank(3000).pct).toBe(100);
  });
});

describe('ikki tabdagi progress va dars tugashi', () => {
  beforeEach(() => resetCourses());
  const lesson = lessonById('c1l1')!;
  const at = (...ids: string[]) => Object.fromEntries(ids.map((id, i) => [id, i + 1]));
  const data = (p: Partial<CourseProgressData>): CourseProgressData => ({ done: {}, xp: 0, bestCombo: 0, lastLesson: null, lessonsDone: {}, ...p });

  it("bosqich XP si id dan to'g'ri aniqlanadi (birlashtirish shunga tayanadi)", () => {
    for (const l of ALL_LESSONS) for (const s of l.steps) expect(stepXp(s.id), s.id).toBe(s.xp ?? COURSE_XP[s.kind]);
    expect(stepXp('begona')).toBe(0);
  });

  it("ikkala tabda bajarilgan bosqichlar va XP saqlanadi, umumiysi ikki marta sanalmaydi", () => {
    const a = data({ done: at('c1l1_l1', 'c1l1_e1'), xp: 30, bestCombo: 2, lastLesson: 'c1l1' });
    const b = data({ done: { c1l1_l1: 1, c2l1_b1: 9 }, xp: 35, bestCombo: 4, lastLesson: 'c2l1', lessonsDone: { c2l1: 9 } });
    const m = mergeCourses(a, b);
    expect(Object.keys(m.done).sort()).toEqual(['c1l1_e1', 'c1l1_l1', 'c2l1_b1']);
    expect(m.xp).toBe(30 + COURSE_XP.build + COURSE_XP.lessonBonus);
    expect(m.bestCombo).toBe(4);
    expect(m.lastLesson).toBe('c2l1');
    expect(mergeCourses(b, a).xp).toBe(35 + COURSE_XP.explore);
  });

  it("yangilik bo'lmasa o'sha obyekt qaytadi (tablar bir-biriga cheksiz yozmaydi)", () => {
    const a = data({ done: at('c1l1_l1', 'c1l1_e1'), xp: 30, bestCombo: 2, lastLesson: 'c1l1' });
    expect(mergeCourses(a, data({ done: at('c1l1_l1'), xp: 10, lastLesson: 'c2l1' }))).toBe(a);
    expect(mergeCourses(a, data({}))).toBe(a);
  });

  it("dars o'tkazib yuborilgan bosqichlar bajarilgachgina tugaydi", () => {
    const last = lesson.steps.length - 1;
    const all = at(...lesson.steps.map((s) => s.id));
    expect(nextStep(lesson, 0, at(lesson.steps[0].id), false)).toBe(1);
    // Yuqoridagi chiziqdan oxirgi bosqichga o'tib, faqat uni bajargan.
    expect(nextStep(lesson, last, at(lesson.steps[last].id), false)).toBe(0);
    // O'rtadagi bitta bo'shliq to'ldirildi — bajarilganlar qayta yig'dirilmaydi.
    expect(nextStep(lesson, 1, all, false)).toBeNull();
    // Tugatilgan dars qayta ko'rilganda — tartib bilan.
    expect(nextStep(lesson, 0, all, true)).toBe(1);
    expect(nextStep(lesson, last, all, true)).toBeNull();
  });

  it("tajriba bosqichi boshida hamma maqsad bajarilgan bo'lib qolmaydi", () => {
    for (const l of ALL_LESSONS) {
      for (const s of l.steps) {
        if (s.kind !== 'explore' || !s.seqGoals) continue;
        const c = compile(s.spec, s.circuit);
        const bits = s.spec.inputs.map(() => 0);
        const outputs = evaluate(c, bits, replay(c, [])).outputs;
        const hits = s.seqGoals.filter((g) => g.check({ bits, history: [], outputs, seenHigh: outputs[0] === 1 }));
        expect(hits.length, s.id).toBeLessThanOrEqual(1);
      }
    }
  });
});
