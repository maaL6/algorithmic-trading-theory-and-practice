import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { chay, gac, gacTheoLuat, KHONG_SAN, lo3, LUAT, NAC, NAM_THUA, SO_PHIEN, SO_TK, TIN } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b47.css';

const b1 = (x) => num(x, 1), tr = (x) => num(x * 100, 1), p1 = (x) => signedPct(x, 1);
const TEN = { het: 'Nhận hết', rong: '0,5 tới 1,5', hep: '0,8 tới 1,2', khong: 'Quanh 0', tay: 'Tự đặt' };
const MAY = ['price momentum', 'breakout', 'mean reversion', 'SMA'];
const tu = (n) => Array.from({ length: n }, () => true);

// Trục beta. Vẽ chấm beta hiện tại, hoặc cột phân bố beta của 1.000 tài khoản vào sáng ngày sập.
function TrucBeta({ beta, vung, cot, nhan }) {
  const [ref, w] = useWidth();
  const truot = useTron(beta, beta, 350); // chấm trượt sang mức mới, còn số thì đổi ngay
  const lo = -1, hi = 5, W = Math.max(w, 260), H = cot ? 200 : 96, m = 12, y0 = H - 34;
  const x = (v) => m + ((v - lo) / (hi - lo)) * (W - 2 * m), rong = x(NAC) - x(0);
  const dem = useMemo(() => { if (!cot) return null; const d = {}; for (const b of cot) d[Math.round(b * 10)] = (d[Math.round(b * 10)] ?? 0) + 1; return Object.entries(d).map(([k, n]) => [k / 10, n]); }, [cot]);
  const cao = dem ? Math.max(...dem.map((d) => d[1])) : 1;
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={H} role="img" aria-label={nhan}>
          {vung && <rect class="b47-vung" x={x(Math.max(lo, vung[0]))} y={cot ? 8 : 26} width={Math.max(2, x(Math.min(hi, vung[1])) - x(Math.max(lo, vung[0])))} height={y0 - (cot ? 8 : 26)} />}
          {dem?.filter(([b]) => b >= lo).map(([b, n]) => <rect key={b} class="b47-cot" x={x(b) - rong * 0.42} y={y0 - (n / cao) * (y0 - 14)} width={rong * 0.84} height={(n / cao) * (y0 - 14)} />)}
          <line class="b47-truc" x1={x(lo)} x2={x(hi)} y1={y0} y2={y0} />
          {[-1, 0, 1, 2, 3, 4, 5].map((t) => <g key={t}><line class="b47-truc" x1={x(t)} x2={x(t)} y1={y0} y2={y0 + 5} /><text class="tick" x={x(t)} y={y0 + 20} text-anchor="middle">{num(t)}</text></g>)}
          {beta !== undefined && <g><circle class="dot white" cx={x(truot)} cy={y0} r="8" /><text class="mark-label b47-chu" x={x(truot)} y={y0 - 16} text-anchor="middle">beta {b1(beta)}</text></g>}
        </svg>
      )}
    </div>
  );
}

