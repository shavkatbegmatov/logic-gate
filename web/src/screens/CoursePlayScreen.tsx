import './CoursesScreen.css';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { sfx } from '../audio';
import { Board } from '../board/Board';
import { Editor } from '../board/editor';
import { Formula } from '../components/Formula';
import { GateList } from '../components/GateList';
import { Palette } from '../components/Palette';
import { Timeline, traceSteps } from '../components/Timeline';
import { showToast } from '../components/Toast';
import { TruthTable } from '../components/TruthTable';
import { Icon, TopBar } from '../components/ui';
import { ViewTools } from '../components/ViewTools';
import { lessonById, nextLessonAfter, nextStep } from '../courses/catalog';
import { LearnToy } from '../courses/LearnToy';
import { PredictDiagram } from '../courses/PredictDiagram';
import {
  academyRank,
  completeLessonBonus,
  completeStep,
  COURSE_XP,
  courseProgress,
  courseSession,
  setLastLesson,
} from '../courses/state';
import {
  pickText,
  stepToLevel,
  type BuildStep,
  type CourseLesson,
  type CourseStep,
  type ExploreStep,
  type LearnStep,
  type PredictStep,
} from '../courses/types';
import { lang, t } from '../i18n';
import { go } from '../router';
import { check, expected } from '../sim/sim';
import { emptyCircuit, hasMemory } from '../sim/types';
import { dropDraft, getDraft, setDraft } from '../state';
import { useEditorKeys } from './useEditorKeys';
import { arrange, ClockTools, ZoomTools } from './Workbench';

