import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Choices, HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { useBan } from '../../ban/ban.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { LAM_PHAT, MOC_CAN, NAM, NGUOI_SACH, SACH, SO_DOI, doiThu, pheu, tuBan, tyLeCan, vonAnToan, vonCan, vonToiThieu } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b55.css';

const ty = (x) => `${num(x, Number.isInteger(x) ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2)} tỷ`;
const tram = (x) => `${num(x * 100)} trong 100`;
const VON = [
  { id: 2, text: '2 tỷ, vì 15% của 2 tỷ vừa đúng 300 triệu mỗi năm' },
  { id: 3.75, text: '3,75 tỷ, để sau khi trừ lạm phát vẫn còn đủ 300 triệu' },
  { id: 5, text: '5 tỷ, tức là có thêm hơn một tỷ dự phòng' },
  { id: 7.5, text: '7,5 tỷ, gấp đôi mức vừa đủ' },
];

function PhieuVon({ value, onChange, disabled }) {
  return (
    <>
      <Choices name="von-55" legend="Vốn ban đầu" options={VON} value={value?.von ?? null} disabled={disabled} onChange={(von) => onChange({ can: 10, ...value, von })} />
      <p class="b55-hoi">Giả sử có 100 người giống hệt bạn, cùng nghỉ việc với số vốn đó. Bao nhiêu người sẽ hết tiền trong 20 năm?</p>
      <Slider label="Số người hết tiền" min={0} max={100} step={5} value={value?.can ?? 10} fmt={(v) => `${v} người`} disabled={disabled || !value} onInput={(can) => onChange({ ...value, can })} />
    </>
  );
}

// Trục tiền của một kịch bản: nới theo số vốn đã thấy, không lộ trước tương lai.
function truc(max) {
  const buoc = [2, 5, 10, 20, 50, 100, 200].find((b) => max / b <= 4) ?? 500, dinh = Math.ceil((max * 1.05) / buoc) * buoc;
  return { min: 0, max: dinh, ticks: Array.from({ length: dinh / buoc + 1 }, (_, i) => i * buoc) };
}

