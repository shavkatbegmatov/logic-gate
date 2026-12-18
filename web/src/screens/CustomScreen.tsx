import { useSignal } from '@preact/signals';
import { useMemo } from 'preact/hooks';
import { Editor } from '../board/editor';
import { outputColumn } from '../board/geometry';
import { GateIntro } from '../components/GateIntro';
import { ShareButtons } from '../components/ShareButtons';
import { VictoryHero } from '../components/VictoryHero';
import { Modal, TopBar } from '../components/ui';
import { customLevel, customStore, decodePuzzle, recordCustom, type CustomPuzzle } from '../custom';
import { t } from '../i18n';
import { go } from '../router';
import { emptyCircuit, type Level } from '../sim/types';
import { getDraft, markIntroSeen, seenIntro, setDraft } from '../state';
import { Workbench, type Solved } from './Workbench';

interface Result {
  stars: number;
  gates: number;
  improved: boolean;
  prevGates?: number;
}

/** Do'st yuborgan masala: havoladagi kod o'qiladi va oddiy daraja kabi yechiladi. */
export function CustomScreen({ code }: { code: string }) {
  const puzzle = useMemo(() => decodePuzzle(code), [code]);
  if (!puzzle) {
    return (
      <div class="screen">
        <TopBar title={t.custom.untitled} onBack={() => go('')} />
        <div class="scroll">
          <div class="narrow">
            <div class="card">
              <p>{t.custom.bad}</p>
              <button class="btn primary" onClick={() => go('')}>
                {t.custom.toHome}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return <Play puzzle={puzzle} code={code} />;
}

function Play({ puzzle, code }: { puzzle: CustomPuzzle; code: string }) {
  const level = useMemo(() => customLevel(puzzle, code), [code]);
  const editor = useMemo(() => new Editor(), []);
  const result = useSignal<Result | null>(null);
  // Do'st masalasida hali tanish bo'lmagan element (masalan, D-trigger) bo'lsa — darajalardagidek karta.
  const intro = useSignal(level.gates.filter((g) => !seenIntro.value.includes(g)));

  useMemo(() => {
    editor.load(level, getDraft(level.id) ?? emptyCircuit(), outputColumn(level.goal));
    editor.onChange = (c) => setDraft(level.id, c);
  }, [level]);

  const onSolved = ({ gates, stars }: Solved) => {
    const { improved, prev } = recordCustom(level.id, gates, stars, level.goal);
    result.value = { stars, gates, improved, prevGates: prev?.gates };
  };

  return (
    <Workbench
      level={level}
      editor={editor}
      title={level.title}
      sub={puzzle.by ? t.custom.by(puzzle.by) : t.custom.sub}
      onBack={() => go('')}
      onSolved={onSolved}
    >
      {intro.value.length > 0 && (
        <GateIntro
          gates={intro.value}
          onClose={() => {
            markIntroSeen(intro.value);
            intro.value = [];
          }}
        />
      )}
      {result.value && <Success level={level} code={code} result={result.value} onAgain={() => (result.value = null)} />}
    </Workbench>
  );
}

function Success({ level, code, result, onAgain }: { level: Level; code: string; result: Result; onAgain: () => void }) {
  // Ulashishda eng yaxshi natija ko'rsatiladi.
  const best = customStore.value.solved[level.id] ?? result;
  const title = level.title === t.custom.untitled ? '' : level.title;

  return (
    <Modal onClose={onAgain} class="modal-victory">
      <VictoryHero
        title={t.custom.solved}
        stars={result.stars}
        gates={result.gates}
        goal={level.goal}
        gatesLabel={t.custom.gates(result.gates, level.goal)}
        beatAuthor={result.gates < level.goal}
        improved={result.improved && result.prevGates !== undefined}
      />
      <ShareButtons
        text={t.custom.resultText(title, '★'.repeat(best.stars) + '☆'.repeat(3 - best.stars), best.gates, level.goal)}
        path={`#/p/${code}`}
      />
      <div class="modal-actions">
        <button class="btn" onClick={onAgain}>
          {t.success.again}
        </button>
        <button class="btn primary" onClick={() => go('sandbox')} autoFocus>
          {t.custom.makeOwn}
        </button>
      </div>
    </Modal>
  );
}
