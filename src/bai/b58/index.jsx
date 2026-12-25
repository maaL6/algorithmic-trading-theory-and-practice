import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chay, CON, DIEM_SACH, DIEM_THAT, GIU, HAT, HOP_DONG, LUAT, PHI_DIEM, PHI_VONG, PHIEN, TB, uocTinh } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b58.css';

const TEN = { ngay: 'Cùng ngày', mai: 'Sáng hôm sau', ba: 'Sau ba phiên' };
const SAY = { ngay: 'theo họ ngay trong ngày', mai: 'sáng hôm sau mới theo', ba: 'đợi ba phiên liền rồi mới theo', khong: 'không theo' };
const TEN_CON = { 0: 'Không kéo', 0.05: 'Kéo một chút', 0.15: 'Kéo khá mạnh' };
const trieu = (x) => signed(x);
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');

const NHAC = {
  ngay: 'Luật bạn chọn lúc đầu chính là luật cùng ngày này.',
  mai: 'Bạn đã chọn sáng hôm sau mới theo: luật này đặt được lệnh, nhưng phần lãi kia đã nằm lại ở hôm trước.',
  ba: 'Bạn đã chọn đợi ba phiên: ít lệnh hơn nên đỡ tốn phí, nhưng phần lãi kia thì cũng không còn.',
  khong: 'Bạn đã chọn không theo, và ở mức giả định này thì không theo là tốt nhất, vì ít ra cũng không lỗ.',
};

