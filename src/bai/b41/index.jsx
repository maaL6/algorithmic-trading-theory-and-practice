import { useId, useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { money, num, pct, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CACH, GAP, GIA, KHUNG, LENH, LENH_LA, SEED, SO_NGAY, THUONG, cham, ngay, nhieuNgay } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b41.css';

const HOM_NAY = ngay(SEED);
const TEN = { dau: 'Dồn đầu phiên', deu: 'Chia đều', kl: 'Theo khối lượng', cuoi: 'Dồn cuối phiên' };
const bang = (a, b) => a.every((x, i) => x === b[i]);
const tenCach = (q) => { const k = Object.keys(CACH).find((c) => bang(CACH[c], q)); return k ? TEN[k] : `${q.join('/')} nghìn`; };
const d2 = (x) => signedPct(x, 2);
const tone = (x) => (x > 0.00005 ? 'down' : x < -0.00005 ? 'up' : 'tc');
const tong = (q) => q.reduce((s, x) => s + x, 0);

function DongKhung({ i, v, onInput }) {
  const id = useId();
  return (
    <li>
      <label for={id}>{KHUNG[i]}<small>người khác thường khớp {num(THUONG[i])} nghìn</small></label>
      <input id={id} type="range" min={0} max={LENH} step={1} value={v} aria-valuetext={`${v} nghìn cổ phiếu`} onInput={(e) => onInput(Number(e.currentTarget.value))} />
      <output for={id}>{num(v)} nghìn</output>
    </li>
  );
}

function ChiaLenh({ guess, play, keep, unlock, unlocked, read }) {
  const q = play?.q ?? CACH[guess], thu = play?.thu ?? [], dai = play?.dai, xem = play?.xem ?? [];
  const con = LENH - tong(q), moi = thu[thu.length - 1], daThu = thu.some((x) => bang(x, q));
  const kq = useRef(null), sau = useRef(null), p = useTien(thu.length, 900);
  const dat = () => { keep({ q, thu: [...thu, q] }); setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'nearest' }); }, 0); };
  const nhieu = () => { keep({ dai: true, la: 'thuong', xem: ['thuong'] }); setTimeout(() => sau.current?.focus({ preventScroll: true }), 0); };
  const doi = (la) => { const x = [...new Set([...xem, la])]; keep({ la, xem: x }); if (x.includes('la') && x.includes('to')) unlock(); };

  return (
    <>
      <div class="lead">
        <h2>Tự chia lệnh rồi so với VWAP</h2>
        <p>Bạn kéo năm thanh sao cho đủ {num(LENH)} nghìn cổ phiếu, hoặc bấm một cách chia có sẵn. Lúc đầu các thanh để sẵn theo cách bạn đã đoán. Trong cùng một khung giờ, bạn mua càng nhiều so với người khác thì lệnh của bạn càng đẩy giá lên cao, và phần giá bị đẩy đó gọi là <Term k="tacdonggia">market impact</Term>.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Mua {num(LENH)} nghìn cổ phiếu trong một ngày</h3><span>Giá và khối lượng mô phỏng</span></div>
        <div class="btn-row" role="group" aria-label="Cách chia có sẵn">
          {Object.keys(CACH).map((k) => <button key={k} type="button" class="btn led" aria-pressed={bang(CACH[k], q)} disabled={bang(CACH[k], q)} onClick={() => keep({ q: CACH[k] })}>{TEN[k]}</button>)}
        </div>
        <ul class="b41-chia">{q.map((v, i) => <DongKhung key={i} i={i} v={v} onInput={(x) => keep({ q: q.map((y, j) => (j === i ? x : y)) })} />)}</ul>
        <div class="controls">
          <button type="button" class="btn led solid" disabled={con !== 0 || daThu} onClick={dat}>Mua theo cách này</button>
          <p class="hint b41-con" role="status">{con > 0 ? `Còn ${num(con)} nghìn cổ phiếu chưa chia.` : con < 0 ? `Bạn chia dư ${num(-con)} nghìn, hãy bớt lại.` : daThu ? 'Bạn đã thử cách này rồi, hãy đổi cách chia để thử tiếp.' : `Đã chia đủ ${num(LENH)} nghìn.`}</p>
        </div>
        {moi && <KetNgay q={moi} thu={thu} guess={guess} r={kq} p={p} />}
        {thu.length === 1 && <p class="hint">Giờ bạn đã biết giá của ngày hôm đó. Hãy thử thêm một cách chia khác trên đúng ngày này để so sánh.</p>}
        {thu.length >= 2 && !dai && <button type="button" class="btn led solid" onClick={nhieu}>Chạy {num(SO_NGAY)} ngày khác</button>}
      </div>
      {dai && (
        <>
          <NhieuNgay guess={guess} q={moi} r={sau} />
          <div class="board b41-ke">
            <div class="board-head"><h3>Khi nào VWAP và TWAP đánh giá sai?</h3><span>Vẫn ngày đầu tiên, chia theo khối lượng</span></div>
            <div class="controls"><Segments label="Hôm đó có thêm chuyện gì?" value={play.la} onChange={doi} options={[{ v: 'thuong', ten: 'Ngày thường' }, { v: 'la', ten: 'Có outlier trade' }, { v: 'to', ten: 'Mua gấp 10' }]} /></div>
            <BaThuoc la={play.la} />
            {unlocked ? <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button> : <p class="hint">Bạn xem nốt các tình huống còn lại để mở phần giải thích.</p>}
          </div>
        </>
      )}
      {!dai && <p class="fine">Khối lượng và mức đẩy giá ở đây là giả định của bài học.{thu.length > 0 && ' Ngày đầu tiên được chọn sẵn, để bạn thấy kết quả của một ngày có thể đánh lừa mình ra sao.'}</p>}
    </>
  );
}

