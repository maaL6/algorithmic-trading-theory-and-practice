import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { BAN_TIN, CUOI, DIEM, DUONG, gio, HOI, HOP_DONG, KHOP, MUC, mucPt, mucTy, quyDoi, ROI, SAN, THOA_THUAN, TONG } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b59.css';

const DOAN = { dong: 'đóng hợp đồng ngay', dao: 'đóng rồi short luôn', giu: 'giữ nguyên', cho: 'chờ tới 11:30, còn rơi thì đóng' };
const ty = (x, d = 0) => `${signed(x, d)} tỷ`;
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const taiRoi = DUONG[ROI][1], taiCuoi = DUONG[CUOI][1], taiTrua = DUONG[150][1], truocTrua = DUONG[148][1]; // 148 là 11:28
const TRUC_X = { min: 0, max: CUOI, ticks: [0, 60, 120, 180, 240], fmt: gio, label: 'Giờ, đã bỏ giờ nghỉ trưa' };

const LEN_LAI = `tới ${gio(HOI[0])} đường này đã lên lại ${ty(HOI[1], 1)}`;
const NHAC = {
  dong: `Bạn đóng hợp đồng chỉ vì ${num(-taiRoi, 1)} tỷ, vậy mà ${LEN_LAI}.`,
  dao: `Bạn đảo sang short chỉ vì ${num(-taiRoi, 1)} tỷ, vậy mà ${LEN_LAI}.`,
  giu: 'Bạn chọn giữ nguyên, và với con số cỡ này thì đúng là chưa có lý do gì để làm khác.',
  cho: `Bạn chọn chờ tới trưa. Lúc 11:30 đường này ở ${ty(taiTrua, 1)}: so với 10:48 thì không rơi thêm, nhưng so với 11:28 thì vừa rơi ${num(truocTrua - taiTrua, 1)} tỷ. Điều kiện “còn rơi thì đóng” như vậy chưa đủ rõ để thuật toán làm theo. Rồi ${LEN_LAI}.`,
};
const KIEM = ['Bỏ giao dịch thỏa thuận ra', 'So với giá trị giao dịch cả sàn', 'Cộng thêm phần hợp đồng tương lai'];
const LENH = { mua: 'long', ngoai: 'đứng ngoài', ban: 'short' };

