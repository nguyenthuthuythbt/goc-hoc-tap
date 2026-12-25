// Tin học, Công nghệ, Đạo đức – phần học kì 2. Câu hỏi tự soạn.
// Đã đối chiếu SGK: Tin 6, 7, 10–16; Công nghệ 5–10; Đạo đức 5, 7–10.
(function () {
const B = window.MON_BAI, N = window.MON_NHOM;
const dn = ["Đúng", "Sai"], nen = ["Nên", "Không nên"];
const dieu = (cau, chon = dn, ten = "đúng hay sai?") => ({ ten: "Thả diều: " + ten, chon, cau });
const xep = (q, manh) => ({ k: "xep", q, cot: true, manh });
const noi = (q, cap) => ({ k: "noi", q, cap });
const M = (icon, ten, y, thu) => [icon, ten, y, thu];

// ===== Tin học =====
B("tin-6", {
  mucTieu: ["Kể được tin tức, chương trình giải trí xem được trên Internet.", "Biết Internet là kho thông tin khổng lồ.", "Biết không phải thông tin nào cũng phù hợp với trẻ em."],
  hoi: ["Con biết gì về Internet?", "Để xem phim hoạt hình.", "Để tìm bài học.", "Để gọi cho ông bà."],
  doan: ["Internet là:", "kho thông tin khổng lồ", "một cái tủ sách", "một loại máy giặt"],
  manh: [
    M("📰", "Xem được gì?", ["Tin tức trong nước và thế giới.", "Phim hoạt hình, phim truyện, ca nhạc."], ["Xem dự báo thời tiết tuần sau được ở đâu?", "trên Internet", "trong hộp bút"]),
    M("🔎", "Tìm thông tin", ["Nhiều thông tin không có sẵn trong máy nhưng tìm được trên Internet.", "Thông tin được cập nhật thường xuyên."], ["Mọi thông tin trên Internet đều chính xác.", false]),
    M("🛡️", "An toàn", ["Có thông tin sai, khó hiểu, hoặc xấu, doạ nạt.", "Cần bố mẹ, thầy cô cho phép và hướng dẫn."], ["Thấy nội dung làm con sợ, con nên:", "tắt đi và kể với người lớn", "xem tiếp một mình", "gửi cho bạn"])
  ],
  tap: [N("Xếp trang thông tin.", ["Phù hợp với con", "Không phù hợp"], ["Trò chơi dân gian", "Lịch sử, địa lí", "Phim hoạt hình thiếu nhi"], ["Nội dung bạo lực", "Lời doạ nạt"]), ["Việc nào Internet giúp được con?", "xem lại bàn thắng đẹp", "quét nhà hộ mẹ", "gấp chăn"], ["Khi dùng Internet, con cần:", "được người lớn cho phép", "giấu bố mẹ", "dùng suốt đêm"], ["Thông tin trên Internet rất đa dạng và phong phú.", true]],
  lat: [["Internet", "kho thông tin"], ["tin tức", "chuyện mới xảy ra"], ["phim hoạt hình", "giải trí"], ["dự báo", "thời tiết"], ["nội dung xấu", "báo người lớn"], ["cập nhật", "thường xuyên"]],
  dieu: dieu([["Tự ý vào mọi trang web.", "Không nên"], ["Nhờ mẹ tìm trang phù hợp.", "Nên"], ["Tin ngay tin đồn trên mạng.", "Không nên"], ["Hỏi thầy cô khi thấy khó hiểu.", "Nên"], ["Xem phim bạo lực.", "Không nên"], ["Gọi video thăm bà cùng bố.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Qua Internet con có thể:", "xem tin tức, phim, ca nhạc", "ăn cơm", "tắm"], ["Internet được cập nhật:", "thường xuyên", "không bao giờ"], ["Thông tin nào cũng phù hợp với trẻ em.", false], ["Muốn biết điều chưa có trong máy tính, con có thể:", "tìm trên Internet cùng người lớn", "đoán", "bỏ qua"], ["Gặp chuyện lo lắng khi dùng mạng, con nên chia sẻ với người lớn tin cậy.", true]]
});

B("tin-7", {
  mucTieu: ["Hiểu sắp xếp hợp lí thì tìm nhanh hơn.", "Sắp xếp được đồ vật, dữ liệu theo yêu cầu.", "Biết tìm dựa trên cách sắp xếp."],
  hoi: ["Con tìm cục tẩy trong hộp bút bừa bộn thì thế nào?", "Lâu lắm.", "Phải đổ hết ra.", "Con xếp gọn từ đầu."],
  doan: ["Đồ xếp gọn theo loại thì tìm:", "nhanh hơn", "chậm hơn", "không tìm được"],
  manh: [
    M("🗄️", "Sắp xếp hợp lí", ["Đồ cùng loại để chung một nhóm.", "Cần thứ gì chỉ tìm trong nhóm đó."], ["Muốn tìm áo trong tủ đã chia ngăn, con mở:", "ngăn đựng áo", "tất cả các ngăn"]),
    M("🧩", "Theo yêu cầu", ["Sắp xếp là phân loại để mỗi nhóm có đặc điểm chung.", "Ví dụ: con vật dưới nước và trên cạn."], ["Cá mập thuộc nhóm:", "sống dưới nước", "sống trên cạn"]),
    M("📚", "Nhóm trong nhóm", ["Một nhóm lớn có thể chia thành nhóm nhỏ.", "Ví dụ: trên cạn gồm vật nuôi và thú rừng."], ["Con mèo thuộc nhóm:", "vật nuôi trong nhà", "thú rừng"])
  ],
  tap: [N("Xếp thiết bị vào hai nhóm.", ["Bộ phận máy tính", "Đồ điện gia đình"], ["Màn hình", "Chuột", "Bàn phím"], ["Nồi cơm điện", "Tủ lạnh", "Quạt điện"]), N("Xếp con vật.", ["Dưới nước", "Trên cạn"], ["Cá mập", "Tôm", "Cá hề"], ["Ngựa", "Voi", "Sư tử"]), ["Sắp xếp đồ vật hợp lí giúp:", "quản lí và tìm kiếm dễ hơn", "người khác khó thấy", "đồ tự nhiều lên"], ["Truyện Dế Mèn nên xếp vào ngăn:", "truyện, thơ", "vở viết", "sách giáo khoa"]],
  lat: [["sách Toán", "sách giáo khoa"], ["truyện cười", "truyện, thơ"], ["chuột", "bộ phận máy tính"], ["voi", "trên cạn"], ["tôm", "dưới nước"], ["áo", "ngăn quần áo"]],
  dieu: dieu([["Xếp đồ theo loại giúp tìm nhanh.", "Đúng"], ["Để mọi thứ lẫn lộn là tốt nhất.", "Sai"], ["Một nhóm có thể chia thành nhóm nhỏ.", "Đúng"], ["Tủ lạnh là bộ phận máy tính.", "Sai"], ["Trong nhóm, các vật có đặc điểm chung.", "Đúng"], ["Sư tử sống dưới nước.", "Sai"]]),
  thu: [["Chủ cửa hàng xếp hàng theo loại để:", "khách tìm nhanh", "cho chật chỗ"], ["Vở viết nên để:", "cùng ngăn vở", "trong tủ lạnh"], ["Sắp xếp là phân loại vào các nhóm.", true], ["Đã xếp nhóm thì phải tìm ở tất cả các nhóm.", false], ["Nhóm nào chứa bàn phím?", "bộ phận máy tính", "đồ dùng nhà bếp", "con vật"]]
});

B("tin-10", {
  mucTieu: ["Biết thông tin cá nhân cần được giữ kín.", "Biết không để người lạ biết mật khẩu.", "Biết hỏi người lớn khi không chắc."],
  hoi: ["Người lạ hỏi địa chỉ nhà, con có nói không?", "Không.", "Con hỏi bố mẹ.", "Con chưa biết."],
  doan: ["Thông tin nào là thông tin cá nhân?", "địa chỉ nhà con", "màu lá cây", "1 + 1 = 2"],
  manh: [
    M("🪪", "Thông tin cá nhân", ["Họ tên, ngày sinh, địa chỉ, số điện thoại, trường lớp, ảnh."], ["Số điện thoại của bố mẹ là:", "thông tin cần giữ", "thông tin ai cũng nên biết"]),
    M("🔑", "Mật khẩu", ["Giữ kín, chỉ bố mẹ biết.", "Dùng máy chung xong nhớ đăng xuất."], ["Dùng máy tính chung xong, con nên:", "đăng xuất", "để nguyên tài khoản"]),
    M("🛑", "Người lạ trên mạng", ["Không trả lời, không gửi ảnh, không hẹn gặp.", "Báo ngay cho người lớn."], ["Người lạ xin ảnh của con, con nên:", "không gửi và báo bố mẹ", "gửi một tấm"])
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Giữ kín", "Có thể nói"], ["Mật khẩu", "Địa chỉ nhà", "Số điện thoại"], ["Môn học yêu thích", "Con vật con thích"]), ["Có trang web hỏi ngày sinh và trường học, con nên:", "hỏi bố mẹ trước", "điền ngay", "điền cả địa chỉ"], ["Mật khẩu nên cho cả lớp biết.", false], ["Không mở tệp, đường link lạ.", true]],
  lat: [["mật khẩu", "giữ kín"], ["người lạ", "không trả lời"], ["máy chung", "đăng xuất"], ["đường link lạ", "không bấm"], ["ảnh của con", "không tự gửi"], ["khi lo lắng", "hỏi người lớn"]],
  dieu: dieu([["Kể mật khẩu cho bạn mới quen.", "Không nên"], ["Hỏi mẹ trước khi điền thông tin.", "Nên"], ["Hẹn gặp người quen trên mạng.", "Không nên"], ["Đăng xuất khi dùng xong.", "Nên"], ["Gửi ảnh nhà cho người lạ.", "Không nên"], ["Báo bố khi thấy tin lạ.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Thông tin cần bảo vệ:", "địa chỉ, số điện thoại", "bảng cửu chương"], ["Ai nên biết mật khẩu của con?", "bố mẹ", "người lạ", "cả lớp"], ["Người trên mạng chắc chắn là người tốt.", false], ["Nhận quà từ trang lạ cần hỏi người lớn.", true], ["Đăng xuất giúp người khác không dùng được tài khoản của con.", true]]
});

B("tin-11", {
  mucTieu: ["Biết phần mềm trình chiếu dùng để làm gì.", "Tạo được trang tiêu đề và trang nội dung.", "Biết lưu bài và trình chiếu."],
  hoi: ["Con muốn làm bài giới thiệu về ai?", "Gia đình con.", "Con vật con yêu.", "Trường con."],
  doan: ["Phần mềm làm bài trình chiếu là:", "PowerPoint", "Paint", "Máy tính bỏ túi"],
  manh: [
    M("🖼️", "Trang chiếu", ["Bài trình chiếu gồm nhiều trang chiếu.", "Trang đầu thường ghi tên bài và tên người làm."], ["Tên bài thường đặt ở:", "trang đầu", "trang cuối"]),
    M("✏️", "Soạn nội dung", ["Gõ chữ vào khung; chèn ảnh bằng Insert → Picture.", "Kéo nút tròn ở góc ảnh để phóng to, thu nhỏ."], ["Trang chiếu nên:", "ngắn gọn, dễ đọc", "viết kín chữ nhỏ"]),
    M("▶️", "Trình chiếu, lưu", ["Nhấn F5 để trình chiếu từ đầu, Esc để thoát.", "Ctrl + S để lưu."], ["Phím trình chiếu từ đầu:", "F5", "Esc"])
  ],
  tap: [noi("Nối phím với việc làm.", [["F5", "trình chiếu"], ["Esc", "thoát trình chiếu"], ["Ctrl + S", "lưu bài"], ["Enter", "xuống dòng"]]), xep("Sắp xếp các bước làm bài trình chiếu.", ["Mở phần mềm.", "Gõ tên bài ở trang đầu.", "Thêm trang, nội dung và hình ảnh.", "Lưu bài.", "Trình chiếu."]), ["Muốn thêm trang chiếu, con chọn:", "New Slide", "Close", "Print"], ["Nên lưu bài thường xuyên.", true]],
  lat: [["F5", "trình chiếu"], ["Esc", "thoát"], ["Ctrl + S", "lưu"], ["New Slide", "thêm trang"], ["trang đầu", "tên bài"], ["PowerPoint", "làm bài chiếu"], ["Insert → Picture", "chèn ảnh"]],
  dieu: dieu([["Bài trình chiếu có thể có nhiều trang.", "Đúng"], ["Chữ càng nhỏ càng dễ đọc.", "Sai"], ["Nhấn Esc để thoát trình chiếu.", "Đúng"], ["Tắt máy không cần lưu bài.", "Sai"], ["Trang đầu nên có tên bài.", "Đúng"], ["F5 dùng để xoá bài.", "Sai"]]),
  thu: [["Phần mềm PowerPoint dùng để:", "trình chiếu", "nghe đài", "quét nhà"], ["Lưu bài bằng:", "Ctrl + S", "F5", "Esc"], ["Trang chiếu nên rõ ràng.", true], ["Nhấn F5 để lưu bài.", false], ["Thêm trang mới dùng:", "New Slide", "Save", "Exit"]]
});

B("tin-12", {
  mucTieu: ["Dùng phần mềm, video để tìm hiểu thiên nhiên.", "Biết quan sát và ghi lại điều mới.", "Biết dùng máy tính điều độ."],
  hoi: ["Con muốn tìm hiểu con vật nào?", "Cá heo.", "Khủng long.", "Voi."],
  doan: ["Muốn xem hổ sống thế nào mà không đến rừng, con có thể:", "xem video, phần mềm", "tắt máy", "gõ bàn phím lung tung"],
  manh: [
    M("🦁", "Thế giới quanh ta", ["Phần mềm cho xem Hệ Mặt Trời: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh…", "Xem vòng đời động vật: trứng → sâu bướm → nhộng → bướm."], ["Máy tính giúp con quan sát những thứ ở xa.", true]),
    M("📝", "Ghi lại", ["Xem xong, ghi tên, nơi sống, thức ăn.", "Kể lại cho người nhà."], ["Sau khi xem, nên:", "ghi lại điều mới", "quên luôn"]),
    M("⏳", "Điều độ", ["Ngồi đúng tư thế.", "Nghỉ mắt sau khoảng 30 phút."], ["Dùng máy lâu, con nên:", "nghỉ mắt", "ghé sát màn hình"])
  ],
  tap: [["Muốn tìm hiểu về các hành tinh, con chọn:", "phần mềm Hệ Mặt Trời", "máy tính bỏ túi", "trò đua xe"], ["Chọn nội dung tìm hiểu phù hợp, nhờ người lớn khi cần.", true], ["Khi xem video, khoảng cách mắt nên:", "vừa phải, không quá gần", "sát màn hình"], xep("Sắp xếp vòng đời của bướm, bắt đầu từ trứng.", ["Trứng", "Sâu bướm", "Nhộng", "Bướm"])],
  lat: [["video", "xem hình động"], ["ghi chép", "nhớ lâu"], ["hành tinh", "bầu trời"], ["cá heo", "sống ở biển"], ["nghỉ mắt", "bảo vệ mắt"], ["lưng thẳng", "ngồi đúng"]],
  dieu: dieu([["Máy tính chỉ để chơi trò chơi.", "Sai"], ["Có thể học về thiên nhiên trên máy.", "Đúng"], ["Xem liên tục 3 giờ là tốt.", "Sai"], ["Nên ghi lại điều mới học.", "Đúng"], ["Ngồi gù lưng là đúng tư thế.", "Sai"], ["Hỏi bố mẹ khi chưa hiểu.", "Đúng"]]),
  thu: [["Phần mềm học tập giúp:", "khám phá thiên nhiên", "làm hỏng mắt ngay"], ["Nên nghỉ mắt khi dùng máy lâu.", true], ["Điều xem được không cần nhớ.", false], ["Nơi sống của cá heo:", "biển", "sa mạc", "trên cây"], ["Muốn tìm đúng nội dung, con nên:", "nhờ người lớn hướng dẫn", "bấm mọi quảng cáo"]]
});

B("tin-13", {
  mucTieu: ["Cầm chuột đúng cách.", "Thực hiện: di chuyển, nháy, nháy đúp, nháy phải, kéo thả, lăn.", "Dùng chuột khéo qua trò chơi."],
  hoi: ["Con cầm chuột bằng tay nào?", "Tay phải.", "Tay trái.", "Cả hai."],
  doan: ["Mở một tệp thường dùng thao tác:", "nháy đúp chuột", "lăn chuột", "di chuyển chuột"],
  manh: [
    M("🖱️", "Cầm chuột", ["Ngón trỏ đặt nút trái, ngón giữa đặt nút phải.", "Ngón cái và các ngón còn lại giữ hai bên."], ["Ngón trỏ đặt ở:", "nút trái", "nút phải"]),
    M("👆", "Nháy", ["Nháy: nhấn nút trái một lần.", "Nháy đúp: nhanh hai lần.", "Nháy phải: nhấn nút phải."], ["Nhấn nhanh nút trái hai lần là:", "nháy đúp", "kéo thả"]),
    M("✋", "Kéo thả, lăn", ["Kéo thả: giữ nút trái, di chuyển rồi thả.", "Lăn nút giữa để xem lên, xuống, chuyển trang chiếu.", "Luyện với phần mềm Basic Mouse Skills: 5 mức."], ["Muốn chuyển một hình sang chỗ khác:", "kéo thả", "nháy phải"])
  ],
  tap: [noi("Nối thao tác với cách làm.", [["nháy", "nhấn nút trái 1 lần"], ["nháy đúp", "nhấn nút trái 2 lần nhanh"], ["nháy phải", "nhấn nút phải"], ["kéo thả", "giữ nút, di chuyển, thả"]]), ["Xem phần dưới trang dài, con:", "lăn nút cuộn", "nháy đúp"], ["Khi di chuyển chuột, nên để chuột trên mặt phẳng.", true], ["Mở bảng chọn phụ dùng:", "nháy phải", "lăn chuột"]],
  lat: [["ngón trỏ", "nút trái"], ["ngón giữa", "nút phải"], ["nháy đúp", "mở tệp"], ["kéo thả", "di chuyển hình"], ["lăn", "cuộn trang"], ["nháy", "chọn"]],
  dieu: dieu([["Nháy đúp là nhấn hai lần nhanh.", "Đúng"], ["Kéo thả không cần giữ nút.", "Sai"], ["Nút cuộn nằm giữa hai nút.", "Đúng"], ["Ngón giữa đặt ở nút trái.", "Sai"], ["Chuột giúp điều khiển máy tính.", "Đúng"], ["Nháy phải là nhấn nút trái.", "Sai"]]),
  thu: [["Chọn một biểu tượng:", "nháy chuột", "lăn chuột"], ["Mở thư mục:", "nháy đúp", "di chuyển"], ["Kéo thả cần giữ nút trái.", true], ["Cầm chuột bằng một ngón là đúng.", false], ["Cuộn trang dùng:", "nút giữa", "nút phải"]]
});

B("tin-14", {
  mucTieu: ["Chia được một việc thành các bước nhỏ.", "Sắp xếp các bước đúng thứ tự.", "Hiểu làm sai thứ tự thì kết quả sai."],
  hoi: ["Buổi sáng con làm những việc gì trước khi đi học?", "Đánh răng.", "Ăn sáng.", "Mặc đồng phục."],
  doan: ["Đi tất và đi giày, việc nào trước?", "đi tất", "đi giày"],
  manh: [
    M("🪜", "Chia việc thành bước", ["Việc lớn chia thành nhiều việc nhỏ dễ làm."], ["Chia việc thành bước giúp làm:", "dễ hơn", "khó hơn"]),
    M("🔢", "Đúng thứ tự", ["Các bước làm theo trình tự.", "Đổi thứ tự có thể làm hỏng việc."], ["Rửa rau, việc đầu tiên là:", "nhặt rau", "bày ra đĩa"]),
    M("🤖", "Máy cũng cần bước", ["Muốn máy làm việc, ta phải chỉ dẫn từng bước rõ ràng."], ["Chỉ dẫn cho rô-bốt cần:", "rõ ràng, đúng thứ tự", "nói chung chung"])
  ],
  tap: [xep("Sắp xếp việc đánh răng.", ["Lấy kem vào bàn chải.", "Chải răng.", "Súc miệng.", "Rửa và cất bàn chải."]), xep("Sắp xếp việc gieo hạt.", ["Chuẩn bị đất.", "Gieo hạt.", "Lấp đất.", "Tưới nước."]), xep("Sắp xếp việc gửi thư.", ["Viết thư.", "Bỏ vào phong bì.", "Ghi địa chỉ.", "Gửi đi."]), ["Muốn pha nước chanh, thiếu bước vắt chanh thì:", "không ra nước chanh", "vẫn như thường"]],
  lat: [["đánh răng", "lấy kem trước"], ["đi giày", "sau đi tất"], ["gieo hạt", "rồi tưới"], ["việc lớn", "chia nhỏ"], ["các bước", "đúng thứ tự"], ["rô-bốt", "cần chỉ dẫn"]],
  dieu: dieu([["Mặc áo mưa sau khi đã ướt hết là hợp lí.", "Sai"], ["Rửa tay trước khi ăn.", "Đúng"], ["Tưới nước rồi mới có chậu đất.", "Sai"], ["Mở cửa rồi mới bước ra.", "Đúng"], ["Đi giày rồi mới đi tất.", "Sai"], ["Soạn sách trước khi đi học.", "Đúng"]]),
  thu: [["Một công việc có thể chia thành:", "nhiều bước", "không chia được"], ["Thứ tự các bước quan trọng.", true], ["Bước đầu khi nấu cơm:", "đong gạo", "xới cơm"], ["Máy tự hiểu mọi việc mà không cần chỉ dẫn.", false], ["Việc cuối sau khi ăn:", "dọn bát, rửa bát", "nấu cơm"]]
});

B("tin-15", {
  mucTieu: ["Nói được câu “Nếu … thì …”.", "Biết việc làm tuỳ theo điều kiện đúng hay sai.", "Vận dụng vào việc hằng ngày."],
  hoi: ["Nếu trời mưa, con làm gì?", "Mang áo mưa.", "Ở trong nhà.", "Đi ô."],
  doan: ["Nếu đèn đỏ thì:", "dừng lại", "đi tiếp", "chạy nhanh"],
  manh: [
    M("❓", "Điều kiện", ["Là điều có thể đúng hoặc sai.", "Ví dụ: trời đang mưa."], ["Câu nào là một điều kiện?", "Trời mưa", "Cái ghế", "Màu đỏ"]),
    M("➡️", "Nếu … thì …", ["Điều kiện đúng thì làm việc sau chữ “thì”."], ["Nếu đói thì con:", "ăn", "đi ngủ ngay", "tắm"]),
    M("🔀", "Nếu … thì … nếu không …", ["Điều kiện sai thì làm việc khác."], ["Nếu trời nắng thì đi công viên, nếu không thì ở nhà. Trời mưa, ta:", "ở nhà", "đi công viên"])
  ],
  tap: [noi("Nối điều kiện với việc làm.", [["trời mưa", "mang áo mưa"], ["đèn đỏ", "dừng lại"], ["tay bẩn", "rửa tay"], ["trời tối", "bật đèn"]]), ["Nếu số chia hết cho 2 thì là số chẵn. Số 7 là:", "số lẻ", "số chẵn"], ["“Nếu làm xong bài thì được xem hoạt hình.” Chưa làm xong bài thì:", "chưa được xem", "được xem"], ["Nếu đèn xanh thì được đi.", true], ["Nếu có cháy thì gọi số:", "114", "113", "115"], ["Nếu có người cần cấp cứu thì gọi số:", "115", "114"]],
  lat: [["đèn đỏ", "dừng"], ["đèn xanh", "đi"], ["trời mưa", "áo mưa"], ["trời lạnh", "mặc ấm"], ["khát", "uống nước"], ["tay bẩn", "rửa tay"]],
  dieu: dieu([["Nếu trời lạnh thì mặc ấm.", "Đúng"], ["Nếu đèn đỏ thì đi nhanh.", "Sai"], ["Điều kiện có thể đúng hoặc sai.", "Đúng"], ["Nếu pin hết thì đồ chơi vẫn chạy.", "Sai"], ["Nếu có cháy thì gọi 114.", "Đúng"], ["Nếu buồn ngủ thì thức thêm.", "Sai"]]),
  thu: [["Cấu trúc điều kiện:", "Nếu … thì …", "Vừa … vừa …"], ["Nếu mật khẩu đúng thì:", "máy cho đăng nhập", "máy tắt luôn"], ["Điều kiện sai thì vẫn làm việc sau “thì”.", false], ["Nếu nóng thì bật quạt.", true], ["Nếu tổng 2 + 3 bằng 5 thì câu trả lời 5 là:", "đúng", "sai"]]
});

B("tin-16", {
  mucTieu: ["Biết máy tính giúp làm nhiều việc.", "Biết con người ra lệnh, máy thực hiện.", "Chọn được việc nên nhờ máy giúp."],
  hoi: ["Ở nhà con, máy móc nào giúp việc?", "Máy giặt.", "Nồi cơm điện.", "Máy tính."],
  doan: ["Việc nào máy tính giúp nhanh?", "tính số lớn", "ôm em bé", "ăn hộ con"],
  manh: [
    M("🧮", "Máy giúp gì", ["Tính toán, soạn chữ, vẽ, tra cứu, trình chiếu.", "Một việc lớn chia thành việc nhỏ; có những việc nhỏ làm được trên máy tính."], ["Vẽ tranh trên máy dùng phần mềm:", "vẽ (Paint)", "máy tính bỏ túi"]),
    M("🧑‍💻", "Người điều khiển", ["Máy làm theo lệnh của người.", "Lệnh sai thì kết quả sai."], ["Gõ nhầm phép tính thì máy:", "cho kết quả theo phép đã gõ", "tự sửa ý con"]),
    M("💪", "Tự làm và nhờ máy", ["Việc học vẫn phải tự nghĩ; máy giúp kiểm tra, tra cứu."], ["Bài toán cô giao, con nên:", "tự làm rồi kiểm tra", "chỉ bấm máy"])
  ],
  tap: [N("Xếp việc.", ["Máy tính giúp được", "Con phải tự làm"], ["Tính phép nhân lớn", "Lưu ảnh", "Tìm thông tin"], ["Đánh răng", "Ăn cơm", "Tập thể dục"]), noi("Nối việc với công cụ.", [["vẽ", "Paint"], ["tính", "Calculator"], ["soạn chữ", "Word"], ["trình chiếu", "PowerPoint"]]), ["Ai ra lệnh cho máy tính?", "con người", "con mèo"], xep("Sắp xếp các việc khi làm bài trình chiếu.", ["Lên ý tưởng.", "Chuẩn bị nội dung.", "Tạo bài trình chiếu.", "Hoàn thiện sản phẩm."])],
  lat: [["Paint", "vẽ"], ["Calculator", "tính"], ["Word", "soạn chữ"], ["PowerPoint", "trình chiếu"], ["Internet", "tra cứu"], ["máy in", "in giấy"]],
  dieu: dieu([["Máy tính làm theo lệnh.", "Đúng"], ["Máy tính đánh răng hộ con được.", "Sai"], ["Máy tính tính toán rất nhanh.", "Đúng"], ["Có máy tính thì không cần học.", "Sai"], ["Máy tính giúp lưu bài.", "Đúng"], ["Lệnh sai vẫn cho kết quả mình muốn.", "Sai"]]),
  thu: [["Máy tính giúp:", "soạn thảo, tính toán", "thở hộ"], ["Calculator dùng để:", "tính", "vẽ"], ["Con người điều khiển máy tính.", true], ["Nên dựa hết vào máy khi làm bài.", false], ["Muốn vẽ hình trên máy, mở:", "Paint", "Calculator"]]
});

// ===== Công nghệ =====
B("cn-5", {
  mucTieu: ["Biết tác dụng của máy thu hình (ti vi).", "Hiểu đài truyền hình phát, ti vi thu.", "Xem đúng chỗ, đúng cách; chọn kênh, chỉnh âm."],
  hoi: ["Con thích chương trình ti vi nào?", "Hoạt hình.", "Khám phá thế giới.", "Ca nhạc thiếu nhi."],
  doan: ["Ti vi còn gọi là:", "máy thu hình", "máy thu thanh", "máy giặt"],
  manh: [
    M("📺", "Tác dụng", ["Xem tin tức, giải trí, chương trình giáo dục."], ["Chương trình thời sự cho con biết:", "tin tức", "cách nấu cơm"]),
    M("📡", "Đài và ti vi", ["Đài truyền hình sản xuất chương trình, phát tín hiệu qua ăng ten hoặc cáp.", "Ti vi thu tín hiệu, phát hình và tiếng."], ["Nơi sản xuất chương trình là:", "đài truyền hình", "cái ti vi"]),
    M("🎛️", "Cách dùng", ["Bật ti vi → chỉnh âm lượng → chọn kênh → tắt khi không xem.", "Ngồi chính diện, khoảng cách an toàn."], ["Không xem nữa, con:", "tắt ti vi", "để đó đi chơi"])
  ],
  tap: [xep("Sắp xếp các bước dùng ti vi.", ["Bật ti vi.", "Điều chỉnh âm lượng.", "Điều chỉnh kênh.", "Tắt ti vi khi không dùng."]), N("Xếp vào đúng nhóm.", ["Xem đúng cách", "Xem chưa đúng"], ["Ngồi thẳng, chính diện", "Ngồi xa vừa phải"], ["Ghé sát màn hình", "Nằm xem đến khuya"]), ["Nút ON/OFF trên điều khiển dùng để:", "bật, tắt", "đổi kênh"], ["Kênh VTV7 có nhiều chương trình:", "học tập cho thiếu nhi", "bán hàng"]],
  lat: [["đài truyền hình", "phát chương trình"], ["ti vi", "thu và chiếu"], ["ON/OFF", "bật tắt"], ["nút P", "đổi kênh"], ["nút + −", "âm lượng"], ["VTV7", "học tập"]],
  dieu: dieu([["Xem ti vi thật gần để rõ.", "Không nên"], ["Tắt ti vi khi không xem.", "Nên"], ["Bật tiếng thật to.", "Không nên"], ["Xin phép bố mẹ trước khi xem.", "Nên"], ["Vừa ăn vừa dán mắt vào ti vi.", "Không nên"], ["Chọn chương trình hợp lứa tuổi.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Máy thu hình dùng để:", "xem chương trình truyền hình", "giữ lạnh thức ăn"], ["Tín hiệu truyền qua:", "ăng ten hoặc cáp", "ống nước"], ["Đổi kênh bằng phím số hoặc nút P.", true], ["Ngồi lệch sát bên ti vi là tốt.", false], ["Buổi phát thử đầu tiên của truyền hình Việt Nam vào ngày 7 tháng 9 năm:", "1970", "2000", "1945"]]
});

B("cn-6", {
  mucTieu: ["Nhận biết tình huống gây bỏng, điện giật.", "Biết nhãn cảnh báo.", "Báo người lớn khi có sự cố."],
  hoi: ["Trong nhà, đồ nào con không được tự ý chạm?", "Ổ điện.", "Bếp ga.", "Phích nước."],
  doan: ["Chọc đồ vật vào ổ điện có thể bị:", "điện giật", "cảm lạnh", "sâu răng"],
  manh: [
    M("🔥", "Nguy cơ bỏng", ["Để lửa gần bình ga; với lấy phích nước trên cao; bàn là nóng gần người; hơi nồi hầm."], ["Tình huống gây bỏng:", "với lấy phích nước sôi", "đọc sách"]),
    M("⚡", "Nguy cơ điện giật", ["Chọc vật vào ổ điện; chạm dây điện hở.", "Tay ướt không chạm thiết bị điện."], ["Thấy dây điện hở, con:", "tránh xa, báo người lớn", "cầm lên xem"]),
    M("⚠️", "Nhãn cảnh báo", ["Tia chớp: có điện.", "Vật sắc nhọn.", "Bình ga: khí ga."], ["Biển tam giác vàng có hình tia chớp báo:", "có điện", "có nước"])
  ],
  tap: [N("Xếp tình huống.", ["Có thể gây bỏng", "Có thể gây điện giật"], ["Để lửa gần bình ga", "Tay hứng hơi nồi hầm", "Bàn là nóng gần người"], ["Chọc đồ vào ổ điện", "Chạm dây điện hở"]), ["Ngửi thấy mùi ga, con nên:", "không bật lửa, báo người lớn", "bật bếp thử"], ["Đồ chơi vỡ có cạnh sắc, con:", "nhờ người lớn dọn", "nhặt bằng tay trần"], ["Dùng đồ công nghệ sai cách có thể hại sức khoẻ, tính mạng.", true]],
  lat: [["ổ điện", "không chọc"], ["phích nước", "dễ gây bỏng"], ["tia chớp", "có điện"], ["mùi ga", "không bật lửa"], ["tay ướt", "không cắm điện"], ["sự cố", "báo người lớn"]],
  dieu: dieu([["Tự sửa ổ điện.", "Không nên"], ["Gọi người lớn khi thấy khói.", "Nên"], ["Đùa nghịch gần bếp đang đun.", "Không nên"], ["Lau khô tay trước khi bật đèn.", "Nên"], ["Với lấy đồ nóng trên cao.", "Không nên"], ["Đọc nhãn cảnh báo.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Vật gây bỏng:", "bàn là đang nóng", "quyển vở"], ["Dây điện hở đang có điện:", "không được chạm", "chạm nhẹ được"], ["Nhãn cảnh báo giúp phòng tránh nguy hiểm.", true], ["Trẻ em tự thay bình ga được.", false], ["Có người bị điện giật, con:", "kêu người lớn, không chạm vào người đó", "kéo tay người đó"]]
});

B("cn-7", {
  mucTieu: ["Kể được dụng cụ, vật liệu làm thủ công.", "Biết các cách tạo hình: xé, nặn, gấp, cắt, dán.", "Vẽ, cắt, dán được hình tròn an toàn."],
  hoi: ["Con thích làm đồ thủ công gì?", "Gấp máy bay.", "Làm thiệp.", "Nặn đất."],
  doan: ["Muốn vẽ đường tròn thật đúng, con dùng:", "com-pa", "kéo"],
  manh: [
    M("✋", "Cách tạo hình", ["Dùng tay: xé, nặn, gấp.", "Dùng kéo: cắt đường thẳng, đường cong, cắt thành đoạn.", "Dán, dính: hồ dán giấy, keo sữa, băng dính."], ["Dùng tay không cần kéo, con có thể:", "xé, nặn, gấp", "cắt đường cong"]),
    M("📄", "Chọn vật liệu", ["Giấy bìa, pho-mếch, que gỗ, dây buộc, đất nặn, ống hút giấy.", "Chọn loại phù hợp, an toàn, không độc hại; tận dụng đồ tái chế."], ["Vật liệu làm thủ công nên:", "an toàn, không độc hại", "càng sắc nhọn càng tốt"]),
    M("🦺", "Dùng dụng cụ an toàn", ["Chọn dụng cụ vừa tay, hạn chế đầu sắc nhọn.", "Tập trung, không đùa nghịch; dùng xong cất vào hộp."], ["Dùng kéo xong, con:", "cất vào hộp hoặc bao đựng", "để trên ghế"])
  ],
  tap: [xep("Sắp xếp các bước cắt, dán hình tròn.", ["Vẽ đường tròn bằng com-pa.", "Cắt theo đường tròn.", "Bôi hồ vào mặt sau hình tròn.", "Dán lên giấy màu khác."]), N("Xếp vào đúng nhóm.", ["Dụng cụ", "Vật liệu"], ["Kéo", "Thước", "Com-pa"], ["Giấy bìa", "Đất nặn", "Que gỗ"]), noi("Nối dụng cụ với công việc.", [["kéo", "cắt"], ["thước", "đo, kẻ"], ["hồ dán", "dán giấy"], ["com-pa", "vẽ đường tròn"]]), ["Vỏ hộp sữa sạch có thể:", "làm đồ tái chế", "chỉ để vứt"]],
  lat: [["kéo", "cắt"], ["thước", "đo, kẻ"], ["hồ", "dán"], ["com-pa", "vẽ tròn"], ["tay", "xé, nặn, gấp"], ["vỏ hộp", "tái chế"]],
  dieu: dieu([["Cầm kéo chạy nhảy.", "Không nên"], ["Dọn gọn sau khi làm.", "Nên"], ["Bôi thật nhiều hồ lên giấy.", "Không nên"], ["Mắt nhìn kéo khi đang cắt.", "Nên"], ["Chĩa đầu nhọn com-pa vào bạn.", "Không nên"], ["Tận dụng giấy thừa.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Dụng cụ vẽ đường tròn:", "com-pa", "hồ dán"], ["Giấy bìa là:", "vật liệu", "dụng cụ"], ["Nên chọn dụng cụ vừa với tay.", true], ["Com-pa dùng để dán.", false], ["Bôi hồ xong, không dùng nữa con nên:", "đậy nắp lọ hồ", "để mở"]]
});

B("cn-8", {
  mucTieu: ["Biết một số đồ dùng học tập và tác dụng.", "Làm được thước kẻ bằng giấy bìa theo các bước.", "Đạt yêu cầu: thẳng, đúng kích thước, chắc, vạch chia đều."],
  hoi: ["Con muốn tự làm đồ dùng nào?", "Thước kẻ.", "Thẻ đánh dấu trang sách.", "Ống đựng bút."],
  doan: ["Thước kẻ dùng để:", "đo và kẻ đường thẳng", "tẩy nét chì"],
  manh: [
    M("📏", "Thước mẫu", ["Hình chữ nhật dài 17 cm, rộng 4 cm.", "Vạch chia đều, đánh số từ 0 đến 15."], ["Thước mẫu dài:", "17 cm", "4 cm", "70 cm"]),
    M("🔨", "Các bước", ["1. Tạo hình thước từ giấy thủ công.", "2. Tạo khung thước bằng giấy bìa.", "3. Chia vạch cách đều 1 cm, đánh số.", "4. Vẽ vạch ngắn, hoàn thiện."], ["Hai vạch số liền nhau cách nhau:", "1 cm", "5 cm"]),
    M("🌟", "Yêu cầu sản phẩm", ["Thước thẳng, đúng kích thước, chắc chắn, vạch chia số đều nhau."], ["Thước dùng tốt cần:", "thẳng và chia vạch đều", "cong một chút"])
  ],
  tap: [xep("Sắp xếp các bước làm thước kẻ.", ["Vẽ, cắt hình chữ nhật 17 cm × 4 cm.", "Dán lên giấy bìa và cắt theo viền.", "Chia vạch, đánh số từ 0 đến 15.", "Vẽ vạch ngắn và hoàn thiện."]), ["Vì sao dán giấy lên bìa?", "cho thước chắc hơn", "cho thước mềm hơn"], ["Từ vạch 0 đến vạch 15 dài:", "15 cm", "17 cm"], noi("Nối đồ dùng với tác dụng.", [["bút chì", "viết, vẽ"], ["tẩy", "xoá nét chì"], ["thước", "đo, kẻ"], ["cặp sách", "đựng sách vở"]])],
  lat: [["17 cm", "chiều dài thước"], ["4 cm", "chiều rộng thước"], ["giấy bìa", "làm khung"], ["1 cm", "giữa hai vạch số"], ["kéo", "cắt"], ["hồ", "dán"]],
  dieu: dieu([["Chia vạch cần đều nhau.", "Đúng"], ["Số đầu tiên trên thước mẫu là 0.", "Đúng"], ["Thước cong vẫn kẻ thẳng được.", "Sai"], ["Đồ dùng học tập cần giữ gìn.", "Đúng"], ["Cắt trước rồi mới đo.", "Sai"], ["Làm xong không cần dọn.", "Sai"]]),
  thu: [["Bước đầu khi làm thước:", "vẽ, cắt hình chữ nhật", "đánh số"], ["Thước mẫu rộng:", "4 cm", "17 cm"], ["Đồ dùng tự làm cũng cần bảo quản.", true], ["Vạch chia trên thước cách nhau tuỳ ý.", false], ["Làm xong nên:", "cất gọn dụng cụ, vật liệu", "để rác lại"]]
});

B("cn-9", {
  mucTieu: ["Nêu ý nghĩa của một số biển báo giao thông.", "Phân biệt biển cấm, biển nguy hiểm, biển chỉ dẫn.", "Làm được mô hình biển “Cấm đi ngược chiều”."],
  hoi: ["Trên đường đi học con thấy biển báo nào?", "Biển có người đi bộ.", "Biển tròn màu đỏ.", "Con chưa để ý."],
  doan: ["Biển tròn đỏ, giữa có vạch trắng nằm ngang là:", "cấm đi ngược chiều", "bến xe buýt"],
  manh: [
    M("⛔", "Biển cấm", ["Cấm đi ngược chiều, cấm xe đạp, cấm người đi bộ.", "Thường hình tròn, màu đỏ nổi bật."], ["Biển cấm cho biết:", "điều không được làm", "chỗ nghỉ chân"]),
    M("⚠️", "Biển nguy hiểm", ["Hình tam giác, viền đỏ, nền vàng.", "Ví dụ: đi chậm; giao nhau với đường sắt có rào chắn."], ["Biển tam giác nền vàng viền đỏ báo:", "cần chú ý nguy hiểm", "được đỗ xe"]),
    M("🔵", "Biển chỉ dẫn", ["Thường hình vuông hoặc chữ nhật, nền xanh.", "Ví dụ: bến xe buýt, vị trí người đi bộ sang ngang."], ["Biển cho biết bến xe buýt là biển:", "chỉ dẫn", "cấm"])
  ],
  tap: [N("Xếp biển báo vào nhóm.", ["Biển cấm", "Biển chỉ dẫn"], ["Cấm đi ngược chiều", "Cấm xe đạp", "Cấm người đi bộ"], ["Bến xe buýt", "Vị trí người đi bộ sang ngang"]), xep("Sắp xếp các bước làm mô hình biển báo.", ["Cắt hình tròn đỏ, dán vạch trắng.", "Dán lên giấy bìa và cắt theo viền.", "Trang trí que gỗ làm cột.", "Nặn đế và lắp biển."]), noi("Nối bộ phận với kích thước, vật liệu.", [["mặt biển", "tròn, đường kính 6 cm"], ["vạch trắng", "dài 4 cm, rộng 1 cm"], ["cột", "que gỗ dài khoảng 15 cm"], ["đế", "đất nặn"]]), ["Tuân theo biển báo giúp đi đường an toàn.", true]],
  lat: [["tam giác vàng", "nguy hiểm"], ["tròn đỏ", "cấm"], ["vuông xanh", "chỉ dẫn"], ["com-pa", "vẽ mặt biển"], ["que gỗ", "cột biển"], ["đất nặn", "đế biển"]],
  dieu: dieu([["Biển cấm đi ngược chiều có hình tròn.", "Đúng"], ["Biển nguy hiểm hình vuông nền xanh.", "Sai"], ["Biển chỉ dẫn giúp ta biết đường.", "Đúng"], ["Trẻ em không cần biết biển báo.", "Sai"], ["Đế giúp mô hình đứng vững.", "Đúng"], ["Thấy biển cấm người đi bộ vẫn cứ đi.", "Sai"]]),
  thu: [["Biển báo nguy hiểm hình:", "tam giác", "tròn"], ["Vẽ mặt biển tròn dùng:", "com-pa", "kéo"], ["Màu đỏ thường dùng để cấm, cảnh báo.", true], ["Biển bến xe buýt là biển cấm.", false], ["Yêu cầu của mô hình biển báo:", "đúng kích thước, cân đối, chắc", "càng to càng tốt"]]
});

B("cn-10", {
  mucTieu: ["Biết các bộ phận của xe đồ chơi.", "Làm được xe đồ chơi theo các bước.", "Bánh xe chuyển động được, xe chắc và đẹp."],
  hoi: ["Con thích đồ chơi nào?", "Ô tô.", "Chong chóng.", "Đèn ông sao."],
  doan: ["Bộ phận giúp xe lăn được là:", "bánh xe", "giấy màu trang trí"],
  manh: [
    M("🚗", "Xe đồ chơi mẫu", ["Thân xe: tấm pho-mếch 15 cm × 10 cm.", "4 bánh xe cắt từ tấm vuông cạnh 4 cm.", "Trục bánh: que tre luồn trong ống hút giấy."], ["Xe mẫu có mấy bánh?", "4", "2", "3"]),
    M("🛠️", "Các bước", ["1. Làm bánh xe và trục bánh xe.", "2. Làm thân xe.", "3. Gắn trục vào thân xe, kiểm tra và chỉnh sửa."], ["Bước cuối cùng là:", "hoàn thiện, kiểm tra", "cắt bánh xe"]),
    M("🌟", "Yêu cầu, an toàn", ["Đúng kích thước, chắc chắn, bánh xe chuyển động được, trang trí đẹp.", "Cẩn thận khi lắp bánh xe vào trục."], ["Xe đạt yêu cầu khi:", "bánh xe quay được", "bánh dính chặt không quay"])
  ],
  tap: [xep("Sắp xếp các bước làm xe đồ chơi.", ["Cắt 4 bánh xe và trang trí.", "Luồn que tre vào ống hút, lắp bánh.", "Cắt và trang trí thân xe.", "Dán trục vào thân xe.", "Đẩy thử và chỉnh sửa."]), noi("Nối bộ phận với vật liệu.", [["thân xe", "pho-mếch 15 × 10 cm"], ["trục bánh xe", "que tre, ống hút giấy"], ["bánh xe", "4 tấm tròn nhỏ"], ["gắn trục", "băng dính"]]), ["Dùng com-pa ở giữa bánh xe để:", "tạo lỗ", "tô màu"], ["Que tre quay được trong ống hút giúp bánh xe lăn.", true]],
  lat: [["pho-mếch", "thân xe"], ["que tre", "trục quay"], ["ống hút giấy", "bọc trục"], ["4 bánh", "giúp xe lăn"], ["com-pa", "vẽ bánh tròn"], ["băng dính", "gắn trục"]],
  dieu: dieu([["Chĩa que tre vào bạn.", "Không nên"], ["Đẩy thử xe để chỉnh sửa.", "Nên"], ["Đùa nghịch khi đang dùng kéo.", "Không nên"], ["Đo đúng kích thước trước khi cắt.", "Nên"], ["Vứt giấy vụn ra sàn.", "Không nên"], ["Chơi xong cất xe gọn gàng.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Trục bánh xe làm bằng:", "que tre", "sợi bông"], ["Thân xe mẫu rộng:", "10 cm", "50 cm"], ["Bánh xe mẫu có hình:", "tròn", "tam giác"], ["Làm đồ chơi không cần cẩn thận.", false], ["Sản phẩm tốt cần chắc chắn và chuyển động được.", true]]
});

// ===== Đạo đức =====
B("dd-5", {
  mucTieu: ["Nêu được biểu hiện của giữ lời hứa.", "Biết vì sao phải giữ lời hứa.", "Biết xử lí khi không thể thực hiện lời hứa."],
  hoi: ["Đã có ai hứa với con điều gì chưa? Con thấy thế nào khi họ làm đúng?", "Con rất vui.", "Con tin người đó.", "Con từng bị quên hẹn."],
  doan: ["Trả truyện cho bạn đúng ngày đã hẹn là:", "giữ lời hứa", "thất hứa"],
  manh: [
    M("🤝", "Biểu hiện", ["Đúng hẹn, làm đúng điều đã nói.", "Giữ lời với cả người lớn, bạn, em nhỏ và chính mình."], ["Con tự hứa dậy sớm tập thể dục và dậy đúng giờ là:", "giữ lời hứa", "không liên quan"]),
    M("💛", "Vì sao?", ["Người giữ lời được tin tưởng, quý mến.", "Thể hiện lòng tự trọng và tôn trọng người khác."], ["Hứa nhiều mà không làm thì:", "mọi người không tin nữa", "được quý hơn"]),
    M("🙏", "Khi không làm được", ["Chỉ hứa điều mình làm được.", "Báo sớm, giải thích lí do và xin lỗi."], ["Con bị sốt, không sang nhà bạn được như đã hẹn, con:", "gọi điện báo và xin lỗi", "im lặng"])
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Giữ lời hứa", "Không giữ lời"], ["Đứng gác đến khi có người thay", "Làm đèn cho em như đã hẹn", "Trả sách đúng ngày"], ["Hẹn rồi quên", "Hứa cho vui lòng rồi thôi"]), ["“Chỉ cần giữ lời hứa với người lớn.” Con:", "không đồng tình", "đồng tình"], ["Trước khi hứa, con nên:", "nghĩ xem mình làm được không", "hứa ngay cho vui"], ["Giữ lời hứa là tôn trọng người khác.", true]],
  lat: [["đúng hẹn", "giữ lời"], ["xin lỗi", "khi lỡ hẹn"], ["hứa suông", "mất niềm tin"], ["chỉ hứa", "điều làm được"], ["người giữ lời", "được tin cậy"], ["tự hứa", "cũng phải làm"]],
  dieu: dieu([["Hứa rồi cố gắng làm.", "Nên"], ["Hứa bừa cho bạn vui.", "Không nên"], ["Báo sớm khi không đến được.", "Nên"], ["Thất hứa với em vì em còn bé.", "Không nên"], ["Ghi lại để khỏi quên hẹn.", "Nên"], ["Đổ lỗi khi quên lời hứa.", "Không nên"]], nen, "nên hay không nên?"),
  thu: [["Giữ lời hứa là:", "làm đúng điều đã nói", "nói cho hay"], ["Lỡ không làm được thì:", "giải thích và xin lỗi", "trốn tránh"], ["Người giữ lời được mọi người tin.", true], ["Lời hứa với chính mình không cần giữ.", false], ["Bạn Huy hay hứa mà không làm. Con khuyên bạn:", "chỉ hứa điều làm được", "hứa nhiều hơn"]]
});

B("dd-7", {
  mucTieu: ["Nêu được điểm mạnh, điểm yếu của bản thân.", "Biết cách tìm hiểu về mình.", "Biết phát huy điểm mạnh, khắc phục điểm yếu."],
  hoi: ["Con giỏi nhất việc gì?", "Vẽ.", "Đá bóng.", "Giúp mẹ."],
  doan: ["Ai cũng có điểm mạnh và điểm yếu.", "Đúng", "Sai"],
  manh: [
    M("💪", "Điểm mạnh", ["Điều mình làm tốt, mình thích."], ["Lan hát hay. Đó là:", "điểm mạnh", "điểm yếu"]),
    M("🌱", "Điểm yếu", ["Điều mình làm chưa tốt, cần cố gắng.", "Không xấu hổ, hãy sửa dần."], ["Nam hay quên sách, Nam nên:", "soạn cặp từ tối hôm trước", "kệ"]),
    M("🪞", "Hiểu mình", ["Suy ngẫm, viết ra điểm mạnh, điểm yếu; hỏi bạn bè, người thân; tham gia hoạt động tập thể.", "Lập kế hoạch phát huy điểm mạnh, khắc phục điểm yếu."], ["Muốn biết mình rõ hơn, con có thể:", "lắng nghe góp ý", "không cho ai nói"])
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Điểm mạnh", "Điểm cần cố gắng"], ["Chăm đọc sách", "Biết giúp bạn", "Vẽ đẹp"], ["Hay dậy muộn", "Ngại phát biểu", "Bừa bộn"]), ["Con ngại phát biểu, cách rèn:", "tập nói trước gương, giơ tay một lần mỗi ngày", "không bao giờ nói"], ["Bạn góp ý, con nên:", "lắng nghe, suy nghĩ", "giận bạn"], ["Điểm yếu có thể sửa được nếu cố gắng.", true]],
  lat: [["điểm mạnh", "phát huy"], ["điểm yếu", "khắc phục"], ["góp ý", "lắng nghe"], ["ngại ngùng", "tập dần"], ["quên đồ", "ghi nhắc"], ["thử việc mới", "khám phá"]],
  dieu: dieu([["Mình không có gì giỏi cả.", "Sai"], ["Ai cũng có ưu điểm riêng.", "Đúng"], ["Chê điểm yếu của bạn là tốt.", "Sai"], ["Nên rèn điểm yếu mỗi ngày.", "Đúng"], ["Giỏi rồi thì không cần luyện.", "Sai"], ["Hỏi người thân để hiểu mình hơn.", "Đúng"]]),
  thu: [["Khám phá bản thân là:", "tìm hiểu điểm mạnh, điểm yếu", "đi khám bệnh"], ["Khi có điểm yếu:", "cố gắng sửa", "giấu mãi"], ["Điểm mạnh nên được phát huy.", true], ["Người khác góp ý luôn là chê bai.", false], ["Vẽ đẹp, con có thể:", "vẽ báo tường cho lớp", "giấu không vẽ"]]
});

B("dd-8", {
  mucTieu: ["Biết bất hoà với bạn là chuyện có thể xảy ra.", "Biết bình tĩnh, lắng nghe, xin lỗi, tha thứ.", "Biết nhờ người lớn khi cần."],
  hoi: ["Con đã giận bạn bao giờ chưa? Rồi làm thế nào?", "Con không nói chuyện.", "Con xin lỗi.", "Con nhờ cô."],
  doan: ["Khi đang rất giận, việc đầu tiên là:", "bình tĩnh, hít thở sâu", "hét vào bạn"],
  manh: [
    M("😤", "Vì sao bất hoà?", ["Hiểu lầm, tranh đồ, trêu đùa quá mức, không nghe nhau."], ["Đâu có thể gây bất hoà?", "giành đồ của bạn", "chia bánh cho bạn"]),
    M("🕊️", "Cách xử lí", ["Bình tĩnh → tìm hiểu nguyên nhân → nói chuyện, lắng nghe, không cắt lời.", "Mình có lỗi thì thành thật xin lỗi → bắt tay, vui vẻ làm hoà."], ["Mình làm sai, con nên:", "xin lỗi bạn", "đổ lỗi"]),
    M("🧑‍🏫", "Nhờ giúp", ["Không tự giải quyết được thì nhờ thầy cô, bố mẹ.", "Không đánh, không rủ bạn khác tẩy chay."], ["Bạn doạ đánh, con:", "báo thầy cô", "đánh trước"])
  ],
  tap: [xep("Sắp xếp các bước làm hoà.", ["Bình tĩnh lại.", "Tìm hiểu nguyên nhân bất hoà.", "Nói chuyện, lắng nghe bạn.", "Xin lỗi nếu mình có lỗi.", "Bắt tay, vui vẻ làm hoà."]), N("Xếp vào đúng nhóm.", ["Nên làm", "Không nên làm"], ["Lắng nghe bạn", "Xin lỗi", "Tha thứ"], ["Đánh bạn", "Nói xấu bạn", "Rủ cả nhóm nghỉ chơi"]), ["Hai bạn cùng muốn đọc một quyển truyện, nên:", "đọc chung hoặc thay phiên", "giằng nhau"], ["Xin lỗi không làm mình kém đi.", true]],
  lat: [["giận", "hít thở sâu"], ["hiểu lầm", "giải thích"], ["có lỗi", "xin lỗi"], ["bạn xin lỗi", "tha thứ"], ["khó giải quyết", "nhờ cô"], ["tranh đồ", "thay phiên"]],
  dieu: dieu([["Im lặng giận mãi là tốt nhất.", "Sai"], ["Nên nghe bạn giải thích.", "Đúng"], ["Đánh bạn để giải quyết.", "Sai"], ["Nhờ người lớn khi cần.", "Đúng"], ["Nói xấu bạn sau lưng.", "Sai"], ["Tha thứ giúp tình bạn bền.", "Đúng"]]),
  thu: [["Khi bất hoà, nên:", "bình tĩnh nói chuyện", "cãi thật to"], ["Bạn lỡ làm hỏng bút và xin lỗi, con:", "tha thứ", "làm hỏng đồ của bạn"], ["Bất hoà không bao giờ giải quyết được.", false], ["Lắng nghe giúp hiểu nhau.", true], ["Thấy hai bạn thân cãi nhau vì hiểu lầm, con:", "lắng nghe, giúp hai bạn hiểu nhau", "cổ vũ cho cãi tiếp"]]
});

B("dd-9", {
  mucTieu: ["Biết quy tắc đi bộ an toàn.", "Qua đường đúng cách.", "Nhận biết chỗ nguy hiểm."],
  hoi: ["Con đi bộ ở đâu trên đường?", "Trên vỉa hè.", "Sát lề phải.", "Con đi cùng bố mẹ."],
  doan: ["Đi bộ nên đi ở:", "vỉa hè", "giữa đường"],
  manh: [
    M("🚶", "Đi bộ", ["Đi trên vỉa hè; không có vỉa hè thì đi sát mép đường bên phải.", "Không đùa nghịch, đá bóng dưới lòng đường."], ["Không có vỉa hè, con đi:", "sát mép đường bên phải", "giữa đường"]),
    M("🦓", "Qua đường", ["Đi trên vạch kẻ, theo đèn tín hiệu.", "Nhìn trái, nhìn phải; đi cùng người lớn.", "Nơi có cầu vượt, hầm đi bộ thì đi theo cầu, hầm."], ["Đèn cho người đi bộ màu đỏ, con:", "đứng chờ", "chạy qua"]),
    M("⚠️", "Nguy hiểm", ["Chạy đột ngột ra đường, trèo dải phân cách.", "Chui qua rào chắn đường sắt, thả diều, đùa nghịch dưới lòng đường."], ["Trèo qua dải phân cách:", "rất nguy hiểm", "nhanh và tốt"])
  ],
  tap: [N("Xếp vào đúng nhóm.", ["An toàn", "Nguy hiểm"], ["Đi trên vỉa hè", "Qua đường ở vạch kẻ", "Chờ đèn xanh cho người đi bộ"], ["Đá bóng dưới lòng đường", "Chạy theo bóng ra đường", "Trèo dải phân cách"]), xep("Sắp xếp cách qua đường.", ["Đứng lại trên vỉa hè.", "Nhìn đèn, nhìn hai phía.", "Đi trên vạch kẻ đường.", "Đi đều, không chạy."]), ["Buổi tối đi bộ nên mặc áo:", "sáng màu", "tối màu"]],
  lat: [["vỉa hè", "chỗ đi bộ"], ["vạch kẻ", "qua đường"], ["đèn đỏ", "đứng chờ"], ["lòng đường", "không đùa"], ["áo sáng", "dễ nhìn thấy"], ["trẻ nhỏ", "đi cùng người lớn"]],
  dieu: dieu([["Vừa đi vừa đọc truyện.", "Không nên"], ["Nắm tay em khi qua đường.", "Nên"], ["Chạy băng qua đường.", "Không nên"], ["Đi đúng đèn tín hiệu.", "Nên"], ["Đi hàng ba dưới lòng đường.", "Không nên"], ["Quan sát trước khi qua đường.", "Nên"]], nen, "nên hay không nên?"),
  thu: [["Qua đường ở:", "vạch kẻ cho người đi bộ", "chỗ khuất sau ô tô"], ["Vỉa hè dành cho:", "người đi bộ", "ô tô"], ["Đường vắng thì được chạy ẩu.", false], ["Cần nhìn cả hai phía trước khi qua đường.", true], ["Rào chắn đường sắt đã hạ, con:", "đứng chờ tàu đi qua", "chui qua cho nhanh"]]
});

B("dd-10", {
  mucTieu: ["Biết quy tắc an toàn khi đi xe đạp, xe máy, ô tô, máy bay, thuyền.", "Đội mũ bảo hiểm, thắt dây an toàn.", "Nhắc người thân cùng thực hiện."],
  hoi: ["Con đến trường bằng gì?", "Xe máy của bố.", "Ô tô.", "Đi bộ."],
  doan: ["Ngồi xe máy phải:", "đội mũ bảo hiểm", "đội mũ lá"],
  manh: [
    M("🛵", "Xe máy", ["Đội mũ bảo hiểm, cài quai.", "Ngồi phía sau người lái, bám chắc, không đứng lên."], ["Đội mũ mà không cài quai thì:", "không an toàn", "vẫn tốt"]),
    M("🚗", "Ô tô, xe buýt, máy bay", ["Thắt dây an toàn.", "Ngồi ngay ngắn, không đùa làm phiền người khác.", "Không thò đầu, tay ra ngoài.", "Chờ xe dừng hẳn mới lên xuống."], ["Xuống xe buýt khi:", "xe đã dừng hẳn", "xe đang chạy"]),
    M("⛵", "Thuyền, phà", ["Thuyền, phà: mặc áo phao, ngồi yên, không đùa nghịch.", "Xe đạp: đi đúng làn đường, không buông tay, không dàn hàng ngang."], ["Đi thuyền cần:", "mặc áo phao", "đứng nhảy"])
  ],
  tap: [N("Xếp vào đúng nhóm.", ["An toàn", "Nguy hiểm"], ["Đội mũ cài quai", "Thắt dây an toàn", "Mặc áo phao"], ["Thò đầu ra cửa xe", "Đứng trên yên xe máy", "Nhảy xuống khi xe đang chạy"]), noi("Nối phương tiện với việc cần làm.", [["xe máy", "đội mũ bảo hiểm"], ["ô tô", "thắt dây an toàn"], ["thuyền", "mặc áo phao"], ["xe buýt", "bám tay vịn"]]), ["Bố quên đội mũ, con:", "nhắc bố đội mũ", "không nói gì"]],
  lat: [["mũ bảo hiểm", "xe máy"], ["dây an toàn", "ô tô"], ["áo phao", "thuyền"], ["tay vịn", "xe buýt"], ["cài quai", "mũ không rơi"], ["xe dừng hẳn", "mới xuống"]],
  dieu: dieu([["Đi gần nhà không cần mũ bảo hiểm.", "Sai"], ["Ô tô chạy thì không thò tay ra.", "Đúng"], ["Được đùa nghịch trên thuyền.", "Sai"], ["Chờ xe dừng hẳn mới xuống.", "Đúng"], ["Ngồi xe máy được dang hai tay.", "Sai"], ["Nên thắt dây an toàn.", "Đúng"]]),
  thu: [["Ngồi sau xe máy, con:", "bám chắc người lái", "dang hai tay"], ["Áo phao dùng khi đi:", "thuyền", "xe đạp trong sân"], ["Lên xe buýt cần xếp hàng, không chen lấn.", true], ["Mũ bảo hiểm chỉ để tránh nắng.", false], ["Đi xe đạp cùng bạn, con:", "đi hàng một, giữ tay lái", "buông tay, đi dàn hàng ngang"]]
});
})();
