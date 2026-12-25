import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { useTien } from '../../core/nhip.js';
import { num, pct, signed } from '../../core/format.js';
import { banChep, BAY, CO_N, DO, docDo, gio, KIEM, LO, LOI, LOI_GIAI, MAU, N0, N5, SANG, SAU, soHaiBan, TONG_CHEP } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b61.css';

const TEN = { cho: 'Chờ', mua: 'Mở long', ban: 'Mở short', giu: 'Giữ tiếp', dong: 'Đóng vị thế' };
const mauLai = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const gia1 = (x) => num(x, Number.isInteger(x) ? 0 : 1);

// Thang đo tự co theo dữ liệu: với N nhỏ, đường SMA của hàm cũ bay lên rất xa giá.
function truc(ds) {
  const lo = Math.min(...ds), hi = Math.max(...ds), b = [2, 5, 10, 20, 50, 100].find((k) => (hi - lo) / k <= 6);
  const min = Math.floor(lo / b) * b, max = Math.ceil(hi / b) * b;
  return { min, max, ticks: Array.from({ length: (max - min) / b + 1 }, (_, i) => min + i * b), fmt: (v) => num(v), tip: (v) => `${num(v, 2)} điểm` };
}
function DoThi({ n, cao = 230 }) {
  const d = useMemo(() => banChep(n), [n]), p = useTien(n, 900); // vừa đổi N thì hai đường vẽ lại từ đầu buổi
  return (
    <figure class="solo">
      <figcaption><i class="key white" />Giá <i class="key dash b61-key" />SMA {num(n)} tick do hàm tính ra</figcaption>
      <LineChart height={cao} den={p < 1 ? p * SANG : undefined} label={`Giá và SMA ${num(n)} tick do hàm tính ra. Cuối buổi, giá là ${num(d.gia.at(-1)[1], 1)} còn SMA là ${num(d.sma.at(-1)[1], 1)}.`}
        series={[{ id: 'gia', name: 'giá', tone: 'white', points: d.gia, end: false }, { id: 'sma', name: 'SMA', tone: 'dash', points: d.sma, end: false }]}
        tipX={(v) => <em>{gio(v)}</em>}
        x={{ min: 0, max: SANG, ticks: [0, 1800, 3600, 5400], fmt: (v) => gio(v).slice(0, 5), label: 'Giờ' }}
        y={truc([...d.gia, ...d.sma].map((p) => p[1]))} />
    </figure>
  );
}

const NHAN_N = { duyet: 'Bạn đã duyệt hàm này', them: 'Bạn muốn chạy thêm dữ liệu', so: 'Bạn muốn so bằng mắt', nho: 'Bạn muốn thử với sáu giá tự cộng' };

