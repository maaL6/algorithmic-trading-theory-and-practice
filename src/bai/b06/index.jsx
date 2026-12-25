import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { STEPS } from '../../data/steps.js';
import { CHO, CON, CUA, GIAY, IDS, lai, laiNam, loiTheThat, NHO, nhieuVan, sut, tienCuaBan, TRONG, van } from './mo-phong.js';
import { SEED } from './seed.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b06.css';

const mau = (x) => (x > 0 ? 'up' : 'down');
const ten = (ds) => ds.map((id) => CON[id].ten).join(', ').replace(/, ([^,]*)$/, ' và $1');
const pt = (x, d = 0) => signedPct(x, d);
const bai = (s) => (s.lessons.length > 1 ? `bài ${s.lessons[0]}–${s.lessons.at(-1)}` : `bài ${s.lessons[0]}`);
const con = (qd, g) => IDS.filter((id) => CUA.filter((c) => c < g).every((c) => qd[c]?.[id] === true));
// Bỏ qua từ bước g: giao cho những thuật toán đã qua các bước trước và chưa bị loại ở bước đang đứng.
const giao = (qd, g) => con(qd, g).filter((id) => qd[g]?.[id] !== false);
const dungO = (qd, id) => CUA.find((c) => qd[c]?.[id] === false) ?? null;
const DAU3 = { 1: 'Bốn ý tưởng đã được viết thành luật mua bán.', 2: 'Đã có giá của 500 phiên, chia làm hai phần 70% và 30%.', 3: 'Đã bỏ dòng trùng, bù chỗ thiếu và sửa lệch giờ.' };

const VIEC = {
  4: <>Bạn chạy lại backtest trên 350 phiên đầu, tức 70% dữ liệu, gọi là phần <Term k="trongmau">in-sample</Term>. Lần này trừ đủ thuế, phí và <Term k="truotgia">slippage</Term>. Ngoài lãi, bạn nhớ xem cả <Term k="mdd">max drawdown</Term> và số lệnh.</>,
  5: <>Luật của mỗi thuật toán có vài con số chỉnh được, gọi là <Term k="thamso">tham số</Term>. Đổi nhẹ các con số đó thì ra tám bộ kế bên, và cả tám đều đã được chạy backtest. Cột trắng ở giữa là bộ đang dùng, cột xám là các bộ kế bên.</>,
  6: 'Bạn mở phần 30% đã để riêng, gồm 150 phiên. Phần này chỉ nên mở một lần. Kết quả out-of-sample có còn giống in-sample không?',
  7: <><Term k="trengiay">Paper trading</Term> trong hai tháng, tức 42 phiên, trên giá đang chạy ngoài thị trường. Hệ thống ghi lại lệnh như thật nhưng không gửi lên sàn.</>,
  8: <>Thêm hai tháng nữa, lần này đặt lệnh thật với 30 triệu đồng, đủ <Term k="kyquy">margin</Term> cho một hợp đồng. Tới lúc này bạn mới đo được giá khớp thật lệch bao nhiêu so với giá đã giả định.</>,
};
const LUU = {
  7: 'Hai tháng là khá ngắn: một thuật toán không có lợi thế nào vẫn có thể lãi hoặc lỗ 6% chỉ vì may rủi.',
  8: 'Bạn nên so slippage trước rồi mới nhìn lãi lỗ, vì 42 phiên là quá ít để chỉ dựa vào con số lãi.',
};

