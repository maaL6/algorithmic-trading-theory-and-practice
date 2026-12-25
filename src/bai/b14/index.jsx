import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { FPT, NGAY, NGAY_HIEN } from './gia-fpt.js';
import { BieuDoNen } from './nen.jsx';
import { choiTay, CUOI, da, DUNG, luat, MUOI_NAM, NGUONG, NS, PHI, phongThu, SO_LAN, THEO, VE } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const TRUC = { y: { min: 72000, max: 97000, ticks: [75000, 80000, 85000, 90000, 95000] }, vach: [{ t: 3, ten: '1/3' }, { t: 26, ten: '1/4' }, { t: 46, ten: '4/5' }] };
const dauLenh = (lenh) => lenh.flatMap((l) => [{ t: l.t0, v: l.mua, mua: true }, ...(l.treo ? [] : [{ t: l.t1, v: l.ban, mua: false }])]);
const NenFPT = (p) => <BieuDoNen nen={FPT} ngay={NGAY} {...TRUC} label={`Biểu đồ nến FPT tới phiên ${NGAY_HIEN[p.den ?? CUOI]}, đóng cửa ở ${num(FPT[p.den ?? CUOI][3])} đồng`} {...p} />;
const PHIEU = { mua: 'mua ngay phiên sau', khong: 'đứng ngoài', cho: 'chờ giá về 76.000 rồi mới mua' };

// Phần 1: tự tay mua bán, mở từng phiên một.
function ChoiTay({ guess, play, keep }) {
  const den = play.den ?? DUNG, moc = play.moc ?? [], k = choiTay(moc, den), het = den === CUOI;
  const cuoi = k.lenh[k.lenh.length - 1], choVe = k.giu && den + 1 - cuoi.t0 < VE;
  const [lan, setLan] = useState(0), denVe = Math.round(useTron(den, lan, 900)); // mở nhiều phiên một lúc thì nến hiện dần
  const di = (n) => { if (n > 1) setLan(lan + 1); keep({ den: Math.min(CUOI, den + n) }); };
  const khop = () => keep({ moc: [...moc, den + 1], den: den + 1 });
  const treo = k.giu ? cuoi.ban / cuoi.mua - 1 : 0;
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 1: bạn tự mua bán</h3><span>FPT, {NGAY_HIEN[den]}/2022, còn {CUOI - den} phiên</span></div>
      <p class="lead-in">Biểu đồ ở đầu bài dừng ở phiên 28/3, và bạn đã chọn {PHIEU[guess]}. Bây giờ bạn mở từng phiên một và tự mua bán. Lệnh khớp ở giá mở cửa của phiên sau. Cổ phiếu mua xong phải tới chiều phiên thứ hai mới về tài khoản, mà ở đây bạn chỉ bán được lúc mở cửa, nên sớm nhất là sáng phiên thứ ba mới bán được. Mỗi <Term k="vonggiaodich">round trip</Term> mất {pct(PHI, 2)} thuế và phí.</p>
      <NenFPT den={denVe} dau={dauLenh(k.lenh).filter((d) => d.t <= denVe)} che="chưa mở" />
      <div class="stats">
        <Stat label="100 triệu của bạn" value={`${num(100 * (1 + k.ret), 1)} triệu`} tone={mau(k.ret)} note={k.giu ? 'tính cả cổ phiếu đang giữ' : 'đang giữ tiền mặt'} />
        <Stat label="Đang giữ" value={k.giu ? 'FPT' : 'Tiền'} note={k.giu ? `mua ở ${num(cuoi.mua)}` : moc.length ? `đã xong ${moc.length / 2} round trip` : 'chưa mua lần nào'} />
        <Stat label="Lãi lỗ so với giá mua" value={k.giu ? signedPct(treo, 1) : 'chưa có'} tone={k.giu ? mau(treo) : ''} note="chưa trừ phí" />
        <Stat label="Momentum 10 phiên" value={signedPct(da(den, 10), 1)} tone={mau(da(den, 10))} note="so với mức đóng cửa của 10 phiên trước" />
      </div>
      {!het ? (
        <div class="controls">
          <div class="btn-row">
            <button type="button" class="btn led solid" disabled={choVe || den + 1 >= CUOI} onClick={khop}>{k.giu ? 'Bán đầu phiên sau' : 'Mua đầu phiên sau'}</button>
            <button type="button" class="btn led" onClick={() => di(1)}>Mở 1 phiên</button>
            <button type="button" class="btn led" onClick={() => di(5)}>Mở 5 phiên</button>
          </div>
          {choVe && <p class="hint">Cổ phiếu chưa về tài khoản. Bạn mở thêm {VE - (den + 1 - cuoi.t0)} phiên nữa thì mới bán được.</p>}
        </div>
      ) : (
        <div class="verdict b14-loi">
          <p><b>{moc.length ? `Bạn ${k.ret >= 0 ? 'lãi' : 'lỗ'} ${pct(Math.abs(k.ret), 1)} sau phí.` : 'Bạn đứng ngoài từ đầu tới cuối nên không lãi cũng không lỗ.'}</b> Từ 28/3, giá lên tiếp và đóng cửa ở 93.840 vào ngày 14/4, rồi mất sạch phần vừa tăng, xuống còn 75.870 vào ngày 16/5. Như vậy ai nghĩ giá còn lên tiếp thì đúng trong mười hai phiên, còn ai sợ mua trúng đỉnh thì đúng ở đoạn sau đó.</p>
          <p>Nếu mua đầu phiên 29/3 rồi giữ tới cuối thì kết quả là {signedPct(choiTay([23], CUOI).ret, 1)}. Cái khó nằm ở lúc bán, mà khi chọn ở đầu bài thì bạn cũng chưa định trước bao giờ sẽ bán. Sang phần 2, một luật viết sẵn sẽ quyết định cả lúc mua lẫn lúc bán.</p>
        </div>
      )}
    </section>
  );
}

