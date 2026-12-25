import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart, Spark } from '../../ui/chart.jsx';
import { XepThe } from '../../ui/hinh.jsx';
import { GhiBan, useBan, veThiTruong } from '../../ban/ban.jsx';
import { useApp } from '../../core/app.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { boGiau, daSoLai, GIAO, HE, KIEU, KIEUS, lai, loat, LUAT, mayChon, MAY_LON, N, NAM, namLa, PHI, phanVi, SO_TT, seedGiua, soBo, THUOC, tranDau } from './mo-phong.js';
import Canh from './canh.jsx';
import ND, { THE } from './noi-dung.js';
import './b12.css';

const TEN = { 'quan-tinh': 'Price momentum', 'hoi-quy': 'Mean reversion', luoi: 'Grid', chia: 'Chia đều', ngoai: 'Đứng ngoài' };
const ten = (k) => TEN[k].toLowerCase(); // tên đứng giữa câu
const VIEC = {
  'quan-tinh': 'Nếu giá hôm qua cao hơn SMA quá 0,5% thì hôm nay mua, thấp hơn quá 0,5% thì hôm nay bán. Cuối ngày đóng hết vị thế.',
  'hoi-quy': 'Luật này làm ngược lại price momentum: giá thấp hơn SMA quá 0,5% thì mua, cao hơn quá 0,5% thì bán. Cuối ngày cũng đóng hết vị thế.',
  luoi: 'So với SMA, giá cứ xuống thêm 0,5% thì mua thêm một phần ba vốn, cứ lên thêm 0,5% thì bán bớt một phần ba. Vị thế được giữ qua đêm và không có stop-loss.',
};
const trieu = (r) => `${num(100 * (1 + r))} triệu`;
const mau = (r) => (r > 0 ? 'up' : 'down');

// Vị thế từng phiên: vạch lên là long, vạch xuống là short.
const hienToi = (p) => (p === 1 ? undefined : { clipPath: `inset(0 ${100 * (1 - p)}% 0 0)` }); // hình chạy dần từ trái sang
function DaiLenh({ pos, chon, nhan, p = 1 }) {
  const w = 300 / pos.length;
  return (
    <svg class="b12-dai" style={hienToi(p)} viewBox="0 0 300 20" preserveAspectRatio="none" role="img" aria-label={nhan}>
      {Array.from(pos, (p, i) => (p ? <rect key={i} class={p > 0 ? 'mua' : 'ban'} x={i * w} width={w} y={p > 0 ? 10 - 10 * p : 10} height={10 * Math.abs(p)} /> : null))}
      <line x1="0" x2="300" y1="10" y2="10" />
      {chon !== undefined && <rect class="chon" x={chon * w - 0.6} width="1.2" y="0" height="20" />}
    </svg>
  );
}
// Thang chung cho các hình đặt cạnh nhau, để thấy hình nào dao động lớn. Chỉ tính phần giá đang hiện ra.
const thang = (ds) => { const l = ds.flatMap((v) => Array.from(v, (x) => Math.log(x / v[0]))); return [Math.min(...l) - 0.01, Math.max(...l) + 0.01]; };
const GiaNho = ({ gia, toi = gia.length, moc = [], nhan, bien: [lo, hi] }) => {
  const v = Array.from(gia.slice(0, toi), (x) => x / gia[0]);
  return (
    <div class="b12-gia" style={{ '--toi': `${(100 * toi) / gia.length}%` }}>
      <div><Spark values={v} lo={lo} hi={hi} tone="white" label={nhan} /></div>
      {moc.map((m) => <i key={m} style={{ left: `${(100 * m) / gia.length}%` }} />)}
    </div>
  );
};
const VonNho = ({ equity, nhan, bien: [lo, hi], p = 1 }) => {
  return <div class="b12-von" style={hienToi(p)}><Spark values={equity} lo={lo} hi={hi} tone={mau(equity[equity.length - 1] - 1)} label={nhan} /></div>;
};

// Nút bấm nằm dưới ba hình, nên trên điện thoại phải đưa người học về đầu bảng để thấy kết quả.
const veDau = (ref, luon) => setTimeout(() => {
  if (ref.current && (luon || ref.current.getBoundingClientRect().top < 0)) ref.current.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}, 0);

