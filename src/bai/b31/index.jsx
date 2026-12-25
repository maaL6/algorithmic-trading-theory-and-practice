import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { money, num, pct, signedPct } from '../../core/format.js';
import { BO, HIEM, KIN, MA_THAT, NHIEU_VAN, O, SAU, SO_BO, TAU, TIEN, TOI_THIEU, TONG, TRO_LY, TRONG, boKhoe, cot, duongVon, lechNam, moiBo, tuongQuan, xepHang, xepLoai } from './mo-phong.js';
import Canh from './canh.jsx';
import { giua, useTien, useTron } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b31.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const p0 = (x) => signedPct(x, 0);
const tenBo = (j) => { const b = BO[j]; return `nhìn lại ${b.nhin} phiên, ngưỡng ${num(b.lech, 1)}%, vào lệnh lúc ${b.gio}`; };
const DOAN = { giu: 'gần bằng in-sample', nua: 'khoảng một nửa in-sample', khong: 'quanh 0%', lo: 'lỗ nặng' };

// Mỗi bộ tham số đã thử là một ô, xếp vào cột theo mức lãi.
function DongGach({ van, n }) {
  const [ref, w] = useWidth();
  const daVe = Math.round(useTron(n, `${van}/${n}`, 900)); // vừa bấm thử thêm thì các ô xếp dần lên
  const ds = moiBo(van).slice(0, daVe), nhat = ds.length ? ds.reduce((b, x) => (x.trong > b.trong ? x : b)) : null;
  const lai = ds.map((x) => x.trong), c = cot(lai);
  const lo = -16, hi = 16, cao = 190, day = cao - 24, W = Math.max(w, 260), bw = W / (hi - lo);
  const dinh = Math.max(12, ...c.values()), ky = (k) => (daVe * O * Math.exp(-((k * O) ** 2) / (2 * lechNam(TRONG) ** 2))) / (lechNam(TRONG) * Math.sqrt(2 * Math.PI));
  const u = Math.min(9, (day - 44) / dinh), x = (v) => (v / O - lo) * bw, o = nhat ? Math.floor(nhat.trong / O + 1e-9) : 0;
  const treo = day - Math.max(0, ...[...c].filter(([k]) => Math.abs(k - o) < 7).map(([, so]) => so)) * u - 22; // chữ nằm trên mọi cột quanh nó
  const chuong = Array.from({ length: 65 }, (_, i) => lo + i / 2).map((k, i) => `${i ? 'L' : 'M'}${((k - lo) * bw).toFixed(1)} ${(day - ky(k) * u).toFixed(1)}`).join('');
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg class="b31-gach" width={W} height={cao} role="img" aria-label={n ? `${num(n)} bộ đã thử, lãi in-sample từ ${p0(Math.min(...lai))} tới ${p0(Math.max(...lai))} một năm, dồn quanh 0%.` : 'Chưa thử bộ nào.'}>
          {[-0.6, -0.3, 0, 0.3, 0.6].map((v) => <g key={v}><line class={v ? 'grid' : 'ref'} x1={x(v)} x2={x(v)} y1={4} y2={day} /><text class="tick" x={x(v)} y={cao - 6} text-anchor="middle">{p0(v)}</text></g>)}
          {[...c].map(([k, so]) => (u >= 4
            ? Array.from({ length: so }, (_, i) => <rect key={`${k}-${i}`} class={k < 0 ? 'down' : 'up'} x={(k - lo) * bw + 1} width={Math.max(1, bw - 2)} y={day - (i + 1) * u + 1} height={u - 1} />)
            : <rect key={k} class={k < 0 ? 'down' : 'up'} x={(k - lo) * bw + 1} width={Math.max(1, bw - 2)} y={day - so * u} height={so * u} />))}
          {daVe >= TOI_THIEU && <path class="line dash" d={chuong} />}
          {nhat && <g><line class="b31-chi" x1={(o - lo + 0.5) * bw} x2={(o - lo + 0.5) * bw} y1={day - c.get(o) * u - 3} y2={treo + 4} />
            <text class="mark-label" x={(o - lo + 0.5) * bw + (o > 8 ? 6 : 0)} y={treo} text-anchor={o > 8 ? 'end' : 'middle'}>bộ lãi nhất</text></g>}
        </svg>
      )}
    </div>
  );
}