function SoiBanChep({ guess, p, keep, sang2 }) {
  const { n, thu, o, cong, bo } = p, d = useMemo(() => banChep(n), [n]);
  const doi = (v) => keep({ n: v, thu: thu.includes(v) ? thu : [...thu, v] });
  const tong = o.reduce((s, i) => s + SAU[i], 0), du = thu.length >= 3 || cong;
  const cham = (i) => {
    if (cong) { keep({ bo: i }); return; }
    const moi = o.includes(i) ? o.filter((x) => x !== i) : [...o, i];
    keep({ o: moi, ...(moi.reduce((s, k) => s + SAU[k], 0) === TONG_CHEP ? { cong: true } : {}) });
  };
  return (
    <>
      <div class="lead">
        <h2>Tìm lỗi khi chưa có code</h2>
        <p>{NHAN_N[guess]}. Đồng nghiệp chưa gửi code, nhưng bạn có thể gọi thử hàm với N tùy ý. Bạn hãy đổi sang ít nhất hai giá trị N khác để xem hàm trả về gì.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Hàm SMA chép từ sách</h3><span>Giá mô phỏng, {num(SANG)} tick, {gio(0).slice(0, 5)} tới {gio(SANG).slice(0, 5)}</span></div>
        <div class="controls"><Segments label="N, số tick để tính trung bình" value={n} options={CO_N.map((v) => ({ v, ten: num(v) }))} onChange={doi} /></div>
        <DoThi n={n} />
        <div class="stats b61-ba">
          <Stat label="Tín hiệu trong buổi" value={num(d.tinHieu)} />
          <Stat label="SMA nằm trên giá" value={pct(d.tren)} note="tính theo số tick" />
          <Stat label="SMA cuối buổi" value={num(d.sma.at(-1)[1], 1)} note={`giá là ${num(d.gia.at(-1)[1], 1)}`} />
        </div>
        {!du && <p class="hint">{thu.length < 2 ? 'Với N = 2.000 thì chưa thấy gì lạ. Bạn thử một N nhỏ hơn xem.' : 'Bạn thử thêm một N nữa, sau đó phần tính tay sẽ hiện ra bên dưới.'}</p>}
      </div>
      {du && (
        <div class="board">
          <div class="board-head"><h3>Cho hàm tính sáu giá, N = {N5}</h3><span>Giá mới nhất nằm bên phải</span></div>
          <p>Hàm trả về SMA là <b>{num(TONG_CHEP / N5)}</b>, tức là tổng các giá nó đã cộng bằng <b>{num(TONG_CHEP)}</b>. {cong ? <>Bạn đã cộng ra đúng tổng đó. Giờ hãy chạm vào giá lẽ ra <b>không</b> được tính.</> : 'Nó đã cộng những giá nào? Bạn chạm vào từng ô cho tới khi ra đúng tổng này.'}</p>
          <div class="b61-o" role="group" aria-label="Sáu giá, cũ bên trái, mới bên phải">
            {SAU.map((v, i) => <button key={i} type="button" class={cong ? (bo === i ? 'bo' : 'on') : o.includes(i) ? 'on' : ''} aria-pressed={cong ? bo !== i : o.includes(i)} disabled={cong && bo === 0} onClick={() => cham(i)}>{num(v)}</button>)}
          </div>
          {!cong && <p class="hint" aria-live="polite">{o.length ? `${o.length} giá, tổng ${num(tong)}. ${tong < TONG_CHEP ? `Còn thiếu ${num(TONG_CHEP - tong)}.` : ''}` : 'Bạn chưa chọn giá nào.'}</p>}
          {cong && (
            <div class="verdict b61-ket" aria-live="polite">
              <p><b>Hàm cộng tới 6 giá mà chỉ chia cho {N5}.</b> {bo === undefined ? `Trung bình của năm giá mới nhất phải nằm giữa năm giá đó, không thể lên tới ${num(TONG_CHEP / N5)}.` : bo === 0 ? `Bỏ giá cũ nhất là ${num(SAU[0])} ra thì còn 5.215 ÷ 5 = 1.043.` : bo === 5 ? 'Đây là giá mới nhất nên SMA phải tính nó. Bạn tìm giá không thuộc năm giá gần nhất.' : 'Giá này vẫn thuộc năm giá gần nhất nên phải được tính. Bạn tìm một giá cũ hơn.'}</p>
              {bo === 0 && <>
                <p>Khi cộng thừa một giá, SMA bị đẩy lên một khoảng bằng giá chia cho N. Với giá 1.040 và N = 20 thì SMA lệch 52 điểm, ai nhìn cũng thấy. Còn với N = {num(N0)} thì chỉ lệch 0,52 điểm, nên đồ thị trông vẫn ổn.</p>
                <div class="actions"><button type="button" class="btn led solid" onClick={sang2}>Làm thay thuật toán trong 7 tick</button></div>
              </>}
            </div>
          )}
        </div>
      )}
    </>
  );
}

