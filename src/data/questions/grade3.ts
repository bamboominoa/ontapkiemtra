import { Question, EssayQuestion } from '../questions';

// Đề cương ôn tập kiểm tra Học kỳ I - Môn Tin học 3
// Trường TH Ngô Gia Tự - Năm học 2026 - 2027
// 13 câu đề thi chính thức (Câu 1–12 từ ảnh đính kèm, Câu 11 tách 11a/11b)
// + 47 câu luyện tập bổ sung bám sát Vở bài tập Tin học 3 (Kết nối tri thức) từ Bài 1 đến Bài 7
export const grade3TinHoc: Question[] = [
  // === ĐỀ THI CHÍNH THỨC (t3_hk1_1 .. t3_hk1_13) ===
  {
    id: 't3_hk1_1',
    text: 'Dạng thông tin em thường gặp trong cuộc sống là:',
    options: [
      'Dạng âm thanh.',
      'Dạng hình ảnh.',
      'Dạng chữ.',
      'Cả ba ý trên.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Trong cuộc sống, chúng ta thường gặp cả ba dạng thông tin chính: dạng chữ (văn bản), dạng hình ảnh và dạng âm thanh.',
  },
  {
    id: 't3_hk1_2',
    text: 'Bộ phận nào của con người làm nhiệm vụ xử lý thông tin?',
    options: [
      'Bộ não',
      'Tai',
      'Đôi mắt',
      'Chân tay',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Bộ não của con người làm nhiệm vụ xử lí thông tin. Mắt và tai tiếp nhận thông tin, còn chân tay thực hiện hành động kết quả.',
  },
  {
    id: 't3_hk1_3',
    text: 'Khi em bấm nút tăng âm lượng trên điều khiển tivi, điều gì xảy ra sau khi tivi xử lí thông tin?',
    options: [
      'Tivi tự tắt.',
      'Âm lượng của tivi tăng lên.',
      'Màn hình chuyển sang màu đen.',
      'Điều khiển phát ra âm thanh.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Tivi tiếp nhận tín hiệu từ điều khiển, xử lí thông tin và thực hiện hành động tăng âm lượng lên.',
  },
  {
    id: 't3_hk1_4',
    text: 'Hình bên là bộ phận nào của máy tính?',
    image: {
      src: '/assets/t3_q4/case.png',
      alt: 'Hình minh họa bộ phận máy tính (Câu 4)',
    },
    options: [
      'Loa',
      'Thân máy tính',
      'Bàn phím máy tính',
      'Màn hình máy tính',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Hình minh họa là thân máy tính — bộ phận quan trọng nhất chứa các linh kiện giúp máy tính hoạt động.',
  },
  {
    id: 't3_hk1_5',
    text: 'Chuột máy tính gồm bao nhiêu nút?',
    options: [
      '2 nút.',
      '3 nút.',
      '4 nút.',
      '5 nút.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Chuột máy tính thông thường có 3 nút: nút trái, nút phải và nút cuộn ở giữa.',
  },
  {
    id: 't3_hk1_6',
    text: 'Sắp xếp đồ vật hợp lí sẽ giúp chúng ta:',
    options: [
      'Quản lí đồ vật dễ dàng hơn.',
      'Quản lí đồ vật để người khác khó tìm thấy.',
      'Tìm kiếm đồ vật nhanh hơn.',
      'Cả A và C đều đúng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Sắp xếp đồ vật hợp lí giúp chúng ta quản lí đồ vật gọn gàng, dễ dàng và tìm kiếm nhanh hơn khi cần.',
  },
  {
    id: 't3_hk1_7',
    text: 'Màn hình cảm ứng trên điện thoại thông minh hoặc máy tính bảng được coi là:',
    options: [
      'Thiết bị tiếp nhận thông tin.',
      'Thiết bị hiển thị thông tin.',
      'Bàn phím ảo',
      'Chuột máy tính',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo chương trình Tin học 3 (Kết nối tri thức), màn hình cảm ứng trên điện thoại thông minh giúp người dùng chạm để đưa/tiếp nhận thông tin vào máy (đồng thời hiển thị thông tin).',
  },
  {
    id: 't3_hk1_8',
    text: 'Thao tác nào dưới đây giúp em mở một tệp văn bản có trên màn hình chính của máy tính?',
    options: [
      'Nháy đúp chuột phải.',
      'Nháy nút chuột phải.',
      'Nháy đúp chuột.',
      'Nháy nút cuộn chuột.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Để mở một tệp hoặc phần mềm trên màn hình nền, em thực hiện thao tác nháy đúp chuột (nhấn nhanh nút trái chuột 2 lần liên tiếp).',
  },
  {
    id: 't3_hk1_9',
    text: 'Khi sắp xếp nội dung chương trình truyền hình vào nhóm phù hợp (“Tin tức” hoặc “Giải trí”), cách ghép nào sau đây là đúng?',
    options: [
      'Đố vui có thưởng – Tin tức; Chương trình thời sự – Giải trí.',
      'Đố vui có thưởng – Giải trí; Chương trình thời sự – Tin tức.',
      'Cả hai chương trình đều thuộc nhóm Tin tức.',
      'Cả hai chương trình đều thuộc nhóm Giải trí.',
    ],
    correctAnswerIndex: 1,
    explanation:
      '“Đố vui có thưởng” thuộc nhóm Giải trí, còn “Chương trình thời sự” thuộc nhóm Tin tức.',
  },
  {
    id: 't3_hk1_10',
    text: 'Em hãy chọn đáp án thích hợp điền vào chỗ trống: “Mỗi ngón tay gõ đúng các phím ..... Khi gõ xong, đưa ngón tay về vị trí xuất phát trên hàng phím.....”',
    options: [
      'Xuất phát, phụ trách.',
      'Phụ trách, cơ sở.',
      'Phụ trách, xuất phát.',
      'Cơ sở, xuất phát.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Câu đầy đủ là: “Mỗi ngón tay gõ đúng các phím phụ trách. Khi gõ xong, đưa ngón tay về vị trí xuất phát trên hàng phím cơ sở.”',
  },
  {
    id: 't3_hk1_11',
    text: 'Để khởi động một phần mềm có biểu tượng trên màn hình nền, em thực hiện thao tác chuột nào?',
    options: [
      'Nháy nút chuột phải vào biểu tượng.',
      'Nháy đúp chuột vào biểu tượng phần mềm.',
      'Kéo thả biểu tượng ra góc màn hình.',
      'Chỉ di chuyển con trỏ chuột ngang qua biểu tượng.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Nháy đúp chuột (nhấn nhanh hai lần nút trái chuột) vào biểu tượng giúp khởi động phần mềm.',
  },
  {
    id: 't3_hk1_12',
    text: 'Để chọn một biểu tượng trên màn hình nền, em thực hiện thao tác chuột nào?',
    options: [
      'Nháy chuột (nhấn nút trái chuột một lần) vào biểu tượng.',
      'Nháy đúp chuột phải vào biểu tượng.',
      'Lăn nút cuộn chuột xuống.',
      'Nhấn giữ nút nguồn trên thân máy.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Để chọn một biểu tượng, em chỉ cần dùng ngón trỏ nháy nút trái chuột một lần vào biểu tượng đó.',
  },
  {
    id: 't3_hk1_13',
    text: 'Quan sát sơ đồ bàn phím máy tính ở hình bên. Tên 4 hàng phím ở các ô trống theo thứ tự (Trái trên – Trái dưới – Phải trên – Phải dưới) là:',
    image: {
      src: '/assets/t3_q12/keyboard.png',
      alt: 'Sơ đồ 4 hàng phím chính trên bàn phím máy tính (Câu 12)',
    },
    options: [
      'Hàng phím số – Hàng phím cơ sở – Hàng phím trên – Hàng phím dưới.',
      'Hàng phím trên – Hàng phím dưới – Hàng phím số – Hàng phím cơ sở.',
      'Hàng phím cơ sở – Hàng phím trên – Hàng phím dưới – Hàng phím số.',
      'Hàng phím dưới – Hàng phím trên – Hàng phím cơ sở – Hàng phím số.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Trên sơ đồ: Trái trên chỉ hàng Q–P (Hàng phím trên); Trái dưới chỉ hàng Z–/ (Hàng phím dưới); Phải trên chỉ hàng 1–0 Backspace (Hàng phím số); Phải dưới chỉ hàng A–L Enter (Hàng phím cơ sở).',
  },

  // === BÀI 1: THÔNG TIN VÀ QUYẾT ĐỊNH (t3_hk1_14 .. t3_hk1_20) ===
  {
    id: 't3_hk1_14',
    text: 'Thông tin trong bảng thời khoá biểu ở lớp em là thông tin dạng nào?',
    options: [
      'Văn bản, hình ảnh.',
      'Âm thanh, văn bản.',
      'Hình ảnh, âm thanh.',
      'Con số, âm thanh.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Thời khoá biểu hiển thị các môn học, ngày giờ bằng chữ (văn bản) và có thể kèm các biểu tượng, hình minh họa (hình ảnh).',
  },
  {
    id: 't3_hk1_15',
    text: 'Cho tình huống: “Khoa quyết định chọn sách vở của hai môn Tiếng Việt và Toán cho vào cặp vì thời khoá biểu ngày mai có hai môn học đó.” Thông tin nào giúp Khoa đưa ra quyết định?',
    options: [
      'Khoa chuẩn bị sách vở của hai môn Tiếng Việt và Toán.',
      'Ngày mai, lớp Khoa sẽ học hai môn Tiếng Việt và Toán.',
      'Ngày mai, lớp Khoa sẽ học môn Tin học ở phòng máy tính.',
      'Khoa đã làm xong bài tập của hai môn Tiếng Việt và Toán.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thông tin “Ngày mai học Tiếng Việt và Toán” giúp Khoa quyết định chọn đúng sách vở hai môn đó vào cặp.',
  },
  {
    id: 't3_hk1_16',
    text: 'Cho tình huống: “Khoa đang ngồi học, thấy đồng hồ báo đã 6 giờ chiều, trời bắt đầu tối dần. Khoa bật đèn học để không bị hại mắt.” Quyết định của Khoa là gì?',
    options: [
      'Đồng hồ báo đã 6 giờ chiều.',
      'Trời bắt đầu tối dần.',
      'Bật đèn học để không bị hại mắt.',
      'Ngồi học gần cửa sổ.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Việc “bật đèn học” là hành động quyết định của Khoa sau khi nhận thông tin trời tối dần.',
  },
  {
    id: 't3_hk1_17',
    text: 'Bản tin phát trên Đài Tiếng nói Việt Nam (radio) thuộc dạng thông tin nào?',
    options: [
      'Văn bản và hình ảnh.',
      'Âm thanh.',
      'Hình ảnh.',
      'Văn bản.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Bản tin trên đài phát thanh chỉ truyền tải bằng tiếng nói và âm nhạc, tức là thông tin dạng âm thanh.',
  },
  {
    id: 't3_hk1_18',
    text: 'Một bộ phim hoạt hình có phụ đề chữ trên ti vi gồm những dạng thông tin nào?',
    options: [
      'Chỉ dạng âm thanh.',
      'Chỉ dạng văn bản.',
      'Chỉ dạng hình ảnh.',
      'Cả ba dạng thông tin (chữ, hình ảnh và âm thanh).',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Phim hoạt hình có phụ đề kết hợp hình ảnh chuyển động, âm thanh (lời thoại, nhạc) và chữ (phụ đề).',
  },
  {
    id: 't3_hk1_19',
    text: 'Một người dùng thủ ngữ (ngôn ngữ dùng các ngón tay) để diễn đạt nội dung cho người khiếm thính. Người ấy đang sử dụng dạng thông tin nào?',
    options: [
      'Âm thanh.',
      'Hình ảnh.',
      'Văn bản.',
      'Không có thông tin.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Các động tác, kí hiệu bàn tay của thủ ngữ được nhìn bằng mắt nên thuộc dạng thông tin hình ảnh.',
  },
  {
    id: 't3_hk1_20',
    text: 'Chủ nhật tới nhà trường tổ chức đi trải nghiệm ngoài trời. Để chọn trang phục phù hợp thời tiết, nguồn thông tin nào sau đây đáng tin cậy nhất đối với em?',
    options: [
      'Cha, mẹ của em.',
      'Tự em phán đoán.',
      'Lời đồn của các bạn ở lớp khác.',
      'Một bạn chưa xem dự báo thời tiết.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Cha mẹ là người lớn đáng tin cậy nhất để giúp em kiểm tra thông báo từ nhà trường và dự báo thời tiết chính xác.',
  },

  // === BÀI 2: XỬ LÍ THÔNG TIN (t3_hk1_21 .. t3_hk1_27) ===
  {
    id: 't3_hk1_21',
    text: 'Cho tình huống: “Chạm tay vào nồi canh nóng, An rụt tay lại.” Thông tin nào được An tiếp nhận để xử lí?',
    options: [
      'Nồi canh nóng.',
      'Nồi canh nặng.',
      'An là người nấu canh.',
      'An rụt tay lại.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Khi chạm tay vào nồi, cảm giác “nồi canh nóng” là thông tin An tiếp nhận để bộ não xử lí.',
  },
  {
    id: 't3_hk1_22',
    text: 'Trong tình huống “Chạm tay vào nồi canh nóng, An rụt tay lại”, hành động nào là kết quả của việc xử lí thông tin?',
    options: [
      'An chạm tay vào nồi canh.',
      'An thấy nồi canh rất nóng.',
      'An rụt tay lại.',
      'An đứng trong bếp.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Sau khi não xử lí thông tin “nồi nóng”, kết quả là hành động An nhanh chóng rụt tay lại để tránh bị bỏng.',
  },
  {
    id: 't3_hk1_23',
    text: 'Khi nghe thấy tiếng sóng biển và ngửi thấy mùi mặn mặn của nước biển, bộ phận nào của cơ thể bạn Khoa đã tiếp nhận thông tin?',
    options: [
      'Bộ não.',
      'Tai, mũi.',
      'Đôi chân.',
      'Hai bàn tay.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Tai tiếp nhận âm thanh (tiếng sóng biển) và mũi tiếp nhận mùi hương (mùi mặn mặn của nước biển).',
  },
  {
    id: 't3_hk1_24',
    text: 'Cũng trong chuyến du lịch biển, sau khi não xử lí thông tin, Khoa đi nhanh hơn để sớm nhìn thấy biển. Bộ phận nào thực hiện hành động kết quả này?',
    options: [
      'Chân.',
      'Mắt.',
      'Tai.',
      'Mũi.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Đôi chân là bộ phận thực hiện hành động đi nhanh hơn theo điều khiển từ bộ não.',
  },
  {
    id: 't3_hk1_25',
    text: 'Đồ dùng nào sau đây KHÔNG tiếp nhận thông tin để quyết định hành động?',
    options: [
      'Máy điều hoà nhiệt độ.',
      'Tủ lạnh.',
      'Ti vi.',
      'Nồi nấu canh thông thường.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Nồi nấu canh thông thường không có bộ phận cảm biến hay xử lí thông tin như điều hoà, tủ lạnh hay ti vi.',
  },
  {
    id: 't3_hk1_26',
    text: 'Khi nước cạn, nồi cơm điện tự chuyển từ chế độ đun sôi sang chế độ giữ ấm. Thông tin nồi cơm điện tiếp nhận là gì?',
    options: [
      'Nhiệt độ của nồi.',
      'Loại gạo được nấu.',
      'Người nấu cơm.',
      'Thời tiết bên ngoài.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Khi nước trong nồi cạn, nhiệt độ đáy nồi tăng cao. Bộ phận cảm biến nhiệt độ tiếp nhận thông tin này để chuyển sang giữ ấm.',
  },
  {
    id: 't3_hk1_27',
    text: 'Đèn cảm ứng tự bật sáng khi có người đi qua và tự tắt khi không có chuyển động. Thông tin đèn cảm ứng tiếp nhận để xử lí là gì?',
    options: [
      'Có chuyển động của người đi qua.',
      'Tên của người đi qua.',
      'Màu sắc quần áo của người đi qua.',
      'Giờ học trên trường.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Đèn cảm ứng có bộ phận phát hiện chuyển động, khi nhận thông tin có chuyển động đèn sẽ bật sáng.',
  },

  // === BÀI 3: MÁY TÍNH VÀ EM (t3_hk1_28 .. t3_hk1_34) ===
  {
    id: 't3_hk1_28',
    text: 'Bốn bộ phận cơ bản của một máy tính để bàn là:',
    options: [
      'Thân máy, màn hình, bàn phím, chuột.',
      'Thân máy, máy in, loa, tai nghe.',
      'Màn hình, ti vi, bàn phím, micro.',
      'Chuột, ổ cắm điện, bàn phím, máy quét.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Một bộ máy tính để bàn cơ bản gồm 4 bộ phận: thân máy, màn hình, bàn phím và chuột.',
  },
  {
    id: 't3_hk1_29',
    text: 'Bộ phận nào là nơi hiển thị kết quả làm việc của máy tính để em nhìn thấy văn bản, hình ảnh, phim?',
    options: [
      'Chuột máy tính.',
      'Màn hình.',
      'Bàn phím.',
      'Thân máy.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Màn hình máy tính có nhiệm vụ hiển thị thông tin, kết quả làm việc dưới dạng chữ, hình ảnh, video.',
  },
  {
    id: 't3_hk1_30',
    text: 'Khi em gõ các phím trên bàn phím máy tính, em đang thực hiện điều gì?',
    options: [
      'Hiển thị hình ảnh lên màn hình.',
      'Nghe âm thanh phát ra từ máy tính.',
      'Gửi tín hiệu vào máy tính để nhập văn bản, dữ liệu.',
      'Tắt nguồn máy tính ngay lập tức.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Bàn phím gồm nhiều phím; khi gõ các phím, ta gửi tín hiệu vào máy tính.',
  },
  {
    id: 't3_hk1_31',
    text: 'Trong máy tính để bàn, bộ phận nào được ví như “bộ não” của máy tính?',
    options: [
      'Màn hình.',
      'Thân máy.',
      'Bàn phím.',
      'Loa.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thân máy chứa bộ xử lí và nhiều linh kiện quan trọng nhất, được ví như bộ não của máy tính.',
  },
  {
    id: 't3_hk1_32',
    text: 'Bộ phận nào giúp em nghe được âm thanh từ máy tính?',
    options: [
      'Loa (hoặc tai nghe).',
      'Bàn phím.',
      'Chuột máy tính.',
      'Máy in.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Loa và tai nghe là thiết bị giúp đưa âm thanh từ máy tính ra ngoài cho em nghe.',
  },
  {
    id: 't3_hk1_33',
    text: 'Đặc điểm nào sau đây đúng với máy tính xách tay (laptop)?',
    options: [
      'Không có bàn phím và chuột.',
      'Có vùng cảm ứng chuột và bàn phím nằm liền trên thân máy.',
      'Bắt buộc phải tách rời màn hình khi sử dụng.',
      'Chỉ dùng được để gọi điện thoại.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Máy tính xách tay thiết kế gọn nhẹ với màn hình, bàn phím và vùng cảm ứng chuột tích hợp liền trên thân máy.',
  },
  {
    id: 't3_hk1_34',
    text: 'Việc nào sau đây KHÔNG nên làm để đảm bảo an toàn về điện khi sử dụng máy tính và thiết bị điện?',
    options: [
      'Hỏi người lớn khi muốn bật hoặc tắt máy tính.',
      'Ngồi cách xa màn hình khoảng 50–80 cm.',
      'Tự cắm, rút dây nguồn hoặc dùng vật sắc nhọn chọc vào ổ điện.',
      'Tắt máy tính đúng cách khi không sử dụng nữa.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Tự cắm/rút dây điện hoặc dùng vật sắc nhọn chọc vào ổ điện rất nguy hiểm, dễ gây điện giật và hỏng thiết bị.',
  },

  // === BÀI 4: LÀM VIỆC VỚI MÁY TÍNH (t3_hk1_35 .. t3_hk1_41) ===
  {
    id: 't3_hk1_35',
    text: 'Khi ngồi đúng tư thế để sử dụng máy tính, khoảng cách hợp lí từ mắt em đến màn hình là:',
    options: [
      'Từ 10 cm đến 20 cm.',
      'Từ 50 cm đến 80 cm.',
      'Từ 2 mét đến 3 mét.',
      'Sát ngay vào màn hình.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Giữ khoảng cách mắt đến màn hình khoảng 50–80 cm giúp bảo vệ mắt và giảm nguy cơ cận thị.',
  },
  {
    id: 't3_hk1_36',
    text: 'Nếu ngồi sử dụng máy tính không đúng tư thế thường xuyên, em có nguy cơ mắc những bệnh nào sau đây?',
    options: [
      'Đau răng và đau tai.',
      'Cận thị, đau lưng, vẹo cột sống.',
      'Cảm cúm và ho.',
      'Không có ảnh hưởng gì.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Ngồi sai tư thế (cúi sát màn hình, gù lưng) dễ gây cận thị, mỏi mắt, đau lưng và vẹo cột sống.',
  },
  {
    id: 't3_hk1_37',
    text: 'Ba nút cơ bản trên chuột máy tính gồm những nút nào?',
    options: [
      'Nút trái, nút phải và nút cuộn.',
      'Nút Enter, nút Shift và nút Space.',
      'Nút bật, nút tắt và nút loa.',
      'Nút trên, nút dưới và nút giữa màn hình.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Chuột máy tính thông thường có 3 nút: nút trái, nút phải và nút cuộn nằm giữa hai nút đó.',
  },
  {
    id: 't3_hk1_38',
    text: 'Thao tác “nháy nút phải chuột” được thực hiện như thế nào?',
    options: [
      'Dùng ngón tay giữa nhấn nút phải chuột một lần.',
      'Dùng ngón tay trỏ nhấn nút trái chuột một lần.',
      'Dùng ngón tay trỏ nhấn nhanh nút trái chuột hai lần liên tiếp.',
      'Nhấn giữ nút trái chuột rồi kéo đi chỗ khác.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Khi cầm chuột đúng cách bằng tay phải, ngón trỏ đặt trên nút trái và ngón giữa đặt trên nút phải. Nháy nút phải chuột là dùng ngón giữa nhấn nút phải một lần.',
  },
  {
    id: 't3_hk1_39',
    text: 'Thao tác “kéo thả chuột” được thực hiện như thế nào?',
    options: [
      'Nhấc cả con chuột lên cao rồi đặt xuống bàn.',
      'Nhấn giữ nút trái chuột, di chuyển con trỏ chuột đến vị trí mới rồi thả ngón tay.',
      'Dùng ngón tay trỏ nhấn nút trái chuột thật nhanh hai lần.',
      'Xoay nút cuộn chuột về phía trước.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Kéo thả chuột gồm 3 bước: nhấn giữ nút trái chuột, di chuyển chuột đến vị trí mong muốn, sau đó thả ngón tay ra.',
  },
  {
    id: 't3_hk1_40',
    text: 'Để di chuyển một biểu tượng từ vị trí này sang vị trí khác trên màn hình nền, em sử dụng thao tác nào?',
    options: [
      'Nháy chuột.',
      'Nháy đúp chuột.',
      'Kéo thả chuột.',
      'Nháy nút phải chuột.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Thao tác kéo thả chuột giúp di chuyển biểu tượng (ví dụ: biểu tượng Recycle Bin) sang vị trí khác trên màn hình nền.',
  },
  {
    id: 't3_hk1_41',
    text: 'Thứ tự đúng để tắt máy tính an toàn là:',
    options: [
      'Rút phích cắm điện trực tiếp khỏi ổ cắm.',
      'Nháy chuột vào Start → Power → Shut down.',
      'Nháy đúp chuột vào Recycle Bin.',
      'Nhấn nút tắt màn hình rồi để nguyên thân máy chạy.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sau khi đóng các chương trình đang mở, em chọn nút Start (góc dưới bên trái) → Power → Shut down để tắt máy đúng cách.',
  },

  // === BÀI 5: SỬ DỤNG BÀN PHÍM (t3_hk1_42 .. t3_hk1_48) ===
  {
    id: 't3_hk1_42',
    text: 'Khu vực chính của bàn phím máy tính gồm các hàng phím nào từ trên xuống dưới?',
    options: [
      'Hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới, hàng phím chứa phím cách.',
      'Hàng phím cơ sở, hàng phím số, hàng phím dưới, hàng phím trên.',
      'Hàng phím chữ hoa, hàng phím chữ thường, hàng phím loa.',
      'Chỉ có hai hàng phím trên và dưới.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Từ trên xuống dưới, khu vực chính của bàn phím có 5 hàng: hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới và hàng phím chứa phím cách.',
  },
  {
    id: 't3_hk1_43',
    text: 'Dãy phím chữ cái và dấu câu nằm trên hàng phím cơ sở từ trái sang phải là:',
    options: [
      'Q, W, E, R, T, Y, U, I, O, P',
      'A, S, D, F, G, H, J, K, L, ;',
      'Z, X, C, V, B, N, M, , . /',
      '1, 2, 3, 4, 5, 6, 7, 8, 9, 0',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Hàng phím cơ sở bắt đầu bằng phím A, tiếp theo là S, D, F, G, H, J, K, L và dấu chấm phẩy (;).',
  },
  {
    id: 't3_hk1_44',
    text: 'Hai phím có gờ (F, J) trên hàng phím cơ sở dùng để đặt ngón tay nào ở vị trí xuất phát?',
    options: [
      'Ngón giữa.',
      'Ngón áp út.',
      'Ngón út.',
      'Ngón trỏ.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hai phím có gờ nhỏ nổi lên là F (cho ngón trỏ tay trái) và J (cho ngón trỏ tay phải) giúp đặt tay đúng mà không cần nhìn bàn phím.',
  },
  {
    id: 't3_hk1_45',
    text: 'Vị trí xuất phát của 8 ngón tay (trừ hai ngón cái đặt trên phím cách) trên hàng phím cơ sở là:',
    options: [
      'Tay trái: A, S, D, F; tay phải: J, K, L, ;',
      'Tay trái: Q, W, E, R; tay phải: U, I, O, P',
      'Tay trái: Z, X, C, V; tay phải: M, , . /',
      'Tay trái: A, D, F, G; tay phải: H, J, K, L',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Tại vị trí xuất phát, 4 ngón tay trái đặt lên A, S, D, F; 4 ngón tay phải đặt lên J, K, L, ; và hai ngón cái đặt nhẹ lên phím cách.',
  },
  {
    id: 't3_hk1_46',
    text: 'Khi gõ các phím ở hàng phím trên đúng cách, ngón tay trỏ của bàn tay trái phụ trách gõ các phím nào?',
    options: [
      'Phím Q, W.',
      'Phím E.',
      'Phím R, T.',
      'Phím Y, U.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trên hàng phím trên, ngón trỏ bàn tay trái vươn lên gõ hai phím R và T (còn ngón trỏ phải gõ Y và U).',
  },
  {
    id: 't3_hk1_47',
    text: 'Khi gõ các phím ở hàng phím trên đúng cách, ngón tay trỏ của bàn tay phải phụ trách gõ các phím nào?',
    options: [
      'Phím Y, U.',
      'Phím I.',
      'Phím O.',
      'Phím P.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trên hàng phím trên: ngón trỏ phải gõ Y, U; ngón giữa phải gõ I; ngón áp út phải gõ O; ngón út phải gõ P.',
  },
  {
    id: 't3_hk1_48',
    text: 'Trong phần mềm luyện gõ bàn phím Kiran’s Typing Tutor, chỉ số Accuracy cho em biết điều gì?',
    options: [
      'Màu sắc của bàn phím.',
      'Độ chính xác khi gõ phím.',
      'Tên người đang sử dụng máy tính.',
      'Âm lượng loa của máy tính.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Trong màn hình luyện tập của Kiran’s Typing Tutor, Accuracy là độ chính xác, còn Key per Minute là số phím gõ được trong một phút.',
  },

  // === BÀI 6: KHÁM PHÁ THÔNG TIN TRÊN INTERNET (t3_hk1_49 .. t3_hk1_54) ===
  {
    id: 't3_hk1_49',
    text: 'Em KHÔNG thể thực hiện công việc nào sau đây trên Internet?',
    options: [
      'Chơi trò chơi giáo dục.',
      'Xem phim hoạt hình.',
      'Học tiếng Anh.',
      'Quét nhà giúp mẹ.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Internet cung cấp thông tin, học tập và giải trí, nhưng không thể thay con người làm việc nhà như quét nhà giúp mẹ.',
  },
  {
    id: 't3_hk1_50',
    text: 'Thông tin nào sau đây em KHÔNG thể xem được trên máy tính khi máy tính không có kết nối Internet?',
    options: [
      'Ảnh chụp gia đình đã lưu sẵn trong máy tính.',
      'Tệp thời gian biểu đã lưu sẵn trong máy tính.',
      'Tường thuật trực tiếp lễ khai giảng phát trên mạng.',
      'Trò chơi cài sẵn không cần mạng.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Các chương trình tường thuật trực tiếp trên mạng bắt buộc máy tính phải kết nối Internet mới xem được.',
  },
  {
    id: 't3_hk1_51',
    text: 'Trên Internet, thông tin nào sau đây KHÔNG phù hợp với học sinh tiểu học?',
    options: [
      'Trò chơi có tính bạo lực.',
      'Thông tin về ô nhiễm không khí ở khu vực quanh em.',
      'Thông tin về cuộc thi trực tuyến dành cho thiếu nhi.',
      'Video các bài tập thể dục dành cho học sinh tiểu học.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Học sinh không nên xem hoặc chơi các nội dung, trò chơi có tính bạo lực vì gây hại cho sức khỏe tinh thần và hành vi.',
  },
  {
    id: 't3_hk1_52',
    text: 'Khi muốn truy cập Internet, việc làm nào sau đây là NÊN làm?',
    options: [
      'Truy cập Internet một mình khi chưa có sự đồng ý của bố mẹ.',
      'Xin phép thầy cô hoặc cha mẹ trước khi truy cập Internet.',
      'Tin tưởng hoàn toàn vào mọi thông tin trên mạng.',
      'Bắt nạt bạn bè trên mạng vì nghĩ bạn không biết mình là ai.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Học sinh tiểu học luôn cần xin phép, có sự đồng hành hướng dẫn của người lớn và chỉ xem các trang tin phù hợp lứa tuổi.',
  },
  {
    id: 't3_hk1_53',
    text: 'Những thông tin sai sự thật lan truyền trên Internet được gọi là gì?',
    options: [
      'Tin giả.',
      'Tin tức thời sự.',
      'Sách giáo khoa.',
      'Thời khoá biểu.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Thông tin sai sự thật trên Internet gọi là “tin giả”, vì vậy em không nên tin vào mọi thông tin chưa được kiểm chứng.',
  },
  {
    id: 't3_hk1_54',
    text: 'Một trong những ưu điểm nổi bật của thông tin trên Internet là gì?',
    options: [
      'Thông tin thường được cập nhật nhanh chóng, giúp em biết ngay những gì vừa diễn ra.',
      'Thông tin trên Internet không bao giờ có tin sai sự thật.',
      'Thông tin chỉ có duy nhất một dạng là văn bản.',
      'Không cần kết nối mạng vẫn xem được tin tức trực tiếp.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Thông tin trên Internet rất đa dạng và được cập nhật nhanh chóng, liên tục.',
  },

  // === BÀI 7: SẮP XẾP ĐỂ DỄ TÌM (t3_hk1_55 .. t3_hk1_60) ===
  {
    id: 't3_hk1_55',
    text: 'Em hãy chọn cụm từ thích hợp: “Sắp xếp là việc ...... đồ vật, dữ liệu vào các ...... sao cho đồ vật, dữ liệu trong mỗi nhóm có một số điểm chung.”',
    options: [
      'bỏ đi – hộp.',
      'phân loại – nhóm.',
      'trộn lẫn – tủ.',
      'cất giấu – ngăn.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sắp xếp là việc phân loại đồ vật, dữ liệu vào các nhóm sao cho đồ vật, dữ liệu trong mỗi nhóm có một số điểm chung.',
  },
  {
    id: 't3_hk1_56',
    text: 'Phát biểu nào sau đây SAI về việc sắp xếp đồ vật?',
    options: [
      'Các đồ vật được sắp xếp hợp lí sẽ dễ tìm khi cần.',
      'Việc sắp xếp cần tuân theo các quy tắc nhất định.',
      'Các đồ vật được sắp xếp hợp lí chỉ để trông đẹp hơn chứ không dễ tìm hơn.',
      'Mỗi người có thể có cách sắp xếp đồ vật khác nhau.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Sắp xếp hợp lí không chỉ giúp gọn đẹp mà mục đích quan trọng nhất là dễ quản lí và tìm kiếm nhanh hơn.',
  },
  {
    id: 't3_hk1_57',
    text: 'Thư viện lớp có truyện tranh Việt Nam, truyện văn học Việt Nam, truyện văn học nước ngoài, truyện tranh nước ngoài. Bạn An xếp theo 2 ngăn (Truyện Việt Nam / Truyện nước ngoài), bạn Minh xếp theo 2 ngăn (Truyện tranh / Truyện văn học). Cách nào đúng?',
    options: [
      'Chỉ cách của bạn An đúng.',
      'Chỉ cách của bạn Minh đúng.',
      'Cả hai cách sắp xếp đều được.',
      'Cả hai cách đều sai.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Mỗi cách đều phân loại dựa trên một tiêu chí rõ ràng (xuất xứ hoặc thể loại), nên cả hai cách sắp xếp đều hợp lí.',
  },
  {
    id: 't3_hk1_58',
    text: 'Khi đi học về, thay đồng phục ra để giặt thì em nên làm cách nào để nhà gọn gàng và dễ tìm khi cần giặt?',
    options: [
      'Vứt ở bất cứ đâu trong nhà, khi nào giặt sẽ đi tìm.',
      'Để bừa trên giường hoặc trên ghế trong phòng ngủ.',
      'Bỏ vào máy giặt hoặc giỏ đựng quần áo bẩn.',
      'Cất lẫn vào tủ quần áo sạch.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Đặt quần áo cần giặt vào đúng nơi quy định (máy giặt/giỏ đồ bẩn) giúp nhà cửa ngăn nắp và tìm giặt nhanh chóng.',
  },
  {
    id: 't3_hk1_59',
    text: 'Trong nhóm các đồ vật gồm: Bút chì, Kéo, Thìa, Tẩy, Thước kẻ — đồ vật nào KHÔNG cùng loại với các đồ vật còn lại?',
    options: [
      'Bút chì.',
      'Thìa.',
      'Tẩy.',
      'Thước kẻ.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Bút chì, kéo, tẩy, thước kẻ là đồ dùng học tập; riêng thìa là đồ dùng ăn uống nên không cùng nhóm.',
  },
  {
    id: 't3_hk1_60',
    text: 'Trong nhóm các đồ vật gồm: Ghế ngồi, Máy bay, Ô tô, Xe đạp, Xe máy — đồ vật nào KHÔNG cùng loại với các đồ vật còn lại?',
    options: [
      'Ghế ngồi.',
      'Máy bay.',
      'Ô tô.',
      'Xe đạp.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Máy bay, ô tô, xe đạp và xe máy đều là phương tiện giao thông; còn ghế ngồi là đồ dùng nội thất.',
  },
];

export const grade3CongNghe: Question[] = [];
export const grade3Essay: EssayQuestion[] = [];
