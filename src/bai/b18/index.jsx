import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { money, num, pct, signed } from '../../core/format.js';
import { BOT, chamCap, CO, coGioi, congDon, DAU, DIEM_DONG, GIOI, hoaVon, lenhCuaBot, NHIEU, PHI, SO_BOT, thangNgauNhien, TONG, tuongBot } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b18.css';

const mau = (x) => (x > 0.005 ? 'up' : x < -0.005 ? 'down' : 'tc');
const diem = (v) => `${num(v)}\u00a0điểm`;
const DAU_XEM = 5; // bot số 12: kết quả 180 lệnh sau gần với mức trung bình của cả nhóm
const daMo = { xu: false, hiem: false, ba: true, chac: false };

function Bot({ guess, play, keep, unlock, unlocked, read }) {
  const { tha, hd, xem = DAU_XEM, cap = [], co = [] } = play ?? {};
  const T = useMemo(tuongBot, []);
  return (
    <>
      <div class="lead">
        <h2>Bot vào lệnh ngẫu nhiên có thắng liền 20 lệnh được không?</h2>
        <p>Bạn sẽ chạy một nghìn bot vào lệnh ngẫu nhiên. Bot nào cũng theo cùng một luật: lãi {BOT.loi} điểm thì chốt lời, lỗ {BOT.lo} điểm thì cắt lỗ, rồi vào lệnh tiếp theo. Giá ở đây cũng lên xuống ngẫu nhiên.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Phần 1: chạy 1.000 bot ngẫu nhiên</h3><span>Giá mô phỏng, lên xuống ngẫu nhiên</span></div>
        <div>
          <p>Đây là sao kê {DAU} lệnh gần nhất mà người bán đưa cho bạn, tính bằng điểm và chưa trừ phí:</p>
          <div class="b18-saoke" role="img" aria-label={`${DAU} lệnh, lệnh nào cũng lãi ${BOT.loi} điểm`}>{Array.from({ length: DAU }, (_, i) => <b key={i} class="up">+{BOT.loi}</b>)}</div>
        </div>
        {!tha && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ tha: true })}>Cho 1.000 bot ngẫu nhiên chạy {DAU} lệnh</button></div>}
        {tha && <>
          <figure>
            <figcaption class="hint">Mỗi ô là một bot sau {DAU} lệnh. Ô xanh là bot thắng cả {DAU} lệnh và đang lãi. Ô đỏ là bot đã thua ít nhất một lệnh và đang lỗ.</figcaption>
            <div class="b18-tuong" role="img" aria-label={`${T.dep.length} bot thắng cả ${DAU} lệnh, ${SO_BOT - T.dep.length} bot đang lỗ`}>{T.bot.map((x) => <i key={x.b} class={x.dau === DAU ? 'up' : 'down'} />)}</div>
          </figure>
          <div class="verdict">
            <p><b>{num(T.dep.length)} trong {num(SO_BOT)} bot ngẫu nhiên có sao kê đẹp y hệt như vậy.</b> {daMo[guess] ? 'Bạn đoán đúng, khoảng một phần ba.' : `Còn bạn đoán là ${PHIEU_CHU[guess]}.`} Take-profit đặt gần, còn stop-loss đặt xa, nên mỗi lệnh có tới {pct(thangNgauNhien(BOT.loi, BOT.lo))} khả năng thắng. Người bán chỉ cần chọn một bot trong nhóm xanh rồi đem đi chào hàng.</p>
          </div>
        </>}
      </div>
      {tha && <ChayTiep T={T} hd={hd} xem={xem} keep={keep} />}
      {hd !== undefined && <TimCap cap={cap} keep={keep} />}
      {cap.length >= 3 && <CoTai co={co} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">Mỗi bot và mỗi cặp dùng một seed cố định, nên chạy lại vẫn ra đúng kết quả đó.{hd !== undefined && ' Bot số 12 được đưa ra đầu tiên vì kết quả 180 lệnh sau của nó gần với mức trung bình của nhóm xanh.'} Phí {num(PHI, 2)} điểm mỗi round trip lấy theo biểu phí năm 2026 của hợp đồng VN30, chưa tính <Term k="truotgia">slippage</Term>.</p>
    </>
  );
}

