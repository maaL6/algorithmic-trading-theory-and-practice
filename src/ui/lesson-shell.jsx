import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { lessonById, pagesOf, tiepTheo } from '../data/lessons.js';
import { dateVi } from '../core/format.js';
import { EN } from '../core/lang.js';
import { Choices } from './bits.jsx';
import { Question } from './quiz.jsx';

const STAGES = EN ? ['Try', 'Understand', 'Apply'] : ['Thử', 'Hiểu', 'Vận dụng'];

// Khung chung cho mọi bài: đoán trước, rồi thử, rồi mới được đọc giải thích.
// stage: 0 chưa đoán, 1 đang thử, 2 đọc giải thích, 3 làm câu vận dụng, 4 xong.
// canh(p): cảnh giải thích, xem canh.jsx. p.tu cho biết có được tự chạy không: mở lại bài đã học qua thì cảnh đứng yên.
export function LessonShell({ id, intro, slip, sim, canh, explain, questions, legacy }) {
  const { state, setLesson, missCard } = useApp();
  const meta = lessonById[id];
  const saved = state.lessons[id] ?? {};
  const stage = saved.stage ?? 0;
  // slip.kieu: 'chon' khi phần mở bài hỏi bạn làm gì, 'cam' khi bạn đặt tiêu chí trước, còn lại là dự đoán.
  const LOI = {
    chon: EN ? { dau: 'Choose', nut: 'Lock in my choice', cua: 'Your choice: ', da: 'You chose: ' } : { dau: 'Chọn', nut: 'Chốt lựa chọn', cua: 'Bạn đã chọn: ', da: 'Bạn đã chọn: ' },
    cam: EN ? { dau: 'Commit', nut: 'Lock in my criteria', cua: 'Your criteria: ', da: 'Your criteria: ' } : { dau: 'Cam kết', nut: 'Chốt tiêu chí', cua: 'Bạn đã chốt: ', da: 'Bạn đã chốt: ' },
  }[slip.kieu] ?? (EN ? { dau: 'Guess', nut: 'Lock in my guess', cua: 'Your guess: ', da: 'You guessed: ' } : { dau: 'Đoán', nut: 'Chốt dự đoán', cua: 'Bạn đã đoán: ', da: 'Bạn đã đoán: ' });
  const [draft, setDraft] = useState(slip.initial ?? null);
  const refs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];
  const jumped = useRef(stage), moLai = useRef(stage > 2);

  const jump = (n) => {
    refs[n].current?.focus({ preventScroll: true });
    refs[n].current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  // Chỉ tự cuộn khi người học vừa bấm để đi tiếp (ghi phiếu, làm câu vận dụng).
  // Mở phần giải thích hay xong bài là do vừa thấy một kết quả, nên phải để yên cho họ đọc kết quả đó.
  useEffect(() => {
    if (stage > jumped.current && (stage === 1 || stage === 3)) jump(stage);
    jumped.current = stage;
  }, [stage]);
  useEffect(() => { document.title = EN ? `Lesson ${id}: ${meta.name}, TRT` : `Bài ${id}: ${meta.name}, TRT`; }, [id]);

  const go = (n) => setLesson(id, (l) => ({ stage: Math.max(l.stage ?? 0, n) }));
  const answers = saved.answers ?? {};
  const answer = (qid, pick, ok) => {
    if (answers[qid]) return;
    setLesson(id, (l) => {
      const next = { ...l.answers, [qid]: { pick, ok } };
      const all = questions.every((q) => next[q.id]);
      return { answers: next, ...(all ? { stage: 4, done: true } : {}) };
    });
    if (!ok) missCard(qid);
  };
  const restart = () => {
    setDraft(slip.initial ?? null);
    jumped.current = 0; moLai.current = false;
    setLesson(id, (l) => ({ stage: 0, guess: undefined, play: undefined, answers: {}, tries: (l.tries ?? 0) + 1 }));
    scrollTo(0, 0);
    setTimeout(() => refs[0].current?.focus({ preventScroll: true }), 0);
  };
  const guess = saved.guess;
  // Ván chơi dở lưu cùng bài, để tải lại trang hay đổi máy vẫn còn nguyên.
  const keep = (patch) => setLesson(id, (l) => ({ play: { ...l.play, ...patch } }));
  const right = questions.filter((q) => answers[q.id]?.ok).length;
  const next = tiepTheo(id, state.lessons);

  return (
    <article class="lesson" key={saved.tries ?? 0}>
      <header class="lesson-head">
        <p class="lesson-meta">{EN ? `Lesson ${id}, book ${pagesOf(meta)}, about ${meta.minutes} minutes` : `Bài ${id}, sách ${pagesOf(meta)}, khoảng ${meta.minutes} phút`}</p>
        <h1>{meta.name}</h1>
        <ol class="stages" aria-label={EN ? 'Stages of this lesson' : 'Các phần của bài'}>
          {[LOI.dau, ...STAGES].map((s, i) => (
            <li key={s} class={i < stage ? 'past' : i === stage ? 'now' : ''} aria-current={i === stage ? 'step' : undefined}>
              {stage > 0 && i <= stage ? <button type="button" onClick={() => jump(i)}>{s}</button> : <span>{s}</span>}
            </li>
          ))}
        </ol>
      </header>

      <section class="stage" ref={refs[0]} tabIndex={-1}>
        {intro}
        <form class={stage > 0 ? 'slip done' : 'slip'} onSubmit={(e) => { e.preventDefault(); if (draft !== null && stage === 0) { setLesson(id, { guess: draft }); go(1); } }}>
          <h2>{slip.title}</h2>
          {slip.render
            ? slip.render({ value: stage > 0 ? guess : draft, onChange: setDraft, disabled: stage > 0 })
            : <Choices name={`doan-${id}`} options={slip.options} value={stage > 0 ? guess : draft} onChange={setDraft} disabled={stage > 0} />}
          <footer class="slip-foot">
            {stage === 0
              ? <><button class="btn" disabled={draft === null}>{LOI.nut}</button><span>{EN ? 'You can’t change it afterward.' : 'Chốt rồi thì không sửa được nữa.'}</span></>
              : <span>{LOI.cua}<b>{slip.say(guess)}</b></span>}
          </footer>
        </form>
      </section>

      {stage >= 1 && <section class="stage wide" ref={refs[1]} tabIndex={-1}>{sim({ guess, play: saved.play, keep, unlock: () => go(2), unlocked: stage >= 2, read: () => jump(2) })}</section>}

      {stage >= 2 && (
        <section class="stage" ref={refs[2]} tabIndex={-1}>
          <h2>{EN ? 'Why it turned out this way' : 'Vì sao lại như vậy'}</h2>
          <p class="stub">{LOI.da}<b>{slip.say(guess)}</b></p>
          {canh?.({ guess, play: saved.play, tu: !moLai.current })}
          <div class="prose">{explain(guess)}</div>
          {stage === 2 && <button type="button" class="btn" onClick={() => go(3)}>{EN ? `Try ${questions.length} practice questions` : `Làm ${questions.length} câu vận dụng`}</button>}
        </section>
      )}

      {stage >= 3 && (
        <section class="stage" ref={refs[3]} tabIndex={-1}>
          <h2>{STAGES[3]}</h2>
          {questions.map((q) => (
            <Question key={q.id} q={q} seed={saved.tries ?? 0} picked={answers[q.id]?.pick} onAnswer={(pick, ok) => answer(q.id, pick, ok)}
              note={(ok) => !ok && state.cards[q.id] && <p class="q-later">{EN ? 'This question comes back on ' : 'Bạn sẽ gặp lại câu này vào ngày '}{dateVi(state.cards[q.id].due)}.</p>} />
          ))}
        </section>
      )}

      {stage >= 4 && (
        <section class="stage finish" ref={refs[4]} tabIndex={-1}>
          <h2>{EN ? `Lesson ${id} done, ${right} of ${questions.length} correct` : `Xong bài ${id}, đúng ${right}/${questions.length} câu`}</h2>
          {legacy}
          <div class="actions">
            <a class="btn" href="#/">{EN ? 'Back to the roadmap' : 'Về lộ trình'}</a>
            <a class="btn quiet" href={next ? next.href : '#/cuoi-khoa'}>{next ? next.chu : EN ? 'Open the final project' : 'Mở bài cuối khóa'}</a>
            <button type="button" class="btn quiet" onClick={restart}>{EN ? 'Start this lesson over' : 'Làm lại từ đầu'}</button>
          </div>
        </section>
      )}
    </article>
  );
}
