// Hàm nhỏ để mỗi bài kiểm phiếu đoán và ván chơi dở khi đọc lại tiến độ.
export const so = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
export const nguyen = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
export const trong = (x, ds) => ds.includes(x);
export const mang = (x, dung, toiDa = 200) => Array.isArray(x) && x.length <= toiDa && x.every(dung);
// Bản ghi { khóa: giá trị }, ví dụ thẻ đã xếp vào nhóm nào.
export const banGhi = (x, dungKhoa, dungTri) => x !== null && typeof x === 'object' && !Array.isArray(x) && Object.entries(x).every(([k, v]) => dungKhoa(k) && dungTri(v));
// Mọi trường có mặt đều phải qua hàm kiểm của nó; trường lạ thì hỏng.
export const theo = (mau) => (x) => x !== null && typeof x === 'object' && Object.entries(x).every(([k, v]) => k in mau && (v === undefined || mau[k](v)));
