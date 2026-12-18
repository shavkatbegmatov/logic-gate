import { Fragment, type ComponentChildren, type ComponentType } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { showToast } from '../components/Toast';
import { t } from '../i18n';
import { GATE_ARITY, gateOutputs, isBlock, sourcePort } from '../sim/types';
import { settings } from '../state';
import { activeBoardMode, activeTheme } from '../theme';
import type { Editor } from './editor';
import { BusInPin, BusOutPin } from './BusPins';
import { CHIP_CODE, GateShape } from './GateShape';
import { GATE_H, GATE_W, gateH, inputPortY, outputPortY, routeMid, wirePath } from './geometry';
import { blockText } from './shapes';
import { routeParts } from './routing';
import { capture, TRANSPOSE, useBoard2D } from './useBoard2D';

export { capture };

export interface BoardProps {
  editor: Editor;
  /** Joriy qator uchun kutilgan chiqishlar (darajada); qum qutida yo'q. */
  expected?: number[] | null;
  /** Telefonda maydon tepasini yopadigan panellar balandligi (vazifa qatori, o'quv banneri). */
  topInset?: number;
}

type Board3DProps = BoardProps & { onUnsupported?: () => void };

let LoadedReal2D: ComponentType<BoardProps> | null = null;
let Loaded3D: ComponentType<Board3DProps> | null = null;

/**
 * Maydon bo'lagi yuklanmadi — ko'pincha yangi versiya joylangandan keyin ochiq qolgan eski sahifa o'chirilgan
 * faylni so'raganda (yoki internet yo'q, service worker hali o'rnatilmagan). Avval jim edi: «3D» tugmasi yoniq,
 * maydon esa 2D, kamera tugmalari ishlamaydi. Xabar har bo'lak uchun bir marta; brauzer muvaffaqiyatsiz
 * import'ni sahifa yangilanguncha eslab qoladi.
 */
const warned = new Set<string>();
const loadFailed = (which: string) => {
  if (warned.has(which)) return;
  warned.add(which);
  // Yangi deploydan keyin ochiq qolgan eski sahifada chunk hash eskirgan bo'lishi mumkin — bir marta yangilab ko'ramiz.
  try {
    if (which === 'real2d' && !sessionStorage.getItem('lg.chunk-reload')) {
      sessionStorage.setItem('lg.chunk-reload', '1');
      location.reload();
      return;
    }
  } catch {
    // sessionStorage yopiq bo'lsa — oddiy xabar.
  }
  showToast(t.loadFailed, 'error', 5000);
};

export function Board(props: BoardProps) {
  const mode = activeBoardMode.value;
  const [, bump] = useState(0);

  useEffect(() => {
    let alive = true;
    if (mode === 'real2d' && !LoadedReal2D) {
      import('./BoardReal2D')
        .then((m) => {
          LoadedReal2D = m.BoardReal2D;
          if (alive) bump((n) => n + 1);
        })
        // Sxema ko'rinishi o'rnida qoladi (u bosh bo'lakda).
        .catch(() => loadFailed('real2d'));
    } else if (mode === 'real3d' && !Loaded3D) {
      import('./three/Board3D')
        .then((m) => {
          Loaded3D = m.Board3D;
          if (alive) bump((n) => n + 1);
        })
        .catch(() => {
          loadFailed('real3d');
          // Tugmalar holati ko'rinishga mos bo'lsin: 2D Real (yoki u ham yuklanmasa — sxema).
          if (alive && settings.peek().boardMode === 'real3d') settings.value = { ...settings.peek(), boardMode: 'real2d' };
        });
    }
    return () => {
      alive = false;
    };
  }, [mode]);

  if (mode === 'real3d' && Loaded3D) {
    return (
      <Loaded3D
        {...props}
        onUnsupported={() => {
          showToast(t.play.view.noWebgl, 'info', 4500);
          settings.value = { ...settings.value, boardMode: 'real2d' };
        }}
      />
    );
  }
  if ((mode === 'real2d' || mode === 'real3d') && LoadedReal2D) {
    return <LoadedReal2D {...props} />;
  }
  return <BoardSchematic {...props} />;
}

