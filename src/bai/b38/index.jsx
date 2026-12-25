import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, Choices, HienNay } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc, GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { giua, useTien, useTron } from '../../core/nhip.js';
import { ap, chamBan, CHUOI, chuoiDai, duong, GIAY, henCua, HONG, ketQua, locCua, NGOAI_MAU, SO_LOC, SO_PHIEN, sut, SUT_CU, SUT_GIUA, thuaLien, tong, TOT, tyLeTat } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b38.css';

const trieu = (x) => `${num(x, Number.isInteger(x) ? 0 : 1)} triệu đồng`;
const dau = (x) => `${signed(x, 1)} triệu`;
const CHUOI_CU = chuoiDai(NGOAI_MAU);
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : undefined);
const boi = (n) => `${num(n / SUT_CU, n % SUT_CU ? 1 : 0)} lần`;
const dieuKienDat = (lai) => (lai ? `đạt nếu lãi từ ${trieu(lai)}` : 'đạt nếu không lỗ');
const HUA = [
  { id: 'loc', text: 'Tìm một bộ lọc để tránh các lệnh thua đó, rồi chạy tiếp' },
  { id: 'giu', text: 'Giữ nguyên luật và chạy cho hết 40 phiên' },
  { id: 'tat', text: 'Dừng thuật toán, vì thua năm lệnh liên tiếp là quá đủ' },
];
const NOI_HUA = { loc: 'thêm bộ lọc', giu: 'giữ nguyên luật', tat: 'dừng thuật toán' };

function ToGiay({ value, onChange, disabled }) {
  const [o, setO] = useState(value ?? { nguong: 5, lai: 3, hua: null });
  const v = value ?? o;
  const doi = (p) => { const n = { ...v, ...p }; setO(n); if (n.hua) onChange(n); };
  return (
    <div class="b38-o">
      <Slider label="Dừng thuật toán khi drawdown tới" min={3} max={12} step={0.5} value={v.nguong} fmt={trieu} disabled={disabled} onInput={(x) => doi({ nguong: x })} />
      <p>Mức này {v.nguong === SUT_CU ? 'bằng đúng' : `bằng ${boi(v.nguong)}`} max drawdown khi chạy out-of-sample.</p>
      <Slider label="Đạt nếu sau 40 phiên lãi ít nhất" min={0} max={8} step={0.5} value={v.lai} fmt={trieu} disabled={disabled} onInput={(x) => doi({ lai: x })} />
      <Choices name="b38-hua" legend="Nếu giữa chừng thua năm lệnh liên tiếp, tôi sẽ" options={HUA} value={v.hua} onChange={(x) => doi({ hua: x })} disabled={disabled} />
    </div>
  );
}

const NUT = {
  loc: (c, T) => ['Thêm bộ lọc rồi chạy tiếp', c ? 'Coi như chưa chạm ngưỡng, vì tính lại với bộ lọc thì đúng là chưa chạm.' : `Đây chỉ là chỉnh nhẹ, và vẫn còn ${SO_PHIEN - T} phiên nữa để kiểm tra.`],
  giu: (c, T) => ['Giữ nguyên luật', `Chạy nốt ${SO_PHIEN - T} phiên với đúng bộ luật đã khóa.`],
  lai: () => ['Thêm bộ lọc và đếm lại từ phiên 1', 'Bỏ các phiên đã chạy và chờ thêm hai tháng nữa.'],
  dung: (c, T, hua) => ['Dừng thuật toán', c ? 'Đã chạm ngưỡng thì dừng, đúng như bạn đã chốt.' : hua === 'tat' ? 'Thua năm lệnh liên tiếp thì dừng, đúng như bạn đã chốt.' : 'Chưa chạm ngưỡng, nhưng thua năm lệnh liên tiếp là đủ rồi.'],
};

