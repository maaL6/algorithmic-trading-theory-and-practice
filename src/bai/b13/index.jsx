import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { BETA, chanBan, chanMua, haiNam, HD, SEED, soCan, SO_LAN, THANG, thangXau, tienCoc, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b13.css';

const tr = (x) => `${signed(x)} triệu`;
const mau = (x) => (x > 0.5 ? 'up' : x < -0.5 ? 'down' : 'tc');
const pc = (x) => signedPct(x, Number.isInteger(Math.round(x * 1000) / 10) ? 0 : 1);
const DOAN = { mat40: 'lỗ 40 triệu', hoa: 'gần như hòa vốn', lai10: 'lãi 10 triệu', lai50: 'lãi 50 triệu' };

// Lãi lỗ của từng leg và tổng cộng, theo mức tăng giảm của thị trường.
function HaiChan({ r, hon, beta, n, rieng }) {
  const x = [-15, 15], duong = (f) => x.map((v) => [v, f(v / 100)]);
  const t = tong(r, hon, beta, n);
  return (
    <figure class="solo">
      <figcaption>Lãi lỗ theo mức tăng giảm của thị trường, triệu đồng. Đường trắng là {rieng ? 'leg long (rổ cổ phiếu), đường chấm xám là leg short (hợp đồng)' : 'rổ khi không có leg short'}, còn đường màu là tổng cộng. Vạch vàng là hòa vốn.</figcaption>
      <LineChart height={240} label={`Tổng cộng ${tr(t)} khi thị trường ${pc(r)}. Thị trường −15% thì ${tr(tong(-0.15, hon, beta, n))}, +15% thì ${tr(tong(0.15, hon, beta, n))}.`}
        series={[{ id: 't', name: 'tổng cộng', tone: t > 0 ? 'up' : 'down', points: Array.from({ length: 31 }, (_, i) => [i - 15, tong((i - 15) / 100, hon, beta, n)]), end: false },
          { id: 'm', name: rieng ? 'leg long' : 'chỉ có rổ', tone: 'white', points: duong((v) => chanMua(v, hon, beta)), end: false },
          ...(rieng ? [{ id: 'b', name: 'leg short', tone: 'dash', points: duong((v) => chanBan(v, n)), end: false }] : [])]}
        tipX={(v) => <em>Thị trường {signed(v)}%</em>} dots={[{ x: r * 100, y: t, tone: mau(t), big: true }]}
        x={{ min: -15, max: 15, ticks: [-15, 0, 15], fmt: (v) => `${signed(v)}%`, label: 'Thị trường' }}
        y={{ min: -120, max: 120, ticks: [-100, -50, 0, 50, 100], fmt: (v) => num(v), tip: tr }} refs={[0]} />
    </figure>
  );
}

function Ca1({ guess, xong, keep }) {
  const [r, setR] = useState(-0.1), [hon, setHon] = useState(0.02);
  const m = chanMua(r, hon), b = chanBan(r, HD), t = m + b;
  const thu = (f, set) => (v) => { set(v / 100); if (f(v / 100) < -0.5 && !xong) keep({ lo: true }); };
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 1: mua rổ 500 triệu, bán {HD} hợp đồng</h3><span>Chưa trừ thuế và phí</span></div>
      <p class="lead-in">Trong tình huống ở đầu bài, rổ lỗ {num(-chanMua(-0.1, 0.02))} triệu còn hợp đồng lãi {num(chanBan(-0.1, HD))} triệu, nên <b>tổng cộng bạn lãi {num(tong(-0.1, 0.02, 1, HD))} triệu.</b> Bạn đã đoán là {DOAN[guess]}. Trong nghề, phần mua rổ được gọi là <Term k="chanlenh">leg</Term> long, còn phần bán hợp đồng là leg short.</p>
      <p class="lead-in"><b>Việc của bạn là kéo hai thanh sao cho tổng cộng bị lỗ.</b> Hãy thử thanh thị trường trước.</p>
      <div class="controls">
        <Slider label="Cả thị trường (VN30)" min={-15} max={15} value={Math.round(r * 100)} onInput={thu((v) => tong(v, hon, 1, HD), setR)} fmt={(v) => `${signed(v)}%`} />
        <Slider label="Rổ hơn hay kém thị trường" min={-5} max={5} value={Math.round(hon * 100)} onInput={thu((v) => tong(r, v, 1, HD), setHon)} fmt={(v) => `${signed(v)} điểm %`} />
      </div>
      <div class="stats">
        <Stat label="Rổ của bạn" value={pc(r + hon)} tone={mau((r + hon) * 100)} note={`thị trường ${pc(r)}`} />
        <Stat label="Leg long" value={tr(m)} tone={mau(m)} note="500 triệu cổ phiếu" />
        <Stat label="Leg short" value={tr(b)} tone={mau(b)} note={`${HD} hợp đồng VN30`} />
        <Stat label="Tổng cộng" value={tr(t)} tone={mau(t)} />
      </div>
      <HaiChan r={r} hon={hon} beta={1} n={HD} rieng />
      {xong ? <p class="verdict"><b>Bạn chỉ làm lỗ được bằng thanh thứ hai.</b> Thị trường lên hay xuống 15% thì con số tổng cộng vẫn đứng yên. Còn nếu rổ kém thị trường 2 điểm phần trăm thì bạn mất 10 triệu, dù thị trường đang lên hay đang xuống. Leg short giúp bạn khỏi phải đoán thị trường, nhưng chọn mã đúng hay sai thì vẫn là việc của bạn.</p>
        : <p class="hint">Khi tổng cộng bị lỗ, bạn sẽ sang được phần 2.</p>}
      <TableView title="Xem hai kịch bản trong sách" head={['', 'Thị trường +10%, rổ +12%', 'Thị trường −10%, rổ −8%']}
        rows={[['Leg long: mua rổ', tr(chanMua(0.1, 0.02)), tr(chanMua(-0.1, 0.02))], [`Leg short: bán ${HD} hợp đồng`, tr(chanBan(0.1, HD)), tr(chanBan(-0.1, HD))], ['Tổng cộng', tr(tong(0.1, 0.02, 1, HD)), tr(tong(-0.1, 0.02, 1, HD))]]} />
    </section>
  );
}