function MotDoi({ doi, nam, von, keep, sangVan }) {
  const d = useMemo(() => doiThu(doi, { ...SACH, von }), [doi, von]);
  const toi = Math.min(nam, d.can ?? NAM), xong = nam >= NAM || (d.can !== null && nam >= d.can);
  const vet = useRef({ doi, tu: toi, den: toi }), dan = useTien(`${doi}/${toi}`, 900);
  if (vet.current.doi !== doi || vet.current.den !== toi) vet.current = { doi, tu: vet.current.doi === doi ? vet.current.den : toi, den: toi };
  const thay = d.von.slice(0, toi + 1), con = d.von[toi];
  const di = (n) => keep({ nam: Math.min(NAM, d.can ?? NAM, toi + n), doi });
  return (
    <div class="board">
      <div class="board-head"><h3>Kịch bản {doi + 1}</h3><span>Mô phỏng, return mỗi năm dao động quanh {SACH.lai}%</span></div>
      <figure>
        <figcaption>Số vốn còn lại, tính bằng tỷ đồng theo giá hôm nay. Vạch vàng là {ty(von)} lúc bắt đầu.</figcaption>
        <LineChart den={dan === 1 || vet.current.tu >= toi ? undefined : giua(vet.current.tu, toi, dan)} height={230} label={`Sau ${toi} năm, vốn còn ${num(con, 1)} tỷ đồng theo giá hôm nay.`}
          series={[{ id: 'von', name: 'vốn còn lại', tone: con >= von ? 'up' : 'down', points: thay.map((v, i) => [i, v]) }]}
          refs={[von]} tipX={(v) => <em>Cuối năm thứ {num(v)}</em>}
          x={{ min: 0, max: NAM, ticks: [0, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Năm kể từ lúc nghỉ việc' }}
          y={{ ...truc(Math.max(6, ...thay)), fmt: (v) => num(v), tip: (v) => `${num(v, 1)} tỷ` }} />
      </figure>
      <div class="stats b55-ba">
        <Stat label="Năm thứ" value={toi || 'chưa bắt đầu'} note={toi ? `giá cả đã gấp ${num((1 + LAM_PHAT) ** toi, 1)} lần` : ''} />
        <Stat label="Return năm vừa rồi" value={toi ? signedPct(d.lai[toi - 1]) : 'chưa có'} tone={toi ? (d.lai[toi - 1] > 0 ? 'up' : 'down') : ''} />
        <Stat label="Vốn còn lại" value={ty(toi ? Math.round(con * 10) / 10 : von)} tone={toi ? (con >= von ? 'up' : 'down') : ''} note="theo giá hôm nay" />
      </div>
      {xong && <p class="verdict" aria-live="polite">{d.can ? <><b>Hết tiền ở năm thứ {d.can}.</b> Return trung bình tới lúc đó là {pct(d.lai.slice(0, d.can).reduce((a, b) => a + b, 0) / d.can)} mỗi năm. Năm lỗ bạn vẫn phải rút tiền sinh hoạt, nên phần vốn còn lại nhỏ dần và tiền lãi sinh ra cũng ít theo.</> : <><b>Bạn trụ được đủ {NAM} năm, còn {ty(Math.round(con * 10) / 10)}.</b> Đây mới là một kịch bản ngẫu nhiên. Người khác có cùng số vốn và cùng thuật toán vẫn có thể gặp mấy năm lỗ ngay từ đầu.</>}</p>}
      <div class="actions">
        {!xong && <button type="button" class="btn led solid" onClick={() => di(1)}>Chạy thêm một năm</button>}
        {!xong && <button type="button" class="btn led" onClick={() => di(NAM)}>Chạy hết {NAM} năm</button>}
        {xong && <button type="button" class="btn led solid" onClick={sangVan}>Chạy {num(SO_DOI)} kịch bản</button>}
        {xong && <button type="button" class="btn led" onClick={() => keep({ doi: doi + 1, nam: 0 })}>Xem kịch bản {doi + 2}</button>}
      </div>
    </div>
  );
}

function VanDoi({ guess, play, keep, unlock, unlocked, read, dau }) {
  const ts = { chi: play.chi ?? SACH.chi, lai: play.lai ?? SACH.lai, dao: play.dao ?? SACH.dao }, von = play.von ?? guess.von;
  const can = useMemo(() => vonCan(ts), [ts.chi, ts.lai, ts.dao]);
  const goc = useMemo(() => tyLeCan(vonCan(SACH), guess.von), [guess.von]);
  const p = tyLeCan(can, von), day = ts.lai / 100 > LAM_PHAT ? vonToiThieu(ts.chi, ts.lai / 100) : null, an = vonAnToan(can);
  const cong = useMemo(() => Array.from({ length: 77 }, (_, i) => 1 + i / 4).map((v) => [v, tyLeCan(can, v) * 100]), [can]);
  const doiVon = (v) => keep({ von: v, thay: true });
  const tr = Math.round(p * 100), trung = tr <= MOC_CAN * 100 && tr >= 3; // so trên số đã làm tròn, đúng con số đang hiện
  return (
    <div class="board">
      <div class="board-head"><h3 tabIndex={-1} ref={dau}>{num(SO_DOI)} kịch bản</h3><span>Mô phỏng, {NAM} năm</span></div>
      <p class="verdict b55-dau"><b>Với {ty(guess.von)}, {tram(goc)} người hết tiền.</b> Bạn đoán {guess.can}. {Math.abs(goc * 100 - guess.can) <= 7 ? 'Khá sát.' : goc * 100 > guess.can ? 'Nhiều hơn bạn nghĩ.' : 'Ít hơn bạn nghĩ.'}</p>
      {!unlocked && <p class="lead-in">Bây giờ bạn tìm số vốn nhỏ nhất để không quá {MOC_CAN * 100} trong 100 người hết tiền.</p>}
      <Slider label="Vốn ban đầu" min={1} max={20} step={0.25} value={von} fmt={ty} onInput={doiVon} />
      <figure>
        <figcaption>Số người hết tiền trên 100 người, theo vốn ban đầu. Vạch vàng là mốc {MOC_CAN * 100} người.</figcaption>
        <LineChart height={220} label={`Với ${ty(von)}, ${tram(p)} người hết tiền trong ${NAM} năm.`}
          series={unlocked ? [{ id: 'c', name: 'người hết tiền', tone: 'white', points: cong, end: false }] : []} dots={[{ x: von, y: p * 100, tone: 'white', big: true }]} refs={[MOC_CAN * 100]}
          tipX={(v) => <em>Vốn {ty(v)}</em>}
          x={{ min: 1, max: 20, ticks: [1, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Vốn ban đầu, tỷ đồng' }} y={{ min: 0, max: 100, ticks: [0, 25, 50, 75, 100], fmt: (v) => num(v), tip: (v) => num(v) }} />
      </figure>
      <div class="stats b55-ba">
        <Stat label="Hết tiền trong 20 năm" value={tram(p)} tone={tr > MOC_CAN * 100 ? 'down' : ''} />
        <Stat label="Vốn theo công thức" value={day ? ty(Math.round(day * 100) / 100) : 'không có'} note={day ? 'nếu năm nào cũng lãi y như nhau' : 'return chưa vượt lạm phát'} />
        <Stat label="Vốn để 95 người trụ được" value={unlocked ? (an < 1000 ? ty(Math.round(an * 10) / 10) : 'không mức nào đủ') : 'bạn đang tìm'} />
      </div>
      <p class="verdict" aria-live="polite">
        {!unlocked && (!play.thay && !trung ? 'Bạn kéo thanh vốn để tìm.' : trung ? <><b>Đúng khoảng đó.</b> Mức này gấp khoảng hai lần con số 3,75 tỷ của công thức, chỉ vì có năm lãi có năm lỗ.</> : tr > MOC_CAN * 100 ? <>Vẫn còn {tram(p)} người hết tiền, nên cần thêm vốn.</> : <>Mức này an toàn nhưng dư nhiều, bạn thử bớt lại xem.</>)}
        {unlocked && (day && ts.dao === 0 ? <><b>Năm nào cũng lãi y như nhau.</b> Khi đó {ty(Math.round(an * 10) / 10)} là vừa đủ cho {NAM} năm, vì bạn được tiêu dần vào vốn. Công thức của sách đòi {ty(Math.round(day * 100) / 100)}, vì nó tính sao cho vốn không bao giờ hao đi.</>
          : ts.lai === SACH.lai && ts.chi === SACH.chi && ts.dao === SACH.dao ? <>Bây giờ bạn thử đổi ba thanh bên dưới. Nếu return dao động 30% thì cần tới 19 tỷ để 95 người trụ được. Nếu không dao động thì 2,9 tỷ là đủ cho 20 năm.</>
          : <>Muốn 95 trong 100 người trụ được {NAM} năm thì {an < 1000 ? <>cần khoảng <b>{ty(Math.round(an * 10) / 10)}</b></> : 'không có số vốn hợp lý nào đủ'}{!day ? '' : day < an ? `, trong khi công thức chỉ đòi ${ty(Math.round(day * 100) / 100)}` : `. Công thức đòi nhiều hơn, ${ty(Math.round(day * 100) / 100)}, vì nó tính sao cho vốn không bao giờ hao đi`}.</>)}
      </p>
      {!unlocked && <button type="button" class="btn led solid" disabled={!trung} onClick={unlock}>{trung ? `Chốt ${ty(von)}` : 'Chưa tới mức cần tìm'}</button>}
      {unlocked && (
        <>
          <div class="b55-keo">
            <Slider label="Return dao động mỗi năm" min={0} max={30} step={5} value={ts.dao} fmt={(v) => `${v}%`} onInput={(dao) => keep({ dao })} />
            <Slider label="Return trung bình mỗi năm" min={5} max={25} value={ts.lai} fmt={(v) => `${v}%`} onInput={(lai) => keep({ lai })} />
            <Slider label="Chi tiêu mỗi tháng" min={10} max={60} step={5} value={ts.chi} fmt={(v) => `${v} triệu`} onInput={(chi) => keep({ chi })} />
          </div>
          <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
        </>
      )}
    </div>
  );
}

const TK_NAY = HIEN_NAY['so-tai-khoan'].so;
const nguoiChu = (n) => (n < 1 ? num(n, 1) : num(n));
function Pheu({ play, keep }) {
  const he = play.he ?? 1, nay = play.nguoi === 'nay', dau = nay ? TK_NAY / 2 : NGUOI_SACH, ds = pheu(dau, he), con = ds[ds.length - 1].con;
  return (
    <div class="board">
      <div class="board-head"><h3>Cả nước có mấy người đủ điều kiện?</h3><span>Bảy tỷ lệ là ước đoán của tác giả</span></div>
      <p class="lead-in">Vốn chỉ là một trong bảy điều kiện. Sách nhân bảy tỷ lệ với nhau và ra khoảng 3 người (<Page n="218" />). Bạn thử cho mỗi tỷ lệ lệch đi một chút xem sao.</p>
      <div class="two b55-hai">
        <Slider label="Nhân mỗi tỷ lệ với" min={0.5} max={2} step={0.1} value={he} fmt={(v) => `${num(v, 1)} lần`} onInput={(v) => keep({ he: v })} />
        <Segments label="Số nhà đầu tư cá nhân" value={nay ? 'nay' : 'sach'} onChange={(nguoi) => keep({ nguoi })} options={[{ v: 'sach', ten: 'Theo sách' }, { v: 'nay', ten: 'Hiện nay' }]} />
      </div>
      <ol class="b55-pheu">
        <li><span>{nay ? 'Một nửa số tài khoản, 30/11/2026' : 'Một nửa số tài khoản trong sách, làm tròn'}</span><i /><b>{num(dau)}</b></li>
        {ds.map((d) => <li key={d.ten}><span>{d.ten}</span><i>{pct(d.q, Math.abs(d.q * 100 - Math.round(d.q * 100)) > 1e-6 ? 1 : 0)}</i><b>{nguoiChu(d.con)}</b></li>)}
      </ol>
      <p class="verdict" aria-live="polite"><b>Còn khoảng {nguoiChu(con)} người.</b> {he === 1 ? (nay ? 'Số tài khoản tăng gần gấp ba nên kết quả cũng gần gấp ba, nhưng vẫn chỉ là một nhúm người.' : 'Đúng bằng con số của sách.') : he > 1 ? `Mỗi tỷ lệ chỉ gấp ${num(he, 1)} lần mà kết quả cuối gấp tới ${num(con / (dau / NGUOI_SACH * 3.28125), he < 1.5 ? 1 : 0)} lần.` : 'Chỉ cần mỗi tỷ lệ giảm 10% là kết quả cuối đã giảm hơn một nửa.'} Bạn đừng coi đây là số liệu thật. Điều đáng nhớ là rất ít người có đủ cả bảy điều kiện.</p>
    </div>
  );
}

function NghiViec({ guess, play: luu, keep, ...p }) {
  const play = { doi: 0, nam: 0, van: false, ...luu }, dau = useRef(null);
  const sangVan = () => { keep({ van: true }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <>
      <div class="lead">
        <h2>{play.van ? 'Bao nhiêu thì đủ?' : `Nghỉ việc với ${ty(guess.von)}`}</h2>
        <p>{play.van ? 'Cùng thuật toán, cùng mức chi tiêu, chỉ khác vận may của từng năm.' : 'Cuối mỗi năm, vốn được cộng lãi hoặc trừ lỗ, rồi bạn rút tiền sinh hoạt của cả năm. Khoản này tăng 7% mỗi năm theo giá cả.'}</p>
      </div>
      {play.van ? <VanDoi guess={guess} play={play} keep={keep} dau={dau} {...p} /> : <MotDoi doi={play.doi} nam={play.nam} von={guess.von} keep={keep} sangVan={sangVan} />}
      {p.unlocked && <Pheu play={play} keep={keep} />}
      <p class="fine">Return trung bình 15%, lạm phát 7% và chi tiêu 25 triệu mỗi tháng là giả định của sách (<Page n="216" />). Mức dao động 20%, tức là <Term k="dolechchuan">độ lệch chuẩn</Term> của return từng năm, là giả định của bài. Chưa tính thuế.</p>
    </>
  );
}

function BanCuaBan() {
  const { kq } = useBan();
  const n = [9, 8, 7, 6, 5, 4].find((k) => kq.buoc[k]?.daily?.length >= 200);
  const m = n && kq.buoc[n];
  if (kq.hong) return <p>Thuật toán trên desk của bạn không đạt ở bước {kq.hong}, nên chưa có con số nào để tính chuyện sống bằng nó. Khi nào thuật toán qua hết các bước, bạn hãy mở lại bài này.</p>;
  if (!m) return <p>Khi thuật toán trên desk của bạn đã chạy qua bước 4, bạn hãy mở lại bài này để xem cần bao nhiêu vốn thì nó nuôi nổi mức chi tiêu 25 triệu mỗi tháng.</p>;
  const { lai, dao, can } = tuBan(m.daily);
  return <p>Ở bước {n}, trên giá mô phỏng, thuật toán của bạn có return trung bình {pct(lai, 1)} mỗi năm, dao động {pct(dao, 1)}. {can < 100 ? <>Muốn rút 25 triệu mỗi tháng suốt 20 năm mà chỉ 5 trong 100 trường hợp hết tiền thì bạn cần khoảng <b>{ty(Math.round(can * 10) / 10)}</b>.</> : 'Với kết quả này thì không có số vốn hợp lý nào nuôi nổi bạn suốt 20 năm.'}</p>;
}

const MO = { 2: 'Khoản lãi 300 triệu chỉ đủ cho năm đầu, trước khi giá cả tăng lên.', 3.75: 'Số vốn này đúng bằng kết quả công thức của sách, nhưng công thức coi như năm nào cũng lãi đúng 15%.', 5: 'Phần dự phòng có tác dụng, nhưng chưa đủ.', 7.5: 'Bạn đã chừa đủ chỗ cho những năm lỗ.' };
const CAN_SACH = { 2: 91, 3.75: 40, 5: 19, 7.5: 5 };

export default function Bai55() {
  return (
    <LessonShell id={55}
      intro={
        <div class="prose">
          <p>Bạn đang tính nghỉ việc để sống bằng desk giao dịch của mình. Gia đình bạn tiêu 25 triệu đồng mỗi tháng, tức là 300 triệu mỗi năm, và giá cả tăng 7% mỗi năm.</p>
          <p>Thuật toán đã được <Term k="kiemthu">backtest</Term> kỹ. <Term k="tysuat">Return</Term> trung bình là 15% mỗi năm, nhưng cứ bốn, năm năm lại có một năm lỗ. Bạn không nợ ai, nhưng cũng không còn lương.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Có bao nhiêu tiền thì bạn mới dám nghỉ việc?',
        render: (p) => <PhieuVon {...p} />,
        say: (g) => `${ty(g.von)}, và đoán ${g.can} trong 100 người hết tiền`,
      }}
      sim={(p) => <NghiViec {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Với {ty(g.von)}, khoảng {CAN_SACH[g.von]} trong 100 người hết tiền. {MO[g.von]}</p>
          <p>Sách tính vốn tối thiểu bằng cách lấy chi tiêu cả năm chia cho phần return vượt lạm phát: 0,3 ÷ (15% − 7%) = 3,75 tỷ (<Page n="216" />). Cùng phép tính đó, ở Mỹ cần 700.000 USD (<Page n="217" />). Cả hai đều chỉ là mức sàn. Nếu lỗ ngay vài năm đầu, tiền rút ra sẽ ăn vào phần vốn đáng lẽ sinh lời cho các năm sau.</p>
          <p>Ngoài vốn còn sáu điều kiện: hiểu tài chính, luật, phí và thuế; tự xây được hệ thống; có động lực; có lãi bền; chịu được những tháng kết quả gần như ngẫu nhiên; và vẫn chọn nghề này khi có cơ hội khác (<Page n="215–218" />). Nhiều thuật toán kém dần theo thời gian, nên bạn phải nghiên cứu liên tục (<Page n="217" />).</p>
          <p>Rất ít người có đủ cả bảy, nên sách khuyên kết hợp nhiều người giỏi các mảng khác nhau (<Page n="218" />). Bạn đã có Python, hãy tìm người bù phần còn thiếu.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <BanCuaBan />
          <p>Sách cũng nói nghề này hợp với người đã có lãi đều bằng cách giao dịch truyền thống (<Page n="215" />). Nếu chưa từng giao dịch thì bạn càng nên giữ công việc hiện tại trong lúc học.</p>
          <p class="fine">Sách ghi có 4,93 triệu tài khoản tính tới 11/8/2022. Thật ra đó là con số của cuối tháng 3/2022, xem <a href="#/dinh-chinh">Đính chính</a>.</p>
          <HienNay k="so-tai-khoan" />
          <HienNay k="thue-phai-sinh" />
        </>
      }
    />
  );
}
