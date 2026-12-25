import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { HAN, KHOI, LUOT, P, SO_PHIEN, chayPhien, ghep, namPhien, xacSuatLech } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b53.css';

const DOAN = { khong: 'hầu như không phiên nào', muoi: 'khoảng 10 phiên', bon: 'khoảng 40 phiên', tam: 'gần 80 phiên' };
const thua = (n) => (n === 0 ? 'về 0, đúng như phần mềm nghĩ' : n > 0 ? `đang long ${n} hợp đồng` : `đang short ${-n} hợp đồng`);

function MotPhien({ i }) {
  const chay = useTien(i, 900);
  const x = useMemo(() => chayPhien(i), [i]);
  return (
    <>
      <figure>
        <figcaption>Số hợp đồng thật trong tài khoản sau mỗi <Term k="vonggiaodich">round trip</Term>. Vạch vàng là con số phần mềm tin là đúng, lúc nào cũng bằng 0.</figcaption>
        <LineChart height={210} den={chay === 1 ? undefined : chay * LUOT} label={`Phiên ${i + 1}: sau ${LUOT} round trip, tài khoản còn ${signed(x.cuoi)} hợp đồng.`}
          series={[{ id: 'that', name: 'tài khoản thật', tone: 'white', points: [[0, 0], ...x.sau.map((v, k) => [k + 1, v])] }]}
          tipX={(v) => <em>Sau {num(v)} round trip</em>} refs={[0]}
          x={{ min: 0, max: LUOT, ticks: [0, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Số round trip' }}
          y={{ min: -5, max: 5, ticks: [-4, -2, 0, 2, 4], fmt: (v) => signed(v), tip: (v) => signed(v) }} />
      </figure>
      <div class="stats b53-ba">
        <Stat label="Phần mềm báo" value="0" note="đã đóng hết vị thế" />
        <Stat label="Tài khoản thật" value={signed(x.cuoi)} note={thua(x.cuoi)} />
        <Stat label="Lệnh không khớp" value={num(x.hutMua + x.hutBan)} note={`${x.hutMua} lệnh mua, ${x.hutBan} lệnh bán`} />
      </div>
    </>
  );
}

function TramPhien({ p, cach, tien }) {
  const k = useMemo(() => namPhien(p / 100, cach), [p, cach]);
  const lo = Math.max(3, k.max);
  const rows = Array.from({ length: 2 * lo + 1 }, (_, i) => lo - i).map((v) => ({ id: v, ten: signed(v), v: k.dem[v] ?? 0, tone: v === 0 ? 'tc' : 'white' }));
  return (
    <figure>
      <figcaption>Cuối phiên tài khoản còn giữ mấy hợp đồng, đếm trên {SO_PHIEN} phiên. Dòng vàng là những phiên tài khoản khớp với phần mềm.</figcaption>
      <Bars label="Số phiên theo số hợp đồng còn lại cuối phiên" rows={rows} tien={tien} max={Math.max(40, k.dem[0] ?? 0)} fmt={(v) => `${num(v)} phiên`} />
    </figure>
  );
}

const TEN_CONG_CU = { s: 'Phần mềm có sẵn', p: 'Python' };
const demLech = (cach) => namPhien(P, cach).lech;

function KetGhep({ ma }) {
  const r = ghep(ma), lech = demLech(r.cach);
  return (
    <>
      <div class="stats b53-ba">
        <Stat label="Thời gian dựng" value={r.tuan ? `${r.tuan} tuần` : 'vài giờ'} note={r.kip ? `kịp hạn ${HAN} tuần` : `trễ hạn ${r.tuan - HAN} tuần`} />
        <Stat label="Phiên bị lệch" value={`${lech} trên ${SO_PHIEN}`} note={r.khop ? 'đọc tài khoản trước mỗi lệnh' : 'cứ 10 lệnh thì hụt 1'} />
        <Stat label="Thử được ý tưởng đầu tiên" value={ma[1] === 's' ? 'chiều nay' : 'sau 3 tuần'} note={r.haiBan ? 'có hai bản công thức phải đối chiếu' : 'chỉ có một bản công thức'} />
      </div>
      <p class="verdict" aria-live="polite">
        {!r.khop && r.kip && <><b>Kịp hạn nhưng tài khoản vẫn lệch.</b> Module gửi lệnh vẫn gửi xong là coi như đã khớp, nên lỗi ở trên còn nguyên. {ma !== 'ssss' && 'Dù bạn viết lại cả ba module kia thì cũng không sửa được lỗi này.'}</>}
        {r.khop && !r.kip && <><b>Tài khoản đúng nhưng trễ hạn.</b> {ma === 'pppp' ? 'Tự viết hết thì bạn kiểm soát được hết, nhưng riêng module backtest đã mất 3 tuần, trong khi phần mềm có sẵn làm việc đó trong một buổi chiều.' : 'Bạn vừa tự viết module backtest, vừa phải đối chiếu hai bản công thức với nhau, nên trễ mất một tuần.'}</>}
        {r.dat && <><b>Kịp hạn và tài khoản khớp.</b> {ma === 'sssp' ? 'Bạn chỉ tự viết đúng module đụng tới tiền.' : `Module đụng tới tiền là do bạn viết.${r.haiBan ? ' Đổi lại, bạn mất thêm một tuần để đối chiếu hai bản công thức, vì cùng một ngày thì cả hai phải cho ra cùng một tín hiệu.' : ''}`}</>}
      </p>
    </>
  );
}

function XuongGhep({ play, keep, unlock, unlocked, read }) {
  const ma = play.ghep ?? '----', nop = play.nop ?? [], cuoi = nop[nop.length - 1];
  const kq = useRef(null);
  const dat = (i, v) => keep({ ghep: ma.slice(0, i) + v + ma.slice(i + 1) });
  const thu = () => { keep({ nop: [...nop.filter((x) => x !== ma), ma] }); if (ghep(ma).dat) unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>Sáu tuần, bốn module</h3><span>Số tuần là giả định của bài</span></div>
      <p class="lead-in">Bạn có {HAN} tuần để dựng một hệ thống tự chạy mà không làm lệch tài khoản. Với từng module, bạn dùng phần mềm có sẵn hay tự viết bằng Python?</p>
      <ul class="b53-khoi">
        {KHOI.map((k, i) => (
          <li key={k.id}>
            <Segments label={k.ten} value={ma[i]} onChange={(v) => dat(i, v)} options={['s', 'p'].map((v) => ({ v, ten: TEN_CONG_CU[v] }))} />
            <p class="hint">{ma[i] === '-' ? 'Bạn chưa chọn.' : ma[i] === 's' ? `${k.san}.` : `${k.py}, mất ${k.tuan} tuần.`}</p>
          </li>
        ))}
      </ul>
      {ma !== cuoi && <button type="button" class="btn led solid" disabled={ma.includes('-')} onClick={thu}>{ma.includes('-') ? `Còn ${[...ma].filter((c) => c === '-').length} module chưa chọn` : `Ghép lại và chạy ${SO_PHIEN} phiên`}</button>}
      <div tabIndex={-1} ref={kq} class="b53-kq">{cuoi && ma === cuoi && <KetGhep ma={cuoi} />}</div>
      {cuoi && !unlocked && <p class="hint">Bạn đổi module nào cũng được, miễn là vừa kịp hạn vừa không lệch tài khoản.</p>}
      {unlocked && <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>}
    </div>
  );
}

function PhanMemMu({ guess, play: luu, keep, unlock, unlocked, read }) {
  const play = { phien: 0, tram: false, p: 90, cach: 'tin', ...luu };
  const { phien, tram, p, cach } = play;
  const kq = useRef(null);
  const k = useMemo(() => namPhien(p / 100, cach), [p, cach]);
  const goc = useMemo(() => namPhien(P, 'tin'), []), moc = useTien(`${tram}/${cach}`, 900);
  const chay = () => { keep({ tram: true }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead">
        <h2>Cho bản AmiBroker chạy</h2>
        <p>Mỗi khi có tín hiệu, phần mềm gửi lệnh 1 hợp đồng rồi tự ghi là đã xong. Lệnh nào không khớp thì cũng không có ai báo lại cho nó.</p>
      </div>
      <div class="board">
        {!tram ? (
          <>
            <div class="board-head"><h3>Phiên {phien + 1}</h3><span>Mô phỏng, cứ 10 lệnh hụt 1</span></div>
            <MotPhien i={phien} />
            <div class="actions">
              <button type="button" class="btn led solid" onClick={chay}>Chạy đủ {SO_PHIEN} phiên</button>
              <button type="button" class="btn led" onClick={() => keep({ phien: phien + 1 })} disabled={phien >= 98}>Xem phiên {phien + 2}</button>
            </div>
          </>
        ) : (
          <>
            <div class="board-head"><h3 tabIndex={-1} ref={kq}>{SO_PHIEN} phiên, {k.lech} phiên bị lệch</h3><span>Mô phỏng</span></div>
            <p class="verdict"><b>Bạn đoán {DOAN[guess]}. Với fill rate {pct(P)}, có {goc.lech} trên {SO_PHIEN} phiên bị lệch.</b> Tính chính xác bằng xác suất thì tỷ lệ là {pct(xacSuatLech(P))}. Lệnh mua hụt và lệnh bán hụt có bù nhau, nhưng chỉ khi lấy trung bình nhiều phiên. Còn xét từng phiên thì chỉ khoảng một phần năm số phiên là bù vừa khít.</p>
            <div class="controls b53-chinh">
              <Segments label="Trước mỗi lệnh, phần mềm" value={cach} onChange={(v) => keep({ cach: v, ...(v === 'doc' ? { thuDoc: true } : {}) })} options={[{ v: 'tin', ten: 'Tin là đã khớp' }, { v: 'doc', ten: 'Đọc tài khoản' }]} />
              <Slider label="Fill rate" min={80} max={100} value={p} fmt={(v) => `${v}%`} onInput={(v) => keep({ p: v })} />
            </div>
            <TramPhien p={p} cach={cach} tien={moc} />
            <p class="hint" aria-live="polite">
              {cach === 'doc' ? <>Trước mỗi lệnh, phần mềm hỏi xem tài khoản đang giữ mấy hợp đồng rồi chỉ gửi phần còn thiếu. Cuối phiên, nó gửi tiếp cho tới khi tài khoản về 0.{p < 100 && ` Vẫn có ${100 - p}% số lệnh không khớp, nhưng chỗ hụt không còn cộng dồn nữa.`}</>
                : k.lech ? <>Giả sử sáng nào cũng có người đưa tài khoản về 0 trước khi bật phần mềm, thì sau {SO_PHIEN} đêm vẫn có tổng cộng {num(k.qua)} hợp đồng bị giữ qua đêm ngoài ý muốn. Nếu sáng hôm sau giá mở cửa lệch 10 điểm, mỗi hợp đồng đó lãi hoặc lỗ 1 triệu đồng, dù bạn không hề quyết định giữ nó.{p >= 95 && p < 100 ? ' Khớp lệnh tốt hơn chỉ làm lỗi này nhẹ đi.' : ''}</>
                  : <>Chỉ khi mọi lệnh đều khớp thì con số của phần mềm mới luôn đúng.</>}
            </p>
            {!play.thuDoc && <p class="hint">Bạn thử kéo fill rate lên, rồi thử cho phần mềm đọc tài khoản.</p>}
          </>
        )}
      </div>
      {play.thuDoc && <XuongGhep play={play} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      {!unlocked && !play.thuDoc && tram && <p class="fine">Cho phần mềm đọc tài khoản một lần để sang phần ghép hệ thống.</p>}
      {play.thuDoc && <p class="fine">Số tuần ở đây tính cho một người thạo Python nhưng chưa từng nối API. Khi bạn làm thật, tổng thời gian có thể khác.</p>}
    </>
  );
}

const MO = {
  khong: 'Mua hụt và bán hụt có bù nhau thật, nhưng chỉ khi lấy trung bình. Xét từng phiên thì 77 trong 100 phiên kết thúc lệch.',
  muoi: '10% là tỷ lệ hụt của từng lệnh, mà một phiên có tới 40 lệnh. Vì vậy 77 trong 100 phiên kết thúc lệch.',
  bon: 'Thực tế còn nhiều hơn: 77 trong 100 phiên kết thúc lệch.',
  tam: 'Bạn đoán sát: 77 trong 100 phiên kết thúc lệch.',
};

export default function Bai53() {
  return (
    <LessonShell id={53}
      intro={
        <div class="prose">
          <p>Bạn có sáu tuần để đưa một thuật toán giao dịch <Term k="vn30f1m">hợp đồng VN30</Term> vào chạy tự động. Chiều nay, đồng nghiệp đưa bạn một bản đã làm sẵn bằng AmiBroker, một <Term k="phanmemsan">phần mềm bên thứ ba</Term>. Tín hiệu đúng, và lệnh được gửi thẳng sang công ty chứng khoán.</p>
          <p>Mỗi phiên, bản này mua rồi bán lại 20 lần, mỗi lần 1 hợp đồng, và cuối phiên phải về 0. Nó đặt <Term k="lenhlo">limit order</Term> nên cứ 10 lệnh thì khoảng 1 lệnh không khớp, tức là <Term k="tylekhop">fill rate</Term> 90%. Nó cũng không đọc được tài khoản: gửi lệnh xong là coi như đã khớp.</p>
        </div>
      }
      slip={{
        title: 'Cho chạy 100 phiên thì bao nhiêu phiên kết thúc mà tài khoản không về 0?',
        options: [
          { id: 'khong', text: 'Hầu như không có, vì lệnh mua hụt và lệnh bán hụt bù nhau' },
          { id: 'muoi', text: 'Khoảng 10 phiên, vì 10 lệnh mới hụt 1' },
          { id: 'bon', text: 'Khoảng 40 phiên' },
          { id: 'tam', text: 'Gần 80 phiên' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <PhanMemMu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} Tín hiệu vẫn luôn đúng, chỉ có <Term k="vithe">vị thế</Term> là sai.</p>
          <p>Muốn biết tài khoản giữ gì thì phải hỏi qua <Term k="api">API</Term> của công ty chứng khoán, phần mềm có sẵn không tự biết được (<Page n="210" />). Muốn tự động hoàn toàn thì cũng phải nối API (<Page n="209" />).</p>
          <p>Bù lại, phần mềm có sẵn chạy ổn định, dựng xong trong vài giờ và hợp với quy tắc chỉ dùng giá và khối lượng. Nó đuối khi bạn cần báo cáo tài chính Việt Nam, cần tùy biến hoặc chạy nhiều thuật toán (<Page n="209–210" />). Còn tự xây cho đủ thì có khi mất nhiều năm (<Page n="209" />), còn số tuần ở trên mới tính bốn module.</p>
          <p>Theo Bảng 06, phần mềm có sẵn tốt cho người mới, còn Python với API tốt cho người làm chuyên sâu nhưng phải bỏ công liên tục (<Page n="211" />). Dùng cả hai cũng được (<Page n="210" />). Cách gọn nhất là thử ý tưởng bằng phần mềm có sẵn, rồi tự viết module gửi lệnh.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Áp dụng vào thuật toán của bạn: trước mỗi lệnh thật, nó phải hỏi xem tài khoản đang giữ gì. Bạn nên viết module này trước mọi module khác.</p>
          <p class="fine">Sách còn viết rằng dùng AmiBroker thì không cần biết lập trình, và mỗi tài khoản chỉ chạy được một thuật toán. Cả hai chỗ đều cần sửa: muốn tự viết quy tắc thì bạn phải học <Term k="afl">AFL</Term>, còn MetaTrader chạy được nhiều robot, mỗi robot gắn vào một biểu đồ. Xem <a href="#/dinh-chinh">Đính chính</a>.</p>
          <HienNay k="dnse-api" />
          <HienNay k="dnse-ami-tradingview" />
          <HienNay k="gia-du-lieu-amibroker" />
        </>
      }
    />
  );
}
