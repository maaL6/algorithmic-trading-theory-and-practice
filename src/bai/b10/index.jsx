import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { banDuocTu, DICH, HAN_CS, motNam, NGAY, NGAY_NGAN, NHAT, PHI, PHI_NAY, PHIEU, tong, TT, tuan } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b10.css';

const TEN = { cs: 'cổ phiếu', ps: 'phái sinh', bo: 'không nhận' };
const SAY = { 'ca-ba': 'cả ba chạy phái sinh', ab: 'A và B chạy phái sinh, C chạy cổ phiếu', b: 'B chạy phái sinh, C chạy cổ phiếu, không nhận A', 'a-cs': 'A và C chạy cổ phiếu, B chạy phái sinh' };
const tone = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const trieu = (x, d = 1) => `${signed(x, d)} triệu`;
const buoi = (i) => `${i % 2 ? 'chiều' : 'sáng'} ${NGAY[i >> 1]}`;
const giong = (a, b) => ['a', 'b', 'c'].every((k) => a[k] === b[k]);

const ViSao = (id, cho, k) => {
  if (k.vi === 'khong-nhan') return 'không nhận';
  if (k.vi === 'khong-chon-duoc') return 'không chạy được';
  return `${num(k.vong)} round trip ${TEN[cho]}`;
};

function XepCho({ guess, play, keep }) {
  const xep = play?.xep ?? PHIEU[guess], lan = play?.lan ?? [];
  const nay = lan.at(-1), chay = nay && giong(nay, xep) ? nay : null;
  const t = chay ? tong(chay) : 0, p = useTien(nay && `${nay.a}/${nay.b}/${nay.c}`, 900); // vừa bấm chạy thì ba cột mọc dần
  return (
    <div class="board">
      <div class="board-head"><h3>Mỗi thuật toán được giao 100 triệu đồng</h3><span>Thuật toán mô phỏng, chưa tính <Term k="truotgia">slippage</Term></span></div>
      <div class="b10-xep">
        {TT.map((x) => <Segments key={x.id} label={`${x.ten}, ${x.lam}`} value={xep[x.id]} onChange={(v) => keep({ xep: { ...xep, [x.id]: v } })} options={['cs', 'ps', 'bo'].map((v) => ({ v, ten: { cs: 'Cổ phiếu', ps: 'Phái sinh', bo: 'Không nhận' }[v] }))} />)}
      </div>
      <div class="controls"><button type="button" class={`btn led ${chay ? '' : 'solid'}`} disabled={!!chay} onClick={() => keep({ xep, lan: [...lan.filter((l) => !giong(l, xep)), xep] })}>{chay ? 'Đổi chỗ một thuật toán để chạy lại' : 'Chạy một năm'}</button></div>
      {chay && (
        <div class="verdict">
          <Bars tien={p} label="Số tiền lãi hoặc lỗ của từng thuật toán sau một năm" fmt={(v) => trieu(v)} rows={TT.map((x) => { const k = motNam(x.id, chay[x.id]); return { id: x.id, ten: x.ten, v: k.con, tone: tone(k.con), note: ViSao(x.id, chay[x.id], k) }; })} />
          <p class="hint">{TT.map((x) => [x, motNam(x.id, chay[x.id])]).filter(([, k]) => k.vong).map(([x, k]) => `${x.id.toUpperCase()} lãi ${num(k.gop, 1)} triệu trước phí và trả ${num(k.phi, 1)} triệu thuế phí${k.vi === 'cho-hang' ? `, vì phải chờ cổ phiếu về nên chỉ làm được ${HAN_CS} round trip` : ''}.`).join(' ')}{chay.c === 'ps' && ' C không có gì để mua, vì hợp đồng VN30 là cả rổ, không chọn riêng từng công ty được.'}</p>
          <p class="b10-tong"><b>Với cách xếp {giong(chay, PHIEU[guess]) ? 'bạn đã chọn' : 'này'}, cả desk {t < 0 ? 'lỗ' : 'lãi'} {num(Math.abs(t), 1)} triệu.</b> {NHAT - t > 0.05 ? `Cách xếp tốt nhất hơn cách này ${num(NHAT - t, 1)} triệu.` : 'Không còn cách xếp nào tốt hơn.'}{chay.a === 'ps' && ` A chỉ lãi ${num(TT[0].lai, 2)}% mỗi round trip mà phải trả ${num(PHI.ps, 2)}% thuế phí.`}</p>
        </div>
      )}
    </div>
  );
}

