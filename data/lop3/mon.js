// Mục lục lớp 3 (SGK Kết nối tri thức, taphuan.nxbgd.vn). Lên lớp 4, 5: thêm thư mục data/lop4 và gọi window.MON.push(...).
// Mỗi bài: [số, tên, trang]
(function () {
  // sách: mã trang đọc trên taphuan; trang trong trình đọc = trang in + 1
  const lamBai = (tien, sach) => ([so, ten, trang]) => ({ id: tien + so, so, ten, trang, sach });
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
    ]}])
  ];
})();
