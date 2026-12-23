// Chữ hiện ra trong phần mô phỏng. Bản tiếng Anh ở chu.en.js.
// Bốn mức của bảng tương quan ở tr. 108, từ thấp tới cao. Sách tiếng Anh không có bảng này.
export const XEP_LOAI = ['xấu', 'chấp nhận được', 'tốt', 'tuyệt vời'];

export const MA_THAT = `def vi_the(nhin_lai, nguong, gio_vao, phien):
    dong_xu = random.Random(f"{nhin_lai}/{nguong}/{gio_vao}/{phien}")
    return dong_xu.choice([1, -1])   # 1 là mua, -1 là bán`;