// Cùng một con số, ba luật làm ba việc. Kéo thanh để xem từng phiên.
const PHAN = ['', 'một phần ba vốn', 'hai phần ba vốn', 'toàn bộ vốn'];
const viecNay = (l, p) => (p === 0 ? (l === 'luoi' ? 'Không giữ gì' : 'Đứng ngoài') : l === 'luoi' ? `${p > 0 ? 'Long' : 'Short'} ${PHAN[Math.round(Math.abs(p) * 3)]}` : p > 0 ? 'Mua' : 'Bán');
function BaLuat() {
  const [t, setT] = useState(18);
  const { gia, tb, pos } = THUOC;
  const g = gia[t - 1] / tb[t - 1] - 1;
  return (
    <section class="board">
      <div class="board-head"><h3>Ba luật cùng nhìn một con số</h3><span>Giá mô phỏng, tính bằng điểm</span></div>
      <p class="lead-in">Con số đó là giá <Term k="phien">phiên</Term> hôm qua lệch bao nhiêu phần trăm so với đường trung bình động <Term k="sma">SMA</Term> {N} phiên. Kéo thanh bên dưới để xem mỗi luật sẽ làm gì trong ngày hôm sau.</p>
      <figure class="solo b12-hoc">
        <figcaption>Đường trắng là giá, đường vàng là SMA {N} phiên.</figcaption>
        <LineChart height={190} label="Giá và SMA 12 phiên trong 60 phiên mô phỏng" tipX={(v) => <em>Phiên {v}</em>}
          series={[{ id: 'g', name: 'giá', tone: 'white', points: gia.map((v, i) => [i + 1, v]), end: false }, { id: 't', name: 'SMA', tone: 'tc', points: tb.map((v, i) => [i + 1, v]), end: false }]}
          x={{ min: 1, max: gia.length, ticks: [1, 20, 40, 60], fmt: num, label: 'Phiên' }} y={{ min: 1130, max: 1250, ticks: [1140, 1180, 1220], fmt: num }}
          marks={[{ x: t, label: 'hôm qua' }]} />
      </figure>
      <div class="controls"><Slider label="Hôm qua là" min={1} max={gia.length - 1} value={t} onInput={setT} fmt={(v) => `phiên ${v}`} /></div>
      <p>Hôm qua giá ở {num(gia[t - 1])} điểm, còn SMA ở {num(tb[t - 1])}, tức là lệch <b>{signedPct(g, 1)}</b>. Vậy hôm nay:</p>
      <dl class="b12-viec">
        {LUAT.map((l) => <div key={l}><dt>{TEN[l]}</dt><dd>{viecNay(l, pos[l][t])}</dd></div>)}
      </dl>
    </section>
  );
}