function ChayTiep({ T, hd, xem, keep }) {
  const [chon, setChon] = useState(hd ?? 1);
  const bot = T.dep[xem % T.dep.length];
  const chay = hd !== undefined, soHd = hd || 1;
  const thang = useMemo(() => lenhCuaBot(bot.b), [bot.b]);
  const von = useMemo(() => congDon(thang).map((v, i) => [i, (v * soHd * DIEM_DONG) / 1e6]), [thang, soHd]);
  const p = useTien(`${hd}/${xem}`, 900); // vừa cho chạy, hoặc vừa đổi bot, thì đường lãi lỗ đi dần từ lệnh đầu
  const cuoi = von[TONG][1], sau = cuoi - von[DAU][1], thua = thang.filter((w) => !w).length, dauTien = thang.indexOf(false) + 1;
  const lo = Math.min(...von.map((v) => v[1])), b = soHd === 1 ? 5 : 15, hi = Math.max(...von.map((v) => v[1]));
  const min = Math.floor(lo / b) * b, max = Math.max(b, Math.ceil(hi / b) * b), ticks = []; for (let t = min; t <= max; t += b) ticks.push(t);
  return (
    <div class="board b18-viec">
      <div class="board-head"><h3>Phần 2: có cho bot chạy tiếp hay không</h3><span>Bot số {bot.b} trong nhóm xanh</span></div>
      <p class="lead-in">Bạn đang cầm sao kê của bot số {bot.b}, thắng cả {DAU} lệnh. Nó sẽ chạy thêm {TONG - DAU} lệnh nữa. Bạn cho nó chạy với mấy hợp đồng?</p>
      <div class="controls">
        <Segments label="Số hợp đồng mỗi lệnh" value={hd ?? chon} disabled={chay} options={[{ v: 0, ten: 'Không chạy' }, { v: 1, ten: '1 hợp đồng' }, { v: 3, ten: '3 hợp đồng' }]} onChange={setChon} />
      </div>
      {!chay && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ hd: chon })}>{chon ? `Chạy ${TONG - DAU} lệnh với ${chon} hợp đồng` : `Đứng ngoài, xem nó chạy ${TONG - DAU} lệnh`}</button></div>}
      {chay && <>
        <div class="stats">
          <Stat label={hd ? `Lãi lỗ ${TONG - DAU} lệnh sau` : 'Nếu chạy 1 hợp đồng'} value={money(sau * 1e6)} tone={mau(sau)} note={hd ? `${hd} hợp đồng mỗi lệnh` : 'bạn đứng ngoài nên không mất gì'} />
          <Stat label={`Win rate của cả ${TONG} lệnh`} value={pct(1 - thua / TONG, 1)} note={`thua ${thua} lệnh`} />
          <Stat label="Lệnh thua đầu tiên" value={`lệnh thứ ${dauTien}`} tone="down" note={`xóa lãi của ${num((BOT.lo + PHI) / (BOT.loi - PHI))} lệnh thắng`} />
          <Stat label={`Cả nhóm ${num(T.dep.length)} bot xanh`} value={`${num(T.sauLai)} bot có lãi`} note={`sau ${TONG - DAU} lệnh tiếp theo`} />
        </div>
        <figure class="solo">
          <figcaption>Lãi lỗ cộng dồn của bot số {bot.b}, tính bằng triệu đồng, đã trừ phí. Vạch vàng là hòa vốn.</figcaption>
          <LineChart height={260} label={`Lãi lỗ cộng dồn qua ${TONG} lệnh, cuối cùng ${money(cuoi * 1e6)}`} series={[{ id: bot.b, name: 'lãi lỗ', tone: mau(cuoi), points: von }]} den={p === 1 ? undefined : TONG * p}
            marks={[{ x: DAU, label: 'hết phần có trong sao kê' }]} tipX={(v) => <em>Sau {num(v)} lệnh</em>}
            x={{ min: 0, max: TONG, ticks: [0, 50, 100, 150, 200], fmt: (v) => num(v), label: 'Số lệnh' }}
            y={{ min, max, ticks, fmt: (v) => num(v), tip: (v) => `${signed(v, 2)} triệu` }} refs={[0]} />
        </figure>
        <div class="actions"><button type="button" class="btn led" onClick={() => keep({ xem: (xem + 1) % T.dep.length })}>Xem một bot xanh khác</button></div>
      </>}
    </div>
  );
}

