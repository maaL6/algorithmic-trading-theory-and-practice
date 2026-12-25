import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { num } from '../../core/format.js';
import { em, giua, useTien } from '../../core/nhip.js';
import { cho } from './canh.js';
import { BANG, banKhop, biChe, catLoBat, doTruot, GIA_DINH, gop, LENH, lechXa, saiSo, SO_BAN, SO_LENH, TRUOT } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b48.css';

const g1 = (x) => num(x, 1), s2 = (x) => num(x, 2);
const TAB = [{ v: 1, ten: 'Khớp thật' }, { v: 2, ten: 'Gộp tick' }, { v: 3, ten: 'Lệnh của bạn' }];
const DUNG = {
  'bi-che': 'Bạn đã đoán đúng: lệnh khớp thật, chỉ là dữ liệu giá bạn nhận được bị thiếu.',
  'ghi-sai': 'Công ty chứng khoán ghi đúng, chỗ thiếu nằm ở dữ liệu giá bạn nhận được.',
  'dong-ho': 'Đồng hồ hai bên không lệch, vì lần khớp này nằm ngay trong hai giây của dòng 11:29:58.',
  'thao-tung': 'Cũng chẳng cần ai thao túng, vì giá lên rồi xuống trong chưa đầy hai giây là chuyện ngày nào cũng có.',
};

const NhanDuoc = () => (
  <div class="b48-nhan"><span>Dữ liệu hệ thống nhận được</span><p><b>11:29:58</b><b>{g1(1082)}</b><b>820 hợp đồng</b></p></div>
);

function BangThat({ guess, dong, keep }) {
  const [sai, setSai] = useState(null), xong = BANG.find((d) => d.id === dong)?.gia === LENH;
  const bam = (id) => { if (xong) return; const d = BANG.find((x) => x.id === id); if (d.gia === LENH) { setSai(null); keep({ dong: id }); } else setSai(d); };
  return (
    <>
      <p class="lead-in">Sở giao dịch có ghi lại từng lần khớp trong hai giây đó. Bình thường người ngoài không xem được, còn ở đây thì bạn được mở ra xem. <b>Lệnh bán của bạn nằm ở dòng nào?</b></p>
      <NhanDuoc />
      <NhatKy label="Mười lần khớp thật trong hai giây" cot={['Giờ', 'Giá', 'Hợp đồng']} picked={xong ? [dong] : sai ? [sai.id] : []} onPick={bam}
        dong={BANG.map((d) => ({ id: d.id, o: [d.gio, g1(d.gia), num(d.kl)] }))} />
      {!xong ? <p class="hint" aria-live="polite">{sai ? <><b>Chưa đúng dòng.</b> Dòng này khớp ở {g1(sai.gia)}, thấp hơn giá bạn đặt. <Term k="lenhlo">Limit order</Term> bán ở {g1(LENH)} chỉ khớp ở giá từ {g1(LENH)} trở lên.</> : <>Bạn đặt bán 5 hợp đồng ở {g1(LENH)} và công ty chứng khoán báo đã khớp đủ. Mười dòng này lấy từ Bảng 05 của sách (<Page n="188" />), còn lệnh 5 hợp đồng là do bài này thêm vào.</>}</p> : (
        <div class="verdict" aria-live="polite">
          <p><b>Đúng dòng này: 200 hợp đồng đổi tay ở {g1(LENH)}, trong đó có 5 hợp đồng của bạn.</b> {DUNG[guess]}</p>
          <p>Cộng khối lượng của mười dòng lại thì đúng bằng 820. Dữ liệu bạn nhận được không mất hợp đồng nào, nhưng trong mười lần khớp nó chỉ giữ lại một mức giá, là giá của lần cuối cùng.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Xem backtest bỏ sót những gì</button></div>
        </div>
      )}
    </>
  );
}