function SanDau({ play, keep, dauTien, vao, thuGon, dau }) {
  const luat = play.luat ?? dauTien, doan = play.doan?.[luat] ?? {}, xong = play.da.includes(luat);
  const [dem, setDem] = useState(0);
  const du = KIEUS.filter((k) => doan[k]).length;
  const dung = KIEUS.filter((k) => (doan[k] === 'lai') === daSoLai(luat, k)).length;
  const tiep = LUAT.find((l) => l !== luat && !play.da.includes(l));
  const tienDo = useTien(`${play.da.length}/${dem}`, 900);
  const tran = KIEUS.map((k) => tranDau(dem ? ((seedGiua(k) + dem * 7) % SO_TT) + 1 : seedGiua(k), k));
  const bienGia = thang(tran.map((t) => t.gia)), bienVon = thang(tran.map((t) => t.kq[luat].equity));
  const doi = (l) => { keep({ luat: l }); setDem(0); };
  const dat = (k, v) => keep({ doan: { ...play.doan, [luat]: { ...doan, [k]: v } } });
  return (
    <section class="board" ref={dau}>
      <div class="board-head"><h3>Thử từng luật, {play.da.length + (xong ? 0 : 1)} trên 3</h3><span>100 triệu đồng, một năm, giá mô phỏng</span></div>
      <Segments label="Luật đang thử" value={luat} options={LUAT.map((v) => ({ v, ten: TEN[v] }))} onChange={doi} />
      <p class="lead-in">{VIEC[luat]}</p>
      {!xong && <p class="lead-in">Mỗi hình dưới đây là một kiểu thị trường, dân trong nghề gọi là <Term k="trangthai">market regime</Term>. <b>Bạn đoán trước:</b> nếu chạy luật này trên {SO_TT} thị trường cùng kiểu với hình vẽ thì đa số lãi hay đa số lỗ?</p>}
      <div class="b12-san">
        {KIEUS.map((k, i) => {
          const tt = tran[i], kq = tt.kq[luat], n = lai(loat(luat, k));
          const trung = (doan[k] === 'lai') === daSoLai(luat, k);
          return (
            <figure key={k}>
              <figcaption><b>{KIEU[k].ten}</b> {KIEU[k].y}</figcaption>
              <GiaNho gia={tt.gia} bien={bienGia} nhan={`Giá mô phỏng một năm, kiểu ${KIEU[k].ten.toLowerCase()}, từ ${num(tt.gia[0])} tới ${num(tt.gia[NAM - 1])} điểm`} />
              {xong ? (
                <>
                  <DaiLenh p={tienDo} pos={kq.pos} nhan={`Vị thế của ${ten(luat)} theo từng phiên`} />
                  <VonNho p={tienDo} equity={kq.equity} bien={bienVon} nhan={`100 triệu thành ${trieu(kq.ret)}`} />
                  <p>Ở hình này, 100 triệu thành <b class={mau(kq.ret)}>{trieu(kq.ret)}</b>.</p>
                  <p>Trên {SO_TT} thị trường: <b class={mau(n - SO_TT / 2)}>{num(n)} lãi, {num(SO_TT - n)} lỗ</b>. <span class="b12-cham">{trung ? '✓ Bạn đoán trúng.' : `✕ Bạn đoán đa số ${doan[k] === 'lai' ? 'lãi' : 'lỗ'}.`}</span></p>
                </>
              ) : (
                <Segments label={<span class="sr">{KIEU[k].ten}: đa số lãi hay lỗ</span>} value={doan[k]} options={[{ v: 'lai', ten: 'Đa số lãi' }, { v: 'lo', ten: 'Đa số lỗ' }]} onChange={(v) => dat(k, v)} />
              )}
            </figure>
          );
        })}
      </div>
      {xong ? (
        <>
          <p>Với {ten(luat)}, bạn đoán trúng <b>{dung} trên 3</b> kiểu thị trường.</p>
          <p class="hint">Từ trên xuống là giá, <Term k="vithe">vị thế</Term> từng phiên (vạch trắng hướng lên là long, vạch xám hướng xuống là short), rồi tới vốn. Vạch vàng là mức ban đầu. Ba hình dùng chung một thang đo. {dem ? 'Đây là ba thị trường khác cùng kiểu.' : `Web vẽ thị trường có kết quả gần mức giữa nhất trong ${SO_TT} thị trường, không chọn cái đẹp nhất.`}</p>
          <div class="actions">
            {tiep && <button type="button" class="btn led solid" onClick={() => { doi(tiep); veDau(dau); }}>Thử tiếp {ten(tiep)}</button>}
            {play.da.length === 3 && <button type="button" class="btn led solid" onClick={vao}>{thuGon ? 'Thu gọn phần này' : 'Sang phần thị trường chưa biết kiểu'}</button>}
            <button type="button" class="btn led" onClick={() => setDem(dem + 1)}>Xem ba thị trường khác cùng kiểu</button>
          </div>
        </>
      ) : (
        <div class="actions">
          <button type="button" class="btn led solid" disabled={du < 3} onClick={() => { keep({ da: [...play.da, luat] }); veDau(dau); }}>Chạy {ten(luat)} trên ba thị trường</button>
          {du < 3 && <span class="hint">Còn {3 - du} thị trường chưa đoán.</span>}
        </div>
      )}
      <BangDiem da={play.da} />
    </section>
  );
}

// Thử xong ba luật thì phần này thu lại còn bảng điểm, để phần sau không nằm quá xa trên điện thoại.
function SanGon({ mo }) {
  return (
    <section class="board">
      <div class="board-head"><h3>Kết quả thử ba luật</h3><span>Mỗi ô là {SO_TT} thị trường mô phỏng</span></div>
      <BangDiem da={LUAT} />
      <div class="actions"><button type="button" class="btn led" onClick={mo}>Mở lại phần thử từng luật</button></div>
    </section>
  );
}