function KetNgay({ q, thu, guess, r, p }) {
  const c = cham(HOM_NAY, q), mucY = [19_800, 20_000, 20_200, 20_400, 20_600, 20_800];
  const khop = c.khop.map((f, i) => (f === null ? null : { x: i + 1, y: f, big: q[i] >= 20 })).filter(Boolean);
  const lan = [...thu].reverse().filter((x, i, a) => a.findIndex((y) => bang(x, y)) === i);
  return (
    <div class="verdict" tabIndex={-1} ref={r}>
      <div class="stats b41-ba">
        <Stat label={<Term k="giakhoptb">Giá khớp trung bình</Term>} value={num(c.tb)} note={`giá đầu ngày ${num(GIA)}`} />
        <Stat label="So với VWAP" value={d2(c.soV)} tone={tone(c.soV)} note={`VWAP ${num(c.vwap)}, ${c.soV > 0 ? 'tốn thêm' : 'đỡ được'} ${money(Math.abs(c.soV) * c.vwap * LENH * 1000)}`} />
        <Stat label={<>So với <Term k="twap">TWAP</Term></>} value={d2(c.soT)} tone={tone(c.soT)} note={`TWAP ${num(c.twap)}`} />
      </div>
      <figure class="solo">
        <figcaption>Đường trắng là giá người khác mua bán ở năm khung giờ, chấm là giá bạn khớp, còn vạch vàng là VWAP cả ngày.</figcaption>
        <LineChart height={210} label={`Giá ở năm khung giờ: ${HOM_NAY.gia.map((g) => num(g)).join(', ')}. Bạn khớp trung bình ${num(c.tb)}, VWAP ${num(c.vwap)}.`}
          series={[{ id: 'g', name: 'giá thị trường', tone: 'white', end: false, points: HOM_NAY.gia.map((g, i) => [i + 1, g]) }]} dots={khop.filter((d) => d.x <= 1 + 4 * p)} den={p === 1 ? undefined : 1 + 4 * p} refs={[c.vwap]}
          tipX={(v) => <em>{KHUNG[v - 1]}{c.khop[v - 1] ? `, bạn khớp ${num(c.khop[v - 1])}` : ''}</em>}
          x={{ min: 1, max: 5, ticks: [1, 2, 3, 4, 5], fmt: (v) => String(v), label: 'Khung giờ' }} y={{ min: 19_800, max: 20_850, ticks: mucY, fmt: (v) => num(v) }} />
      </figure>
      <p><b>{c.soV <= 0 ? 'Bạn mua rẻ hơn VWAP.' : `Bạn mua đắt hơn VWAP ${pct(c.soV, 2)}.`}</b> {bang(q, CACH[guess]) ? 'Đây là cách bạn đã đoán. ' : ''}{c.soV <= 0 ? 'Hôm đó giá đầu phiên thấp nhất, nên ai mua sớm cũng có kết quả đẹp.' : bang(q, CACH.cuoi) ? 'Hôm đó giá cuối phiên cao nhất. Bạn mua đúng lúc ấy, và vì dồn hết vào một khung giờ nên lệnh của bạn còn đẩy giá lên thêm.' : c.day > c.tb - c.vwap - c.day ? `Phần lớn là do market impact: lệnh của bạn tự đẩy giá lên, trung bình ${num(c.day)} đồng mỗi cổ phiếu.` : `Trong đó, lệnh của bạn tự đẩy giá lên ${num(c.day)} đồng mỗi cổ phiếu. Phần còn lại là do bạn mua nhiều vào những khung giờ giá cao.`}</p>
      <NhatKy label="Các cách đã thử trên cùng một ngày" cot={['Cách chia', 'Giá trung bình', 'So với VWAP', 'So với TWAP']}
        dong={lan.slice(0, 8).map((x) => { const k = cham(HOM_NAY, x); return { id: x.join('-'), o: [`${tenCach(x)}${bang(x, CACH[guess]) ? ' (bạn đoán)' : ''}`, num(k.tb), <span class={tone(k.soV)}>{d2(k.soV)}</span>, <span class={tone(k.soT)}>{d2(k.soT)}</span>] }; })} />
    </div>
  );
}

