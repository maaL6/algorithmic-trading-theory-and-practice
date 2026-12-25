import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, HienNay, TableView } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { money, num, pct, signed } from '../../core/format.js';
import { cham, dat, dotCua, GIA_DINH, GIAY, giayKhop, lauDai, LECH, LON, NGUONG, SO, SO_NAM, tien } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b39.css';

const giay = (x) => `${num(x, 1)} giây`;
const diem = (x, d = 2) => `${num(x, d)} điểm`;
const mau = (x) => (x > 0.004 ? 'up' : x < -0.004 ? 'down' : '');
const le1 = (x) => Math.round(x * 10) / 10; // cột “Mất thêm” trừ hai số đang hiện, để người đọc trừ lại cũng ra đúng
const mau1 = (x) => (Math.abs(x) < 0.05 ? '' : mau(x)); // số in một chữ số lẻ: 0,0 thì để màu trắng
const LOAI = { tt: 'market order', gh: 'limit order' };
const DAU = dotCua([], 0);
const VI = { sap: 'hệ thống sập', 'khong-khop': 'không khớp' };
const cung = (a, b) => a.tre === b.tre && a.loai === b.loai && a.canh === b.canh;

function BangDo({ d }) {
  const c = cham(d);
  const hang = [
    ['tre', 'Latency', 'từ lúc có tín hiệu tới lúc khớp', giay(d.tre), `dưới ${num(NGUONG.tre)} giây`],
    ['hao', 'Giá khớp', `kém paper bao nhiêu, đo trên ít nhất ${NGUONG.so} lệnh`, d.so ? diem(d.hao) : 'chưa có', `tối đa ${num(NGUONG.hao, 1)}`],
    ['khop', 'Fill rate', `${d.so} lệnh khớp trên ${SO} tín hiệu`, pct(d.khop), `từ ${pct(NGUONG.khop)}`],
    ['song', 'Uptime', 'thời gian hệ thống chạy được trong giờ khớp lệnh', pct(d.song, 1), `từ ${pct(NGUONG.song)}`],
  ];
  return (
    <div class="table-scroll">
      <table class="quote b39-do">
        <caption class="sr">Kết quả đo của đợt {d.i + 1}</caption>
        <thead><tr><th scope="col">Chỉ số</th><th scope="col">Đo được</th><th scope="col">Cần</th><th scope="col">Kết quả</th></tr></thead>
        <tbody>{hang.map(([k, ten, y, do_, can]) => <tr key={k}><th scope="row">{ten}<small>{y}</small></th><td>{do_}</td><td class="tc">{can}</td><td class="b39-ket">{c[k] ? '✓ Đạt' : k === 'hao' && d.so < NGUONG.so ? `✕ Mới ${d.so} lệnh` : '✕ Không đạt'}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

const DOI = { khong: 'Bạn đoán là không mất gì.', it: 'Bạn đoán mất khoảng 0,1 tới 0,2 điểm.', nua: 'Bạn đoán khoảng nửa điểm, và đúng là như vậy.', mot: 'Bạn đoán hơn một điểm, hơi nhiều so với thực tế.' };
const HUONG = {
  tre: 'Latency cao như vậy thì giá đã chạy trước khi lệnh tới nơi. Bạn thử kéo latency xuống.',
  hao: 'Lệnh khớp ở giá xấu là do latency, và do spread giữa giá mua với giá bán.',
  song: 'Mỗi lần hệ thống sập, khoảng một giờ sau mới có người phát hiện ra. Bạn cần cho nó tự khởi động lại.',
};

function TaiKhoanChinh({ d, kho }) {
  const c = cham(d), hong = Object.values(c).filter((x) => !x).length;
  const nho = kho(d.may, 1), lon = kho(d.may, LON);
  return (
    <>
      <h3>Tài khoản chính: {LON} hợp đồng, {SO_NAM} tín hiệu, thiết lập của đợt {d.i + 1}</h3>
      <Bars label="Lãi lỗ trung bình sau 300 tín hiệu" fmt={(v) => money(v)} rows={[
        { id: 'g', ten: 'Theo paper trading', v: tien(GIAY), tone: 'white' },
        { id: 'n', ten: 'Suy ra từ tài khoản nhỏ', v: tien(nho.moiTin), tone: mau(nho.moiTin) || 'tc' },
        { id: 'l', ten: 'Tài khoản chính', v: tien(lon.moiTin), tone: mau(lon.moiTin) || 'tc' },
      ]} />
      {hong > 0
        ? <p><b>Bạn tăng vốn khi còn {hong} chỉ số chưa đạt.</b> {lon.moiTin < 0 ? `Tính trung bình, tài khoản chính lỗ ${money(-tien(lon.moiTin))}, trong khi theo paper trading thì phải lãi ${money(tien(GIAY))}.` : `Tính trung bình, tài khoản chính chỉ kiếm được ${pct(lon.moiTin / GIAY)} số tiền mà paper trading hứa hẹn.`} Bạn kéo lên trên, sửa lại thiết lập rồi chạy thêm một đợt nhé.</p>
        : <p><b>Cả bốn chỉ số đều đạt.</b> {d.may.loai === 'gh' ? '' : <>Dù vậy, lệnh {LON} hợp đồng phải ăn sâu vào <Term k="solenh">order book</Term> nên mất thêm {diem(nho.moiTin - lon.moiTin, 1)} mỗi lệnh. </>}Tài khoản một hợp đồng không thể báo trước khoản này, vì vậy bạn nên tăng vốn từng bước và ở mỗi bước lại đo một lần nữa.</p>}
    </>
  );
}

// Ai cũng thấy cái giá của limit order, kể cả người sửa đúng thiết lập ngay từ đầu nên chưa thử nó.
function SoLenhGioiHan({ d, kho }) {
  const g = kho({ ...d.may, loai: 'gh' }, 1), t = kho({ ...d.may, loai: 'tt' }, 1);
  return <p><b>Còn lời khuyên đổi sang limit order thì sao?</b> Vẫn thiết lập này với một hợp đồng, limit order không bị slippage nhưng chỉ khớp được {pct(g.khop)} số tín hiệu. Những lệnh khớp được lãi trung bình {num(g.giayKhop, 1)} điểm theo paper trading, còn những lệnh bị lỡ đáng lẽ lãi {num(g.giayLo, 1)} điểm. Tính cả những lần lỡ thì mỗi tín hiệu chỉ được {num(g.moiTin, 1)} điểm, trong khi market order được {num(t.moiTin, 1)} điểm.</p>;
}

function Choi({ guess, play, keep, unlock, unlocked, read }) {
  const { ghep = false, dot = [], nop = null } = play ?? {};
  const cuoiMay = dot.length ? dot[dot.length - 1] : DAU.may;
  const [may, setMay] = useState(cuoiMay);
  const ds = useMemo(() => [DAU, ...dot.map((_, i) => dotCua(dot, i + 1))], [dot]);
  const d = ds[ds.length - 1], c = cham(d), daSua = !cung(may, cuoiMay), doi = (p) => setMay((m) => ({ ...m, ...p }));
  const nho = useRef(new Map());
  const kho = (m, q) => { const k = `${JSON.stringify(m)}/${q}`; if (!nho.current.has(k)) nho.current.set(k, lauDai(m, q)); return nho.current.get(k); };
  const rGhep = useRef(null), rDo = useRef(null), rNop = useRef(null);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }, 0);
  const chay = () => { keep({ dot: [...dot, may] }); toi(rDo); };
  const len = () => { keep({ nop: ds.length - 1 }); if (dat(d)) unlock(); toi(rNop); };
  const truot = ['tre', 'song', 'hao'].find((k) => !c[k]);
  const gh = d.may.loai === 'gh' && kho({ ...d.may }, 1);

  return (
    <>
      <div class="lead">
        <h2>Xem lại từng lệnh</h2>
        <p>Trong hai tháng bạn gửi lệnh thật, paper trading vẫn chạy song song và nhận đúng những <Term k="tinhieu">tín hiệu</Term> mà tài khoản thật nhận được. Cuối phiên, cả hai cùng đóng vị thế ở một giá, nên nếu có khác nhau thì chỉ khác ở lúc vào lệnh.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Đợt 1: {SO} tín hiệu, {DAU.so} lệnh thật</h3><span>Mô phỏng, tính bằng điểm trên một hợp đồng</span></div>
        <div class="stats">
          <Stat label="Paper trading, hai tháng đầu" value={signed(GIAY, 1)} tone="up" note="điểm mỗi lệnh" />
          <Stat label="Tài khoản nhỏ" value={signed(DAU.that, 1)} tone="up" note={`${DAU.so} lệnh đã khớp`} />
          <Stat label={`Paper trading, đúng ${DAU.so} lệnh đó`} value={ghep ? signed(giayKhop(DAU), 1) : 'chưa so'} tone={ghep ? 'up' : undefined} note="cùng ngày, cùng tín hiệu" />
          <Stat label="Mỗi lệnh thật mất thêm" value={ghep ? diem(DAU.hao) : 'chưa so'} tone={ghep ? 'down' : undefined} note={`ngoài ${num(GIA_DINH, 2)} đã trừ sẵn`} />
        </div>
        {!ghep && <div class="controls"><button type="button" class="btn led solid" onClick={() => { keep({ ghep: true }); toi(rGhep); }}>So từng lệnh với paper trading cùng ngày</button></div>}
        {ghep && (
          <div class="b39-khuc" ref={rGhep} tabIndex={-1}>
            <NhatKy label="Từng lệnh của đợt 1" cao={296} cot={['Phiên', 'Paper', 'Thật', 'Mất thêm', 'Trễ']}
              dong={DAU.lenh.map((x, i) => ({ id: i, tone: x.that === null ? 'mo' : undefined, o: [num(i + 1), signed(x.giay, 1), x.that === null ? VI[x.vi] : <span class={mau1(x.that)}>{signed(x.that, 1)}</span>, x.that === null ? '' : num(le1(x.giay) - le1(x.that), 1), x.that === null ? '' : giay(x.tre)] }))} />
            <p><b>{DOI[guess]}</b> Đặt 0,9 cạnh 0,8 thì tưởng tài khoản thật còn tốt hơn paper. Nhưng 0,8 là kết quả của hai tháng đầu. Hai tháng sau thị trường thuận lợi, paper trading lãi tới {num(giayKhop(DAU), 1)} điểm mỗi lệnh, nên so cùng ngày thì mỗi lệnh thật đang mất thêm {diem(DAU.hao)}.</p>
          </div>
        )}
        {ghep && (
          <div class="b39-khuc" ref={rDo} tabIndex={-1}>
            <h3>Kết quả đo của đợt {d.i + 1}: trễ {giay(d.may.tre)}, dùng {LOAI[d.may.loai]}, {d.may.canh ? 'có' : 'không'} tự khởi động lại</h3>
            <BangDo d={d} />
            {ds.length === 1 ? <p>Cộng sự nhắn: “Kém là do slippage chứ gì. Đổi sang limit order là hết slippage, khỏi phải sửa hệ thống.” Bạn thiết lập theo ý mình rồi chạy thêm một đợt.</p>
              : gh ? <p class="hint">Limit order không bị slippage nên cột “Mất thêm” là −{num(GIA_DINH, 2)}: paper trading đã trừ sẵn khoản này, còn lệnh thật thì không mất. Nhưng khi giá chạy đúng hướng, limit order lại bị bỏ lại phía sau. Về lâu dài, những lệnh khớp được chỉ lãi {num(gh.giayKhop, 1)} điểm theo paper trading, còn những lệnh bị lỡ đáng lẽ lãi {num(gh.giayLo, 1)} điểm.</p>
              : truot ? <p class="hint">{HUONG[truot]}</p> : <p class="hint">Cả bốn chỉ số đều đạt. Giờ bạn có thể tăng vốn.</p>}
            <div class="b39-may">
              <Slider label="Latency" min={0.2} max={5} step={0.2} value={may.tre} fmt={giay} onInput={(x) => doi({ tre: Math.round(x * 10) / 10 })} />
              <Segments label="Loại lệnh" value={may.loai} options={[{ v: 'tt', ten: 'Market order' }, { v: 'gh', ten: 'Limit order' }]} onChange={(x) => doi({ loai: x })} />
              <Switch label="Tự khởi động lại" note="Nếu sập thì 2 phút sau hệ thống chạy lại" checked={may.canh} onChange={(x) => doi({ canh: x })} />
            </div>
            <div class="controls">
              <div class="btn-row">
                <button type="button" class={`btn led ${daSua || !dat(d) ? 'solid' : ''}`} disabled={dot.length >= 60} onClick={chay}>Chạy {SO} tín hiệu với thiết lập này</button>
                <button type="button" class={`btn led ${!daSua && dat(d) ? 'solid' : ''}`} disabled={daSua} onClick={len}>Lên {LON} hợp đồng</button>
              </div>
              <p class="hint">{daSua ? 'Bạn vừa đổi thiết lập, nên phải chạy thêm một đợt thì mới có kết quả đo cho thiết lập này.' : 'Mỗi đợt là hai tháng chờ đợi với một hợp đồng.'}</p>
            </div>
            {ds.length > 1 && <>
              <NhatKy label="Các đợt đã chạy" cot={['Đợt', 'Thiết lập', 'Thật', 'Mất thêm', 'Kết quả']} dong={ds.map((x) => ({ id: x.i, o: [num(x.i + 1), `${giay(x.may.tre)}, ${LOAI[x.may.loai]}`, <span class={mau1(x.that)}>{signed(x.that, 1)}</span>, num(x.hao, 2), dat(x) ? '✓ Đạt' : '✕ Không đạt'] }))} />
              <p class="hint">Cột “Thật” lên xuống theo may rủi: mỗi lệnh lãi lỗ dao động khoảng {num(LECH, 1)} điểm, nên trung bình của {SO} lệnh vẫn có thể lệch vài phần mười điểm. Cột “Mất thêm” thì bám sát thiết lập của bạn, vì paper và lệnh thật cùng chịu một biến động giá nên phần may rủi đã triệt tiêu.</p>
            </>}
          </div>
        )}
        {nop !== null && ds[nop] && (
          <div class="b39-khuc" ref={rNop} tabIndex={-1}>
            <TaiKhoanChinh d={ds[nop]} kho={kho} />
            {unlocked && <>
              <SoLenhGioiHan d={ds[nop]} kho={kho} />
              <TableView title="Xem kết quả của từng thiết lập" head={['Thiết lập, có tự khởi động lại', 'Fill rate', 'Lãi mỗi tín hiệu', `Khi lên ${LON} hợp đồng`, `Số đợt ${SO} tín hiệu bị lỗ`]}
                rows={[[0.2, 'tt'], [1, 'tt'], [2, 'tt'], [5, 'tt'], [1, 'gh']].map(([tre, loai]) => { const m = { tre, loai, canh: true }, a = kho(m, 1), b = kho(m, LON); return [loai === 'tt' ? `Trễ ${giay(tre)}, market order` : 'Limit order', pct(a.khop), signed(a.moiTin, 2), signed(b.moiTin, 2), pct(a.lo)]; })} />
              <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
            </>}
          </div>
        )}
      </div>
      <p class="fine">Đợt 1 được chọn sẵn để rơi vào giai đoạn thuận lợi, còn các đợt sau thì không chọn. Mức slippage theo latency, fill rate và khoản mất thêm khi đặt {LON} hợp đồng là giả định của bài, không phải số đo từ thị trường. Mốc {pct(NGUONG.khop)} cho fill rate cũng do bài đặt ra, vì sách không ghi con số nào.</p>
    </>
  );
}

const CHON = [
  { id: 'khong', text: 'Không mất gì, chạy thật còn lãi hơn paper' },
  { id: 'it', text: 'Khoảng 0,1 tới 0,2 điểm, chuyện bình thường' },
  { id: 'nua', text: 'Khoảng nửa điểm' },
  { id: 'mot', text: 'Hơn một điểm' },
];
const NOI = { khong: 'không mất gì', it: 'mất 0,1 tới 0,2 điểm', nua: 'mất khoảng nửa điểm', mot: 'mất hơn một điểm' };
const MO_DAU = {
  khong: 'Bạn đoán là không mất gì. So từng lệnh thì mỗi lệnh thật kém paper trading nửa điểm.',
  it: 'Bạn đoán là mất ít. So từng lệnh thì mỗi lệnh thật kém paper trading nửa điểm, gấp hơn ba lần mức đã trừ sẵn.',
  nua: 'Bạn đoán đúng: mỗi lệnh thật kém paper trading nửa điểm, dù con số lãi trông rất đẹp.',
  mot: 'Bạn nghi ngờ đúng chỗ. Mỗi lệnh thật kém paper trading nửa điểm, chưa tới một điểm.',
};

export default function Bai39() {
  return (
    <LessonShell id={39}
      intro={
        <div class="prose">
          <p>Sau hai tháng <Term k="trengiay">paper trading</Term>, thuật toán trong bài này lãi trung bình {num(GIAY, 1)} <Term k="diem">điểm</Term> mỗi lệnh. Con số này đã trừ sẵn {num(GIA_DINH, 2)} điểm <Term k="truotgia">slippage</Term>.</p>
          <p>Hai tháng tiếp theo bạn gửi lệnh thật, mỗi lần một hợp đồng. Có {DAU.so} lệnh khớp, lãi trung bình {num(DAU.that, 1)} điểm. Cộng sự mừng rỡ: “Chạy thật còn tốt hơn cả paper. Lên {LON} hợp đồng đi.”</p>
        </div>
      }
      slip={{ title: 'So với paper trading, mỗi lệnh thật đang mất thêm bao nhiêu?', options: CHON, say: (g) => NOI[g] }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Muốn thấy khoản này, bạn phải so với paper trading trong cùng khoảng thời gian (<Page n="147" />).</p>
          <p>Tài khoản nhỏ dùng để kiểm tra các giả định, chưa phải để kiếm tiền. Sách nêu bốn thứ cần đo (<Page n="148" />): <Term k="dotre">latency</Term> dưới 2 giây; giá khớp, nếu qua 30 lệnh mà lệch trên 0,3 điểm thì xem lại giả định; <Term k="tylekhop">fill rate</Term>, nhất là khi dùng <Term k="lenhlo">limit order</Term>; và uptime từ 99% trở lên.</p>
          <p>Ba mươi lệnh là đủ để đo những thứ đó (<Page n="149" />), còn muốn kết luận thuật toán có lãi thì sách yêu cầu ít nhất 300 lệnh (<Page n="19" />). Điều tác giả coi trọng nhất là thuật toán bị <Term k="quakhop">overfit</Term> rất khó qua được bước này (<Page n="149" />).</p>
          <p>Khi kết quả quá xấu, hãy tìm xem do xui hay do giả định sai. Theo tác giả, hơn 95% là do giả định sai (<Page n="149" />). Có giả định chỉ kiểm tra được khi vốn đã lớn, nên đạt ở bước này vẫn chưa phải là xong (<Page n="147" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Giờ tới lượt thuật toán bạn đang mang theo trên desk chạy tài khoản nhỏ. Chi phí thật ở đây được tính từ cách đặt lệnh và latency bạn đã chọn, rồi so với mức bạn đã trừ khi backtest.</p>
          <ChayBuoc n={8} />
          <p>Theo sách, bạn được đi tiếp khi tài khoản nhỏ đạt một trong hai tiêu chí: kỳ vọng đặt riêng cho thuật toán này, hoặc mức chung áp dụng cho mọi thuật toán (<Page n="149" />). Bạn nên viết cả hai ra trước khi chạy.</p>
          <p>Khi viết hàm tính giá khớp, lệnh mua thì cộng slippage, còn lệnh bán thì trừ. Sách ghi là trừ cho mọi lệnh (<Page n="148" />), xem <a href="#/dinh-chinh">Đính chính</a>.</p>
          <HienNay k="buoc-gia-phai-sinh" />
          <HienNay k="gio-giao-dich-phai-sinh" />
          <p>Với 240 phút khớp lệnh liên tục, uptime 99% nghĩa là hệ thống chỉ được ngừng 2,4 phút mỗi phiên.</p>
        </>
      }
    />
  );
}