function BangDiem({ da }) {
  return (
    <div class="b12-diem">
      <table class="quote">
        <caption>Số thị trường có lãi trong {SO_TT}, bên dưới là kết quả <Term k="trungvi">trung vị</Term></caption>
        <thead><tr><th scope="col">Luật</th>{KIEUS.map((k) => <th key={k} scope="col">{KIEU[k].ten}</th>)}</tr></thead>
        <tbody>
          {LUAT.map((l) => (
            <tr key={l}><th scope="row">{TEN[l]}</th>
              {KIEUS.map((k) => { if (!da.includes(l)) return <td key={k}>?</td>; const a = loat(l, k); return <td key={k} class={mau(lai(a) - SO_TT / 2)}>{lai(a)}<small>{signedPct(phanVi(a, 0.5))}</small></td>; })}</tr>
          ))}
        </tbody>
      </table>
      {da.length === 3 && <p>Bạn thử đọc theo cột: luật nào thắng lớn khi thị trường đi ngang thì thua lớn khi có xu hướng, và ngược lại. Còn ở cột cuối, không luật nào có lãi ở đa số thị trường. Giá nhảy mạnh mà không có hướng thì chẳng luật nào khai thác được gì, trong khi mỗi <Term k="vonggiaodich">round trip</Term> vẫn tốn {num(PHI, 2)} điểm.</p>}
    </div>
  );
}

const CHON = [...LUAT, 'ngoai'];
const NGAN = { 'quan-tinh': 'Momentum', 'hoi-quy': 'Mean reversion', luoi: 'Grid', ngoai: 'Đứng ngoài' };
function GiauTen({ play, keep, dau }) {
  const bo = play.bo ?? 0, giao = play.giao ?? {}, chay = play.chay;
  const ds = useMemo(() => boGiau(soBo(bo)), [bo]), tienDo = useTien(chay, 900);
  const bien = thang(ds.map((t) => (chay ? t.gia : t.gia.slice(0, HE))));
  const du = Object.keys(giao).length, kq = ds.map((t, i) => (giao[i] === 'ngoai' ? 0 : t.kq[giao[i]] ?? 0)), tong = kq.reduce((a, b) => a + b, 0);
  const may = mayChon();
  return (
    <section class="board" ref={dau}>
      <div class="board-head"><h3>Ba thị trường chưa biết kiểu, bộ {bo + 1}</h3><span>Giá mô phỏng, mỗi nơi 100 triệu đồng</span></div>
      <p class="lead-in">Bạn chỉ được xem {HE} phiên đầu, và không ai nói cho bạn biết đó là kiểu nào. Với mỗi thị trường, bạn giao vốn cho một luật hoặc chọn đứng ngoài. Thị trường có thể đổi kiểu giữa chừng mà không báo trước.</p>
      <div class="b12-san">
        {ds.map((t, i) => {
          const d = t.doan[1];
          return (
            <figure key={`${bo}-${i}`}>
              <figcaption><b>Thị trường {i + 1}{chay && ':'}</b> {chay && <>{KIEU[t.doan[0].kieu].ten.toLowerCase()}{d ? <>, tới phiên {d.tu} thì đổi thành <b>{KIEU[d.kieu].ten.toLowerCase()}</b></> : ' từ đầu tới cuối'}.</>}</figcaption>
              <GiaNho gia={t.gia} bien={bien} toi={chay ? Math.round(giua(HE, NAM, tienDo)) : HE} moc={chay && d ? [HE, d.tu] : [HE]} nhan={chay ? 'Giá cả năm' : `Giá ${HE} phiên đầu, phần sau chưa mở`} />
              {chay ? (
                <>
                  <p>Bạn chọn {ten(giao[i])}: <b class={kq[i] ? mau(kq[i]) : 'tc'}>{signed(kq[i] * 100)} triệu</b>.</p>
                  <p class="hint">Kết quả của cả ba luật, triệu đồng: {LUAT.map((l) => `${NGAN[l].toLowerCase()} ${signed(t.kq[l] * 100)}`).join(', ')}.</p>
                </>
              ) : (
                <Segments label={<span class="sr">Thị trường {i + 1} giao cho ai</span>} value={giao[i]} options={CHON.map((v) => ({ v, ten: NGAN[v] }))} onChange={(v) => keep({ giao: { ...giao, [i]: v } })} />
              )}
            </figure>
          );
        })}
      </div>
      {chay ? (
        <div class="verdict">
          <p>300 triệu của bạn thành <b class={tong ? mau(tong) : 'tc'}>{num(300 + tong * 100)} triệu</b>. Vạch xám là lúc bạn ra quyết định{ds.some((t) => t.doan[1]) && ', còn vạch xám thứ hai là lúc thị trường đổi kiểu'}.</p>
          <p class="b12-cach">Web cũng cho máy chơi thử 200 bộ. Ở mỗi thị trường, máy chọn luật đang lãi nhất trong {HE} phiên đầu, còn nếu cả ba cùng lỗ thì đứng ngoài. Gặp thị trường giữ nguyên kiểu, máy có lãi trong {pct(may.giu.lai / may.giu.vao)} số lần bỏ vốn. Gặp thị trường đổi kiểu thì chỉ còn {pct(may.doi.lai / may.doi.vao)}. Chạy thêm {num(MAY_LON.bo)} bộ khác, hai con số này là {pct(MAY_LON.giu)} và {pct(MAY_LON.doi)}.</p>
          <p class="hint">Bộ nào cũng có đúng một thị trường đổi kiểu. {bo === 0 ? 'Riêng bộ 1 được chọn sẵn cho dễ đọc: có một thị trường đang đi ngang rất rõ thì đổi, và ở thị trường biến động mạnh bạn thấy rõ giá nhảy cả lên lẫn xuống. Từ bộ 2 trở đi thì lấy lần lượt, web không chọn.' : 'Bộ này lấy theo thứ tự, web không chọn. Có khi thị trường biến động mạnh trông như đang có xu hướng, nhưng đó chỉ là nhiều phiên ngẫu nhiên tình cờ cùng đi về một phía.'}</p>
          <div class="actions"><button type="button" class="btn led" disabled={bo >= 199} onClick={() => { keep({ bo: bo + 1, giao: {}, chay: false }); veDau(dau); }}>Chơi bộ {bo + 2}</button></div>
        </div>
      ) : (
        <div class="actions">
          <button type="button" class="btn led solid" disabled={du < 3} onClick={() => { keep({ chay: true }); veDau(dau); }}>Chạy {NAM - HE} phiên còn lại</button>
          {du < 3 && <span class="hint">Còn {3 - du} thị trường bạn chưa chọn.</span>}
        </div>
      )}
    </section>
  );
}

