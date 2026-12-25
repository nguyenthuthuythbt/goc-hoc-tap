// Tiếng Việt 3 – Tập hai, bài 1–8. Câu hỏi tự soạn, đã đối chiếu SGK.
(function () {
const B = window.TV_BAI;
const dieu = (ten, chon, cau) => ({ ten: "Thả diều: " + ten, chon, cau });

B("2-1", {
  trang: 8, tacGia: "Theo Từ điển bách khoa toàn thư đầu tiên của tôi",
  mucTieu: ["Đọc trôi chảy bài “Bầu trời”.", "Biết trên bầu trời có gì, màu sắc ra sao, quan trọng thế nào.", "Phân biệt ch/tr, chuyền/truyền."],
  hoi: ["Nhìn lên trời, con thấy gì?", "Mây trắng.", "Chim bay.", "Mặt trời."],
  doan: ["Bài này thuộc loại:", "cung cấp thông tin", "truyện cười"],
  tomTat: [["🕊️", "Nhìn lên trời thấy chim, vòm cây, tia nắng, mưa, bướm."], ["🌈", "Trời xanh lơ ban ngày, đen ban đêm, có lúc có cầu vồng."], ["💨", "Bầu trời cho không khí, cần giữ trong lành."]],
  luyenDoc: ["xanh biếc", "trắng muốt", "dập dờn", "rực rỡ", "trong lành"],
  tuNgu: [["dập dờn", "chuyển động nhịp nhàng, lúc lên lúc xuống", "🦋"], ["trong lành", "sạch và mát, dễ chịu", "🍃"]],
  hieu: [["Đám mây được so sánh với gì?", "bông", "tuyết", "sữa"], ["Ban ngày bầu trời thường có màu:", "xanh lơ", "đen", "tím"], ["Khi nào dễ thấy cầu vồng?", "Sau cơn mưa, có Mặt Trời chiếu", "Giữa đêm", "Khi trời khô hạn"], ["Bầu trời cung cấp gì cho muôn loài?", "không khí", "thức ăn", "nhà ở"], ["Đoạn 1 nói về:", "những sự vật trên bầu trời", "màu sắc bầu trời", "tầm quan trọng của bầu trời"]],
  hanh: [["Điền: … hình", "truyền", "chuyền"], ["Điền: bóng …", "chuyền", "truyền"], ["Từ viết đúng:", "chân trời", "trân chời", "chân chời"]],
  tap: [["Đoạn 2 nói về:", "màu sắc của bầu trời", "các loài chim"], ["Từ chỉ đặc điểm:", "rực rỡ", "bay", "cầu vồng"], ["“Trắng muốt như bông” là câu có:", "so sánh", "câu hỏi"], ["Cầu vồng có mấy màu?", "bảy", "ba", "mười"], ["Câu “Bầu trời có màu gì nhỉ?” là:", "câu hỏi", "câu khiến"], ["Giữ trời trong lành là góp phần duy trì sự sống.", true], ["Con người chạm được vào cầu vồng.", false]],
  baiTap: [["🗣️", "Bầu trời hôm nay", "Nhìn ra cửa sổ, nói 3 đến 5 câu về bầu trời hôm nay.", "Hôm nay trời…", "Mây…", "Con thấy…"], ["🎨", "Bức tranh của con", "Nếu vẽ bầu trời, con vẽ gì?", "Con sẽ vẽ… vì…"]],
  lat: [["mây", "trắng muốt"], ["vòm cây", "xanh biếc"], ["đàn bướm", "dập dờn"], ["cầu vồng", "bảy sắc"], ["ban đêm", "trời đen"], ["không khí", "để thở"]],
  dieu: dieu("sự vật hay đặc điểm?", ["Sự vật", "Đặc điểm"], [["chim", "Sự vật"], ["xanh lơ", "Đặc điểm"], ["tia nắng", "Sự vật"], ["rực rỡ", "Đặc điểm"], ["giọt mưa", "Sự vật"], ["trong lành", "Đặc điểm"]]),
  thu: [["Bài đọc tên là:", "Bầu trời", "Mặt đất"], ["Bướm bay dập dờn trong:", "gió nhẹ", "bão lớn"], ["Ban đêm trời màu:", "đen", "hồng"], ["Bầu trời bao quanh Trái Đất.", true], ["Màu trời lúc nào cũng giống nhau.", false], ["Đoạn 3 nói về:", "tầm quan trọng của bầu trời", "cầu vồng"]]
});

B("2-2", {
  trang: 11, tacGia: "Trần Tâm",
  mucTieu: ["Đọc ngắt nhịp đúng bài thơ “Mưa”.", "Hiểu cảnh mưa và cảnh gia đình ấm cúng.", "Nhận biết câu cảm, câu khiến."],
  hoi: ["Trời mưa, con thích làm gì?", "Đọc truyện.", "Ngắm mưa.", "Ăn bánh nóng."],
  doan: ["“Tôi từ trời xuống, cho ruộng dễ cày” là:", "mưa", "nắng", "gió"],
  tomTat: [["☁️", "Mây đen kéo về, mặt trời chui vào mây."], ["🌧️", "Mưa nặng hạt, cây lá hứng nước, gió reo, sấm chớp."], ["🏠", "Trong nhà: bà khâu, chị đọc sách, mẹ làm bánh."], ["🐸", "Thương bác ếch lặn lội ngoài đồng."]],
  luyenDoc: ["lũ lượt", "lật đật", "xoè tay", "tí tách", "lặn lội"],
  tuNgu: [["lũ lượt", "từng đoàn nối tiếp nhau", "☁️"], ["lật đật", "vội vã", "🏃"], ["lặn lội", "làm việc vất vả nơi đồng ruộng, sông nước", "🌾"]],
  hieu: [["Trước khi mưa, mặt trời làm gì?", "lật đật chui vào trong mây", "toả nắng gắt", "đi ngủ sớm"], ["Cây lá làm gì khi mưa?", "xoè tay hứng nước mát", "rụng hết", "khép lại"], ["Mẹ làm gì trong buổi chiều mưa?", "làm bánh khoai", "khâu áo", "đọc sách"], ["Chị làm gì?", "ngồi đọc sách", "quét nhà", "nấu cơm"], ["Bạn nhỏ thương ai?", "bác ếch lặn lội trong mưa", "chú gà", "con mèo"]],
  hanh: [["“Trời ơi! Nóng quá!” là:", "câu cảm", "câu khiến"], ["“Hãy đội mũ khi ra ngoài trời nắng!” là:", "câu khiến", "câu cảm"], ["Từ chỉ hiện tượng tự nhiên:", "bão", "lạnh", "chói chang"]],
  tap: [["Từ chỉ đặc điểm:", "xối xả", "lũ", "gió"], ["Ghép đúng tên mưa:", "mưa rào", "mưa heo may"], ["Ghép đúng tên gió:", "gió heo may", "gió phùn rào"], ["Câu khiến thường có từ:", "hãy, đừng, đi", "quá, lắm, thay"], ["Câu “Cây lá xoè tay” dùng cách:", "nhân hoá, tả cây như người", "đặt câu hỏi"], ["Câu cảm thường kết thúc bằng dấu chấm than.", true], ["Trong bài, trời mưa vào buổi sáng.", false]],
  baiTap: [["🗣️", "Kể một hoạt động ngoài trời", "Nói 4 đến 5 câu: hoạt động gì, ở đâu, khi nào, có ai, con thấy thế nào.", "Hôm…", "Đầu tiên…", "Con thấy…"], ["📖", "Học thuộc", "Học thuộc 4 khổ thơ đầu rồi đọc cho người thân nghe."]],
  lat: [["mây đen", "kéo về"], ["lửa", "reo tí tách"], ["bà", "xỏ kim khâu"], ["gió", "reo, hát"], ["bác ếch", "lặn lội"], ["sấm chớp", "trước mưa rào"]],
  dieu: dieu("câu cảm hay câu khiến?", ["Câu cảm", "Câu khiến"], [["Mát quá!", "Câu cảm"], ["Con cất quần áo đi!", "Câu khiến"], ["Mưa to thật!", "Câu cảm"], ["Hãy mang áo mưa!", "Câu khiến"], ["Gió thổi mát quá!", "Câu cảm"], ["Đừng chạy dưới mưa!", "Câu khiến"]]),
  thu: [["Bài thơ “Mưa” của:", "Trần Tâm", "Xuân Quỳnh"], ["Cảnh trong nhà thế nào?", "ấm cúng", "lạnh lẽo"], ["Gió reo gió:", "hát", "khóc"], ["Bác ếch xem từng cụm lúa.", true], ["Cả nhà đi chơi dưới mưa.", false], ["“Lũ lượt” nghĩa là:", "nối tiếp nhau", "rất ít"]]
});

B("2-3", {
  trang: 15, tacGia: "Truyện cổ Việt Nam",
  mucTieu: ["Đọc đúng lời các nhân vật.", "Hiểu vì sao cóc kiện Trời và thắng.", "Kể lại truyện theo tranh."],
  hoi: ["Con cóc trông thế nào?", "Da xù xì.", "Bắt sâu giỏi.", "Hay nghiến răng."],
  doan: ["Theo tên bài, cóc đi:", "kiện Trời để đòi mưa", "đi chơi hội"],
  tomTat: [["🔥", "Trời hạn lâu, muôn loài khát."], ["🐸", "Cóc đi kiện, cua, gấu, cọp, ong, cáo đi theo."], ["⚔️", "Cóc sắp đặt đội hình, đánh thắng quân nhà Trời."], ["🌧️", "Trời cho mưa và dặn cóc nghiến răng là có mưa."]],
  luyenDoc: ["nứt nẻ", "trụi trơ", "náo động", "hùng hổ", "nghiến răng"],
  tuNgu: [["thiên đình", "triều đình ở trên trời", "🏯"], ["trần gian", "thế giới con người", "🌍"], ["túng thế", "lúng túng, hết cách", "😵"]],
  hieu: [["Vì sao cóc lên kiện Trời?", "Trời hạn rất lâu, muôn loài khát khô", "Cóc muốn làm vua", "Trời mưa quá to"], ["Cua được cóc bảo nấp ở đâu?", "trong chum nước", "sau cánh cửa", "trên mái nhà"], ["Ai cắn cổ gà tha đi?", "cáo", "gấu", "ong"], ["Ai đốt Thần Sét túi bụi?", "ong", "cua", "cóc"], ["Cóc đại diện cho điều gì?", "sự dũng cảm, thông minh, biết đoàn kết", "sự lười biếng"]],
  hanh: [["Điền: sinh …", "sôi", "xôi"], ["Tàu thuyền vướng chỗ cạn gọi là:", "mắc cạn", "mắt cạn"], ["Làm sạch quần áo trong nước là:", "giặt", "giặc"]],
  tap: [["Đoạn đầu nói về:", "nguyên nhân cóc kiện Trời", "kết quả cuộc đấu"], ["Đoạn giữa nói về:", "diễn biến cuộc đấu", "lời dặn của Trời"], ["Lời nói của nhân vật được mở đầu bằng:", "dấu gạch ngang", "dấu hỏi"], ["Trời sai ai trị gấu?", "Thần Sét", "gà"], ["Cuối truyện, ruộng đồng:", "ngập nước", "vẫn khô"], ["Cóc thắng nhờ biết sắp đặt và có bạn giúp.", true], ["Hổ là nhân vật đứng đầu đoàn đi kiện.", false]],
  baiTap: [["🗣️", "Kể lại truyện", "Kể theo 4 ý: trời hạn – đến cửa trời – giao chiến – trời cho mưa.", "Ngày xưa…", "Cóc bèn…", "Từ đó…"], ["💬", "Cảm nghĩ", "Con thích điều gì ở cóc?", "Con thích cóc vì…"]],
  lat: [["cua", "kẹp bằng càng"], ["ong", "đốt"], ["cáo", "bắt gà"], ["gấu", "quật chó"], ["cọp", "vồ Thần Sét"], ["cóc", "đánh trống"]],
  dieu: dieu("phe cóc hay phe Trời?", ["Phe cóc", "Phe Trời"], [["cua", "Phe cóc"], ["gà", "Phe Trời"], ["ong", "Phe cóc"], ["Thần Sét", "Phe Trời"], ["cọp", "Phe cóc"], ["chó", "Phe Trời"]]),
  thu: [["Cóc đánh mấy hồi trống?", "ba", "một", "năm"], ["Dọc đường cóc gặp:", "cua, gấu, cọp, ong, cáo", "voi, khỉ, thỏ"], ["Trời dặn muốn mưa thì cóc:", "nghiến răng", "đánh trống"], ["Trời vui vẻ cho mưa ngay khi cóc mới đến.", false], ["Đây là truyện cổ Việt Nam.", true], ["“Trần gian” là:", "nơi con người sống", "nơi Trời ở"]]
});

B("2-4", {
  trang: 19, tacGia: "Theo Hà Nhi",
  mucTieu: ["Đọc đúng lời nhân vật trong truyện.", "Hiểu mỗi con vật gọi cây nấm một tên khác.", "Tìm từ có nghĩa giống nhau; hỏi – đáp Khi nào?"],
  hoi: ["Cây nấm giống cái gì?", "Cái ô.", "Cái mũ.", "Cái bàn."],
  doan: ["Trong bài, “những cái tên” là tên của:", "một cây nấm", "các bạn trong lớp"],
  tomTat: [["🌅", "Sáng: giun gọi nấm là chiếc bàn."], ["☀️", "Trưa: kiến gọi nấm là mái nhà."], ["🦋", "Chiều: bướm gọi nấm là chiếc mũ."], ["🐸", "Tối: ếch gọi nấm là ghế nhỏ."], ["🍄", "Đêm: nấm cười vì biết mình vẫn là nấm."]],
  luyenDoc: ["nghển cổ", "chang chang", "ngắm nghía", "đung đưa", "khúc khích"],
  tuNgu: [["nghển cổ", "vươn cao cổ lên", "🐛"], ["bí mật", "điều cần giữ kín", "🤫"]],
  hieu: [["Buổi sáng, ai đến bên nấm?", "giun đất", "kiến", "bướm"], ["Kiến gọi nấm là gì?", "mái nhà", "chiếc mũ", "ghế nhỏ"], ["Vì sao bướm thấy lạ?", "vì chiếc mũ lại có chân", "vì nấm biết bay"], ["Vì sao nấm có nhiều tên?", "mỗi con vật dùng nấm vào một việc khác nhau", "nấm đổi hình dạng thật"], ["Nấm cảm thấy thế nào?", "thú vị, vui", "buồn bã"]],
  hanh: [["Từ cùng nghĩa với “hiền lành”:", "hiền hậu", "xa tít", "gọn gàng"], ["Từ cùng nghĩa với “xa xôi”:", "xa tít", "gọn ghẽ", "yêu quý"], ["Từ cùng nghĩa với “trắng tinh”:", "trắng phau", "yêu mến"]],
  tap: [["Từ gần nghĩa với “xinh xắn”:", "xinh đẹp", "kì lạ"], ["Từ gần nghĩa với “kì lạ”:", "lạ lùng", "xanh mướt"], ["“Khi nào giun đất đến bên cây nấm?”", "Buổi sáng.", "Bên cây nấm."], ["Câu trả lời cho “Khi nào?” chỉ:", "thời gian", "nơi chốn"], ["“Yêu quý” cùng nghĩa với:", "yêu mến", "gọn gàng"], ["Ếch nhảy lên tán nấm để nghỉ.", true], ["Nấm tức giận vì bị gọi nhiều tên.", false]],
  baiTap: [["🗣️", "Đóng vai", "Cùng người thân đọc phân vai lời giun, kiến, bướm, ếch.", "Chiếc bàn…", "Mái nhà…"], ["✍️", "Kể hoạt động", "Viết 4 đến 5 câu kể việc trồng và chăm một cái cây.", "Đầu tiên…", "Sau đó…", "Cuối cùng…"]],
  lat: [["giun đất", "chiếc bàn"], ["kiến", "mái nhà"], ["bướm", "chiếc mũ"], ["ếch cốm", "ghế nhỏ"], ["hiền lành", "hiền hậu"], ["gọn gàng", "gọn ghẽ"]],
  dieu: dieu("giống nghĩa hay không?", ["Giống", "Khác"], [["yêu quý – yêu mến", "Giống"], ["xa – gần", "Khác"], ["xa tít – xa xôi", "Giống"], ["to – nhỏ", "Khác"], ["xinh xắn – xinh đẹp", "Giống"], ["ngày – đêm", "Khác"]]),
  thu: [["Buổi trưa trời thế nào?", "nắng chang chang", "mưa to"], ["Ếch đến vào lúc:", "tối", "sáng"], ["Trăng đêm màu:", "vàng", "đỏ"], ["Nấm biết mình vẫn là một cây nấm.", true], ["Giun gọi nấm là chiếc mũ.", false], ["Phiếu đọc sách ghi:", "ngày đọc, tên bài, tác giả", "giá tiền"]]
});

B("2-5", {
  trang: 23, tacGia: "Vương Trọng",
  mucTieu: ["Đọc bài thơ với giọng vui.", "Hiểu mỗi sự vật góp một việc cho ngày hội.", "Phân biệt iêu/ươu; viết hoa tên địa lí."],
  hoi: ["Con đã đi hội bao giờ chưa?", "Hội làng.", "Hội Trung thu.", "Hội trường."],
  doan: ["Đoán xem ai đến hội rừng xanh?", "các con vật, cây cối", "xe cộ"],
  tomTat: [["🥁", "Chim gõ kiến nổi mõ, gà rừng gọi mọi người."], ["🎶", "Tre trúc thổi sáo, khe suối gảy đàn, cây thay áo."], ["💃", "Công múa, khướu hát, kì nhông làm ảo thuật."], ["🎡", "Nấm đi hội, cọn nước đu quay."]],
  luyenDoc: ["gõ kiến", "lĩnh xướng", "ảo thuật", "cọn nước", "khướu"],
  tuNgu: [["mõ", "nhạc cụ bằng tre hoặc gỗ để điểm nhịp, báo hiệu", "🪘"], ["lĩnh xướng", "hát một mình một đoạn trước hoặc sau phần hát tập thể", "🎤"], ["cọn nước", "bánh xe tre quay nhờ sức nước, đưa nước lên ruộng", "🎡"]],
  hieu: [["Chim gõ kiến làm gì?", "nổi mõ", "múa", "thổi sáo"], ["Ai thổi nhạc sáo?", "tre, trúc", "khe suối", "công"], ["Công làm gì?", "dẫn đầu đội múa", "lĩnh xướng"], ["Kì nhông diễn ảo thuật bằng cách:", "thay đổi màu da", "biến mất"], ["Cọn nước được tả như đang:", "chơi trò đu quay", "ngủ say"]],
  hanh: [["Điền: bầy h…", "ươu", "iêu"], ["Điền: tiếng chim kh…", "ướu", "iếu"], ["Tên địa lí viết đúng:", "Ninh Bình", "Ninh bình", "ninh Bình"]],
  tap: [["Điền: mặt trời ch… tia nắng", "iếu", "ướu"], ["Âm thanh trong bài:", "tiếng mõ, tiếng sáo, tiếng đàn", "tiếng còi xe"], ["Tiếng suối được ví như:", "nhạc đàn", "tiếng trống"], ["Cây “thay áo” nghĩa là:", "ra lá mới", "mặc quần áo"], ["Tên tỉnh cần viết hoa:", "chữ cái đầu mỗi tiếng", "chỉ tiếng đầu"], ["Vườn quốc gia Cúc Phương là khu bảo tồn thiên nhiên.", true], ["Trong bài, khướu làm ảo thuật.", false]],
  baiTap: [["🗣️", "Nói về rừng", "Kể điều con biết về một khu rừng và cách bảo vệ rừng.", "Con biết rừng… qua…", "Trong rừng có…", "Chúng ta cần…"], ["💬", "Hỏi đáp", "Hỏi người thân: “Chim gõ kiến làm gì?” rồi đổi vai."]],
  lat: [["gõ kiến", "nổi mõ"], ["công", "múa"], ["khướu", "lĩnh xướng"], ["kì nhông", "ảo thuật"], ["khe suối", "gảy đàn"], ["nấm", "mang ô"]],
  dieu: dieu("con vật hay cây cối?", ["Con vật", "Cây cối"], [["công", "Con vật"], ["tre", "Cây cối"], ["khướu", "Con vật"], ["trúc", "Cây cối"], ["kì nhông", "Con vật"], ["cây gạo", "Cây cối"]]),
  thu: [["Bài thơ của:", "Vương Trọng", "Tô Hoài"], ["Ai gọi vòng quanh lúc sáng?", "gà rừng", "công"], ["Nấm mang gì đi hội?", "ô", "đàn"], ["Bài thơ tả ngày hội rất vui.", true], ["Cọn nước dùng để đưa nước lên ruộng.", true], ["Cuối bài, nấm nhìn thấy:", "cọn nước đang quay", "con hổ"]]
});

B("2-6", {
  trang: 27, tacGia: "Theo Vũ Tú Nam",
  mucTieu: ["Đọc nhấn giọng từ gợi tả.", "Hiểu vẻ đẹp cây gạo lúc ra hoa và khi hết hoa.", "Nhận biết so sánh; trả lời câu hỏi Ở đâu?"],
  hoi: ["Con thích cây nào nhất?", "Cây phượng.", "Cây bàng.", "Cây xoài."],
  doan: ["Cây gạo nở hoa màu:", "đỏ", "tím", "trắng"],
  tomTat: [["🌺", "Mùa xuân cây gạo đỏ rực, chim về ríu rít."], ["🐦", "Trên cây vui như ngày hội."], ["🌳", "Hết mùa hoa, cây xanh mát, trầm lặng, làm mốc cho đò về bến."]],
  luyenDoc: ["ríu rít", "sừng sững", "lóng lánh", "nặng trĩu", "trầm tư"],
  tuNgu: [["tuổi xuân", "tuổi của sự sinh sôi, phát triển", "🌱"], ["vãn", "bớt đi, không còn đông như trước", "🍂"], ["tiêu", "vật làm mốc để từ xa dễ thấy", "🚩"]],
  hieu: [["Từ xa nhìn, cây gạo giống:", "một tháp đèn khổng lồ", "một ngọn núi", "cái ô"], ["Hoa gạo được ví với:", "ngọn lửa hồng", "ánh trăng"], ["Búp nõn được ví với:", "ánh nến trong xanh", "ngọn lửa"], ["Vì sao nói có “ngày hội mùa xuân”?", "chim về rất đông, trò chuyện vui vẻ", "người ta mở hội dưới gốc"], ["Hết mùa hoa, cây gạo:", "xanh mát, đứng im, hiền lành", "khô héo"]],
  hanh: [["“Cây gạo như tháp đèn” — từ so sánh là:", "như", "cây", "đèn"], ["Câu có so sánh:", "Mắt mèo tròn như hòn bi ve.", "Mèo đang ngủ."], ["“Lũ chim sẻ trò chuyện ở đâu?”", "Trên vòm cây.", "Buổi sáng."]],
  tap: [["Câu trả lời cho “Ở đâu?” chỉ:", "nơi chốn", "thời gian"], ["“Hàng ngàn bông hoa là hàng ngàn ngọn lửa” so sánh bằng từ:", "là", "ngàn"], ["Từ chỉ đặc điểm:", "sừng sững", "chim", "gọi"], ["Sự vật giống nhau hình dạng:", "cây nấm – cái ô", "cái bàn – con cá"], ["Trăng tròn giống:", "quả bưởi", "cái thước"], ["Cây gạo làm mốc cho đò cập bến.", true], ["Cây gạo ra hoa vào mùa đông.", false]],
  baiTap: [["✍️", "Cảm xúc về một cảnh vật", "Viết 4 đến 5 câu: cảnh gì, đẹp thế nào, con cảm thấy ra sao.", "Trước nhà con có…", "Con rất thích vì…"], ["🔎", "Đặt câu so sánh", "Đặt 2 câu có hình ảnh so sánh.", "… như …"]],
  lat: [["bông hoa", "ngọn lửa"], ["búp nõn", "ánh nến"], ["cả cây", "tháp đèn"], ["sừng sững", "cao, to"], ["ríu rít", "tiếng chim"], ["vãn", "thưa bớt"]],
  dieu: dieu("Ở đâu? hay Khi nào?", ["Ở đâu?", "Khi nào?"], [["trên vòm cây", "Ở đâu?"], ["mùa xuân", "Khi nào?"], ["dưới đất", "Ở đâu?"], ["buổi trưa", "Khi nào?"], ["trước hiên nhà", "Ở đâu?"], ["đêm khuya", "Khi nào?"]]),
  thu: [["Tác giả bài “Cây gạo”:", "Vũ Tú Nam", "Vũ Hùng"], ["Loài chim được nhắc đến:", "chào mào, sáo", "đại bàng"], ["Cây gạo mỗi năm lại:", "trở lại tuổi xuân", "bị chặt đi"], ["Khi hết hoa, chim vẫn đông như cũ.", false], ["Bài có nhiều hình ảnh so sánh.", true], ["“Trầm tư” gợi vẻ:", "lặng lẽ, suy nghĩ", "ồn ào"]]
});

B("2-7", {
  trang: 32, tacGia: "Nguyễn Viết Bình",
  mucTieu: ["Đọc diễn cảm bài thơ “Mặt trời xanh của tôi”.", "Hiểu vì sao lá cọ được gọi là mặt trời xanh.", "Phân biệt r/d/gi."],
  hoi: ["Lá cọ giống cái gì?", "Cái quạt.", "Cái ô.", "Mặt trời."],
  doan: ["“Mặt trời xanh” trong bài là:", "lá cọ", "quả bóng xanh"],
  tomTat: [["🌧️", "Mưa trong rừng cọ nghe như thác, như gió."], ["🌿", "Trưa hè nằm trên cỏ nhìn trời qua lá."], ["🌼", "Gió ấm, hoa cọ vàng như hoa cau."], ["☀️", "Lá cọ xoè như tia nắng, là mặt trời xanh của tôi."]],
  luyenDoc: ["rừng cọ", "thác dội", "thảm cỏ", "xoè", "ngời ngời"],
  tuNgu: [["cọ", "cây họ dừa, lá to xoè như cái quạt", "🌴"], ["hoa cau", "hoa của cây cau, vàng nhạt", "🌼"]],
  hieu: [["Tiếng mưa trong rừng cọ được ví với:", "tiếng thác, tiếng gió", "tiếng trống"], ["Buổi trưa hè ở rừng cọ, ta có thể:", "gối đầu lên cỏ nhìn trời qua lá", "tắm biển"], ["Hoa cọ màu:", "vàng", "đỏ", "tím"], ["Vì sao lá cọ là “mặt trời xanh”?", "lá xoè tròn như toả tia nắng, màu xanh", "lá nóng như lửa"], ["Tác giả cảm nhận rừng cọ bằng:", "tai nghe, mắt nhìn, da cảm thấy gió", "chỉ bằng mũi"]],
  hanh: [["Điền: … biển", "rong", "dong"], ["Điền: … điểm", "dứt", "rứt"], ["Viết đúng:", "sầu riêng", "sầu diêng", "sầu giêng"]],
  tap: [["Viết đúng:", "trận gió", "trận dó"], ["“Như ào ào trận gió” là câu:", "so sánh âm thanh", "câu hỏi"], ["“Giống hệt như mặt trời” so sánh:", "lá cọ với mặt trời", "cỏ với trời"], ["Điền: thong …", "dong", "rong"], ["Từ chỉ đặc điểm:", "ngời ngời", "rừng", "nghe"], ["Tác giả rất yêu rừng cọ.", true], ["Lá cọ trong bài màu đỏ.", false]],
  baiTap: [["📖", "Học thuộc", "Học thuộc 3 khổ thơ đầu, đọc cho người thân nghe."], ["🗣️", "Kể chuyện", "Xem tranh trong sách, kể “Sự tích hoa mào gà”: gà tặng gì cho cây?", "Ngày xưa…", "Gà mái thấy…"]],
  lat: [["tiếng mưa", "như thác"], ["lá cọ", "mặt trời xanh"], ["hoa cọ", "vàng"], ["thảm cỏ", "gối đầu"], ["gió", "ấm"], ["rừng cọ", "yêu thương"]],
  dieu: dieu("r hay d?", ["r", "d"], [["…ong biển (rêu ngoài biển)", "r"], ["thong …ong", "d"], ["…ong chơi", "r"], ["…ỏng tai nghe", "d"], ["…ong rêu", "r"], ["bứt …ứt", "r"]]),
  thu: [["Bài thơ của:", "Nguyễn Viết Bình", "Trần Tâm"], ["Rừng cọ có cây:", "họ dừa, lá xoè", "lá kim nhọn"], ["“Ngời ngời” là:", "sáng đẹp", "tối om"], ["Tiếng mưa rừng cọ rất khẽ.", false], ["Bài thơ gọi rừng cọ thân thiết.", true], ["Sầu riêng là trái quý của miền:", "Nam", "Bắc"]]
});

B("2-8", {
  trang: 35, tacGia: "Theo Vũ Hùng",
  mucTieu: ["Đọc trôi chảy bài “Bầy voi rừng Trường Sơn”.", "Biết nơi ở, sinh hoạt và tình nghĩa của voi.", "Phân biệt từ chỉ sự vật và đặc điểm."],
  hoi: ["Con biết gì về con voi?", "Có vòi dài.", "Rất to.", "Thông minh."],
  doan: ["Trường Sơn là:", "dãy núi dọc miền Trung", "một con sông"],
  tomTat: [["⛰️", "Trường Sơn nhiều rừng rậm, suối, lau — xứ sở loài voi."], ["🐘", "Voi sống thành bầy, ăn khoẻ, đi kiếm ăn, tắm sông."], ["💞", "Voi thông minh, tình nghĩa, biết cứu nhau."]],
  luyenDoc: ["hoang vu", "tầng tầng lớp lớp", "lũng thũng", "rống", "sa bẫy"],
  tuNgu: [["tầng tầng lớp lớp", "rậm rạp, cao thấp nối tiếp", "🌲"], ["rống", "kêu to, vang và kéo dài", "📢"]],
  hieu: [["Xứ sở của loài voi là:", "rừng Trường Sơn", "biển", "thành phố"], ["Mỗi ngày một con voi ăn khoảng:", "150 ki-lô-gam cây cỏ", "15 ki-lô-gam", "5 ki-lô-gam"], ["Buổi trưa voi:", "trú nắng trong rừng rậm", "tắm sông"], ["Chiều xuống voi:", "đi tắm ở quãng sông vắng", "đi ngủ trong chuồng"], ["Khi một con sa bẫy, cả bầy:", "tìm cách cứu giúp", "bỏ đi"]],
  hanh: [["Từ chỉ sự vật:", "thác nước", "trắng xoá", "quanh co"], ["Từ chỉ đặc điểm:", "ngoằn ngoèo", "suối", "rừng"], ["“Voi tắm ở đâu?”", "Ở quãng sông vắng.", "Lúc chiều."]],
  tap: [["Thứ tự ý của bài:", "nơi ở – hoạt động – cảm nghĩ", "cảm nghĩ – nơi ở – hoạt động"], ["Từ chỉ đặc điểm:", "mênh mông", "núi", "ruộng"], ["Câu nêu đặc điểm:", "Ngọn núi sừng sững.", "Đây là ngọn núi."], ["Voi sống:", "thành từng bầy", "một mình"], ["“Gập ghềnh” dùng tả:", "đường núi", "quyển vở"], ["Voi là loài vật có tình nghĩa.", true], ["Rừng Trường Sơn có suối không bao giờ cạn.", true]],
  baiTap: [["✍️", "Cảnh em yêu", "Viết 4 đến 5 câu nêu tình cảm với một cảnh đẹp (núi, sông, thác…).", "Cảnh con thích là…", "Nổi bật nhất là…", "Con cảm thấy…"], ["🗣️", "Kể về voi", "Kể một ngày của bầy voi.", "Buổi sáng…", "Buổi trưa…", "Chiều xuống…"]],
  lat: [["vòi voi", "lấy thức ăn"], ["suối", "không cạn"], ["lau", "bát ngát"], ["hoa chuối", "rực đỏ"], ["sa bẫy", "cả bầy cứu"], ["rạng sáng", "voi rống"]],
  dieu: dieu("sự vật hay đặc điểm?", ["Sự vật", "Đặc điểm"], [["núi", "Sự vật"], ["sừng sững", "Đặc điểm"], ["thác", "Sự vật"], ["uốn lượn", "Đặc điểm"], ["rừng", "Sự vật"], ["trắng xoá", "Đặc điểm"]]),
  thu: [["Bài đọc theo:", "Vũ Hùng", "Vũ Tú Nam"], ["Một con voi đau, cả bầy:", "biếng ăn, ngơ ngác", "vui đùa"], ["Voi rống vào lúc:", "rạng sáng và chiều tà", "nửa đêm"], ["Voi ăn rất ít.", false], ["Sương phủ rừng Trường Sơn quanh năm.", true], ["Cần làm gì để bảo vệ voi?", "giữ rừng, không săn bắt", "chặt cây làm đường"]]
});
})();