function TuanThu({ play, keep }) {
  const ban = play?.ban ?? [], hut = play?.hut ?? null, quay = play?.quay ?? 0;
  const w = tuan(ban), cuoi = ban.at(-1) ?? 0;
  const bam = (i) => (i >= w.tu ? keep({ ban: [...ban, i], hut: null }) : keep({ hut: i }));
  const loi = hut !== null ? `Lệnh bán ${buoi(hut)} bị từ chối, vì cổ phiếu mua ${NGAY[w.muaNgay]} chưa về tài khoản.`
    : !ban.length ? 'Bạn vừa mua sáng thứ Hai. Hãy bấm vào buổi bạn muốn bán.'
      : w.het ? `Hết tuần, bạn làm được ${w.vong} round trip. ${w.vong < 2 ? 'Nếu bán sớm hơn thì được 2.' : 'Một tuần chỉ làm được tối đa như vậy.'}` : `Bạn đã bán ${buoi(cuoi)} rồi mua lại ngay. Muốn bán lần nữa thì bấm tiếp.`;
  return (
    <div class="board b10-cach">
      <div class="board-head"><h3>Tự thử một tuần: làm được mấy round trip?</h3><span>Thuế phí theo sách, tính trên 100 triệu</span></div>
      <div class="two">
        <section>
          <h3>Cổ phiếu</h3>
          <div class="b10-tuan" role="group" aria-label="Mười buổi trong tuần, bấm để đặt lệnh bán">
            {NGAY.map((d, i) => <span key={d} class="b10-ngay">{NGAY_NGAN[i]}</span>)}
            {[0, 1].flatMap((b) => NGAY.map((_, d) => {
              const i = d * 2 + b, daBan = ban.includes(i), mua = i === 0, qua = i <= cuoi;
              const chu = mua ? 'mua' : daBan ? (banDuocTu(d) > 9 ? 'bán' : 'bán, mua lại') : i === hut ? 'từ chối' : b ? 'chiều' : 'sáng';
              return <button key={i} type="button" class={`b10-o ${daBan || mua ? 'xong' : ''} ${i === hut ? 'hut' : ''}`} disabled={qua || (w.het && !daBan)} aria-label={`Bán ${buoi(i)}${daBan ? ', đã bán' : ''}`} onClick={() => bam(i)}>{chu}</button>;
            }))}
          </div>
          <p class="hint" aria-live="polite">{loi}</p>
          <div class="stats b10-hai"><Stat label="Số round trip" value={num(w.vong)} /><Stat label="Thuế phí" value={`${num(w.vong * PHI.cs, 2)} triệu`} note={`${num(PHI.cs, 2)}% mỗi round trip`} /></div>
          {(ban.length > 0) && <button type="button" class="btn led" onClick={() => keep({ ban: [], hut: null })}>Làm lại tuần này</button>}
        </section>
        <section class="b10-ps">
          <h3>Hợp đồng tương lai</h3>
          <p>Bạn có thể mở rồi đóng ngay trong sáng thứ Hai, muốn làm bao nhiêu round trip cũng được.</p>
          <button type="button" class="btn led solid" disabled={quay >= 10} onClick={() => keep({ quay: quay + 1 })}>Làm một round trip</button>
          <p class="hint" aria-live="polite">{quay < 3 ? `Bạn làm thêm ${3 - quay} round trip nữa rồi nhìn sang phần thuế phí.` : `${quay} round trip hết ${num(quay * PHI.ps, 2)} triệu. Mới tới lần thứ ba đã tốn hơn một round trip cổ phiếu.`}{quay >= 10 && ' Mười lần là đủ để thấy rồi.'}</p>
          <div class="stats b10-hai"><Stat label="Số round trip" value={num(quay)} /><Stat label="Thuế phí" value={`${num(quay * PHI.ps, 2)} triệu`} note={`${num(PHI.ps, 2)}% mỗi round trip`} /></div>
        </section>
      </div>
      {ban.length > 0 && quay >= 3 && <p class="lead-in">Với cổ phiếu, dù bán xong mua lại ngay thì cứ hai phiên mới xong một round trip. Một năm có 250 phiên nên cùng một khoản tiền chỉ làm được tối đa {HAN_CS} round trip. A cần tới 500 nên không chạy cổ phiếu được.</p>}
    </div>
  );
}