function DuongVon({ van, bo, den, toi, cao = 220 }) {
  const diem = useMemo(() => duongVon(van, bo.j, den), [van, bo.j, den]);
  const v = diem.map((d) => d[1]), buoc = 20, a = Math.floor((Math.min(...v) - 4) / buoc) * buoc, b = Math.ceil((Math.max(...v) + 4) / buoc) * buoc;
  const moc = den > TRONG + KIN ? [{ x: TRONG, label: '' }, { x: TRONG + KIN, label: 'một năm sau' }] : den > TRONG ? [{ x: TRONG, label: 'hết in-sample' }] : [];
  return (
    <LineChart height={cao} label={`Vốn của bộ ${tenBo(bo.j)}: 100 thành ${num(v[TRONG])} sau ${TRONG} phiên in-sample${den > TRONG ? `, ${num(v[TRONG + KIN])} khi hết phần out-of-sample` : ''}${den > TRONG + KIN ? `, ${num(v[den])} sau thêm một năm` : ''}.`}
      series={[{ id: 'v', name: 'vốn', tone: 'white', points: diem }]} den={toi} marks={moc} tipX={(x) => <em>Phiên {num(x)}</em>}
      x={{ min: 0, max: den, ticks: [0, TRONG, ...(den > TRONG ? [TRONG + KIN] : []), ...(den > TRONG + KIN ? [den] : [])], fmt: (x) => num(x), label: 'Phiên' }}
      y={{ min: a, max: b, ticks: Array.from({ length: Math.round((b - a) / buoc) + 1 }, (_, i) => a + i * buoc).filter((_, i, d) => d.length < 7 || i % 2 === 0), fmt: (y) => num(y), tip: (y) => num(y, 1) }} refs={[100]} />
  );
}

// Mỗi chấm là một bộ tham số: ngang là in-sample, dọc là out-of-sample.
function DamMay({ van, tau }) {
  const [ref, w] = useWidth();
  const ds = moiBo(van, tau), r = tuongQuan(ds.map((x) => x.trong), ds.map((x) => x.kin));
  const W = Math.max(Math.min(w, 520), 260), H = Math.round(W * 0.62), l = 48, d = 36, M = 1.5;
  const sx = (v) => l + ((v + M) / (2 * M)) * (W - l - 8), sy = (v) => H - d - ((v + M) / (2 * M)) * (H - d - 8);
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg class="b31-may" width={W} height={H} role="img" aria-label={`${num(SO_BO)} bộ tham số, tương quan giữa lãi in-sample và lãi out-of-sample là ${num(r, 2)}.`}>
          {[-1, 0, 1].map((v) => <g key={v}><line class="grid" x1={l} x2={W - 8} y1={sy(v)} y2={sy(v)} /><line class="grid" x1={sx(v)} x2={sx(v)} y1={8} y2={H - d} /><text class="tick" x={l - 6} y={sy(v) + 4} text-anchor="end">{p0(v)}</text><text class="tick" x={sx(v)} y={H - d + 16} text-anchor="middle">{p0(v)}</text></g>)}
          {ds.filter((x) => Math.abs(x.trong) < M && Math.abs(x.kin) < M).map((x) => <circle key={x.j} cx={sx(x.trong)} cy={sy(x.kin)} r="1.8" />)}
          <text class="axis" x={W - 8} y={H - 3} text-anchor="end">Lãi in-sample</text>
        </svg>
      )}
      <p class="hint b31-doc">Tương quan là <b>{num(r, 2)}</b>. Theo bảng của sách, mức này là <b>{xepLoai(r)}</b> (<Page n="108" />).</p>
    </div>
  );
}