function TimCap({ cap, keep }) {
  const cuoi = cap[cap.length - 1];
  const [loi, setLoi] = useState(cuoi?.[0] ?? 3), [lo, setLo] = useState(cuoi?.[1] ?? 6);
  const da = cap.some((c) => c[0] === loi && c[1] === lo), con = Math.max(0, 3 - cap.length);
  const caoNhat = cap.length ? Math.max(...cap.map((c) => chamCap(...c).thang)) : 0;
  return (
    <div class="board b18-viec">
      <div class="board-head"><h3>Phần 3: tự đặt take-profit và stop-loss</h3><span>Giá mô phỏng, lên xuống ngẫu nhiên</span></div>
      <p class="lead-in">Bạn thử tìm một cặp take-profit và stop-loss giúp bot ngẫu nhiên có lãi. Mỗi cặp được chạy trên {num(NHIEU)} lệnh, với phí {num(PHI, 2)} điểm mỗi round trip.</p>
      <div class="two">
        <Slider label="Take-profit" min={1} max={10} value={loi} fmt={diem} onInput={setLoi} />
        <Slider label="Stop-loss" min={1} max={20} value={lo} fmt={diem} onInput={setLo} />
      </div>
      <div class="actions"><button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ cap: [...cap, [loi, lo]].slice(-60) })}>{da ? 'Đã chạy cặp này' : `Chạy cặp ${loi} và ${lo} điểm`}</button>
        {con > 0 && <span class="hint">Bạn còn phải thử ít nhất {con} cặp nữa.</span>}</div>
      {cap.length > 0 && <NhatKy label="Các cặp đã chạy" cao={cap.length > 7 ? 330 : undefined} cot={['Take-profit', 'Stop-loss', 'Win rate', 'Trung bình mỗi lệnh']}
        dong={[...cap].reverse().map((c) => { const k = chamCap(...c); return { id: c.join('-'), tone: mau(k.tb), o: [diem(c[0]), diem(c[1]), pct(k.thang, 1), `${signed(k.tb, 2)} điểm`] }; })} />}
      {con === 0 && <p class="verdict">Muốn win rate cao tới đâu cũng được, chỉ cần đặt take-profit thật gần và stop-loss thật xa. Trong các cặp bạn đã thử, cao nhất là {pct(caoNhat)}. Nhưng ở cột cuối, cặp nào cũng lỗ quanh {num(PHI, 2)} điểm mỗi lệnh, chỉ xê dịch chút ít do ngẫu nhiên. <b>Đó đúng bằng tiền phí.</b> Bạn có thử thêm bao nhiêu cặp thì bot ngẫu nhiên cũng không có lãi.</p>}
    </div>
  );
}

function CoTai({ co, keep, unlock, unlocked, read }) {
  const [t, setT] = useState(co[co.length - 1] ?? 1);
  const da = co.includes(t);
  const chay = () => { keep({ co: [...co, t] }); if (coGioi(t) > 0) unlock(); };
  return (
    <div class="board b18-viec">
      <div class="board-head"><h3>Phần 4: bot biết đoán hướng</h3><span>Giả định bot đoán đúng hướng ở {pct(GIOI)} số lệnh</span></div>
      <p class="lead-in">Bot này vào lệnh khi thấy một <Term k="mauhinh">pattern</Term> trên biểu đồ. Kiểu scalping này thường đặt take-profit bằng stop-loss, nên lãi hay lỗ phụ thuộc vào win rate (<Page n="55" />). Giả sử nó giỏi thật và thắng {pct(GIOI)} số lệnh. Bạn đặt hai mức đó ở mấy điểm thì bot có lãi?</p>
      <div class="controls"><Segments label="Take-profit và stop-loss đều bằng" value={t} options={CO.map((v) => ({ v, ten: diem(v) }))} onChange={setT} /></div>
      <div class="actions"><button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={chay}>{da ? 'Đã chạy mức này' : `Chạy bot ở mức ${t} điểm`}</button>
        {da && !unlocked && <span class="hint">Vẫn lỗ. Theo bạn, đặt gần hơn hay xa hơn thì phí đỡ nặng hơn?</span>}</div>
      {co.length > 0 && <NhatKy label="Các mức đã chạy" cot={['Mức', 'Phí so với take-profit', 'Win rate để hòa vốn', 'Trung bình mỗi lệnh']}
        dong={CO.filter((v) => co.includes(v)).map((v) => ({ id: v, tone: mau(coGioi(v)), o: [diem(v), pct(PHI / v), pct(hoaVon(v, v), 1), `${signed(coGioi(v), 2)} điểm`] }))} />}
      {unlocked && <div class="verdict">
        <p><b>Vẫn bot đó, nhưng đặt hai mức quá gần thì phí ăn hết lãi.</b> Ở mức 1 điểm, bot phải thắng {pct(hoaVon(1, 1), 1)} số lệnh mới hòa vốn, còn ở mức 8 điểm chỉ cần {pct(hoaVon(8, 8), 1)}. Bảng này giả định rằng đặt xa bao nhiêu thì bot vẫn đoán đúng {pct(GIOI)}. Ngoài đời chưa chắc được như vậy, nên bạn phải đo lại win rate ở từng mức.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>}
    </div>
  );
}

