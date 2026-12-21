import './CoursesScreen.css';
import { Icon, TopBar } from '../components/ui';
import {
  courseDoneCount,
  COURSES,
  courseStepCount,
  lessonDoneCount,
  recommendedLesson,
} from '../courses/catalog';
import { academyRank, courseProgress, courseStepsDone, TOTAL_COURSE_STEPS } from '../courses/state';
import { lang, t } from '../i18n';
import { go } from '../router';

const RANK_UZ = [
  'Yangi izlovchi',
  'Signal shogirdi',
  'Sim ustasi',
  'Mantiq o‘quvchisi',
  'Sxema yig‘uvchi',
  'Chip bilimdoni',
  'Raqamli texnik',
  'Yosh muhandis',
  'Xotira me’mori',
  'Akademiya ustasi',
];

const RANK_RU = [
  'Начинающий',
  'Ученик сигнала',
  'Мастер проводов',
  'Знаток логики',
  'Сборщик схем',
  'Исследователь чипов',
  'Цифровой техник',
  'Юный инженер',
  'Архитектор памяти',
  'Мастер Академии',
];

export function CoursesScreen() {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const ru = l === 'ru';
  const p = courseProgress.value;
  const doneTotal = courseStepsDone.value;
  const pct = TOTAL_COURSE_STEPS ? Math.round((doneTotal / TOTAL_COURSE_STEPS) * 100) : 0;
  const rank = academyRank(p.xp);
  const rankName = (ru ? RANK_RU : RANK_UZ)[rank.level - 1] ?? (ru ? RANK_RU[0] : RANK_UZ[0]);
  const next = recommendedLesson(p.done, p.lastLesson);
  const allDone = doneTotal >= TOTAL_COURSE_STEPS;

  return (
    <div class="screen courses-screen">
      <TopBar title={t.home.coursesTitle} onBack={() => go('')}>
        <span class="academy-xp-pill">{p.xp} XP</span>
      </TopBar>
      <div class="scroll">
        <div class="courses-wrap">
          <section class="academy-hero">
            <div class="academy-hero-top">
              <div class="academy-rank">
                <span class="academy-rank-badge">
                  <Icon name={rank.level >= 8 ? 'crown' : rank.level >= 4 ? 'medal' : 'star'} />
                  {ru ? `Уровень ${rank.level}` : `${rank.level}-daraja`} · {rankName}
                </span>
                <span class="academy-pct">{pct}%</span>
              </div>
              <button
                type="button"
                class="btn primary small academy-cta"
                onClick={() => go(`course/${next.id}`)}
              >
                <Icon name="play" />
                {allDone
                  ? ru
                    ? 'Повторить'
                    : 'Takrorlash'
                  : doneTotal === 0
                    ? ru
                      ? 'Начать с 1 урока'
                      : '1-darsdan boshlash'
                    : ru
                      ? 'Продолжить'
                      : 'Davom etish'}
              </button>
            </div>

            <div class="academy-bar" aria-hidden="true">
              <div class="academy-bar-fill" style={{ width: `${rank.pct}%` }} />
            </div>
            <p class="academy-xp-note">
              {rank.level >= 10
                ? ru
                  ? `${p.xp} XP — максимальный ранг Академии!`
                  : `${p.xp} XP — Akademiyaning eng yuqori darajasi!`
                : ru
                  ? `${p.xp} / ${rank.next} XP до уровня ${rank.level + 1}`
                  : `${rank.level + 1}-darajagacha ${p.xp} / ${rank.next} XP`}
            </p>

            <div class="academy-stats">
              <div class="astat">
                <strong>
                  {doneTotal}/{TOTAL_COURSE_STEPS}
                </strong>
                <span>{ru ? 'Этапов пройдено' : 'Bosqich bajarildi'}</span>
              </div>
              <div class="astat">
                <strong class="gold">{p.xp} XP</strong>
                <span>{ru ? 'Опыт Академии' : 'Akademiya XP'}</span>
              </div>
              <div class="astat">
                <strong>{p.bestCombo > 0 ? `🔥 ${p.bestCombo}` : '0'}</strong>
                <span>{ru ? 'Лучшая серия' : 'Eng yaxshi seriya'}</span>
              </div>
            </div>
          </section>

          <p class="courses-intro">
            {ru
              ? 'Короткие шаги по 15–45 секунд: смотрите наглядные примеры, экспериментируйте с платой, отвечайте на быстрые вопросы и собирайте схемы без спешки.'
              : 'Har biri 15–45 soniyali qisqa qadamlar: jonli misollarni sinang, platada tajriba qiling, tez savollarga javob bering va o‘zingiz sxema yig‘ing.'}
          </p>

          <div class="courses-grid">
            {COURSES.map((course) => {
              const total = courseStepCount(course);
              const done = courseDoneCount(course, p.done);
              const cpct = total ? Math.round((done / total) * 100) : 0;
              const finished = done >= total && total > 0;
              return (
                <section key={course.id} class={`course-card${finished ? ' done' : ''}`}>
                  <header class="course-card-head">
                    <span class="course-num">{course.num}</span>
                    <div class="course-head-text">
                      <span class="course-tag">{course.levelTag[l]}</span>
                      <h2>{course.title[l]}</h2>
                      <p>{course.sub[l]}</p>
                    </div>
                  </header>

                  <div class="course-progress-row">
                    <div class="course-bar" aria-hidden="true">
                      <div class="course-bar-fill" style={{ width: `${cpct}%` }} />
                    </div>
                    <span class="course-count">
                      {done}/{total}
                    </span>
                  </div>

                  <div class="lesson-list">
                    {course.lessons.map((lesson) => {
                      const lDone = lessonDoneCount(lesson, p.done);
                      const lTotal = lesson.steps.length;
                      const lComplete = lDone >= lTotal;
                      const isRec = !allDone && lesson.id === next.id;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          class={`lesson-row${lComplete ? ' done' : ''}${isRec ? ' rec' : ''}`}
                          onClick={() => go(`course/${lesson.id}`)}
                        >
                          <span class="lesson-num">{lComplete ? '✓' : lesson.num}</span>
                          <span class="lesson-info">
                            <strong>{lesson.title[l]}</strong>
                            <small>
                              ~{lesson.minutes} {ru ? 'мин' : 'daq'} · {lDone}/{lTotal}
                            </small>
                          </span>
                          <span class="lesson-end">
                            {isRec && (
                              <span class="rec-pill">{ru ? 'Далее' : 'Tavsiya'}</span>
                            )}
                            <Icon name="chevron" />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    class="course-bridge-link"
                    onClick={() => go('levels')}
                  >
                    <Icon name="levels" />
                    <span>
                      {ru ? 'Перейти к уровням Кампании' : 'Kampaniya darajalariga o‘tish'}
                    </span>
                    <Icon name="chevron" />
                  </button>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
