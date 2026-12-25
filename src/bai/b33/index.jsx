import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CHO, DO, KIEM, LOI_GIAI, LUAT, MAU, NHIEU_LENH, NHIP, SO_LENH, cham, chiCham, docDo, giaThat, lenhCua } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b33.css';

const DOAN = { ca: 'cả 100 lần', bay: 'khoảng 70 lần', bon: 'khoảng 40 lần', it: 'dưới 10 lần' };
const NHAC = { ca: 'bạn đoán lần nào cũng mua được', bay: 'bạn đoán khoảng 70 trên 100 lần', bon: 'bạn đoán khoảng 40 trên 100 lần', it: 'bạn đoán dưới 10 trên 100 lần' };
const LAI = { vang: (b) => signed(b * CHO.vang.buoc, 0), dong: (b) => signed(b * CHO.dong.buoc, 2) }, DON_VI = { vang: 'đồng', dong: 'điểm' };
const X = giaThat('vang', -CHO.vang.duoi);

function MotLenh({ o }) {
  const gia = o.gia.map((p) => giaThat('vang', p)), tran = Math.ceil(Math.max(...gia) / 200) * 200;
  return (
    <figure class="solo">
      <figcaption>Giá sau mỗi lần dữ liệu cập nhật. Vạch vàng là giá bạn đặt mua, {num(X)} đồng.</figcaption>
      <LineChart height={190} label={`Giá xuống thấp nhất ${num(Math.min(...gia))} đồng rồi lên, lần cuối là ${num(gia[NHIP - 1])} đồng.`}
        series={[{ id: 'gia', name: 'giá', tone: 'white', points: [[0, CHO.vang.goc], ...gia.map((v, i) => [i + 1, v])] }]} tipX={(v) => <em>Lần {num(v)}</em>}
        x={{ min: 0, max: NHIP, ticks: [0, 20, 40], fmt: (v) => num(v), label: 'Lần cập nhật' }}
        y={{ min: 24_800, max: tran, ticks: Array.from({ length: (tran - 24_800) / 200 + 1 }, (_, i) => 24_800 + i * 200), fmt: (v) => num(v), tip: (v) => `${num(v)} đồng` }} refs={[X]} />
    </figure>
  );
}

function BangLuat({ k, cua }) {
  const ds = lenhCua(k), c = cham(ds, LUAT.cham), t = cham(ds, LUAT.that), dv = LAI[k];
  const dong = [{ id: 'cham', o: ['Luật “chạm giá là khớp”', num(c.khop), num(c.ma), num(c.sot), dv(c.lai)] }];
  if (cua) dong.push({ id: 'ban', o: ['Hàm của bạn', num(cua[0]), num(cua[1]), num(cua[2]), dv(cua[3])] });
  dong.push({ id: 'that', o: ['Khớp thật', num(t.khop), '', '', dv(t.lai)] });
  return <div class="b33-bang"><NhatKy label={`So các cách tính khớp trên ${num(SO_LENH)} lệnh, ${CHO[k].ten.toLowerCase()}`} cot={['Cách tính', 'Số lệnh khớp', 'Khớp ảo', 'Bỏ sót', `Lãi mỗi lệnh (${DON_VI[k]})`]} dong={dong} /></div>;
}

