// Tiếng Việt 3 – Tập hai, bài 9–16. Câu hỏi tự soạn, đã đối chiếu SGK.
(function () {
const B = window.TV_BAI;
const dieu = (ten, chon, cau) => ({ ten: "Thả diều: " + ten, chon, cau });
const nen = ["Nên", "Không nên"];

B("2-9", {
  trang: 41, tacGia: "Hồ Chí Minh (trích)",
  mucTieu: ["Đọc trang trọng lời kêu gọi của Bác Hồ.", "Hiểu vì sao cần tập thể dục.", "Phân biệt l/n, dấu hỏi/ngã."],
  hoi: ["Tập thể thao xong con thấy thế nào?", "Khoẻ hơn.", "Vui hơn.", "Ăn ngon hơn."],
  doan: ["Ai viết lời kêu gọi này?", "Bác Hồ", "Chú bộ đội", "Thầy thể dục"],
  tomTat: [["🇻🇳", "Làm việc gì cũng cần sức khoẻ; dân khoẻ thì nước mạnh."], ["🤸", "Tập thể dục là bổn phận, ai cũng làm được."], ["🌅", "Bác mong mọi người tập, Bác ngày nào cũng tập."]],
  luyenDoc: ["yếu ớt", "bồi bổ", "bổn phận", "khí huyết", "lưu thông"],
  tuNgu: [["bồi bổ", "làm cho khoẻ mạnh hơn", "💪"], ["bổn phận", "việc phải làm", "📌"], ["lưu thông", "thông suốt, không ứ đọng", "🔄"]],
  hieu: [["Theo Bác, việc gì cũng cần có:", "sức khoẻ", "tiền", "may mắn"], ["Mỗi người dân mạnh khoẻ là:", "cả nước mạnh khoẻ", "riêng người đó vui"], ["Để có sức khoẻ, mỗi người cần:", "luyện tập thể dục", "ngủ cả ngày"], ["Câu cho thấy Bác làm gương:", "Tự tôi, ngày nào tôi cũng tập.", "Gái trai, già trẻ ai cũng nên làm."], ["Đoạn 2 nói về:", "lợi ích của tập thể dục", "lời chào tạm biệt"]],
  hanh: [["Điền: …ăm cánh", "n", "l"], ["Điền: …ựu (quả)", "l", "n"], ["Viết đúng:", "khoẻ khoắn", "khoẽ khoắn", "khỏe khoắng"]],
  tap: [["Viết đúng:", "bụ bẫm", "bụ bẩm"], ["Viết đúng:", "nghĩ ngợi", "nghỉ ngợi"], ["Viết đúng:", "vẫy vùng", "vẩy vùng"], ["Từ gần nghĩa với “khoẻ mạnh”:", "cường tráng", "yếu ớt"], ["Trái nghĩa với “yếu ớt”:", "khoẻ mạnh", "tốn kém"], ["Tập thể dục tốn rất nhiều tiền.", false], ["Lời kêu gọi viết ngày 27 – 3 – 1946.", true]],
  baiTap: [["🗣️", "Học từ bạn", "Kể một điều hay con học được từ bạn.", "Con học được…", "từ bạn…", "vì…"], ["🤸", "Bài tập của con", "Tập 3 động tác thể dục rồi nói con thấy thế nào."]],
  lat: [["dân chủ", "dân làm chủ"], ["bồi bổ", "làm khoẻ thêm"], ["bổn phận", "việc phải làm"], ["lưu thông", "thông suốt"], ["đồng bào", "người cùng một nước"], ["yếu ớt", "không khoẻ"]],
  dieu: dieu("nên hay không nên?", nen, [["Tập thể dục mỗi sáng.", "Nên"], ["Thức khuya xem điện thoại.", "Không nên"], ["Khởi động trước khi chạy.", "Nên"], ["Lười vận động.", "Không nên"], ["Ăn đủ rau, uống đủ nước.", "Nên"], ["Ăn no rồi chạy ngay.", "Không nên"]]),
  thu: [["“Gái trai, già trẻ” ý nói:", "tất cả mọi người", "chỉ trẻ em"], ["Theo bài, tập thể dục:", "không tốn kém, khó khăn", "rất đắt đỏ"], ["Ngày nào cũng tập thì:", "khí huyết lưu thông", "mệt mãi"], ["Bác Hồ cũng tập thể dục hằng ngày.", true], ["Chỉ người già mới cần tập.", false], ["Bài viết nhằm:", "kêu gọi mọi người tập thể dục", "kể chuyện cổ tích"]]
});

B("2-10", {
  trang: 44, tacGia: "Theo Hà Nhi",
  mucTieu: ["Đọc đúng lời thỏ và đàn chim.", "Hiểu lòng tốt biết chia sẻ được đền đáp.", "Tìm từ cùng nghĩa; dùng dấu gạch ngang."],
  hoi: ["Con có hay chia đồ ăn cho bạn không?", "Có.", "Thỉnh thoảng.", "Con chia kẹo."],
  doan: ["Theo tên bài, truyện kể về:", "quả hồng của một chú thỏ", "bông hoa hồng"],
  tomTat: [["🌳", "Thỏ chăm cây hồng chỉ có một quả."], ["🐦", "Chim đói xin ăn, thỏ đồng ý."], ["💛", "Thỏ nói các bạn ăn thì cả đàn no."], ["🍊", "Chim đưa thỏ đến cây hồng đầy quả."]],
  luyenDoc: ["ngọt lịm", "cầu khẩn", "đói lả", "lúc lỉu", "tíu tít"],
  tuNgu: [["cầu khẩn", "tha thiết xin", "🙏"], ["đói lả", "đói đến mức không đứng vững", "😵"], ["lúc lỉu", "sai trĩu", "🍊"]],
  hieu: [["Thấy quả còn xanh, thỏ:", "chờ chín và chăm tưới cây", "hái ăn ngay"], ["Vì sao thỏ đứng đợi quả rơi?", "vì không biết trèo cây", "vì lười"], ["Vì sao thỏ nhường hồng?", "thấy chim đói, một mình ăn chỉ một người no", "vì thỏ không thích hồng"], ["Đàn chim ngạc nhiên khi:", "biết thỏ chưa ăn hồng bao giờ", "thấy thỏ biết bay"], ["Truyện khuyên ta:", "biết chia sẻ, giúp người khác", "giữ hết cho riêng mình"]],
  hanh: [["Từ cùng nghĩa với “chăm chỉ”:", "siêng năng", "lười biếng"], ["Từ cùng nghĩa với “kiên nhẫn”:", "nhẫn nại", "nóng vội"], ["Lời nói của thỏ và chim được đánh dấu bằng:", "dấu gạch ngang đầu dòng", "dấu chấm hỏi"]],
  tap: [["Từ chỉ màu xanh:", "xanh biếc", "đỏ rực"], ["Đàn chim ái ngại khi:", "đã ăn mất quả hồng của thỏ", "bay qua sông"], ["Đàn chim xúc động vì:", "thỏ muốn cả đàn được no", "thỏ đuổi chim đi"], ["“Tíu tít” gợi vẻ:", "bận rộn, vui", "buồn ngủ"], ["Cuối truyện thỏ được:", "rất nhiều quả hồng chín", "một quả xanh"], ["Cây hồng đầu tiên có rất nhiều quả.", false], ["Thỏ tưới cây hằng ngày.", true]],
  baiTap: [["✍️", "Nhân vật con thích", "Viết 4 đến 5 câu: con thích ai trong truyện, vì sao.", "Con thích…", "Vì bạn ấy…", "Con học được…"], ["🎭", "Đóng vai", "Cùng người thân đọc lời thỏ và đàn chim."]],
  lat: [["ngọt lịm", "rất ngọt"], ["cầu khẩn", "xin tha thiết"], ["đói lả", "đói quá sức"], ["lúc lỉu", "sai trĩu"], ["ái ngại", "thấy áy náy"], ["thỏ con", "tốt bụng"]],
  dieu: dieu("nên hay không nên?", nen, [["Chia đồ ăn cho bạn đói.", "Nên"], ["Giành hết về mình.", "Không nên"], ["Cảm ơn khi được giúp.", "Nên"], ["Ăn đồ của người khác không xin.", "Không nên"], ["Chăm sóc cây.", "Nên"], ["Quên ơn người giúp mình.", "Không nên"]]),
  thu: [["Thỏ phát hiện ra cây gì?", "cây hồng", "cây táo"], ["Quả hồng chín màu:", "đỏ", "tím"], ["Chim xin ăn vì:", "đói lả", "muốn trêu thỏ"], ["Thỏ đồng ý sau khi suy nghĩ.", true], ["Đàn chim không quay lại nữa.", false], ["Cây hồng đầy quả ở:", "bên kia sườn núi", "trong nhà thỏ"]]
});

B("2-11", {
  trang: 48, tacGia: "Theo Phong Thu",
  mucTieu: ["Đọc trôi chảy câu chuyện.", "Hiểu cần yêu quý, không xua đuổi chim chóc.", "Phân biệt iu/ưu, im/iêm."],
  hoi: ["Thấy chim đậu bên cửa sổ, con làm gì?", "Đứng yên ngắm.", "Cho chim ăn.", "Gọi mẹ xem."],
  doan: ["Đoán truyện: bên cửa sổ, cậu bé thấy:", "đàn chim sẻ", "xe lửa"],
  tomTat: [["🏙️", "Rừng xưa giờ là nhà tầng, ít chim."], ["🐦", "Đàn sẻ về, cậu bé ném sỏi đuổi đi."], ["🤒", "Cậu ốm, thấy chim vui chơi ở nhà bên."], ["💭", "Cậu tiếc: đáng lẽ chim đã ở nhà mình."]],
  luyenDoc: ["sân thượng", "lách chách", "rụt rè", "bẵng đi", "léo nhéo"],
  tuNgu: [["lách chách", "tiếng chim kêu khẽ nghe vui", "🎵"], ["léo nhéo", "tiếng gọi nhau liên tiếp, không rõ", "🗯️"], ["nhộn", "vui và hơi ồn", "🎉"]],
  hieu: [["Nơi ngày xưa là rừng, nay là:", "nhà tầng có sân thượng", "cánh đồng", "hồ nước"], ["Đàn chim sẻ trú ở:", "hốc tường, lỗ thông hơi, cửa ngách", "trong tủ"], ["Lần đầu thấy chim, cậu bé:", "ném sỏi khiến chim bay đi", "cho chim ăn"], ["Khi ốm, cậu thấy gì ở nhà bên?", "đàn sẻ đùa vui", "đàn mèo"], ["Cậu bé hiểu ra:", "nếu không đuổi, chim đã ở lại làm bạn", "chim thích nhà cao hơn"]],
  hanh: [["Điền: gió h… h… thổi", "iu", "ưu"], ["Điền: l… luyến", "ưu", "iu"], ["Điền: … phòng", "tiêm", "tim"]],
  tap: [["Điền: dừa …", "xiêm", "xim"], ["Điền: bàn …", "phím", "phiếm"], ["Điền: s… tập tem", "ưu", "iu"], ["Từ chỉ hoạt động:", "ném", "buồn", "cửa sổ"], ["“Rụt rè” nghĩa là:", "e dè, chưa dám", "rất mạnh dạn"], ["Cây cối ít nên vắng bóng chim.", true], ["Ném sỏi vào chim là việc tốt.", false]],
  baiTap: [["🗣️", "Cậu bé đánh giày", "Nghe người thân đọc hoặc xem tranh trong sách rồi kể lại.", "Ở ga xe lửa…", "Ông Oan-tơ…"], ["💬", "Khuyên bạn", "Con sẽ nói gì với cậu bé ném chim?", "Bạn đừng…", "Vì…"]],
  lat: [["chim sẻ", "lách chách"], ["sân thượng", "trên nóc nhà"], ["rụt rè", "e dè"], ["bẵng", "vắng một thời gian"], ["cửa sổ", "nơi cậu ngồi ngắm"], ["đỡ ốm", "bệnh giảm"]],
  dieu: dieu("iu hay ưu?", ["iu", "ưu"], [["ch… khó", "iu"], ["h… trí", "ưu"], ["r… rít", "iu"], ["c… hộ", "ưu"], ["b… điện", "ưu"], ["l… lo", "iu"]]),
  thu: [["Cậu bé sống ở:", "biệt thự ba tầng", "nhà tranh"], ["Loài chim trong bài:", "chim sẻ", "chim công"], ["Khi ngồi bên cửa sổ, cậu:", "đang buồn vì ở nhà một mình", "đang dự hội"], ["Đàn chim bay sang nhà khác sau khi bị ném.", true], ["Cậu bé vẫn thích ném chim sau khi ốm.", false], ["Muốn chim về, ta nên:", "trồng cây, không xua đuổi", "đặt bẫy"]]
});

B("2-12", {
  trang: 51, tacGia: "Theo Lý Thị Minh Hà",
  mucTieu: ["Đọc đúng lời nhân vật.", "Hiểu mỗi người đều quan trọng, cần hợp tác.", "Dùng dấu ngoặc kép; đặt câu hỏi Bằng gì?"],
  hoi: ["Kể trò chơi cần ít nhất 2 người.", "Kéo co.", "Bập bênh.", "Cờ vua."],
  doan: ["Theo tên bài, hai nhân vật là:", "hai bàn tay", "hai bạn học"],
  tomTat: [["✋", "Tay phải trách tay trái không phải làm việc nặng."], ["😔", "Tay trái buồn, không giúp nữa."], ["🪥", "Tay phải một mình không làm nổi việc."], ["🤝", "Tay phải xin lỗi, hai tay cùng làm."]],
  luyenDoc: ["thân thiết", "lẳng lặng", "loay hoay", "khuy áo", "hối hận"],
  tuNgu: [["khuy áo", "cúc áo", "🔘"], ["loay hoay", "làm một cách khó khăn, mất thời gian", "😣"]],
  hieu: [["Tay phải trách tay trái:", "sướng, không phải làm việc nặng", "làm hỏng đồ"], ["Nghe vậy, tay trái:", "buồn, không giúp nữa", "cãi lại to"], ["Đánh răng một tay thì khó vì:", "không cầm được cốc nước", "không có kem"], ["Khi vẽ, thiếu tay trái thì:", "không ai giữ giấy", "không có màu"], ["Tay phải nhận ra:", "hai tay quan trọng như nhau", "mình giỏi nhất"]],
  hanh: [["Câu ông bảo: \"Trẻ, già đều cần học cháu ạ!\" dùng dấu gì đánh dấu lời nói?", "dấu ngoặc kép", "dấu chấm than"], ["Học sinh đến trường bằng gì?", "bằng xe đạp", "bằng thuỷ tinh"], ["Bình nước được làm bằng gì?", "bằng thuỷ tinh", "bằng điện thoại"]],
  tap: [["Ta nói chuyện từ xa bằng gì?", "bằng điện thoại", "bằng xe đạp"], ["“Bạn nhỏ đánh răng bằng bàn chải.” Bộ phận trả lời Bằng gì?", "bằng bàn chải", "bạn nhỏ"], ["Cái quạt lá cọ làm bằng:", "lá", "sắt"], ["Từ chỉ đặc điểm:", "thân thiết", "quét", "bàn chải"], ["Tay phải cảm thấy sao khi một mình?", "hối hận", "vui sướng"], ["Tay trái không làm được việc gì.", false], ["Làm việc cùng nhau thì nhanh hơn.", true]],
  baiTap: [["✍️", "Nhân vật trong truyện", "Viết 4 đến 5 câu về một nhân vật con thích hoặc không thích.", "Truyện…", "Nhân vật…", "Con thích vì…"], ["🔎", "Đồ dùng quanh nhà", "Hỏi – đáp 3 câu có “Bằng gì?”.", "… làm bằng gì?"]],
  lat: [["khuy", "cúc"], ["túi giấy", "làm bằng giấy"], ["bàn chải", "đánh răng"], ["phấn", "viết bảng"], ["hối hận", "biết lỗi"], ["cùng nhau", "nhanh xong"]],
  dieu: dieu("nên hay không nên?", nen, [["Chê bạn làm ít việc.", "Không nên"], ["Xin lỗi khi nói sai.", "Nên"], ["Cùng nhau trực nhật.", "Nên"], ["Giận dỗi bỏ việc nhóm.", "Không nên"], ["Cảm ơn người giúp mình.", "Nên"], ["Cho rằng chỉ mình quan trọng.", "Không nên"]]),
  thu: [["Truyện theo:", "Lý Thị Minh Hà", "Vũ Hùng"], ["Việc tay phải kể ra:", "xúc cơm, cầm bút, quét nhà", "đá bóng"], ["Kết thúc, hai tay:", "cùng làm việc", "không chơi với nhau"], ["Tay phải không cần ai giúp.", false], ["Truyện khuyên ta biết hợp tác.", true], ["“Bằng gì?” hỏi về:", "chất liệu, công cụ, phương tiện", "thời gian"]]
});

B("2-13", {
  trang: 55, tacGia: "Thái Hoàng Linh",
  mucTieu: ["Đọc vui, đúng nhịp bài thơ.", "Hiểu không nên ỷ lại, mải chơi.", "Phân biệt s/x, v/d."],
  hoi: ["Con đã bao giờ mải chơi quên việc chưa?", "Có một lần.", "Con quên tưới cây.", "Con quên soạn sách."],
  doan: ["Đoán: đi câu về, hai anh em mèo:", "không được con cá nào", "được đầy giỏ"],
  tomTat: [["🎣", "Anh em mèo đi câu: em bờ ao, anh sông cái."], ["😴", "Mèo anh ngủ vì nghĩ đã có em."], ["🐰", "Mèo em mải chơi vì nghĩ đã có anh."], ["🧺", "Tối về, giỏ cả hai trống không."]],
  luyenDoc: ["sông cái", "hiu hiu", "múa lượn", "hớn hở", "hối hả"],
  tuNgu: [["sông cái", "sông lớn", "🌊"], ["hớn hở", "vui mừng hiện rõ trên mặt", "😄"], ["lều tranh", "nhà sơ sài lợp cỏ tranh, lá", "🛖"]],
  hieu: [["Mèo em câu ở:", "bờ ao", "sông cái", "biển"], ["Mèo anh ngủ vì:", "nghĩ đã có em câu", "bị ốm"], ["Mèo em bỏ câu để:", "vui chơi với bầy thỏ", "đi về nhà"], ["Kết quả:", "không con cá nhỏ nào", "hai giỏ đầy"], ["Bài thơ khuyên:", "không ỷ lại vào người khác", "không được câu cá"]],
  hanh: [["Từ có tiếng bắt đầu bằng s:", "sông", "xanh"], ["Từ có tiếng bắt đầu bằng x:", "xinh xắn", "sạch sẽ"], ["Viết đúng:", "giỏ cá", "rỏ cá"]],
  tap: [["Từ chỉ sự vật:", "giỏ", "hối hả"], ["Từ chỉ đặc điểm:", "nhỏ", "ao", "câu"], ["Mặt trời “đi ngủ” nghĩa là:", "trời tối", "trời sáng"], ["Trong bài, ông mặt trời được tả bằng cách:", "nhân hoá", "đếm số"], ["Làm việc chung, mỗi người nên:", "làm tốt phần mình", "chờ người khác"], ["Mèo anh ra sông cái.", true], ["Mèo em câu được rất nhiều cá.", false]],
  baiTap: [["🗣️", "Lời khuyên", "Nói 3 câu khuyên anh em mèo.", "Mèo anh ơi…", "Mèo em ơi…", "Lần sau…"], ["🤝", "Cùng vui làm việc", "Kể một việc con làm cùng bạn và cần chú ý gì."]],
  lat: [["mèo anh", "ngủ"], ["mèo em", "mải chơi"], ["bầy thỏ", "múa lượn"], ["gió", "hiu hiu"], ["hối hả", "vội vã"], ["giỏ", "đựng cá"]],
  dieu: dieu("v hay d?", ["v", "d"], [["…ui chơi", "v"], ["…ác giỏ (vác)", "v"], ["…òng sông", "d"], ["…ề nhà", "v"], ["…ịu dàng", "d"], ["…áng đi", "d"]]),
  thu: [["Bài thơ của:", "Thái Hoàng Linh", "Trần Đăng Khoa"], ["Hai mèo màu:", "trắng", "đen"], ["Đôi mèo quay về:", "lều tranh", "nhà tầng"], ["Anh em mèo chăm chỉ làm việc.", false], ["Cả hai đều ỷ lại vào nhau.", true], ["“Hớn hở” là:", "vui mừng", "lo lắng"]]
});

B("2-14", {
  trang: 58, tacGia: "Theo Tiếng Việt 3, 1985",
  mucTieu: ["Đọc đúng tên Va-li-a và lời đối thoại.", "Hiểu muốn làm việc lớn phải làm tốt việc nhỏ.", "Biết dấu gạch ngang đánh dấu lời nói."],
  hoi: ["Lớn lên con muốn làm nghề gì?", "Bác sĩ.", "Phi công.", "Cô giáo."],
  doan: ["Va-li-a học nghề ở:", "rạp xiếc", "bệnh viện"],
  tomTat: [["🎪", "Va-li-a mơ làm diễn viên phi ngựa đánh đàn."], ["🧹", "Vào học, việc đầu tiên là quét chuồng ngựa."], ["🐎", "Em giữ chuồng sạch, làm quen với ngựa."], ["🌟", "Sau này em trở thành diễn viên như mơ ước."]],
  luyenDoc: ["Va-li-a", "xiếc", "tiết mục", "chuồng ngựa", "diễn viên"],
  tuNgu: [["tiết mục", "một phần trong buổi biểu diễn", "🎭"], ["giám đốc", "người đứng đầu một nơi làm việc", "👔"]],
  hieu: [["Va-li-a mơ ước:", "làm diễn viên phi ngựa đánh đàn", "làm ảo thuật gia"], ["Việc đầu tiên được giao:", "quét chuồng ngựa, làm quen với ngựa", "tập đàn trên lưng ngựa"], ["Vì sao giao việc đó?", "để em gần gũi, quen và chăm sóc ngựa", "vì rạp thiếu người quét"], ["Kết thúc truyện:", "Va-li-a thành diễn viên như mong ước", "Va-li-a bỏ học"], ["“Cái tháp cao nào cũng xây từ mặt đất” ý nói:", "việc lớn bắt đầu từ việc nhỏ", "phải học xây nhà"]],
  hanh: [["Dấu gạch ngang đầu dòng dùng để:", "đánh dấu lời nói của nhân vật", "kết thúc câu"], ["Câu nào là lời nói của ông giám đốc?", "– Thế cháu biết phi ngựa chưa?", "Va-li-a rất ngạc nhiên."], ["Tên viết đúng:", "Va-li-a", "va li a"]],
  tap: [["Từ chỉ nghề nghiệp:", "diễn viên", "chuồng ngựa"], ["Từ chỉ đặc điểm:", "dũng cảm", "quét", "đàn"], ["Va-li-a trả lời chưa biết phi ngựa nhưng:", "rất thích và sẽ học được", "sẽ không học"], ["Từ chỉ hoạt động:", "quét", "sạch sẽ"], ["“Hằng mong ước” là:", "mong từ lâu", "không thích"], ["Ông giám đốc từ chối Va-li-a.", false], ["Va-li-a đã làm tốt việc được giao.", true]],
  baiTap: [["✍️", "Ước mơ của con", "Viết 4 đến 5 câu về ước mơ.", "Con ước mơ…", "Nếu thành sự thật…", "Để làm được, con sẽ…"], ["🧹", "Việc nhỏ hôm nay", "Chọn một việc nhà và làm thật cẩn thận."]],
  lat: [["rạp xiếc", "nơi biểu diễn"], ["chổi", "quét"], ["ngựa", "bạn diễn"], ["mơ ước", "diễn viên"], ["tiết mục", "phần biểu diễn"], ["kiên trì", "thành công"]],
  dieu: dieu("sự vật hay hoạt động?", ["Sự vật", "Hoạt động"], [["chổi", "Sự vật"], ["phi ngựa", "Hoạt động"], ["rạp xiếc", "Sự vật"], ["đánh đàn", "Hoạt động"], ["chuồng", "Sự vật"], ["làm quen", "Hoạt động"]]),
  thu: [["Va-li-a xem xiếc vào:", "mùa hè", "mùa đông"], ["Em thích tiết mục:", "Cô gái phi ngựa đánh đàn", "Hổ nhảy qua vòng"], ["Đồ ông giám đốc bảo cầm:", "cái chổi", "cây đàn"], ["Va-li-a lười biếng bỏ việc quét.", false], ["Lời đối thoại có dấu gạch ngang.", true], ["Bài học: muốn giỏi phải:", "kiên trì từ việc nhỏ", "làm ngay việc khó nhất"]]
});

B("2-15", {
  trang: 62, tacGia: "V.Ô-xê-ê-va, Thuý Toàn dịch",
  mucTieu: ["Đọc đúng lời châu chấu, giun đất, bác kiến.", "Hiểu ngày đẹp là ngày làm được việc tốt.", "Phân biệt r/d/gi, dấu hỏi/ngã."],
  hoi: ["Một ngày rất vui của con thế nào?", "Được đi chơi.", "Được điểm tốt.", "Giúp được mẹ."],
  doan: ["Đoán: các con vật tranh luận về:", "thế nào là một ngày đẹp", "ai chạy nhanh"],
  tomTat: [["🦗", "Châu chấu thích ngày nắng."], ["🪱", "Giun đất thích ngày mưa."], ["🐜", "Bác kiến hẹn mặt trời lặn mới trả lời."], ["🌇", "Kiến bảo ngày đẹp vì đã làm việc tốt."]],
  luyenDoc: ["châu chấu", "tanh tách", "huy hoàng", "ngẫm nghĩ", "thoải mái"],
  tuNgu: [["gò", "khoảng đất nổi cao", "⛰️"], ["tanh tách", "tiếng bật giòn, liên tiếp", "🎵"], ["huy hoàng", "rực rỡ, rất đẹp", "☀️"]],
  hieu: [["Theo châu chấu, ngày đẹp là ngày:", "nắng, không gợn mây", "mưa bụi"], ["Theo giun đất, ngày đẹp là ngày:", "mưa bụi, có vũng nước", "nắng gắt"], ["Chúng đi hỏi ai?", "bác kiến", "bác ong"], ["Vì sao kiến đợi mặt trời lặn mới trả lời?", "để xem cả ngày mình làm được gì", "vì kiến buồn ngủ"], ["Theo bác kiến, ngày đẹp là ngày:", "làm việc tốt rồi được nghỉ ngơi", "không phải làm gì"]],
  hanh: [["Làm chín thức ăn trong dầu mỡ:", "rán", "dán", "gián"], ["Làm hai vật dính nhau bằng hồ:", "dán", "rán"], ["Con bọ râu dài, màu nâu, sống chỗ ẩm:", "gián", "dán"]],
  tap: [["Điền: khu …ừng", "r", "d"], ["Điền: che …ợp", "r", "gi"], ["Điền: vóc …áng", "d", "r"], ["Viết đúng:", "nhảy nhót", "nhãy nhót"], ["Từ chỉ hoạt động:", "phơi", "xanh", "gò"], ["Mỗi người có thể thích một kiểu thời tiết khác nhau.", true], ["Bác kiến chưa làm gì cả ngày.", false]],
  baiTap: [["🗣️", "Kể lại truyện", "Kể theo 4 tranh: nắng – mưa – gặp kiến – câu trả lời.", "Châu chấu nói…", "Giun đất nói…", "Bác kiến bảo…"], ["💬", "Ngày đẹp của con", "Theo con, ngày thế nào là đẹp? Vì sao?", "Là ngày con…"]],
  lat: [["châu chấu", "thích nắng"], ["giun đất", "thích mưa"], ["bác kiến", "chăm làm"], ["tanh tách", "búng chân"], ["huy hoàng", "rực rỡ"], ["mặt trời lặn", "chiều tối"]],
  dieu: dieu("r, d hay gi?", ["r", "gi"], [["…ừng cây", "r"], ["…ũa đôi càng", "gi"], ["…ễ cây", "r"], ["…ấc ngủ", "gi"], ["…ổ cá", "r"], ["…ó thổi", "gi"]]),
  thu: [["Châu chấu có cái lưng màu:", "xanh", "đỏ"], ["Kiến đang tha:", "nhành thông", "hạt gạo"], ["Giun đất cố rúc đầu vào:", "lớp đất khô", "tổ chim"], ["Châu chấu và giun đồng ý ngay với nhau.", false], ["Kiến thấy vui vì đã làm việc tốt.", true], ["Truyện khuyên ta:", "làm việc tốt thì ngày nào cũng đẹp", "chỉ thích ngày nắng"]]
});

B("2-16", {
  trang: 66, tacGia: "Bùi Tuệ Minh",
  mucTieu: ["Đọc đúng giọng khi gọi điện.", "Biết nói chuyện điện thoại vừa đủ nghe.", "Phân biệt câu kể, câu hỏi."],
  hoi: ["Con hay gọi điện cho ai?", "Ông bà.", "Bố khi đi công tác.", "Bạn thân."],
  doan: ["Câu “A lô” thường nói khi:", "nghe điện thoại", "đi ngủ"],
  tomTat: [["📣", "An được phép gọi điện, Minh rất mong."], ["📞", "Lần đầu hai bạn gào to vì quá vui."], ["🤫", "Lần hai nói thì thào, phải nhắc lại mãi."], ["😅", "Hoá ra nói điện thoại cũng mệt."]],
  luyenDoc: ["hớn hở", "khoái chí", "tủm tỉm", "rón rén", "rúc rích"],
  tuNgu: [["khoái chí", "thích thú vì được như ý", "😆"], ["rón rén", "làm thật nhẹ, sợ gây tiếng động", "🤫"], ["cười rúc rích", "cùng cười khe khẽ", "🤭"]],
  hieu: [["Giờ ra chơi, Minh vui vì:", "An sẽ gọi điện cho mình", "được nghỉ học"], ["Lần đầu, hai bạn nói thế nào?", "gào to trong máy", "thì thầm"], ["Vì sao bố bảo cả thế giới nghe thấy?", "vì hai bạn nói quá to", "vì mở loa đài"], ["Lần hai khác lần một:", "nói rất nhỏ", "nói còn to hơn"], ["Nói điện thoại nên:", "vừa đủ nghe, rõ ràng, lễ phép", "thật to"]],
  hanh: [["“Cậu đang làm gì?” là:", "câu hỏi", "câu kể"], ["“Tớ đang đọc sách.” là:", "câu kể", "câu hỏi"], ["Từ chỉ giao tiếp:", "chào hỏi", "bàn ghế"]],
  tap: [["Câu hỏi kết thúc bằng:", "dấu chấm hỏi", "dấu chấm"], ["Câu kể thường kết thúc bằng:", "dấu chấm", "dấu chấm than"], ["Thư điện tử được gửi qua:", "máy tính, điện thoại", "bưu tá đi xe"], ["Nhận điện thoại, nên nói trước:", "A lô, con nghe ạ", "Ai đấy, nói đi"], ["Từ chỉ đặc điểm:", "hớn hở", "gọi", "máy"], ["Minh xin phép bố mẹ rồi mới nghe điện thoại.", true], ["Nói càng to qua điện thoại càng tốt.", false]],
  baiTap: [["📞", "Gọi điện cho ông bà", "Đóng vai gọi điện: chào, hỏi thăm, kể một chuyện, chào tạm biệt.", "A lô, con chào…", "… có khoẻ không ạ?"], ["✉️", "Viết thư điện tử", "Viết 3 đến 4 câu gửi một người bạn (nhờ bố mẹ giúp).", "Chào bạn…"]],
  lat: [["A lô", "mở đầu cuộc gọi"], ["tủm tỉm", "cười nhẹ"], ["thì thào", "nói rất nhỏ"], ["hớn hở", "vui ra mặt"], ["câu hỏi", "dấu ?"], ["câu kể", "dấu chấm"]],
  dieu: dieu("câu kể hay câu hỏi?", ["Câu kể", "Câu hỏi"], [["Tớ đây.", "Câu kể"], ["Minh hả?", "Câu hỏi"], ["An cười to.", "Câu kể"], ["Cậu làm gì đấy?", "Câu hỏi"], ["Bố gật gù.", "Câu kể"], ["Ai gọi thế?", "Câu hỏi"]]),
  thu: [["Hai bạn trong truyện:", "Minh và An", "Nam và Hoa"], ["Điện thoại reo, Minh thấy như:", "trái tim đang hát", "trời sắp mưa"], ["Lần hai, An thì thào vì:", "bố bảo nói cho cả thành phố nghe thấy", "An bị đau họng"], ["Mẹ không cho Minh nghe điện thoại.", false], ["Truyện kể theo lời bạn Minh.", true], ["Gọi điện xong nên:", "chào rồi mới tắt máy", "tắt ngay không nói"]]
});
})();
