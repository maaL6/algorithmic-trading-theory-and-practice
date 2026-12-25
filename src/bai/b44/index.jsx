import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { useBan } from '../../ban/ban.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct } from '../../core/format.js';
import { BA_DUONG, canLai, cham, DAI, hut, LECH, NAM, ngayMai, NGUONG, OAN_KHAC, SACH_MDD, soNam, sut, sutTien } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b44.css';

const TIEN = sutTien(DAI);
const THONG = {
  gia: { ten: 'Bốn mốc giá', dv: 'nghìn đồng', x: (i) => ['Lúc mua', '', '', 'Hôm nay'][i], moc: (i) => `mốc ${i + 1}`, y: [80, 125], ticks: [80, 90, 100, 110, 120], xt: [0, 1, 2, 3], truc: '' },
  thang: { ten: 'Tám tháng', dv: 'triệu đồng', x: (i) => String(i + 1), moc: (i) => `tháng ${i + 1}`, y: [1050, 1700], ticks: [1100, 1200, 1300, 1400, 1500, 1600, 1700], xt: [0, 1, 2, 3, 4, 5, 6, 7], truc: 'Tháng' },
  dai: { ten: 'Ba năm', dv: 'triệu đồng', x: (i) => num(i), moc: (i) => `phiên ${num(i)}`, y: [80, 320], ticks: [100, 150, 200, 250, 300], xt: [0, 250, 500, 750], truc: 'Phiên' },
};
const THU_TU = ['gia', 'thang', 'dai'];
const TAB = [{ v: 1, ten: 'Bốn mốc' }, { v: 2, ten: 'Tám tháng' }, { v: 3, ten: 'Ba năm' }, { v: 4, ten: 'Chạy thật' }];

// Đường kéo được: chạm vào đâu thì đặt mốc đang cầm vào đó. Hai thanh kéo bên dưới làm cùng việc cho bàn phím.
function DuongCham({ k, dinh, day, log, onCham }) {
  const [ref, w] = useWidth();
  const { v } = BA_DUONG[k], T = THONG[k], n = v.length - 1;
  const W = Math.max(w, 260), H = 270, m = { l: 50, r: 18, t: 22, b: 40 };
  const f = log ? Math.log : (z) => z;
  const x = (i) => m.l + (i / n) * (W - m.l - m.r), y = (z) => m.t + (1 - (f(z) - f(T.y[0])) / (f(T.y[1]) - f(T.y[0]))) * (H - m.t - m.b);
  const d = (a, b) => { let s = ''; for (let i = a; i <= b; i++) s += `${i > a ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v[i]).toFixed(1)}`; return s; };
  const du = day > dinh, xuong = du && v[day] < v[dinh];
  const Moc = ({ i, chu, tren }) => (
    <g><circle class="dot white" cx={x(i)} cy={y(v[i])} r="6.5" /><text class="mark-label b44-chu" x={Math.min(Math.max(x(i), m.l + 24), W - m.r - 26)} y={y(v[i]) + (tren ? -12 : 24)} text-anchor="middle">{chu} {num(v[i])}</text></g>
  );
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={H} role="img" class={onCham ? 'b44-cham' : ''} aria-label={`${T.ten}, ${T.dv}. ${k === 'dai' ? `Đi từ ${num(v[0])} tới ${num(v[n])} sau ${num(n)} phiên.` : `Lần lượt ${v.map((z) => num(z)).join(', ')}.`}${du ? ` Đang đặt đỉnh ở ${num(v[dinh])}, đáy ở ${num(v[day])}.` : ''}`}
          onClick={onCham && ((e) => { const b = e.currentTarget.getBoundingClientRect(); onCham(Math.round(Math.min(1, Math.max(0, (e.clientX - b.left - m.l) / (W - m.l - m.r))) * n)); })}>
          {xuong && <rect class="b44-vung" x={x(dinh)} y={y(v[dinh])} width={x(day) - x(dinh)} height={y(v[day]) - y(v[dinh])} />}
          {T.ticks.map((t) => <g key={t}><line class="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} /><text class="tick" x={m.l - 8} y={y(t) + 4} text-anchor="end">{num(t)}</text></g>)}
          {T.xt.map((t) => <text key={t} class="tick" x={x(t)} y={H - m.b + 18} text-anchor={t === 0 ? 'start' : t === n ? 'end' : 'middle'}>{T.x(t)}</text>)}
          {T.truc && <text class="axis" x={W - m.r} y={H - 4} text-anchor="end">{T.truc}</text>}
          <path class="line white" d={d(0, n)} />
          {xuong && <path class="line down" d={d(dinh, day)} />}
          {n < 10 && Array.from(v, (z, i) => i !== dinh && i !== day && <circle key={i} class="dot b44-nho" cx={x(i)} cy={y(z)} r="4" />)}
          <Moc i={dinh} chu="Đỉnh" tren /><Moc i={day} chu="Đáy" />
        </svg>
      )}
    </div>
  );
}

