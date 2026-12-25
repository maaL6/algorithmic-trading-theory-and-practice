import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { num, pct, signed } from '../../core/format.js';
import { CACH, DAO_DONG, MUON, NGAY, PD, PHAN, PHI, SO_NGAY, haoPhi, nhieuNgay, thuPham } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b42.css';

const trieu = (x, d = 1) => `${num(x / 1e6, Math.abs(x / 1e6 - Math.round(x / 1e6)) < 0.05 ? 0 : d)} triệu`;
const doi = (x) => (Math.abs(x) < 1 ? '0' : `${signed(x / 1e6, 1)} triệu`);
const TEN = { ngay: 'Mua ngay', cho: 'Đặt chờ ở 60.000', thieu: 'Chờ 5 phút, không đuổi giá', du: 'Chờ 5 phút, mua đủ' };
const TP = { delay: 'Delay cost', trading: 'Transaction cost', opportunity: 'Opportunity cost', fee: 'Phí và thuế' };
const KHOA = { delay: 'hpcham', trading: 'hpgd', opportunity: 'hpcohoi' };
const CAN = 4;

function NhatKyLenh({ r, n, cach }) {
  const dong = [{ id: 'qd', o: ['9:15', { ngay: 'Quyết định, gửi lệnh ngay', cho: 'Quyết định, đặt limit order' }[cach] ?? 'Quyết định mua', num(MUON), num(PD)] }];
  if (r.arrive !== PD || cach === 'thieu' || cach === 'du') dong.push({ id: 'gui', o: ['9:20', 'Gửi lệnh', num(MUON), num(r.arrive)] });
  r.fills.forEach((f, i) => dong.push({ id: `k${i}`, o: ['', cach === 'cho' ? 'Khớp khi giá xuống dưới 60.000' : `Khớp lần ${i + 1}`, num(f.qty), num(f.price)] }));
  if (r.kl < MUON) dong.push({ id: 'hut', tone: 'mo', o: ['', 'Không mua được', num(MUON - r.kl), ''] });
  dong.push({ id: 'cuoi', tone: 'tc', o: ['14:45', 'Giá cuối phiên', '', num(n.cuoi)] });
  return <NhatKy label="Log lệnh" cot={['Giờ', 'Việc', 'Cổ phiếu', 'Giá']} dong={dong} />;
}

const cach2 = (k, r, n) => ({
  delay: r.kl ? `${num(r.kl)} × (${num(r.arrive)} − ${num(PD)})` : 'chưa mua được cổ phiếu nào',
  trading: r.kl ? `${num(r.tien)} − ${num(r.kl)} × ${num(r.arrive)}` : 'chưa mua được cổ phiếu nào',
  opportunity: `(${num(MUON)} − ${num(r.kl)}) × (${num(n.cuoi)} − ${num(PD)})`,
  fee: `${num(r.kl)} × ${num(PHI)}`,
})[k];
const MAX = 8e6;
function BonThuPham({ r, n }) {
  return (
    <ul class="b42-tp" aria-label="Bốn khoản của implementation shortfall">
      {PHAN.map((k) => {
        const v = r[k], w = `${(Math.min(MAX, Math.abs(v)) / MAX) * 100}%`;
        return (
          <li key={k}>
            <span class="b42-ten">{KHOA[k] ? <Term k={KHOA[k]}>{TP[k]}</Term> : TP[k]}<small>{cach2(k, r, n)}</small></span>
            <span class="b42-thanh" aria-hidden="true"><i class={v < 0 ? 'up' : 'down'} style={{ width: w }} /></span>
            <b class={v > 0 ? 'down' : v < 0 ? 'up' : ''}>{doi(v)}</b>
          </li>
        );
      })}
    </ul>
  );
}

