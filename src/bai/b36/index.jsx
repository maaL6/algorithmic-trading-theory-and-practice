import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { BOI, CHAN_LAI, cuoi, daoDong, HO_SO, haiMuoi, pKet, pMot, SEED_THU, SO_THU, sutCua, tangNhan, tySut } from './mo-phong.js';
import Canh from './canh.jsx';
import { giua, useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b36.css';

const t1 = (x) => `${num(x, 1)} triệu`;
const st = (x) => `${signed(x, 1)} triệu`;
const lan = (x) => `${num(x, 1)} lần`;
const tenBoi = (b) => `${num(b, Number.isInteger(b) ? 0 : 1)} lần`;
const diem = (duong, tu = 0) => duong.map((y, i) => [i + tu, y]);
const DAU = { qua: 'cho sang paper trading', chan: 'chặn lại' };
const CHUNG = [
  { id: 've', ten: 'Hai equity curve' }, { id: 'sut', ten: 'Max drawdown' }, { id: 'dao', ten: 'Dao động lãi từng ngày' },
  { id: 'kieu', ten: 'Market regime' }, { id: 'ket', ten: 'Số lần mở out-of-sample' }, { id: 'lydo', ten: 'Vì sao có lãi' },
];
const CAN = { ve: 'hai equity curve', sut: 'max drawdown', dao: 'mức dao động của lãi từng ngày', kieu: 'market regime', ket: 'số lần mở phần out-of-sample', lydo: 'lý do có lãi' };
const KHONG_GHI = { h1: ['kieu', 'ket', 'lydo'] };
const KET = { h2: 'Đây là lần mở đầu tiên. Trước đó chưa thuật toán nào được chấm trên đoạn giá này.', h3: `Đoạn giá này đã được mở ${SO_THU - 1} lần để chấm ${SO_THU - 1} công thức khác. Đây là công thức thứ ${SO_THU}, và là công thức đầu tiên đạt.`, h4: 'Đây là lần mở đầu tiên. Trước đó chưa thuật toán nào được chấm trên đoạn giá này.' };
const LY_DO = {
  h2: 'Tin lớn thường ngấm dần vào giá qua nhiều ngày, nên giá đã chạy thì hay chạy tiếp một đoạn.',
  h3: 'Người viết không giải thích được. Công thức này do máy tự dò ra từ dữ liệu.',
  h4: 'Giá phái sinh lệch khỏi chỉ số thì thường sẽ quay về gần chỉ số. Có ghi chú thêm: từ giữa giai đoạn out-of-sample, nhiều desk khác cũng bắt đầu làm đúng việc này.',
};
const HAI20 = haiMuoi(SEED_THU).map(cuoi).sort((a, b) => b - a);

function DuongVon({ h, pVe }) {
  const all = [...h.trong.duong, ...h.ngoai.duong];
  const lo = Math.floor((Math.min(...all) - 0.5) / 2) * 2, hi = Math.ceil((Math.max(...all) + 0.5) / 2) * 2, n = h.trong.duong.length - 1, tu = h.toi ? 0 : 1; // Hình 14 đếm từ ngày 1, ba thuật toán mô phỏng bắt đầu từ vốn ở ngày 0
  const ticks = []; for (let t = Math.ceil(lo / 4) * 4; t <= hi; t += 4) ticks.push(t);
  return (
    <>
      <LineChart height={230} label={`Hai equity curve: in-sample kết thúc ở ${st(cuoi(h.trong))}, out-of-sample kết thúc ở ${st(cuoi(h.ngoai))}`} refs={[0]} tipX={(v) => <em>Ngày {num(v)}</em>}
        series={[{ id: 't', name: 'in-sample', tone: 'dash', points: diem(h.trong.duong, tu) }, { id: 'n', name: 'out-of-sample', tone: 'white', points: diem(h.ngoai.duong, tu) }]} den={pVe === 1 ? undefined : giua(tu, n + tu, pVe)}
        x={{ min: tu, max: n + tu, ticks: [tu, 20, 40, n + tu], fmt: (v) => num(v), label: 'Ngày giao dịch' }} y={{ min: lo, max: hi, ticks, fmt: (v) => num(v), tip: st }} />
      <p class="hint">Đường đứt là in-sample, đường liền là out-of-sample, đơn vị triệu đồng.</p>
    </>
  );
}

function Chung({ id, h, boi, pVe }) {
  const a = sutCua(h.trong.duong), b = sutCua(h.ngoai.duong), c = daoDong(h.trong.lai), d = daoDong(h.ngoai.lai);
  return (
    <section class={id === 've' || id === 'kieu' ? 'b36-rong' : ''}>
      <h4>{CHUNG.find((x) => x.id === id).ten}</h4>
      {id === 've' && <DuongVon h={h} pVe={pVe} />}
      {id === 'sut' && <p>In-sample là {t1(a)}, còn out-of-sample là <b>{t1(b)}</b>, bằng <b>{lan(b / a)}</b>. Ngưỡng bạn đã chốt là {tenBoi(boi)}.</p>}
      {id === 'dao' && <p>Lãi mỗi ngày lệch khỏi mức trung bình khoảng {num(c, 2)} triệu khi chạy in-sample và <b>{num(d, 2)} triệu</b> khi chạy out-of-sample, gấp <b>{lan(d / c)}</b>.</p>}
      {id === 'kieu' && <KieuThiTruong h={h} />}
      {id === 'ket' && <p>{KET[h.id]}</p>}
      {id === 'lydo' && <p>{LY_DO[h.id]}</p>}
    </section>
  );
}
function KieuThiTruong({ h }) {
  const [a, b] = [tangNhan(h.trong), tangNhan(h.ngoai)], o = (x) => `${x.ngay} ngày, trung bình ${signed(x.tb, 2)}`;
  return (
    <>
      <NhatKy label="Lãi trung bình mỗi ngày theo từng market regime" cot={['Loại ngày', 'In-sample', 'Out-of-sample']} dong={['Có xu hướng', 'Đi ngang'].map((ten, i) => ({ id: ten, o: [ten, o(a[i]), o(b[i])] }))} />
      <p class="hint">Lãi trung bình mỗi ngày, đơn vị triệu đồng.</p>
    </>
  );
}

function DuyetThuatToan({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ho: [{ xin: [] }], k: 1, nam: 1, ...play };
  const n = p.ho.length - 1, h = HO_SO[n], ho = p.ho[n], daDau = ho.dau !== undefined, het = n === HO_SO.length - 1 && daDau;
  const kqRef = useRef(null), hoRef = useRef(null);
  const toi = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);
  const pVe = useTien(`${n}/${daDau || ho.xin.includes('ve')}`, 900); // vừa mở hai equity curve thì vẽ dần từng ngày
  const sua = (x) => keep({ ...p, ho: [...p.ho.slice(0, n), { ...ho, ...x }] });
  const con = 3 - ho.xin.length, che = KHONG_GHI[h.id] ?? [];
  const dong = (dau) => { sua({ dau }); if (n === HO_SO.length - 1) unlock(); toi(kqRef); };

  return (
    <>
      <div class="lead">
        <h2>Bạn là người duyệt</h2>
        <p>Bốn thuật toán đã tối ưu xong và đang chờ bạn duyệt. Lúc đầu bạn chỉ thấy tổng lãi của hai lần chạy in-sample và out-of-sample. Với mỗi thuật toán, bạn được xem thêm tối đa ba mục trong <Term k="hosogiaodich">trading profile</Term> rồi mới quyết định. Thuật toán nào được duyệt sẽ chạy <Term k="trengiay">paper trading</Term> 60 phiên, sau đó mới tới tiền thật.</p>
      </div>
      <div class="board">
        {!p.boi ? <>
          <div class="board-head"><h3>Trước hết, bạn chốt một ngưỡng</h3><span>Chốt rồi thì không đổi được</span></div>
          <p><Term k="mdd">Max drawdown</Term> khi chạy out-of-sample gấp quá mấy lần lúc in-sample thì bạn coi là bất thường?</p>
          <div class="b36-ky">{BOI.map((b) => <button key={b} type="button" class="btn led" onClick={() => { keep({ ...p, boi: b }); toi(hoRef); }}>{tenBoi(b)}</button>)}</div>
        </> : <>
          <div class="board-head"><h3 tabIndex={-1} ref={hoRef} style={{ outline: 'none' }}>Thuật toán {n + 1}/{HO_SO.length}: {h.ten}</h3><span>{h.toi ? 'Số mô phỏng' : 'Số đọc từ hình, tr. 135'}</span></div>
          <div class="b36-hai">
            <Stat label="Lãi in-sample" value={st(cuoi(h.trong))} tone="up" note="sau 60 ngày" />
            <Stat label="Lãi out-of-sample" value={st(cuoi(h.ngoai))} tone="up" note="sau 60 ngày" />
          </div>
          {!daDau && <p class="hint" aria-live="polite" style={{ marginTop: '12px' }}>{con ? `Bạn còn được xem ${con} mục.` : 'Bạn đã xem đủ ba mục.'} Ngưỡng max drawdown bạn đã chốt: {tenBoi(p.boi)}.</p>}
          {!daDau && <div class="b36-xin">{CHUNG.map((c) => (
            <button key={c.id} type="button" class="btn led" disabled={!con || ho.xin.includes(c.id) || che.includes(c.id)} onClick={() => sua({ xin: [...ho.xin, c.id] })}>{c.ten}{che.includes(c.id) ? <small>sách không ghi</small> : ho.xin.includes(c.id) ? <small>đang xem ở dưới</small> : null}</button>
          ))}</div>}
          {ho.xin.length > 0 && <div class="b36-mo">{ho.xin.map((id) => <Chung key={id} id={id} h={h} boi={p.boi} pVe={pVe} />)}</div>}
          {!daDau && <div class="b36-dau">
            <button type="button" class="btn led solid" onClick={() => dong('qua')}>Cho sang paper trading</button>
            <button type="button" class="btn led solid" onClick={() => dong('chan')}>Chặn lại</button>
          </div>}
          {daDau && <KetLuan h={h} ho={ho} boi={p.boi} guess={guess} kqRef={kqRef} pVe={pVe}>
            {!het && <button type="button" class="btn led solid" onClick={() => { keep({ ...p, ho: [...p.ho, { xin: [] }] }); toi(hoRef); }}>Duyệt thuật toán {n + 2}</button>}
          </KetLuan>}
          {het && <TongKet p={p} />}
          {het && <DemSoLan p={p} keep={keep} />}
        </>}
        {unlocked && <div class="actions" style={{ marginTop: '18px' }}><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
      </div>
      <p class="fine">Số liệu của thuật toán 1 đọc từ Hình 14, có điểm có thể lệch tới 0,3%. Sách tiếng Việt không ghi đơn vị của trục đứng, còn bản tiếng Anh ghi là phần trăm, nên ở đây 1% được tính là 1 triệu trên 100 triệu vốn. Thuật toán 2 tới 4 do máy sinh ra, và bài này chọn sẵn các lần chạy cho thấy vấn đề rõ nhất.</p>
      {!unlocked && <p class="fine">Quyết định xong cả bốn thuật toán, bạn sẽ mở được phần giải thích.</p>}
    </>
  );
}

const VI_SAO = {
  h1: (h) => <>Tổng lãi của hai lần chạy gần như bằng nhau, nhưng hai equity curve thì khác hẳn. Max drawdown khi chạy out-of-sample là {t1(sutCua(h.ngoai.duong))}, gấp {lan(tySut(h))} lúc in-sample, còn lãi mỗi ngày dao động gấp {lan(daoDong(h.ngoai.lai) / daoDong(h.trong.lai))}. Phải tìm ra lý do rồi mới tính tiếp (tr. 134).</>,
  h2: () => <>Lãi giảm vì giai đoạn out-of-sample có ít ngày theo xu hướng hơn. Nếu tính riêng từng loại ngày thì thuật toán vẫn chạy như lúc in-sample. Vậy là thị trường khác đi, còn thuật toán chưa hỏng (tr. 134).</>,
  h3: () => <>Phần out-of-sample này đã bị mở {SO_THU} lần. Cả {SO_THU} công thức đều được tạo ra với lãi kỳ vọng bằng 0, vậy mà kết quả của chúng trải từ {st(HAI20[SO_THU - 1])} tới {st(HAI20[0])}. Công thức bạn vừa xem chỉ là công thức gặp may nhất. Nhìn equity curve hay drawdown đều không thấy được điều đó, phải hỏi số lần mở mới biết. Muốn chấm lại nó thì phải chờ dữ liệu mới (tr. 136).</>,
  h4: (h) => <>Tổng vẫn lãi, nhưng equity curve đã quay đầu từ ngày 40 và max drawdown lên tới {t1(sutCua(h.ngoai.duong))}, gấp {lan(tySut(h))} lúc in-sample. Lý do kiếm tiền đang mất dần, vì nhiều desk cùng tranh một khoản chênh lệch giá.</>,
};
const SAU = {
  h2: { qua: 'Paper trading cho kết quả tốt, nên thuật toán được chuyển sang tài khoản nhỏ.', chan: 'Vì bạn chặn lại nên bỏ lỡ khoản này.' },
  h3: { qua: 'Paper trading gần như không có lãi, mà lại mất ba tháng cho nó.', chan: 'Nhờ bạn chặn lại nên tránh được ba tháng paper trading vô ích.' },
  h4: { qua: 'Paper trading lỗ nên thuật toán bị loại ở đó. Chưa mất tiền thật, nhưng đã mất ba tháng.', chan: 'Nhờ bạn chặn lại nên tránh được ba tháng paper trading vô ích.' },
};
const TE = HO_SO[0].ngoai.lai, TE_NHAT = Math.min(...TE); // lai[i] là lãi của ngày i + 2 trên Hình 14
function KetLuan({ h, ho, boi, guess, kqRef, pVe, children }) {
  const dung = ho.dau === h.dung, vuot = tySut(h) > boi, thay = h.khoa.find((k) => ho.xin.includes(k));
  return (
    <div class="verdict b36-doan" tabIndex={-1} ref={kqRef}>
      <p><b>Bạn đã {DAU[ho.dau]}. {dung ? 'Quyết định này khớp với bằng chứng.' : h.dung === 'qua' ? 'Lần này bạn chặn oan.' : 'Lần này bạn cho qua nhầm.'}</b> {VI_SAO[h.id](h)}</p>
      {h.id === 'h1' && <p>Ngày tệ nhất khi chạy out-of-sample là ngày {TE.indexOf(TE_NHAT) + 2}, <b class="down">lỗ khoảng {t1(-TE_NHAT)}</b>. Lúc đầu bạn đoán {SAY[guess]}.</p>}
      <p>{thay ? `Bạn đã mở đúng mục cần xem: ${CAN[thay]}.` : `Mục cần xem ở đây là ${CAN[h.khoa[0]]}, nhưng bạn chưa mở.`} Nếu chỉ dựa vào ngưỡng {tenBoi(boi)} bạn đã chốt thì thuật toán này {vuot ? 'bị chặn' : 'được qua'}, vì max drawdown bằng {lan(tySut(h))} lúc in-sample.</p>
      {!ho.xin.includes('ve') && <DuongVon h={h} pVe={pVe} />}
      {h.id === 'h2' && !ho.xin.includes('kieu') && <KieuThiTruong h={h} />}
      {h.toi ? <p>Kết quả 60 phiên sau đó: <b class={cuoi(h.toi) >= 0 ? 'up' : 'down'}>{st(cuoi(h.toi))}</b> trên 100 triệu. {SAU[h.id][ho.dau]} <span class="hint">{h.loXau ? `Giai đoạn này có ${tangNhan(h.toi)[0].ngay} ngày theo xu hướng. Chạy 1.000 lần với seed khác thì có ${num(h.loToi)} lần lỗ. Nếu số ngày theo xu hướng vẫn ít như giai đoạn out-of-sample thì có ${num(h.loXau)} lần lỗ.` : `Chạy lại giai đoạn này 1.000 lần với seed khác thì có ${num(h.loToi)} lần lỗ.`}</span></p>
        : <p class="hint">Sách không kể sau đó thuật toán này chạy ra sao.</p>}
      <div class="actions">{children}</div>
    </div>
  );
}

function TongKet({ p }) {
  const dung = p.ho.filter((x, i) => x.dau === HO_SO[i].dung).length;
  const ket = (h, b) => (tySut(h) > b ? 'chặn' : 'qua');
  return (
    <div class="verdict b36-doan">
      <h3>Bạn quyết định đúng với bằng chứng ở {dung}/4 thuật toán</h3>
      <NhatKy label="Tổng kết bốn thuật toán" cot={['Thuật toán', 'Bạn', 'Nên', ...BOI.map((b) => `Ngưỡng ${tenBoi(b)}`)]} dong={HO_SO.map((h, i) => ({ id: h.id, o: [h.ten, p.ho[i].dau === 'qua' ? 'qua' : 'chặn', h.dung === 'qua' ? 'qua' : 'chặn', ...BOI.map((b) => ket(h, b))] }))} />
      <p>Với bốn thuật toán này, ngưỡng 1 lần chặn oan thuật toán price momentum, còn ngưỡng 3 lần để lọt thuật toán arbitrage đang hỏng. ALGOTRADE dùng ngưỡng 1,5 lần khi giao dịch thật (tr. 172), và mức này tách được hai thuật toán đó. Riêng công thức số 20 thì ngưỡng nào cũng để lọt. Muốn chặn được nó, bạn phải hỏi phần out-of-sample đã mở mấy lần.</p>
      <p><b>Tuy vậy, đừng vội tin con số 1,5.</b> Khi mô phỏng thêm 1.000 cặp in-sample và out-of-sample cho mỗi loại, ngưỡng này chặn oan {pct(CHAN_LAI.h2[1] / 1000)} thuật toán price momentum và chỉ bắt được {pct(CHAN_LAI.h4[1] / 1000)} thuật toán đang hỏng. Mỗi bên chỉ có 60 ngày thì riêng max drawdown gần như không tách nổi hai loại, nên phải xem thêm market regime và lý do có lãi.</p>
    </div>
  );
}

function DemSoLan({ p, keep }) {
  const v = pKet(p.k, p.nam), DS = Array.from({ length: 20 }, (_, i) => [i + 1, pKet(i + 1, p.nam) * 100]);
  return (
    <div class="verdict">
      <h3>Nếu chấm thêm một thuật toán trên cùng đoạn giá thì sao?</h3>
      <div class="b36-ket" style={{ marginTop: '12px' }}>
        <div>
          <p>Giả sử mọi thuật toán bạn thử đều vô giá trị. Con số dưới đây là khả năng có ít nhất một thuật toán vẫn đạt <Term k="sharpe">Sharpe</Term> trên 1 khi chạy out-of-sample.</p>
          <Slider label="Số thuật toán chấm trên cùng đoạn giá" min={1} max={20} value={p.k} onInput={(k) => keep({ ...p, k })} fmt={(x) => num(x)} />
          <Segments label="Độ dài phần out-of-sample" value={p.nam} options={[{ v: 1, ten: '1 năm' }, { v: 3, ten: '3 năm' }]} onChange={(nam) => keep({ ...p, nam })} />
          <p aria-live="polite">Chấm {num(p.k)} thuật toán trên {p.nam} năm dữ liệu: <b>{pct(v, 1)}</b>. Nếu chỉ chấm một thuật toán thì là {pct(pMot(p.nam), 1)}.</p>
        </div>
        <LineChart height={240} label={`Khả năng có ít nhất một thuật toán vô giá trị vẫn đạt, theo số lần thử. Với ${p.k} lần thử là ${pct(v, 1)}`} refs={[]} tipX={(x) => <em>{num(x)} thuật toán</em>}
          series={[{ id: 'p', name: 'có ít nhất một thuật toán đạt', tone: 'white', points: DS, end: false }]} dots={[{ x: p.k, y: v * 100, tone: 'tc', big: true }]}
          x={{ min: 0.5, max: 20.5, ticks: [1, 5, 10, 15, 20], fmt: (x) => num(x), label: 'Số thuật toán đã thử' }} y={{ min: 0, max: 100, ticks: [0, 25, 50, 75, 100], fmt: (x) => `${num(x)}%`, tip: (x) => `${num(x, 1)}%` }} />
      </div>
      <p class="hint" style={{ marginTop: '12px' }}>Công thức là 1 − (1 − p)^k, với giả định các thuật toán không liên quan tới nhau. Thực tế chúng thường giống nhau ít nhiều, nên con số thật thấp hơn một chút.</p>
      <TableView title="Xem bảng số" head={['Số thuật toán', '1 năm', '3 năm']} rows={[1, 5, 10, 20].map((k) => [k, pct(pKet(k, 1), 1), pct(pKet(k, 3), 1)])} />
    </div>
  );
}

const SAY = { nho: 'khoảng 0,7 triệu, bằng lúc in-sample', vua: 'khoảng 1,4 triệu, gấp đôi lúc in-sample', lon: 'khoảng 4 triệu, gần gấp sáu lúc in-sample' };
const MO_DAU = {
  nho: 'Ngày tệ nhất khi chạy out-of-sample lỗ khoảng 4,1 triệu, gần gấp sáu lần mức 0,7 triệu bạn đoán.',
  vua: 'Ngày tệ nhất khi chạy out-of-sample lỗ khoảng 4,1 triệu. Bạn đoán gấp đôi lúc in-sample, còn thực tế là gần gấp sáu.',
  lon: 'Bạn đoán sát: ngày tệ nhất khi chạy out-of-sample lỗ khoảng 4,1 triệu, gần gấp sáu lúc in-sample.',
};

export default function Lesson36() {
  return (
    <LessonShell id={36}
      intro={
        <div class="prose">
          <p>Thuật toán đã tối ưu xong. Người viết đưa bạn kết quả hai lần chạy, mỗi lần 60 ngày với vốn 100 triệu đồng. Lần chạy <Term k="trongmau">in-sample</Term> lãi 11,9 triệu, lần chạy out-of-sample lãi 11,8 triệu. Người đó nói: “Hai bên y như nhau, cho qua đi.”</p>
          <p>Khi chạy in-sample, ngày tệ nhất lỗ 0,7 triệu. <Term k="duongvon">Equity curve</Term> của lần out-of-sample thì bạn chưa được xem.</p>
        </div>
      }
      slip={{
        title: 'Khi chạy out-of-sample, ngày tệ nhất lỗ bao nhiêu?',
        options: [
          { id: 'nho', text: 'Khoảng 0,7 triệu, bằng lúc in-sample' },
          { id: 'vua', text: 'Khoảng 1,4 triệu, gấp đôi' },
          { id: 'lon', text: 'Khoảng 4 triệu, gần gấp sáu' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DuyetThuatToan {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Hai lần chạy dừng ở gần cùng một mức lãi, nhưng đường đi thì khác hẳn (<Page n="134–135" />).</p>
          <p>Vì vậy, ngoài tổng lãi bạn còn phải so cả <Term k="hosogiaodich">trading profile</Term>: drawdown, chuỗi thua, dao động từng ngày. Nếu thấy khác thì tìm lý do trước đã, vì có khi chỉ do <Term k="trangthai">market regime</Term> đã đổi (<Page n="134" />). Còn ngưỡng drawdown thì tính bằng mấy lần max drawdown in-sample, và phải chốt trước khi xem kết quả.</p>
          <p>Càng chấm nhiều thuật toán trên cùng một phần out-of-sample thì càng dễ có cái đạt nhờ may. Đó là <Term k="vetcan">data snooping</Term> (<Page n="136" />). <Term k="trengiay">Paper trading</Term> tránh được chuyện này vì dữ liệu hoàn toàn mới.</p>
          <p>Quy trình có bốn giai đoạn: out-of-sample, paper trading, tài khoản nhỏ để xem lệnh thật khớp ra sao, rồi <Term k="giamsat">online monitoring</Term> khi giao dịch thật, vì lý do kiếm tiền có thể mất đi (<Page n="136–137" />). Sách viết rằng paper trading tốt thì biết chắc thuật toán không bị overfit. Câu này hơi quá, bạn xem thêm ở trang <a href="#/dinh-chinh">Đính chính</a>.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Giờ quay lại thuật toán bạn đang mang theo trên desk. Bước 6 sẽ mở phần dữ liệu out-of-sample mà bạn đã để riêng từ đầu. Bạn chỉ nên chạy đúng một lần. Nếu không đạt rồi quay về tối ưu lại cho tới khi đạt, phần dữ liệu này cũng thành in-sample, giống hệt chuyện của công thức số 20.</p>
          <ChayBuoc n={6} />
        </>
      }
    />
  );
}