const SAI = {
  nguoc: 'Đáy phải nằm sau đỉnh. Điểm thấp nhất trên cả đường chưa chắc là đáy bạn cần, vì có thể lúc đó vốn còn chưa kịp lên.',
  'khong-sut': 'Giữa hai mốc này vốn không giảm, nên chưa có drawdown nào để đo.',
  'chua-dinh': 'Trước đáy này đã có lúc vốn cao hơn chỗ bạn đặt đỉnh. Drawdown phải tính từ mức cao nhất đạt được cho tới lúc đó.',
  'chua-day': 'Vốn còn xuống thấp hơn nữa rồi mới vượt lại được đỉnh này. Một lần nảy lên giữa chừng chưa làm drawdown kết thúc.',
  'cho-khac': 'Bạn tính đúng, nhưng đây chưa phải drawdown lớn nhất. Trên đường này còn một chỗ khác mất nhiều phần trăm hơn.',
};
const MO_DAU = {
  10: 'Bạn chọn khoảng 10% vì so với giá mua, nhưng drawdown phải so với đỉnh',
  22: 'Bạn chọn đúng',
  25: 'Bạn chọn 25% vì chia cho giá mua, nhưng drawdown phải chia cho đỉnh',
  0: 'Bạn chọn 0% vì cuối cùng vẫn lãi, nhưng drawdown giữa đường thì vẫn phải tính',
};
const SO_DOAN = {
  10: 'Đúng là 90 chỉ kém giá mua 100 có 10%. Nhưng lúc giá lên 115 thì bạn đã có thêm 15 triệu tiền lãi, và khi giá rơi, bạn mất khoản đó trước tiên.',
  22: 'Bạn chọn đúng.',
  25: 'Bạn chọn 25%. Khoảng rơi 25 nghìn thì đúng, nhưng bạn lại chia cho giá mua, trong khi phải chia cho đỉnh 115.',
  0: 'Bạn chọn 0% vì giờ đang lãi 17%. Nhưng đã có lúc hơn một phần năm số tiền biến mất, và lúc đó không ai biết giá sẽ lên lại.',
};

function Xong({ k, guess, chi, log, setLog }) {
  const { v, dinh, day } = BA_DUONG[k], s = sut(v[dinh], v[day]), so = (x) => num(x, k === 'dai' ? 1 : 0);
  return (
    <>
      <p><b>{chi ? 'Đây là chỗ giảm nhiều nhất' : 'Đúng chỗ rồi'}: ({so(v[dinh])} − {so(v[day])}) ÷ {so(v[dinh])} = {pct(s, k === 'dai' ? 1 : 2)}.</b>{' '}
        {k === 'gia' && SO_DOAN[guess]}
        {k === 'thang' && 'Tháng 4 vốn nảy lên 1.350 triệu, nhưng chưa vượt đỉnh 1.450 triệu nên cả đoạn vẫn tính là một drawdown. Đoạn từ 1.600 xuống 1.400 dễ nhận ra hơn vì rơi thẳng một mạch, nhưng chỉ là 12,5%.'}
        {k === 'dai' && `Nhìn hình thì dễ chú ý tới đoạn rơi từ phiên ${TIEN.from}: vốn từ ${num(v[TIEN.from])} xuống ${num(v[TIEN.to])} triệu, mất hẳn ${num(TIEN.tien)} triệu. Nhưng lúc đó vốn đã lớn, nên tính ra chỉ là ${pct(sut(v[TIEN.from], v[TIEN.to]))}.`}
      </p>
      <p>Muốn về lại đỉnh, {so(v[day])} {THONG[k].dv} còn lại phải lãi {pct(canLai(s), 2)}. Con số này lúc nào cũng lớn hơn phần trăm đã mất.</p>
      {k === 'dai' && <>
        <Switch label="Vẽ lại để cùng một phần trăm thì cao bằng nhau" note="Cách vẽ này gọi là thang log. Trên thang này, drawdown lớn nhất cũng là đoạn rơi dài nhất." checked={log} onChange={setLog} />
        <TableView title="Xem mất bao nhiêu thì phải lãi bao nhiêu" head={['Drawdown', '100 triệu còn', 'Phải lãi', 'Nếu mỗi năm lãi 20%']}
          rows={[0.1, 0.3, 0.5, 0.7, 0.9].map((x) => [pct(x), num(100 - x * 100), pct(canLai(x), 2), `${num(soNam(x), 1)} năm`])} />
      </>}
    </>
  );
}

