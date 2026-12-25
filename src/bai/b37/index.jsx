import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, TableView } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { XepThe } from '../../ui/hinh.jsx';
import { useBan } from '../../ban/ban.jsx';
import { GIA_THUYET } from '../../sim/ban.js';
import { money, num, pct, signed, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { cat, DAI, DEM, DOI, GHI_SO, GIA, KHAC, LAI, MUC, NAM, NGAN, NHOM, SO_NAM, TEN, THE, tomTat, tuongLai, VET } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b37.css';

const VON = 500e6;
const TIEN = { het: 500e6, nua: 250e6 };
const doan = (a, b) => (a === b ? `năm ${a}` : `năm ${a}–${b}`);
const kq = (d) => (d ? 'Đạt' : 'Không đạt');

function Dai({ k }) {
  const W = 1000, H = 92;
  const d = useMemo(() => {
    const lg = Array.from(GIA.slice(DEM), Math.log), lo = Math.min(...lg), hi = Math.max(...lg);
    return lg.filter((_, i) => i % 6 === 0).map((v, i) => `${i ? 'L' : 'M'}${((i * 6) / (NAM * 10) * W).toFixed(1)} ${(H - 4 - ((v - lo) / (hi - lo)) * (H - 8)).toFixed(1)}`).join('');
  }, []);
  const cao = 53 / Math.max(...LAI); // phần trên mốc 0 cao 53% khung, phần dưới 37%
  return (
    <div class="b37-dai">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Giá mô phỏng qua mười năm: tăng ở năm 1, 3, 8, 10; giảm ở năm 4, 9; các năm còn lại đi ngang."><path class="line" d={d} /></svg>
      <div class="b37-cot" role="list" aria-label="Lãi của thuật toán từng năm">
        {DAI.map((x, i) => (
          <div class="b37-nam" role="listitem" key={i} aria-label={`Năm ${i + 1}, thị trường ${TEN[x]}: ${signedPct(LAI[i])}`}>
            <span class="b37-que" aria-hidden="true"><i class={LAI[i] >= 0 ? 'up' : 'down'} style={LAI[i] >= 0 ? { bottom: '37%', height: `${LAI[i] * cao}%` } : { top: '63%', height: `${-LAI[i] * cao}%` }} /></span>
            <b class={LAI[i] >= 0 ? 'up' : 'down'}>{signed(LAI[i] * 100)}</b><span>{i + 1}</span><small>{NGAN[x]}</small>
          </div>
        ))}
      </div>
      <i class="b37-vach" style={{ left: `calc(${k * 10}% - 1.5px)` }} aria-hidden="true" />
    </div>
  );
}

const MAU = [['up', 'có lãi'], ['down', 'lỗ'], ['b37-ngoai', 'đứng ngoài']];
function Tuong({ ten, y, ds, tien }) {
  const o = ds.slice().sort((a, b) => (b ?? -9) - (a ?? -9)).map((x) => (x === null ? 'b37-ngoai' : x < 0 ? 'down' : 'up'));
  const dem = MAU.map(([m, t]) => [m, t, o.filter((x) => x === m).length]).filter((x) => x[2]);
  return (
    <figure class="wall">
      <figcaption><b>{ten}</b> {y}</figcaption>
      <div class="wall-grid" role="img" aria-label={dem.map(([, t, n]) => `${n} năm ${t}`).join(', ')}>{o.map((c, i) => <i key={i} class={i < o.length * tien ? c : 'b37-cho'} />)}</div>
      <ul class="legend">{dem.map(([m, t, n]) => <li key={m}><i class={`sw ${m}`} /><b>{n}</b> năm {t}</li>)}</ul>
    </figure>
  );
}

function NhinLai({ guess, tt }) {
  const { ngay, giay } = tt;
  if (guess === 'giay') return <p><b>Bạn chọn paper trading trước.</b> Tiền chỉ được đưa vào khi {GHI_SO} phiên paper trading đầu tiên có lãi. Cách này đứng ngoài {giay.ngoai} năm, nhờ vậy tránh được {giay.tranh} năm lỗ nhưng cũng bỏ lỡ {giay.lo_co_hoi} năm có lãi. Vẫn còn {giay.lo} năm bị lỗ.</p>;
  if (guess === 'bo') return <p><b>Bạn chọn bỏ thuật toán.</b> Bạn không mất đồng nào, nhưng cũng bỏ lỡ {SO_NAM - ngay.lo} năm có lãi trong {SO_NAM} năm. Thuật toán này có lãi khi giá đi hẳn về một phía, và {GHI_SO} phiên paper trading là cách ít tốn kém để biết năm nay có phải năm như vậy không.</p>;
  const v = TIEN[guess];
  return <p><b>Bạn đưa vào {money(v)} ngay.</b> Có {ngay.lo} trong {SO_NAM} năm bị lỗ, và cứ 10 năm thì có một năm lỗ từ {money(-ngay.xau * v)} trở lên. {guess === 'nua' ? 'Đưa vào một nửa thì số tiền lỗ giảm một nửa, còn số năm lỗ vẫn như cũ.' : 'Kết quả out-of-sample đẹp không hề báo trước điều đó.'}</p>;
}

function Choi({ guess, play, keep, unlock, unlocked, read }) {
  const { thu = [7], mo = false, xep = {}, cham = false, lan = 0 } = play ?? {};
  const [k, setK] = useState(thu[thu.length - 1]);
  const sau = useRef(null), the = useRef(null), tien = useTien(mo, 900);
  const b = cat(k), tl = useMemo(() => (mo ? tuongLai() : null), [mo]);
  const tt = useMemo(() => tl && tomTat(tl), [tl]);
  const truot = thu.some((x) => !cat(x).dat), du = thu.length >= 3 && truot;
  const ghi = (v) => { setK(v); if (!thu.includes(v)) keep({ thu: [...thu, v] }); else if (v !== thu[thu.length - 1]) keep({ thu: [...thu.filter((x) => x !== v), v] }); };
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0);
  const dung = Object.fromEntries(THE.map((t) => [t.id, t.nhom]));
  const sai = THE.filter((t) => xep[t.id] !== t.nhom).length;
  // Lần chấm đầu chỉ cho biết thẻ nào sai. Phải tự xếp lại một lần rồi mới thấy lời giải của thẻ sai.
  const raGiai = cham && (sai === 0 || lan >= 2 || unlocked);
  const loi = cham ? Object.fromEntries(THE.filter((t) => raGiai || xep[t.id] === t.nhom).map((t) => [t.id, t.loi])) : {};
  const chamThe = () => { keep({ cham: true, lan: Math.min(9, lan + 1) }); if (sai === 0 || lan >= 1) unlock(); toi(the); };
  const xepLai = () => { keep({ cham: false, xep: Object.fromEntries(THE.filter((t) => xep[t.id] === t.nhom).map((t) => [t.id, t.nhom])) }); toi(the); };

  return (
    <>
      <div class="lead">
        <h2>Thử làm cho báo cáo này không đạt</h2>
        <p>Luật của thuật toán giữ nguyên, mười năm giá cũng giữ nguyên. Bạn chỉ được dời vạch chia dữ liệu. Công ty tính là đạt nếu phần bên phải vạch lãi từ {pct(MUC)} mỗi năm. Hãy thử ít nhất ba chỗ và tìm một chỗ làm kết luận đổi thành “Không đạt”.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Mười năm giá, thuật toán đã khóa luật</h3><span>Giá mô phỏng, lãi tính bằng % mỗi năm, đã trừ phí</span></div>
        <Dai k={k} />
        <div class="b37-phan" style={{ gridTemplateColumns: `${k}fr ${10 - k}fr` }} aria-hidden="true"><span>{k > 1 ? 'In-sample' : ''}</span><span>{k < 8 ? 'Out-of-sample' : k === 8 ? 'OOS' : ''}</span></div>
        <div class="controls b37-keo"><Slider label="Chia dữ liệu sau năm thứ" min={1} max={9} value={k} onInput={setK} onChange={ghi} /></div>
        <div class="stats">
          <Stat label={`In-sample, ${doan(1, k)}`} value={signedPct(b.trong)} tone={b.trong >= 0 ? 'up' : 'down'} note="trung bình mỗi năm" />
          <Stat label={`Out-of-sample, ${doan(k + 1, 10)}`} value={signedPct(b.ngoai)} tone={b.ngoai >= 0 ? 'up' : 'down'} note="trung bình mỗi năm" />
          <Stat label="Báo cáo kết luận" value={kq(b.dat)} note={`cần lãi từ ${pct(MUC)} khi chạy out-of-sample`} />
          <Stat label="Bạn đã thử" value={`${thu.length} cách chia`} note={`${thu.filter((x) => cat(x).dat).length} cách đạt`} />
        </div>
        {!mo && (
          <div class="controls">
            {du ? <button type="button" class="btn led solid" onClick={() => { keep({ thu, mo: true }); toi(sau); }}>Cho thuật toán chạy tiếp năm thứ 11</button>
              : <p class="hint">{thu.length < 3 ? `Bạn thử thêm ${3 - thu.length} cách chia nữa.` : 'Cách nào bạn thử cũng đạt. Bạn dời vạch đi một năm xem sao.'}</p>}
          </div>
        )}
        {mo && (
          <div class="b37-tiep" ref={sau} tabIndex={-1}>
            <h3>Năm thứ 11 sẽ ra sao?</h3>
            <p>Chia dữ liệu kiểu nào cũng không trả lời được câu này, nên web mô phỏng {SO_NAM} năm thứ 11 khác nhau. Mỗi năm là một market regime, bốc thăm theo đúng tỷ lệ của mười năm qua: 4 phần tăng, 2 phần giảm, 4 phần đi ngang.</p>
            <div class="two">
              <Tuong ten="Đưa tiền vào ngay ngày đầu." y="Mỗi ô là một năm." tien={tien} ds={tl.map((d) => d.ngay)} />
              <Tuong ten={`Paper trading ${GHI_SO} phiên trước.`} y="Có lãi mới đưa tiền vào, lỗ thì đứng ngoài cả năm." tien={tien} ds={tl.map((d) => d.sau)} />
            </div>
            <NhinLai guess={guess} tt={tt} />
            <p class="hint">Lãi trung bình của hai cách không chênh nhau nhiều: đưa tiền vào ngay được {signedPct(tt.ngay.tb, 1)} mỗi năm, paper trading trước được {signedPct(tt.giay.tb, 1)}. Paper trading chủ yếu giúp giảm số năm lỗ. Ở đây nó giảm được nhiều như vậy vì mỗi market regime kéo dài trọn một năm, còn ngoài đời thì thị trường có thể đổi ngay sau khi bạn đưa tiền vào.</p>
          </div>
        )}
        <TableView title="Xem kết quả của từng cách chia" head={['Chia sau năm', 'In-sample', 'Out-of-sample', 'Báo cáo']}
          rows={(mo ? VET : [...thu].sort((x, y) => x - y)).map((x) => { const c = cat(x); return [num(x), signedPct(c.trong, 1), signedPct(c.ngoai, 1), kq(c.dat)]; })} />
      </div>
      <p class="fine">Web chọn mười năm này trong 6.000 lần sinh giá, sao cho cách chia 7 năm và 3 năm trông rất đẹp mà chỉ dời một năm là không đạt nữa. Chuyện đó không hiếm: trong 200 thị trường không chọn trước, có {DOI} thị trường đổi kết luận khi dời vạch một năm.{mo && ` Còn ${SO_NAM} năm thứ 11 ở trên thì không chọn trước. Với ${KHAC.bo} bộ khác, đưa tiền vào ngay bị lỗ từ ${KHAC.ngay[0]} tới ${KHAC.ngay[1]} năm, còn paper trading trước bị lỗ từ ${KHAC.giay[0]} tới ${KHAC.giay[1]} năm.`}</p>
      {mo && (
        <section class="b37-xep" ref={the} tabIndex={-1}>
          <div class="lead"><h2>Đoạn dữ liệu nào còn dùng để kiểm tra được?</h2><p>Bảy đoạn dưới đây đều được ai đó trong công ty gọi là “out-of-sample”. Bạn xếp từng đoạn vào đúng nhóm của nó.</p></div>
          <XepThe the={THE} nhom={NHOM} xep={xep} khoa={cham} onXep={(t, n) => keep({ thu, xep: { ...xep, [t]: n } })} dung={cham ? dung : undefined} loi={loi} />
          {!cham && Object.keys(xep).length === THE.length && <div class="actions"><button type="button" class="btn" onClick={chamThe}>{lan ? 'Kiểm tra lại bảy thẻ' : 'Kiểm tra bảy thẻ'}</button></div>}
          {cham && <p class="hint"><b>Bạn xếp đúng {THE.length - sai}/{THE.length} thẻ.</b> {!raGiai ? 'Thẻ có viền nét đứt đang nằm sai nhóm. Với mỗi thẻ, bạn tự hỏi hai câu: đoạn giá này đã xảy ra chưa, và lúc viết luật đã có ai biết nó chưa?' : sai ? 'Thẻ có viền nét đứt là thẻ sai nhóm, lời giải nằm ngay bên dưới.' : 'Lời giải của từng thẻ nằm ngay bên dưới.'}</p>}
          {cham && <div class="actions">{raGiai && unlocked && <button type="button" class="btn" onClick={read}>Xem giải thích</button>}{sai > 0 && <button type="button" class={raGiai ? 'btn quiet' : 'btn'} onClick={xepLai}>Xếp lại {sai} thẻ sai</button>}</div>}
        </section>
      )}
    </>
  );
}

