import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Rich, Term } from '../../ui/bits.jsx';
import { Segments, Switch } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { chayThu, GIO_DON, GOI, goi, MA_TT, NGAN_SACH, THUAT_TOAN, thua, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b26.css';

const SO = { mot: 'một gói là đủ', ba: 'khoảng ba gói', sau: 'năm hoặc sáu gói', chin: 'cả chín gói' };
const gioChu = (n) => num(n * GIO_DON, Number.isInteger(n * GIO_DON) ? 0 : 1);
const tenGoi = (ds) => ds.map((g) => goi[g].ten.toLowerCase()).join(', ');
const KET = { dung: 'Thuật toán dừng vì thiếu dữ liệu', nham: 'Thuật toán vẫn chạy nhưng mua nhầm', chay: 'Thuật toán chạy đúng luật' };

function MuaDuLieu({ guess, play, keep, unlock, unlocked, read }) {
  const dang = play?.dang ?? 'da', gioHet = play?.gio ?? {}, chayHet = play?.chay ?? {};
  const T = THUAT_TOAN[dang], gio = gioHet[dang] ?? [], da = chayHet[dang];
  const con = NGAN_SACH - tong(gio), kq = da && chayThu(dang, da), du = da ? thua(dang, da) : [];
  const doi = da && [...da].sort().join() !== [...gio].sort().join();
  const xongMa = MA_TT.filter((m) => chayHet[m] && chayThu(m, chayHet[m]).trang === 'chay');
  const ketQua = useRef(null);

  const bat = (g, v) => keep({ gio: { ...gioHet, [dang]: v ? [...gio, g] : gio.filter((x) => x !== g) } });
  const chay = (ds) => {
    const chayMoi = { ...chayHet, [dang]: ds };
    keep({ gio: { ...gioHet, [dang]: ds }, chay: chayMoi, lan: (play?.lan ?? 0) + 1 });
    if (MA_TT.every((m) => chayMoi[m] && chayThu(m, chayMoi[m]).trang === 'chay')) unlock();
    setTimeout(() => ketQua.current?.focus({ preventScroll: true }), 0);
  };
  const sau = MA_TT.find((m) => !xongMa.includes(m) && m !== dang);

  return (
    <>
      <div class="lead">
        <h2>Mua dữ liệu cho ba thuật toán</h2>
        <p>Với mỗi thuật toán, bạn có {NGAN_SACH} điểm để mua dữ liệu. Hãy đọc luật của nó, chọn gói rồi cho chạy thử một ngày. Bạn sẽ thấy từng bước thuật toán kiểm tra cái gì, và dữ liệu đã mua có trả lời được không. Mỗi gói mua về còn tốn khoảng {num(GIO_DON, 1)} giờ làm sạch dữ liệu mỗi tuần.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Chín gói dữ liệu đang bán</h3><span>Dữ liệu mô phỏng, giá gói do web đặt ra</span></div>
        <div class="b26-chon"><Segments label="Mua dữ liệu cho thuật toán" value={dang} onChange={(m) => keep({ dang: m })} options={MA_TT.map((m) => ({ v: m, ten: `${THUAT_TOAN[m].ten}${xongMa.includes(m) ? ' ✓' : ''}` }))} /></div>
        <p class="b26-luat">Luật: <Rich text={T.luat} /></p>
        <div class="b26-goi">
          {GOI.map((g) => {
            const co = gio.includes(g.id), het = !co && g.diem > con;
            return <Switch key={g.id} label={`${g.ten}, ${g.diem} điểm`} note={het ? `Bạn chỉ còn ${con} điểm, không đủ mua gói này. Hãy bỏ bớt gói khác trước.` : g.mau} checked={co} disabled={het} onChange={(v) => bat(g.id, v)} />;
          })}
        </div>
        <div class="controls">
          <p class="b26-tien">Bạn đã mua <b>{gio.length} gói</b>, hết <b>{tong(gio)}/{NGAN_SACH}</b> điểm{gio.length > 0 && `, mỗi tuần mất ${gioChu(gio.length)} giờ làm sạch`}.</p>
          <button type="button" class="btn led solid" disabled={!gio.length || (da && !doi)} onClick={() => chay(gio)}>{da && !doi ? 'Đã chạy với các gói này' : 'Chạy thử một ngày'}</button>
        </div>
        {kq && (
          <div class="b26-kq" ref={ketQua} tabIndex={-1}>
            <h3>{KET[kq.trang]}{doi && ' (kết quả của lần chạy trước)'}</h3>
            <div><NhatKy label={`Từng bước chạy thử của thuật toán ${T.ten}`} cot={['Thuật toán kiểm tra', 'Kết quả']} dong={kq.dong.map((d, i) => ({ id: i, o: [d.h, d.dam ? <b>{d.d}</b> : d.d] }))} /></div>
            <p>{kq.vi}</p>
            {du.length > 0 && <p>Không bước nào dùng tới <b>{tenGoi(du)}</b>. {kq.trang === 'chay' ? 'Bạn mua thừa' : 'Phần này tốn'} {tong(du)} điểm, lại mất thêm {gioChu(du.length)} giờ làm sạch mỗi tuần.</p>}
            {kq.trang === 'chay' && dang === 'da' && <p>Bạn đã đoán {SO[guess]}. Thực ra thuật toán này chỉ cần đúng một gói là chạy được.</p>}
            {kq.trang === 'chay' && dang === 'manh' && da.includes('CT') && <p>Gói cổ tức ở đây không thừa. Hôm nào có mã thưởng cổ phiếu, giá mã đó giảm hẳn dù chẳng ai bán tháo, và nhờ gói này thuật toán không tưởng nhầm là mã đó đang yếu.</p>}
            {kq.trang === 'chay' && !doi && (du.length > 0 || sau) && (
              <div class="actions">
                {sau && <button type="button" class="btn led solid" onClick={() => keep({ dang: sau })}>Mua cho thuật toán {THUAT_TOAN[sau].ten}</button>}
                {du.length > 0 && <button type="button" class="btn led" onClick={() => chay(da.filter((g) => !du.includes(g)))}>Bỏ gói thừa rồi chạy lại</button>}
              </div>
            )}
          </div>
        )}
      </div>
      {xongMa.length === MA_TT.length
        ? <TongKet guess={guess} chay={chayHet} read={read} />
        : !unlocked && <p class="fine">Khi cả ba thuật toán đều chạy đúng luật thì phần giải thích sẽ mở ra. Bạn đã xong {xongMa.length}/{MA_TT.length} thuật toán.</p>}
    </>
  );
}

function TongKet({ guess, chay, read }) {
  const thuaHet = MA_TT.flatMap((m) => thua(m, chay[m])), it = MA_TT.map((m) => THUAT_TOAN[m].can.length);
  return (
    <div class="board b26-tong">
      <div class="board-head"><h3>Mỗi thuật toán cần một bộ dữ liệu khác nhau</h3><span>Bạn đoán: {SO[guess]}</span></div>
      <NhatKy label="Số gói mỗi thuật toán cần và số gói bạn mua" cot={['Thuật toán', 'Cần', 'Bạn mua', 'Thừa']}
        dong={MA_TT.map((m) => ({ id: m, o: [THUAT_TOAN[m].ten, <>{THUAT_TOAN[m].can.length} gói: {tenGoi(THUAT_TOAN[m].can)}</>, `${chay[m].length} gói`, num(thua(m, chay[m]).length)] }))} />
      <p>Ba thuật toán lần lượt cần {it[0]}, {it[1]} và {it[2]} gói. {thuaHet.length ? `Bạn mua thừa ${thuaHet.length} gói, tức là mỗi tuần mất ${gioChu(thuaHet.length)} giờ làm sạch thứ dữ liệu không ai dùng.` : 'Bạn không mua thừa gói nào.'} Không thuật toán nào cần tới dữ liệu vĩ mô, hàng hóa, khối ngoại, thỏa thuận hay nội bộ.</p>
      <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
    </div>
  );
}

const MO_DAU = {
  mot: 'Bạn đoán đúng, Momentum chỉ cần một gói.',
  ba: 'Bạn đoán khoảng ba gói, nhưng Momentum chỉ cần một.',
  sau: 'Bạn đoán năm hoặc sáu gói, nhưng Momentum chỉ cần một.',
  chin: 'Bạn định mua cả chín gói, nhưng Momentum chỉ cần một.',
};

export default function Bai26() {
  return (
    <LessonShell id={26}
      intro={
        <div class="prose">
          <p>Desk của bạn sắp chạy ba <Term k="thuattoan">thuật toán</Term> và phải mua dữ liệu cho chúng. Bên bán có chín gói, và họ mời nhiệt tình nhất là gói “giao dịch nội bộ”: biết sếp công ty đang mua gì thì khỏi cần đoán.</p>
          <p>Thuật toán đầu tiên tên là Momentum. Mỗi phút, nó so giá <Term k="hopdongtuonglai">hợp đồng tương lai</Term> <Term k="vn30">VN30</Term> với giá trung bình của 20 phút vừa qua. Giá cao hơn trung bình thì nó mua, thấp hơn thì bán, và tới 14:25 thì đóng hết <Term k="vithe">vị thế</Term>.</p>
        </div>
      }
      slip={{
        title: 'Trong chín gói, Momentum cần ít nhất mấy gói để chạy được?',
        options: [
          { id: 'mot', text: 'Một gói là đủ' },
          { id: 'ba', text: 'Khoảng ba gói: giá, số liệu vĩ mô và giao dịch của khối ngoại' },
          { id: 'sau', text: 'Năm hoặc sáu gói, vì có rất nhiều thứ tác động tới thị trường' },
          { id: 'chin', text: 'Cả chín gói, vì thiếu gói nào cũng có thể bỏ lỡ tín hiệu' },
        ],
        say: (g) => SO[g],
      }}
      sim={(p) => <MuaDuLieu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Đó là dữ liệu thị trường: mã, giờ khớp, <Term k="khoplenh">giá khớp</Term>, khối lượng và các mức <Term k="giacho">bid, ask</Term>. Bấy nhiêu là đủ cho hầu hết chiến lược <Term k="phantichkythuat">phân tích kỹ thuật</Term> (<Page n="88" />).</p>
          <p>Muốn biết thuật toán cần dữ liệu gì, hãy đọc luật như đọc code và xem mỗi con số lấy từ đâu. Tính P/E thì cần <Term k="baocaotaichinh">báo cáo tài chính</Term> (<Page n="89" />), còn so với thị trường thì cần <Term k="chiso">chỉ số</Term> (<Page n="91" />).</p>
          <p>Thiếu báo cáo tài chính thì thuật toán dừng, bạn biết ngay. Thiếu dữ liệu cổ tức thì nó vẫn chạy, mua nhầm mà không báo lỗi, nên nguy hiểm hơn nhiều.</p>
          <p>Dữ liệu giao dịch nội bộ chỉ nên dùng để tham khảo, vì người nội bộ có nhiều cách né báo cáo (<Page n="88" />). Số liệu <Term k="thoathuan">giao dịch thỏa thuận</Term> cũng có thể khác thực tế (<Page n="89" />). Dữ liệu vĩ mô hợp với dự báo trung hạn, còn giá hàng hóa thì tùy ngành (<Page n="90" />). Cổ tức và <Term k="esop">ESOP</Term> ảnh hưởng tới tâm lý nhà đầu tư về lâu dài (<Page n="89" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Còn thuật toán của bạn thì sao? Cả ba giả thuyết ở bài 12 (price momentum, mean reversion, grid) đều chỉ cần giá, nên desk của bạn chỉ phải mua đúng một gói. Vậy hãy dồn sức làm sạch gói đó, và đây cũng là việc của bài sau.</p>
          <HienNay k="chuyen-san-hnx-hose" />
        </>
      }
    />
  );
}