const LY_DO = [
  () => 'Ở tick trước giá đã nằm trên SMA, tick này vẫn nằm trên. Giá không cắt qua SMA nên không có tín hiệu.',
  () => 'Giá giảm 1 điểm nhưng vẫn cao hơn SMA. Luật chỉ xét lúc giá cắt qua SMA, nên giá giảm thôi thì chưa đủ.',
  () => 'Ở tick trước, giá 1.044 nằm trên SMA 1.043,6. Tick này giá còn 1.042, nằm dưới SMA. Giá vừa cắt xuống nên phải mở short.',
  () => 'Short ở 1.042 mà giá xuống 1.039 là đang lãi 3 điểm, chưa đủ 4 điểm để chốt. Công thức cắt lỗ in ở tr. 243 lấy giá mở vị thế trừ đi 3, tức là đúng 1.039. Nếu làm theo công thức đó, bạn sẽ đóng vị thế ngay lúc đang lãi.',
  () => 'Giờ chỉ còn lãi 1 điểm, chưa chạm mức nào nên bạn giữ tiếp.',
  () => 'Giá vừa cắt lên trên SMA, nhưng khi đang có vị thế thì luật chỉ xét take-profit và stop-loss. Bạn mới lỗ 1 điểm nên vẫn giữ.',
  () => 'Short ở 1.042 mà giá lên 1.045 là lỗ 3 điểm. Giá đã chạm mức stop-loss nên phải đóng.',
];
function ChayTay({ p, keep, sang3, dau }) {
  const { lam, qua } = p, het = qua >= BAY.length, b = BAY[Math.min(qua, BAY.length - 1)], tra = lam[qua];
  const xong = BAY.slice(0, het ? BAY.length : qua + (tra ? 1 : 0));
  const dung = lam.filter((v, i) => v === BAY[i].viec).length;
  const nut = b.vt ? ['giu', 'dong'] : ['cho', 'mua', 'ban'];
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Làm thay thuật toán trong 7 tick</h2>
        <p>Lần này SMA tính trên {N5} tick và cộng đúng {N5} giá. Khi giá cắt lên trên SMA thì mở <Term k="vithemua">long</Term>, cắt xuống dưới thì mở <Term k="vitheban">short</Term>, và giá bằng đúng SMA cũng tính là đã cắt. Khi đang có <Term k="vithe">vị thế</Term> thì chỉ xét hai mức: lãi {LOI} điểm thì <Term k="chotloi">chốt lời</Term>, lỗ {LO} điểm thì <Term k="catlo">cắt lỗ</Term>.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{het ? 'Hết 7 tick' : `Tick ${qua + 1} trên ${BAY.length}`}</h3><span>Giá mô phỏng</span></div>
        {!het && <>
          <div class="b61-cua" role="img" aria-label={`Giá ${num(b.roi)} vừa bị loại ra, giá ${num(b.p)} vừa thêm vào. Năm giá đang được tính: ${b.cua.map((v) => num(v)).join(', ')}.`}>
            <s>{num(b.roi)}</s>{b.cua.map((v, i) => <b key={i} class={i === N5 - 1 ? 'moi' : ''}>{num(v)}</b>)}
          </div>
          <div class="table-scroll">
            <table class="quote b61-hai">
              <caption class="sr">So giá với SMA ở tick trước và tick này</caption>
              <thead><tr><th scope="col">Tick</th><th scope="col">Giá</th><th scope="col">SMA {N5}</th><th scope="col">Giá so với SMA</th></tr></thead>
              <tbody>
                <tr><th scope="row">Trước</th><td>{num(b.giaTruoc)}</td><td>{num(b.smaTruoc, 1)}</td><td>{b.giaTruoc > b.smaTruoc ? 'ở trên' : 'ở dưới'}</td></tr>
                <tr><th scope="row">Hiện tại</th><td>{num(b.p)}</td><td>{num(b.sma, 1)}</td><td>{b.p > b.sma ? 'ở trên' : 'ở dưới'}</td></tr>
              </tbody>
            </table>
          </div>
          <p>{b.vt ? <>Bạn đang short 1 hợp đồng ở giá {num(b.vt.gia)}.</> : 'Bạn chưa có vị thế nào.'}</p>
          <div class="btn-row" role="group" aria-label="Thuật toán phải làm gì">
            {nut.map((v) => <button key={v} type="button" class={`btn led ${tra === v ? 'solid' : ''}`} aria-pressed={tra === v} disabled={!!tra} onClick={() => keep({ lam: [...lam, v] })}>{TEN[v]}</button>)}
          </div>
          {tra && (
            <div class="verdict" aria-live="polite">
              <p><b>{tra === b.viec ? 'Đúng luật.' : `Theo luật thì phải ${TEN[b.viec].toLowerCase()}.`}</b> {LY_DO[qua]()}</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ qua: qua + 1 })}>{qua + 1 < BAY.length ? 'Sang tick tiếp theo' : 'Xem lại cả 7 tick'}</button></div>
            </div>
          )}
        </>}
        {xong.length > 0 && <NhatKy label="Các tick đã qua" cot={['Tick', 'Giá', 'SMA', 'Theo luật', 'Bạn chọn']} dong={xong.map((x, i) => ({ id: i, o: [num(i + 1), num(x.p), num(x.sma, 1), TEN[x.viec], lam[i] === x.viec ? '✓' : `✕ ${TEN[lam[i]]}`] }))} />}
        {het && (
          <div class="verdict">
            <p><b>Bạn làm đúng {dung} trên {BAY.length} tick.</b> Nếu theo đúng luật thì lần này thuật toán short ở 1.042, đóng ở 1.045 và lỗ 3 điểm. Mỗi ngày có hàng nghìn tick như vậy, nên giờ bạn sẽ viết code để nó tự làm.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={sang3}>Viết ba hàm bằng Python</button></div>
          </div>
        )}
      </div>
    </>
  );
}

