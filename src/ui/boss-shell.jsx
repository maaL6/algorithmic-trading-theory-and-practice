import { useEffect, useRef } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { BAI } from '../data/bai.js';
import { CHUONG, lessonById, tiepTheo } from '../data/lessons.js';
import { num, signed } from '../core/format.js';
import { EN } from '../core/lang.js';
import { matCua, vongSai, vuaHetCua } from '../core/tran.js';
import { Rich, TrangThai } from './bits.jsx';
import { Question } from './quiz.jsx';

// Trận boss: một câu chuyện liền mạch, mỗi vòng một quyết định, quyết định dở làm mất vốn của bàn.
// Nội dung nằm ở noi-dung.js của boss. bang(vong, { chon, von }) vẽ hồ sơ hay dữ liệu của vòng đó, có thể bỏ trống.
export function BossShell({ so, bang }) {
  const id = `boss-${so}`, B = BAI[id];
  const { state, setLesson, missCard } = useApp();
  const luu = state.lessons[id] ?? {}, stage = luu.stage ?? 0, tra = luu.answers ?? {};
  const dau = useRef(null), vongMoi = useRef(null), ket = useRef(null);
  const xong = B.vong.filter((v) => tra[v.id]);
  const mat = (v) => matCua(v, tra);
  const von = xong.reduce((s, v) => s + mat(v), B.von.dau);
  const mo = luu.play?.mo ?? 0; // vòng đang mở
  const thang = von >= B.von.dat, het = xong.length === B.vong.length;
  const sai = vongSai(B, tra); // vòng tốn nhất đứng trước
  const dungVanTon = B.vong.some((v) => v.options.find((o) => o.right).von < 0);
  // Số tiền của một vòng có thể được tính lại sau khi trận đã lưu: đủ vốn thì tính là thắng.
  useEffect(() => { if (stage >= 4 && thang && !luu.done) setLesson(id, { done: true }); }, [stage, thang]);
  useEffect(() => { document.title = EN ? `Chapter ${CHUONG[so - 1].so} boss: ${B.ten}, TRT` : `Trận boss chương ${CHUONG[so - 1].so}: ${B.ten}, TRT`; }, [id]);

  const cuon = (ref) => setTimeout(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }, 0);
  const vao = () => { setLesson(id, { stage: 1, play: { mo: 0 }, answers: {} }); cuon(vongMoi); };
  const answer = (v, pick, ok) => {
    if (tra[v.id]) return;
    setLesson(id, (l) => ({ answers: { ...l.answers, [v.id]: { pick, ok } } }));
    if (!ok) missCard(v.id);
  };
  const tiep = () => {
    if (het) { setLesson(id, (l) => ({ stage: 4, done: l.done || thang, best: Math.max(l.best ?? -1e9, von) })); cuon(ket); return; }
    setLesson(id, { play: { mo: mo + 1 } });
    cuon(vongMoi);
  };
  const lai = () => { setLesson(id, (l) => ({ stage: 0, play: undefined, answers: {}, tries: (l.tries ?? 0) + 1 })); scrollTo(0, 0); };
  const next = tiepTheo(id, state.lessons);
  const v = B.vong[Math.min(mo, B.vong.length - 1)];
  const hetCua = !het && vuaHetCua(B, tra, v.id);

  return (
    <article class="lesson boss" key={luu.tries ?? 0}>
      <header class="lesson-head" ref={dau}>
        <p class="lesson-meta">{EN ? `Chapter ${CHUONG[so - 1].so} boss, ${B.vong.length} decisions, about ${B.phut} minutes` : `Trận boss chương ${CHUONG[so - 1].so}, ${B.vong.length} quyết định, khoảng ${B.phut} phút`}</p>
        <h1>{B.ten}</h1>
      </header>
      <section class="stage">
        <div class="prose">{B.moDau.map((p, i) => <p key={i}><Rich text={p} /></p>)}</div>
        <div class="slip luat">
          <h2>{EN ? 'How it works' : 'Luật chơi'}</h2>
          <p>{EN ? `The desk in this fight is made up, and nothing here touches your own algorithm on the Desk page. You start with ${num(B.von.dau)} ${B.von.donVi}. Bad decisions cost capital, and you don’t get it back.${dungVanTon ? ' Sometimes even the right choice costs a little.' : ''} Finish all ${B.vong.length} rounds with at least ${num(B.von.dat)} ${B.von.donVi} and you win.`
            : `Desk trong trận này chỉ là giả định, thắng hay thua cũng không ảnh hưởng tới thuật toán của bạn ở trang Desk. Bạn bắt đầu với ${num(B.von.dau)} ${B.von.donVi}. Quyết định dở sẽ làm mất một phần vốn, và phần đã mất thì không lấy lại được.${dungVanTon ? ' Có vòng chọn đúng vẫn tốn một ít.' : ''} Sau ${B.vong.length} vòng mà vẫn còn từ ${num(B.von.dat)} ${B.von.donVi} trở lên là bạn thắng.`}</p>
          <footer class="slip-foot">{stage === 0 ? <button type="button" class="btn" onClick={vao}>{EN ? 'Start the fight' : 'Vào trận'}</button> : <span>{EN ? (stage < 4 ? 'The fight is on. Anything you get wrong goes into your review schedule.' : sai.length ? 'The fight is over. What you got wrong is in your review schedule.' : 'The fight is over and you got everything right.')
            : (stage < 4 ? 'Trận đang diễn ra. Câu nào sai sẽ được đưa vào lịch ôn tập.' : sai.length ? 'Trận đã xong. Những câu sai đã nằm trong lịch ôn tập.' : 'Trận đã xong, bạn không sai câu nào.')}</span>}
            {stage >= 4 && !thang && <button type="button" class="btn" onClick={lai}>{EN ? 'Fight again' : 'Đánh lại'}</button>}</footer>
        </div>
      </section>
      {stage >= 1 && (
        <>
          <VonBan von={von} B={B} />
          <ol class="tran">
            {B.vong.slice(0, stage >= 4 ? B.vong.length : mo).filter((x) => tra[x.id]).map((x) => (
              <li key={x.id}><span class="q-mark" aria-hidden="true">{tra[x.id].ok ? '✓' : '✕'}</span><span>{x.tom}</span><b>{mat(x) ? `${signed(mat(x))} ${B.von.donVi}` : EN ? 'no loss' : 'không mất gì'}</b></li>
            ))}
          </ol>
          {stage < 4 && (
            <section class="stage wide vong" key={v.id} ref={vongMoi} tabIndex={-1}>
              <h2>{EN ? `Round ${mo + 1} of ${B.vong.length}` : `Vòng ${mo + 1} trong ${B.vong.length}`}</h2>
              {bang?.(v, { chon: tra[v.id]?.pick ?? null, von })}
              <Question q={v} seed={luu.tries ?? 0} picked={tra[v.id]?.pick} onAnswer={(p, ok) => answer(v, p, ok)}
                note={(ok) => <p class="q-von">{mat(v) ? <>{EN ? 'This round cost the desk ' : 'Vòng này desk mất '}<b>{num(-mat(v))} {B.von.donVi}</b>.{ok && (EN ? ' Every choice here costs money, and this one costs the least.' : ' Chọn cách nào cũng mất tiền, và đây là cách ít tốn nhất.')}</> : EN ? 'This round cost the desk nothing.' : 'Vòng này desk không mất gì.'}</p>} />
              {hetCua && <p class="het-cua" role="status">{EN ? `You’re down to ${num(von)} ${B.von.donVi}. That’s below ${num(B.von.dat)}, so you can’t win this fight anymore. Play the remaining rounds for practice, or start again now.`
                : `Desk còn ${num(von)} ${B.von.donVi}, dưới mức ${num(B.von.dat)}, nên trận này không thắng được nữa. Bạn cứ đánh nốt để xem các tình huống còn lại, hoặc đánh lại từ đầu luôn.`}</p>}
              {tra[v.id] && <div class="actions sau">
                <button type="button" class="btn sau-vong" onClick={tiep}>{EN ? (het ? 'See the result' : 'Next round') : het ? 'Xem kết quả trận' : 'Sang vòng sau'}</button>
                {hetCua && <button type="button" class="btn quiet" onClick={lai}>{EN ? 'Start again' : 'Đánh lại từ đầu'}</button>}
              </div>}
            </section>
          )}
        </>
      )}
      {stage >= 4 && (
        <section class="stage finish" ref={ket} tabIndex={-1}>
          <h2>{EN ? (thang ? `You win with ${num(von)} ${B.von.donVi} left` : `You lose, with only ${num(von)} ${B.von.donVi} left`) : thang ? `Bạn thắng, desk còn ${num(von)} ${B.von.donVi}` : `Bạn thua, desk chỉ còn ${num(von)} ${B.von.donVi}`}</h2>
          {thang ? <p><Rich text={B.khiThang} /></p> : <>
            <TonNhat sai={sai} donVi={B.von.donVi} />
            {B.khiThua && <p><Rich text={B.khiThua} /></p>}
            <p>{EN ? 'Go over the lessons below and fight again. The options will be in a different order.' : 'Bạn xem lại các bài dưới đây rồi đánh lại, lần sau thứ tự phương án sẽ khác.'}</p>
          </>}
          {sai.length > 0 && <div><p><b>{EN ? 'Worth another look:' : 'Nên xem lại:'}</b></p><ul class="xem-lai">{[...new Set(sai.flatMap((x) => x.v.bai))].map((b) => <li key={b}><a href={`#/bai/${b}`}>{EN ? 'Lesson' : 'Bài'} {b}: {lessonById[b].name}</a></li>)}</ul></div>}
          <div class="actions">
            {!thang && <button type="button" class="btn" onClick={lai}>{EN ? 'Fight again' : 'Đánh lại'}</button>}
            <a class={thang ? 'btn' : 'btn quiet'} href="#/">{EN ? 'Back to the roadmap' : 'Về lộ trình'}</a>
            {thang && <a class="btn quiet" href={next ? next.href : '#/cuoi-khoa'}>{next ? next.chu : EN ? 'Open the final project' : 'Mở bài cuối khóa'}</a>}
            {thang && <button type="button" class="btn quiet" onClick={lai}>{EN ? 'Fight again from the start' : 'Đánh lại từ đầu'}</button>}
          </div>
        </section>
      )}
    </article>
  );
}

