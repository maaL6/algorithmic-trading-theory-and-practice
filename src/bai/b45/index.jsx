import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, DataAge, TableView } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { ChayBuoc, useBan } from '../../ban/ban.jsx';
import { EX, DESKS, LOST, desks, kellyInvest, losers, pairReturn, typicalPath, typicalReturn } from '../../sim/kelly.js';
import { maxDrawdown } from '../../core/stats.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b45.css';
import { money, num, pct, signed, signedPct } from '../../core/format.js';

const START = 100e6;
const KELLY = kellyInvest(EX.p, EX.loss, EX.win);
const BOOK = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
const times = (L) => `${num(L, Number.isInteger(L) ? 0 : 1)} lần`;
const toneOf = (x) => (x > 1.0005 ? 'up' : x < 0.9995 ? 'down' : 'tc');

const thin = (path) => path.filter((_, i) => i % 10 === 0).map((v, i) => [i * 10, v * 100]);
const CURVE = Array.from({ length: 101 }, (_, i) => [i / 20, typicalReturn(i / 20) * 100]);

const DonBay = (p) => <Slider min={0.5} max={5} step={0.1} fmt={times} {...p} />;

// 200 desk, mỗi ô một desk, xếp từ lãi nhất tới lỗ nhất. Mượn năm màu của bảng điện.
const BANDS = [
  { id: 'ceil', name: 'Gấp 10 lần trở lên', test: (x) => x >= 10 },
  { id: 'up', name: 'Có lãi', test: (x) => x > 1.05 },
  { id: 'tc', name: 'Gần hòa vốn (±5%)', test: (x) => x >= LOST },
  { id: 'down', name: 'Lỗ', test: (x) => x > 0.1 },
  { id: 'floor', name: 'Mất từ 90% trở lên', test: () => true },
];
function Wall({ L, tien }) {
  const cells = useMemo(() => desks(L).slice().sort((a, b) => b - a).map((x) => BANDS.find((b) => b.test(x)).id), [L]);
  const count = (id) => cells.filter((c) => c === id).length;
  return (
    <figure class="wall">
      <figcaption><b>{DESKS} desk khác cùng chạy thuật toán này với leverage {times(L)}</b> Mỗi ô là một desk sau 3.000 lệnh. Các desk chỉ khác nhau ở may rủi.</figcaption>
      <div class="wall-grid" role="img" aria-label={BANDS.map((b) => `${b.name}: ${count(b.id)} desk`).join('. ')}>
        {cells.map((c, i) => <i key={i} class={i < tien * DESKS ? c : 'b45-cho'} />)}
      </div>
      <ul class="legend">{BANDS.map((b) => <li key={b.id}><i class={`sw ${b.id}`} /><b>{count(b.id)}</b> {b.name.toLowerCase()}</li>)}</ul>
    </figure>
  );
}

