// Tiếng Việt 3 – Bài 29, 30 (SGK tập một, trang 129–136). Câu hỏi tự soạn theo bài đọc.
(function () {
  const chon = (q, dung, ...sai) => ({ k: "chon", q, o: [dung, ...sai], a: 0 });
  const go = (q, ...a) => ({ k: "go", q, a });
  const dungSai = (q, d) => ({ k: "chon", q, o: ["Đúng", "Sai"], a: d ? 0 : 1 });

  window.BAI_HOC["1-29"] = {
    mucTieu: ["Đọc trôi chảy, đọc đúng giọng các nhân vật trong truyện “Ngôi nhà trong cỏ”.", "Hiểu các bạn nhỏ đã giúp dế than thế nào.", "Biết quan tâm, giúp đỡ hàng xóm."],
    khoiDong: {
      cauHoi: "Nếu nghe thấy tiếng hát rất hay mà không biết của ai, con sẽ làm gì?",
      goiY: ["Con đi tìm xem ai hát.", "Con hỏi các bạn xung quanh.", "Con đứng lại nghe cho hết bài."],
      doanNhanh: [chon("Nhan đề “Ngôi nhà trong cỏ” cho con đoán ngôi nhà ở đâu?", "Ở giữa đám cỏ", "Ở trên ngọn cây cao", "Ở dưới đáy hồ")]
    },
    khamPha: {
      trangDoc: 129, tacGia: "Theo Lý Lan",
      tomTat: [["🎵", "Cào cào, nhái bén nghe thấy tiếng hát “re re re”."], ["🔎", "Ba bạn rủ nhau đi tìm người hát."], ["🪲", "Đó là dế than, vừa xây nhà vừa hát."], ["🤝", "Các bạn khen dế than và làm quen."], ["🏠", "Cả bốn bạn cùng xây xong ngôi nhà dưới ô nấm."]],
      luyenDoc: ["cào cào", "nhái bén", "chuồn chuồn", "nghển đầu", "say sưa", "láng giềng"],
      tuNgu: [["tràng", "chuỗi âm thanh phát ra liên tục", "👏"], ["nghển đầu", "vươn cao đầu lên", "🦒"], ["láng giềng", "người ở nhà bên cạnh, như hàng xóm", "🏘️"]]
    },
    hieuBai: [
      chon("Sáng sớm, điều gì làm cào cào và nhái bén chú ý?", "Một tràng tiếng hát “re re re” vang lên", "Một cơn mưa to ập đến", "Một cây nấm mới mọc"),
      chon("Đi tìm tiếng hát, các bạn phát hiện ra điều gì?", "Dế than đang xây nhà và hát", "Cào cào đang hát trên cành", "Nhái bén hát dưới ao"),
      chon("Chi tiết nào cho thấy cuộc gặp rất thân mật?", "Các bạn vỗ tay, tự giới thiệu và khen dế than", "Dế than trốn vào trong đất", "Các bạn chỉ đứng nhìn rồi đi"),
      chon("Các bạn đã giúp dế than việc gì?", "Xây ngôi nhà bằng đất", "Tập hát bài mới", "Đi tìm thức ăn"),
      { k: "xep", q: "Xếp các việc theo đúng thứ tự trong truyện.", cot: true, manh: ["Nghe thấy tiếng hát", "Rủ nhau đi tìm", "Gặp dế than", "Cùng xây nhà"] },
      { k: "mo", q: "Con nghĩ gì về việc các bạn giúp đỡ dế than?", goiY: "Các bạn rất tốt bụng. Hàng xóm nên quan tâm, giúp đỡ nhau, việc khó sẽ xong nhanh và vui hơn." }
    ],
    thucHanh: {
      cau: [
        chon("Chọn từ viết đúng:", "xinh xắn", "sinh sắn"),
        chon("Chọn từ viết đúng:", "ngôi sao", "ngôi xao"),
        chon("Chọn từ viết đúng:", "xào rau", "sào rau"),
        chon("Chọn từ viết đúng:", "con sáo", "con xáo"),
        chon("Trong truyện, “láng giềng” có nghĩa giống từ nào?", "hàng xóm", "họ hàng", "người lạ"),
        { k: "nhom", q: "Xếp các từ vào đúng nhóm.", nhom: ["Chỉ con vật", "Chỉ hoạt động"], muc: [["cào cào", 0], ["nhảy", 1], ["chuồn chuồn", 0], ["hát", 1], ["dế than", 0], ["xây", 1]] }
      ]
    },
    luyenTap: [
      chon("Truyện “Ngôi nhà trong cỏ” do ai viết (theo sách)?", "Lý Lan", "Sơn Tùng", "Tô Hoài"),
      chon("Lúc đầu, cào cào và nhái bén đang làm gì?", "Tập nhảy xa", "Xây nhà", "Tìm thức ăn"),
      chon("Chuồn chuồn đậu ở đâu?", "Trên nhánh cỏ may", "Trên ô nấm", "Trên lá sen"),
      chon("Dế than tự nhận mình là gì?", "Thợ đào đất", "Ca sĩ", "Thợ may"),
      chon("Ngôi nhà được xây bằng gì?", "Đất", "Gỗ", "Lá"),
      chon("Ngôi nhà xây ở đâu?", "Dưới ô nấm giữa vùng cỏ", "Bên bờ suối", "Trên cành cây"),
      dungSai("Nhái bén là người đã hát “re re re”.", false),
      dungSai("Dế than ngượng ngùng khi được khen.", true),
      chon("“Say sưa” gần nghĩa với từ nào?", "mải mê", "buồn bã", "vội vàng"),
      chon("Câu nào là câu hỏi?", "Có phải cào cào hát không?", "Tiếng hát của bạn hay quá!", "Dế than đang xây nhà."),
      chon("Câu “Tiếng hát của bạn hay quá!” là câu gì?", "Câu cảm", "Câu hỏi", "Câu khiến"),
      chon("Trong câu “Mặt đất đen ẩm ướt.”, từ chỉ đặc điểm là:", "ẩm ướt", "mặt đất", "đất")
    ],
    baiTap: [
      { icon: "🗣️", ten: "Kể lại câu chuyện", yeuCau: "Kể cho bố mẹ nghe, rồi viết 4–6 câu kể lại truyện “Ngôi nhà trong cỏ”.", goiY: ["Ai nghe thấy tiếng hát?", "Các bạn tìm thấy ai?", "Các bạn làm gì giúp bạn?"], cham: { kieu: "doan", min: 4, max: 8, tuKhoa: ["cào cào", "nhái bén", "dế than", "hát", "nhà"] } }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: tìm từ gần nghĩa", cap: [["láng giềng", "hàng xóm"], ["mừng rỡ", "vui sướng"], ["say sưa", "mải mê"], ["xinh xắn", "đẹp đẽ"], ["giúp đỡ", "hỗ trợ"], ["ngượng ngùng", "thẹn thùng"]] },
      thaDieu: { ten: "Thả diều: s hay x?", chon: ["s", "x"], cau: [["…áng sớm", "s"], ["…inh xắn", "x"], ["…ay sưa", "s"], ["…ây nhà", "x"], ["…a tít", "x"], ["ngôi …ao", "s"], ["…úm lại", "x"], ["hoa …en", "s"]] }
    },
    kiemTra: [
      chon("Ai là người hát trong truyện?", "Dế than", "Cào cào", "Chuồn chuồn"),
      chon("Mấy bạn cùng đi tìm tiếng hát?", "Ba bạn", "Hai bạn", "Bốn bạn"),
      chon("Câu chuyện khen điều gì?", "Tình làng xóm, biết giúp đỡ nhau", "Tài nhảy xa", "Việc đi chơi xa"),
      chon("“Nghển đầu” nghĩa là:", "vươn cao đầu lên", "cúi đầu xuống", "lắc đầu"),
      chon("Chọn từ viết đúng:", "sáng sớm", "xáng xớm"),
      chon("Từ nào là từ chỉ hoạt động?", "xây", "đen", "nấm")
    ]
  };

  window.BAI_HOC["1-30"] = {
    mucTieu: ["Đọc trôi chảy bài “Những ngọn hải đăng”.", "Hiểu ích lợi của hải đăng và công việc của người canh giữ.", "Biết ơn những người canh giữ biển đảo."],
    khoiDong: {
      cauHoi: "Con biết những ai đang canh giữ biển đảo của Tổ quốc?",
      goiY: ["Các chú bộ đội hải quân.", "Các chú cảnh sát biển.", "Những người canh đèn biển."],
      doanNhanh: [chon("Hải đăng còn được gọi là gì?", "Đèn biển", "Đèn đường", "Đèn lồng")]
    },
    khamPha: {
      trangDoc: 133, tacGia: "Sơn Tùng",
      tomTat: [["🗼", "Hải đăng chiếu sáng, giúp tàu thuyền định hướng."], ["☀️", "Đèn dùng điện mặt trời; yếu thì dùng máy phát điện."], ["🧗", "Người canh đèn thay nhau kiểm tra, cả đêm mưa gió."], ["🇻🇳", "Họ góp sức bảo vệ vùng biển, vùng trời của Tổ quốc."]],
      luyenDoc: ["hải đăng", "định hướng", "năng lượng", "bảo dưỡng", "dông tố", "gian khổ"],
      tuNgu: [["định hướng", "xác định phương hướng", "🧭"], ["điện năng lượng mặt trời", "điện được tạo ra từ ánh sáng mặt trời", "☀️"]]
    },
    hieuBai: [
      chon("Hải đăng có ích lợi gì?", "Giúp tàu thuyền định hướng đi lại giữa đại dương", "Làm nơi vui chơi trên biển", "Giúp đánh được nhiều cá"),
      chon("Hải đăng được thắp sáng bằng gì?", "Điện năng lượng mặt trời", "Dầu lửa", "Nến"),
      chon("Đêm mưa gió, người canh đèn phải làm gì?", "Buộc dây bảo hiểm, trèo lên đỉnh cột đèn xem xét", "Tắt đèn đi ngủ", "Đi thuyền vào bờ"),
      { k: "xep", q: "Xếp các ý theo trình tự bài đọc.", cot: true, manh: ["Vai trò của những ngọn hải đăng", "Công việc của những người canh giữ hải đăng", "Ca ngợi những người canh giữ hải đăng"] },
      { k: "mo", q: "Con nghĩ gì về công việc của những người canh giữ hải đăng?", goiY: "Công việc rất vất vả, nguy hiểm nhưng quan trọng. Con biết ơn và kính trọng các chú." }
    ],
    thucHanh: {
      cau: [
        chon("Tên riêng viết đúng là:", "Mũi Né", "mũi né", "Mũi né"),
        chon("Trong bài này con ôn chữ hoa nào?", "M, N", "L, H", "A, B"),
        chon("Tên riêng viết đúng là:", "Tháp Mười", "tháp Mười", "Tháp mười"),
        { k: "nhom", q: "Xếp từ vào đúng nhóm.", nhom: ["Từ chỉ sự vật", "Từ chỉ hoạt động"], muc: [["biển", 0], ["cõng", 1], ["sóng", 0], ["thức dậy", 1], ["đoàn tàu", 0], ["đứng", 1]] },
        chon("Câu nào trả lời cho “Dã tràng làm gì?”", "Dã tràng cõng nắng.", "Dã tràng nhỏ bé.", "Con vật đó là dã tràng.")
      ]
    },
    luyenTap: [
      chon("Hải đăng là:", "ngọn tháp có hệ thống đèn chiếu sáng", "một loại tàu lớn", "một hòn đảo"),
      chon("Người đi biển thấy ánh đèn hải đăng thì:", "yên tâm, không lo lạc đường", "sợ hãi", "buồn ngủ"),
      chon("Khi năng lượng yếu thì thay bằng gì?", "Máy phát điện", "Đèn pin", "Bếp lửa"),
      dungSai("Người canh đèn chỉ làm việc vào ban ngày.", false),
      dungSai("Họ thay phiên nhau kiểm tra, bảo dưỡng đèn.", true),
      dungSai("Ngọn đèn biển không bao giờ tắt trong đêm.", true),
      chon("“Dông tố bão bùng” nói về:", "thời tiết rất xấu", "trời yên biển lặng", "trời nắng đẹp"),
      chon("Từ trái nghĩa với “khó khăn” là:", "dễ dàng", "vất vả", "gian khổ"),
      chon("Từ nào gần nghĩa với “gian khổ”?", "vất vả", "sung sướng", "nhàn hạ"),
      chon("Câu nào là câu nêu hoạt động?", "Họ trèo lên đỉnh cột đèn.", "Hải đăng rất cao.", "Đó là đèn biển."),
      go("Điền tiếng còn thiếu: Hải đăng hay đèn …", "biển")
    ],
    baiTap: [
      { icon: "✉️", ten: "Viết thư cho chú canh đèn biển", yeuCau: "Viết 3–5 câu hỏi thăm và cảm ơn các chú canh giữ biển đảo.", goiY: ["Cháu chào chú …", "Cháu biết công việc của chú …", "Cháu chúc chú …"], cham: { kieu: "doan", min: 3, max: 6, tuKhoa: ["chú", "biển", "cháu", "chúc"] } }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: tìm từ cùng nghĩa", cap: [["hải đăng", "đèn biển"], ["gian khổ", "vất vả"], ["đại dương", "biển cả"], ["yên tâm", "an lòng"], ["bảo vệ", "giữ gìn"], ["dông tố", "bão bùng"]] },
      thaDieu: { ten: "Thả diều: l hay n?", chon: ["l", "n"], cau: [["ngọn …úi", "n"], ["…o lắng", "l"], ["…ắng mưa", "n"], ["trèo …ên", "l"], ["…ăng lượng", "n"], ["yên …ặng", "l"]] }
    },
    kiemTra: [
      chon("Bài đọc nói về ai?", "Những người canh giữ hải đăng", "Những người đánh cá", "Những người lái tàu"),
      chon("Hải đăng giúp ai?", "Tàu thuyền đi trên biển", "Máy bay", "Xe trên đường"),
      chon("Đức tính nào của người canh đèn?", "yêu nghề, không ngại khó", "lười biếng", "nhút nhát"),
      chon("“Định hướng” nghĩa là:", "xác định phương hướng", "đứng yên", "quay về nhà"),
      chon("Từ nào là từ chỉ sự vật?", "tàu thuyền", "kiểm tra", "vất vả"),
      chon("Chọn từ viết đúng:", "bảo dưỡng", "bảo giưỡng")
    ]
  };
})();