function TimSut({ k, guess, lan, xong, keep, tiep }) {
  const [dinh, setDinh] = useState(0), [day, setDay] = useState(BA_DUONG[k].v.length - 1), [cam, setCam] = useState('dinh'), [log, setLog] = useState(false), [loi, setLoi] = useState(null);
  const { v } = BA_DUONG[k], n = v.length - 1, T = THONG[k];
  const p = xong ? BA_DUONG[k].dinh : dinh, q = xong ? BA_DUONG[k].day : day;
  const hu = (i, la) => (k === 'dai' ? hut(v, i, la) : i);
  const dat = (la, i) => { setLoi(null); (la === 'dinh' ? setDinh : setDay)(i); };
  const onCham = (i) => { dat(cam, hu(i, cam === 'dinh')); setCam(cam === 'dinh' ? 'day' : 'dinh'); };
  const s = q > p ? sut(v[p], v[q]) : null;
  const chot = () => { const r = cham(k, dinh, day); if (r.ok) keep({ xong: k, cach: 'tim' }); else { setLoi(r.vi); keep({ lan: k }); } };
  return (
    <>
      <p class="lead-in">{{ gia: <>Đây là bốn mốc giá trong câu hỏi vừa rồi. Phần trăm mất đi từ một đỉnh xuống đáy sau đó gọi là <Term k="mdd">drawdown</Term>. <b>Bạn đặt Đỉnh và Đáy vào đoạn giảm tệ nhất.</b></>,
        thang: <>Đây là tám tháng của một tài khoản, vẽ lại từ Hình 18 (<Page n="172" />). Lần này có nhiều hơn một drawdown. <b>Bạn tìm drawdown lớn nhất tính theo phần trăm.</b></>,
        dai: <>Đây là <Term k="duongvon">equity curve</Term> ba năm của một thuật toán, 100 triệu thành {num(DAI[750])} triệu, số liệu mô phỏng. <b>Drawdown nào lớn nhất tính theo phần trăm?</b></> }[k]}</p>
      {!xong && <Segments label="Chạm vào đường để đặt" value={cam} options={[{ v: 'dinh', ten: 'Đỉnh' }, { v: 'day', ten: 'Đáy' }]} onChange={setCam} />}
      <figure class="solo">
        <figcaption>{T.ten}, {T.dv}. Vùng xám là drawdown đang đo.</figcaption>
        <DuongCham k={k} dinh={p} day={q} log={log} onCham={xong ? undefined : onCham} />
      </figure>
      {!xong && <div class="controls b44-hai">
        <Slider label="Đỉnh" min={0} max={n} value={dinh} onInput={(i) => dat('dinh', i)} onChange={(i) => dat('dinh', hu(i, true))} fmt={(i) => T.moc(i)} />
        <Slider label="Đáy" min={0} max={n} value={day} onInput={(i) => dat('day', i)} onChange={(i) => dat('day', hu(i, false))} fmt={(i) => T.moc(i)} />
      </div>}
      <div class="stats b44-ba">
        <Stat label="Drawdown" value={s > 0 ? `−${pct(s, 2)}` : 'không có'} tone={s > 0 ? 'down' : ''} note="so với đỉnh" />
        <Stat label="Mất" value={s > 0 ? num(v[p] - v[q]) : '0'} note={T.dv} />
        <Stat label="Muốn về lại đỉnh" value={s > 0 ? `+${pct(canLai(s), 2)}` : '0%'} note="phải lãi thêm" />
      </div>
      {!xong && <>
        <div class="actions">
          <button type="button" class="btn led solid" onClick={chot}>Chốt chỗ này</button>
          {lan >= 2 && <button type="button" class="btn led" onClick={() => keep({ xong: k, cach: 'chi' })}>Chỉ cho tôi xem</button>}
        </div>
        <p class="hint" aria-live="polite">{loi ? <><b>Chưa phải.</b> {SAI[loi]}</> : 'Ba con số ở trên thay đổi theo hai mốc bạn đặt. Bạn cứ thử vài chỗ rồi hãy chốt.'}</p>
      </>}
      {xong && <div class="verdict b44-ket" aria-live="polite">
        <Xong k={k} guess={guess} chi={xong === 'chi'} log={log} setLog={setLog} />
        {tiep && <div class="actions"><button type="button" class="btn led solid" onClick={tiep.f}>{tiep.ten}</button></div>}
      </div>}
    </>
  );
}