function DocSo({ guess, play, keep, unlock, unlocked, read }) {
  const p = { thuoc: false, daThuoc: false, daChay: false, buoc: 0, lenh: null, luc: 0, san: 25000, ...play };
  const kq1 = useRef(null), kq2 = useRef(null);
  const xem = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);
  const xong1 = p.daThuoc && p.daChay, hien = p.lenh ? 3 : p.buoc;
  const ve = DUONG.slice(0, (p.daChay ? CUOI : ROI) + 1);
  const chot = (l) => { keep({ lenh: l, luc: p.buoc }); unlock(); xem(kq2); };
  const phan = KHOP / p.san, coPhieu = quyDoi(KHOP, DIEM);
  const dong = [
    ['Bản tin ghi', <b class={`b59-so ${mau(BAN_TIN)}`}>{ty(BAN_TIN)}</b>, MUC[mucTy(BAN_TIN)]],
    [`Bỏ một giao dịch thỏa thuận ${num(THOA_THUAN)} tỷ`, <b class={`b59-so ${mau(KHOP)}`}>{ty(KHOP)}</b>, MUC[mucTy(KHOP)]],
    [`Chia cho cả sàn, ${num(p.san)} tỷ`, <b class="up">{pct(phan, 1)}</b>, MUC[mucPt(phan)]],
    [`Đổi ra ${num(coPhieu)} hợp đồng, trừ đi ${num(-HOP_DONG)} hợp đồng họ vừa bán`, <b class={mau(TONG)}>{signed(TONG)}</b>, 'Nghiêng về bán'],
  ];

  return (
    <>
      <div class="lead">
        <h2>Cú rơi lúc 10:48 lớn tới mức nào?</h2>
        <p>Đây vẫn là đường bạn vừa xem, chỉ đổi sang tỷ đồng cho dễ đọc. Bạn hãy làm hai việc: xem nó theo thang ngưỡng của sách, rồi cho phiên chạy tiếp tới cuối ngày.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Khối ngoại trên VN30, lũy kế từ 9:00</h3><span>Đọc lại từ Hình 27, tr. 232</span></div>
        <figure>
          <figcaption class="hint">Mua trừ bán, tính bằng tỷ đồng. {p.thuoc ? 'Khung đang mở tới 1.000 tỷ mỗi phía, bằng ngưỡng cao nhất trong bảng của sách.' : 'Khung đang co vừa khít đường vẽ.'} Vạch vàng là mức 0.</figcaption>
          <LineChart height={230} label={`Đường lũy kế tới ${gio(ve.length - 1)}, đang ở ${ty(ve.at(-1)[1], 1)}.`} animateKey={p.thuoc}
            series={[{ id: 'l27', name: 'lũy kế', tone: 'white', points: ve }]} tipX={(v) => <em>{gio(v)}</em>} x={TRUC_X}
            y={p.thuoc ? { min: -1000, max: 1000, ticks: [-1000, -500, 0, 500, 1000], fmt: (v) => num(v), tip: (v) => ty(v, 1) } : { min: -25, max: 12, ticks: [-20, -10, 0, 10], fmt: (v) => num(v), tip: (v) => ty(v, 1) }} refs={[0]} />
        </figure>
        <div class="b59-nut">
          <button type="button" class={p.daThuoc ? 'btn led' : 'btn led solid'} onClick={() => keep({ thuoc: !p.thuoc, daThuoc: true })}>{p.thuoc ? 'Thu khung lại vừa đường vẽ' : 'Xem theo thang của sách'}</button>
          <button type="button" class={p.daChay ? 'btn led' : 'btn led solid'} disabled={p.daChay} onClick={() => { keep({ daChay: true }); xem(kq1); }}>{p.daChay ? 'Đã chạy hết phiên' : 'Chạy tới cuối phiên'}</button>
        </div>
        {p.daChay && (
          <div class="stats">
            <Stat label="Lúc 10:48" value={ty(taiRoi, 1)} tone="down" />
            <Stat label={`Lúc ${gio(HOI[0])}`} value={ty(HOI[1], 1)} tone="up" />
            <Stat label="Cuối phiên" value={ty(taiCuoi, 1)} tone="down" />
            <Stat label="Sách xếp dưới 50 tỷ là" value="chưa rõ dấu hiệu" note="tr. 233, tính ở cuối ngày" />
          </div>
        )}
        {xong1
          ? <div class="verdict b59-kq" ref={kq1} tabIndex={-1}><p><b>Cả phiên, đường này chưa lần nào vượt quá 50 tỷ, dù ở phía mua hay phía bán.</b> {NHAC[guess]} Hình 27 không vẽ giá hợp đồng nên không biết được lệnh nào có lãi. Còn theo bảng ngưỡng của sách thì chưa ai có lý do để vào lệnh.</p></div>
          : <p class="hint" ref={kq1} tabIndex={-1}>{p.daThuoc ? 'Theo thang này thì đường gần như nằm ngang. Giờ bạn cho phiên chạy tiếp.' : p.daChay ? 'Giờ bạn xem nó theo thang của sách.' : 'Theo sách, dưới 50 tỷ là chưa có dấu hiệu rõ, còn phải trên 1.000 tỷ mới là rất mạnh.'}</p>}
      </div>

      {xong1 && (
        <div class="board b59-sau">
          <div class="board-head"><h3>Cuối một phiên khác</h3><span>Mô phỏng, VN30 ở {num(DIEM)} điểm</span></div>
          <p class="b59-chu">Lần này con số lớn thật: bản tin ghi khối ngoại mua ròng {num(BAN_TIN)} tỷ trên VN30. Sáng mai thuật toán nên làm gì? Bạn có thể quyết định ngay, hoặc kiểm tra con số này từng bước một rồi mới quyết định.</p>
          <NhatKy label="Con số khối ngoại sau từng bước kiểm tra" cot={['Bước', 'Con số', 'Ý nghĩa']} dong={dong.slice(0, hien + 1).map((o, i) => ({ id: i, o }))} />
          {!p.lenh && (
            <>
              {p.buoc < 3 && <div class="b59-nut"><button type="button" class="btn led solid" onClick={() => keep({ buoc: p.buoc + 1 })}>{KIEM[p.buoc]}</button></div>}
              <div class="b59-lenh" role="group" aria-label="Quyết định cho sáng mai"><span>{p.buoc < 3 ? 'Hoặc quyết định ngay:' : 'Bạn quyết định:'}</span>{Object.entries(LENH).map(([k, t]) => <button key={k} type="button" class="btn led" onClick={() => chot(k)}>{t[0].toUpperCase() + t.slice(1)}</button>)}</div>
            </>
          )}
          {p.lenh && (
            <div class="verdict b59-kq" ref={kq2} tabIndex={-1}>
              <p><b>Bạn chọn {LENH[p.lenh]} {p.luc === 3 ? 'sau khi kiểm tra đủ ba bước' : p.luc ? `khi mới kiểm tra ${p.luc} trên 3 bước` : 'ngay từ con số của bản tin'}.</b> {
                p.lenh === 'mua' ? `Phần cổ phiếu họ mua ròng chỉ tương đương ${num(coPhieu)} hợp đồng, trong khi bên phái sinh họ bán ròng ${num(-HOP_DONG)} hợp đồng. Cộng lại, họ đang bán ròng ${num(-TONG)} hợp đồng, ngược chiều với lệnh của bạn.`
                  : p.lenh === 'ngoai' ? `Bảng ở tr. 234 cũng kết luận như vậy: khối ngoại mua cổ phiếu mạnh nhưng lũy kế hợp đồng tương lai của họ giảm thì coi là trung tính.${p.luc < 3 ? ' Những bước bạn chưa kiểm tra cho thấy vì sao.' : ''}`
                    : `Cách quy đổi ở tr. 235 ủng hộ bạn: cộng cả hai bên thì họ đang bán ròng ${num(-TONG)} hợp đồng. Bảng ở tr. 234 thận trọng hơn, chỉ coi ngày này là trung tính.${p.luc < 3 ? ' Có điều lúc quyết định bạn chưa thấy phần hợp đồng tương lai, nên lần này bạn trùng chiều với họ là nhờ may.' : ''}`} {p.lenh !== 'mua' ? 'Không cách đọc nào ủng hộ lệnh long.' : 'Bảng ở tr. 234 cũng chỉ coi ngày này là trung tính.'}</p>
              <div class="b59-sau"><Segments label="Giả sử hôm đó cả sàn giao dịch (tỷ đồng)" value={p.san} onChange={(v) => keep({ san: v })} options={SAN.map((v) => ({ v, ten: num(v) }))} /></div>
              <p class="hint">Vẫn là {num(KHOP)} tỷ, nhưng nếu cả sàn giao dịch {num(p.san)} tỷ thì tỷ lệ là {pct(phan, 1)}, và sách xếp vào mức “{MUC[mucPt(phan)].toLowerCase()}”. Sách không ghi đây là phần trăm của cái gì, nên chia cho cả sàn là cách hiểu của web.{phan < 0.008 && ' Chưa tới 0,8% thì cũng chưa đủ mạnh để dùng bảng ở tr. 234.'}</p>
              {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
            </div>
          )}
        </div>
      )}
      {!unlocked && <p class="fine">{xong1 ? 'Khi bạn chọn long, short hoặc đứng ngoài thì phần giải thích sẽ mở.' : 'Bạn bấm cả hai nút thì phiên thứ hai sẽ hiện ra.'}</p>}
      <p class="fine">Số liệu của hình đầu do web đọc lại từ hình in trong sách nên có thể lệch vài trăm triệu. Phiên thứ hai là số giả định, dựng ra để có đủ cả ba thứ cần kiểm tra.</p>
    </>
  );
}