const So = ({ ten: t, v, tone }) => <span><small>{t}</small><span class={tone ?? ''}>{v}</span></span>;
function Hang({ canh, label }) {
  const c = (x) => Math.min(1, Math.abs(x) / 0.4) * (x > 0 ? 70 : 30);
  return <div class="b06-hang" role="img" aria-label={label}>{canh.map((x, i) => <span key={i} class={i === 4 ? 'b06-giua' : ''}><i style={x > 0 ? { bottom: '30%', height: `${c(x)}%` } : { top: '70%', height: `${c(x)}%` }} /></span>)}</div>;
}
function SoLieu({ g, id, d }) {
  const c = CON[id];
  if (g === 4) return <><So ten="Theo hồ sơ, mỗi năm" v={pt(laiNam(d.hoSo))} /><So ten="Sau thuế và phí" v={pt(laiNam(d.trong))} tone={mau(laiNam(d.trong))} /><So ten="Max drawdown" v={`−${pct(sut(d.trong))}`} /><So ten="Số lệnh" v={num(c.lenh * TRONG)} /></>;
  if (g === 5) {
    const ben = d.canh.filter((_, i) => i !== 4), tb = ben.reduce((s, x) => s + x, 0) / 8;
    return <><Hang canh={d.canh} label={`${c.ten}: bộ tham số đang dùng ${pt(d.canh[4])} mỗi năm, tám bộ kế bên từ ${pt(Math.min(...ben))} tới ${pt(Math.max(...ben))}`} /><So ten="Bộ đang dùng" v={pt(d.canh[4])} tone={mau(d.canh[4])} /><So ten="Trung bình 8 bộ kế bên" v={pt(tb)} tone={mau(tb)} /></>;
  }
  if (g === 6) return <><So ten="In-sample, mỗi năm" v={pt(laiNam(d.trong))} tone={mau(laiNam(d.trong))} /><So ten="Out-of-sample, mỗi năm" v={pt(laiNam(d.ngoai))} tone={mau(laiNam(d.ngoai))} /></>;
  if (g === 7) return <><So ten="Out-of-sample, mỗi năm" v={pt(laiNam(d.ngoai))} tone={mau(laiNam(d.ngoai))} /><So ten="Hai tháng paper trading" v={pt(lai(d.giay), 1)} tone={mau(lai(d.giay))} /></>;
  return <><So ten="Slippage đã giả định" v={`${num(c.gia, 1)} điểm`} /><So ten="Đo được, mỗi lệnh" v={`${num(c.that, 1)} điểm`} /><So ten="Hai tháng tiền thật" v={pt(lai(d.nho), 1)} tone={mau(lai(d.nho))} /></>;
}

function Cua({ g, v, qd, keep, dong, nhay }) {
  const ds = con(qd, g), chua = ds.filter((id) => qd[g]?.[id] === undefined);
  return (
    <div class="b06-mo">
      <p>{VIEC[g]}</p>
      <ul class="b06-con">
        {ds.map((id) => (
          <li key={id}><b>{CON[id].ten}</b><div class="b06-so"><SoLieu g={g} id={id} d={v[id]} /></div>
            <Segments label={<span class="sr">Quyết định với {CON[id].ten}</span>} value={qd[g]?.[id]} options={[{ v: true, ten: 'Đi tiếp' }, { v: false, ten: 'Loại' }]} onChange={(x) => keep({ qd: { ...qd, [g]: { ...qd[g], [id]: x } } })} /></li>
        ))}
      </ul>
      {LUU[g] && <p class="hint">{LUU[g]}</p>}
      <div class="actions">
        <button type="button" class="btn led solid" disabled={chua.length > 0} onClick={dong}>Chốt bước {g}, sang bước sau</button>
        <button type="button" class="btn led" disabled={!giao(qd, g).length} onClick={nhay}>Bỏ qua các bước còn lại, giao vốn luôn</button>
      </div>
      {chua.length > 0 && <p class="hint">Bạn chưa quyết định: {ten(chua)}.</p>}
    </div>
  );
}