function NgayMai({ doan, nguong, keep, unlock, unlocked, read }) {
  const [g, setG] = useState(doan), [ng, setNg] = useState(nguong ?? 1.5);
  const kq = useMemo(() => (doan === undefined ? null : ngayMai()), [doan]);
  const o = kq?.theo[NGUONG.indexOf(ng)], mot = kq?.theo[0];
  const tha = (x) => { setNg(x); keep({ nguong: x }); unlock(); };
  return (
    <>
      <p class="lead-in">Backtest ba năm cho thấy max drawdown thường vào khoảng 15%. Từ ngày mai, thuật toán sẽ chạy tiền thật thêm ba năm. Giả sử nó <b>vẫn tốt y như cũ</b>, chỉ có may rủi từng ngày là khác. Nếu 1.000 desk cùng làm như vậy, <b>bao nhiêu desk sẽ gặp drawdown sâu hơn mức của chính mình lúc backtest?</b></p>
      <Segments label="Bạn đoán" value={doan ?? g} disabled={doan !== undefined} onChange={setG} options={[{ v: 50, ten: 'Khoảng 50' }, { v: 200, ten: 'Khoảng 200' }, { v: 500, ten: 'Khoảng 500' }]} />
      {!kq ? <div class="actions"><button type="button" class="btn led solid" disabled={g === undefined} onClick={() => keep({ doan: g })}>Chạy 1.000 desk</button></div> : (
        <div class="verdict b44-ket">
          <p><b>{num(mot.oan)} desk, tức là gần một nửa.</b> {doan === 500 ? 'Bạn đoán đúng.' : `Bạn đoán khoảng ${doan}.`} Max drawdown lúc backtest giống như kết quả của một lần bốc thăm, còn chạy thật là một lần bốc thăm khác. Nếu cứ vượt mức cũ là dừng, bạn sẽ dừng oan gần một nửa số thuật toán tốt.</p>
          <p>Vậy nên đặt <Term k="nguongdung">ngưỡng dừng</Term> ở đâu? Bây giờ có thêm 1.000 desk khác cũng chạy ba năm, nhưng thuật toán của họ <b>đã hỏng</b> và trung bình mỗi năm lỗ 24%. Bạn hãy kéo ngưỡng và nhìn cả hai bên cùng lúc.</p>
          <Slider label="Ngưỡng dừng, so với max drawdown lúc backtest" min={1} max={3} step={0.25} value={ng} onInput={setNg} onChange={tha} fmt={(x) => pct(x)} />
          <div class="stats b44-ba">
            <Stat label="Tốt mà bị dừng" value={`${num(o.oan)} desk`} note="trong 1.000" />
            <Stat label="Hỏng, đã dừng" value={`${num(o.kip)} desk`} note="trong 1.000" />
            <Stat label="Hỏng, đã mất" value={`−${pct(o.lo)}`} tone="down" note="vốn (trung vị)" />
          </div>
          <p class="hint">{unlocked ? 'Đặt ngưỡng chặt thì nhiều thuật toán tốt bị dừng oan. Đặt ngưỡng rộng thì phải mất nhiều tiền hơn mới dừng được thuật toán hỏng. Không có mức nào tránh được cả hai.' : 'Bạn kéo thử ít nhất một lần để mở phần giải thích.'}</p>
          <TableView title="Xem kết quả ở mọi ngưỡng" head={['Ngưỡng', 'Tốt mà bị dừng', 'Hỏng, đã dừng', 'Hỏng, đã mất']} rows={kq.theo.map((t) => [pct(t.g), num(t.oan), num(t.kip), pct(t.lo)])} />
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
        </div>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, unlocked, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null);
  const ghi = (x) => {
    if (x.lan) return keep({ lan: { ...play.lan, [x.lan]: (play.lan?.[x.lan] ?? 0) + 1 } });
    if (x.xong) return keep({ xong: { ...play.xong, [x.xong]: x.cach } });
    keep(x);
  };
  const sang = (n) => { keep({ mo: n }); setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); };
  const NUT = ['Xem tám tháng của một tài khoản', 'Xem equity curve ba năm', 'Sang phần chạy tiền thật'];
  const k = THU_TU[o - 1];
  return (
    <>
      <section class="board b44-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>{o < 4 ? 'Tìm max drawdown' : 'Drawdown khi chạy thật'}</h3><span>Phần {o} trong 4</span></div>
        {mo > 1 && <Segments label="Xem lại" value={o} options={TAB.slice(0, mo)} onChange={setXem} />}
        {o < 4 ? <TimSut key={k} k={k} guess={guess} lan={play.lan?.[k] ?? 0} xong={play.xong?.[k]} keep={ghi} tiep={mo === o ? { ten: NUT[o - 1], f: () => sang(o + 1) } : null} />
          : <NgayMai doan={play.doan} nguong={play.nguong} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      </section>
      {o === 3 && play.xong?.dai && <p class="fine">Đường ba năm này được chọn sẵn để đoạn mất nhiều tiền nhất và đoạn mất nhiều phần trăm nhất nằm ở hai chỗ khác nhau. Trong 1.000 đường mô phỏng cùng kiểu, có {LECH} đường cũng như vậy.</p>}
      {o === 4 && <p class="fine">Đây là số liệu mô phỏng. Thuật toán tốt lãi trung bình 24% mỗi năm với độ dao động 16%, một năm tính {NAM} phiên. Thuật toán hỏng thì lỗ 24% thay vì lãi. Chạy lại với năm bộ số ngẫu nhiên khác, số desk bị dừng oan ở ngưỡng 100% nằm từ {OAN_KHAC[0]} tới {OAN_KHAC[1]}.</p>}
    </>
  );
}

const DOAN = { 10: 'khoảng 10%', 22: 'khoảng 22%', 25: '25%', 0: '0%, vì giờ vẫn lãi' };
function BanCuaBan() {
  const { kq } = useBan(), m = kq?.buoc?.[5]?.mdd;
  if (!m) return <p>Khi thuật toán của bạn chạy xong bước 5, desk sẽ ghi lại max drawdown của nó. Ở bước 7, con số này được nhân với hệ số bạn chọn để ra ngưỡng dừng.</p>;
  return <p>Ở bước 5, thuật toán trên <a href="#/ban">desk của bạn</a> có max drawdown {pct(m, 1)}, tức là phải lãi {pct(canLai(m), 1)} mới về lại đỉnh. Gấp rưỡi mức đó là {pct(1.5 * m, 1)}.</p>;
}

export default function Bai44() {
  return (
    <LessonShell id={44}
      intro={
        <div class="prose">
          <p>Bạn bỏ 100 triệu đồng mua một cổ phiếu ở giá 100.000 đồng. Giá lên 115.000 đồng, rồi rơi một mạch xuống 90.000 đồng, sau đó hồi lại và hôm nay là 117.000 đồng.</p>
          <p>Trước khi giao thêm vốn cho bạn, sếp hỏi: “Lúc tệ nhất thì mất bao nhiêu phần trăm?”</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn trả lời con số nào?',
        options: [
          { id: '10', text: 'Khoảng 10%, vì lúc tệ nhất giá là 90 so với giá mua 100' },
          { id: '22', text: 'Khoảng 22%, vì giá đi từ 115 xuống 90' },
          { id: '25', text: '25%, vì giá rơi 25 nghìn trên giá mua 100 nghìn' },
          { id: '0', text: '0%, vì cuối cùng vẫn lãi 17%' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}: (115.000 − 90.000) ÷ 115.000 = 21,74% (<Page n="170" />). Phải so với đỉnh, vì lúc giá lên tới đó thì 115 triệu đã là tiền của bạn.</p>
          <p>Chạy một thời gian thì equity curve sẽ có nhiều drawdown. Cái lớn nhất tính theo phần trăm gọi là max drawdown, viết tắt là MDD (<Page n="171" />). Đáy phải nằm sau đỉnh, và một drawdown chỉ kết thúc khi vốn vượt lại đỉnh cũ.</p>
          <p>Drawdown càng sâu thì càng khó gỡ (<Page n="171" />). Mất 50% thì phải lãi 100% mới về lại chỗ cũ, còn mất 90% thì phải lãi 900%, vì số vốn đem đi gỡ đã nhỏ hơn trước.</p>
          <p>MDD lúc backtest là mốc để theo dõi khi chạy thật. Nhóm tác giả tạm dừng thuật toán để xem lại khi MDD thật chạm 150% MDD lúc backtest (<Page n="172" />). Bốn thuật toán của họ có MDD từ {pct(SACH_MDD.Genesis, 2)} tới {pct(SACH_MDD.Moon, 2)}, nên MDD cũng là một căn cứ để chia vốn (<Page n="173" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<BanCuaBan />}
    />
  );
}
