// Bản tiếng Việt giữ thuật ngữ bằng tiếng Anh, bản tiếng Anh không sót chữ Việt, và hai bản dùng chung được một file tiến độ.
// CHIN_CHI=b03,b04 để chỉ kiểm vài bài. Bảng thuật ngữ: docs/THUAT-NGU-ANH.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
const src = new URL('../src/', import.meta.url), chi = process.env.CHIN_CHI?.split(',');
const doc = (f) => readFileSync(new URL(f, src), 'utf8');
// Bỏ ghi chú trong mã. Giữ số dòng để báo đúng chỗ.
const sach = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, '')).replace(/^\s*\/\/.*$/gm, '').replace(/([;,{})\]]) *\/\/ .*$/gm, '$1');
const bai = readdirSync(new URL('bai/', src)).filter((d) => /^(b|boss)\d\d$/.test(d) && (!chi || chi.includes(d)));
const VIET = /[ăâđêôơưàằầèềìòồờùừỳáắấéếíóốớúứýảẳẩẻểỉỏổởủửỷãẵẫẽễĩõỗỡũữỹạặậẹệịọộợụựỵ]/i;
// Tên riêng và chữ Việt cố ý để lại trên bản tiếng Anh.
const boQua = (s) => s.replace(/đội lái/g, '');

const T = (s) => new RegExp(`(?<![\\p{L}])(?:${s})(?![\\p{L}])`, 'iu');
const CAM = [
  ['kiểm thử (?:quá khứ|tương lai|trong mẫu|ngoài mẫu)', 'backtest, forward test'], ['(?:trong|ngoài) mẫu', 'in-sample, out-of-sample'], ['quá khớp|chưa khớp thuật toán|tối ưu quá tay', 'overfitting, underfitting'],
  ['tối ưu hóa', 'optimization, tối ưu'], ['giao dịch trên giấy', 'paper trading'], ['tập huấn luyện|tập hiệu chỉnh', 'training set, validation set'], ['trượt giá', 'slippage'], ['đòn bẩy', 'leverage'],
  ['ký quỹ', 'margin'], ['đường vốn', 'equity curve'], ['mức sụt|sụt giảm sâu nhất|sụt sâu nhất', 'drawdown, max drawdown'], ['hao phí', 'implementation shortfall, chi phí'], ['hồi quy trung vị|hồi quy về trung bình', 'mean reversion'],
  ['quán tính(?: giá)?', 'price momentum'], ['nhìn trước tương lai', 'look-ahead bias'], ['tỷ lệ sharpe|lãi trên rủi ro', 'Sharpe ratio'], ['sổ lệnh', 'order book'], ['phòng hộ', 'hedge'], ['thiên kiến', 'bias'], ['mỏ neo', 'anchoring'],
  ['vòng giao dịch|chi phí hai chiều', 'round trip'], ['chênh lệch mua bán', 'spread'], ['tái cân bằng', 'rebalance'], ['trung lập thị trường', 'market-neutral'], ['tạo lập thị trường', 'market making'], ['lướt sóng', 'scalping'], ['đối chuẩn', 'benchmark'],
  ['truy vết', 'sniffing'], ['giao dịch theo cặp', 'pair trading'], ['chẻ lệnh', 'chia nhỏ lệnh'], ['tác động giá', 'market impact'], ['lệnh (?:giới hạn|thị trường|điều kiện)', 'limit, market, conditional order'], ['bán khống', 'short sell'], ['vị thế (?:mua|bán|ròng)', 'long, short, net position'],
  ['ghi phiếu|phiếu (?:của bạn|đã ghi|đoán)', 'chốt dự đoán, bạn đoán'], ['đọc vì sao', 'xem giải thích'], ['hồ sơ bàn|bàn (?:của bạn|giao dịch|mô phỏng|gãy|mẫu)', 'desk'], ['gãy', 'không đạt, dừng'], ['(?:qua|rớt) cửa|mở két|cửa \\d', 'đạt, bước N, mở phần out-of-sample'],
  ['tắt máy', 'dừng thuật toán'], ['gieo ván|ván \\d|chơi ván', 'lượt, chạy với seed khác'], ['người soạn', 'web'],
].map(([s, nen]) => [T(s), nen]);

