import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { GhiBan, useBan } from '../../ban/ban.jsx';
import { money, num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BAN_TOI, congTy, NGAY, phong, PHI, SO_BAN, soLai, thuePhi, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b50.css';

const MOI = { thu: [], vn: 0, gioi: 0, vong: 1, V: 100, cao: 100 };
const tone = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const TEN_VN = { '-0.2': 'giảm 20%', 0: 'đi ngang', 0.3: 'tăng 30%' };
const trieu = (x) => `${signed(x / 1e6, Math.abs(x) < 1e8 ? 1 : 0)} triệu`;
const CAN_THU = 4;

function CotBan({ l, p }) {
  const [ref, w] = useWidth();
  const ds = l.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const lo = Math.min(-60e6, ds[0][0]), hi = Math.max(20e6, ds[ds.length - 1][0]), W = Math.max(w, 240), H = 190, L = 46;
  const y = (v) => 8 + ((hi - v) / (hi - lo)) * (H - 16), b = (W - L) / SO_BAN;
  const buoc = hi - lo > 130e6 ? 50e6 : 20e6, vach = [];
  for (let t = Math.ceil(lo / buoc) * buoc; t <= hi; t += buoc) vach.push(t);
  return (
    <figure class="solo">
      <figcaption>Lãi lỗ cả năm của {SO_BAN} desk, tính bằng triệu đồng, xếp từ lỗ nhiều nhất tới lãi nhiều nhất. Cột trắng là desk của bạn, vạch vàng là hòa vốn.</figcaption>
      <div ref={ref}>
        {w > 0 && <svg width={W} height={H} role="img" aria-label={`${soLai(l)} trên ${SO_BAN} desk có lãi, desk lãi nhiều nhất ${trieu(ds[SO_BAN - 1][0])}, desk lỗ nhiều nhất ${trieu(ds[0][0])}`}>
          {vach.map((t) => <g key={t}><line class="grid" x1={L} x2={W} y1={y(t)} y2={y(t)} /><text class="tick" x={L - 8} y={y(t) + 4} text-anchor="end">{signed(t / 1e6)}</text></g>)}
          {ds.map(([v, i], k) => <rect key={k} class={i === BAN_TOI ? 'b50-toi' : `b50-cot ${v > 0 ? 'b50-lai' : ''}`} x={L + k * b} width={Math.max(1, b - 1)} y={y(Math.max(v, 0) * p)} height={Math.max(1, Math.abs(y(v) - y(0)) * p)} />)}
          <line class="ref" x1={L} x2={W} y1={y(0)} y2={y(0)} />
        </svg>}
      </div>
    </figure>
  );
}

const LOI_PHIEU = {
  khong: 'Bạn đoán tổng đúng bằng 0. Trước khi trừ phí thì đúng là vậy, vì bên này lãi bao nhiêu thì bên kia lỗ bấy nhiêu. Nhưng sau đó desk nào cũng phải trả phí.',
  am: 'Bạn đoán đúng: tổng bị âm, và âm đúng bằng tiền thuế phí cả phòng đã nộp.',
  duong: 'Bạn đoán tổng sẽ dương nhờ VN30 đi lên. Năm đầu tiên này VN30 đi ngang, nên bạn hãy cho nó tăng ở bên dưới rồi xem lại.',
  gioi: 'Bạn đoán còn tùy số desk giỏi. Năm đầu tiên này chưa có desk nào giỏi, bạn thử thêm vào ở bên dưới.',
};
// Người học đã chỉnh đúng thứ mình tin thì nhắc lại dự đoán bằng kết quả vừa thấy.
const loiPhieu = (g, thu) => (g === 'duong' && thu.some((k) => k.startsWith('0.3')) ? 'Bạn đoán tổng sẽ dương nhờ VN30 đi lên. Bạn đã cho VN30 tăng 30% mà tổng vẫn không nhích lên được đồng nào.'
  : g === 'gioi' && thu.some((k) => !k.includes('/0/')) ? 'Bạn đoán còn tùy số desk giỏi. Khi có họ thì người thắng đổi khác, còn tổng thì vẫn vậy.' : LOI_PHIEU[g]);

function PhongVN30({ guess, p, keep }) {
  const l = useMemo(() => phong(p), [p.vn, p.gioi, p.vong]);
  const T = tong(l), da = p.thu.length > 0, con = Math.max(0, CAN_THU - p.thu.length), moc = useTien(da && `${p.vn}/${p.gioi}/${p.vong}`, 900);
  const doi = (them) => { const q = { ...p, ...them }, k = `${q.vn}/${q.gioi}/${q.vong}`; keep({ ...q, thu: q.thu.includes(k) ? q.thu : [...q.thu, k] }); };
  return (
    <div class="board">
      <div class="board-head"><h3>Phòng 1: {SO_BAN} desk giao dịch hợp đồng VN30 với nhau</h3><span>Mô phỏng, {NGAY} phiên</span></div>
      {!da ? <><p class="lead-in">Mỗi khi một desk mua thì có đúng một desk khác bán cho nó. Lúc này chưa có desk nào giỏi hơn desk nào.</p><button type="button" class="btn led solid" onClick={() => doi({})}>Cho cả phòng giao dịch một năm</button></> : <>
        <div class="stats">
          <Stat label={`Tổng lãi lỗ của ${SO_BAN} desk`} value={money(T)} tone={tone(T)} />
          <Stat label="Thuế phí cả phòng đã nộp" value={money(thuePhi(p.vong))} note={`${num(PHI)} đồng mỗi round trip`} />
          <Stat label="Số desk có lãi" value={`${soLai(l)}/${SO_BAN}`} note={`desk lãi nhất ${trieu(Math.max(...l))}`} />
          <Stat label="Desk của bạn" value={trieu(l[BAN_TOI])} tone={tone(l[BAN_TOI])} />
        </div>
        <CotBan l={l} p={moc} />
        <p class="hint">{loiPhieu(guess, p.thu)}</p>
        <div class="chon-nhanh">
          <p><b>Hãy thử làm cho cả phòng cộng lại ra số dương.</b> Bạn được chỉnh ba thứ dưới đây.</p>
          <div class="b50-nut actions">
            <Segments label="VN30 cả năm" value={p.vn} onChange={(vn) => doi({ vn })} options={[{ v: -0.2, ten: 'Giảm 20%' }, { v: 0, ten: 'Đi ngang' }, { v: 0.3, ten: 'Tăng 30%' }]} />
            <Segments label="Số desk giỏi" value={p.gioi} onChange={(gioi) => doi({ gioi })} options={[0, 10, 30]} />
            <Segments label="Round trip mỗi phiên" value={p.vong} onChange={(vong) => doi({ vong })} options={[1, 2, 5]} />
          </div>
        </div>
        {p.thu.length > 1 && <NhatKy label="Các lần đã thử" cot={['VN30', 'Desk giỏi', 'Round trip', 'Desk có lãi', 'Tổng cả phòng']} dong={p.thu.slice(-5).reverse().map((k) => {
          const [vn, gioi, vong] = k.split('/').map(Number), m = phong({ vn, gioi, vong });
          return { id: k, o: [TEN_VN[vn], num(gioi), num(vong), num(soLai(m)), <span class="down">{money(tong(m))}</span>] };
        })} />}
        {!p.chiu && (con > 0 ? <p class="hint">Bạn thử thêm {con} cách nữa rồi hãy kết luận.</p> : <button type="button" class="btn led solid" onClick={() => keep({ ...p, chiu: true })}>Chịu, không cách nào làm tổng dương được</button>)}
        {p.chiu && <p class="verdict"><b>Đúng là không có cách nào.</b> Khi VN30 tăng, bên long lãi đúng bằng phần bên short lỗ. Khi có thêm desk giỏi, tiền chảy từ các desk thường sang họ. Còn giao dịch nhiều hơn thì cả phòng chỉ phải nộp thuế phí nhiều hơn. Vậy mà chỉnh kiểu nào cũng vẫn có desk lãi để khoe.</p>}
      </>}
    </div>
  );
}

function PhongCongTy({ p, keep, unlock, unlocked, read }) {
  const c = congTy(p.V), r = useRef(null);
  const keo = (V) => { const x = congTy(V); keep({ ...p, V, cao: Math.max(p.cao, V), ...(x.H >= 0 ? { hoa: true } : {}) }); };
  const chot = () => { keep({ ...p, xong: true }); unlock(); setTimeout(() => r.current?.focus({ preventScroll: true }), 0); };
  const hang = (id, ten, v, note) => ({ id, ten, v, note, tone: tone(v) });
  return (
    <div class="board b50-dau">
      <div class="board-head"><h3>Phòng 2: bảy người và một công ty</h3><span>Ví dụ của sách, <Page n="197–198" /></span></div>
      <p class="lead-in">Năm người A, B, C, D, E mỗi người góp 20 tỷ đồng để lập công ty. Ba ngày sau, A muốn rút vốn nhanh nên chấp nhận bán phần của mình cho G với giá 18 tỷ. Vài ngày sau nữa, G bán lại cho H với giá 23 tỷ. Công ty chưa làm ra thêm gì nên vẫn đáng giá 100 tỷ.</p>
      <div class="controls"><Slider label="Hai năm sau, công ty đáng giá" min={60} max={200} step={5} value={p.V} fmt={(v) => `${num(v)} tỷ`} onInput={keo} /></div>
      <Bars label="Lãi lỗ từng người, tỷ đồng" max={20} fmt={(v) => <span class="b50-so">{signed(v)} tỷ</span>} rows={[hang('A', 'A', c.A, 'đã bán'), hang('B', 'B, C, D, E', c.giu, 'mỗi người'), hang('G', 'G', c.G, 'đã bán'), hang('H', 'H', c.H, 'đang giữ')]} />
      <div class="stats"><Stat label="Tổng lãi lỗ của bảy người" value={`${signed(c.tong)} tỷ`} tone={tone(c.tong)} /><Stat label="Giá trị công ty tăng thêm" value={`${signed(c.tong)} tỷ`} note="so với 100 tỷ góp ban đầu" /></div>
      <ul class="b50-viec">
        <li><span aria-hidden="true">{p.hoa ? '✓' : '1'}</span><span>{p.hoa ? 'H hòa vốn khi công ty đáng giá 115 tỷ, vì một phần năm của 115 tỷ là 23 tỷ.' : 'Kéo thanh trên cho tới khi H hết lỗ.'}</span></li>
        {p.hoa && <li><span aria-hidden="true">{p.xong ? '✕' : '2'}</span><span>{p.xong ? 'Công ty lớn tới đâu thì A cũng vẫn lỗ 2 tỷ.' : 'Kéo tiếp xem có cứu được A không.'}</span></li>}
      </ul>
      {p.hoa && !p.xong && (p.cao >= 150 ? <button type="button" class="btn led solid" onClick={chot}>Chịu, không cứu được A</button> : <p class="hint">Cho công ty lớn hơn nữa đi. Kéo tới ít nhất 150 tỷ xem A có khá hơn không.</p>)}
      {p.xong && <div class="verdict" tabIndex={-1} ref={r}>
        <p><b>Ở phòng này tổng có thể dương, vì chính công ty làm ra thêm giá trị.</b> Công ty tăng thêm bao nhiêu thì cả nhóm cộng lại lãi đúng bấy nhiêu. Nhưng A đã nhận 18 tỷ rồi rút ra từ sớm, nên không được hưởng phần tăng thêm đó.</p>
        <p class="hint">Nếu bạn kéo về lại 100 tỷ thì phòng 2 giống phòng 1 lúc chưa trừ phí: G lãi 5 tỷ, còn A và H cùng chịu khoản lỗ 5 tỷ đó.</p>
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
      </div>}
    </div>
  );
}

function HaiPhong({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play };
  return (
    <>
      <div class="lead"><h2>Thử hai phòng khác nhau</h2><p>Ở mỗi phòng, việc của bạn là tìm cách làm cho lãi lỗ của mọi người cộng lại ra số dương.</p></div>
      <PhongVN30 {...{ guess, p, keep }} />
      {p.chiu && <PhongCongTy {...{ p, keep, unlock, unlocked, read }} />}
      <p class="fine">{p.chiu && <>Phòng 2 không tính thuế phí, giống như trong sách. Sách ghi có 6 nhà đầu tư (<Page n="198–199" />) nhưng đếm trong bảng thì có 7, xem <a href="#/dinh-chinh">Đính chính</a>. </>}Lãi lỗ ở phòng 1 là mô phỏng: trong mỗi round trip giá lên xuống khoảng 8 điểm, thuế phí lấy theo mức cuối năm 2026, và desk giỏi đoán đúng hướng 57% số lần khi gặp desk thường. Tiền <Term k="truotgia">slippage</Term> bạn mất sẽ vào túi người ở phía bên kia, nên nó vẫn nằm trong phòng. Chỉ có thuế phí là đi hẳn ra ngoài.</p>
    </>
  );
}

function CauHoiCu() {
  const { desk } = useBan();
  return (
    <GhiBan k="aiTra">
      <p>{desk.aiTra ? 'Bạn đã trả lời câu này ở bài 25. Hãy đọc lại, và đổi nếu giờ bạn nghĩ khác.' : 'Đây là câu hỏi từ bài 25, giờ là lúc trả lời.'} Desk của bạn giao dịch hợp đồng tính theo điểm, tức là đang ngồi ở phòng 1, nên “vì thị trường đi lên” chưa phải là câu trả lời.</p>
    </GhiBan>
  );
}

const SAY = { khong: 'đúng bằng 0', am: 'âm đúng bằng tiền thuế phí', duong: 'dương nhờ VN30 đi lên', gioi: 'tùy số desk giỏi' };
export default function Bai50() {
  return (
    <LessonShell id={50}
      intro={
        <div class="prose">
          <p>Một phòng giao dịch có 100 desk. Mỗi desk giao dịch một <Term k="hopdongtuonglai">hợp đồng</Term> VN30, buổi sáng mở <Term k="vithe">vị thế</Term>, buổi chiều đóng, và chỉ mua bán với các desk khác trong phòng. Cuối năm, có một desk khoe lãi hơn 16 triệu đồng.</p>
          <p>Bạn có 100 triệu và đang định xin một chỗ ở đó. Trước khi nộp tiền, bạn hỏi kế toán xem cộng lãi lỗ của cả 100 desk lại thì được bao nhiêu.</p>
        </div>
      }
      slip={{
        title: 'Cộng lãi lỗ cả năm của 100 desk thì ra bao nhiêu?',
        options: [
          { id: 'khong', text: 'Đúng bằng 0, vì người này lãi thì người kia lỗ' },
          { id: 'gioi', text: 'Còn tùy trong phòng có bao nhiêu desk giỏi' },
          { id: 'duong', text: 'Dương, miễn là năm đó VN30 đi lên' },
          { id: 'am', text: 'Âm, và âm đúng bằng tiền thuế phí' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <HaiPhong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            khong: 'Bạn đoán bằng 0, và trước khi trừ phí thì đúng là vậy.', am: 'Bạn đoán đúng.',
            duong: 'VN30 tăng 30% cũng không giúp được gì, vì bên long lãi bao nhiêu thì bên short lỗ bấy nhiêu.', gioi: 'Desk giỏi chỉ lấy tiền của desk thường chứ không làm ra thêm tiền.',
          }[g]} Năm đầu tiên cả phòng mất {money(thuePhi(1))}, đúng bằng tiền thuế phí. Sách gọi giao dịch VN30F là <Term k="tongbang0">zero-sum game</Term> khi chưa tính thuế phí, còn tính vào thì tổng bị âm (<Page n="199" />).</p>
          <p>Mua cổ phiếu rồi bán lại sau vài ngày cũng vậy (<Page n="199" />). Nhưng nếu giữ hai năm và công ty lớn từ 100 lên 150 tỷ, cả nhóm sẽ có thêm 50 tỷ (<Page n="198–199" />). Sách viết là “tất cả cùng thắng” (<Page n="199" />), nhưng trong bảng của sách thì A vẫn lỗ 2 tỷ, xem <a href="#/dinh-chinh">Đính chính</a>.</p>
          <p>Bạn ngồi ở phòng nào là do chiến lược, không phải do có dùng thuật toán hay không (<Page n="199–200" />). <Term k="luotsong">Scalping</Term> và giao dịch trong ngày thuộc phòng 1, nên nếu không có <Term k="alpha">alpha</Term> rõ ràng thì về lâu dài sẽ lỗ (<Page n="199" />). Đầu tư dài hạn, execution algorithm và <Term k="taolap">market making</Term> thì không thuộc phòng này. <Term k="chenhlechgia">Arbitrage</Term> và <Term k="trunglap">market-neutral</Term> giúp giá về gần giá trị thật hơn, nên bên thắng và bên thua bớt chênh nhau (<Page n="200" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<><CauHoiCu /><HienNay k="tong-phi-phai-sinh-mot-vong" /></>}
    />
  );
}
