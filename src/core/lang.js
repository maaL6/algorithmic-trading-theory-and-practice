// Web có hai bản: tiếng Anh (index.html, en.js, mặc định) và tiếng Việt (vi.html, vi.js), dùng chung mã và chung tiến độ.
// - File dùng chung: viết cả hai thứ tiếng cạnh nhau, {EN ? 'English' : 'Tiếng Việt'}. Lúc đóng gói, nhánh thừa bị bỏ.
// - Bài học và dữ liệu dài: có file riêng X.en.jsx / X.en.js nằm cạnh X.jsx / X.js, bản tiếng Anh tự lấy file đó.
//   build.mjs lo việc này khi đóng gói, scripts/en-hook.mjs lo khi chạy bằng node.
export const EN = globalThis.__CHIN_EN__ === true;