// Phần 2: giao cho thuật toán, rồi đổi một con số.
const DEP_NHAT = Math.max(...NS.flatMap((n) => NGUONG.map((g) => luat(n, g).ret)));
const DOAN2 = [{ v: 'nhu-cu', ten: 'Gần như cũ' }, { v: 'hon', ten: 'Lãi hơn' }, { v: 'lo', ten: 'Thành lỗ' }];
function MayChay({ play, keep }) {
  const [n, setN] = useState(play.n ?? 10), [ng, setNg] = useState(play.nguong ?? 0.05), [d, setD] = useState();
  const doan = play.doan, k = luat(doan ? n : 10, doan ? ng : 0.05), cu = luat(10, 0.05).ret, moi = luat(20, 0.05).ret;
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 2: giao cho thuật toán</h3><span>Vẫn 62 phiên FPT đó</span></div>
      <p class="lead-in">Luật như sau: khi giá cao hơn giá của N phiên trước quá một ngưỡng thì mua, còn khi giá xuống thấp hơn giá của N phiên trước thì bán. Với N = 10 và ngưỡng 5%, thuật toán mua ngày 29/3, bán ngày 22/4 và lãi {pct(cu, 1)} sau phí.</p>
      {!doan ? (
        <>
          <NenFPT dau={dauLenh(k.lenh)} />
          <Segments label="Nếu chỉ đổi N từ 10 thành 20 thì kết quả sẽ thế nào?" value={d} options={DOAN2} onChange={setD} />
          <div class="actions"><button type="button" class="btn led solid" disabled={!d} onClick={() => { keep({ doan: d, n: 20 }); setN(20); }}>Đổi N thành 20</button></div>
        </>
      ) : (
        <>
          <div class="b14-hai">
            <Segments label="N, số phiên nhìn lại" value={n} options={NS} onChange={(v) => { setN(v); keep({ n: v }); }} />
            <Segments label="Ngưỡng để mua" value={ng} options={NGUONG.map((v) => ({ v, ten: pct(v) }))} onChange={(v) => { setNg(v); keep({ nguong: v }); }} />
          </div>
          <NenFPT dau={dauLenh(k.lenh)} />
          <p>N = {n}, ngưỡng {pct(ng)}: {k.lenh.length} round trip, <b class={mau(k.ret)}>{signedPct(k.ret, 1)}</b> sau phí.{' '}
            {k.lenh.map((l) => `Mua ngày ${NGAY_HIEN[l.t0]} ở ${num(l.mua)}, ${l.treo ? 'tới cuối vẫn còn giữ' : `bán ngày ${NGAY_HIEN[l.t1]} ở ${num(l.ban)}`}.`).join(' ')}</p>
          <div class="verdict">
            <p><b>N = 20 thì {moi < 0 ? 'lỗ' : 'lãi'} {pct(Math.abs(moi), 1)}. {doan === 'lo' ? 'Bạn đoán trúng.' : `Bạn đoán ${doan === 'hon' ? 'lãi hơn' : 'gần như cũ'}.`}</b> Vẫn ý tưởng đó, vẫn cổ phiếu đó, chỉ đổi một con số mà lãi thành lỗ. Dưới đây là kết quả của cả 12 cặp:</p>
          </div>
          <table class="quote b14-o">
            <thead><tr><th scope="col">N</th>{NGUONG.map((g) => <th key={g} scope="col" class={g === ng ? 'dang' : ''}>ngưỡng {pct(g)}</th>)}</tr></thead>
            <tbody>{NS.map((x) => <tr key={x}><th scope="row" class={x === n ? 'dang' : ''}>{x} phiên</th>{NGUONG.map((g) => { const r = luat(x, g).ret; return <td key={g} class={`${mau(r)} ${x === n && g === ng ? 'dang' : ''}`}>{signedPct(r, 1)}</td>; })}</tr>)}</tbody>
          </table>
          <p class="hint">Mỗi cặp chỉ có từ 1 tới 3 round trip, quá ít để kết luận điều gì. Nếu bạn chọn cặp {signedPct(DEP_NHAT, 1)} vì nó đẹp nhất thì thật ra bạn chỉ chọn được con số vừa khít với đoạn giá này, dân trong nghề gọi là <Term k="quakhop">overfitting</Term>. Bài 34 và 35 sẽ quay lại chuyện đó.</p>
        </>
      )}
    </section>
  );
}

