import { useSignal } from '@preact/signals';
import { sfx } from '../audio';
import { CHIP_CODE, GateShape } from '../board/GateShape';
import { SHAPES } from '../board/shapes';
import { t } from '../i18n';
import { activeBoardMode, activeTheme, isAaaTheme } from '../theme';

/**
 * Bosh sahifadagi ishlaydigan sxema: ikki kalit, AND elementi va chiroq — o'yinning belgisi ham, birinchi
 * tajribasi ham. Ikkala kalit yoqilsa chiroq yonadi. Hech narsa saqlanmaydi: har ochilishda o'chiq holatda.
 * AAA uslublarda haqiqiy plata, SPDT tumblerlar, 74HC08 mikrosxema va 5mm optik LED bilan chiziladi.
 */
export function HeroGate() {
  const bits = useSignal([0, 0]);
  const [a, b] = bits.value;
  const on = a + b === 2;
  const theme = activeTheme.value;
  const realLook = activeBoardMode.value !== 'schematic' && isAaaTheme(theme);
  const chip = theme === 'haqiqiy' || realLook;
  const square = theme === 'chizma';

  const toggle = (i: number) => {
    const next = 1 - bits.value[i];
    bits.value = bits.value.map((v, k) => (k === i ? next : v));
    sfx.toggle(next === 1);
  };

  const wire = (d: string, lit: number | boolean) => (
    <g class={`wire${lit ? ' on' : ''}`}>
      {realLook && <path class="real-wire-base" d={d} />}
      {lit ? <path class="wire-glow" d={d} /> : null}
      <path class="wire-line" d={d} />
      {realLook && <path class="real-wire-spec" d={d} />}
      {realLook && lit ? <path class="real-wire-pulse" d={d} /> : null}
    </g>
  );

  const pad = (x: number, y: number, lit: number | boolean) => (
    <g class={`port${lit ? ' on' : ''}`}>
      {realLook && <circle class="real-ic-pad" cx={x} cy={y} r={5} fill="url(#h-pad)" />}
      <circle class="port-dot" cx={x} cy={y} r={4} />
    </g>
  );

  return (
    <div class="hero">
      <svg class="hero-svg" viewBox="0 0 210 60" role="group" aria-label={t.home.heroLabel}>
        {realLook && (
          <defs>
            <linearGradient id="h-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--shine)', stopOpacity: 0.14 }} />
              <stop offset="55%" style={{ stopColor: 'var(--shine)', stopOpacity: 0.02 }} />
              <stop offset="100%" style={{ stopColor: 'var(--shadow)', stopOpacity: 0.3 }} />
            </linearGradient>
            <linearGradient id="h-metal" x1="12%" y1="10%" x2="88%" y2="90%">
              <stop offset="0%" style={{ stopColor: 'var(--shine)', stopOpacity: 0.96 }} />
              <stop offset="28%" style={{ stopColor: 'var(--lead)', stopOpacity: 1 }} />
              <stop offset="62%" style={{ stopColor: 'var(--knob-ink)', stopOpacity: 0.92 }} />
              <stop offset="100%" style={{ stopColor: 'var(--bezel)', stopOpacity: 0.96 }} />
            </linearGradient>
            <radialGradient id="h-pad" cx="35%" cy="32%" r="70%">
              <stop offset="0%" style={{ stopColor: 'var(--shine)', stopOpacity: 0.65 }} />
              <stop offset="38%" style={{ stopColor: 'var(--copper)', stopOpacity: 1 }} />
              <stop offset="84%" style={{ stopColor: 'var(--bronze)', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: 'var(--bezel)', stopOpacity: 0.95 }} />
            </radialGradient>
            <radialGradient id="h-led-off" cx="35%" cy="32%" r="72%">
              <stop offset="0%" style={{ stopColor: 'var(--lead)', stopOpacity: 0.36 }} />
              <stop offset="42%" style={{ stopColor: 'var(--gate-on-fill)', stopOpacity: 0.9 }} />
              <stop offset="82%" style={{ stopColor: 'var(--gate-fill)', stopOpacity: 0.98 }} />
              <stop offset="100%" style={{ stopColor: 'var(--knob-ink)', stopOpacity: 1 }} />
            </radialGradient>
            <radialGradient id="h-led-on" cx="44%" cy="42%" r="62%">
              <stop offset="0%" style={{ stopColor: 'var(--shine)', stopOpacity: 1 }} />
              <stop offset="24%" style={{ stopColor: 'var(--pulse)', stopOpacity: 1 }} />
              <stop offset="58%" style={{ stopColor: 'var(--lamp-on)', stopOpacity: 1 }} />
              <stop offset="92%" style={{ stopColor: 'var(--on)', stopOpacity: 1 }} />
            </radialGradient>
            <radialGradient id="h-led-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" style={{ stopColor: 'var(--lamp-on)', stopOpacity: 0.65 }} />
              <stop offset="38%" style={{ stopColor: 'var(--on)', stopOpacity: 0.22 }} />
              <stop offset="100%" style={{ stopColor: 'var(--on)', stopOpacity: 0 }} />
            </radialGradient>
            <pattern id="h-grid" width={12} height={12} patternUnits="userSpaceOnUse">
              <path d="M12,0 H0 V12" fill="none" stroke="var(--grid)" stroke-width={0.5} opacity={0.4} />
              <circle cx={6} cy={6} r={0.85} fill="var(--copper)" opacity={0.28} />
            </pattern>
          </defs>
        )}

        {realLook && (
          <g pointer-events="none">
            <rect class="real-slab" x={2} y={2} width={206} height={56} rx={10} />
            <rect class="real-slab-tex" x={2} y={2} width={206} height={56} rx={10} fill="url(#h-grid)" opacity={0.45} />
            <rect class="real-slab-tex" x={2} y={2} width={206} height={56} rx={10} fill="url(#h-sheen)" />
            <rect class="real-slab-bevel" x={3.5} y={3.5} width={203} height={53} rx={8.5} />
            {[
              [7, 7],
              [203, 7],
              [7, 53],
              [203, 53],
            ].map(([sx, sy]) => (
              <g key={`${sx},${sy}`} transform={`translate(${sx},${sy})`}>
                <circle class="real-screw-pad" r={2.6} fill="url(#h-pad)" />
                <circle class="real-screw-ring" r={1.85} fill="url(#h-metal)" />
                <line class="real-screw-slot" x1={-1.1} y1={-0.7} x2={1.1} y2={0.7} />
              </g>
            ))}
            <text class="hero-silk" x={176} y={9.5} text-anchor="middle">
              FR-4 // AND
            </text>
          </g>
        )}

        {/* Yo'llar: kalitlardan elementga 45° burilish bilan (maydondagi kabi), elementdan chiroqqa. */}
        {wire(square ? 'M52,14 H66 V18 H84' : 'M52,14 H62 L66,18 H84', a)}
        {wire(square ? 'M52,46 H66 V42 H84' : 'M52,46 H62 L66,42 H84', b)}
        {wire('M156,30 H172', on)}

        <g class={`gate${on ? ' on' : ''}`} transform="translate(84,6)">
          <GateShape type="AND" chip={chip} />
          {realLook ? (
            <>
              <rect x={14} y={3} width={44} height={42} rx={4} fill="url(#h-sheen)" pointer-events="none" />
              <g class="real-ic-sym" transform="translate(24,5) scale(0.32)">
                <path d={SHAPES.AND.body} />
              </g>
              <text class="gate-label" x={36} y={29}>
                AND
              </text>
              <text class="chip-code" x={36} y={39}>
                {CHIP_CODE.AND}
              </text>
              <circle class="real-ic-led-halo" cx={52} cy={24} r={4.5} fill="url(#h-led-halo)" />
              <circle class="real-ic-led" cx={52} cy={24} r={2} />
            </>
          ) : (
            <text class="gate-label" x={chip ? 36 : 32} y={24}>
              AND
            </text>
          )}
          {/* Kontaktlar: sim element uchiga ulangan joy (maydondagi nuqtalar). */}
          {pad(0, 12, a)}
          {pad(0, 36, b)}
          {pad(72, 24, on)}
        </g>

        {realLook ? (
          <g class={`pin-out${on ? ' on' : ''}`} transform="translate(186,30)">
            <circle class="real-lamp-halo" r={17} fill="url(#h-led-halo)" />
            <circle class="lamp-bezel real-lamp-bezel" r={12.5} fill="url(#h-metal)" />
            <circle class="real-lamp-knurl" r={11.4} />
            <circle class="real-lamp-bezel-inner" r={10.3} />
            <circle class="hero-led-dome" r={9.2} />
            <g class="real-led-internals">
              <path class="real-led-anvil" d="M-5.2,-2 L-1.4,-2.4 L-0.5,-1.1 L-0.5,1.1 L-1.4,2.4 L-5.2,2 Z" />
              <path class="real-led-post" d="M1.3,-1.6 L4.9,-1.3 L4.9,1.3 L1.3,1.6 Z" />
            </g>
            <circle class="real-led-die" r={2.5} />
            <path class="real-lamp-crescent" d="M-5.6,-2.4 A6.2,6.2 0 0 1 2.4,-5.6" />
          </g>
        ) : (
          <g class={`pin-out${on ? ' on' : ''}`} transform="translate(186,30) scale(1.35)">
            <circle class="lamp-halo" r={15} />
            <path class="lamp-rays" d="M-9,-11 l-3,-4 M0,-13 v-5 M9,-11 l3,-4" />
            <circle class="lamp-bezel" r={10} />
            <circle class="lamp" r={7} />
            <path class="lamp-x" d="M-7,-7 L7,7 M7,-7 L-7,7" />
            <circle class="lamp-shine" cx={-2.5} cy={-2.5} r={2} />
          </g>
        )}

        {['A', 'B'].map((name, i) => {
          const v = bits.value[i];
          return (
            <g
              key={name}
              class={`hero-switch pin-in${v ? ' on' : ''}`}
              transform={`translate(0,${14 + i * 32})`}
              role="switch"
              // SVG'da atribut kichik harf bilan (Board.tsx dagi kabi).
              tabindex={0}
              aria-checked={v === 1}
              aria-label={name}
              onClick={() => toggle(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle(i);
                }
              }}
            >
              {/* Barmoq uchun kattaroq bosish maydoni. */}
              <rect y={-15} width={58} height={30} fill="transparent" />
              {realLook ? (
                <>
                  <rect class="hero-sw-box" x={6} y={-10} width={46} height={20} rx={4} />
                  <text class="hero-sw-name" x={14} y={0.5}>
                    {name}
                  </text>
                  <circle class="hero-sw-led" cx={22} cy={-5.5} r={1.6} />
                  <g transform="translate(36,0)">
                    <circle cx={0} cy={0} r={6} fill="var(--knob-ink)" />
                    <circle cx={0} cy={0} r={4.6} fill="url(#h-metal)" />
                    <line
                      x1={0}
                      y1={0}
                      x2={v ? 4.4 : -4.4}
                      y2={0}
                      stroke="url(#h-metal)"
                      stroke-width={2.6}
                      stroke-linecap="round"
                    />
                    <g class="hero-bat" style={{ transform: `translateX(${v ? 4.4 : -4.4}px)` }}>
                      <circle class="real-tog-shadow" cx={1.3} cy={1.7} r={3.2} />
                      <circle cx={0} cy={0} r={3.2} fill="url(#h-metal)" />
                      <circle class="real-tog-spec" cx={-0.9} cy={-0.9} r={1} />
                    </g>
                  </g>
                </>
              ) : (
                <>
                  <text class="gate-label" x={11} y={0}>
                    {name}
                  </text>
                  <g class="switch" transform="translate(36,0) scale(1.22)">
                    <rect class="sw-track" x={-14} y={-8} width={28} height={16} rx={8} />
                    <g class="sw-knob" style={{ transform: `translateX(${v ? 6 : -6}px)` }}>
                      <circle r={7} />
                      <text class="sw-val">{v}</text>
                    </g>
                  </g>
                </>
              )}
            </g>
          );
        })}
      </svg>
      <p class={`hero-hint${on ? ' on' : ''}`} aria-live="polite">
        {on ? t.home.heroOn : t.home.heroHint}
      </p>
    </div>
  );
}