function KellyGame({ guess, play, keep, unlock, unlocked: open, read }) {
  const tries = play?.levels ?? [guess];
  const [L, setL] = useState(tries[tries.length - 1]);
  const found = useRef(null), tien = useTien(tries.length, 900); // vừa thả thanh kéo ở một mức mới thì 3.000 lệnh chạy lại từ đầu
  const path = useMemo(() => typicalPath(L), [L]);
  const ghosts = useMemo(() => tries.filter((t) => t !== L).slice(-4).map((t) => ({ id: `g${t}`, name: times(t), ghost: true, points: thin(typicalPath(t)) })), [tries, L]);
  const end = path[path.length - 1];
  const pair = pairReturn(L);
  const mdd = maxDrawdown(path).mdd;
  const losing = losers(L);
  const best = tries.reduce((a, b) => (typicalReturn(b) > typicalReturn(a) ? b : a));
  const settle = (v) => { if (!tries.includes(v)) keep({ levels: [...tries, v] }); };
  const left = Math.max(0, 4 - tries.length);
  const reveal = () => { unlock(); setTimeout(() => found.current?.focus({ preventScroll: true }), 0); };

  return (
    <>
      <div class="lead">
        <h2>Tìm mức leverage cho nhiều tiền nhất</h2>
        <p>Đây là một desk điển hình: đúng 1.500 lệnh thắng và 1.500 lệnh thua, xếp lẫn lộn. Desk đang chạy với mức leverage bạn vừa chọn. Bạn kéo thanh leverage rồi thả ra thì tính là một lần thử, và việc của bạn là tìm ra mức kiếm được nhiều tiền nhất.</p>
        <p>Trước mỗi lệnh, hệ thống tính lại khối lượng theo số vốn đang còn, nên leverage luôn giữ đúng mức bạn chọn.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>100 triệu đồng, 3.000 lệnh</h3><span>Giá và lệnh mô phỏng, chưa trừ phí</span></div>
        <div class="controls"><DonBay id="don-bay" label="Leverage" value={L} onInput={setL} onChange={settle} /></div>
        <div class="stats">
          <Stat label="Một thắng một thua" value={signedPct(pair, 2)} tone={pair > 0 ? 'up' : 'down'} />
          <Stat label="100 triệu thành" value={money(end * START)} tone={toneOf(end)} />
          <Stat label={<Term k="mdd">Max drawdown</Term>} value={`−${pct(mdd, mdd > 0.99 ? 2 : 0)}`} tone="down" note="so với đỉnh trước đó" />
          <Stat label={`Trong ${DESKS} desk khác`} value={`${losing} desk lỗ`} tone={losing > DESKS / 2 ? 'down' : ''} note="mất hơn 5% vốn" />
        </div>
        <div class="two">
          <figure>
            <figcaption><Term k="duongvon">Equity curve</Term> của desk điển hình, đơn vị triệu đồng. Vạch vàng là 100 triệu ban đầu.</figcaption>
            <LineChart height={270} label={`Equity curve của desk điển hình với leverage ${times(L)}, từ 100 triệu thành ${money(end * START)}`}
              series={[...ghosts, { id: 'now', name: `ở ${times(L)}`, tone: toneOf(end), points: thin(path) }]} den={tien === 1 ? undefined : tien * 3000}
              tipX={(v) => <em>Sau {num(v)} lệnh</em>}
              x={{ min: 0, max: 3000, ticks: [0, 1000, 2000, 3000], fmt: (v) => num(v), label: 'Số lệnh' }}
              y={{ min: 1, max: 100000, log: true, ticks: [1, 10, 100, 1000, 10000, 100000], fmt: (v) => num(v), tip: (v) => `${num(v, v < 10 ? 1 : 0)} triệu` }}
              refs={[100]} />
          </figure>
          <figure>
            <figcaption>Lãi hoặc lỗ sau 3.000 lệnh ở từng mức leverage. Vạch vàng là hòa vốn.</figcaption>
            <LineChart height={270} label={open ? 'Đường cong lãi lỗ theo leverage, đỉnh ở khoảng 2,17 lần, về 0 ở khoảng 4,35 lần.' : `Bạn đã thử ${tries.length} mức leverage.`}
              series={open ? [{ id: 'k', name: 'sau 3.000 lệnh', tone: 'white', points: CURVE, end: false }] : []}
              tipX={(v) => <em>Leverage {num(v, 2)} lần</em>}
              dots={[...tries.filter((t) => t !== L).map((t) => ({ x: t, y: typicalReturn(t) * 100, tone: toneOf(1 + typicalReturn(t)) })), { x: L, y: typicalReturn(L) * 100, tone: toneOf(end), big: true }]}
              marks={open ? [{ x: KELLY, label: `Kelly ${num(KELLY, 2)} lần` }] : []}
              x={{ min: 0, max: 5.1, ticks: [0, 1, 2, 3, 4, 5], fmt: (v) => num(v), label: 'Leverage (lần)' }}
              y={{ min: -150, max: 1400, ticks: [0, 400, 800, 1200], fmt: (v) => `${num(v)}%`, tip: (v) => `${signed(v)}%` }}
              refs={[0]} />
          </figure>
        </div>
        <div class="controls">
          {!open && (left > 0
            ? <p class="hint">Bạn thử thêm {left} mức nữa để xem được cả đường cong.{tries.length > 1 && ` Tới giờ, mức tốt nhất là ${times(best)}.`}</p>
            : <button type="button" class="btn led solid" onClick={reveal}>Chốt mức {times(best)} là tốt nhất và xem cả đường cong</button>)}
          {open && <p class="hint" tabIndex={-1} ref={found}>{Math.abs(best - KELLY) < 0.15 ? `Bạn tìm ra mức ${times(best)}, rất sát đỉnh thật ở ${num(KELLY, 2)} lần.` : `Mức tốt nhất bạn đã thử là ${times(best)}, còn đỉnh thật nằm ở ${num(KELLY, 2)} lần.`}</p>}
          {open && <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>}
        </div>
        <Wall L={L} tien={tien} />
        <TableView title="Xem bảng số theo leverage" head={['Leverage', 'Một thắng một thua', 'Sau 3.000 lệnh', 'Số desk lỗ hơn 5%, trong 200 desk']}
          rows={(open ? BOOK : [...tries].sort((a, b) => a - b)).map((l) => [times(l), signedPct(pairReturn(l), 2), signedPct(typicalReturn(l), 1), num(losers(l))])} />
      </div>
      <p class="fine">Trên bảng điện thật, màu tím là <Term k="tranSan">giá trần</Term>, màu xanh lơ là giá sàn. Ở đây web mượn hai màu đó để chỉ hai kết quả ở hai đầu: gấp 10 lần trở lên và mất từ 90% trở lên.</p>
      <p class="fine">Mô phỏng này cho đặt khối lượng lẻ tùy ý. Ngoài đời, bạn phải giao dịch trọn từng hợp đồng. Khi chỉ số <Term k="vn30">VN30</Term> ở 1.300 điểm, một hợp đồng tương lai trị giá 130 triệu đồng, nên nếu vốn nhỏ thì bạn không chọn được mọi mức leverage.</p>
    </>
  );
}

