import { mang, so, theo, trong } from '../kiem.js';
import { CON, LUAT } from './mo-phong.js';

const bat = (x) => typeof x === 'boolean';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 7,
  kiemPhieu: (g) => trong(g, ['ngay', 'mai', 'ba', 'khong']),
  // luat: luật đang xem; da: các luật đã chạy; con, thuCon: giả định đang xem và các giả định đã thử; h, that, cham: phần ước tính 965 tỷ.
  kiemVan: theo({ luat: (x) => trong(x, LUAT), da: (x) => mang(x, (y) => trong(y, LUAT), 3), con: (x) => trong(x, CON), thuCon: (x) => mang(x, (y) => trong(y, CON), 3), h: (x) => so(x, 0, 1), that: bat, cham: bat }),
  tom: {
    y: 'Số liệu khối ngoại của cả ngày tới cuối phiên mới có, nên một luật vào lệnh từ sáng theo con số đó là bị look-ahead bias. Đi theo từ hôm sau chỉ có lãi nếu dòng tiền hôm nay còn kéo được giá ngày mai đủ để trả chi phí.',
    choi: 'Chạy ba luật đi theo khối ngoại trong một năm mô phỏng, đổi thử giả định, rồi kéo con số mà sách phải đoán trong một phép ước tính.',
  },
  cauHoi: [
    {
      id: 'b58-so-voi-room',
      text: 'Trong một tuần, khối ngoại [[muarong|mua ròng]] 2 triệu cổ phiếu X và 800 nghìn cổ phiếu Y. Công ty X có 1 tỷ cổ phiếu, công ty Y có 20 triệu, và [[roomngoai|room ngoại]] của cả hai đều là 49%. Nếu tính theo room thì họ đang mua mã nào mạnh hơn?',
      options: [
        { id: 'y', right: true, text: 'Y, vì họ vừa dùng thêm khoảng 8% room của mã này', why: '800 nghìn ÷ (49% × 20 triệu) = 8,2%, còn với X thì 2 triệu ÷ (49% × 1 tỷ) = 0,4%. Phải chia cho room thì mới so được công ty lớn với công ty nhỏ.' },
        { id: 'x', text: 'X, vì 2 triệu cổ phiếu nhiều hơn hẳn 800 nghìn', why: 'X có số cổ phiếu nhiều gấp 50 lần Y, nên 2 triệu cổ phiếu mới chỉ là 0,4% room của X.' },
        { id: 'bang', text: 'Như nhau, vì room của hai mã đều là 49%', why: 'Tính theo phần trăm thì room bằng nhau. Nhưng tính ra số cổ phiếu thì khối ngoại được giữ tới 490 triệu cổ phiếu X, còn Y chỉ được 9,8 triệu.' },
        { id: 'so-huu', text: 'Y, vì họ vừa nắm thêm khoảng 8% của cả công ty', why: 'Bạn chọn đúng mã nhưng hiểu sai con số. 8,2% là phần room vừa dùng thêm. Tính trên cả công ty thì 800 nghìn ÷ 20 triệu chỉ là 4%.' },
      ],
    },
    {
      id: 'b58-bot-ban',
      text: 'Hôm qua [[vitherong|net position]] của khối ngoại là −8.000 hợp đồng VN30, dấu trừ nghĩa là họ đang nghiêng về [[vitheban|short]]. Hôm nay họ mua ròng 3.000 hợp đồng. Bạn hiểu chuyện này thế nào?',
      options: [
        { id: 'con-ban', right: true, text: 'Họ vẫn nghiêng về short, chỉ giảm bớt còn −5.000', why: '−8.000 + 3.000 = −5.000. Lượng mua hôm nay có thể chỉ là đóng bớt các vị thế short cũ. Muốn biết họ đang nghiêng về phía nào thì phải xem số lũy kế.' },
        { id: 'len', text: 'Họ đang đặt cược 3.000 hợp đồng vào việc giá sẽ lên', why: 'Nếu chỉ nhìn lượng mua trong ngày thì dễ nghĩ như vậy. Nhưng cộng với phần đang giữ thì họ vẫn có lãi khi giá xuống.' },
        { id: 'dao', text: 'Họ vừa đổi chiều, nên từ mai thuật toán nên long', why: 'Khi nào số lũy kế đi qua 0 thì mới là đổi chiều. Họ còn phải mua thêm 5.000 hợp đồng nữa mới tới mức đó.' },
        { id: 'muoi-mot', text: 'Họ đang giữ tổng cộng 11.000 hợp đồng', why: 'Bạn đã cộng hai số mà quên mất dấu trừ. Mua thêm 3.000 hợp đồng thì phần short 8.000 nhỏ lại, không phải lớn thêm.' },
      ],
    },
    {
      id: 'b58-uoc-tinh',
      text: 'Khối ngoại đang [[vithemua|long]] 20.000 hợp đồng VN30. Giá hợp đồng là 1.200 điểm, mỗi điểm trị giá 100.000 đồng. Bạn đoán từ 30% tới 70% số hợp đồng đó là để [[phongho|hedge]] trước khi mua cổ phiếu. Bạn ghi lượng cổ phiếu họ sắp mua là bao nhiêu?',
      options: [
        { id: 'dai', right: true, text: 'Từ 720 tới 1.680 tỷ đồng', why: 'Một hợp đồng trị giá 1.200 × 100.000 = 120 triệu đồng, nên 20.000 hợp đồng là 2.400 tỷ. Lấy 30% là 720 tỷ, lấy 70% là 1.680 tỷ. Khoảng này rộng vì bạn chỉ đang đoán, và bạn nên ghi lại đúng như vậy.' },
        { id: 'het', text: '2.400 tỷ đồng, bằng giá trị của tất cả hợp đồng đang giữ', why: 'Tính như vậy là coi hợp đồng nào cũng để mua cổ phiếu về sau. Có người chỉ giữ hợp đồng để ăn chênh lệch giá rồi đóng luôn.' },
        { id: 'giua', text: '1.200 tỷ đồng, lấy mức giữa cho dễ dùng về sau', why: 'Nếu chỉ ghi một con số thì tuần sau không ai nhớ đó là số đoán. Mà sai số ở đây lên tới 480 tỷ về mỗi phía.' },
        { id: 'nho', text: 'Từ 72 tới 168 tỷ đồng', why: 'Kết quả này nhỏ hơn mười lần, vì đã tính một hợp đồng là 12 triệu. 1.200 điểm nhân với 100.000 đồng là 120 triệu.' },
      ],
    },
  ],
};