function KhopLenh({ guess, play, keep, unlock, unlocked, read }) {
  const p = { lenh: 0, mo: false, dem: false, chang: 1, cho: 'vang', ...play };
  const ds = useMemo(() => lenhCua('vang'), []), chi = useMemo(() => chiCham(ds), [ds]), o = chi[p.lenh];
  const mua = chi.filter((x) => x.that).length, c = cham(ds, LUAT.cham), t = cham(ds, LUAT.that);
  const [dangDo, setDangDo] = useState(false), moDan = useTien(p.mo, 900);
  const dau = useRef(null), kq = useRef(null), ma = useRef(play?.ma ?? MAU);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start' }); }, 0);

  // Qua hết ca kiểm thì chạy lại chính hàm đó trên hai thị trường, 1.000 lệnh mỗi bên.
  const xong = async () => {
    setDangDo(true);
    let r = null;
    try { r = docDo((await chayPython({ code: ma.current + DO() })).in); } catch { /* máy Python hỏng thì vẫn mở phần giải thích */ }
    setDangDo(false);
    keep({ dat: true, cua: r ?? undefined });
    unlock();
    toi(kq);
  };

  if (p.chang === 1) return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        {p.dem ? <>
          <h2>Đếm trên cả {num(SO_LENH)} lệnh</h2>
          <p>Vẫn là lệnh mua ở {num(X)} đồng, nhưng lần này bạn đặt {num(SO_LENH)} lần, mỗi lần vào một đoạn giá khác nhau. Lệnh nào báo cáo ghi là đã khớp mà thực tế chưa tới lượt thì gọi là khớp ảo.</p>
        </> : <>
          <h2>Lệnh này có khớp không?</h2>
          <p>Dưới đây là bốn lệnh mà giá xuống đúng {num(X)} đồng rồi quay lên. Báo cáo backtest ghi cả bốn lệnh đều “đã mua”. Bạn hãy mở <Term k="solenh">order book</Term> lúc đó ra xem có đúng vậy không.</p>
        </>}
      </div>
      <div class="board">
        <div class="board-head"><h3>Mua ở {num(X)} đồng</h3><span>Cổ phiếu ít người giao dịch, dữ liệu mô phỏng</span></div>
        {!p.dem ? (
          <>
            <div class="controls"><Segments label="Xem lệnh" value={p.lenh} onChange={(v) => keep({ lenh: v })} options={[0, 1, 2, 3].map((v) => ({ v, ten: `Lệnh ${v + 1}` }))} /></div>
            <MotLenh o={o} />
            {p.mo ? (
              <>
                <figure class="solo">
                  <figcaption>Ở đúng mức giá {num(X)} đồng, tính theo lô 100 cổ phiếu</figcaption>
                  <Bars label="Hàng chờ và khối lượng đã khớp" fmt={(v) => num(v)} tien={moDan} max={CHO.vang.cho} rows={[{ id: 'truoc', ten: 'Đang chờ trước bạn', v: o.truoc }, { id: 'khop', ten: 'Đã khớp ở giá này', v: o.taiX }]} />
                </figure>
                <p class="verdict" aria-live="polite"><b>{o.that ? 'Đã tới lượt bạn nên lệnh khớp thật.' : `Lệnh chưa tới lượt. Khi giá quay lên, vẫn còn ${num(o.truoc - o.taiX)} lô xếp trước bạn.`}</b> Còn báo cáo thì ghi là bạn đã mua và đang {o.cuoi > 0 ? `lãi ${num(o.cuoi * CHO.vang.buoc)} đồng` : o.cuoi < 0 ? `lỗ ${num(-o.cuoi * CHO.vang.buoc)} đồng` : 'hòa vốn'} mỗi cổ phiếu.</p>
                <button type="button" class="btn led solid" onClick={() => { keep({ dem: true }); toi(dau); }}>Đếm trên cả {num(SO_LENH)} lệnh</button>
              </>
            ) : <button type="button" class="btn led solid" onClick={() => keep({ mo: true })}>Mở order book lúc đó</button>}
          </>
        ) : (
          <>
            <div class="stats b33-ba">
              <Stat label="Giá chỉ chạm rồi quay lên" value={`${num(chi.length)} lệnh`} note={`trong ${num(SO_LENH)} lệnh đã đặt`} />
              <Stat label="Trong đó bạn mua được" value={`${num(mua)} lệnh`} note={NHAC[guess]} />
              <Stat label="Khớp ảo trong báo cáo" value={`${num(c.ma)} lệnh`} note={`trung bình lãi ${num(Math.round(c.laiMa * CHO.vang.buoc))} đồng mỗi cổ phiếu`} />
            </div>
            <BangLuat k="vang" />
            <p class="verdict"><b>Khớp ảo rơi đúng vào những lệnh đẹp nhất.</b> Khi giá chạm {num(X)} rồi quay lên thì bạn không mua được. Còn khi giá đi tiếp xuống dưới thì bạn mua được, và hơn nửa số lệnh đó đang lỗ. Vì vậy báo cáo ghi trung bình {LAI.vang(c.lai)} đồng mỗi cổ phiếu, còn các lệnh khớp thật thì trung bình là {LAI.vang(t.lai)} đồng. Nếu chạy tới 60.000 lệnh, hai con số này là khoảng 0 và {signed(NHIEU_LENH.that, 0)}.</p>
            <button type="button" class="btn led solid" onClick={() => { keep({ chang: 2 }); toi(dau); }}>Sửa hàm khớp lệnh</button>
          </>
        )}
      </div>
      {!unlocked && <p class="fine">Phần giải thích sẽ mở khi bạn sửa xong hàm khớp lệnh.</p>}
      <p class="fine">Lãi mỗi lệnh là giá ở lần cập nhật thứ {NHIP} trừ đi giá đặt, chưa trừ phí. Giá trong mô phỏng đi ngẫu nhiên, không có xu hướng. {!p.dem && 'Bốn lệnh ở trên là bốn lệnh đầu tiên gặp tình huống này, web không chọn lọc gì.'} {p.dem && `Mô phỏng giả định trước bạn có từ 0 tới ${num(CHO.vang.cho)} lô đang chờ, và mỗi lần giao dịch khớp từ 1 tới ${CHO.vang.kl} lô.`}</p>
    </>
  );

  const xem = p.cua?.[p.cho];
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Sửa hàm khớp lệnh</h2>
        <p>Hàm <code class="b33-ten">fill</code> đang dùng luật “chạm giá là khớp” và mới chỉ xử lý lệnh mua. Bấm Chạy để xem nó không đạt những test nào, rồi viết lại theo ba luật sau:</p>
        <ul class="b33-luat">
          <li>Lệnh mua chỉ khớp khi giá xuống thấp hơn giá đặt. Lệnh bán thì ngược lại, giá phải lên cao hơn giá đặt.</li>
          <li>Giá có trước lúc đặt lệnh, hoặc trong đúng giây đó, thì không tính.</li>
          <li>Số hợp đồng khớp được không vượt quá khối lượng của <Term k="tick">tick</Term> đó.</li>
        </ul>
      </div>
      <OMa khoa="b33-khop" tieuDe="Hàm fill" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={16}
        goiY={[
          'Khi giá chỉ bằng đúng giá đặt, lệnh của bạn vẫn phải xếp hàng và chưa chắc tới lượt. Còn khi giá đã xuống thấp hơn, mọi người chờ ở mức giá của bạn đều đã khớp xong.',
          <>Kiểm tra thời gian trước tiên: nếu <code>tick["time"] &lt;= order["placed_at"]</code> thì trả về 0 ngay.</>,
          'Với lệnh bán, dấu so sánh đảo ngược lại: giá thị trường phải cao hơn giá đặt.',
          <>Với <Term k="khopmotphan">partial fill</Term>, lấy số nhỏ hơn giữa <code>order["remaining"]</code> và <code>tick["volume"]</code>.</>,
        ]} />
      {dangDo && <p class="fine" role="status">Đang chạy hàm của bạn trên {num(2 * SO_LENH)} lệnh…</p>}
      {p.dat && (
        <div class="board" ref={kq} tabIndex={-1}>
          <div class="board-head"><h3>Hàm của bạn trên hai thị trường</h3><span>Mô phỏng, {num(SO_LENH)} lệnh mua mỗi bên</span></div>
          <div class="controls"><Segments label="Thị trường" value={p.cho} onChange={(v) => keep({ cho: v })} options={['vang', 'dong'].map((v) => ({ v, ten: CHO[v].ten }))} /></div>
          <BangLuat k={p.cho} cua={xem} />
          {xem ? (
            <p class="verdict" aria-live="polite">{p.cho === 'vang'
              ? <><b>Khớp ảo giảm từ {num(c.ma)} xuống {num(xem[1])} lệnh, đổi lại hàm bỏ sót {num(xem[2])} lệnh.</b> Ở cổ phiếu vắng, mỗi lần dữ liệu cập nhật chỉ ứng với một giao dịch, nên gần như không có gì bị giấu đi.</>
              : <><b>{xem[1] === 0 ? 'Không còn khớp ảo' : `Khớp ảo còn ${num(xem[1])} lệnh`}, nhưng hàm bỏ sót {num(xem[2])} lệnh đã khớp thật.</b> Ở đây, giữa hai lần cập nhật có tới {CHO.dong.an} giao dịch. Có lúc giá xuống tới mức bạn đặt, khớp cho bạn, rồi quay lên trước khi dữ liệu kịp ghi lại. Luật “chạm giá là khớp” lại ra số gần thật hơn, vì khớp ảo và lệnh bỏ sót bù trừ cho nhau. Luật của bạn cho kết quả xấu hơn thật một chút, nên ít ra báo cáo không làm bạn lạc quan quá mức.</>}</p>
          ) : <p class="hint">Web chưa đo được, vì hàm của bạn báo lỗi hoặc chạy quá lâu khi nhận 2.000 lệnh, mỗi lệnh 1 hợp đồng. Bạn sửa lại rồi bấm Chạy để đo lần nữa.</p>}
          <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
        </div>
      )}
      {!unlocked && <p class="fine">Khi hàm đạt cả bảy test thì phần giải thích sẽ mở. Nếu bí, bạn có thể xem gợi ý, và sau ba lần chạy chưa đạt thì lời giải cũng mở.</p>}
    </>
  );
}

