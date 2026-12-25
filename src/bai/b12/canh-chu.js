import { num } from '../../core/format.js';
import { NAMS } from './canh.js';

const [a, b] = NAMS.map((n) => Object.fromEntries(n.luat.map((l) => [l.id, num(l.con)])));
export const CHU = [
  'Ba luật nhìn cùng một đường giá. Phiên trước giá cao hơn SMA thì phiên này price momentum mua, còn mean reversion bán, nên hai luật luôn đối nghịch. Grid cũng đi ngược giá, nhưng mua bán từng phần ba vốn.',
  `Năm đi ngang, giá cứ đi xa lại quay về. Momentum cứ chạy theo thì giá quay đầu, nên 100 triệu còn ${a['quan-tinh']}. Mean reversion và grid cược giá quay lại, cuối năm có ${a['hoi-quy']} và ${a.luoi} triệu.`,
  `Năm có xu hướng, giá đi rồi còn đi tiếp. Vẫn ba luật đó mà kết quả đảo ngược: momentum lên ${b['quan-tinh']} triệu, mean reversion còn ${b['hoi-quy']}, grid còn ${b.luoi}. Lãi hay lỗ là do luật có gặp đúng kiểu thị trường không.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: ba luật trên cùng một đường giá', gia: (n) => `Giá, ${n} phiên`, luat: { 'quan-tinh': 'Price momentum', 'hoi-quy': 'Mean reversion', luoi: 'Grid' }, chuGiai: 'trắng long, xám short',
  nam: { ngang: 'Một năm đi ngang', xuhuong: 'Một năm có xu hướng' }, phien: (x) => `phiên ${x}`, trieu: (x) => `${x} triệu`,
};
