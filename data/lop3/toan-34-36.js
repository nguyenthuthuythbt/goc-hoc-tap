// Toán 3 – Bài 34, 35, 36 (SGK tập một, trang 93–98). Đề tự soạn, đổi số mỗi lần làm.
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const chuc = (a, b) => r(a, b) * 10;
  // đơn vị hiện ngay sau dấu … để con chỉ cần gõ số
  const so = (q, a, donVi, gt) => ({ k: "go", q: donVi && q.endsWith("…") ? `${q} ${donVi}` : q, a: [String(a)], donVi, gt });
  const chon = (q, dung, ...sai) => ({ k: "chon", q, o: [dung, ...sai], a: 0 });
  const lay = (ds, n) => ds.slice().sort(() => Math.random() - 0.5).slice(0, n);

  // ----- đo lường (bài 34, 35) -----
  const congTru = () => {
    const dv = ["ml", "g", "mm"][r(0, 2)], a = r(250, 480), b = r(35, 240);
    return r(0, 1) ? so(`Tính: ${a} ${dv} + ${b} ${dv} = …`, a + b, dv) : so(`Tính: ${a} ${dv} − ${b} ${dv} = …`, a - b, dv);
  };
  const baSo = () => { const a = r(25, 60), b = r(20, 39), c = chuc(1, 2); return so(`Tính: ${a} g + ${b} g − ${c} g = …`, a + b - c, "g", "Tính lần lượt từ trái sang phải."); };
  const nhanChia = () => { const dv = ["ml", "g", "mm"][r(0, 2)];
    if (r(0, 1)) { const a = r(12, 40), b = r(2, 4); return so(`Tính: ${a} ${dv} × ${b} = …`, a * b, dv); }
    const b = r(2, 8), c = r(6, 12); return so(`Tính: ${b * c} ${dv} : ${b} = …`, c, dv); };
  const chuoi = () => { const b = r(2, 4), c = r(2, 5), a = c * r(3, 8); return so(`🔗 Bắt đầu từ ${a} g, gấp lên ${b} lần, rồi giảm đi ${c} lần. Kết quả là …`, (a * b) / c, "g", `${a} × ${b} = ${a * b}, rồi ${a * b} : ${c}.`); };
  const canDia = () => { const [a, b] = lay([100, 200, 500], 2), c = [20, 50][r(0, 1)];
    return so(`⚖️ Cân thăng bằng: đĩa trái có hộp quà và quả cân ${c} g, đĩa phải có quả cân ${a} g và ${b} g. Hộp quà nặng …`, a + b - c, "g", `${a} + ${b} − ${c}.`); };
  const chiKim = () => { const a = chuc(4, 9), n = r(3, 6); return so(`🧵 Đính 1 chiếc cúc hết ${a} mm chỉ. Đính ${n} chiếc cúc như thế hết …`, a * n, "mm", `${a} × ${n}.`); };
  const dayCan = () => so("Muốn cân đúng 1 kg gạo, đã có quả cân 500 g, 200 g, 200 g. Cần thêm quả cân …", 100, "g", "1 kg = 1 000 g; 1 000 − 900 = 100.");
  const nhietDo = () => { const s = r(22, 28), t = s + r(5, 9); return so(`🌡️ Buổi sáng ${s} °C, buổi trưa ${t} °C. Trưa nóng hơn sáng …`, t - s, "°C"); };
  const uocLuong = () => lay([
    chon("Cục tẩy dài khoảng:", "35 mm", "35 cm", "35 m"),
    chon("Hộp sữa đặc nặng khoảng:", "400 g", "4 g", "40 kg"),
    chon("Quả bí đao nặng khoảng:", "3 kg", "3 g", "300 kg"),
    chon("Cốc nước uống đựng khoảng:", "200 ml", "2 ml", "20 l"),
    chon("Cơ thể người khoẻ mạnh có nhiệt độ khoảng:", "37 °C", "17 °C", "70 °C"),
    chon("Người bị sốt có thể có nhiệt độ:", "39 °C", "36 °C", "25 °C")
  ], 6);
  const doDung = () => chon("Dụng cụ nào dùng để đo nhiệt độ?", "Nhiệt kế", "Cân đồng hồ", "Thước kẻ");
  const noiDonVi = () => ({ k: "noi", q: "Nối việc cần đo với đơn vị.", cap: [["Độ dày quyển vở", "mm"], ["Quả trứng nặng", "g"], ["Nước trong chai", "ml"], ["Trời nóng, lạnh", "°C"]] });

  const doLuongTro = {
    latThe: { ten: "Lật thẻ: tìm hai thẻ bằng nhau", cap: [["1 cm", "10 mm"], ["1 kg", "1 000 g"], ["1 l", "1 000 ml"], ["250 ml + 250 ml", "500 ml"], ["80 mm : 4", "20 mm"], ["30 g × 3", "90 g"]] },
    thaDieu: { ten: "Thả diều: chọn đơn vị đúng", chon: ["mm", "g", "ml", "°C"], cau: [["Hạt gạo dài 6", "mm"], ["Quả táo nặng 200", "g"], ["Hộp sữa có 180", "ml"], ["Nước đá lạnh 0", "°C"], ["Bút chì nặng 5", "g"], ["Thìa thuốc 5", "ml"], ["Con kiến dài 4", "mm"], ["Hôm nay trời 30", "°C"]], duoi: " …" }
  };

  window.BAI_HOC["toan-34"] = {
    mucTieu: ["Đo được độ dài bằng mi-li-mét.", "Chọn số đo hợp lí cho đồ vật.", "Chọn quả cân để được đúng khối lượng.", "Đọc và ghi nhiệt độ."],
    khoiDong: { cauHoi: "Trong bếp nhà em, người ta dùng những gì để đo, đong, cân?", goiY: ["Cân để biết nặng nhẹ.", "Cốc có vạch để đong sữa, nước.", "Nhiệt kế để đo nóng lạnh."], doanNhanh: [doDung()] },
    khamPha: { manh: [
      { icon: "📏", ten: "Đo độ dài bằng mm", y: ["Đặt một đầu vật trùng vạch 0.", "Đọc số ở đầu còn lại.", "1 cm = 10 mm."], thu: so("Vật dài 2 cm và thêm 4 mm là …", 24, "mm") },
      { icon: "⚖️", ten: "Cân khối lượng", y: ["Cân thăng bằng thì hai đĩa nặng bằng nhau.", "Cộng các quả cân để biết khối lượng.", "1 kg = 1 000 g."], thu: dayCan() },
      { icon: "🌡️", ten: "Đo nhiệt độ", y: ["Đơn vị: độ C (°C).", "Người khoẻ khoảng 37 °C.", "Cao hơn nhiều là bị sốt, cần báo người lớn."], thu: chon("Bạn Nam đo được 39 °C. Nam nên:", "báo người lớn vì đang sốt", "đi chơi ngoài nắng", "không cần làm gì") }
    ] },
    hieuBai: () => [chon("Đo độ dài, đầu vật phải đặt ở vạch số:", "0", "1", "10"), noiDonVi(), ...uocLuong().slice(0, 3), { k: "mo", q: "Vì sao không dùng đơn vị ki-lô-gam để cân một cái kẹo?", goiY: "Vì cái kẹo rất nhẹ, dùng gam mới nói được chính xác." }],
    thucHanh: { cau: () => [so("Vật dài 1 cm 9 mm là …", 19, "mm"), dayCan(), canDia(), nhietDo(), noiDonVi()] },
    luyenTap: () => [...uocLuong(), so("3 cm = …", 30, "mm"), so("1 l = …", 1000, "ml"), so("1 kg = …", 1000, "g"), canDia(), nhietDo(), congTru(), congTru(), dayCan()],
    baiTap: [
      { icon: "🏠", ten: "Đo thật ở nhà", yeuCau: "Dùng thước đo 3 đồ vật nhỏ (cúc áo, tẩy, đồng xu) theo mi-li-mét rồi ghi lại cho bố mẹ kiểm tra.", goiY: ["Đặt đúng vạch 0.", "Ghi cả tên vật và số đo."], kiem: ["Con đặt thước đúng vạch 0", "Con ghi đủ số đo và đơn vị"] },
      { icon: "🌡️", ten: "Nhật kí nhiệt độ", yeuCau: "Cùng bố mẹ xem nhiệt độ ngoài trời 3 ngày (thứ Hai, thứ Ba, thứ Tư) và ghi lại.", goiY: ["Ngày nào nóng nhất?", "Em nên mặc gì?"], kiem: ["Con ghi đủ 3 ngày", "Con nói được ngày nào nóng nhất"] }
    ],
    troChoi: doLuongTro,
    kiemTra: () => [...uocLuong().slice(0, 3), doDung(), so("5 cm = …", 50, "mm"), canDia(), nhietDo(), congTru()]
  };

  window.BAI_HOC["toan-35"] = {
    mucTieu: ["Tính với số đo ml, g, mm.", "Tìm khối lượng vật trên cân đĩa.", "Giải toán có số đo."],
    khoiDong: { cauHoi: "Chỉ có cốc 150 ml và cốc 400 ml, làm sao lấy được đúng 250 ml nước?", goiY: ["Đong đầy cốc to.", "Rót từ cốc to sang cốc nhỏ.", "Xem trong cốc to còn bao nhiêu."], doanNhanh: [so("400 ml − 150 ml = …", 250, "ml")] },
    khamPha: { manh: [
      { icon: "➕", ten: "Tính với số đo", y: ["Tính như với số bình thường.", "Viết đơn vị vào kết quả.", "Chỉ cộng, trừ các số đo cùng đơn vị."], thu: congTru() },
      { icon: "⚖️", ten: "Cân có thêm quả cân", y: ["Đĩa có vật và quả cân: lấy tổng đĩa kia trừ đi quả cân đứng cạnh vật."], thu: canDia() },
      { icon: "🔗", ten: "Tính hai bước", y: ["Làm bước một, lấy kết quả làm tiếp bước hai."], thu: chuoi() }
    ] },
    hieuBai: () => [chon("200 g − 150 g = ?", "50 g", "350 g", "50 kg"), baSo(), chuoi(), chon("Túi A nặng 300 g, túi B nặng 300 g, túi C nặng hơn túi B. Túi nặng nhất là:", "C", "A", "B"), { k: "mo", q: "Nói cách lấy 250 ml nước chỉ bằng cốc 400 ml và cốc 150 ml.", goiY: "Đong đầy cốc 400 ml, rót sang đầy cốc 150 ml. Trong cốc to còn 400 − 150 = 250 ml." }],
    thucHanh: { cau: () => [congTru(), congTru(), canDia(), chiKim(), chuoi()] },
    luyenTap: () => [congTru(), congTru(), congTru(), baSo(), baSo(), nhanChia(), nhanChia(), nhanChia(), chuoi(), chuoi(), canDia(), canDia(), chiKim()],
    baiTap: [
      { icon: "🧁", ten: "Giải toán", yeuCau: "Làm ra nháp, viết lời giải đầy đủ rồi nhập đáp số.", goiY: ["Đề cho biết gì?", "Đề hỏi gì?", "Làm phép tính nào trước?"], cau: () => { const m = chuc(15, 24), n = r(3, 4), d = chuc(10, 30); return [chiKim(), so(`Có ${n} chai, mỗi chai ${m} ml dầu. Đã dùng ${d} ml. Còn lại …`, m * n - d, "ml", `${m} × ${n} − ${d}.`), canDia(), nhietDo()]; } },
      { icon: "🎲", ten: "Chơi cùng bố mẹ", yeuCau: "Chơi trò “Dế mèn phiêu lưu kí” ở sách trang 96: gieo xúc xắc và nói kết quả từng ô.", goiY: ["Nói sai thì quay về chỗ cũ."], kiem: ["Con đi hết một vòng"] }
    ],
    troChoi: doLuongTro,
    kiemTra: () => [congTru(), congTru(), baSo(), nhanChia(), nhanChia(), chuoi(), canDia(), chiKim()]
  };

  // ----- bài 36: nhân số có ba chữ số -----
  // tích luôn không quá 999, nhớ tối đa một lần đúng như trong bài
  function cap(coNho) {
    for (;;) {
      const n = r(2, 5), a = r(101, Math.floor(999 / n));
      const dv = a % 10, ch = Math.floor(a / 10) % 10;
      const nhoDv = dv * n >= 10, nhoCh = ch * n + Math.floor((dv * n) / 10) >= 10;
      const soNho = (nhoDv ? 1 : 0) + (nhoCh ? 1 : 0);
      if (coNho ? soNho === 1 : soNho === 0) return [a, n];
    }
  }
  const nhan = (coNho = true) => { const [a, n] = cap(coNho); return so(`Đặt tính rồi tính: ${a} × ${n} = …`, a * n, "", "Nhân từ hàng đơn vị, đến hàng chục, rồi hàng trăm. Có nhớ thì cộng thêm."); };
  const nham = () => { const n = r(2, 4), t = r(1, Math.floor(9 / n)); return so(`Tính nhẩm: ${t * 100} × ${n} = …`, t * 100 * n, "", `${t} trăm × ${n} = ${t * n} trăm.`); };
  const bang = () => { const [a, n] = cap(true); return so(`Thừa số ${a}, thừa số ${n}. Tích là …`, a * n); };
  const timBiChia = () => { const [a, n] = cap(true); return so(`Tìm số bị chia: … : ${n} = ${a}`, a * n, "", `Lấy thương × số chia: ${a} × ${n}.`); };
  const soSanh = () => { const [a, n] = cap(true), b = a * n + [-10, 0, 10][r(0, 2)];
    return { k: "chon", q: `Điền dấu: ${a} × ${n} … ${b}`, o: [">", "<", "="], a: a * n > b ? 0 : a * n < b ? 1 : 2 }; };
  const gapLan = () => { const n = r(3, 5), a = r(105, Math.floor(999 / n)); return so(`Hải âu được ${a} ngày tuổi. Số ngày tuổi của mèo gấp ${n} lần của hải âu. Mèo được …`, a * n, "ngày", `${a} × ${n}.`); };
  const nhieuXe = () => { const [a, n] = cap(true); return so(`Mỗi chuyến xe chở ${a} thùng sữa. ${n} chuyến chở được …`, a * n, "thùng", `${a} × ${n}.`); };
  const haiBuoc = () => { const n = r(3, 4), a = chuc(15, 24), d = r(105, a * n - 50);
    return so(`Gấu có ${n} hũ mật, mỗi hũ ${a} ml. Gấu đã dùng ${d} ml. Còn lại …`, a * n - d, "ml", `${a} × ${n} = ${a * n}, rồi ${a * n} − ${d}.`); };
  const amChen = () => { const a = r(105, 139); return so(`⚖️ Cái ấm nặng bằng 4 cái chén, mỗi chén ${a} g. Cái ấm nặng …`, a * 4, "g", `${a} × 4.`); };
  const buocNhan = () => ({ k: "xep", q: "Tính 215 × 4: xếp các bước theo đúng thứ tự.", cot: true, manh: ["4 nhân 5 bằng 20, viết 0 nhớ 2", "4 nhân 1 bằng 4, thêm 2 bằng 6, viết 6", "4 nhân 2 bằng 8, viết 8", "Vậy 215 × 4 = 860"] });
  const baiGiai = () => ({ k: "xep", q: "Mỗi bao nặng 135 kg. Có 3 bao, đã bán 195 kg. Hỏi còn lại bao nhiêu? Xếp bài giải cho đúng.", cot: true, manh: ["Số gạo có tất cả là:", "135 × 3 = 405 (kg)", "Số gạo còn lại là:", "405 − 195 = 210 (kg)", "Đáp số: 210 kg"] });

  window.BAI_HOC["toan-36"] = {
    mucTieu: ["Đặt tính và nhân được số có ba chữ số với số có một chữ số.", "Nhớ cộng thêm số đã nhớ.", "Nhẩm được số tròn trăm nhân với một chữ số.", "Giải toán gấp lên nhiều lần."],
    khoiDong: { cauHoi: "Mỗi tháp xếp bằng 140 khối cầu. Muốn xếp 2 tháp thì cần bao nhiêu khối?", goiY: ["140 + 140.", "Hoặc 140 × 2.", "Đếm theo trăm và chục."], doanNhanh: [so("140 × 2 = …", 280)] },
    khamPha: { manh: [
      { icon: "🧱", ten: "Nhân không nhớ", y: ["Đặt tính: viết thừa số có một chữ số thẳng hàng đơn vị.", "Nhân lần lượt từ phải sang trái.", "140 × 2: 2×0=0; 2×4=8; 2×1=2 → 280."], thu: nhan(false) },
      { icon: "🎒", ten: "Nhân có nhớ", y: ["215 × 4:", "4×5=20, viết 0 nhớ 2.", "4×1=4, thêm 2 bằng 6.", "4×2=8 → 860."], thu: nhan(true) },
      { icon: "🧠", ten: "Nhân nhẩm số tròn trăm", y: ["200 × 2: 2 trăm × 2 = 4 trăm.", "Vậy 200 × 2 = 400."], thu: nham() }
    ] },
    hieuBai: () => [chon("Khi nhân, ta bắt đầu từ hàng nào?", "Hàng đơn vị", "Hàng trăm", "Hàng chục"), buocNhan(), chon("327 × 3 = ?", "981", "961", "921"), chon("Bạn Tí tính 215 × 4 = 840. Bạn Tí sai ở đâu?", "Quên cộng 2 đã nhớ vào hàng chục", "Nhân sai hàng trăm", "Đặt tính sai hàng đơn vị"), { k: "mo", q: "Vì sao phải nhớ sang hàng bên trái?", goiY: "Vì mỗi hàng chỉ viết một chữ số. 20 đơn vị là 2 chục, phải cộng vào hàng chục." }],
    thucHanh: { cau: () => [nhan(false), nhan(true), nhan(true), nham(), buocNhan()] },
    luyenTap: () => [nhan(false), nhan(false), nhan(), nhan(), nhan(), nhan(), nham(), nham(), bang(), timBiChia(), soSanh(), soSanh(), gapLan(), nhieuXe(), amChen()],
    baiTap: [
      { icon: "🧁", ten: "Giải toán", yeuCau: "Làm ra nháp, viết đủ lời giải, phép tính, đáp số, rồi nhập đáp số.", goiY: ["Đề cho biết gì, hỏi gì?", "Có mấy bước tính?"], cau: () => [gapLan(), nhieuXe(), haiBuoc(), baiGiai()] },
      { icon: "✏️", ten: "Đặt tính vào vở", yeuCau: "Đặt tính rồi tính vào vở: 243 × 2, 162 × 4, 250 × 3, 108 × 5. Nhờ bố mẹ xem cách đặt tính.", goiY: ["Các chữ số cùng hàng phải thẳng cột."], cau: [so("243 × 2 = …", 486), so("162 × 4 = …", 648), so("250 × 3 = …", 750), so("108 × 5 = …", 540)] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: phép tính và kết quả", cap: [["120 × 4", "480"], ["215 × 3", "645"], ["109 × 5", "545"], ["300 × 3", "900"], ["142 × 2", "284"], ["161 × 6", "966"]] },
      thaDieu: { ten: "Thả diều: lớn hơn, bé hơn hay bằng 500?", chon: ["<", "=", ">"], cau: [["124 × 4", "<"], ["250 × 2", "="], ["130 × 4", ">"], ["101 × 5", ">"], ["200 × 2", "<"], ["100 × 5", "="], ["163 × 3", "<"], ["108 × 5", ">"]], duoi: " … 500" }
    },
    kiemTra: () => [nhan(false), nhan(), nhan(), nhan(), nham(), timBiChia(), soSanh(), gapLan(), haiBuoc(), amChen()]
  };
})();