const chuViet = (d) => readdirSync(new URL(`bai/${d}/`, src)).filter((f) => /\.jsx?$/.test(f) && !/\.en\.|\.test\./.test(f));
for (const d of bai) {
  test(`${d}: bản tiếng Việt dùng đúng thuật ngữ và giọng văn mới`, () => {
    const loi = [];
    for (const f of chuViet(d)) {
      // Ô giải thích thuật ngữ riêng của bài được phép nhắc tên tiếng Việt.
      const s = sach(doc(`bai/${d}/${f}`)).replace(/ {2}thuatNgu: \{[\s\S]*?\n {2}\},/, (m) => m.replace(/[^\n]/g, ''));
      s.split('\n').forEach((dong, i) => { for (const [re, nen] of CAM) { const m = dong.match(re); if (m) loi.push(`${f}:${i + 1} “${m[0]}”, nên viết: ${nen}`); } });
    }
    assert.ok(!loi.length, `\n${loi.join('\n')}`);
  });
  test(`${d}: bản tiếng Anh đủ file và không sót chữ Việt`, () => {
    const loi = [];
    for (const f of chuViet(d)) {
      const en = f.replace(/\.(jsx?)$/, '.en.$1'), co = existsSync(new URL(`bai/${d}/${en}`, src));
      if (f === 'noi-dung.js' || (f === 'index.jsx' && d.startsWith('b') && !d.startsWith('boss'))) { if (!co) loi.push(`thiếu ${en}`); }
      if (!co) { const i = sach(doc(`bai/${d}/${f}`)).split('\n').findIndex((x) => VIET.test(x)); if (i >= 0) loi.push(`${f}:${i + 1} còn chữ Việt mà chưa có ${en}`); }
    }
    if (!d.startsWith('boss') && !existsSync(new URL(`bai/${d}/thu.en.mjs`, src))) loi.push('thiếu thu.en.mjs');
    for (const f of readdirSync(new URL(`bai/${d}/`, src)).filter((x) => /\.en\.(jsx?|mjs)$/.test(x))) sach(doc(`bai/${d}/${f}`)).split('\n').forEach((x, i) => {
      if (VIET.test(boQua(x))) loi.push(`${f}:${i + 1} có chữ Việt: ${x.trim().slice(0, 80)}`);
      if (!f.endsWith('.mjs') && (/[A-Za-z]\\'[a-z]/.test(x) || /[a-z]'(?:s|t|re|ve|ll|d)\b(?!')/.test(x))) loi.push(`${f}:${i + 1} dùng ’ thay cho ': ${x.trim().slice(0, 80)}`);
    });
    assert.ok(!loi.length, `\n${loi.join('\n')}`);
  });
  test(`${d}: hai bản dùng chung một tiến độ`, async () => {
    const lay = async (f) => (await import(new URL(`bai/${d}/${f}?thang`, src).href)).default;
    const vi = await lay('noi-dung.js'), en = await lay('noi-dung.en.js');
    const cot = (b) => (b.cauHoi ?? b.vong).map((q) => ({ id: q.id, bai: q.bai, o: q.options.map((o) => ({ id: o.id, right: o.right, von: o.von })).sort((x, y) => x.id.localeCompare(y.id)) }));
    assert.deepEqual(cot(en), cot(vi)); assert.equal(en.phut, vi.phut);
    assert.deepEqual(Object.keys(en.thuatNgu ?? {}).sort(), Object.keys(vi.thuatNgu ?? {}).sort());
    assert.deepEqual(en.von && [en.von.dau, en.von.dat], vi.von && [vi.von.dau, vi.von.dat]);
    // Hàm kiểm tiến độ phải giống hệt nhau, tính cả các hằng số đứng trước nó.
    const kiem = (f) => { const s = sach(doc(`bai/${d}/${f}`)); return s.slice(s.indexOf('kiemPhieu:'), s.search(/\n {2}(?:thuatNgu|cauHoi|tom):/)).replace(/\s+/g, ' '); };
    // Bản Anh không được rơi mất thẻ số liệu hiện nay, ô ghi quyết định hay bước chạy của desk.
    if (!d.startsWith('boss')) {
      const manh = (f) => { const s = sach(doc(`bai/${d}/${f}`)), gom = (re) => [...s.matchAll(re)].map((m) => m[1].replace(/\s+/g, '')).sort(); return { hienNay: gom(/<HienNay k=(\{[^}]*\}|"[^"]*")/g), ghi: gom(/<GhiBan k="([^"]+)"/g), chay: gom(/<ChayBuoc n=\{(\d)\}/g), anh: gom(/<(LineChart|Spark|Bars|HeatMap|XepThe|NhatKy|OMa|Slider|Segments|Switch)\b/g) }; };
      assert.deepEqual(manh('index.en.jsx'), manh('index.jsx'));
    }
    if (vi.kiemPhieu) assert.equal(kiem('noi-dung.en.js'), kiem('noi-dung.js'), 'kiemPhieu, kiemVan của hai bản khác nhau');
  });
}

const chung = (dir) => readdirSync(new URL(dir, src), { withFileTypes: true }).filter((x) => x.isFile() && /\.jsx?$/.test(x.name) && !/\.test\./.test(x.name)).map((x) => dir + x.name);
if (!chi) {
  const tep = ['', 'core/', 'data/', 'ban/', 'sim/', 'ui/', 'pages/', 'py/'].flatMap(chung);
  test('phần chung: thuật ngữ và giọng văn mới', () => {
    const loi = [];
    for (const f of tep.filter((x) => !/\.en\./.test(x) && !/data\/(glossary|dinh-chinh)\.js$/.test(x))) sach(doc(f)).split('\n').forEach((dong, i) => { for (const [re, nen] of CAM) { const m = dong.match(re); if (m) loi.push(`${f}:${i + 1} “${m[0]}”, nên viết: ${nen}`); } });
    assert.ok(!loi.length, `\n${loi.join('\n')}`);
  });
  test('dữ liệu chung: bản tiếng Anh cùng khóa với bản tiếng Việt', async () => {
    for (const f of ['glossary', 'hien-nay-1', 'hien-nay-2']) {
      const lay = async (x) => { const m = await import(new URL(`data/${x}.js?thang`, src).href); return m.TERMS ?? m.default; };
      const vi = await lay(f), en = await lay(`${f}.en`);
      assert.deepEqual(Object.keys(en), Object.keys(vi), f);
      if (f !== 'glossary') for (const k of Object.keys(vi)) for (const t of ['so', 'bai', 'url', 'ngayNguon', 'chac']) assert.deepEqual(en[k][t], vi[k][t], `${f}/${k}/${t}`);
    }
  });
}