const Bang = ({ cot, hang }) => (
  <div class="table-scroll"><table class="quote b47-bang">
    <thead><tr>{cot.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{hang.map((h) => <tr key={h.id} class={h.dau ? 'b47-dau' : ''}><th scope="row">{h.o[0]}</th>{h.o.slice(1).map((o, i) => <td key={i} class={h.tone?.[i] ?? ''}>{o}</td>)}</tr>)}</tbody>
  </table></div>
);

const TAY = {
  het: (b) => (b >= 2.5 ? `Bạn định nhận hết, và beta đã lên tới ${b1(b)}.` : `Bạn định nhận hết, nhưng khi tự duyệt từng tín hiệu thì bạn dừng ở beta ${b1(b)}.`),
  rong: (b) => (b > 1.5 ? `Bạn định không để beta vượt 1,5, nhưng cuối cùng nó lên tới ${b1(b)}. Nhìn riêng từng tín hiệu thì cái nào cũng có vẻ đáng nhận.` : `Bạn định không để beta vượt 1,5, và bạn đã làm được: beta dừng ở ${b1(b)}.`),
  hep: (b) => (b < 0.8 ? `Bạn định không để beta xuống dưới 0,8, nhưng cuối cùng nó chỉ còn ${b1(b)}.` : b > 1.2 ? `Bạn định không để beta vượt 1,2, nhưng cuối cùng nó lên tới ${b1(b)}. Nhìn riêng từng tín hiệu thì cái nào cũng có vẻ đáng nhận.` : `Bạn định không để beta vượt 1,2, và bạn đã làm được: beta dừng ở ${b1(b)}.`),
  khong: (b) => (b > 0.2 ? `Bạn muốn beta quanh 0, nhưng trong 12 tín hiệu chỉ có hai cái báo short, nên bạn dừng ở ${b1(b)}. Muốn về 0 thì bạn phải tự bán bớt.` : `Bạn muốn beta quanh 0, và bạn đã đưa được nó về ${b1(b)}.`),
};

function GacCong({ guess, chon, keep }) {
  const i = chon.length, g = gac(chon), xong = i === TIN.length, s = TIN[i], bam = (c) => keep({ chon: [...chon, c] });
  const hang = (id, ten, k, dau) => ({ id, dau, o: [ten, String(k.nhan), b1(k.beta), tr(k.truoc), tr(k.sau)] });
  return (
    <>
      {!xong ? <p class="lead-in">Quay lại ba tuần trước, khi tài khoản có 100 triệu, beta mới là 1 và thị trường đang êm ả. <b>Mỗi khi có tín hiệu, bạn nhận hay từ chối?</b> Mỗi tín hiệu bạn nhận sẽ lãi thêm khoảng 0,2% vốn, và làm beta tăng hoặc giảm {b1(NAC)}.</p>
        : <p class="lead-in"><b>Rồi trong ba phiên tiếp theo, thị trường giảm 5% mỗi phiên.</b> Không thuật toán nào báo trước. Lúc đó beta của bạn đang là {b1(g.beta)}.</p>}
      <TrucBeta beta={g.beta} vung={xong ? [0.8, 1.2] : undefined} nhan={`Trục beta từ −1 tới 5. Beta đang là ${b1(g.beta)}.`} />
      {!xong ? (
        <div class="b47-tin">
          <p aria-live="polite"><span>Tín hiệu {i + 1} trong {TIN.length}</span><b>Thuật toán {MAY[i % 4]} báo {s > 0 ? 'long' : 'short'}.</b> Nếu nhận, beta sẽ {s > 0 ? 'tăng' : 'giảm'} từ {b1(g.beta)} {s > 0 ? 'lên' : 'xuống'} {b1(g.beta + s * NAC)}.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => bam(true)}>Nhận</button><button type="button" class="btn led" onClick={() => bam(false)}>Từ chối</button></div>
          <p class="hint">Vốn hiện có {tr(g.truoc)} triệu. Bạn đã nhận {g.nhan} và từ chối {i - g.nhan} tín hiệu.</p>
        </div>
      ) : (
        <>
          <div class="stats b47-ba">
            <Stat label="Trước cú sập" value={tr(g.truoc)} note="triệu đồng" />
            <Stat label="Sau cú sập" value={tr(g.sau)} note="triệu đồng" />
            <Stat label="Lỗ trong ba phiên" value={g.beta > 0 ? `−${pct(lo3(g.beta), 1)}` : p1(-lo3(g.beta))} tone={g.beta > 0 ? 'down' : ''} note={`beta ${b1(g.beta)}`} />
          </div>
          <Bang cot={['Cách làm', 'Nhận', 'Beta', 'Trước', 'Sau']} hang={[hang('ban', 'Bạn', g, true), ...['het', 'rong', 'hep'].map((k) => hang(k, k === 'het' ? TEN[k] : `Giữ ${TEN[k]}`, gac(k === 'het' ? tu(12) : gacTheoLuat(...LUAT[k]))))]} />
          <div class="verdict">
            <p><b>{TAY[guess](g.beta)}</b> Vùng xám trên trục là khoảng 0,8 tới 1,2 mà sách khuyên giữ.</p>
            <p>Nếu nhận hết, trước cú sập bạn chỉ hơn cách giữ 0,8 tới 1,2 có {num((gac(tu(12)).truoc - gac(gacTheoLuat(...LUAT.hep)).truoc) * 100, 1)} triệu, nhưng sau cú sập lại kém tới hơn {num(Math.floor((gac(gacTheoLuat(...LUAT.hep)).sau - gac(tu(12)).sau) * 100))} triệu.</p>
            <p>Có điều, cú sập ở đây là do bài này sắp sẵn. Nếu nó không xảy ra thì sao?</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Thử trên {num(SO_TK)} tài khoản</button></div>
          </div>
        </>
      )}
    </>
  );
}