function HinhGop({ w, g, c }) {
  const [ref, wd] = useWidth(), W = Math.max(wd, 260), H = 280, m = { l: 62, r: 14, t: 14, b: 38 };
  const x = (t) => m.l + (t / 2) * (W - m.l - m.r), y = (v) => m.t + ((1082.75 - v) / 1.5) * (H - m.t - m.b);
  // Đổi cửa sổ gộp thì từng lần khớp trượt từ dòng cũ sang dòng mới của nó.
  const p = em(useTien(w, 700)), luot = useRef({ w, tu: w });
  if (luot.current.w !== w) luot.current = { w, tu: luot.current.w };
  const cu = cho[luot.current.tu], d = p === 1 ? gop(w) : cho[w].map((q, i) => ({ t: giua(cu[i].t, q.t, p), gia: giua(cu[i].gia, q.gia, p) })), lay = (ds) => ds.map((q, i) => `${i ? 'L' : 'M'}${x(q.t).toFixed(1)} ${y(q.gia).toFixed(1)}`).join('');
  return (
    <div class="chart" ref={ref}>
      {wd > 0 && (
        <svg width={W} height={H} role="img" aria-label={`Giá trong hai giây. Các lần khớp thật: ${BANG.map((q) => g1(q.gia)).join('; ')}. Sau khi gộp còn: ${d.map((q) => g1(q.gia)).join('; ')}. Limit order bán ở ${g1(g)}, stop-loss ở ${g1(c)}.`}>
          {[1081.5, 1082, 1082.5].map((t) => <g key={t}><line class="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} /><text class="tick" x={m.l - 8} y={y(t) + 4} text-anchor="end">{g1(t)}</text></g>)}
          {[0, 1, 2].map((t) => <text key={t} class="tick" x={x(t)} y={H - m.b + 18} text-anchor={['start', 'middle', 'end'][t]}>11:29:{56 + t}</text>)}
          <line class="ref" x1={m.l} x2={W - m.r} y1={y(g)} y2={y(g)} /><line class="ref" x1={m.l} x2={W - m.r} y1={y(c)} y2={y(c)} />
          <text class="mark-label b48-chu" x={m.l + 4} y={y(g) - 6}>Bán {g1(g)}</text><text class="mark-label b48-chu" x={x(1)} y={y(c) + 16} text-anchor="middle">Stop-loss {g1(c)}</text>
          <path class="b48-that" d={lay(BANG)} />{BANG.map((q) => <circle key={q.id} class="b48-cham" cx={x(q.t)} cy={y(q.gia)} r="3.5" />)}
          <path class="line white" d={lay(d)} />{d.map((q, i) => <circle key={i} class="dot white" cx={x(q.t)} cy={y(q.gia)} r="7" />)}
        </svg>
      )}
    </div>
  );
}

function MayGop({ g0, c0, che, w0, hep, keep }) {
  const [g, setG] = useState(g0 ?? 1082), [c, setC] = useState(c0 ?? 1081.9), [w, setW] = useState(w0 ?? 2);
  const d = gop(w), b = biChe(g, c, w);
  const tha = (x) => { const n = { g, c, w, ...x }, q = biChe(n.g, n.c, 2); keep({ g: n.g, c: n.c, ...(n.w === 2 && q.ban && q.cat ? { che: true } : {}) }); };
  const doi = (v) => { setW(v); keep({ w: v, ...(v === 0.25 ? { hep: true } : {}) }); };
  const o = (co) => (co ? 'có' : 'không');
  return (
    <>
      <p class="lead-in">{!che ? <>Giả sử bạn đang giữ hợp đồng và đã đặt sẵn hai lệnh: một limit order để bán giá cao, một <Term k="catlo">stop-loss</Term> phòng khi giá xuống. <Term k="kiemthu">Backtest</Term> chỉ nhìn thấy chấm trắng to. <b>Bạn hãy kéo hai mức giá sao cho thực tế giá chạm cả hai lệnh, còn backtest lại báo không chạm lệnh nào.</b></>
        : !hep ? <><b>Backtest đã bỏ sót cả hai lệnh.</b> Nó tưởng bạn vẫn đang giữ hợp đồng, trong khi thực tế bạn đã bán xong rồi. Nếu dữ liệu dày hơn thì có đỡ không? <b>Bạn thử từng mức, xuống tới 0,25 giây.</b></>
          : <>Khi gộp theo 0,25 giây thì còn 7 dòng, thấy được gần hết diễn biến. <b>Nhưng giá cao nhất vẫn chỉ là {g1(1082.4)}, còn mức {g1(LENH)} của bạn thì không thấy đâu.</b></>}</p>
      {che && <Segments label="Mỗi dòng dữ liệu gộp bao nhiêu giây" value={w} options={[2, 1, 0.5, 0.25].map((v) => ({ v, ten: `${num(v, v < 0.5 ? 2 : v < 1 ? 1 : 0)} giây` }))} onChange={doi} />}
      <figure class="solo">
        <figcaption>Giá hợp đồng trong hai giây. Chấm nhỏ là từng lần khớp thật, chấm trắng to là dòng dữ liệu bạn nhận được.</figcaption>
        <HinhGop w={w} g={g} c={c} />
      </figure>
      <div class="controls b48-hai">
        <Slider label="Limit order bán" min={1081.3} max={1082.7} step={0.1} value={g} onInput={(v) => setG(Math.round(v * 10) / 10)} onChange={(v) => tha({ g: Math.round(v * 10) / 10 })} fmt={g1} />
        <Slider label="Stop-loss khi giá xuống" min={1081.3} max={1082.7} step={0.1} value={c} onInput={(v) => setC(Math.round(v * 10) / 10)} onChange={(v) => tha({ c: Math.round(v * 10) / 10 })} fmt={g1} />
      </div>
      <div class="table-scroll"><table class="quote">
        <thead><tr><th scope="col">Giá có chạm lệnh không?</th><th scope="col">Thực tế</th><th scope="col">Backtest</th></tr></thead>
        <tbody>
          <tr><th scope="row">Bán ở {g1(g)}</th><td>{o(banKhop(BANG, g))}</td><td class={b.ban ? 'b48-lech' : ''}>{o(banKhop(d, g))}</td></tr>
          <tr><th scope="row">Stop-loss ở {g1(c)}</th><td>{o(catLoBat(BANG, c))}</td><td class={b.cat ? 'b48-lech' : ''}>{o(catLoBat(d, c))}</td></tr>
        </tbody>
      </table></div>
      <p class="hint" aria-live="polite">{b.ban && b.cat ? 'Backtest không thấy cả hai lệnh.' : b.ban ? (w === 2 ? 'Backtest mới bỏ sót lệnh bán, còn stop-loss thì chưa.' : 'Backtest vẫn không thấy lệnh bán.') : b.cat ? (w === 2 ? 'Backtest mới bỏ sót stop-loss, còn lệnh bán thì chưa.' : 'Backtest vẫn không thấy stop-loss.') : w === 2 ? 'Hai cột đang giống nhau, tức là backtest chưa bỏ sót gì.' : 'Gộp theo mức này thì backtest thấy đúng cả hai lệnh.'}</p>
      {hep && <div class="verdict">
        <p>Dữ liệu dày hơn giúp được nhiều nhưng vẫn sót. Có một nguồn không hề bị gộp, đó là những lần khớp lệnh của chính bạn, đúng giá và đúng giờ.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 3 })}>Dùng lệnh của mình để sửa backtest</button></div>
      </div>}
    </>
  );
}