function NamToi({ guess, read }) {
  return (
    <section class="board">
      <div class="board-head"><h3>Lựa chọn của bạn qua 600 năm mô phỏng</h3><span>Mỗi kiểu thị trường 200 năm</span></div>
      <p class="lead-in">Chưa ai biết năm tới sẽ thuộc kiểu nào, nên ở đây cả ba kiểu được trộn lại. Bảng dưới so bốn cách giao vốn ở đầu bài.</p>
      <table class="quote b12-nam">
        <thead><tr><th scope="col">Giao cho</th><th scope="col">Năm có lãi</th><th scope="col">Năm ở giữa</th><th scope="col">Năm rất xấu</th></tr></thead>
        <tbody>
          {GIAO.map((g) => { const a = namLa(g), m = phanVi(a, 0.5); return (
            <tr key={g} class={g === guess ? 'ban' : ''}><th scope="row">{TEN[g]}{g === guess && ' (bạn)'}</th><td>{pct(lai(a) / a.length)}</td><td class={mau(m)}>{signedPct(m)}</td><td class="down">{signedPct(phanVi(a, 0.05))}</td></tr>
          ); })}
        </tbody>
      </table>
      <p class="hint">“Năm ở giữa”: xếp 600 năm từ xấu nhất tới tốt nhất rồi lấy năm nằm giữa. “Năm rất xấu”: trung bình cứ 20 năm mới có một năm tệ tới mức đó hoặc tệ hơn.</p>
      <div class="verdict">
        <p>{guess === 'chia'
          ? <><b>Chia đều là cách ít khi có lãi nhất, chỉ {pct(lai(namLa('chia')) / 600)} số năm.</b> Ngày nào price momentum và mean reversion cũng đặt lệnh ngược nhau, nên hai phần vốn đó bù trừ hết cho nhau mà bên nào cũng phải trả chi phí. Đổi lại, năm rất xấu của cách này nhẹ nhất trong bốn cách.</>
          : <><b>Bạn giao cho {ten(guess)}, và luật này có lãi trong {pct(lai(namLa(guess)) / 600)} số năm.</b> Cả bốn cách đều không lãi được quá nửa số năm. Luật bạn chọn không dở, chỉ là nó cần gặp đúng kiểu thị trường.</>}</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>
    </section>
  );
}