function CuuA({ play, keep, unlock, unlocked, read }) {
  const v = play?.v ?? 500, l = play?.l ?? 0.08, cuu = play?.cuu ?? false;
  const [vv, setV] = useState(v), [ll, setL] = useState(l);
  const ref = useRef(null);
  const k = motNam('a', 'ps', { vong: vv, lai: ll }), duong = (x) => [[0, 0], [1000, 1000 * (x - PHI.ps)]];
  const tha = (p) => { const n = { v: vv, l: ll, ...p }, dat = n.v * (n.l - PHI.ps) >= DICH - 1e-9; keep({ ...n, cuu: cuu || dat }); if (dat) { unlock(); setTimeout(() => ref.current?.focus({ preventScroll: true }), 0); } };
  const am = ll <= PHI.ps + 1e-9;
  return (
    <div class="board b10-cach">
      <div class="board-head"><h3>Cứu thuật toán A trên phái sinh</h3><span>Mô phỏng, 100 triệu tiền margin</span></div>
      <p class="lead-in">Người viết A năn nỉ: “Cho nó giao dịch nhiều hơn là có lãi thôi.” Bạn kéo hai thanh trượt, tìm cách để A còn lãi ít nhất {DICH} triệu một năm sau thuế phí.</p>
      <div class="two">
        <div class="b10-keo">
          <Slider label="Số round trip một năm" value={vv} min={50} max={1000} step={50} fmt={(x) => num(x)} onInput={setV} onChange={(x) => tha({ v: x })} />
          <Slider label="Lãi mỗi round trip, trước phí" value={ll} min={0.04} max={0.3} step={0.01} fmt={(x) => `${num(x, 2)}%`} onInput={setL} onChange={(x) => tha({ l: x })} />
          <div class="stats b10-hai">
            <Stat label="Thuế phí cả năm" value={`${num(k.phi, 0)} triệu`} note={`${num(vv)} × ${num(PHI.ps, 2)}%`} />
            <Stat label="Còn lại" value={trieu(k.con, 0)} tone={tone(k.con)} note={`lãi trước phí ${num(k.gop, 0)} triệu`} />
          </div>
        </div>
        <figure>
          <figcaption>Tiền lãi hoặc lỗ sau một năm, tính bằng triệu đồng, theo số round trip. Nét mờ là khi mỗi round trip lãi {num(TT[0].lai, 2)}% như ban đầu. Vạch vàng là mức hòa vốn.</figcaption>
          <LineChart height={250} label={`Khi mỗi round trip lãi ${num(ll, 2)}% trước phí, kết quả cả năm ${am ? 'không bao giờ vượt mức hòa vốn' : 'tăng dần theo số round trip'}.`}
            series={[{ id: 'goc', ghost: true, points: duong(0.08) }, { id: 'nay', name: `lãi ${num(ll, 2)}% mỗi round trip`, tone: tone(ll - PHI.ps ? (ll - PHI.ps) * 100 : 0), points: duong(ll), end: false }]}
            dots={[{ x: vv, y: k.con, tone: tone(k.con), big: true }]} tipX={(x) => <em>{num(x)} round trip</em>}
            x={{ min: 0, max: 1000, ticks: [0, 250, 500, 750, 1000], fmt: (x) => num(x), label: 'Số round trip một năm' }}
            y={{ min: -90, max: 190, ticks: [-60, 0, 60, 120, 180], fmt: (x) => num(x), tip: (x) => trieu(x, 0) }} refs={[0]} />
        </figure>
      </div>
      <div class="verdict" tabIndex={-1} ref={ref}>
        {!cuu
          ? <p>{am ? (ll < PHI.ps - 1e-9 ? `Mỗi round trip A đang lỗ ${num(PHI.ps - ll, 2)}%, nên càng giao dịch nhiều thì càng lỗ.` : 'Mỗi round trip A chỉ vừa đủ trả phí, nên giao dịch bao nhiêu lần cũng không có lãi.') : `Mỗi round trip giờ lãi ${num(ll - PHI.ps, 2)}% sau phí. Còn thiếu ${num(DICH - k.con, 0)} triệu nữa.`}</p>
          : <p><b>A chỉ sống được khi mỗi round trip lãi hơn 0,12% trước phí.</b> Giao dịch nhiều hơn chỉ nhân kết quả của một round trip lên, nên đang lỗ thì càng lỗ chứ không thể thành lãi. Người viết A phải tìm cách lãi nhiều hơn ở mỗi lần, nếu không thì nên bỏ A.</p>}
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
      </div>
    </div>
  );
}