// Phần 3: thị trường tự dựng, chỉnh được mức momentum.
const chuTheo = (v) => (v === 0 ? '0%' : `${signed(v, 2)}%`);
function PhongThu({ play, keep, unlock, read }) {
  const [v, setV] = useState(play.theo ?? 0), r = phongThu(v), thay = play.thay;
  const cuoi = r.von[MUOI_NAM], points = useMemo(() => r.von.filter((_, i) => i % 25 === 0).map((x, i) => [i / 10, x * 100]), [v]);
  const thu = (x) => { const k = Math.round(x * 100) / 100; setV(k); };
  const tha = (x) => { const k = Math.round(x * 100) / 100, co = phongThu(k).tb > 0; keep({ theo: k, ...(co ? { thay: true } : {}) }); if (co) unlock(); };
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 3: tự dựng một thị trường</h3><span>Giá mô phỏng, 10 năm, {SO_LAN} lần chạy</span></div>
      <p class="lead-in">Một biểu đồ đẹp thì chưa chứng minh được gì, nên bây giờ ta tự dựng một thị trường và tự chỉnh xem nó có momentum hay không. Thanh bên dưới trả lời câu hỏi: nếu hôm nay giá tăng 1% thì ngày mai trung bình giá tăng thêm bao nhiêu? Luật vẫn nhìn lại 10 phiên, chỉ bỏ phần ngưỡng cho đơn giản. <b>Hãy kéo tới chỗ luật bắt đầu có lãi.</b></p>
      <div class="controls"><Slider label="Hôm nay tăng 1% thì mai tăng thêm" min={THEO[0]} max={THEO[THEO.length - 1]} step={0.05} value={v} onInput={thu} onChange={tha} fmt={chuTheo} /></div>
      <div class="stats">
        <Stat label="Lãi lỗ mỗi năm" value={signedPct(r.tb, 1)} tone={mau(r.tb)} note={`trung bình ${SO_LAN} lần chạy`} />
        <Stat label="Số lần chạy có lãi" value={`${r.lai}/${SO_LAN}`} />
        <Stat label="Số round trip" value={`${num(r.vong)} mỗi năm`} />
        <Stat label="Riêng thuế và phí" value={`−${pct(r.vong * PHI, 1)}`} tone="down" note="mỗi năm" />
      </div>
      <figure class="solo">
        <figcaption>Vốn của lần chạy gần với mức trung bình nhất, bắt đầu từ 100. Vạch vàng là vốn ban đầu.</figcaption>
        <LineChart height={220} label={`Vốn sau 10 năm còn ${num(cuoi * 100)} trên 100`} series={[{ id: 'v', name: 'vốn', tone: cuoi > 1 ? 'up' : 'down', points }]} tipX={(x) => <em>Năm thứ {num(x, 1)}</em>}
          x={{ min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10], fmt: num, label: 'Năm' }} y={{ min: 10, max: 210, log: true, ticks: [12, 25, 50, 100, 200], fmt: num, tip: num }} refs={[100]} />
      </figure>
      {thay ? (
        <div class="verdict">
          <p><b>Phải tới khoảng 0,15% thì luật mới có lãi.</b> Ở mức 0%, giá hôm nay không ảnh hưởng gì tới ngày mai, và luật mất {pct(Math.abs(phongThu(0).tb), 1)} mỗi năm, phần lớn là thuế và phí. Còn ở phía âm, giá hay quay đầu nên luật lỗ nặng nhất.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
        </div>
      ) : <p class="hint">Kéo rồi thả tay ra để ghi lại mức bạn vừa thử.</p>}
      <TableView title="Xem kết quả ở từng mức" head={['Mai tăng thêm', 'Lãi lỗ mỗi năm', 'Lần chạy có lãi']} rows={(thay ? THEO : [v]).map((x) => [chuTheo(x), signedPct(phongThu(x).tb, 1), `${phongThu(x).lai}/${SO_LAN}`])} />
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const ca1 = play.den === CUOI;
  return (
    <div class="b14-ca">
      <ChoiTay guess={guess} play={play} keep={keep} />
      {ca1 ? <MayChay play={play} keep={keep} /> : <p class="fine">Khi mở hết biểu đồ, bạn sẽ sang phần 2.</p>}
      {ca1 && play.doan && <PhongThu play={play} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">Giá FPT được đọc lại từ Hình 04 của sách (<Page n="47" />) nên có thể lệch chừng 100 đồng. Đây là <Term k="giadieuchinh">giá điều chỉnh</Term>, thấp hơn giá trên bảng điện lúc đó. Các lệnh đều là mô phỏng, và riêng phần 3 cho mua bán ngay cuối phiên. Đây không phải lời khuyên mua bán FPT.</p>
    </div>
  );
}

