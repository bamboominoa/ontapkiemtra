import { Question, EssayQuestion } from '../questions';

// Đề cương ôn tập kiểm tra Học kỳ I - Môn Tin học 4
// Trường TH Ngô Gia Tự - Năm học 2026 - 2027
export const grade4TinHoc: Question[] = [
  {
    id: 't4_hk1_1',
    text: 'Thiết bị nào sau đây được phân loại là phần cứng máy tính?',
    options: [
      'Phần mềm luyện gõ bàn phím.',
      'Thân máy, màn hình, chuột và bàn phím.',
      'Hệ điều hành Windows.',
      'Các biểu tượng phần mềm trên màn hình.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Phần cứng là các thiết bị vật lý của máy tính mà em có thể nhìn thấy và chạm vào như thân máy, màn hình, chuột và bàn phím. Các đáp án còn lại đều là phần mềm.',
  },
  {
    id: 't4_hk1_2',
    text: 'Việc gõ bàn phím đúng cách giúp em?',
    options: [
      'Gõ nhanh và chính xác hơn.',
      'Tạo thói quen nhận biết đúng vị trí của các phím.',
      'Tăng khả năng tập trung và ghi nhớ.',
      'Cả A, B và C đúng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Gõ bàn phím đúng cách mang lại cả ba lợi ích: giúp gõ nhanh và chính xác hơn, tạo thói quen nhận biết đúng vị trí phím, đồng thời tăng khả năng tập trung và ghi nhớ.',
  },
  {
    id: 't4_hk1_3',
    text: 'Khi em truy cập vào các trang Web, em gặp các loại thông tin chính là:',
    options: [
      'Văn bản, hình ảnh, video',
      'Văn bản, hình ảnh, âm thanh',
      'Hình ảnh, âm thanh, video, siêu liên kết, văn bản.',
      'Âm thanh, video',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trên trang Web có đầy đủ các dạng thông tin chính gồm: văn bản, hình ảnh, âm thanh, video và siêu liên kết.',
  },
  {
    id: 't4_hk1_4',
    text: 'Nếu muốn tìm kiếm thông tin về Hội thi Tin học trẻ thì từ khóa nào là phù hợp nhất?',
    options: [
      'Hội thi',
      'Hội thi Tin học trẻ',
      'Tin học trẻ',
      'Các hội thi Tin học',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Từ khóa "Hội thi Tin học trẻ" ngắn gọn và sát với nội dung cần tìm nhất, giúp máy tìm kiếm trả về kết quả chính xác nhất.',
  },
  {
    id: 't4_hk1_5',
    text: 'Hành động nào sau đây có thể dẫn đến mất dữ liệu quan trọng trong máy tính?',
    options: [
      'Tạo một thư mục mới.',
      'Đổi tên tệp tin do mình tạo ra.',
      'Xóa nhầm các tệp hoặc thư mục hệ thống.',
      'Sao chép tệp sang ổ đĩa khác.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Xóa nhầm các tệp hoặc thư mục hệ thống có thể làm mất dữ liệu quan trọng và khiến máy tính hoạt động không ổn định.',
  },
  {
    id: 't4_hk1_6',
    text: 'Phần mềm nào sau đây là miễn phí?',
    options: [
      'UniKey',
      'Microsoft PowerPoint',
      'Tux Paint',
      'Microsoft Word',
    ],
    optionImages: [
      { src: '/assets/q6/icon_a.png', alt: 'Biểu tượng phần mềm UniKey', label: 'UniKey' },
      { src: '/assets/q6/icon_b.png', alt: 'Biểu tượng phần mềm Microsoft PowerPoint', label: 'Microsoft PowerPoint' },
      { src: '/assets/q6/icon_c.png', alt: 'Biểu tượng phần mềm Tux Paint', label: 'Tux Paint' },
      { src: '/assets/q6/icon_d.png', alt: 'Biểu tượng phần mềm Microsoft Word', label: 'Microsoft Word' },
    ],
    correctAnswerIndex: 2,
    explanation:
      'Tux Paint (C) là phần mềm miễn phí. (Lưu ý: Trong thực tế, UniKey (A) cũng là phần mềm gõ tiếng Việt miễn phí; Microsoft PowerPoint và Microsoft Word là phần mềm có bản quyền, phải mua phí.)',
  },
  {
    id: 't4_hk1_7',
    text: 'Để có từ “quê hương”, em sẽ gõ như thế nào theo kiểu Telex?',
    options: [
      'quee huong',
      'quee huwowng',
      'que huwowng',
      'que huong',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Theo kiểu gõ Telex: gõ "ee" được chữ "ê", gõ "uw" được chữ "ư", gõ "ow" được chữ "ơ". Vì vậy từ “quê hương” được gõ là "quee huwowng".',
  },
  {
    id: 't4_hk1_8',
    text: 'Để gõ được văn bản tiếng Việt trên máy tính, em cần có điều kiện nào sau đây?',
    options: [
      'Máy tính có kết nối Internet.',
      'Máy tính có phần mềm hỗ trợ gõ tiếng Việt.',
      'Máy tính có phần mềm trình chiếu.',
      'Máy tính có máy in.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Để gõ được tiếng Việt có dấu trên máy tính, máy tính cần có phần mềm hỗ trợ gõ tiếng Việt (ví dụ: UniKey).',
  },
  {
    id: 't4_hk1_9',
    text: 'Để tạo một trang chiếu mới trong bài thuyết trình, em sử dụng lệnh nào?',
    options: [
      'New Slide.',
      'Layout.',
      'Reset.',
      'Section.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trong phần mềm trình chiếu, lệnh New Slide được dùng để tạo thêm một trang chiếu mới.',
  },
  {
    id: 't4_hk1_10',
    text: 'Chúng ta chỉ sử dụng phần mềm có bản quyền vì lí do nào sau đây?',
    options: [
      'Giữ được an toàn thông tin trên máy tính, tránh nguy cơ vi phạm pháp luật.',
      'Được hỗ trợ từ nhà sản xuất khi phần mềm gặp sự cố hoặc trục trặc.',
      'Bảo vệ quyền lợi của người làm ra sản phẩm có ích cho xã hội.',
      'Cả A, B và C đúng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Sử dụng phần mềm có bản quyền giúp bảo đảm an toàn thông tin, tránh vi phạm pháp luật, được nhà sản xuất hỗ trợ và bảo vệ quyền lợi của tác giả.',
  },
  {
    id: 't4_hk1_11',
    text: 'Địa chỉ website nào không phải là địa chỉ của máy tìm kiếm?',
    options: [
      'https://www.yahoo.com.',
      'https://www.bing.com',
      'https://www.google.com.vn',
      'https://office.com.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Yahoo, Bing và Google là các máy tìm kiếm phổ biến. Riêng https://office.com là trang web bộ ứng dụng văn phòng Microsoft Office, không phải máy tìm kiếm.',
  },
  {
    id: 't4_hk1_12',
    text: 'Khi gõ bàn phím đúng cách, ngón tay trỏ của bàn tay phải sẽ phụ trách hàng phím số ở các phím nào?',
    options: [
      'Phím 1.',
      'Phím 3.',
      'Phím 4, 5.',
      'Phím 6, 7.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Trên hàng phím số, ngón trỏ bàn tay trái phụ trách phím 4, 5 còn ngón trỏ bàn tay phải phụ trách phím 6, 7.',
  },
  // 40 câu hỏi tương tự bổ sung để xáo trộn cùng 12 câu đề thi chính
  {
    id: 't4_hk1_13',
    text: 'Phần nào sau đây thuộc phần mềm máy tính?',
    options: [
      'Bàn phím.',
      'Chuột máy tính.',
      'Phần mềm soạn thảo văn bản Microsoft Word.',
      'Màn hình máy tính.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Phần mềm là các chương trình giúp máy tính hoạt động và phục vụ người dùng như Microsoft Word. Bàn phím, chuột và màn hình đều là phần cứng.',
  },
  {
    id: 't4_hk1_14',
    text: 'Phát biểu nào sau đây đúng về phần cứng máy tính?',
    options: [
      'Là các bộ phận vật lý mà em có thể nhìn thấy và chạm vào được.',
      'Là các trò chơi giải trí cài trong máy tính.',
      'Là các tệp hình ảnh lưu trên màn hình nền.',
      'Chỉ bao gồm các trình duyệt web.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Phần cứng là toàn bộ các bộ phận vật lý của máy tính mà em có thể quan sát và chạm trực tiếp như thân máy, màn hình, bàn phím, chuột, loa.',
  },
  {
    id: 't4_hk1_15',
    text: 'Máy tính có thể hoạt động bình thường nếu thiếu phần nào dưới đây?',
    options: [
      'Hệ điều hành.',
      'Thân máy tính.',
      'Phần mềm máy tính.',
      'Phần cứng và phần mềm đều không thể thiếu để máy tính hoạt động phục vụ người dùng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Phần cứng và phần mềm luôn phối hợp với nhau; thiếu một trong hai thì máy tính không thể hoạt động và thực hiện công việc cho người dùng.',
  },
  {
    id: 't4_hk1_16',
    text: 'Thiết bị nào sau đây KHÔNG phải là phần cứng máy tính?',
    options: [
      'Loa máy tính.',
      'Máy in.',
      'Phần mềm vẽ Paint.',
      'Tai nghe có dây.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Paint là phần mềm máy tính. Loa, máy in và tai nghe là các thiết bị phần cứng.',
  },
  {
    id: 't4_hk1_17',
    text: 'Để máy tính có thể điều khiển mọi phần cứng và chạy các ứng dụng khác, máy tính cần cài đặt phần mềm nào?',
    options: [
      'Phần mềm vẽ tranh.',
      'Hệ điều hành (ví dụ: Windows).',
      'Phần mềm nghe nhạc.',
      'Trò chơi luyện chuột.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Hệ điều hành là phần mềm quan trọng nhất giúp quản lý phần cứng và điều phối các phần mềm ứng dụng khác.',
  },
  {
    id: 't4_hk1_18',
    text: 'Trong các nhóm sau, nhóm nào CHỈ gồm các phần mềm?',
    options: [
      'Chuột, bàn phím, loa.',
      'Windows, UniKey, Microsoft PowerPoint.',
      'Màn hình, Microsoft Word, máy in.',
      'Thân máy, Tux Paint, tai nghe.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Windows, UniKey và Microsoft PowerPoint đều là các phần mềm máy tính.',
  },
  {
    id: 't4_hk1_19',
    text: 'Khi em vô tình làm rơi vỡ bàn phím hoặc màn hình, đó là sự cố hỏng hóc thuộc về:',
    options: [
      'Phần mềm ứng dụng.',
      'Hệ điều hành.',
      'Phần cứng máy tính.',
      'Dữ liệu trên Internet.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Bàn phím và màn hình là thiết bị vật lý nên khi bị rơi vỡ sẽ là sự cố hỏng hóc phần cứng.',
  },
  {
    id: 't4_hk1_20',
    text: 'Trên hàng phím cơ sở, hai phím có gai để đặt hai ngón tay trỏ là:',
    options: [
      'Phím A và phím L.',
      'Phím F và phím J.',
      'Phím G và phím H.',
      'Phím D và phím K.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Trên bàn phím chuẩn, hai phím có gai nhỏ nổi lên là F (cho ngón trỏ trái) và J (cho ngón trỏ phải).',
  },
  {
    id: 't4_hk1_21',
    text: 'Khi gõ bàn phím đúng cách, ngón tay nào phụ trách gõ phím cách (Spacebar)?',
    options: [
      'Hai ngón tay út.',
      'Hai ngón tay trỏ.',
      'Hai ngón tay cái.',
      'Ngón giữa bàn tay phải.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Hai ngón tay cái được đặt nhẹ lên phím cách (Spacebar) và phụ trách gõ phím này.',
  },
  {
    id: 't4_hk1_22',
    text: 'Khi gõ bàn phím đúng cách, ngón tay trỏ của bàn tay trái phụ trách các phím số nào?',
    options: [
      'Phím 1, 2.',
      'Phím 4, 5.',
      'Phím 6, 7.',
      'Phím 8, 9.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Trên hàng phím số, ngón trỏ tay trái phụ trách phím 4 và 5.',
  },
  {
    id: 't4_hk1_23',
    text: 'Khi gõ bàn phím đúng cách, phím số 8 do ngón tay nào phụ trách?',
    options: [
      'Ngón giữa của bàn tay phải.',
      'Ngón trỏ của bàn tay trái.',
      'Ngón út của bàn tay phải.',
      'Ngón áp út của bàn tay trái.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trên hàng phím số, ngón trỏ phải gõ 6, 7; ngón giữa phải gõ 8; ngón áp út phải gõ 9.',
  },
  {
    id: 't4_hk1_24',
    text: 'Khi gõ bàn phím đúng cách, phím số 3 do ngón tay nào phụ trách?',
    options: [
      'Ngón út của bàn tay trái.',
      'Ngón áp út của bàn tay trái.',
      'Ngón giữa của bàn tay trái.',
      'Ngón trỏ của bàn tay phải.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trên hàng phím số, bàn tay trái phụ trách: ngón út (1), ngón áp út (2), ngón giữa (3), ngón trỏ (4, 5).',
  },
  {
    id: 't4_hk1_25',
    text: 'Tư thế ngồi đúng khi luyện gõ bàn phím là gì?',
    options: [
      'Ngồi cúi sát mặt vào màn hình.',
      'Lưng thẳng, vai thả lỏng, mắt nhìn ngang màn hình và cách khoảng 50–80 cm.',
      'Nằm tựa hẳn ra ghế để gõ bằng một tay.',
      'Đứng nghiêng người sang một bên bàn phím.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Ngồi thẳng lưng, vai thả lỏng và giữ khoảng cách mắt an toàn giúp em gõ thoải mái, bảo vệ mắt và cột sống.',
  },
  {
    id: 't4_hk1_26',
    text: 'Thói quen nào sau đây KHÔNG đúng khi gõ bàn phím?',
    options: [
      'Đặt các ngón tay đúng hàng phím cơ sở trước khi gõ.',
      'Chỉ dùng hai ngón tay trỏ để mổ từng phím.',
      'Sau khi gõ xong phím khác, đưa ngón tay về vị trí xuất phát.',
      'Luyện tập gõ đều đặn không nhìn bàn phím.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Chỉ dùng hai ngón trỏ (gõ "mổ cò") là thói quen chưa đúng, làm giảm tốc độ và dễ gây mỏi tay.',
  },
  {
    id: 't4_hk1_27',
    text: 'Siêu liên kết (Hyperlink) trên trang Web thường có đặc điểm nhận biết nào?',
    options: [
      'Luôn là hình vẽ màu đen ở cuối trang.',
      'Khi di chuyển con trỏ chuột vào, con trỏ thường đổi thành hình bàn tay.',
      'Không bao giờ bấm được bằng chuột.',
      'Chỉ xuất hiện khi mất kết nối Internet.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Siêu liên kết có thể là chữ hoặc hình ảnh; khi rê chuột tới, con trỏ chuột thường biến thành biểu tượng bàn tay để em biết có thể nháy chuột chuyển trang.',
  },
  {
    id: 't4_hk1_28',
    text: 'Để mở một trang Web trên máy tính, em cần sử dụng phần mềm nào?',
    options: [
      'Trình duyệt web (ví dụ: Google Chrome, Microsoft Edge).',
      'Phần mềm soạn thảo văn bản.',
      'Phần mềm gõ tiếng Việt UniKey.',
      'Phần mềm tính toán Calculator.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Để truy cập và xem các trang web trên Internet, máy tính cần sử dụng trình duyệt web như Chrome, Edge hoặc Firefox.',
  },
  {
    id: 't4_hk1_29',
    text: 'Muốn tìm kiếm thông tin về "Lịch sử cây lúa nước Việt Nam", em nên nhập từ khóa nào?',
    options: [
      'Việt Nam',
      'Lịch sử',
      'Cây lúa',
      'Lịch sử cây lúa nước Việt Nam',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Từ khóa càng cụ thể và đúng trọng tâm thì máy tìm kiếm càng trả về kết quả chính xác với điều em cần tìm.',
  },
  {
    id: 't4_hk1_30',
    text: 'Địa chỉ nào sau đây là địa chỉ của một máy tìm kiếm phổ biến?',
    options: [
      'https://www.google.com.vn',
      'https://www.office.com',
      'https://paint.com',
      'https://word.local',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Google (https://www.google.com.vn) là một trong những máy tìm kiếm phổ biến nhất hiện nay.',
  },
  {
    id: 't4_hk1_31',
    text: 'Máy tìm kiếm giúp em làm việc gì trên Internet?',
    options: [
      'Tự động sửa chữa bàn phím hỏng.',
      'Tìm kiếm thông tin theo từ khóa từ nhiều trang Web khác nhau.',
      'Thay thế hoàn toàn nguồn điện cho máy tính.',
      'Tăng dung lượng ổ đĩa cứng vật lý.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Máy tìm kiếm (Google, Bing, Yahoo...) giúp tìm nhanh văn bản, hình ảnh, video theo từ khóa do người dùng nhập.',
  },
  {
    id: 't4_hk1_32',
    text: 'Khi em nháy chuột vào một siêu liên kết trên trang Web, điều gì sẽ xảy ra?',
    options: [
      'Máy tính tự động tắt nguồn ngay lập tức.',
      'Màn hình chuyển sang một trang Web hoặc vị trí thông tin liên quan khác.',
      'Toàn bộ tệp trong máy tính bị xóa sạch.',
      'Bàn phím bị khóa không gõ được.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Siêu liên kết dùng để kết nối và đưa người dùng đến trang web hoặc nội dung liên quan khác khi nháy chuột vào.',
  },
  {
    id: 't4_hk1_33',
    text: 'Khi tìm kiếm hình ảnh "Con hổ" trên Google, để chỉ xem kết quả dạng hình ảnh em chọn mục nào?',
    options: [
      'Mục Tin tức (News).',
      'Mục Hình ảnh (Images).',
      'Mục Bản đồ (Maps).',
      'Mục Mua sắm (Shopping).',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sau khi nhập từ khóa, chọn thẻ Hình ảnh (Images) sẽ lọc và chỉ hiển thị các kết quả hình ảnh liên quan.',
  },
  {
    id: 't4_hk1_34',
    text: 'Trong máy tính, việc sắp xếp các tệp vào đúng thư mục theo chủ đề giúp em:',
    options: [
      'Khó tìm thấy tệp hơn.',
      'Tìm kiếm, quản lý và sử dụng tệp nhanh chóng, gọn gàng hơn.',
      'Làm máy tính tốn nhiều điện hơn.',
      'Làm mất toàn bộ hình ảnh.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Tổ chức thư mục hợp lý theo chủ đề giúp quản lý dữ liệu khoa học và tìm lại tệp rất nhanh khi cần.',
  },
  {
    id: 't4_hk1_35',
    text: 'Hành động nào sau đây là AN TOÀN cho dữ liệu trong máy tính của em?',
    options: [
      'Xóa tất cả tệp trong ổ đĩa C để giải phóng bộ nhớ.',
      'Tạo bản sao lưu (sao chép) các tệp quan trọng sang ổ đĩa khác hoặc USB.',
      'Tùy ý đổi tên các thư mục hệ thống của Windows.',
      'Tắt máy tính đột ngột bằng cách rút phích điện.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Sao lưu tệp quan trọng sang nơi lưu trữ an toàn giúp em không bị mất dữ liệu nếu máy tính gặp sự cố.',
  },
  {
    id: 't4_hk1_36',
    text: 'Nếu em thấy một thư mục chứa tệp bài tập của bạn khác trên máy tính dùng chung ở phòng Tin học, em nên làm gì?',
    options: [
      'Xóa thư mục đó đi cho gọn.',
      'Đổi tên thư mục sang tên của em.',
      'Không tự ý xóa, sửa hoặc di chuyển dữ liệu của người khác.',
      'Cắt toàn bộ tệp bên trong bỏ vào Thùng rác.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Tôn trọng dữ liệu của người khác trên máy tính dùng chung là quy tắc an toàn và văn minh khi sử dụng máy tính.',
  },
  {
    id: 't4_hk1_37',
    text: 'Khi em vô tình xóa một tệp bài làm nằm trong máy tính (chưa làm rỗng Thùng rác), em có thể tìm lại ở đâu?',
    options: [
      'Trong Recycle Bin (Thùng rác).',
      'Trong trình duyệt web.',
      'Trong phần mềm Paint.',
      'Trong bàn phím máy tính.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Các tệp xóa thông thường trên máy tính sẽ được chuyển tạm vào Thùng rác (Recycle Bin) và có thể khôi phục (Restore) lại được.',
  },
  {
    id: 't4_hk1_38',
    text: 'Cách đặt tên tệp hoặc thư mục nào sau đây dễ nhớ và hợp lý nhất?',
    options: [
      'abc123xyz',
      'TapLamVan_Lop4_Tuan5',
      '11111111',
      'khongbiet',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Nên đặt tên tệp/thư mục ngắn gọn, rõ nghĩa theo đúng nội dung để dễ phân biệt và tìm kiếm lại sau này.',
  },
  {
    id: 't4_hk1_39',
    text: 'Thao tác sao chép (Copy) một tệp từ thư mục A sang thư mục B sẽ cho kết quả gì?',
    options: [
      'Tệp bị mất hoàn toàn ở cả hai thư mục.',
      'Tệp chỉ còn ở thư mục B và mất ở thư mục A.',
      'Tệp xuất hiện ở cả thư mục A và thư mục B.',
      'Tệp tự động bị đổi sang dạng video.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Sao chép (Copy & Paste) tạo thêm một bản sao của tệp ở thư mục mới và vẫn giữ nguyên tệp gốc ở thư mục ban đầu.',
  },
  {
    id: 't4_hk1_40',
    text: 'Phần mềm nào sau đây là phần mềm thương mại (cần mua bản quyền để sử dụng hợp pháp)?',
    options: [
      'Tux Paint.',
      'UniKey.',
      'Microsoft Office (Word, Excel, PowerPoint).',
      'Scratch.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Bộ phần mềm Microsoft Office (Word, Excel, PowerPoint) là phần mềm thương mại có bản quyền. Tux Paint, UniKey và Scratch đều là phần mềm miễn phí.',
  },
  {
    id: 't4_hk1_41',
    text: 'Việc tự ý tải và sử dụng phần mềm bẻ khóa (không có bản quyền) có thể gây ra nguy cơ nào?',
    options: [
      'Máy tính chạy nhanh gấp đôi.',
      'Nguy cơ bị nhiễm vi-rút, mất an toàn thông tin và vi phạm pháp luật.',
      'Được nhà sản xuất tặng thêm quà.',
      'Bàn phím tự động phát sáng.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Phần mềm không rõ nguồn gốc hoặc bẻ khóa thường tiềm ẩn mã độc, vi-rút làm mất dữ liệu và là hành vi vi phạm bản quyền.',
  },
  {
    id: 't4_hk1_42',
    text: 'Phần mềm miễn phí là phần mềm như thế nào?',
    options: [
      'Là phần mềm người dùng không phải trả tiền để sử dụng.',
      'Là phần mềm bị lỗi nên không ai dùng.',
      'Là phần mềm bắt buộc phải trả phí hàng tháng.',
      'Là phần mềm chỉ dùng được trong 1 phút.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Phần mềm miễn phí được tác giả cho phép người dùng tải về và sử dụng mà không phải trả phí.',
  },
  {
    id: 't4_hk1_43',
    text: 'Phần mềm nào sau đây là phần mềm vẽ tranh miễn phí dành cho học sinh tiểu học?',
    options: [
      'Microsoft Word.',
      'Tux Paint.',
      'Microsoft PowerPoint.',
      'Microsoft Excel.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Tux Paint là phần mềm vẽ tranh miễn phí, giao diện vui nhộn, rất phù hợp với học sinh tiểu học.',
  },
  {
    id: 't4_hk1_44',
    text: 'Hành động nào sau đây thể hiện tôn trọng bản quyền phần mềm?',
    options: [
      'Sao chép lậu phần mềm có phí để chia sẻ lên mạng.',
      'Sử dụng phần mềm miễn phí hoặc mua bản quyền hợp pháp từ nhà cung cấp.',
      'Tìm cách phá khóa bảo vệ của phần mềm thương mại.',
      'Cài đặt các bản phần mềm crack tải từ trang web lạ.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Dùng phần mềm miễn phí đúng quy định hoặc mua bản quyền hợp pháp giúp bảo vệ quyền lợi người sáng tạo và đảm bảo an toàn cho máy tính.',
  },
  {
    id: 't4_hk1_45',
    text: 'Trên màn hình máy tính đang hiển thị hình ảnh của một bộ phim hoạt hình. Nhận định nào sau đây là đúng?',
    options: [
      'Màn hình là phần cứng, hình ảnh đang hiển thị là phần mềm.',
      'Cả màn hình và hình ảnh đang hiển thị trên đó đều là phần cứng.',
      'Phần mềm trong máy tính điều khiển màn hình hiển thị hình ảnh.',
      'Màn hình điều khiển hình ảnh hiển thị, nên màn hình là phần mềm.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Màn hình là thiết bị phần cứng hiển thị, còn phần mềm bên trong máy tính có nhiệm vụ điều khiển màn hình hiển thị hình ảnh.',
  },
  {
    id: 't4_hk1_46',
    text: 'Em cần có những gì để có thể nghe được âm thanh từ máy tính?',
    options: [
      'Loa được kết nối với máy tính và phần mềm điều khiển loa.',
      'Chỉ cần có loa kết nối với máy tính mà không cần phần mềm.',
      'Chỉ cần loa và micrô kết nối với máy tính.',
      'Có phần mềm phát ra âm thanh mà không cần loa hoặc tai nghe.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Để máy tính phát ra âm thanh cần có cả phần cứng (loa/tai nghe kết nối với máy tính) và phần mềm điều khiển loa.',
  },
  {
    id: 't4_hk1_47',
    text: 'Khi đang mượn điện thoại của bố mẹ mà thấy máy rất nóng hoặc có cảnh báo sắp hết pin, em nên làm gì?',
    options: [
      'Tiếp tục chơi cho đến khi máy tự tắt.',
      'Vừa cắm sạc pin vừa tiếp tục chơi trò chơi.',
      'Dùng đá lạnh đặt lên điện thoại để làm mát.',
      'Ngừng chơi và trả lại điện thoại cho bố mẹ để xử lí, sạc pin.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Khi thiết bị nóng bất thường hoặc sắp hết pin, em cần dừng sử dụng và báo cho bố mẹ xử lí để đảm bảo an toàn.',
  },
  {
    id: 't4_hk1_48',
    text: 'Vị trí xuất phát của các ngón tay trên hàng phím cơ sở khi gõ bàn phím đúng cách là:',
    options: [
      'Tay trái: Q, W, E, R; Tay phải: U, I, O, P.',
      'Tay trái: S, D, F, G; Tay phải: H, J, K, L.',
      'Tay trái: A, S, D, F; Tay phải: J, K, L, ;',
      'Tay trái: Z, X, C, V; Tay phải: M, , . /',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Vị trí xuất phát chuẩn trên hàng phím cơ sở gồm: tay trái đặt ở A, S, D, F và tay phải đặt ở J, K, L, ; (hai ngón trỏ đặt trên hai phím có gai F và J).',
  },
  {
    id: 't4_hk1_49',
    text: 'Khi gõ bàn phím, để gõ một chữ hoa bằng phím Shift, em thực hiện như thế nào?',
    options: [
      'Nhấn giữ phím Shift, đồng thời gõ phím chữ đó.',
      'Gõ phím Shift sau khi đã gõ xong phím chữ.',
      'Nhấn phím Shift một lần rồi thả ra, sau đó mới gõ chữ.',
      'Nhấn phím Shift hai lần liên tiếp trước khi gõ chữ.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Để gõ chữ hoa bằng phím Shift, em nhấn giữ phím Shift và đồng thời nhấn phím chữ cần viết hoa. (Còn phím Caps Lock thì nhấn cho đèn sáng rồi mới gõ.)',
  },
  {
    id: 't4_hk1_50',
    text: 'Khi gõ một đoạn văn bản, quy tắc gõ dấu cách nào sau đây là đúng?',
    options: [
      'Gõ các từ liền sát nhau để tiết kiệm giấy khi in.',
      'Trước dấu phẩy, dấu chấm phải có dấu cách.',
      'Trước dấu phẩy, dấu chấm không cần có dấu cách; sau mỗi từ gõ một dấu cách.',
      'Chỉ gõ dấu cách sau dấu chấm hết bài.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Khi soạn thảo văn bản, em gõ một dấu cách sau mỗi từ và không gõ dấu cách trước dấu phẩy, dấu chấm.',
  },
  {
    id: 't4_hk1_51',
    text: 'Đối tượng nào sau đây là một siêu văn bản (chứa văn bản, hình ảnh, âm thanh, video và siêu liên kết)?',
    options: [
      'Tờ báo giấy.',
      'Quyển sách giáo khoa.',
      'Trang web.',
      'Tờ báo tường.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Trang web là siêu văn bản vì ngoài văn bản, hình ảnh, âm thanh, video còn chứa các siêu liên kết dẫn tới nội dung khác.',
  },
  {
    id: 't4_hk1_52',
    text: 'Tại sao máy tính có thể bị hỏng khi cố tình truy cập vào những trang web không phù hợp lứa tuổi và không nên xem?',
    options: [
      'Vì các trang web đó có thể chứa virus máy tính dễ lây lan và phá hỏng máy tính.',
      'Vì các trang web đó có chứa hình ảnh minh họa.',
      'Vì các trang web đó có chứa video học tập.',
      'Vì các trang web đó có chứa siêu liên kết.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Các trang web xấu, không phù hợp lứa tuổi có thể chứa virus hoặc mã độc gây lỗi, mất dữ liệu và làm hỏng máy tính.',
  },
  {
    id: 't4_hk1_53',
    text: 'Thứ tự đúng khi tìm kiếm thông tin bằng máy tìm kiếm là gì? (a) Xác định từ khoá cần tìm; (b) Nhập từ khoá vào ô tìm kiếm rồi nhấn Enter; (c) Nháy chuột vào một liên kết trong danh sách kết quả; (d) Mở trình duyệt và gõ địa chỉ của máy tìm kiếm.',
    options: [
      'a → d → b → c',
      'd → b → a → c',
      'a → b → d → c',
      'b → d → a → c',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Quy trình tìm kiếm đúng gồm: (a) Xác định từ khoá → (d) Mở trình duyệt và vào máy tìm kiếm → (b) Nhập từ khoá và nhấn Enter → (c) Nháy chọn liên kết phù hợp.',
  },
  {
    id: 't4_hk1_54',
    text: 'Kết quả của việc tìm kiếm thông tin bằng máy tìm kiếm là gì?',
    options: [
      'Danh sách các tệp bài tập lưu sẵn trong ổ đĩa C của máy tính.',
      'Danh sách tên tác giả các bài viết có chứa từ khoá.',
      'Danh sách các liên kết dẫn đến trang web có chứa từ khoá tìm kiếm.',
      'Một tệp hình ảnh duy nhất tự động lưu vào màn hình nền.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Máy tìm kiếm trả về danh sách các liên kết dẫn đến những trang web có chứa thông tin liên quan tới từ khoá đã nhập.',
  },
  {
    id: 't4_hk1_55',
    text: 'Trong cửa sổ File Explorer, để đổi tên một tệp hoặc thư mục đã chọn, em dùng lệnh nào trên dải lệnh Home?',
    options: [
      'Lệnh Delete.',
      'Lệnh Rename (nhập tên mới rồi nhấn Enter).',
      'Lệnh New folder.',
      'Lệnh Move to.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Để đổi tên tệp/thư mục, em chọn tệp/thư mục đó, chọn lệnh Rename trên dải lệnh Home, gõ tên mới rồi nhấn phím Enter.',
  },
  {
    id: 't4_hk1_56',
    text: 'Để di chuyển một tệp hoặc thư mục sang vị trí mới (không còn tồn tại ở vị trí cũ), em dùng lệnh nào trên dải lệnh Home?',
    options: [
      'Lệnh Copy và Paste.',
      'Lệnh Rename và Enter.',
      'Lệnh Move to (hoặc cặp lệnh Cut và Paste).',
      'Lệnh New folder và Delete.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Lệnh Move to hoặc cặp lệnh Cut và Paste giúp di chuyển tệp/thư mục sang vị trí mới và không còn giữ lại ở vị trí cũ.',
  },
  {
    id: 't4_hk1_57',
    text: 'Trong các phần mềm sau đây, phần mềm nào là phần mềm miễn phí được giới thiệu trong bài “Sử dụng phần mềm khi được phép”?',
    options: [
      'Phần mềm luyện tập gõ bàn phím Kiran’s Typing Tutor.',
      'Phần mềm soạn thảo văn bản Microsoft Word.',
      'Phần mềm trình chiếu Microsoft PowerPoint.',
      'Phần mềm bảng tính Microsoft Excel.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Kiran’s Typing Tutor là phần mềm luyện gõ bàn phím miễn phí. Bộ Microsoft Office (Word, PowerPoint, Excel) là phần mềm có phí, cần mua bản quyền.',
  },
  {
    id: 't4_hk1_58',
    text: 'Trên khu vực chính của bàn phím máy tính, hàng phím số nằm ngay phía trên hàng phím nào?',
    options: [
      'Hàng phím cơ sở.',
      'Hàng phím dưới.',
      'Hàng phím trên.',
      'Hàng phím chứa phím cách.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Thứ tự các hàng phím từ trên xuống dưới là: hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới và hàng phím dưới cùng (có phím cách).',
  },
  {
    id: 't4_hk1_59',
    text: 'Khi sử dụng máy tìm kiếm để tìm thông tin về một bài hát thiếu nhi, em nên nhập từ khóa như thế nào?',
    options: [
      'Nhập cả một đoạn văn dài nhiều câu.',
      'Ngắn gọn, đúng trọng tâm nội dung cần tìm.',
      'Chỉ nhập một chữ cái bất kì.',
      'Nhập ngẫu nhiên các kí hiệu không có nghĩa.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Từ khóa ngắn gọn, rõ nghĩa và đúng trọng tâm sẽ giúp máy tìm kiếm trả về kết quả chính xác và nhanh chóng hơn.',
  },
  {
    id: 't4_hk1_60',
    text: 'Cụm từ nào sau đây mô tả một ví dụ về phần mềm trên điện thoại thông minh?',
    options: [
      'Bàn di chuột bằng nhựa mềm.',
      'Ốp lưng bằng nhựa của điện thoại.',
      'Bàn phím ảo trên điện thoại thông minh.',
      'Thẻ SIM được gắn với điện thoại.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Bàn phím ảo là phần mềm hiển thị trên màn hình cảm ứng. Ốp lưng, bàn di chuột và thẻ SIM đều là vật thể phần cứng/phụ kiện.',
  },
];


export const grade4CongNghe: Question[] = [];
export const grade4Essay: EssayQuestion[] = [];