export function CoursePlayScreen({ id }: { id: string }) {
  const lesson = lessonById(id);
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  // Sozlamalardan qaytilgan bo'lsa — dars o'sha joydan davom etadi.
  const [saved] = useState(() => (courseSession.current?.lesson === id ? courseSession.current : null));

  const [stepIdx, setStepIdx] = useState(() => {
    if (!lesson) return 0;
    if (saved) return saved.step;
    const done = courseProgress.peek().done;
    const firstOpen = lesson.steps.findIndex((s) => !(s.id in done));
    return firstOpen >= 0 ? firstOpen : 0;
  });
  /** Dars avval tugatilgan: bosqichlar tartib bilan qayta ko'riladi (nextStep). */
  const [replay, setReplay] = useState(() => id in courseProgress.peek().lessonsDone);
  /** Shu bosqich hozir o'tildi, lekin «Keyingi» hali bosilmadi. */
  const [passedHere, setPassedHere] = useState(false);
  const [combo, setCombo] = useState(saved?.combo ?? 0);
  const [maxCombo, setMaxCombo] = useState(saved?.maxCombo ?? 0);
  const [sessionXp, setSessionXp] = useState(saved?.xp ?? 0);
  const [lessonBonus, setLessonBonus] = useState(saved?.bonus ?? 0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (lesson) setLastLesson(lesson.id);
  }, [lesson?.id]);

  useEffect(() => {
    if (!lesson) return;
    const next = passedHere ? nextStep(lesson, stepIdx, courseProgress.peek().done, replay) : null;
    courseSession.current = finished
      ? null
      : { lesson: lesson.id, step: next ?? stepIdx, combo, maxCombo, xp: sessionXp, bonus: lessonBonus };
  }, [lesson, stepIdx, passedHere, replay, combo, maxCombo, sessionXp, lessonBonus, finished]);

  if (!lesson) {
    return (
      <div class="screen course-play">
        <TopBar title={t.home.coursesTitle} onBack={() => go('courses')} />
        <div class="course-center">
          <div class="course-stage-card">
            <h2>{ru ? 'Урок не найден' : 'Dars topilmadi'}</h2>
            <button type="button" class="btn primary" onClick={() => go('courses')}>
              {ru ? 'К курсам' : 'Kurslarga qaytish'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const doneMap = courseProgress.value.done;
  const step = lesson.steps[stepIdx];

  const markPassed = (s: CourseStep, baseXp: number, keepCombo = true) => {
    const nextCombo = keepCombo ? combo + 1 : combo;
    if (keepCombo) {
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
    }
    const { earned } = completeStep(s.id, lesson.id, baseXp, nextCombo);
    // Dars bonusi — faqat hamma bosqichi bajarilganda (o'tkazib yuborilgani bo'lsa, u ham).
    const { done } = courseProgress.peek();
    const bonus = lesson.steps.every((st) => st.id in done) ? completeLessonBonus(lesson.id).earned : 0;
    if (bonus > 0) setLessonBonus(bonus);
    if (earned + bonus > 0) setSessionXp((x) => x + earned + bonus);
    setPassedHere(true);
    return earned;
  };

  const resetCombo = () => setCombo(0);

  const openStep = (i: number) => {
    setFinished(false);
    setPassedHere(false);
    setStepIdx(i);
  };

  const goNext = () => {
    const next = nextStep(lesson, stepIdx, courseProgress.peek().done, replay);
    if (next === null) {
      sfx.success();
      setFinished(true);
      return;
    }
    if (next < stepIdx) {
      showToast(ru ? 'Остался пропущенный шаг — пройдите его, чтобы закончить урок.' : 'O‘tkazib yuborilgan qadam qoldi — dars tugashi uchun uni ham bajaring.', 'ok');
    }
    openStep(next);
  };

  return (
    <div class="screen course-play">
      <TopBar
        title={lesson.title[l]}
        sub={`${stepIdx + 1} / ${lesson.steps.length}`}
        onBack={() => go('courses')}
      >
        {combo >= 2 && <span class="course-combo-pill">🔥 {combo}</span>}
        <span class="academy-xp-pill">{courseProgress.value.xp} XP</span>
      </TopBar>

      <div class="course-seg-bar" role="tablist" aria-label={lesson.title[l]}>
        {lesson.steps.map((st, i) => {
          const isDone = st.id in doneMap;
          const isCur = !finished && i === stepIdx;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={isCur}
              aria-label={`${i + 1}. ${st.title[l]}`}
              class={`course-seg${isDone ? ' done' : ''}${isCur ? ' cur' : ''}`}
              onClick={() => {
                if (finished || i !== stepIdx) openStep(i);
              }}
            />
          );
        })}
      </div>

      {finished ? (
        <LessonCompleteCard
          lesson={lesson}
          sessionXp={sessionXp}
          lessonBonus={lessonBonus}
          maxCombo={maxCombo}
          onReplay={() => {
            setReplay(true);
            setLessonBonus(0);
            openStep(0);
          }}
        />
      ) : step.kind === 'learn' ? (
        <LearnView
          key={step.id}
          step={step}
          alreadyDone={step.id in doneMap}
          onComplete={() => {
            markPassed(step, step.xp ?? COURSE_XP.learn);
            sfx.click();
            goNext();
          }}
        />
      ) : step.kind === 'predict' ? (
        <PredictView
          key={step.id}
          step={step}
          onPass={() => markPassed(step, step.xp ?? COURSE_XP.predict)}
          onWrong={resetCombo}
          onNext={goNext}
        />
      ) : step.kind === 'explore' ? (
        <ExploreView
          key={step.id}
          step={step}
          alreadyDone={step.id in doneMap}
          onPass={() => markPassed(step, step.xp ?? COURSE_XP.explore)}
          onNext={goNext}
        />
      ) : (
        <BuildView
          key={step.id}
          step={step}
          combo={combo}
          onPass={() => markPassed(step, step.xp ?? COURSE_XP.build)}
          onWrong={resetCombo}
          onNext={goNext}
        />
      )}
    </div>
  );
}

function LearnView({
  step,
  alreadyDone,
  onComplete,
}: {
  step: LearnStep;
  alreadyDone: boolean;
  onComplete: () => void;
}) {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !(e.target instanceof Element && e.target.closest('button, input, textarea'))) {
        onComplete();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onComplete]);

  return (
    <div class="scroll">
      <div class="course-center">
        <article class="course-stage-card">
          <span class="step-kind-badge learn">
            <Icon name="book" /> {ru ? 'Понятие' : 'Tushuncha'}
            {!alreadyDone && <b class="xp-tag">+{step.xp ?? COURSE_XP.learn} XP</b>}
          </span>
          <h2>{step.title[l]}</h2>
          <p class="course-body">{step.body[l]}</p>
          <div class="course-analogy">
            <Icon name="hint" />
            <span>{step.analogy[l]}</span>
          </div>
          <LearnToy kind={step.toy} />
          <div class="course-takeaway">
            <strong>{ru ? 'Запомните:' : 'Eslab qoling:'}</strong> {step.takeaway[l]}
          </div>
          <button type="button" class="btn primary big course-next-btn" onClick={onComplete}>
            {ru ? 'Понятно, дальше →' : 'Tushundim, davom etish →'}
          </button>
        </article>
      </div>
    </div>
  );
}