const SU_THAT = {
  tho: 'Lãi trước phí là có thật, nhưng 8 lệnh mỗi ngày thì thuế phí ăn hết. Ngay ở bước 4 đã thấy được.',
  rong: 'Không có lợi thế nào. Hồ sơ đẹp vì đây là bộ may nhất trong 500 bộ. Bước 5 đã đáng ngờ, tới bước 6 thì lộ hẳn.',
  seu: 'Sẽ có lãi nếu khớp đúng giá mong muốn. Thực tế mỗi lệnh khớp xấu hơn giả định 0,7 điểm, và chỉ bước 8 mới đo ra được.',
  rua: 'Hồ sơ kém nhất và lợi thế nhỏ, nhưng lợi thế đó có thật.',
};
function KetQua({ tienDo, v, qd, guess, nhay, quayLai, lamLai, read }) {
  const ds = nhay ? giao(qd, nhay) : con(qd, 9), duoc = nhay ? (nhay === 8 ? GIAY : 0) : CHO;
  const vaoNho = nhay ? [] : con(qd, 8), phieu = guess === 'chia' ? IDS : [guess];
  const a = tienCuaBan(v, ds, duoc, vaoNho), b = tienCuaBan(v, phieu, 0);
  const ca = a.at(-1)[1], cb = b.at(-1)[1], tenB = guess === 'chia' ? 'chia đều cho cả bốn' : `giao hết cho ${CON[guess].ten}`;
  const lon = useMemo(() => nhieuVan(), []);
  const cung = nhay && duoc === 0 && ds.join() === phieu.join();
  return (
    <div class="b06-mo">
      <p>{nhay ? <><b>Bạn bỏ qua từ bước {nhay} trở đi và giao 100 triệu cho {ten(ds)}{duoc ? ' sau hai tháng paper trading' : ' ngay thứ Hai'}.</b></>
        : ds.length ? <><b>Bốn tháng sau, bạn giao 100 triệu cho {ten(ds)}.</b> Rồi một năm trôi qua.</>
          : <><b>Không thuật toán nào đi hết các bước, nên 100 triệu vẫn nằm yên.</b> Theo sách, bạn quay về bước 1 với một giả thuyết khác.</>}</p>
      <div class="stats" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Stat label="Vốn của bạn" value={`${num(ca, 1)} triệu`} tone={ca > 100.05 ? 'up' : ca < 99.95 ? 'down' : ''} note={nhay ? `bỏ qua từ bước ${nhay}` : ds.length ? 'đi đủ các bước' : 'chưa giao cho ai'} />
        <Stat label="Nếu theo lựa chọn ban đầu" value={`${num(cb, 1)} triệu`} tone={mau(cb - 100)} note={`${tenB} từ thứ Hai`} />
      </div>
      <figure class="solo">
        <figcaption>Vốn tính từ thứ Hai tuần sau, đơn vị triệu đồng. Mô phỏng 334 phiên. Vạch vàng là vốn ban đầu.</figcaption>
        <LineChart height={240} den={tienDo === 1 ? undefined : tienDo * 334} label={`Vốn cuối kỳ của bạn ${num(ca, 1)} triệu, theo lựa chọn ban đầu ${num(cb, 1)} triệu`}
          series={[{ id: 'a', name: 'của bạn', tone: 'white', points: a }, ...(cung ? [] : [{ id: 'b', name: 'theo lựa chọn', tone: 'dash', points: b }])]}
          marks={duoc && ds.length ? [{ x: duoc, label: 'giao đủ vốn' }] : []} refs={[100]} tipX={(x) => <em>Phiên {num(x)}</em>}
          x={{ min: 0, max: 334, ticks: [0, 84, 167, 250, 334], fmt: (x) => num(x), label: 'Phiên' }}
          y={{ min: 50, max: 160, ticks: [50, 75, 100, 125, 150], fmt: (x) => num(x), tip: (x) => `${num(x, 1)} triệu` }} />
        <ul class="legend"><li><i class="key white" />Vốn của bạn</li>{!cung && <li><i class="key dash" />Theo lựa chọn ban đầu: {tenB}</li>}</ul>
      </figure>
      {nhay
        ? <><p>{ca < 99.95 ? 'Bạn đã mất tiền mà vẫn chưa biết vì sao, vì những bước có thể cho bạn thấy lý do thì đã bị bỏ qua.' : 'Lần này có lãi, nhưng bạn không biết lãi đến từ thuật toán nào và có lặp lại được không.'} Bạn hãy quay lại bước {nhay} và đi cho đủ để xem kết quả khác thế nào.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={quayLai}>Quay lại bước {nhay}</button></div></>
        : (
          <>
            {guess === 'rua' && ca < cb && <p>Bạn chọn trúng thuật toán tốt, và giao vốn ngay còn lãi nhiều hơn vì không phải chờ bốn tháng. Nhưng vào thứ Hai đó, Rùa có hồ sơ kém nhất, nên chẳng có gì cho thấy nó hơn ba thuật toán kia.</p>}
            {!ds.includes('rua') && <p><b>Bạn đã loại Rùa ở bước {dungO(qd, 'rua')}.</b> Đây lại là thuật toán duy nhất kiếm được tiền. Kiểm tra kỹ thì cũng có lúc loại nhầm thuật toán tốt.</p>}
            <h3>Bốn thuật toán thật ra thế nào</h3>
            <ul class="b06-ket">
              {IDS.map((id) => <li key={id}><b>{CON[id].ten}<small>{dungO(qd, id) ? `bạn loại ở bước ${dungO(qd, id)}` : 'bạn cho chạy thật'}</small></b><span class={mau(lai(v[id].that))}>{pt(lai(v[id].that))}<small>năm chạy thật</small></span><span>{SU_THAT[id]}</span></li>)}
            </ul>
            <h3>Chạy một lần thì còn tùy may rủi</h3>
            <p>Web đã chọn sẵn lần chạy này cho dễ thấy: chỉ khoảng {num(lon.dep * 100)} trên 100 lần là cả bốn thuật toán cùng lộ ra ở đúng những bước như vậy. Dưới đây là 2.000 lần chạy khác, được chấm bằng một luật cố định: bước 4 vẫn còn lãi, bước 6 giữ được ít nhất nửa mức lãi in-sample, bước 7 và bước 8 không lỗ.</p>
            <div class="table-scroll"><table class="quote">
              <caption class="sr">Tỷ lệ đạt từng bước của bốn thuật toán trong 2.000 lần chạy</caption>
              <thead><tr><th scope="col">Thuật toán</th><th scope="col">Đạt bước 4 và 6</th><th scope="col">Đạt cả bốn bước</th><th scope="col">Lỗ trong năm chạy thật</th></tr></thead>
              <tbody>{IDS.map((id) => <tr key={id}><th scope="row">{CON[id].ten}</th><td>{pct(lon[id].c6)}</td><td>{pct(lon[id].c8)}</td><td>{pct(lon[id].loNam)}</td></tr>)}</tbody>
            </table></div>
            <p>Rồng vẫn đạt bước 6 trong {pct(lon.rong.c6)} số lần chạy, nhưng đi hết cả bốn bước thì chỉ còn {pct(lon.rong.c8)}. Luật chặt như vậy cũng loại nhầm Rùa trong {pct(1 - lon.rua.c8)} số lần, vì 150 phiên hay hai tháng đều còn ngắn.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button><button type="button" class="btn led" onClick={lamLai}>Làm lại từ bước 4</button></div>
            <p class="hint">Nếu làm lại, bạn đã biết trước kết quả nên lần hai không còn là bài kiểm tra nữa. Dữ liệu out-of-sample cũng vậy, mở ra xem rồi là hết tác dụng.</p>
          </>
        )}
    </div>
  );
}