function MuaVIC({ guess, play, keep, unlock, unlocked, read }) {
  const p = { cach: guess, ngay: 'len', xem: [], xemTh: [], ...play };
  const n = NGAY[p.ngay], r = haoPhi(p.cach, n), kq = useRef(null), sau = useRef(null);
  const nho = `${p.cach}-${p.ngay}`, xem = p.xem.includes(nho) ? p.xem : [...p.xem, nho];
  const nghi = (k) => { keep({ nghi: k, cach: guess, ngay: 'len', xem }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const sang = (o) => { const m = { ...p, ...o }, k = `${m.cach}-${m.ngay}`; keep({ ...o, xem: [...new Set([...xem, k])] }); };
  const du = p.xem.length >= CAN && p.xem.some((k) => k.endsWith('xuong'));
  const chay = (th) => {
    const x = [...new Set([...p.xemTh, th])]; keep({ th, xemTh: x });
    if (x.includes('khong') && x.includes('chay')) unlock();
    if (!p.th) setTimeout(() => sau.current?.focus({ preventScroll: true }), 0);
  };
  const to = thuPham(r);

  return (
    <>
      <div class="lead">
        <h2>Tiền đi đâu mất?</h2>
        <p>Lệnh chạy theo cách bạn đã đoán, và hôm đó giá lên. Về lý thuyết, mua 10.000 <Term k="cophieu">cổ phiếu</Term> ở giá 60.000 mà cuối phiên giá lên 60.800 thì lãi 8 triệu đồng. Nhưng số lãi thật trong tài khoản lại ít hơn.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{TEN[p.cach]}</h3><span>{p.ngay === 'len' ? (p.cach === 'thieu' ? 'Đúng ví dụ VIC của sách' : 'Giá theo ví dụ VIC của sách, phần khớp lệnh là mô phỏng') : 'Ngày giá xuống, mô phỏng'}</span></div>
        {p.nghi && (
          <div class="controls b42-chon">
            <Segments label="Cách đặt lệnh" value={p.cach} onChange={(cach) => sang({ cach })} options={CACH.map((v) => ({ v, ten: TEN[v] }))} />
            <Segments label="Hôm đó giá" value={p.ngay} onChange={(ngay) => sang({ ngay })} options={[{ v: 'len', ten: 'Lên 800 đồng' }, { v: 'xuong', ten: 'Xuống 800 đồng' }]} />
          </div>
        )}
        <NhatKyLenh r={r} n={n} cach={p.cach} />
        {p.ngay === 'len' && <p class="hint">Trong bảng của sách, dòng cuối ghi là “Đóng vị thế”, nhưng ở đây chưa ai bán gì cả. Đó chỉ là giá cuối phiên (<a href="#/dinh-chinh">Đính chính</a>).</p>}
        {!p.nghi ? (
          <div class="chon-nhanh">
            <p><b><Term k="laigiay">Paper profit</Term> là {trieu(r.giay)}, còn tài khoản {r.that === 0 ? 'không lãi đồng nào' : `chỉ lãi ${trieu(r.that)}`}.</b> Theo bạn, khoản nào lấy đi nhiều tiền nhất?</p>
            <div class="actions">
              <button type="button" class="btn led" onClick={() => nghi('delay')}>Giá đã chạy trước khi kịp gửi lệnh</button>
              <button type="button" class="btn led" onClick={() => nghi('trading')}>Lệnh khớp ở những mức giá cao dần</button>
              <button type="button" class="btn led" onClick={() => nghi('opportunity')}>Số cổ phiếu không mua được</button>
              <button type="button" class="btn led" onClick={() => nghi('fee')}>Phí và thuế</button>
            </div>
          </div>
        ) : (
          <>
            <div class="stats b42-ba" tabIndex={-1} ref={kq}>
              <Stat label={<Term k="laigiay">Paper profit</Term>} value={doi(r.giay)} tone={r.giay > 0 ? 'up' : 'down'} note="mua đủ, đúng giá 60.000, không mất phí" />
              <Stat label="Lãi thật" value={doi(r.that)} tone={r.that > 0 ? 'up' : r.that < 0 ? 'down' : ''} note={`${num(r.kl)} cổ phiếu, đã trừ phí`} />
              <Stat label={<Term k="haophi">Implementation shortfall</Term>} value={doi(r.total)} tone={r.total > 0 ? 'down' : 'up'} note="paper profit trừ lãi thật" />
            </div>
            <BonThuPham r={r} n={n} />
            <p class="verdict" aria-live="polite">
              {nho === `${guess}-len` && <><b>{p.nghi === to ? `Bạn đoán đúng: khoản lớn nhất là ${TP[to].toLowerCase()}.` : `Bạn đoán là ${TP[p.nghi].toLowerCase()}, nhưng khoản lớn nhất là ${TP[to].toLowerCase()}.`}</b> </>}
              <LoiBan cach={p.cach} ngay={p.ngay} r={r} />
            </p>
            {!du && <p class="hint">Bạn hãy đổi cách đặt lệnh, và đổi cả hướng giá. Xem đủ {CAN} tình huống, trong đó có ít nhất một ngày giá xuống, là bạn chạy tiếp được nhiều ngày. Hiện đã xem {p.xem.length}.</p>}
            {du && !p.th && <button type="button" class="btn led solid" onClick={() => chay('khong')}>Chạy cả bốn cách trong {num(SO_NGAY)} ngày</button>}
          </>
        )}
      </div>
      {p.th && (
        <div class="board b42-ke">
          <div class="board-head"><h3 tabIndex={-1} ref={sau}>Implementation shortfall qua {num(SO_NGAY)} ngày</h3><span>Mô phỏng</span></div>
          <div class="controls"><Segments label="Sau khi thuật toán báo mua, giá thường đi thế nào?" value={p.th} onChange={chay} options={[{ v: 'khong', ten: 'Ngẫu nhiên' }, { v: 'nhich', ten: 'Nhích dần' }, { v: 'chay', ten: 'Vọt lên ngay' }]} /></div>
          <BangNgay th={p.th} guess={guess} />
          {unlocked ? <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button> : <p class="hint">Bạn xem thêm trường hợp “Vọt lên ngay” để mở phần giải thích.</p>}
        </div>
      )}
      {!p.th && <p class="fine">Trong ngày giá lên, giá lúc 9 giờ 15, 9 giờ 20, giá đóng cửa và khối lượng của bốn lần khớp đầu lấy từ ví dụ của sách (<Page n="162" />). Sách mua lúc 9 giờ 20, nên nếu bạn mua lúc 9 giờ 15 thì lần khớp nào cũng rẻ hơn trong bảng của sách 100 đồng. Hai mức giá cao nhất và cả ngày giá xuống là giả định thêm của bài học.</p>}
    </>
  );
}

function LoiBan({ cach, ngay, r }) {
  if (ngay === 'len') return {
    ngay: <>Vì không chờ nên bạn không mất gì cho delay cost. Nhưng muốn có đủ 10.000 cổ phiếu ngay thì phải mua qua sáu mức giá cao dần.</>,
    cho: <>Giá lên luôn, không quay lại dưới 60.000, nên limit order không khớp được cổ phiếu nào. Bạn không tốn đồng phí nào, nhưng cũng không được đồng nào trong 8 triệu tiền lãi.</>,
    thieu: <>Transaction cost, opportunity cost và phí gần bằng nhau, còn delay cost chỉ bằng một nửa. Cộng lại là {trieu(r.total)}, đúng con số của sách. Bạn không trả quá 60.500 nên giá khớp vẫn vừa phải, đổi lại thì thiếu 2.000 cổ phiếu.</>,
    du: <>Chỉ năm phút chờ mà cả 10.000 cổ phiếu đắt thêm 100 đồng, rồi bạn vẫn phải mua qua sáu mức giá như khi mua ngay.</>,
  }[cach];
  return {
    ngay: <>Implementation shortfall y hệt hôm giá lên. Mua ngay thì lúc nào cũng tốn chừng đó, dù sau đó giá đi đâu.</>,
    cho: <>Giá xuống dưới 60.000 nên limit order khớp đủ và đúng giá. Implementation shortfall thấp, nhưng vì mua đủ 10.000 cổ phiếu đúng hôm giá xuống nên tài khoản lỗ {trieu(-r.that)}.</>,
    thieu: <>Có hai khoản âm: gửi lệnh chậm nên mua được rẻ hơn, mua thiếu nên đỡ lỗ. Cùng một cách đặt lệnh, hôm giá lên tốn 5,7 triệu, còn hôm nay chỉ tốn {trieu(r.total)}.</>,
    du: <>Lần này chậm 5 phút lại giúp bạn lợi {trieu(-r.delay)}. Còn phần phải mua qua sáu mức giá thì vẫn tốn bằng hôm giá lên.</>,
  }[cach];
}

const HI = 22e6, vt = (x) => `${Math.max(0, Math.min(100, (x / HI) * 100))}%`;
function BangNgay({ th, guess }) {
  const tk = useMemo(() => nhieuNgay(th), [th]);
  return (
    <>
      <p class="hint">Dải xám là khoảng kết quả của 9 trên 10 ngày, chấm trắng là trung bình, tính bằng triệu đồng. Càng lệch sang phải thì càng tốn. Bài này giả định mỗi ngày giá dao động chừng {num(DAO_DONG)} đồng, và <Term k="lenhlo">limit order</Term> khớp đủ khi giá xuống dưới 60.000.</p>
      <ul class="b42-dai">
        {CACH.map((k) => { const x = tk[k]; return (
          <li key={k}>
            <span>{TEN[k]}{k === guess && <small>bạn đoán</small>}</span>
            <span class="b42-ray" role="img" aria-label={`${TEN[k]}: trung bình ${trieu(x.tb)}, 9 trên 10 ngày nằm giữa ${trieu(x.thap)} và ${trieu(x.cao)}`}><i style={{ left: vt(x.thap), width: `max(3px, calc(${vt(x.cao)} - ${vt(x.thap)}))` }} /><b style={{ left: vt(x.tb) }} /></span>
            <span class="b42-so"><b>{num(x.tb / 1e6, 1)}</b><small>{x.cao - x.thap < 1 ? 'ngày nào cũng vậy' : `${num(x.thap / 1e6, 1)} tới ${num(x.cao / 1e6, 1)}`}</small></span>
          </li>
        ); })}
      </ul>
      <p class="verdict" aria-live="polite">{{
        khong: <>Nếu tín hiệu không báo trước được gì thì đặt chờ là rẻ nhất: {pct(tk.khop)} số ngày giá có lúc xuống dưới 60.000, và bạn không phải mua ở các mức giá cao hơn. Nhưng tín hiệu như vậy thì cũng chẳng đáng để bạn đặt lệnh theo.</>,
        nhich: <>Nếu giá nhích thêm 600 đồng tới cuối ngày thì đặt chờ vẫn rẻ hơn, nhưng bấp bênh, vì ngày nào không khớp là bạn lỡ cả đợt tăng. Mua ngay chỉ tốn hơn khoảng {trieu(tk.ngay.tb - tk.cho.tb)}, mà ngày nào cũng như ngày nào.</>,
        chay: <>Nếu giá lên 500 đồng ngay trong năm phút đầu thì mua ngay là rẻ nhất. Chờ năm phút rồi mua đủ tốn gấp đôi, còn đặt chờ ở 60.000 chỉ khớp được {pct(tk.khop)} số ngày. Những ngày bị lỡ lại đúng là những ngày giá lên mạnh, trung bình {num(tk.lo)} đồng tới cuối phiên.</>,
      }[th]}</p>
    </>
  );
}

const PHI_MUA = HIEN_NAY['phi-moi-gioi-co-phieu'].so;

export default function Bai42() {
  const s = haoPhi('thieu', NGAY.len), moi = s.tien * PHI_MUA;
  return (
    <LessonShell id={42}
      intro={
        <div class="prose">
          <p>9 giờ 15, thuật toán trong bài này báo bạn mua 10.000 cổ phiếu VIC. Theo ví dụ của sách, giá lúc đó là 60.000 đồng, nên cả lệnh khoảng 600 triệu đồng. Phí và thuế là 200 đồng cho mỗi cổ phiếu mua được.</p>
          <p>Trong <Term k="solenh">order book</Term>, bên bán đang chào từng mức giá: 3.000 cổ phiếu ở 60.100, 2.000 cổ phiếu ở 60.200, rồi cứ thế cao dần. Bạn chưa biết cuối ngày giá sẽ ở đâu.</p>
        </div>
      }
      slip={{
        title: 'Cách đặt lệnh nào tốn ít nhất so với mức giá 60.000 bạn đang thấy?',
        options: [
          { id: 'ngay', text: 'Mua ngay lúc 9 giờ 15, giá nào cũng lấy cho đủ' },
          { id: 'cho', text: 'Đặt limit order đúng 60.000, không trả thêm đồng nào' },
          { id: 'thieu', text: 'Xem thêm 5 phút rồi mua, giá lên cao quá thì bỏ phần còn lại' },
          { id: 'du', text: 'Xem thêm 5 phút rồi mua, giá nào cũng lấy cho đủ' },
        ],
        say: (g) => ({ ngay: 'mua ngay cho đủ', cho: 'đặt limit order đúng 60.000', thieu: 'chờ 5 phút, không đuổi giá', du: 'chờ 5 phút, mua cho đủ' })[g],
      }}
      sim={(p) => <MuaVIC {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            ngay: 'Hôm giá lên, mua ngay tốn 4,8 triệu, ít nhất trong bốn cách. Nhưng hôm giá xuống thì nó lại tốn nhiều nhất.',
            cho: 'Đặt chờ trông như không tốn gì, nhưng hôm giá lên nó tốn 8 triệu, nhiều nhất trong bốn cách.',
            thieu: 'Hôm giá lên, cách bạn đoán tốn 5,7 triệu, đúng như ví dụ của sách. Hôm giá xuống nó chỉ tốn 0,9 triệu.',
            du: 'Hôm giá lên, chờ rồi mua cho đủ tốn 5,8 triệu, nhiều hơn mua ngay 1 triệu.',
          }[g]} Không có cách nào rẻ nhất trong mọi ngày. Sau tín hiệu mua, giá lên càng nhanh thì chờ càng tốn.</p>
          <p><Term k="haophi">Implementation shortfall</Term> là paper profit trừ đi lãi thật (<Page n="160" />). Trong ví dụ của sách, 5,7 triệu gồm 0,8 triệu delay cost, 1,7 triệu transaction cost, 1,6 triệu opportunity cost, 1,6 triệu phí và thuế (<Page n="163" />). Tách ra như vậy vì mỗi khoản có cách sửa riêng.</p>
          <p>Muốn giảm delay cost, bạn rút ngắn thời gian từ lúc quyết định tới lúc gửi lệnh, và hệ thống tự động có thể rút xuống dưới 60 mili giây. Lệnh lớn mà <Term k="thanhkhoan">thanh khoản</Term> thấp thì chia nhỏ theo <Term k="vwap">VWAP</Term> hoặc <Term k="twap">TWAP</Term> để giảm transaction cost (<Page n="163" />).</p>
          <p>Implementation shortfall cũng có khi âm, như lúc bạn gửi lệnh chậm mà giá lại xuống (<Page n="163" />). Một ngày âm là gặp may. Phải gom nhiều lệnh rồi cộng riêng từng khoản, bạn mới biết nên sửa chỗ nào.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Nếu tính lại ví dụ của sách theo mức phí hiện nay thì phí mua là {pct(PHI_MUA, 2)} và người mua không phải nộp thuế. Khoản phí chỉ còn {trieu(moi, 2)} thay vì {trieu(s.fee)}, nên implementation shortfall còn {trieu(s.total - s.fee + moi)}. Ba khoản kia không đổi.</p>
          <HienNay k="phi-moi-gioi-co-phieu" />
          <HienNay k="thue-ban-co-phieu" />
        </>
      }
    />
  );
}
