import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chayHieu, chuMoHo, coHoi, hangThat, motNam, MUC, O_PHIEU, soi, soiLuat, timHieu, trung } from './mo-phong.js';
import ND from './noi-dung.js';

const EN = !!globalThis.__CHIN_EN__; // luật đọc chữ của mỗi ngôn ngữ có bộ câu thử riêng

const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);
test('b11: hai mốc của sách', () => { assert.equal(trung(24), 0.005); assert.equal(trung(8), 0.1); assert.equal((1000 - 995) / 1000, trung(24)); });
test('b11: mức nào cũng dùng hết 48 tuần', () => { for (const n of MUC) assert.equal(n * (timHieu(n) + 2), 48); });
test('b11: cơ hội và phần hàng thật in trong bài', () => {
  gan(coHoi(24), 0.113, 0.001); gan(coHoi(16), 0.276, 0.001); gan(coHoi(8), 0.57, 0.001); gan(coHoi(1), 0.15, 1e-9);
  gan(hangThat(24), 0.091, 0.001); gan(hangThat(8), 0.69, 0.001); gan(coHoi(8) / coHoi(24), 5, 0.1);
  assert.ok(MUC.every((n) => coHoi(n) <= coHoi(8)));
});
test('b11: chạy nhiều năm thì ra đúng tỷ lệ', () => {
  for (const n of MUC) {
    let co = 0, that = 0, dau = 0;
    for (let s = 1; s <= 4000; s++) { const y = motNam(n, s); if (y.includes('that')) co++; for (const x of y) { if (x === 'that') that++; if (x !== 'truot') dau++; } }
    gan(co / 4000, coHoi(n), 0.025); gan(that / dau, hangThat(n), 0.05);
  }
});
test('b11: bốn cách hiểu ra bốn kết quả', () => {
  assert.deepEqual(chayHieu().map((x) => [x.id, x.lenh, Math.round(x.diem)]), [['mot', 104, 105], ['hai', 35, -148], ['dinh', 50, 286], ['lien', 71, -400]]);
  let khac = 0;
  for (let s = 1001; s <= 2000; s++) { const d = chayHieu(s).map((x) => x.diem > 0); if (new Set(d).size > 1) khac++; }
  assert.equal(khac, 578);
});
test('b11: máy đọc phiếu bắt câu gốc, nhận câu mẫu', () => {
  for (const o of O_PHIEU) { assert.ok(soi(o.id, o.goc).length, `${o.id} gốc phải bị bắt`); assert.deepEqual(soiLuat(o.id, o.mau), [], `${o.id} mẫu phải qua luật`); assert.match(soi(o.id, o.mau)[0], EN ? /sample/ : /câu mẫu/, 'chép nguyên câu mẫu thì không cho qua'); assert.ok(soi(o.id, ' ').length); }
});
const QUA = EN ? {
  vao: ['Buy 1 contract after three up sessions in a row', 'Buy 1 contract when VN30F1M is up 1% from yesterday’s close', 'Buy 1 contract when the price breaks above the high of the last 20 sessions', 'Buy 1 contract when MA5 crosses above MA20',
    'Buy 1 contract when RSI is below 30', 'Buy 1 contract when it closes higher than yesterday', 'Buy 1 VN30F1M contract when the price passes its 20-session high', 'Buy with 25% of capital when the price is down more than 2% from the open', 'Go long 1 contract if the close is at least 1% above the SMA20',
    'When the fast SMA crosses above the slow SMA by 2 points, buy 1 contract'],
  ra: ['Sell at a 6% profit or a 3% loss', 'Get out after 5 sessions', 'Close everything at 14:25', 'Take profit and stop loss both at 8 points', 'Close the position at the end of the day', 'As soon as I am up 8 points or down 5'],
  aiTra: ['Small investors panic and sell because they fear the price will keep falling', 'Funds have to reach their target weights, so they buy at any price', 'People who react slowly to good news, because they only read it in the evening',
    'Retail investors panic and dump their shares below their real value', 'Those who sell at the open are afraid of losing more money'],
  boNeu: ['It loses 10% of capital', '3 losing months in a row', 'After 300 trades it is still losing money', 'Drawdown goes past 15 points', 'It hasn’t made money after 300 trades'],
  duLieu: ['VN30F1M prices from 2018 to 2023', 'VN30F1M 1-minute OHLCV, five years', 'Open, high, low, close and volume for VN30F1M, 3 years'],
} : {
  vao: ['Tăng ba phiên liền thì mua 1 hợp đồng', 'VN30F1M tăng 1% so với giá đóng cửa hôm trước thì mua 1 hợp đồng', 'Khi giá vượt mức cao của 20 phiên trước thì mua 1 hợp đồng', 'MA5 cắt lên MA20 thì mua 1 hợp đồng',
    'RSI dưới 30 thì mua 1 hợp đồng', 'Đóng cửa cao hơn hôm qua thì mua 1 hợp đồng', 'Giá vượt đỉnh 20 phiên thì mua VN30F1M 1 hợp đồng', 'Giảm quá 2% so với giá mở cửa thì mua bằng 25% vốn', 'Giá đóng cửa vượt SMA20 thì long 1 hợp đồng'],
  ra: ['Bán khi lãi 6% hay lỗ 3%', 'Thoát sau 5 phiên', 'Đóng hết lúc 14:25', 'Chốt lời và cắt lỗ đều 8 điểm', 'Take-profit 8 điểm, stop-loss 5 điểm'],
  aiTra: ['Nhà đầu tư nhỏ lẻ hay bán tháo vì sợ giá còn giảm', 'Quỹ phải mua cho đủ tỷ trọng nên trả giá nào cũng mua', 'Người phản ứng chậm với tin tốt vì tối mới đọc báo',
    'Nhà đầu tư nhỏ lẻ hoảng sợ bán tháo, họ bán rẻ hơn giá trị thật', 'Những ai bán ra lúc đó chịu thiệt, họ sợ mất thêm tiền'],
  boNeu: ['Lỗ 10% vốn', 'Lỗ 3 tháng liên tiếp', 'Sau 300 lệnh mà vẫn lỗ', 'Sụt vượt 15 điểm', 'Drawdown vượt 15% vốn'],
  duLieu: ['Giá VN30F1M từ 2018 đến 2023', 'OHLCV 1 phút VN30F1M, năm năm'],
};
const CHAN = EN ? {
  vao: ['Buy 1 contract when the price is higher', 'Buy 1 contract when VN30F1M rises', 'Buy 1 contract when the price breaks above the high', 'Buy 1 contract when VN30F1M rises more than 1%', 'Sell 1 contract when the price is high', 'Buy when it closes above yesterday’s close', 'Buy 1 contract after a strong session'],
  ra: ['Sell VN30F1M at a profit, get out at a loss', 'Sell when I’m up 10 points', 'Sell at 10 points of profit'], aiTra: ['Because this strategy is really great', 'People lose'], boNeu: ['VN30F1M loses more than I can stand', 'It loses too much'], duLieu: ['VN30F1M prices', '3 years of data'],
} : {
  vao: ['Giá tăng hơn thì mua 1 hợp đồng', 'VN30F1M tăng thì mua 1 hợp đồng', 'Giá vượt đỉnh thì mua 1 hợp đồng', 'VN30F1M tăng quá 1% thì mua 1 hợp đồng', 'Giá đang cao thì bán 1 hợp đồng'],
  ra: ['Bán VN30F1M khi lãi, thoát khi lỗ', 'Lãi 10 điểm thì bán'], aiTra: ['Vì chiến lược này rất hay', 'Người ta thua'], boNeu: ['VN30F1M lỗ hơn tôi chịu được', 'Lỗ nhiều quá'], duLieu: ['Giá VN30F1M', 'Dữ liệu 3 năm'],
};
test('b11: máy đọc phiếu cho qua câu đã đo được', () => { for (const [id, ds] of Object.entries(QUA)) for (const c of ds) assert.deepEqual(soi(id, c), [], c); });
test('b11: máy đọc phiếu chặn câu còn mơ hồ, và không coi chữ số trong VN30F1M là một ngưỡng', () => { for (const [id, ds] of Object.entries(CHAN)) for (const c of ds) assert.ok(soi(id, c).length, c); });
test('b11: đổi giả định số tuần để đạt 10% thì mức tốt nhất đổi, thử bừa 24 cái không bao giờ là tốt nhất', () => {
  const p = (w) => (k) => (k <= w ? 0.005 + (0.095 * k) / w : Math.min(0.15, 0.1 + (0.05 * (k - w)) / (14 - w)));
  const tot = (w) => { const c = MUC.map((n) => 1 - (1 - p(w)(timHieu(n))) ** n), m = Math.max(...c); return [MUC[c.indexOf(m)], m / c[0]]; };
  assert.deepEqual([4, 6, 10].map((w) => tot(w)[0]), [8, 6, 3]); for (const w of [2, 4, 6, 10]) assert.ok(tot(w)[1] > 3);
});
test('b11: vài câu người học hay viết', () => {
  if (EN) {
    assert.deepEqual(chuMoHo('Higher than the last 20 sessions, at least 1%'), []); assert.deepEqual(chuMoHo('The price is high.'), ['high']); assert.deepEqual(chuMoHo('buy when it rises strongly'), ['strongly']);
    assert.deepEqual(soi('vao', 'If close > SMA20, buy 1 contract'), []);
    assert.deepEqual(soi('vao', 'If VN30F1M closes above its 20-session average, buy 1 contract.'), []);
    assert.deepEqual(soi('ra', 'Take profit at 8 points, stop loss at 5 points'), []);
    assert.deepEqual(soi('boNeu', 'loses more than 10% of capital'), []);
    assert.deepEqual(soi('duLieu', 'Price and volume for VN30F1M by the minute, three years'), []);
    assert.deepEqual(soi('aiTra', 'Small investors who panic and dump their shares because they fear a bigger drop'), []);
    return;
  }
  assert.deepEqual(chuMoHo('Giá cao hơn 20 phiên, ít nhất 1%'), []); assert.deepEqual(chuMoHo('Giá đang cao.'), ['cao']); assert.deepEqual(chuMoHo('tăng mạnh thì mua'), ['mạnh']);
  assert.deepEqual(soi('vao', 'close > SMA20 thì mua 1 hợp đồng'), []);
  assert.deepEqual(soi('vao', 'Nếu VN30F1M đóng cửa cao hơn trung bình 20 phiên thì mua 1 hợp đồng.'), []);
  assert.deepEqual(soi('ra', 'Chốt lời 8 điểm, cắt lỗ 5 điểm'), []);
  assert.deepEqual(soi('boNeu', 'lỗ quá 10% vốn'), []);
  assert.deepEqual(soi('duLieu', 'Giá và khối lượng VN30F1M theo phút, ba năm'), []);
  assert.deepEqual(soi('aiTra', 'Nhà đầu tư nhỏ lẻ hoảng loạn bán tháo vì sợ giá còn giảm nữa'), []);
});
test('b11: ván chơi do bài ghi ra thì đọc lại được', () => {
  assert.ok(ND.kiemVan({ n: 8, nam: [{ n: 24, s: 1 }], mo: true, hieu: true, doc: true, phieu: { vao: 'x' } })); assert.ok(!ND.kiemVan({ phieu: { la: 'x' } }));
});
test('b11: cảnh giải thích: lịch đủ 48 tuần, số lọt sàng khớp tỷ lệ của mô phỏng', async () => {
  const { CACH, GIAY, khung, LICH, SANG } = await import('./canh.js');
  CACH.forEach((n, h) => { assert.equal(LICH[h].length, 48); assert.equal(LICH[h].filter((w) => w.thu).length, n * 2); assert.equal(LICH[h].at(-1).y, n - 1); });
  assert.deepEqual(SANG.map((s) => [s.tot, s.may, s.dat]), [[1, 10, 11], [20, 9, 29]]);
  for (const s of SANG) { gan(s.tot / s.dat, hangThat(s.n), 0.005); assert.equal(new Set(s.thu).size, s.dat); assert.equal(s.loai.filter((x) => x !== 'truot').length, s.dat); }
  assert.equal(khung(GIAY[0]).tuan, 48); assert.ok(khung(GIAY[0] + GIAY[1]).lo);
});
