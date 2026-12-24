// Tin học bài 1–5, 8, 9 và Công nghệ bài 1–4 (học kì 1). Câu hỏi tự soạn theo SGK.
// Tin học bài 8, 9: bản sách trong máy chỉ tới trang 38, phần sau soạn theo mục lục, chưa đối chiếu.
(function () {
const B = window.MON_BAI, N = window.MON_NHOM;

B("tin-1", {
  mucTieu: ["Phân biệt thông tin và quyết định.", "Biết ba dạng thông tin: chữ, hình ảnh, âm thanh.", "Lấy được ví dụ trong đời sống."],
  hoi: ["Sáng nay chuông báo thức kêu, con làm gì?", "Con thức dậy.", "Con đánh răng.", "Con chuẩn bị đi học."],
  doan: ["Trời mưa, con mang áo mưa. “Trời mưa” là:", "thông tin", "quyết định"],
  manh: [
    ["💡", "Thông tin và quyết định", ["Những điều em biết là thông tin.", "Từ thông tin, em suy nghĩ rồi đưa ra quyết định."], ["“Mang áo mưa đi học” là:", "quyết định", "thông tin"]],
    ["🔑", "Vai trò của thông tin", ["Cần có thông tin mới quyết định đúng.", "Thông tin thay đổi thì quyết định có thể thay đổi."], ["Biết hôm nay có tiết thể dục, con đi giày:", "thể thao", "cao gót"]],
    ["👀", "Ba dạng thông tin", ["Dạng chữ: biển tên trường.", "Dạng hình ảnh: tranh vẽ, biển báo hình.", "Dạng âm thanh: tiếng trống, tiếng chim."], ["Tiếng trống trường là thông tin dạng:", "âm thanh", "chữ", "hình ảnh"]]
  ],
  tap: [N("Xếp vào đúng dạng thông tin.", ["Chữ", "Hình ảnh", "Âm thanh"], ["Trang sách", "Dòng tên lớp"], ["Bức tranh", "Đèn giao thông màu đỏ"], ["Tiếng còi xe", "Lời cô giảng"]), N("Đâu là thông tin, đâu là quyết định?", ["Thông tin", "Quyết định"], ["Trời nắng to", "Mai có bài kiểm tra", "Chuông reo"], ["Đội mũ khi ra ngoài", "Ôn bài tối nay", "Vào lớp"]), ["Đèn đỏ bật, con dừng lại. Điều giúp con quyết định là:", "đèn đỏ", "việc dừng lại"], ["Biển “Muốn biết thì hỏi, muốn giỏi thì học” là thông tin dạng:", "chữ", "âm thanh"], ["Giác quan nhận ra âm thanh:", "tai", "mũi", "lưỡi"], ["Không có thông tin vẫn quyết định đúng được.", false], ["Thông tin có ở quanh ta.", true]],
  lat: [["chữ", "trang sách"], ["hình ảnh", "bức tranh"], ["âm thanh", "tiếng hát"], ["mắt", "nhìn"], ["tai", "nghe"], ["mây đen", "mang áo mưa"]],
  dieu: { ten: "Thả diều: thông tin hay quyết định?", chon: ["Thông tin", "Quyết định"], cau: [["Trời sắp mưa", "Thông tin"], ["Cất quần áo vào", "Quyết định"], ["Đã 9 giờ tối", "Thông tin"], ["Đi ngủ", "Quyết định"], ["Bạn đang ốm", "Thông tin"], ["Gọi điện hỏi thăm", "Quyết định"]] },
  thu: [["Ba dạng thông tin thường gặp:", "chữ, hình ảnh, âm thanh", "to, nhỏ, vừa"], ["Thông tin giúp ta:", "ra quyết định", "ngủ ngon hơn"], ["Tiếng chim hót là dạng:", "âm thanh", "hình ảnh"], ["“Chọn đồng phục để đi học” là quyết định.", true], ["Tranh cổ động là thông tin chỉ ở dạng âm thanh.", false], ["Câu nào là quyết định?", "Minh rủ An lên thư viện.", "Thư viện có truyện mới."]]
});

B("tin-2", {
  mucTieu: ["Biết thông tin được thu nhận, xử lí rồi ra quyết định.", "Biết bộ não xử lí thông tin.", "Biết một số máy cũng nhận và xử lí thông tin."],
  hoi: ["Khi hát theo nhạc, tai, mắt và não con làm gì?", "Tai nghe nhạc.", "Mắt xem lời.", "Não giúp con hát đúng."],
  doan: ["Bộ phận xử lí thông tin của con người là:", "bộ não", "bàn chân", "mái tóc"],
  manh: [
    ["🧠", "Con người xử lí thông tin", ["Thu nhận → xử lí → quyết định.", "Mắt, tai thu nhận; bộ não xử lí và điều khiển hành động."], ["Sau khi thu nhận thông tin là bước:", "xử lí", "đi ngủ"]],
    ["📺", "Máy xử lí thông tin", ["Ti vi, máy giặt, điều hoà nhận thông tin ta đưa vào rồi làm theo.", "Bấm số 3 trên điều khiển, ti vi chuyển kênh 3."], ["Bấm phím 3, thông tin ti vi nhận được là:", "số 3", "màu đỏ"]],
    ["🎤", "Điều khiển bằng giọng nói", ["Có ti vi nghe được lời nói.", "Khi đó thông tin nhận được là âm thanh."], ["Nói “mở ti vi” là thông tin dạng:", "âm thanh", "chữ"]]
  ],
  tap: [{ k: "xep", q: "Sắp xếp quá trình xử lí thông tin.", manh: ["Thu nhận thông tin", "Xử lí thông tin", "Quyết định"] }, ["Dây diều chùng, bạn chạy ngược gió. Thông tin thu nhận là:", "dây diều bị chùng", "chạy ngược gió"], ["Kết quả xử lí trong việc thả diều là:", "chạy ngược chiều gió", "dây diều bị chùng"], ["Bấm nút (+) trên bếp từ, bếp sẽ:", "tăng nhiệt", "tắt hẳn"], ["Điện thoại chụp cánh đồng, thông tin nhận vào dạng:", "hình ảnh", "mùi"], N("Thiết bị nào nhận lệnh điều khiển được?", ["Điều khiển được", "Không"], ["Ti vi", "Máy giặt", "Quạt có điều khiển"], ["Cái bàn", "Quyển vở", "Cái thước"]), ["Máy móc cũng có thể tiếp nhận thông tin.", true], ["Chân tay là nơi xử lí thông tin.", false]],
  lat: [["mắt", "thu nhận hình ảnh"], ["tai", "thu nhận âm thanh"], ["bộ não", "xử lí"], ["điều khiển ti vi", "đưa lệnh"], ["máy giặt", "làm theo chế độ đã chọn"], ["hát theo", "hành động"]],
  dieu: { ten: "Thả diều: người hay máy?", chon: ["Người", "Máy"], cau: [["Bộ não nghĩ cách giải toán", "Người"], ["Điều hoà chỉnh nhiệt độ", "Máy"], ["Em nghe cô và ghi bài", "Người"], ["Ti vi chuyển kênh", "Máy"], ["Em tránh vũng nước", "Người"], ["Bếp từ tăng nhiệt", "Máy"]] },
  thu: [["Nơi xử lí thông tin, điều khiển hành động:", "bộ não", "đôi tai"], ["Con người điều khiển máy bằng cách:", "cung cấp thông tin cho máy", "mắng máy"], ["Sau xử lí thông tin là:", "quyết định", "quên đi"], ["Ti vi nhận số ta bấm rồi chuyển kênh.", true], ["Đôi mắt xử lí mọi thông tin thay bộ não.", false], ["Bố kể chuyện, Minh quyết định kể lại cho bạn. “Kể lại” là:", "kết quả xử lí", "thông tin thu nhận"]]
});

B("tin-3", {
  mucTieu: ["Kể được bộ phận cơ bản của máy tính và chức năng.", "Nhận biết máy tính xách tay, máy tính bảng, điện thoại.", "Giữ an toàn về điện."],
  hoi: ["Con đã thấy máy tính có những bộ phận nào?", "Màn hình.", "Bàn phím.", "Chuột."],
  doan: ["Bộ phận để gõ chữ vào máy là:", "bàn phím", "màn hình", "loa"],
  manh: [
    ["🖥️", "Bốn bộ phận cơ bản", ["Thân máy: có bộ xử lí, như “bộ não” của máy.", "Màn hình: hiện kết quả.", "Bàn phím: gõ thông tin vào.", "Chuột: điều khiển thuận tiện. Loa: phát âm thanh."], ["Bộ phận giống bộ não nằm trong:", "thân máy", "chuột", "loa"]],
    ["💻", "Máy khác", ["Máy tính xách tay có vùng cảm ứng chuột.", "Điện thoại, máy tính bảng có màn hình cảm ứng: vừa là chuột vừa là bàn phím."], ["Máy tính bảng nhận lệnh khi ta:", "chạm màn hình", "thổi vào máy"]],
    ["⚡", "An toàn điện", ["Hỏi người lớn khi bật, tắt.", "Không tự cắm, rút dây; không lau bằng khăn ướt.", "Không vừa sạc vừa dùng; không ăn uống cạnh máy."], ["Vệ sinh bàn phím bằng:", "chổi phủi hoặc khăn mềm khô", "bình xịt nước"]]
  ],
  tap: [{ k: "noi", q: "Nối bộ phận với chức năng.", cap: [["màn hình", "hiển thị kết quả"], ["bàn phím", "nhập chữ, số"], ["chuột", "điều khiển con trỏ"], ["loa", "phát âm thanh"]] }, ["Bốn bộ phận cơ bản của máy tính để bàn:", "thân máy, màn hình, bàn phím, chuột", "màn hình, máy in, loa, quạt"], ["Máy không phát ra tiếng, cần thêm:", "loa", "chuột", "bàn phím"], N("Xếp việc làm.", ["Nên", "Không nên"], ["Báo thầy cô khi dây lỏng", "Sạc đầy pin rồi mới dùng"], ["Tự cắm lại dây điện", "Lau máy bằng khăn ướt", "Uống nước cạnh bàn phím"]), ["Ngửi thấy mùi khét ở dây điện, con:", "ra ngoài báo người lớn ngay", "cứ làm tiếp", "tự rút dây"], ["Màn hình cảm ứng cũng nhận thông tin vào.", true], ["Máy tính không cần điện.", false]],
  lat: [["thân máy", "chứa bộ xử lí"], ["màn hình", "giống ti vi"], ["bàn phím", "nhiều phím"], ["chuột", "nút trái, phải"], ["loa", "âm thanh"], ["cảm ứng", "chạm ngón tay"]],
  dieu: { ten: "Thả diều: an toàn hay nguy hiểm?", chon: ["An toàn", "Nguy hiểm"], cau: [["Hỏi người lớn trước khi bật máy", "An toàn"], ["Cắm kéo vào ổ điện", "Nguy hiểm"], ["Vừa sạc vừa chơi điện thoại", "Nguy hiểm"], ["Lau máy bằng khăn mềm khô", "An toàn"], ["Tự rút dây nguồn", "Nguy hiểm"], ["Giữ bàn máy sạch, khô", "An toàn"]] },
  thu: [["Bộ phận hiển thị kết quả:", "màn hình", "chuột"], ["Điện thoại thông minh cũng là một loại máy tính.", true], ["Thấy dây chuột bị tuột ở phòng máy:", "báo thầy cô", "tự ý sửa"], ["Dùng khăn ướt lau máy là đúng.", false], ["Bàn phím dùng để:", "nhập thông tin", "phát nhạc"], ["Chuột máy tính giúp:", "điều khiển máy thuận tiện", "cấp điện"]]
});

B("tin-4", {
  mucTieu: ["Ngồi đúng tư thế khi dùng máy.", "Cầm chuột đúng, biết các thao tác chuột.", "Biết bật, tắt máy đúng cách."],
  hoi: ["Con ngồi trước máy tính thế nào?", "Lưng thẳng.", "Mắt cách màn hình.", "Chân đặt trên sàn."],
  doan: ["Mắt nên cách màn hình khoảng:", "50 – 80 cm", "5 cm", "3 mét"],
  manh: [
    ["🪑", "Tư thế ngồi", ["Lưng thẳng, vai thả lỏng, chân đặt trên sàn.", "Mắt ngang tầm màn hình, cách 50 – 80 cm.", "Dùng khoảng 30 phút thì nghỉ."], ["Ngồi sai lâu ngày dễ bị:", "cận thị, vẹo cột sống", "đau răng"]],
    ["🖱️", "Thao tác chuột", ["Ngón trỏ ở nút trái, ngón giữa ở nút phải.", "Di chuyển, nháy, nháy nút phải, nháy đúp, kéo thả."], ["Nhấn nút trái nhanh hai lần là:", "nháy đúp chuột", "kéo thả chuột"]],
    ["⏻", "Bật, tắt máy", ["Bật: nhấn công tắc ở thân máy và màn hình.", "Tắt: đóng phần mềm, chọn Start → Power → Shut down.", "Không rút phích điện để tắt."], ["Cách tắt máy đúng:", "chọn Shut down", "rút phích điện"]]
  ],
  tap: [{ k: "noi", q: "Nối thao tác với cách làm.", cap: [["nháy chuột", "nhấn nút trái một lần"], ["nháy đúp", "nhấn nút trái hai lần nhanh"], ["nháy phải", "nhấn nút phải một lần"], ["kéo thả", "giữ nút trái và di chuyển"]] }, ["Muốn đưa biểu tượng sang chỗ khác, con dùng:", "kéo thả chuột", "nháy đúp"], ["Muốn mở phần mềm trên màn hình nền, con:", "nháy đúp vào biểu tượng", "gõ mạnh bàn phím"], { k: "xep", q: "Sắp xếp các bước tắt máy.", cot: true, manh: ["Đóng các phần mềm đang mở", "Nháy chuột vào Start", "Nháy chuột vào Power", "Nháy chuột vào Shut down"] }, ["Tư thế đúng:", "ngồi thẳng lưng", "nằm sấp xem máy", "cúi sát màn hình"], ["Nên cầm chuột bằng tay phải, ngón trỏ đặt nút trái.", true], ["Được tự ý xoá biểu tượng trên màn hình nền.", false]],
  lat: [["nút trái", "ngón trỏ"], ["nút phải", "ngón giữa"], ["nút cuộn", "cuộn trang"], ["Shut down", "tắt máy"], ["30 phút", "nghỉ mắt"], ["biểu tượng", "hình trên màn hình nền"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["Để màn hình sát mắt", "Sai"], ["Hai chân đặt trên sàn", "Đúng"], ["Tắt máy bằng cách rút điện", "Sai"], ["Đóng phần mềm trước khi tắt máy", "Đúng"], ["Ngồi chơi máy 3 giờ liền", "Sai"], ["Tay đặt ngang tầm bàn phím", "Đúng"]] },
  thu: [["Nháy đúp chuột thường dùng để:", "mở phần mềm", "tắt điện"], ["Sau khoảng 30 phút nên:", "nghỉ ngơi", "tăng độ sáng"], ["Chuột thường có:", "nút trái, nút phải, nút cuộn", "chỉ một nút"], ["Điều khiển chuột là điều khiển con trỏ trên màn hình.", true], ["Để ánh nắng chiếu thẳng vào màn hình là tốt.", false], ["Khi máy đang chạy, không nên:", "di chuyển thân máy", "gõ phím"]]
});

B("tin-5", {
  mucTieu: ["Kể tên các hàng phím của khu vực chính.", "Đặt tay đúng ở hàng phím cơ sở.", "Gõ đúng ngón, luyện gõ thường xuyên."],
  hoi: ["Con đã gõ bàn phím bao giờ chưa? Gõ bằng mấy ngón?", "Một ngón.", "Hai ngón.", "Nhiều ngón."],
  doan: ["Hai phím có gờ là:", "F và J", "A và L", "Q và P"],
  manh: [
    ["⌨️", "Các hàng phím", ["Hàng phím số.", "Hàng trên: Q W E R T Y U I O P.", "Hàng cơ sở: A S D F G H J K L.", "Hàng dưới: Z X C V B N M.", "Hàng có phím cách."], ["Chữ A nằm ở hàng:", "cơ sở", "trên", "dưới"]],
    ["🤲", "Đặt tay", ["Hai ngón trỏ đặt lên F và J.", "Hai ngón cái đặt ở phím cách.", "Gõ xong đưa ngón về hàng cơ sở."], ["Ngón cái dùng để gõ:", "phím cách", "phím số"]],
    ["🎯", "Luyện gõ", ["Mỗi ngón chỉ gõ một số phím nhất định.", "Phần mềm luyện gõ cho biết độ chính xác và số từ mỗi phút."], ["Gõ đúng ngón giúp:", "nhanh và chính xác", "hỏng phím"]]
  ],
  tap: [N("Xếp chữ vào đúng hàng phím.", ["Hàng trên", "Hàng cơ sở", "Hàng dưới"], ["Q", "R", "U"], ["S", "F", "J"], ["Z", "B", "M"]), ["Phím F và J thuộc hàng:", "cơ sở", "trên", "dưới"], ["Gõ xong, ngón tay trở về:", "hàng phím cơ sở", "hàng phím số"], { k: "xep", q: "Gõ lần lượt các phím tay trái ở hàng cơ sở từ ngoài vào.", manh: ["A", "S", "D", "F"] }, ["Ngón trỏ tay trái đặt ở phím:", "F", "A", "J"], ["Ngón trỏ tay phải đặt ở phím:", "J", "F", "K"], ["Phím dài nhất dùng để cách chữ là phím cách.", true], ["Nên gõ cả bàn phím chỉ bằng một ngón.", false]],
  lat: [["F", "ngón trỏ trái"], ["J", "ngón trỏ phải"], ["phím cách", "ngón cái"], ["A S D F", "tay trái"], ["J K L", "tay phải"], ["Q W E", "hàng trên"]],
  dieu: { ten: "Thả diều: hàng trên hay hàng dưới?", chon: ["Trên", "Dưới"], cau: [["E", "Trên"], ["C", "Dưới"], ["P", "Trên"], ["N", "Dưới"], ["T", "Trên"], ["X", "Dưới"]] },
  thu: [["Hàng phím cơ sở có chữ:", "A S D F", "Q W E R", "Z X C V"], ["Hai phím có gờ giúp:", "đặt tay đúng vị trí mà không cần nhìn", "trang trí"], ["Ngón cái đặt ở:", "phím cách", "phím Q"], ["Chữ M ở hàng dưới.", true], ["Chữ O ở hàng cơ sở.", false], ["Muốn gõ giỏi cần:", "luyện tập nhiều lần", "gõ thật mạnh"]]
});

B("tin-8", {
  mucTieu: ["Đọc được sơ đồ hình cây.", "Biết tệp, thư mục, ổ đĩa.", "Hiểu lưu có ngăn nắp thì tìm nhanh."],
  hoi: ["Ở nhà con xếp sách vở thế nào cho dễ tìm?", "Xếp theo môn.", "Để riêng truyện.", "Dán nhãn."],
  doan: ["Sơ đồ hình cây giúp ta:", "sắp xếp, phân loại để dễ tìm", "tưới cây"],
  manh: [
    ["🌳", "Sơ đồ hình cây", ["Từ một gốc chia thành nhiều nhánh, mỗi nhánh là một nhóm.", "Ví dụ: Sở thích → Thể thao → Đá bóng."], ["“Đá bóng” nên nằm ở nhánh:", "Thể thao", "Học tập"]],
    ["📁", "Tệp và thư mục", ["Tệp chứa nội dung: bài viết, ảnh, bài hát.", "Thư mục chứa tệp và thư mục con.", "Ổ đĩa chứa thư mục và tệp."], ["Bức ảnh lưu trong máy là một:", "tệp", "ổ điện"]],
    ["🗂️", "Cây thư mục", ["Thư mục xếp thành nhiều tầng như cành cây.", "Tìm tệp: mở lần lượt từng thư mục."], ["Tệp bài Toán nên để trong thư mục:", "Toán", "Ảnh đi chơi"]]
  ],
  tap: [N("Cái nào là thư mục, cái nào là tệp?", ["Thư mục", "Tệp"], ["Ngăn “Lớp 3”", "Ngăn “Môn Toán”"], ["bài thơ.docx", "ảnh gia đình.jpg", "bài hát.mp3"]), ["Trong thư mục có thể có:", "tệp và thư mục con", "chỉ một tệp"], { k: "xep", q: "Sắp xếp từ lớn đến nhỏ.", manh: ["Ổ đĩa", "Thư mục", "Thư mục con", "Tệp"] }, ["Muốn tìm ảnh đi biển, con mở thư mục:", "Ảnh", "Bài tập"], ["Đặt tên thư mục rõ ràng giúp tìm nhanh.", true], ["Tệp chứa được ổ đĩa.", false]],
  lat: [["tệp", "chứa nội dung"], ["thư mục", "chứa tệp"], ["ổ đĩa", "nơi lưu trữ lớn"], ["sơ đồ cây", "gốc và nhánh"], [".jpg", "tệp ảnh"], [".mp3", "tệp âm thanh"]],
  dieu: { ten: "Thả diều: thư mục hay tệp?", chon: ["Thư mục", "Tệp"], cau: [["Ngăn đựng ảnh", "Thư mục"], ["Một bức ảnh", "Tệp"], ["Một bài văn", "Tệp"], ["Ngăn “Học tập”", "Thư mục"], ["Một bài hát", "Tệp"], ["Ngăn “Trò chơi”", "Thư mục"]] },
  thu: [["Nội dung như bài viết, ảnh được lưu trong:", "tệp", "bàn phím"], ["Thư mục dùng để:", "chứa và sắp xếp tệp", "gõ chữ"], ["Sơ đồ hình cây có:", "gốc và các nhánh", "bánh xe"], ["Lưu tệp lung tung thì khó tìm.", true], ["Thư mục con nằm trong thư mục khác.", true], ["Màn hình là một thư mục.", false]]
});

B("tin-9", {
  mucTieu: ["Mở được thư mục, tìm được tệp.", "Tạo, đổi tên, xoá thư mục của mình khi được phép.", "Cẩn thận khi xoá."],
  hoi: ["Con muốn tạo một ngăn riêng trong máy, con đặt tên là gì?", "Bài của Mi.", "Ảnh lớp.", "Toán 3."],
  doan: ["Muốn mở một thư mục, con:", "nháy đúp vào nó", "rút điện"],
  manh: [
    ["📂", "Mở và đóng", ["Nháy đúp vào ổ đĩa, thư mục để mở.", "Nháy nút ✕ góc trên bên phải để đóng."], ["Đóng cửa sổ bằng nút:", "✕", "phím cách"]],
    ["➕", "Tạo, đổi tên", ["Nháy nút phải ở chỗ trống → New → Folder để tạo.", "Nháy nút phải vào thư mục → Rename để đổi tên, gõ xong nhấn Enter."], ["Đổi tên chọn lệnh:", "Rename", "Shut down"]],
    ["🗑️", "Xoá", ["Chỉ xoá thư mục của mình, hỏi người lớn trước.", "Lệnh Delete đưa vào thùng rác."], ["Trước khi xoá con cần:", "xem kĩ và hỏi người lớn", "xoá thật nhanh"]]
  ],
  tap: [{ k: "noi", q: "Nối lệnh với việc làm.", cap: [["New Folder", "tạo thư mục mới"], ["Rename", "đổi tên"], ["Delete", "xoá"], ["nháy đúp", "mở ra"]] }, { k: "xep", q: "Sắp xếp các bước tạo thư mục.", cot: true, manh: ["Nháy nút phải ở chỗ trống", "Chọn New", "Chọn Folder", "Gõ tên rồi nhấn Enter"] }, ["Gõ xong tên thư mục, con nhấn:", "Enter", "Esc liên tục"], ["Được tự ý xoá thư mục của bạn khác.", false], ["Đặt tên thư mục nên:", "ngắn, rõ nội dung", "gõ bừa"], ["Thư mục đã xoá bằng Delete thường vào thùng rác (Recycle Bin).", true]],
  lat: [["New", "tạo mới"], ["Rename", "đổi tên"], ["Delete", "xoá"], ["Enter", "xác nhận"], ["✕", "đóng cửa sổ"], ["Recycle Bin", "thùng rác"]],
  dieu: { ten: "Thả diều: nên hay không?", chon: ["Nên", "Không nên"], cau: [["Đặt tên thư mục rõ ràng", "Nên"], ["Xoá tệp lạ không hỏi ai", "Không nên"], ["Lưu bài vào thư mục của mình", "Nên"], ["Mở tệp của người khác khi chưa được phép", "Không nên"], ["Đóng cửa sổ khi làm xong", "Nên"], ["Xoá thư mục để chơi", "Không nên"]] },
  thu: [["Mở thư mục bằng cách:", "nháy đúp", "nháy vào bàn phím"], ["Lệnh tạo thư mục:", "New → Folder", "Start → Shut down"], ["Muốn đổi tên dùng:", "Rename", "Delete"], ["Xoá nhầm có thể mất bài, nên cẩn thận.", true], ["Mọi tệp trong máy đều là của con.", false], ["Đóng thư mục bằng:", "nút ✕", "nút nguồn"]]
});

B("cn-1", {
  mucTieu: ["Phân biệt đối tượng tự nhiên và sản phẩm công nghệ.", "Nêu tác dụng của đồ công nghệ trong nhà.", "Có ý thức giữ gìn."],
  hoi: ["Bóng điện và Mặt Trời giống, khác nhau thế nào?", "Đều chiếu sáng.", "Bóng điện do người làm ra.", "Mặt Trời có sẵn."],
  doan: ["Cái nào có sẵn trong tự nhiên?", "cây xanh", "cái quạt", "ti vi"],
  manh: [
    ["🌿", "Tự nhiên và công nghệ", ["Đối tượng tự nhiên: có sẵn, không do người làm ra (cây, núi, nước).", "Sản phẩm công nghệ: do con người làm ra để phục vụ cuộc sống."], ["Nón lá là:", "sản phẩm công nghệ", "đối tượng tự nhiên"]],
    ["🏠", "Tác dụng", ["Tủ lạnh bảo quản thức ăn; quạt làm mát.", "Đèn chiếu sáng; ti vi, đài giúp giải trí, nghe tin."], ["Cất giữ thức ăn tươi lâu nhờ:", "tủ lạnh", "quạt", "đài"]],
    ["🧼", "Giữ gìn", ["Dùng nhẹ tay, đúng cách; lau chùi sạch.", "Không đá bóng, đùa nghịch cạnh đồ điện."], ["Đá bóng trong phòng có ti vi là việc:", "không nên", "nên"]]
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Tự nhiên", "Công nghệ"], ["Cây", "Núi đá", "Dòng sông"], ["Đèn bàn", "Quạt", "Nón lá"]), { k: "noi", q: "Nối đồ vật với tác dụng.", cap: [["quạt điện", "làm mát"], ["đèn", "chiếu sáng"], ["tủ lạnh", "bảo quản thức ăn"], ["ti vi", "xem chương trình"]] }, ["Hâm nóng thức ăn dùng:", "lò vi sóng", "quạt điện"], ["Vì sao phải giữ gìn đồ công nghệ?", "để dùng bền, an toàn", "để cho hỏng nhanh"], ["Mặt Trời là sản phẩm công nghệ.", false], ["Lau quạt sạch là cách giữ gìn.", true]],
  lat: [["tủ lạnh", "bảo quản"], ["quạt", "làm mát"], ["đài", "nghe tin"], ["bếp", "nấu ăn"], ["cây", "tự nhiên"], ["ti vi", "công nghệ"]],
  dieu: { ten: "Thả diều: tự nhiên hay công nghệ?", chon: ["Tự nhiên", "Công nghệ"], cau: [["Con suối", "Tự nhiên"], ["Xe đạp", "Công nghệ"], ["Đám mây", "Tự nhiên"], ["Máy giặt", "Công nghệ"], ["Hòn đá", "Tự nhiên"], ["Đồng hồ", "Công nghệ"]] },
  thu: [["Sản phẩm công nghệ do ai làm ra?", "con người", "tự mọc"], ["Đồ làm mát:", "quạt, điều hoà", "bàn là"], ["Đối tượng tự nhiên:", "đất, nước", "bút, thước"], ["Đồ công nghệ phục vụ ăn, ở, học tập, giải trí.", true], ["Được lau đồ điện khi đang cắm điện bằng khăn ướt.", false], ["Cách giữ gìn:", "dùng đúng cách", "quăng quật"]]
});

B("cn-2", {
  mucTieu: ["Gọi tên bộ phận chính của đèn học.", "Dùng đèn đúng các bước.", "Tránh mất an toàn."],
  hoi: ["Bàn học của con có đèn kiểu gì? Con bật thế nào?", "Nút nhấn.", "Nút xoay.", "Chạm cảm ứng."],
  doan: ["Đèn học giúp con:", "đủ sáng, bảo vệ mắt", "làm mát"],
  manh: [
    ["💡", "Bộ phận", ["Bóng đèn phát sáng; chụp đèn tập trung ánh sáng, chống chói.", "Thân đèn chỉnh hướng; đế đèn giữ đứng vững.", "Công tắc bật, tắt; dây nguồn nối điện."], ["Bộ phận giữ đèn đứng vững:", "đế đèn", "chụp đèn", "bóng đèn"]],
    ["🔢", "Bốn bước dùng", ["1. Đặt đèn ở vị trí phù hợp.", "2. Bật đèn.", "3. Chỉnh độ cao, độ sáng, hướng chiếu.", "4. Tắt khi không dùng."], ["Bước đầu tiên là:", "đặt đèn đúng chỗ", "tắt đèn"]],
    ["⚠️", "An toàn", ["Không đặt trên mặt bàn ướt, không giật dây.", "Không sờ bóng đang sáng, không chiếu thẳng vào mắt.", "Đèn nhấp nháy thì báo người lớn."], ["Rút phích đèn bằng cách:", "cầm phích rút, tay khô", "giật dây"]]
  ],
  tap: [{ k: "noi", q: "Nối bộ phận với tác dụng.", cap: [["công tắc", "bật, tắt"], ["bóng đèn", "phát sáng"], ["đế đèn", "giữ đứng vững"], ["dây nguồn", "nối với điện"]] }, { k: "xep", q: "Sắp xếp các bước dùng đèn học.", cot: true, manh: ["Đặt đèn ở vị trí phù hợp", "Bật đèn", "Chỉnh độ sáng, hướng chiếu", "Tắt đèn khi học xong"] }, N("Xếp việc làm.", ["An toàn", "Không an toàn"], ["Tắt đèn khi rời bàn", "Lau tay khô trước khi cắm"], ["Sờ vào bóng đang sáng", "Giật dây để tắt", "Đặt đèn chỗ có nước"]), ["Đèn chập chờn, con nên:", "báo người lớn", "tự tháo ra sửa"], ["Chụp đèn giúp chống chói mắt.", true], ["Nên để đèn chiếu thẳng vào mắt cho sáng.", false]],
  lat: [["chụp đèn", "che, gom ánh sáng"], ["thân đèn", "chỉnh hướng"], ["công tắc", "bật tắt"], ["đế đèn", "đứng vững"], ["bóng đèn", "phát sáng"], ["phích cắm", "lấy điện"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["Tắt đèn khi không dùng", "Đúng"], ["Chạm tay ướt vào phích", "Sai"], ["Chỉnh đèn cho sáng vừa vở", "Đúng"], ["Che khăn lên bóng đèn", "Sai"], ["Đặt đèn trên bàn khô, phẳng", "Đúng"], ["Kéo dây để lê đèn đi", "Sai"]] },
  thu: [["Bộ phận phát ra ánh sáng:", "bóng đèn", "đế đèn"], ["Học xong cần:", "tắt đèn", "để đèn suốt đêm"], ["Công tắc có kiểu:", "nút nhấn, nút xoay, cảm ứng", "tay quay"], ["Bóng đèn đang sáng có thể nóng.", true], ["Giật dây nguồn là cách tắt đèn đúng.", false], ["Đèn học dùng để:", "chiếu sáng khi học", "sưởi ấm thức ăn"]]
});

B("cn-3", {
  mucTieu: ["Gọi tên bộ phận chính của quạt điện.", "Dùng quạt đúng các bước.", "Tránh mất an toàn khi dùng quạt."],
  hoi: ["Nhà con có loại quạt nào?", "Quạt bàn.", "Quạt trần.", "Quạt treo tường."],
  doan: ["Bộ phận tạo ra gió của quạt:", "cánh quạt", "đế quạt", "dây nguồn"],
  manh: [
    ["🌀", "Các loại quạt và bộ phận", ["Quạt bàn, quạt trần, quạt treo tường, quạt hộp.", "Hộp động cơ, cánh quạt, lồng quạt, thân, đế, nút điều khiển, tuốc năng, dây nguồn."], ["Bộ phận bảo vệ cánh và tay người:", "lồng quạt", "đế quạt"]],
    ["🔢", "Bốn bước dùng", ["1. Đặt quạt chỗ bằng phẳng, chắc chắn.", "2. Bật, chọn tốc độ.", "3. Chỉnh hướng gió.", "4. Tắt khi không dùng."], ["Muốn gió mạnh, con:", "chọn nút tốc độ lớn hơn", "lắc quạt"]],
    ["⚠️", "An toàn", ["Không cho tay vào lồng quạt, không ngồi sát quạt.", "Không đặt chênh vênh, không giật dây.", "Quạt kêu lạ, rung lắc: tắt và báo người lớn."], ["Quạt kêu lạch cạch, con:", "tắt quạt, báo người lớn", "thò que vào xem"]]
  ],
  tap: [{ k: "noi", q: "Nối bộ phận với tác dụng.", cap: [["cánh quạt", "tạo ra gió"], ["lồng quạt", "bảo vệ, an toàn"], ["hộp động cơ", "chứa động cơ"], ["tuốc năng", "đổi hướng gió"]] }, { k: "xep", q: "Sắp xếp các bước dùng quạt.", cot: true, manh: ["Đặt quạt chỗ chắc chắn", "Bật và chọn tốc độ", "Chỉnh hướng gió", "Tắt khi không dùng"] }, N("Xếp việc làm.", ["Nên", "Không nên"], ["Đặt quạt trên sàn phẳng", "Ngồi cách quạt vừa phải"], ["Cho ngón tay vào lồng", "Đặt quạt trên ghế bấp bênh", "Giật dây để tắt"]), ["Quạt gắn trên trần nhà là:", "quạt trần", "quạt hộp"], ["Ra khỏi phòng nên tắt quạt.", true], ["Ngồi sát quạt lâu là tốt cho sức khoẻ.", false]],
  lat: [["quạt trần", "gắn trên trần"], ["quạt bàn", "đặt trên bàn, sàn"], ["đế", "đứng vững"], ["thân", "đỡ, chỉnh độ cao"], ["nút số", "chọn tốc độ"], ["cánh", "tạo gió"]],
  dieu: { ten: "Thả diều: an toàn hay không?", chon: ["An toàn", "Nguy hiểm"], cau: [["Thò tay vào quạt đang chạy", "Nguy hiểm"], ["Tắt quạt rồi mới lau", "An toàn"], ["Kê quạt chênh vênh", "Nguy hiểm"], ["Bấm nút tắt khi không dùng", "An toàn"], ["Cắm quạt bằng tay ướt", "Nguy hiểm"], ["Để quạt nơi bằng phẳng", "An toàn"]] },
  thu: [["Quạt điện dùng để:", "tạo gió làm mát", "nấu cơm"], ["Tuốc năng dùng để:", "đổi hướng gió", "tạo ánh sáng"], ["Bước cuối khi dùng quạt:", "tắt quạt", "tăng tốc độ"], ["Lồng quạt giúp an toàn.", true], ["Được tắt quạt bằng cách giật dây.", false], ["Quạt rung lắc mạnh thì:", "tắt và báo người lớn", "cứ để chạy"]]
});

B("cn-4", {
  mucTieu: ["Nêu tác dụng của máy thu thanh.", "Biết đài phát thanh phát, máy thu thanh thu.", "Chọn kênh, chỉnh âm lượng."],
  hoi: ["Con đã nghe đài bao giờ chưa? Nghe gì?", "Nghe tin tức.", "Nghe ca nhạc thiếu nhi.", "Nghe kể chuyện."],
  doan: ["Máy thu thanh còn gọi là:", "ra đi ô (đài)", "ti vi", "tủ lạnh"],
  manh: [
    ["📻", "Tác dụng", ["Nghe chương trình phát thanh: tin tức, giải trí, giáo dục."], ["Máy thu thanh cho ta:", "nghe âm thanh", "xem hình"]],
    ["📡", "Đài phát và máy thu", ["Đài phát thanh làm chương trình và phát tín hiệu qua ăng ten.", "Máy thu thanh nhận tín hiệu qua ăng ten rồi phát ra loa.", "VOV là Đài Tiếng nói Việt Nam."], ["Nơi làm ra chương trình phát thanh:", "đài phát thanh", "máy thu thanh"]],
    ["🎛️", "Bốn bước dùng", ["1. Bật nguồn.", "2. Chỉnh âm lượng (volume).", "3. Chọn kênh: AM hoặc FM, xoay núm TUNING.", "4. Tắt khi không dùng."], ["Muốn đổi kênh, con xoay núm:", "TUNING", "VOLUME"]]
  ],
  tap: [{ k: "xep", q: "Sắp xếp các bước dùng máy thu thanh.", cot: true, manh: ["Bật công tắc nguồn", "Chỉnh âm lượng", "Chọn kênh phát thanh", "Tắt nguồn"] }, { k: "noi", q: "Nối nút với tác dụng.", cap: [["ON/OFF", "bật, tắt"], ["VOLUME", "to, nhỏ"], ["TUNING", "dò kênh"], ["ăng ten", "thu tín hiệu"]] }, ["Chương trình phù hợp với học sinh:", "ca nhạc thiếu nhi", "quảng cáo đêm khuya"], ["Tiếng đài to quá, con:", "vặn nhỏ âm lượng", "đập vào máy"], ["Âm thanh phát ra từ:", "loa", "đế"], ["Máy thu thanh tự làm ra chương trình.", false], ["Nghe đài vừa phải để không ảnh hưởng người khác.", true]],
  lat: [["đài phát thanh", "phát tín hiệu"], ["máy thu thanh", "nhận tín hiệu"], ["ăng ten", "truyền, thu sóng"], ["loa", "phát tiếng"], ["VOV", "Tiếng nói Việt Nam"], ["FM, AM", "dải sóng"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["Đài giúp nghe tin tức", "Đúng"], ["Máy thu thanh chiếu phim", "Sai"], ["Núm volume chỉnh to nhỏ", "Đúng"], ["Bật đài to lúc mọi người ngủ", "Sai"], ["Không nghe nữa thì tắt", "Đúng"], ["TUNING để tắt máy", "Sai"]] },
  thu: [["Máy thu thanh dùng để:", "nghe chương trình phát thanh", "làm mát"], ["Tín hiệu được thu qua:", "ăng ten", "ống nước"], ["Nội dung phát thanh gồm:", "tin tức, giải trí, giáo dục", "chỉ quảng cáo"], ["Đài phát thanh và máy thu thanh có liên quan với nhau.", true], ["Muốn chỉnh to nhỏ dùng núm TUNING.", false], ["Bước đầu khi nghe đài:", "bật nguồn", "tắt nguồn"]]
});
})();