function DatLuat({ guess, thu, dang, san0, tran0, keep, unlock, unlocked, read }) {
  const k0 = dang ?? guess, v0 = k0 === 'tay' ? [san0, tran0] : LUAT[k0];
  const [v, setV] = useState(v0), dau = [Math.max(-1, v[0]), v[1]];
  const k = Object.keys(LUAT).find((x) => LUAT[x][0] === v[0] && LUAT[x][1] === v[1]) ?? 'tay';
  const o = useMemo(() => chay(...v), [v[0], v[1]]);
  const da = thu.includes(guess) ? thu : [guess, ...thu];
  const ghi = (id, w) => { const moi = [...new Set([...da, id])]; keep({ thu: moi, dang: id, ...(id === 'tay' ? { san: w[0], tran: w[1] } : {}) }); if (moi.length >= 2) unlock(); };
  const chon = (id) => { setV(LUAT[id]); ghi(id); };
  const keo = (a, b, thaTay) => { const t = (x) => Math.round(x * 10) / 10, w = [a <= -1 ? KHONG_SAN : t(a), t(b)]; setV(w); if (thaTay) ghi(Object.keys(LUAT).find((x) => LUAT[x][0] === w[0] && LUAT[x][1] === w[1]) ?? 'tay', w); };
  // Hai giới hạn cách nhau ít nhất 0,4, bằng khoảng hẹp của sách. Kéo cái này sát quá thì cái kia bị đẩy theo.
  const tuSan = (a) => { const s = Math.min(a, 4.6); return [s, Math.max(v[1], s + 0.4)]; }, tuTran = (b) => { const t = Math.max(b, -0.6); return [Math.min(v[0], t - 0.4), t]; };
  // Kéo giới hạn dưới về hết bên trái là bỏ giới hạn dưới.
  const hang = da.map((id) => { const w = id === 'tay' ? (k === 'tay' ? v : [san0, tran0]) : LUAT[id], q = chay(...w); return { id, dau: id === k, o: [id !== 'tay' ? TEN[id] : w[0] === KHONG_SAN ? `Tối đa ${b1(w[1])}` : `${b1(w[0])} tới ${b1(w[1])}`, pct(q.bo), p1(q.em), p1(q.co), p1(q.te)], tone: ['', q.em < 0 ? 'down' : 'up', q.co < 0 ? 'down' : 'up', q.te < 0 ? 'down' : 'up'] }; });
  return (
    <>
      <p class="lead-in">Lần này có {num(SO_TK)} tài khoản, mỗi tài khoản chạy {SO_PHIEN} phiên. Mỗi phiên có một tín hiệu, và cứ mười tín hiệu thì khoảng sáu cái báo long. Mỗi tài khoản được chạy hai lần: một lần thị trường êm ả từ đầu tới cuối, một lần gặp cú sập vào một phiên không ai biết trước. <b>Dưới đây là kết quả của cách bạn đã chọn. Bạn hãy thử thêm một cách khác.</b></p>
      <Segments label="Giới hạn beta" value={k} options={Object.keys(LUAT).map((id) => ({ v: id, ten: TEN[id] }))} onChange={chon} />
      <div class="controls b47-hai">
        <Slider label="Giới hạn dưới" min={-1} max={5} step={0.1} value={dau[0]} onInput={(a) => keo(...tuSan(a))} onChange={(a) => keo(...tuSan(a), true)} fmt={(x) => (x <= -1 ? 'không đặt' : b1(x))} />
        <Slider label="Giới hạn trên" min={-1} max={5} step={0.1} value={dau[1]} onInput={(b) => keo(...tuTran(b))} onChange={(b) => keo(...tuTran(b), true)} fmt={b1} />
      </div>
      <figure class="solo">
        <figcaption>Beta của {num(SO_TK)} tài khoản vào sáng ngày sập. Cột càng cao thì càng nhiều tài khoản có mức beta đó, còn vùng xám là khoảng beta được phép.</figcaption>
        <TrucBeta cot={o.luc} vung={v} nhan={`Phân bố beta của ${num(SO_TK)} tài khoản khi cú sập tới. Trung vị là ${b1(o.beta)}, thấp nhất là ${b1(o.luc[0])}, cao nhất là ${b1(o.luc.at(-1))}.`} />
      </figure>
      <Bang cot={['Beta', 'Từ chối', 'Êm ả', 'Có sập', 'Xấu nhất']} hang={hang} />
      <p class="hint">Cột “Êm ả” và “Có sập” là return của tài khoản đứng giữa khi xếp từ thấp tới cao. Cột “Xấu nhất” là mức mà cứ 20 tài khoản gặp cú sập thì có một tài khoản còn lỗ nặng hơn.</p>
      {unlocked && <div class="verdict">
        <p><b>Đặt giới hạn cho beta thì lúc êm ả bạn lãi ít hơn một chút, nhưng lúc sập lại đỡ lỗ nhiều.</b> Khi thị trường êm ả, nhận hết được {p1(chay(...LUAT.het).em)}, còn giữ 0,5 tới 1,5 được {p1(chay(...LUAT.rong).em)}. Khi có sập, hai con số đó là {p1(chay(...LUAT.het).co)} và {p1(chay(...LUAT.rong).co)}. Trong {num(SO_TK)} tài khoản nhận hết, có {num(chay(...LUAT.het).nua)} tài khoản mất hơn nửa số vốn.</p>
        <p>Nếu tính cả được lẫn mất, cú sập phải hiếm hơn khoảng {NAM_THUA} năm một lần thì nhận hết mới có lợi hơn. Con số này được tính trên 100.000 tài khoản, vì nếu chỉ dùng 1.000 thì nó nhảy từ 4 tới 16 năm tùy seed. Khi bạn đổi giả định thì nó cũng đổi theo.</p>
        <p>Giữ beta quanh 0 thì cú sập ảnh hưởng ít nhất. Ở đây cách này vẫn có lãi vì mô phỏng cho sẵn mỗi tín hiệu một chút <Term k="alpha">alpha</Term>. Nếu tín hiệu không có alpha thì với beta bằng 0, bạn gần như chẳng kiếm được gì.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, unlocked, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <>
      <section class="board b47-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>{o === 1 ? 'Bạn tự duyệt từng tín hiệu' : 'Đặt giới hạn cho beta'}</h3><span>Phần {o} trong 2</span></div>
        {mo > 1 && <Segments label="Xem lại" value={o} options={[{ v: 1, ten: 'Tự duyệt' }, { v: 2, ten: 'Đặt giới hạn' }]} onChange={setXem} />}
        {o === 1 ? <GacCong guess={guess} chon={play.chon ?? []} keep={ghi} />
          : <DatLuat guess={guess} thu={play.thu ?? []} dang={play.dang} san0={play.san} tran0={play.tran} keep={ghi} unlock={unlock} unlocked={unlocked} read={read} />}
      </section>
      <p class="fine">{o === 1 ? 'Giá, tín hiệu và cú sập đều là mô phỏng. Trong ba phiên sập, beta được giữ nguyên.' : 'Trong mô phỏng này, lúc êm ả thị trường tăng trung bình 0,03% mỗi phiên với độ dao động 1,2%. Mỗi tín hiệu bạn nhận lãi thêm 0,1% vốn. Beta cao nhất là 5, bằng mức tối đa sách ghi cho hợp đồng tương lai (tr.\u00a0184).'}</p>
    </>
  );
}

const MO = {
  het: 'Bạn chọn nhận hết. Từng tín hiệu đều tốt, nhưng cộng lại là một lần đặt cược rất lớn vào một chiều.',
  rong: 'Bạn giữ beta trong 0,5 tới 1,5, đúng khoảng mà sách gọi là chấp nhận được.',
  hep: 'Bạn giữ beta trong 0,8 tới 1,2, đúng khoảng mà sách khuyên.',
  khong: 'Bạn kéo beta về quanh 0. Cách này chịu cú sập nhẹ nhất, nhưng cũng bỏ luôn phần lãi của thị trường.',
};
export default function Bai47() {
  return (
    <LessonShell id={47}
      intro={
        <div class="prose">
          <p>Tài khoản của bạn có bốn thuật toán chạy chung. <Term k="beta">Beta</Term> đang là 1,5, nghĩa là khi thị trường tăng 1% thì tài khoản tăng khoảng 1,5%, còn khi thị trường giảm 1% thì tài khoản cũng giảm chừng đó.</p>
          <p>Ba tuần nay thị trường êm ả, và các thuật toán gần như chỉ báo long. Bây giờ lại có thêm một tín hiệu long rất đẹp. Nếu nhận, beta sẽ lên 1,7.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Từ giờ bạn xử lý các tín hiệu thế nào?',
        options: [
          { id: 'het', text: 'Nhận hết, vì tín hiệu tốt thì phải theo' },
          { id: 'rong', text: 'Từ chối tín hiệu nào đẩy beta ra ngoài khoảng 0,5 tới 1,5' },
          { id: 'hep', text: 'Chặt hơn nữa, chỉ để beta trong khoảng 0,8 tới 1,2' },
          { id: 'khong', text: 'Kéo beta về quanh 0 để khỏi lo thị trường lên xuống' },
        ],
        say: (g) => ({ het: 'nhận hết', rong: 'giữ beta trong 0,5 tới 1,5', hep: 'giữ beta trong 0,8 tới 1,2', khong: 'kéo beta về quanh 0' })[g],
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} Nhiều thuật toán chạy cùng lúc có thể dồn về một phía mà bạn không để ý, tới khi gặp <Term k="thiennganden">black swan</Term> mới biết (<Page n="184" />).</p>
          <p>Theo sách, beta trên 1,5 thì không long thêm, dưới 0,5 thì không short thêm (<Page n="186" />), còn khoảng nên giữ là 0,8 tới 1,2. Tác giả nói rõ các mốc này chưa được chứng minh bằng toán (<Page n="185" />).</p>
          <p>Sao không để beta bằng 0? Vì về lâu dài, thị trường tăng khoảng 7% mỗi năm. Còn muốn beta cao hơn 1 nhiều thì phải <Term k="marginvay">vay margin</Term>, và lãi vay sẽ ăn vào tiền lãi. Với beta bằng 1, chia đều cho cổ phiếu và phái sinh, bạn vẫn dư 40% vốn cho chiến lược như <Term k="trunglap">market-neutral</Term> (<Page n="185" />).</p>
          <p>Sách viết rằng giữ trong 0,8 tới 1,2 thì chỉ hết vốn khi giá mọi thứ về 0. Thật ra với beta 1,2, thị trường giảm {pct(1 / 1.2, 1)} là đã hết vốn (xem <a href="#/dinh-chinh">Đính chính</a>).</p>
          <p>Các giới hạn này chỉ có ích khi hệ thống đã tạo ra được alpha (<Page n="184" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="vungBeta" />
          <HienNay k="ky-quy-vn30" />
        </>
      }
    />
  );
}
