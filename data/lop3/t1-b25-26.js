// Tiếng Việt 3 – Bài 25, 26 (SGK tập một, trang 112–119). Tóm tắt và câu hỏi tự soạn; bài đọc do bố mẹ dán ở trang "Bố mẹ xem".
(function () {
  const chon = (q, dung, ...sai) => ({ k: "chon", q, o: [dung, ...sai], a: 0 });
  const go = (q, ...a) => ({ k: "go", q, a });
  const dungSai = (q, d) => ({ k: "chon", q, o: ["Đúng", "Sai"], a: d ? 0 : 1 });

  // ---------- BÀI 25 ----------
  window.BAI_HOC["1-25"] = {
    mucTieu: ["Đọc trôi chảy và hiểu truyện “Những bậc đá chạm mây”.", "Biết cố Đương đã làm gì cho xóm.", "Viết đúng ch/tr, ăn/ăng.", "Kể lại được câu chuyện theo thứ tự."],
    khoiDong: {
      cauHoi: "Nếu đường lên núi rất dốc và xa, em nghĩ người ta có thể làm gì để đi dễ hơn?",
      goiY: ["Xếp đá thành bậc.", "Phát cây làm đường tắt.", "Nhiều người cùng làm."],
      doanNhanh: [chon("Nhan đề “Những bậc đá chạm mây” cho em biết con đường đá này thế nào?", "Rất cao", "Rất thấp", "Nằm dưới nước")]
    },
    khamPha: {
      trangDoc: 112,
      tacGia: "Theo Nguyễn Đổng Chi",
      tomTat: [["🌊", "Bão cuốn mất thuyền của xóm chài dưới chân núi Hồng Lĩnh."], ["🪵", "Dân phải lên núi kiếm củi, đường dốc nên đi vòng rất xa."], ["🪨", "Cố Đương quyết ghép đá làm đường, dù có người bảo khó quá."], ["🤝", "Dần dần nhiều người cùng làm với cố."], ["⛰️", "Làm xong, con đường được gọi là Truông Ghép."]],
      luyenDoc: ["Hồng Lĩnh", "truông", "chài lưới", "đường vòng", "ghép đá", "chót vót"],
      tuNgu: [["cố", "cách gọi người già, thể hiện sự kính trọng", "👴"], ["truông", "đường đi qua vùng rừng núi hoang", "🌲"], ["xóm chài", "xóm của những người làm nghề đánh cá", "🎣"]]
    },
    hieuBai: [
      chon("Vì sao người trong xóm phải lên núi kiếm củi?", "Vì bão cuốn mất thuyền, không đi đánh cá được", "Vì họ thích leo núi", "Vì dưới biển hết cá mãi mãi"),
      chon("Đường lên núi lúc đầu khó đi ở chỗ nào?", "Dốc đứng, phải đi vòng rất xa", "Có sông rộng chắn ngang", "Toàn là cát lún"),
      chon("Vì sao cố Đương muốn làm đường ghép đá?", "Để mọi người lên núi đỡ vất vả", "Để được thưởng nhiều tiền", "Để một mình đi lấy củi nhanh hơn người khác"),
      chon("Khi có người bảo việc ấy khó quá, cố Đương làm gì?", "Vẫn quyết tâm làm", "Bỏ ý định", "Thuê người khác làm"),
      { k: "xep", q: "Xếp các việc theo đúng thứ tự trong truyện.", cot: true, manh: ["Bão cuốn mất thuyền", "Dân lên núi kiếm củi", "Cố Đương bắt đầu ghép đá", "Nhiều người cùng làm", "Con đường hoàn thành"] },
      { k: "mo", q: "Em hiểu hình ảnh “những bậc đá chạm mây” nói lên điều gì?", goiY: "Con đường rất cao như lên tới mây. Nó cho thấy công sức rất lớn và lòng quyết tâm của cố Đương cùng bà con." }
    ],
    thucHanh: {
      chinhTa: { tacGia: "Theo Nguyễn Đổng Chi", trang: 113, ten: "Những bậc đá chạm mây (đoạn cuối)", loiDan: "Bố mẹ đọc đoạn bắt đầu từ “Sau năm lần sim ra quả” đến hết bài, con nghe và viết.", kiem: ["Viết hoa chữ đầu câu", "Viết hoa tên riêng (cố Đương, cố Ghép, Truông Ghép)", "Có dấu chấm cuối câu"] },
      cau: [
        chon("Chọn từ viết đúng:", "gà trống", "gà chống"),
        chon("Chọn từ viết đúng:", "mặt trời", "mặt chời"),
        chon("Chọn từ viết đúng:", "buổi chiều", "buổi triều"),
        chon("Chọn từ viết đúng:", "đám mây trắng", "đám mây chắng"),
        chon("Chọn từ viết đúng:", "chăm chỉ", "trăm chỉ"),
        { k: "nhom", q: "Xếp các từ vào nhóm vần.", nhom: ["vần ăn", "vần ăng"], muc: [["khăn mặt", 0], ["măng tre", 1], ["con rắn", 0], ["ánh trăng", 1], ["cái chăn", 0], ["vầng trăng", 1]] }
      ]
    },
    luyenTap: [
      chon("Cố Đương sống ở đâu?", "Xóm chài dưới chân núi Hồng Lĩnh", "Một làng giữa đồng bằng", "Một thành phố lớn"),
      chon("Vì sao ông cụ có tên là cố Đương?", "Vì việc gì khó cố cũng đảm đương", "Vì cố thích ăn đường", "Vì cố ở cuối con đường"),
      chon("Tên mới “cố Ghép” gắn với việc gì?", "Ghép đá làm đường", "Ghép cây ăn quả", "Ghép lưới đánh cá"),
      dungSai("Cố Đương là một người giàu có trong vùng.", false),
      dungSai("Lúc đầu có người cho rằng làm đường là việc quá khó.", true),
      dungSai("Về sau, nhiều người trong xóm cùng góp sức với cố.", true),
      dungSai("Con đường đá nay không còn nữa.", false),
      chon("Từ nào chỉ đức tính của cố Đương?", "kiên trì", "lười biếng", "ích kỉ"),
      chon("Từ nào gần nghĩa với “kiên trì”?", "bền bỉ", "nản lòng", "vội vàng"),
      chon("Câu nào là câu nêu hoạt động?", "Cố Đương vác đá lên núi.", "Con đường rất cao.", "Cố Đương là người dân xóm chài."),
      chon("Trong câu “Đường lên núi dốc đứng.”, từ chỉ đặc điểm là:", "dốc đứng", "đường", "núi"),
      { k: "noi", q: "Nối từ với nghĩa.", cap: [["cố", "người già đáng kính"], ["truông", "đường qua vùng rừng núi hoang"], ["xóm chài", "xóm làm nghề đánh cá"]] },
      go("Điền ch hay tr: con đường đá …ạm mây (gõ 2 chữ cái)", "ch"),
      go("Điền vần ăn hay ăng: đêm rằm, ông tr… tròn vành vạnh. (Gõ vần còn thiếu)", "ăng"),
      { k: "xep", q: "Sắp xếp thành câu đúng.", manh: ["Cố Đương", "ghép đá", "làm đường", "lên núi."] }
    ],
    baiTap: [
      { icon: "🗣️", ten: "Kể lại câu chuyện", yeuCau: "Nhìn 4 tranh ở sách trang 114, kể lại câu chuyện cho bố mẹ nghe, rồi viết 4–6 câu kể lại vào đây.", goiY: ["Chuyện gì xảy ra với thuyền của xóm?", "Đường lên núi thế nào?", "Cố Đương làm gì?", "Cuối cùng ra sao?"], cham: { kieu: "doan", min: 4, max: 8, tuKhoa: ["bão", "núi", "đá", "đường", "cố Đương"] } },
      { icon: "💬", ten: "Nói về cố Đương", yeuCau: "Viết 2–3 câu: em thấy cố Đương là người thế nào? Vì sao?", goiY: ["Cố Đương là người …", "Vì cố …", "Em học được ở cố …"], cham: { kieu: "doan", min: 2, max: 4, tuKhoa: ["cố", "vì", "đường"] } }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: tìm từ cùng nghĩa", cap: [["kiên trì", "bền bỉ"], ["giúp đỡ", "hỗ trợ"], ["vất vả", "khó nhọc"], ["to lớn", "khổng lồ"], ["siêng năng", "chăm chỉ"], ["can đảm", "dũng cảm"]] },
      thaDieu: { ten: "Thả diều: ch hay tr?", chon: ["ch", "tr"], cau: [["…ài lưới", "ch"], ["mặt …ời", "tr"], ["…èo núi", "tr"], ["…ăm chỉ", "ch"], ["cây …e", "tr"], ["buổi …iều", "ch"], ["gà …ống", "tr"], ["…ân núi", "ch"]] }
    },
    kiemTra: [
      chon("Truyện “Những bậc đá chạm mây” kể về ai?", "Cố Đương", "Một người đi tìm mặt trời", "Một cậu bé chăn trâu"),
      chon("Điều gì khiến xóm chài phải đổi nghề?", "Bão cuốn mất thuyền", "Hạn hán", "Cháy rừng"),
      chon("Cố Đương làm việc gì giúp xóm?", "Ghép đá làm đường lên núi", "Đóng thuyền mới", "Đào giếng"),
      chon("Con đường được gọi là gì?", "Truông Ghép", "Đường Mây", "Dốc Chài"),
      chon("Câu chuyện khen ngợi điều gì?", "Việc làm vì mọi người và lòng kiên trì", "Sự khéo léo khi đánh cá", "Việc đi chơi núi"),
      chon("Chọn từ viết đúng:", "trèo núi", "chèo núi"),
      chon("Chọn từ viết đúng:", "măng non", "măn non"),
      chon("Từ nào là từ chỉ hoạt động?", "vác", "cao", "đá")
    ]
  };

  // ---------- BÀI 26 ----------
  window.BAI_HOC["1-26"] = {
    mucTieu: ["Đọc trôi chảy và hiểu truyện “Đi tìm mặt trời”.", "Hiểu vì sao gà trống có chùm mào đỏ theo truyện kể.", "Tìm được từ có nghĩa trái ngược.", "Đặt được câu khiến.", "Viết được lí do thích hoặc không thích một nhân vật."],
    khoiDong: {
      cauHoi: "Buổi sáng ở quê, con gì thường cất tiếng gọi mọi người dậy?",
      goiY: ["Gà trống gáy ò ó o.", "Chim hót líu lo.", "Sau đó mặt trời lên."],
      doanNhanh: [chon("Nếu không có mặt trời, khu rừng sẽ thế nào?", "Tối và ẩm ướt", "Sáng và ấm áp", "Không có gì thay đổi")]
    },
    khamPha: {
      trangDoc: 116,
      tacGia: "Theo Vũ Tú Nam",
      tomTat: [["🌑", "Khu rừng tối tăm, ẩm ướt, muôn loài cần mặt trời."], ["🪶", "Gõ kiến đi hỏi: công bận múa, liếu điếu bận cãi nhau, chích choè bận hót."], ["🐓", "Chỉ có gà trống nhận lời đi tìm mặt trời."], ["🌲", "Gà trống bay lên ngọn cây chò cao nhất, chịu gió lạnh và gọi."], ["☀️", "Gọi lần ba, mặt trời hiện ra và tặng gà một cụm lửa hồng."]],
      luyenDoc: ["gõ kiến", "liếu điếu", "chích choè", "cây chò", "ẩm ướt", "rực rỡ"],
      tuNgu: [["liếu điếu", "loài chim nhỏ màu xám, tên gọi theo tiếng kêu", "🐦"], ["chò", "cây rừng to, thân thẳng, rất cao", "🌳"], ["gõ kiến", "loài chim dùng mỏ gõ thân cây để bắt kiến, sâu", "🪵"]]
    },
    hieuBai: [
      chon("Gõ kiến đến các nhà để làm gì?", "Hỏi xem ai đi tìm được mặt trời", "Mời mọi người dự tiệc", "Xin chỗ ngủ nhờ"),
      { k: "noi", q: "Vì sao các bạn không đi? Nối cho đúng.", cap: [["công", "bận múa"], ["liếu điếu", "bận cãi nhau"], ["chích choè", "bận hót"]] },
      chon("Ai nhận lời đi tìm mặt trời?", "Gà trống", "Công", "Gõ kiến"),
      { k: "xep", q: "Ba tiếng gọi của gà trống làm điều gì? Xếp theo thứ tự.", cot: true, manh: ["Sương tan", "Sao lặn", "Mặt trời hiện ra"] },
      chon("Điều gì giúp gà trống chịu được gió lạnh và cố gọi?", "Nghĩ đến các bạn đang sống trong tối tăm", "Muốn được ăn ngon", "Muốn khoe giọng hát"),
      { k: "mo", q: "Em thích gà trống ở điểm nào?", goiY: "Gà trống dũng cảm, không ngại khó, biết nghĩ cho mọi người." }
    ],
    thucHanh: {
      cau: [
        chon("Chữ hoa cần ôn trong bài này là:", "L", "N", "H"),
        chon("Tên riêng viết đúng là:", "Lam Sơn", "lam sơn", "Lam sơn"),
        chon("Vì sao viết hoa cả hai tiếng trong “Lam Sơn”?", "Vì đó là tên riêng của một địa danh", "Vì đứng giữa câu", "Vì chữ dài"),
        { k: "noi", q: "Nối hai từ có nghĩa trái ngược.", cap: [["vui", "buồn"], ["đẹp", "xấu"], ["nóng", "lạnh"], ["bé", "lớn"]] },
        chon("Từ trái nghĩa với “tối” là:", "sáng", "đen", "mờ"),
        chon("Câu nào là câu khiến?", "Bạn gà ơi, hãy đi tìm mặt trời giúp chúng tớ!", "Gà trống bay lên cây chò.", "Mặt trời đã mọc chưa?")
      ]
    },
    luyenTap: [
      chon("Khu rừng lúc đầu như thế nào?", "Tối tăm, ẩm ướt", "Sáng sủa, khô ráo", "Phủ đầy tuyết"),
      chon("Gà trống bay đến đâu để gọi mặt trời?", "Ngọn cây chò cao nhất", "Mái nhà của công", "Bờ suối"),
      dungSai("Công đã bay đi tìm mặt trời cùng gà trống.", false),
      dungSai("Mặt trời tặng gà trống một cụm lửa hồng trên đầu.", true),
      dungSai("Từ đó, gà trống gáy thì mặt trời đến.", true),
      chon("Cụm lửa hồng trên đầu gà trống chính là:", "chiếc mào đỏ", "chiếc đuôi dài", "đôi cánh"),
      go("Từ trái nghĩa với “nhanh” là …", "chậm", "chậm chạp"),
      go("Từ trái nghĩa với “cao” là …", "thấp"),
      go("Từ trái nghĩa với “lạnh” là …", "nóng"),
      chon("Cặp từ nào trái nghĩa với nhau?", "chăm chỉ – lười biếng", "vui vẻ – mừng rỡ", "to – lớn"),
      chon("Cặp từ nào KHÔNG trái nghĩa?", "đẹp – xinh", "đầy – vơi", "trước – sau"),
      chon("Câu khiến thường kết thúc bằng dấu gì?", "Dấu chấm than hoặc dấu chấm", "Dấu chấm hỏi", "Dấu phẩy"),
      chon("Từ nào thường có trong câu khiến?", "hãy", "đã", "vì"),
      { k: "xep", q: "Sắp xếp thành câu khiến.", manh: ["Mặt trời ơi,", "hãy chiếu sáng", "khu rừng", "của chúng tôi!"] },
      { k: "nhom", q: "Xếp câu vào đúng loại.", nhom: ["Câu kể", "Câu khiến"], muc: [["Chích choè mải hót.", 0], ["Bạn đi cùng tớ nhé!", 1], ["Gà trống bay qua rừng.", 0], ["Hãy gọi mặt trời đi!", 1]] }
    ],
    baiTap: [
      { icon: "🙏", ten: "Đặt câu khiến", yeuCau: "Đóng vai gõ kiến, viết 1 câu nhờ bạn đi tìm mặt trời. Đóng vai gà trống, viết 1 câu mời mặt trời chiếu sáng.", goiY: ["Bạn ơi, hãy …!", "Ông mặt trời ơi, xin ông …!"], cham: { kieu: "doan", min: 2, max: 3, tuKhoa: ["hãy", "ơi", "mặt trời"] } },
      { icon: "✍️", ten: "Em thích nhân vật nào?", yeuCau: "Viết 2–3 câu nêu lí do em thích hoặc không thích một nhân vật trong truyện đã đọc hay đã nghe.", goiY: ["Em thích (không thích) nhân vật … trong truyện …", "Vì nhân vật ấy …"], cham: { kieu: "doan", min: 2, max: 4, tuKhoa: ["thích", "vì", "truyện"] } },
      { icon: "🔤", ten: "Tìm thêm từ trái nghĩa", yeuCau: "Viết các cặp từ trái nghĩa em tự tìm được, ví dụ: trên - dưới.", goiY: ["Tìm trong đồ vật, thời tiết, tính nết."], kiem: ["Con tìm được ít nhất 3 cặp", "Mỗi cặp đúng là trái nghĩa"] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: tìm cặp từ trái nghĩa", cap: [["vui", "buồn"], ["nóng", "lạnh"], ["cao", "thấp"], ["nhanh", "chậm"], ["đẹp", "xấu"], ["sáng", "tối"]] },
      thaDieu: { ten: "Thả diều: câu kể hay câu khiến?", chon: ["Kể", "Khiến"], cau: [["Gà trống gáy vang.", "Kể"], ["Hãy dậy đi nào!", "Khiến"], ["Công đang tập múa.", "Kể"], ["Bạn giúp tớ nhé!", "Khiến"], ["Rừng rất tối.", "Kể"], ["Đừng cãi nhau nữa!", "Khiến"], ["Sương tan dần.", "Kể"]] }
    },
    kiemTra: [
      chon("Truyện “Đi tìm mặt trời” khen ngợi ai?", "Gà trống, vì dám làm việc khó cho mọi người", "Công, vì múa đẹp", "Chích choè, vì hót hay"),
      chon("Con vật nào đi hỏi khắp các nhà?", "Gõ kiến", "Gà trống", "Liếu điếu"),
      chon("Mặt trời hiện ra sau tiếng gọi thứ mấy?", "Thứ ba", "Thứ nhất", "Thứ hai"),
      chon("Chò là gì?", "Một loại cây rừng cao to", "Một loài chim", "Một dòng suối"),
      go("Từ trái nghĩa với “buồn” là …", "vui", "vui vẻ"),
      chon("Câu nào là câu khiến?", "Bác cho cháu qua với ạ!", "Bác đi đâu đấy?", "Bác đang quét sân."),
      chon("Tên riêng viết đúng:", "Lê Lợi", "Lê lợi", "lê Lợi"),
      chon("Cặp từ trái nghĩa là:", "đóng – mở", "xe – cộ", "bạn – bè")
    ]
  };
})();