const OPTIONS = [
  { id: 'kelly', L: 2.17, name: 'Đúng mức Kelly, 2,17 lần' },
  { id: 'nua', L: 1.09, name: 'Nửa Kelly (half Kelly), khoảng 1,1 lần' },
  { id: 'mot', L: 1, name: 'Không dùng leverage, tức là 1 lần' },
];
function KeepLeverage() {
  const { desk, kq, dat } = useBan();
  // Công thức của bài, áp vào phần out-of-sample (bước 6) của chính desk người học.
  const x = desk.toi >= 6 && !(kq.hong && kq.hong <= 6) ? kq.buoc[6].daily.filter((r) => r !== 0) : [];
  const thang = x.filter((r) => r > 0), thua = x.filter((r) => r < 0), tb = (a) => a.reduce((s, r) => s + Math.abs(r), 0) / a.length;
  const cua = thang.length && thua.length ? { p: thang.length / x.length, a: tb(thua), b: tb(thang) } : null, K = cua && kellyInvest(cua.p, cua.a, cua.b);
  // Hai sai số chuẩn của tỷ lệ thắng: mức lệch thường gặp chỉ do may rủi với chừng ấy phiên.
  const lech = cua && 2 * Math.sqrt((cua.p * (1 - cua.p)) / x.length), Kthap = cua && kellyInvest(cua.p - lech, cua.a, cua.b);
  return (
    <fieldset class="keep">
      <legend>Desk của bạn dự định dùng leverage mấy lần?</legend>
      <p>Trong ba mức dưới đây, dùng đúng mức Kelly thì desk điển hình kiếm được nhiều tiền nhất, nhưng drawdown cũng sâu nhất. Nhiều người chỉ dùng một nửa mức Kelly, chấp nhận lãi ít hơn để drawdown đỡ sâu (ý này không có trong sách).</p>
      {OPTIONS.map((o) => (
        <label key={o.id} class={desk.leverage === o.L ? 'choice on' : 'choice'}>
          <input type="radio" name="giu-don-bay" checked={desk.leverage === o.L} onChange={() => dat('leverage', o.L)} />
          <span><b>{o.name}</b> Với desk điển hình, 100 triệu thành {money((1 + typicalReturn(o.L)) * START)}, max drawdown {pct(maxDrawdown(typicalPath(o.L)).mdd)}.</span>
        </label>
      ))}
      {cua && <p>Thử áp công thức của bài vào {num(x.length)} phiên có vị thế ở bước 6 trên desk của bạn: {pct(cua.p)} số phiên có lãi, phiên lãi trung bình được {pct(cua.b, 2)}, phiên lỗ trung bình mất {pct(cua.a, 2)}. Kelly ra {num(K, 1)} lần. <b>Nhưng bạn đừng dùng con số này.</b> Công thức coi phiên lãi nào cũng lãi như nhau, phiên lỗ nào cũng lỗ như nhau, nên kết quả bị cao hơn thực tế. Với chừng ấy phiên, chỉ riêng may rủi cũng đủ làm tỷ lệ phiên lãi lệch {num(lech * 100)} điểm phần trăm, và khi đó Kelly {Kthap > 0 ? `chỉ còn ${num(Kthap, 1)} lần` : 'thành số âm, tức là không nên bỏ vào đồng nào'}. Trên thị trường phái sinh bạn chỉ dùng được tới khoảng 5 lần, mà với desk điển hình thì 5 lần đã là quá cao.</p>}
      {desk.leverage > 1 && kq.buoc[7] && <p>Ngưỡng dừng {pct(kq.buoc[7].nguong, 1)} bạn đã chốt ở bước 7 không nới theo leverage. Với leverage {num(desk.leverage, 2)} lần, thuật toán chỉ cần giảm khoảng {pct(kq.buoc[7].nguong / desk.leverage, 1)} là bị dừng.</p>}
      <p class="fine">{desk.leverage && <>Đã lưu vào <a href="#/ban">hồ sơ desk</a>. {desk.toi >= 9 ? 'Bước 9 bên dưới đã chạy với mức này.' : 'Bước 9 bên dưới sẽ chạy với mức này.'} </>}Tiền và drawdown ghi ở ba mức trên là của desk điển hình trong bài, không phải của thuật toán bạn đang chạy.</p>
    </fieldset>
  );
}