// Hai lựa chọn sai tốn nhất của chính người vừa đánh, kèm số tiền.
function TonNhat({ sai, donVi }) {
  const y = sai.slice(0, 2).map((x) => <>{EN ? 'round' : 'vòng'} {x.so}, <b>{x.v.tom}</b> ({signed(x.mat)} {donVi})</>);
  if (y.length < 2) return <p>{EN ? 'The mistake that cost you the fight was in ' : 'Lựa chọn sai khiến bạn thua là ở '}{y[0]}.</p>;
  return <p>{EN ? 'Your two most expensive mistakes were in ' : 'Hai lựa chọn sai tốn nhất của bạn là ở '}{y[0]}{EN ? ', and ' : ', và '}{y[1]}.</p>;
}

function VonBan({ von, B }) {
  const f = Math.max(0, Math.min(1, von / B.von.dau)), moc = B.von.dat / B.von.dau;
  return (
    <div class="board von-ban" role="status">
      <p><span>{EN ? 'Desk capital' : 'Vốn của desk'}</span><b>{num(von)} {B.von.donVi}</b></p>
      <div class="von-thanh" aria-hidden="true"><i style={{ width: `${f * 100}%` }} /><s style={{ left: `${moc * 100}%` }} /></div>
      <p class="von-moc" style={{ '--moc': `${moc * 100}%` }}><span>{EN ? `${num(B.von.dat)} to win` : `cần ${num(B.von.dat)} để thắng`}</span></p>
    </div>
  );
}
export { TrangThai };