const MOI = { van: 1, n: 0, buoc: 0, quyet: null, loiThe: 0, daXong: 0 };
function ThuThuatToan({ guess, play, keep, unlock, read }) {
  const { van, n, buoc, quyet, loiThe, daXong } = { ...MOI, ...play };
  const dau = useRef(null);
  const hang = useMemo(() => xepHang(van, n), [van, n]), nhat = hang[0];
  const khoe = useMemo(() => (buoc === 2 ? boKhoe(van, n) : null), [van, n, buoc]);
  // Mở thêm một đoạn giá thì đường vốn chạy dần qua đoạn đó.
  const pMo = useTien(`${van}/${buoc}/${quyet}`, 900), toi = (a, b) => (pMo === 1 ? undefined : giua(a, b, pMo));
  const dat = (patch) => keep({ ...MOI, ...play, ...patch });
  // Mỗi chặng thế chỗ chặng trước, nên đưa người học về đầu bảng để thấy kết quả mới.
  const sang = (patch) => { dat(patch); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const quyetDinh = (quyet) => { sang({ quyet, daXong: daXong + 1 }); unlock(); };
  const doanTrung = nhat && (guess === 'giu' ? nhat.kin >= nhat.trong * 0.8 : guess === 'nua' ? nhat.kin >= nhat.trong * 0.3 && nhat.kin < nhat.trong * 0.8 : guess === 'khong' ? Math.abs(nhat.kin) < 0.15 : nhat.kin <= -0.15);

  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>{buoc === 0 ? 'Thử cho tới khi có bộ tham số bạn ưng' : buoc === 1 ? 'Kết quả out-of-sample' : quyet ? 'Một năm sau' : 'Trợ lý đề xuất một bộ khác'}</h2>
        {buoc === 0 && <p>Mỗi lần thử là một bộ gồm ba <Term k="thamso">tham số</Term>, chạy trên {TRONG} phiên đầu. Bạn cần thử ít nhất {TOI_THIEU} bộ và được thử nhiều nhất {num(SO_BO)} bộ. Khi thấy đủ rồi thì bạn chốt bộ lãi nhất và mở phần out-of-sample.</p>}
        {buoc === 1 && <p>Bạn đã thử {num(n)} bộ và giữ lại bộ lãi nhất: {tenBo(nhat.j)}.</p>}
        {buoc === 2 && !quyet && <p>Trong lúc bạn đi ăn trưa, trợ lý mở luôn phần out-of-sample của {TRO_LY} bộ đứng đầu bảng. “Có bộ này đẹp ở cả hai phần: in-sample {p0(khoe.trong)}, out-of-sample {p0(khoe.kin)}. Mình rót 100 triệu nhé?”</p>}
        {quyet && <p>{quyet === 'rot' ? 'Bạn rót 100 triệu đồng vào bộ mà trợ lý đề xuất.' : quyet === 'giay' ? 'Bạn cho bộ đó chạy paper trading một năm.' : 'Bạn bỏ bộ đó. Trợ lý thấy tiếc nên vẫn tự theo dõi nó thêm một năm.'} Con số trợ lý đưa ra lúc xin tiền là {p0(khoe.kin)} một năm.</p>}
      </div>
      <div class="board">
        <div class="board-head"><h3>Lượt {van}{buoc > 0 && `, đã thử ${num(n)} bộ`}</h3><span>Giá và lệnh mô phỏng, chưa trừ phí</span></div>

        {buoc === 0 && (
          <>
            <div class="stats b31-ba">
              <Stat label="Đã thử" value={`${num(n)} bộ`} />
              <Stat label="Bộ lãi nhất, quy ra năm" value={nhat ? p0(nhat.trong) : 'chưa có'} tone={nhat ? mau(nhat.trong) : ''} />
              <Stat label="Trung bình các bộ" value={nhat ? p0(hang.reduce((s, x) => s + x.trong, 0) / n) : 'chưa có'} />
            </div>
            <figure class="solo">
              <figcaption>Mỗi ô là một bộ tham số, xếp vào cột theo mức lãi quy ra năm trên {TRONG} phiên đầu. Vạch vàng là hòa vốn.{n >= TOI_THIEU && ' Đường đứt là hình bạn sẽ thấy nếu kết quả chỉ do may rủi.'}</figcaption>
              <DongGach van={van} n={n} />
            </figure>
            <div class="controls">
              <div class="btn-row" role="group" aria-label="Thử thêm bộ tham số">
                {[1, 10, 100, 300].map((k) => <button key={k} type="button" class="btn led" disabled={n + k > SO_BO} onClick={() => dat({ n: n + k })}>Thử {k} bộ</button>)}
              </div>
              <button type="button" class="btn led solid" disabled={n < TOI_THIEU} onClick={() => sang({ buoc: 1 })}>{n < TOI_THIEU ? `Thử ít nhất ${TOI_THIEU} bộ rồi mới được chốt` : `Chốt bộ ${p0(nhat.trong)}, mở phần out-of-sample`}</button>
            </div>
            {nhat && <p class="hint">Bộ lãi nhất lúc này: {tenBo(nhat.j)}.</p>}
          </>
        )}

        {buoc === 1 && (
          <>
            <div class="stats b31-ba">
              <Stat label={`${TRONG} phiên in-sample`} value={p0(nhat.trong)} tone={mau(nhat.trong)} note="quy ra một năm" />
              <Stat label={`${KIN} phiên out-of-sample`} value={p0(nhat.kin)} tone={mau(nhat.kin)} note="quy ra một năm" />
              <Stat label="Bạn đã đoán" value={DOAN[guess]} />
            </div>
            <figure class="solo"><figcaption>Vốn bắt đầu từ 100 (vạch vàng). Bên phải vạch đứng là phần out-of-sample.</figcaption><DuongVon van={van} bo={nhat} den={TRONG + KIN} toi={toi(TRONG, TRONG + KIN)} /></figure>
            <div class="verdict">
              <p><b>{doanTrung ? 'Lượt này ra đúng như bạn đoán.' : 'Lượt này không ra như bạn đoán.'}</b> {van === 1 && nhat.trong >= HIEM.lai ? `Một bộ lãi tới ${pct(HIEM.lai)} khá hiếm: cứ 100 lượt thử 300 bộ thì chỉ khoảng ${HIEM.moi100} lượt gặp được. ` : 'Một lượt thì có may có rủi. '}Nếu chơi lại hàng nghìn lượt, mỗi lượt thử 300 bộ, thì bộ lãi nhất trung bình đạt {p0(NHIEU_VAN.trong300)} một năm khi chạy in-sample. Sang out-of-sample, trung bình các bộ đó chỉ còn {num(0)}%, và một nửa số lượt bị lỗ.</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={() => sang({ buoc: 2 })}>Đi ăn trưa, để trợ lý ở lại</button></div>
            </div>
          </>
        )}

        {buoc === 2 && !quyet && (
          <>
            <p class="lead-in">Đây là kết quả out-of-sample của {TRO_LY} bộ, xếp từ lãi nhiều nhất trở xuống. Dòng vàng là bộ trợ lý đề xuất. Có {khoe.dau.filter((x) => x.kin < 0).length} bộ bị lỗ, trong đó {nhat.kin < 0 ? 'có cả' : 'không có'} bộ bạn đã chọn.</p>
            <NhatKy label={`Kết quả out-of-sample của ${TRO_LY} bộ đứng đầu`} cao={290} cot={['Out-of-sample', 'In-sample', 'Hạng in-sample']}
              dong={khoe.dau.map((x, i) => ({ id: x.j, tone: i + 1 === khoe.hang ? 'tc' : undefined, hang: i + 1, x })).sort((a, b) => b.x.kin - a.x.kin).map((d) => ({ id: d.id, tone: d.tone, o: [p0(d.x.kin), p0(d.x.trong), `${d.hang}`] }))} />
            <div class="controls"><div class="btn-row" role="group" aria-label="Quyết định">
              <button type="button" class="btn led solid" onClick={() => quyetDinh('rot')}>Rót 100 triệu ngay</button>
              <button type="button" class="btn led" onClick={() => quyetDinh('giay')}>Chạy paper trading một năm đã</button>
              <button type="button" class="btn led" onClick={() => quyetDinh('bo')}>Bỏ bộ này</button>
            </div></div>
          </>
        )}

        {quyet && (
          <>
            <div class="stats b31-ba">
              <Stat label="In-sample" value={p0(khoe.trong)} tone={mau(khoe.trong)} note={`hạng ${khoe.hang} trong ${num(n)} bộ`} />
              <Stat label="Out-of-sample" value={p0(khoe.kin)} tone={mau(khoe.kin)} note={`cao nhất trong ${TRO_LY} bộ`} />
              <Stat label="Một năm tiếp theo" value={p0(khoe.sau)} tone={mau(khoe.sau)} note={quyet === 'rot' ? `100 triệu thành ${money(TIEN * (1 + khoe.sau))}` : quyet === 'giay' ? 'paper trading nên bạn không mất đồng nào' : 'bạn vẫn còn đủ 100 triệu'} />
            </div>
            <figure class="solo"><figcaption>Vốn của bộ trợ lý đề xuất, bắt đầu từ 100 (vạch vàng). Phần out-of-sample nằm giữa hai vạch đứng.</figcaption><DuongVon van={van} bo={khoe} den={TONG} toi={toi(TRONG + KIN, TONG)} /></figure>
            <div class="verdict">
              <p>Cứ 1.000 người rót tiền vào một bộ được chọn theo kiểu này thì sau một năm có khoảng {num(NHIEU_VAN.loMotNam)} người lỗ, và chỉ chừng {num(NHIEU_VAN.dat40)} người lãi được từ 40% trở lên. Đây là code bên trong thuật toán:</p>
              <pre class="b31-ma" tabIndex={0}>{MA_THAT}</pre>
              <p>Đổi tham số thì chỉ làm đồng xu rơi khác đi. Thử {num(n)} bộ rồi giữ bộ lãi nhất cũng giống như tung {num(n)} đồng xu rồi giữ đồng gặp may nhất.</p>
              <div class="actions">
                <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
                <button type="button" class="btn led" onClick={() => sang({ van: van + 1, n: 0, buoc: 0, quyet: null })}>Chơi lượt {van + 1} với giá khác</button>
              </div>
            </div>
          </>
        )}
      </div>
      {quyet && (
        <div class="board b31-sau">
          <div class="board-head"><h3>Nếu thuật toán có alpha thật thì trông ra sao?</h3><span>Mô phỏng, đủ {num(SO_BO)} bộ</span></div>
          <div class="controls"><Segments label="Mức alpha thật trong các bộ tham số" value={loiThe} onChange={(v) => keep({ loiThe: v })} options={[{ v: 0, ten: 'Không có' }, { v: 1, ten: 'Ít' }, { v: 2, ten: 'Nhiều' }]} /></div>
          <figure class="solo"><figcaption>Mỗi chấm là một bộ tham số, chiều ngang là lãi in-sample, chiều dọc là lãi out-of-sample. Khi có <Term k="alpha">alpha</Term> thật, bộ nào lãi in-sample thì thường cũng lãi out-of-sample, nên đám chấm nghiêng lên.</figcaption><DamMay van={van} tau={TAU[loiThe]} /></figure>
        </div>
      )}
      <p class="fine">Lượt nào cũng chạy với seed cố định, web không chọn trước cho đẹp. Mỗi phiên giá lên hoặc xuống khoảng 1%. Nếu giá biến động mạnh hơn thì mọi con số ở đây cũng lớn theo. Lãi được quy ra năm bằng cách lấy trung bình mỗi phiên nhân với 250, không tính <Term k="laikep">lãi kép</Term>.</p>
    </>
  );
}