const veVong = (v) => [gio(v[0]), v[1] > 0 ? 'Long' : 'Short', gio(v[2]), <span class={mauLai(v[3])}>{signed(v[3] / 10, 1)}</span>];
function SoSanh({ cua, read }) {
  const h = useMemo(() => soHaiBan(), []), chep = h.vongChep.map((x) => [x.t, x.h, x.ra, x.lai]), cot = ['Vào', 'Vị thế', 'Ra', 'Lãi (điểm)'];
  const lai = (ds) => ds.reduce((s, x) => s + x[3], 0) / 10, a = lai(chep), b = cua ? lai(cua.vong) : null;
  return (
    <>
      <div class="stats b61-ba">
        <Stat label="Hàm cũ" value={`${num(h.chep)} tín hiệu`} note={<>ba round trip, {signed(a, 1)} điểm</>} />
        <Stat label="Hàm của bạn" value={cua ? `${num(cua.so)} tín hiệu` : 'chưa đo được'} note={cua ? <>ba round trip, {signed(b, 1)} điểm</> : 'bạn bấm Chạy lần nữa'} />
        <Stat label="Tín hiệu trùng nhau" value={cua ? num(h.trung) : '…'} note="cùng giây, cùng chiều" />
      </div>
      {cua && <div class="two b61-doi">
        <figure><figcaption>Hàm cũ</figcaption><NhatKy label="Ba round trip của hàm cũ" cot={cot} dong={chep.map((v, i) => ({ id: i, o: veVong(v) }))} /></figure>
        <figure><figcaption>Hàm của bạn</figcaption><NhatKy label="Ba round trip của hàm bạn viết" cot={cot} dong={cua.vong.map((v, i) => ({ id: i, o: veVong(v) }))} /></figure>
      </div>}
      <p class="verdict"><b>Hàm sai thì lãi, còn hàm đúng lại lỗ.</b> Nhìn vào một buổi sáng thì bạn không biết được code nào đúng, vì cả hai đang chạy trên giá đi ngẫu nhiên. Thử với sáu giá thì biết ngay, vì bạn đã tự tính được đáp án từ trước. Web đã thử thêm 2.000 buổi sáng khác, và hai hàm không trùng nhau một tín hiệu nào.</p>
      <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
    </>
  );
}

