import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { DataAge, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { money, num, pct, signedPct } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { cacKy, canMua, dapAn, DAY, DIEU_KIEN, G_MAU, ketQua, LUC, MA, PE_BQ, phanDaVao, QUY, SO_HD, SO_KY, theoThiTruong, tomTat, VON } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b19.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const trieu = (x) => money(Math.round((x * VON) / 1e5) * 1e5);
const laiLo = (x) => `${x < 0 ? 'lỗ' : 'lãi'} ${trieu(Math.abs(x))}`;
const lyDo = (id) => DIEU_KIEN.find((k) => k.id === id).loai;
const soLe = (x) => num(x, x % 1 ? 1 : 0);
const TERM_DK = { fol: 'roomngoai', pe: 'pe', von: 'freefloat', thang: 'niemyet' };

function Quy({ guess, play, keep, unlock, unlocked, read }) {
  const { dau = {}, nop, lan = [], g = G_MAU, ho, xemHo } = play ?? {};
  return (
    <>
      <div class="lead">
        <h2>Tìm mã quỹ sắp phải mua, rồi chọn lúc vào</h2>
        <p>Dưới đây là quy tắc của chỉ số và số liệu của sáu <Term k="cophieu">cổ phiếu</Term> hư cấu. Ba mã đang ở trong rổ, ba mã còn lại đang chờ được thêm vào.</p>
      </div>
      <LocMa dau={dau} nop={nop} keep={keep} />
      {nop && <ChonLuc guess={guess} lan={lan} g={g} keep={keep} />}
      {lan.length >= 2 && <Hedge ho={ho} xemHo={xemHo ?? ho} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">Quy tắc lấy theo chỉ số VNDiamond bản 2022 trong sách (<Page n="58" />), bỏ bớt hai quy tắc tính cho cả rổ là phải có ít nhất 10 mã và mỗi ngành chiếm tối đa 40%. Sáu mã, quy mô quỹ, đường giá và các xác suất đều là giả định để bạn học, không phải số đo từ thị trường.</p>
    </>
  );
}

function LocMa({ dau, nop, keep }) {
  const [id, setId] = useState(MA.find((m) => !dau[m.id])?.id ?? MA[0].id);
  const m = MA.find((x) => x.id === id), con = MA.filter((x) => !dau[x.id]).length;
  const dong = (v) => {
    const moi = { ...dau, [id]: v };
    keep({ dau: moi });
    const sau = MA.find((x) => !moi[x.id]);
    if (sau) setId(sau.id);
  };
  const dungHet = MA.filter((x) => dau[x.id] === dapAn(x)).length, them = MA.filter((x) => !x.cu && dau[x.id] === 'dat');
  return (
    <div class="board">
      <div class="board-head"><h3>Việc 1: lọc sáu mã</h3><span>P/E bình quân kỳ này: {PE_BQ}</span></div>
      <Segments label="Đang xem mã" value={id} onChange={setId} options={MA.map((x) => ({ v: x.id, ten: x.ten }))} />
      <p><b>{m.ten}</b> {m.cu ? 'đang ở trong rổ từ kỳ trước' : 'là mã mới, chưa ở trong rổ'}. {dau[id] === 'dat' ? 'Bạn đã cho mã này đạt.' : dau[id] ? `Bạn đã loại mã này vì ${lyDo(dau[id])}.` : 'Bạn chưa xét mã này.'}</p>
      <table class="b19-bang">
        <caption class="sr">Quy tắc của chỉ số và số liệu của mã {m.ten}</caption>
        <thead><tr><th scope="col">Điều kiện</th><th scope="col">Mã trong rổ</th><th scope="col">Mã mới</th><th scope="col">{m.ten}</th></tr></thead>
        <tbody>
          {DIEU_KIEN.map((k) => (
            <tr key={k.id}>
              <th scope="row">{TERM_DK[k.id] ? <Term k={TERM_DK[k.id]}>{k.ten}</Term> : k.ten}<small>{k.donVi}</small></th>
              <td>{k.chu(num(k.cu))}</td>
              <td>{k.moi === null ? 'sách không ghi' : k.chu(num(k.moi))}</td>
              <td><button type="button" class="b19-o" disabled={nop} aria-pressed={dau[id] === k.id} aria-label={`Loại ${m.ten} vì ${k.loai}: ${soLe(m.so[k.id])} ${k.donVi}`} onClick={() => dong(k.id)}>{soLe(m.so[k.id])}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!nop && <>
        <p class="hint">Nếu có dòng nào không đạt, bạn chạm vào con số của dòng đó ở cột cuối để loại mã. Nếu dòng nào cũng đạt thì bấm nút bên dưới.</p>
        <div class="actions">
          <button type="button" class="btn led" onClick={() => dong('dat')}>{m.ten} đạt mọi điều kiện</button>
          <button type="button" class="btn led solid" disabled={con > 0} onClick={() => keep({ nop: true })}>{con ? `Chốt danh sách (còn ${con} mã chưa xét)` : 'Chốt danh sách'}</button>
        </div>
      </>}
      {nop && <div class="verdict">
        <p><b>Bạn xét đúng {dungHet} trên {MA.length} mã.</b> {them.length === 0 ? 'Bạn không dự báo mã mới nào được thêm, nên sẽ không mua gì và bỏ lỡ Biển.' : them.length === 1 && them[0].id === 'bien' ? 'Bạn dự báo đúng mã quan trọng nhất: chỉ có Biển được thêm vào rổ.' : `Bạn dự báo quỹ sẽ thêm ${them.map((x) => x.ten).join(', ')}. ${them.some((x) => x.id === 'bien') ? 'Nhưng quỹ chỉ mua Biển. Nếu mua trước các mã kia' : 'Nhưng quỹ sẽ không mua mã nào trong số đó. Nếu mua trước'} thì tới ngày rebalance sẽ không có quỹ nào mua lại của bạn.`}</p>
        <ul class="b19-ds">{MA.map((x) => <li key={x.id}><span class="q-mark" aria-hidden="true">{dau[x.id] === dapAn(x) ? '✓' : '✕'}</span><span><b>{x.ten} {dapAn(x) === 'dat' ? (x.cu ? 'ở lại rổ' : 'được thêm vào rổ') : x.cu ? 'bị loại khỏi rổ' : 'không được thêm'}.</b> {dau[x.id] !== dapAn(x) && `Bạn đã ${dau[x.id] === 'dat' ? 'cho mã này đạt' : `loại mã này vì ${lyDo(dau[x.id])}`}. `}{x.y}</span></li>)}</ul>
      </div>}
    </div>
  );
}

function ChonLuc({ guess, lan, g, keep }) {
  const [luc, setLuc] = useState(lan[lan.length - 1] ?? guess);
  const da = lan.includes(luc), k = ketQua(luc, g), l = LUC[luc];
  const duong = useMemo(() => Array.from({ length: 71 }, (_, i) => { const t = -25 + i / 2; return [t, phanDaVao(t, g) * DAY * 100]; }), [g]);
  const cao = (t) => phanDaVao(t, g) * DAY * 100;
  const p = useTien(lan.length, 900), den = p === 1 ? undefined : giua(-25, 10, p); // vừa bấm mua thì giá chạy dần ra
  const mo = lan.length >= 2, tot = Object.keys(LUC).reduce((a, b) => (ketQua(b, g).tb > ketQua(a, g).tb ? b : a));
  return (
    <div class="board b19-viec">
      <div class="board-head"><h3>Việc 2: chọn lúc mua Biển</h3><span>Giá mô phỏng</span></div>
      <p class="lead-in">Quỹ có {num(QUY.quyMo)} tỷ đồng và dành {pct(QUY.tyTrong)} cho Biển, nên phải mua {num(canMua)} tỷ, trong khi mỗi phiên Biển chỉ khớp {num(QUY.khop)} tỷ. Mua nhiều như vậy thì giá sẽ bị đẩy lên. Bạn có {money(VON)}. {lan.length === 0 && 'Thời điểm bạn đã đoán đang được chọn sẵn.'}</p>
      <div class="controls"><Segments label="Mua lúc nào" value={luc} onChange={setLuc} options={Object.entries(LUC).map(([v, x]) => ({ v, ten: x.ten }))} /></div>
      <div class="actions"><button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ lan: [...lan, luc] })}>{da ? 'Đã chạy thời điểm này' : `Mua ${l.khi}`}</button>
        {da && !mo && <span class="hint">Bạn chọn thêm một thời điểm khác rồi chạy để so sánh.</span>}</div>
      {da && <>
        <div class="stats">
          <Stat label="Xác suất đúng mã" value={pct(l.chac)} note={`mua ${l.khi}`} />
          <Stat label="Nếu đúng mã" value={signedPct(k.dung, 1)} tone={mau(k.dung)} note={trieu(k.dung)} />
          <Stat label="Nếu sai mã" value={l.chac < 1 ? signedPct(k.sai, 1) : 'không xảy ra'} tone={l.chac < 1 ? 'down' : ''} note={l.chac < 1 ? trieu(k.sai) : 'vì đã có danh sách'} />
          <Stat label="Trung bình nhiều đợt" value={signedPct(k.tb, 1)} tone={mau(k.tb)} note={`${trieu(k.tb)}, đã trừ thuế và phí`} />
        </div>
        <figure class="solo">
          <figcaption>Giá Biển tăng bao nhiêu phần trăm so với lúc đầu, không kể phần lên xuống theo thị trường chung. Chấm vàng là lúc bạn mua, chấm còn lại là lúc bạn bán. Danh sách chính thức được công bố khi còn 10 phiên.</figcaption>
          <LineChart height={250} label={`Giá tăng dần tới ${pct(DAY, 1)} vào phiên quỹ mua rồi giảm lại. Bạn mua khi giá đã tăng ${num(cao(l.mua), 1)}% và bán khi giá đang cao hơn lúc đầu ${num(cao(l.ban), 1)}%.`}
            series={[{ id: 'g', name: 'so với lúc đầu', tone: 'white', points: duong, end: false }]}
            dots={[{ x: l.mua, y: cao(l.mua), tone: 'tc', big: true }, { x: l.ban, y: cao(l.ban), tone: mau(k.dung), big: true }].filter((d) => den === undefined || d.x <= den)} den={den}
            marks={[{ x: -16, label: 'báo cáo' }, { x: 0, label: 'quỹ mua' }]} tipX={(t) => <em>{t < 0 ? `Còn ${num(-t, 0)} phiên` : t > 0 ? `Sau ${num(t, 0)} phiên` : 'Phiên quỹ mua'}</em>}
            x={{ min: -25, max: 10, ticks: [-25, -10, 0, 10], fmt: (v) => num(v), label: 'Số phiên tính từ ngày quỹ mua' }}
            y={{ min: 0, max: 6, ticks: [0, 2, 4, 6], fmt: (v) => `${num(v)}%`, tip: (v) => `+${num(v, 1)}%` }} />
        </figure>
      </>}
      {mo && <div class="verdict">
        <p>Bạn đã đoán là nên mua <b>{LUC[guess].ten.toLowerCase()}</b>, và cách đó cho kết quả trung bình {signedPct(ketQua(guess).tb, 1)} mỗi đợt. Càng đợi thì càng chắc đúng mã, nhưng giá cũng đã tăng trước nhiều hơn.</p>
        <div class="b19-cot"><Bars label="Lãi trung bình mỗi đợt theo thời điểm mua" fmt={(v) => signedPct(v, 1)} rows={Object.entries(LUC).map(([v, x]) => { const t = ketQua(v, g).tb; return { id: v, ten: x.ten, v: t, tone: mau(t), note: `chắc ${pct(x.chac)}` }; })} /></div>
        <Slider label="Khi báo cáo vừa ra, giá đã đi được bao nhiêu phần của đà tăng" min={0.1} max={0.9} step={0.05} value={g} fmt={(v) => pct(v)} onInput={(v) => keep({ g: v })} />
        <p class="hint">Mức {pct(G_MAU)} ban đầu là giả định của web. {tot === 'som' ? 'Ở mức bạn đang chọn, mua sớm vẫn có lợi hơn. Thử kéo xuống thật thấp để xem khi ít người làm theo báo cáo thì sao.' : 'Khi ít người làm theo báo cáo, giá vẫn còn rẻ sau khi báo cáo ra, nên đợi thêm cho chắc lại có lợi hơn mua sớm.'}</p>
      </div>}
    </div>
  );
}

function Hedge({ ho, xemHo, keep, unlock, unlocked, read }) {
  const K = useMemo(() => { const a = cacKy(); return { co: tomTat(a.map((x) => x.ho)), khong: tomTat(a.map((x) => x.tran)) }; }, []);
  const chon = (v) => { keep({ ho: v, xemHo: v }); unlock(); };
  const co = xemHo === 'co', giam = theoThiTruong(-0.08, co), cua = theoThiTruong(-0.08, ho === 'co');
  return (
    <div class="board b19-viec">
      <div class="board-head"><h3>Việc 3: giữ cổ phiếu 25 phiên, có hedge không?</h3><span>Giá mô phỏng</span></div>
      <p class="lead-in">Đợt này bạn mua sớm và đúng mã, nhưng phải giữ {money(VON)} cổ phiếu suốt 25 phiên. Số tiền đó bằng giá trị của {SO_HD} hợp đồng VN30 khi chỉ số ở mức 1.700 điểm. Giả sử thị trường lên xuống bao nhiêu phần trăm thì Biển cũng đi theo đúng bấy nhiêu (<Term k="beta">beta</Term> bằng 1). Bạn có <Term k="phongho">hedge</Term> bằng cách <Term k="vitheban">short</Term> thêm {SO_HD} hợp đồng không? Hãy quyết định trước khi biết thị trường đi hướng nào.</p>
      {!ho && <div class="actions"><button type="button" class="btn led solid" onClick={() => chon('khong')}>Chỉ mua cổ phiếu</button><button type="button" class="btn led solid" onClick={() => chon('co')}>Mua cổ phiếu và short {SO_HD} hợp đồng</button></div>}
      {ho && <>
        <p>Trong 25 phiên đó, cả thị trường giảm 8%. {ho === 'co' ? 'Bạn đã short thêm hợp đồng' : 'Bạn chỉ mua cổ phiếu'} nên kết quả là <b class={mau(cua)}>{signedPct(cua, 1)}</b>, tức là {laiLo(cua)}{ho === 'co' ? '. Phần giảm chung đã được hợp đồng bù lại.' : ', dù bạn đã đoán đúng mã.'}</p>
        <div class="controls"><Segments label="Xem cả hai cách" value={xemHo} options={[{ v: 'khong', ten: 'Chỉ cổ phiếu' }, { v: 'co', ten: 'Có hedge' }]} onChange={(v) => keep({ xemHo: v })} /></div>
        <div class="stats">
          <Stat label="Nếu thị trường giảm 8%" value={signedPct(giam, 1)} tone={mau(giam)} note={trieu(giam)} />
          <Stat label="Nếu thị trường tăng 8%" value={signedPct(theoThiTruong(0.08, co), 1)} tone="up" note={co ? 'phần tăng chung bù vào lỗ của hợp đồng' : 'hưởng cả phần tăng chung'} />
        </div>
        <NhatKy label={`Kết quả trên ${SO_KY} đợt rebalance`} cot={['Cách làm', 'Trung bình', 'Số đợt lỗ', 'Tệ nhất']} dong={[['khong', 'Chỉ cổ phiếu'], ['co', 'Có hedge']].map(([v, t]) => ({ id: v, o: [t, signedPct(K[v].tb, 1), `${num(K[v].lo)}/${SO_KY}`, signedPct(K[v].te, 1)] }))} />
      </>}
      {unlocked && ho && <div class="verdict">
        <p><b>Trong {SO_KY} đợt mô phỏng, hedge làm số đợt lỗ giảm khoảng 40%, còn lãi trung bình gần như không đổi.</b> Những đợt vẫn lỗ phần lớn là do đoán sai mã. Mô phỏng này giả định thị trường chung lúc lên lúc xuống ngang nhau. Nếu thị trường cứ tăng đều thì hedge sẽ làm bạn lãi ít đi.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>}
    </div>
  );
}

const DOAN = { som: 'mua ngay bây giờ, tự tính theo quy tắc', baocao: 'đợi báo cáo của công ty chứng khoán', congbo: 'đợi danh sách chính thức', cungquy: 'mua cùng phiên với quỹ' };
export default function Bai19() {
  return (
    <LessonShell id={19}
      intro={
        <div class="prose">
          <p>Có một <Term k="etf">quỹ ETF</Term> bám theo chỉ số Kim Cương (hư cấu). Còn 25 phiên nữa là tới ngày quỹ <Term k="taicanbang">rebalance</Term>. Mã nào mới được thêm vào rổ thì hôm đó quỹ buộc phải mua, dù giá đang là bao nhiêu.</p>
          <p>Quy tắc chọn mã được in sẵn trong <Term k="bancaobach">bản cáo bạch</Term>. Nếu bạn tự tính ngay bây giờ thì khoảng 70% là đúng, vì số liệu còn thay đổi tới ngày chốt. Khi còn 16 phiên, các công ty chứng khoán lớn sẽ ra báo cáo dự báo. Khi còn 10 phiên, danh sách chính thức được công bố.</p>
          <p>Bạn có 850 triệu đồng và muốn mua trước quỹ, rồi bán lại đúng vào phiên quỹ mua.</p>
        </div>
      }
      slip={{
        title: 'Mua lúc nào thì lãi trung bình cao nhất?',
        options: [
          { id: 'som', text: 'Ngay bây giờ, tự tính theo quy tắc và chấp nhận 10 lần thì sai 3 lần' },
          { id: 'baocao', text: 'Đợi báo cáo của công ty chứng khoán, lúc đó chắc đúng 90%' },
          { id: 'congbo', text: 'Đợi danh sách chính thức, chắc 100% rồi mới mua' },
          { id: 'cungquy', text: 'Mua cùng phiên với quỹ để đi theo dòng tiền lớn, rồi giữ thêm 10 phiên' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Quy {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Bạn đoán nên {DOAN[g]}. Mô phỏng cho kết quả trung bình {signedPct(ketQua(g).tb, 1)} mỗi đợt. {g === 'som' ? 'Đây là cách lãi nhiều nhất.' : `Mua sớm được ${signedPct(ketQua('som').tb, 1)}, dù 10 lần thì sai mã 3 lần.`}</p>
          <p>Đây là ETF <Term k="frontrunning">front-running</Term>, tức là đi trước quỹ. Quỹ chỉ số phải công khai quy tắc rebalance, nên ai áp dụng đúng cũng biết quỹ sắp mua gì. Phần lớn quỹ ở Mỹ còn báo trước kế hoạch, rồi mua ở giá đóng cửa ngày rebalance để giảm <Term k="sailechtheodoi">tracking error</Term>. Theo sách, người đi trước ở đó kiếm khoảng 4 tỷ đô la mỗi năm (<Page n="57" />).</p>
          <p>Mã trong rổ và mã mới có ngưỡng khác nhau nên dễ tính nhầm. Các công ty chứng khoán lớn cũng dự báo, nên bạn phải tính xong trước họ (<Page n="58–59" />).</p>
          <p>Sách nói cách này lãi lớn mà không nhiều rủi ro (<Page n="58" />). Bạn vừa thấy hai rủi ro: sai mã, và đúng mã nhưng giá đã chạy trước (<a href="#/dinh-chinh">đính chính</a>).</p>
          <p>Thị trường giảm thì đúng mã vẫn có thể lỗ, nên có người hedge bằng phái sinh. Mỗi đợt lại ngắn, nên cần thêm chiến lược khác để vốn không nằm yên (<Page n="57" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Bài này cho bạn một ví dụ về giả thuyết tốt: nói được ai buộc phải mua, vì sao họ phải mua và mua lúc nào. Khi backtest một ý tưởng như vậy, dữ liệu phải ghi đúng ngày mỗi thông tin được công bố, nếu không bạn sẽ mắc <Term k="nhintruoc">look-ahead bias</Term>.</p>
          <DataAge chuDe="Room ngoại phải lấp bao nhiêu phần trăm thì mã được ở lại rổ VNDiamond" book="VNDiamond năm 2022 đòi mã đang trong rổ phải lấp ít nhất 80% room ngoại" page="58"
            now={<>Mức này còn 65%. HOSE đã công bố lại toàn bộ quy tắc chỉ số ngày 29/9/2026. VNDiamond được xét vào kỳ tháng 4 và tháng 10, danh sách có trước ngày hiệu lực hai tuần (theo <a href="https://acbs.com.vn/acbsmedia/2026/10/HOSE_Cap-nhat-thay-doi-quy-tac-chi-so.pdf" target="_blank" rel="noreferrer">ACBS, 13/10/2026</a>). Web chưa tra được bản mới của các ngưỡng còn lại, nên bạn đừng dùng số trong bài để tính thật.</>}
            source="Thời báo Tài chính Việt Nam, 6/10/2026" href="https://thoibaotaichinhvietnam.vn/danh-muc-chi-so-vndiamond-quy-iv-co-the-giam-con-17-co-phieu-204925.html" seen="23/12/2026" />
        </>
      }
    />
  );
}