const NHOM = [
  { id: 'nhanh', ten: 'Cần nhanh hơn người khác', y: 'Chậm một chút là người khác lấy mất.' },
  { id: 'tin', ten: 'Cần thêm dữ liệu khác', y: 'Tin tức, báo cáo tài chính, tài liệu của quỹ, từng lệnh khớp.' },
  { id: 'nhieu', ten: 'Cần short sell cổ phiếu', y: 'Vay cổ phiếu để bán, cùng lúc với mua mã khác.' },
];
function ConLai({ play, keep }) {
  const xep = play.xep ?? {}, dung = Object.fromEntries(THE.map((t) => [t.id, t.dung]));
  const du = THE.every((t) => xep[t.id]), trung = THE.filter((t) => xep[t.id] === t.dung).length;
  return (
    <section class="board">
      <details class="b12-them" open={Object.keys(xep).length > 0}>
      <summary><b>Phần còn lại của danh sách</b> <span>Không bắt buộc, khoảng 2 phút</span></summary>
      <p class="lead-in">Desk của bạn mỗi ngày chỉ có một con số giá, thêm một máy tính thường và hợp đồng VN30. Chín cách kiếm tiền dưới đây cũng có trong sách, nhưng mỗi cách cần một thứ mà desk của bạn chưa có. Đó là thứ gì?</p>
      <XepThe the={THE} nhom={NHOM} xep={xep} khoa={play.cham} dung={play.cham ? dung : undefined} loi={play.cham ? Object.fromEntries(THE.map((t) => [t.id, t.loi])) : {}} onXep={(t, n) => keep({ xep: { ...xep, [t]: n } })} />
      {play.cham ? <p class="verdict"><b>Bạn xếp đúng {trung} trên {THE.length} thẻ.</b> Chỉ riêng dữ liệu, tốc độ và quy định của thị trường đã loại phần lớn danh sách, chưa cần bàn tới chuyện lãi hay lỗ. Ba luật bạn vừa thử chỉ cần giá, nên chúng đi được hết chín bước cùng bạn.</p>
        : <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={() => keep({ cham: true })}>Chấm {THE.length} thẻ</button></div>}
      </details>
    </section>
  );
}

const MOI = { da: [], doan: {} };
function Choi({ guess, play: p, keep, unlock, unlocked, read }) {
  const play = { ...MOI, ...p }, moMan = play.da.length === 3, daChay = play.chay || (play.bo ?? 0) > 0;
  const [moLai, setMoLai] = useState(false), dau = useRef(null), san = useRef(null);
  const vao = moMan && (play.vao || daChay), gon = vao && !moLai;
  const ghi = (x) => { keep(x); if (x.chay) unlock(); };
  return (
    <div class="b12-ca">
      {gon ? <SanGon mo={() => { setMoLai(true); veDau(san, true); }} /> : (
        <>
          <BaLuat />
          <SanDau dau={san} play={play} keep={keep} dauTien={guess === 'chia' ? 'quan-tinh' : guess} thuGon={vao} vao={() => { setMoLai(false); keep({ vao: true }); veDau(dau, true); }} />
        </>
      )}
      {vao ? <GiauTen play={play} keep={ghi} dau={dau} /> : <p class="fine">Thử xong cả ba luật, bạn sẽ sang phần thị trường chưa biết kiểu.</p>}
      {(daChay || unlocked) && <NamToi guess={guess} read={read} />}
      {(daChay || unlocked) && <ConLai play={play} keep={keep} />}
      <p class="fine">Mọi giá ở đây là giá mô phỏng với seed cố định.{daChay && ' Ba kiểu thị trường được dựng cho thật rõ, và phần lớn giữ nguyên một kiểu suốt cả năm, còn thị trường thật thì trộn lẫn cả ba.'} Ở đây vốn được chia nhỏ tùy ý cho dễ tính, còn ngoài đời thì phải mua chẵn từng hợp đồng. Mỗi round trip bị trừ {num(PHI, 2)} điểm, gồm thuế, phí và <Term k="truotgia">slippage</Term>.</p>
    </div>
  );
}

