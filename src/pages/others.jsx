import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { baiCua, CHUONG, LESSONS, lessonById, pagesOf, trang } from '../data/lessons.js';
import { BAI, laBoss } from '../data/bai.js';
import { questionById } from '../data/questions.js';
import { Question } from '../ui/quiz.jsx';
import { dayKey, dueCards } from '../core/srs.js';
import { planFor } from '../core/plan.js';
import { brokenCopy, dropBrokenCopy, emptyState, parseImport, serialize } from '../core/state.js';
import { Rich } from '../ui/bits.jsx';
import { dateVi } from '../core/format.js';
import { EN } from '../core/lang.js';
import { viTriChuong } from '../data/steps.js';
import MAP from '../data/ban-do.json';
import { ERRATA, TYPOS } from '../data/dinh-chinh.js';

const tuBai = (id) => (laBoss(id) ? `${EN ? 'the boss fight of chapter' : 'trận boss chương'} ${CHUONG[+id.slice(5) - 1].so}` : `${EN ? 'lesson' : 'bài'} ${id}`);

export function Review() {
  const { state, reviewCard, today } = useApp();
  // Không chốt hàng đợi lúc mở trang: câu đến hạn luôn tính lại từ lịch ôn, nên trang mở qua đêm
  // hay tab khác vừa ôn thì danh sách vẫn đúng. Câu vừa chấm được giữ lại để đọc lời giải.
  const [answered, setAnswered] = useState(null);
  const [did, setDid] = useState(0);
  const heading = useRef(null);
  const [them, setThem] = useState(false); // ôn hết phần đề xuất rồi mà muốn ôn tiếp
  useEffect(() => { if (did) heading.current?.focus(); }, [did, them]);
  const due = dueCards(state.cards, today);
  const ids = answered ? [answered, ...due.filter((id) => id !== answered)] : due;
  // Số câu đề xuất cho hôm nay, đúng bằng số ở trang chủ. Chốt lúc mở trang.
  const [hen] = useState(() => planFor(state.desk.minutes ?? 10, { due: due.length, lessons: [], done: {} })[0]?.count ?? 0);
  const tong = did + ids.length, dot = them || !hen ? tong : Math.min(hen, tong), nghi = did >= dot && ids.length > 0;
  const [early, setEarly] = useState(null);
  const waiting = Object.entries(state.cards).filter(([, c]) => c.due > today).sort((a, b) => a[1].due.localeCompare(b[1].due));
  const q = questionById[ids[0]];
  const later = (id) => (ok) => <p class="q-later">{state.cards[id] ? `${EN ? 'You will see it again on' : 'Bạn sẽ gặp lại câu này vào ngày'} ${dateVi(state.cards[id].due)}.` : !ok ? '' : EN ? 'Right in all three reviews, so this one is done for good.' : 'Bạn đã đúng cả ba lần ôn, câu này không cần ôn nữa.'}</p>;
  return (
    <div class="page">
      <h1>{EN ? 'Review' : 'Ôn tập'}</h1>
      <p>{EN ? 'A question you get wrong comes back after 1 day, then 3, then 7. Miss it again and the count starts over.' : 'Câu nào bạn làm sai sẽ quay lại sau 1 ngày, rồi 3 ngày, rồi 7 ngày. Nếu lại sai thì tính lại từ đầu.'}</p>
      {nghi && (
        <>
          <h2 ref={heading} tabIndex={-1}>{EN ? `That’s your ${did} for today` : `Đủ ${did} câu cho hôm nay rồi`}</h2>
          <p>{EN ? `${ids.length} more ${ids.length === 1 ? 'is' : 'are'} due if you have time.` : `Còn ${ids.length} câu đến hạn, nếu có thời gian thì bạn ôn tiếp.`}</p>
          <div class="actions"><button type="button" class="btn" onClick={() => setThem(true)}>{EN ? 'Keep going' : 'Ôn tiếp'}</button><a class="btn quiet" href="#/">{EN ? 'Back to the roadmap' : 'Về lộ trình'}</a></div>
        </>
      )}
      {q && !nghi && (
        <>
          <h2 ref={heading} tabIndex={-1}>{EN ? `Question ${did + 1} of ${dot} ${dot < tong ? 'for today' : 'due'}, from ${tuBai(q.lesson)}` : `Câu ${did + 1} trong ${dot} câu ${dot < tong ? 'cho hôm nay' : 'đến hạn'}, từ ${tuBai(q.lesson)}`}</h2>
          <Question key={q.id} q={q} seed={state.cards[q.id]?.misses ?? 0} onAnswer={(_, ok) => { reviewCard(q.id, ok); setAnswered(q.id); }} note={later(q.id)} />
          {answered && <button type="button" class="btn" onClick={() => { setDid(did + 1); setAnswered(null); }}>{EN ? (did + 1 < dot ? 'Next question' : 'Finish') : did + 1 < dot ? 'Câu tiếp theo' : 'Xong phần ôn'}</button>}
        </>
      )}
      {!q && <p class="empty" ref={heading} tabIndex={-1}>{EN ? (did ? `You have reviewed ${did} ${did === 1 ? 'question' : 'questions'}.` : 'Nothing is due today.') : did ? `Bạn vừa ôn xong ${did} câu.` : 'Hôm nay không có câu nào đến hạn.'} <a href="#/">{EN ? 'Back to the roadmap' : 'Về lộ trình'}</a></p>}
      {!q && waiting.length > 0 && (
        <section>
          <h2>{EN ? 'Coming up' : 'Sắp tới'}</h2>
          <ul class="waiting">
            {waiting.map(([id, c]) => (
              <li key={id}>
                <div><p><Rich text={questionById[id].text} /></p><span>{EN ? 'From' : 'Từ'} {tuBai(questionById[id].lesson)}, {EN ? 'back on' : 'quay lại ngày'} {dateVi(c.due)}</span></div>
                <button type="button" class="btn quiet" aria-expanded={early === id} onClick={() => setEarly(early === id ? null : id)}>{EN ? (early === id ? 'Close' : 'Try it now') : early === id ? 'Đóng' : 'Làm thử ngay'}</button>
                {early === id && <Question q={questionById[id]} seed={id.length + (c.misses ?? 0)} onAnswer={() => {}} note={() => <p class="q-later">{EN ? 'This was just for practice, so your review schedule hasn’t changed.' : 'Đây chỉ là làm thử nên lịch ôn không đổi.'}</p>} />}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

const KIND = EN ? { 'mo-phong': 'Simulation', 'tinh-huong': 'Scenario', 'phan-loai': 'Sorting', 'dieu-tra': 'Investigation', code: 'Coding' } : { 'mo-phong': 'Mô phỏng', 'tinh-huong': 'Tình huống', 'phan-loai': 'Phân loại', 'dieu-tra': 'Điều tra', code: 'Viết code' };
export function LessonMap() {
  return (
    <div class="page">
      <h1>{EN ? 'All 64 lessons' : '64 bài học'}</h1>
      <p>{EN ? 'In the order of the book’s 12 chapters. Open a lesson to see its main idea, what you will do in it and what to take first. Some surprises may be given away.' : 'Các bài được xếp theo 12 chương của sách. Bấm vào từng bài để xem ý chính, bạn sẽ làm gì và nên học bài nào trước. Phần này có thể tiết lộ trước vài điều bất ngờ trong bài.'}</p>
      {CHUONG.map((c) => (
        <section key={c.so} class="map-group">
          <h2>{EN ? 'Chapter' : 'Chương'} {c.so}: {c.ten}</h2>
          <p>{viTriChuong(c.so)}</p>
          {baiCua(c).map((id) => {
            const l = lessonById[id], b = MAP[id], t = BAI[id].tom;
            return (
              <details key={id}>
                <summary><span class="n">{id}</span><b>{l.name}</b><span class="kind">{KIND[b.kieu]}</span><span class="pg">{pagesOf(l)}</span></summary>
                <div class="map-body">
                  <p>{t?.y}</p>
                  <p><b>{EN ? 'What you will do:' : 'Bạn sẽ làm gì:'}</b> {t?.choi}</p>
                  {b.truoc.length > 0 && <p><b>{EN ? 'Take first:' : 'Nên học trước:'}</b> {EN ? (b.truoc.length > 1 ? 'lessons' : 'lesson') : 'bài'} {b.truoc.join(', ')}</p>}
                  <a class="btn quiet" href={`#/bai/${id}`}>{EN ? 'Open lesson' : 'Mở bài'} {id}</a>
                </div>
              </details>
            );
          })}
        </section>
      ))}
    </div>
  );
}

export function Errata() {
  return (
    <div class="page">
      <h1>{EN ? 'Errata' : 'Đính chính'}</h1>
      <p>{EN ? 'Places where the English edition is wrong, contradicts itself or is easy to misread, and what this site uses instead. Page numbers are those of the English edition. Every entry was recalculated or checked against a source before it was listed.' : 'Đây là những chỗ sách bản tiếng Việt ghi sai, tự mâu thuẫn hoặc dễ hiểu nhầm, kèm theo cách web dùng thay. Mục nào cũng đã được tính lại hoặc đối chiếu nguồn trước khi đưa vào đây.'}</p>
      <p>{EN ? `${ERRATA.length} entries change how you understand or calculate something. ${TYPOS.length} minor misprints are listed at the end.` : `Có ${ERRATA.length} chỗ ảnh hưởng tới cách hiểu hoặc cách tính, và ${TYPOS.length} lỗi in nhỏ ở cuối trang.`}</p>
      <ol class="errata">
        {ERRATA.map((e) => (
          <li key={e.page + e.wrong}>
            <h2>{EN ? (/[,–]/.test(e.page) ? 'Pages' : 'Page') : 'Trang'} {e.page}{e.lesson ? `, ${EN ? 'lesson' : 'bài'} ${e.lesson}` : ''}</h2>
            <dl>
              <div><dt>{EN ? 'The book says' : 'Sách ghi'}</dt><dd>{e.wrong}</dd></div>
              <div><dt>{EN ? 'The problem' : 'Vấn đề'}</dt><dd>{e.why}</dd></div>
              <div><dt>{EN ? 'This site uses' : 'Web dùng'}</dt><dd>{e.use}</dd></div>
            </dl>
          </li>
        ))}
      </ol>
      <section>
        <h2>{EN ? 'Minor misprints' : 'Lỗi in nhỏ'}</h2>
        <ul class="typos">{TYPOS.map((t) => <li key={t.page + t.wrong}><b>{EN ? trang(t.page) : `Tr. ${t.page}`}</b><span>{t.wrong}</span><span>{t.use}</span></li>)}</ul>
      </section>
    </div>
  );
}

export function Progress() {
  const { state, setState, saved } = useApp();
  const file = useRef(null);
  const [msg, setMsg] = useState(null);
  const [pending, setPending] = useState(null);
  const [wipe, setWipe] = useState(false);
  const [broken, setBroken] = useState(brokenCopy);
  const done = LESSONS.filter((l) => state.lessons[l.id]?.done);
  const cards = Object.keys(state.cards).length;

  const download = (text, name) => {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const exportFile = () => { download(serialize(state), `trt-tien-do-${dayKey()}.json`); setMsg(EN ? 'Progress file exported.' : 'Đã xuất file tiến độ.'); };
  const readFile = async (e) => {
    const f = e.currentTarget.files[0];
    e.currentTarget.value = '';
    if (!f) return;
    const r = parseImport(await f.text());
    if (r.error) { setMsg(r.error); setPending(null); return; }
    setMsg(null);
    setPending({ name: f.name, state: r.state, dropped: r.dropped });
  };
  const count = (s) => { const xong = Object.keys(s.lessons).filter((id) => s.lessons[id].done), t = xong.filter(laBoss).length, b = xong.length - t, c = Object.keys(s.cards).length; return EN ? `${b} finished ${b === 1 ? 'lesson' : 'lessons'}, ${t} ${t === 1 ? 'boss' : 'bosses'} beaten and ${c} ${c === 1 ? 'question' : 'questions'} in review` : `${b} bài đã xong, ${t} trận boss đã thắng và ${c} câu đang ôn`; };
  return (
    <div class="page">
      <h1>{EN ? 'Progress' : 'Tiến độ'}</h1>
      <p>{EN ? `You have finished ${done.length} of 64 lessons and have ${cards} ${cards === 1 ? 'question' : 'questions'} in review. Progress is kept only in this browser and shared by the English and Vietnamese versions. To continue on another device, export a file here and import it there.` : `Bạn đã học xong ${done.length} trong 64 bài và có ${cards} câu trong lịch ôn. Tiến độ chỉ được lưu trong trình duyệt này, dùng chung cho bản tiếng Việt và bản tiếng Anh. Muốn học tiếp trên máy khác, bạn xuất file ở đây rồi nhập ở máy kia.`}</p>
      {!saved && <p class="warn">{EN ? 'Your browser is blocking saved data, perhaps because of private browsing. Export a file before you close the page.' : 'Trình duyệt đang chặn lưu dữ liệu, có thể vì bạn mở ở chế độ ẩn danh. Hãy xuất file trước khi đóng trang.'}</p>}
      <div class="actions">
        <button type="button" class="btn" onClick={exportFile}>{EN ? 'Export progress' : 'Xuất tiến độ'}</button>
        <button type="button" class="btn quiet" onClick={() => file.current.click()}>{EN ? 'Import progress' : 'Nhập tiến độ'}</button>
        <input ref={file} type="file" accept="application/json,.json" class="sr" tabIndex={-1} aria-label={EN ? 'Choose a progress file' : 'Chọn file tiến độ'} onChange={readFile} />
      </div>
      {pending && (
        <div class="confirm">
          <p>{EN ? `${pending.name} contains ${count(pending.state)}. Importing it replaces your current progress: ${count(state)}.${pending.dropped > 0 ? ` ${pending.dropped} damaged ${pending.dropped === 1 ? 'entry' : 'entries'} in the file will be skipped.` : ''}` : `File ${pending.name} có ${count(pending.state)}. Nếu nhập, file này sẽ thay cho tiến độ hiện tại, đang có ${count(state)}.${pending.dropped > 0 ? ` Có ${pending.dropped} mục trong file bị hỏng nên sẽ được bỏ qua.` : ''}`}</p>
          <div class="actions">
            <button type="button" class="btn" onClick={() => { setState(pending.state); setPending(null); setMsg(EN ? 'Progress imported.' : 'Đã nhập tiến độ.'); }}>{EN ? 'Replace with this file' : 'Thay bằng file này'}</button>
            <button type="button" class="btn quiet" onClick={() => setPending(null)}>{EN ? 'Keep current progress' : 'Giữ tiến độ hiện tại'}</button>
          </div>
        </div>
      )}
      <p role="status" class="status">{msg}</p>
      {broken && (
        <div class="confirm">
          <p>{EN ? 'Part of your saved progress couldn’t be read. What could be read is in use, and the original is kept here.' : 'Có một bản tiến độ mà web không đọc được hết. Phần đọc được vẫn đang dùng, còn bản gốc được giữ riêng ở đây.'}</p>
          <div class="actions">
            <button type="button" class="btn quiet" onClick={() => { download(broken, 'trt-ban-goc.json'); setMsg(EN ? 'Original downloaded.' : 'Đã tải bản gốc.'); }}>{EN ? 'Download the original' : 'Tải bản gốc về'}</button>
            <button type="button" class="btn quiet" onClick={() => { dropBrokenCopy(); setBroken(null); setMsg(EN ? 'Original discarded.' : 'Đã bỏ bản gốc.'); }}>{EN ? 'Discard it' : 'Không cần nữa, bỏ đi'}</button>
          </div>
        </div>
      )}
      <section>
        <h2>{EN ? 'Start over' : 'Học lại từ đầu'}</h2>
        {!wipe
          ? <button type="button" class="btn quiet" onClick={() => setWipe(true)}>{EN ? 'Erase all progress' : 'Xóa toàn bộ tiến độ'}</button>
          : (
            <div class="confirm">
              <p>{EN ? 'This erases your finished lessons, your code, your review questions, your desk log and everything you wrote in the final project. You can’t get them back unless you have exported a file.' : 'Thao tác này xóa hết các bài đã học, code bạn đã viết, câu đang ôn, hồ sơ desk và những gì bạn viết trong bài cuối khóa. Nếu chưa xuất file thì không lấy lại được.'}</p>
              <div class="actions">
                <button type="button" class="btn" onClick={() => { setState(emptyState()); setWipe(false); setMsg(EN ? 'Progress erased.' : 'Đã xóa tiến độ.'); }}>{EN ? 'Erase it' : 'Xóa hẳn'}</button>
                <button type="button" class="btn quiet" onClick={() => setWipe(false)}>{EN ? 'Keep it' : 'Không xóa'}</button>
              </div>
            </div>
          )}
      </section>
    </div>
  );
}