function PredictView({
  step,
  onPass,
  onWrong,
  onNext,
}: {
  step: PredictStep;
  onPass: () => number;
  onWrong: () => void;
  onNext: () => void;
}) {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  const [wrongSet, setWrongSet] = useState<number[]>([]);
  const [passed, setPassed] = useState(false);
  const [earned, setEarned] = useState(0);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!passed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') onNext();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [passed, onNext]);

  const choose = (idx: number) => {
    if (passed) return;
    if (idx === step.answer) {
      setPassed(true);
      setEarned(onPass());
      sfx.success();
    } else {
      setWrongSet((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      setShakeIdx(idx);
      setTimeout(() => setShakeIdx(null), 360);
      sfx.error();
      onWrong();
    }
  };

  return (
    <div class="scroll">
      <div class="course-center">
        <article class="course-stage-card">
          <span class="step-kind-badge predict">
            <Icon name="target" /> {ru ? 'Быстрая проверка' : 'Tez sinov'}
            <b class="xp-tag">+{step.xp ?? COURSE_XP.predict} XP</b>
          </span>
          <h2>{step.title[l]}</h2>
          <p class="course-body">{step.prompt[l]}</p>

          <PredictDiagram
            visual={step.visual}
            revealed={passed}
            answerLabel={pickText(step.options[step.answer], l)}
          />

          <div class={`predict-options cols-${Math.min(3, step.options.length)}`}>
            {step.options.map((opt, idx) => {
              const isCorrect = passed && idx === step.answer;
              const isWrong = wrongSet.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={passed && idx !== step.answer}
                  class={`predict-opt${isCorrect ? ' correct' : ''}${isWrong ? ' wrong' : ''}${shakeIdx === idx ? ' shake' : ''}`}
                  onClick={() => choose(idx)}
                >
                  {pickText(opt, l)}
                </button>
              );
            })}
          </div>

          {!passed && wrongSet.length > 0 && (
            <div class="course-feedback wrong">
              <span>{step.wrongHint[l]}</span>
            </div>
          )}

          {passed && (
            <div class="course-feedback ok">
              <div class="feedback-head">
                <strong>
                  {ru ? 'Верно!' : 'Barakalla!'} {earned > 0 && `+${earned} XP`}
                </strong>
              </div>
              <p>{step.explain[l]}</p>
              <button type="button" class="btn primary big course-next-btn" onClick={onNext}>
                {ru ? 'Дальше →' : 'Keyingi →'}
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}

function rowBitsText(n: number, r: number): string {
  return Array.from({ length: n }, (_, k) => (r >> (n - 1 - k)) & 1).join('');
}

function ExploreView({
  step,
  alreadyDone,
  onPass,
  onNext,
}: {
  step: ExploreStep;
  alreadyDone: boolean;
  onPass: () => number;
  onNext: () => void;
}) {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  const [seenRows, setSeenRows] = useState<number[]>([]);
  const [seenGoals, setSeenGoals] = useState<string[]>([]);
  const [seenHigh, setSeenHigh] = useState(false);
  const [passed, setPassed] = useState(false);
  const [earned, setEarned] = useState(0);
  const firedRef = useRef(false);

  // Har qadamning o'z muharriri: sxema birinchi chizishdayoq yuklangan bo'ladi — oldingi qadamdagi kirishlar
  // va taktlar bu yerda maqsad bo'lib belgilanmaydi.
  const editor = useMemo(() => {
    const ed = new Editor();
    ed.readOnly = true;
    ed.load(step.spec, step.circuit, 460);
    return ed;
  }, [step]);

  const row = editor.row.value;
  const bits = editor.bits.value;
  const history = editor.history.value;
  const outputs = editor.evaluation.value.outputs;
  const isSeq = hasMemory(step.spec.gates);

  useEffect(() => {
    if (outputs[0] === 1 && !seenHigh) setSeenHigh(true);
    if (step.targets) {
      if (step.targets.includes(row) && !seenRows.includes(row)) {
        setSeenRows((prev) => {
          if (prev.includes(row)) return prev;
          const next = [...prev, row];
          if (next.length < step.targets!.length) sfx.tick(next.length);
          return next;
        });
      }
    } else if (step.seqGoals) {
      const snap = { bits, history, outputs, seenHigh: seenHigh || outputs[0] === 1 };
      const hits = step.seqGoals.filter((g) => g.check(snap)).map((g) => g.id);
      if (hits.some((h) => !seenGoals.includes(h))) {
        setSeenGoals((prev) => {
          const merged = Array.from(new Set([...prev, ...hits]));
          if (merged.length > prev.length && merged.length < step.seqGoals!.length) sfx.tick(merged.length);
          return merged;
        });
      }
    }
  }, [row, history.length, outputs[0], seenHigh, step, seenRows, seenGoals]);

  const doneCount = step.targets ? seenRows.length : seenGoals.length;
  const totalCount = step.targets ? step.targets.length : (step.seqGoals?.length ?? 1);

  useEffect(() => {
    if (doneCount >= totalCount && !firedRef.current) {
      firedRef.current = true;
      setPassed(true);
      setEarned(onPass());
      sfx.success();
    }
  }, [doneCount, totalCount, onPass]);

  return (
    <div class="course-board-shell">
      <div class="course-mission">
        <div class="mission-text">
          <span class="mission-badge">
            <Icon name="compass" /> {ru ? 'Эксперимент' : 'Tajriba'} ({doneCount}/{totalCount})
          </span>
          <strong>{step.prompt[l]}</strong>
        </div>
        <div class="mission-pills">
          {step.targets
            ? step.targets.map((r) => {
                const hit = seenRows.includes(r);
                return (
                  <button
                    key={r}
                    type="button"
                    class={`mission-pill${hit ? ' hit' : ''}${row === r ? ' cur' : ''}`}
                    onClick={() => {
                      editor.setRow(r);
                      sfx.toggle(r > 0);
                    }}
                  >
                    {hit ? '✓ ' : ''}
                    {rowBitsText(step.spec.inputs.length, r)}
                  </button>
                );
              })
            : step.seqGoals?.map((g) => {
                const hit = seenGoals.includes(g.id);
                return (
                  <span key={g.id} class={`mission-pill${hit ? ' hit' : ''}`}>
                    {hit ? '✓ ' : ''}
                    {g.label[l]}
                  </span>
                );
              })}
        </div>
      </div>

      <div class={`stage course-explore-stage${passed ? ' celebrating' : ''}`}>
        <Board editor={editor} topInset={0} />
        {passed && <div class="stage-burst" aria-hidden="true" />}
        <ViewTools />
        <ZoomTools editor={editor} />
        {isSeq && <ClockTools editor={editor} />}
      </div>

      <div class={`course-bottom-bar${passed ? ' passed' : ''}`}>
        {passed ? (
          <>
            <div class="ribbon-msg">
              <strong>
                {ru ? 'Отлично! Всё открыто!' : 'Ajoyib! Barchasi kashf qilindi!'}
              </strong>
              <span>{earned > 0 ? `+${earned} XP` : alreadyDone ? (ru ? 'Повторено' : 'Takrorlandi') : ''}</span>
            </div>
            <button type="button" class="btn primary" onClick={onNext}>
              {ru ? 'Дальше →' : 'Keyingi →'}
            </button>
          </>
        ) : (
          <div class="ribbon-msg muted">
            <span>
              {isSeq
                ? ru
                  ? 'Нажимайте переключатели и кнопку «Такт» на плате.'
                  : 'Platadagi kalitlarni va «Takt» tugmasini bosing.'
                : ru
                  ? 'Нажимайте переключатели на плате (или фишки сверху).'
                  : 'Platadagi kalitlarni (yoki yuqoridagi tugmachalarni) bosing.'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function BuildView({
  step,
  combo,
  onPass,
  onWrong,
  onNext,
}: {
  step: BuildStep;
  combo: number;
  onPass: () => number;
  onWrong: () => void;
  onNext: () => void;
}) {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  const level = useMemo(() => stepToLevel(step, l), [step, l]);
  const [showSide, setShowSide] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [passed, setPassed] = useState(false);
  const [earned, setEarned] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [coachNote, setCoachNote] = useState<string | null>(null);

  const editor = useMemo(() => new Editor(), []);
  useMemo(() => {
    // Tugallanmagan sxema darajalardagidek qoralamada: Sozlamalar ochilsa yoki sahifa yangilansa, yo'qolmaydi.
    editor.load(level, getDraft(level.id) ?? step.starter ?? emptyCircuit(), 480);
    editor.onChange = (c) => setDraft(level.id, c);
  }, [level]);

  useEditorKeys(editor, {
    clock: hasMemory(level.gates),
    gates: level.gates,
    onTidy: () => arrange(editor),
  });

  const used = editor.shape.value.gates;
  const wireCount = editor.shape.value.wires;
  const rows = editor.table.value;
  const row = editor.row.value;
  const history = editor.history.value;
  const seq = level.seq;
  const compiled = editor.compiled.value;
  const seqOk = useMemo(() => !!seq && check(level, editor.circuit.peek()).ok, [level, compiled]);
  const live = useMemo(() => (seq ? traceSteps(compiled, [...history, row], seq) : []), [seq, compiled, history, row]);
  const allOk = seq ? seqOk : rows.every((got, r) => expected(level, r).every((v, i) => got[i] === v));
  const want = seq ? undefined : expected(level, row);

  const resetStarter = () => {
    dropDraft(level.id);
    editor.load(level, step.starter ?? emptyCircuit(), 480);
    editor.fit();
    setCoachNote(null);
    sfx.click();
  };

  const runCheck = () => {
    if (passed) {
      onNext();
      return;
    }
    const circuit = editor.circuit.value;
    const res = check(level, circuit);
    if (!res.ok) {
      sfx.error();
      onWrong();
      if ('error' in res) {
        const ref = res.error.ref ?? null;
        const gateRef = ref?.includes(':') && !ref.startsWith('out:') ? ref.slice(0, ref.lastIndexOf(':')) : ref;
        editor.highlight.value = ref?.startsWith('out:') ? ref.slice(4) : gateRef;
        const msg =
          res.error.code === 'unconnected_output' && res.error.ref
            ? t.unconnectedOutput(res.error.ref)
            : t.errors[res.error.code];
        setCoachNote(msg);
        showToast(msg, 'error');
      } else if ('wrongRows' in res) {
        editor.setRow(res.wrongRows[0]);
        setShowSide(true);
        const msg = t.wrongRows(res.wrongRows.length);
        setCoachNote(msg);
        showToast(msg, 'error');
      } else if ('trace' in res) {
        const msg = ru
          ? `Ошибка на такте ${res.trace.length}. Попробуйте ещё раз!`
          : `${res.trace.length}-taktda xato chiqdi. Yana urinib ko‘ring!`;
        setCoachNote(msg);
        showToast(msg, 'error');
      }
      return;
    }
    // Qadam o'tildi: qayta ochilsa, u boshidan yig'iladi.
    editor.onChange = null;
    dropDraft(level.id);
    setCoachNote(null);
    setEarned(onPass());
    setPassed(true);
    setCelebrating(true);
    sfx.success();
    setTimeout(() => setCelebrating(false), 550);
  };

  // Real-time adaptive coach text
  const liveCoach = coachNote
    ? coachNote
    : allOk
      ? ru
        ? 'Отлично! Все значения совпадают — нажмите «Проверить»!'
        : 'Zo‘r! Hammasi to‘g‘ri chiqdi — «Tekshirish» ni bosing!'
      : step.gates.length === 0
        ? ru
          ? 'Элементы не нужны — протяните провод напрямую от входа к выходу!'
          : 'Element kerak emas — kirishdan chiqishga to‘g‘ridan-to‘g‘ri sim torting!'
        : used === 0
          ? ru
            ? `Добавьте ${step.gates[0]} из палитры внизу.`
            : `Pastdagi palitradan ${step.gates[0]} elementini qo‘ying.`
          : wireCount === 0
            ? ru
              ? 'Соедините входы, элемент и выход проводами.'
              : 'Kirish, element va chiqishni simlar bilan ulang.'
            : step.starterLabel
              ? step.starterLabel[l]
              : step.task[l];

  return (
    <div class="course-board-shell build">
      <div class={`course-coach${allOk ? ' ready' : ''}${coachNote ? ' warn' : ''}`}>
        <div class="coach-top">
          <div class="coach-title-row">
            <span class="mission-badge build">
              <Icon name="chip" /> {ru ? 'Сборка' : 'Yig‘ish'} · {used}/{step.goal}
            </span>
            <strong>{step.title[l]}</strong>
          </div>
          <div class="coach-actions">
            <button
              type="button"
              class="btn ghost small"
              onClick={() => setShowHint((h) => !h)}
            >
              <Icon name="hint" /> {ru ? 'Подсказка' : 'Maslahat'}
            </button>
            <button
              type="button"
              class="btn ghost small"
              onClick={resetStarter}
              title={ru ? 'Начать шаг заново' : 'Qaytadan boshlash'}
            >
              <Icon name="reset" /> {ru ? 'Сброс' : 'Qayta'}
            </button>
          </div>
        </div>
        <p class="coach-task">{step.task[l]}</p>
        <p class="coach-live">{liveCoach}</p>
        {showHint && <p class="coach-hint">💡 {step.hint[l]}</p>}
      </div>

      <div class="play-body course-play-body">
        <div class={`stage${celebrating ? ' celebrating' : ''}`}>
          <Board editor={editor} expected={want} topInset={0} />
          {celebrating && <div class="stage-burst" aria-hidden="true" />}
          <ViewTools />
          <ZoomTools editor={editor} />
          {hasMemory(level.gates) && <ClockTools editor={editor} />}
        </div>

        <aside class={`side${showSide ? ' open' : ''}`}>
          <section class="task">
            <h2>{t.play.task}</h2>
            <p>{step.task[l]}</p>
            <p class="muted small">{t.play.goal(step.goal)} · {t.play.used(used)}</p>
          </section>
          {seq ? (
            <>
              <Timeline
                title={t.play.example}
                inputs={level.inputs}
                outputs={level.outputs}
                buses={level.buses}
                steps={traceSteps(null, seq.example, seq)}
              />
              <Timeline
                title={t.play.yourRun}
                inputs={level.inputs}
                outputs={level.outputs}
                buses={level.buses}
                steps={live}
                now
                note={history.length ? undefined : t.play.liveHint}
              />
            </>
          ) : (
            <TruthTable
              inputs={level.inputs}
              outputs={level.outputs}
              rows={rows}
              target={level.target}
              current={row}
              onRow={(r) => editor.setRow(r)}
              buses={level.buses}
            />
          )}
          <Formula editor={editor} outputs={level.outputs} />
          {level.gates.length > 0 && <GateList gates={level.gates} />}
          <button type="button" class="btn ghost small side-close" onClick={() => setShowSide(false)}>
            {t.close}
          </button>
        </aside>
      </div>

      {passed ? (
        <div class="course-bottom-bar passed">
          <div class="ribbon-msg">
            <strong>
              {ru ? 'Схема работает идеально!' : 'Sxema mukammal ishladi!'}{' '}
              {combo >= 2 && `· 🔥 ${combo}`}
            </strong>
            <span>{earned > 0 ? `+${earned} XP` : ru ? 'Повторено' : 'Takrorlandi'}</span>
          </div>
          <button type="button" class="btn primary" onClick={onNext}>
            {ru ? 'Дальше →' : 'Keyingi →'}
          </button>
        </div>
      ) : (
        <div class="play-bottom course-play-bottom">
          {level.gates.length > 0 ? (
            <Palette editor={editor} gates={level.gates} />
          ) : (
            <div class="course-no-gate-tip">
              {ru ? 'Элементы не нужны — просто соедините точки!' : 'Element kerak emas — nuqtalarni sim bilan ulang!'}
            </div>
          )}
          <div class="actions">
            <button type="button" class="btn table-toggle" onClick={() => setShowSide((s) => !s)}>
              <Icon name="table" />
              <span>{seq ? t.play.diagram : t.play.table}</span>
            </button>
            <button
              type="button"
              class={`btn primary check${allOk ? ' pulse' : ''}`}
              onClick={runCheck}
            >
              {t.play.check}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function LessonCompleteCard({
  lesson,
  sessionXp,
  lessonBonus,
  maxCombo,
  onReplay,
}: {
  lesson: CourseLesson;
  sessionXp: number;
  lessonBonus: number;
  maxCombo: number;
  onReplay: () => void;
}) {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  const next = nextLessonAfter(lesson.id);
  const rank = academyRank(courseProgress.value.xp);

  return (
    <div class="scroll">
      <div class="course-center">
        <article class="course-stage-card trophy-card">
          <div class="trophy-icon" aria-hidden="true">
            <Icon name="trophy" />
          </div>
          <h2>{ru ? 'Урок пройден!' : 'Dars muvaffaqiyatli tugadi!'}</h2>
          <p class="course-body">{lesson.title[l]}</p>

          <div class="academy-stats">
            <div class="astat">
              <strong class="gold">+{sessionXp} XP</strong>
              <span>{lessonBonus > 0 ? (ru ? `Включая +${lessonBonus} бонус` : `+${lessonBonus} bonus bilan`) : ru ? 'За урок' : 'Dars natijasi'}</span>
            </div>
            <div class="astat">
              <strong>{maxCombo > 0 ? `🔥 ${maxCombo}` : '1'}</strong>
              <span>{ru ? 'Серия' : 'Seriya'}</span>
            </div>
            <div class="astat">
              <strong>{ru ? `Ур. ${rank.level}` : `${rank.level}-daraja`}</strong>
              <span>{courseProgress.value.xp} XP</span>
            </div>
          </div>

          <div class="academy-bar" aria-hidden="true">
            <div class="academy-bar-fill" style={{ width: `${rank.pct}%` }} />
          </div>

          <div class="trophy-actions">
            {next ? (
              <button
                type="button"
                class="btn primary big"
                onClick={() => go(`course/${next.id}`)}
              >
                <Icon name="play" />
                {ru ? `Следующий урок: ${next.title.ru}` : `Keyingi dars: ${next.title.uz}`}
              </button>
            ) : (
              <button type="button" class="btn primary big" onClick={() => go('levels')}>
                <Icon name="levels" />
                {ru ? 'Перейти к Кампании (72 уровня)' : 'Kampaniyaga o‘tish (72 daraja)'}
              </button>
            )}

            {lesson.campaignLevel && next && (
              <button
                type="button"
                class="btn"
                onClick={() => go(`level/${lesson.campaignLevel}`)}
              >
                <Icon name="levels" />
                {ru ? 'Попробовать в Кампании' : 'Kampaniyada sinab ko‘rish'}
              </button>
            )}

            <div class="trophy-sub-actions">
              <button type="button" class="btn ghost small" onClick={onReplay}>
                {ru ? 'Пройти ещё раз' : 'Qayta ko‘rish'}
              </button>
              <button type="button" class="btn ghost small" onClick={() => go('courses')}>
                {ru ? 'К списку курсов' : 'Kurslar ro‘yxati'}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
