// Âm nhạc học kì 1. Chỉ hỏi kiến thức, không chép lời bài hát; con hát theo sách hoặc theo cô giáo.
(function () {
const B = window.MON_BAI, N = window.MON_NHOM;

B("an-1", {
  mucTieu: ["Hát bài “Múa lân” vui, rộn ràng.", "Đọc bài nhạc số 1 với các nốt Đô – La.", "Biết dàn trống dân tộc."],
  hoi: ["Con đã xem múa lân bao giờ chưa? Vào dịp nào?", "Tết Trung thu.", "Lễ hội.", "Khai trương."],
  doan: ["Bài hát “Múa lân” gợi không khí đêm:", "rằm tháng Tám", "Giáng sinh"],
  manh: [
    ["🦁", "Bài hát Múa lân", ["Nhạc và lời: Y Vân – Phùng Sửu.", "Hát vui tươi, rộn ràng; vỗ tay theo nhịp, gõ đệm theo phách."], ["Bài “Múa lân” hát với tình cảm:", "vui tươi, rộn ràng", "buồn, chậm"]],
    ["🎼", "Bài đọc nhạc số 1", ["Các nốt: Đô, Rê, Mi, Pha, Son, La.", "Vừa đọc vừa làm kí hiệu bàn tay."], ["Nốt đứng sau Đô là:", "Rê", "Son", "La"]],
    ["🥁", "Dàn trống dân tộc", ["Gồm trống cái và các trống con.", "Mặt trống bằng da, tang trống bằng gỗ, gõ bằng dùi.", "Âm thanh giòn giã, sôi động."], ["Mặt trống làm bằng:", "da", "thuỷ tinh", "giấy"]]
  ],
  tap: [{ k: "xep", q: "Xếp các nốt từ thấp đến cao.", manh: ["Đô", "Rê", "Mi", "Pha", "Son", "La"] }, { k: "noi", q: "Nối cho đúng.", cap: [["mặt trống", "da"], ["tang trống", "gỗ"], ["dùi", "để gõ"], ["Múa lân", "Trung thu"]] }, ["“Nổi trống lên các bạn ơi!” là bài của nhạc sĩ:", "Phạm Tuyên", "Văn Cao"], ["Trống là nhạc cụ:", "gõ", "thổi", "kéo đàn"], ["Trong dàn trống có trống cái và trống con.", true], ["Bài đọc nhạc số 1 không có nốt Đô.", false]],
  lat: [["trống cái", "trống to"], ["trống con", "trống nhỏ"], ["Y Vân", "Múa lân"], ["Đô Rê Mi", "nốt nhạc"], ["vỗ tay", "giữ nhịp"], ["rằm tháng Tám", "Trung thu"]],
  dieu: { ten: "Thả diều: nhạc cụ hay nốt nhạc?", chon: ["Nhạc cụ", "Nốt nhạc"], cau: [["Trống", "Nhạc cụ"], ["Son", "Nốt nhạc"], ["Thanh phách", "Nhạc cụ"], ["Mi", "Nốt nhạc"], ["Song loan", "Nhạc cụ"], ["La", "Nốt nhạc"]] },
  thu: [["Bài đọc nhạc số 1 đọc theo:", "kí hiệu bàn tay", "kí hiệu bàn chân"], ["Người ta gõ trống bằng:", "dùi", "thìa"], ["Nốt đứng giữa Mi và Son:", "Pha", "Rê"], ["Dàn trống dân tộc là âm nhạc truyền thống Việt Nam.", true], ["“Múa lân” là bài hát ru.", false], ["Nốt Son đứng ngay sau nốt:", "Pha", "Mi"]]
});

B("an-2", {
  mucTieu: ["Hát Quốc ca đúng, nghiêm trang.", "Nghe bài “Ca ngợi Tổ quốc”.", "Chơi nhạc cụ ma-ra-cát."],
  hoi: ["Con hát Quốc ca khi nào?", "Chào cờ đầu tuần.", "Lễ khai giảng.", "Ngày lễ lớn."],
  doan: ["Tác giả bài “Quốc ca Việt Nam” là:", "Văn Cao", "Hoàng Vân"],
  manh: [
    ["🇻🇳", "Quốc ca", ["Nhạc và lời: Văn Cao (bài “Tiến quân ca”).", "Nhịp đi, hùng mạnh.", "Đứng nghiêm trang khi hát."], ["Quốc ca hát với tính chất:", "hùng mạnh", "ru êm"]],
    ["🎧", "Nghe nhạc", ["“Ca ngợi Tổ quốc” – nhạc và lời Hoàng Vân.", "Nghe, cảm nhận và vận động theo nhịp."], ["“Ca ngợi Tổ quốc” của nhạc sĩ:", "Hoàng Vân", "Phạm Tuyên"]],
    ["🪇", "Ma-ra-cát", ["Gồm bầu rỗng chứa hạt nhỏ và tay cầm.", "Thường chơi theo cặp, lắc bằng tay."], ["Ma-ra-cát kêu khi ta:", "lắc", "thổi"]]
  ],
  tap: [{ k: "noi", q: "Nối tác giả với bài.", cap: [["Văn Cao", "Quốc ca Việt Nam"], ["Hoàng Vân", "Ca ngợi Tổ quốc"], ["Lưu Hữu Phước", "Lên đàng"]] }, ["Bên trong bầu ma-ra-cát có:", "các hạt nhỏ", "nước"], ["Ma-ra-cát thường dùng mấy chiếc?", "một cặp (2 chiếc)", "một chùm 10 chiếc"], ["Quốc ca được hát khi:", "chào cờ", "đi ngủ"], ["Hát Quốc ca phải đứng nghiêm.", true], ["Ma-ra-cát là nhạc cụ thổi.", false]],
  lat: [["Quốc ca", "Tiến quân ca"], ["ma-ra-cát", "lắc"], ["hạt nhỏ", "trong bầu rỗng"], ["Văn Cao", "nhạc sĩ"], ["đứng nghiêm", "khi hát Quốc ca"], ["nhịp đi", "hành khúc"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["Vừa hát Quốc ca vừa đùa", "Sai"], ["Ma-ra-cát chơi bằng cách lắc", "Đúng"], ["Quốc ca của Hoàng Vân", "Sai"], ["Quốc ca hát hùng mạnh", "Đúng"], ["Ma-ra-cát có dây đàn", "Sai"], ["Ma-ra-cát có tay cầm", "Đúng"]] },
  thu: [["“Tiến quân ca” chính là:", "Quốc ca Việt Nam", "bài hát ru"], ["Nhạc cụ có bầu rỗng chứa hạt:", "ma-ra-cát", "trai-en-gô"], ["Khi nghe Quốc ca, con:", "đứng nghiêm", "chạy nhảy"], ["Ma-ra-cát thuộc nhạc cụ gõ đệm.", true], ["Quốc ca hát thật chậm như ru.", false], ["“Lên đàng” là bài của:", "Lưu Hữu Phước", "Y Vân"]]
});

B("an-3", {
  mucTieu: ["Hát bài “Vui đến trường” rộn ràng.", "Đọc bài nhạc số 2.", "Nghe bài “Đi học”."],
  hoi: ["Sáng đến trường con thấy thế nào?", "Vui.", "Háo hức.", "Muốn gặp bạn."],
  doan: ["Bài “Vui đến trường” hát với tính chất:", "rộn ràng, vui tươi", "buồn bã"],
  manh: [
    ["🎒", "Vui đến trường", ["Nhạc và lời: Lê Quốc Thắng.", "Hát kết hợp vỗ tay, vận động cơ thể, hát nối tiếp."], ["Bài hát “Vui đến trường” của:", "Lê Quốc Thắng", "Văn Cao"]],
    ["🎼", "Bài đọc nhạc số 2", ["Đủ các nốt: Đô, Rê, Mi, Pha, Son, La, Si, Đố.", "Đố cao hơn Đô."], ["Nốt đứng sau La là:", "Si", "Pha"]],
    ["🌲", "Nghe bài Đi học", ["Nhạc: Bùi Đình Thảo; thơ: Hoàng Minh Chính.", "Kể chuyện bạn nhỏ miền núi đến trường."], ["Cảnh trong bài “Đi học” là:", "đường rừng miền núi", "bãi biển"]]
  ],
  tap: [{ k: "xep", q: "Xếp các nốt từ thấp đến cao.", manh: ["Đô", "Rê", "Mi", "Pha", "Son", "La", "Si", "Đố"] }, { k: "noi", q: "Nối bài hát với người viết nhạc.", cap: [["Vui đến trường", "Lê Quốc Thắng"], ["Đi học", "Bùi Đình Thảo"], ["Múa lân", "Y Vân – Phùng Sửu"]] }, ["Nốt Đố so với nốt Đô thì:", "cao hơn", "thấp hơn"], ["Trong bài “Đi học”, hằng ngày bạn nhỏ đi đâu?", "đến lớp", "ra chợ"], ["Hát nối tiếp là các nhóm lần lượt hát từng câu.", true], ["Nốt Si đứng trước nốt La.", false]],
  lat: [["Si", "sau La"], ["Đố", "nốt cao"], ["vỗ tay", "gõ đệm"], ["Đi học", "Bùi Đình Thảo"], ["hát nối tiếp", "lần lượt"], ["tem-bơ-rin", "trống lục lạc"]],
  dieu: { ten: "Thả diều: thấp hơn hay cao hơn Son?", chon: ["Thấp hơn", "Cao hơn"], cau: [["Đô", "Thấp hơn"], ["La", "Cao hơn"], ["Rê", "Thấp hơn"], ["Si", "Cao hơn"], ["Mi", "Thấp hơn"], ["Đố", "Cao hơn"]] },
  thu: [["Có bao nhiêu tên nốt khác nhau (Đô đến Si)?", "7", "5", "10"], ["Đọc nhạc to dần nghĩa là:", "âm thanh mỗi lúc một to", "mỗi lúc một nhỏ"], ["Bạn nhỏ trong “Đi học” sống ở:", "miền núi", "thành phố"], ["Vận động cơ thể giúp giữ nhịp khi hát.", true], ["“Vui đến trường” hát thật buồn.", false], ["Nốt đứng trước Rê là:", "Đô", "Mi"]]
});

B("an-4", {
  mucTieu: ["Hát bài “Khúc nhạc trên nương xa”.", "Gõ tiết tấu bằng nhạc cụ gõ.", "Biết hát ru."],
  hoi: ["Ở nhà ai hay hát ru? Con nghe câu nào?", "Bà.", "Mẹ.", "Con nghe trên ti vi."],
  doan: ["Những câu hát đưa em bé vào giấc ngủ gọi là:", "hát ru", "hò kéo lưới"],
  manh: [
    ["🌄", "Khúc nhạc trên nương xa", ["Nhạc và lời: Hoàng Lân, dựa theo dân ca Gia-rai.", "Vừa phải, nhịp nhàng; có tiếng suối, tiếng đàn t’rưng."], ["Bài hát dựa theo dân ca:", "Gia-rai", "Thái"]],
    ["🎋", "Đàn t’rưng", ["Làm bằng các ống tre, nứa; gõ bằng dùi.", "“Suối đàn t’rưng” gợi núi rừng Tây Nguyên."], ["Đàn t’rưng làm bằng:", "ống tre nứa", "sắt"]],
    ["🍼", "Hát ru", ["Vùng nào cũng có hát ru; lời khác nhau nhưng đều nhẹ nhàng, âu yếm.", "Bắc Bộ hay mở đầu “À ơi”, Nam Bộ “Ầu ơ”."], ["Hát ru Nam Bộ thường mở đầu bằng:", "Ầu ơ", "Bùng bùng"]]
  ],
  tap: [["Hát ru có tính chất:", "nhẹ nhàng, êm ái", "dồn dập"], ["“Ru em” là dân ca:", "Xê-đăng", "Quan họ"], { k: "noi", q: "Nối nhạc cụ với cách chơi.", cap: [["ma-ra-cát", "lắc"], ["đàn t’rưng", "gõ vào ống tre"], ["thanh phách", "gõ hai thanh vào nhau"], ["sáo", "thổi"]] }, N("Nhạc cụ nào con gõ đệm được trong lớp?", ["Nhạc cụ gõ", "Không phải"], ["Thanh phách", "Song loan", "Trống nhỏ", "Tem-bơ-rin"], ["Cái gối", "Quyển vở", "Cái lược"]), ["Đàn t’rưng gắn với Tây Nguyên.", true], ["Hát ru để đánh thức em bé.", false]],
  lat: [["t’rưng", "ống tre"], ["À ơi", "ru Bắc Bộ"], ["Ầu ơ", "ru Nam Bộ"], ["Hoàng Lân", "nương xa"], ["song loan", "gõ nhịp"], ["Gia-rai", "Tây Nguyên"]],
  dieu: { ten: "Thả diều: hát ru hay bài vui?", chon: ["Hát ru", "Bài vui"], cau: [["Nhẹ nhàng đưa nôi", "Hát ru"], ["Rộn ràng trống lân", "Bài vui"], ["Mở đầu “À ơi”", "Hát ru"], ["Vừa hát vừa nhảy sạp", "Bài vui"], ["Giúp em bé ngủ", "Hát ru"], ["Cổ vũ hội thao", "Bài vui"]] },
  thu: [["Nhạc sĩ viết “Khúc nhạc trên nương xa”:", "Hoàng Lân", "Hoàng Vân"], ["Hát ru thể hiện:", "tình yêu thương", "sự giận dỗi"], ["Gõ mạnh – nhẹ giúp:", "nhận ra phách mạnh, phách nhẹ", "hát to hơn"], ["Lời hát ru các vùng đều giống hệt nhau.", false], ["“Suối đàn t’rưng” là một bản nhạc để nghe.", true], ["Nương rẫy thường ở:", "vùng núi", "ngoài biển"]]
});

B("an-5", {
  mucTieu: ["Ôn ba bài hát và hai bài đọc nhạc.", "Gõ đúng tiết tấu.", "Biết các hình thức biểu diễn."],
  hoi: ["Con thích bài hát nào nhất trong học kì 1?", "Múa lân.", "Vui đến trường.", "Khúc nhạc trên nương xa."],
  doan: ["Một người hát gọi là:", "đơn ca", "tốp ca"],
  manh: [
    ["🎤", "Cách biểu diễn", ["Đơn ca: một người.", "Tốp ca: một nhóm.", "Hát kết hợp gõ đệm hoặc vận động."], ["Một nhóm bạn cùng hát là:", "tốp ca", "đơn ca"]],
    ["🎵", "Bài hát đã học", ["Múa lân, Quốc ca Việt Nam, Vui đến trường, Khúc nhạc trên nương xa."], ["Bài nói về đêm rằm tháng Tám:", "Múa lân", "Vui đến trường"]],
    ["🪘", "Nhạc cụ đã biết", ["Thanh phách, song loan, trống nhỏ, tem-bơ-rin, trai-en-gô, ma-ra-cát."], ["Nhạc cụ hình tam giác:", "trai-en-gô", "song loan"]]
  ],
  tap: [{ k: "noi", q: "Nối bài hát với tác giả.", cap: [["Múa lân", "Y Vân – Phùng Sửu"], ["Quốc ca Việt Nam", "Văn Cao"], ["Vui đến trường", "Lê Quốc Thắng"], ["Khúc nhạc trên nương xa", "Hoàng Lân"]] }, { k: "xep", q: "Xếp các nốt từ thấp đến cao.", manh: ["Đô", "Rê", "Mi", "Pha", "Son", "La", "Si"] }, N("Đơn ca hay tốp ca?", ["Đơn ca", "Tốp ca"], ["Mình Mi hát", "Một bạn biểu diễn"], ["Cả tổ cùng hát", "Năm bạn hát chung"]), ["Đọc nhạc có thể kết hợp:", "kí hiệu bàn tay", "vẽ tranh bằng chân"], ["Ma-ra-cát là nhạc cụ có dây.", false], ["Gõ đệm giúp hát đều nhịp.", true]],
  lat: [["đơn ca", "một người"], ["tốp ca", "một nhóm"], ["tam giác", "trai-en-gô"], ["hai thanh tre", "thanh phách"], ["lắc", "ma-ra-cát"], ["kí hiệu bàn tay", "đọc nhạc"]],
  dieu: { ten: "Thả diều: bài hát hay nhạc cụ?", chon: ["Bài hát", "Nhạc cụ"], cau: [["Múa lân", "Bài hát"], ["Thanh phách", "Nhạc cụ"], ["Vui đến trường", "Bài hát"], ["Tem-bơ-rin", "Nhạc cụ"], ["Quốc ca", "Bài hát"], ["Trai-en-gô", "Nhạc cụ"]] },
  thu: [["Phách mạnh thì con gõ:", "mạnh hơn", "không gõ"], ["Bài hát cần đứng nghiêm:", "Quốc ca", "Múa lân"], ["Nốt cao nhất trong Đô – Son – Mi:", "Son", "Đô", "Mi"], ["Trước khi biểu diễn nên tập nhiều lần.", true], ["Tốp ca chỉ có một người.", false], ["Trống nhỏ thuộc:", "nhạc cụ gõ", "nhạc cụ thổi"]]
});
})();