const NAM_XAU = { 'quan-tinh': 'thị trường đi ngang, vì cứ đuổi theo nhịp nào là giá quay đầu ở nhịp đó', 'hoi-quy': 'giá đi mãi về một phía, vì cứ đặt lệnh ngược lại là cứ lỗ', luoi: 'giá đi mãi về một phía, vì càng lỗ thì vị thế càng lớn' };
function ChonGiaThuyet() {
  const { desk } = useBan(), g = useApp().state.lessons[12]?.guess;
  return (
    <>
      <GhiBan k="giaThuyet">
        <p>{g && g !== 'chia' ? `Đầu bài bạn giao vốn cho ${ten(g)}. Bây giờ bạn giữ ý đó hay đổi? ` : ''}Luật nào cũng có thể đi hết chín bước, nên hãy chọn theo mức lỗ mà bạn chịu được trong một năm rất xấu. Ở phần thử vừa rồi, mức lỗ đó là {LUAT.map((l) => `${ten(l)} ${signedPct(phanVi(namLa(l), 0.05))}`).join(', ')}.</p>
      </GhiBan>
      {desk.giaThuyet && <p>Từ giờ desk của bạn đặt cược rằng thị trường sẽ hợp với {ten(desk.giaThuyet)}. Luật này sợ nhất là {NAM_XAU[desk.giaThuyet]}. Ở các bài sau, nó sẽ chạy trong một thị trường mô phỏng riêng của desk. {veThiTruong(desk.giaThuyet)}</p>}
    </>
  );
}

export default function Bai12() {
  return (
    <LessonShell id={12}
      intro={
        <div class="prose">
          <p>Desk của bạn có 100 triệu đồng để giao dịch <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30, nên đoán giá lên hay đoán giá xuống đều đặt lệnh được. Có ba <Term k="thuattoan">thuật toán</Term> đang chờ bạn chọn để chạy trọn năm tới. Cả ba chỉ nhìn vào giá, vậy mà sáng nào cũng cãi nhau: luật này bảo mua thì luật kia bảo bán.</p>
          <p>Còn năm tới thị trường sẽ đi ngang, đi một mạch hay nhảy lung tung thì chưa ai biết.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn giao 100 triệu cho luật nào?',
        options: [
          { id: 'quan-tinh', text: 'Price momentum: giá đang lên thì mua theo, đang xuống thì bán theo' },
          { id: 'hoi-quy', text: 'Mean reversion: giá xuống xa khỏi mức trung bình thì mua, lên quá xa thì bán' },
          { id: 'luoi', text: 'Grid: giá cứ xuống một bậc thì mua thêm, lên một bậc thì bán bớt' },
          { id: 'chia', text: 'Chia đều cho cả ba, để luật này lỗ thì có luật kia gỡ lại' },
        ],
        say: (g) => (g === 'chia' ? 'chia đều cho cả ba luật' : `giao hết cho ${ten(g)}`),
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'chia' ? 'Bạn chia đều cho chắc ăn. Nhưng price momentum và mean reversion luôn đặt lệnh ngược nhau, nên bạn trả phí để tự đánh với mình. ' : `Bạn giao hết cho ${ten(g)}. Luật này lãi hay lỗ phụ thuộc vào kiểu thị trường nhiều hơn là vào bản thân luật. `}
            Mỗi luật là một cách đặt cược vào đường đi của giá.
          </p>
          <p><Term k="quantinh">Price momentum</Term> cược rằng giá đang đi về phía nào thì còn đi tiếp. <Term k="hoiquy">Mean reversion</Term> cược rằng giá lệch xa thì sẽ quay lại (<Page n="37" />), và <Term k="luoi">grid</Term> cũng vậy (<Page n="63" />). Thị trường đi ngang thì mean reversion ăn tiền của momentum, còn khi có xu hướng thì ngược lại.</p>
          <p>Những năm Covid, momentum là chiến lược được dùng nhiều nhất ở Việt Nam, nhưng sách nói rõ là không gì bảo đảm nó còn hiệu quả về lâu dài (<Page n="37" />). Bạn vừa thấy đó: <Term k="trangthai">market regime</Term> chỉ rõ ràng khi mọi chuyện đã qua.</p>
          <p>Sách liệt kê mười nhóm chiến lược (<Page n="37–39" />) nhưng bỏ sót grid. Tám nhóm còn lại (chín thẻ, vì market-neutral có hai) cần tốc độ, dữ liệu ngoài giá hoặc <Term k="bankhong">short sell</Term> cổ phiếu, những thứ desk của bạn chưa có. Riêng mean reversion thì sách dịch nhầm thành hồi quy “trung vị”, vì mean là trung bình (<a href="#/dinh-chinh">đính chính</a>).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <ChonGiaThuyet />
          <HienNay k="ban-khong" />
          <HienNay k="tien-mo-mot-hop-dong" />
        </>
      }
    />
  );
}
