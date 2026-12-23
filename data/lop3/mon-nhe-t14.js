// Tuần 14 – các môn ôn nhẹ: TNXH bài 12, Tin học bài 6, Công nghệ bài 5.
(function () {
  const chon = (q, dung, ...sai) => ({ k: "chon", q, o: [dung, ...sai], a: 0 });
  const nhom = (q, ten, ...muc) => ({ k: "nhom", q, nhom: ten, muc: muc.flatMap((ds, i) => ds.map((x) => [x, i])) });
  const dungSai = (q, dung) => ({ k: "chon", q, o: ["Đúng", "Sai"], a: dung ? 0 : 1 });

  // ===== Tự nhiên và Xã hội – Bài 12: Ôn tập chủ đề Cộng đồng địa phương (trang 52–53) =====
  window.BAI_HOC["tnxh-12"] = {
    mucTieu: ["Kể được hoạt động sản xuất nông nghiệp, thủ công, công nghiệp và sản phẩm, ích lợi.", "Biết tiêu dùng tiết kiệm, bảo vệ môi trường.", "Giới thiệu được di tích, cảnh đẹp ở địa phương và cách ứng xử khi tham quan."],
    khoiDong: { cauHoi: "Quê mình (hoặc nơi mình ở) người lớn thường làm những nghề gì?", goiY: ["Trồng lúa, trồng rau, nuôi cá.", "Làm gốm, đan lát, dệt vải.", "Làm ở nhà máy may, nhà máy chế biến."], doanNhanh: [chon("Hạt gạo là sản phẩm của hoạt động nào?", "Nông nghiệp", "Công nghiệp khai thác dầu", "Du lịch")] },
    khamPha: { manh: [
      { icon: "🌾", ten: "Nông nghiệp", y: ["Trồng trọt: lúa, rau, hoa, cây ăn quả.", "Chăn nuôi: lợn, gà, bò.", "Nuôi và đánh bắt thuỷ sản; trồng rừng.", "Ích lợi: làm thức ăn, đồ uống, hàng hoá để bán."], thu: chon("Nuôi cá lồng trên sông là hoạt động:", "nông nghiệp (thuỷ sản)", "thủ công", "khai thác mỏ") },
      { icon: "🏺", ten: "Thủ công và công nghiệp", y: ["Thủ công: làm chủ yếu bằng tay (gốm, nón, đan lát, dệt thổ cẩm, tranh).", "Công nghiệp: làm bằng máy móc ở nhà máy (đồ hộp, thép, may mặc, khai thác dầu khí)."], thu: chon("Sản phẩm nào là sản phẩm thủ công?", "Nón lá", "Xe máy", "Dầu thô") },
      { icon: "🏯", ten: "Di tích và cảnh đẹp", y: ["Ví dụ: vịnh Hạ Long (Quảng Ninh), kinh thành Huế.", "Khi tham quan: giữ vệ sinh, không vẽ bậy, không bẻ cành, tôn trọng nơi trang nghiêm."], thu: chon("Đến thăm di tích, em nên:", "bỏ rác đúng nơi quy định", "khắc tên lên tường", "trèo lên tượng chụp ảnh") },
      { icon: "♻️", ten: "Tiêu dùng tiết kiệm", y: ["Lấy thức ăn vừa đủ, không bỏ phí.", "Rau, vỏ quả bỏ đi có thể ủ làm phân.", "Giữ đồ dùng để dùng được lâu."], thu: chon("Đi ăn tiệc tự chọn, em nên:", "lấy vừa đủ ăn", "lấy thật đầy đĩa", "lấy rồi bỏ dở") }
    ]},
    luyenTap: [
      nhom("Xếp vào đúng nhóm hoạt động sản xuất.", ["Nông nghiệp", "Thủ công", "Công nghiệp"], ["Cấy lúa", "Nuôi lợn"], ["Làm gốm", "Dệt thổ cẩm"], ["Luyện thép", "Khai thác dầu khí"]),
      { k: "noi", q: "Nối hoạt động với sản phẩm.", cap: [["Trồng cây ăn quả", "cam, bưởi"], ["Chăn nuôi gà", "trứng, thịt"], ["Dệt vải", "khăn, áo"], ["Nhà máy chế biến cá", "cá hộp"]] },
      chon("Trồng rừng đem lại ích lợi gì?", "Cho gỗ, giúp không khí trong lành, hạn chế lũ", "Làm đất bạc màu", "Làm mất chỗ ở của chim"),
      chon("Hoạt động nào làm chủ yếu bằng tay?", "Đan rổ tre", "Sản xuất ô tô ở nhà máy", "Khai thác dầu ngoài biển"),
      chon("Vịnh Hạ Long thuộc tỉnh nào?", "Quảng Ninh", "Thừa Thiên Huế", "Lâm Đồng"),
      chon("Kinh thành Huế là:", "di tích lịch sử – văn hoá", "một nhà máy", "một trang trại"),
      dungSai("Có thể vứt rác xuống biển khi đi tham quan vì biển rất rộng.", false),
      dungSai("Dùng sản phẩm tiết kiệm giúp bảo vệ môi trường.", true),
      chon("Thấy bạn định vẽ lên bia đá ở di tích, em sẽ:", "khuyên bạn đừng vẽ", "vẽ cùng bạn", "cổ vũ bạn"),
      chon("Rau già, vỏ hoa quả nên:", "ủ làm phân bón", "vứt ra đường", "đổ xuống ao"),
      { k: "mo", q: "Giới thiệu một di tích hoặc cảnh đẹp ở quê em.", goiY: "Nêu tên, ở đâu, có gì đẹp hoặc đáng nhớ, và mọi người cần làm gì để giữ gìn." }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: nơi làm và sản phẩm", cap: [["🌾 Ruộng", "lúa gạo"], ["🏺 Làng gốm", "bát, chum"], ["🏭 Nhà máy thép", "sắt thép"], ["🐟 Lồng bè", "cá, tôm"], ["🌳 Rừng trồng", "gỗ"], ["🧵 Khung dệt", "vải thổ cẩm"]] },
      thaDieu: { ten: "Thả diều: Nên hay Không nên?", chon: ["Nên", "Không nên"], cau: [["Lấy thức ăn vừa đủ", "Nên"], ["Bẻ cành ở khu di tích", "Không nên"], ["Bỏ rác vào thùng", "Nên"], ["Đổ thức ăn thừa còn ngon", "Không nên"], ["Giữ trật tự nơi trang nghiêm", "Nên"], ["Khắc tên lên vách đá", "Không nên"], ["Tắt đèn khi không dùng", "Nên"]] }
    },
    kiemTra: [
      chon("Hoạt động nào là nông nghiệp?", "Trồng rau", "May quần áo ở nhà máy", "Làm tranh thêu"),
      chon("Hoạt động nào là công nghiệp?", "Sản xuất đồ hộp ở nhà máy", "Cấy lúa", "Đan nón"),
      chon("Hoạt động nào là thủ công?", "Làm nón lá", "Khai thác than bằng máy", "Nuôi bò"),
      chon("Sản phẩm nông nghiệp được dùng để:", "làm thức ăn, đồ uống, bán", "chỉ để ngắm", "bỏ đi"),
      chon("Khi tham quan cảnh đẹp, việc KHÔNG nên làm là:", "xả rác", "giữ vệ sinh", "đi đúng lối"),
      dungSai("Sử dụng tiết kiệm sản phẩm là việc của cả trẻ em và người lớn.", true)
    ]
  };

  // ===== Tin học – Bài 6: Khám phá thông tin trên Internet (trang 30–33) =====
  window.BAI_HOC["tin-6"] = {
    mucTieu: ["Nêu được tin tức, chương trình giải trí xem được trên Internet.", "Biết có thông tin không có sẵn trong máy nhưng tìm được trên Internet.", "Biết không phải thông tin nào trên Internet cũng phù hợp với trẻ em."],
    khoiDong: { cauHoi: "Con biết gì về Internet? Ở nhà mình dùng Internet để làm gì?", goiY: ["Xem phim hoạt hình.", "Gọi video cho ông bà.", "Tìm công thức nấu ăn."], doanNhanh: [chon("Muốn xem dự báo thời tiết tuần sau, ta có thể:", "tìm trên Internet", "mở hộp bút", "xem lại vở cũ")] },
    khamPha: { manh: [
      { icon: "📰", ten: "Xem được gì trên Internet?", y: ["Tin tức trong nước và thế giới.", "Phim hoạt hình, phim truyện, ca nhạc.", "Công thức nấu ăn, lịch thi đấu bóng đá."], thu: chon("Mẹ muốn nấu món mới, mẹ có thể tìm trên Internet:", "công thức nấu ăn", "cái nồi thật", "bó rau thật") },
      { icon: "🌐", ten: "Kho thông tin khổng lồ", y: ["Nhiều thông tin không có sẵn trong máy tính đang dùng.", "Internet được cập nhật thường xuyên."], thu: chon("Thông tin nào thường KHÔNG có sẵn trong máy, phải tìm trên Internet?", "Dự báo thời tiết ngày mai", "Bức vẽ con vừa lưu trong máy", "Bài con vừa gõ và lưu") },
      { icon: "🛡️", ten: "Không phải cái gì cũng phù hợp", y: ["Có thông tin sai, khó hiểu, bạo lực, đáng sợ.", "Chỉ dùng Internet khi bố mẹ, thầy cô cho phép và hướng dẫn.", "Gặp điều lạ, đáng sợ: kể ngay với người lớn."], thu: chon("Đang xem thì hiện ra hình ảnh đáng sợ, con:", "tắt đi và báo người lớn", "xem tiếp một mình", "gửi cho bạn xem") }
    ]},
    luyenTap: [
      chon("Trên Internet, con có thể xem:", "tin tức, phim hoạt hình, ca nhạc", "chỉ tin tức", "không xem được gì"),
      nhom("Việc nào Internet giúp được?", ["Internet giúp được", "Phải tự làm, Internet không làm thay"], ["Xem bàn thắng đẹp của đội bóng", "Hỏi thăm ông bà ở xa", "Tìm hiểu kỉ lục xoay ru-bích"], ["Quét nhà", "Rửa bát"]),
      chon("Điều nào KHÔNG đúng về thông tin trên Internet?", "Cái nào cũng đúng, đáng tin", "Rất đa dạng, phong phú", "Được cập nhật thường xuyên"),
      chon("Trang nào KHÔNG phù hợp với con?", "Trang có nội dung bạo lực", "Trang trò chơi dân gian", "Trang lịch sử, địa lí"),
      dungSai("Mọi thông tin trên Internet đều có sẵn trong máy tính của con.", false),
      dungSai("Con nên xin phép bố mẹ trước khi vào Internet.", true),
      dungSai("Tìm được thông tin khó hiểu, con nên hỏi người lớn.", true),
      chon("Lớp định tổ chức hoạt động ngoài sân, nên xem gì trước?", "Dự báo thời tiết", "Phim hoạt hình", "Công thức làm bánh"),
      chon("Chị của Khoa muốn mua một món đồ. Chị lên Internet để:", "tìm hiểu về món đồ trước khi mua", "chơi cho hết giờ", "xoá tệp trong máy"),
      { k: "xep", q: "Sắp xếp các việc khi muốn tìm thông tin trên Internet.", cot: true, manh: ["Xin phép bố mẹ.", "Cùng người lớn tìm thông tin cần.", "Đọc và hỏi lại chỗ chưa hiểu.", "Tắt máy đúng cách khi xong."] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: muốn biết gì, tìm gì", cap: [["☁️ mai có mưa?", "dự báo thời tiết"], ["⚽ đội nào đá?", "lịch thi đấu"], ["🍳 nấu món gì?", "công thức nấu ăn"], ["🎵 nghe hát", "video ca nhạc"], ["🧣 thắt khăn quàng", "video hướng dẫn"], ["📰 chuyện hôm nay", "tin tức"]] },
      thaDieu: { ten: "Thả diều: Phù hợp hay Không phù hợp?", chon: ["Phù hợp", "Không phù hợp"], cau: [["Phim hoạt hình thiếu nhi", "Phù hợp"], ["Video đánh nhau", "Không phù hợp"], ["Video dạy gấp giấy", "Phù hợp"], ["Trang lạ đòi nhập số điện thoại", "Không phù hợp"], ["Cảnh đẹp quê hương", "Phù hợp"], ["Phim kinh dị", "Không phù hợp"], ["Trò chơi dân gian", "Phù hợp"]] }
    },
    kiemTra: [
      chon("Internet là:", "kho thông tin khổng lồ", "một cái tủ trong nhà", "một loại bàn phím"),
      chon("Chương trình giải trí xem được trên Internet là:", "phim hoạt hình", "bữa cơm", "giờ ra chơi"),
      chon("Thông tin trên Internet:", "có cái phù hợp, có cái không", "đều phù hợp với trẻ em", "đều sai"),
      chon("Khi dùng Internet, con cần:", "được người lớn cho phép, hướng dẫn", "giấu bố mẹ", "bấm vào mọi thứ hiện ra"),
      dungSai("Thông tin trên Internet được cập nhật thường xuyên.", true),
      dungSai("Gặp nội dung làm con sợ thì không cần nói với ai.", false)
    ]
  };

  // ===== Công nghệ – Bài 5: Sử dụng máy thu hình (trang 24–28) =====
  window.BAI_HOC["cn-5"] = {
    mucTieu: ["Biết ti vi dùng để làm gì.", "Hiểu đài truyền hình phát, ti vi thu.", "Chọn được kênh phù hợp, chỉnh được âm lượng.", "Ngồi xem đúng cách, an toàn."],
    khoiDong: { cauHoi: "Con thích xem chương trình truyền hình nào? Chương trình đó có gì hay?", goiY: ["Con thích phim hoạt hình.", "Con thích chương trình về động vật.", "Con thích chương trình dạy học."], doanNhanh: [chon("Ti vi còn được gọi là:", "máy thu hình", "máy thu thanh", "máy tính bảng")] },
    khamPha: { manh: [
      { icon: "📺", ten: "Tác dụng của ti vi", y: ["Xem các chương trình truyền hình.", "Nội dung: tin tức, giải trí, giáo dục."], thu: chon("Xem thời sự để:", "biết tin tức", "học bơi", "giặt quần áo") },
      { icon: "📡", ten: "Đài truyền hình và ti vi", y: ["Đài truyền hình sản xuất chương trình và phát tín hiệu.", "Tín hiệu đi qua ăng-ten hoặc cáp.", "Ti vi thu tín hiệu, hiện hình trên màn hình, phát tiếng ra loa."], thu: { k: "xep", q: "Xếp đường đi của chương trình truyền hình.", manh: ["Đài truyền hình", "Ăng-ten hoặc cáp", "Ti vi", "Người xem"] } },
      { icon: "🔢", ten: "Kênh truyền hình", y: ["Mỗi kênh có nội dung riêng.", "VTV1: thời sự, tin tức.", "VTV3: giải trí.", "VTV7: giáo dục."], thu: chon("Kênh nào chuyên về giáo dục?", "VTV7", "VTV3", "VTV1") },
      { icon: "🎛️", ten: "Dùng điều khiển", y: ["Bước 1: bật ti vi (nút ON/OFF).", "Bước 2: chỉnh âm lượng (+ / −).", "Bước 3: chọn kênh (phím số hoặc nút P).", "Bước 4: tắt khi không xem."], thu: chon("Tiếng ti vi to quá, con bấm:", "nút giảm âm lượng (−)", "nút tăng âm lượng (+)", "phím số bất kì") }
    ]},
    luyenTap: [
      { k: "xep", q: "Sắp xếp các bước dùng ti vi.", cot: true, manh: ["Bật ti vi", "Điều chỉnh âm lượng", "Điều chỉnh kênh", "Tắt ti vi khi không dùng"] },
      chon("Nơi sản xuất chương trình truyền hình là:", "đài truyền hình", "cái ti vi", "cái loa"),
      chon("Âm thanh của ti vi phát ra từ:", "loa", "màn hình", "ăng-ten"),
      chon("Ngồi xem ti vi đúng là:", "ngồi chính diện, cách xa vừa phải", "nằm sát màn hình", "ngồi lệch hẳn một bên"),
      dungSai("Ngồi quá gần ti vi có thể làm hại mắt.", true),
      dungSai("Vặn tiếng thật to thì tốt cho tai.", false),
      dungSai("Không xem nữa thì nên tắt ti vi để tiết kiệm điện.", true),
      chon("Chương trình nào phù hợp với con?", "Chương trình thiếu nhi", "Phim cấm trẻ em", "Phim bạo lực"),
      nhom("Xếp chương trình vào nhóm.", ["Tin tức", "Giải trí", "Giáo dục"], ["Thời sự", "Dự báo thời tiết"], ["Ca nhạc", "Phim hoạt hình"], ["Dạy học trên truyền hình", "Học tiếng Anh"]),
      chon("Đang xem mà tới giờ học bài, con nên:", "tắt ti vi và đi học", "xem thêm đến khuya", "vừa xem vừa làm bài")
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: ghép cho đúng", cap: [["ON/OFF", "bật, tắt"], ["+ / −", "chỉnh âm lượng"], ["Phím số", "chọn kênh"], ["Loa", "phát tiếng"], ["Màn hình", "hiện hình"], ["Ăng-ten", "thu tín hiệu"]] },
      thaDieu: { ten: "Thả diều: Đúng cách hay Chưa đúng?", chon: ["Đúng cách", "Chưa đúng"], cau: [["Ngồi đối diện màn hình", "Đúng cách"], ["Nằm xem sát ti vi", "Chưa đúng"], ["Vặn tiếng vừa nghe", "Đúng cách"], ["Xem liền mấy tiếng", "Chưa đúng"], ["Tắt khi xem xong", "Đúng cách"], ["Xem trong phòng tối om", "Chưa đúng"], ["Chọn kênh hợp tuổi", "Đúng cách"]] }
    },
    kiemTra: [
      chon("Máy thu hình dùng để:", "xem chương trình truyền hình", "làm lạnh thức ăn", "gọi điện thoại"),
      chon("Đài truyền hình làm việc gì?", "Sản xuất và phát chương trình", "Sửa ti vi", "Bán điều khiển"),
      chon("Muốn đổi kênh, con dùng:", "phím số hoặc nút P", "nút + / − âm lượng", "dây điện"),
      chon("Xem ti vi an toàn là:", "ngồi đúng khoảng cách, chính diện", "dí mắt vào màn hình", "bật tiếng hết cỡ"),
      dungSai("Nên xin phép bố mẹ trước khi xem ti vi.", true),
      dungSai("Mọi chương trình trên ti vi đều dành cho trẻ em.", false)
    ]
  };
})();