/** Klassik yengil chizma muharriri (Daftar/Chizma va tezkor boshlanish uchun). */
function BoardSchematic({ editor, expected, topInset = 0 }: BoardProps) {
  const b = useBoard2D(editor, expected, topInset);
  const a11y = t.play.a11y;
  const chip = activeTheme.value === 'haqiqiy';
  const cut = activeTheme.value === 'chizma' ? 0 : undefined;

  const upright = (x: number, y: number, children: ComponentChildren, vx = x, vy = y) => (
    <g transform={b.vertical ? `translate(${vx},${vy}) ${TRANSPOSE}` : `translate(${x},${y})`}>{children}</g>
  );

  const label = (cls: string, x: number, y: number, text: ComponentChildren, vx = x, vy = y) =>
    b.vertical ? (
      <text class={cls} transform={`translate(${vx},${vy}) ${TRANSPOSE}`}>
        {text}
      </text>
    ) : (
      <text class={cls} x={x} y={y}>
        {text}
      </text>
    );

  let deleteAt = b.gateDeleteAt;
  const tags: ComponentChildren[] = [];
  const hopOverpasses: ComponentChildren[] = [];
  const dotPts = b.routed.dots.map((d) => d.at);
  const wireEls = b.routed.order.map((i) => {
    const w = b.wires[i];
    const route = b.routed.routes[i];
    // Shinaning qolgan bitlari — boshi bilan bitta qalin sim.
    if (!w || !route || b.bund.rep[i] !== i) return null;
    const { d, hopArcD } = routeParts(route, b.routed.hops[i], b.sharp, cut, dotPts);
    const live = b.reached(w.from, 1);
    const bus = b.busWireValue(i);
    const on = live && (bus === undefined ? b.values.get(w.from) === 1 : !!bus);
    if (bus !== undefined) {
      const m = routeMid(route);
      tags.push(
        <g key={`tag${i}`} class={`bus-tag${on ? ' on' : ''}${live ? '' : ' idle'}`} transform={`translate(${m.x},${m.y})`}>
          <rect x={-12} y={-9} width={24} height={18} rx={9} />
          {upright(0, 0, <text>{live && bus !== null ? bus : '–'}</text>)}
        </g>,
      );
    }
    const front = b.wave !== null && b.stepOf(w.from, 1) === b.wave;
    const selected = b.sel?.kind === 'wire' && b.sel.index === i;
    if (selected) {
      const m = routeMid(route);
      // Shina simida o'rtada son turadi — o'chirish tugmasi undan nariroqda.
      const off = bus === undefined ? 14 : 26;
      deleteAt = { x: m.x, y: m.y + (b.vertical ? off : -off) };
    }
    const wireCls = `wire${bus !== undefined ? ' bus' : ''}${on ? ' on' : ''}${selected ? ' sel' : ''}${live ? '' : ' idle'}${front ? ' front' : ''}${b.hiNet === w.from ? ' net-hi' : ''}`;
    if (b.routed.backHops[i]?.some((s) => s.length)) {
      const back = routeParts(route, b.routed.backHops[i], b.sharp, cut, dotPts);
      if (back.hopD) {
        hopOverpasses.push(
          <g key={`hop-${w.from}>${w.to}`} class={`${wireCls} wire-overpass`} pointer-events="none">
            <path class="wire-hop-gap" d={back.hopArcD} />
            <path class="wire-line" d={back.hopD} />
          </g>,
        );
      }
    }
    return (
      <g
        key={`${w.from}>${w.to}`}
        class={wireCls}
        data-kind="wire"
        data-index={i}
        data-net={w.from}
      >
        <path class="wire-hit" d={d} />
        {hopArcD && <path class="wire-hop-gap" d={hopArcD} />}
        {on && <path class="wire-glow" d={d} />}
        <path class="wire-line" d={d} />
      </g>
    );
  });

  const port = (id: string, x: number, y: number, src: boolean, connected: boolean, on: boolean, name: string) => (
    <g
      class={`port ${src ? 'src' : 'sink'}${b.busPort(id) ? ' bus' : ''}${connected ? ' linked' : ''}${on ? ' on' : ''}${b.active === id ? ' active' : ''}${b.portState(id)}`}
      data-kind="port"
      data-port={id}
      data-net={src ? id : b.drivers.get(id)}
      transform={`translate(${x},${y})`}
      tabindex={0}
      role="button"
      aria-pressed={b.pending === id}
      aria-label={`${name}${connected ? `, ${a11y.linked}` : ''}${b.pending === id ? `. ${a11y.wiring}` : ''}`}
      onKeyDown={(e) => b.onPortKey(e, id)}
    >
      <circle class="port-hit" r={15} />
      <circle class="port-dot" r={b.busPort(id) ? 7.5 : 5.5} />
    </g>
  );

  return (
    <div class="board" ref={b.wrapRef}>
      <svg
        ref={b.svgRef}
        class={`board-svg ${b.targetClass}${b.moving.value ? ' moving' : ''}`}
        role="group"
        aria-label={a11y.board}
        tabindex={-1}
        onPointerDown={b.onDown}
        onPointerMove={b.onMove}
        onPointerUp={b.onUp}
        onPointerCancel={b.onUp}
        onPointerOver={b.onOver}
        onPointerLeave={b.onLeave}
        onWheel={b.onWheel}
        onContextMenu={(e) => e.preventDefault()}
      >
        <defs>
          <pattern id="grid" width={24} height={24} patternUnits="userSpaceOnUse">
            <circle cx={12} cy={12} r={1.1} class="grid-dot" />
            <path d="M24,0 H0 V24" class="grid-line" />
          </pattern>
          <filter id="sketch" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={1} seed={7} />
            <feDisplacementMap in="SourceGraphic" scale={2.6} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g transform={`translate(${b.view.tx},${b.view.ty}) scale(${b.view.s})${b.vertical ? ` ${TRANSPOSE}` : ''}`}>
          <rect class="board-bg" x={-5000} y={-5000} width={10000} height={10000} fill="url(#grid)" />

          <g class="wires">
            {wireEls}
            {b.routed.dots.map(({ net, at }) => {
              const live = b.reached(net, 1);
              const on = live && b.values.get(net) === 1;
              return <circle key={`${net}@${at.x},${at.y}`} class={`wire-dot${on ? ' on' : ''}${live ? '' : ' idle'}${b.hiNet === net ? ' net-hi' : ''}`} cx={at.x} cy={at.y} r={4} />;
            })}
            {hopOverpasses}
            {tags}
          </g>

          {b.gates.map((g) => {
            const live = b.reached(g.id, 0);
            const on = live && b.values.get(g.id) === 1;
            const selected = b.sel?.kind === 'gate' && b.sel.id === g.id;
            return (
              <g
                key={g.id}
                class={`gate${on ? ' on' : ''}${selected ? ' sel' : ''}${b.highlight === g.id ? ' err' : ''}${live ? '' : ' idle'}`}
                transform={`translate(${g.x},${g.y})`}
              >
                <g
                  data-kind="gate"
                  data-id={g.id}
                  tabindex={0}
                  role="button"
                  aria-pressed={selected}
                  aria-label={a11y.gate(b.gateName.get(g.id)!)}
                  onKeyDown={(e) => b.onGateKey(e, g)}
                >
                  <rect class="gate-hit" x={4} y={-2} width={GATE_W - 8} height={gateH(g) + 4} rx={8} />
                  <GateShape type={g.type} chip={chip} />
                  {isBlock(g.type) ? (
                    <>
                      {label('gate-label block-label', 36, gateH(g) / 2, blockText(g.type))}
                      {b.blockLabels(g).ins.map((n, i) => n && <Fragment key={`i${i}`}>{label('block-pin', 15, inputPortY(g, i), n)}</Fragment>)}
                      {b.blockLabels(g).outs.map(
                        (n, k) => n && <Fragment key={`o${k}`}>{label('block-pin block-pin-out', 57, outputPortY(g, k), n)}</Fragment>,
                      )}
                    </>
                  ) : g.type === 'DFF' ? (
                    <>
                      {label('gate-label', 36, GATE_H / 2 - 6, g.type, 29, GATE_H / 2)}
                      {label('gate-sub', 36, GATE_H / 2 + 9, b.states.get(g.id), 45, GATE_H / 2)}
                    </>
                  ) : chip ? (
                    <>
                      {label('gate-label', 36, 19, g.type, 30, GATE_H / 2)}
                      {label('chip-code', 36, 33, CHIP_CODE[g.type], 44, GATE_H / 2)}
                    </>
                  ) : (
                    label('gate-label', g.type === 'NOT' ? 28 : 32, GATE_H / 2, g.type)
                  )}
                </g>
                {Array.from({ length: GATE_ARITY[g.type] }, (_, i) =>
                  b.hidden(`${g.id}:${i}`)
                    ? null
                    : port(`${g.id}:${i}`, 0, inputPortY(g, i), false, b.driven.has(`${g.id}:${i}`), false, a11y.gateIn(b.gateName.get(g.id)!, i)),
                )}
                {Array.from({ length: gateOutputs(g.type) }, (_, k) => {
                  const id = sourcePort(g.id, k);
                  if (b.hidden(id)) return null;
                  const outOn = b.reached(id, 0) && b.values.get(id) === 1;
                  const name = isBlock(g.type) ? `${b.gateName.get(g.id)!} ${b.blockOutName(g, k)}` : b.gateName.get(g.id)!;
                  return port(id, GATE_W, outputPortY(g, k), true, b.usedSources.has(id), outOn, a11y.gateOut(name));
                })}
              </g>
            );
          })}

          {b.inGroups.map((group) => {
            if (group.bus) return <BusInPin key={`in:${group.name}`} b={b} group={group} port={port} />;
            const name = group.name;
            const k = group.idx[0];
            const p = b.lay.inputs.get(name)!;
            const on = b.bits[k] === 1;
            return (
              <g key={`in:${name}`} class={`pin pin-in${on ? ' on' : ''}`} transform={`translate(${p.x},${p.y})`}>
                <g
                  data-kind="pin"
                  data-pin={k}
                  class="pin-body"
                  tabindex={0}
                  role="switch"
                  aria-checked={on}
                  aria-label={name}
                  onKeyDown={(e) => b.onPinKey(e, k)}
                >
                  <rect x={-78} y={-20} width={64} height={40} rx={9} />
                  {label('pin-name', -64, 0, name)}
                  {upright(
                    -34,
                    0,
                    <g class="switch">
                      <rect class="sw-track" x={-14} y={-8} width={28} height={16} rx={8} />
                      <g class="sw-knob" style={{ transform: `translateX(${on ? 6 : -6}px)` }}>
                        <circle r={7} />
                        <text class="sw-val">{on ? 1 : 0}</text>
                      </g>
                    </g>,
                  )}
                </g>
                <line class="lead" x1={-14} y1={0} x2={0} y2={0} />
                {port(`in:${name}`, 0, 0, true, b.usedSources.has(`in:${name}`), on, a11y.source(name))}
              </g>
            );
          })}

          {b.outGroups.map((group) => {
            if (group.bus) return <BusOutPin key={`out:${group.name}`} b={b} group={group} port={port} />;
            const name = group.name;
            const i = group.idx[0];
            const p = b.lay.outputs.get(name)!;
            const src = b.drivers.get(`out:${name}`);
            const v = src === undefined || b.reached(src, 2) ? b.outputs[i] : null;
            const exp = expected?.[i];
            const state = exp === undefined || v === null ? '' : v === exp ? ' good' : ' bad';
            return (
              <g
                key={`out:${name}`}
                class={`pin pin-out${v === 1 ? ' on' : ''}${state}${b.highlight === name ? ' err' : ''}`}
                transform={`translate(${p.x},${p.y})`}
              >
                <line class="lead" x1={0} y1={0} x2={14} y2={0} />
                <rect class="pin-box" x={14} y={-20} width={60} height={40} rx={9} />
                {label('pin-name', 30, 0, name)}
                {upright(
                  56,
                  0,
                  <g class="lamp-g">
                    <circle class="lamp-halo" r={15} />
                    <path class="lamp-rays" d="M-9,-11 l-3,-4 M0,-13 v-5 M9,-11 l3,-4" />
                    <circle class="lamp-bezel" r={10} />
                    <circle class="lamp" r={7} />
                    <path class="lamp-x" d="M-7,-7 L7,7 M7,-7 L-7,7" />
                    <circle class="lamp-shine" cx={-2.5} cy={-2.5} r={2} />
                  </g>,
                )}
                {exp !== undefined && label('pin-exp', 44, 32, `${t.play.expected.toLowerCase()}: ${exp}`, 90, 0)}
                {port(`out:${name}`, 0, 0, false, b.driven.has(`out:${name}`), v === 1, a11y.output(name))}
              </g>
            );
          })}

          {b.ghost.value && <path class={`wire-ghost${b.snapTarget ? ' snapped' : ''}`} d={wirePath(b.ghost.value.a, b.ghost.value.b)} />}

          {deleteAt && (
            <g
              class="delete-btn"
              data-kind="delete"
              transform={`translate(${deleteAt.x},${deleteAt.y})`}
              tabindex={0}
              role="button"
              aria-label={t.play.remove}
              onKeyDown={b.onDeleteKey}
            >
              <title>{t.play.remove}</title>
              <circle r={13} />
              <path d="M-4.5,-4.5 L4.5,4.5 M4.5,-4.5 L-4.5,4.5" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
