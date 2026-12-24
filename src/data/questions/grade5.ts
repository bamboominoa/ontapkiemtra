import { Question, EssayQuestion } from '../questions';

// Đề cương ôn tập kiểm tra Học kỳ I - Môn Tin học 5
// Trường TH Ngô Gia Tự - Năm học 2026 - 2027
export const grade5TinHoc: Question[] = [
  {
    id: 't5_hk1_1',
    text: 'Phần mềm nào dưới đây không giúp em tương tác, thảo luận với các bạn?',
    options: [
      'Google Meet.',
      'Zoom.',
      'Scratch.',
      'Microsoft Teams.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Google Meet, Zoom và Microsoft Teams là các phần mềm học trực tuyến giúp trao đổi, thảo luận với bạn bè. Scratch là phần mềm lập trình trực quan.',
  },
  {
    id: 't5_hk1_2',
    text: 'Máy tính KHÔNG thể giúp em thực hiện công việc nào sau đây?',
    options: [
      'Xem phim, nghe nhạc giải trí.',
      'Tìm kiếm thông tin học tập.',
      'Dọn dẹp phòng ngủ giúp em.',
      'Gửi thư điện tử cho bạn bè.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Máy tính hỗ trợ học tập, giải trí và trao đổi thông tin nhưng không thể trực tiếp dọn dẹp phòng ngủ ngoài đời thực.',
  },
  {
    id: 't5_hk1_3',
    text: 'Công cụ tìm kiếm trên cây thư mục của máy tính?',
    options: [
      'Settings.',
      'File Explorer.',
      'Cortana.',
      'Get Help.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'File Explorer là phần mềm quản lý tệp và thư mục trên Windows, có ô tìm kiếm giúp tìm nhanh tệp và thư mục trên cây thư mục.',
  },
  {
    id: 't5_hk1_4',
    text: 'Để truy cập và tìm kiếm thông tin em cần sử dụng phần mềm nào?',
    options: [
      'Trình duyệt web (Google Chrome, Cốc Cốc,...).',
      'Phần mềm soạn thảo văn bản Word.',
      'Phần mềm luyện gõ bàn phím.',
      'Phần mềm đồ họa Paint.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trình duyệt web như Google Chrome, Cốc Cốc hoặc Microsoft Edge giúp em truy cập Internet và tìm kiếm thông tin.',
  },
  {
    id: 't5_hk1_5',
    text: 'Hành vi nào sau đây là thiếu tôn trọng thông tin có bản quyền?',
    options: [
      'Bạn chia sẻ bài với mình trong giờ kiểm tra.',
      'Lấy sổ ghi chú của bạn mà chưa hỏi ý kiến.',
      'Ghi rõ nguồn thông tin khi lấy thông tin trên Internet.',
      'Không tự ý thay đổi nội dung thông tin khi không được phép.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Lấy sổ ghi chú hoặc sản phẩm của bạn khi chưa xin phép là hành vi thiếu tôn trọng thông tin và quyền sở hữu của người khác.',
  },
  {
    id: 't5_hk1_6',
    text: 'Trong phần mềm soạn thảo, nút lệnh nào dưới đây dùng để in đậm chữ?',
    options: [
      'Nút lệnh in nghiêng (Italic)',
      'Nút lệnh in đậm (Bold)',
      'Nút lệnh gạch chân (Underline)',
      'Nút lệnh đổi màu chữ (Font Color)',
    ],
    optionImages: [
      { src: '/assets/t5_q6/icon_a.png', alt: 'Biểu tượng nút lệnh I', label: 'In nghiêng (I)' },
      { src: '/assets/t5_q6/icon_b.png', alt: 'Biểu tượng nút lệnh B', label: 'In đậm (B)' },
      { src: '/assets/t5_q6/icon_c.png', alt: 'Biểu tượng nút lệnh U', label: 'Gạch chân (U)' },
      { src: '/assets/t5_q6/icon_d.png', alt: 'Biểu tượng nút lệnh A màu đỏ', label: 'Màu chữ (A)' },
    ],
    correctAnswerIndex: 1,
    explanation:
      'Nút lệnh B (Bold) dùng để in đậm chữ. Các nút còn lại: I dùng để in nghiêng, U dùng để gạch chân, và A gạch đỏ dùng để đổi màu chữ.',
  },
  {
    id: 't5_hk1_7',
    text: 'Để chèn một hình ảnh từ máy tính vào văn bản, em chọn nút lệnh nào?',
    options: [
      'Pictures',
      'Font',
      'Save',
      'Copy',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trong thẻ Insert của phần mềm soạn thảo văn bản, lệnh Pictures dùng để chèn hình ảnh có sẵn trong máy tính vào văn bản.',
  },
  {
    id: 't5_hk1_8',
    text: 'Phần mềm nào là phần mềm đồ họa giúp em vẽ tranh và tô màu?',
    options: [
      'Excel',
      'Word',
      'Paint',
      'Máy tính bỏ túi',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Paint là phần mềm đồ họa cơ bản giúp em vẽ tranh, tạo hình và tô màu trực tiếp trên máy tính.',
  },
  {
    id: 't5_hk1_9',
    text: 'Tác dụng của công cụ tìm kiếm thư mục và tệp trên máy tính là gì?',
    options: [
      'Giúp tìm thư mục và tệp nhanh chóng.',
      'Tăng dung lượng ổ cứng gấp 2 lần.',
      'Xóa thư mục và tệp không cần thiết.',
      'Sửa lỗi phần mềm một cách tự động.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Công cụ tìm kiếm giúp em nhanh chóng tìm thấy đúng tệp hoặc thư mục cần dùng mà không phải mở từng thư mục thủ công.',
  },
  {
    id: 't5_hk1_10',
    text: 'Để tạo một cấu trúc cây thư mục hợp lí em cần đảm bảo yêu cầu nào?',
    options: [
      'Tên thư mục phải đủ dài.',
      'Tên thư mục phải thống nhất.',
      'Tên thư mục phải giống nhau.',
      'Tên thư mục phải có số.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Cấu trúc cây thư mục hợp lí cần đặt tên ngắn gọn, rõ nghĩa và thống nhất theo cách phân loại để dễ quản lí và tìm kiếm.',
  },
  {
    id: 't5_hk1_11',
    text: 'Cách ghi nguồn đúng một đoạn thơ không rõ tên tác giả là?',
    options: [
      'Nguồn gốc đoạn thơ: Sưu tầm.',
      'Tác giả đoạn thơ: Nguyễn A',
      'Tác giả: Tên em',
      'Tác giả: Phỏng theo',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Khi sử dụng đoạn thơ hoặc tư liệu không rõ tên tác giả, em nên ghi "Nguồn gốc đoạn thơ: Sưu tầm." để đảm bảo trung thực và tôn trọng bản quyền.',
  },
  {
    id: 't5_hk1_12',
    text: 'Em có thể tham gia các nhóm học tập và câu lạc bộ học tập trên Internet với:',
    options: [
      'Bạn cùng lớp.',
      'Người lớn tuổi.',
      'Người lạ không rõ danh tính.',
      'Bạn không có nhu cầu học tập.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Em nên tham gia nhóm và câu lạc bộ học tập cùng bạn cùng lớp hoặc thầy cô quen biết, tránh tiếp xúc với người lạ không rõ danh tính.',
  },
  // 40 câu hỏi tương tự bám sát Vở bài tập Tin học 5 (Kết nối tri thức) — CHỈ từ Bài 1 đến Bài 8A
  // --- BÀI 1: Em có thể làm gì với máy tính? ---
  {
    id: 't5_hk1_13',
    text: 'Em có thể sử dụng loại phần mềm nào để tạo nội dung bao gồm văn bản, hình ảnh và trình bày sinh động nội dung đó trên màn hình?',
    options: [
      'Phần mềm luyện gõ bàn phím.',
      'Phần mềm xem video.',
      'Phần mềm trình chiếu.',
      'Phần mềm trò chơi.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Phần mềm trình chiếu giúp tạo các trang chiếu có văn bản, hình ảnh và trình bày sinh động trên màn hình.',
  },
  {
    id: 't5_hk1_14',
    text: 'Loại phần mềm nào cung cấp các bài kiểm tra tốc độ gõ phím, trò chơi và hoạt động tương tác giúp em cải thiện tốc độ và độ chính xác khi gõ bàn phím?',
    options: [
      'Phần mềm luyện gõ phím.',
      'Phần mềm trò chơi.',
      'Phần mềm xem video.',
      'Phần mềm trình chiếu.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Phần mềm luyện gõ phím cung cấp các bài tập, trò chơi và kiểm tra tốc độ gõ giúp em luyện gõ nhanh và chính xác.',
  },
  {
    id: 't5_hk1_15',
    text: 'Em có thể trình bày nội dung trên màn hình máy tính của mình cho người xem ở xa thông qua Internet bằng loại phần mềm nào?',
    options: [
      'Phần mềm trình chiếu.',
      'Phần mềm soạn thảo văn bản.',
      'Phần mềm họp trực tuyến.',
      'Máy tìm kiếm.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Phần mềm họp trực tuyến (như Google Meet, Zoom, Microsoft Teams) cho phép chia sẻ màn hình và trao đổi với người ở xa qua Internet.',
  },
  {
    id: 't5_hk1_16',
    text: 'Em truy cập trang web nào sau đây để xem thông tin chính thức từ Hội đồng Đội Trung ương?',
    options: [
      'http://thieunien.vn.',
      'http://thieunhi.vn.',
      'http://thieunhivietnam.net.',
      'https://thieunhivietnam.vn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Địa chỉ trang web chính thức của Hội đồng Đội Trung ương là https://thieunhivietnam.vn.',
  },
  {
    id: 't5_hk1_17',
    text: 'Trên YouTube, em có thể làm được điều gì?',
    options: [
      'Tìm kiếm và đọc những câu chuyện dạng văn bản.',
      'Gọi điện và nhắn tin với người thân của mình.',
      'Tìm kiếm và xem video mà mình yêu thích.',
      'Chỉnh sửa văn bản như trong Microsoft Word.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'YouTube là nền tảng giúp em tìm kiếm và xem các video học tập, giải trí mà mình yêu thích.',
  },
  {
    id: 't5_hk1_18',
    text: 'Bạn Khoa điều khiển chú mèo di chuyển trong Scratch và vẽ hình ngôi sao. Bạn Khoa đang thực hiện công việc gì?',
    options: [
      'Xử lí hình ảnh.',
      'Lập trình máy tính.',
      'Tạo bài trình chiếu.',
      'Chia sẻ thông tin.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Điều khiển nhân vật bằng các khối lệnh trong Scratch để thực hiện nhiệm vụ là công việc lập trình máy tính.',
  },
  // --- BÀI 2: Tìm kiếm thông tin trên website ---
  {
    id: 't5_hk1_19',
    text: 'Phát biểu nào sau đây đúng về cách sắp xếp thông tin trên các website?',
    options: [
      'Thông tin trên website thường được sắp xếp ngẫu nhiên.',
      'Thông tin trên website thường được sắp xếp theo chủ đề.',
      'Các chủ đề của website không bao giờ hiển thị trên trang chủ.',
      'Không thể tìm thông tin theo chủ đề trên website.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thông tin trên website thường được sắp xếp theo các chủ đề và đặt ở phần đầu trang chủ để dễ tìm kiếm.',
  },
  {
    id: 't5_hk1_20',
    text: 'Để tìm kiếm thông tin trên một website, em có thể sử dụng cách nào?',
    options: [
      'Duyệt theo các chủ đề hoặc sử dụng chức năng tìm kiếm của website.',
      'Chỉ có thể tắt máy tính và mở lại.',
      'Mở phần mềm Paint để gõ từ khóa.',
      'Mở phần mềm soạn thảo văn bản Word.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Để tìm thông tin trên website, em có thể duyệt theo các chủ đề hoặc nhập từ khóa vào ô tìm kiếm của website.',
  },
  {
    id: 't5_hk1_21',
    text: 'Phát biểu nào sau đây SAI về việc chia sẻ thông tin lưu trên máy tính?',
    options: [
      'Có thể chia sẻ thông tin nhờ mạng máy tính.',
      'Có thể chia sẻ bằng cách sao chép vào các thiết bị lưu trữ di động như USB.',
      'Không thể chia sẻ thông tin bằng cách gửi qua thư điện tử.',
      'Có thể chia sẻ thông tin qua mạng xã hội với người đáng tin cậy.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Em hoàn toàn có thể chia sẻ thông tin lưu trên máy tính bằng cách đính kèm và gửi qua thư điện tử.',
  },
  {
    id: 't5_hk1_22',
    text: 'Phát biểu nào sau đây SAI khi em sử dụng USB để sao chép và chia sẻ tệp?',
    options: [
      'Có thể sao chép tệp vào USB rồi chuyển cho người cần.',
      'Sau khi kết nối USB vào thân máy tính, máy tính coi USB như một ổ đĩa.',
      'Sau khi sao chép tệp, cần ngắt kết nối USB khỏi máy tính đúng cách.',
      'Sau khi sao chép tệp, chỉ cần rút thẳng USB ra khỏi thân máy tính.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Không nên rút thẳng USB khi chưa ngắt kết nối đúng cách vì có thể làm hỏng dữ liệu hoặc hỏng USB.',
  },
  {
    id: 't5_hk1_23',
    text: 'Trên giao diện của một website (như thieunhivietnam.vn), muốn nhanh chóng quay trở lại trang đầu tiên của website, em nháy chuột vào:',
    options: [
      'Nút về trang chủ (Trang chủ).',
      'Ô nhập từ khóa tìm kiếm.',
      'Nút đóng trình duyệt.',
      'Biểu tượng thùng rác.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Nút "Trang chủ" (hoặc biểu trưng của website) giúp em nhanh chóng quay lại trang đầu tiên của website.',
  },
  // --- BÀI 3: Tìm kiếm thông tin trong giải quyết vấn đề ---
  {
    id: 't5_hk1_24',
    text: 'Phát biểu nào sau đây SAI về vai trò của thông tin trong giải quyết vấn đề?',
    options: [
      'Thông tin rất quan trọng trong việc đưa ra quyết định và giải quyết vấn đề.',
      'Thông tin không quan trọng trong việc đưa ra quyết định và giải quyết vấn đề.',
      'Có đủ thông tin sẽ giúp em giải quyết vấn đề tốt hơn.',
      'Thu thập, tìm kiếm thông tin liên quan đến vấn đề cần giải quyết là cần thiết.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thông tin có vai trò rất quan trọng; có thông tin đầy đủ và chính xác sẽ giúp em đưa ra quyết định và giải quyết vấn đề tốt hơn.',
  },
  {
    id: 't5_hk1_25',
    text: 'Để quyết định có nên tham gia Cuộc thi giải Toán qua mạng Violympic hay không, em cần tìm kiếm thông tin nào?',
    options: [
      'Chỉ cần biết màu sắc trang bìa sách Toán.',
      'Mục đích, thời gian diễn ra, nội dung kiến thức và đối tượng tham gia thi.',
      'Số lượng bàn ghế trong phòng học.',
      'Địa chỉ một cửa hàng đồ chơi gần nhà.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Để quyết định tham gia cuộc thi, em cần biết rõ mục đích, thời gian, nội dung kiến thức và đối tượng được tham gia.',
  },
  {
    id: 't5_hk1_26',
    text: 'Khi làm việc nhóm, để công việc đạt hiệu quả tốt nhất, các bạn cần thảo luận và phân công công việc dựa vào:',
    options: [
      'Điểm mạnh của mỗi người.',
      'Ai đến muộn nhất thì làm hết.',
      'Chọn ngẫu nhiên không cần bàn bạc.',
      'Giao toàn bộ cho trưởng nhóm làm.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Khi làm việc nhóm, cần thảo luận và phân công công việc dựa vào điểm mạnh của từng bạn để phát huy tốt nhất năng lực.',
  },
  {
    id: 't5_hk1_27',
    text: 'Khi được phân công vào nhóm trang trí lớp trong ngày đại hội chi đội, việc làm nào sau đây KHÔNG hợp lí?',
    options: [
      'Họp nhóm để liệt kê ra danh sách các công việc cần làm.',
      'Bạn nào khéo tay thì cắm hoa, bạn nào vẽ đẹp thì trang trí bảng.',
      'Phân công công việc dựa vào điểm mạnh của từng bạn.',
      'Ai thích làm gì thì làm, các việc còn lại để trưởng nhóm làm.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Mọi thành viên cần có tinh thần trách nhiệm, hợp tác và giúp đỡ nhau thay vì dồn hết việc cho trưởng nhóm.',
  },
  // --- BÀI 4: Cây thư mục ---
  {
    id: 't5_hk1_28',
    text: 'Thư mục và tệp lưu trữ trong máy tính thường được sắp xếp theo cấu trúc nào?',
    options: [
      'Cấu trúc tròn.',
      'Cấu trúc cây.',
      'Cấu trúc ngẫu nhiên.',
      'Cấu trúc bậc thang.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thư mục và tệp trên máy tính được tổ chức theo cấu trúc cây, giúp quản lí và tìm kiếm dễ dàng.',
  },
  {
    id: 't5_hk1_29',
    text: 'Công cụ tìm kiếm thư mục và tệp thường nằm ở vị trí nào trong cửa sổ File Explorer?',
    options: [
      'Góc dưới, bên trái cửa sổ.',
      'Góc trên, bên phải cửa sổ thư mục.',
      'Ở chính giữa màn hình nền.',
      'Trong thanh chọn màu của Paint.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Ô tìm kiếm tệp và thư mục nằm ở góc trên, bên phải của cửa sổ File Explorer.',
  },
  {
    id: 't5_hk1_30',
    text: 'Công cụ tìm kiếm thư mục và tệp trên máy tính hữu ích nhất trong trường hợp nào?',
    options: [
      'Khi em chỉ nhớ tên hoặc một phần tên tệp mà không nhớ vị trí lưu.',
      'Khi em muốn tăng tốc độ đường truyền Internet.',
      'Khi em muốn vẽ một ngôi nhà bằng phần mềm Paint.',
      'Khi em muốn tắt nguồn máy tính.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Công cụ tìm kiếm rất hữu ích khi em nhớ tên (hoặc một phần tên) tệp/thư mục nhưng quên mất nó nằm ở thư mục nào.',
  },
  {
    id: 't5_hk1_31',
    text: 'Khi em đang mở thư mục Tep-Hinh-Anh (nằm trong D:\\Bai-tap-nhom), nếu nhập từ khóa "Thamquan" vào ô tìm kiếm rồi nhấn Enter thì công cụ tìm kiếm sẽ tìm ở đâu?',
    options: [
      'Chỉ tìm trên mạng Internet.',
      'Trong thư mục Tep-Hinh-Anh.',
      'Trong phần mềm Microsoft Word.',
      'Trong thư mục Tep-Am-Thanh.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Công cụ tìm kiếm trong File Explorer sẽ tìm kiếm tệp và thư mục bên trong thư mục hiện tại đang mở (Tep-Hinh-Anh).',
  },
  {
    id: 't5_hk1_32',
    text: 'Để có được cấu trúc cây thư mục hợp lí, em cần phân loại các tệp theo những tiêu chí nào?',
    options: [
      'Chỉ dựa vào kích thước màn hình máy tính.',
      'Theo các tiêu chí như thời gian, nội dung, loại tệp, người sở hữu,...',
      'Đặt tất cả các tệp chung vào một thư mục duy nhất.',
      'Xóa bớt các tệp không thích để thư mục trống.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Phân loại tệp theo thời gian, nội dung, loại tệp (ảnh, âm thanh, văn bản...) hoặc người sở hữu giúp cây thư mục gọn gàng, dễ tìm.',
  },
  {
    id: 't5_hk1_33',
    text: 'Nếu thư mục Bai-tap-nhom nằm ở ổ đĩa D:, bên trong có thư mục Tep-Hinh-Anh chứa thư mục con Anh-Khai-Giang, đường dẫn đúng để mở tệp ảnh khai giảng là:',
    options: [
      'D:\\Bai-tap-nhom\\Tep-Trinh-Chieu.',
      'C:\\Bai-tap-nhom\\Tep-Trinh-Chieu.',
      'C:\\Bai-tap-nhom\\Tep-Hinh-Anh\\Anh-Khai-Giang.',
      'D:\\Bai-tap-nhom\\Tep-Hinh-Anh\\Anh-Khai-Giang.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Đường dẫn phải bắt đầu đúng từ ổ đĩa D:, tiếp theo là Bai-tap-nhom, Tep-Hinh-Anh và Anh-Khai-Giang.',
  },
  // --- BÀI 5: Bản quyền nội dung thông tin ---
  {
    id: 't5_hk1_34',
    text: 'Bản quyền nội dung thông tin được hiểu là gì?',
    options: [
      'Là quyền của tác giả cho phép hoặc không cho phép người khác sử dụng nội dung thông tin do mình tạo ra.',
      'Là quyền được sao chép mọi tài liệu trên mạng mà không cần xin phép.',
      'Là quyền được đọc trộm tin nhắn của bạn bè.',
      'Là quyền được tự ý sửa tên tác giả trên sản phẩm của người khác.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Bản quyền nội dung thông tin là quyền của tác giả cho phép hoặc không cho phép người khác sử dụng nội dung thông tin đó.',
  },
  {
    id: 't5_hk1_35',
    text: 'Khi sử dụng nội dung thông tin bằng cách diễn đạt lại (dựa theo ý tác giả gốc), em cần làm gì?',
    options: [
      'Ghi tên mình là tác giả duy nhất.',
      'Không cần ghi chú gì cả.',
      'Ghi "Phỏng theo" (ghi rõ nguồn gốc thông tin).',
      'Xóa hết thông tin liên quan đến tác giả cũ.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Khi sử dụng nội dung thông tin bằng cách diễn đạt lại, em cần ghi rõ "Phỏng theo" để tôn trọng bản quyền tác giả.',
  },
  {
    id: 't5_hk1_36',
    text: 'Theo bài tập bản quyền nội dung thông tin, tác giả của truyện "Dế mèn phiêu lưu kí" là ai?',
    options: [
      'Trần Đăng Khoa.',
      'Phong Nhã.',
      'Minh Chính.',
      'Tô Hoài.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Truyện "Dế mèn phiêu lưu kí" là tác phẩm của nhà văn Tô Hoài.',
  },
  {
    id: 't5_hk1_37',
    text: 'Tác giả của bài thơ "Hạt gạo làng ta" là ai?',
    options: [
      'Trần Đăng Khoa.',
      'Tô Hoài.',
      'Phong Nhã.',
      'Minh Chính.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Bài thơ "Hạt gạo làng ta" do nhà thơ Trần Đăng Khoa sáng tác. (Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng: Phong Nhã; Đi học: Minh Chính.)',
  },
  {
    id: 't5_hk1_38',
    text: 'Khi sử dụng bức tranh vẽ của bạn Khang Minh lớp 5A1 trong bài trình chiếu, em nên ghi nguồn như thế nào cho phù hợp?',
    options: [
      'Không cần ghi nguồn vì là bạn cùng trường.',
      'Ghi nguồn: Tác giả Khang Minh, lớp 5A1.',
      'Ghi nguồn: Tác giả là em.',
      'Ghi nguồn: Không cần xin phép.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Cần xin phép bạn và ghi rõ nguồn tranh vẽ do bạn Khang Minh, lớp 5A1 thực hiện để tôn trọng quyền tác giả.',
  },
  {
    id: 't5_hk1_39',
    text: 'Tình huống nào sau đây thể hiện sự THIẾU tôn trọng bản quyền hoặc tính riêng tư của người khác?',
    options: [
      'Ghi rõ địa chỉ trang web khi lấy nội dung trên trang đó vào bài trình chiếu.',
      'Ghi rõ tên người chụp ảnh khi gửi ảnh làm bài tập nhóm.',
      'Lấy bức tranh nổi tiếng vẽ lại, ghi tên mình rồi đăng lên mạng xã hội.',
      'Chỉ đọc thư điện tử hoặc tin nhắn của người khác khi được họ cho phép.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Vẽ lại tranh nổi tiếng của người khác rồi ghi tên mình là tác giả là hành vi thiếu tôn trọng bản quyền.',
  },
  // --- BÀI 6: Định dạng kí tự và bố trí hình ảnh trong văn bản ---
  {
    id: 't5_hk1_40',
    text: 'Định dạng kí tự trong văn bản bao gồm các thao tác nào sau đây?',
    options: [
      'Chỉ định dạng cỡ chữ và màu chữ.',
      'Chỉ định dạng cỡ chữ, phông chữ và màu chữ.',
      'Định dạng cỡ chữ, phông chữ, kiểu chữ và màu chữ.',
      'Chỉ định dạng kiểu chữ đậm, nghiêng, gạch chân.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Định dạng kí tự đầy đủ gồm 4 yếu tố: phông chữ, cỡ chữ, kiểu chữ và màu chữ.',
  },
  {
    id: 't5_hk1_41',
    text: 'Trong phần mềm soạn thảo văn bản, nút lệnh chữ I (Italic) dùng để định dạng kiểu chữ gì?',
    options: [
      'Kiểu chữ đậm.',
      'Kiểu chữ nghiêng.',
      'Kiểu chữ gạch chân.',
      'Đổi màu chữ.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Nút lệnh I (Italic) dùng để định dạng kiểu chữ nghiêng trong văn bản.',
  },
  {
    id: 't5_hk1_42',
    text: 'Trong phần mềm soạn thảo văn bản, nút lệnh chữ U có gạch ngang bên dưới (Underline) dùng để làm gì?',
    options: [
      'Tạo kiểu chữ gạch chân.',
      'Tăng cỡ chữ lớn hơn.',
      'Sao chép văn bản.',
      'Xóa đoạn văn bản đang chọn.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Nút lệnh U (Underline) dùng để tạo kiểu chữ gạch chân cho phần văn bản được chọn.',
  },
  {
    id: 't5_hk1_43',
    text: 'Trong Word, cách bố trí hình ảnh nào giúp hình có dạng khung vuông/hình chữ nhật và chữ chạy quanh hình?',
    options: [
      'Inline with text.',
      'Square.',
      'Behind of text.',
      'Front of text.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Kiểu bố trí Square đặt hình ảnh trong khung vuông/chữ nhật và văn bản chạy bao quanh xung quanh hình.',
  },
  {
    id: 't5_hk1_44',
    text: 'Cách bố trí hình ảnh nào đặt hình ảnh cùng hàng với chữ (có thể coi hình như một kí tự)?',
    options: [
      'Top and Bottom.',
      'Behind of text.',
      'Front of text.',
      'Inline with text.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Inline with text đặt hình ảnh nằm cùng hàng với dòng chữ, giống như một kí tự văn bản.',
  },
  // --- BÀI 7: Thực hành soạn thảo văn bản ---
  {
    id: 't5_hk1_45',
    text: 'Trong khi nhập văn bản, nếu gõ nhầm hoặc sai thì em sử dụng phím nào để xóa kí tự?',
    options: [
      'Phím Delete hoặc phím Backspace.',
      'Phím Shift hoặc phím Ctrl.',
      'Phím Esc hoặc phím Tab.',
      'Phím Enter hoặc phím Spacebar.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Phím Backspace xóa kí tự bên trái con trỏ soạn thảo; phím Delete xóa kí tự bên phải con trỏ.',
  },
  {
    id: 't5_hk1_46',
    text: 'Để gõ một chữ hoa khi soạn thảo văn bản, em nhấn giữ phím nào và đồng thời gõ phím chữ?',
    options: [
      'Phím Backspace.',
      'Phím Delete.',
      'Phím Shift.',
      'Phím Esc.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Nhấn giữ phím Shift kết hợp gõ phím chữ sẽ cho chữ in hoa.',
  },
  {
    id: 't5_hk1_47',
    text: 'Trong phần mềm soạn thảo văn bản, để chèn hình ảnh có sẵn trên máy tính em mở dải lệnh Insert và chọn nút lệnh nào trong nhóm Illustrations?',
    options: [
      'Shapes.',
      'Pictures.',
      'Chart.',
      'Table.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Nút lệnh Pictures trong nhóm Illustrations của thẻ Insert dùng để chèn tệp hình ảnh từ máy tính.',
  },
  {
    id: 't5_hk1_48',
    text: 'Để lưu văn bản đang soạn thảo trong Word, em có thể nhấn tổ hợp phím nào?',
    options: [
      'Ctrl + S.',
      'Ctrl + P.',
      'Ctrl + X.',
      'Ctrl + Z.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Nhấn Ctrl + S (hoặc chọn File → Save, hoặc nháy nút biểu tượng đĩa mềm Save) dùng để lưu văn bản.',
  },
  // --- BÀI 8A: Làm quen với phần mềm đồ họa ---
  {
    id: 't5_hk1_49',
    text: 'Phần mềm đồ họa Microsoft Paint giúp em làm gì?',
    options: [
      'Cung cấp các công cụ soạn thảo văn bản để tạo ra văn bản.',
      'Cung cấp các công cụ tạo bài trình bày để tạo ra bài trình chiếu.',
      'Cung cấp các công cụ vẽ hình, chỉnh sửa hình để tạo ra sản phẩm đồ họa.',
      'Cung cấp các công cụ lập trình để tạo ra chương trình máy tính.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Phần mềm đồ họa cung cấp các công cụ vẽ hình, tô màu, chỉnh sửa hình để tạo ra các sản phẩm đồ họa.',
  },
  {
    id: 't5_hk1_50',
    text: 'Ba thành phần chính thường có trên màn hình làm việc của phần mềm đồ họa Microsoft Paint là:',
    options: [
      'Hộp công cụ và các lệnh, Hộp màu, Trang vẽ.',
      'Thanh địa chỉ web, Con trỏ soạn thảo, Bảng tính.',
      'Trang chiếu, Danh sách slide, Ô tìm kiếm.',
      'Cây thư mục, Thùng rác, Thanh tác vụ.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Màn hình làm việc của phần mềm đồ họa Paint gồm 3 vùng chính: Hộp công cụ và các lệnh, Hộp màu (Colors) và Trang vẽ.',
  },
  {
    id: 't5_hk1_51',
    text: 'Trong phần mềm đồ họa Microsoft Paint, nút lệnh Rotate dùng để thực hiện chức năng nào?',
    options: [
      'Tô màu cho hình.',
      'Viết chữ vào tranh.',
      'Quay hình vẽ.',
      'Vẽ đường cong.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Công cụ Rotate trong Paint dùng để quay hoặc lật hình vẽ theo các hướng khác nhau.',
  },
  {
    id: 't5_hk1_52',
    text: 'Trong phần mềm Paint, khi vẽ bánh sinh nhật bằng hình chữ nhật bo góc (Rounded Rectangle), muốn tô đặc màu bên trong hình em nháy vào mũi tên cạnh công cụ Fill và chọn:',
    options: [
      'No fill.',
      'Solid color.',
      'Select.',
      'Crop.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Khi chọn Fill → Solid color, phần mềm Paint sẽ tô kín màu đặc (Color 2) vào bên trong hình vẽ.',
  },
  {
    id: 't5_hk1_53',
    text: 'Máy tính để bàn có cấu hình mạnh, tốc độ xử lí cao, thường dùng để chơi trò chơi đồ họa nặng được gọi là gì?',
    options: [
      'Máy tính bỏ túi.',
      'PC gaming.',
      'Đồng hồ thông minh.',
      'Máy in laser.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'PC gaming là máy tính để bàn được thiết kế với tốc độ và khả năng xử lí đồ họa cao, chuyên phục vụ việc chơi trò chơi.',
  },
  {
    id: 't5_hk1_54',
    text: 'Khi muốn tìm xem phim hoạt hình yêu thích trên Internet, địa chỉ trang web nào sau đây KHÔNG phù hợp?',
    options: [
      'www.youtube.com',
      'www.netflix.com',
      'www.microsoft.com',
      'fptplay.vn',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trang web www.microsoft.com là trang thông tin và phần mềm của hãng Microsoft, không phải trang web chuyên xem phim hoạt hình.',
  },
  {
    id: 't5_hk1_55',
    text: 'Phát biểu nào sau đây đúng khi em muốn tìm một tệp hoặc thư mục đã lưu trong máy tính của mình?',
    options: [
      'Có thể dùng máy tìm kiếm Google để tìm tệp lưu riêng trong ổ đĩa D: của máy tính.',
      'Không thể dùng công cụ tìm kiếm trên Internet để tìm tệp và thư mục lưu trong máy tính.',
      'Chỉ cần đổi tên máy tính thì tệp sẽ tự động hiện lên.',
      'Mọi tệp trong máy tính đều phải tải từ Internet mỗi khi muốn tìm.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Để tìm tệp và thư mục lưu trong máy tính, em phải sử dụng công cụ tìm kiếm của File Explorer chứ không dùng công cụ tìm kiếm trên Internet.',
  },
  {
    id: 't5_hk1_56',
    text: 'Theo bài học về bản quyền nội dung thông tin, tác giả sáng tác bài hát “Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng” là nhạc sĩ nào?',
    options: [
      'Phong Nhã.',
      'Tô Hoài.',
      'Trần Đăng Khoa.',
      'Nguyễn Du.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Bài hát thiếu nhi nổi tiếng “Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng” do nhạc sĩ Phong Nhã sáng tác.',
  },
  {
    id: 't5_hk1_57',
    text: 'Trong Word, kiểu bố trí hình ảnh nào đặt hình ảnh trên một phần riêng biệt, chữ chỉ nằm phía trên và phía dưới chứ không nằm cùng hàng với hình?',
    options: [
      'In Line with Text.',
      'Square.',
      'Top and Bottom.',
      'Behind Text.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Kiểu bố trí Top and Bottom giữ hình ảnh tách riêng, văn bản được đẩy lên phía trên và xuống phía dưới hình ảnh.',
  },
  {
    id: 't5_hk1_58',
    text: 'Trong Word, kiểu bố trí hình ảnh nào đặt hình ảnh nằm chìm phía dưới (làm nền) cho các dòng chữ?',
    options: [
      'Behind Text.',
      'In Front of Text.',
      'Top and Bottom.',
      'Square.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Kiểu Behind Text đặt hình ảnh nằm phía dưới lớp văn bản, thường dùng khi muốn chèn hình mờ làm nền.',
  },
  {
    id: 't5_hk1_59',
    text: 'Trên máy tính chạy hệ điều hành Windows, để chụp nhanh một vùng bất kì trên màn hình nhằm chèn vào văn bản, em có thể nhấn tổ hợp phím nào?',
    options: [
      'Windows + Shift + S.',
      'Ctrl + S.',
      'Ctrl + B.',
      'Alt + Tab.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Tổ hợp phím Windows + Shift + S mở công cụ chụp màn hình nhanh trên Windows để chọn và sao chép vùng ảnh cần chèn vào văn bản.',
  },
  {
    id: 't5_hk1_60',
    text: 'Trong hộp màu (Colors) của phần mềm đồ họa Microsoft Paint, Màu 1 (Color 1) và Màu 2 (Color 2) có ý nghĩa gì?',
    options: [
      'Màu 1 là màu nét vẽ, Màu 2 là màu nền hoặc màu tô bên trong hình.',
      'Màu 1 chỉ dùng để xóa tranh, Màu 2 chỉ dùng để viết chữ.',
      'Màu 1 là màu trang web, Màu 2 là màu chữ trong Word.',
      'Hai ô màu luôn luôn phải giống hệt nhau.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trong Microsoft Paint, Color 1 được dùng cho nét vẽ, đường viền và chữ; Color 2 dùng làm màu nền hoặc màu tô bên trong hình vẽ.',
  },
];

export const grade5CongNghe: Question[] = [
  // === 7 CÂU HỎI ĐỀ THI CHÍNH THỨC (TỪ ẢNH ĐÍNH KÈM) ===
  {
    id: 'cn5_hk1_1',
    text: 'Vai trò của sản phẩm công nghệ là gì?',
    options: [
      'Mang lại sự tiện nghi.',
      'Đáp ứng nhu cầu đa dạng của con người.',
      'Nâng cao năng suất lao động.',
      'Mang lại sự tiện nghi, đáp ứng nhu cầu đa dạng của con người, nâng cao năng suất lao động.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Sản phẩm công nghệ giúp mang lại sự tiện nghi, đáp ứng nhu cầu đa dạng của con người và nâng cao năng suất lao động.',
  },
  {
    id: 'cn5_hk1_2',
    text: 'Biểu tượng trạng thái điện thoại pin yếu là:',
    options: [
      'Biểu tượng pin vạch đỏ (Pin yếu)',
      'Biểu tượng pin có tia sét vàng (Đang sạc pin)',
      'Biểu tượng máy bay màu cam (Chế độ máy bay)',
      'Biểu tượng cột sóng xanh lá (Mức sóng điện thoại)',
    ],
    optionImages: [
      { src: '/assets/cn5_q2/icon_a.png', alt: 'Biểu tượng pin yếu vạch đỏ', label: 'Pin yếu' },
      { src: '/assets/cn5_q2/icon_b.png', alt: 'Biểu tượng pin có tia sét vàng', label: 'Đang sạc pin' },
      { src: '/assets/cn5_q2/icon_c.png', alt: 'Biểu tượng máy bay màu cam', label: 'Chế độ máy bay' },
      { src: '/assets/cn5_q2/icon_d.png', alt: 'Biểu tượng cột sóng màu xanh lá', label: 'Mức sóng điện thoại' },
    ],
    correctAnswerIndex: 0,
    explanation:
      'Hình A là biểu tượng pin yếu (còn một vạch đỏ). Hình B là đang sạc pin, hình C là chế độ máy bay và hình D là mức sóng điện thoại.',
  },
  {
    id: 'cn5_hk1_3',
    text: 'Chiếc ô tô của Các Ben được hoàn thiện và cấp bằng sáng chế vào năm nào?',
    options: [
      'Năm 1885.',
      'Năm 1886.',
      'Năm 1887.',
      'Năm 1888.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Đầu năm 1886, chiếc ô tô của nhà sáng chế người Đức Các Ben (Karl Benz) được hoàn thiện và cấp bằng sáng chế.',
  },
  {
    id: 'cn5_hk1_4',
    text: 'Để thiết kế một sản phẩm, em cần thực hiện mấy bước chính?',
    options: [
      'Hai bước.',
      'Ba bước.',
      'Bốn bước.',
      'Năm bước.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Để thiết kế một sản phẩm cần 4 bước chính: Hình thành ý tưởng về sản phẩm; Vẽ phác thảo và lựa chọn vật liệu, dụng cụ; Làm sản phẩm mẫu; Đánh giá và hoàn thiện sản phẩm.',
  },
  {
    id: 'cn5_hk1_5',
    text: 'Sản phẩm công nghệ nào sau đây giúp con người đi lại thuận tiện hơn?',
    options: [
      'Xe đạp, tủ lạnh.',
      'Quạt điện, đèn học.',
      'Máy bay, ô tô.',
      'Xe máy, máy tính.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Máy bay và ô tô đều là các phương tiện giao thông giúp con người đi lại nhanh chóng và thuận tiện hơn.',
  },
  {
    id: 'cn5_hk1_6',
    text: 'Khi đánh giá sản phẩm này, em sẽ nhận xét gì về thiết kế của nó?',
    image: {
      src: '/assets/cn5_q6/table.png',
      alt: 'Hình vẽ chiếc bàn bị gãy chân và rung lắc không chắc chắn',
    },
    options: [
      'Đảm bảo tính thẩm mĩ cao.',
      'Tiện dụng, di chuyển gọn lẹ.',
      'Không đảm bảo tính an toàn.',
      'Tiết kiệm vật liệu và thời gian.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Chiếc bàn có chân bị gãy và rung lắc nên không chắc chắn, không đảm bảo tính an toàn khi sử dụng.',
  },
  {
    id: 'cn5_hk1_7',
    text: 'Ý nào sau đây không đúng khi nói về mô tả về đồng hồ đồ chơi đeo tay?',
    options: [
      'Nhiều màu sắc, cầu kì và sang trọng.',
      'Dụng cụ là kéo, hồ dán, màu vẽ.',
      'Vật liệu là giấy bìa.',
      'Yêu cầu đúng hình dạng, chắc chắn, thẩm mĩ.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo SGK Công nghệ 5 (Bài 4), mô tả sản phẩm đồng hồ đồ chơi đeo tay gồm: yêu cầu đúng hình dạng, chắc chắn, thẩm mĩ; vật liệu là giấy bìa; dụng cụ là kéo, hồ dán, màu vẽ.',
  },

  // === BÀI 1: VAI TRÒ CỦA CÔNG NGHỆ (10 CÂU) ===
  {
    id: 'cn5_hk1_8',
    text: 'Trong Hình 1 (Bài 1, SGK Công nghệ 5), sản phẩm nào giúp tăng năng suất lao động trong sản xuất nông nghiệp?',
    options: [
      'Xe đạp.',
      'Máy cày.',
      'Hoa và cây cảnh.',
      'Máy nghe nhạc.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Máy cày giúp con người làm đất nhanh hơn, giảm sức lao động và nâng cao năng suất lao động trong nông nghiệp.',
  },
  {
    id: 'cn5_hk1_9',
    text: 'Ngoài việc nâng cao năng suất lao động và đáp ứng nhu cầu đời sống, sản phẩm công nghệ còn giúp gì cho môi trường?',
    options: [
      'Tăng lượng rác thải nhựa trong nhà ở.',
      'Làm nguồn nước sông, hồ trở nên đục hơn.',
      'Xử lí các vấn đề môi trường, tạo môi trường sống trong lành.',
      'Ngăn cản cây xanh thực hiện quang hợp.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo ghi nhớ Bài 1, sản phẩm công nghệ còn giúp xử lí các vấn đề môi trường, tạo ra môi trường sống trong lành và thuận tiện cho con người.',
  },
  {
    id: 'cn5_hk1_10',
    text: 'Trong quy trình công nghệ sản xuất giấy (Hình 2, Bài 1), công đoạn nào có thể gây ảnh hưởng xấu đến môi trường nếu không xử lí?',
    options: [
      'Cắt giấy theo khuôn.',
      'Sắp xếp giấy thành tập.',
      'Đóng gói sản phẩm giấy hoàn thiện.',
      'Nước thải chưa qua xử lí sau công đoạn ngâm hóa chất.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Trong sơ đồ sản xuất giấy, sau bước ngâm hóa chất có phát sinh nước thải chưa qua xử lí; nếu xả trực tiếp sẽ gây ô nhiễm môi trường.',
  },
  {
    id: 'cn5_hk1_11',
    text: 'Khi bạn hỏi “5 234 × 10 bằng bao nhiêu?” mà học sinh lập tức phải lấy máy tính ra bấm, đó là ví dụ về mặt trái nào của công nghệ?',
    options: [
      'Lệ thuộc vào sản phẩm công nghệ.',
      'Mất an toàn thông tin.',
      'Hạn chế giao tiếp trực tiếp.',
      'Ô nhiễm môi trường.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Các phép tính nhẩm đơn giản như nhân với 10 nhưng vẫn phụ thuộc vào máy tính thể hiện sự lệ thuộc vào sản phẩm công nghệ, làm giảm tư duy.',
  },
  {
    id: 'cn5_hk1_12',
    text: 'Cả gia đình ngồi cùng phòng khách nhưng mỗi người chỉ nhìn vào điện thoại, máy tính bảng của riêng mình là biểu hiện của mặt trái nào?',
    options: [
      'Tăng năng suất lao động.',
      'Hạn chế giao tiếp trực tiếp của con người.',
      'Cải thiện môi trường sống.',
      'Mất an toàn thông tin tài khoản.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Việc mỗi người tập trung quá nhiều vào thiết bị công nghệ khi ở cạnh nhau sẽ làm hạn chế giao tiếp trực tiếp giữa các thành viên.',
  },
  {
    id: 'cn5_hk1_13',
    text: 'Kẻ xấu lợi dụng máy tính và mạng để đánh cắp dữ liệu, mật khẩu là ví dụ về mặt trái nào khi sử dụng công nghệ?',
    options: [
      'Lệ thuộc vào sản phẩm công nghệ.',
      'Ảnh hưởng đến tư thế ngồi.',
      'Mất an toàn thông tin.',
      'Tăng chi phí mua giấy viết.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Mất an toàn thông tin là một trong những mặt trái cần cảnh giác khi sử dụng công nghệ và Internet không đúng cách.',
  },
  {
    id: 'cn5_hk1_14',
    text: 'Ngồi chơi điện tử trên máy tính liên tục nhiều giờ liền dẫn tới mặt trái nào sau đây?',
    options: [
      'Giúp mắt sáng hơn và cơ thể dẻo dai.',
      'Tăng khả năng sáng tạo nhanh chóng.',
      'Làm giảm lượng điện tiêu thụ trong nhà.',
      'Ảnh hưởng đến sức khỏe người dùng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Sử dụng máy tính, điện thoại quá lâu không nghỉ sẽ ảnh hưởng xấu đến mắt, cột sống và sức khỏe nói chung.',
  },
  {
    id: 'cn5_hk1_15',
    text: 'Sản phẩm công nghệ nào sau đây giúp nâng cao năng suất lao động trong nhà máy sản xuất đồ uống?',
    options: [
      'Máy đóng nút chai.',
      'Đèn ngủ để bàn.',
      'Đồng hồ đeo tay.',
      'Bình tưới cây bằng tay.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Máy đóng nút chai (Hình 1e, Bài 1) tự động đóng nút hàng loạt chai nhanh chóng, giúp tăng năng suất lao động trong nhà máy.',
  },
  {
    id: 'cn5_hk1_16',
    text: 'Trong quy trình sản xuất giấy ở Hình 2 (Bài 1), nguyên liệu ban đầu thường là:',
    options: [
      'Cát trắng và xi măng.',
      'Tre, nứa, gỗ.',
      'Sắt, thép, nhôm.',
      'Nhựa tái chế và cao su.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo sơ đồ Hình 2 (trang 7 SGK), nguyên liệu của quy trình sản xuất giấy là tre, nứa, gỗ.',
  },
  {
    id: 'cn5_hk1_17',
    text: 'Nhận định nào sau đây KHÔNG đúng về việc sử dụng sản phẩm công nghệ?',
    options: [
      'Cần sử dụng công nghệ đúng cách và hợp lí.',
      'Sử dụng không hợp lí có thể làm giảm tư duy và sáng tạo.',
      'Sản phẩm công nghệ hoàn toàn không có bất kì mặt trái nào.',
      'Sản phẩm công nghệ đáp ứng nhu cầu đa dạng trong đời sống.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Bên cạnh vai trò tích cực, việc sử dụng công nghệ không đúng cách vẫn gây ra những mặt trái như lệ thuộc, giảm tư duy, hạn chế giao tiếp, hại sức khỏe và mất an toàn thông tin.',
  },

  // === BÀI 2: NHÀ SÁNG CHẾ (12 CÂU) ===
  {
    id: 'cn5_hk1_18',
    text: 'Sáng chế có vai trò gì đối với sự phát triển của công nghệ?',
    options: [
      'Làm công nghệ ngừng thay đổi và giữ nguyên như cũ.',
      'Làm cuộc sống con người trở nên bất tiện hơn.',
      'Ngăn cản việc cải tiến các sản phẩm đã có.',
      'Góp phần tạo ra sản phẩm mới, cải tiến sản phẩm và thúc đẩy công nghệ phát triển.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Sáng chế góp phần tạo ra sản phẩm mới, cải tiến sản phẩm (ví dụ từ vẽ bằng than củi sang bút chì), thúc đẩy công nghệ phát triển.',
  },
  {
    id: 'cn5_hk1_19',
    text: 'Ai là nhà sáng chế đã được cấp bằng sáng chế cho động cơ hơi nước vào năm 1784?',
    options: [
      'Giêm Oát (James Watt).',
      'Tô-mát Ê-đi-xơn (Thomas Edison).',
      'A-lếch-xan-đơ Gra-ham Beo (Alexander Graham Bell).',
      'Các Ben (Karl Benz).',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Năm 1784, kĩ sư người Xcốt-len Giêm Oát (James Watt) được cấp bằng sáng chế cho động cơ hơi nước.',
  },
  {
    id: 'cn5_hk1_20',
    text: 'Động cơ hơi nước của Giêm Oát được cấp bằng sáng chế năm 1784 đã mở ra thời kì nào trong lịch sử?',
    options: [
      'Thời kì đồ đá cũ.',
      'Thời đại máy hơi nước và cuộc cách mạng công nghiệp thế kỉ XIX.',
      'Thời đại chỉ sử dụng xe đạp và ngựa.',
      'Thời kì không còn sử dụng nhiên liệu.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Động cơ hơi nước do Giêm Oát sáng chế được sử dụng rộng rãi, mở ra thời đại máy hơi nước và cuộc cách mạng công nghiệp thế kỉ XIX.',
  },
  {
    id: 'cn5_hk1_21',
    text: 'Bóng đèn sợi đốt là sáng chế nổi tiếng của nhà phát minh nào và được cấp bằng sáng chế năm nào?',
    options: [
      'Giêm Oát – năm 1784.',
      'Các Ben – năm 1886.',
      'Tô-mát Ê-đi-xơn – năm 1879.',
      'A-lếch-xan-đơ Gra-ham Beo – năm 1876.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Tô-mát Ê-đi-xơn (người Mỹ) bắt đầu nghiên cứu tháng 3/1878 và nhận bằng sáng chế bóng đèn sợi đốt vào năm 1879.',
  },
  {
    id: 'cn5_hk1_22',
    text: 'Ai là nhà sáng chế ra chiếc điện thoại và nhận bằng sáng chế vào năm 1876?',
    options: [
      'Giêm Oát (James Watt).',
      'Tô-mát Ê-đi-xơn (Thomas Edison).',
      'Các Ben (Karl Benz).',
      'A-lếch-xan-đơ Gra-ham Beo (Alexander Graham Bell).',
    ],
    correctAnswerIndex: 3,
    explanation:
      'A-lếch-xan-đơ Gra-ham Beo (người Xcốt-len) được cấp bằng sáng chế cho chiếc điện thoại vào năm 1876.',
  },
  {
    id: 'cn5_hk1_23',
    text: 'Trước khi được cấp bằng sáng chế điện thoại (1876), năm 1874 A-lếch-xan-đơ Gra-ham Beo đã chế tạo thiết bị gì?',
    options: [
      'Một chiếc máy có thể truyền vài tin điện báo qua một đường dây.',
      'Chiếc ô tô chạy bằng xăng đầu tiên.',
      'Bóng đèn sợi đốt thắp sáng đường phố.',
      'Động cơ hơi nước tiết kiệm nhiên liệu.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Năm 1874, ông chế tạo máy truyền tin điện báo qua một đường dây; đến năm 1875 nghiên cứu truyền tiếng nói và năm 1876 được cấp bằng sáng chế điện thoại.',
  },
  {
    id: 'cn5_hk1_24',
    text: 'Nhà sáng chế Các Ben (Karl Benz) là kĩ sư cơ khí người nước nào?',
    options: [
      'Mỹ.',
      'Đức.',
      'Xcốt-len.',
      'Anh.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Các Ben (1844–1929) là một kĩ sư cơ khí người Đức, người đã thiết kế động cơ chạy bằng xăng và sáng chế chiếc ô tô được cấp bằng năm 1886.',
  },
  {
    id: 'cn5_hk1_25',
    text: 'Cặp ghép nào sau đây ĐÚNG giữa nhà sáng chế, sản phẩm và năm được cấp bằng sáng chế?',
    options: [
      'Giêm Oát – Bóng đèn sợi đốt – 1879.',
      'Các Ben – Điện thoại – 1876.',
      'Tô-mát Ê-đi-xơn – Bóng đèn sợi đốt – 1879.',
      'Gra-ham Beo – Ô tô – 1886.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Đúng thứ tự: Giêm Oát (động cơ hơi nước, 1784); Gra-ham Beo (điện thoại, 1876); Tô-mát Ê-đi-xơn (bóng đèn sợi đốt, 1879); Các Ben (ô tô, 1886).',
  },
  {
    id: 'cn5_hk1_26',
    text: 'Đức tính nào sau đây KHÔNG phải là đức tính cần có để trở thành nhà sáng chế?',
    options: [
      'Kiên trì, nhẫn nại.',
      'Tò mò khoa học, ham học hỏi.',
      'Không ngại thất bại, chịu khó quan sát.',
      'Nóng vội, dễ bỏ cuộc.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Nhà sáng chế cần kiên trì, ham tìm tòi học hỏi, tò mò khoa học, chịu khó quan sát và không ngại thất bại — không phải nóng vội.',
  },
  {
    id: 'cn5_hk1_27',
    text: 'Trong mục Thông tin cho em (Bài 2), chiếc máy tính điện tử đầu tiên có tên gọi là gì?',
    options: [
      'ENIAC.',
      'UNIVAC.',
      'Scratch.',
      'Windows.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'ENIAC (“Máy tính và tích hợp số điện tử”) được xem là máy tính điện tử đầu tiên có thể lập trình, hoàn thành năm 1946 tại Hoa Kỳ.',
  },
  {
    id: 'cn5_hk1_28',
    text: 'Chiếc máy tính điện tử ENIAC được hoàn thành vào năm nào và có khả năng thực hiện bao nhiêu phép cộng mỗi giây?',
    options: [
      'Năm 1886 – 500 phép cộng mỗi giây.',
      'Năm 1946 – 5 000 phép cộng mỗi giây.',
      'Năm 1943 – 50 phép cộng mỗi giây.',
      'Năm 1879 – 50 000 phép cộng mỗi giây.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'ENIAC được nghiên cứu từ năm 1943, hoàn thành năm 1946 và có thể thực hiện 5 000 phép cộng trong mỗi giây.',
  },
  {
    id: 'cn5_hk1_29',
    text: 'Ví dụ “vẽ bằng than củi” được thay thế và cải tiến thành “vẽ bằng bút chì” trong Bài 2 cho thấy điều gì?',
    options: [
      'Con người không cần sản phẩm mới nữa.',
      'Bút chì ra đời trước than củi.',
      'Sáng chế góp phần tạo ra sản phẩm mới tiện ích hơn.',
      'Than củi tốt hơn bút chì về mọi mặt.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Hình 2 (trang 10) minh họa sáng chế góp phần tạo ra sản phẩm mới (từ vẽ bằng than củi sang vẽ bằng bút chì).',
  },

  // === BÀI 3: TÌM HIỂU THIẾT KẾ (9 CÂU) ===
  {
    id: 'cn5_hk1_30',
    text: 'Trong 4 hoạt động: Sản xuất, Thiết kế, Vận hành/sử dụng, Bảo dưỡng/sửa chữa, hoạt động nào được thực hiện ĐẦU TIÊN để tạo ra sản phẩm công nghệ?',
    options: [
      'Sản xuất.',
      'Bảo dưỡng, sửa chữa.',
      'Vận hành, sử dụng.',
      'Thiết kế.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Muốn tạo ra sản phẩm công nghệ cần phải bắt đầu từ việc thiết kế sản phẩm.',
  },
  {
    id: 'cn5_hk1_31',
    text: 'Thiết kế sản phẩm công nghệ được hiểu là gì?',
    options: [
      'Quá trình sáng tạo để tạo ra sản phẩm đáp ứng tốt hơn nhu cầu của con người.',
      'Quá trình sửa chữa khi sản phẩm bị hỏng.',
      'Quá trình sử dụng sản phẩm hằng ngày trong gia đình.',
      'Quá trình đóng gói sản phẩm để bán.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo ghi nhớ Bài 3, thiết kế là quá trình sáng tạo để tạo ra sản phẩm đáp ứng tốt hơn nhu cầu của con người.',
  },
  {
    id: 'cn5_hk1_32',
    text: 'Thứ tự ĐÚNG của 4 bước chính khi thiết kế một sản phẩm là:',
    options: [
      'Làm sản phẩm mẫu → Vẽ phác thảo → Hình thành ý tưởng → Đánh giá và hoàn thiện.',
      'Hình thành ý tưởng → Vẽ phác thảo và lựa chọn vật liệu, dụng cụ → Làm sản phẩm mẫu → Đánh giá và hoàn thiện sản phẩm.',
      'Vẽ phác thảo → Đánh giá và hoàn thiện → Hình thành ý tưởng → Làm sản phẩm mẫu.',
      'Đánh giá và hoàn thiện → Làm sản phẩm mẫu → Vẽ phác thảo → Hình thành ý tưởng.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Quy trình 4 bước thiết kế: (1) Hình thành ý tưởng → (2) Vẽ phác thảo và lựa chọn vật liệu, dụng cụ → (3) Làm sản phẩm mẫu → (4) Đánh giá và hoàn thiện sản phẩm.',
  },
  {
    id: 'cn5_hk1_33',
    text: 'Bước 2 trong quy trình thiết kế một sản phẩm là gì?',
    options: [
      'Hình thành ý tưởng về sản phẩm.',
      'Làm sản phẩm mẫu.',
      'Vẽ phác thảo sản phẩm và lựa chọn vật liệu, dụng cụ.',
      'Đánh giá và hoàn thiện sản phẩm.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Sau bước 1 (Hình thành ý tưởng), bước 2 là vẽ phác thảo sản phẩm và lựa chọn vật liệu, dụng cụ.',
  },
  {
    id: 'cn5_hk1_34',
    text: 'Bước cuối cùng (Bước 4) trong quy trình thiết kế một sản phẩm là:',
    options: [
      'Hình thành ý tưởng về sản phẩm.',
      'Vẽ phác thảo sản phẩm.',
      'Lựa chọn vật liệu, dụng cụ.',
      'Đánh giá và hoàn thiện sản phẩm.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Bước 4 trong quy trình thiết kế là đánh giá và hoàn thiện sản phẩm mẫu.',
  },
  {
    id: 'cn5_hk1_35',
    text: 'Những chiếc đồng hồ (báo thức, treo tường, đeo tay, đồng hồ cát) có kiểu dáng và màu sắc khác nhau là nhờ hoạt động nào?',
    options: [
      'Hoạt động thiết kế.',
      'Hoạt động vận chuyển.',
      'Hoạt động đóng hộp.',
      'Hoạt động cất giữ.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Hoạt động thiết kế sáng tạo tạo nên sự đa dạng về kiểu dáng, màu sắc và chức năng của sản phẩm công nghệ.',
  },
  {
    id: 'cn5_hk1_36',
    text: 'Trong gợi ý phác thảo ý tưởng thiết kế ở Hình 4 (Bài 3), sản phẩm “hộp bút” thuộc nhóm nào và làm từ vật liệu gì?',
    options: [
      'Đồ chơi trẻ em – làm bằng giấy.',
      'Đồ dùng học tập – làm bằng vải.',
      'Đồ dùng sinh hoạt gia đình – làm bằng que gỗ.',
      'Thiết bị điện tử – làm bằng sắt.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo Hình 4a (trang 16 SGK), hộp bút thuộc nhóm đồ dùng học tập, chức năng đựng bút, thước, tẩy và làm từ vật liệu vải.',
  },
  {
    id: 'cn5_hk1_37',
    text: 'Trong gợi ý phác thảo ý tưởng thiết kế ở Hình 4 (Bài 3), sản phẩm “chong chóng” có chức năng chính là gì?',
    options: [
      'Đựng bút, thước, tẩy.',
      'Cắm hoa trang trí.',
      'Giải trí (đồ chơi trẻ em).',
      'Đo thời gian chính xác.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo Hình 4b (trang 16 SGK), chong chóng là đồ chơi trẻ em, có chức năng giải trí và làm từ vật liệu giấy.',
  },
  {
    id: 'cn5_hk1_38',
    text: 'Trong bản mô tả phác thảo sản phẩm “lọ hoa” ở Hình 4c (Bài 3), vật liệu được gợi ý sử dụng là:',
    options: [
      'Tấm thép mỏng và đinh ốc.',
      'Đất sét nung.',
      'Vải bông dày.',
      'Que gỗ, dây lụa,…',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hình 4c (trang 16 SGK) gợi ý làm lọ hoa (cắm hoa) từ que gỗ, dây lụa,…',
  },

  // === BÀI 4: THIẾT KẾ SẢN PHẨM (8 CÂU) ===
  {
    id: 'cn5_hk1_39',
    text: 'Trong bản vẽ phác thảo đồng hồ đeo tay đồ chơi (Bài 4), sản phẩm gồm những bộ phận chính nào?',
    options: [
      'Bộ kim đồng hồ, mặt số, quai đeo, núm vặn.',
      'Bánh xe, khung xe, trục quay, tay lái.',
      'Cánh quạt, dây điện, công tắc, pin.',
      'Ống nghe, bàn phím, màn hình, đèn pin.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Hình 2 (trang 18 SGK) cho thấy đồng hồ đeo tay đồ chơi gồm 4 bộ phận chính: bộ kim đồng hồ, mặt số, quai đeo và núm vặn.',
  },
  {
    id: 'cn5_hk1_40',
    text: 'Khi làm sản phẩm mẫu đồng hồ đồ chơi đeo tay (Bài 4), Bước 1 là công việc nào?',
    options: [
      'Gắn các bộ phận để hoàn thiện đồng hồ.',
      'Làm mặt số.',
      'Làm bộ kim đồng hồ.',
      'Làm quai đeo và núm vặn.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Quy trình làm đồng hồ đồ chơi gồm 4 bước: B1 Làm mặt số; B2 Làm quai đeo và núm vặn; B3 Làm bộ kim đồng hồ; B4 Gắn các bộ phận để hoàn thiện.',
  },
  {
    id: 'cn5_hk1_41',
    text: 'Thứ tự ĐÚNG của 4 bước làm sản phẩm mẫu đồng hồ đồ chơi đeo tay theo SGK là:',
    options: [
      'Làm bộ kim → Làm mặt số → Làm quai đeo và núm vặn → Gắn các bộ phận.',
      'Làm quai đeo → Làm bộ kim → Làm mặt số → Gắn các bộ phận.',
      'Làm mặt số → Làm quai đeo và núm vặn → Làm bộ kim đồng hồ → Gắn các bộ phận.',
      'Gắn các bộ phận → Làm mặt số → Làm quai đeo → Làm bộ kim.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Thứ tự đúng trong SGK (trang 18): B1 Làm mặt số → B2 Làm quai đeo và núm vặn → B3 Làm bộ kim đồng hồ → B4 Gắn các bộ phận để hoàn thiện.',
  },
  {
    id: 'cn5_hk1_42',
    text: 'Bước 2 trong quá trình làm sản phẩm mẫu đồng hồ đồ chơi đeo tay là:',
    options: [
      'Làm mặt số.',
      'Vẽ phác thảo ý tưởng.',
      'Làm bộ kim đồng hồ.',
      'Làm quai đeo và núm vặn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo mục 3 Bài 4 (trang 18 SGK), Bước 2 là làm quai đeo và núm vặn.',
  },
  {
    id: 'cn5_hk1_43',
    text: 'Trong Phiếu đánh giá sản phẩm đồng hồ đồ chơi (Bài 4), ba tiêu chí được dùng để đánh giá là:',
    options: [
      'Đúng hình dạng, chắc chắn, thẩm mĩ.',
      'Đắt tiền, nặng tay, có nhạc.',
      'Chống nước, chạy bằng pin, có kết nối wifi.',
      'Kích thước thật lớn, nhiều dây điện, màu tối.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Phiếu đánh giá sản phẩm ở trang 18 SGK gồm 3 tiêu chí: Đúng hình dạng, Chắc chắn và Thẩm mĩ.',
  },
  {
    id: 'cn5_hk1_44',
    text: 'Khi làm đồng hồ đeo tay đồ chơi bằng giấy bìa, dụng cụ nào sau đây phù hợp theo mô tả trong Bài 4?',
    options: [
      'Cưa gỗ và máy khoan.',
      'Kéo, hồ dán, màu vẽ.',
      'Búa sắt và kìm cắt dây thép.',
      'Mỏ hàn và đồng hồ đo điện.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo bản vẽ phác thảo Hình 2 (trang 18 SGK), dụng cụ để làm đồng hồ đeo tay đồ chơi bằng giấy bìa là kéo, hồ dán và màu vẽ.',
  },
  {
    id: 'cn5_hk1_45',
    text: 'Sau khi làm xong từng bộ phận rời của đồng hồ đồ chơi, Bước 4 cần thực hiện việc gì?',
    options: [
      'Cất tất cả các bộ phận rời vào hộp.',
      'Vẽ lại bản phác thảo từ đầu.',
      'Gắn các bộ phận để hoàn thiện đồng hồ đồ chơi.',
      'Cắt bỏ quai đeo để giữ lại mỗi mặt số.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Bước 4 là gắn các bộ phận (mặt số, quai đeo, núm vặn, bộ kim) lại với nhau để hoàn thiện đồng hồ đồ chơi.',
  },
  {
    id: 'cn5_hk1_46',
    text: 'Nếu chiếc đồng hồ đồ chơi đeo tay bị rơi kim khi xoay nhẹ, điều đó cho thấy sản phẩm chưa đạt tiêu chí nào?',
    options: [
      'Đắt tiền.',
      'Màu sắc tối.',
      'Tốn nhiều vật liệu.',
      'Chắc chắn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Các bộ phận bị lỏng, dễ rơi cho thấy sản phẩm chưa đảm bảo tiêu chí “Chắc chắn” trong phiếu đánh giá.',
  },

  // === BÀI 5: SỬ DỤNG ĐIỆN THOẠI (14 CÂU) ===
  {
    id: 'cn5_hk1_47',
    text: 'Tác dụng chính của điện thoại là gì?',
    options: [
      'Dùng để liên lạc với nhau.',
      'Dùng để cày ruộng và trồng cây.',
      'Dùng để cắt giấy thủ công.',
      'Dùng để bảo quản thực phẩm.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Tác dụng chính của điện thoại là giúp con người liên lạc từ xa; điện thoại di động hiện đại còn hỗ trợ nghe nhạc, xem phim, định vị, truy cập Internet.',
  },
  {
    id: 'cn5_hk1_48',
    text: 'Điện thoại cố định thường gồm hai bộ phận cơ bản nào?',
    options: [
      'Màn hình cảm ứng và camera sau.',
      'Ống nghe và nói, bàn phím.',
      'Đèn pin và anten wifi.',
      'Bàn di chuột và ổ cứng rời.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo ghi nhớ Bài 5 (trang 20 SGK), điện thoại cố định thường gồm hai bộ phận cơ bản là ống nghe và nói, bàn phím.',
  },
  {
    id: 'cn5_hk1_49',
    text: 'Trên điện thoại di động, biểu tượng nào sau đây cho biết trạng thái “Chế độ máy bay”?',
    options: [
      'Biểu tượng cột sóng xanh lá.',
      'Biểu tượng pin có vạch đỏ.',
      'Biểu tượng hình máy bay màu cam.',
      'Biểu tượng ống nghe màu xanh lá.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Biểu tượng hình máy bay màu cam thể hiện điện thoại đang bật Chế độ máy bay (khi bật chế độ này không thể thực hiện cuộc gọi điện thoại bình thường).',
  },
  {
    id: 'cn5_hk1_50',
    text: 'Khi quan sát Hình 4 (trang 21 SGK), điện thoại đang ở chế độ nào thì KHÔNG thể thực hiện được cuộc gọi bình thường?',
    options: [
      'Đang có mức sóng điện thoại và wifi.',
      'Đang có vạch sóng điện thoại đầy.',
      'Đang sạc pin khi màn hình sáng.',
      'Đang bật chế độ máy bay (không có sóng điện thoại).',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Khi bật chế độ máy bay (Hình 4b), kết nối sóng điện thoại bị ngắt nên không thể thực hiện cuộc gọi bình thường.',
  },
  {
    id: 'cn5_hk1_51',
    text: 'Trong danh sách biểu tượng chức năng của điện thoại (trang 21 SGK), biểu tượng ống nghe màu ĐỎ có nghĩa là gì?',
    options: [
      'Kết thúc cuộc gọi.',
      'Thực hiện cuộc gọi.',
      'Danh bạ điện thoại.',
      'Mức sóng wifi.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Biểu tượng ống nghe màu xanh lá dùng để thực hiện cuộc gọi; biểu tượng ống nghe màu đỏ dùng để kết thúc cuộc gọi.',
  },
  {
    id: 'cn5_hk1_52',
    text: 'Khi muốn lấy số điện thoại của người thân đã lưu sẵn để gọi, em nhấn vào biểu tượng nào trong ứng dụng Điện thoại?',
    options: [
      'Biểu tượng Máy ảnh.',
      'Biểu tượng Danh bạ.',
      'Biểu tượng Chế độ máy bay.',
      'Biểu tượng Kết thúc cuộc gọi.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo trang 23 SGK, để lấy số từ danh bạ ta nhấn vào biểu tượng Danh bạ; để nhập số mới ta nhấn vào Bàn phím số.',
  },
  {
    id: 'cn5_hk1_53',
    text: 'Thứ tự ĐÚNG của 4 bước thực hiện một cuộc gọi điện thoại là:',
    options: [
      'Nhấn biểu tượng Gọi → Mở ứng dụng Điện thoại → Chọn người cần gọi → Kết thúc cuộc gọi.',
      'Chọn người cần gọi → Kết thúc cuộc gọi → Mở ứng dụng Điện thoại → Nhấn Gọi.',
      'Mở ứng dụng Điện thoại → Chọn người cần gọi → Nhấn biểu tượng Gọi → Nhấn biểu tượng Kết thúc cuộc gọi.',
      'Mở ứng dụng Điện thoại → Nhấn Kết thúc cuộc gọi → Chọn người cần gọi → Nhấn Gọi.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Quy trình 4 bước: (1) Mở ứng dụng Điện thoại → (2) Chọn người cần gọi → (3) Nhấn biểu tượng Gọi → (4) Khi gọi xong nhấn Kết thúc cuộc gọi.',
  },
  {
    id: 'cn5_hk1_54',
    text: 'Số điện thoại khẩn cấp gọi Tổng đài điện thoại Quốc gia bảo vệ trẻ em là số nào?',
    options: [
      '112.',
      '113.',
      '114.',
      '111.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo trang 22 SGK: 111 là Tổng đài điện thoại Quốc gia bảo vệ trẻ em; 112 tìm kiếm cứu nạn; 113 công an; 114 cứu hỏa; 115 cấp cứu y tế.',
  },
  {
    id: 'cn5_hk1_55',
    text: 'Khi xảy ra cháy nổ, hỏa hoạn cần gọi cứu hỏa khẩn cấp, em gọi tới số điện thoại nào?',
    options: [
      '114.',
      '111.',
      '113.',
      '115.',
    ],
    correctAnswerIndex: 0,
    explanation:
      '114 là số dịch vụ gọi cứu hỏa khẩn cấp. Chỉ thực hiện cuộc gọi khẩn cấp khi thật sự cần thiết.',
  },
  {
    id: 'cn5_hk1_56',
    text: 'Số điện thoại khẩn cấp nào dùng để gọi công an và số nào dùng để gọi cấp cứu y tế?',
    options: [
      '111 gọi công an; 112 gọi cấp cứu y tế.',
      '113 gọi công an; 115 gọi cấp cứu y tế.',
      '114 gọi công an; 113 gọi cấp cứu y tế.',
      '115 gọi công an; 114 gọi cấp cứu y tế.',
    ],
    correctAnswerIndex: 1,
    explanation:
      '113 là số dịch vụ gọi công an; 115 là số dịch vụ gọi cấp cứu y tế.',
  },
  {
    id: 'cn5_hk1_57',
    text: 'Số điện thoại khẩn cấp 112 là số dịch vụ dùng để gọi khi nào?',
    options: [
      'Khi muốn hỏi thăm bài tập về nhà.',
      'Khi muốn nghe nhạc giải trí.',
      'Khi cần gọi tìm kiếm, cứu nạn.',
      'Khi muốn đặt đồ ăn trực tuyến.',
    ],
    correctAnswerIndex: 2,
    explanation:
      '112 là số dịch vụ gọi tìm kiếm, cứu nạn trên toàn quốc.',
  },
  {
    id: 'cn5_hk1_58',
    text: 'Hành vi nào sau đây thể hiện sử dụng điện thoại KHÔNG an toàn?',
    options: [
      'Đặt điện thoại xa tầm tay khi đi ngủ.',
      'Chỉ sử dụng điện thoại khi thật sự cần thiết.',
      'Không chia sẻ địa chỉ nhà lên mạng cho người lạ.',
      'Vừa cắm sạc pin vừa chơi điện thoại hoặc tiếp tục dùng khi pin yếu.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo lưu ý Bài 5 (trang 25 SGK), không sử dụng điện thoại khi đang sạc pin và khi pin yếu để đảm bảo an toàn.',
  },
  {
    id: 'cn5_hk1_59',
    text: 'Hành động nào sau đây giúp đảm bảo an toàn, bảo mật thông tin khi dùng điện thoại?',
    options: [
      'Không tự ý đăng tải địa chỉ nhà riêng, số điện thoại cá nhân lên mạng xã hội.',
      'Công khai mật khẩu điện thoại cho tất cả mọi người.',
      'Đọc ngay thông tin gia đình cho bất kì người lạ nào gọi đến.',
      'Mở âm lượng thật to sát tai bạn bên cạnh.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Cần bảo mật thông tin cá nhân, không chia sẻ địa chỉ nhà riêng hay mật khẩu cho người lạ trên mạng hoặc qua điện thoại.',
  },
  {
    id: 'cn5_hk1_60',
    text: 'Quy tắc giao tiếp nào sau đây ĐÚNG khi gọi điện thoại cho người thân hoặc người lớn?',
    options: [
      'Nói thật nhanh, cúp máy đột ngột không cần chào.',
      'Chào hỏi, xưng danh, nêu mục đích cuộc gọi; thái độ thân thiện, lịch sự; giọng nói từ tốn.',
      'Hỏi thẳng ngay “Có nhà không?” mà không cần chào hỏi.',
      'Nói thật to, ngắt lời người đang trả lời điện thoại.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo ghi nhớ Bài 5 (trang 25 SGK), khi giao tiếp qua điện thoại cần chào hỏi, xưng danh, nêu mục đích cuộc gọi, giữ thái độ thân thiện lịch sự, giọng nói từ tốn và không bất ngờ kết thúc cuộc gọi.',
  },
];
export const grade5Essay: EssayQuestion[] = [];