function TheoTay({ guess, play, keep, unlock, unlocked, read }) {
  const p = { luat: LUAT.includes(guess) ? guess : 'mai', da: [], con: 0, thuCon: [0], h: 0.7, that: false, cham: false, ...play };
  const kq = useRef(null);
  const nam = useMemo(() => Object.fromEntries(LUAT.map((l) => [l, chay(HAT, p.con, l)])), [p.con]);
  const roi = p.da.includes(p.luat), duSo = p.da.includes('ngay') && p.da.length > 1, duCon = p.thuCon.length > 1;
  const kia = p.da.includes('mai') ? 'mai' : 'ba', tenKia = kia === 'mai' ? 'sáng hôm sau' : 'đợi ba phiên'; // luật đặt được lệnh mà người học đã chạy
  const cham = (l) => nam[l].duong.map((v, i) => [i, v]);
  const daChay = useTien(p.da.length, 900);
  const chayLuat = () => { keep({ luat: p.luat, da: [...p.da, p.luat] }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const doiCon = (v) => keep({ con: v, thuCon: p.thuCon.includes(v) ? p.thuCon : [...p.thuCon, v] });
  const uoc = (patch) => { keep({ ...patch, cham: true }); unlock(); };
  const diem = p.that ? DIEM_THAT : DIEM_SACH;

  return (
    <>
      <div class="lead">
        <h2>Cho luật chạy thử một năm</h2>
        <p>Mỗi lần vào lệnh, thuật toán giao dịch {HOP_DONG} hợp đồng, trị giá 1 tỷ đồng, và cuối phiên thì đóng hết. Khối ngoại mua ròng thì nó long, bán ròng thì nó short. Ba luật chỉ khác nhau ở chỗ dùng số liệu của ngày nào. Riêng luật “sau ba phiên” phải đợi đủ ba phiên liền cùng chiều rồi sáng hôm sau mới vào lệnh.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Đi theo khối ngoại trong {PHIEN} phiên</h3><span>Dòng tiền và giá đều là mô phỏng</span></div>
        <div class="controls">
          <Segments label="Thuật toán dùng số liệu của ngày nào?" value={p.luat} onChange={(v) => keep({ luat: v })} options={LUAT.map((l) => ({ v: l, ten: TEN[l] }))} />
          <button type="button" class="btn led solid b58-nut" disabled={roi} onClick={chayLuat}>{roi ? 'Luật này đã chạy' : `Chạy ${PHIEN} phiên`}</button>
        </div>
        {p.da.length > 0 && (
          <>
            <figure class="solo">
              <figcaption>Lãi lỗ lũy kế, tính bằng triệu đồng, đã trừ phí và slippage. Vạch vàng là mức hòa vốn.{p.da.includes('ngay') && ' Nét chấm là luật cùng ngày.'}{p.da.some((l) => l !== 'ngay' && l !== p.luat) && ' Đường mảnh màu xám là luật khác mà bạn đã chạy.'}</figcaption>
              <LineChart height={220} den={daChay === 1 ? undefined : daChay * PHIEN} label={p.da.map((l) => `Luật ${TEN[l].toLowerCase()}: cuối năm ${trieu(nam[l].lai)} triệu đồng`).join('. ')}
                series={LUAT.filter((l) => p.da.includes(l)).map((l) => ({ id: l, name: TEN[l].toLowerCase(), tone: l === 'ngay' ? 'dash' : mau(nam[l].lai), ghost: l !== p.luat && l !== 'ngay', points: cham(l) }))}
                tipX={(v) => <em>Phiên {num(v)}</em>}
                x={{ min: 0, max: PHIEN, ticks: [0, 125, 250], fmt: (v) => num(v), label: 'Phiên' }}
                y={{ min: -400, max: 1000, ticks: [-400, 0, 400, 800], fmt: (v) => num(v), tip: (v) => `${trieu(v)} triệu` }} refs={[0]} />
            </figure>
            <NhatKy label="Kết quả các luật đã chạy" cot={['Luật', 'Năm này', '1.000 năm', 'Đặt được lệnh?']}
              dong={LUAT.filter((l) => p.da.includes(l)).map((l) => ({ id: l, tone: l === 'ngay' ? 'mo' : undefined, o: [TEN[l], <span class={l === 'ngay' ? '' : mau(nam[l].lai)}>{trieu(nam[l].lai)}</span>, <span class={l === 'ngay' ? '' : mau(TB[p.con][l][0])}>{trieu(TB[p.con][l][0])}</span>, l === 'ngay' ? 'Không' : 'Được'] }))} />
            <p class="hint">Đơn vị là triệu đồng một năm. Cột “1.000 năm” là trung bình khi chạy lại trên 1.000 năm mô phỏng khác. Mỗi phiên có vào lệnh tốn {num(PHI_VONG)} đồng, vì mỗi hợp đồng mất {num(PHI_DIEM, 2)} điểm: 0,25 điểm phí và thuế do web ước tính, cộng 0,7 điểm <Term k="truotgia">slippage</Term> theo sách (<Page n="112" />).</p>
          </>
        )}
        {roi && !duSo && (
          <div class="verdict b58-kq" ref={kq} tabIndex={-1}>
            {p.luat === 'ngay'
              ? <p><b>Lãi {num(nam.ngay.lai)} triệu, nhưng không ai đặt được những lệnh đó.</b> Thuật toán vào lệnh lúc 9:00 theo con số của cả ngày, mà con số đó tới 15:00 mới có. Đây là <Term k="nhintruoc">look-ahead bias</Term>. Bạn chạy thêm một luật đặt được lệnh để so sánh.</p>
              : <p><b>{nam[p.luat].lai < 0 ? `Cả năm lỗ ${num(-nam[p.luat].lai)} triệu.` : `Cả năm lãi ${num(nam[p.luat].lai)} triệu.`}</b> Thuật toán vào lệnh ở {num(nam[p.luat].vao)} phiên, riêng phí và slippage đã hết {num(nam[p.luat].phi)} triệu. {p.da.includes('ngay') ? '' : 'Giờ bạn chạy luật cùng ngày xem có khác không.'}</p>}
          </div>
        )}
        {duSo && (
          <div class="verdict b58-kq" ref={kq} tabIndex={-1}>
            {p.con === 0 && <p><b>Cùng một dòng tiền, chỉ khác lúc biết con số.</b> Luật cùng ngày lãi {num(nam.ngay.lai)} triệu là nhờ biết trước con số của 15:00. Luật {tenKia} chỉ dùng số đã có nên trung bình lỗ {num(-TB[0][kia][0])} triệu, xấp xỉ {num(nam[kia].phi)} triệu tiền phí và slippage. {NHAC[guess]}</p>}
            {p.con === 0.05 && <p><b>Có kéo giá thật, nhưng vẫn lỗ.</b> Dòng tiền hôm nay kéo giá ngày mai đi một chút, nên luật {tenKia} lỗ ít hơn được {num(TB[0.05][kia][0] - TB[0][kia][0])} triệu. Nhưng phí và slippage cả năm là {num(nam[kia].phi)} triệu, nên trung bình vẫn lỗ {num(-TB[0.05][kia][0])} triệu.</p>}
            {p.con === 0.15 && <p><b>Ở mức này thì đi theo có lãi.</b> Luật {tenKia} trung bình lãi {num(TB[0.15][kia][0])} triệu một năm, và cứ 10 năm thì có khoảng {num(TB[0.15][kia][1] * 10)} năm lãi. {guess === 'khong' ? 'Nếu thị trường thật giống mức này thì không theo là bỏ lỡ một khoản lãi. ' : ''}Nhưng web chưa đo xem thị trường thật nằm ở mức nào.</p>}
            <div class="b58-sau"><Segments label="Giả định: dòng tiền hôm nay còn kéo giá ngày mai không?" value={p.con} onChange={doiCon} options={CON.map((c) => ({ v: c, ten: TEN_CON[c] }))} /></div>
            <p class="hint"><Term k="tuongquan">Tương quan</Term> giữa dòng tiền hôm nay và giá ngày mai đang được đặt ở {num(p.con, 2)}.{!duCon && ' Bạn đổi mức này rồi xem lại bảng.'}</p>
          </div>
        )}
      </div>

      {duSo && duCon && (
        <div class="board b58-sau">
          <div class="board-head"><h3>Con số ước tính 965 tỷ của sách</h3><span>Số liệu ngày 9/9/2022, tr. 228–229</span></div>
          <p class="b58-chu">Khi muốn mua nhiều cổ phiếu mà sợ giá chạy mất, khối ngoại có thể mua hợp đồng tương lai trước để <Term k="phongho">hedge</Term>. Vì vậy, sách dựa vào số hợp đồng họ đang giữ để ước tính họ sắp mua bao nhiêu cổ phiếu. Trong phép tính đó có một con số không ai đếm được, bạn thử kéo nó xem sao.</p>
          <div class="controls"><Slider label="Bao nhiêu phần trăm số hợp đồng là để hedge?" min={0} max={1} step={0.05} value={p.h} fmt={(v) => pct(v)} onInput={(v) => uoc({ h: v })} /></div>
          <div class="stats b58-hai">
            <Stat label="Đang giữ (đếm được)" value={`${num(GIU)} hợp đồng`} note={`mỗi hợp đồng ${num(diem / 10, 1).replace(',0', '')} triệu`} />
            <Stat label="Sắp mua cổ phiếu (đoán)" value={`${num(uocTinh(p.h, diem))} tỷ`} note={`${pct(p.h)} × ${num(GIU)} × ${num(diem)} điểm`} />
          </div>
          <Switch label="Dùng giá thật của phiên đó" note={`Sách tính ở mức ${num(DIEM_SACH)} điểm, còn hôm đó hợp đồng đóng cửa ở ${num(DIEM_THAT)} điểm.`} checked={p.that} onChange={(v) => uoc({ that: v })} />
          {p.cham && (
            <div class="verdict">
              <p>Kéo từ 0% tới 100% thì kết quả chạy từ 0 tới {num(uocTinh(1, diem))} tỷ. Trong phép nhân này chỉ có {num(GIU)} là đếm được. Mức 70% là do sách giả định, còn {num(DIEM_SACH)} điểm là chỗ sách ghi nhầm (<a href="#/dinh-chinh">Đính chính</a>).</p>
              {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
            </div>
          )}
        </div>
      )}
      {!unlocked && <p class="fine">{!duSo ? 'Chạy luật cùng ngày và ít nhất một luật khác để đi tiếp.' : !duCon ? 'Đổi giả định một lần để sang phần cuối.' : 'Kéo thanh ở phần 965 tỷ để mở phần giải thích.'}</p>}
      <p class="fine">Mức kéo giá trong ngày, độ bền của dòng tiền và ba mức giả định đều do web đặt ra để minh họa, chưa đo trên thị trường thật. Năm vẽ trên hình được chọn cho gần với mức trung bình.</p>
    </>
  );
}

const MO_DAU = {
  ngay: 'Luật của bạn lãi nhiều nhất khi backtest, nhưng ngoài đời không đặt được lệnh, vì tới 15:00 mới có con số của cả ngày.',
  mai: 'Luật của bạn đặt được lệnh. Nhưng muốn có lãi thì dòng tiền hôm nay phải kéo được giá ngày mai đủ để trả chi phí.',
  ba: 'Đợi ba phiên thì vào ít lệnh hơn nên đỡ tốn chi phí. Nhưng muốn có lãi thì dòng tiền hôm nay vẫn phải kéo được giá ngày mai.',
  khong: 'Bạn nghi ngờ đúng chỗ. Nhưng “giá đã chạy xong” cũng mới là phỏng đoán: ở mức giả định cao nhất, đi theo lại có lãi.',
};

export default function Lesson58() {
  return (
    <LessonShell id={58}
      intro={
        <div class="prose">
          <p>15:00. Bản tin ghi hôm nay <Term k="khoingoai">khối ngoại</Term> <Term k="muarong">mua ròng</Term> 800 tỷ đồng trên VN30, còn hợp đồng tương lai <Term k="vn30">VN30</Term> tăng 1,1%. Trong nhóm chat, ai cũng bảo “cứ theo Tây mà đánh”.</p>
          <p>Desk của bạn có 1 tỷ đồng. Thuật toán giao dịch hợp đồng tương lai nên <Term k="vithemua">long</Term> trước hay <Term k="vitheban">short</Term> trước đều được. Tối nay bạn phải viết xong luật cho nó.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn viết luật nào cho thuật toán?',
        options: [
          { id: 'ngay', text: 'Ngày nào họ mua ròng thì long, ngày nào họ bán ròng thì short' },
          { id: 'mai', text: 'Hôm nay họ mua ròng thì sáng mai mua, giữ tới cuối phiên' },
          { id: 'ba', text: 'Đợi họ mua ròng ba phiên liền, sáng hôm sau mới mua' },
          { id: 'khong', text: 'Không theo, vì tới lúc có số thì giá đã chạy xong rồi' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <TheoTay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Sách cho rằng khối ngoại có kéo giá: tiền của họ lớn, đi chậm, giữ lâu, lại có người trong nước giao dịch theo (<Page n="226–227" />). Khi họ chuyển từ bán ròng sang mua ròng mạnh, sách nghĩ họ còn mua tiếp nhiều tháng nếu giá không đổi nhiều (<Page n="230" />). Nhưng họ mua tiếp và giá tăng tiếp là hai chuyện khác nhau, mà sách không kèm số liệu. Muốn biết thì phải <Term k="kiemthu">backtest</Term>, và chỉ dùng số của hôm trước.</p>
          <p>Con số 965 tỷ cũng nên đọc như vậy (<Page n="228–229" />). Chỉ có số hợp đồng là đếm được, phần còn lại là giả định, nên hãy ghi nó thành một khoảng.</p>
          <p>Intel Center vẽ theo từng ngày số hợp đồng họ giữ và tiền họ mua bán trên VN30. Nó còn xếp hạng cổ phiếu theo lượng mua ròng chia cho <Term k="roomngoai">room</Term> (<Page n="230" />), để so được công ty lớn với công ty nhỏ. Sách khuyên xem bảng này theo tuần hoặc theo tháng (<Page n="231" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Khối ngoại chiếm tỷ trọng lớn hay nhỏ thì hai câu gần nhau trong sách lại nói ngược nhau (tr. 227, xem <a href="#/dinh-chinh">Đính chính</a>). Bản tiếng Anh nói rõ hơn: tiền của họ đáng kể so với quy mô thị trường, nhưng nhỏ so với khối lượng giao dịch. Bạn xem thêm số liệu gần đây.</p>
          <HienNay k="ty-trong-khoi-ngoai" />
          <HienNay k="phan-loai-ftse" />
        </>
      }
    />
  );
}
