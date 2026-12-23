import { useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';
import { EN } from '../core/lang.js';
import { chayPython, napPython, tenThieu } from './may.js';
import '../styles/py.css';

const LAN_MO_LOI_GIAI = 3;
const THUT = '    ';

// ------------------------------------------------------------- Tô màu cú pháp
const TU_KHOA = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
const MAU = /(#[^\n]*)|((?:[rbfuRBFU]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?))|(\b\d[\w.]*)|([A-Za-z_\u00c0-\u1ef9][\w\u00c0-\u1ef9]*)/g;

function toMau(ma) {
  const ra = [];
  let cuoi = 0;
  for (const m of ma.matchAll(MAU)) {
    const lop = m[1] ? 'chu-thich' : m[2] ? 'chuoi' : m[3] ? 'so' : TU_KHOA.has(m[4]) ? 'khoa' : null;
    if (!lop) continue;
    ra.push(ma.slice(cuoi, m.index), <span class={lop}>{m[0]}</span>);
    cuoi = m.index + m[0].length;
  }
  ra.push(ma.slice(cuoi));
  return ra;
}

// --------------------------------------------- Sửa chữ mà vẫn giữ được Ctrl+Z
function thay(o, tu, den, chu) {
  o.setSelectionRange(tu, den);
  const duoc = chu ? document.execCommand('insertText', false, chu) : tu === den || document.execCommand('delete');
  if (!duoc) {
    o.setRangeText(chu, tu, den, 'end');
    o.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

function thutLe(o, ra) {
  const { value: v, selectionStart: a, selectionEnd: b } = o;
  const dau = v.lastIndexOf('\n', a - 1) + 1;
  const nhieuDong = v.slice(a, b).includes('\n');
  if (!ra && !nhieuDong) return thay(o, a, b, ' '.repeat(4 - ((a - dau) % 4)));
  // Bôi đen tới đầu một dòng thì không tính dòng đó.
  const het = nhieuDong && v[b - 1] === '\n' ? b - 1 : b;
  const cuoi = v.indexOf('\n', het) < 0 ? v.length : v.indexOf('\n', het);
  const cu = v.slice(dau, cuoi);
  const moi = cu.split('\n').map((d) => (ra ? d.replace(/^( {1,4}|\t)/, '') : d && THUT + d)).join('\n');
  if (moi === cu) return;
  const doiDau = moi.split('\n')[0].length - cu.split('\n')[0].length;
  thay(o, dau, cuoi, moi);
  o.setSelectionRange(Math.max(dau, a + doiDau), Math.max(dau, b + moi.length - cu.length));
}

// Dùng beforeinput thay cho keydown vì bàn phím ảo Android không báo phím nào được bấm.
function truocKhiGo(e) {
  const o = e.target;
  if (e.isComposing || !e.cancelable) return;
  const { value: v, selectionStart: a, selectionEnd: b } = o;
  const dong = v.slice(v.lastIndexOf('\n', a - 1) + 1, a);
  if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') {
    e.preventDefault();
    let le = dong.match(/^ */)[0].length;
    const lenh = dong.replace(/#.*$/, '').trim();
    if (lenh.endsWith(':')) le += 4;
    else if (/^(return|break|continue|pass|raise)\b/.test(lenh)) le = Math.max(0, le - 4);
    thay(o, a, b, `\n${' '.repeat(le)}`);
  } else if (e.inputType === 'deleteContentBackward' && a === b && /^ {2,}$/.test(dong)) {
    e.preventDefault();
    thay(o, a - (dong.length % 4 || 4), a, '');
  } else if (e.inputType === 'insertText' && /^[“”‘’]$/.test(e.data ?? '')) {
    e.preventDefault(); // iPhone tự đổi dấu nháy thẳng thành dấu nháy cong
    thay(o, a, b, /[“”]/.test(e.data) ? '"' : "'");
  }
}

function OSoan({ id, ma, onMa, dongLoi, cao, onChay, moTa, nhan }) {
  const o = useRef(null);
  const thoat = useRef(false); // vừa bấm Esc: phím Tab kế tiếp đi ra ngoài thay vì thụt lề
  const soDong = Math.max(ma.split('\n').length, cao);
  const mau = useMemo(() => toMau(ma), [ma]);
  useEffect(() => {
    const el = o.current;
    el.addEventListener('beforeinput', truocKhiGo);
    return () => el.removeEventListener('beforeinput', truocKhiGo);
  }, []);
  const phim = (e) => {
    if (e.isComposing) return;
    if (e.key === 'Escape') { thoat.current = true; return; }
    if (e.key === 'Tab' && !thoat.current && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault();
      thutLe(e.currentTarget, e.shiftKey);
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onChay();
    }
    if (e.key !== 'Shift') thoat.current = false;
  };
  // Hai nút này dành cho điện thoại, vì bàn phím ảo không có phím Tab.
  const nut = (ra) => ({ type: 'button', class: 'btn led', onPointerDown: (e) => e.preventDefault(), onClick: () => { o.current.focus(); thutLe(o.current, ra); } });
  return (
    <>
      <div class="o-ma-cuon">
        <pre class="o-ma-so" aria-hidden="true">{Array.from({ length: soDong }, (_, i) => (
          <span key={i} class={i + 1 === dongLoi ? 'loi' : ''}>{i + 1}{'\n'}</span>
        ))}</pre>
        <div class="o-ma-viet">
          {dongLoi > 0 && <i class="o-ma-vach" style={{ '--dong': dongLoi - 1 }} />}
          <pre class="o-ma-mau" aria-hidden="true">{mau}{'\n'}</pre>
          <textarea ref={o} id={id} value={ma} wrap="off" rows={1} spellcheck={false} autocapitalize="off" autocomplete="off" autocorrect="off"
            aria-label={nhan} aria-describedby={moTa}
            onInput={(e) => onMa(e.currentTarget.value)} onKeyDown={phim}
            onFocus={() => { thoat.current = false; napPython().catch(() => {}); }} />
        </div>
      </div>
      <div class="o-ma-cham">
        <button {...nut(false)}>{EN ? 'Indent' : 'Thụt vào'}</button>
        <button {...nut(true)}>{EN ? 'Outdent' : 'Lùi ra'}</button>
      </div>
    </>
  );
}

function Loi({ loi, ma }) {
  const cau = loi.dong && ma.split('\n')[loi.dong - 1]?.trim();
  return (
    <div class="o-ma-loi">
      <p>{loi.thongBao}</p>
      {cau && <p class="o-ma-dong">{EN ? 'Line' : 'Dòng'} {loi.dong}: <code>{cau}</code></p>}
      {loi.nguyenVan && (
        <>
          <p class="o-ma-goc"><code>{loi.nguyenVan.split('\n').pop()}</code></p>
          {loi.nguyenVan.includes('\n') && <details><summary>{EN ? 'Full Python error' : 'Xem nguyên văn lỗi của Python'}</summary><pre tabIndex={0}>{loi.nguyenVan}</pre></details>}
        </>
      )}
    </div>
  );
}

function Ca({ ca }) {
  return (
    <li class={ca.dat ? 'dat' : 'chua'}>
      <p><b>{ca.dat ? (EN ? '✓ Passed' : '✓ Đạt') : EN ? '✕ Failed' : '✕ Chưa đạt'}</b> <span>{ca.ten}</span></p>
      {!ca.dat && (ca.nhan !== null || ca.mong !== null) && (
        <dl>
          {ca.nhan !== null && <div><dt>{EN ? 'Got' : 'Nhận được'}</dt><dd><code>{ca.nhan}</code></dd></div>}
          {ca.mong !== null && <div><dt>{EN ? 'Expected' : 'Cần'}</dt><dd><code>{ca.mong}</code></dd></div>}
        </dl>
      )}
      {ca.ghiChu && <p class="o-ma-ghi">{ca.ghiChu}</p>}
      {ca.in && <details><summary>{EN ? 'Output from this test' : 'Xem phần in ra khi chạy test này'}</summary><pre tabIndex={0}>{ca.in}</pre></details>}
    </li>
  );
}

// Kể tên hàm: khop, gui_lenh
const ke = (ds) => ds.map((t, i) => <span key={t}>{i > 0 && ', '}<code>{t}</code></span>);

// Bản tiếng Việt gọi mỗi ca kiểm là một “test”, như người viết code vẫn nói.
function tomTat({ loi, kiem, ok }) {
  const dat = kiem.filter((c) => c.dat).length, n = kiem.length;
  if (loi?.loai === 'KhongNapDuoc') return EN ? 'Python couldn’t start' : 'Chưa chạy được';
  if (loi && n) {
    if (!dat) return EN ? 'No tests passed' : 'Chưa đạt test nào';
    return EN ? `Passed ${dat} ${dat === 1 ? 'test' : 'tests'}, then stopped with an error` : `Đạt ${dat} test rồi dừng vì lỗi`;
  }
  if (loi?.trongKiem) return EN ? 'The tests couldn’t run' : 'Không chạy được các test';
  if (loi) {
    if (loi.dong) return EN ? `Your code stopped with an error on line ${loi.dong}` : `Code dừng vì lỗi ở dòng ${loi.dong}`;
    return EN ? 'Your code stopped with an error' : 'Code dừng vì lỗi';
  }
  if (!n) return EN ? 'Finished with no errors' : 'Chạy xong, không có lỗi';
  if (ok) return n === 1 ? (EN ? 'Passed the test' : 'Đã đạt test') : EN ? `Passed all ${n} tests` : `Đạt cả ${n} test`;
  return EN ? `Passed ${dat} of ${n} tests` : `Đạt ${dat} trên ${n} test`;
}

/**
 * Ô viết và chạy Python.
 * khoa: tên riêng của ô (đổi khóa là ô mới). mau: mã ban đầu. kiem: chuỗi Python chứa các ca kiểm.
 * luu(ma)/daLuu: nháp; nháp thiếu tên hàm có trong mau thì không mở lại, người học vẫn lấy lại được bằng một nút. goiY: mảng chữ hoặc JSX. loiGiai: chuỗi mã. onDat(): mọi ca đều đạt. cao: số dòng tối thiểu.
 * daDat, daTruot, onTruot(n): đã đạt từ lần trước chưa, đã chạy chưa đạt mấy lần (đếm tới LAN_MO_LOI_GIAI). Bài lưu lại để tải lại trang thì lời giải không bị khóa.
 */
export function OMa(p) { return <MotO key={p.khoa} {...p} />; }

function MotO({ khoa, mau, kiem = '', luu, daLuu, daDat = false, daTruot = 0, onTruot, goiY = [], loiGiai, onDat, tieuDe = EN ? 'Your code' : 'Viết code', cao = 8 }) {
  const id = useId();
  // Nháp cũ không có tên mà các ca kiểm gọi (chẳng hạn hàm đã đổi tên) thì không bao giờ đạt được, nên bắt đầu lại từ mã ban đầu.
  const [cu0] = useState(() => { const thieu = daLuu === undefined ? [] : tenThieu(mau, daLuu); return thieu.length ? { ma: daLuu, thieu } : null; });
  const [ma, setMa] = useState(cu0 ? mau : daLuu ?? mau);
  const [buoc, setBuoc] = useState(null); // null | 'nap' | 'chay'
  const [kq, setKq] = useState(null);     // { ...kết quả chayPython, ma: bản mã đã chạy }
  const [chuIn, setChuIn] = useState(''); // chữ đang in ra trong lúc chạy
  const [truot, setTruot] = useState(daTruot);
  const [datTruoc] = useState(daDat); // đạt từ lần mở trang trước
  const [tungDat, setTungDat] = useState(daDat);
  const [soGoiY, setSoGoiY] = useState(0);
  const [xemGiai, setXemGiai] = useState(false);
  const [boDi, setBoDi] = useState(cu0); // { ma, thieu? }: mã vừa bị mã ban đầu thay chỗ, giữ để lấy lại

  // Lưu nháp chậm nửa giây sau lần gõ cuối; rời trang hay ẩn trang thì lưu ngay.
  const cho = useRef({ hen: 0, ma: null });
  const luuMoi = useRef(luu);
  luuMoi.current = luu;
  const luuNgay = () => {
    clearTimeout(cho.current.hen);
    if (cho.current.ma !== null) luuMoi.current?.(cho.current.ma);
    cho.current.ma = null;
  };
  const doiMa = (moi) => {
    setMa(moi);
    setBoDi(null);
    clearTimeout(cho.current.hen);
    cho.current = { ma: moi, hen: setTimeout(luuNgay, 500) };
  };
  const conDay = useRef(true);
  useEffect(() => {
    conDay.current = true;
    const an = () => { if (document.visibilityState === 'hidden') luuNgay(); };
    addEventListener('pagehide', luuNgay);
    document.addEventListener('visibilitychange', an);
    return () => {
      conDay.current = false;
      luuNgay();
      removeEventListener('pagehide', luuNgay);
      document.removeEventListener('visibilitychange', an);
    };
  }, []);

  const chay = async () => {
    if (buoc) return;
    luuNgay();
    setKq(null); setChuIn('');
    document.getElementById(`${id}-ma`)?.closest('.o-ma-cuon').scrollTo({ left: 0 }); // để đọc lại được đầu các dòng
    setBuoc('nap');
    await napPython().catch(() => {}); // lỗi nạp sẽ được chayPython báo lại đàng hoàng
    if (!conDay.current) return;
    setBuoc('chay');
    let gom = '', khung = 0; // mã in liên tục cũng chỉ vẽ lại mỗi khung hình một lần
    const r = await chayPython({ code: ma, kiem, onIn: (s) => { gom += s; khung ||= requestAnimationFrame(() => { khung = 0; setChuIn(gom); }); } });
    cancelAnimationFrame(khung);
    if (!conDay.current) return;
    setKq({ ...r, ma });
    setBuoc(null);
    if (r.ok && r.kiem.length) { setTungDat(true); onDat?.(); }
    else if (!r.ok && r.loi?.loai !== 'KhongNapDuoc' && truot < LAN_MO_LOI_GIAI) { setTruot(truot + 1); onTruot?.(truot + 1); }
  };
  const traLai = () => { const cu = ma; doiMa(mau); luuNgay(); setBoDi({ ma: cu }); };
  const layLai = () => { const cu = boDi.ma; doiMa(cu); luuNgay(); };

  const con = LAN_MO_LOI_GIAI - truot, moGiai = tungDat || con <= 0;
  const chuRa = kq ? kq.in : chuIn;
  const cu = kq && kq.ma !== ma;
  const dongLoi = kq && !cu ? kq.loi?.dong ?? kq.kiem.find((c) => c.loi?.dong)?.loi.dong ?? 0 : 0;
  return (
    <section class="board o-ma" aria-labelledby={`${id}-ten`}>
      <div class="board-head"><h3 id={`${id}-ten`}>{tieuDe}</h3><span>{EN ? 'Python 3.14, running on your own computer' : 'Python 3.14, chạy ngay trên máy bạn'}</span></div>
      <OSoan id={`${id}-ma`} ma={ma} onMa={doiMa} dongLoi={dongLoi} cao={cao} onChay={chay} moTa={`${id}-phim`} nhan={`${EN ? 'Python code' : 'Code Python'}: ${tieuDe}`} />
      <p class="o-ma-phim" id={`${id}-phim`}>{EN
        ? 'Tab indents and Shift+Tab outdents. To leave the editor with the keyboard, press Esc, then Tab. Ctrl+Enter (⌘+Enter on a Mac) runs your code.'
        : 'Bấm Tab để thụt lề, Shift+Tab để lùi ra. Muốn rời ô này bằng bàn phím thì bấm Esc rồi Tab. Bấm Ctrl+Enter (trên máy Mac là ⌘+Enter) để chạy.'}</p>
      <div class="actions o-ma-nut">
        <button type="button" class="btn led solid" onClick={chay} aria-disabled={buoc !== null}>{buoc === 'nap' ? (EN ? 'Starting Python…' : 'Đang mở Python…') : buoc ? (EN ? 'Running…' : 'Đang chạy…') : EN ? 'Run' : 'Chạy'}</button>
        {boDi === null
          ? <button type="button" class="btn led" onClick={traLai} disabled={ma === mau || buoc !== null}>{EN ? 'Reset to starter code' : 'Trả lại code ban đầu'}</button>
          : <button type="button" class="btn led" onClick={layLai} disabled={buoc !== null}>{EN ? 'Bring my code back' : 'Lấy lại code của tôi'}</button>}
      </div>

      {boDi?.thieu && <p class="o-ma-ghi">{EN
        ? <>Your saved draft doesn’t have {ke(boDi.thieu)}, which the tests call by name, so the editor is back to the starter code.</>
        : <>Bản nháp bạn lưu lần trước không có {ke(boDi.thieu)}, mà các test lại gọi đúng tên này, nên ô này bắt đầu lại từ code ban đầu.</>}</p>}

      <div class="o-ma-kq">
        <p role="status" class={kq ? (kq.ok ? 'o-ma-tom dat' : 'o-ma-tom chua') : 'o-ma-tom'}>
          {kq ? tomTat(kq) : buoc === 'nap' ? (EN ? 'Starting Python takes a few seconds. After that your code runs right away.' : 'Lần đầu mở Python mất vài giây, các lần sau sẽ chạy ngay.') : ''}
        </p>
        {cu && <p class="o-ma-ghi">{EN ? 'You changed the code after this run. Press Run to test it again.' : 'Bạn đã sửa code sau lần chạy này. Bấm Chạy để test lại.'}</p>}
        {kq?.loi && <Loi loi={kq.loi} ma={kq.ma} />}
        {kq?.loi && !kq.loi.trongKiem && !kq.kiem.length && kiem && kq.loi.loai !== 'KhongNapDuoc' && <p class="o-ma-ghi">{EN ? 'Your code didn’t finish, so none of the tests ran.' : 'Code của bạn chưa chạy hết nên chưa test nào được chạy.'}</p>}
        {kq?.kiem.length > 0 && <ul class="o-ma-ca">{kq.kiem.map((c, i) => <Ca key={i} ca={c} />)}</ul>}
        {chuRa && <div class="o-ma-in"><h4>{EN ? 'Output' : 'Phần in ra'}</h4><pre tabIndex={0}>{chuRa}</pre></div>}
      </div>

      {(goiY.length > 0 || loiGiai) && (
        <div class="o-ma-giup">
          <div aria-live="polite">
            {soGoiY > 0 && <ol>{goiY.slice(0, soGoiY).map((g, i) => <li key={i}><b>{EN ? 'Hint' : 'Gợi ý'} {i + 1}</b> <span>{g}</span></li>)}</ol>}
          </div>
          <div class="actions">
            {soGoiY < goiY.length && <button type="button" class="btn led" onClick={() => setSoGoiY(soGoiY + 1)}>{soGoiY ? (EN ? 'Next hint' : 'Gợi ý tiếp') : EN ? 'Show hint' : 'Xem gợi ý'} ({soGoiY + 1}/{goiY.length})</button>}
            {loiGiai && <button type="button" class="btn led" disabled={!moGiai} aria-expanded={xemGiai} onClick={() => setXemGiai(!xemGiai)}>{xemGiai ? (EN ? 'Hide solution' : 'Đóng lời giải') : EN ? 'Show solution' : 'Xem lời giải'}</button>}
          </div>
          {loiGiai && !moGiai && <p class="o-ma-ghi">{EN
            ? `The solution opens once you pass, or after ${con} more failed ${con === 1 ? 'run' : 'runs'}.`
            : `Lời giải sẽ mở khi bạn đạt hết các test, hoặc sau ${con} lần chạy chưa đạt nữa.`}</p>}
          {loiGiai && datTruoc && !kq?.ok && <p class="o-ma-ghi">{EN
            ? 'You’ve already passed this exercise, so the solution stays open. You can still change your code and run it again.'
            : 'Bạn đã làm đạt bài này rồi nên lời giải luôn mở. Bạn vẫn có thể sửa code và chạy lại.'}</p>}
          {xemGiai && <pre class="o-ma-giai" tabIndex={0}>{toMau(loiGiai)}</pre>}
        </div>
      )}
    </section>
  );
}
