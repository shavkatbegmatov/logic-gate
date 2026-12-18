import { useEffect } from 'preact/hooks';
import { sfx } from '../audio';
import { t } from '../i18n';

export interface VictoryHeroProps {
  title: string;
  stars: number;
  gates: number;
  goal: number;
  /** Custom gate summary label (used by CustomScreen); defaults to t.success.gates(gates, goal). */
  gatesLabel?: string;
  /** True when player beat their previous personal record on this puzzle. */
  improved?: boolean;
  /** True when player beat custom puzzle author's gate count. */
  beatAuthor?: boolean;
  /** Whether to display optimization hint when stars < 3 (default true). */
  showHint?: boolean;
}

const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];

/** G'alaba oynasi sarlavhasi: tovushga sinxronlangan yulduzlar, uchqunlar va par shkalasi. */
export function VictoryHero({
  title,
  stars,
  gates,
  goal,
  gatesLabel,
  improved,
  beatAuthor,
  showHint = true,
}: VictoryHeroProps) {
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < stars; i++) {
      timers.push(setTimeout(() => sfx.star(i), 300 + i * 180));
    }
    return () => timers.forEach(clearTimeout);
  }, [stars]);

  const extra = gates - goal;
  const saved = goal - gates;
  const twoMax = goal + 2;
  const celebrate = stars === 3 || improved || beatAuthor;
  const sparkDelay = `${0.28 + Math.max(0, stars - 1) * 0.18}s`;
  const hasBadges = beatAuthor || (!beatAuthor && stars === 3) || improved;

  return (
    <div class="victory-hero">
      <div class="victory-stage" data-stars={stars}>
        {celebrate && (
          <div class="victory-sparks" aria-hidden="true">
            {SPARKS.map((deg, i) => (
              <span
                key={deg}
                class="vspark"
                style={{ '--ang': `${deg}deg`, '--d': `${i % 2 ? 56 : 72}px`, animationDelay: sparkDelay }}
              />
            ))}
          </div>
        )}
        <div class="victory-stars" aria-label={`${stars} / 3`}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              class={i < stars ? 'vstar on' : 'vstar'}
              style={i < stars ? { animationDelay: `${0.28 + i * 0.18}s` } : undefined}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <h2 class="success-title">{title}</h2>

      {hasBadges && (
        <div class="victory-badges">
          {beatAuthor ? (
            <span class="victory-badge good">{t.custom.beatAuthor}</span>
          ) : (
            stars === 3 && <span class="victory-badge gold">{t.success.perfect}</span>
          )}
          {improved && <span class="victory-badge good">{t.success.improved}</span>}
        </div>
      )}

      <div class={`par-meter tier-${stars}`}>
        <div class="par-meter-head">
          <span class="par-meter-gates">{gatesLabel ?? t.success.gates(gates, goal)}</span>
          {showHint && !beatAuthor && stars < 3 && extra > 0 && (
            <span class="par-delta trim">{t.success.trimFor3(extra)}</span>
          )}
          {saved > 0 && <span class="par-delta under">{t.success.underPar(saved)}</span>}
        </div>
        <div class="par-tiers" aria-hidden="true">
          <div class={`par-seg${stars === 3 ? ' active s3' : ''}`}>
            <span class="par-seg-stars">★★★</span>
            <span class="par-seg-lim">≤ {goal}</span>
          </div>
          <div class={`par-seg${stars === 2 ? ' active s2' : ''}`}>
            <span class="par-seg-stars">★★</span>
            <span class="par-seg-lim">≤ {twoMax}</span>
          </div>
          <div class={`par-seg${stars === 1 ? ' active s1' : ''}`}>
            <span class="par-seg-stars">★</span>
            <span class="par-seg-lim">{twoMax + 1}+</span>
          </div>
        </div>
      </div>

      {showHint && !beatAuthor && stars < 3 && <p class="muted par-tip">{t.success.tryFewer(goal)}</p>}
    </div>
  );
}