const LO = -0.01, HI = 0.025, vt = (x) => `${Math.max(0, Math.min(100, ((x - LO) / (HI - LO)) * 100))}%`;
function NhieuNgay({ guess, q, r }) {
  const rieng = !Object.values(CACH).some((c) => bang(c, q));
  const tk = useMemo(() => nhieuNgay(rieng ? { ...CACH, ban: q } : CACH), [q.join()]);
  const goc = useMemo(() => nhieuNgay(CACH), []);
  const ten = (k) => (k === 'ban' ? 'Cách riêng của bạn' : TEN[k]);
  return (
    <div class="board b41-ke">
      <div class="board-head"><h3 tabIndex={-1} ref={r}>Mỗi cách chia chạy {num(SO_NGAY)} ngày</h3><span>Mô phỏng, giá lên xuống ngẫu nhiên</span></div>
      <p class="hint">Hình cho biết bạn mua đắt hay rẻ hơn VWAP bao nhiêu. Dải xám là khoảng kết quả của 8 trên 10 ngày, chấm trắng là trung bình, vạch vàng là mức 0. Càng lệch sang phải thì mua càng đắt.</p>
      <ul class="b41-dai">
        {Object.entries(tk).map(([k, x]) => (
          <li key={k}>
            <span>{ten(k)}{k === guess && <small>bạn đoán</small>}</span>
            <span class="b41-ray" role="img" aria-label={`${ten(k)}: trung bình ${d2(x.tb)}, 8 trên 10 ngày nằm giữa ${d2(x.dep)} và ${d2(x.xau)}`}><s style={{ left: vt(0) }} /><i style={{ left: vt(x.dep), width: `calc(${vt(x.xau)} - ${vt(x.dep)})` }} /><b style={{ left: vt(x.tb) }} /></span>
            <span class="b41-so"><b>{d2(x.tb)}</b><small>{d2(x.dep)} tới {d2(x.xau)}</small></span>
          </li>
        ))}
      </ul>
      <p class="verdict">Tính trung bình thì chia theo khối lượng tốn ít nhất, đắt hơn VWAP {pct(goc.kl.tb, 2)}, và chia đều theo sát ngay sau với {pct(goc.deu.tb, 2)}. Mua dồn một chỗ thì tốn {pct(goc.dau.tb, 2)} tới {pct(goc.cuoi.tb, 2)}. Nhưng nếu xét từng ngày, chia theo khối lượng chỉ đứng nhất {num(goc.kl.nhat)} ngày, còn dồn đầu phiên đứng nhất tới {num(goc.dau.nhat)} ngày. Vì vậy một ngày có kết quả đẹp chưa cho bạn biết cách nào tốt.</p>
    </div>
  );
}