function Ca2({ chot, keep }) {
  const [n, setN] = useState(chot ?? HD);
  const a = tong(-0.1, 0.02, BETA, n), b = tong(0.1, 0.02, BETA, n), can = soCan(BETA), xong = chot !== undefined;
  const co = haiNam(SEED, chot ?? 0), khong = haiNam(SEED, 0), p = useTien(chot, 900);
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 2: rổ nhạy hơn thị trường</h3><span>Beta {num(BETA, 1)}, rổ vẫn hơn 2 điểm %</span></div>
      <p class="lead-in">Bạn tính lại trên giá quá khứ và thấy rổ năm mã này có <Term k="beta">beta</Term> {num(BETA, 1)}: thị trường giảm 10% thì rổ giảm 13%, rồi mới cộng thêm phần hơn 2 điểm. Nếu vẫn chỉ bán {HD} hợp đồng, kết quả lại lên xuống theo thị trường. <b>Bạn cần bán mấy hợp đồng để đường màu nằm ngang?</b></p>
      <div class="controls"><Slider label="Số hợp đồng bán" min={0} max={10} value={n} onInput={setN} disabled={xong} fmt={(v) => `${v} hợp đồng`} /></div>
      <div class="stats b13-ba">
        <Stat label="Thị trường −10%" value={tr(a)} tone={mau(a)} />
        <Stat label="Thị trường +10%" value={tr(b)} tone={mau(b)} />
        <Stat label="Hai kịch bản lệch nhau" value={`${num(Math.abs(a - b))} triệu`} note="càng nhỏ càng market-neutral" />
      </div>
      <HaiChan r={-0.1} hon={0.02} beta={BETA} n={n} />
      {!xong ? <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ n })}>Chốt {n} hợp đồng, chạy {THANG} tháng</button></div> : (
        <div class="verdict">
          <p><b>{chot === 6 || chot === 7 ? `Bán ${chot} hợp đồng là sát nhất có thể.` : `Bán ${chot} hợp đồng thì hai kịch bản còn lệch nhau ${num(Math.abs(a - b))} triệu.`}</b> Mỗi hợp đồng trị giá 100 triệu, nên muốn cân đúng thì cần {num(BETA, 1)} × 500 ÷ 100 = {num(can, 1)} hợp đồng, mà hợp đồng thì phải bán nguyên từng cái. Bán 6 hay 7 đều lệch 10 triệu, chỉ khác chiều.</p>
          <figure class="solo">
            <figcaption>Lãi lỗ cộng dồn qua {THANG} tháng mô phỏng, triệu đồng. Đường màu là khi bán {chot} hợp đồng, đường chấm xám là cùng rổ đó nhưng không có leg short.</figcaption>
            <LineChart height={220} label={`Sau ${THANG} tháng, có leg short ${tr(co.cong[THANG])}, không có leg short ${tr(khong.cong[THANG])}`} tipX={(v) => <em>Sau {v} tháng</em>}
              series={[{ id: 'c', name: 'có leg short', tone: co.cong[THANG] > 0 ? 'up' : 'down', points: co.cong.map((v, i) => [i, v]) }, { id: 'k', name: 'chỉ có rổ', tone: 'dash', points: khong.cong.map((v, i) => [i, v]) }]} den={p === 1 ? undefined : p * THANG}
              x={{ min: 0, max: THANG, ticks: [0, 6, 12, 18, 24], fmt: num, label: 'Tháng' }} y={{ min: -180, max: 220, ticks: [-150, 0, 150], fmt: (v) => num(v), tip: tr }} refs={[0]} />
          </figure>
          <figure class="solo">
            <figcaption>Tháng tệ nhất trong {THANG} tháng, trung bình của {SO_LAN} lần chạy</figcaption>
            <Bars label="Tháng tệ nhất theo số hợp đồng" fmt={(v) => tr(-v)} rows={[...new Set([0, chot, 6])].sort((x, y) => x - y).map((k) => ({ id: k, ten: k ? `Bán ${k} hợp đồng` : 'Không có leg short', note: k === chot ? 'bạn chọn' : undefined, v: -thangXau(k), tone: 'down' }))} />
          </figure>
          <p class="hint">{chot === 0 ? 'Bạn không bán hợp đồng nào nên hai đường trùng nhau. ' : ''}Trong lần chạy này, riêng rổ mà không có leg short thì sau {THANG} tháng lãi {num(khong.cong[THANG])} triệu, vì thị trường tình cờ đi lên. Leg short không giúp bạn lãi nhiều hơn, nó chỉ bỏ đi phần lên xuống mà bạn không đoán trước được.</p>
        </div>
      )}
    </section>
  );
}