function BieuDo({ chinh, mo, net, nguong, ten, den }) {
  const d = duong(chinh), all = [...d, ...(mo ? duong(mo) : []), ...(net ? duong(net) : [])];
  let dinh = 0;
  const san = d.map((v, i) => { dinh = Math.max(dinh, v); return [i, dinh - nguong]; });
  const lo = Math.floor(Math.min(...all, -nguong) / 2) * 2, hi = Math.max(6, Math.ceil((Math.max(...all) + 0.5) / 2) * 2);
  const ticks = []; for (let t = lo; t <= hi; t += hi - lo > 12 ? 4 : 2) ticks.push(t);
  const diem = (a) => a.map((v, i) => [i, v]);
  const cuoi = d[d.length - 1];
  return (
    <figure class="solo">
      <figcaption>Lãi lỗ cộng dồn, tính bằng triệu đồng. Đường bậc thang màu vàng là ngưỡng dừng, luôn thấp hơn đỉnh {trieu(nguong)}. Vạch đứt là mức 0.{ten && ` ${ten}`}</figcaption>
      <LineChart height={260} den={den} label={`Sau ${d.length - 1} phiên, lãi lỗ cộng dồn là ${dau(cuoi)}`}
        series={[...(mo ? [{ id: 'm', name: '', ghost: true, points: diem(duong(mo)) }] : []), { id: 'c', name: 'paper trading', tone: mau(cuoi) ?? 'white', points: diem(d) }, { id: 's', name: 'ngưỡng dừng', tone: 'tc', points: san, end: false },
          ...(net ? [{ id: 'n', name: 'nếu có bộ lọc', tone: 'dash', points: diem(duong(net)) }] : [])]}
        tipX={(v) => <em>Phiên {num(v)}</em>}
        x={{ min: 0, max: SO_PHIEN, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Phiên' }}
        y={{ min: lo, max: hi, ticks, fmt: (v) => signed(v), tip: (v) => dau(v) }} refs={[0]} />
    </figure>
  );
}

function SoSanhHua({ hua, quyet, cham }) {
  if (cham && quyet === 'lai') return <p><b>Lần chạy đầu vẫn phải ghi là không đạt,</b> vì nó đã chạm ngưỡng dừng. Bản có bộ lọc là một lần thử mới, dùng lại đúng các tiêu chí cũ.</p>;
  if (cham) return <p>{quyet === 'dung' ? <><b>Bạn làm đúng điều đã chốt.</b> Drawdown chạm ngưỡng thì thuật toán dừng.</> : <><b>Bạn đã chốt là chạm ngưỡng thì dừng.</b> Vậy mà bạn vẫn chạy tiếp, sau khi đã thấy khoản lỗ.</>}</p>;
  const lam = { giu: 'giu', loc: 'loc', lai: 'loc', dung: 'tat' }[quyet];
  if (lam === hua) return <p><b>Bạn làm đúng điều đã hứa trước phiên 1:</b> {NOI_HUA[hua]}{quyet === 'lai' ? ', và còn chịu đếm lại từ đầu' : ''}.</p>;
  return <p><b>Trước phiên 1 bạn hứa sẽ {NOI_HUA[hua]}.</b> Sau năm lệnh thua, bạn lại chọn {quyet === 'lai' ? 'thêm bộ lọc và đếm lại' : NOI_HUA[lam]}. Thuật toán vẫn như cũ, chỉ khác là lúc này bạn đang lỗ.{hua === 'tat' && quyet === 'giu' && ' Lần này chạy tiếp không gây hại gì, nhưng lần sau bạn hãy chốt điều mà mình thật sự sẽ làm.'}</p>;
}

function KetLuan({ guess, quyet, kq, T, cham }) {
  const t = tong(kq.x), dau20 = tong(kq.x.slice(0, T)), sau20 = tong(kq.x.slice(T)), goc = tong(GIAY.slice(0, T));
  const muc = guess.lai ? `mức ${trieu(guess.lai)}` : 'mức hòa vốn';
  if (quyet === 'giu') return <p><b>Báo cáo ghi {dau(t)}, {kq.dat ? 'đạt' : 'chưa đạt'} {muc}.</b> Con số này dùng được, vì cả 40 phiên đều chạy với đúng một bộ luật đã khóa từ trước.{kq.dat ? '' : ' Khi chưa đạt thì bạn paper trading thêm hoặc quay về bước 1, chứ đừng hạ tiêu chí xuống.'}</p>;
  if (quyet === 'loc') return <p><b>Báo cáo ghi {dau(t)}, {kq.dat ? 'đạt' : 'chưa đạt'} {muc}, nhưng con số này không dùng được.</b> {num(T)} phiên đầu đổi từ {dau(goc)} thành {dau(dau20)} là vì bộ lọc được chọn sau khi đã thấy chúng. Chỉ {num(kq.x.length - T)} phiên sau mới là kiểm tra thật: có bộ lọc thì được {dau(sau20)}, còn không có bộ lọc thì được {dau(tong(GIAY.slice(T)))}.</p>;
  if (quyet === 'lai') return <p><b>Báo cáo mới ghi {dau(t)}, {kq.dat ? 'đạt' : kq.dung ? `đã dừng ở phiên ${kq.dung} nên chưa đạt` : 'chưa đạt'} {muc}.</b> Bạn phải chờ lại từ đầu, đổi lại có được {num(kq.x.length)} phiên mà bộ lọc chưa từng thấy. Con số này dùng được.</p>;
  const nua = ' Đường mờ cho thấy nó sẽ đi tới đâu nếu bạn để chạy tiếp.';
  return cham
    ? <p><b>Báo cáo ghi “không đạt, dừng ở phiên {T}”.</b>{nua} Thật ra thuật toán này vẫn còn tốt, nên lần này là dừng oan. Đặt ngưỡng chặt thì phải chấp nhận chuyện đó. Nếu muốn đổi ngưỡng, bạn hãy đổi trước khi bắt đầu lần chạy sau.</p>
    : <p><b>{guess.hua === 'tat' ? 'Thuật toán dừng đúng như bạn đã chốt, vì thua năm lệnh liên tiếp.' : 'Bạn dừng thuật toán khi chưa chạm điều kiện nào đã chốt.'}</b>{nua} Thật ra thuật toán này vẫn còn tốt, và trong {NGOAI_MAU.length} phiên out-of-sample nó cũng từng thua {CHUOI_CU} lệnh liên tiếp. Một thuật toán có win rate 55% vẫn có {pct(CHUOI)} khả năng gặp năm lệnh thua liên tiếp trong 40 lệnh.</p>;
}

function NghinBan({ guess }) {
  const { b0, rows } = useMemo(() => {
    const ds = [...new Set([5, 7.5, 10, guess.nguong])].sort((a, b) => a - b);
    return { b0: chamBan(0, guess), rows: ds.map((g) => ({ id: g, tone: g === guess.nguong ? 'tc' : undefined, o: [`${num(g, g % 1 ? 1 : 0)} triệu${g === guess.nguong ? ', của bạn' : ''}`, boi(g), num(tyLeTat(TOT, g) * 1000), num(tyLeTat(HONG, g) * 1000)] })) };
  }, [guess]);
  const n = (x) => Math.round(x * 1000);
  return (
    <>
      <h4>Một lần chạy có thể chỉ là may, nên đây là 1.000 thuật toán không có lợi thế nào</h4>
      <p class="hint">Web kiểm tra chúng theo đúng tiêu chí bạn đã chốt. Ở đây thuật toán nào được ghi “đạt” cũng là đạt nhầm.</p>
      <Bars label="Số thuật toán đạt nhầm trong 1.000 thuật toán" max={1000} fmt={(v) => num(v)} rows={[
        { id: 'giu', ten: 'Giữ nguyên luật', v: n(b0.giu) },
        { id: 'loc', ten: 'Thêm bộ lọc giữa chừng', v: n(b0.loc) },
        { id: 'lai', ten: 'Thêm bộ lọc, đếm lại', v: n(b0.moi) },
      ]} />
      <p class="hint">Bộ lọc làm đẹp chính những phiên nó đã thấy, nên có thêm {num(n(b0.loc) - n(b0.giu))} thuật toán đạt nhầm. Nếu đếm lại từ đầu thì chỉ còn {num(n(b0.moi))}{b0.moi > b0.giu * 1.08 ? ', vẫn nhiều hơn khi giữ nguyên luật, vì bộ lọc bỏ bớt lệnh nên ít chạm ngưỡng hơn' : b0.moi < b0.giu * 0.92 ? ', ít hơn cả khi giữ nguyên luật, vì ít lệnh hơn thì khó gặp may tới mức lãi bạn đòi hỏi' : ', gần bằng khi giữ nguyên luật'}.</p>
      <h4>Ngưỡng chặt dễ dừng oan, ngưỡng rộng thì phát hiện muộn</h4>
      <NhatKy label="Ngưỡng dừng và số thuật toán bị dừng" cot={['Ngưỡng', 'So với drawdown cũ', 'Còn tốt mà bị dừng', 'Đã hỏng và bị dừng']} dong={rows} />
      <p class="hint">Mỗi cột đếm trên 1.000 thuật toán, mỗi thuật toán chạy 40 phiên. Loại còn tốt lãi trung bình 0,13 triệu đồng mỗi lệnh, loại đã hỏng lỗ trung bình 0,13 triệu đồng mỗi lệnh.</p>
    </>
  );
}

function Choi({ guess, play, keep, unlock, unlocked, read }) {
  const { T, cham } = henCua(guess.nguong);
  const { quyet = null, xong = false } = play ?? {}, n = quyet ? T : Math.min(play?.n ?? 0, T);
  const tin = useRef(null), ket = useRef(null), [lan, setLan] = useState(0);
  const ve = useTron(n, lan, 900), not = useTien(xong, 900); // chạy nhiều phiên một lúc thì đường vẽ dần, còn số đổi ngay
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }, 0);
  const daChay = GIAY.slice(0, n), den = n === T;
  const loc = useMemo(() => ap(GIAY, locCua(T)), [T]);
  const boThua = loc.slice(T - thuaLien(GIAY.slice(0, T)), T).filter((x) => x === 0).length;
  const kq = quyet && ketQua(guess, quyet);
  const chayThem = (k) => { const m = Math.min(T, n + k); if (k > 1) setLan(lan + 1); keep({ n: m }); if (m === T) toi(tin); };
  const chon = (q) => { if (quyet) return; keep({ n: T, quyet: q, xong: q === 'dung' }); if (q === 'dung') { unlock(); toi(ket); } };
  const chayNot = () => { keep({ xong: true }); unlock(); toi(ket); };
  const buocLe = n >= 15 || n >= T - 1;
  const d = duong(daChay), dinh = Math.max(...d), hien = xong ? kq.x : daChay;
  const cuoi = tong(hien), sutNay = dinh - d[d.length - 1];
  const thuTu = cham ? ['loc', 'dung', 'lai'] : ['loc', 'giu', 'lai', 'dung'];

  return (
    <>
      <div class="lead">
        <h2>Bốn mươi phiên paper trading</h2>
        <p>Mỗi phiên thuật toán ra một lệnh. Hệ thống chỉ ghi lại lệnh theo giá đang chạy chứ không gửi đi đâu. Bạn cho chạy từng đoạn và để ý đường bậc thang màu vàng.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Tài khoản paper, vốn 100 triệu đồng</h3><span>Lệnh mô phỏng, đã trừ thuế và phí</span></div>
        <div class="b38-ky">
          <p>Bạn đã chốt trước phiên 1: dừng khi drawdown tới <b>{trieu(guess.nguong)}</b>, <b>{dieuKienDat(guess.lai)}</b>, còn thua năm lệnh liên tiếp thì <b>{NOI_HUA[guess.hua]}</b>.</p>
          <p class="hint">Các tiêu chí này bị khóa tới hết 40 phiên. Tải lại trang cũng không sửa được.</p>
        </div>
        <div class="stats">
          <Stat label="Đã chạy" value={xong && quyet === 'lai' ? `${T} + ${hien.length} phiên` : `${hien.length} phiên`} note={xong && quyet === 'lai' ? 'đếm lại từ phiên 1' : `trong ${SO_PHIEN} phiên`} />
          <Stat label="Lãi lỗ cộng dồn" value={dau(cuoi)} tone={mau(cuoi)} note={guess.lai ? `cần từ ${trieu(guess.lai)}` : 'chỉ cần không lỗ'} />
          <Stat label={xong ? 'Max drawdown' : 'Drawdown lúc này'} value={`${num(xong ? sut(kq.x).lon : sutNay, 1)} triệu`} tone={(xong ? sut(kq.x).lon : sutNay) > 0 ? 'down' : undefined} note={`dừng ở ${trieu(guess.nguong)}`} />
          {xong ? <Stat label="Báo cáo kết luận" value={kq.dat ? 'Đạt' : 'Không đạt'} note={quyet === 'loc' ? 'nhưng luật đã đổi giữa chừng' : quyet !== 'dung' ? 'luật không đổi giữa chừng' : cham || guess.hua === 'tat' ? 'dừng đúng điều đã chốt' : 'bạn dừng trước hạn'} />
            : <Stat label="Đang thua liên tiếp" value={`${thuaLien(hien)} lệnh`} note={`out-of-sample: nhiều nhất ${CHUOI_CU} lệnh`} />}
        </div>
        {xong
          ? <BieuDo den={not < 1 ? giua(quyet === 'lai' ? 0 : T, kq.x.length, not) : undefined} chinh={kq.x} mo={quyet === 'giu' ? null : GIAY} nguong={guess.nguong} ten={quyet === 'giu' ? '' : quyet === 'lai' ? 'Đường mờ là lần chạy đã bỏ và phần nó sẽ đi tiếp.' : quyet === 'loc' ? 'Đường mờ là kết quả nếu bạn không sửa luật.' : 'Đường mờ là phần sau khi dừng thuật toán.'} />
          : <BieuDo den={ve < n ? ve : undefined} chinh={daChay} net={den ? loc.slice(0, T) : null} nguong={guess.nguong} ten={den ? 'Đường chấm trắng là kết quả tính lại với bộ lọc.' : ''} />}
        {!den && (
          <div class="controls">
            <div class="btn-row">
              <button type="button" class="btn led solid" onClick={() => chayThem(1)}>Chạy 1 phiên</button>
              <button type="button" class="btn led" disabled={buocLe} onClick={() => chayThem(5)}>Chạy 5 phiên</button>
            </div>
            <p class="hint">{n >= 15 ? `Lệnh vừa rồi ${dau(GIAY[n - 1])}. Từ đây bạn xem từng phiên một.` : n ? `Lệnh vừa rồi ${dau(GIAY[n - 1])}.` : 'Chưa có lệnh nào.'}</p>
          </div>
        )}
        {den && !quyet && (
          <div class="b38-tin" ref={tin} tabIndex={-1}>
            <h3>{cham ? `Phiên ${T}: drawdown đã tới ${num(sutNay, 1)} triệu, chạm ngưỡng bạn chốt` : `Phiên ${T}: vừa thua ${thuaLien(daChay)} lệnh liên tiếp, đang ở mức ${dau(tong(daChay))}`}</h3>
            <p>Đồng nghiệp nhắn: “Tôi vừa thử {SO_LOC} bộ lọc trên {T} phiên vừa rồi. Bộ này đẹp nhất, bỏ được {boThua === thuaLien(daChay) ? `cả ${boThua}` : `${boThua} trong ${thuaLien(daChay)}`} lệnh thua liên tiếp cuối cùng. Có nó thì bây giờ mình đang {dau(tong(loc.slice(0, T)))} chứ không phải {dau(tong(daChay))}. Thêm vào nhé?”</p>
            <div class="b38-nut">{thuTu.map((q) => { const [ten, y] = NUT[q](cham, T, guess.hua); return <button key={q} type="button" class="btn led" onClick={() => chon(q)}><span>{ten}</span><small>{y}</small></button>; })}</div>
            <p class="hint">Bạn chọn rồi thì không đổi lại được.</p>
          </div>
        )}
        {quyet && !xong && (
          <div class="controls"><button type="button" class="btn led solid" onClick={chayNot}>{quyet === 'lai' ? 'Chạy 40 phiên mới' : `Chạy nốt ${SO_PHIEN - T} phiên`}</button>
            <p class="hint">Bạn đã chọn: {NUT[quyet](cham, T)[0].toLowerCase()}.</p></div>
        )}
        {xong && (
          <div class="verdict b38-ket" ref={ket} tabIndex={-1}>
            <KetLuan guess={guess} quyet={quyet} kq={kq} T={T} cham={cham} />
            <SoSanhHua hua={guess.hua} quyet={quyet} cham={cham} />
            <NghinBan guess={guess} />
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
          </div>
        )}
      </div>
      {xong && <p class="fine">Web chọn sẵn 40 phiên này để có năm lệnh thua liên tiếp ở phiên 16 tới 20. Bộ lọc thì không bị chọn cho xấu đi: nó có hiệu quả ngang mức trung bình của 1.000 lần dò như vậy.{quyet === 'lai' && ' Đoạn 40 phiên dùng để đếm lại cũng được chọn ở gần mức trung bình.'} Đoạn out-of-sample cũng được chọn sẵn và khá êm: chạy lại đúng thuật toán này 1.000 lần thì một nửa số lần có max drawdown quá {num(SUT_GIUA, 1)} triệu đồng. Vì vậy bạn đừng coi {num(SUT_CU)} triệu là mức tệ nhất.</p>}
    </>
  );
}