// 20 desk cùng đo, mỗi desk một chấm. Càng gom nhiều lệnh thì các chấm càng chụm.
function HinhTruot({ ns }) {
  const [ref, wd] = useWidth(), W = Math.max(wd, 260), dong = 54, H = 34 + ns.length * dong + 40, m = 16;
  const x = (v) => m + ((v - 0) / 0.6) * (W - 2 * m);
  return (
    <div class="chart" ref={ref}>
      {wd > 0 && (
        <svg width={W} height={H} role="img" aria-label={ns.map((n) => { const a = doTruot(n); return `Gom ${num(n)} lệnh: các desk đo được từ ${s2(Math.min(...a))} tới ${s2(Math.max(...a))} điểm`; }).join('. ')}>
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((t) => <text key={t} class="tick" x={x(t)} y={H - 24} text-anchor={t === 0 ? 'start' : t === 0.6 ? 'end' : 'middle'}>{g1(t)}</text>)}
          <text class="axis" x={W - m} y={H - 4} text-anchor="end">Slippage đo được, điểm</text>
          <line class="mark" x1={x(GIA_DINH)} x2={x(GIA_DINH)} y1={20} y2={H - 40} /><text class="mark-label" x={x(GIA_DINH)} y={13} text-anchor="middle">Giả định</text>
          <line class="ref" x1={x(TRUOT)} x2={x(TRUOT)} y1={20} y2={H - 40} /><text class="mark-label" x={x(TRUOT)} y={13} text-anchor="middle">Thật</text>
          {ns.map((n, i) => <g key={n}><text class="mark-label b48-chu" x={W - m} y={34 + i * dong + 8} text-anchor="end">{num(n)} lệnh</text>{doTruot(n).map((v, j) => <circle key={j} class="b48-ban" cx={x(v)} cy={34 + i * dong + 26 + ((j % 3) - 1) * 6} r="4.5" />)}</g>)}
        </svg>
      )}
    </div>
  );
}

