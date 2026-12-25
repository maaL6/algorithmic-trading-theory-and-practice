import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { useWidth } from '../../core/app.jsx';
import { useBan } from '../../ban/ban.jsx';
import { NgauNhien } from '../../pages/ban.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { chayLuat, chiaCot, cuoi, DEM, DOAN_BUA, duong, giaCua, KHUNG, loai, NHAN_RA, SAU, SO_MA, SO_XAO, THAT, TRAM, xao } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b49.css';

const MOI = { chon: [], xao: [] };
const tone = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const DoanSo = (p) => <Slider min={0} max={100} step={1} label="Số mã tăng hoặc giảm hơn 15%, trong 100 mã" fmt={(v) => `${num(v)} mã`} {...p} />;

function Duong({ gia, lop, lo, hi, p = 1, class: c }) {
  const y = (v) => 58 - ((v - lo) / (hi - lo)) * 56;
  const d = gia.slice(0, Math.max(2, Math.ceil(gia.length * p))).map((v, i) => `${i ? 'L' : 'M'}${((i / (gia.length - 1)) * 200).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return <svg class={c} viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><line class="ref" x1="0" x2="200" y1={y(100)} y2={y(100)} /><path class={`line ${lop}`} d={d} /></svg>;
}

function Tuong({ guess, p }) {
  const xa = Math.abs(guess - DEM.tong);
  return (
    <>
      <div class="b49-tuong" role="img" aria-label={`Biểu đồ của 100 mã ngẫu nhiên: ${DEM.up} mã tăng hơn 15%, ${DEM.down} mã giảm hơn 15%, ${100 - DEM.tong} mã ở giữa.`}>
        {TRAM.map((r, i) => <Duong key={i} class="b49-o" gia={duong(r)} lop={loai(r)} lo={52} hi={160} p={p} />)}
      </div>
      <ul class="legend"><li><i class="sw" style={{ background: 'var(--up)' }} /><b>{DEM.up}</b> tăng hơn 15%</li><li><i class="sw" style={{ background: 'var(--down)' }} /><b>{DEM.down}</b> giảm hơn 15%</li><li><i class="sw" style={{ background: 'var(--led-ink)' }} /><b>{100 - DEM.tong}</b> ở giữa</li></ul>
      <p class="verdict"><b>Bạn đoán {num(guess)} mã, kết quả là {DEM.tong} mã.</b> {xa <= 8 ? 'Bạn đoán rất sát.' : guess < DEM.tong ? 'Con số này cao hơn bạn nghĩ.' : 'Con số này thấp hơn bạn nghĩ, nhưng vẫn là rất nhiều.'} Đằng sau những mã này không có công ty nào, cũng chẳng có tin tức gì, vậy mà nhiều biểu đồ trông như đang kể một câu chuyện. Lô 100 mã này cũng không có gì đặc biệt: web đã sinh thử 20.000 mã thì tỷ lệ vẫn quanh 40%.</p>
    </>
  );
}

function SauHinh({ p, keep }) {
  const { chon, lat } = p;
  const trung = chon.filter((i) => SAU[i].ma).length;
  const bam = (i) => keep({ ...p, chon: chon.includes(i) ? chon.filter((x) => x !== i) : [...chon, i].slice(-2) });
  return (
    <div class="board b49-dau">
      <div class="board-head"><h3>Hai trong sáu biểu đồ này là cổ phiếu thật</h3><span>Khoảng 60 phiên, giá đầu kỳ là 100</span></div>
      <p class="lead-in">Trong đó có hai mã thật trên <Term k="sangiaodich">HOSE</Term> đã được giấu tên, bốn mã còn lại do chương trình sinh ra ngẫu nhiên. Bạn hãy chọn hai hình mà bạn tin là thật.</p>
      <div class="b49-sau">
        {SAU.map((h, i) => {
          const g = giaCua(h), x = g[g.length - 1] / 100 - 1, on = chon.includes(i);
          return (
            <button key={i} type="button" class={`b49-hinh ${on ? 'b49-chon' : ''} ${lat && h.ma ? 'b49-that' : ''}`} aria-pressed={on} disabled={lat} onClick={() => bam(i)}
              aria-label={`Hình ${i + 1}, cuối kỳ ${signedPct(x)}${lat ? `, ${h.ma ? `cổ phiếu thật ${h.ma}` : 'giá ngẫu nhiên'}` : ''}`}>
              <span class="b49-ten">{lat ? (h.ma ? `${h.ma}, thật` : 'Ngẫu nhiên') : `Hình ${i + 1}`}<small>{on ? (lat ? (h.ma ? '✓ bạn chọn' : '✕ bạn chọn') : '✓ đã chọn') : signedPct(x)}</small></span>
              <Duong gia={g} lop="" lo={KHUNG[0]} hi={KHUNG[1]} />
            </button>
          );
        })}
      </div>
      {!lat ? <button type="button" class="btn led solid" disabled={chon.length < 2} onClick={() => keep({ ...p, lat: true })}>{chon.length < 2 ? `Chọn thêm ${2 - chon.length} hình` : 'Xem đáp án'}</button>
        : <p class="verdict"><b>Bạn chọn đúng {trung}/2.</b> {trung === 2 ? `Nhưng nếu 1.000 người chọn bừa thì cũng có khoảng ${num(DOAN_BUA[2] * 1000)} người đúng cả hai.` : trung === 1 ? 'Nếu mọi người đều chọn bừa thì hơn một nửa cũng đúng được một hình như bạn.' : `Nếu 1.000 người chọn bừa thì cũng có khoảng ${num(DOAN_BUA[0] * 1000)} người sai cả hai như vậy.`} Giá thật cũng có lúc tăng một mạch, có lúc giảm dài, có lúc đi ngang, y như giá ngẫu nhiên. Chỉ nhìn biểu đồ thì bạn chưa thể biết trong đó có quy luật nào lặp lại hay không.</p>}
    </div>
  );
}

const LUAT_CHU = { mot: 'Hôm nay giá tăng thì mua, giữ sang phiên sau', muoi: 'Mười phiên vừa rồi giá tăng thì mua, giữ sang phiên sau', giam: 'Hôm nay giá giảm thì mua, giữ sang phiên sau' };
function BangXao({ ma, luat, p }) {
  const x = useMemo(() => xao(ma, luat), [ma, luat]);
  const [ref, w] = useWidth();
  const cot = chiaCot(x), W = Math.max(w, 240), H = 170, b = W / cot.length, cao = Math.max(...cot.map((c) => c.n));
  const sx = (v) => ((v - cot[0].tu) / (cot.length * (cot[1].tu - cot[0].tu))) * W;
  return (
    <figure class="solo">
      <figcaption>Kết quả của luật này sau {num(SO_XAO)} lần xáo thứ tự phiên. Vạch vàng là kết quả trên giá thật, các cột trắng là những lần xáo cho kết quả bằng hoặc cao hơn.</figcaption>
      <div ref={ref}>
        {w > 0 && <svg width={W} height={H + 24} role="img" aria-label={`${x.hon} trên ${num(SO_XAO)} lần xáo cho kết quả bằng hoặc cao hơn ${signedPct(x.that, 1)}`}>
          {cot.map((c, i) => <rect key={c.k} class={`b49-cot ${c.k >= 0 ? 'b49-hon' : ''}`} x={i * b + 1} width={Math.max(1, b - 2)} y={H - (c.n / cao) * (H - 24) * p} height={(c.n / cao) * (H - 24) * p} />)}
          <line class="b49-moc" x1={sx(x.that)} x2={sx(x.that)} y1={4} y2={H} />
          {[-0.2, 0, 0.2].filter((v) => sx(v) > 20 && sx(v) < W - 20).map((v) => <text key={v} class="tick" x={sx(v)} y={H + 18} text-anchor="middle">{signedPct(v)}</text>)}
        </svg>}
      </div>
    </figure>
  );
}

function LuatThat({ p, keep, unlock, unlocked, read }) {
  const ma = p.ma ?? 'FPT', luat = p.luat, khoa = `${ma}-${luat}`, daXao = p.xao.includes(khoa);
  const ket = useRef(null), pXao = useTien(p.xao.length, 900); // vừa xáo thì các cột cao dần
  const thu = (tien) => { keep({ ...p, ma, tien, xao: [...p.xao, khoa] }); unlock(); setTimeout(() => ket.current?.focus({ preventScroll: true }), 0); };
  const r = daXao ? xao(ma, luat) : null, lai = luat && chayLuat(THAT[ma], luat).lai;
  return (
    <div class="board b49-dau">
      <div class="board-head"><h3>Luật nào đáng để giao tiền?</h3><span>Giá thật, mỗi <Term k="vonggiaodich">round trip</Term> trừ 0,35%</span></div>
      <p class="lead-in">Phần này dùng giá thật. Bạn chọn một cổ phiếu, rồi chọn một luật mua bán. Luật nào cũng bán ra và đứng ngoài khi điều kiện mua không còn đúng. Con số bên phải là lãi lỗ của từng luật trong khoảng ba tháng. Cùng thời gian đó, nếu mua {ma} rồi giữ nguyên thì được {signedPct(cuoi(THAT[ma]))}.</p>
      <Segments label="Cổ phiếu" value={ma} options={['FPT', 'NSC']} onChange={(v) => keep({ ...p, ma: v })} />
      <div class="b49-luat" role="group" aria-label="Chọn luật">
        {Object.keys(LUAT_CHU).map((k) => { const l = chayLuat(THAT[ma], k).lai; return <button key={k} type="button" class={`b49-dong ${luat === k ? 'b49-chon' : ''}`} aria-pressed={luat === k} onClick={() => { keep({ ...p, ma, luat: k }); if (luat === k) ket.current?.focus(); }}><span>{LUAT_CHU[k]}</span><b class={tone(l)}>{signedPct(l, 1)}</b></button>; })}
      </div>
      {luat && !daXao && <>
        <p>Nếu luật này thật sự bắt được một <Term k="mauhinh">pattern</Term> thì nó phải dựa vào chuyện phiên nào đi sau phiên nào. Vậy hãy xáo thứ tự {THAT[ma].length} phiên như xáo một bộ bài rồi chạy lại. Lúc đó pattern không còn nữa, nên khoản lãi có được nhờ pattern cũng phải mất theo.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={() => thu(true)}>Giao 100 triệu rồi xáo 1.000 lần</button><button type="button" class="btn led" onClick={() => thu(false)}>Chưa giao, xáo 1.000 lần trước đã</button></div>
      </>}
      {daXao && (
        <div class="verdict b49-xet" tabIndex={-1} ref={ket}>
          <BangXao ma={ma} luat={luat} p={pXao} />
          <p><b>Có {num(r.hon)} trên 1.000 lần xáo cho kết quả bằng hoặc cao hơn {signedPct(lai, 1)}.</b> {lai > 0
            ? `${p.tien ? 'Bạn đã giao tiền cho một khoản lãi mà giá bị xáo lung tung cũng khá thường xuyên làm ra được.' : 'Bạn chưa giao tiền là đúng, vì giá bị xáo lung tung cũng khá thường xuyên làm ra được khoản lãi này.'} Trong thống kê, người ta thường đòi dưới 50 lần mới coi là có dấu hiệu của một pattern.`
            : 'Luật này bị lỗ, và phần lớn các lần xáo còn cho kết quả tốt hơn.'}</p>
          <SoPhien p={p} keep={keep} />
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
          {p.xao.length < 6 && <p class="hint">Bạn có thể đổi luật hoặc đổi cổ phiếu ở trên rồi xáo tiếp. Nhưng hãy nhớ rằng thử càng nhiều luật thì càng dễ gặp một luật vượt qua được shuffle test chỉ nhờ may.</p>}
        </div>
      )}
    </div>
  );
}

function SoPhien({ p, keep }) {
  const n = p.dai;
  return (
    <div class="chon-nhanh b49-phien">
      <p>Vậy khi có pattern thật thì shuffle test có nhận ra không? Để kiểm tra, web sinh ra {SO_MA} mã có pattern thật: mỗi phiên lặp lại 15% mức tăng giảm của phiên trước, phần còn lại là ngẫu nhiên. Mã nào cũng chạy luật “{LUAT_CHU.mot.toLowerCase()}”.</p>
      <Segments label="Mỗi mã dài bao nhiêu phiên?" value={n} options={[60, 250, 1000].map((v) => ({ v, ten: num(v) }))} onChange={(v) => keep({ ...p, dai: v })} />
      <p aria-live="polite">{!n ? 'Chọn một độ dài để xem kết quả.' : <><b>Shuffle test nhận ra {pct(NHAN_RA[n] / SO_MA)} số mã.</b> {{ 60: 'Mã nào cũng có pattern thật, nhưng ba tháng dữ liệu là quá ít, nên với phần lớn các mã vẫn chưa thể phân biệt pattern với may rủi.', 250: 'Có một năm dữ liệu thì nhận ra được khoảng một nửa.', 1000: 'Có bốn năm dữ liệu thì gần như mã nào cũng được nhận ra.' }[n]}</>}</p>
    </div>
  );
}

function ThatHayMay({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play }, pVe = useTien(p.ve, 900); // vừa sinh 100 mã thì các đường chạy dần
  return (
    <>
      <div class="lead"><h2>Giá thật hay giá ngẫu nhiên?</h2><p>Đầu tiên bạn xem giá hoàn toàn ngẫu nhiên trông như thế nào. Sau đó bạn thử phân biệt nó với giá của cổ phiếu thật.</p></div>
      <div class="board">
        <div class="board-head"><h3>100 mã, mỗi mã 60 phiên</h3><span>Giá mô phỏng, hoàn toàn ngẫu nhiên</span></div>
        {!p.ve ? <><p class="lead-in">Mỗi phiên, chương trình rút một con số ngẫu nhiên để giá tăng hoặc giảm. Phần lớn các lần, con số này nằm trong khoảng ±2,3% và không bao giờ vượt quá ±7%, đúng bằng <Term k="biendo">biên độ</Term> của HOSE. Chương trình không hề nhìn lại các phiên trước.</p><button type="button" class="btn led solid" onClick={() => keep({ ...p, ve: true })}>Sinh 100 mã ngẫu nhiên</button></>
          : <Tuong guess={guess} p={pVe} />}
      </div>
      {p.ve && <SauHinh p={p} keep={keep} />}
      {p.lat && <LuatThat {...{ p, keep, unlock, unlocked, read }} />}
      <p class="fine">{p.lat ? <>Giá FPT (24/2 đến 25/5/2022) và giá NSC (17/2 đến 16/5/2022) được đọc lại từ Hình 04 và Hình 06 của sách (<Page n="47" />, <Page n="52" />) nên có thể lệch chừng 100 đồng. Bốn hình ngẫu nhiên được chọn sẵn vì trông như có một câu chuyện phía sau. Mức thuế phí 0,35% cũng lấy từ sách (<Page n="32" />). Ở đây luật được bán ngay phiên sau, còn ngoài đời bạn phải chờ cổ phiếu về tài khoản. Shuffle test và mốc 50 lần là cách làm quen thuộc trong thống kê, sách không nhắc tới.</> : 'Phần giải thích sẽ mở sau khi bạn chọn một luật và xáo thử.'}</p>
    </>
  );
}

function VeBan() {
  const { desk, kq } = useBan();
  const co = desk.toi >= 5 && kq.buoc[5];
  return (
    <>
      <p>{co ? 'Desk của bạn đã qua bước 5, nên bạn có thể làm một phép thử tương tự: cho luật của mình chạy trên những thị trường không có lợi thế nào để khai thác.' : <>Thuật toán của chính bạn cũng thử được theo cách này. Khi desk đã qua bước 5, trang <a href="#/ban">Desk của bạn</a> sẽ có nút để chạy luật đó trên 200 bộ giá ngẫu nhiên. Nếu chưa vượt được 190 bộ thì chưa thể nói là nó hơn may rủi.</>}</p>
      {co && <NgauNhien />}
      <p>Dù có vượt được 190 bộ thì bạn cũng chưa nên tin hẳn, vì cứ khoảng 20 thuật toán không có lợi thế nào thì có một cái làm được như vậy chỉ nhờ may. Bạn thử càng nhiều giả thuyết thì chuyện đó càng dễ xảy ra. Vì thế mới cần bước 6, chạy trên phần dữ liệu <Term k="trongmau">out-of-sample</Term> để riêng từ đầu.</p>
      <p class="fine">Sách nói ba biểu đồ ở <Page n="192–193" /> được sinh ra từ phân phối ở <Page n="194" />, nhưng khi đo lại thì cả ba đều dao động ít hơn thế. Vì vậy web tự sinh biểu đồ từ đầu (<a href="#/dinh-chinh">Đính chính</a>).</p>
    </>
  );
}

export default function Bai49() {
  return (
    <LessonShell id={49}
      intro={
        <div class="prose">
          <p>Bạn đang định bỏ 100 triệu đồng vào một cổ phiếu có biểu đồ rất đẹp. Trưởng desk bảo khoan đã, rồi mở một chương trình chuyên sinh ra giá cổ phiếu ảo. Mỗi <Term k="phien">phiên</Term>, chương trình rút một con số ngẫu nhiên, phần lớn nằm trong khoảng ±2,3%, để giá nhích lên hoặc xuống. Sang phiên sau nó lại rút số mới, không nhớ gì về số cũ.</p>
          <p>Nó sắp sinh ra 100 mã như vậy, mỗi mã 60 phiên, tức là khoảng ba tháng. Trưởng desk hỏi bạn: “Hoàn toàn ngẫu nhiên thế này thì có bao nhiêu mã tăng hẳn hoặc giảm hẳn?”</p>
        </div>
      }
      slip={{
        title: 'Sau 60 phiên, bao nhiêu mã đã tăng hoặc giảm hơn 15% so với giá ban đầu?',
        initial: 10,
        render: ({ value, onChange, disabled }) => <DoanSo id="phieu-lech" value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `${num(g)} trên 100 mã`,
      }}
      sim={(p) => <ThatHayMay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Bạn đoán {num(g)}, kết quả là {DEM.tong}. {g < DEM.tong - 8 ? 'Mỗi phiên giá chỉ nhích một chút, nhưng sau 60 phiên thì có thể đã đi rất xa.' : 'Giá ngẫu nhiên vẫn thường đi xa như vậy.'} Sách cũng cho xem ba biểu đồ, hỏi mã nào sẽ tăng, rồi mới tiết lộ cả ba đều là mô phỏng (<Page n="192–194" />).</p>
          <p>Theo sách, trong ngắn hạn may mắn có thể chiếm tới 95% kết quả, về dài hạn mới tới lượt kỹ năng (<Page n="192" />). Vì vậy quyết định sai vẫn có thể lãi năm lần liên tiếp. Thời Covid, nhiều người mới lãi lớn kiểu đó, tưởng đã tìm ra công thức nên <Term k="marginvay">vay margin</Term>, đến khi có biến cố thì mất rất nhiều phần lãi đã có (<Page n="195–196" />). Còn nếu tìm công thức trên giá ngẫu nhiên thì càng giao dịch nhiều càng lỗ, vì thuế, phí và <Term k="truotgia">slippage</Term> (<Page n="195" />).</p>
          <p>Sách có hai cách để nhận ra pattern thật (<Page n="196" />). Một là <Term k="kiemthu">backtest</Term> qua nhiều bước, với đủ nhiều giao dịch và đã trừ mọi chi phí. <Term k="phepxao">Shuffle test</Term> là công cụ web thêm vào cho cách này. Hai là giải thích được lợi nhuận đến từ đâu, như bạn sẽ làm ở bài 50.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<VeBan />}
    />
  );
}