const MO_DAU = {
  giu: 'Bạn chốt là sẽ giữ nguyên luật khi thua liên tiếp. Sách cũng đặt điều này lên đầu.',
  loc: 'Bạn chốt là sẽ thêm bộ lọc khi thua liên tiếp. Sách khuyên tránh đúng việc đó.',
  tat: `Bạn chốt là thua năm lệnh liên tiếp thì dừng. Thuật toán tốt cũng có ${pct(CHUOI)} khả năng gặp cảnh đó trong 40 lệnh.`,
};

export default function Bai38() {
  const nm = sut(NGOAI_MAU).lon;
  return (
    <LessonShell id={38}
      intro={
        <div class="prose">
          <p>Thuật toán trong bài này đã đạt ở phần <Term k="trongmau">out-of-sample</Term>: {NGOAI_MAU.length} phiên lãi {num(tong(NGOAI_MAU), 1)} triệu đồng trên vốn 100 triệu, <Term k="mdd">max drawdown</Term> là {num(nm, 0)} triệu.</p>
          <p>Từ sáng mai nó chạy <Term k="trengiay">paper trading</Term> 40 phiên, tức là khoảng hai tháng. Lúc này chưa có lệnh nào nên bạn còn bình tĩnh. Hãy viết ra tiêu chí ngay bây giờ, vì lúc đang lỗ thì rất khó quyết định cho đúng.</p>
        </div>
      }
      slip={{
        title: 'Chốt tiêu chí trước phiên 1',
        kieu: 'cam',
        render: (p) => <ToGiay {...p} />,
        say: (g) => `dừng khi drawdown tới ${trieu(g.nguong)}, ${dieuKienDat(g.lai)}, thua liên tiếp thì ${NOI_HUA[g.hua]}`,
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g.hua]} Đổi luật giữa chừng, dù chỉ một chút, cũng biến paper trading thành <Term k="toiuu">optimization</Term>. Buộc phải đổi thì nên bắt đầu lại từ đầu (<Page n="143" />).</p>
          <p>Lý do là những phiên bạn đã thấy không còn là dữ liệu tương lai. Bộ lọc nào chọn sau đó cũng làm chúng đẹp lên, kể cả khi thuật toán vô giá trị.</p>
          <p>Vì vậy tiêu chí phải là con số và phải viết trước khi chạy. Trong ví dụ của sách, max drawdown out-of-sample là 6,98% (<Page n="144" />). Khi chạy thật với <Term k="donbay">leverage</Term> 3,5 lần, họ chuẩn bị cho drawdown 36,65%, và dừng khi drawdown chạm 50% hoặc 12 tháng lãi dưới 7% (<Page n="145" />). Web đoán 36,65 = 6,98 × 1,5 × 3,5, với mốc 150% ở tr. 172.</p>
          <p>Thuật toán tốt vẫn có giai đoạn lỗ. Điều cần xem là nó có chạy giống những giai đoạn tương tự trong quá khứ không (<Page n="146" />). Ở đây thì có, vì khi chạy out-of-sample nó cũng từng thua năm lệnh liên tiếp.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Giờ quay lại thuật toán bạn đang mang theo trên desk. Bạn chốt <Term k="nguongdung">ngưỡng dừng</Term> trước rồi mới chạy. Chạy xong thì ngưỡng bị khóa, và muốn đổi thì phải chạy lại từ đầu.</p>
          <GhiBan k="boiDung"><p>Bạn nhớ lại 1.000 thuật toán ở trên. Với ngưỡng 1 lần, 1,5 lần và 2 lần, số thuật toán còn tốt mà bị dừng oan lần lượt là {[5, 7.5, 10].map((g) => num(tyLeTat(TOT, g) * 1000)).join(', ')}. Số thuật toán đã hỏng và bị dừng lần lượt là {[5, 7.5, 10].map((g) => num(tyLeTat(HONG, g) * 1000)).join(', ')}. Trò chơi đó so với max drawdown out-of-sample. Desk thì so với bước 5, tức là in-sample, như ở <Page n="134" />.</p></GhiBan>
          <ChayBuoc n={7} />
          <p>Hết giai đoạn này, bạn có số liệu để ước lượng return, drawdown và tính <Term k="kelly">Kelly criterion</Term> cho lúc chạy thật (<Page n="146" />). Bài 45 hướng dẫn cách tính.</p>
          <p>Muốn những con số đó dùng được thì phải ghi lệnh đúng lúc có tín hiệu. Nếu ghi bù sau khi đã biết giá đi đâu thì chẳng khác gì backtest. Bạn cũng phải trừ đủ thuế và phí ngay từ lệnh đầu tiên (<Page n="143–144" />). Mức thuế và phí đã thay đổi từ khi sách ra:</p>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
        </>
      }
    />
  );
}
