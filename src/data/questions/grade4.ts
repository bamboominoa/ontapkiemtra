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
      'Microsoft Excel',
      'Microsoft Word',
    ],
    optionImages: [
      { src: '/assets/q6/icon_a.png', alt: 'Biểu tượng phần mềm UniKey', label: 'UniKey' },
      { src: '/assets/q6/icon_b.png', alt: 'Biểu tượng phần mềm Microsoft PowerPoint', label: 'Microsoft PowerPoint' },
      { src: '/assets/q6/icon_c.png', alt: 'Biểu tượng phần mềm Microsoft Excel', label: 'Microsoft Excel' },
      { src: '/assets/q6/icon_d.png', alt: 'Biểu tượng phần mềm Microsoft Word', label: 'Microsoft Word' },
    ],
    correctAnswerIndex: 0,
    explanation:
      'UniKey (A) là phần mềm gõ tiếng Việt miễn phí. Microsoft PowerPoint, Microsoft Excel và Microsoft Word đều là phần mềm có bản quyền, phải mua phí.',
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


export const grade4CongNghe: Question[] = [
  // === 7 CÂU HỎI ĐỀ THI CHÍNH THỨC (TỪ ẢNH ĐÍNH KÈM) ===
  {
    id: 'cn4_hk1_1',
    text: 'Chọn đáp án đúng để điền vào chỗ trống: “Hoa thường được dùng để ..... nhà cửa và làm .... trong các dịp lễ, Tết, sinh nhật”',
    options: [
      'Đồ chơi - trang trí.',
      'Trang trí - quà tặng.',
      'Làm cảnh - đồ chơi.',
      'Làm cảnh - trang trí.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Hoa thường được dùng để trang trí nhà cửa và làm quà tặng trong các dịp lễ, Tết, sinh nhật.',
  },
  {
    id: 'cn4_hk1_2',
    text: 'Đặc điểm của hoa sen là:',
    options: [
      'Sống trên cạn.',
      'Nhị hoa có màu vàng.',
      'Chỉ dùng để làm cảnh.',
      'Nở vào mùa đông.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Hoa sen sống dưới nước, nở vào mùa hè, có cánh màu hồng/trắng/vàng, nhị hoa màu vàng và có nhiều công dụng (làm món ăn, làm thuốc, trang trí).',
  },
  {
    id: 'cn4_hk1_3',
    text: 'Người ta thường sử dụng loại chậu nào để trồng hoa?',
    options: [
      'Chậu nhựa.',
      'Chậu gốm.',
      'Chậu xi măng.',
      'Chậu nhựa, chậu gốm, chậu xi măng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Người ta thường sử dụng nhiều loại chậu khác nhau như chậu nhựa, chậu gốm, chậu sứ, chậu xi măng để trồng hoa, cây cảnh.',
  },
  {
    id: 'cn4_hk1_4',
    text: 'Bước 2 của quy trình gieo hạt hoa, cây cảnh trong chậu là?',
    options: [
      'Chuẩn bị vật liệu, vật dụng, dụng cụ.',
      'Cho giá thể vào chậu.',
      'Gieo hạt.',
      'Tưới nước.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Quy trình gieo hạt hoa, cây cảnh trong chậu gồm 4 bước: B1 Chuẩn bị vật liệu, vật dụng, dụng cụ; B2 Cho giá thể vào chậu; B3 Gieo hạt; B4 Tưới nước.',
  },
  {
    id: 'cn4_hk1_5',
    text: 'Yêu cầu về giá thể khi gieo hạt hoa, cây cảnh là gì?',
    options: [
      'Cách miệng chậu 2 cm.',
      'Cách miệng chậu 5 cm.',
      'Cách miệng chậu 2 cm đến 5 cm.',
      'Cách miệng chậu từ 5 cm trở lên.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Khi gieo hạt hoa, cây cảnh trong chậu, giá thể cần được cho vào chậu sao cho bề mặt giá thể cách miệng chậu từ 2 cm đến 5 cm.',
  },
  {
    id: 'cn4_hk1_6',
    text: 'Trồng hoa, cây cảnh trong chậu gồm mấy bước?',
    options: ['3', '4', '5', '6'],
    correctAnswerIndex: 2,
    explanation:
      'Quy trình trồng hoa, cây cảnh trong chậu gồm 5 bước: Chuẩn bị, Đậy bớt lỗ thoát nước, Cho giá thể vào chậu, Trồng cây, Tưới nước.',
  },
  {
    id: 'cn4_hk1_7',
    text: 'Chăm sóc hoa, cây cảnh bằng cách:',
    options: [
      'Vệ sinh lá cây.',
      'Bắt sâu cho cây.',
      'Cắt tỉa.',
      'Vệ sinh, bắt sâu, cắt tỉa.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Đây là câu hỏi thuộc đề thi chính thức: các việc chăm sóc hoa, cây cảnh gồm vệ sinh lá cây, bắt sâu cho cây và cắt tỉa.',
  },

  // === BÀI 1: LỢI ÍCH CỦA HOA, CÂY CẢNH ĐỐI VỚI ĐỜI SỐNG (10 CÂU) ===
  {
    id: 'cn4_hk1_8',
    text: 'Hoa và cây cảnh giúp làm sạch không khí nhờ khả năng nào sau đây?',
    options: [
      'Phát ra mùi hôi và thải bụi mịn ra xung quanh.',
      'Hấp thụ một số khí có mùi hôi và khí độc trong không khí.',
      'Làm tăng lượng khí các-bô-níc trong phòng học.',
      'Ngăn không cho ánh sáng mặt trời chiếu vào nhà.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Một số loại cây cảnh có khả năng hấp thụ khí có mùi hôi và khí độc, giúp không khí trong lành hơn.',
  },
  {
    id: 'cn4_hk1_9',
    text: 'Trong quá trình quang hợp, hoa và cây cảnh lấy vào khí nào và tạo ra khí nào?',
    options: [
      'Lấy vào khí ô-xi (O₂) và tạo ra khí các-bô-níc (CO₂).',
      'Lấy vào khí các-bô-níc (CO₂) và tạo ra khí ni-tơ.',
      'Lấy vào khí các-bô-níc (CO₂) và tạo ra khí ô-xi (O₂).',
      'Lấy vào khí ô-xi (O₂) và tạo ra khí độc.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Khi quang hợp, cây xanh lấy vào khí các-bô-níc (CO₂) và tạo ra khí ô-xi (O₂) cung cấp cho con người hô hấp.',
  },
  {
    id: 'cn4_hk1_10',
    text: 'Vì sao KHÔNG nên đặt quá nhiều hoa, cây cảnh trong phòng ngủ đóng kín cửa vào ban đêm?',
    options: [
      'Vì ban đêm đa số cây hấp thụ khí ô-xi (O₂) và thải ra khí các-bô-níc (CO₂).',
      'Vì ban đêm hoa và cây cảnh làm nhiệt độ phòng tăng cao đột ngột.',
      'Vì ban đêm cây cảnh hút hết ánh đèn trong phòng.',
      'Vì ban đêm hoa nở làm hỏng các đồ dùng bằng gỗ.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Vào ban đêm, phần lớn cây xanh hô hấp lấy ô-xi và thải các-bô-níc nên không đặt nhiều cây trong phòng ngủ đóng kín cửa.',
  },
  {
    id: 'cn4_hk1_11',
    text: 'Nhóm cây cảnh nào sau đây thường được nhắc tới với tác dụng làm sạch không khí trong nhà?',
    options: [
      'Cây lúa, cây ngô, cây khoai.',
      'Cây kim tiền, cây lưỡi hổ, cây lan ý, cây nha đam.',
      'Cây chuối, cây mít, cây xoài.',
      'Cây bàng, cây phượng, cây đa.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Các cây cảnh như kim tiền, ngọc ngân, nha đam, lan ý, lưỡi hổ, vạn niên thanh giúp làm sạch không khí trong nhà.',
  },
  {
    id: 'cn4_hk1_12',
    text: 'Nơi nào dưới đây thường dùng hoa, cây cảnh để trang trí cảnh quan?',
    options: [
      'Chỉ dùng được trong khu rừng sâu.',
      'Chỉ đặt được ở trên mặt nước.',
      'Chỉ dùng trong kho chứa hàng.',
      'Trường học, công viên, đường phố, văn phòng, nhà ở.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hoa và cây cảnh giúp làm đẹp cảnh quan ở trường học, công viên, đường phố, văn phòng, nhà ở và khu vui chơi.',
  },
  {
    id: 'cn4_hk1_13',
    text: 'Con người thường tặng hoa tươi cho thầy cô giáo, người thân vào những dịp nào để thể hiện tình cảm?',
    options: [
      'Ngày Nhà giáo Việt Nam 20-11, Quốc tế Phụ nữ 8-3, sinh nhật, khai trương.',
      'Khi muốn dọn dẹp vệ sinh lớp học.',
      'Khi cần sửa chữa đồ điện trong nhà.',
      'Khi đi ngủ vào mỗi buổi tối.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Hoa là món quà ý nghĩa thể hiện tình cảm vào các dịp lễ như 8-3, 20-11, sinh nhật, chúc mừng khai trương.',
  },
  {
    id: 'cn4_hk1_14',
    text: 'Ngoài trang trí và làm sạch không khí, hoa như hoa cúc, hoa sen, hoa nhài còn có lợi ích gì?',
    options: [
      'Làm vật liệu xây dựng nhà cửa.',
      'Làm nguyên liệu làm thuốc.',
      'Làm dây dẫn điện.',
      'Làm đồ chơi bằng nhựa.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Một số loài hoa như hoa cúc, hoa sen, hoa nhài, hoa hướng dương được dùng để làm thuốc.',
  },
  {
    id: 'cn4_hk1_15',
    text: 'Nhóm hoa nào thường được dùng làm nguyên liệu chế biến nước hoa?',
    options: [
      'Hoa chuối, hoa bí, hoa mướp.',
      'Hoa phượng, hoa bằng lăng.',
      'Hoa hồng, hoa oải hương, hoa cẩm chướng.',
      'Hoa dâm bụt, hoa cỏ may.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Hoa hồng, hoa oải hương và hoa cẩm chướng có hương thơm nên thường dùng để làm nước hoa.',
  },
  {
    id: 'cn4_hk1_16',
    text: 'Trung bình mỗi ngày một người trưởng thành cần hơn bao nhiêu lít không khí để hô hấp?',
    options: [
      'Hơn 70 lít không khí.',
      'Hơn 700 lít không khí.',
      'Hơn 70 000 lít không khí.',
      'Hơn 7 000 lít không khí.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Theo SGK Công nghệ 4, trung bình mỗi ngày một người trưởng thành cần hơn 7 000 lít không khí (tương đương lượng ô-xi do khoảng 140 cây xanh trưởng thành tạo ra).',
  },
  {
    id: 'cn4_hk1_17',
    text: 'Việc tự tay trồng và chăm sóc hoa, cây cảnh KHÔNG mang lại lợi ích nào sau đây?',
    options: [
      'Mang lại niềm vui, thư giãn tinh thần.',
      'Làm không khí trong phòng trở nên ô nhiễm hơn.',
      'Giúp rèn luyện sức khỏe.',
      'Có thể mang lại lợi ích kinh tế cho gia đình.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Trồng và chăm sóc hoa, cây cảnh mang lại niềm vui, rèn luyện sức khỏe, góp phần làm đẹp và tạo thu nhập kinh tế chứ không gây ô nhiễm không khí.',
  },

  // === BÀI 2: MỘT SỐ LOẠI HOA, CÂY CẢNH PHỔ BIẾN (10 CÂU) ===
  {
    id: 'cn4_hk1_18',
    text: 'Đặc điểm nào sau đây đúng với cây hoa hồng?',
    options: [
      'Thân có gai, lá màu xanh, mép lá hình răng cưa.',
      'Sống hoàn toàn dưới nước ở ao, hồ.',
      'Chỉ có duy nhất một màu hoa là màu trắng.',
      'Chỉ nở hoa vào dịp Tết Nguyên đán.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Cây hoa hồng có thân có gai, lá xanh với mép lá hình răng cưa, hoa có nhiều màu sắc và nở quanh năm.',
  },
  {
    id: 'cn4_hk1_19',
    text: 'Loài hoa nào phổ biến ở miền Bắc và thường nở rộ vào mùa xuân dịp Tết Nguyên đán?',
    options: ['Hoa mai.', 'Hoa sen.', 'Hoa đào.', 'Hoa phượng.'],
    correctAnswerIndex: 2,
    explanation:
      'Hoa đào phổ biến ở miền Bắc, có màu đỏ, hồng nhạt hoặc trắng và thường nở vào mùa xuân (Tết Nguyên đán).',
  },
  {
    id: 'cn4_hk1_20',
    text: 'Hoa mai có đặc điểm nổi bật nào sau đây?',
    options: [
      'Phổ biến ở miền Bắc, nở vào mùa hè.',
      'Phổ biến ở miền Nam, hoa thường màu vàng hoặc trắng, nở vào mùa xuân.',
      'Sống dưới nước, thân có gai nhọn.',
      'Chỉ nở vào mùa đông khi trời rất lạnh.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Hoa mai là loài hoa đặc trưng của mùa xuân miền Nam, thường có màu vàng hoặc trắng và nở vào dịp Tết Nguyên đán.',
  },
  {
    id: 'cn4_hk1_21',
    text: 'Hoa sen thường sống ở đâu và nở vào mùa nào trong năm?',
    options: [
      'Sống trên sa mạc, nở vào mùa đông.',
      'Sống trên núi đá, nở vào mùa thu.',
      'Sống dưới nước ở đầm, ao, hồ và nở vào mùa hè.',
      'Sống bám trên thân cây cổ thụ, nở quanh năm.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Hoa sen là loài cây sống dưới nước ở đầm, ao, hồ và thường nở rộ vào mùa hè.',
  },
  {
    id: 'cn4_hk1_22',
    text: 'Bộ phận nào của cây hoa sen thường được dùng để chế biến các món ăn?',
    options: [
      'Gai sen và vỏ cây sen.',
      'Rễ bám trên đá và quả chua.',
      'Lá khô rụng và nhựa cây.',
      'Hạt sen và ngó sen.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hạt sen và ngó sen thường được dùng chế biến món ăn ngon, còn lá sen và tâm sen có thể dùng làm thuốc.',
  },
  {
    id: 'cn4_hk1_23',
    text: 'Bộ phận nào của cây hoa sen thường được dùng để làm thuốc?',
    options: [
      'Lá sen và tâm sen.',
      'Gai của cây hoa sen.',
      'Cánh hoa mai.',
      'Vỏ hạt hướng dương.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Theo SGK Công nghệ 4, lá sen và tâm sen thường được sử dụng làm thuốc.',
  },
  {
    id: 'cn4_hk1_24',
    text: 'Dãy nào sau đây chỉ gồm các loại cây cảnh phổ biến được giới thiệu trong bài học?',
    options: [
      'Hoa đào, hoa mai, hoa sen.',
      'Cây thiết mộc lan, cây trạng nguyên, cây cọ cảnh, cây sống đời.',
      'Cây lúa, cây ngô, cây sắn, cây khoai.',
      'Cây xà cừ, cây nhãn, cây vải, cây ổi.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Một số cây cảnh phổ biến gồm thiết mộc lan, trạng nguyên, cọ cảnh, sống đời, xương rồng, sanh.',
  },
  {
    id: 'cn4_hk1_25',
    text: 'Cây hoa hồng có thể nở hoa như thế nào?',
    options: [
      'Chỉ mọc đơn lẻ và chỉ nở mỗi năm một lần.',
      'Không bao giờ mọc thành chùm.',
      'Mọc đơn lẻ hoặc thành chùm, nhiều màu sắc và nở quanh năm.',
      'Chỉ mọc thành chùm màu xanh lá cây.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Hoa hồng có nhiều màu sắc (đỏ, vàng, hồng, trắng, xanh, đen…), có thể mọc đơn lẻ hoặc thành chùm và nở quanh năm.',
  },
  {
    id: 'cn4_hk1_26',
    text: 'Để nhận biết một số loại hoa, cây cảnh phổ biến, chúng ta thường dựa vào đặc điểm của những bộ phận nào?',
    options: [
      'Giá bán của cây ở ngoài chợ.',
      'Loại bình tưới dùng cho cây.',
      'Kích thước của cái xẻng trồng cây.',
      'Đặc điểm của thân, lá hoặc hoa của cây.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Người ta nhận biết và phân biệt các loại hoa, cây cảnh dựa vào đặc điểm thân, lá hoặc hoa của chúng.',
  },
  {
    id: 'cn4_hk1_27',
    text: 'Cây nào dưới đây có đặc điểm là cây cảnh phổ biến (không phải cây lấy gỗ hay cây lương thực)?',
    options: [
      'Cây xương rồng.',
      'Cây lúa nước.',
      'Cây ngô nếp.',
      'Cây mía đường.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Cây xương rồng là một loại cây cảnh phổ biến thường được trồng trang trí trong chậu.',
  },

  // === BÀI 3: VẬT LIỆU VÀ DỤNG CỤ TRỒNG HOA, CÂY CẢNH TRONG CHẬU (9 CÂU) ===
  {
    id: 'cn4_hk1_28',
    text: 'Dưới đáy chậu trồng hoa, cây cảnh thường có lỗ để làm gì?',
    options: [
      'Để cây chui rễ ra ngoài không khí cho nhanh.',
      'Để thoát nước, tránh làm cây bị úng nước.',
      'Để đựng đất cho dễ bị rơi ra ngoài.',
      'Để giảm giá tiền khi mua chậu.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Đáy chậu trồng hoa, cây cảnh cần có lỗ thoát nước để nước thừa chảy ra ngoài, giúp rễ cây không bị ngập úng.',
  },
  {
    id: 'cn4_hk1_29',
    text: 'Khái niệm “giá thể” trong trồng hoa, cây cảnh được hiểu là gì?',
    options: [
      'Một loại phân hóa học dạng lỏng.',
      'Một loại dụng cụ dùng để xúc đất.',
      'Hỗn hợp vật liệu mà cây trồng có thể sống được trên đó.',
      'Tấm lưới đặt ở dưới đáy chậu.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo bảng giải thích thuật ngữ SGK Công nghệ 4, giá thể là hỗn hợp vật liệu mà cây trồng có thể sống được trên đó.',
  },
  {
    id: 'cn4_hk1_30',
    text: 'Những vật liệu nào sau đây thường được dùng làm giá thể trồng hoa, cây cảnh trong chậu?',
    options: [
      'Sỏi trắng, viên bi thủy tinh, cát biển mặn.',
      'Vụn nhựa, giấy báo cũ, xốp cứng.',
      'Mảnh sành sắc, dây thép, nắp chai.',
      'Xơ dừa, trấu hun, mùn cưa, than bùn.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Giá thể thường gặp gồm xơ dừa, trấu hun, mùn cưa, than bùn hoặc hỗn hợp nhiều thành phần.',
  },
  {
    id: 'cn4_hk1_31',
    text: 'Dụng cụ nào sau đây thường dùng để xúc giá thể khi trồng hoa, cây cảnh trong chậu?',
    options: [
      'Xẻng nhỏ.',
      'Kéo cắt giấy thủ công.',
      'Bình xịt nước.',
      'Bàn chải đánh răng.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Xẻng nhỏ là dụng cụ cầm tay phù hợp dùng để xúc và san phẳng giá thể trong chậu.',
  },
  {
    id: 'cn4_hk1_32',
    text: 'Khi trồng hoa, cây cảnh trong chậu, em đeo găng tay làm vườn nhằm mục đích gì?',
    options: [
      'Để tưới nước được nhiều hơn.',
      'Để giữ sạch và bảo vệ đôi tay khi làm việc với giá thể, cây trồng.',
      'Để đo chiều cao của miệng chậu.',
      'Để thay thế hoàn toàn xẻng nhỏ.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Găng tay làm vườn giúp bảo vệ bàn tay khỏi bẩn, trầy xước khi tiếp xúc với giá thể và cây cảnh.',
  },
  {
    id: 'cn4_hk1_33',
    text: 'Việc tận dụng chai nhựa đã qua sử dụng để làm chậu trồng hoa, cây cảnh mang lại ý nghĩa gì?',
    options: [
      'Làm tăng lượng rác thải nhựa ra môi trường.',
      'Làm cây cảnh không thể quang hợp được.',
      'Tiết kiệm vật liệu và góp phần bảo vệ môi trường.',
      'Làm giảm lượng ô-xi trong không khí.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Tái chế chai nhựa cũ làm chậu trồng cây vừa tiết kiệm vừa giúp giảm rác thải, bảo vệ môi trường.',
  },
  {
    id: 'cn4_hk1_34',
    text: 'Dựa vào vị trí đặt chậu, người ta có những loại chậu trồng hoa, cây cảnh nào sau đây?',
    options: [
      'Chậu bay, chậu nổi, chậu lặn.',
      'Chậu bằng gỗ mục, chậu bằng giấy, chậu bằng vải.',
      'Chậu tròn, chậu vuông, chậu tam giác.',
      'Chậu để bàn, chậu kẹp lan can, chậu treo.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Tùy vị trí trang trí, có các loại chậu tiện lợi như chậu để bàn, chậu kẹp lan can và chậu treo.',
  },
  {
    id: 'cn4_hk1_35',
    text: 'Sau khi sử dụng xong xẻng nhỏ, găng tay và bình tưới cây, em nên làm gì?',
    options: [
      'Vệ sinh sạch sẽ và cất dọn dụng cụ gọn gàng đúng nơi quy định.',
      'Để nguyên ngoài sân dưới trời mưa nắng.',
      'Bỏ chung vào thùng rác sinh hoạt.',
      'Cất trực tiếp vào cặp sách đi học.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Sau khi thực hành trồng cây, cần vệ sinh sạch sẽ và cất dọn dụng cụ gọn gàng để bảo quản và giữ an toàn.',
  },
  {
    id: 'cn4_hk1_36',
    text: 'Bình tưới cây dùng trong trồng hoa, cây cảnh trong chậu thường có dạng nào?',
    options: [
      'Ấm đun nước đang sôi.',
      'Bình tưới vòi sen hoặc bình xịt nước.',
      'Ca nhựa không có nắp và không có vòi.',
      'Chậu rửa mặt lớn.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Bình tưới vòi sen và bình xịt phun sương giúp tưới nước nhẹ nhàng, đều và không làm xói giá thể.',
  },

  // === BÀI 4: GIEO HẠT HOA, CÂY CẢNH TRONG CHẬU (9 CÂU) ===
  {
    id: 'cn4_hk1_37',
    text: 'Quy trình gieo hạt hoa, cây cảnh trong chậu gồm mấy bước?',
    options: ['2 bước.', '3 bước.', '4 bước.', '6 bước.'],
    correctAnswerIndex: 2,
    explanation:
      'Gieo hạt hoa, cây cảnh trong chậu gồm 4 bước: B1 Chuẩn bị; B2 Cho giá thể vào chậu; B3 Gieo hạt; B4 Tưới nước.',
  },
  {
    id: 'cn4_hk1_38',
    text: 'Thứ tự đúng của 4 bước gieo hạt hoa, cây cảnh trong chậu là:',
    options: [
      'Chuẩn bị → Gieo hạt → Cho giá thể vào chậu → Tưới nước.',
      'Cho giá thể vào chậu → Chuẩn bị → Gieo hạt → Tưới nước.',
      'Tưới nước → Chuẩn bị → Cho giá thể vào chậu → Gieo hạt.',
      'Chuẩn bị → Cho giá thể vào chậu → Gieo hạt → Tưới nước.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Trình tự đúng là: Chuẩn bị vật liệu, vật dụng, dụng cụ → Cho giá thể vào chậu → Gieo hạt → Tưới nước.',
  },
  {
    id: 'cn4_hk1_39',
    text: 'Trước khi gieo, để xử lí hạt giống người ta thường ngâm hạt trong nước ấm theo tỉ lệ nào?',
    options: [
      '2 phần nước sôi pha với 3 phần nước lạnh.',
      '5 phần nước sôi pha với 1 phần nước lạnh.',
      '100% nước sôi để hạt nở nhanh.',
      'Chỉ ngâm bằng nước đá lạnh.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Trước khi gieo, hạt giống thường được ngâm trong nước ấm theo tỉ lệ 2 phần nước sôi + 3 phần nước lạnh.',
  },
  {
    id: 'cn4_hk1_40',
    text: 'Thời gian ngâm hạt giống trong nước ấm trước khi gieo theo hướng dẫn trong SGK là bao lâu?',
    options: [
      'Từ 1 phút đến 2 phút.',
      'Từ 2 giờ đến 5 giờ.',
      'Từ 2 ngày đến 5 ngày.',
      'Từ 2 tuần đến 3 tuần.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Xử lí hạt giống bằng cách ngâm trong nước ấm (2 sôi : 3 lạnh) từ 2 giờ đến 5 giờ trước khi gieo.',
  },
  {
    id: 'cn4_hk1_41',
    text: 'Trong quy trình gieo hạt hoa, cây cảnh trong chậu, “hạt giống” được hiểu là gì?',
    options: [
      'Hạt chỉ dùng để nấu cháo hoặc rang ăn.',
      'Quả chín còn nguyên vỏ cứng.',
      'Hạt dùng để gieo thành cây con.',
      'Lá cây rụng xuống mặt đất.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Theo SGK Công nghệ 4, hạt giống là hạt để gieo thành cây con.',
  },
  {
    id: 'cn4_hk1_42',
    text: 'Ở bước gieo hạt vào chậu, sau khi đặt hạt giống lên bề mặt giá thể ta cần làm gì?',
    options: [
      'Đặt một viên gạch nặng lên trên hạt.',
      'Đổ đầy nước ngập miệng chậu.',
      'Để hạt nằm trần hoàn toàn trên nắng gắt.',
      'Lấp kín hạt bằng một lớp giá thể mỏng.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hạt giống sau khi gieo cần được lấp kín bởi một lớp giá thể mỏng để giữ ẩm và giúp hạt nảy mầm thuận lợi.',
  },
  {
    id: 'cn4_hk1_43',
    text: 'Ở bước 4 (Tưới nước) sau khi gieo hạt, ta nên tưới nước như thế nào?',
    options: [
      'Tưới nhẹ dạng phun sương cho giá thể đủ ẩm.',
      'Dùng vòi nước chảy thật mạnh xối thẳng vào hạt.',
      'Không cần tưới nước cho đến khi cây ra hoa.',
      'Đổ nước thật đầy cho hạt nổi lên mặt nước.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Tưới nhẹ dạng phun sương giúp giá thể ẩm đều mà không làm trôi hạt hay xô lệch lớp giá thể mỏng phủ trên hạt.',
  },
  {
    id: 'cn4_hk1_44',
    text: 'Sau khi gieo hạt trong chậu, nên tưới nước vào thời điểm nào và mấy lần mỗi ngày?',
    options: [
      'Mỗi ngày 5 lần vào giữa buổi trưa.',
      '1–2 lần/ngày vào sáng sớm và chiều mát.',
      '1 lần/tháng vào ban đêm.',
      'Chỉ tưới vào đúng 12 giờ trưa.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Nên tưới nước nhẹ nhàng 1–2 lần mỗi ngày vào sáng sớm và chiều mát để duy trì độ ẩm cho hạt nảy mầm.',
  },
  {
    id: 'cn4_hk1_45',
    text: 'Yêu cầu nào sau đây KHÔNG đúng đối với sản phẩm sau khi gieo hạt hoa, cây cảnh trong chậu?',
    options: [
      'Giá thể cách miệng chậu khoảng 2 cm đến 5 cm.',
      'Hạt được lấp kín bởi một lớp giá thể mỏng.',
      'Hạt nổi lộ ra ngoài và giá thể khô rang.',
      'Giá thể được tưới nước đủ ẩm.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Sản phẩm gieo hạt đạt yêu cầu khi giá thể cách miệng chậu 2–5 cm, hạt được lấp kín bởi lớp giá thể mỏng và tưới đủ ẩm.',
  },

  // === BÀI 5: TRỒNG HOA, CÂY CẢNH TRONG CHẬU (8 CÂU) ===
  {
    id: 'cn4_hk1_46',
    text: 'Bước 2 trong quy trình trồng hoa, cây cảnh trong chậu là gì?',
    options: [
      'Chuẩn bị vật liệu, vật dụng, dụng cụ.',
      'Tưới nước quanh gốc cây.',
      'Trồng cây vào chính giữa chậu.',
      'Đậy bớt lỗ thoát nước ở đáy chậu.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Bước 2 của quy trình trồng hoa, cây cảnh trong chậu là đậy bớt lỗ thoát nước ở đáy chậu.',
  },
  {
    id: 'cn4_hk1_47',
    text: 'Vật liệu nào phù hợp để đậy bớt lỗ thoát nước ở đáy chậu khi trồng cây?',
    options: [
      'Tấm lưới nhỏ hoặc viên sỏi lớn hơn lỗ thoát nước.',
      'Tờ giấy vệ sinh ướt.',
      'Túi ni-lông bịt kín hoàn toàn đáy chậu.',
      'Viên kẹo dẻo.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Ta dùng tấm lưới nhỏ hoặc viên sỏi lớn hơn lỗ thoát nước để giá thể không trôi ra ngoài mà nước thừa vẫn thoát được.',
  },
  {
    id: 'cn4_hk1_48',
    text: 'Thứ tự đúng của 5 bước trồng hoa, cây cảnh trong chậu là:',
    options: [
      'Chuẩn bị → Cho giá thể → Đậy lỗ thoát nước → Trồng cây → Tưới nước.',
      'Chuẩn bị → Đậy bớt lỗ thoát nước → Cho giá thể vào chậu → Trồng cây → Tưới nước.',
      'Đậy bớt lỗ thoát nước → Chuẩn bị → Trồng cây → Cho giá thể → Tưới nước.',
      'Chuẩn bị → Trồng cây → Tưới nước → Cho giá thể → Đậy lỗ thoát nước.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Quy trình 5 bước trồng hoa, cây cảnh trong chậu: B1 Chuẩn bị; B2 Đậy bớt lỗ thoát nước; B3 Cho giá thể vào chậu; B4 Trồng cây; B5 Tưới nước.',
  },
  {
    id: 'cn4_hk1_49',
    text: 'Khi thực hiện bước 4 (Trồng cây), em cần đặt cây giống như thế nào?',
    options: [
      'Đặt cây nằm ngang sát thành chậu.',
      'Để rễ cây phơi hẳn ra ngoài miệng chậu.',
      'Đặt cây thẳng giữa chậu, thêm giá thể lấp kín gốc và rễ, ấn nhẹ quanh gốc cho chắc.',
      'Cắm ngược ngọn cây xuống dưới đáy chậu.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Đặt cây thẳng đứng vào chính giữa chậu, thêm giá thể lấp kín gốc và rễ rồi ấn nhẹ xung quanh gốc để cây đứng vững.',
  },
  {
    id: 'cn4_hk1_50',
    text: 'Theo SGK Công nghệ 4, “cây giống” là gì?',
    options: [
      'Hạt khô chưa được xử lí.',
      'Chậu nhựa mới mua về.',
      'Hỗn hợp xơ dừa và trấu hun.',
      'Cây con, cành hoặc lá để hình thành cây mới.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Cây giống là cây con, cành hoặc lá được dùng để trồng và hình thành cây mới.',
  },
  {
    id: 'cn4_hk1_51',
    text: 'Ở bước 5 sau khi trồng cây hoa, cây cảnh vào chậu, ta cần tưới nước như thế nào?',
    options: [
      'Tưới nhẹ nước quanh gốc cây cho giá thể đủ ẩm.',
      'Xối nước thật mạnh làm bật gốc cây lên.',
      'Chỉ tưới vào thành ngoài của chậu.',
      'Phơi chậu ngoài nắng gắt và không tưới nước.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Cần tưới nhẹ quanh gốc cây để giá thể kết chặt nhẹ nhàng với rễ và cung cấp độ ẩm cho cây mới trồng.',
  },
  {
    id: 'cn4_hk1_52',
    text: 'So với quy trình gieo hạt trong chậu, quy trình trồng hoa, cây cảnh bằng cây giống có thêm bước nào?',
    options: [
      'Bước tưới nước cho chậu.',
      'Bước đậy bớt lỗ thoát nước ở đáy chậu.',
      'Bước chuẩn bị vật liệu, dụng cụ.',
      'Bước cho giá thể vào chậu.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Quy trình gieo hạt gồm 4 bước; quy trình trồng cây trong chậu gồm 5 bước do có bước đậy bớt lỗ thoát nước ở đáy chậu.',
  },
  {
    id: 'cn4_hk1_53',
    text: 'Yêu cầu nào sau đây cho thấy chậu hoa, cây cảnh sau khi trồng đã đạt yêu cầu?',
    options: [
      'Cây bị nghiêng đổ và hở rễ ra ngoài.',
      'Giá thể đổ đầy tràn hẳn lên trên miệng chậu.',
      'Giá thể vừa kín gốc và rễ, cách miệng chậu 2–5 cm, cây chắc chắn và đủ ẩm.',
      'Đáy chậu bị bịt kín không thoát được nước.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Sản phẩm trồng cây đạt yêu cầu khi giá thể vừa kín gốc và rễ, cách miệng chậu 2–5 cm, cây đứng chắc chắn và giá thể được tưới đủ ẩm.',
  },

  // === BÀI 6: CHĂM SÓC HOA, CÂY CẢNH TRONG CHẬU — CHỈ TIẾT 1 (7 CÂU) ===
  {
    id: 'cn4_hk1_54',
    text: 'Hoa và cây cảnh cần được đảm bảo đủ ánh sáng để thực hiện quá trình nào?',
    options: [
      'Quá trình thoát nước qua đáy chậu.',
      'Quá trình làm cứng chậu nhựa.',
      'Quá trình hút sỏi ở đáy chậu.',
      'Quá trình quang hợp.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Hoa và cây cảnh cần đủ ánh sáng để quang hợp và sinh trưởng, phát triển khỏe mạnh.',
  },
  {
    id: 'cn4_hk1_55',
    text: 'Khi bị thiếu ánh sáng, hoa và cây cảnh thường có biểu hiện như thế nào?',
    options: [
      'Cây yếu, vươn dài, dễ đổ, thân và lá nhạt màu hoặc vàng úa.',
      'Cây mập mạp, lá xanh đậm và cứng cáp.',
      'Lá cây bị cháy xém do nắng nóng.',
      'Cây nở nhiều hoa rực rỡ hơn bình thường.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Thiếu ánh sáng khiến cây yếu ớt, thân vươn dài, dễ đổ, màu thân và lá nhạt đi hoặc vàng úa.',
  },
  {
    id: 'cn4_hk1_56',
    text: 'Điều gì có thể xảy ra nếu hoa và cây cảnh phải chịu ánh sáng quá mạnh (thừa sáng)?',
    options: [
      'Lá cây luôn xanh mướt và mát lạnh.',
      'Lá cây có thể bị vàng hoặc cháy lá.',
      'Giá thể trong chậu tự nhiên đầy lên.',
      'Đáy chậu mọc thêm lỗ thoát nước.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Ánh sáng quá mạnh, chiếu gắt trong thời gian dài sẽ khiến nhiều loại hoa, cây cảnh bị vàng hoặc cháy lá.',
  },
  {
    id: 'cn4_hk1_57',
    text: 'Cách nào sau đây giúp cung cấp ánh sáng phù hợp cho hoa, cây cảnh trồng trong nhà?',
    options: [
      'Cất kín cây vào trong tủ gỗ đóng cửa.',
      'Phủ kín vải đen lên toàn bộ tán lá.',
      'Đặt cây gần cửa sổ đón nắng, đưa ra ban công hoặc dùng đèn điện chiếu sáng phù hợp.',
      'Đặt cây trong phòng tối không có cửa sổ.',
    ],
    correctAnswerIndex: 2,
    explanation:
      'Để đảm bảo ánh sáng cho cây trong nhà, có thể đặt gần cửa sổ đón nắng, thỉnh thoảng đưa ra ban công/ngoài trời hoặc chiếu sáng bằng đèn điện phù hợp.',
  },
  {
    id: 'cn4_hk1_58',
    text: 'Dấu hiệu dễ nhận thấy nhất cho thấy chậu hoa, cây cảnh đang bị thiếu nước là gì?',
    options: [
      'Thân cây vươn dài rất nhanh.',
      'Nước đọng ngập trên mặt chậu.',
      'Hoa nở to và thơm hơn hẳn.',
      'Cây bị héo, rũ lá.',
    ],
    correctAnswerIndex: 3,
    explanation:
      'Khi thiếu nước, cây không hút đủ ẩm nên xuất hiện hiện tượng héo, rũ lá.',
  },
  {
    id: 'cn4_hk1_59',
    text: 'Ba cách tưới nước phổ biến cho hoa, cây cảnh trong chậu được giới thiệu trong SGK là:',
    options: [
      'Dùng bình xịt, bình tưới cây và hệ thống tưới nhỏ giọt.',
      'Dùng xẻng nhỏ, găng tay và kéo.',
      'Dùng quạt máy, đèn pin và thước kẻ.',
      'Dùng chai nước đá, giấy thấm và ống hút.',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Ba cách tưới nước phổ biến là tưới bằng bình xịt, bình tưới cây và hệ thống tưới nhỏ giọt (tưới từng giọt cho cây).',
  },
  {
    id: 'cn4_hk1_60',
    text: 'Phát biểu nào sau đây đúng về việc tưới nước cho hoa, cây cảnh trong chậu?',
    options: [
      'Chỉ cần tưới thật nhiều nước một lần rồi không bao giờ tưới nữa.',
      'Thiếu hoặc thừa nước đều ảnh hưởng đến sự sống của cây; cần tưới nhẹ, đều, đủ ẩm và định kì.',
      'Loại cây cảnh nào cũng cần lượng nước giống hệt nhau mỗi ngày.',
      'Tưới càng ngập nước thì cây cảnh càng khỏe mạnh.',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Thiếu hoặc thừa nước đều ảnh hưởng xấu đến sự sống và phát triển của cây. Cần tưới nhẹ, đều, đủ ẩm toàn bộ giá thể và định kì phù hợp từng loại cây.',
  },
];
export const grade4Essay: EssayQuestion[] = [];