function BanCuaBan() {
  const { desk } = useBan(), g = GIA_THUYET[desk.giaThuyet];
  return g
    ? <p>Thuật toán bạn chọn là {g.ten.toLowerCase()}. Nó hợp với thị trường {g.hopVoi} và yếu khi thị trường {g.ky}. Bạn nhớ điều này khi học bài 38, vì nó giúp bạn phân biệt một thuật toán đang gặp giai đoạn bất lợi với một thuật toán đã hỏng.</p>
    : <p>Khi chọn giả thuyết cho desk ở bài 12, bạn ghi luôn market regime mà nó yếu nhất. Tới bài 38 bạn sẽ cần điều này.</p>;
}

const CHON = [
  { id: 'het', text: 'Cả 500 triệu đồng, vì ba năm chưa hề dùng tới mà vẫn lãi' },
  { id: 'nua', text: '250 triệu đồng trước, có lãi thì thêm nốt' },
  { id: 'giay', text: 'Chưa đồng nào, cho nó chạy paper trading vài tháng đã' },
  { id: 'bo', text: 'Không đồng nào, in-sample chỉ lãi 5% thì bỏ thuật toán này' },
];
const NOI = { het: 'đưa vào cả 500 triệu đồng', nua: 'đưa vào 250 triệu đồng trước', giay: 'cho chạy paper trading vài tháng đã', bo: 'bỏ thuật toán này' };
const MO_DAU = {
  het: (t) => `Bạn đưa vào cả ${money(VON)}. Kết quả out-of-sample rất đẹp, vậy mà ${t.ngay.lo} trong ${SO_NAM} năm thứ 11 vẫn lỗ.`,
  nua: (t) => `Bạn đưa vào một nửa. Số tiền lỗ giảm một nửa, nhưng vẫn có ${t.ngay.lo} trong ${SO_NAM} năm thứ 11 bị lỗ.`,
  giay: (t) => `Bạn chọn paper trading trước. Số năm lỗ giảm từ ${t.ngay.lo} xuống ${t.giay.lo} trong ${SO_NAM} năm thứ 11.`,
  bo: (t) => `Bạn bỏ thuật toán vì in-sample lãi thấp. Bạn tránh được ${t.ngay.lo} năm lỗ, nhưng cũng bỏ luôn ${SO_NAM - t.ngay.lo} năm có lãi.`,
};

