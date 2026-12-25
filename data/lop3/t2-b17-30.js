// Tiếng Việt 3 – Tập hai, bài 17–30. Câu hỏi tự soạn, đối chiếu SGK bản PDF đủ trang ở máy nhà.
(function () {
const B = window.TV_BAI;
const dieu = (ten, chon, cau) => ({ ten: "Thả diều: " + ten, chon, cau });
const nen = ["Nên", "Không nên"];

B("2-17", {
  trang: 80, tacGia: "Huỳnh Mai Liên",
  mucTieu: ["Đọc bài thơ với giọng hỏi – đáp, ngắt đúng nhịp.", "Hiểu đất nước là những điều gần gũi quanh em.", "Phân biệt chiều/triều, chở/trở, ch/tr."],
  hoi: ["Con biết gì về đất nước mình?", "Thủ đô là Hà Nội.", "Cờ đỏ sao vàng.", "Có biển rộng, núi cao."],
  doan: ["Bạn nhỏ trong bài thơ đang hỏi về:", "đất nước", "dòng sông", "ngôi trường"],
  tomTat: [["❓", "Bạn nhỏ hỏi đất nước là gì, to bao nhiêu."], ["🏠", "Đất nước ở trong nhà: mẹ, cha, lá cờ Tổ quốc."], ["🏫", "Đất nước ở bài thơ, bài văn, tiếng Việt."], ["🌤️", "Mọi điều giản đơn cộng thành đất nước."]],
  luyenDoc: ["biển rộng", "núi cao", "Tổ quốc", "dịu dàng", "giản đơn"],
  tuNgu: [["Tổ quốc", "đất nước của mình", "🇻🇳"], ["vầng mây", "đám mây", "☁️"], ["giản đơn", "đơn sơ, dễ thấy", "🌱"]],
  hieu: [["Hai khổ thơ đầu, bạn nhỏ muốn biết:", "đất nước to, rộng, cao thế nào", "hôm nay mưa hay nắng"], ["Theo bạn nhỏ, đất nước trong nhà là:", "mẹ, cha, cờ Tổ quốc", "cái bàn, cái tủ"], ["Ở trường, đất nước có trong:", "vần thơ, bài văn, tiếng Việt", "giờ ra chơi"], ["Ngoài thiên nhiên, đất nước là:", "đường, sông, chim trời, mây trắng", "xe cộ, nhà máy"], ["Hai câu cuối cho thấy đất nước:", "là mọi điều giản đơn cộng lại", "là một nơi rất xa"]],
  hanh: [["Điền: nắng …", "chiều", "triều"], ["Điền: … đại", "triều", "chiều"], ["Điền: che …", "chở", "trở"]],
  tap: [["Điền: … ngại", "trở", "chở"], ["Điền: … hàng", "chở", "trở"], ["Điền: …ang sử", "tr", "ch"], ["Điền: …uyền thống", "tr", "ch"], ["Điền: …a ông", "ch", "tr"], ["Vịnh Hạ Long là cảnh đẹp của nước ta.", true], ["Bài thơ nói đất nước chỉ có ở trên bản đồ.", false]],
  baiTap: [["🗣️", "Cảnh đẹp đất nước", "Giới thiệu một cảnh đẹp con biết và nói cảm nghĩ.", "Con biết…", "Ở đó có…", "Con thấy…"], ["🧠", "Học thuộc bài thơ", "Đọc thuộc từng khổ cho người thân nghe."]],
  lat: [["Tổ quốc", "đất nước"], ["Hạ Long", "vịnh biển"], ["Hội An", "phố cổ"], ["Cái Răng", "chợ nổi"], ["Mù Cang Chải", "ruộng bậc thang"], ["Hà Nội", "thủ đô"]],
  dieu: dieu("ch hay tr?", ["ch", "tr"], [["…e chở", "ch"], ["…uyền thống", "tr"], ["…a mẹ", "ch"], ["…ang sách", "tr"], ["…ống giặc", "ch"], ["…ường học", "tr"]]),
  thu: [["Tác giả bài thơ:", "Huỳnh Mai Liên", "Trần Tâm"], ["Bạn nhỏ định vẽ đất nước bằng:", "bút chì", "bút mực"], ["Mặt trời khoe nắng để:", "cho ngày đẹp hơn", "cho trời mưa"], ["Đất nước có cả tiếng Việt dịu dàng.", true], ["Bạn nhỏ không tự nghĩ câu trả lời.", false], ["“Là sông con …”", "bơi", "bay"]]
});

B("2-18", {
  trang: 83, tacGia: "Theo Lê Phương Liên",
  mucTieu: ["Đọc diễn cảm bài văn tả núi quê.", "Thấy được hình ảnh so sánh và tình yêu quê.", "Tìm từ có nghĩa giống nhau."],
  hoi: ["Quê con có gì đẹp?", "Cánh đồng.", "Dòng sông.", "Núi đồi."],
  doan: ["Đoán xem “núi quê tôi” có màu gì:", "xanh", "đen", "tím"],
  tomTat: [["⛰️", "Từ xa đã thấy bóng núi xanh thẫm."], ["☁️", "Cuối thu mây như khăn mỏng; mùa hè núi xanh mướt."], ["🌿", "Lá bạch đàn, tre, chè, sắn, mít xanh quanh núi."], ["👃", "Tiếng lá reo, hương chè và khói bếp."]],
  luyenDoc: ["xanh thẫm", "xanh mướt", "bạch đàn", "rười rượi", "lưng chừng"],
  tuNgu: [["rười rượi", "xanh mát, trải rộng, dễ chịu", "🌿"], ["khe", "khoảng hở dài và hẹp giữa hai vách núi", "🏞️"]],
  hieu: [["Bóng núi hiện ra trên nền trời:", "mây trắng", "đầy sao"], ["Cuối thu sang đông, mây trắng trên đỉnh núi như:", "tấm khăn mỏng", "đàn cừu"], ["Mùa hè, ngọn núi hiện ra:", "xanh mướt", "vàng úa"], ["Ở lưng chừng núi có:", "một khe nhỏ nước trong vắt", "một ngôi trường"], ["Từ xa, tác giả nghe và cảm thấy:", "tiếng lá reo, hương chè, khói bếp", "tiếng còi xe"]],
  hanh: [["Ghép đúng: bóng núi", "xanh thẫm", "xanh tốt"], ["Ghép đúng: lá bạch đàn, lá tre", "xanh tươi", "xanh thẫm"], ["Ghép đúng: vườn chè, vườn sắn", "xanh tốt", "xanh mướt"]],
  tap: [["Cùng nghĩa với “im lặng”:", "yên tĩnh", "ồn ào"], ["Thay cho “chịu khó”:", "chăm chỉ", "vàng ruộm"], ["Thay cho “vàng rực”:", "vàng ruộm", "sừng sững"], ["Thay cho “hùng vĩ”:", "sừng sững", "chăm chỉ"], ["Câu nào có so sánh?", "Mây trắng bay như tấm khăn mỏng.", "Núi quê tôi xanh thẫm."], ["Dưới giếng đá là nước đục.", false], ["Tác giả rất yêu núi quê.", true]],
  baiTap: [["✍️", "Câu so sánh", "Đặt một câu có hình ảnh so sánh để tả cánh đồng hoặc dòng sông.", "… như…"], ["👀", "Kể cảnh vật", "Nhìn ra cửa sổ, kể tên 4 cảnh vật con thấy."]],
  lat: [["mây trắng", "tấm khăn mỏng"], ["khe", "khoảng hở giữa vách núi"], ["im lặng", "yên tĩnh"], ["chịu khó", "chăm chỉ"], ["vàng rực", "vàng ruộm"], ["hùng vĩ", "sừng sững"]],
  dieu: dieu("màu xanh của gì?", ["xanh thẫm", "xanh mướt"], [["bóng núi trên nền trời", "xanh thẫm"], ["ngọn núi mùa hè", "xanh mướt"], ["núi nhìn từ xa", "xanh thẫm"], ["ngọn núi sáng trong chớp", "xanh mướt"]]),
  thu: [["Tác giả nhìn thấy núi khi đi trên:", "con đường đất đỏ", "đường tàu"], ["Cây mít có bóng:", "xanh um", "đỏ rực"], ["Nước ở khe chảy đọng xuống:", "một giếng đá", "một cái ao"], ["Vườn chè, vườn sắn bao quanh sườn núi.", true], ["Núi quê tôi nằm giữa biển.", false], ["“Rười rượi” gợi cảm giác:", "dịu mát", "nóng bức"]]
});

B("2-19", {
  trang: 87, tacGia: "Theo Cửu Thọ",
  mucTieu: ["Đọc bài văn tả sông Hương.", "Hiểu tên gọi và vẻ đẹp đổi thay của sông.", "Nghe kể chuyện Sơn Tinh, Thuỷ Tinh."],
  hoi: ["Kể một dòng sông con biết.", "Sông Hồng.", "Sông Hương.", "Sông Đà."],
  doan: ["Sông Hương ở thành phố nào?", "Huế", "Hà Nội", "Đà Nẵng"],
  tomTat: [["🌸", "Sông có mùi hương dịu nhờ cỏ thạch xương bồ."], ["💚", "Cả dòng sông là bức tranh nhiều sắc xanh."], ["🌺", "Mùa hè hoa phượng làm sông ửng hồng."], ["🌕", "Đêm trăng, sông như đường trăng dát vàng."]],
  luyenDoc: ["xương bồ", "sắc độ", "phượng vĩ", "lung linh", "đặc ân"],
  tuNgu: [["thạch xương bồ", "loài cỏ thơm, dùng để chữa bệnh", "🌿"], ["Hương Giang", "tên khác của sông Hương", "🏞️"], ["đặc ân", "ơn đặc biệt", "🎁"]],
  hieu: [["Sông có tên như vậy gắn với:", "mùi hương dìu dịu của dòng nước", "một người tên Hương"], ["Bao trùm lên sông là màu:", "xanh nhiều sắc độ", "nâu đục"], ["Mùa hè sông đổi sang ửng hồng vì:", "hoa phượng nở đỏ hai bờ", "người ta nhuộm"], ["Đêm trăng sáng, sông là:", "đường trăng lung linh dát vàng", "con đường đen"], ["Sông Hương làm cho Huế:", "không khí trong lành, êm đềm", "ồn ào hơn"]],
  hanh: [["Sơn Tinh, Thuỷ Tinh là:", "truyện cổ Việt Nam", "truyện nước ngoài"], ["Trong truyện, ai rước Mị Nương về núi?", "Sơn Tinh", "Thuỷ Tinh"], ["Thuỷ Tinh là thần của:", "nước", "núi"]],
  tap: [["Từ chỉ màu xanh trong bài:", "xanh non", "đỏ rực"], ["Từ chỉ đặc điểm:", "lung linh", "chảy", "bãi ngô"], ["“Đặc ân” nghĩa là:", "ơn đặc biệt", "lỗi lớn"], ["Vua Hùng muốn kén chồng cho:", "Mị Nương", "Trưng Trắc"], ["Người Huế rất yêu sông Hương.", true], ["Sông Hương chỉ có một màu quanh năm.", false], ["Trong bài, sông được ví như bức tranh khổ dài.", true]],
  baiTap: [["🗣️", "Hình ảnh con thích", "Nói con thích hình ảnh so sánh nào trong bài, vì sao.", "Con thích…", "vì…"], ["📖", "Kể chuyện", "Kể lại chuyện Sơn Tinh, Thuỷ Tinh theo 4 tranh trong sách trang 89.", "Vua Hùng…", "Sơn Tinh…"]],
  lat: [["Hương Giang", "sông Hương"], ["phượng vĩ", "nở đỏ mùa hè"], ["đêm trăng", "dát vàng"], ["đặc ân", "ơn đặc biệt"], ["Sơn Tinh", "thần núi"], ["Thuỷ Tinh", "thần nước"]],
  dieu: dieu("lúc nào?", ["mùa hè", "đêm trăng"], [["hoa phượng đỏ rực", "mùa hè"], ["dải lụa đào ửng hồng", "mùa hè"], ["đường trăng lung linh", "đêm trăng"], ["mặt sông dát vàng", "đêm trăng"]]),
  thu: [["Sông Hương chảy qua:", "một cánh rừng có cỏ thơm", "một sa mạc"], ["Bãi ngô, thảm cỏ có màu:", "xanh non", "vàng hoe"], ["Sông làm tan biến:", "tiếng ồn ào của chợ búa", "tiếng chim"], ["Hoa phượng nở vào mùa hè.", true], ["Huế xem sông Hương là điều bình thường, không quý.", false], ["Cuộc chiến giữa hai thần, ai thắng?", "Sơn Tinh", "Thuỷ Tinh"]]
});

B("2-20", {
  trang: 91, tacGia: "Trúc Lâm",
  mucTieu: ["Đọc thơ vui tươi, học thuộc 3 khổ đầu.", "Nhận biết các dấu thanh trong tiếng Việt.", "Nhận biết câu cảm và câu khiến."],
  hoi: ["Ngoài tiếng Việt, con biết tiếng nào?", "Tiếng Anh.", "Tiếng Trung.", "Tiếng Pháp."],
  doan: ["Tiếng “bố” có dấu gì?", "dấu sắc", "dấu huyền", "dấu nặng"],
  tomTat: [["👨", "Bố: dấu sắc, cao rộng như mây núi, biển khơi."], ["👩", "Mẹ: dấu nặng, ngọt ngào như dòng sữa."], ["👵", "Võng: dấu ngã, bà ru cháu."], ["🏡", "Làng: dấu huyền; cỏ: dấu hỏi; em: không dấu."]],
  luyenDoc: ["bát ngát", "bập bẹ", "kẽo kẹt", "sân đình", "chọi gà"],
  tuNgu: [["bập bẹ", "nói chưa rõ vì mới tập nói", "👶"], ["kẽo kẹt", "tiếng võng đung đưa", "🪢"], ["sân đình", "sân chung của làng ở đình", "⛩️"]],
  hieu: [["Tiếng “mẹ” có dấu:", "nặng", "hỏi"], ["Tiếng “mẹ” ngọt ngào như:", "dòng sữa", "quả chín"], ["Tiếng “võng” gợi nhớ:", "bà ru cháu", "bố đi làm"], ["Tiếng “làng” gợi nhớ:", "sân đình, bến nước, cánh diều", "xe cộ"], ["Tiếng không có dấu ở cuối bài là:", "em", "cỏ"]],
  hanh: [["Câu “Tiếng Việt thật là giàu nhạc điệu!” là:", "câu cảm", "câu khiến"], ["Câu “Đừng viết nhầm các dấu thanh nhé!” là:", "câu khiến", "câu cảm"], ["Thủ đô của Việt Nam là:", "Hà Nội", "Huế"]],
  tap: [["Tiếng “cỏ” có dấu:", "hỏi", "ngã"], ["Tiếng “võng” có dấu:", "ngã", "hỏi"], ["“Sông Hương đẹp biết bao!” là:", "câu cảm", "câu khiến"], ["“Chúng ta hãy giữ gìn cảnh đẹp!” là:", "câu khiến", "câu cảm"], ["Quốc kì nước ta là:", "cờ đỏ sao vàng", "cờ xanh"], ["Quốc ca là bài Tiến quân ca.", true], ["Câu khiến dùng để nêu yêu cầu, đề nghị.", true]],
  baiTap: [["✍️", "Câu cảm, câu khiến", "Đặt 1 câu cảm khen cảnh đẹp quê hương và 1 câu khiến nhắc giữ gìn.", "… đẹp quá!", "Chúng ta hãy…"], ["🌄", "Cảm xúc về vịnh Hạ Long", "Nói 3 đến 4 câu: giới thiệu, đặc điểm, cảm nghĩ.", "Vịnh Hạ Long…", "Ở đó có…", "Con…"]],
  lat: [["bố", "dấu sắc"], ["mẹ", "dấu nặng"], ["võng", "dấu ngã"], ["làng", "dấu huyền"], ["cỏ", "dấu hỏi"], ["em", "không dấu"]],
  dieu: dieu("câu cảm hay câu khiến?", ["câu cảm", "câu khiến"], [["Ôi, biển rộng quá!", "câu cảm"], ["Con đừng vứt rác nhé!", "câu khiến"], ["Hoa đẹp biết bao!", "câu cảm"], ["Hãy nói lời hay!", "câu khiến"], ["Bầu trời xanh thật!", "câu cảm"], ["Bạn giữ trật tự nhé!", "câu khiến"]]),
  thu: [["Bát ngát như:", "trùng khơi", "cánh đồng"], ["Ai ru cháu khôn lớn?", "bà", "cô giáo"], ["Chọi cỏ gà là:", "trò chơi dân gian của trẻ", "một loại gà"], ["Tiếng Việt có nhiều dấu thanh.", true], ["Tiếng “em” có dấu huyền.", false], ["Cuối câu cảm có:", "dấu chấm than", "dấu chấm hỏi"]]
});

B("2-21", {
  trang: 95, tacGia: "Theo Ay Dun và Lê Tấn",
  mucTieu: ["Đọc đúng bài văn giới thiệu nhà rông.", "Hiểu hình dáng, công dụng của nhà rông.", "Phân biệt s/x, dấu hỏi/ngã."],
  hoi: ["Con đã thấy kiểu nhà nào lạ?", "Nhà sàn.", "Nhà rông.", "Nhà trên sông."],
  doan: ["Nhà rông có ở vùng nào?", "Tây Nguyên", "đồng bằng sông Hồng", "hải đảo"],
  tomTat: [["🛖", "Mái dựng đứng, cao như lưỡi rìu lật ngược."], ["🔥", "Bên trong trống rộng, nhiều bếp lửa."], ["👨‍👩‍👧", "Nơi cả làng thờ cúng, họp, tiếp khách, vui chơi."], ["❤️", "Người Tây Nguyên ai cũng yêu nhà rông."]],
  luyenDoc: ["buôn làng", "dựng đứng", "tuồn tuột", "bập bùng", "nông cụ"],
  tuNgu: [["tuồn tuột", "chảy thẳng một mạch", "💧"], ["nông cụ", "đồ dùng làm ruộng, làm nương", "⚒️"]],
  hieu: [["Mái nhà rông giống:", "cái lưỡi rìu lật ngược", "cái nón lá"], ["Mái dốc nên nước mưa:", "chảy xuống tuồn tuột", "đọng trên mái"], ["Bên trong nhà rông:", "trống rỗng, không vướng cột nào", "có rất nhiều cột"], ["Nhà rông là nơi:", "sinh hoạt chung của cả làng", "ở riêng của một nhà"], ["Nhà rông thân thương với tuổi trẻ như:", "cái tổ chim êm ấm", "ngọn núi cao"]],
  hanh: [["Viết đúng:", "xác xơ", "sác xơ"], ["Điền: cây …ả", "s", "x"], ["Điền: …uất cơm", "s", "x"]],
  tap: [["Điền: …ương đêm", "s", "x"], ["Điền: …e đạp", "x", "s"], ["Viết đúng:", "giữ lại", "giử lại"], ["Viết đúng:", "kiến trúc", "kiến chúc"], ["Câu “Mái nhà như cái lưỡi rìu” có:", "so sánh", "câu hỏi"], ["Nhà rông do tất cả dân làng góp sức dựng.", true], ["Nhà rông thấp bé hơn nhà ở.", false]],
  baiTap: [["🗣️", "Hướng dẫn viên nhí", "Giới thiệu quê hương con: ở đâu, cảnh gì đẹp, món gì ngon.", "Quê con ở…", "Ở đó có…", "Mời bạn…"], ["🎨", "Vẽ quê hương", "Vẽ một cảnh đẹp quê em và viết 2 đến 3 câu giới thiệu."]],
  lat: [["buôn làng", "làng ở Tây Nguyên"], ["nông cụ", "cuốc, cày, liềm"], ["tuồn tuột", "chảy một mạch"], ["bếp lửa", "bập bùng"], ["mái nhà", "lưỡi rìu"], ["nhà rông", "nhà chung"]],
  dieu: dieu("s hay x?", ["s", "x"], [["…ao trên trời", "s"], ["…anh lá", "x"], ["…ân làng", "s"], ["…ây dựng", "x"], ["…ông suối", "s"], ["…a xôi", "x"]]),
  thu: [["Buôn làng có nhà rông càng to thì:", "dân đông, no ấm", "vắng người"], ["Đêm đêm bên bếp lửa, các cụ già:", "kể chuyện cho con cháu", "đi săn"], ["Trong nhà rông có nơi để:", "chiêng trống, nông cụ", "xe đạp"], ["Nhà rông có nhiều bếp lửa.", true], ["Khách không được vào nhà rông.", false], ["Đoạn đầu bài tả:", "hình dạng bên ngoài", "tình cảm của dân làng"]]
});

B("2-22", {
  trang: 98, tacGia: "Theo Truyện cổ dân tộc Mường",
  mucTieu: ["Đọc trôi chảy truyện cổ.", "Hiểu truyện giải thích sự hình thành sông Đà.", "Dùng dấu ngoặc kép và dấu gạch ngang."],
  hoi: ["Con thích truyện cổ nào?", "Sơn Tinh.", "Thạch Sanh.", "Sự tích trầu cau."],
  doan: ["“Đùng” trong tên truyện nghĩa là ông bà:", "khổng lồ", "tí hon", "ham chơi"],
  tomTat: [["🧔", "Ông bà Đùng cao lớn khác thường."], ["🌾", "Nhổ cây, san đất làm cánh đồng."], ["🌊", "Đào đường dẫn nước, thành sông Đà."], ["🌀", "Vét đất ban đêm nên sông ngoằn ngoèo, lắm thác ghềnh."]],
  luyenDoc: ["Mường Bi", "chằng chịt", "lênh láng", "lom khom", "ngoằn ngoèo"],
  tuNgu: [["chằng chịt", "mọc dày, đan vào nhau", "🌿"], ["hì hụi", "cặm cụi làm, kiên nhẫn", "💪"], ["ghềnh", "chỗ sông hẹp, nông, đá chắn, nước xiết", "🪨"]],
  hieu: [["Ông bà Đùng đứng cao hơn:", "năm lần đỉnh núi cao nhất", "ngọn tre"], ["Hồi ấy đất đai thế nào?", "cao thấp, lồi lõm, nước ngập", "bằng phẳng, xanh tốt"], ["Thấy vậy, ông bà Đùng:", "ra tay san đất, dẫn nước", "bỏ đi nơi khác"], ["Sông Đà ngoằn ngoèo vì:", "ông bà vét đất ban đêm không nhìn rõ", "ông bà thích vẽ"], ["Ông bà Đùng là người:", "chăm làm, biết lo cho dân", "lười biếng"]],
  hanh: [["Dấu ngoặc kép có thể đánh dấu:", "phần trích dẫn lời người khác", "chỗ kết thúc câu"], ["Lời đối thoại của nhân vật thường mở đầu bằng:", "dấu gạch ngang", "dấu chấm"], ["Viết tên riêng đúng:", "Nam Yết", "nam Yết"]],
  tap: [["Người dân nào kể truyện này?", "người Mường", "người Kinh ở biển"], ["Từ chỉ hoạt động:", "vét đất", "khổng lồ", "cánh đồng"], ["Từ chỉ đặc điểm:", "bằng phẳng", "nhổ cây", "dòng sông"], ["Câu trích lời người khác đặt trong:", "dấu ngoặc kép", "dấu hỏi"], ["“Trăm bảy mươi thác” ý nói:", "rất nhiều thác", "không có thác"], ["Ông bà Đùng làm việc suốt ngày đêm.", true], ["Truyện giải thích vì sao có sông Hương.", false]],
  baiTap: [["🗣️", "Kể lại việc làm", "Kể những việc ông bà Đùng đã làm.", "Đầu tiên…", "Sau đó…", "Cuối cùng…"], ["✍️", "Chữ hoa Y", "Viết vào vở: Đảo Nam Yết thuộc quần đảo Trường Sa của Việt Nam."]],
  lat: [["ông bà Đùng", "khổng lồ"], ["chằng chịt", "dày đặc"], ["san đất", "làm cánh đồng"], ["đào bới", "dẫn nước"], ["sông Đà", "lắm thác ghềnh"], ["Mường Bi", "ở Phú Thọ"]],
  dieu: dieu("trước hay sau khi ông bà ra tay?", ["trước", "sau"], [["Đất lồi lõm.", "trước"], ["Cánh đồng rộng rãi.", "sau"], ["Nước ngập khắp nơi.", "trước"], ["Có dòng sông Đà.", "sau"], ["Cây mọc chằng chịt.", "trước"], ["Dân có chỗ cày cấy.", "sau"]]),
  thu: [["Ông Đùng bàn với vợ làm:", "con đường dẫn nước", "một ngôi nhà"], ["Bà Đùng làm việc:", "vét đất đằng sau", "ngồi nghỉ"], ["Nơi chưa được vét tạo thành:", "thác ghềnh", "hồ sen"], ["Người Mường gọi họ là ông Đùng, bà Đùng.", true], ["Ông bà san đất mất một năm.", false], ["Sông Đà chảy:", "từ đồi núi về xuôi", "từ biển lên"]]
});

B("2-23", {
  trang: 102, tacGia: "Theo Văn Lang",
  mucTieu: ["Đọc giọng hào hùng.", "Biết công lao của Hai Bà Trưng.", "Kể lại chuyện theo tranh."],
  hoi: ["Con biết vị anh hùng nào?", "Hai Bà Trưng.", "Trần Hưng Đạo.", "Thánh Gióng."],
  doan: ["Hai Bà Trưng đánh giặc nào?", "giặc Hán", "giặc Nguyên", "giặc Minh"],
  tomTat: [["⛓️", "Nhà Hán đô hộ, dân oán hận."], ["🏹", "Trưng Trắc, Trưng Nhị giỏi võ, có chí lớn."], ["🐘", "Hai Bà cưỡi voi ra trận."], ["🚩", "Tô Định bỏ chạy, nước sạch bóng giặc."]],
  luyenDoc: ["đô hộ", "xâm lược", "Luy Lâu", "giáp phục", "lưu danh"],
  tuNgu: [["đô hộ", "cai trị nước khác", "⛓️"], ["trẩy quân", "quân lên đường", "🚶"], ["giáp phục", "áo mặc ra trận để che chở thân", "🛡️"], ["lưu danh", "để lại tên tuổi tốt", "🏅"]],
  hieu: [["Giặc bắt dân ta làm gì?", "săn thú lạ, mò ngọc trai", "đi học"], ["Quê Hai Bà ở huyện:", "Mê Linh", "Mường Bi"], ["Chồng bà Trưng Trắc là:", "Thi Sách", "Tô Định"], ["Bà Trưng Trắc mặc giáp phục đẹp để:", "dân thêm phấn khích, giặc kinh hồn", "đi dự tiệc"], ["Kết quả cuộc khởi nghĩa:", "giặc thua, đất nước sạch bóng quân thù", "quân ta rút lui"]],
  hanh: [["Sắp xếp: việc xảy ra trước là:", "giặc Hán đô hộ nước ta", "Tô Định chạy về nước"], ["Hai Bà là anh hùng đầu tiên được lưu danh trong:", "lịch sử nước nhà", "truyện cười"], ["Viết tên riêng đúng:", "Hai Bà Trưng", "hai bà trưng"]],
  tap: [["Đoàn quân đi theo bóng:", "voi", "ngựa"], ["Từ chỉ vũ khí:", "cung nỏ", "bánh chưng"], ["Từ gần nghĩa với “giặc ngoại xâm”:", "quân xâm lược", "dân lành"], ["Từ chỉ đặc điểm:", "tài giỏi", "đánh đuổi", "con voi"], ["Tiếng gì dội lên vòm cây?", "tiếng trống đồng", "tiếng còi"], ["Trưng Trắc và Trưng Nhị là hai chị em.", true], ["Hai Bà đầu hàng giặc.", false]],
  baiTap: [["🖼️", "Kể theo tranh", "Mở sách trang 104, kể lại từng đoạn chuyện theo 4 tranh.", "Giặc Hán…", "Hai chị em…", "Hai Bà…"], ["💬", "Cảm nghĩ", "Nói 2 câu về lòng biết ơn Hai Bà Trưng.", "Con rất…"]],
  lat: [["đô hộ", "cai trị"], ["Trưng Trắc", "chị"], ["Trưng Nhị", "em"], ["Tô Định", "tướng giặc"], ["Mê Linh", "quê Hai Bà"], ["Luy Lâu", "thành giặc đóng"]],
  dieu: dieu("quân ta hay quân giặc?", ["ta", "giặc"], [["Trưng Nhị", "ta"], ["Tô Định", "giặc"], ["chém giết dân lành", "giặc"], ["đoàn quân khởi nghĩa", "ta"], ["cướp ruộng nương", "giặc"], ["phất cờ đánh đuổi quân thù", "ta"]]),
  thu: [["Cha mất sớm, ai dạy dỗ hai chị em?", "mẹ", "thầy đồ"], ["Ai giết Thi Sách?", "Tô Định", "Trưng Nhị"], ["Hai Bà bước lên:", "bành voi", "thuyền rồng"], ["Trước khi ra trận, có người xin bà mặc đồ tang.", true], ["Bà Trưng Trắc đồng ý mặc đồ tang.", false], ["Đoạn đầu bài nói về:", "tội ác của giặc", "chiến thắng"]]
});

B("2-24", {
  trang: 106, tacGia: "Theo Chuyện Bác Hồ trồng người",
  mucTieu: ["Đọc đúng lời Bác và chú chiến sĩ.", "Học ở Bác tính cẩn thận, biết lo cho người khác.", "Giới thiệu một lễ hội."],
  hoi: ["Con biết bài hát nào về Bác Hồ?", "Ai yêu Bác Hồ Chí Minh…", "Đêm qua em mơ gặp Bác Hồ.", "Con sẽ hỏi mẹ."],
  doan: ["Bác và hai chiến sĩ đang làm gì?", "lội qua suối", "trồng cây", "chèo thuyền"],
  tomTat: [["🌊", "Bác vừa lội suối vừa nhắc các chú đi cẩn thận."], ["🪨", "Bác trượt chân, nhặt hòn đá rêu lên bờ."], ["🤕", "Lần khác một chiến sĩ ngã vì đá kênh."], ["🤝", "Bác bảo kê lại đá để người sau khỏi ngã."]],
  luyenDoc: ["cảnh vệ", "thỉnh thoảng", "rêu trơn", "chủ quan", "ân cần"],
  tuNgu: [["chủ quan", "không để ý, thiếu cẩn thận", "🙈"], ["kênh", "lệch, không phẳng", "📐"], ["ân cần", "quan tâm chu đáo", "💗"]],
  hieu: [["Khi lội suối, Bác:", "vừa đi vừa dò mực nước", "chạy thật nhanh"], ["Gần lên đến bờ, Bác:", "trượt chân, suýt ngã", "ngồi nghỉ"], ["Bác nhặt hòn đá rêu lên bờ để:", "người đi sau khỏi ngã", "làm kỉ niệm"], ["Chiến sĩ ngã vì:", "hòn đá bị kênh", "trời tối"], ["Câu chuyện cho thấy Bác:", "cẩn thận, luôn nghĩ đến người khác", "hay vội vàng"]],
  hanh: [["Việc xảy ra đầu tiên:", "Một chiến sĩ sẩy chân ngã.", "Bác cháu tiếp tục lên đường."], ["Sau khi ngã, chiến sĩ được Bác:", "hỏi thăm và nhắc kê lại đá", "mắng"], ["Lễ hội đền Hùng ở tỉnh:", "Phú Thọ", "Cà Mau"]],
  tap: [["Trong lễ hội đền Hùng có:", "dâng hương, gói bánh chưng", "đua ô tô"], ["Lễ hội đua ghe ngo có:", "đua thuyền trên sông", "leo núi"], ["Câu “Chú ngã có đau không?” là:", "câu hỏi", "câu cảm"], ["Từ chỉ hoạt động:", "cúi xuống", "cẩn thận", "con suối"], ["Từ chỉ đặc điểm:", "rêu trơn", "nhặt", "hòn đá"], ["Bác mặc kệ hòn đá rêu.", false], ["Anh chiến sĩ quay lại kê hòn đá cho chắc.", true]],
  baiTap: [["🎉", "Lễ hội con biết", "Giới thiệu: tên lễ hội, tổ chức ở đâu, có hoạt động gì.", "Lễ hội…", "ở…", "Mọi người…"], ["💬", "Làm theo Bác", "Kể một việc con làm để người khác được an toàn.", "Con đã…"]],
  lat: [["chủ quan", "thiếu cẩn thận"], ["kênh", "không phẳng"], ["ân cần", "quan tâm"], ["rêu trơn", "dễ ngã"], ["cảnh vệ", "bảo vệ Bác"], ["đền Hùng", "Phú Thọ"]],
  dieu: dieu("nên hay không nên?", nen, [["Nhặt vỏ chuối trên lối đi.", "Nên"], ["Đổ nước ra sàn rồi bỏ đi.", "Không nên"], ["Hỏi thăm bạn bị ngã.", "Nên"], ["Cười khi bạn ngã.", "Không nên"], ["Đi cẩn thận chỗ trơn.", "Nên"], ["Chạy nhảy trên cầu thang.", "Không nên"]]),
  thu: [["Bác đi công tác cùng:", "hai chiến sĩ cảnh vệ", "một đoàn học sinh"], ["Bác dặn chỗ nước sâu dễ:", "ướt quần áo", "mất mũ"], ["Theo Bác, chỗ sắp đến bờ người ta thường:", "chủ quan nên dễ ngã", "cẩn thận nhất"], ["Chiến sĩ trả lời mình không sao.", true], ["Lần sau qua suối không có hòn đá nào.", false], ["Bác nhắc việc kê đá để:", "người khác khỏi ngã", "suối đẹp hơn"]]
});

B("2-25", {
  trang: 111, tacGia: "Theo Những mẩu chuyện lịch sử thế giới",
  mucTieu: ["Đọc đúng tên nước ngoài.", "Biết về Đại hội Thể thao Ô-lim-pích.", "Hiểu tinh thần hoà bình, hữu nghị."],
  hoi: ["Con thích môn thể thao nào?", "Bơi.", "Bóng đá.", "Chạy."],
  doan: ["Ô-lim-pích có từ nước nào?", "Hy Lạp", "Việt Nam", "Ai Cập"],
  tomTat: [["🏛️", "Có từ gần 3 000 năm trước ở Hy Lạp cổ."], ["🏃", "Bốn năm một lần, thi nhiều môn."], ["🕊️", "Trong lễ hội, mọi xung đột tạm ngừng."], ["🔥", "Ngọn lửa thắp sáng lúc khai mạc."]],
  luyenDoc: ["Ô-lim-pích", "Ô-lim-pi-a", "nguyệt quế", "xung đột", "hữu nghị"],
  tuNgu: [["Ô-lim-pích", "đại hội thể thao quốc tế", "🏅"], ["vòng nguyệt quế", "vòng lá tặng người thắng", "🌿"], ["khôi phục", "lập lại", "🔄"], ["hữu nghị", "thân thiết giữa các nước", "🤝"]],
  hieu: [["Đại hội được tổ chức:", "bốn năm một lần", "mỗi tháng một lần"], ["Môn được thi trong bài:", "chạy, nhảy, bắn cung, đấu vật", "cờ vua, đá cầu"], ["Người thắng được đặt lên đầu:", "vòng nguyệt quế", "mũ vàng"], ["Những ngày lễ hội, thành phố:", "đông đúc, tưng bừng", "vắng vẻ"], ["Ngọn lửa Ô-lim-pích báo hiệu:", "bắt đầu cuộc đua tài hoà bình, hữu nghị", "kết thúc đại hội"]],
  hanh: [["Đại hội được khôi phục từ năm:", "1894", "1945"], ["“Đảo hiện lên: nâu, trắng…” dấu hai chấm báo hiệu:", "phần liệt kê", "lời chào"], ["Trai tráng đến Ô-lim-pi-a để làm gì?", "để thi đấu", "để gặt lúa"]],
  tap: [["Điền dấu: Mèo Mun thích một việc … ăn cá.", "dấu hai chấm", "dấu chấm hỏi"], ["Điền dấu: Cá giòn … thơm và ngọt.", "dấu phẩy", "dấu hai chấm"], ["“Chúng ta tập thể dục để khoẻ.” Để làm gì?", "để khoẻ", "chúng ta"], ["“Xung đột” nghĩa là:", "đánh nhau, chiến tranh", "lễ hội"], ["Từ chỉ hoạt động:", "ném lao", "tưng bừng", "thành phố"], ["Ngày nay phụ nữ cũng được thi đấu.", true], ["Ô-lim-pích chỉ tổ chức riêng cho Hy Lạp đến tận bây giờ.", false]],
  baiTap: [["🗣️", "Môn con thích", "Nói 3 câu về một môn thể thao con thích.", "Con thích…", "Khi chơi, con…", "Để…"], ["❓", "Hỏi – đáp Để làm gì?", "Cùng người thân hỏi đáp 3 câu có “để làm gì?”.", "… để…"]],
  lat: [["Ô-lim-pích", "Thế vận hội"], ["nguyệt quế", "người thắng"], ["khôi phục", "lập lại"], ["hữu nghị", "thân thiết"], ["xung đột", "chiến tranh"], ["Hy Lạp", "nơi bắt đầu"]],
  dieu: dieu("thể thao hay không?", ["thể thao", "không phải"], [["bắn cung", "thể thao"], ["ném đĩa", "thể thao"], ["xem ti vi", "không phải"], ["đấu vật", "thể thao"], ["ngủ trưa", "không phải"], ["đua ngựa", "thể thao"]]),
  thu: [["Đại hội xưa thường kéo dài:", "năm, sáu ngày", "cả năm"], ["Đại hội xưa vào tháng:", "Bảy", "Một"], ["Ngọn lửa được mang từ:", "thành phố Ô-lim-pi-a", "Hà Nội"], ["Trong lễ hội, chiến tranh phải tạm ngừng.", true], ["Người thắng được tấu nhạc chúc mừng.", true], ["Ô-lim-pích là tục lệ tốt đẹp vì:", "đề cao hoà bình, hữu nghị", "để gây gổ"]]
});

B("2-26", {
  trang: 114, tacGia: "Theo Ngọc Thuỷ",
  mucTieu: ["Đọc trôi chảy văn bản thông tin.", "Biết rô-bốt giúp con người những gì.", "Dùng dấu hai chấm; hỏi – đáp Để làm gì?"],
  hoi: ["Con muốn rô-bốt giúp việc gì?", "Quét nhà.", "Rửa bát.", "Học bài cùng con."],
  doan: ["Lúc đầu, rô-bốt xuất hiện ở:", "một vở kịch", "một nhà máy", "một trường học"],
  tomTat: [["🎭", "Năm 1920, rô-bốt là nhân vật trong vở kịch."], ["🔬", "Sau đó người ta chế tạo rô-bốt thật."], ["🚀", "Rô-bốt chữa cháy, cứu nạn, thăm dò vũ trụ."], ["🧹", "Rô-bốt giúp rửa bát, quét nhà, bán hàng."]],
  luyenDoc: ["rô-bốt", "viễn tưởng", "mệnh lệnh", "nghiên cứu", "đại dương"],
  tuNgu: [["viễn tưởng", "tưởng tượng về điều trong tương lai xa", "🔮"], ["vũ trụ", "không gian rộng lớn chứa các thiên hà", "🌌"], ["dự báo", "báo trước điều có thể xảy ra", "📣"]],
  hieu: [["Rô-bốt xuất hiện lần đầu năm:", "1920", "1945"], ["Rô-bốt trong kịch biết:", "làm theo mệnh lệnh con người", "tự đi chơi"], ["Rô-bốt thật làm việc:", "không biết mệt, không sợ nguy hiểm", "rất nhanh mệt"], ["Việc thường ngày rô-bốt giúp:", "rửa bát, quét nhà, bán hàng", "ăn cơm hộ"], ["Theo dự báo, rô-bốt sẽ:", "được dùng rộng rãi", "biến mất"]],
  hanh: [["“Cá vui: mưa trên sông” – dấu hai chấm báo hiệu:", "phần giải thích", "câu hỏi"], ["“Chim đủ màu: nâu, trắng, vàng” – dấu hai chấm báo hiệu:", "phần liệt kê", "lời cảm ơn"], ["Rô-bốt được tạo ra để làm gì?", "để giúp con người", "rô-bốt"]],
  tap: [["Từ chỉ hoạt động:", "chữa cháy", "nặng nhọc", "vở kịch"], ["Từ chỉ đặc điểm:", "nguy hiểm", "chế tạo", "rô-bốt"], ["“Chẳng sợ hiểm nguy” nghĩa là:", "rất dũng cảm", "rất nhút nhát"], ["Con học ngoại ngữ để làm gì?", "để nói chuyện với người nước ngoài", "vào buổi tối"], ["Viết tên riêng đúng:", "Hội An", "hội an"], ["Rô-bốt có thể thăm dò đại dương.", true], ["Rô-bốt thường có hình con voi.", false]],
  baiTap: [["🤖", "Rô-bốt mơ ước", "Nói con muốn có rô-bốt như thế nào.", "Rô-bốt của con tên là…", "Nó biết…", "để…"], ["✍️", "Chữ hoa Q", "Viết vào vở tên riêng: Hội An."]],
  lat: [["1920", "vở kịch"], ["rô-bốt", "người máy"], ["viễn tưởng", "tưởng tượng"], ["vũ trụ", "trăng sao"], ["dự báo", "đoán trước"], ["Hội An", "phố cổ"]],
  dieu: dieu("việc nặng nguy hiểm hay việc hằng ngày?", ["nguy hiểm", "hằng ngày"], [["chữa cháy", "nguy hiểm"], ["rửa bát", "hằng ngày"], ["cứu nạn", "nguy hiểm"], ["quét nhà", "hằng ngày"], ["thăm dò đáy biển", "nguy hiểm"], ["bán hàng", "hằng ngày"]]),
  thu: [["Rô-bốt còn gọi là:", "người máy", "người tuyết"], ["Người xem kịch nghĩ giao việc nặng cho rô-bốt thì:", "mình được nhàn nhã", "mình vất vả hơn"], ["Rô-bốt thường có hình dạng như:", "người", "cái cây"], ["Rô-bốt do con người chế tạo.", true], ["Ngày nay chưa có rô-bốt thật.", false], ["Rô-bốt có thể di chuyển:", "vật nặng", "mặt trời"]]
});

B("2-27", {
  trang: 118, tacGia: "Phan Nguyên",
  mucTieu: ["Đọc bức thư với giọng tha thiết.", "Hiểu vì sao Trái Đất bị ô nhiễm.", "Biết việc nhỏ để bảo vệ Trái Đất."],
  hoi: ["Con thấy Trái Đất đang cần gì?", "Bớt rác.", "Thêm cây.", "Nước sạch."],
  doan: ["Bức thư do ai gửi?", "ông Trái Đất", "ông Mặt Trời", "bác đưa thư"],
  tomTat: [["🤒", "Trái Đất đang “sốt cao”, nóng lên."], ["🌪️", "Hạn hán, lũ lụt, núi lửa, ô nhiễm."], ["🗑️", "Do người xả rác, phá rừng, lãng phí nước."], ["💧", "Hãy làm việc nhỏ: khoá vòi nước, tắt đèn."]],
  luyenDoc: ["thất thường", "hạn hán", "ô nhiễm", "phiền toái", "hoang dã"],
  tuNgu: [["hạn hán", "lâu không mưa, đất khô nứt", "🏜️"], ["ô nhiễm", "bị bẩn, có hại", "🏭"], ["động vật hoang dã", "con vật sống trong tự nhiên", "🐅"]],
  hieu: [["Ông Trái Đất viết thư khi đang:", "bị sốt rất cao", "đi du lịch"], ["Chuyện đang xảy ra:", "hạn hán, lũ lụt, núi lửa phun", "tuyết rơi khắp nơi"], ["Nguyên nhân là do:", "con người làm hại môi trường", "trẻ em đi học"], ["Ông Trái Đất mong:", "các bạn nhỏ giúp ông khoẻ lại", "được tặng quà"], ["Trình tự bức thư:", "tình trạng – nguyên nhân – lời kêu gọi", "lời kêu gọi – nguyên nhân – tình trạng"]],
  hanh: [["Đầu bức thư có:", "lời chào người nhận", "chữ kí"], ["Cuối bức thư có:", "tên người gửi", "mục lục"], ["Rác vứt xuống sông gây ô nhiễm:", "nước", "tiếng ồn"]],
  tap: [["Khói nhà máy gây ô nhiễm:", "không khí", "tiếng ồn"], ["Còi xe inh ỏi gây ô nhiễm:", "tiếng ồn", "đất"], ["“Bạn khoá vòi nước nhé!” là:", "câu khiến", "câu cảm"], ["Trái nghĩa với “lãng phí”:", "tiết kiệm", "bừa bãi"], ["Từ chỉ hoạt động:", "chặt cây", "khoẻ mạnh", "núi lửa"], ["Chặt cây phá rừng làm Trái Đất yếu dần.", true], ["Săn bắn thú hoang dã là việc tốt.", false]],
  baiTap: [["🗣️", "Môi trường của chúng ta", "Nói về một nạn ô nhiễm con thấy và hậu quả.", "Ở… có nạn…", "Vì…", "Làm cho…"], ["💌", "Trả lời ông Trái Đất", "Nói hoặc viết 2 đến 3 câu hứa với ông.", "Ông Trái Đất ơi, cháu sẽ…"]],
  lat: [["hạn hán", "thiếu mưa"], ["lũ lụt", "nước ngập"], ["xả rác", "làm bẩn"], ["trồng cây", "làm mát"], ["tắt đèn", "tiết kiệm điện"], ["khoá vòi", "tiết kiệm nước"]],
  dieu: dieu("nên hay không nên?", nen, [["Khoá vòi nước khi không dùng.", "Nên"], ["Để đèn sáng cả ngày.", "Không nên"], ["Trồng và tưới cây.", "Nên"], ["Vứt rác xuống ao.", "Không nên"], ["Đi bộ đến chỗ gần.", "Nên"], ["Bẫy chim trời.", "Không nên"]]),
  thu: [["“Trái Đất đang nóng lên” được ví như ông bị:", "sốt cao", "đau chân"], ["Con người lãng phí:", "nguồn nước", "lời khen"], ["Ông Trái Đất gọi các bạn nhỏ là:", "thân mến", "đáng ghét"], ["Mỗi việc nhỏ đều có ích.", true], ["Ông Trái Đất tự muốn gây lũ lụt.", false], ["Bài được viết theo dạng:", "một bức thư", "một bài hát"]]
});

B("2-28", {
  trang: 122, tacGia: "Theo Trang Nguyễn",
  mucTieu: ["Đọc rõ ràng từng điều trong bài.", "Biết ba việc nhỏ bảo vệ Trái Đất.", "Dùng dấu gạch ngang, ngoặc kép, hai chấm."],
  hoi: ["Con đã làm gì để bảo vệ môi trường?", "Bỏ rác vào thùng.", "Tắt điện.", "Trồng cây."],
  doan: ["Bài nêu mấy điều cần làm?", "3", "5", "10"],
  tomTat: [["🚮", "Không vứt rác bừa bãi."], ["🛍️", "Không dùng túi ni lông."], ["🍚", "Không lãng phí thức ăn."], ["✍️", "Mời bạn viết tiếp điều thứ tư."]],
  luyenDoc: ["bừa bãi", "thản nhiên", "túi ni lông", "ước tính", "lãng phí"],
  tuNgu: [["thản nhiên", "làm như không có gì", "😐"], ["ước tính", "tính gần đúng", "🧮"], ["lãng phí", "dùng tốn, bỏ phí", "🚯"]],
  hieu: [["Ai cũng vứt rác ra đường thì Trái Đất:", "thành núi rác khổng lồ", "sạch hơn"], ["Trên đại dương có khoảng:", "300 triệu túi ni lông trôi nổi", "300 cái túi"], ["Thay túi ni lông bằng:", "túi vải, túi giấy", "hai túi ni lông"], ["Không để thừa thức ăn là:", "tôn trọng người làm ra thức ăn", "keo kiệt"], ["Gọi là “điều nhỏ” vì:", "ai cũng làm được hằng ngày", "không có ích gì"]],
  hanh: [["Lời nói của mẹ Hồng mở đầu bằng:", "dấu gạch ngang", "dấu chấm hỏi"], ["Câu cô giáo được Hồng nhắc lại đặt trong:", "dấu ngoặc kép", "dấu ngoặc đơn"], ["“Cần làm ba điều… ” trước phần liệt kê dùng:", "dấu hai chấm", "dấu chấm than"]],
  tap: [["“Bà ơi, bát nào đựng tương ạ?” là:", "câu hỏi", "câu cảm"], ["“Cháu mua giúp bà nhé!” là:", "câu khiến", "câu hỏi"], ["“Trời!” là:", "câu cảm", "câu khiến"], ["Cuối câu hỏi có:", "dấu chấm hỏi", "dấu hai chấm"], ["Cứu sinh vật biển bằng cách:", "bớt dùng túi ni lông", "vứt túi xuống biển"], ["Vứt que kẹo ra đường là đúng.", false], ["Cô chú lao công làm việc rất vất vả.", true]],
  baiTap: [["✍️", "Điều thứ tư của con", "Viết thêm một điều con làm cho Trái Đất.", "4. Không…", "Vì…"], ["📋", "Câu liệt kê", "Viết một câu có dấu hai chấm kể các việc trong tranh bài đọc.", "Các bạn đang làm nhiều việc: …"]],
  lat: [["túi vải", "thay túi ni lông"], ["thùng rác", "bỏ rác"], ["thức ăn", "không để thừa"], ["đại dương", "biển lớn"], ["thản nhiên", "như không"], ["lao công", "dọn đường phố"]],
  dieu: dieu("nên hay không nên?", nen, [["Mang túi vải đi chợ.", "Nên"], ["Ăn hết phần cơm.", "Nên"], ["Ném vỏ hộp qua cửa xe.", "Không nên"], ["Lấy thật nhiều rồi bỏ thừa.", "Không nên"], ["Nhặt rác ở sân trường.", "Nên"], ["Dùng một lần rồi vứt nhiều túi.", "Không nên"]]),
  thu: [["Điều thứ nhất là:", "không vứt rác bừa bãi", "không xem ti vi"], ["Nhiều bạn vứt rác vì nghĩ:", "có người dọn hộ", "rác tự bay mất"], ["Túi ni lông trôi nổi làm hại:", "sinh vật biển", "các vì sao"], ["Nhiều người cùng làm việc nhỏ thì kết quả lớn.", true], ["Chỉ người lớn mới bảo vệ được Trái Đất.", false], ["Cuối bài tác giả:", "mời bạn viết tiếp", "chào tạm biệt Trái Đất"]]
});

B("2-29", {
  trang: 126, tacGia: "Theo Cao Linh Quân",
  mucTieu: ["Đọc đúng lời bà khách và bác sĩ.", "Hiểu tình yêu Tổ quốc và Trái Đất của Y-éc-xanh.", "Giới thiệu một người nổi tiếng."],
  hoi: ["Con biết ai làm nghề y?", "Bác sĩ ở bệnh viện.", "Cô y tá ở trường.", "Người thân của con."],
  doan: ["Bác sĩ Y-éc-xanh là người nước nào?", "Pháp", "Mỹ", "Việt Nam"],
  tomTat: [["🔬", "Y-éc-xanh tìm ra vi trùng dịch hạch."], ["👕", "Ông ăn mặc giản dị như khách đi tàu hạng ba."], ["🇫🇷", "Ông luôn yêu nước Pháp."], ["🌍", "Trái Đất là ngôi nhà chung, ông ở lại Nha Trang."]],
  luyenDoc: ["Y-éc-xanh", "dịch hạch", "nhiệt đới", "bổn phận", "Nha Trang"],
  tuNgu: [["bệnh nhiệt đới", "bệnh ở vùng nóng ẩm", "🌡️"], ["toa hạng ba", "toa tàu bình dân", "🚃"], ["góc biển chân trời", "nơi xa xôi", "🌊"]],
  hieu: [["Bà khách muốn gặp ông vì:", "ngưỡng mộ và tò mò", "bị ốm"], ["Trông bác sĩ giống:", "một người khách bình dân đi tàu", "một ông vua"], ["Điều làm bà chú ý ở ông là:", "đôi mắt đầy bí ẩn", "bộ quần áo sang"], ["Ông nói người ta không thể sống mà không có:", "Tổ quốc", "tiền bạc"], ["Ông cho rằng con người phải:", "thương yêu, giúp đỡ lẫn nhau", "mạnh ai nấy sống"]],
  hanh: [["Y-éc-xanh sống và nghiên cứu ở:", "Nha Trang", "Sa Pa"], ["Ông là hiệu trưởng đầu tiên của trường:", "Đại học Y khoa Hà Nội", "Đại học Sư phạm Huế"], ["An-đéc-xen là nhà văn nước:", "Đan Mạch", "Nhật Bản"]],
  tap: [["Tác giả “Dế Mèn phiêu lưu kí”:", "Tô Hoài", "Võ Quảng"], ["Oan Đi-xni nổi tiếng với:", "phim hoạt hình", "bóng đá"], ["Từ chỉ đặc điểm:", "giản dị", "nghiên cứu", "bác sĩ"], ["Từ chỉ hoạt động:", "nghiên cứu", "bí ẩn", "bãi cát"], ["“Ngôi nhà chung” trong bài là:", "Trái Đất", "bệnh viện"], ["Y-éc-xanh đã quên nước Pháp.", false], ["Tiếng sóng biển vỗ lên bờ cát.", true]],
  baiTap: [["🗣️", "Người nổi tiếng", "Nói điều con biết về một người nổi tiếng.", "Người đó là…", "Ông (bà) đã…", "Con thích…"], ["💌", "Lời biết ơn", "Nói 1 đến 2 câu biết ơn bác sĩ Y-éc-xanh.", "Cháu biết ơn bác vì…"]],
  lat: [["Y-éc-xanh", "bác sĩ người Pháp"], ["Tô Hoài", "Dế Mèn"], ["An-đéc-xen", "truyện cổ"], ["Oan Đi-xni", "chuột Mích-ki"], ["nhiệt đới", "nóng ẩm"], ["Tổ quốc", "đất nước mình"]],
  dieu: dieu("đúng hay sai về Y-éc-xanh?", ["đúng", "sai"], [["Ông là người Pháp.", "đúng"], ["Ông ăn mặc rất sang.", "sai"], ["Ông ở lại Nha Trang.", "đúng"], ["Ông không quan tâm đến ai.", "sai"], ["Ông tìm ra vi trùng dịch hạch.", "đúng"], ["Ông sợ sống xa thành phố.", "sai"]]),
  thu: [["Bà khách gặp bác sĩ để hiểu:", "vì sao ông chọn sống ở nơi xa", "giá vé tàu"], ["Bộ quần áo ka ki của ông:", "sờn cũ, không là ủi", "mới tinh"], ["Ông tự nhận mình mãi là công dân:", "Pháp", "Anh"], ["Ông chỉ thấy tâm hồn bình yên khi ở Nha Trang.", true], ["Bà khách không tò mò gì.", false], ["Câu chuyện nói về:", "tình yêu Tổ quốc và Trái Đất", "cách câu cá"]]
});

B("2-30", {
  trang: 130, tacGia: "Định Hải (trích)",
  mucTieu: ["Đọc bài thơ vui, nhịp nhàng.", "Hiểu muôn loài có chung mái nhà là bầu trời.", "Xếp từ ngữ về Trái Đất theo nhóm."],
  hoi: ["Mái nhà của con lợp gì?", "Ngói đỏ.", "Tôn.", "Mái bằng."],
  doan: ["“Mái nhà chung” có thể là:", "bầu trời", "cái ô", "lớp học"],
  tomTat: [["🐦", "Chim ở dưới lá, cá ở dưới sóng."], ["🦔", "Dím ở trong đất, ốc ở trong vỏ."], ["🏡", "Nhà em có giàn gấc, nhà bạn có hoa giấy."], ["🌈", "Tất cả chung mái nhà trời xanh, cầu vồng."]],
  luyenDoc: ["lợp", "lá biếc", "rập rình", "rực rỡ", "cầu vồng"],
  tuNgu: [["rập rình", "nhấp nhô lên xuống", "🌊"], ["dím", "con vật có lông nhọn như kim", "🦔"], ["vòm cao", "bầu trời cong như cái vòm", "🌈"]],
  hieu: [["Mái nhà của chim lợp:", "nghìn lá biếc", "ngói đỏ"], ["Mái nhà của cá là:", "sóng xanh rập rình", "hốc đá khô"], ["Mái nhà của ốc:", "tròn vo bên mình", "sâu trong lòng đất"], ["Mái nhà chung của muôn loài là:", "bầu trời xanh", "giàn gấc"], ["Bài thơ nhắn ta:", "cùng giữ gìn ngôi nhà chung", "chỉ lo nhà mình"]],
  hanh: [["Từ chỉ địa hình Trái Đất:", "đại dương", "trồng rừng"], ["Hoạt động bảo vệ Trái Đất:", "trồng rừng", "phá rừng"], ["Hoạt động gây hại Trái Đất:", "lãng phí nước", "tiết kiệm điện"]],
  tap: [["Từ cùng nhóm với sông, núi:", "đồi", "tiết kiệm"], ["Việc bảo vệ:", "bảo vệ động vật hoang dã", "săn bắt thú rừng"], ["Việc gây hại:", "phá rừng", "dùng túi vải"], ["Từ chỉ đặc điểm:", "rực rỡ", "hát", "con ốc"], ["Tiếng có vần giống “trông”:", "hồng", "xanh"], ["Cầu vồng có bảy sắc.", true], ["Nhà của dím ở trên ngọn cây.", false]],
  baiTap: [["🏠", "Mái nhà của con", "Nói 3 câu về ngôi nhà con đang ở.", "Nhà con…", "Con thích…"], ["💬", "Lời nhắn", "Nói điều con muốn nhắn các bạn cùng sống dưới mái nhà chung.", "Bạn ơi, hãy…"]],
  lat: [["chim", "lá biếc"], ["cá", "sóng xanh"], ["dím", "lòng đất"], ["ốc", "vỏ tròn vo"], ["em", "giàn gấc đỏ"], ["bạn", "hoa giấy hồng"]],
  dieu: dieu("bảo vệ hay gây hại?", ["bảo vệ", "gây hại"], [["trồng rừng", "bảo vệ"], ["phá rừng", "gây hại"], ["tiết kiệm nước", "bảo vệ"], ["lãng phí điện", "gây hại"], ["dùng ít túi ni lông", "bảo vệ"], ["đổ rác xuống sông", "gây hại"]]),
  thu: [["Tác giả bài thơ:", "Định Hải", "Phạm Hổ"], ["Giàn gấc nhà em màu:", "đỏ", "tím"], ["Hoa giấy nhà bạn màu:", "hồng", "vàng"], ["Mọi mái nhà riêng đều có mái nhà chung.", true], ["Chỉ con người mới có mái nhà.", false], ["Bạn ơi, hãy … câu cuối cùng.", "hát", "quên"]]
});
})();