function SoMinh({ n: da, keep, unlock, unlocked, read }) {
  const [chon, setChon] = useState(da.at(-1));
  const doi = (v) => { setChon(v); const moi = da.includes(v) ? da : [...da, v]; keep({ n: moi }); if (moi.length >= 2) unlock(); };
  const ns = SO_LENH.filter((v) => da.includes(v));
  return (
    <>
      <p class="lead-in">Backtest đang giả định mỗi <Term k="lenhthitruong">market order</Term> bị <Term k="truotgia">slippage</Term> {g1(GIA_DINH)} điểm. Giá khớp thật của bạn lại cho con số khác, mà mỗi lệnh lệch một kiểu. <b>Vậy phải gom bao nhiêu lệnh thì mới sửa được con số đó?</b></p>
      <Segments label="Số lệnh gom được" value={chon} options={SO_LENH.map((v) => ({ v, ten: num(v) }))} onChange={doi} />
      {ns.length > 0 && <>
        <div class="stats b48-ba">
          <Stat label="Sai số" value={`±${s2(saiSo(chon))}`} note="điểm, trong 95% số lần đo" />
          <Stat label="Desk lệch quá 0,05" value={`${lechXa(chon)}`} note={`trên ${SO_BAN} desk`} />
          <Stat label="Slippage thật" value={g1(TRUOT)} note="điểm mỗi lệnh" />
        </div>
        <figure class="solo">
          <figcaption>{SO_BAN} desk mô phỏng cùng đo slippage, mỗi chấm là kết quả của một desk. Vạch vàng là mức slippage thật.</figcaption>
          <HinhTruot ns={ns} />
        </figure>
      </>}
      {!unlocked ? <p class="hint">{ns.length ? 'Bạn chọn thêm một mức nữa để so sánh.' : 'Bạn chọn một mức để xem các desk đo được bao nhiêu.'}</p> : (
        <div class="verdict">
          <p><b>30 lệnh đủ để nghi ngờ con số {g1(GIA_DINH)}, nhưng chưa đủ để thay nó bằng số mới.</b> Với 30 lệnh, cả {SO_BAN} desk đều đo được cao hơn {g1(GIA_DINH)}, nhưng có desk ra {s2(Math.min(...doTruot(30)))}, có desk lại ra {s2(Math.max(...doTruot(30)))}. Tới 1.000 lệnh thì {SO_BAN} desk cho kết quả gần như nhau.</p>
          <p>Lệch 0,2 điểm nghe thì nhỏ. Nhưng nếu thuật toán đặt 2.000 lệnh mỗi năm, mỗi lệnh một hợp đồng, thì backtest đã quên trừ 2.000 × 0,2 × 100.000 = 40 triệu đồng.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
        </div>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, unlocked, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <section class="board b48-hoi" ref={dau} tabIndex={-1}>
      <div class="board-head"><h3>{['Hai giây, mười lần khớp', 'Gộp tick làm mất những gì?', 'Bao nhiêu lệnh thì đủ tin?'][o - 1]}</h3><span>Phần {o} trong 3</span></div>
      {mo > 1 && <Segments label="Xem lại" value={o} options={TAB.slice(0, mo)} onChange={setXem} />}
      {o === 1 && <BangThat guess={guess} dong={play.dong} keep={ghi} />}
      {o === 2 && <MayGop g0={play.g} c0={play.c} che={play.che} w0={play.w} hep={play.hep} keep={ghi} />}
      {o === 3 && <SoMinh n={play.n ?? []} keep={ghi} unlock={unlock} unlocked={unlocked} read={read} />}
    </section>
  );
}

const MO = {
  'ghi-sai': 'Bạn nghi công ty chứng khoán ghi nhầm, nhưng bên ghi đúng lại chính là họ.',
  'bi-che': 'Bạn đoán đúng: lệnh khớp thật, còn dữ liệu giá nhận được thì bị thiếu.',
  'dong-ho': 'Bạn nghi đồng hồ hai bên lệch nhau, nhưng lần khớp đó nằm gọn trong dòng 11:29:58.',
  'thao-tung': 'Bạn nghi có người thao túng giá, nhưng giá lên xuống 1 điểm trong hai giây là chuyện thường.',
};
export default function Bai48() {
  return (
    <LessonShell id={48}
      intro={
        <div class="prose">
          <p>11:30, sàn vừa nghỉ trưa thì cộng sự gọi bạn lại. Công ty chứng khoán báo limit order bán ở {g1(LENH)} điểm của desk đã khớp, nhưng dữ liệu giá mà hệ thống nhận được không có dòng nào lên tới {g1(LENH)}.</p>
          <p>Quanh lúc đó, hệ thống chỉ nhận được đúng một dòng cho cả hai giây: 11:29:58, giá {g1(1082)}, khối lượng 820 hợp đồng.</p>
        </div>
      }
      slip={{
        title: 'Bạn nghi ngờ điều gì trước tiên?',
        options: [
          { id: 'ghi-sai', text: 'Công ty chứng khoán ghi nhầm, phải khiếu nại' },
          { id: 'bi-che', text: 'Lệnh khớp thật, còn dữ liệu giá nhận được bị thiếu' },
          { id: 'dong-ho', text: 'Đồng hồ hai bên lệch nhau' },
          { id: 'thao-tung', text: 'Có người thao túng giá' },
        ],
        say: (g) => ({ 'ghi-sai': 'công ty chứng khoán ghi nhầm', 'bi-che': 'dữ liệu giá nhận được bị thiếu', 'dong-ho': 'đồng hồ hai bên lệch nhau', 'thao-tung': 'có người thao túng giá' })[g],
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} Nguyên nhân là <Term k="goptick">gộp tick</Term>: mọi lần khớp trong khoảng 2 giây được cộng lại thành một dòng (<Page n="187–188" />).</p>
          <p>Theo sách, giá nhận được thường lệch chừng 0,3 điểm lúc thị trường êm, vài điểm lúc biến động mạnh, và tới 30–40 điểm khi hàng loạt tài khoản bị <Term k="callmargin">margin call</Term> (<Page n="187" />). Lúc bạn cần dữ liệu nhất thì nó lại sai nhiều nhất.</p>
          <p>Dữ liệu khớp lệnh của chính bạn bù được chỗ thiếu này. Nhưng nó chỉ có những lệnh bạn từng đặt, nên bạn phải giao dịch đủ dày, bằng nhiều thuật toán và nhiều loại lệnh (<Page n="188–189" />).</p>
          <p>Việc đầu tiên là đo slippage để sửa lại backtest. Slippage cao thì hại market order nhưng lợi cho limit order. Dữ liệu này còn cho biết lúc nào thị trường nóng lên, khi tần suất giao dịch có thể gấp 10 lần (<Page n="189" />).</p>
          <p>Hồi Covid, bảng điện và dữ liệu cả nước tê liệt, nhưng hệ thống của nhóm tác giả vẫn chạy ổn vì có cả hai nguồn (<Page n="190" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Sách còn nêu hai cách dùng khác. Một là xem thị trường đang hợp với momentum hay mean reversion để chia vốn cho hai bên. Hai là để ý những giao dịch lạ, vì chuyện lạ nào cứ lặp lại thì có thể là một tín hiệu (<Page n="189" />).</p>
          <p>Ngay từ lệnh thật đầu tiên, bạn hãy lưu ba thứ cho mỗi lệnh: giá lúc ra quyết định, giá khớp, và giờ khớp tới từng mili giây. Nếu thiếu giá lúc ra quyết định thì sau này bạn không tính được slippage.</p>
          <HienNay k="nhip-du-lieu" />
          <HienNay k="he-so-nhan-vn30" />
        </>
      }
    />
  );
}
