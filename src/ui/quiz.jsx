import { useId, useMemo, useState } from 'preact/hooks';
import { shuffled, hashText } from '../core/rng.js';
import { Rich } from './bits.jsx';
import { giuTrang } from '../data/lessons.js';
import { EN } from '../core/lang.js';

// Một câu vận dụng: bấm là chấm ngay, giải thích riêng cho từng phương án sai.
export function Question({ q, seed, onAnswer, picked: before, note }) {
  const [local, setPicked] = useState(null);
  const id = useId();
  const options = useMemo(() => shuffled(q.options, hashText(q.id) + seed), [q.id, seed]);
  const right = q.options.find((o) => o.right);
  // Đáp án đã lưu đi trước đáp án vừa bấm: tab khác trả lời rồi thì tab này cũng phải khóa lại.
  const chosen = q.options.find((o) => o.id === (before ?? local));
  const picked = chosen?.id ?? null;
  const pick = (o) => {
    if (picked) return;
    setPicked(o);
    onAnswer(o, o === right.id);
  };
  return (
    <section class="question" aria-labelledby={id}>
      <p class="q-text" id={id}><Rich text={q.text} /></p>
      <div class="q-options">
        {options.map((o) => {
          const state = !picked ? '' : o.right ? 'right' : o.id === picked ? 'wrong' : 'rest';
          return (
            <button key={o.id} type="button" class={`q-option ${state}`} aria-disabled={!!picked} onClick={() => pick(o.id)}>
              <span class="q-mark" aria-hidden="true">{state === 'right' ? '✓' : state === 'wrong' ? '✕' : ''}</span>
              <span>{o.text}{state === 'right' && <span class="sr">{EN ? ' (correct answer)' : ' (đáp án đúng)'}</span>}{state === 'wrong' && <span class="sr">{EN ? ' (your answer, incorrect)' : ' (bạn chọn, chưa đúng)'}</span>}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked && (
          <div class="q-why">
            <p><b>{EN ? (chosen.right ? 'Correct.' : 'Not quite.') : chosen.right ? 'Đúng.' : 'Chưa đúng.'}</b> {giuTrang(chosen.why)}</p>
            {!chosen.right && <p><b>{EN ? 'The right answer:' : 'Đáp án đúng:'}</b> {giuTrang(right.why)}</p>}
            {note?.(chosen.right)}
          </div>
        )}
      </div>
    </section>
  );
}