const PHIEU_CHU = { xu: 'khoảng một phần triệu', hiem: 'khoảng 1%', ba: 'khoảng một phần ba', chac: 'trên 90%' };
export default function Bai18() {
  return (
    <LessonShell id={18}
      intro={
        <div class="prose">
          <p>Có người chào bán cho bạn một bot <Term k="luotsong">scalping</Term> trên hợp đồng VN30 với giá 15 triệu đồng. Theo sao kê, 20 lệnh gần nhất của bot đều thắng, lệnh nào cũng lãi 1 <Term k="diem">điểm</Term>.</p>
          <p>Ở cuối trang có dòng chữ nhỏ: <Term k="chotloi">take-profit</Term> 1 điểm, <Term k="catlo">stop-loss</Term> 19 điểm, phí {num(PHI, 2)} điểm mỗi <Term k="vonggiaodich">round trip</Term>.</p>
          <p>Trước khi trả tiền, bạn thử đặt ngược câu hỏi: nếu bot này chẳng biết gì, chỉ vào lệnh ngẫu nhiên trên một thị trường cũng lên xuống ngẫu nhiên, thì sao?</p>
        </div>
      }
      slip={{
        title: 'Một bot vào lệnh ngẫu nhiên có bao nhiêu khả năng thắng cả 20 lệnh đầu?',
        options: [
          { id: 'xu', text: 'Khoảng một phần triệu, như tung đồng xu ra mặt ngửa 20 lần liền' },
          { id: 'hiem', text: 'Khoảng 1%, hiếm nhưng thỉnh thoảng cũng gặp' },
          { id: 'ba', text: 'Khoảng một phần ba' },
          { id: 'chac', text: 'Trên 90%, gần như bot nào cũng làm được' },
        ],
        say: (g) => PHIEU_CHU[g],
      }}
      sim={(p) => <Bot {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'ba' && 'Bạn đoán đúng. '}
            {g === 'xu' && 'Tung đồng xu thì đúng là một phần triệu. '}
            {g === 'hiem' && 'Con số thật cao hơn 1% rất nhiều. '}
            {g === 'chac' && 'Trên 90% chỉ là khả năng thắng của từng lệnh. '}
            Khi giá lên xuống ngẫu nhiên, nó thường chạm mức gần trước mức xa. Ở đây mỗi lệnh có 19 ÷ (1 + 19) = 95% khả năng thắng, và thắng liền 20 lệnh thì còn khoảng 36%.
          </p>
          <p>Vậy chỉ cần đặt stop-loss thật xa là có <Term k="tylethang">win rate</Term> cao. Đổi lại, một lệnh thua sẽ xóa lãi của 34 lệnh thắng. Sách cũng cảnh báo một lần lỗ lớn có thể xóa sạch lãi của hàng trăm lệnh (<Page n="56" />).</p>
          <p>Con số bạn nên hỏi là <Term k="hoavon">break-even win rate</Term>, bằng (stop-loss + phí) ÷ (take-profit + stop-loss). Bot này cần 97,2%, nên thắng 95% vẫn lỗ.</p>
          <p>Sách kể ba kiểu scalping: đặt lệnh hai bên như bài 17, vào lệnh theo pattern, và mua cổ phiếu tốt rồi chờ giá nhích lên. Kiểu cuối ở Việt Nam thường đợi lãi 2% mới chốt, vì phí cao và phải chờ cổ phiếu về (<Page n="55" />).</p>
          <p>Mỗi lệnh lãi rất mỏng nên phí, thanh khoản và độ dao động quyết định kết quả. Muốn scalping trên phái sinh, bạn còn cần <Term k="api">API</Term> ổn định và dữ liệu tốt (<Page n="56" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Công thức break-even win rate dùng được cho mọi thuật toán. Ở bước 4, bạn sẽ trừ phí ở từng round trip rồi mới xem win rate.</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
          <HienNay k="api-noi-nao-mo" />
        </>
      }
    />
  );
}
