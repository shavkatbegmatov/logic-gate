import './LevelsScreen.css';
import { useEffect, useRef, useState } from 'preact/hooks';
import { lazy } from '../components/lazy';
import { Icon, Stars, TopBar } from '../components/ui';
import { t } from '../i18n';
import { chapterDone, lessonsRead } from '../lessons';
import { campaignRankIndex, mapCell, mapColumns, mapSeen, markMapSeen, TILE_GAP } from '../levelmap';
import { chapterLevels, chapters, levelNumber, levels, MAX_STARS } from '../levels';
import { go } from '../router';
import { chapterStars, chapterUnlocked, continueLevel, levelUnlocked, progress, solvedCount, totalStars } from '../state';
import { markSceneSeen, preloadStory, sceneSeen, STORY_CHAPTERS, storyOn, storyPlace, type SceneRef } from '../story';
import { assignedLevels } from '../tasks';

const StoryScene = lazy(() => import('./StoryScene').then((m) => m.StoryScene));

/** Bo'lim kartochkasi va uning ichki chegaralari (styles.css: .chapters, .chapter). */
const MAP_INSET = 2 * 16 + 2 * 16 + 2;

export function LevelsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(() => Math.min(920, innerWidth) - MAP_INSET);
  // Shu ochilishda birinchi marta ko'rilayotgan yechimlar: ulardan keyingi yo'l "yonib" chiqadi.
  const [fresh] = useState(() => {
    const seen = new Set(mapSeen.value);
    return levels.filter((l) => progress.value[l.id] && !seen.has(l.id)).map((l) => l.id);
  });
  // Bo'lim kartasidagi «Hikoya» — sahnani qayta ko'rish (kirish, bo'lim tugagan bo'lsa — keyin chiqish ham).
  const [scene, setScene] = useState<SceneRef | null>(null);
  const closeScene = () => {
    if (!scene) return;
    markSceneSeen(scene);
    const outro: SceneRef = { chapter: scene.chapter, kind: 'outro' };
    setScene(scene.kind === 'intro' && chapterDone(scene.chapter) ? outro : null);
  };

  useEffect(() => {
    // Hikoya qatorlari darajada darhol chiqishi uchun matnlar shu yerda oldindan yuklanadi.
    if (storyOn()) void preloadStory();
    markMapSeen(levels.filter((l) => progress.value[l.id]).map((l) => l.id));
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    // Navbatdagi daraja bo'limiga o'tish (birinchi bo'lim bo'lsa — joyida).
    const targetChapter = continueLevel().chapter;
    if (chapters[0]?.id !== targetChapter) {
      el.querySelector(`[data-chapter="${targetChapter}"]`)?.scrollIntoView({ block: 'start' });
    }
    const ro = new ResizeObserver(() => setWidth(el.clientWidth - MAP_INSET));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    ref.current?.querySelector(`[data-chapter="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const stars = totalStars.value;
  const solved = solvedCount.value;
  const perfectCount = levels.filter((l) => progress.value[l.id]?.stars === 3).length;
  const rankIdx = campaignRankIndex(stars, MAX_STARS);
  const rankTitle = t.chapters.ranks[rankIdx] ?? t.chapters.ranks[0];
  const pct = MAX_STARS ? Math.round((stars / MAX_STARS) * 100) : 0;
  const nextLv = continueLevel();
  const activeChapterId = nextLv.chapter;

  return (
    <div class="screen levels-screen">
      <TopBar title={t.chapters.title} onBack={() => go('')}>
        <span class="topbar-stars">{stars} ★</span>
      </TopBar>
      <div class="scroll">
        <nav class="chapter-jump" aria-label={t.chapters.jumpLabel}>
          <div class="chapter-jump-inner">
            {chapters.map((ch, ci) => {
              const open = chapterUnlocked(ch);
              const list = chapterLevels(ch.id);
              const chStars = chapterStars(ch);
              const maxCh = list.length * 3;
              const done = list.every((l) => !!progress.value[l.id]);
              const mastered = chStars === maxCh && maxCh > 0;
              const isActive = ch.id === activeChapterId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  class={`jump-pill${isActive ? ' active' : ''}${mastered ? ' mastered' : done ? ' done' : ''}${open ? '' : ' locked'}`}
                  title={`${ci + 1}. ${ch.title} (${t.chapters.chapterStars(chStars, maxCh)})`}
                  aria-label={`${ci + 1}. ${ch.title}`}
                  onClick={() => jumpTo(ch.id)}
                >
                  {ci + 1}
                </button>
              );
            })}
          </div>
        </nav>

        <div class="chapters" ref={ref}>
          <section class={`campaign-overview rank-${rankIdx}`}>
            <div class="campaign-top">
              <div class="campaign-rank">
                <span class={`rank-pill tier-${rankIdx}`}>
                  <Icon name={rankIdx >= 4 ? 'crown' : rankIdx >= 2 ? 'medal' : 'star'} />
                  {rankTitle}
                </span>
                <span class="campaign-pct">{pct}%</span>
              </div>
              <div class="campaign-actions">
                <button type="button" class="btn small ghost campaign-courses" onClick={() => go('courses')}>
                  <Icon name="book" /> {t.chapters.coursesLink}
                </button>
                {perfectCount < levels.length && (
                  <button type="button" class="btn small primary campaign-go" onClick={() => go(`level/${nextLv.id}`)}>
                    <Icon name="play" /> {t.chapters.continueBtn} #{levelNumber(nextLv)}
                  </button>
                )}
              </div>
            </div>
            <div class="campaign-bar" aria-hidden="true">
              <div class="campaign-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div class="campaign-stats">
              <div class="cstat">
                <span class="cstat-val">
                  {solved}/{levels.length}
                </span>
                <span class="cstat-lbl">{t.chapters.solvedLabel}</span>
              </div>
              <div class="cstat">
                <span class="cstat-val gold">
                  {stars}/{MAX_STARS} ★
                </span>
                <span class="cstat-lbl">{t.chapters.starsLabel}</span>
              </div>
              <div class="cstat">
                <span class="cstat-val">
                  {perfectCount}/{levels.length}
                </span>
                <span class="cstat-lbl">{t.chapters.perfectLabel}</span>
              </div>
            </div>
          </section>

          {chapters.map((ch, ci) => {
            const open = chapterUnlocked(ch);
            const list = chapterLevels(ch.id);
            const cols = mapColumns(width, list.length);
            const current = list.find((l) => levelUnlocked(l) && !progress.value[l.id]);
            const chStars = chapterStars(ch);
            const maxCh = list.length * 3;
            const chSolved = list.filter((l) => !!progress.value[l.id]).length;
            const mastered = open && chStars === maxCh && maxCh > 0;
            const chPct = maxCh ? Math.round((chStars / maxCh) * 100) : 0;
            const unlockPct = ch.unlockStars ? Math.min(100, Math.round((stars / ch.unlockStars) * 100)) : 100;
            return (
              <section
                key={ch.id}
                data-chapter={ch.id}
                class={`chapter${open ? '' : ' locked'}${mastered ? ' mastered' : ''}`}
              >
                <header>
                  <div>
                    <div class="chapter-num">{ci + 1}</div>
                    <div>
                      {storyPlace(ch.id) && <span class="chapter-place">{storyPlace(ch.id)}</span>}
                      <h2>{ch.title}</h2>
                      <p class="muted">{ch.description}</p>
                    </div>
                  </div>
                  <span class="chapter-stars">{t.chapters.chapterStars(chStars, maxCh)}</span>
                </header>
                {open ? (
                  <div class="ch-progress" aria-hidden="true">
                    <div
                      class={`ch-bar-fill${mastered ? ' mastered' : chSolved === list.length ? ' done' : ''}`}
                      style={{ width: `${chPct}%` }}
                    />
                  </div>
                ) : (
                  <>
                    <p class="lock-note">
                      <Icon name="lock" /> {t.chapters.locked(ch.unlockStars, stars)}
                    </p>
                    <div class="ch-progress lock-bar" aria-hidden="true">
                      <div class="ch-bar-fill unlock" style={{ width: `${unlockPct}%` }} />
                    </div>
                  </>
                )}
                <div class="level-map" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: `${TILE_GAP}px` }}>
                  {list.map((l, i) => {
                    const p = progress.value[l.id];
                    const can = levelUnlocked(l);
                    const cell = mapCell(i, list.length, cols);
                    const order = fresh.indexOf(l.id);
                    return (
                      <button
                        key={l.id}
                        class={`level-tile${p ? ' solved' : ''}${p?.stars === 3 ? ' perfect' : p ? ' optimizable' : ''}${
                          l === current ? ' current' : ''
                        }${assignedLevels.value.has(l.id) ? ' assigned' : ''}`}
                        style={{ gridRow: cell.row, gridColumn: cell.col }}
                        disabled={!can}
                        onClick={() => go(`level/${l.id}`)}
                      >
                        <span class="level-num">{levelNumber(l)}</span>
                        <span class="level-title">{l.title}</span>
                        <span class="tile-foot">
                          {p ? (
                            <>
                              <Stars n={p.stars} size="sm" />
                              <span
                                class={`tile-gates${p.stars === 3 ? ' perfect' : ' opt'}`}
                                title={p.stars < 3 ? t.chapters.optimizeHint : t.play.goal(l.goal)}
                              >
                                {p.gates}/{l.goal}
                              </span>
                            </>
                          ) : can ? (
                            <span class="tile-target">≤ {l.goal}</span>
                          ) : (
                            <span class="level-goal">
                              <Icon name="lock" />
                            </span>
                          )}
                        </span>
                        {can && <span class="node-led" aria-hidden="true" />}
                        {cell.link && (
                          <span
                            class={`link link-${cell.link}${p ? ' on' : ''}${order >= 0 ? ' fresh' : ''}`}
                            style={order >= 0 ? { animationDelay: `${0.25 + Math.min(order, 12) * 0.12}s` } : undefined}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
                {open && storyOn() && STORY_CHAPTERS.includes(ch.id) && sceneSeen({ chapter: ch.id, kind: 'intro' }) && (
                  <button class="btn small ghost story-btn" onClick={() => setScene({ chapter: ch.id, kind: 'intro' })}>
                    <Icon name="book" /> {t.story.replay}
                  </button>
                )}
                {open &&
                  (chapterDone(ch.id) ? (
                    <button
                      class={`btn small lesson-btn${lessonsRead.value.includes(ch.id) ? '' : ' new'}`}
                      onClick={() => go(`lesson/${ch.id}`)}
                    >
                      <Icon name="book" /> {t.lesson.button}
                    </button>
                  ) : (
                    <p class="muted small lesson-note">
                      {t.lesson.note(chSolved, list.length)}
                    </p>
                  ))}
              </section>
            );
          })}
        </div>
      </div>
      {scene && <StoryScene key={`${scene.chapter}:${scene.kind}`} scene={scene} onDone={closeScene} />}
    </div>
  );
}
