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

export const grade3CongNghe: Question[] = [
  // === 9 CÂU HỎI ĐỀ THI CHÍNH THỨC (TỪ ẢNH ĐÍNH KÈM: CÂU 1–7 VÀ CÂU 8a, 8b) ===
  {
    id: 'cn3_hk1_1',
    text: 'Những sản phẩm công nghệ trong gia đình thường dùng để phục vụ các nhu cầu gì của con người?',
    options: [
      'Nhu cầu ăn, mặc.',
      'Nhu cầu nghỉ ngơi, học tập và giải trí.',
      'Nhu cầu ăn, mặc, nghỉ ngơi, học tập và giải trí.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo SGK Công nghệ 3 (Bài 1), những sản phẩm công nghệ trong gia đình thường được dùng để phục vụ các nhu cầu ăn, mặc, nghỉ ngơi, học tập và giải trí của con người.',
  },
  {
    id: 'cn3_hk1_2',
    text: 'Chọn câu SAI về “Tác dụng của máy thu hình là:”',
    options: [
      'Sản xuất các chương trình truyền hình.',
      'Xem các chương trình truyền hình.',
      'Thu tín hiệu truyền hình.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Đài truyền hình mới là nơi sản xuất các chương trình truyền hình. Máy thu hình (ti vi) chỉ có tác dụng thu tín hiệu truyền hình và phát để người xem thưởng thức.',
  },
  {
    id: 'cn3_hk1_3',
    text: 'Bộ phận nào sau đây của đèn học có tác dụng phát ra ánh sáng?',
    options: [
      'Bóng đèn.',
      'Thân đèn.',
      'Đế đèn.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Bóng đèn là bộ phận phát ra ánh sáng; thân đèn giúp điều chỉnh hướng chiếu sáng; đế đèn giữ cho đèn đứng vững.',
  },
  {
    id: 'cn3_hk1_4',
    text: 'Đối tượng nào dưới đây là đối tượng tự nhiên?',
    options: [
      'Mây, gió, nước, lửa.',
      'Quạt gió, bếp ga, tủ lạnh.',
      'Bút, sách, thước.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Mây, gió, nước, lửa có sẵn trong tự nhiên nên là đối tượng tự nhiên; còn quạt gió, bếp ga, tủ lạnh, bút, sách, thước là do con người làm ra.',
  },
  {
    id: 'cn3_hk1_5',
    text: 'Máy thu thanh còn gọi là gì?',
    options: [
      'Ti-vi.',
      'Ka-ra-o-ke.',
      'Ra-đi-ô.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Máy thu thanh còn được gọi là ra-đi-ô, dùng để nghe các chương trình phát thanh.',
  },
  {
    id: 'cn3_hk1_6',
    text: 'Nếu sử dụng sản phẩm công nghệ không đúng cách có thể xảy ra điều gì?',
    options: [
      'Gây nguy hiểm cho con người.',
      'Gây tử vong.',
      'Gây hại cho sản phẩm và ảnh hưởng đến sức khỏe, tính mạng của con người.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo ghi nhớ Bài 6, sử dụng sản phẩm công nghệ không đúng cách có thể gây hại cho sản phẩm và ảnh hưởng đến sức khỏe, tính mạng của con người.',
  },
  {
    id: 'cn3_hk1_7',
    text: 'Máy thu thanh có thể giúp em làm gì?',
    options: [
      'Nghe ca nhạc, giải trí.',
      'Làm mát căn phòng.',
      'Xem các hình ảnh đẹp.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Máy thu thanh (ra-đi-ô) giúp nghe các chương trình phát thanh như tin tức, ca nhạc, thông tin giải trí và giáo dục.',
  },
  {
    id: 'cn3_hk1_8',
    text: 'Chọn Đúng hoặc Sai cho ý sau: “Nên để đèn học chiếu thẳng vào mắt thì mới đủ ánh sáng.”',
    options: [
      'Đúng.',
      'Sai.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sai. Để ánh sáng đèn học chiếu trực tiếp vào mắt là mất an toàn và dễ gây mỏi, hại mắt.',
  },
  {
    id: 'cn3_hk1_9',
    text: 'Chọn Đúng hoặc Sai cho ý sau: “Khi học trong phòng tối, cần một bóng đèn rất nhỏ là đủ sáng.”',
    options: [
      'Đúng.',
      'Sai.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sai. Khi học trong phòng tối cần đèn học có độ sáng phù hợp và chiếu đúng hướng vào sách vở để bảo vệ mắt; bóng đèn quá nhỏ không đủ ánh sáng.',
  },

  // === BÀI 1: TỰ NHIÊN VÀ CÔNG NGHỆ (8 CÂU) ===
  {
    id: 'cn3_hk1_10',
    text: 'Sản phẩm công nghệ là những sản phẩm như thế nào?',
    options: [
      'Có sẵn trong rừng sâu và ngoài đại dương.',
      'Do con người làm ra để phục vụ cuộc sống.',
      'Chỉ tồn tại ở trên bầu trời.',
      'Không bao giờ được sử dụng trong gia đình.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sản phẩm công nghệ là sản phẩm do con người làm ra để phục vụ cuộc sống hằng ngày.',
  },
  {
    id: 'cn3_hk1_11',
    text: 'Trong các đối tượng sau, đối tượng nào là ĐỐI TƯỢNG TỰ NHIÊN?',
    options: [
      'Cái nón lá.',
      'Đèn học.',
      'Hòn núi đá giữa biển.',
      'Quạt điện.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Hòn núi đá có sẵn trong tự nhiên nên là đối tượng tự nhiên; nón lá, đèn học và quạt điện là sản phẩm công nghệ do con người làm ra.',
  },
  {
    id: 'cn3_hk1_12',
    text: 'Tủ lạnh trong gia đình thường dùng để làm gì?',
    options: [
      'Chiếu sáng căn phòng.',
      'Làm mát căn phòng.',
      'Chiếu những bộ phim hay.',
      'Cất giữ và bảo quản thức ăn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Tủ lạnh là sản phẩm công nghệ giúp cất giữ và bảo quản thức ăn tươi lâu hơn.',
  },
  {
    id: 'cn3_hk1_13',
    text: 'Sản phẩm công nghệ nào dưới đây có tác dụng chiếu sáng căn phòng?',
    options: [
      'Bóng đèn điện.',
      'Quạt điện.',
      'Máy thu thanh.',
      'Tủ lạnh.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Bóng đèn điện dùng để chiếu sáng căn phòng khi trời tối hoặc thiếu ánh sáng.',
  },
  {
    id: 'cn3_hk1_14',
    text: 'Dãy nào dưới đây CHỈ gồm các sản phẩm công nghệ?',
    options: [
      'Cây xanh, hòn đá, con cá.',
      'Ti vi, quạt điện, nón lá, đèn học.',
      'Mặt Trời, mặt trăng, đám mây.',
      'Nước suối, đất cát, bông hoa.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Ti vi, quạt điện, nón lá và đèn học đều do con người làm ra để phục vụ cuộc sống nên là sản phẩm công nghệ.',
  },
  {
    id: 'cn3_hk1_15',
    text: 'Hành động nào sau đây có thể làm hỏng sản phẩm công nghệ trong gia đình?',
    options: [
      'Lau chùi quạt điện sạch sẽ bằng khăn khô mềm.',
      'Tắt ti vi khi không xem nữa.',
      'Đá bóng ngay trong phòng khách gần ti vi và quạt điện.',
      'Đặt đèn học ngay ngắn trên bàn học.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Chơi đá bóng trong nhà (Hình 3, Bài 1) dễ làm quả bóng va vào gây vỡ màn hình ti vi, gãy cánh quạt hoặc hỏng đồ dùng.',
  },
  {
    id: 'cn3_hk1_16',
    text: 'So sánh bóng đèn điện và Mặt Trời, điểm giống nhau của chúng là gì?',
    options: [
      'Đều do con người tạo ra.',
      'Đều có sẵn trong tự nhiên.',
      'Đều cần cắm vào ổ điện.',
      'Đều phát ra ánh sáng để chiếu sáng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Mặt Trời là đối tượng tự nhiên còn bóng đèn là sản phẩm công nghệ; điểm giống nhau là cả hai đều chiếu sáng.',
  },
  {
    id: 'cn3_hk1_17',
    text: 'Việc nào dưới đây giúp giữ gìn quạt điện trong gia đình luôn bền đẹp?',
    options: [
      'Cùng người lớn vệ sinh, lau bụi quạt định kì đúng cách.',
      'Vứt quạt thật mạnh xuống nền nhà.',
      'Tưới nước trực tiếp lên hộp động cơ quạt.',
      'Bật quạt liên tục suốt cả ngày đêm dù không có ai ở nhà.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Lau chùi, vệ sinh quạt đúng cách (Hình 4, Bài 1) khi đã ngắt điện giúp quạt sạch sẽ và bền lâu.',
  },

  // === BÀI 2: SỬ DỤNG ĐÈN HỌC (9 CÂU) ===
  {
    id: 'cn3_hk1_18',
    text: 'Đèn học có tác dụng chính là gì?',
    options: [
      'Tạo ra gió mát khi ngồi học.',
      'Cung cấp ánh sáng hỗ trợ việc học tập, giúp bảo vệ mắt.',
      'Thu tín hiệu truyền hình.',
      'Bảo quản thức ăn.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo ghi nhớ Bài 2, đèn học cung cấp ánh sáng hỗ trợ việc học tập và giúp bảo vệ mắt.',
  },
  {
    id: 'cn3_hk1_19',
    text: 'Bộ phận nào của đèn học có tác dụng bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt?',
    options: [
      'Đế đèn.',
      'Dây nguồn.',
      'Chụp đèn.',
      'Công tắc.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Chụp đèn có nhiệm vụ bảo vệ bóng đèn, hướng ánh sáng tập trung xuống bàn học và chống chói, mỏi mắt.',
  },
  {
    id: 'cn3_hk1_20',
    text: 'Bộ phận nào của đèn học có tác dụng giữ cho đèn đứng vững trên bàn?',
    options: [
      'Bóng đèn.',
      'Chụp đèn.',
      'Thân đèn.',
      'Đế đèn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Đế đèn nằm ở dưới cùng, có tác dụng giữ cho đèn học đứng vững trên mặt bàn.',
  },
  {
    id: 'cn3_hk1_21',
    text: 'Bộ phận nào của đèn học dùng để bật và tắt đèn?',
    options: [
      'Công tắc.',
      'Chụp đèn.',
      'Đế đèn.',
      'Bóng đèn.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Công tắc đèn học (dạng nút nhấn, nút xoay hoặc nút cảm ứng) dùng để bật và tắt đèn.',
  },
  {
    id: 'cn3_hk1_22',
    text: 'Để điều chỉnh hướng chiếu sáng của đèn học, ta dùng bộ phận nào?',
    options: [
      'Dây nguồn.',
      'Thân đèn.',
      'Đế đèn.',
      'Công tắc.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thân đèn giúp nối đế đèn với chụp đèn và điều chỉnh độ cao, hướng chiếu sáng của đèn.',
  },
  {
    id: 'cn3_hk1_23',
    text: 'Ba kiểu công tắc đèn học phổ biến được giới thiệu trong SGK là:',
    options: [
      'Kiểu khóa kéo, kiểu dây rút, kiểu vòi nước.',
      'Kiểu bàn đạp, kiểu tay quay, kiểu còi.',
      'Kiểu nút nhấn, kiểu nút xoay, kiểu nút cảm ứng.',
      'Kiểu phích cắm, kiểu ăng ten, kiểu loa.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trang 11 SGK giới thiệu 3 kiểu công tắc đèn học phổ biến: kiểu nút nhấn, kiểu nút xoay và kiểu nút cảm ứng.',
  },
  {
    id: 'cn3_hk1_24',
    text: 'Thứ tự ĐÚNG của 4 bước sử dụng đèn học là:',
    options: [
      'Bật đèn → Đặt đèn → Tắt đèn → Điều chỉnh hướng chiếu sáng.',
      'Điều chỉnh đèn → Tắt đèn → Bật đèn → Đặt đèn.',
      'Tắt đèn → Đặt đèn → Bật đèn → Điều chỉnh đèn.',
      'Đặt đèn ở vị trí phù hợp → Bật đèn → Điều chỉnh độ cao, độ sáng và hướng chiếu sáng → Tắt đèn khi không sử dụng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo ghi nhớ Bài 2 (trang 12 SGK), 4 bước đúng là: (1) Đặt đèn ở vị trí phù hợp → (2) Bật đèn → (3) Điều chỉnh độ cao, độ sáng và hướng chiếu sáng → (4) Tắt đèn khi không sử dụng.',
  },
  {
    id: 'cn3_hk1_25',
    text: 'Tình huống nào sau đây là MẤT AN TOÀN khi sử dụng đèn học?',
    options: [
      'Đặt đèn học trên mặt bàn bị ướt nước.',
      'Bật đèn bằng công tắc rồi mới điều chỉnh hướng sáng.',
      'Tắt đèn khi học xong.',
      'Báo người lớn khi đèn bị nhấp nháy.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Đặt đèn trên mặt bàn ướt, giật dây nguồn để tắt đèn, sờ vào bóng đèn đang sáng và chiếu đèn thẳng vào mắt đều là các tình huống mất an toàn (Hình 5, Bài 2).',
  },
  {
    id: 'cn3_hk1_26',
    text: 'Khi đang học mà thấy ánh sáng đèn học nhấp nháy hoặc không sáng rõ, em nên làm gì?',
    options: [
      'Tự tháo bóng đèn ra sửa bằng kéo.',
      'Nói với người lớn trong gia đình để được kiểm tra đảm bảo an toàn.',
      'Tiếp tục dùng như vậy thật sát mặt.',
      'Đổ nước vào chụp đèn cho mát.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo trang 13 SGK, khi đèn nhấp nháy hoặc không sáng rõ, em cần nói với người lớn trong gia đình để đảm bảo an toàn.',
  },

  // === BÀI 3: SỬ DỤNG QUẠT ĐIỆN (9 CÂU) ===
  {
    id: 'cn3_hk1_27',
    text: 'Tác dụng chính của quạt điện là gì?',
    options: [
      'Phát ra ánh sáng để học bài.',
      'Thu các kênh phát thanh.',
      'Tạo ra gió, giúp làm mát.',
      'Nấu chín thức ăn.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Quạt điện tạo ra gió, giúp làm mát cơ thể và không khí trong phòng.',
  },
  {
    id: 'cn3_hk1_28',
    text: 'Bốn loại quạt điện thông dụng được giới thiệu trong Hình 2 (Bài 3) là:',
    options: [
      'Quạt giấy, quạt nan, quạt mo, quạt tay.',
      'Quạt bếp, quạt tủ lạnh, quạt ti vi, quạt đèn.',
      'Quạt nước, quạt đá, quạt cát, quạt lửa.',
      'Quạt trần, quạt bàn, quạt treo tường, quạt hộp.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hình 2 (trang 14 SGK) giới thiệu 4 loại quạt điện phổ biến: quạt trần, quạt bàn, quạt treo tường và quạt hộp.',
  },
  {
    id: 'cn3_hk1_29',
    text: 'Bộ phận nào của quạt điện có tác dụng bảo vệ cánh quạt và giữ an toàn cho người sử dụng?',
    options: [
      'Lồng quạt.',
      'Cánh quạt.',
      'Dây nguồn.',
      'Tuốc năng.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Lồng quạt bao bên ngoài giúp bảo vệ cánh quạt và ngăn người dùng chạm vào khi cánh quạt đang quay.',
  },
  {
    id: 'cn3_hk1_30',
    text: 'Bộ phận nào trên quạt điện dùng để thay đổi hướng gió (cho quạt quay sang trái, phải)?',
    options: [
      'Đế quạt.',
      'Tuốc năng.',
      'Lồng quạt.',
      'Dây nguồn.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Tuốc năng (nút trên hộp động cơ quạt) có tác dụng thay đổi hướng gió quay qua lại của quạt.',
  },
  {
    id: 'cn3_hk1_31',
    text: 'Bộ phận nào của quạt điện trực tiếp quay để tạo ra gió?',
    options: [
      'Thân quạt.',
      'Đế quạt.',
      'Cánh quạt.',
      'Lồng quạt.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Cánh quạt quay nhờ động cơ để tạo ra gió làm mát.',
  },
  {
    id: 'cn3_hk1_32',
    text: 'Bộ phận nào chứa động cơ của quạt điện?',
    options: [
      'Các nút điều khiển.',
      'Đế quạt.',
      'Dây nguồn.',
      'Hộp động cơ quạt.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hộp động cơ nằm phía sau cánh quạt, có tác dụng chứa động cơ giúp quạt hoạt động.',
  },
  {
    id: 'cn3_hk1_33',
    text: 'Thứ tự ĐÚNG của 4 bước sử dụng quạt điện là:',
    options: [
      'Đặt quạt trên bề mặt bằng phẳng, chắc chắn → Bật quạt và chọn tốc độ → Điều chỉnh hướng gió → Tắt quạt khi không sử dụng.',
      'Bật quạt → Đặt quạt trên mặt bằng phẳng → Tắt quạt → Điều chỉnh hướng gió.',
      'Điều chỉnh hướng gió → Tắt quạt → Đặt quạt → Bật quạt.',
      'Tắt quạt → Bật quạt → Điều chỉnh hướng gió → Đặt quạt.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo ghi nhớ Bài 3 (trang 17 SGK), 4 bước đúng là: B1 Đặt quạt trên bề mặt bằng phẳng, chắc chắn → B2 Bật quạt và chọn tốc độ → B3 Điều chỉnh hướng gió → B4 Tắt quạt khi không sử dụng.',
  },
  {
    id: 'cn3_hk1_34',
    text: 'Hành động nào sau đây gây MẤT AN TOÀN khi sử dụng quạt điện?',
    options: [
      'Đặt quạt trên sàn nhà bằng phẳng.',
      'Cho ngón tay vào lồng quạt khi quạt đang hoạt động.',
      'Bấm nút tắt quạt khi ra khỏi phòng.',
      'Chọn tốc độ gió vừa phải.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Cho ngón tay vào lồng quạt đang quay, đặt quạt chênh vênh trên ghế, ngồi sát quạt hoặc giật dây nguồn để tắt quạt đều rất nguy hiểm.',
  },
  {
    id: 'cn3_hk1_35',
    text: 'Khi đang sử dụng mà thấy quạt điện phát ra tiếng kêu khác thường hoặc bị rung lắc, em cần làm gì?',
    options: [
      'Tăng tốc độ quạt lên mức mạnh nhất.',
      'Đặt thêm sách lên trên lồng quạt.',
      'Nhanh chóng tắt quạt và báo với người lớn để đảm bảo an toàn.',
      'Dùng tay giữ chặt cánh quạt đang quay.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo trang 18 SGK, nếu quạt phát ra tiếng kêu lạ hoặc rung lắc, cần nhanh chóng tắt quạt và báo với người lớn.',
  },

  // === BÀI 4: SỬ DỤNG MÁY THU THANH (8 CÂU) ===
  {
    id: 'cn3_hk1_36',
    text: 'Nội dung của các chương trình phát thanh trên máy thu thanh thường là:',
    options: [
      'Chỉ có duy nhất bản tin thời tiết.',
      'Chỉ có hình ảnh và phim hoạt hình.',
      'Chỉ dùng để gọi điện thoại.',
      'Tin tức, thông tin giải trí và một số chương trình giáo dục.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo ghi nhớ Bài 4 (trang 19 SGK), nội dung chương trình phát thanh thường gồm tin tức, thông tin giải trí và một số chương trình giáo dục.',
  },
  {
    id: 'cn3_hk1_37',
    text: 'Nơi sản xuất các chương trình phát thanh và phát tín hiệu truyền thanh qua ăng ten là:',
    options: [
      'Đài phát thanh.',
      'Máy thu thanh.',
      'Đèn học.',
      'Quạt điện.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Đài phát thanh sản xuất chương trình và phát tín hiệu truyền thanh qua ăng ten; máy thu thanh thu tín hiệu qua ăng ten rồi phát ra loa.',
  },
  {
    id: 'cn3_hk1_38',
    text: 'Đài Tiếng nói Việt Nam (VOV) được thành lập vào thời gian nào và đặt trụ sở ở đâu?',
    options: [
      'Tháng 9 năm 1970 tại TP. Hồ Chí Minh.',
      'Tháng 9 năm 1945 tại Hà Nội.',
      'Tháng 5 năm 1945 tại Đà Nẵng.',
      'Tháng 1 năm 1986 tại Hải Phòng.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo mục Thông tin cho em (trang 20 SGK), Đài Tiếng nói Việt Nam (VOV) thành lập tháng 9/1945, trụ sở đặt tại Hà Nội.',
  },
  {
    id: 'cn3_hk1_39',
    text: 'Trên kênh VOV2 (Hình 3, Bài 4), chương trình phát thanh nào sau đây phù hợp với lứa tuổi thiếu nhi?',
    options: [
      'Quốc hội với cử tri.',
      'Quân đội nhân dân.',
      'Ca nhạc thiếu nhi, Thiếu nhi.',
      'Quảng cáo buổi tối.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trên kênh VOV2 có các chương trình phù hợp với học sinh như Ca nhạc thiếu nhi (12h35–13h00), Đọc truyện dài kì, Thiếu nhi (13h30–13h45).',
  },
  {
    id: 'cn3_hk1_40',
    text: 'Trong các bước sử dụng máy thu thanh, Bước 1 là công việc nào?',
    options: [
      'Chọn kênh phát thanh.',
      'Điều chỉnh ăng ten.',
      'Tắt nguồn máy.',
      'Bật công tắc nguồn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo trang 23 SGK, 4 bước sử dụng máy thu thanh: B1 Bật công tắc nguồn → B2 Điều chỉnh âm lượng → B3 Chọn kênh phát thanh → B4 Tắt nguồn khi không sử dụng.',
  },
  {
    id: 'cn3_hk1_41',
    text: 'Để điều chỉnh âm thanh to hoặc nhỏ trên máy thu thanh, em xoay núm nào?',
    options: [
      'Núm điều chỉnh âm lượng (Volume).',
      'Núm dò kênh (TUNING).',
      'Nút chọn AM/FM.',
      'Công tắc nguồn (ON/OFF).',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Núm Volume dùng để điều chỉnh âm lượng to/nhỏ; núm TUNING dùng để dò kênh phát thanh.',
  },
  {
    id: 'cn3_hk1_42',
    text: 'Để nghe rõ chương trình khi dò kênh phát thanh (Bước 3), em thực hiện thế nào?',
    options: [
      'Tắt nguồn máy thu thanh.',
      'Chọn AM hoặc FM rồi xoay núm dò kênh TUNING tới khi nghe rõ.',
      'Giảm âm lượng về mức 0.',
      'Tháo rời ăng ten ra khỏi máy.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Ở Bước 3, em chọn băng tần AM hoặc FM rồi xoay núm TUNING tới vị trí nghe rõ nội dung chương trình.',
  },
  {
    id: 'cn3_hk1_43',
    text: 'Khi âm thanh phát ra từ máy thu thanh bị ù, nghe không rõ, em nên làm gì?',
    options: [
      'Vặn âm lượng lên mức lớn nhất.',
      'Đập mạnh vào thân máy thu thanh.',
      'Lựa chọn lại vị trí đặt máy thu thanh hoặc điều chỉnh ăng ten.',
      'Úp ngược máy thu thanh xuống bàn.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo trang 23 SGK, khi âm thanh bị ù hoặc không rõ cần chọn lại vị trí đặt máy hoặc điều chỉnh ăng ten để thu tín hiệu tốt hơn.',
  },

  // === BÀI 5: SỬ DỤNG MÁY THU HÌNH (8 CÂU) ===
  {
    id: 'cn3_hk1_44',
    text: 'Máy thu hình (ti vi) thu tín hiệu từ đài truyền hình qua những hình thức nào?',
    options: [
      'Qua dây phơi quần áo.',
      'Qua ống nước sinh hoạt.',
      'Qua bóng đèn học.',
      'Qua ăng ten hoặc truyền qua cáp truyền hình.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo ghi nhớ Bài 5 (trang 25 SGK), đài truyền hình phát tín hiệu qua ăng ten hoặc cáp truyền hình; ti vi thu tín hiệu và phát hình ảnh, âm thanh.',
  },
  {
    id: 'cn3_hk1_45',
    text: 'Buổi phát sóng thử nghiệm đầu tiên của Đài Truyền hình Việt Nam diễn ra vào ngày nào?',
    options: [
      'Ngày 7 tháng 9 năm 1970.',
      'Ngày 2 tháng 9 năm 1945.',
      'Ngày 1 tháng 1 năm 2000.',
      'Ngày 20 tháng 11 năm 1982.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo trang 25 SGK, buổi phát sóng đầu tiên của Đài Truyền hình Việt Nam phát thử nghiệm ngày 7/9/1970 (khi đó gọi là Vô tuyến Truyền hình Việt Nam).',
  },
  {
    id: 'cn3_hk1_46',
    text: 'Trong Hình 3 (trang 26 SGK), chương trình “Học cùng con” và “Học thông qua chơi” phát trên kênh nào?',
    options: [
      'VTV1.',
      'VTV7.',
      'VTV3.',
      'VTV6.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo lịch phát sóng ở Hình 3 (trang 26 SGK), VTV7 phát các chương trình giáo dục cho học sinh như Học cùng con, Baby on the way, Học thông qua chơi.',
  },
  {
    id: 'cn3_hk1_47',
    text: 'Trên điều khiển từ xa của ti vi (Hình 4, Bài 5), nút ON/OFF dùng để làm gì?',
    options: [
      'Tăng âm lượng ti vi.',
      'Chuyển kênh theo số thứ tự.',
      'Bật và tắt ti vi.',
      'Tạm dừng chương trình.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Nút ON/OFF (màu đỏ trên đầu điều khiển) dùng để bật và tắt ti vi.',
  },
  {
    id: 'cn3_hk1_48',
    text: 'Hai cách điều chỉnh kênh trên điều khiển từ xa của ti vi được nêu trong SGK là:',
    options: [
      'Nhấn nút ON/OFF và tháo pin điều khiển.',
      'Gõ lên màn hình ti vi và xoay ăng ten.',
      'Dùng nút chỉnh âm lượng và nút nguồn.',
      'Sử dụng các phím số hoặc sử dụng nút P.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo Hình 4 (trang 27 SGK), để điều chỉnh kênh ta dùng cách 1: các phím số (0–9) hoặc cách 2: nút P.',
  },
  {
    id: 'cn3_hk1_49',
    text: 'Thứ tự ĐÚNG của 4 bước sử dụng ti vi là:',
    options: [
      'Bật ti vi → Điều chỉnh âm lượng → Điều chỉnh kênh → Tắt ti vi khi không sử dụng.',
      'Điều chỉnh kênh → Tắt ti vi → Bật ti vi → Điều chỉnh âm lượng.',
      'Tắt ti vi → Điều chỉnh âm lượng → Điều chỉnh kênh → Bật ti vi.',
      'Điều chỉnh âm lượng → Bật ti vi → Tắt ti vi → Điều chỉnh kênh.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo trang 27 SGK: B1 Bật ti vi → B2 Điều chỉnh âm lượng → B3 Điều chỉnh kênh → B4 Tắt ti vi khi không sử dụng.',
  },
  {
    id: 'cn3_hk1_50',
    text: 'Khi xem ti vi, tư thế và vị trí ngồi nào sau đây là ĐÚNG CÁCH và an toàn?',
    options: [
      'Ngồi thật sát màn hình ti vi để nhìn cho rõ.',
      'Ngồi chính diện với màn hình và giữ khoảng cách an toàn theo khuyến cáo của nhà sản xuất.',
      'Ngồi lệch hẳn sang một bên mép màn hình.',
      'Xem ti vi quá khuya trong phòng tắt hết đèn.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo trang 28 SGK, cần ngồi chính diện với màn hình ti vi và giữ khoảng cách an toàn theo khuyến cáo của nhà sản xuất.',
  },
  {
    id: 'cn3_hk1_51',
    text: 'Trong Hình 5 (trang 27 SGK), bạn nhỏ xem ti vi lúc 00:25 đêm sẽ gây ra tác hại gì?',
    options: [
      'Giúp mắt tinh hơn và ngủ ngon hơn.',
      'Giúp tiết kiệm điện năng cho gia đình.',
      'Ảnh hưởng xấu đến giấc ngủ và sức khỏe.',
      'Giúp ti vi hoạt động bền hơn.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Xem ti vi quá khuya và quá lâu gây hại cho mắt, thiếu ngủ và ảnh hưởng xấu đến sức khỏe.',
  },

  // === BÀI 6: AN TOÀN VỚI MÔI TRƯỜNG CÔNG NGHỆ TRONG GIA ĐÌNH (9 CÂU) ===
  {
    id: 'cn3_hk1_52',
    text: 'Nhóm tình huống nào sau đây có nguy cơ gây BỎNG trong gia đình?',
    options: [
      'Chọc đồ vật vào ổ điện và chạm vào dây điện hở.',
      'Xem ti vi quá gần và nghe đài quá to.',
      'Đọc sách dưới ánh đèn học đủ sáng.',
      'Để bàn là đang nóng gần người, với tay lấy phích nước nóng trên cao, để tay vào hơi xì nắp nồi hầm.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo trang 30 SGK, các tình huống dễ gây bỏng gồm: để lửa gần bình ga, với phích nước nóng trên cao, để bàn là nóng gần người, để tay vào hơi xì nắp nồi hầm.',
  },
  {
    id: 'cn3_hk1_53',
    text: 'Tình huống nào sau đây có nguy cơ gây ĐIỆN GIẬT?',
    options: [
      'Chọc đồ vật vào ổ điện hoặc chạm vào dây điện bị hở khi đang có điện.',
      'Với tay lấy phích nước nóng để trên cao.',
      'Để bàn là đang nóng ở gần người.',
      'Để tay gần hơi nước nóng từ ấm siêu tốc.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Chọc đồ vật vào ổ điện và chạm vào dây điện bị hở khi đang có điện có thể gây điện giật rất nguy hiểm.',
  },
  {
    id: 'cn3_hk1_54',
    text: 'Biển báo tam giác màu vàng có hình tia sét màu đen ở giữa dùng để cảnh báo nguy hiểm gì?',
    options: [
      'Cảnh báo vật sắc nhọn.',
      'Cảnh báo có điện.',
      'Cảnh báo khí ga.',
      'Cảnh báo nước sạch.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo trang 30 SGK, tam giác vàng có tia sét là nhãn “Cảnh báo có điện”.',
  },
  {
    id: 'cn3_hk1_55',
    text: 'Biển báo tam giác màu vàng có hình bình gas bên trong dùng để cảnh báo điều gì?',
    options: [
      'Cảnh báo có điện.',
      'Cảnh báo vật sắc nhọn.',
      'Cảnh báo khí ga.',
      'Cảnh báo đường trơn.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo trang 30 SGK, nhãn có hình bình gas là “Cảnh báo khí ga”.',
  },
  {
    id: 'cn3_hk1_56',
    text: 'Việc cắm quá nhiều đồ dùng điện (lò vi sóng, máy nướng, ấm siêu tốc, máy xay) cùng một lúc vào chung một ổ cắm có thể gây ra nguy cơ gì?',
    options: [
      'Giúp đồ dùng chạy êm hơn.',
      'Giúp tiết kiệm tiền điện.',
      'Làm giảm nhiệt độ trong phòng.',
      'Gây quá tải điện, chập cháy nguy hiểm.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo trang 32 SGK, không nên cắm nhiều đồ dùng điện cùng một lúc vào một ổ cắm để phòng tránh chập điện, cháy nổ.',
  },
  {
    id: 'cn3_hk1_57',
    text: 'Để vừa đảm bảo an toàn vừa tiết kiệm năng lượng, nên chỉnh mức nhiệt độ điều hòa trong khoảng nào?',
    options: [
      'Từ 26 °C đến 28 °C.',
      'Từ 10 °C đến 15 °C.',
      'Từ 16 °C đến 18 °C.',
      'Từ 35 °C đến 40 °C.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo ghi nhớ Bài 6 (trang 32 SGK), nên chỉnh mức nhiệt độ điều hòa từ 26 °C đến 28 °C.',
  },
  {
    id: 'cn3_hk1_58',
    text: 'Hành động nào sau đây là ĐÚNG khi sử dụng sản phẩm công nghệ trong gia đình?',
    options: [
      'Trùm chăn dùng điện thoại trong phòng tối quá lâu.',
      'Đóng tủ lạnh ngay sau khi lấy đồ và điều chỉnh âm thanh vừa đủ khi nghe đài.',
      'Mở cửa tủ lạnh thật lâu khi đứng ăn kem.',
      'Vặn âm lượng máy thu thanh lớn hết mức làm người bên cạnh đau tai.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Đóng tủ lạnh ngay sau khi lấy đồ giúp tiết kiệm điện; điều chỉnh âm thanh vừa đủ khi nghe đài giúp bảo vệ thính giác và không làm phiền người khác.',
  },
  {
    id: 'cn3_hk1_59',
    text: 'Khi xảy ra sự cố cháy nổ trong gia đình và có nhiều khói, em cần xử lí như thế nào?',
    options: [
      'Đứng thẳng chạy vào trong nhà cất đồ chơi.',
      'Trốn thật sâu vào trong tủ quần áo.',
      'Hô lớn báo cháy, dùng khăn che mũi miệng, bò thấp để thoát ra ngoài và gọi người lớn/114.',
      'Đổ nước trực tiếp vào ổ điện đang bốc cháy.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo Hình 3 (trang 32 SGK), khi có cháy cần hô lớn báo cháy, che mũi miệng và bò thấp tránh khói để thoát ra ngoài, sau đó báo người lớn hoặc gọi cứu hỏa 114.',
  },
  {
    id: 'cn3_hk1_60',
    text: 'Trong Hình 3d (trang 32 SGK), hai số điện thoại khẩn cấp nào được nhắc tới khi xảy ra sự cố mất an toàn?',
    options: [
      '108 và 109.',
      '116 và 117.',
      '120 và 121.',
      '114 (cứu hỏa) và 115 (cấp cứu y tế).',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hình 3d (trang 32 SGK) minh họa việc gọi số 114 (cứu hỏa) và 115 (cấp cứu y tế) khi có sự cố cháy nổ, nguy hiểm.',
  },
];
export const grade3Essay: EssayQuestion[] = [];
