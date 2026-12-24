// Tiếng Việt 3 – Bài 31, 32 và hai tuần ôn tập (tập một). Câu hỏi tự soạn; phần ôn tập tổng hợp từ các bài đã học.
(function () {
const B = window.TV_BAI;

B("1-31", {
  trang: 137, tacGia: "Theo Xuân Quỳnh",
  mucTieu: ["Đọc trôi chảy truyện “Người làm đồ chơi”.", "Hiểu tấm lòng của bạn nhỏ với bác Nhân.", "Biết trân trọng người lao động."],
  hoi: ["Con thích món đồ chơi nào nhất?", "Gấu bông.", "Tò he nặn bằng bột.", "Diều giấy."],
  doan: ["Đọc tên bài, con đoán truyện kể về ai?", "Người làm ra đồ chơi", "Người bán rau", "Chú lái xe"],
  tomTat: [["🎨", "Bác Nhân nặn đồ chơi bằng bột màu, trẻ con rất thích."], ["📉", "Đồ chơi nhựa nhiều, hàng của bác ế dần."], ["🏡", "Bác định về quê làm ruộng."], ["🐷", "Bạn nhỏ đập lợn đất, nhờ bạn mua giúp."], ["😊", "Bác vui vì biết vẫn còn nhiều bạn thích đồ chơi của mình."]],
  luyenDoc: ["sào nứa", "xúm lại", "thô nháp", "tinh nhanh", "suýt khóc", "nặn"],
  tuNgu: [["sào nứa", "cây nứa dài để cắm đồ chơi", "🎋"], ["xúm lại", "tụ lại đông quanh một chỗ", "👧"], ["đắt hàng", "bán được nhiều", "🛒"]],
  hieu: [["Bác Nhân làm nghề gì?", "Làm đồ chơi bằng bột màu", "Thợ may", "Làm ruộng"], ["Chi tiết nào cho thấy trẻ con rất thích đồ chơi của bác?", "Sào đồ chơi dựng ở đâu, các bạn xúm lại ở đó", "Bác có đôi tay đen sạm", "Bác ở cạnh nhà bạn nhỏ"], ["Vì sao bác Nhân muốn về quê?", "Vì ít người mua đồ chơi của bác", "Vì bác ghét làm đồ chơi", "Vì bác đi du lịch"], ["Bạn nhỏ đã bí mật làm gì?", "Đập lợn đất, nhờ các bạn mua giúp đồ chơi", "Giấu bột màu của bác", "Tự nặn đồ chơi đem bán"], ["Bạn nhỏ là người thế nào?", "Tốt bụng, biết quan tâm và nghĩ cho người khác", "Thích tiêu tiền", "Hay nghịch ngợm"]],
  hanh: [["Từ chỉ đặc điểm trong câu “Những con gà tinh nhanh, chăm chỉ.” là:", "tinh nhanh, chăm chỉ", "con gà", "những"], ["Câu “– Đừng, bác đừng về.” dùng dấu gạch ngang để:", "đánh dấu lời nói của nhân vật", "kết thúc câu", "liệt kê đồ vật"], ["Từ viết đúng chính tả:", "chăm chỉ", "trăm chỉ", "chăm trỉ"]],
  tap: [["Từ chỉ hoạt động:", "nặn", "bột", "xanh"], ["“Ngây thơ, chậm chạp” là từ chỉ:", "đặc điểm", "sự vật", "hoạt động"], ["Phiếu mượn sách cần ghi:", "họ tên người mượn, tên sách, tác giả", "món ăn em thích"], ["Điền từ: Bác Nhân rất vui với … của mình.", "công việc", "cái sào", "cổng nhà"], ["Trái nghĩa với “chậm chạp” là:", "nhanh nhẹn", "ngây thơ", "chăm chỉ"], ["Câu hỏi phải kết thúc bằng dấu chấm hỏi.", true], ["Đồ chơi của bác Nhân làm bằng nhựa.", false]],
  baiTap: [["🗣️", "Kể lại truyện", "Kể lại truyện theo 4 đoạn: nghề của bác – tâm sự – việc bạn nhỏ làm – buổi bán hàng cuối.", "Bác Nhân làm nghề…", "Bạn nhỏ đã đập lợn đất…"], ["✂️", "Đồ chơi của con", "Giới thiệu một đồ chơi con tự làm hoặc thích nhất.", "Đó là…", "Con làm bằng…", "Con thích vì…"]],
  lat: [["bột màu", "để nặn đồ chơi"], ["sào nứa", "cắm đồ chơi"], ["lợn đất", "để dành tiền"], ["tinh nhanh", "nhanh nhẹn"], ["thô nháp", "không mịn"], ["bác Nhân", "hàng xóm"]],
  dieu: { ten: "Thả diều: hoạt động hay đặc điểm?", chon: ["Hoạt động", "Đặc điểm"], cau: [["nặn", "Hoạt động"], ["đen sạm", "Đặc điểm"], ["đập", "Hoạt động"], ["ngây thơ", "Đặc điểm"], ["mua", "Hoạt động"], ["chăm chỉ", "Đặc điểm"]] },
  thu: [["Truyện “Người làm đồ chơi” rút gọn từ truyện của:", "Xuân Quỳnh", "Tô Hoài"], ["Sáng hôm ấy bạn nhỏ làm gì với món tiền?", "chia nhỏ, nhờ bạn cùng lớp mua", "mua kẹo"], ["Cuối truyện, bác Nhân cảm thấy:", "rất vui", "rất giận"], ["Về quê, bác vẫn định nặn đồ chơi để bán.", true], ["Bạn nhỏ muốn bác về quê ngay.", false], ["Truyện khuyên ta:", "biết yêu quý, quan tâm người lao động", "chỉ chơi đồ nhựa"]]
});

B("1-32", {
  trang: 140, tacGia: "Theo Truyện cổ tích Trung Quốc",
  mucTieu: ["Đọc đúng giọng truyện cổ tích.", "Hiểu Mã Lương dùng tài vẽ giúp người nghèo.", "Nhận biết hình ảnh so sánh âm thanh với âm thanh."],
  hoi: ["Nếu có một phép lạ, con muốn gì?", "Có cây bút thần.", "Bay được.", "Chữa bệnh cho mọi người."],
  doan: ["Đọc tên bài, con đoán cây bút ấy:", "có phép lạ", "bị hỏng"],
  tomTat: [["✏️", "Mã Lương rất thích vẽ, ước có cây bút."], ["🌙", "Trong mơ, cụ già cho em cây bút; tỉnh dậy bút vẫn còn."], ["🐟", "Em vẽ gì, vật ấy thành thật; em vẽ đồ giúp người nghèo."], ["😠", "Phú ông bắt em vẽ theo ý hắn, em không chịu."], ["🐎", "Em vẽ thang thoát ra, vẽ ngựa đi giúp người nghèo khắp nơi."]],
  luyenDoc: ["Mã Lương", "lấp lánh", "trườn xuống", "phú ông", "đầy tớ", "lò sưởi"],
  tuNgu: [["phú ông", "người đàn ông giàu ở nông thôn thời xưa", "💰"], ["đầy tớ", "người ở làm việc nhà cho nhà giàu thời xưa", "🧹"], ["ao ước", "mong muốn tha thiết", "🌠"]],
  hieu: [["Chi tiết nào cho thấy Mã Lương rất thích vẽ?", "Đi kiếm củi, cắt cỏ em đều tập vẽ", "Em hay ngủ mơ", "Em thích cưỡi ngựa"], ["Ai cho Mã Lương cây bút?", "Một cụ già tóc bạc trong giấc mơ", "Phú ông", "Thầy giáo"], ["Cây bút có gì lạ?", "Vẽ vật gì, vật ấy thành thật", "Không bao giờ hết mực", "Biết nói"], ["Mã Lương vẽ gì cho người nghèo?", "cày, cuốc và đồ dùng họ thiếu", "vàng bạc cho phú ông", "tranh để treo"], ["Vì sao Mã Lương không vẽ theo ý phú ông?", "Vì phú ông giàu mà còn tham lam", "Vì em hết bút", "Vì em không biết vẽ"]],
  hanh: [["Câu “Tiếng đàn róc rách như suối reo.” so sánh tiếng đàn với:", "tiếng suối reo", "tiếng chim", "tiếng chợ"], ["Từ so sánh trong câu trên là:", "như", "tiếng", "reo"], ["Từ ngữ thường dùng tả thành thị:", "tấp nập", "rộng mênh mông đồng lúa", "luỹ tre"]],
  tap: [["Sự vật thường thấy ở nông thôn:", "cánh đồng", "toà nhà cao tầng"], ["“Tiếng chim ríu ran như một cái chợ vừa mở” là câu:", "so sánh âm thanh", "câu hỏi"], ["Bức thư nên mở đầu bằng:", "địa điểm, ngày tháng và lời chào", "lời tạm biệt"], ["Phong bì thư cần ghi:", "người gửi, người nhận và địa chỉ", "điểm số"], ["Từ chỉ đặc điểm:", "thông minh", "vẽ", "cây bút"], ["Mã Lương dùng bút thần để làm giàu cho riêng mình.", false], ["Mã Lương là em bé thông minh.", true]],
  baiTap: [["✉️", "Viết thư", "Viết vài câu thăm hỏi một người bạn hoặc người thân ở xa.", "Địa điểm, ngày…", "… thân mến!", "Dạo này … có khoẻ không?"], ["🖌️", "Cây bút của con", "Nếu có bút thần, con vẽ gì giúp mọi người? Vì sao?", "Con sẽ vẽ… cho… vì…"]],
  lat: [["phú ông", "nhà giàu"], ["đầy tớ", "người ở"], ["thành thị", "tấp nập"], ["nông thôn", "yên bình"], ["như", "từ so sánh"], ["bút thần", "vẽ thành thật"]],
  dieu: { ten: "Thả diều: thành thị hay nông thôn?", chon: ["Thành thị", "Nông thôn"], cau: [["xe buýt đông đúc", "Thành thị"], ["con trâu gặm cỏ", "Nông thôn"], ["đèn giao thông", "Thành thị"], ["ruộng lúa chín vàng", "Nông thôn"], ["siêu thị", "Thành thị"], ["đống rơm", "Nông thôn"]] },
  thu: [["“Cây bút thần” là truyện cổ tích của nước:", "Trung Quốc", "Nhật Bản"], ["Bị nhốt đói rét, Mã Lương vẽ:", "bánh và lò sưởi", "vàng"], ["Em thoát ra ngoài nhờ:", "chiếc thang vẽ trên tường", "cửa sổ mở sẵn"], ["Cuối truyện, Mã Lương đi khắp nơi giúp người nghèo.", true], ["Phú ông là người tốt bụng.", false], ["Câu nào có so sánh?", "Tiếng suối trong như tiếng hát.", "Suối chảy qua làng."]]
});

B("1-on9", {
  mucTieu: ["Nhớ lại các bài đọc nửa đầu học kì 1.", "Ôn từ chỉ sự vật, hoạt động, đặc điểm.", "Ôn câu và dấu câu."],
  hoi: ["Trong các bài đã đọc, con nhớ nhất nhân vật nào?", "Con kể tên một nhân vật.", "Con kể một việc nhân vật đã làm."],
  doan: ["Trước khi ôn, con nên:", "mở lại vở, đọc lại bài", "cất sách đi"],
  tomTat: [["📦", "Từ chỉ sự vật: người, con vật, đồ vật, cây cối."], ["🏃", "Từ chỉ hoạt động: đọc, chạy, giúp."], ["🎨", "Từ chỉ đặc điểm: đỏ, cao, hiền."], ["⚖️", "So sánh: dùng từ như, là, tựa."], ["❓", "Câu kể, câu hỏi, câu khiến, câu cảm kết thúc bằng dấu phù hợp."]],
  luyenDoc: ["ngày khai trường", "lắng nghe", "rực rỡ", "náo nức"],
  tuNgu: [["sự vật", "người, con vật, đồ vật, cây cối…", "📦"], ["hoạt động", "việc làm, cử động", "🏃"], ["đặc điểm", "màu sắc, hình dáng, tính nết", "🎨"]],
  hieu: [["Từ chỉ sự vật:", "quyển vở", "viết", "xanh"], ["Từ chỉ hoạt động:", "quét", "cái chổi", "sạch"], ["Từ chỉ đặc điểm:", "chăm chỉ", "bạn bè", "học"], ["Câu nào có hình ảnh so sánh?", "Mặt trăng tròn như cái đĩa.", "Mặt trăng đã lên.", "Trăng ở trên trời."], ["Câu “Bạn đi đâu đấy” thiếu dấu:", "chấm hỏi", "chấm than", "phẩy"]],
  hanh: [["Câu khiến là câu:", "Con hãy đóng cửa lại nhé!", "Cửa đã đóng.", "Cửa mở chưa?"], ["Dấu phẩy đúng chỗ:", "Lan, Mai và Hà đi học.", "Lan Mai, và Hà đi, học."], ["Câu cảm là câu:", "Bông hoa đẹp quá!", "Bông hoa màu gì?"]],
  tap: [["Từ cùng nghĩa với “chăm chỉ”:", "siêng năng", "lười biếng"], ["Trái nghĩa với “ồn ào”:", "yên lặng", "náo nhiệt"], ["Sau dấu chấm phải viết hoa.", true], ["Tên người viết hoa chữ cái đầu mỗi tiếng.", true], ["“Chạy” là từ chỉ đặc điểm.", false], ["Từ viết đúng:", "dòng sông", "giòng sông"], ["Từ viết đúng:", "xinh xắn", "sinh sắn"]],
  baiTap: [["📖", "Đọc lại một bài", "Chọn một bài đã học, đọc to rồi nói điều con thích.", "Con đọc bài…", "Con thích nhất…"]],
  lat: [["sự vật", "bàn ghế"], ["hoạt động", "nhảy dây"], ["đặc điểm", "tím biếc"], ["so sánh", "như"], ["câu hỏi", "dấu ?"], ["câu cảm", "dấu !"]],
  dieu: { ten: "Thả diều: sự vật hay hoạt động?", chon: ["Sự vật", "Hoạt động"], cau: [["cái trống", "Sự vật"], ["vỗ tay", "Hoạt động"], ["con đường", "Sự vật"], ["tưới cây", "Hoạt động"], ["bông hoa", "Sự vật"], ["ca hát", "Hoạt động"]] },
  thu: [["Từ chỉ đặc điểm:", "vàng óng", "gặt lúa"], ["Câu nào đúng dấu câu?", "Hôm nay trời đẹp quá!", "Hôm nay trời đẹp quá?"], ["“Trẻ em như búp trên cành” so sánh trẻ em với:", "búp", "cành", "trời"], ["Câu hỏi dùng để hỏi điều chưa biết.", true], ["Câu kể kết thúc bằng dấu hỏi.", false], ["Từ viết đúng:", "trường học", "chường học"]]
});

B("1-on18", {
  mucTieu: ["Ôn các bài đọc học kì 1.", "Ôn từ ngữ, so sánh, câu và dấu câu.", "Chuẩn bị thi cuối học kì."],
  hoi: ["Con còn chưa chắc phần nào?", "Đọc hiểu.", "Chính tả.", "Viết đoạn văn."],
  doan: ["Khi làm bài đọc hiểu, con nên:", "đọc kĩ bài rồi mới trả lời", "đoán ngay đáp án"],
  tomTat: [["📚", "Đọc: rõ ràng, ngắt nghỉ đúng dấu câu."], ["🔎", "Đọc hiểu: tìm câu trả lời ngay trong bài."], ["✍️", "Chính tả: chú ý ch/tr, s/x, d/gi/r."], ["📝", "Viết đoạn: có câu mở đầu, vài câu kể, câu cảm nghĩ."], ["✉️", "Viết thư, phong bì thư đủ thông tin."]],
  luyenDoc: ["rực rỡ", "trầm hùng", "róc rách", "ríu ran"],
  tuNgu: [["so sánh", "đối chiếu hai sự vật có nét giống nhau", "⚖️"], ["cùng nghĩa", "nghĩa giống hoặc gần giống", "🤝"], ["trái nghĩa", "nghĩa ngược nhau", "↔️"]],
  hieu: [["Ai tìm ra người hát trong “Ngôi nhà trong cỏ”?", "cào cào, nhái bén, chuồn chuồn", "phú ông", "bác Nhân"], ["Bạn nhỏ đập lợn đất để giúp ai?", "bác Nhân", "Mã Lương", "dế than"], ["Cây bút thần giúp Mã Lương:", "vẽ vật thành thật", "bay lên trời", "đọc sách"], ["Câu nào so sánh âm thanh?", "Tiếng mưa rào rào như tiếng vỗ tay.", "Trời mưa rất to."], ["Câu “Ôi, biển đẹp quá!” là:", "câu cảm", "câu hỏi", "câu khiến"]],
  hanh: [["Đoạn văn nên bắt đầu bằng:", "câu giới thiệu điều muốn kể", "lời tạm biệt"], ["Cuối thư thường có:", "lời chúc, chữ kí", "tên bài hát"], ["Từ viết đúng:", "giúp đỡ", "dúp đỡ", "rúp đỡ"]],
  tap: [["Cùng nghĩa với “vui vẻ”:", "vui tươi", "buồn bã"], ["Trái nghĩa với “rộng”:", "hẹp", "to"], ["Từ chỉ đặc điểm:", "mênh mông", "cánh đồng"], ["Từ chỉ hoạt động:", "nặn", "đồ chơi"], ["Từ viết đúng:", "sạch sẽ", "xạch xẽ"], ["Từ viết đúng:", "che chở", "tre trở"], ["Tên riêng phải viết hoa.", true], ["Dấu hai chấm có thể báo hiệu lời nói của nhân vật.", true]],
  baiTap: [["📝", "Viết đoạn văn", "Viết 4 đến 5 câu kể về một người hàng xóm con quý.", "Gần nhà con có…", "Bác ấy…", "Con quý bác vì…"], ["✉️", "Viết thư", "Viết thư ngắn hỏi thăm ông bà.", "… ngày…", "Ông bà kính yêu!", "Cháu chúc ông bà…"]],
  lat: [["như", "so sánh"], ["rộng", "trái với hẹp"], ["siêng năng", "chăm chỉ"], ["câu khiến", "yêu cầu, đề nghị"], ["phong bì", "người gửi, người nhận"], ["đoạn văn", "viết liền mạch"]],
  dieu: { ten: "Thả diều: viết đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["cây tre", "Đúng"], ["con châu", "Sai"], ["dòng suối", "Đúng"], ["xân trường", "Sai"], ["gia đình", "Đúng"], ["ríu dan", "Sai"]] },
  thu: [["Đọc đúng là:", "ngắt nghỉ ở dấu câu", "đọc thật nhanh"], ["“Trăng tròn như quả bóng” có từ so sánh:", "như", "tròn"], ["Câu hỏi là:", "Em làm bài xong chưa?", "Em làm bài xong rồi."], ["Làm bài xong nên đọc lại để soát lỗi.", true], ["Viết đoạn văn không cần dấu chấm.", false], ["Từ chỉ sự vật:", "phong bì", "hỏi thăm", "thân mến"]]
});
})();