export default function Lesson45() {
  return (
    <LessonShell id={45}
      intro={
        <div class="prose">
          <p>Thuật toán trong bài này thắng đúng 50% số <Term k="lenh">lệnh</Term>. Lệnh thắng lãi 2%, lệnh thua lỗ 1,84%. Cứ một lệnh thắng và một lệnh thua thì vốn tăng 0,12%. Con số này nhỏ, nhưng là lãi thật.</p>
          <p>Trên thị trường <Term k="phaisinh">phái sinh</Term>, bạn được dùng <Term k="donbay">leverage</Term> tới 5 lần. Bạn có 100 triệu đồng và sắp cho thuật toán chạy 3.000 lệnh.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn dùng leverage mấy lần?',
        initial: 3,
        render: ({ value, onChange, disabled }) => <DonBay id="phieu-don-bay" label="Leverage cho cả 3.000 lệnh" value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `leverage ${times(g)}`,
      }}
      sim={(p) => <KellyGame {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => {
        const r = typicalReturn(g);
        return (
          <>
            <p>Với leverage {times(g)}, 100 triệu của desk điển hình thành {money((1 + r) * START)}. {Math.abs(g - KELLY) < 0.35 ? 'Bạn chọn rất gần đỉnh.' : g > KELLY ? 'Bạn đã đi quá đỉnh: rủi ro nhiều hơn mà tiền lại ít hơn.' : 'Bạn dừng trước đỉnh: an toàn hơn nhưng kiếm được ít hơn.'}</p>
            <p>Tính nhẩm thì leverage 5 lần phải lãi 0,12% × 5 = 0,6% sau mỗi cặp một thắng một thua. Vậy mà bảng trong sách ghi lỗ 83,5% sau 3.000 lệnh (<Page n="177" />). Nhân ra mới thấy: 1,10 × 0,908 = 0,9988, tức là mỗi cặp lỗ 0,12%. Khi leverage tăng gấp đôi, phần lãi cũng gấp đôi, nhưng phần hao hụt do thắng thua xen kẽ lại gấp bốn.</p>
            <p><Term k="kelly">Kelly criterion</Term> cho biết đỉnh nằm ở đâu: lấy win rate chia mức lỗ, trừ đi tỷ lệ thua chia mức lãi. Ở đây là 50% ÷ 1,84% − 50% ÷ 2% = 2,17 lần (<Page n="178" />). Còn với trò cá cược thắng 60%, ăn một thua một, Kelly là 20% vốn (<Page n="175" />).</p>
            <p>Muốn dùng Kelly thì phải biết chính xác win rate và mức lãi lỗ, điều hiếm có trong đầu tư (<Page n="176" />). Bạn chỉ ước lượng được qua <Term k="kiemthu">backtest</Term>. Backtest đẹp hơn thực tế thì leverage tính ra sẽ quá cao.</p>
          </>
        );
      }}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Phần trên dùng một desk điển hình để xem đường cong Kelly. Giờ quay lại thuật toán bạn đang mang theo trên desk.</p>
          <KeepLeverage />
          <ChayBuoc n={9} />
          <DataAge chuDe="Leverage của hợp đồng VN30" book="Leverage mặc định của phái sinh là 5 lần" page="177"
            now={<>Tỷ lệ <Term k="kyquy">margin</Term> ban đầu của hợp đồng tương lai VN30 là 17% giá trị hợp đồng, nên trên lý thuyết leverage tối đa khoảng 5,9 lần. Nếu dùng hết mức đó, tài khoản chạm ngay ngưỡng bị xử lý, và công ty chứng khoán còn có thể đòi margin cao hơn. Trang nguồn được sửa lần cuối ngày 30/4/2025.</>}
            source="hướng dẫn của VPBankS" href="https://hdsd.vpbanks.com.vn/phai-sinh/quy-dinh-giao-dich-phai-sinh/quy-dinh-ve-hdtl-chi-so-vn30" seen="23/12/2026" />
        </>
      }
    />
  );
}