function SMA({ guess, play, keep, unlock, unlocked, read }) {
  const p = { chang: 1, n: N0, thu: [N0], o: [], lam: [], qua: 0, ...play };
  const dau = useRef(null), kq = useRef(null), ma = useRef(play?.ma ?? MAU);
  const [dangDo, setDangDo] = useState(false);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start' }); }, 0);
  const sang = (n) => { keep({ chang: n }); toi(dau); };
  const xong = async () => {
    setDangDo(true);
    let r = null;
    try { r = docDo((await chayPython({ code: ma.current + DO(), hetGio: 30_000 })).in); } catch { /* máy Python hỏng thì vẫn mở phần giải thích */ }
    setDangDo(false);
    keep({ dat: true, cua: r ?? undefined });
    unlock();
    toi(kq);
  };
  if (p.chang === 1) return <><SoiBanChep guess={guess} p={p} keep={keep} sang2={() => sang(2)} /><p class="fine">Giá trong bài đi ngẫu nhiên theo một seed cố định, và bài giả định mỗi giây có một <Term k="tick">tick</Term>.</p></>;
  if (p.chang === 2) return <ChayTay p={p} keep={keep} sang3={() => sang(3)} dau={dau} />;
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Viết ba hàm cho thuật toán</h2>
        <p>Đây là code đồng nghiệp chép từ sách. Hàm đầu tiên cộng thừa một giá, hàm thứ hai chưa viết, còn hàm thứ ba chỉ đúng khi bạn đang long. Bạn bấm Chạy để xem chúng không đạt những test nào, rồi sửa lại.</p>
      </div>
      <OMa khoa="b61-sma" tieuDe="Ba hàm của thuật toán SMA" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={20}
        goiY={[
          <><code>prices[-n:]</code> lấy đúng n phần tử cuối. Trước đó, bạn nhớ xử lý trường hợp chưa đủ n giá.</>,
          <>SMA của tick trước là <code>sma(prices[:-1], n)</code>. Giá trị này có thể là <code>None</code>.</>,
          'Bạn so giá trước với SMA trước, rồi so giá hiện tại với SMA hiện tại. Khi hai phép so cho kết quả ngược nhau thì giá mới thật sự cắt qua SMA.',
          <>Trong <code>should_close</code>, bạn hãy tính lãi trước: đang long thì lấy <code>price - entry</code>, đang short thì lấy <code>entry - price</code>. Có số lãi rồi thì một điều kiện dùng được cho cả hai chiều.</>,
        ]} />
      {dangDo && <p class="fine" role="status">Đang chạy ba hàm của bạn qua {num(SANG)} tick…</p>}
      {p.dat && (
        <div class="board" ref={kq} tabIndex={-1}>
          <div class="board-head"><h3>Cùng một buổi sáng, N = {num(N0)}</h3><span>Mô phỏng, take-profit và stop-loss đều 3 điểm, chưa trừ phí</span></div>
          <SoSanh cua={p.cua} read={read} />
        </div>
      )}
      {!unlocked && <p class="fine">Khi code đạt cả mười test thì phần giải thích sẽ mở. Nếu bí, bạn có thể xem gợi ý, và sau ba lần chạy chưa đạt thì lời giải cũng mở.</p>}
      {p.dat && <p class="fine">Web chọn buổi sáng này vì hôm đó hàm sai lại có lãi. Tính trung bình 2.000 buổi thì cả hai hàm đều quanh mức 0 điểm khi chưa trừ phí.</p>}
    </>
  );
}