function BanGiao(p) {
  const { play } = p;
  const da1 = (play?.lan ?? []).length > 0, da2 = da1 && ((play?.ban ?? []).length > 0 && (play?.quay ?? 0) >= 3 || play?.cuu);
  return (
    <>
      <div class="lead"><h2>Chạy thử cách xếp của bạn</h2><p>Ba thuật toán đang được xếp đúng như bạn đã chọn. Bạn chạy thử một năm, rồi đổi chỗ để tìm cách xếp lãi nhất.</p></div>
      <XepCho {...p} />
      {da1 && <TuanThu {...p} />}
      {da2 && <CuuA {...p} />}
      <p class="fine">Mọi phần trăm ở đây tính trên số tiền bạn bỏ ra: tiền mua cổ phiếu, hoặc tiền margin của hợp đồng tương lai. Lãi không cộng dồn vào vốn.</p>
      {!p.unlocked && <p class="fine">{!da1 ? 'Bấm “Chạy một năm” để sang phần sau.' : !da2 ? 'Bạn bán được cổ phiếu ít nhất một lần và làm ba round trip phái sinh thì sẽ sang phần sau.' : 'Khi bạn cứu được A, phần giải thích sẽ mở.'}</p>}
    </>
  );
}

const nay = Object.fromEntries([['a', 'ps'], ['b', 'ps'], ['c', 'cs']].map(([id, cho]) => [id, motNam(id, cho, { phi: PHI_NAY[cho] }).con]));
export default function Bai10() {
  return (
    <LessonShell id={10}
      intro={
        <div class="prose">
          <p>Có ba <Term k="thuattoan">thuật toán</Term> xin chạy ở desk của bạn. Mỗi thuật toán được giao 100 triệu và chỉ chạy trên một thị trường. Nếu chạy <Term k="coso">cổ phiếu</Term> thì mỗi <Term k="vonggiaodich">round trip</Term> tốn 0,35% thuế phí. Nếu chạy <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30 thì mỗi round trip tốn 0,12% số tiền <Term k="kyquy">margin</Term>.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Thuật toán</th><th scope="col">Round trip mỗi năm</th><th scope="col">Lãi mỗi round trip, trước phí</th></tr></thead>
              <tbody>{TT.map((t) => <tr key={t.id}><th scope="row">{t.id.toUpperCase()}</th><td>{num(t.vong)}</td><td class="up">{num(t.lai, 2)}%</td></tr>)}</tbody>
            </table>
          </div>
          <p>A kiếm từng nhịp giá nhỏ trong ngày. B đi theo xu hướng giá. C đọc <Term k="baocaotaichinh">báo cáo tài chính</Term> để chọn công ty.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Thuế phí của phái sinh chỉ bằng khoảng một phần ba. Bạn xếp thế nào?',
        options: [
          { id: 'ca-ba', text: 'Cả ba chạy phái sinh cho rẻ' },
          { id: 'ab', text: 'A và B chạy phái sinh, C chạy cổ phiếu' },
          { id: 'b', text: 'B chạy phái sinh, C chạy cổ phiếu, không nhận A' },
          { id: 'a-cs', text: 'A và C chạy cổ phiếu, B chạy phái sinh' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <BanGiao {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'b' && 'Bạn đã chọn đúng cách xếp lãi nhất, được 27,6 triệu. '}
            {g === 'ca-ba' && 'Phí mỗi lần rẻ mà cả desk vẫn lỗ 7 triệu, trong khi cách tốt nhất lãi 27,6 triệu. '}
            {g === 'ab' && 'Bạn xếp đúng B và C, chỉ sai ở A, nên cả desk lãi 7,6 triệu thay vì 27,6. '}
            {g === 'a-cs' && 'Bạn đưa A sang cổ phiếu, phí vừa cao hơn vừa phải chờ cổ phiếu về, nên cả desk lỗ 6,2 triệu. '}
            Phí cả năm bằng phí mỗi round trip nhân với số round trip. Phái sinh không giới hạn số lần giao dịch nên về lâu dài thường tốn phí hơn (<Page n="32" />).
          </p>
          <p>Thuật toán hay chọn phái sinh chủ yếu vì thời gian: mua cổ phiếu rồi phải chờ <Term k="t15">T+1,5</Term> mới bán được (<Page n="31" />). Dữ liệu cũng đơn giản hơn, phần lớn chỉ cần giá và khối lượng, còn C phải gom báo cáo của từng công ty (<Page n="31–32" />). Sách ước tính hơn 98% hệ thống ở Việt Nam chạy phái sinh (<Page n="31" />). Nhóm tác giả vẫn chạy cả hai, vì <Term k="phantichcoban">phân tích cơ bản</Term> có thế mạnh riêng, và kết hợp hai bên thì làm được chiến lược <Term k="trunglap">market-neutral</Term> (<Page n="33" />).</p>
          <p>Sách đặt 0,35% cạnh 0,12% (<Page n="32" />) mà không nói hai số này khác mẫu số: 0,35% tính trên giá trị cổ phiếu, còn 0,12% chỉ khớp khi tính trên margin. Cùng tính trên giá trị giao dịch thì phái sinh chỉ khoảng 0,025%, xem <a href="#/dinh-chinh">Đính chính</a>.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Desk của bạn sẽ giao dịch hợp đồng VN30. Tới bước 4, bạn nhớ ba điều: phí nhân theo số round trip, có thể vào ra ngay trong ngày, và dữ liệu chủ yếu là giá và khối lượng.</p>
          <p>Phần chơi dùng phí trong sách. Nếu tính bằng phí hiện nay ở bên dưới, tức {num(PHI_NAY.cs, 2)}% cho cổ phiếu và {num(PHI_NAY.ps, 2)}% số tiền margin cho phái sinh, thì A lỗ {num(-nay.a, 0)} triệu, B còn lãi {num(nay.b, 0)} triệu và C còn lãi {num(nay.c, 1)} triệu. Cách xếp lãi nhất vẫn như cũ.</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
          <HienNay k="chu-ky-thanh-toan" />
        </>
      }
    />
  );
}
