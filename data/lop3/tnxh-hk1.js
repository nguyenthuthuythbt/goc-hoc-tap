// Tự nhiên và Xã hội 3 – học kì 1, bài 1–11 và 14–17 (bài 12, 13 ở mon-nhe*.js). Câu hỏi tự soạn theo SGK.
(function () {
const B = window.MON_BAI, N = window.MON_NHOM;

B("tnxh-1", {
  mucTieu: ["Biết họ nội, họ ngoại gồm những ai.", "Xưng hô đúng với người trong họ.", "Kể được ngày kỉ niệm của gia đình theo thời gian."],
  hoi: ["Con yêu quý người họ hàng nào nhất? Con đã làm gì cho người đó vui?", "Con chúc Tết bác.", "Con gọi điện hỏi thăm bà.", "Con tự làm thiệp tặng chị."],
  doan: ["Ông bà nội là bố mẹ của ai?", "bố", "mẹ", "chú"],
  manh: [
    ["👨‍👩‍👧", "Họ nội và họ ngoại", ["Họ nội: ông bà nội, anh chị em ruột của bố và con của họ.", "Họ ngoại: ông bà ngoại, anh chị em ruột của mẹ và con của họ."], ["Em gái của mẹ thuộc họ nào?", "Họ ngoại", "Họ nội"]],
    ["🗣️", "Cách xưng hô", ["Anh trai của bố là bác trai, vợ bác là bác gái.", "Em gái của mẹ là dì.", "Mỗi vùng miền có cách xưng hô khác nhau."], ["Con gọi anh trai của bố là gì?", "Bác", "Cậu", "Dì"]],
    ["📅", "Ngày kỉ niệm", ["Gia đình có những ngày đáng nhớ: đám cưới bố mẹ, ngày sinh, ngày đi học lớp 1…", "Đường thời gian xếp sự kiện từ trước đến sau."], ["Trên đường thời gian, năm 2014 đứng … năm 2018.", "trước", "sau"]]
  ],
  tap: [N("Xếp người thân vào đúng họ.", ["Họ nội", "Họ ngoại"], ["Bác trai (anh của bố)", "Cô", "Chú"], ["Dì", "Cậu", "Bà ngoại"]), ["Em trai của bố gọi là gì?", "Chú", "Cậu", "Bác"], ["Em trai của mẹ gọi là gì?", "Cậu", "Chú", "Dượng"], ["Em gái của bố gọi là gì?", "Cô", "Dì", "Mợ"], ["Con của bác, cô, dì là gì của con?", "anh chị em họ", "cháu", "cô chú"], { k: "noi", q: "Nối mỗi người với cách gọi.", cap: [["mẹ của mẹ", "bà ngoại"], ["bố của bố", "ông nội"], ["em gái của mẹ", "dì"], ["anh trai của bố", "bác"]] }, { k: "xep", q: "Sắp xếp các sự kiện của nhà bạn Minh theo thời gian.", cot: true, manh: ["Đám cưới bố mẹ (2009)", "Minh được sinh ra (2014)", "Mẹ sinh em bé (2018)", "Minh vào lớp 1 (2020)"] }, ["Khi họ hàng đến chơi, con nên chào hỏi lễ phép.", true]],
  lat: [["dì", "em gái của mẹ"], ["cô", "em gái của bố"], ["cậu", "em trai của mẹ"], ["chú", "em trai của bố"], ["ông nội", "bố của bố"], ["bà ngoại", "mẹ của mẹ"]],
  dieu: { ten: "Thả diều: họ nội hay họ ngoại?", chon: ["Họ nội", "Họ ngoại"], cau: [["Chú ruột", "Họ nội"], ["Cậu ruột", "Họ ngoại"], ["Cô ruột", "Họ nội"], ["Dì ruột", "Họ ngoại"], ["Ông nội", "Họ nội"], ["Bà ngoại", "Họ ngoại"]] },
  thu: [["Họ ngoại là họ hàng bên:", "mẹ", "bố", "hàng xóm"], ["Vợ của bác trai gọi là:", "bác gái", "dì", "cô"], ["Anh chị em ruột của bố thuộc họ:", "nội", "ngoại"], ["Ngày nào là sự kiện của gia đình?", "Ngày mẹ sinh em bé", "Ngày trời mưa", "Ngày chợ đông"], ["Qua thời gian, người trong nhà càng gắn bó.", true], ["Cả nước chỉ có một cách xưng hô.", false]]
});

B("tnxh-2", {
  mucTieu: ["Nêu được nguyên nhân gây cháy nhà và thiệt hại.", "Biết việc nên làm để phòng cháy.", "Biết xử lí khi có cháy, nhớ số 114."],
  hoi: ["Con đã thấy cháy bao giờ chưa? Ở đâu?", "Con thấy trên ti vi.", "Con thấy khói ở bếp.", "Con nghe còi xe cứu hoả."],
  doan: ["Số điện thoại gọi cứu hoả là:", "114", "113", "115"],
  manh: [
    ["🔥", "Vì sao cháy nhà?", ["Đun bếp, đốt rơm rác gần vật dễ cháy.", "Chập điện, cắm nhiều đồ vào một ổ.", "Vừa sạc điện thoại vừa dùng trên giường.", "Để xăng, ga gần lửa; nghịch lửa."], ["Để can xăng ở đâu là nguy hiểm?", "Gần bếp lửa", "Xa bếp, nơi an toàn"]],
    ["🛡️", "Phòng cháy", ["Không để đồ dễ cháy gần bếp.", "Nấu xong nhớ tắt bếp.", "Không dùng thì ngắt điện."], ["Nấu ăn xong cần:", "tắt bếp", "để lửa nhỏ rồi đi chơi"]],
    ["🚒", "Khi có cháy", ["Kêu to “Cháy! Cháy!”, báo người lớn, gọi 114.", "Thoát bằng cầu thang bộ, không dùng thang máy.", "Cúi thấp người, lấy khăn ướt che mũi miệng."], ["Nhà cao tầng bị cháy, thoát bằng:", "cầu thang bộ", "thang máy"]]
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Nên làm", "Không nên làm"], ["Tắt bếp khi nấu xong", "Ngắt điện khi không dùng", "Báo người lớn khi có mùi ga"], ["Nghịch diêm", "Đốt rơm cạnh đống rạ", "Sạc điện thoại trên gối"]), ["Ngửi thấy mùi ga trong bếp, con nên:", "không bật lửa, không bật điện, báo người lớn ngay", "bật bếp xem sao", "bật quạt điện thật mạnh"], ["Khi có nhiều khói, con nên:", "cúi thấp, che mũi miệng bằng khăn ướt", "đứng thẳng và hít sâu", "trốn vào tủ"], ["Bình xịt côn trùng để cạnh bếp là:", "nguy hiểm", "an toàn"], ["Cháy nhà gây thiệt hại gì?", "người bị thương, mất nhà và đồ đạc", "nhà mát hơn", "không thiệt hại gì"], { k: "xep", q: "Sắp xếp việc làm khi thấy bếp bị cháy.", cot: true, manh: ["Kêu to “Cháy!” để mọi người biết.", "Chạy ra chỗ an toàn.", "Gọi 114 hoặc nhờ người lớn gọi."] }, ["Trẻ em nên tự dập đám cháy lớn.", false]],
  lat: [["114", "cứu hoả"], ["115", "cấp cứu"], ["113", "công an"], ["mùi ga", "không bật lửa"], ["khói", "cúi thấp người"], ["cháy", "dùng thang bộ"]],
  dieu: { ten: "Thả diều: an toàn hay nguy hiểm?", chon: ["An toàn", "Nguy hiểm"], cau: [["Đốt rác sát đống rơm", "Nguy hiểm"], ["Tắt bếp trước khi ra khỏi nhà", "An toàn"], ["Cắm nhiều đồ điện vào một ổ", "Nguy hiểm"], ["Để xăng cạnh bếp", "Nguy hiểm"], ["Rút phích bàn là khi dùng xong", "An toàn"], ["Nghịch bật lửa", "Nguy hiểm"]] },
  thu: [["Nguyên nhân có thể gây cháy:", "chập điện", "tưới cây", "rửa bát"], ["Gọi cứu hoả số:", "114", "111", "115"], ["Khi cháy, con KHÔNG được:", "đi thang máy", "kêu cứu", "cúi thấp người"], ["Đứng ở ban công vẫy khăn là cách báo người cứu.", true], ["Vừa sạc vừa chơi điện thoại trên giường là an toàn.", false], ["Đồ nào dễ cháy?", "giấy, xăng, củi khô", "đá, gạch, sắt"]]
});

B("tnxh-3", {
  mucTieu: ["Kể được việc giữ vệ sinh xung quanh nhà.", "Hiểu ích lợi của môi trường sạch.", "Biết nhắc nhở mọi người không vứt rác bừa bãi."],
  hoi: ["Hằng ngày nhà con làm gì để giữ sạch quanh nhà?", "Quét sân.", "Đổ rác đúng chỗ.", "Khơi cống rãnh."],
  doan: ["Muỗi hay đẻ trứng ở đâu?", "nơi có nước đọng", "nơi khô ráo", "trên bàn học"],
  manh: [
    ["🧹", "Việc nên làm", ["Quét dọn sân, ngõ.", "Bỏ rác đúng nơi quy định.", "Úp chum vại không dùng, không để nước đọng.", "Khơi thông cống rãnh, dọn chuồng gia súc."], ["Úp chum, vại không dùng để:", "muỗi không có chỗ đẻ trứng", "cho đẹp"]],
    ["🚫", "Việc không nên làm", ["Vứt rác, xác con vật bừa bãi.", "Để nước thải chảy ra đường.", "Để chó mèo phóng uế nơi công cộng."], ["Vứt rác xuống cống là việc:", "không nên", "nên"]],
    ["💚", "Vì sao phải giữ sạch?", ["Môi trường sạch đẹp.", "Bảo vệ sức khoẻ.", "Góp phần phòng dịch bệnh."], ["Giữ vệ sinh giúp:", "phòng tránh dịch bệnh", "có thêm muỗi"]]
  ],
  tap: [N("Xếp việc làm vào đúng nhóm.", ["Nên làm", "Không nên làm"], ["Quét sân", "Khơi cống", "Dọn chuồng trâu bò"], ["Vứt rác bừa bãi", "Đổ nước thải ra ngõ", "Để rác ngập cống"]), ["Thấy bạn vứt vỏ hộp ra đường, con nên:", "nhẹ nhàng nhắc bạn bỏ vào thùng rác", "mặc kệ", "vứt theo bạn"], ["Nước đọng lâu ngày dễ sinh:", "muỗi", "cá heo", "chim"], ["Người dắt chó đi dạo cần:", "dọn chất thải của chó", "để nguyên trên đường"], ["Rửa xe để bùn đất tràn ra ngõ là:", "làm bẩn đường chung", "giữ vệ sinh"], ["Muỗi có thể truyền bệnh:", "sốt xuất huyết", "cận thị", "sâu răng"], ["Giữ vệ sinh chỉ là việc của người lớn.", false], ["Trẻ em có thể quét dọn cùng ông bà.", true]],
  lat: [["rác", "bỏ vào thùng"], ["cống", "khơi thông"], ["chum vại", "úp xuống"], ["sân", "quét sạch"], ["muỗi", "truyền bệnh"], ["chuồng trại", "dọn thường xuyên"]],
  dieu: { ten: "Thả diều: nên hay không nên?", chon: ["Nên", "Không nên"], cau: [["Bỏ rác đúng chỗ", "Nên"], ["Vứt xác chuột ra đường", "Không nên"], ["Phát quang bụi rậm", "Nên"], ["Để vỏ lon đọng nước", "Không nên"], ["Đậy kín thùng rác", "Nên"], ["Đổ rác xuống ao", "Không nên"]] },
  thu: [["Việc giữ vệ sinh quanh nhà:", "quét dọn, khơi cống", "vứt rác ra ngõ", "để cỏ rậm rạp"], ["Muỗi đẻ trứng ở:", "vật đọng nước", "cát khô", "tường nhà"], ["Môi trường sạch giúp ta:", "khoẻ mạnh", "dễ ốm", "khó chịu"], ["Rác nên bỏ ở:", "nơi quy định", "gốc cây", "dưới cống"], ["Đồng tình với người vứt rác bừa bãi.", false], ["Cả nhà cùng dọn vệ sinh là việc tốt.", true]]
});

B("tnxh-4", {
  mucTieu: ["Ôn họ hàng và ngày kỉ niệm.", "Ôn cách phòng cháy và giữ vệ sinh quanh nhà.", "Biết ứng xử trong tình huống ở nhà."],
  hoi: ["Chủ đề Gia đình, con nhớ nhất điều gì?", "Cách xưng hô trong họ.", "Số 114.", "Việc giữ sạch quanh nhà."],
  doan: ["Mẹ rủ sang thăm dì ốm, con nên:", "vui vẻ đi cùng mẹ", "nói “Con không đi đâu”", "khóc"],
  manh: [
    ["🌳", "Họ hàng", ["Họ nội bên bố, họ ngoại bên mẹ.", "Gặp họ hàng chào hỏi đúng vai, quan tâm thăm hỏi."], ["Dì thuộc họ:", "ngoại", "nội"]],
    ["🔥", "Phòng cháy", ["Tắt bếp, ngắt điện, không nghịch lửa.", "Có cháy: kêu cứu, gọi 114, thoát ra."], ["Thấy bạn nghịch lửa cạnh quần áo phơi, con:", "ngăn lại và báo người lớn", "đứng xem"]],
    ["🧹", "Giữ vệ sinh", ["Quét dọn, đổ rác đúng chỗ, không để nước đọng."], ["Quét sân là việc:", "giữ vệ sinh", "gây ô nhiễm"]]
  ],
  tap: [N("Xếp vào đúng chủ đề.", ["Phòng cháy", "Giữ vệ sinh"], ["Tắt bếp", "Ngắt nguồn điện", "Không nghịch diêm"], ["Quét sân", "Khơi cống", "Bỏ rác vào thùng"]), ["Anh của bố gọi là:", "bác", "cậu", "dượng"], ["Số cứu hoả:", "114", "113", "118"], ["Họ ngoại gồm:", "cậu, dì, ông bà ngoại", "chú, cô, ông bà nội"], ["Con làm gì để bày tỏ tình cảm với họ hàng?", "thăm hỏi, chúc mừng, giúp đỡ", "không bao giờ gặp"], ["Để nước đọng quanh nhà sinh ra muỗi.", true], ["Gia đình không thay đổi gì theo thời gian.", false]],
  lat: [["họ nội", "chú, cô"], ["họ ngoại", "cậu, dì"], ["114", "cứu hoả"], ["đường thời gian", "xếp sự kiện"], ["quét dọn", "nhà sạch"], ["ngắt điện", "phòng cháy"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["Cậu là em trai của mẹ", "Đúng"], ["Cô thuộc họ ngoại", "Sai"], ["Cháy thì gọi 114", "Đúng"], ["Khi cháy nên đi thang máy", "Sai"], ["Úp chum để phòng muỗi", "Đúng"], ["Vứt rác ra ngõ cũng được", "Sai"]] },
  thu: [["Người nào thuộc họ nội?", "chú", "cậu", "dì"], ["Việc phòng cháy:", "tắt bếp khi nấu xong", "để đèn dầu cạnh màn"], ["Giữ sạch quanh nhà để:", "bảo vệ sức khoẻ", "tốn thời gian"], ["Chị của mẹ thuộc họ ngoại.", true], ["Khói nhiều thì nên đứng thẳng người.", false], ["Sự kiện nào đáng nhớ của gia đình?", "đám cưới bố mẹ", "giờ đi ngủ"]]
});

B("tnxh-5", {
  mucTieu: ["Kể được hoạt động kết nối với cộng đồng của trường.", "Nêu ý nghĩa của từng hoạt động.", "Tích cực, vui vẻ tham gia."],
  hoi: ["Trường con đã tổ chức hoạt động nào với mọi người bên ngoài?", "Quyên góp sách vở.", "Trồng cây.", "Tuyên truyền an toàn giao thông."],
  doan: ["Ủng hộ các bạn vùng lũ là để:", "chia sẻ khó khăn", "được điểm cao", "đi chơi"],
  manh: [
    ["📦", "Ủng hộ, quyên góp", ["Góp sách vở, quần áo, đồ dùng cho bạn vùng khó khăn, lũ lụt."], ["Góp sách cho bạn vùng lũ là:", "lan toả yêu thương", "bỏ đồ đi"]],
    ["♻️", "Đổi rác lấy cây, lấy quà", ["Thu gom rác tái chế đổi cây xanh, đồ dùng.", "Góp phần bảo vệ môi trường."], ["Đổi rác lấy cây giúp:", "bảo vệ môi trường", "làm bẩn trường"]],
    ["🚦", "Tuyên truyền an toàn giao thông", ["Tìm hiểu biển báo, đội mũ bảo hiểm.", "Kể lại cho em nhỏ, người thân."], ["Hoạt động này giúp ta:", "hiểu thêm về an toàn giao thông", "biết nấu ăn"]]
  ],
  tap: [{ k: "noi", q: "Nối việc làm với ý nghĩa.", cap: [["Tuyên truyền an toàn giao thông", "nâng cao hiểu biết khi đi đường"], ["Ủng hộ đồng bào lũ lụt", "chia sẻ khó khăn"], ["Đổi rác lấy cây", "bảo vệ môi trường"]] }, ["Hoạt động nào kết nối với cộng đồng?", "Trồng cây ở địa phương", "Ngủ trưa", "Chơi điện tử một mình"], ["Khi tham gia, con nên:", "tích cực, đúng sức mình", "đứng nhìn", "đùa nghịch"], ["Quyên góp đồ nên chọn đồ:", "sạch, còn dùng được", "rách hỏng, bẩn"], ["Ở trường em chỉ có việc học, không có hoạt động khác.", false], ["Các hoạt động này giúp em trải nghiệm thực tế.", true]],
  lat: [["ủng hộ", "bạn vùng lũ"], ["đổi rác", "lấy cây xanh"], ["mũ bảo hiểm", "an toàn giao thông"], ["vẽ tường", "làm đẹp xóm"], ["trồng cây", "thêm bóng mát"], ["chia sẻ", "yêu thương"]],
  dieu: { ten: "Thả diều: hoạt động cộng đồng?", chon: ["Phải", "Không phải"], cau: [["Quyên góp sách cũ", "Phải"], ["Ngủ ở nhà", "Không phải"], ["Trồng cây xanh", "Phải"], ["Xem phim một mình", "Không phải"], ["Vệ sinh đường làng", "Phải"], ["Ăn sáng", "Không phải"]] },
  thu: [["Ủng hộ bạn khó khăn thể hiện:", "tình yêu thương", "sự lười biếng"], ["Việc góp phần làm Trái Đất xanh:", "trồng cây", "bẻ cành", "xả rác"], ["Tham gia tuyên truyền giao thông, em nên:", "lắng nghe và giải thích cho bạn", "nói chuyện riêng"], ["Đổi rác lấy quà là khuyến khích thu gom rác.", true], ["Chỉ người lớn mới được tham gia hoạt động cộng đồng.", false], ["Sau hoạt động, em nên:", "chia sẻ cảm nghĩ", "giấu kín"]]
});

B("tnxh-6", {
  mucTieu: ["Biết cách tìm hiểu truyền thống nhà trường.", "Giới thiệu được trường của em.", "Tự hào và góp sức giữ gìn truyền thống."],
  hoi: ["Con biết gì về trường mình?", "Trường có từ năm nào.", "Trường có bạn thi vẽ đạt giải.", "Trường hay múa hát."],
  doan: ["Muốn biết trường thành lập năm nào, con hỏi:", "thầy cô", "con mèo", "cái bảng"],
  manh: [
    ["📋", "Thu thập thông tin", ["Quan sát tranh ảnh, hiện vật ở phòng truyền thống.", "Đặt câu hỏi với thầy cô.", "Ghi vào phiếu."], ["Khi tìm hiểu, em ghi thông tin vào:", "phiếu thu thập", "mặt bàn"]],
    ["🏆", "Truyền thống của trường", ["Năm thành lập.", "Thành tích dạy và học, văn nghệ, thể thao.", "Những tấm gương tiêu biểu."], ["Cờ thi đua, bằng khen cho biết:", "thành tích của trường", "giá sách vở"]],
    ["🌱", "Giữ gìn, phát huy", ["Chăm học, rèn luyện.", "Giữ trường sạch đẹp.", "Kính trọng thầy cô."], ["Việc phát huy truyền thống:", "chăm học", "vẽ bậy lên tường"]]
  ],
  tap: [["Khi thu thập thông tin, em cần:", "quan sát, hỏi và ghi chép", "đoán bừa"], ["Thông tin nào thuộc truyền thống nhà trường?", "Thành tích dạy và học", "Giá rau ở chợ", "Thời tiết hôm nay"], ["Hỏi thầy cô, em nên:", "lễ phép, nói rõ câu hỏi", "nói trống không"], N("Xếp việc làm.", ["Nên làm", "Không nên làm"], ["Chăm chỉ học tập", "Giữ gìn bàn ghế", "Tham gia văn nghệ"], ["Khắc tên lên bàn", "Xả rác ở sân", "Nói xấu trường"]), ["Mỗi trường có truyền thống ở những mặt khác nhau.", true], ["Truyền thống được truyền từ lớp này sang lớp khác.", true], ["Học sinh không góp được gì cho truyền thống.", false]],
  lat: [["phòng truyền thống", "lưu ảnh, hiện vật"], ["bằng khen", "ghi nhận thành tích"], ["hiệu trưởng", "đứng đầu trường"], ["tấm gương", "bạn tiêu biểu"], ["phiếu", "ghi thông tin"], ["tự hào", "yêu trường"]],
  dieu: { ten: "Thả diều: phát huy truyền thống?", chon: ["Đúng", "Sai"], cau: [["Học tập chăm chỉ", "Đúng"], ["Bẻ cây trong sân", "Sai"], ["Thi vẽ, múa hát", "Đúng"], ["Vẽ bẩn lên tường", "Sai"], ["Giúp bạn cùng tiến", "Đúng"], ["Trốn học", "Sai"]] },
  thu: [["Giới thiệu trường em nên có:", "tên trường, năm thành lập, thành tích", "món ăn em thích"], ["Nơi trưng bày ảnh, cờ, bằng khen:", "phòng truyền thống", "nhà xe"], ["Em cảm thấy thế nào về truyền thống tốt đẹp?", "tự hào", "xấu hổ"], ["Chỉ thầy cô mới có thành tích.", false], ["Giữ trường sạch đẹp là góp phần phát huy truyền thống.", true], ["Trước khi chia sẻ, nhóm nên:", "kiểm tra đủ thông tin chưa", "xé phiếu"]]
});

B("tnxh-7", {
  mucTieu: ["Phát hiện chỗ không an toàn, mất vệ sinh ở trường.", "Biết khảo sát và đề xuất cách khắc phục.", "Tham gia giữ trường an toàn, sạch."],
  hoi: ["Ở trường, chỗ nào con thấy dễ ngã hoặc bẩn?", "Sàn nhà vệ sinh ướt.", "Cầu thang đông.", "Cành cây khô."],
  doan: ["Sàn ướt dễ làm ta:", "trơn trượt, ngã", "chạy nhanh hơn", "ấm chân"],
  manh: [
    ["⚠️", "Chỗ dễ mất an toàn", ["Kính vỡ, bàn ghế lung lay.", "Cành cây khô dễ gãy khi mưa bão.", "Sàn ướt, lan can thấp."], ["Cửa sổ có kính vỡ thì:", "báo thầy cô để thay", "lấy tay nhặt chơi"]],
    ["📝", "Khảo sát", ["Chia nhóm: phòng học, sân chơi, khu vệ sinh.", "Ghi hiện trạng và đề xuất vào phiếu.", "Khi khảo sát không chạy nhảy, leo trèo."], ["Khi khảo sát, em không được:", "leo trèo", "quan sát", "ghi chép"]],
    ["🧽", "Giữ vệ sinh", ["Bỏ rác đúng chỗ, đi vệ sinh đúng cách, khoá vòi nước.", "Cùng làm vệ sinh trường lớp."], ["Dùng xong vòi nước cần:", "khoá lại", "để chảy"]]
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Mất an toàn", "Mất vệ sinh"], ["Bàn gãy chân", "Kính vỡ", "Cành cây khô sắp gãy"], ["Rác đầy sân", "Bồn cầu không xả", "Vỏ sữa dưới gầm bàn"]), ["Thấy chân bàn lung lay, em:", "báo thầy cô để sửa", "rung cho gãy hẳn"], ["Đá bóng ở hành lang lớp học là:", "không an toàn", "an toàn"], ["Đi cầu thang, em nên:", "đi chậm, bám tay vịn, đi bên phải", "chạy xô đẩy"], ["Trường được coi là:", "ngôi nhà thứ hai", "nơi để xả rác"], ["Phiếu khảo sát giúp đề xuất việc cần sửa.", true], ["Giữ vệ sinh trường chỉ là việc của bác lao công.", false]],
  lat: [["kính vỡ", "thay kính"], ["bàn lung lay", "sửa bàn"], ["cành khô", "cắt tỉa"], ["sàn ướt", "lau khô"], ["rác", "gom vào thùng"], ["vòi nước", "khoá lại"]],
  dieu: { ten: "Thả diều: an toàn hay không?", chon: ["An toàn", "Không an toàn"], cau: [["Trèo lên lan can", "Không an toàn"], ["Đi chậm trên cầu thang", "An toàn"], ["Đu trên cầu môn", "Không an toàn"], ["Xếp hàng ra về", "An toàn"], ["Chạy trên sàn ướt", "Không an toàn"], ["Cất gọn dụng cụ thể thao", "An toàn"]] },
  thu: [["Việc giữ an toàn ở trường:", "không xô đẩy nhau", "leo cây", "đu cửa"], ["Sàn nhà vệ sinh ướt thì:", "dễ trơn trượt", "rất an toàn"], ["Giữ vệ sinh trường học để:", "bảo vệ sức khoẻ, học tập tốt", "tốn công"], ["Gặp chỗ nguy hiểm nên báo thầy cô.", true], ["Khảo sát xong không cần ghi chép.", false], ["Cành cây khô nguy hiểm nhất khi:", "mưa bão", "trời mát"]]
});

B("tnxh-8", {
  mucTieu: ["Ôn hoạt động kết nối cộng đồng và truyền thống trường.", "Ôn cách giữ an toàn, vệ sinh ở trường.", "Ứng xử đúng trong tình huống ở trường."],
  hoi: ["Chủ đề Trường học, con thích hoạt động nào nhất?", "Trồng cây.", "Tìm hiểu truyền thống.", "Khảo sát an toàn."],
  doan: ["Thấy các bạn đá bóng trước cửa lớp, con:", "khuyên bạn ra sân chơi", "đá cùng", "cổ vũ"],
  manh: [
    ["🤝", "Kết nối cộng đồng", ["Quyên góp, trồng cây, tuyên truyền giao thông."], ["Trồng cây là hoạt động:", "vì cộng đồng", "chỉ để chơi"]],
    ["🏫", "Truyền thống", ["Năm thành lập, thành tích, tấm gương.", "Em chăm ngoan để giữ truyền thống."], ["Kể truyền thống trường gồm:", "thành tích và tấm gương", "giá bút"]],
    ["🦺", "An toàn, vệ sinh", ["Không đá bóng ở hành lang, không nghịch nước, không xả rác."], ["Vòi nước đang chảy tràn, em:", "khoá lại", "té nước đùa"]]
  ],
  tap: [N("Xếp việc làm.", ["Nên làm", "Không nên làm"], ["Khoá vòi nước", "Bỏ giấy vào sọt", "Góp sách tặng bạn"], ["Đá bóng cạnh cửa kính", "Ném giấy trong nhà vệ sinh", "Chạy trên sàn ướt"]), ["Đá bóng ở hành lang có thể:", "làm vỡ kính, va vào người", "giúp lớp sạch"], ["Trường quyên góp quần áo để:", "chia sẻ khó khăn", "bán lấy lãi"], ["Muốn biết truyền thống trường, em:", "xem phòng truyền thống, hỏi thầy cô", "đoán"], ["Hoạt động kết nối giúp em giao lưu với nhiều người.", true], ["Vệ sinh trường học không liên quan đến sức khoẻ.", false]],
  lat: [["trồng cây", "xanh môi trường"], ["quyên góp", "giúp bạn"], ["phòng truyền thống", "lưu thành tích"], ["khảo sát", "tìm chỗ nguy hiểm"], ["vòi nước", "tiết kiệm"], ["sọt rác", "giữ sạch"]],
  dieu: { ten: "Thả diều: nên hay không?", chon: ["Nên", "Không nên"], cau: [["Tham gia đổi rác lấy cây", "Nên"], ["Đùa nghịch trong nhà vệ sinh", "Không nên"], ["Nhặt rác ở sân", "Nên"], ["Vẽ lên tường lớp", "Không nên"], ["Giới thiệu trường với bố mẹ", "Nên"], ["Xô bạn ở cầu thang", "Không nên"]] },
  thu: [["Hoạt động kết nối cộng đồng:", "ủng hộ vùng lũ", "ngủ gật"], ["Truyền thống trường cần được:", "giữ gìn, phát huy", "quên đi"], ["Chơi bóng đúng chỗ là:", "ở sân", "ở cầu thang"], ["Thấy rác em nhặt bỏ vào thùng.", true], ["Kính vỡ thì cứ để đó.", false], ["Trường học an toàn giúp em:", "yên tâm học tập", "dễ bị ngã"]]
});

B("tnxh-9", {
  mucTieu: ["Kể được hoạt động sản xuất nông nghiệp và sản phẩm.", "Nêu ích lợi của sản xuất nông nghiệp.", "Biết tiêu dùng tiết kiệm, bảo vệ môi trường."],
  hoi: ["Nhà con thường dùng những lương thực, thực phẩm nào?", "Gạo.", "Rau, trứng.", "Cá, thịt, hoa quả."],
  doan: ["Gạo được làm ra từ cây:", "lúa", "tre", "cao su"],
  manh: [
    ["🌾", "Các hoạt động", ["Trồng trọt; chăn nuôi.", "Trồng, bảo vệ, khai thác rừng.", "Nuôi và đánh bắt thuỷ sản, hải sản."], ["Nuôi lợn là hoạt động:", "chăn nuôi", "trồng trọt"]],
    ["🍚", "Ích lợi", ["Cho lương thực, thực phẩm.", "Cung cấp nguyên liệu cho ngành khác.", "Mang lại tiền (bán, xuất khẩu)."], ["Việt Nam là nước xuất khẩu nhiều:", "gạo", "tuyết"]],
    ["♻️", "Tiêu dùng tiết kiệm", ["Không lãng phí thức ăn.", "Rau lá già, vỏ quả có thể ủ làm phân.", "Nông nghiệp sạch: giảm thuốc trừ sâu, phân hoá học."], ["Đi ăn tiệc, em nên:", "lấy vừa đủ ăn", "lấy thật nhiều rồi bỏ"]]
  ],
  tap: [N("Xếp hoạt động vào đúng nhóm.", ["Trồng trọt", "Chăn nuôi", "Thuỷ sản"], ["Cấy lúa", "Trồng thanh long", "Trồng hoa"], ["Nuôi gà lấy trứng", "Nuôi lợn"], ["Đánh cá biển", "Nuôi cá lồng"]), { k: "noi", q: "Nối hoạt động với sản phẩm.", cap: [["trồng lúa", "gạo"], ["nuôi bò sữa", "sữa"], ["trồng rừng", "gỗ"], ["nuôi tôm", "tôm"]] }, ["Sản phẩm nào KHÔNG phải của nông nghiệp?", "xe máy", "trứng", "chuối"], ["Cói trồng ngoài đồng dùng để:", "dệt chiếu", "làm kính"], ["Giữ lại lá rau già để ủ phân giúp:", "giảm rác thải", "tăng rác thải"], ["Nông nghiệp sạch tốt cho sức khoẻ.", true], ["Lãng phí thức ăn không sao cả.", false]],
  lat: [["cấy lúa", "trồng trọt"], ["nuôi vịt", "chăn nuôi"], ["đánh cá", "hải sản"], ["trồng rừng", "lâm nghiệp"], ["gạo", "lương thực"], ["lá rau già", "ủ phân"]],
  dieu: { ten: "Thả diều: có phải nông nghiệp?", chon: ["Phải", "Không phải"], cau: [["Trồng rau", "Phải"], ["Lắp ráp ô tô", "Không phải"], ["Nuôi cá", "Phải"], ["Khai thác dầu", "Không phải"], ["Trồng rừng", "Phải"], ["Luyện thép", "Không phải"]] },
  thu: [["Hoạt động nông nghiệp:", "chăn nuôi", "may quần áo ở nhà máy"], ["Sản xuất nông nghiệp cung cấp:", "lương thực, thực phẩm", "xăng dầu"], ["Tiết kiệm thức ăn giúp:", "tiết kiệm tiền, bảo vệ môi trường", "tốn thêm tiền"], ["Đánh bắt cá thuộc nông nghiệp (thuỷ sản).", true], ["Dùng thật nhiều thuốc trừ sâu là nông nghiệp sạch.", false], ["Bưởi ngon nổi tiếng của một vùng gọi là:", "đặc sản", "phế thải"]]
});

B("tnxh-10", {
  mucTieu: ["Phân biệt sản xuất thủ công và công nghiệp.", "Nêu sản phẩm và ích lợi.", "Biết dùng tiết kiệm đồ dùng."],
  hoi: ["Trong nhà con, đồ nào làm bằng tay, đồ nào làm bằng máy?", "Nón lá làm bằng tay.", "Xe máy làm ở nhà máy.", "Rổ tre đan bằng tay."],
  doan: ["Đồ nào thường làm bằng tay?", "nón lá", "xe máy", "ti vi"],
  manh: [
    ["🏺", "Thủ công", ["Làm chủ yếu bằng tay, công cụ đơn giản, nguyên liệu từ thiên nhiên.", "Gốm Bát Tràng, lụa Vạn Phúc, mây tre đan, vải thổ cẩm, tranh dân gian."], ["Gốm Bát Tràng là sản phẩm:", "thủ công", "nông nghiệp"]],
    ["🏭", "Công nghiệp", ["Khai thác tài nguyên (dầu khí).", "Chế tạo, sửa chữa máy móc.", "Chế biến thực phẩm, may mặc, luyện thép."], ["Cá hộp làm ra ở:", "nhà máy", "ruộng lúa"]],
    ["♻️", "Dùng tiết kiệm", ["Không mua đồ đã có.", "Không xé vở còn mới.", "Hạn chế túi ni-lông."], ["Nhà đã có lợn đất, em:", "không cần mua thêm", "đòi mua bằng được"]]
  ],
  tap: [N("Xếp sản phẩm.", ["Thủ công", "Công nghiệp"], ["Nón lá", "Rổ tre", "Tranh dân gian"], ["Thép", "Cá hộp", "Dầu thô"]), ["Lụa nổi tiếng của làng:", "Vạn Phúc", "Bát Tràng", "Chu Đậu"], ["Nguyên liệu của rổ mây tre là:", "mây, tre", "nhựa", "sắt"], ["Vì sao nên chọn rổ tre thay rổ nhựa?", "tre thân thiện với môi trường", "nhựa dễ phân huỷ"], ["Giàn khoan ngoài biển dùng để:", "khai thác dầu khí", "nuôi cá"], ["Người thợ thủ công cần khéo léo và kiên nhẫn.", true], ["Xé vở mới gấp máy bay là tiết kiệm.", false]],
  lat: [["Bát Tràng", "gốm sứ"], ["Vạn Phúc", "lụa"], ["may mặc", "quần áo"], ["luyện kim", "thép"], ["đan lát", "rổ rá"], ["dệt", "thổ cẩm"]],
  dieu: { ten: "Thả diều: thủ công hay công nghiệp?", chon: ["Thủ công", "Công nghiệp"], cau: [["Nặn bình gốm bằng tay", "Thủ công"], ["Lắp ráp xe máy", "Công nghiệp"], ["Đan giỏ", "Thủ công"], ["Đóng cá hộp ở nhà máy", "Công nghiệp"], ["Làm nón lá", "Thủ công"], ["Luyện thép", "Công nghiệp"]] },
  thu: [["Sản xuất thủ công chủ yếu làm bằng:", "tay", "máy lớn"], ["Sản phẩm công nghiệp:", "bút bi, xe máy", "nón lá đan tay"], ["Hoạt động công nghiệp gồm:", "khai thác, chế tạo, chế biến", "cấy lúa"], ["Nên hạn chế dùng túi ni-lông.", true], ["Đồ còn dùng được thì vứt ngay.", false], ["Vải thổ cẩm là sản phẩm:", "thủ công", "khai thác mỏ"]]
});

B("tnxh-11", {
  mucTieu: ["Kể được một số di tích, cảnh đẹp của Việt Nam.", "Biết việc nên, không nên làm khi tham quan.", "Yêu quý, giữ gìn di tích."],
  hoi: ["Con đã đi tham quan ở đâu? Con thích gì nhất?", "Con đi biển.", "Con đến đền, chùa.", "Con đến bảo tàng."],
  doan: ["Vịnh Hạ Long thuộc tỉnh:", "Quảng Ninh", "Ninh Bình", "Thanh Hoá"],
  manh: [
    ["⛵", "Cảnh đẹp thiên nhiên", ["Vịnh Hạ Long (Quảng Ninh): nhiều đảo, hang động.", "Phong Nha – Kẻ Bàng, Tràng An (Ninh Bình)."], ["Tràng An ở:", "Ninh Bình", "Hà Nội"]],
    ["🏯", "Di tích lịch sử – văn hoá", ["Cố đô Huế, Hoàng thành Thăng Long (Hà Nội).", "Phố cổ Hội An, Thành nhà Hồ (Thanh Hoá), Bến Nhà Rồng (TP. Hồ Chí Minh)."], ["Hoàng thành Thăng Long ở:", "Hà Nội", "Huế"]],
    ["🙇", "Khi tham quan", ["Ăn mặc lịch sự nơi trang nghiêm.", "Không leo trèo, không vẽ bậy.", "Bỏ rác đúng thùng."], ["Biển ghi “Cấm leo trèo lên di tích”, em:", "không leo", "leo cho vui"]]
  ],
  tap: [{ k: "noi", q: "Nối địa danh với nơi có nó.", cap: [["Vịnh Hạ Long", "Quảng Ninh"], ["Phố cổ Hội An", "Đà Nẵng"], ["Thành nhà Hồ", "Thanh Hoá"], ["Bến Nhà Rồng", "TP. Hồ Chí Minh"]] }, N("Xếp việc làm khi tham quan.", ["Nên làm", "Không nên làm"], ["Đi nhẹ, nói khẽ", "Bỏ rác đúng thùng", "Đọc bảng chỉ dẫn"], ["Viết tên lên tường", "Trèo lên tượng", "Mặc quần áo quá ngắn vào chùa"]), ["Thấy bạn định trèo qua lan can di tích, em:", "can bạn lại", "trèo theo"], ["Cảnh nào do thiên nhiên tạo ra?", "vịnh Hạ Long", "Hoàng thành Thăng Long"], ["Di tích cần được mọi người giữ gìn.", true], ["Khắc chữ lên cây ở khu tham quan để làm kỉ niệm là tốt.", false]],
  lat: [["Huế", "cố đô"], ["Hạ Long", "nhiều đảo đá"], ["Hội An", "phố cổ"], ["Phong Nha", "hang động"], ["Tràng An", "Ninh Bình"], ["Thăng Long", "Hà Nội"]],
  dieu: { ten: "Thả diều: nên hay không?", chon: ["Nên", "Không nên"], cau: [["Xếp hàng mua vé", "Nên"], ["Vẽ bậy lên bia đá", "Không nên"], ["Hỏi hướng dẫn viên", "Nên"], ["Hái hoa ở khu di tích", "Không nên"], ["Giữ trật tự", "Nên"], ["Vứt vỏ chai xuống biển", "Không nên"]] },
  thu: [["Di sản nào ở Quảng Ninh?", "Vịnh Hạ Long", "Mỹ Sơn"], ["Vào đền, chùa nên mặc:", "lịch sự, kín đáo", "quần áo quá ngắn"], ["Bảo vệ cảnh đẹp bằng cách:", "giữ vệ sinh", "xả rác"], ["Cố đô Huế là di tích lịch sử – văn hoá.", true], ["Được leo trèo lên di tích nếu không ai thấy.", false], ["Phố cổ nổi tiếng:", "Hội An", "Hạ Long"]]
});

B("tnxh-14", {
  mucTieu: ["Nêu chức năng của rễ, thân, lá, hoa, quả.", "Kể được quá trình cây lớn lên từ hạt.", "Giải thích hiện tượng đơn giản ở cây."],
  hoi: ["Vì sao người ta phải tưới cây?", "Để cây không héo.", "Để cây uống nước.", "Để cây ra hoa."],
  doan: ["Bộ phận nào hút nước cho cây?", "rễ", "hoa", "quả"],
  manh: [
    ["🌱", "Rễ và thân", ["Rễ hút nước, muối khoáng; bám chặt đất giúp cây không đổ.", "Thân vận chuyển nước, chất dinh dưỡng và nâng đỡ cây."], ["Bộ phận đưa nước từ rễ lên lá:", "thân", "hoa", "quả"]],
    ["🍃", "Lá", ["Quang hợp nhờ ánh sáng, tạo chất dinh dưỡng.", "Hô hấp suốt ngày đêm.", "Thoát hơi nước."], ["Lá cây quang hợp cần:", "ánh sáng mặt trời", "bóng tối"]],
    ["🌼", "Hoa và quả", ["Hoa giúp cây tạo quả.", "Quả chứa hạt.", "Hạt gặp điều kiện thích hợp mọc thành cây mới."], ["Cây mới thường mọc ra từ:", "hạt", "gai", "vỏ cây"]]
  ],
  tap: [{ k: "noi", q: "Nối bộ phận với chức năng.", cap: [["rễ", "hút nước, muối khoáng"], ["thân", "vận chuyển và nâng đỡ"], ["lá", "quang hợp"], ["hoa", "tạo quả"]] }, ["Cắm cành hoa héo vào lọ nước, một lúc sau hoa:", "tươi lại vì thân đưa nước lên", "héo hẳn ngay", "biến thành quả"], ["Trùm túi ni-lông khô lên cây, sau đó trong túi ẩm vì:", "lá thoát hơi nước", "trời mưa vào túi", "túi tự chảy nước"], { k: "xep", q: "Sắp xếp quá trình lớn lên của cây đu đủ.", cot: true, manh: ["Hạt nảy mầm", "Cây con", "Cây lớn, ra hoa", "Cây có quả"] }, ["Cây xanh còn giúp làm sạch không khí.", true], ["Cây chỉ hô hấp vào ban đêm.", false], ["Khi quang hợp, lá tạo ra khí:", "ô-xi", "ga", "khói"]],
  lat: [["rễ", "hút nước"], ["thân", "nâng đỡ cây"], ["lá", "quang hợp"], ["hoa", "tạo quả"], ["quả", "chứa hạt"], ["hạt", "mọc cây mới"]],
  dieu: { ten: "Thả diều: rễ hay lá?", chon: ["Rễ", "Lá"], cau: [["Hút muối khoáng", "Rễ"], ["Quang hợp", "Lá"], ["Giữ cây bám đất", "Rễ"], ["Thoát hơi nước", "Lá"], ["Thường mọc dưới đất", "Rễ"], ["Đón ánh sáng", "Lá"]] },
  thu: [["Rễ cây có chức năng:", "hút nước và giữ cây", "tạo hạt"], ["Thân cây:", "vận chuyển nước, nâng đỡ", "quang hợp là chính"], ["Lá cây:", "quang hợp, hô hấp, thoát hơi nước", "bám vào đất"], ["Quả chứa hạt.", true], ["Nhổ hết rễ cây vẫn sống bình thường.", false], ["Muốn cây tốt cần:", "nước, ánh sáng, đất tốt", "để trong tủ tối"]]
});

B("tnxh-15", {
  mucTieu: ["Chỉ được bộ phận bên ngoài của con vật.", "Phân loại con vật theo lớp che phủ và cách di chuyển.", "Nêu chức năng của các bộ phận."],
  hoi: ["Kể tên con vật con thích. Nó có gì đặc biệt?", "Con mèo lông mềm.", "Con cá có vảy.", "Con chim biết bay."],
  doan: ["Con cá bơi được nhờ:", "vây và đuôi", "cánh", "chân"],
  manh: [
    ["🪶", "Lớp che phủ", ["Lông vũ: chim, gà, vịt.", "Lông mao: mèo, chó, trâu.", "Vảy: cá.", "Vỏ cứng: tôm, cua."], ["Con én được phủ:", "lông vũ", "vảy", "vỏ cứng"]],
    ["🦵", "Cơ quan di chuyển", ["Chân để đi, chạy, bò (ngựa, cua).", "Cánh để bay (chim).", "Vây, đuôi để bơi (cá)."], ["Con ngựa di chuyển bằng:", "chân", "vây", "cánh"]],
    ["🛡️", "Chức năng", ["Các bộ phận giúp con vật di chuyển, kiếm ăn, bảo vệ cơ thể."], ["Vỏ cứng của cua giúp:", "bảo vệ cơ thể", "bay cao"]]
  ],
  tap: [N("Xếp theo lớp che phủ.", ["Lông vũ", "Lông mao", "Vảy", "Vỏ cứng"], ["Gà", "Thiên nga"], ["Chó", "Trâu"], ["Cá vàng", "Cá chép"], ["Tôm", "Cua"]), N("Xếp theo cách di chuyển chính.", ["Bay", "Bơi", "Đi, chạy"], ["Chim sâu", "Bướm"], ["Cá", "Cá voi"], ["Ngựa", "Hươu"]), ["Con vịt bơi được nhờ:", "chân có màng", "vảy", "sừng"], ["Cua di chuyển thế nào?", "bò ngang bằng chân", "bay", "bơi bằng vây"], ["Mèo được bao phủ bởi:", "lông mao", "lông vũ", "vỏ cứng"], ["Mọi con vật đều có cánh.", false], ["Cơ quan di chuyển của các con vật khác nhau thì khác nhau.", true]],
  lat: [["chim", "lông vũ"], ["mèo", "lông mao"], ["cá", "vảy"], ["tôm", "vỏ cứng"], ["ếch", "da trần"], ["ong", "cánh mỏng"]],
  dieu: { ten: "Thả diều: lông vũ hay lông mao?", chon: ["Lông vũ", "Lông mao"], cau: [["Con gà", "Lông vũ"], ["Con chó", "Lông mao"], ["Con vịt", "Lông vũ"], ["Con mèo", "Lông mao"], ["Con chim én", "Lông vũ"], ["Con thỏ", "Lông mao"]] },
  thu: [["Cá thở và bơi dưới nước, thân phủ:", "vảy", "lông mao"], ["Con vật bay được:", "chim", "trâu", "cua"], ["Tôm, cua có:", "vỏ cứng", "lông vũ"], ["Vây giúp cá bơi.", true], ["Con chó có lông vũ.", false], ["Cơ quan di chuyển của chim:", "cánh và chân", "vây"]]
});

B("tnxh-16", {
  mucTieu: ["Nêu được con người dùng thực vật, động vật để làm gì.", "Nhận xét việc dùng hợp lí, lãng phí.", "Không dùng sản phẩm từ động vật hoang dã."],
  hoi: ["Kể thức ăn, đồ dùng làm từ cây và con vật.", "Ghế mây.", "Sữa bò.", "Chổi rơm."],
  doan: ["Sữa tươi lấy từ:", "bò sữa", "cây tre", "con cá"],
  manh: [
    ["🍲", "Con người dùng làm gì?", ["Làm thức ăn: rau, quả, thịt, cá, trứng.", "Làm đồ dùng: bàn ghế mây tre, giấy, chổi.", "Làm thuốc, sữa, dầu."], ["Bàn ghế mây làm từ:", "thực vật", "đá"]],
    ["✅", "Dùng hợp lí", ["Ăn hết thức ăn đã lấy.", "Tận dụng quần áo, sách vở cũ.", "Ủ rác rau quả làm phân."], ["Vở cũ còn giấy trắng nên:", "làm vở nháp", "đốt đi"]],
    ["🚫", "Không nên", ["Lãng phí thức ăn, giấy.", "Ăn thịt thú rừng, chim trời; mua đồ từ động vật hoang dã."], ["Quán bán thịt thú rừng, em:", "khuyên bố mẹ không vào", "rủ cả nhà vào"]]
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Hợp lí", "Không hợp lí"], ["Ủ rau thừa làm phân", "Sửa quần cũ thành túi", "Dùng giấy một mặt làm nháp"], ["Đổ cơm thừa vì lấy nhiều", "Kéo giấy vệ sinh thật dài để chơi", "Ăn thịt thú rừng"]), ["Giấy được sản xuất từ:", "cây gỗ", "sắt", "nhựa"], ["Dầu gấc làm từ:", "quả gấc", "con cá", "hạt cát"], ["Vì sao không ăn thịt động vật hoang dã?", "để bảo vệ chúng và giữ sức khoẻ", "vì chúng không biết chạy"], ["Tiết kiệm giấy là góp phần bảo vệ rừng.", true], ["Thực vật chỉ dùng để làm cảnh.", false]],
  lat: [["mây", "làm ghế"], ["rơm", "làm chổi"], ["bò", "cho sữa"], ["gỗ", "làm giấy"], ["gà", "cho trứng"], ["rau thừa", "ủ phân"]],
  dieu: { ten: "Thả diều: từ cây hay từ con vật?", chon: ["Thực vật", "Động vật"], cau: [["Gạo", "Thực vật"], ["Trứng", "Động vật"], ["Giấy", "Thực vật"], ["Sữa tươi", "Động vật"], ["Chổi rơm", "Thực vật"], ["Cá khô", "Động vật"]] },
  thu: [["Sử dụng hợp lí là:", "dùng vừa đủ, không lãng phí", "dùng thật nhiều"], ["Quần áo cũ còn tốt:", "tận dụng hoặc tặng", "vứt đi"], ["Không nên dùng sản phẩm từ:", "động vật hoang dã", "rau sạch"], ["Ăn không hết thì lấy ít lại.", true], ["Lãng phí giấy không ảnh hưởng gì đến cây.", false], ["Con người dùng động vật để:", "làm thức ăn, lấy sữa, trứng", "làm giấy"]]
});

B("tnxh-17", {
  mucTieu: ["Ôn bộ phận và chức năng của thực vật, động vật.", "Phân loại được cây và con vật.", "Dùng hợp lí thực vật, động vật."],
  hoi: ["Con nhớ nhất điều gì về cây và con vật?", "Rễ hút nước.", "Cá có vảy.", "Không lãng phí."],
  doan: ["Bộ phận quang hợp của cây:", "lá", "rễ", "hạt"],
  manh: [
    ["🌳", "Thực vật", ["Rễ cọc, rễ chùm; thân đứng, leo, bò.", "Rễ hút nước, thân vận chuyển, lá quang hợp, hoa tạo quả."], ["Cây lúa có rễ:", "chùm", "cọc"]],
    ["🐟", "Động vật", ["Che phủ: lông vũ, lông mao, vảy, vỏ cứng.", "Di chuyển: chân, cánh, vây."], ["Cá được phủ:", "vảy", "lông vũ"]],
    ["♻️", "Dùng hợp lí", ["Không lãng phí, tận dụng đồ cũ, bảo vệ động vật hoang dã."], ["Vỏ trứng có thể:", "bón cho cây", "vứt ra đường"]]
  ],
  tap: [N("Cây hay con vật?", ["Thực vật", "Động vật"], ["Đu đủ", "Rau má", "Cây cau"], ["Cua", "Én", "Trâu"]), ["Cây thân leo:", "mướp", "mít", "cau"], ["Cây rễ cọc:", "bưởi", "hành", "lúa"], ["Con vật có vỏ cứng:", "cua", "mèo", "vịt"], ["Chức năng của thân:", "vận chuyển nước, nâng đỡ", "tạo hạt"], ["Vở còn trang trắng nên giữ làm nháp.", true], ["Chim bay bằng vây.", false]],
  lat: [["mướp", "thân leo"], ["dưa hấu", "thân bò"], ["lúa", "rễ chùm"], ["bưởi", "rễ cọc"], ["én", "lông vũ"], ["cá", "vảy"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["Lá cây quang hợp", "Đúng"], ["Rễ tạo ra hoa", "Sai"], ["Mèo có lông mao", "Đúng"], ["Cua có vảy", "Sai"], ["Hạt mọc thành cây mới", "Đúng"], ["Nên ăn thịt thú rừng", "Sai"]] },
  thu: [["Bộ phận hút nước:", "rễ", "lá"], ["Con vật di chuyển bằng vây:", "cá", "gà"], ["Hoa giúp cây:", "tạo quả", "đứng vững"], ["Trâu có lông mao.", true], ["Cây chỉ cần rễ, không cần lá.", false], ["Sử dụng hợp lí là:", "tiết kiệm, không lãng phí", "bỏ phí"]]
});
})();