const MO_DAU = {
  ca: 'Bạn đoán lần nào cũng mua được, đúng như luật mà báo cáo đang dùng.',
  bay: 'Bạn đoán khoảng 70 lần, cao hơn thực tế rất nhiều.',
  bon: 'Bạn đoán khoảng 40 lần, vẫn cao hơn thực tế nhiều.',
  it: 'Bạn đoán đúng, chỉ được dưới 10 lần.',
};

export default function Bai33() {
  return (
    <LessonShell id={33}
      intro={
        <div class="prose">
          <p>Muốn chạy <Term k="kiemthu">backtest</Term> thì phải có một <Term k="ctckgialap">broker giả lập</Term> để khớp lệnh. Thuật toán trong bài này đặt <Term k="lenhlo">limit order</Term> mua một cổ phiếu ít người giao dịch ở đúng 24.900 đồng, trong khi giá đang là 25.000. Ở mức 24.900 đã có người đặt mua trước bạn, trung bình khoảng 1.000 <Term k="logiaodich">lô</Term>, mà mỗi lần giao dịch chỉ khớp chừng 10 lô.</p>
          <p>Theo dữ liệu, giá xuống đúng 24.900 đồng rồi quay lên. Hàm khớp lệnh trong broker giả lập báo là đã mua được.</p>
        </div>
      }
      slip={{
        title: 'Nếu tình huống này lặp lại 100 lần, ngoài đời bạn mua được mấy lần?',
        options: [
          { id: 'ca', text: 'Cả 100 lần, vì giá đã xuống tới mức tôi đặt' },
          { id: 'bay', text: 'Khoảng 70 lần' },
          { id: 'bon', text: 'Khoảng 40 lần' },
          { id: 'it', text: 'Dưới 10 lần' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <KhopLenh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Trong mô phỏng, giá chỉ chạm 161 lần và bạn mua được đúng 1 lần, vì ở cùng mức giá, ai đặt trước được khớp trước. Nếu trước bạn trung bình chỉ có 50 lô thì bạn mua được khoảng {NHIEU_LENH.choNgan} lần trong 100.</p>
          <p>Sách lấy ví dụ một luật chặt hơn: lệnh mua ở giá X chỉ khớp khi giá thị trường nhỏ hơn X (<Page n="117" />). Luật này bỏ sót vài lệnh do <Term k="khopkhongthay">dữ liệu khớp không quan sát được</Term>. Phần khớp đó có lợi cho limit order và bất lợi cho <Term k="lenhthitruong">market order</Term>.</p>
          <p>Module backtest gồm ba phần: broker giả lập, code thuật toán và báo cáo (<Page n="115" />). Broker giả lập cũng phải từ chối lệnh khi tài khoản thiếu tiền. Khi chạy thật, bạn thay nó bằng broker thật và giữ nguyên code thuật toán. Mọi thuật toán nên dùng chung một module để so được với nhau (<Page n="116" />).</p>
          <p>Báo cáo nào cũng cần có <Term k="duongvon">equity curve</Term>, <Term k="mdd">max drawdown</Term>, <Term k="sharpe">Sharpe ratio</Term>, chuỗi thua dài nhất và lịch sử từng lệnh (<Page n="115–116" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Giờ tới thuật toán của chính bạn, thuật toán bạn mang theo qua chín bước. Bạn chạy nó qua bước backtest, với mức chi phí đã chọn ở bài 32. Nếu chưa chọn thì bạn chọn ngay bên dưới.</p>
          <p class="fine">Bản tiếng Anh của sách ghi điều kiện khớp là “nhỏ hơn hoặc bằng X”, tức là luật “chạm giá là khớp”. Bài này theo bản tiếng Việt.</p>
          <ChayBuoc n={4} />
        </>
      }
    />
  );
}