const DAY = 'lúc thấp nhất buổi sáng họ mới bán ròng 12,9 tỷ, còn sách coi dưới 50 tỷ là chưa có dấu hiệu rõ';
const MO_DAU = {
  dong: `Bạn đóng hợp đồng vì cú rơi trông rất dốc. Nhưng ${DAY}`,
  dao: `Bạn đảo sang short vì cú rơi trông rất dốc. Nhưng ${DAY}`,
  giu: `Bạn giữ nguyên, và con số ủng hộ bạn: ${DAY}`,
  cho: `Bạn chờ tới trưa, nhưng chờ thêm cũng không rõ hơn: ${DAY}`,
};

export default function Bai59() {
  return (
    <LessonShell id={59}
      intro={
        <>
          <div class="prose">
            <p>Lúc 10:48 sáng, thuật toán của bạn đang <Term k="vithemua">long</Term> một hợp đồng <Term k="vn30">VN30</Term> từ đầu giờ. Trên màn hình, giá trị mua trừ bán của <Term k="khoingoai">khối ngoại</Term>, <Term k="luyke">lũy kế</Term> từ lúc mở cửa, vừa rơi xuống mức thấp nhất trong ngày. Điện thoại rung lên: “Tây xả hàng rồi!”</p>
          </div>
          <div class="board b59-sau">
            <div class="board-head"><h3>Khối ngoại trên VN30 tới 10:48</h3><span>triệu đồng</span></div>
            <LineChart height={210} label="Đường lũy kế rơi từ hơn 8.000 triệu lúc 10:00 xuống gần −13.000 triệu lúc 10:48."
              series={[{ id: 'mo', name: 'lũy kế', tone: 'white', points: DUONG.slice(0, ROI + 1).map(([m, v]) => [m, v * 1000]) }]} tipX={(v) => <em>{gio(v)}</em>}
              x={{ min: 0, max: 120, ticks: [0, 30, 60, 90, 120], fmt: gio, label: 'Giờ' }}
              y={{ min: -15000, max: 10000, ticks: [-10000, -5000, 0, 5000, 10000], fmt: (v) => num(v), tip: (v) => `${signed(v)} triệu` }} refs={[0]} />
          </div>
        </>
      }
      slip={{
        kieu: 'chon', title: 'Bạn làm gì với hợp đồng đang giữ?',
        options: [
          { id: 'dong', text: 'Đóng ngay, vì họ đang bán mạnh' },
          { id: 'dao', text: 'Đóng rồi short luôn một hợp đồng để đi theo họ' },
          { id: 'giu', text: 'Giữ nguyên, vì con số này chưa đủ lớn để phải làm gì' },
          { id: 'cho', text: 'Chờ tới 11:30, nếu đường này còn rơi thì đóng' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <DocSo {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} (<Page n="233" />). Khung hình tự co theo đường vẽ nên cú rơi nhỏ trông cũng dốc.</p>
          <p>Ngưỡng bằng tiền cũ đi khi quy mô thị trường thay đổi, nên sách có thêm bảng phần trăm, nhưng không ghi phần trăm của cái gì. Chia hai bảng cho nhau thì dòng nào cũng ra 25.000 tỷ, và web hiểu đó là giá trị giao dịch cả sàn một phiên.</p>
          <p><Term k="thoathuan">Giao dịch thỏa thuận</Term> phải bỏ ra vì hai bên tự hẹn giá, nhiều khi chỉ để chuyển tài sản. Hợp đồng tương lai phải cộng vào vì khối ngoại thường giao dịch hợp đồng trước rồi mới mua bán cổ phiếu (<Page n="234" />). Với VN30 ở 1.000 điểm, 200 tỷ tương đương 2.000 hợp đồng (<Page n="235" />).</p>
          <p>Con số lũy kế có báo trước được giá không? Tr. 232 viết là có thể rất quan trọng trong ngắn hạn, tr. 89 viết là thường không có giá trị (<a href="#/dinh-chinh">Đính chính</a>). Bạn phải tự <Term k="kiemthu">backtest</Term> mới biết.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Nếu desk của bạn muốn thử tín hiệu này, hãy đặt ngưỡng bằng phần trăm. Với giá trị giao dịch ở bên dưới, 0,8% cả sàn chỉ khoảng 120 tỷ, trong khi bảng của sách ghi 200 tỷ.</p>
          <HienNay k="thanh-khoan-hose" />
        </>
      }
    />
  );
}
