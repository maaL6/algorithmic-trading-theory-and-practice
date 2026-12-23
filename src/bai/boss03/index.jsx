import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { dateVi, num, signed } from '../../core/format.js';
import { BA, GIO, GOI, NGUON, XOA, doi } from './du-lieu.js';

const co = (x) => (x ? 'có' : 'không');
const gia = (x) => (x === null ? 'không có' : num(x, 1));
const VIEC = ['khớp mua 3 hợp đồng', 'bị treo', 'bật lại, ghi là đang giữ 0 hợp đồng', 'đang long 3 hợp đồng', 'có tín hiệu mua 3 hợp đồng'];
const TEN_NGUON = [['Đang dùng', 'tháng trước mất kết nối 3 lần'], ['Nguồn nhanh', 'thay cho nguồn đang dùng'], ['Nguồn thứ hai', 'chạy song song']];

function Bang({ ten, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>Mô phỏng</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss03() {
  return (
    <BossShell so={3} bang={(v) => ({
      'x03-goi-du-lieu': <Bang ten="Bốn gói dữ liệu" cot={['Gói', 'Giá cổ phiếu', 'Báo cáo tài chính', 'Khối ngoại', 'Triệu đồng']} dong={GOI.map((g) => ({ id: g.id, o: [`G${g.id}`, g.giay ? 'từng giây' : 'cuối ngày', co(g.bc), co(g.kn), num(g.gia)] }))} />,
      'x03-loc-bay-phan-tram': <Bang ten="Ba ngày bộ lọc vừa xóa" cot={['Ngày', 'Giá hôm trước', 'Giá hôm đó', 'Thay đổi']} dong={XOA.map((d) => ({ id: d[0], o: [dateVi(d[0]), num(d[1]), num(d[2], d[2] < 100 ? 1 : 0), `${signed(doi(d), 1)}%`] }))} />,
      'x03-hai-ban-sao': <Bang ten="Ba nguồn giá theo từng phút" cot={['Phút', 'Nguồn A', 'Nguồn B', 'Nguồn C']} dong={BA.map(([p, ...g]) => ({ id: p, o: [p, ...g.map(gia)] }))} />,
      'x03-khoi-dong-lai': <Bang ten="Hệ thống và tài khoản sáng nay" cot={['Giờ', 'Ở đâu', 'Nội dung']} dong={GIO.map(([g, o], i) => ({ id: g, o: [g, o === 'tk' ? 'Tài khoản' : 'Hệ thống', VIEC[i]] }))} />,
      'x03-tieu-ba-trieu': <Bang ten="Các nguồn giá để chọn" cot={['Nguồn', 'Latency', 'Ghi chú', 'Triệu đồng']} dong={NGUON.map((n, i) => ({ id: i, o: [TEN_NGUON[i][0], `${num(n.tre, n.le)} giây`, TEN_NGUON[i][1], n.gia ? num(n.gia) : 'đã trả'] }))} />,
    })[v.id] ?? null} />
  );
}
