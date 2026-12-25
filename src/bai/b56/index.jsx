import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Choices, HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { num, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { DO, DUNG, GIA, KIEM, LOI_GIAI, MAT, MAU, NHIP, chayBot, docDo, taiKhoan, tomTat } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b56.css';

const GOC = chayBot('goc'), CHI_B = chayBot('b');
const TEN_DONG = { A: 'dòng A, lấy giá', B: 'dòng B, tính trung bình', C: 'dòng C, gửi lệnh mua', D: 'dòng D, ghi nhớ vị thế' };
const DONG = Object.fromEntries(MAU.split('\n').flatMap((d) => { const m = d.match(/^\s*(.*?)\s+# ([A-D])$/); return m ? [[m[2], m[1]]] : []; }));
const giuChu = (v) => (v === 0 ? '0' : v > 0 ? `long ${v}` : `short ${-v}`);

function PhieuDong({ value, onChange, disabled }) {
  return (
    <>
      <pre class="b56-ma" tabIndex={0} aria-label="Code của con bot">{MAU.trimEnd()}</pre>
      <Choices name="dong-56" legend="Chọn một dòng" value={value} onChange={onChange} disabled={disabled}
        options={['A', 'B', 'C', 'D'].map((d) => ({ id: d, text: <>Dòng {d}: <code class="b56-code">{DONG[d]}</code></> }))} />
    </>
  );
}

const CHUYEN = {
  1: <><b>Nhịp 1: bot mua ngay.</b> Mới có một giá mà dòng B đã chia cho 20, nên “trung bình” chỉ ra {num(GOC.tb[0])}. Giá nào cũng cao hơn con số đó.</>,
  21: <><b>Nhịp 21: bot bán ra.</b> Từ nhịp này, dòng B cộng 21 giá nhưng vẫn chia cho 20. Kết quả cao hơn trung bình thật khoảng 5% và luôn nằm trên giá.</>,
  119: <><b>Suốt 98 nhịp vừa rồi, bot không làm gì.</b> Muốn mua thì giá phải vượt một con số cao hơn trung bình thật tới 5%. Nhìn từ ngoài vào, bạn sẽ tưởng bot đang kiên nhẫn chờ tín hiệu.</>,
  120: <><b>Nhịp 120: mạng đứt.</b> Dòng A hỏi giá mà không đặt timeout, nên bot đứng chờ mãi ở đó. Màn hình không in ra lỗi nào.</>,
  300: <><b>Hết phiên.</b> Mạng đã có lại từ nhịp {MAT[MAT.length - 1] + 1} mà bot vẫn kẹt ở dòng A. Cả ngày nó chỉ gửi hai lệnh, và cả hai đều dựa trên một con số tính sai.</>,
};

function PhatLai({ toi, keep, guess, dat }) {
  const n = Math.min(toi, 119), xa = toi > 21, gia = toi ? GIA[Math.min(toi, NHIP) - 1] : null;
  const tk = taiKhoan(GOC.lenh)[toi], dau = xa ? 21 : 1;
  const ke = DUNG.find((d) => d > toi), p = useTien(toi, 900), truoc = DUNG[DUNG.indexOf(toi) - 1] ?? dau; // đường chạy tiếp từ chỗ dừng trước
  const day = (ds, het) => ds.slice(dau - 1, het).map((v, i) => [dau + i, v]);
  return (
    <div class="board">
      <div class="board-head"><h3>Ngày đầu tiên của bot</h3><span>Giá mô phỏng, {NHIP} nhịp</span></div>
      {!dat && (
        <>
          <figure>
            <figcaption>Giá hợp đồng tương lai VN30 (nét liền) và trung bình do bot tính ra (nét chấm), đơn vị là điểm.</figcaption>
            <LineChart height={220} den={p === 1 ? undefined : giua(truoc, toi, p)} label={toi ? `Nhịp ${toi}: giá ${num(gia, 1)}${toi < 120 ? `, bot tính ra trung bình ${num(GOC.tb[n - 1], 1)}` : ', bot đã treo'}.` : 'Bot chưa chạy.'}
              series={toi ? [{ id: 'gia', name: 'giá', tone: 'white', points: day(GIA, toi) }, { id: 'tb', name: 'trung bình bot tính', tone: 'dash', points: day(GOC.tb, n) }] : []}
              marks={toi >= 120 ? [{ x: 120, label: 'mạng đứt' }] : []} tipX={(v) => <em>Nhịp {num(v)}</em>}
              x={xa ? { min: 21, max: NHIP, ticks: [21, 100, 200, 300], fmt: (v) => num(v), label: 'Nhịp' } : { min: 0, max: 25, ticks: [0, 5, 10, 15, 20, 25], fmt: (v) => num(v), label: 'Nhịp' }}
              y={xa ? { min: 1840, max: 2030, ticks: [1850, 1900, 1950, 2000], fmt: (v) => num(v), tip: (v) => num(v, 1) } : { min: 0, max: 2100, ticks: [0, 500, 1000, 1500, 2000], fmt: (v) => num(v), tip: (v) => num(v, 1) }} />
          </figure>
          <div class="stats b56-ba">
            <Stat label="Nhịp" value={toi || 'chưa chạy'} note={toi >= 120 ? 'bot treo từ nhịp 120' : ''} />
            <Stat label="Trung bình bot tính" value={toi === 0 ? 'chưa có' : num(GOC.tb[n - 1])} note={toi ? `giá đang là ${num(gia)}` : ''} />
            <Stat label="Tài khoản đang giữ" value={giuChu(tk)} note="hợp đồng" />
          </div>
        </>
      )}
      {toi > 0 && <p class="verdict" aria-live="polite">{CHUYEN[toi]}</p>}
      {toi >= 1 && toi < NHIP && <p class="hint">{guess === 'B' ? 'Bạn đoán đúng: dòng B gây lỗi ngay ở nhịp đầu tiên.' : `Bạn đoán ${TEN_DONG[guess]}. Thực ra lỗi đầu tiên đến từ dòng B, ngay ở nhịp 1.`}</p>}
      {ke && <button type="button" class="btn led solid" onClick={() => keep({ toi: ke })}>{toi === 0 ? 'Bật bot' : ke === NHIP ? 'Chờ tới hết phiên' : `Chạy tới nhịp ${ke}`}</button>}
    </div>
  );
}

function BaBot({ cua, xem, keep, read, kq }) {
  const ban = { lenh: cua ?? [], chet: null };
  const ds = [['goc', 'Bot gốc', GOC], ['b', 'Chỉ sửa dòng B', CHI_B], ...(cua ? [['ban', 'Bot của bạn', ban]] : [])].map(([id, ten, x]) => ({ id, ten, chet: x.chet, tk: taiKhoan(x.lenh), ...tomTat(x) }));
  const x = ds.find((d) => d.id === xem) ?? ds[ds.length - 1];
  const LOI = {
    goc: <><b>Bot gốc gần như vô hại.</b> Vì tính sai trung bình, nó chỉ làm đúng một <Term k="vonggiaodich">round trip</Term> rồi ngồi im, nên không ai nhận ra bên trong còn hai lỗi nữa.</>,
    b: <><b>Sửa đúng một dòng, bot lại nguy hiểm hơn.</b> Giờ nó mới thật sự mua bán. Lệnh mua ở nhịp 71 bị từ chối mà nó vẫn ghi là đã mua, nên lần bán tiếp theo lại mở ra một vị thế <Term k="vitheban">short</Term>. Lúc mạng đứt, tài khoản đang {giuChu(ds[1].cuoi)}, và nếu cứ để vậy tới hết phiên thì kết quả là {signed(ds[1].lai, 1)} điểm. Hôm khác con số này có thể dương, nhưng đó chỉ là may. Khi thử với 3.000 ngày giá khác, cứ 100 ngày thì có 63 ngày bot treo và bỏ lại một vị thế đang mở.</>,
    ban: <><b>Bot của bạn chạy đủ {NHIP} nhịp và lúc nào cũng biết tài khoản đang giữ gì.</b> Trừ phí và <Term k="truotgia">slippage</Term> thì kết quả là {signed(ds[2]?.lai ?? 0, 1)} điểm. Giá ở đây đi ngẫu nhiên nên luật mua bán này không có lợi thế: qua 3.000 ngày giá khác, mỗi ngày bot lỗ trung bình 15 điểm, gần đúng bằng tiền phí và slippage. Code chạy đúng chưa có nghĩa là luật có lãi.</>,
  };
  return (
    <div class="board" ref={kq} tabIndex={-1}>
      <div class="board-head"><h3>Ba con bot trong cùng một ngày</h3><span>Ngày này do web dựng sẵn để có đủ các sự cố</span></div>
      <Segments label="Xem tài khoản của" value={x.id} onChange={(v) => keep({ xem: v })} options={ds.map((d) => ({ v: d.id, ten: d.ten }))} />
      <figure>
        <figcaption>Số hợp đồng tài khoản đang giữ. Vạch vàng là 0, còn dưới vạch là đang short.</figcaption>
        <LineChart height={180} label={`${x.ten}: chạy được ${x.song} nhịp, cuối ngày tài khoản giữ ${giuChu(x.cuoi)} hợp đồng.`}
          series={[{ id: 'tk', name: 'hợp đồng', tone: 'white', points: x.tk.flatMap((v, i) => (i && x.tk[i - 1] !== v ? [[i, x.tk[i - 1]], [i, v]] : [[i, v]])) }]}
          refs={[0]} marks={x.chet ? [{ x: x.chet, label: 'bot treo' }] : []} tipX={(v) => <em>Nhịp {num(v)}</em>}
          x={{ min: 0, max: NHIP, ticks: [0, 100, 200, 300], fmt: (v) => num(v), label: 'Nhịp' }} y={{ min: -1.4, max: 1.6, ticks: [-1, 0, 1], fmt: (v) => signed(v) }} />
      </figure>
      <div class="table-scroll">
        <table class="quote b56-bang">
          <caption class="sr">So sánh ba con bot trong cùng một ngày</caption>
          <thead><tr><th scope="col">Bot</th><th scope="col">Nhịp chạy được</th><th scope="col">Lệnh bị từ chối</th><th scope="col">Cuối ngày giữ</th><th scope="col">Lãi sau phí (điểm)</th></tr></thead>
          <tbody>{ds.map((d) => <tr key={d.id}><th scope="row">{d.ten}</th><td>{num(d.song)}</td><td>{d.tuChoi} trên {d.gui}</td><td>{giuChu(d.cuoi)}</td><td>{signed(d.lai, 1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p class="verdict" aria-live="polite">{LOI[x.id]}</p>
      <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
    </div>
  );
}

function SuaBot({ guess, play, keep, unlock, unlocked, read }) {
  const toi = play?.toi ?? 0, dat = play?.dat;
  const [dangDo, setDangDo] = useState(false);
  const kq = useRef(null), ma = useRef(play?.ma ?? MAU);
  // Đạt hết các test thì cho chính con bot đó chạy lại cả ngày để lấy danh sách lệnh.
  const xong = async () => {
    setDangDo(true);
    const r = await chayPython({ code: ma.current + DO });
    setDangDo(false);
    keep({ dat: true, cua: docDo(r.in) ?? undefined, xem: 'b' });
    unlock();
    setTimeout(() => kq.current?.focus({ preventScroll: true }), 0);
  };
  return (
    <>
      <div class="lead">
        <h2>{toi < NHIP ? 'Cho bot chạy thử một ngày' : 'Sửa bot để nó chạy được trọn ngày'}</h2>
        <p>{toi < NHIP ? 'Bot chạy trên một sàn giả lập, trong một ngày có lúc mạng đứt và có lúc sàn từ chối lệnh vì quá tải. Bạn sẽ đi qua từng thời điểm đáng chú ý.' : 'Bạn giữ nguyên ý tưởng giao dịch và hai lệnh mua, bán, chỉ sửa để bot tính đúng trung bình, không bị treo khi mạng đứt, và không tự coi như lệnh nào gửi đi cũng đã khớp.'}</p>
      </div>
      <PhatLai toi={toi} keep={keep} guess={guess} dat={dat} />
      {toi === NHIP && (
        <>
          <div class="b56-san">
            <h3>Sàn giả lập có ba hàm</h3>
            <dl>
              <div><dt><code>exchange.get_price(timeout=2)</code></dt><dd>Trả về giá hiện tại. Nếu quá 2 giây mà chưa có giá thì hàm ném ra <code>TimeoutError</code>. Nếu bạn không truyền <code>timeout</code> thì hàm chờ mãi.</dd></div>
              <div><dt><code>exchange.send("BUY", 1)</code></dt><dd>Gửi lệnh mua một hợp đồng. Muốn bán thì truyền <code>"SELL"</code>. Hàm không trả về gì, kể cả khi lệnh bị từ chối.</dd></div>
              <div><dt><code>exchange.position()</code></dt><dd>Trả về số hợp đồng mà tài khoản thật sự đang giữ. Số −1 nghĩa là đang <Term k="vitheban">short</Term> một hợp đồng.</dd></div>
            </dl>
          </div>
          <OMa khoa="b56-bot" tieuDe="Con bot cần sửa" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={18}
            goiY={[
              <>Dòng B sai ở hai chỗ: lấy thừa một giá, và vẫn tính khi chưa có đủ 20 giá. <code>prices[-N:]</code> mới lấy đúng N giá cuối. Còn khi chưa đủ giá thì bạn <code>return</code> sớm.</>,
              <>Ở dòng A, bạn truyền <code>timeout</code>, đặt lời gọi trong <code>try</code>, rồi bắt đúng <code>TimeoutError</code> và <code>return</code>. Nhịp sau bot lại được gọi, nên bạn không cần viết vòng lặp chờ.</>,
              'Dòng C không cho biết lệnh có khớp hay không, vậy mà dòng D vẫn ghi là đã mua. Hỏi ở đâu thì mới biết chắc tài khoản đang giữ gì?',
              <>Bạn bỏ hẳn <code>self.position</code>. Trước khi quyết định mua hay bán, hãy gọi <code>position = self.exchange.position()</code> rồi dùng biến đó trong hai câu <code>if</code>.</>,
            ]} />
        </>
      )}
      {dangDo && <p class="fine" role="status">Đang cho bot của bạn chạy lại cả ngày…</p>}
      {dat && <BaBot cua={play.cua} xem={play.xem ?? 'b'} keep={keep} read={read} kq={kq} />}
      {!unlocked && toi === NHIP && <p class="fine">Khi bot đạt cả năm test thì phần giải thích sẽ mở. Nếu bí, bạn có thể xem gợi ý, và sau ba lần chạy chưa đạt thì lời giải cũng mở.</p>}
    </>
  );
}

const MO_DAU = {
  B: 'Bạn đoán đúng, lỗi đầu tiên đến từ dòng B. Mới có một giá mà nó đã chia cho 20, nên bot mua ngay ở nhịp đầu.',
  A: 'Bạn đoán dòng A. Dòng này làm bot treo thật, nhưng tới nhịp 120 mạng mới đứt, còn dòng B thì sai ngay từ nhịp đầu.',
  C: 'Bạn đoán dòng C. Dòng này chỉ làm theo điều kiện ở phía trên, mà điều kiện đó sai ngay từ nhịp đầu vì dòng B.',
  D: 'Bạn đoán dòng D. Lỗi này nguy hiểm nhất nhưng chỉ lộ ra khi có lệnh bị từ chối, còn dòng B thì sai ngay từ nhịp đầu.',
};

export default function Bai56() {
  return (
    <LessonShell id={56}
      intro={
        <div class="prose">
          <p>Bạn đã thạo Python nên bài này bỏ qua câu hỏi “nên học ngôn ngữ nào”. Dưới đây là con bot mười tám dòng mà một bạn thực tập vừa gửi cho bạn. Bạn ấy định chiều nay cho nó chạy bằng tiền thật.</p>
          <p>Cứ mỗi nhịp, hàm <code class="b56-code">step</code> được gọi một lần và lấy về một giá. Nếu giá cao hơn trung bình 20 giá gần nhất thì bot mua một hợp đồng, còn nếu thấp hơn thì bot bán hợp đồng đó ra. Chạy thử thì Python không báo lỗi gì.</p>
        </div>
      }
      slip={{
        title: 'Khi bật bot lên, dòng nào sẽ gây lỗi đầu tiên?',
        render: (p) => <PhieuDong {...p} />,
        say: (g) => TEN_DONG[g],
      }}
      sim={(p) => <SuaBot {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Con bot có ba lỗi mà Python không báo gì, vì cú pháp đều đúng. Người viết chỉ quên tự hỏi: nếu chưa đủ giá, nếu mạng đứt, nếu lệnh bị từ chối thì sao? Tập đặt những câu hỏi như vậy là rèn tư duy lập trình. Sách coi tư duy này quan trọng hơn việc chọn ngôn ngữ, và nó cần thời gian (<Page n="219" />).</p>
          <p>Các trang dạy lập trình trên trình duyệt giúp bạn bắt đầu nhanh, nhưng không cho thấy chương trình chạy ra sao trên hệ thống thật (<Page n="221" />). Ô code vừa rồi cũng vậy, vì sàn giả lập chỉ có hai kiểu sự cố. Sàn thật còn có <Term k="khopmotphan">partial fill</Term>, phản hồi trễ và lệnh bị gửi trùng.</p>
          <p>Học ở lớp, học trực tuyến hay tự học đều được, miễn là bạn có mục tiêu rõ ràng. Ví dụ trong sách là viết được một chương trình Python đơn giản trong 6 tháng khi vẫn đi làm (<Page n="220–222" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Bạn nên giữ lại con bot vừa sửa. Nó chờ đủ dữ liệu rồi mới tính, có đặt timeout, và hỏi tài khoản trước khi ra lệnh. Công thức trung bình ở <Page n="241" /> của sách cũng cộng thừa một giá giống dòng B, bạn xem thêm ở trang <a href="#/dinh-chinh">Đính chính</a>.</p>
          <HienNay k="thu-vien-python" />
          <HienNay k="hoc-cs50" />
          <HienNay k="hoc-codeschool" />
        </>
      }
    />
  );
}