const MO_DAU = {
  giu: 'Mức lãi in-sample không giữ được khi sang out-of-sample, tính trung bình thì chỉ còn quanh 0%.',
  nua: 'Trừ đi một nửa vẫn chưa đủ, vì tính trung bình thì kết quả out-of-sample chỉ quanh 0%.',
  khong: 'Đúng như bạn đoán, tính trung bình thì kết quả out-of-sample chỉ quanh 0%.',
  lo: 'Không có chuyện lãi đẹp thì sau đó phải trả lại. Tính trung bình, kết quả out-of-sample quanh 0%, lãi hay lỗ là do may rủi.',
};

export default function Bai31() {
  return (
    <LessonShell id={31}
      intro={
        <div class="prose">
          <p>Một người bạn gửi cho bạn một thuật toán giao dịch chỉ số trong ngày. Nó có ba <Term k="thamso">tham số</Term>: nhìn lại bao nhiêu phiên, ngưỡng bao nhiêu phần trăm và vào lệnh lúc mấy giờ. Bạn không biết bên trong viết gì.</p>
          <p>Bạn có giá của 250 phiên. Bạn <Term k="kiemthu">backtest</Term> vài trăm bộ tham số trên 175 phiên đầu, gọi là phần <Term k="trongmau">in-sample</Term>. Còn 75 phiên cuối thì để riêng, chưa đụng tới, gọi là phần out-of-sample. Thử xong, bạn giữ lại bộ lãi nhất rồi mới mở phần out-of-sample ra xem. Bạn đang có 100 triệu đồng chờ rót vào.</p>
        </div>
      }
      slip={{
        title: 'Trên phần out-of-sample, bộ lãi nhất đó sẽ ra sao?',
        options: [
          { id: 'giu', text: 'Lãi gần bằng in-sample, vì nó đã thắng mấy trăm bộ khác' },
          { id: 'nua', text: 'Lãi khoảng một nửa in-sample, sau khi trừ phần may mắn' },
          { id: 'khong', text: 'Quanh 0%, giống như một bộ chọn đại' },
          { id: 'lo', text: 'Lỗ nặng, vì lãi đẹp quá thì sau đó phải trả lại' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <ThuThuatToan {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Kết quả của 300 đồng xu xếp thành hình quả chuông quanh số 0, giống Hình 08 (<Page n="106–107" />). Chọn bộ lãi nhất là lấy đúng mép phải, trong mô phỏng này khoảng 54% một năm. Càng thử nhiều thì con số đó càng cao.</p>
          <p>Backtest chỉ có ích khi dự đoán được kết quả giao dịch thật, và sách đòi độ tin cậy ít nhất 50% (<Page n="107" />). Muốn biết có đáng tin không thì so bốn giai đoạn: in-sample, out-of-sample, <Term k="trengiay">paper trading</Term> và tài khoản nhỏ. <Term k="tuongquan">Tương quan</Term> dưới 0,3 là xấu, trên 0,8 là tuyệt vời (<Page n="108" />).</p>
          <p>Phần out-of-sample chỉ dùng được một lần. Trợ lý xem 20 bộ rồi chọn bộ đẹp nhất, tức là lại chọn theo may mắn, nên bộ đó trung bình cũng lãi 54%.</p>
          <p>Out-of-sample cũng vẫn là quá khứ, ai cũng biết 2020–2021 tăng mạnh còn 2022 lao dốc (<Page n="108" />). Vì vậy cần thêm <Term k="kiemthutuonglai">forward test</Term> trên những phiên chưa xảy ra: paper trading rồi tới tài khoản nhỏ (<Page n="109" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Từ giờ, mỗi khi thử thêm một bộ tham số cho thuật toán của mình, bạn hãy ghi lại. Khi nói thuật toán lãi bao nhiêu, bạn cũng phải nói đã thử bao nhiêu bộ mới có con số đó.</p>
          <p class="fine">Sách không nói rõ tương quan ở <Page n="108" /> là tính giữa hai dãy số nào. Bài này tính giữa lãi in-sample và lãi out-of-sample của cùng 1.000 bộ tham số, và đó là cách hiểu của web. Các bộ ở đây độc lập với nhau. Ngoài đời, những bộ gần nhau thường cho kết quả giống nhau, nên khi thử 300 bộ thật, con số bị thổi phồng ít hơn ở đây một chút.</p>
        </>
      }
    />
  );
}