function BanDo({ guess, play, keep, unlock, unlocked, read }) {
  const v = useMemo(() => van(SEED), []);
  const qd = play?.qd ?? {}, cua = play?.cua ?? 4, nhay = play?.nhay ?? null;
  const tienDo = useTien(nhay || cua === 9 ? `xong${nhay}` : null, 900); // đường vốn chạy dần ra khi vừa có kết quả
  const dang = nhay ? 9 : cua, hetCon = cua === 9 && con(qd, 9).length === 0;
  const hong = hetCon ? CUA.find((c) => con(qd, c + 1).length === 0) : null;
  const cho = useRef(null);
  const toi = () => setTimeout(() => { cho.current?.focus({ preventScroll: true }); cho.current?.scrollIntoView({ block: 'start' }); }, 0);
  const dong = () => { const tiep = con(qd, cua + 1).length ? cua + 1 : 9; keep({ cua: tiep, nhay: null }); if (tiep === 9) unlock(); toi(); };
  const trangThai = (s) => (hong && s.n > hong ? 'off' : hong === s.n ? 'fail' : nhay && s.gate && s.n >= nhay ? 'off' : s.n === dang ? 'here' : s.n < dang ? 'pass' : 'idle');
  const chu = (s) => {
    if (s.n < 4) return DAU3[s.n];
    if (hong && s.n > hong && s.n < 9) return 'Không còn thuật toán nào để thử';
    if (nhay && s.gate && s.n >= nhay) return 'Bỏ qua';
    if (s.gate && s.n < cua) { const qua = con(qd, s.n + 1), bo = IDS.filter((id) => dungO(qd, id) === s.n); return `${qua.length ? `Đi tiếp: ${ten(qua)}.` : ''} ${bo.length ? `Về bước 1: ${ten(bo)}.` : ''}`.trim(); }
    return null;
  };
  return (
    <>
      <div class="lead">
        <h2>Đưa bốn thuật toán đi qua từng bước</h2>
        <p>Đây là chín bước trong Hình 02 của sách. Ba bước đầu đã làm xong. Từ bước 4 tới bước 8, thuật toán nào không đạt thì theo đường bên trái quay về bước 1.</p>
      </div>
      <div class="board map b06-ban">
        <div class="map-head"><div class="board-head"><h3>Sơ đồ chín bước</h3><span>Mô phỏng, vốn 100 triệu đồng</span></div></div>
        <ol class="steps">
          {STEPS.map((s) => {
            const st = trangThai(s), mo = s.n === dang;
            return (
              <li key={s.n} class={`step ${st} ${hong && s.n <= hong ? 'hot' : ''}`} ref={mo ? cho : undefined} tabIndex={mo ? -1 : undefined}>
                <div class="row">
                  <span class="flow" aria-hidden="true"><i class="spine" /><i class="rail" />{s.gate && <i class="link" />}{s.n === 1 && <i class="into" />}<span class={`node ${s.n === 1 ? 'pill' : s.gate ? 'gate' : 'box'}`}><b>{s.n}</b></span></span>
                  <span class="step-name full"><b>{s.name}</b>{chu(s) && <span>{chu(s)}</span>}<small>Chương {s.chapter}, {bai(s)}</small></span>
                </div>
                {mo && (cua === 9 || nhay
                  ? <KetQua tienDo={tienDo} v={v} qd={qd} guess={guess} nhay={nhay} read={read} quayLai={() => { keep({ nhay: null }); toi(); }} lamLai={() => { keep({ cua: 4, qd: {}, nhay: null }); toi(); }} />
                  : <Cua g={cua} v={v} qd={qd} keep={keep} dong={dong} nhay={() => { keep({ nhay: cua, daNhay: [...(play?.daNhay ?? []), cua].slice(-5) }); toi(); }} />)}
              </li>
            );
          })}
        </ol>
      </div>
      <p class="fine">Bốn thuật toán và mọi con số ở đây là mô phỏng. Kết quả mỗi phiên dao động khoảng 1%, còn cỡ lệnh giữ nguyên nên lãi lỗ chỉ cộng dồn.{unlocked && ` Lợi thế thật mỗi năm sau mọi chi phí: ${IDS.map((id) => `${CON[id].ten} ${pt(loiTheThat(id) * 250)}`).join(', ')}.`}</p>
      {!unlocked && <p class="fine">Đi hết các bước thì bạn xem được phần giải thích. Bạn có thể thử bỏ qua vài bước, nhưng rồi vẫn phải quay lại.</p>}
    </>
  );
}