export default function Bai14() {
  return (
    <LessonShell id={14}
      intro={
        <div class="prose">
          <p>Ngày 28/3/2022, bạn có 100 triệu đồng tiền mặt và đang theo dõi cổ phiếu FPT. Suốt một tháng nay, giá quanh quẩn ở mức 76.000 đồng. Hôm nay giá đóng cửa ở 79.680 đồng, cao hơn 6,4% so với mười phiên trước. Dưới đây là <Term k="nen">biểu đồ nến</Term> tới hết hôm nay, mỗi cây nến là một phiên.</p>
          <div class="board b14-dau-bai"><NenFPT den={DUNG} che="chưa mở" cao={220} /></div>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Phiên sau bạn làm gì?',
        options: [
          { id: 'mua', text: 'Mua ngay, vì đà tăng vừa bắt đầu' },
          { id: 'khong', text: 'Đứng ngoài, vì tăng thế này rồi thì mua dễ trúng đỉnh' },
          { id: 'cho', text: 'Chờ giá lùi về 76.000 rồi mới mua' },
        ],
        say: (g) => PHIEU[g],
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'mua' && 'Bạn mua theo đà tăng, và giá lên thêm 18% trong mười hai phiên. '}
            {g === 'khong' && 'Bạn sợ mua trúng đỉnh nên bỏ lỡ đoạn tăng 18% trong mười hai phiên sau đó. '}
            {g === 'cho' && 'Giá có về 76.000 thật, nhưng phải tới ngày 10/5, sau khi đã có phiên đóng cửa ở 93.840. '}
            <Term k="quantinh">Price momentum</Term> là mua thứ đang tăng để bán khi nó tăng hơn nữa, tức là mua cao để bán cao hơn (<Page n="45" />).
          </p>
          <p>Giá lên khi lực mua lớn hơn lực bán (<Page n="44" />). Vì sao đang lên lại còn lên tiếp? Sách nêu hai lý do (<Page n="45" />). Thứ nhất, nhà đầu tư thường phản ứng quá mức với tin tức. Thứ hai, tin không tới mọi người cùng lúc: người biết sớm mua trước, người biết muộn mua sau, nên lực mua kéo dài.</p>
          <p>Nhưng không gì bảo đảm đà tăng sẽ kéo dài, vì một tin xấu có thể dập tắt nó ngay lúc vừa bắt đầu (<Page n="46" />). Phần 3 còn cho thấy một điều sách không nhắc tới: momentum có thật mà quá yếu thì lãi vẫn không đủ trả phí.</p>
          <p>Sách ví giá với một đồng xu được tung lên (<Page n="44" />). Hình ảnh đó khá hợp, chỉ có điều đồng xu chậm dần ngay từ lúc rời tay, chứ không tăng tốc trong vài giây đầu như sách viết (<a href="#/dinh-chinh">đính chính</a>).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Nếu desk chọn price momentum thì N và ngưỡng mua ở phần 2 chính là hai <Term k="thamso">tham số</Term> bạn sẽ chỉnh ở bài 34. Tới lúc đó, bạn hãy nhớ lại bảng 12 ô vừa rồi.</p>
          <HienNay k="ban-khong" gon />
          <HienNay k="tong-phi-co-phieu-mot-vong" />
        </>
      }
    />
  );
}