const NOP = [{ v: 0, ten: '0 đồng' }, { v: 10, ten: '10 triệu' }, { v: 50, ten: '50 triệu' }, { v: 60, ten: '60 triệu' }];
function Ca3({ nop, keep, unlock, read }) {
  const [g, setG] = useState(nop), xong = nop !== undefined, c = tienCoc(0.1);
  const cho = useRef(null);
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 3: cuộc gọi lúc đang lãi</h3><span>Quay lại rổ beta 1, {HD} hợp đồng</span></div>
      <p class="lead-in">Lần này thì ngược lại: sau ba tuần, thị trường tăng 10% và rổ tăng 12%, nên trên giấy bạn đang lãi 10 triệu. Lúc bán hợp đồng, bạn đã nộp <Term k="kyquy">margin</Term> 100 triệu, bằng 20% giá trị của năm hợp đồng. Chiều nay công ty chứng khoán gọi cho bạn về tài khoản hợp đồng. <b>Họ yêu cầu nộp thêm bao nhiêu?</b></p>
      <Segments label="Số tiền phải nộp thêm" value={xong ? nop : g} options={NOP} onChange={setG} disabled={xong} />
      {!xong ? <div class="actions"><button type="button" class="btn led solid" disabled={g === undefined} onClick={() => { keep({ nop: g }); unlock(); setTimeout(() => cho.current?.focus({ preventScroll: true }), 0); }}>Nghe máy</button></div> : (
        <div class="verdict b13-loi" tabIndex={-1} ref={cho}>
          <p><b>Họ yêu cầu nộp thêm {num(c.nop)} triệu.</b> {nop === 60 ? 'Bạn đoán đúng.' : `Bạn đoán ${NOP.find((o) => o.v === nop).ten.toLowerCase()}.`} Leg short lỗ 50 triệu nên margin chỉ còn {num(c.con)} triệu. Hợp đồng đã lên 1.100 điểm nên mức margin phải có cũng tăng theo, thành {num(c.can)} triệu. Còn khoản lãi 60 triệu thì nằm ở số cổ phiếu chưa bán, không tự chuyển sang tài khoản hợp đồng.</p>
          <p>Cuộc gọi này trong nghề gọi là <Term k="callmargin">margin call</Term>. Nếu bạn không có sẵn 60 triệu tiền mặt, công ty chứng khoán sẽ tự đóng bớt hợp đồng, và danh mục hết market-neutral đúng lúc thị trường đang chạy mạnh.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
        </div>
      )}
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const ca = play.ca ?? 1;
  const mo = (n, chu, du) => ca < n && <div class="actions"><button type="button" class="btn" disabled={!du} onClick={() => keep({ ca: n })}>{chu}</button></div>;
  return (
    <>
      <Ca1 guess={guess} xong={!!play.lo} keep={keep} />
      <div class="b13-moc">{mo(2, 'Sang phần 2: rổ nhạy hơn thị trường', play.lo)}</div>
      {ca >= 2 && <><Ca2 chot={play.n} keep={keep} /><div class="b13-moc">{mo(3, 'Sang phần 3: cuộc gọi lúc đang lãi', play.n !== undefined)}</div></>}
      {ca >= 3 && <Ca3 nop={play.nop} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">{play.nop === undefined ? 'Giá và kết quả từng tháng đều là mô phỏng.' : 'Giá, kết quả từng tháng và cuộc gọi đều là mô phỏng. Phần beta và margin do web tính thêm từ ví dụ của sách. Ngoài đời, lãi lỗ của hợp đồng được tính mỗi ngày, nên công ty chứng khoán sẽ gọi sớm hơn và có thể gọi nhiều lần.'}</p>
    </>
  );
}

export default function Bai13() {
  return (
    <LessonShell id={13}
      intro={
        <div class="prose">
          <p>Bạn tin năm mã mình chọn sẽ khá hơn mặt bằng chung, nhưng sợ cả thị trường giảm thì chúng cũng bị kéo xuống theo. Vì vậy bạn làm hai việc cùng lúc: bỏ 500 triệu đồng mua một rổ gồm năm mã đó, và bán 5 <Term k="hopdongtuonglai">hợp đồng tương lai</Term> <Term k="vn30">VN30</Term> ở mức 1.000 điểm, mỗi điểm trị giá 100.000 đồng. Khi đã bán hợp đồng, giá xuống là bạn lãi.</p>
          <p>Ba tuần sau, VN30 giảm 10%, còn rổ của bạn giảm 8%.</p>
        </div>
      }
      slip={{
        title: 'Tổng cộng bạn lãi hay lỗ bao nhiêu?',
        options: [
          { id: 'mat40', text: 'Lỗ 40 triệu' },
          { id: 'hoa', text: 'Gần như hòa vốn' },
          { id: 'lai10', text: 'Lãi 10 triệu' },
          { id: 'lai50', text: 'Lãi 50 triệu' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'lai10' && 'Đúng là 10 triệu. '}
            {g === 'mat40' && 'Lỗ 40 triệu mới chỉ là phần rổ cổ phiếu, còn hợp đồng thì lãi 50 triệu. '}
            {g === 'hoa' && 'Gần hòa vốn, nhưng vẫn còn dư ra 10 triệu. '}
            {g === 'lai50' && 'Lãi 50 triệu mới chỉ là leg short, còn rổ cổ phiếu thì lỗ 40 triệu. '}
            −40 + 50 = +10. Nếu thị trường tăng 10% và rổ tăng 12% thì 60 − 50, vẫn là +10 (<Page n="42" />).
          </p>
          <p>Đây là chiến lược <Term k="trunglap">market-neutral</Term>: leg long và leg short chịu rủi ro thị trường bằng nhau, nên cộng lại thì <Term k="beta">beta</Term> bằng 0 (<Page n="40" />). Phần còn lại chỉ là rổ của bạn hơn hay kém chỉ số. Hơn 2 điểm phần trăm thì lãi 10 triệu, kém 2 điểm thì lỗ 10 triệu.</p>
          <p>Dạng đơn giản nhất là <Term k="giaodichcap">pair trading</Term>: khi hai mã thường đi cùng nhau bỗng lệch xa, bạn mua mã yếu, bán mã mạnh rồi chờ khoảng cách khép lại (<Page n="40–41" />). Nếu dùng máy tính để làm vậy với hàng trăm mã thì gọi là statistical arbitrage (<Page n="41" />).</p>
          <p>Cái lợi là bạn không phải đoán thị trường tuần tới đi đâu mà dồn sức chọn cổ phiếu (<Page n="42–43" />). Đổi lại có ba chuyện sách không nói: beta có thể thay đổi, hợp đồng không chia lẻ được, và phải có sẵn tiền mặt phòng khi bị margin call.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Bạn có thể dùng cách này để kiểm tra thuật toán của mình: tách tiền lãi ra thành phần có được vì cả thị trường cùng lên và phần do chính luật của bạn làm ra. Bài 47 sẽ dùng lại đúng cách tách này.</p>
          <HienNay k="ky-quy-vn30" />
          <HienNay k="ban-khong" gon />
        </>
      }
    />
  );
}
