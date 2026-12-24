// Đạo đức bài 1–4, 6 (học kì 1). Câu hỏi tự soạn theo SGK.
// Bài 6: bản sách trong máy chỉ có trang mở đầu (mục tiêu), phần còn lại chưa đối chiếu.
(function () {
const B = window.MON_BAI, N = window.MON_NHOM;

B("dd-1", {
  mucTieu: ["Biết Quốc hiệu, Quốc kì, Quốc ca Việt Nam.", "Nghiêm trang khi chào cờ và hát Quốc ca."],
  hoi: ["Lúc chào cờ ở trường, con đứng và hát thế nào?", "Con đứng nghiêm.", "Con nhìn lên lá cờ.", "Con hát to, rõ."],
  doan: ["Quốc kì nước ta là:", "lá cờ đỏ sao vàng năm cánh", "lá cờ xanh có chim"],
  manh: [
    ["🇻🇳", "Ba điều cần biết", ["Quốc hiệu: Cộng hoà xã hội chủ nghĩa Việt Nam.", "Quốc kì: cờ đỏ, giữa có ngôi sao vàng năm cánh.", "Quốc ca: bài “Tiến quân ca” của nhạc sĩ Văn Cao."], ["Tác giả Quốc ca là:", "Văn Cao", "Phạm Tuyên"]],
    ["🧍", "Khi chào cờ", ["Chỉnh trang quần áo, bỏ mũ.", "Đứng thẳng, mắt nhìn Quốc kì.", "Hát to, rõ ràng; không nói chuyện, đùa nghịch."], ["Khi chào cờ, mắt con nhìn:", "Quốc kì", "bạn bên cạnh"]],
    ["❤️", "Vì sao phải nghiêm trang?", ["Thể hiện tình yêu Tổ quốc, niềm tự hào dân tộc."], ["Nghiêm trang chào cờ thể hiện:", "lòng yêu Tổ quốc", "sự sợ hãi"]]
  ],
  tap: [N("Xếp việc làm khi chào cờ.", ["Nên", "Không nên"], ["Đứng thẳng", "Bỏ mũ", "Hát rõ lời"], ["Nói chuyện riêng", "Đùa nghịch", "Ngồi xổm"]), { k: "noi", q: "Nối cho đúng.", cap: [["Quốc hiệu", "Cộng hoà xã hội chủ nghĩa Việt Nam"], ["Quốc kì", "cờ đỏ sao vàng"], ["Quốc ca", "Tiến quân ca"]] }, ["Ngôi sao trên Quốc kì có:", "5 cánh", "6 cánh", "4 cánh"], ["Bạn bảo “Tớ ngại ra chào cờ”, con khuyên:", "cùng ra chào cờ, đó là việc học sinh cần làm", "ở trong lớp chơi cũng được"], ["Chưa thuộc Quốc ca thì nên:", "tập cho thuộc", "không bao giờ hát"], ["Được vừa chào cờ vừa trêu bạn.", false], ["Ngôi sao ở giữa lá cờ màu vàng.", true]],
  lat: [["Quốc kì", "đỏ sao vàng"], ["Quốc ca", "Tiến quân ca"], ["Văn Cao", "nhạc sĩ"], ["chào cờ", "đứng nghiêm"], ["Quốc hiệu", "tên đầy đủ của nước"], ["sao vàng", "năm cánh"]],
  dieu: { ten: "Thả diều: nghiêm trang chưa?", chon: ["Đúng", "Sai"], cau: [["Đội mũ khi chào cờ", "Sai"], ["Đứng thẳng, nhìn cờ", "Đúng"], ["Cười đùa lúc hát Quốc ca", "Sai"], ["Chỉnh lại quần áo trước khi chào cờ", "Đúng"], ["Vừa ăn vừa chào cờ", "Sai"], ["Hát to, rõ", "Đúng"]] },
  thu: [["Quốc ca Việt Nam là bài:", "Tiến quân ca", "Lá cờ Việt Nam"], ["Nền Quốc kì màu:", "đỏ", "xanh", "vàng"], ["Tên đầy đủ của nước ta:", "Cộng hoà xã hội chủ nghĩa Việt Nam", "Việt Nam yêu dấu"], ["Nghe Quốc ca ở sân trường, con đứng nghiêm.", true], ["Chào cờ xong sớm thì được chạy ngay khi bạn còn hát.", false], ["Khi chào cờ, tay con:", "buông thẳng tự nhiên", "đút túi quần"]]
});

B("dd-2", {
  mucTieu: ["Nêu được vẻ đẹp đất nước, con người Việt Nam.", "Làm việc thể hiện tình yêu Tổ quốc.", "Tự hào là người Việt Nam."],
  hoi: ["Con thích cảnh đẹp nào của Việt Nam?", "Vịnh Hạ Long.", "Phố cổ Hội An.", "Cánh đồng quê em."],
  doan: ["Vịnh Hạ Long thuộc tỉnh:", "Quảng Ninh", "Cà Mau"],
  manh: [
    ["🏞️", "Đất nước đẹp", ["Ruộng bậc thang, vịnh Hạ Long, phố cổ Hội An.", "Cồng chiêng Tây Nguyên, Tết ở miền Tây."], ["Cồng chiêng là nét văn hoá của:", "Tây Nguyên", "Hà Nội"]],
    ["🤝", "Con người đẹp", ["Chăm chỉ lao động; dũng cảm giữ biển đảo.", "Biết chia sẻ, kính trọng thầy cô."], ["Quyên góp giúp vùng lũ thể hiện:", "tình thương yêu, đùm bọc", "sự lãng phí"]],
    ["🌱", "Việc em làm", ["Học tốt, bảo vệ thiên nhiên, giữ tiếng Việt.", "Tìm hiểu lịch sử, biết ơn người có công."], ["Việc em làm được ngay:", "trồng và chăm cây", "bẻ cành hoa"]]
  ],
  tap: [N("Việc nào thể hiện tình yêu Tổ quốc?", ["Nên", "Không nên"], ["Học tập tốt", "Thăm đài tưởng niệm", "Giới thiệu cảnh đẹp quê em"], ["Chê món ăn Việt", "Vứt rác ở danh lam thắng cảnh", "Ngại nói tiếng Việt"]), { k: "noi", q: "Nối cảnh đẹp với nơi.", cap: [["vịnh Hạ Long", "Quảng Ninh"], ["phố cổ Hội An", "Đà Nẵng"], ["cồng chiêng", "Tây Nguyên"], ["chợ hoa trên sông", "miền Tây Nam Bộ"]] }, ["Bạn nói “Quê mình nghèo, chẳng có gì đẹp”. Con sẽ:", "kể cho bạn những điều đẹp của quê", "đồng ý với bạn"], ["Bạn muốn cất đồ cũ làm kỉ niệm thay vì tặng bạn khó khăn. Con khuyên:", "chia sẻ đồ còn dùng được cho bạn", "vứt hết đi"], ["Còn nhỏ cũng thể hiện được tình yêu Tổ quốc.", true], ["Chỉ cần yêu gia đình, không cần yêu đất nước.", false]],
  lat: [["Hạ Long", "vịnh đảo đá"], ["Hội An", "phố cổ"], ["Trường Sa", "đảo xa"], ["cồng chiêng", "Tây Nguyên"], ["ruộng bậc thang", "vùng núi"], ["áo dài", "trang phục truyền thống"]],
  dieu: { ten: "Thả diều: tự hào hay chưa đúng?", chon: ["Tự hào", "Chưa đúng"], cau: [["Nói tiếng Việt thật tốt", "Tự hào"], ["Xấu hổ vì là người Việt", "Chưa đúng"], ["Vẽ cảnh đẹp quê hương", "Tự hào"], ["Khắc tên lên di tích", "Chưa đúng"], ["Đọc truyện về Bác Hồ", "Tự hào"], ["Bẻ cây ở công viên", "Chưa đúng"]] },
  thu: [["Đảo Trường Sa là của nước:", "Việt Nam", "nước khác"], ["Người bảo vệ biển đảo là:", "các chú bộ đội", "khách du lịch"], ["Thể hiện tình yêu Tổ quốc:", "bảo vệ thiên nhiên", "xả rác xuống biển"], ["Nước ta đang đổi mới: có thêm nhiều cầu, trường học đẹp.", true], ["Ước mơ làm hướng dẫn viên để giới thiệu quê hương là đáng quý.", true], ["Giới thiệu mình là người nước khác là tự hào dân tộc.", false]]
});

B("dd-3", {
  mucTieu: ["Biết việc làm quan tâm hàng xóm.", "Hiểu vì sao cần quan tâm.", "Đồng tình với việc tốt, không đồng tình với việc xấu."],
  hoi: ["Con quý bác hàng xóm nào? Vì sao?", "Bác hay giúp nhà con.", "Bác vui tính.", "Bạn hàng xóm chơi cùng con."],
  doan: ["Gặp bác hàng xóm, con:", "chào hỏi lễ phép", "quay mặt đi"],
  manh: [
    ["👋", "Việc làm quan tâm", ["Chào hỏi, chúc mừng ngày Tết.", "Hỏi thăm khi ốm đau, biếu quà quê.", "Xách đồ giúp người già."], ["Bà hàng xóm xách nặng, con:", "xách giúp một phần", "đứng nhìn"]],
    ["🏡", "Vì sao?", ["Hàng xóm ở gần, giúp nhau lúc khó khăn: tối lửa tắt đèn có nhau.", "Được quan tâm, ai cũng ấm lòng."], ["“Tắt lửa tối đèn có nhau” nói về:", "hàng xóm giúp nhau", "tiết kiệm điện"]],
    ["🤫", "Không làm phiền", ["Không ồn ào khi hàng xóm nghỉ, không bấm chuông trêu, không để rác trước cửa nhà người ta."], ["Bác hàng xóm đang ốm, con:", "giữ yên lặng", "rủ bạn hò hét trước sân"]]
  ],
  tap: [N("Xếp việc làm.", ["Đồng tình", "Không đồng tình"], ["Cho mượn đồ khi hàng xóm cần", "Tặng bạn đồ dùng học tập", "Động viên bác đang buồn"], ["Treo rác gần cổng nhà người khác", "Cười khi em bé hàng xóm ngã", "Bấm chuông trêu"]), ["Bạn rủ bấm chuông nhà cô hàng xóm để đùa, con:", "từ chối và khuyên bạn", "bấm cùng cho vui"], ["Bác hàng xóm nhờ trông em, bạn lại rủ đi xem phim. Con:", "nhận lời trông em, hẹn bạn lúc khác", "đi xem phim luôn"], ["Lan và Mai không chơi với bạn cùng xóm làm bạn buồn. Con sẽ:", "rủ cả ba cùng chơi", "kệ bạn"], ["Trong truyện cô chồn, được giúp đỡ, chồn mẹ thấy:", "khoẻ hơn, cảm động", "bực mình"], ["Chỉ giúp người đã từng giúp mình.", false], ["Trẻ em cũng quan tâm hàng xóm bằng việc vừa sức.", true]],
  lat: [["chào hỏi", "lễ phép"], ["hàng xóm ốm", "hỏi thăm"], ["quà quê", "biếu"], ["xách giúp", "người già"], ["giữ yên lặng", "khi người nghỉ"], ["ngày Tết", "chúc mừng"]],
  dieu: { ten: "Thả diều: nên hay không?", chon: ["Nên", "Không nên"], cau: [["Hỏi “Chân ông đỡ đau chưa ạ?”", "Nên"], ["Mở nhạc thật to buổi trưa", "Không nên"], ["Mang rau biếu cô hàng xóm", "Nên"], ["Hái trộm quả nhà bên", "Không nên"], ["Trông em giúp bác một lúc", "Nên"], ["Chế giễu người hàng xóm", "Không nên"]] },
  thu: [["Quan tâm hàng xóm bằng:", "lời nói, việc làm phù hợp", "tiền thật nhiều"], ["Láng giềng là người:", "ở gần nhà mình", "ở nước ngoài"], ["Hàng xóm có chuyện buồn, con:", "an ủi, động viên", "kể khắp nơi"], ["Chỉ cần không làm phiền là đủ, không cần quan tâm.", false], ["Quan tâm hàng xóm làm tình làng xóm gắn bó.", true], ["Đá bóng làm vỡ cửa kính nhà bên, con:", "xin lỗi và báo bố mẹ", "chạy trốn"]]
});

B("dd-4", {
  mucTieu: ["Biết biểu hiện của ham học hỏi.", "Hiểu lợi ích của ham học hỏi.", "Làm việc thể hiện ham học hỏi."],
  hoi: ["Khi chưa hiểu bài, con làm gì?", "Con hỏi cô.", "Con hỏi bố mẹ.", "Con đọc lại sách."],
  doan: ["Chưa hiểu bài, con nên:", "mạnh dạn hỏi", "giấu đi"],
  manh: [
    ["🔎", "Biểu hiện", ["Chú ý nghe giảng, mạnh dạn hỏi.", "Ham đọc sách, thích quan sát, tìm hiểu.", "Học nhóm, giúp nhau cùng học."], ["Việc thể hiện ham học hỏi:", "đọc thêm sách", "ngủ trong giờ học"]],
    ["🌟", "Lợi ích", ["Hiểu biết thêm, mau tiến bộ.", "Muốn biết phải hỏi, muốn giỏi phải học."], ["Ham học hỏi giúp con:", "mau tiến bộ", "kém đi"]],
    ["📜", "Gương Nguyễn Hiền", ["Nhà nghèo phải bỏ học, đi chăn trâu vẫn đứng ngoài lớp nghe giảng nhờ.", "Viết bài vào lá chuối khô; đỗ Trạng nguyên khi 13 tuổi."], ["Nguyễn Hiền viết bài vào:", "lá chuối khô", "máy tính"]]
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Ham học hỏi", "Chưa ham học hỏi"], ["Hỏi khi chưa hiểu", "Quan sát rồi làm theo mẹ", "Vui khi được đi thi để học bạn"], ["Sợ bị chê nên không hỏi", "Chưa làm đã bảo không làm được", "Chỉ xem ti vi cả ngày"]), ["Hết giờ mà còn thắc mắc, con:", "ghi lại để hỏi cô giờ ra chơi hoặc buổi sau", "quên luôn"], ["Thích đọc sách Toán nhưng không có tiền mua, con:", "mượn ở thư viện hoặc của bạn", "thôi không học nữa"], ["Bạn nói “Chỉ nên học người lớn tuổi”. Con nghĩ:", "học được cả ở bạn bè, em nhỏ", "bạn nói đúng"], ["Hỏi người khác là thiếu tự tin.", false], ["Quan sát kĩ cũng giúp học được điều hay.", true]],
  lat: [["hỏi", "điều chưa biết"], ["đọc sách", "mở rộng hiểu biết"], ["học nhóm", "giúp nhau"], ["Nguyễn Hiền", "Trạng nguyên 13 tuổi"], ["thư viện", "mượn sách"], ["quan sát", "nhìn kĩ, tìm hiểu"]],
  dieu: { ten: "Thả diều: tán thành hay không?", chon: ["Tán thành", "Không"], cau: [["Muốn biết phải hỏi", "Tán thành"], ["Hỏi nhiều là kém", "Không"], ["Đọc sách giúp hiểu biết hơn", "Tán thành"], ["Giỏi rồi không cần học nữa", "Không"], ["Học hỏi bạn bè là tốt", "Tán thành"], ["Gặp bài khó thì bỏ", "Không"]] },
  thu: [["“Muốn biết phải hỏi, muốn giỏi phải …”", "học", "chơi"], ["Ông Nguyễn Hiền ham học dù:", "nhà nghèo", "nhà rất giàu"], ["Người ham học hỏi:", "tích cực tìm hiểu", "ngại suy nghĩ"], ["Lì xì để mua sách là việc làm hay.", true], ["Chỉ cần chép bài bạn là tiến bộ.", false], ["Đang nghe cô giảng, con:", "chú ý, ghi nhớ", "vẽ bậy"]]
});

B("dd-6", {
  mucTieu: ["Biết biểu hiện tích cực hoàn thành nhiệm vụ.", "Hiểu vì sao cần tích cực.", "Làm đúng hạn, có chất lượng; nhắc bạn cùng làm."],
  hoi: ["Ở nhà và ở lớp, con được giao việc gì?", "Trực nhật.", "Sưu tầm tranh cho bài học.", "Quét nhà, dọn bàn."],
  doan: ["Được giao trực nhật, con:", "làm cẩn thận, đúng giờ", "trốn về trước"],
  manh: [
    ["✅", "Biểu hiện", ["Nhận việc vui vẻ, làm hết sức.", "Có kế hoạch, làm xong đúng hạn.", "Làm cẩn thận, không làm cho xong."], ["Làm việc có chất lượng là:", "làm cẩn thận, đạt yêu cầu", "làm qua loa"]],
    ["🗓️", "Lập kế hoạch", ["Việc gì trước, việc gì sau; khi nào xong.", "Làm xong thì kiểm tra lại."], ["Trước khi làm nhiều việc, con nên:", "sắp xếp việc trước sau", "làm lung tung"]],
    ["🤝", "Cùng nhau", ["Việc chung của nhóm: ai cũng góp phần.", "Nhắc bạn nhẹ nhàng, giúp khi bạn gặp khó."], ["Bạn cùng tổ quên trực nhật, con:", "nhắc bạn và cùng làm", "chê bạn thật to"]]
  ],
  tap: [N("Xếp vào đúng nhóm.", ["Tích cực", "Chưa tích cực"], ["Làm bài trước khi đi chơi", "Chuẩn bị đồ dùng từ tối", "Xung phong nhận việc"], ["Để mai rồi làm", "Đẩy việc cho bạn", "Làm cho xong"]), { k: "xep", q: "Sắp xếp các bước làm một nhiệm vụ.", cot: true, manh: ["Nhận nhiệm vụ", "Lên kế hoạch", "Thực hiện cẩn thận", "Kiểm tra lại"] }, ["Vì sao cần tích cực hoàn thành nhiệm vụ?", "để công việc tốt, mình tiến bộ, được tin cậy", "để trốn việc khác"], ["Gặp việc khó quá, con:", "cố gắng và nhờ người giúp", "bỏ dở"], ["Việc của nhóm để bạn giỏi làm hết.", false], ["Hoàn thành đúng hẹn là biết tôn trọng người khác.", true]],
  lat: [["kế hoạch", "việc trước, sau"], ["đúng hạn", "không để trễ"], ["chất lượng", "cẩn thận"], ["trực nhật", "làm sạch lớp"], ["nhắc bạn", "nhẹ nhàng"], ["kiểm tra", "xem lại"]],
  dieu: { ten: "Thả diều: tích cực chưa?", chon: ["Rồi", "Chưa"], cau: [["Tự soạn sách vở", "Rồi"], ["Đợi mẹ nhắc mấy lần mới làm", "Chưa"], ["Làm xong rồi xem lại", "Rồi"], ["Bỏ dở để đi chơi", "Chưa"], ["Giúp bạn hoàn thành việc nhóm", "Rồi"], ["Quét lớp qua loa", "Chưa"]] },
  thu: [["Nhiệm vụ của học sinh là:", "học tập và rèn luyện", "chỉ vui chơi"], ["Làm việc đúng kế hoạch là:", "đúng việc, đúng thời gian", "thích đâu làm đó"], ["Cô giao sưu tầm tranh, con:", "tìm và mang đến đúng hẹn", "bảo quên"], ["Đã nhận việc thì cố làm cho xong.", true], ["Làm nhanh cẩu thả vẫn là hoàn thành tốt.", false], ["Bạn nhờ nhắc việc, con:", "nhắc bạn", "mặc kệ"]]
});
})();
