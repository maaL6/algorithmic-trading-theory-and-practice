// Bảng "phần nào của sách còn dùng được", dùng chung cho bài 60 và 62. dong: [{ ten, con, y }]
import './b60.css';

export function ConDung({ dong }) {
  return (
    <div>
      <p><b>Phần nào của sách còn dùng được</b></p>
      <ul class="b60-con">{dong.map((d) => <li key={d.ten}><b>{d.con ? 'Còn dùng' : 'Đã đổi'}</b><span>{d.ten}<small>{d.y}</small></span></li>)}</ul>
    </div>
  );
}