const NOI = { duyet: 'duyệt luôn', them: 'chạy thêm một tháng dữ liệu', so: 'so bằng mắt với đồ thị khác', nho: 'thử với sáu giá tự cộng được' };
const MO_DAU = {
  duyet: 'Bạn đã duyệt một hàm sai.',
  them: 'Có chạy thêm một tháng thì hàm vẫn sai y như vậy, mà tín hiệu vẫn ra đều.',
  so: 'Nhìn bằng mắt thì khó thấy lỗi, vì SMA chỉ lệch 0,52 điểm.',
  nho: 'Bạn đã chọn đúng phép thử.',
};

export default function Bai61() {
  return (
    <LessonShell id={61}
      intro={
        <div class="prose">
          <p>Desk của bạn cần một thuật toán đơn giản để chạy thử hệ thống trên hợp đồng <Term k="vn30f1m">VN30F1M</Term>. Một đồng nghiệp chép công thức <Term k="sma">đường trung bình động SMA</Term> từ sách vào Python. Luật là giá cắt lên trên đường này thì mua, cắt xuống dưới thì bán. Mỗi điểm trị giá 100.000 đồng.</p>
          <p>Anh ấy gửi cho bạn đồ thị của một buổi sáng, tính với N = 2.000 <Term k="tick">tick</Term>. Cả buổi có 46 <Term k="tinhieu">tín hiệu</Term> và Python không báo lỗi gì. Anh ấy nhắn thêm: “Chạy được rồi, đưa lên tài khoản thật nhé?”</p>
          <div class="board b61-gui"><DoThi n={N0} cao={210} /></div>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn trả lời thế nào?',
        options: [
          { id: 'duyet', text: 'Duyệt luôn, vì SMA bám sát giá và tín hiệu ra đều' },
          { id: 'them', text: 'Chạy thêm một tháng dữ liệu, tín hiệu vẫn ra đều thì duyệt' },
          { id: 'so', text: 'So với đồ thị của công ty chứng khoán, trông giống thì duyệt' },
          { id: 'nho', text: 'Cho hàm tính thử sáu giá mà mình tự cộng được' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <SMA {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Công thức in ở <Page n="241" /> và <Page n="242" /> cộng từ giá hiện tại lùi về tới giá của N tick trước. Như vậy là N + 1 giá, mà chỉ chia cho N. Số hạng cuối phải là giá của N − 1 tick trước (xem <a href="#/dinh-chinh">Đính chính</a>).</p>
          <p>SMA thuộc nhóm <Term k="quantinh">momentum</Term>: khi giá cắt qua đường trung bình, sách kỳ vọng nó còn đi tiếp trong ngắn hạn (<Page n="241" />). Mỗi lần thuật toán chỉ mở 1 hợp đồng, và một ngày mở nhiều nhất 3 vị thế. Nó đặt lệnh mua ở <Term k="tranSan">giá trần</Term>, lệnh bán ở giá sàn để khớp được ngay (<Page n="242" />). Cuối ngày còn vị thế thì đóng bằng lệnh <Term k="atc">ATC</Term> (<Page n="243" />).</p>
          <p>Hai công thức chốt lời và cắt lỗ ở <Page n="243" /> chỉ đúng khi bạn đang long. Khi short thì phải đổi dấu.</p>
          <p>Sách ghi N/A cho cả lợi nhuận lẫn <Term k="mdd">max drawdown</Term>, chỉ nói thuật toán này chạy tốt khi thị trường có <Term k="xuhuong">xu hướng</Term> rõ ràng (<Page n="243" />). Bạn phải sửa code cho đúng rồi mới chạy <Term k="kiemthu">backtest</Term>.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Với thuật toán của bạn, mỗi hàm tính toán nên có ít nhất một test mà bạn đã tự tính đáp án bằng tay. Hãy viết test đó trước khi chạy với dữ liệu thật.</p>
          <HienNay k="ma-hop-dong" />
          <HienNay k="loai-lenh-phai-sinh" />
        </>
      }
    />
  );
}
