import { useEffect, useRef } from 'preact/hooks';
import type { Editor } from '../board/editor';
import type { GateType } from '../sim/types';

export interface EditorKeysOpts {
  clock?: boolean;
  gates?: GateType[];
  onTidy?: () => void;
  onHelp?: () => void;
}

/**
 * Klaviatura: Delete — o'chirish, Ctrl+Z / Ctrl+Y — bekor qilish / qaytarish, Esc — tanlovni olib tashlash,
 * 1–9 — palitradan element qo'shish, R — tartibga keltirish, F — hammasini ko'rsatish, ? — yordam, T — takt.
 */
export function useEditorKeys(editor: Editor, opts: EditorKeysOpts = {}) {
  const ref = useRef<EditorKeysOpts>(opts);
  ref.current = opts;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input, textarea, [role="dialog"], [role="alertdialog"]')) return;
      if (editor.busy.value) return;
      const mod = e.ctrlKey || e.metaKey;
      const cur = ref.current;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (editor.selection.value) {
          e.preventDefault();
          editor.removeSelection();
        }
      } else if (mod && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) editor.redo();
        else editor.undo();
      } else if (mod && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        editor.redo();
      } else if (e.key === 'Escape') {
        editor.selection.value = null;
        editor.pending.value = null;
      } else if (!mod && !e.altKey) {
        if (!e.shiftKey && e.code.startsWith('Digit')) {
          const idx = Number(e.code.slice(5)) - 1;
          const gates = cur.gates;
          if (gates && idx >= 0 && idx < 9 && idx < gates.length) {
            e.preventDefault();
            editor.addGateAtCenter(gates[idx]);
          }
        } else if (e.code === 'KeyT' && !e.repeat && cur.clock) {
          e.preventDefault();
          editor.tick();
        } else if (e.code === 'KeyR' && !e.shiftKey && !e.repeat && cur.onTidy) {
          e.preventDefault();
          cur.onTidy();
        } else if (e.code === 'KeyF' && !e.shiftKey && !e.repeat) {
          e.preventDefault();
          editor.viewTouched = false;
          editor.fit();
        } else if ((e.key === '?' || (e.code === 'Slash' && e.shiftKey)) && !e.repeat && cur.onHelp) {
          e.preventDefault();
          cur.onHelp();
        }
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [editor]);
}
