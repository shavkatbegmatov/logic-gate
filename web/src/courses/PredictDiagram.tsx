import { lang } from '../i18n';
import type { PredictVisual } from './types';

/** Predict bosqichidagi aniq, yengil mini-sxema ko'rinishi. */
export function PredictDiagram({ visual, revealed, answerLabel }: { visual: PredictVisual; revealed: boolean; answerLabel: string }) {
  const l = lang.value === 'ru' ? 'ru' : 'uz';
  const outClass = `pd-out${revealed ? ' revealed' : ''}`;
  const outText = revealed ? answerLabel : '?';

  if (visual.kind === 'wire') {
    return (
      <div class="predict-diagram">
        <div class={`pd-pin${visual.a ? ' on' : ''}`}>A = {visual.a}</div>
        <div class={`pd-wire${visual.a ? ' on' : ''}`} aria-hidden="true" />
        <div class={outClass}>Q = {outText}</div>
      </div>
    );
  }

  if (visual.kind === 'gate1') {
    return (
      <div class="predict-diagram">
        <div class={`pd-pin${visual.a ? ' on' : ''}`}>A = {visual.a}</div>
        <div class={`pd-wire${visual.a ? ' on' : ''}`} aria-hidden="true" />
        <div class="pd-chip">{visual.gate}</div>
        <div class={`pd-wire${revealed ? ' on' : ''}`} aria-hidden="true" />
        <div class={outClass}>Q = {outText}</div>
      </div>
    );
  }

  if (visual.kind === 'chain') {
    return (
      <div class="predict-diagram pd-wrap">
        <div class={`pd-pin${visual.a ? ' on' : ''}`}>A = {visual.a}</div>
        {visual.gates.map((g, i) => (
          <div key={i} class="pd-seg">
            <div class="pd-wire" aria-hidden="true" />
            <div class="pd-chip">{g}</div>
          </div>
        ))}
        <div class={`pd-wire${revealed ? ' on' : ''}`} aria-hidden="true" />
        <div class={outClass}>Q = {outText}</div>
      </div>
    );
  }

  if (visual.kind === 'gate2') {
    return (
      <div class="predict-diagram">
        <div class="pd-stack">
          <div class={`pd-pin${visual.a ? ' on' : ''}`}>A = {visual.a}</div>
          <div class={`pd-pin${visual.b ? ' on' : ''}`}>B = {visual.b}</div>
        </div>
        <div class={`pd-wire${visual.a || visual.b ? ' on' : ''}`} aria-hidden="true" />
        <div class="pd-chip">{visual.gate}</div>
        <div class={`pd-wire${revealed ? ' on' : ''}`} aria-hidden="true" />
        <div class={outClass}>Q = {outText}</div>
      </div>
    );
  }

  if (visual.kind === 'mystery') {
    const names = visual.inputs[0] === 1 ? ['A'] : ['A', 'B'];
    return (
      <div class="predict-diagram pd-mystery">
        <div class="pd-chip mystery">? {l === 'ru' ? 'ЧИП' : 'CHIP'}</div>
        <table class="pd-table">
          <thead>
            <tr>
              {names.map((n) => (
                <th key={n}>{n}</th>
              ))}
              <th>Q</th>
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((r, i) => (
              <tr key={i}>
                {r.ins.map((v, j) => (
                  <td key={j} class={v ? 'on' : ''}>
                    {v}
                  </td>
                ))}
                <td class={r.out ? 'on q' : 'q'}>{r.out}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (visual.kind === 'combo') {
    return (
      <div class="predict-diagram pd-col">
        <span class="pd-label">{visual.label[l]}</span>
        <div class="pd-flow">
          {visual.chips.map((c, i) => (
            <div key={i} class="pd-seg">
              {i > 0 && <div class="pd-wire" aria-hidden="true" />}
              <div class="pd-chip stacked">
                <strong>{c.name}</strong>
                <small>{c.inText}</small>
              </div>
            </div>
          ))}
          <div class={`pd-wire${revealed ? ' on' : ''}`} aria-hidden="true" />
          <div class={outClass}>
            {visual.outLabel}: {outText}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div class="predict-diagram pd-col">
      <span class="pd-label">{visual.rule[l]}</span>
      <div class="pd-flow">
        <div class={`pd-pin${visual.prevQ ? ' on' : ''}`}>Q = {visual.prevQ}</div>
        <div class={`pd-pin${visual.inputVal ? ' on' : ''}`}>
          {visual.inputName} = {visual.inputVal}
        </div>
        <div class="pd-chip">{l === 'ru' ? 'ТАКТ ↻' : 'TAKT ↻'}</div>
        <div class={outClass}>Q⁺ = {outText}</div>
      </div>
    </div>
  );
}