function BaThuoc({ la }) {
  const c = cham(HOM_NAY, la === 'to' ? CACH.kl.map((x) => x * GAP) : CACH.kl, la === 'la' ? LENH_LA : null);
  const thuong = cham(HOM_NAY, CACH.kl);
  const dong = [
    ['VWAP, tính cả lệnh của bạn', c.vwap, c.soV], ['TWAP, trung bình năm khung giờ', c.twap, c.soT],
    ...(la === 'to' ? [['VWAP của riêng người khác', c.ngoai, c.soN]] : []),
  ];
  return (
    <>
      <NhatKy label="Cùng một lệnh mua, so với các benchmark khác nhau" cot={['Benchmark', 'Mức giá', 'Bạn mua đắt hơn']} dong={dong.map(([t, g, s], i) => ({ id: i, o: [t, num(g), <span class={tone(s)}>{d2(s)}</span>] }))} />
      <p class="verdict" aria-live="polite">{{
        thuong: <>Bạn khớp trung bình ở {num(c.tb)} đồng. VWAP và TWAP cho kết quả gần nhau, vì hôm đó không ai mua bán ở mức giá bất thường.</>,
        la: <>Có người bán {num(LENH_LA.kl)} nghìn cổ phiếu ở giá {num(LENH_LA.gia)} đồng, còn lệnh của bạn vẫn khớp y như cũ. Nếu so với VWAP thì bạn bỗng thành người mua dở, chênh lệch nhảy từ {d2(thuong.soV)} lên {d2(c.soV)}. TWAP cũng bị kéo xuống nhưng ít hơn, chênh lệch là {d2(c.soT)}, vì lệnh kia chỉ ảnh hưởng tới một trong năm khung giờ.</>,
        to: <>Bạn mua {num(LENH * GAP)} nghìn cổ phiếu, bằng gần bốn phần năm lượng khớp của tất cả người khác cộng lại. So với VWAP thì bạn chỉ đắt hơn {pct(c.soV, 2)}, trông vẫn ổn, vì chính lệnh của bạn đã kéo VWAP lên theo. Nhưng so với giá người khác trả thì bạn đắt hơn {pct(c.soN, 2)}, tức là {money(c.soN * c.ngoai * LENH * GAP * 1000)}. TWAP cũng bị lệnh của bạn kéo lên như vậy.</>,
      }[la]}</p>
    </>
  );
}

const PHI = HIEN_NAY['tong-phi-co-phieu-mot-vong'].so;

