// Bài mẫu các môn ôn nhẹ: Khởi động, Khám phá, Luyện tập, Trò chơi, Kiểm tra.
(function () {
  const chon = (q, dung, ...sai) => ({ k: "chon", q, o: [dung, ...sai], a: 0 });
  const nhom = (q, ten, ...muc) => ({ k: "nhom", q, nhom: ten, muc: muc.flatMap((ds, i) => ds.map((x) => [x, i])) });
  const dungSai = (q, dung) => ({ k: "chon", q, o: ["Đúng", "Sai"], a: dung ? 0 : 1 });

  // ===== Tự nhiên và Xã hội – Bài 13 (trang 54–59) =====
  window.BAI_HOC["tnxh-13"] = {
    mucTieu: ["Kể tên các bộ phận của cây: rễ, thân, lá, hoa, quả.", "Phân biệt rễ cọc, rễ chùm; thân đứng, thân leo, thân bò.", "Chỉ được các phần của lá, hoa, quả."],
    khoiDong: { cauHoi: "Con thích cây nào nhất? Vì sao?", goiY: ["Con thích cây xoài vì có quả ngọt.", "Con thích cây hoa hồng vì hoa đẹp.", "Con thích cây phượng vì cho bóng mát."], doanNhanh: [chon("Bộ phận nào của cây thường nằm dưới đất?", "🌱 Rễ", "🍃 Lá", "🌸 Hoa")] },
    khamPha: { manh: [
      { icon: "🌱", ten: "Rễ", y: ["Rễ cọc: có một rễ to ở giữa, nhiều rễ nhỏ mọc ra từ đó (rau dền, rau cải, cây bưởi).", "Rễ chùm: nhiều rễ gần bằng nhau mọc thành chùm (lúa, hành, cỏ)."], thu: chon("Cây lúa có loại rễ nào?", "Rễ chùm", "Rễ cọc") },
      { icon: "🌳", ten: "Thân", y: ["Thân đứng: cây mít, cây cau.", "Thân leo: cây mướp, cây bầu.", "Thân bò: cây dưa hấu, rau má.", "Có thân gỗ (cứng) và thân thảo (mềm)."], thu: chon("Cây mướp có thân gì?", "Thân leo", "Thân đứng", "Thân bò") },
      { icon: "🍃", ten: "Lá", y: ["Lá gồm cuống lá, phiến lá và gân lá.", "Lá thường màu xanh lục, có lá màu đỏ, vàng."], thu: chon("Phần nối lá với cành là:", "Cuống lá", "Gân lá", "Phiến lá") },
      { icon: "🌺", ten: "Hoa và quả", y: ["Hoa thường có: đài hoa, cánh hoa, nhị hoa, nhuỵ hoa.", "Quả thường có: vỏ, thịt quả, hạt."], thu: chon("Khi ăn đu đủ, những hạt đen bên trong là:", "Hạt", "Vỏ", "Nhị hoa") }
    ]},
    luyenTap: [
      nhom("Xếp cây theo loại rễ.", ["Rễ cọc", "Rễ chùm"], ["Rau dền", "Cây bưởi", "Rau cải"], ["Cây lúa", "Cây hành", "Cỏ"]),
      nhom("Xếp cây theo kiểu thân.", ["Thân đứng", "Thân leo", "Thân bò"], ["Cây mít", "Cây cau"], ["Cây mướp", "Cây bầu"], ["Dưa hấu", "Rau má"]),
      nhom("Thân gỗ hay thân thảo?", ["Thân gỗ", "Thân thảo"], ["Cây xoài", "Cây mít"], ["Cây lúa", "Rau cải"]),
      chon("Lá cây KHÔNG có phần nào?", "Nhuỵ", "Cuống lá", "Gân lá"),
      chon("Bộ phận nào KHÔNG thuộc về hoa?", "Gân lá", "Cánh hoa", "Đài hoa"),
      chon("Củ cà rốt là bộ phận nào phình to?", "Rễ", "Lá", "Hoa"),
      chon("Củ su hào là bộ phận nào phình to?", "Thân", "Rễ", "Quả"),
      dungSai("Mọi lá cây đều có màu xanh.", false),
      dungSai("Cây khác nhau thì lá có hình dạng, kích thước khác nhau.", true),
      { k: "xep", q: "Sắp xếp các bộ phận từ dưới đất lên (với một cây thân đứng).", manh: ["Rễ", "Thân", "Cành", "Lá"] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: cây và đặc điểm", cap: [["🌾 Lúa", "rễ chùm"], ["🥒 Mướp", "thân leo"], ["🍉 Dưa hấu", "thân bò"], ["🥭 Xoài", "thân gỗ"], ["🥕 Cà rốt", "rễ củ"], ["🪷 Sen", "lá to, tròn"]] },
      thaDieu: { ten: "Thả diều: rễ cọc hay rễ chùm?", chon: ["Rễ cọc", "Rễ chùm"], cau: [["Cây lúa", "Rễ chùm"], ["Rau dền", "Rễ cọc"], ["Cây hành", "Rễ chùm"], ["Cây bưởi", "Rễ cọc"], ["Cây tỏi", "Rễ chùm"], ["Rau cải", "Rễ cọc"], ["Cỏ gà", "Rễ chùm"], ["Cây đậu", "Rễ cọc"]] }
    },
    kiemTra: [
      chon("Cây thường có các bộ phận:", "rễ, thân, lá, hoa, quả", "đầu, mình, chân", "vỏ, ruột, nắp"),
      chon("Cây nào có rễ cọc?", "Cây bưởi", "Cây lúa", "Cây hành"),
      chon("Cây nào có thân bò?", "Dưa hấu", "Cây cau", "Cây mướp"),
      chon("Cây nào có thân gỗ?", "Cây mít", "Cây lúa", "Rau má"),
      chon("Lá gồm:", "cuống, phiến, gân", "đài, cánh, nhị", "vỏ, thịt, hạt"),
      chon("Quả thường gồm:", "vỏ, thịt quả, hạt", "cuống, gân, phiến", "đài, nhị, nhuỵ"),
      dungSai("Hoa của các loài cây có nhiều màu sắc và hình dạng khác nhau.", true),
      chon("Khoai lang là bộ phận nào phình to?", "Rễ", "Lá", "Hoa")
    ]
  };

  // ===== Tin học – Bài 7: Sắp xếp để dễ tìm (trang 34–37) =====
  window.BAI_HOC["tin-7"] = {
    mucTieu: ["Biết vì sao sắp xếp hợp lí thì tìm nhanh hơn.", "Sắp xếp được đồ vật theo nhóm.", "Tìm đúng đồ vật dựa vào cách đã sắp xếp."],
    khoiDong: { cauHoi: "Siêu thị có rất nhiều hàng. Làm sao con tìm được hộp sữa nhanh?", goiY: ["Con đến quầy bán sữa.", "Con xem bảng tên của từng quầy.", "Con hỏi cô bán hàng."], doanNhanh: [chon("Góc học tập nào giúp tìm cục tẩy nhanh hơn?", "Đồ dùng xếp theo từng ngăn", "Đồ dùng đổ chung một đống")] },
    khamPha: { manh: [
      { icon: "🗂️", ten: "Sắp xếp theo nhóm", y: ["Đồ cùng loại xếp vào một nhóm.", "Cần món nào thì tìm trong nhóm của món đó."], thu: chon("Bút chì nên để cùng nhóm với:", "bút mực, thước kẻ", "đôi dép", "bát ăn cơm") },
      { icon: "🔎", ten: "Tìm theo quy tắc đã xếp", y: ["Nhớ mình đã xếp theo quy tắc nào.", "Tìm đúng nhóm trước, rồi mới tìm món đồ."], thu: chon("Tủ có ngăn áo và ngăn quần. Tìm áo đồng phục, con mở:", "ngăn áo", "ngăn quần", "cả tủ, lục từng thứ") }
    ]},
    luyenTap: [
      chon("Sắp xếp đồ vật hợp lí giúp ta:", "quản lí và tìm đồ dễ hơn", "làm đồ mất nhanh hơn", "tốn thời gian tìm hơn"),
      nhom("Xếp vào hai nhóm.", ["Bộ phận máy tính", "Đồ điện trong nhà"], ["Màn hình", "Chuột", "Bàn phím", "Thân máy"], ["Nồi cơm điện", "Máy sấy tóc", "Tủ lạnh", "Quạt điện"]),
      nhom("Xếp sách vở vào đúng ngăn.", ["Sách giáo khoa", "Truyện"], ["Toán 3", "Tiếng Việt 3"], ["Truyện cổ tích", "Truyện tranh"]),
      chon("Thư viện xếp sách theo môn. Tìm sách Toán, con tìm ở:", "kệ Toán", "kệ Âm nhạc", "bất kì kệ nào"),
      { k: "xep", q: "Danh sách xếp theo bảng chữ cái. Sắp xếp các tên này.", manh: ["An", "Bình", "Chi", "Dũng"] },
      { k: "xep", q: "Sắp xếp các bước tìm bút màu.", cot: true, manh: ["Nhớ xem bút màu thuộc nhóm nào.", "Mở đúng ngăn của nhóm đó.", "Lấy bút màu cần dùng.", "Dùng xong, cất lại đúng chỗ."] },
      dungSai("Dùng xong cất lại đúng chỗ thì lần sau tìm nhanh hơn.", true),
      dungSai("Để mọi thứ chung một hộp là cách tìm nhanh nhất.", false),
      chon("Quần áo mùa đông và mùa hè nên:", "để riêng hai chỗ", "trộn vào nhau", "để dưới gầm giường"),
      chon("Tìm trang 34 trong sách nhanh nhất bằng cách nào?", "Dựa vào số trang theo thứ tự", "Lật ngẫu nhiên", "Đọc từ trang đầu từng chữ")
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: đồ vật và nhóm của nó", cap: [["🖱️ chuột", "máy tính"], ["🍎 táo", "hoa quả"], ["👕 áo", "quần áo"], ["📘 sách Toán", "sách vở"], ["🥄 thìa", "đồ nhà bếp"], ["⚽ bóng", "đồ chơi"]] },
      thaDieu: { ten: "Thả diều: cất vào ngăn nào?", chon: ["Học tập", "Đồ chơi", "Quần áo"], cau: [["Thước kẻ", "Học tập"], ["Gấu bông", "Đồ chơi"], ["Đôi tất", "Quần áo"], ["Bút chì", "Học tập"], ["Ô tô nhựa", "Đồ chơi"], ["Áo khoác", "Quần áo"], ["Vở ô li", "Học tập"], ["Bộ xếp hình", "Đồ chơi"]] }
    },
    kiemTra: [
      chon("Vì sao nên sắp xếp đồ dùng?", "Để tìm đúng và nhanh hơn", "Để đồ nặng hơn", "Để khỏi phải dùng"),
      chon("Đồ cùng loại nên:", "xếp vào một nhóm", "để mỗi nơi một cái", "giấu đi"),
      chon("Nhóm nào chỉ gồm bộ phận máy tính?", "chuột, bàn phím, màn hình", "chuột, quạt, tủ lạnh", "bàn phím, nồi cơm, bút"),
      chon("Muốn tìm nhanh, trước hết con cần:", "biết đồ được xếp theo quy tắc nào", "lục tung tất cả", "chờ đồ tự hiện ra"),
      dungSai("Chỉ máy tính mới cần sắp xếp, đồ ở nhà thì không.", false),
      chon("Vật KHÔNG thuộc nhóm đồ dùng học tập:", "đôi đũa", "cục tẩy", "thước kẻ")
    ]
  };

  // ===== Công nghệ – Bài 6: An toàn trong gia đình (trang 29–33) =====
  window.BAI_HOC["cn-6"] = {
    mucTieu: ["Nhận ra tình huống có thể gây bỏng, điện giật.", "Biết cách phòng tránh.", "Báo người lớn ngay khi có sự cố."],
    khoiDong: { cauHoi: "Trong nhà mình, chỗ nào con cần cẩn thận nhất?", goiY: ["Bếp, vì có lửa và nước sôi.", "Ổ điện, vì có thể bị giật.", "Chỗ để dao kéo, vì sắc nhọn."], doanNhanh: [chon("Việc nào nguy hiểm?", "Chọc đồ vật vào ổ điện", "Ngồi đọc sách", "Cất đồ chơi vào hộp")] },
    khamPha: { manh: [
      { icon: "🔥", ten: "Nguy cơ bị bỏng", y: ["Lửa, bếp ga, nước nóng, bàn là, hơi nóng từ nồi.", "Không với lấy phích nước trên cao; không đứng gần bàn là đang nóng."], thu: chon("Nồi hầm đang xì hơi, con nên:", "đứng xa và để người lớn làm", "đưa tay vào hơi xem nóng không", "tự mở nắp") },
      { icon: "⚡", ten: "Nguy cơ bị điện giật", y: ["Không chọc đồ vật vào ổ điện.", "Không chạm vào dây điện bị hở.", "Tay ướt không cắm, rút điện."], thu: chon("Thấy dây điện bị hở, con:", "tránh xa và báo người lớn", "lấy tay quấn lại", "kéo thử") },
      { icon: "⚠️", ten: "Biển cảnh báo và khi có sự cố", y: ["Tam giác vàng có tia sét: cảnh báo có điện.", "Tránh xa chỗ nguy hiểm, gọi người lớn.", "Số điện thoại: 114 chữa cháy, 115 cấp cứu."], thu: chon("Khi có cháy, gọi số:", "114", "115", "113") }
    ]},
    luyenTap: [
      nhom("Có thể gây bỏng hay gây điện giật?", ["Gây bỏng", "Gây điện giật"], ["Để lửa gần bình ga", "Với lấy phích nước nóng trên cao", "Đứng sát bàn là đang nóng"], ["Chọc đồ vật vào ổ điện", "Chạm vào dây điện hở", "Cắm điện khi tay ướt"]),
      dungSai("Em có thể tự sửa ổ điện bị hỏng.", false),
      dungSai("Lau tay thật khô trước khi bật công tắc là việc nên làm.", true),
      dungSai("Có thể nghịch bật lửa nếu ngồi trong phòng mình.", false),
      chon("Ngửi thấy mùi ga trong bếp, con nên:", "không bật lửa, không bật điện, gọi người lớn ngay", "bật bếp xem ga còn không", "bật quạt điện"),
      chon("Thấy người bị điện giật, con KHÔNG được:", "dùng tay kéo người đó", "kêu to gọi người lớn", "báo ngay cho người lớn"),
      chon("Biển tam giác vàng có tia sét nghĩa là:", "cảnh báo có điện", "chỗ để đồ ăn", "lối đi bộ"),
      chon("Dao, kéo dùng xong nên:", "cất đúng chỗ, mũi quay vào trong", "để trên ghế", "để trên sàn"),
      chon("Muốn uống nước nóng trong phích, con:", "nhờ người lớn rót", "tự trèo ghế lấy", "nghiêng phích trên cao"),
      { k: "xep", q: "Khi thấy ổ điện bốc khói, sắp xếp việc cần làm.", cot: true, manh: ["Tránh xa chỗ đó.", "Gọi to, báo người lớn.", "Nếu cháy to, ra ngoài và gọi 114."] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: nguy hiểm và cách tránh", cap: [["🔌 ổ điện", "không chọc vào"], ["🍵 nước sôi", "nhờ người lớn rót"], ["🔥 cháy", "gọi 114"], ["🚑 bị thương nặng", "gọi 115"], ["🔪 dao", "cất đúng chỗ"], ["💧 tay ướt", "không cắm điện"]] },
      thaDieu: { ten: "Thả diều: An toàn hay Nguy hiểm?", chon: ["An toàn", "Nguy hiểm"], cau: [["Chạm vào dây điện hở", "Nguy hiểm"], ["Báo bố mẹ khi thấy khói", "An toàn"], ["Đùa nghịch trong bếp", "Nguy hiểm"], ["Lau khô tay rồi bật đèn", "An toàn"], ["Trèo lấy phích nước", "Nguy hiểm"], ["Tránh xa bàn là nóng", "An toàn"], ["Nghịch bật lửa", "Nguy hiểm"], ["Cất kéo vào hộp", "An toàn"]] }
    },
    kiemTra: [
      chon("Việc nào có thể gây bỏng?", "Đưa tay vào hơi nước đang xì", "Đọc truyện", "Gấp quần áo"),
      chon("Việc nào có thể gây điện giật?", "Cắm điện khi tay đang ướt", "Uống sữa", "Quét nhà"),
      chon("Gặp sự cố mất an toàn, con làm gì trước?", "Tránh xa và báo người lớn", "Tự sửa", "Giấu đi"),
      chon("Số chữa cháy là:", "114", "115", "111"),
      chon("Số cấp cứu là:", "115", "114", "100"),
      dungSai("Dùng sản phẩm công nghệ không đúng cách có thể hại sức khoẻ.", true)
    ]
  };

  // ===== Đạo đức – Bài 5: Giữ lời hứa (trang 26–33) =====
  window.BAI_HOC["dd-5"] = {
    mucTieu: ["Nêu được biểu hiện của việc giữ lời hứa.", "Hiểu vì sao phải giữ lời hứa.", "Giữ lời hứa bằng việc làm cụ thể."],
    khoiDong: { cauHoi: "Đã có ai hứa với con điều gì chưa? Khi người đó làm đúng (hoặc quên), con thấy thế nào?", goiY: ["Con rất vui vì mẹ giữ đúng lời.", "Con hơi buồn vì bạn quên.", "Con thấy tin người đó hơn."], doanNhanh: [chon("Hứa là:", "nói rằng mình chắc chắn sẽ làm một việc", "nói cho vui rồi thôi")] },
    khamPha: { manh: [
      { icon: "📖", ten: "Câu chuyện “Lời hứa” (đọc trang 26–27)", y: ["Một cậu bé chơi trận giả, được giao đứng gác và đã hứa đứng đến khi có người đến thay.", "Trời muộn, cậu vẫn chưa về vì đã hứa."], thu: chon("Vì sao cậu bé chưa về?", "Vì cậu đã hứa đứng gác", "Vì cậu lạc đường", "Vì cậu thích ngủ ngoài vườn") },
      { icon: "🤞", ten: "Biểu hiện của giữ lời hứa", y: ["Làm đúng điều đã nói.", "Đúng giờ hẹn.", "Chỉ hứa điều mình làm được.", "Không làm được thì xin lỗi, nói rõ lí do."], thu: chon("Bạn nào giữ lời hứa?", "Na hứa trả truyện thứ Hai và mang trả đúng thứ Hai", "Bin hứa trả bóng rồi quên luôn") },
      { icon: "💛", ten: "Vì sao phải giữ lời hứa?", y: ["Được mọi người tin tưởng, quý mến.", "Không làm người khác buồn, lỡ việc."], thu: chon("Thất hứa nhiều lần thì:", "người khác khó tin mình nữa", "bạn bè quý mình hơn") }
    ]},
    luyenTap: [
      nhom("Đồng tình hay không đồng tình?", ["Đồng tình", "Không đồng tình"], ["Hứa tưới cây thì ngày nào cũng tưới", "Lỡ hẹn thì xin lỗi và giải thích", "Cân nhắc rồi mới hứa"], ["Hứa cho qua chuyện", "Quên lời hứa và cãi là chưa hề nói", "Hứa việc mình không làm được"]),
      chon("Con hứa làm xong bài rồi mới xem ti vi, nhưng đang có phim hay. Con:", "làm xong bài rồi mới xem", "xem trước, bài để mai", "bảo mẹ là làm rồi"),
      chon("Con hẹn đá bóng với bạn nhưng bị sốt. Con:", "báo cho bạn biết và xin lỗi", "không nói gì", "trách bạn rủ mình"),
      chon("Bạn mượn truyện, hứa mai trả nhưng quên. Con nên:", "nhắc bạn nhẹ nhàng", "giận và nghỉ chơi", "lấy đồ của bạn"),
      chon("Em bé nhờ con chiều nay xếp hình cùng. Chiều con bận. Con:", "nói thật và hẹn lúc khác", "cứ hứa rồi đi mất", "mắng em"),
      dungSai("Chỉ cần giữ lời hứa với người lớn, với em nhỏ thì không cần.", false),
      dungSai("Giữ lời hứa giúp mọi người tin tưởng mình.", true),
      dungSai("Trước khi hứa nên nghĩ xem mình có làm được không.", true),
      { k: "xep", q: "Khi không giữ được lời hứa, con làm theo thứ tự nào?", cot: true, manh: ["Nói sớm với người đó.", "Xin lỗi và giải thích lí do.", "Hẹn cách làm bù và thực hiện."] },
      { k: "mo", q: "Con đã hứa gì với bố mẹ? Con đã làm thế nào để giữ lời?", goiY: "Con kể cho bố mẹ nghe: hứa việc gì, làm lúc nào, đã xong chưa." }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: lời hứa và việc làm", cap: [["Hứa dậy sớm", "đặt chuông, dậy ngay"], ["Hứa dọn bàn học", "cất sách gọn gàng"], ["Hứa gọi cho bà", "tối gọi điện"], ["Hứa trả bút", "mang trả bạn"], ["Hứa cho mèo ăn", "đổ thức ăn đúng giờ"], ["Hứa không đi trễ", "chuẩn bị cặp từ tối"]] },
      thaDieu: { ten: "Thả diều: Giữ lời hay Thất hứa?", chon: ["Giữ lời", "Thất hứa"], cau: [["Đến đúng giờ hẹn", "Giữ lời"], ["Hứa rồi quên", "Thất hứa"], ["Mang trả sách đúng ngày", "Giữ lời"], ["Hứa giúp mẹ rồi trốn đi chơi", "Thất hứa"], ["Làm xong việc đã nhận", "Giữ lời"], ["Hẹn bạn rồi không đến, không báo", "Thất hứa"], ["Cho em mượn màu như đã nói", "Giữ lời"]] }
    },
    kiemTra: [
      chon("Giữ lời hứa là:", "làm đúng điều mình đã hứa", "hứa thật nhiều", "chỉ làm khi thích"),
      chon("Biểu hiện của giữ lời hứa:", "đúng hẹn", "hay quên", "đổi ý mà không báo"),
      chon("Không thể làm được điều đã hứa, con nên:", "xin lỗi, giải thích", "im lặng", "đổ lỗi cho bạn"),
      chon("Vì sao phải giữ lời hứa?", "Để được tin tưởng", "Để được hứa nhiều hơn", "Để người khác sợ"),
      dungSai("Hứa việc quá sức mình rồi bỏ dở là không nên.", true),
      dungSai("Giữ lời hứa chỉ cần ở trường, ở nhà thì thôi.", false)
    ]
  };
})();
