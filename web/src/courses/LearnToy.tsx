import { useState } from 'preact/hooks';
import { sfx } from '../audio';
import { lang } from '../i18n';
import type { ToyKind } from './types';

function BitBtn({ label, value, onToggle }: { label: string; value: number; onToggle: () => void }) {
  return (
    <button
      type="button"
      class={`toy-sw${value ? ' on' : ''}`}
      aria-pressed={value === 1}
      onClick={() => {
        sfx.toggle(value === 0);
        onToggle();
      }}
    >
      <span class="toy-sw-name">{label}</span>
      <span class="toy-sw-pill">{value}</span>
    </button>
  );
}

function LedOut({ label, value }: { label: string; value: number }) {
  return (
    <span class={`toy-led${value ? ' on' : ''}`}>
      <i class="toy-led-dot" aria-hidden="true" />
      <span class="toy-led-name">{label}</span>
      <b class="toy-led-val">{value}</b>
    </span>
  );
}

/** Har bir LearnStep ichida jonli bosib sinash mumkin bo'lgan kichik interaktiv o'yinchoq. */
export function LearnToy({ kind }: { kind: ToyKind }) {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [q, setQ] = useState(0);
  const [q2, setQ2] = useState(0);
  const [ticks, setTicks] = useState(0);
  const ru = lang.value === 'ru';

  const flip = (set: (fn: (v: number) => number) => void) => () => set((v) => v ^ 1);
  const isSeq = kind === 'DFF' || kind === 'BLINK' || kind === 'SHIFT2';

  const doTick = () => {
    setTicks((t) => {
      sfx.tick((t + 1) % 8);
      return t + 1;
    });
    if (kind === 'DFF') setQ(a);
    else if (kind === 'BLINK') setQ((prev) => a | prev);
    else if (kind === 'SHIFT2') {
      setQ2(q);
      setQ(a);
    }
  };

  const resetSeq = () => {
    setA(0);
    setQ(0);
    setQ2(0);
    setTicks(0);
    sfx.click();
  };

  let controls = <BitBtn label="A" value={a} onToggle={flip(setA)} />;
  let chip = 'SIM';
  let outs = <LedOut label="Q" value={a} />;
  let note = `A = ${a} → Q = ${a}`;
  let wireOn = a === 1;

  if (kind === 'bit') {
    chip = a ? '1 · TOK BOR' : '0 · TOK YO‘Q';
    if (ru) chip = a ? '1 · ЕСТЬ ТОК' : '0 · НЕТ ТОКА';
    outs = <LedOut label="Q" value={a} />;
    note = ru
      ? a
        ? 'Ток идёт — лампа горит (1)'
        : 'Тока нет — лампа выключена (0)'
      : a
        ? 'Tok oqmoqda — lampa yoniq (1)'
        : "Tok yo'q — lampa o'chiq (0)";
  } else if (kind === 'NOT') {
    const out = a ^ 1;
    chip = 'NOT';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `NOT(${a}) = ${out}`;
  } else if (kind === 'NOT2') {
    const mid = a ^ 1;
    chip = `NOT(${mid}) → NOT`;
    outs = <LedOut label="Q" value={a} />;
    note = `${a} → ${mid} → ${a}`;
  } else if (kind === 'AND') {
    const out = a & b;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'AND';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `${a} ∧ ${b} = ${out}`;
  } else if (kind === 'OR') {
    const out = a | b;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'OR';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `${a} ∨ ${b} = ${out}`;
  } else if (kind === 'AND3') {
    const mid = a & b;
    const out = mid & c;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
        <BitBtn label="C" value={c} onToggle={flip(setC)} />
      </>
    );
    chip = `AND(${mid}) → AND`;
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `(${a} ∧ ${b}) ∧ ${c} = ${out}`;
  } else if (kind === 'INHIBIT') {
    const out = a & (b ^ 1);
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'A ∧ ¬B';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `${a} ∧ ¬${b} = ${out}`;
  } else if (kind === 'NAND') {
    const out = (a & b) ^ 1;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'NAND';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `NAND(${a}, ${b}) = ${out}`;
  } else if (kind === 'DEMORGAN') {
    const left = (a | b) ^ 1;
    const right = (a ^ 1) & (b ^ 1);
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = '¬(A∨B) = ¬A∧¬B';
    outs = (
      <>
        <LedOut label="NOR" value={left} />
        <LedOut label="¬A∧¬B" value={right} />
      </>
    );
    wireOn = left === 1;
    note = ru ? `Оба всегда равны: ${left} = ${right}` : `Ikkalasi doim teng: ${left} = ${right}`;
  } else if (kind === 'XOR') {
    const out = a ^ b;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'XOR';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `${a} ⊕ ${b} = ${out}`;
  } else if (kind === 'XNOR') {
    const out = (a ^ b) ^ 1;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'XNOR';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = a === b ? (ru ? `${a} = ${b} → равны (1)` : `${a} = ${b} → teng (1)`) : ru ? `${a} ≠ ${b} → разные (0)` : `${a} ≠ ${b} → har xil (0)`;
  } else if (kind === 'HA') {
    const s = a ^ b;
    const cry = a & b;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'HALF ADDER';
    outs = (
      <>
        <LedOut label="S" value={s} />
        <LedOut label="C" value={cry} />
      </>
    );
    wireOn = s === 1 || cry === 1;
    note = `${a} + ${b} = ${cry}${s}₂ (${a + b})`;
  } else if (kind === 'MUX') {
    const out = c ? b : a;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
        <BitBtn label="S" value={c} onToggle={flip(setC)} />
      </>
    );
    chip = c ? 'MUX → B' : 'MUX → A';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = c ? `S=1 → Q = B = ${b}` : `S=0 → Q = A = ${a}`;
  } else if (kind === 'DEC1') {
    const y0 = a & (b ^ 1);
    const y1 = a & b;
    controls = (
      <>
        <BitBtn label="D" value={a} onToggle={flip(setA)} />
        <BitBtn label="S" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = 'DEMUX';
    outs = (
      <>
        <LedOut label="Y0" value={y0} />
        <LedOut label="Y1" value={y1} />
      </>
    );
    wireOn = y0 === 1 || y1 === 1;
    note = b ? `S=1 → D(${a}) → Y1` : `S=0 → D(${a}) → Y0`;
  } else if (kind === 'MAJ') {
    const sum = a + b + c;
    const out = sum >= 2 ? 1 : 0;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
        <BitBtn label="C" value={c} onToggle={flip(setC)} />
      </>
    );
    chip = `MAJ (${sum}/3)`;
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = ru ? `Голосов «1»: ${sum} из 3 → ${out}` : `«1» ovozlari: ${sum}/3 → ${out}`;
  } else if (kind === 'NAND_NOT') {
    const out = a ^ 1;
    chip = 'NAND(A,A)';
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `NAND(${a}, ${a}) = ${out} = ¬${a}`;
  } else if (kind === 'NAND_AND') {
    const mid = (a & b) ^ 1;
    const out = mid ^ 1;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = `NAND(${mid})→NOT`;
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `NAND(NAND(${a},${b})) = ${out} = AND`;
  } else if (kind === 'NAND_OR') {
    const na = a ^ 1;
    const nb = b ^ 1;
    const out = (na & nb) ^ 1;
    controls = (
      <>
        <BitBtn label="A" value={a} onToggle={flip(setA)} />
        <BitBtn label="B" value={b} onToggle={flip(setB)} />
      </>
    );
    chip = `NAND(${na},${nb})`;
    outs = <LedOut label="Q" value={out} />;
    wireOn = out === 1;
    note = `NAND(¬${a}, ¬${b}) = ${out} = OR`;
  } else if (kind === 'DFF') {
    controls = <BitBtn label="D" value={a} onToggle={flip(setA)} />;
    chip = 'DFF';
    outs = <LedOut label="Q" value={q} />;
    wireOn = q === 1;
    note = ru ? `Такт #${ticks}: внутри Q = ${q} (вход D = ${a})` : `Takt #${ticks}: xotirada Q = ${q} (kirish D = ${a})`;
  } else if (kind === 'BLINK') {
    controls = <BitBtn label="A" value={a} onToggle={flip(setA)} />;
    chip = 'OR → DFF';
    outs = <LedOut label="Q" value={q} />;
    wireOn = q === 1;
    note = ru
      ? `Такт #${ticks}: OR(${a}, ${q}) = ${a | q} → нажмите Такт`
      : `Takt #${ticks}: OR(${a}, ${q}) = ${a | q} → Takt bosing`;
  } else if (kind === 'SHIFT2') {
    controls = <BitBtn label="D" value={a} onToggle={flip(setA)} />;
    chip = `DFF1(${q}) → DFF2`;
    outs = <LedOut label="Q" value={q2} />;
    wireOn = q2 === 1;
    note = ru ? `Такт #${ticks}: конвейер [${a}] → [${q}] → [${q2}]` : `Takt #${ticks}: konveyer [${a}] → [${q}] → [${q2}]`;
  }

  return (
    <div class={`learn-toy${wireOn ? ' live' : ''}`}>
      <div class="toy-row">
        <div class="toy-inputs">{controls}</div>
        <div class={`toy-wire${a || b || c ? ' on' : ''}`} aria-hidden="true" />
        <div class="toy-chip">{chip}</div>
        <div class={`toy-wire${wireOn ? ' on' : ''}`} aria-hidden="true" />
        <div class="toy-outputs">{outs}</div>
      </div>
      {isSeq && (
        <div class="toy-seq-bar">
          <button type="button" class="btn small primary" onClick={doTick}>
            {ru ? 'Такт' : 'Takt'} ({ticks})
          </button>
          <button type="button" class="btn small ghost" onClick={resetSeq}>
            {ru ? 'Сброс' : 'Nolga'}
          </button>
        </div>
      )}
      <div class="toy-note">{note}</div>
    </div>
  );
}