export default function Bai41() {
  const tk = useMemo(() => nhieuNgay(CACH), []);
  const hom = (k) => cham(HOM_NAY, CACH[k]).soV;
  return (
    <LessonShell id={41}
      intro={
        <div class="prose">
          <p>8 giờ 50 sáng, một quỹ nhờ bạn mua 60.000 <Term k="cophieu">cổ phiếu</Term> trong hôm nay. Giá đang là 20.000 đồng, nên cả lệnh khoảng 1,2 tỷ đồng. Bình thường mỗi ngày mã này khớp 600.000 cổ phiếu, đông nhất vào đầu phiên và cuối phiên.</p>
          <p>Tối nay, quỹ sẽ đánh giá bạn bằng <Term k="vwap">VWAP</Term>, tức là giá trung bình mà cả thị trường đã trả trong ngày. Nếu bạn mua đắt hơn mức đó thì quỹ coi như bạn đặt lệnh chưa tốt.</p>
        </div>
      }
      slip={{
        title: 'Nếu tính trung bình nhiều ngày, cách mua nào có giá tốt nhất so với VWAP?',
        options: [
          { id: 'dau', text: 'Mua hết trong khung giờ đầu tiên, lúc đông người bán nhất' },
          { id: 'deu', text: 'Chia đều cho năm khung giờ, mỗi khung 12.000 cổ phiếu' },
          { id: 'kl', text: 'Chia theo khối lượng, khung giờ nào đông thì mua nhiều' },
          { id: 'cuoi', text: 'Chờ xem giá cả ngày rồi dồn hết vào khung giờ cuối' },
        ],
        say: (g) => ({ dau: 'dồn hết vào khung giờ đầu', deu: 'chia đều cho năm khung giờ', kl: 'chia theo khối lượng', cuoi: 'dồn hết vào khung giờ cuối' })[g],
      }}
      sim={(p) => <ChiaLenh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            dau: `Ngày đầu tiên, cách bạn đoán cho kết quả đẹp nhất trong bốn cách, ${d2(hom('dau'))} so với VWAP, vì hôm đó giá nhích lên. Nhưng tính qua 1.000 ngày thì nó tốn ${pct(tk.dau.tb, 2)}, còn chia theo khối lượng chỉ tốn ${pct(tk.kl.tb, 2)}.`,
            deu: `Chia đều tốn trung bình ${pct(tk.deu.tb, 2)}, chỉ cao hơn một chút so với cách tốt nhất là chia theo khối lượng, tốn ${pct(tk.kl.tb, 2)}.`,
            kl: `Bạn đoán đúng: chia theo khối lượng tốn trung bình ${pct(tk.kl.tb, 2)}, thấp nhất trong bốn cách, dù ngày đầu tiên nó thua cách dồn đầu phiên.`,
            cuoi: `Dồn vào khung giờ cuối tốn trung bình ${pct(tk.cuoi.tb, 2)}, nhiều nhất trong bốn cách. Chờ cả ngày không giúp bạn đoán được giá, chỉ khiến lệnh quá to so với một khung giờ.`,
          }[g]} Khi chia theo khối lượng, khung giờ nào lệnh của bạn cũng chỉ chiếm chừng một phần mười, nên ít đẩy giá nhất.</p>
          <p>Trong VWAP, lần khớp nào nhiều cổ phiếu hơn thì được tính nặng hơn (<Page n="156" />). VWAP cost là giá bạn khớp trừ VWAP, rồi chia cho VWAP: mua 20.500 khi VWAP là 20.000 thì đắt hơn 2,5%. Với lệnh bán thì đổi dấu (<Page n="157" />).</p>
          <p><Term k="twap">TWAP</Term> không tính tới khối lượng, nên hợp với ngày có <Term k="lenhla">outlier trade</Term> (<Page n="157" />). Sách lấy trung bình mọi giá khớp, còn bài này lấy theo khung giờ, lý do ở trang <a href="#/dinh-chinh">Đính chính</a>.</p>
          <p>Đặt lệnh khéo hay vụng chênh nhau rất nhiều tiền: trong ví dụ của sách, hai quỹ cùng lãi 9% khi chưa trừ chi phí, nhưng trừ xong thì quỹ đặt lệnh kém chỉ còn 6,2%, quỹ kia còn tới 8,2% (<Page n="158" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Sách lấy ví dụ một người quay vòng tài khoản hai lần mỗi tháng, tức là 24 round trip một năm. Mỗi round trip tốn 0,5% chi phí thực thi thì cả năm mất 12% (<Page n="159" />). Với mức thuế và phí hiện nay, riêng thuế phí của 24 round trip đã khoảng {pct(24 * PHI, 1)}, chưa kể phần mua đắt hơn VWAP.</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
        </>
      }
    />
  );
}
