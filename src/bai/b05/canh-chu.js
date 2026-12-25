import { MAY, SO_GUI } from './mo-phong.js';

const n = MAY.length;
export const CHU = [
  `Lúc bạn ngồi ở desk, thứ gì ${n} phần mềm đưa ra cũng có thể thành lệnh trên sàn. Nhìn từ ngoài vào thì cái nào cũng giống “robot giao dịch”.`,
  `Bạn đi vắng thì mới thấy khác nhau. ${n - SO_GUI} phần mềm dừng lại chờ bạn, còn ${SO_GUI} phần mềm kia đi thẳng tới sàn, không cần có bạn ở đó.`,
  'Vì vậy đừng xếp theo tên hay lời quảng cáo. Hãy hỏi ai quyết định và ai đặt lệnh, rồi bạn sẽ biết phần mềm nào vẫn dùng tiền thật khi bạn vắng mặt.',
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: phần mềm nào vẫn gửi lệnh khi bạn đi vắng', may: 'Phần mềm', ban: 'Bạn', vang: 'đi vắng', san: 'Sàn', dem: (a, b) => `${a} trên ${b} có lệnh tới sàn`,
  nhom: { nn: 'Bạn tự quyết, tự đặt lệnh', dl: 'Bạn dặn trước, phần mềm đặt lệnh', mn: 'Phần mềm chọn lệnh, bạn duyệt', mm: 'Phần mềm tự quyết, tự đặt lệnh' },
};