const DAU = {
  tho: 'Bạn giao tiền cho Thỏ vì hồ sơ đẹp nhất. Nhưng con số đó chưa trừ thuế phí, trừ xong thì Thỏ lỗ ngay ở bước 4.',
  rong: 'Bạn giao tiền cho Rồng. Đây là bộ tham số may nhất trong 500 bộ, nên sang dữ liệu mới là hết đẹp.',
  seu: 'Bạn giao tiền cho Sếu. Nó vẫn tốt cho tới hết paper trading, rồi lỗ khi dùng tiền thật vì giá khớp xấu hơn giá đã giả định.',
  rua: 'Bạn giao tiền cho Rùa, và nó đúng là thuật toán có lợi thế thật. Có điều hồ sơ lúc đó chưa đủ để biết điều này.',
  chia: 'Bạn chia đều cho cả bốn, nên ba phần tư số vốn nằm ở những thuật toán không kiếm được tiền.',
};

export default function Bai06() {
  const v = useMemo(() => van(SEED), []);
  return (
    <LessonShell id={6}
      intro={
        <div class="prose">
          <p>Desk của bạn có 100 triệu đồng và bốn thuật toán đang chờ được chạy từ thứ Hai. Mỗi thuật toán có một hồ sơ, tính trên cùng một đoạn giá quá khứ.</p>
          <div class="board small">
            <table class="quote">
              <caption class="sr">Hồ sơ của bốn thuật toán</caption>
              <thead><tr><th scope="col">Thuật toán</th><th scope="col">Lãi mỗi năm</th><th scope="col" style={{ textAlign: 'left' }}>Hồ sơ ghi</th></tr></thead>
              <tbody>{IDS.map((id) => <tr key={id}><th scope="row">{CON[id].ten}</th><td class="up">{pt(laiNam(v[id].hoSo))}</td><td style={{ whiteSpace: 'normal', textAlign: 'left', fontWeight: 400, fontSize: '15.5px' }}>{CON[id].ghi}</td></tr>)}</tbody>
            </table>
          </div>
          <p>Nếu kiểm tra đủ các bước thì mất thêm bốn tháng. Còn giao vốn ngay thì không phải chờ.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Nếu phải giao vốn ngay thứ Hai, bạn giao 100 triệu cho thuật toán nào?',
        options: [
          ...IDS.map((id) => ({ id, text: `Giao hết cho ${CON[id].ten}` })),
          { id: 'chia', text: 'Chia đều cho cả bốn thuật toán' },
        ],
        say: (g) => (g === 'chia' ? 'chia đều cho cả bốn thuật toán' : `giao hết cho ${CON[g].ten}`),
      }}
      sim={(p) => <BanDo {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{DAU[g]}</p>
          <p>Mỗi bước chặn một kiểu tự lừa mình. Bước 4 buộc phải trừ đủ thuế phí và đòi ít nhất 300 lệnh (<Page n="19" />). Bước 5 loại những bộ tham số ăn may: nên tìm một vùng ổn định thay vì lấy bộ lãi cao nhất, vì bộ đó rất dễ bị <Term k="quakhop">overfit</Term> (<Page n="19" />). Bước 6 mở 30% dữ liệu đã để riêng, và kết quả phải giống bước 5 (<Page n="19" />).</p>
          <p>Bước 7 chạy trên giá chưa ai biết trước. Bước 8 dùng tiền thật nhưng ít, trong khoảng 2 tháng, để lộ ra <Term k="truotgia">slippage</Term> và lỗi kỹ thuật (<Page n="20" />).</p>
          <p>Thuật toán không đạt thì quay về bước 1 (<Page n="19" />). Riêng Hình 02 lại vẽ mũi tên đó chỉ vào bước 08, nên sơ đồ ở đây theo phần lời của sách (<a href="#/dinh-chinh">Đính chính</a>). Khi đã chạy thật, bạn vẫn phải theo dõi thêm 3 tháng, thấy ổn định thì mới coi là xong (<Page n="20" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Từ giờ desk của bạn có một luật: 30% dữ liệu cuối được để riêng và chỉ mở một lần, ở bước 6. Thuật toán của bạn cũng sẽ đi qua đúng các bước này, bắt đầu từ bước 1 ở <a href="#/bai/7">bài 7</a>.</p>
          <p>Sơ đồ vừa rồi cũng nằm ở <a href="#/ban">trang Desk</a>. Ở đó, chín bước này là của riêng thuật toán bạn chọn, và bấm vào một bước thì thấy các bài dạy bước ấy.</p>
        </>
      }
    />
  );
}
