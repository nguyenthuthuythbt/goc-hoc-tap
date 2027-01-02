// Mục lục lớp 3 (SGK Kết nối tri thức, taphuan.nxbgd.vn). Lên lớp 4, 5: thêm thư mục data/lop4 và gọi window.MON.push(...).
// Mỗi bài: [số, tên, trang]
(function () {
  // sách: mã trang đọc trên taphuan; trang trong trình đọc = trang in + 1
  const lamBai = (tien, sach) => ([so, ten, trang, nhan]) => ({ id: tien + so, so, ten, trang, sach, nhan });
  const mon = (ma, ten, icon, mau, tap) => ({ lop: 3, ma, ten, icon, mau, tap });
  const cd = (ten, icon, bai) => ({ ten, icon, bai });

  const tv = window.MUC_LUC.map((t) => {
    const sach = t.tap === 1 ? "sgk-tieng-viet-3-tap-mot.4698680579" : "sgk-tieng-viet-3-tap-hai.4698697436";
    return {
      ten: t.tap === 1 ? "Tập một" : "Tập hai",
      chuDe: t.chuDe.map((c) => ({
        ten: c.ten, icon: c.bieuTuong, onTap: t.tap === 1 ? null : c.onTap,
        bai: c.bai.map(([so, tuan, ten, trang, noi, viet, luyen]) => ({
          id: `${t.tap}-${so}`, so, ten, trang, tuan, sach,
          them: [noi && "🗣️ Nói và nghe: " + noi, "✍️ Viết: " + viet, luyen && "💪 Luyện tập: " + luyen].filter(Boolean)
        })).concat(t.tap === 1 && c.onTap ? [{ id: "1-on" + c.onTap.tuan, so: "ôn", ten: c.onTap.ten, trang: c.onTap.trang, tuan: c.onTap.tuan, sach, them: [] }] : [])
      }))
    };
  });

  const t1 = lamBai("toan-", "sgk-toan-3-tap-mot.4698702815");
  const t2 = lamBai("toan-", "sgk-toan-3-tap-hai.4714081721");
  const tn = lamBai("tnxh-", "sgk-tu-nhien-va-xa-hoi-3.4698707453");
  const th = lamBai("tin-", "sgk-tin-hoc-3.4698739161");
  const cn = lamBai("cn-", "sgk-cong-nghe-3.4698732122");
  const an = lamBai("an-", "");
  const mt = lamBai("mt-", "sgk-mi-thuat-3.4698724767");
  const tn3 = lamBai("hdtn-", "sgk-hoat-dong-trai-nghiem-3.4698751308");
  const tc = lamBai("tc-", "sgk-giao-duc-the-chat-3.4698759404");
  const dd = lamBai("dd-", "sgk-dao-duc-3.4698713497");

  window.MON = [
    mon("toan", "Toán", "🔢", "#3b6fd4", [
      { ten: "Tập một", chuDe: [
        cd("Ôn tập và bổ sung", "🔁", [[1,"Ôn tập các số đến 1 000",6],[2,"Ôn tập phép cộng, phép trừ trong phạm vi 1 000",9],[3,"Tìm thành phần trong phép cộng, phép trừ",11],[4,"Ôn tập bảng nhân 2, 5; bảng chia 2, 5",14],[5,"Bảng nhân 3, bảng chia 3",16],[6,"Bảng nhân 4, bảng chia 4",19],[7,"Ôn tập hình học và đo lường",21],[8,"Luyện tập chung",24]].map(t1)),
        cd("Bảng nhân, bảng chia", "✖️", [[9,"Bảng nhân 6, bảng chia 6",28],[10,"Bảng nhân 7, bảng chia 7",31],[11,"Bảng nhân 8, bảng chia 8",33],[12,"Bảng nhân 9, bảng chia 9",36],[13,"Tìm thành phần trong phép nhân, phép chia",39],[14,"Một phần mấy",42],[15,"Luyện tập chung",46]].map(t1)),
        cd("Làm quen với hình phẳng, hình khối", "🔷", [[16,"Điểm ở giữa, trung điểm của đoạn thẳng",49],[17,"Hình tròn. Tâm, bán kính, đường kính",52],[18,"Góc, góc vuông, góc không vuông",54],[19,"Hình tam giác, tứ giác, chữ nhật, vuông",56],[20,"Thực hành vẽ góc vuông, đường tròn, hình và trang trí",61],[21,"Khối lập phương, khối hộp chữ nhật",63],[22,"Luyện tập chung",65]].map(t1)),
        cd("Phép nhân, phép chia trong phạm vi 100", "➗", [[23,"Nhân số có hai chữ số với số có một chữ số",67],[24,"Gấp một số lên một số lần",70],[25,"Phép chia hết, phép chia có dư",72],[26,"Chia số có hai chữ số cho số có một chữ số",75],[27,"Giảm một số đi một số lần",79],[28,"Bài toán giải bằng hai bước tính",81],[29,"Luyện tập chung",83]].map(t1)),
        cd("Đo độ dài, khối lượng, dung tích, nhiệt độ", "⚖️", [[30,"Mi-li-mét",85],[31,"Gam",87],[32,"Mi-li-lít",89],[33,"Nhiệt độ. Đơn vị đo nhiệt độ",91],[34,"Thực hành với mi-li-mét, gam, mi-li-lít, độ C",93],[35,"Luyện tập chung",95]].map(t1)),
        cd("Phép nhân, phép chia trong phạm vi 1 000", "🧮", [[36,"Nhân số có ba chữ số với số có một chữ số",97],[37,"Chia số có ba chữ số cho số có một chữ số",99],[38,"Biểu thức số. Tính giá trị của biểu thức số",104],[39,"So sánh số lớn gấp mấy lần số bé",109],[40,"Luyện tập chung",111]].map(t1)),
        cd("Ôn tập học kì 1", "🏁", [[41,"Ôn tập phép nhân, phép chia",113],[42,"Ôn tập biểu thức số",116],[43,"Ôn tập hình học và đo lường",118],[44,"Ôn tập chung",120]].map(t1))
      ]},
      { ten: "Tập hai", chuDe: [
        cd("Các số đến 10 000", "🔢", [[45,"Các số có bốn chữ số. Số 10 000",4],[46,"So sánh các số trong phạm vi 10 000",9],[47,"Làm quen với chữ số La Mã",12],[48,"Làm tròn số đến hàng chục, hàng trăm",15],[49,"Luyện tập chung",17]].map(t2)),
        cd("Chu vi, diện tích một số hình phẳng", "📐", [[50,"Chu vi tam giác, tứ giác, chữ nhật, vuông",21],[51,"Diện tích của một hình. Xăng-ti-mét vuông",26],[52,"Diện tích hình chữ nhật, hình vuông",30],[53,"Luyện tập chung",35]].map(t2)),
        cd("Cộng, trừ, nhân, chia trong phạm vi 10 000", "➕", [[54,"Phép cộng trong phạm vi 10 000",38],[55,"Phép trừ trong phạm vi 10 000",41],[56,"Nhân số có bốn chữ số với số có một chữ số",43],[57,"Chia số có bốn chữ số cho số có một chữ số",47],[58,"Luyện tập chung",52]].map(t2)),
        cd("Các số đến 100 000", "💯", [[59,"Các số có năm chữ số. Số 100 000",56],[60,"So sánh các số trong phạm vi 100 000",61],[61,"Làm tròn số đến hàng nghìn, chục nghìn",64],[62,"Luyện tập chung",66]].map(t2)),
        cd("Cộng, trừ trong phạm vi 100 000", "➖", [[63,"Phép cộng trong phạm vi 100 000",70],[64,"Phép trừ trong phạm vi 100 000",73],[65,"Luyện tập chung",76]].map(t2)),
        cd("Đồng hồ, tháng – năm, tiền Việt Nam", "🕒", [[66,"Xem đồng hồ. Tháng – năm",77],[67,"Thực hành xem đồng hồ, xem lịch",81],[68,"Tiền Việt Nam",85],[69,"Luyện tập chung",88]].map(t2)),
        cd("Nhân, chia trong phạm vi 100 000", "✖️", [[70,"Nhân số có năm chữ số với số có một chữ số",94],[71,"Chia số có năm chữ số cho số có một chữ số",97],[72,"Luyện tập chung",101]].map(t2)),
        cd("Thống kê, xác suất", "📊", [[73,"Thu thập, phân loại, ghi chép số liệu. Bảng số liệu",103],[74,"Khả năng xảy ra của một sự kiện",108],[75,"Thực hành và trải nghiệm với số liệu",110]].map(t2)),
        cd("Ôn tập cuối năm", "🏁", [[76,"Ôn tập các số trong phạm vi 10 000, 100 000",112],[77,"Ôn tập phép cộng, phép trừ",115],[78,"Ôn tập phép nhân, phép chia",118],[79,"Ôn tập hình học và đo lường",121],[80,"Ôn tập bảng số liệu, khả năng xảy ra",123],[81,"Ôn tập chung",125]].map(t2))
      ]}
    ]),
    mon("tieng-viet", "Tiếng Việt", "📖", "#0f7c8c", tv),
    mon("tnxh", "Tự nhiên và Xã hội", "🌿", "#3f8f3a", [{ ten: "Cả năm", chuDe: [
      cd("Gia đình", "🏠", [[1,"Họ hàng và những ngày kỉ niệm của gia đình",6],[2,"Phòng tránh hoả hoạn khi ở nhà",12],[3,"Vệ sinh xung quanh nhà",16],[4,"Ôn tập chủ đề Gia đình",20]].map(tn)),
      cd("Trường học", "🏫", [[5,"Hoạt động kết nối với cộng đồng",22],[6,"Truyền thống trường em",26],[7,"Giữ an toàn và vệ sinh ở trường",30],[8,"Ôn tập chủ đề Trường học",34]].map(tn)),
      cd("Cộng đồng địa phương", "🏘️", [[9,"Hoạt động sản xuất nông nghiệp",36],[10,"Hoạt động sản xuất thủ công và công nghiệp",42],[11,"Di tích lịch sử – văn hoá và cảnh quan thiên nhiên",48],[12,"Ôn tập chủ đề Cộng đồng địa phương",52]].map(tn)),
      cd("Thực vật và động vật", "🌱", [[13,"Một số bộ phận của thực vật",54],[14,"Chức năng một số bộ phận của thực vật",60],[15,"Một số bộ phận của động vật và chức năng",64],[16,"Sử dụng hợp lí thực vật và động vật",68],[17,"Ôn tập chủ đề Thực vật và động vật",72]].map(tn)),
      cd("Con người và sức khoẻ", "❤️", [[18,"Cơ quan tiêu hoá",74],[19,"Chăm sóc và bảo vệ cơ quan tiêu hoá",78],[20,"Cơ quan tuần hoàn",82],[21,"Chăm sóc và bảo vệ cơ quan tuần hoàn",86],[22,"Cơ quan thần kinh",90],[23,"Chăm sóc và bảo vệ cơ quan thần kinh",94],[24,"Các chất và hoạt động có hại cho sức khoẻ",98],[25,"Ôn tập chủ đề Con người và sức khoẻ",100]].map(tn)),
      cd("Trái Đất và bầu trời", "🌏", [[26,"Xác định các phương trong không gian",102],[27,"Trái Đất và các đới khí hậu",106],[28,"Bề mặt Trái Đất",110],[29,"Mặt Trời, Trái Đất, Mặt Trăng",116],[30,"Ôn tập chủ đề Trái Đất và bầu trời",120]].map(tn))
    ]}]),
    mon("tin-hoc", "Tin học", "💻", "#7a4fc2", [{ ten: "Cả năm", chuDe: [
      cd("Máy tính và em", "🖥️", [[1,"Thông tin và quyết định",5],[2,"Xử lí thông tin",9],[3,"Máy tính và em",13],[4,"Làm việc với máy tính",18],[5,"Sử dụng bàn phím",25]].map(th)),
      cd("Mạng máy tính và Internet", "🌐", [[6,"Khám phá thông tin trên Internet",30]].map(th)),
      cd("Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "🗂️", [[7,"Sắp xếp để dễ tìm",34],[8,"Sơ đồ hình cây. Tổ chức thông tin trong máy tính",38],[9,"Thực hành với tệp và thư mục",42]].map(th)),
      cd("Đạo đức, pháp luật và văn hoá trong môi trường số", "🔒", [[10,"Bảo vệ thông tin khi dùng máy tính",46]].map(th)),
      cd("Ứng dụng tin học", "🎨", [[11,"Bài trình chiếu của em",50],[12,"Tìm hiểu về thế giới tự nhiên",55],[13,"Luyện tập sử dụng chuột",59]].map(th)),
      cd("Giải quyết vấn đề với máy tính", "🧩", [[14,"Em thực hiện công việc như thế nào?",63],[15,"Công việc được thực hiện theo điều kiện",67],[16,"Công việc của em và sự trợ giúp của máy tính",71]].map(th))
    ]}]),
    mon("cong-nghe", "Công nghệ", "🛠️", "#c0702a", [{ ten: "Cả năm", chuDe: [
      cd("Công nghệ và đời sống", "💡", [[1,"Tự nhiên và công nghệ",7],[2,"Sử dụng đèn học",10],[3,"Sử dụng quạt điện",14],[4,"Sử dụng máy thu thanh",19],[5,"Sử dụng máy thu hình",24],[6,"An toàn với môi trường công nghệ trong gia đình",29]].map(cn)),
      cd("Thủ công kĩ thuật", "✂️", [[7,"Dụng cụ và vật liệu làm thủ công",35],[8,"Làm đồ dùng học tập",41],[9,"Làm biển báo giao thông",46],[10,"Làm đồ chơi",54]].map(cn))
    ]}]),
    mon("dao-duc", "Đạo đức", "🤝", "#c2456e", [{ ten: "Cả năm", chuDe: [
      cd("Em yêu Tổ quốc Việt Nam", "🇻🇳", [[1,"Chào cờ và hát Quốc ca",5],[2,"Tự hào Tổ quốc Việt Nam",9]].map(dd)),
      cd("Quan tâm hàng xóm láng giềng", "🏘️", [[3,"Quan tâm hàng xóm láng giềng",16]].map(dd)),
      cd("Ham học hỏi", "🔎", [[4,"Ham học hỏi",22]].map(dd)),
      cd("Giữ lời hứa", "🤞", [[5,"Giữ lời hứa",26]].map(dd)),
      cd("Tích cực hoàn thành nhiệm vụ", "✅", [[6,"Tích cực hoàn thành nhiệm vụ",34]].map(dd)),
      cd("Khám phá bản thân", "🪞", [[7,"Khám phá bản thân",42]].map(dd)),
      cd("Xử lí bất hoà với bạn bè", "🕊️", [[8,"Xử lí bất hoà với bạn bè",49]].map(dd)),
      cd("An toàn giao thông", "🚸", [[9,"Đi bộ an toàn",57],[10,"An toàn khi tham gia các phương tiện giao thông",62]].map(dd))
    ]}]),
    mon("am-nhac", "Âm nhạc", "🎵", "#2a6fb0", [{ ten: "Học kì 1", chuDe: [
      cd("Lễ hội âm thanh", "🥁", [[1,"Múa lân · Dàn trống dân tộc",5]].map(an)),
      cd("Em yêu Tổ quốc Việt Nam", "🇻🇳", [[2,"Quốc ca Việt Nam · Ma-ra-cát",13]].map(an)),
      cd("Vui đến trường", "🏫", [[3,"Vui đến trường · Bài đọc nhạc số 2",19]].map(an)),
      cd("Em yêu làn điệu dân ca", "🌄", [[4,"Khúc nhạc trên nương xa · Hát ru",25]].map(an)),
      cd("Ôn tập", "⭐", [[5,"Ôn tập cuối học kì 1",31]].map(an))
    ]}, { ten: "Học kì 2", chuDe: [
      cd("Đón xuân về", "🌸", [[6,"Đón xuân về · Đàn vi-ô-lông",33]].map(an)),
      cd("Đẹp mãi tuổi thơ", "🌈", [[7,"Đẹp mãi tuổi thơ · Ước mơ hồng",41]].map(an)),
      cd("Âm nhạc nước ngoài", "🌍", [[8,"Con chim non · Bài đọc nhạc số 4",47]].map(an)),
      cd("Vui đón hè", "☀️", [[9,"Hè về vui quá · Cá heo với âm nhạc",53]].map(an)),
      cd("Ôn tập", "⭐", [[10,"Ôn tập cuối năm",60]].map(an))
    ]}]),
    // 01/01/2027: ba môn còn thiếu so với bộ sách lớp 3. "nhan" = cách sách gọi (Chủ đề, Tuần, Bài đánh lại số theo từng chủ đề)
    mon("mi-thuat", "Mĩ thuật", "🎨", "#d9480f", [{ ten: "Cả năm", chuDe: [
      cd("Mĩ thuật 3", "🎨", [[1,"Em yêu mĩ thuật",5,"Chủ đề 1"],[2,"Hoa văn trên trang phục của một số dân tộc",8,"Chủ đề 2"],[3,"Màu sắc em yêu",14,"Chủ đề 3"],[4,"Vẻ đẹp của khối",22,"Chủ đề 4"],[5,"Một số vật liệu sử dụng trong thực hành, sáng tạo mĩ thuật",28,"Chủ đề 5"],[6,"Biết ơn thầy cô",34,"Chủ đề 6"],[7,"Cảnh vật quanh em",40,"Chủ đề 7"],[8,"Chân dung người thân trong gia đình",46,"Chủ đề 8"],[9,"Sinh hoạt trong gia đình",52,"Chủ đề 9"],[10,"An toàn giao thông",58,"Chủ đề 10"]].map(mt))
    ]}]),
    mon("trai-nghiem", "Hoạt động trải nghiệm", "🧭", "#6b8e00", [{ ten: "Cả năm", chuDe: [
      cd("Tự giới thiệu về mình", "🪞", [[1,"Chân dung em",5,"Tuần 1"],[2,"Sở thích của em",8,"Tuần 2"],[3,"Ngôi sao của tôi, ngôi sao của bạn",10,"Tuần 3"],[4,"Đọc sách theo sở thích",13,"Tuần 4"]].map(tn3)),
      cd("Nếp sống đẹp", "⏰", [[5,"Thời gian biểu của em",16,"Tuần 5"],[6,"Cuốn sổ nhắc việc",20,"Tuần 6"],[7,"Ứng xử với đồ cũ",22,"Tuần 7"],[8,"Người tiêu dùng thông minh",25,"Tuần 8"]].map(tn3)),
      cd("Mái trường em yêu", "🏫", [[9,"Lớp học của em",28,"Tuần 9"],[10,"Bảo vệ tình bạn",31,"Tuần 10"],[11,"Phấn đấu trở thành đội viên",34,"Tuần 11"],[12,"Thầy cô trong mắt em",36,"Tuần 12"]].map(tn3)),
      cd("Giữ gìn nhà cửa ngăn nắp, sạch đẹp", "🧹", [[13,"Tự sắp xếp đồ dùng ngăn nắp",39,"Tuần 13"],[14,"Góc học tập đáng yêu",42,"Tuần 14"],[15,"Nhà là tổ ấm",44,"Tuần 15"],[16,"Nhà sạch thì mát",46,"Tuần 16"]].map(tn3)),
      cd("Gia đình yêu thương", "👨‍👩‍👧", [[17,"Đồ dùng của người thân",49,"Tuần 17"],[18,"Lá thư tri ân",52,"Tuần 18"],[19,"Lao động và thu nhập gia đình",55,"Tuần 19"],[20,"Tiết kiệm điện, nước trong gia đình",58,"Tuần 20"]].map(tn3)),
      cd("Ăn uống an toàn, hợp vệ sinh", "🥗", [[21,"Bếp nhà em",61,"Tuần 21"],[22,"Ăn sạch",64,"Tuần 22"],[23,"Bên mâm cơm",68,"Tuần 23"],[24,"Ăn uống ngoài hàng quán",71,"Tuần 24"]].map(tn3)),
      cd("Hoạt động vì cộng đồng", "🤝", [[25,"Truyền thống quê hương em",74,"Tuần 25"],[26,"Mùa đông ấm, mùa hè vui",77,"Tuần 26"],[27,"Giúp đỡ người khuyết tật",79,"Tuần 27"]].map(tn3)),
      cd("Làm bạn với thiên nhiên", "🌳", [[28,"Quê hương em tươi đẹp",82,"Tuần 28"],[29,"Tuyên truyền bảo vệ thiên nhiên",85,"Tuần 29"],[30,"Môi trường kêu cứu",88,"Tuần 30"],[31,"Môi trường xanh",91,"Tuần 31"]].map(tn3)),
      cd("Tìm hiểu thế giới nghề nghiệp", "👷", [[32,"Nghề em yêu thích",94,"Tuần 32"],[33,"Người lao động tương lai",97,"Tuần 33"],[34,"An toàn là bạn",100,"Tuần 34"]].map(tn3)),
      cd("Tổng kết năm học", "🏆", [[35,"Hồ sơ trải nghiệm",103,"Tuần 35"]].map(tn3))
    ]}]),
    mon("the-chat", "Giáo dục thể chất", "🏃", "#0b8fa8", [{ ten: "Cả năm", chuDe: [
      cd("Kiến thức chung", "🌤️", [[0,"Môi trường tập luyện có lợi, có hại",4,"Mở đầu"]].map(tc)),
      cd("Đội hình đội ngũ", "🚩", [[1,"Biến đổi đội hình từ một hàng dọc thành hai, ba hàng dọc và ngược lại",8,"Bài 1"],[2,"Biến đổi đội hình từ một hàng ngang thành hai, ba hàng ngang và ngược lại",15,"Bài 2"],[3,"Biến đổi đội hình từ một vòng tròn thành hai vòng tròn và ngược lại",21,"Bài 3"],[4,"Động tác đi đều, đứng lại",26,"Bài 4"]].map(tc)),
      cd("Bài tập thể dục", "🤸", [[5,"Động tác vươn thở, động tác tay",30,"Bài 1"],[6,"Động tác chân, động tác lườn, động tác bụng",34,"Bài 2"],[7,"Động tác phối hợp, động tác nhảy, động tác điều hoà",39,"Bài 3"]].map(tc)),
      cd("Tư thế và kĩ năng vận động cơ bản", "🏃", [[8,"Di chuyển vượt qua chướng ngại vật trên đường thẳng",43,"Bài 1"],[9,"Di chuyển vượt qua chướng ngại vật trên đường gấp khúc",47,"Bài 2"],[10,"Di chuyển vượt qua chướng ngại vật trên địa hình",52,"Bài 3"],[11,"Tại chỗ tung – bắt bóng bằng hai tay",56,"Bài 4"],[12,"Di chuyển tung – bắt bóng bằng hai tay",60,"Bài 5"]].map(tc)),
      cd("Thể thao tự chọn: Bóng rổ", "🏀", [[13,"Bài tập bổ trợ với bóng",64,"Bài 1"],[14,"Dẫn bóng theo hướng thẳng, dẫn bóng đổi hướng",69,"Bài 2"],[15,"Chuyền bóng bằng hai tay trước ngực",73,"Bài 3"],[16,"Phối hợp dẫn bóng – ném rổ bằng hai tay trước ngực",76,"Bài 4"]].map(tc)),
      cd("Thể thao tự chọn: Bơi", "🏊", [[17,"Đạp đáy bể (hồ) bơi nhô đầu kết hợp thở trong nước",79,"Bài 1"],[18,"Khua tay trong nước",83,"Bài 2"],[19,"Đập chân trong nước",87,"Bài 3"],[20,"Đập chân, khua tay di chuyển trong nước",91,"Bài 4"]].map(tc))
    ]}])
  ];
})();
