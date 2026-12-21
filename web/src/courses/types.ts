import { compile, exampleFor, machineOf } from '../sim/sim';
import type { Circuit, GateType, Level, Spec } from '../sim/types';

export interface BiText {
  uz: string;
  ru: string;
}

export type CourseId = 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6';

export type ToyKind =
  | 'bit'
  | 'NOT'
  | 'NOT2'
  | 'AND'
  | 'OR'
  | 'AND3'
  | 'INHIBIT'
  | 'NAND'
  | 'DEMORGAN'
  | 'XOR'
  | 'XNOR'
  | 'HA'
  | 'MUX'
  | 'DEC1'
  | 'MAJ'
  | 'NAND_NOT'
  | 'NAND_AND'
  | 'NAND_OR'
  | 'DFF'
  | 'BLINK'
  | 'SHIFT2';

export type PredictVisual =
  | { kind: 'wire'; a: 0 | 1 }
  | { kind: 'gate1'; gate: 'NOT'; a: 0 | 1 }
  | { kind: 'chain'; gates: 'NOT'[]; a: 0 | 1 }
  | { kind: 'gate2'; gate: 'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'; a: 0 | 1; b: 0 | 1 }
  | { kind: 'mystery'; inputs: number[]; rows: { ins: number[]; out: number }[] }
  | { kind: 'combo'; label: BiText; chips: { name: string; inText: string }[]; outLabel: string }
  | { kind: 'seq'; prevQ: 0 | 1; inputName: string; inputVal: 0 | 1; rule: BiText };

export interface SeqExploreSnapshot {
  bits: number[];
  history: number[];
  outputs: (number | null)[];
  seenHigh: boolean;
}

export interface SeqGoal {
  id: string;
  label: BiText;
  check: (s: SeqExploreSnapshot) => boolean;
}

export interface LearnStep {
  kind: 'learn';
  id: string;
  title: BiText;
  body: BiText;
  analogy: BiText;
  toy: ToyKind;
  takeaway: BiText;
  xp?: number;
}

export interface ExploreStep {
  kind: 'explore';
  id: string;
  title: BiText;
  prompt: BiText;
  spec: Spec;
  circuit: Circuit;
  /** Kombinatsion kashfiyot: o'quvchi sinab ko'rishi kerak bo'lgan qator indekslari. */
  targets?: number[];
  /** Ketma-ket (xotirali) kashfiyot: bajarilishi kerak bo'lgan holatlar. */
  seqGoals?: SeqGoal[];
  xp?: number;
}

export interface PredictStep {
  kind: 'predict';
  id: string;
  title: BiText;
  prompt: BiText;
  visual: PredictVisual;
  options: (string | BiText)[];
  answer: number;
  explain: BiText;
  wrongHint: BiText;
  xp?: number;
}

export interface BuildStep {
  kind: 'build';
  id: string;
  title: BiText;
  task: BiText;
  hint: BiText;
  inputs: string[];
  outputs: string[];
  gates: GateType[];
  goal: number;
  target?: Record<string, string>;
  seqExample?: number[];
  starter?: Circuit;
  starterLabel?: BiText;
  solution: Circuit;
  sequential?: true;
  xp?: number;
}

export type CourseStep = LearnStep | ExploreStep | PredictStep | BuildStep;

export interface CourseLesson {
  id: string;
  courseId: CourseId;
  num: number;
  title: BiText;
  sub: BiText;
  minutes: number;
  steps: CourseStep[];
  campaignLevel?: string;
}

export interface CourseDef {
  id: CourseId;
  num: number;
  title: BiText;
  sub: BiText;
  levelTag: BiText;
  campaignChapter: string;
  lessons: CourseLesson[];
}

export function pickText(bt: BiText | string, l: 'uz' | 'ru'): string {
  return typeof bt === 'string' ? bt : bt[l];
}

/** BuildStep ni o'yinning haqiqiy Level tuzilmasiga aylantiradi (Board, TruthTable, Timeline, check). */
export function stepToLevel(step: BuildStep, lang: 'uz' | 'ru'): Level {
  const base: Level = {
    id: `course:${step.id}`,
    chapter: 'courses',
    title: step.title[lang],
    task: step.task[lang],
    hint: step.hint[lang],
    inputs: step.inputs,
    outputs: step.outputs,
    gates: step.gates,
    goal: step.goal,
  };
  if (step.sequential) {
    const m = machineOf(compile({ inputs: step.inputs, outputs: step.outputs, gates: step.gates }, step.solution));
    return { ...base, seq: { ...m, example: step.seqExample ?? exampleFor(m, 8) } };
  }
  return { ...base, target: step.target };
}
