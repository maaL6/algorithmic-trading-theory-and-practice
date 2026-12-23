// Bản tiếng Anh: đường dẫn X.js được thay bằng X.en.js nếu file đó có, trừ khi chính X.en.js đang gọi X.js.
import { existsSync } from 'node:fs';
import { extname } from 'node:path';
export function banAnh(file, nguoiGoi) {
  const duoi = extname(file), en = `${file.slice(0, -duoi.length)}.en${duoi}`;
  return !file.endsWith(`.en${duoi}`) && en !== nguoiGoi && existsSync(en) ? en : null;
}