export default function Bai37() {
  return (
    <LessonShell id={37}
      intro={
        <div class="prose">
          <p>Bạn có mười năm giá và một thuật toán <Term k="quantinh">price momentum</Term>. Bạn tối ưu nó trên bảy năm đầu, lãi trung bình {pct(cat(7).trong)} mỗi năm. Ba năm cuối để riêng làm phần <Term k="trongmau">out-of-sample</Term>. Hôm nay bạn mở phần này ra: lãi {pct(cat(7).ngoai)} mỗi năm.</p>
          <p>Luật đã khóa. Công ty có sẵn {money(VON)} trong tài khoản, và sáng mai bạn được quyền cho thuật toán chạy.</p>
        </div>
      }
      slip={{ kieu: 'chon', title: 'Sáng mai bạn đưa vào bao nhiêu tiền?', options: CHON, say: (g) => NOI[g] }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => {
        const t = tomTat(tuongLai());
        return (
          <>
            <p>{MO_DAU[g](t)}</p>
            <p>Lý do nằm ở <Term k="trangthai">market regime</Term>. Có thuật toán chỉ lãi khi thị trường tăng. Có thuật toán lãi cả khi tăng lẫn khi giảm, nhưng lại lỗ nặng lúc thị trường không rõ xu hướng (<Page n="140" />). Thuật toán này gần với loại thứ hai: cả bốn năm đi ngang đều lỗ, mà ba năm cuối tình cờ không có năm nào như vậy.</p>
            <p>Thông thường 70% dữ liệu quá khứ dùng làm in-sample, phần còn lại làm out-of-sample, và hai phần không được chồng lên nhau. Bạn vẫn phải chia như vậy. Nhưng tất cả đều là quá khứ, nên những lỗi như <Term k="quakhop">overfitting</Term> hay bỏ quên <Term k="truotgia">slippage</Term> vẫn có thể lọt qua (<Page n="141" />).</p>
            <p>Giá ngày mai thì chưa ai biết, nên kiểm tra trên đó khách quan hơn. Đó là <Term k="kiemthutuonglai">forward test</Term>, gồm hai giai đoạn: paper trading, rồi đặt lệnh thật với vốn nhỏ. Muốn giao dịch thật thì cần cả hai: thuật toán có lãi, và kết quả forward test giống kết quả backtest (<Page n="142" />).</p>
          </>
        );
      }}
      questions={ND.cauHoi}
      legacy={<BanCuaBan />}
    />
  );
}
