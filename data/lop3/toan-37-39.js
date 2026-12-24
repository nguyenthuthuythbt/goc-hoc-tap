// Toán 3 tập một – Bài 37 (trang 99), Bài 38 (trang 104), Bài 39 (trang 109). Câu hỏi tự soạn theo dạng bài trong sách.
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const tron = (ds) => ds.slice().sort(() => Math.random() - 0.5);
  const chon = (q, dung, sai, them) => ({ k: "chon", q, o: [String(dung), ...sai.map(String)], a: 0, ...them });
  const go = (q, a, gt, them) => ({ k: "go", q, a: [String(a)], gt, ...them });
  const ds = (q, dung, gt) => chon(q, dung ? "Đúng" : "Sai", [dung ? "Sai" : "Đúng"], { gt });
  // ba đáp án nhiễu khác nhau, khác đáp số, không âm
  const nhieu = (dung, them = []) => {
    const s = new Set(them.filter((x) => x !== dung && x >= 0));
    for (const d of tron([1, -1, 2, -2, 10, -10, 3, 5])) if (s.size < 3 && dung + d >= 0) s.add(dung + d);
    return [...s].slice(0, 3);
  };
  const chonSo = (q, dung, gt, them) => chon(q, dung, nhieu(dung, them), { gt });
  const xa = (ten, icon, yeuCau, goiY, kiem) => ({ icon, ten, yeuCau, goiY, kiem });
  const manh = (icon, ten, y, thu) => ({ icon, ten, y, thu });
  const thu3 = (m1, m2, m3) => [
    { icon: "🌱", ten: "Vườn hoa", muc: "Mức 1: Nhận biết", xe: "🐝", dich: "🌻", cau: m1, qua: [["🌻", "Hoa hướng dương"], ["🐞", "Bọ rùa may mắn"], ["🍭", "Kẹo mút cầu vồng"]] },
    { icon: "🚀", ten: "Đua tên lửa", muc: "Mức 2: Thông hiểu", xe: "🚀", dich: "🪐", cau: m2, qua: [["🧑‍🚀", "Huy hiệu phi công"], ["🛸", "Đĩa bay bí mật"], ["🌟", "Ngôi sao vàng"]] },
    { icon: "🏴‍☠️", ten: "Săn kho báu", muc: "Mức 3: Vận dụng", xe: "⛵", dich: "💰", cau: m3, qua: [["👑", "Vương miện nhà toán học"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]] }
  ];
  const lap = (n, f) => Array.from({ length: n }, f);

  /* ================= BÀI 37: Chia số có ba chữ số cho số có một chữ số ================= */
  (function () {
    // số bị chia 3 chữ số; du = 0: chia hết
    const pc = (coDu) => {
      let a, b, q, d;
      do { b = r(2, 9); q = r(Math.ceil(100 / b), Math.floor(999 / b)); d = coDu ? r(1, b - 1) : 0; a = b * q + d; } while (a > 999 || a < 100);
      return { a, b, q, d };
    };
    const tinh = () => { const { a, b, q } = pc(false); return go(`Tính: ${a} : ${b} = …`, q, `Thử lại: ${q} × ${b} = ${a}.`); };
    const chonTinh = () => { const { a, b, q } = pc(false); return chonSo(`${a} : ${b} = ?`, q, `Thử lại: ${q} × ${b} = ${a}.`, [q + 100, q * 10]); };
    const soDu = () => { const { a, b, q, d } = pc(true); return go(`${a} : ${b} được thương ${q}, số dư là …`, d, `${q} × ${b} = ${q * b}; ${a} − ${q * b} = ${d}. Số dư bé hơn số chia.`); };
    const thuong = () => { const { a, b, q, d } = pc(true); return go(`${a} : ${b} = … (dư ${d}). Thương là bao nhiêu?`, q, `${q} × ${b} + ${d} = ${a}.`); };
    const tron100 = () => { const b = r(2, 4), q = r(1, Math.floor(9 / b)) * 100; return go(`Tính nhẩm: ${q * b} : ${b} = …`, q, `${(q * b) / 100} trăm : ${b} = ${q / 100} trăm.`); };
    const soChuSo = () => { const { a, b, q } = pc(false); return chon(`Thương của ${a} : ${b} có mấy chữ số?`, String(q).length, [2, 3, 1].filter((x) => x !== String(q).length), { gt: `${a} : ${b} = ${q}.` }); };
    const goiHang = () => { const b = r(3, 8), q = r(21, 99); return go(`Có ${b * q} quyển vở chia đều cho ${b} lớp. Mỗi lớp được … quyển.`, q, `${b * q} : ${b} = ${q}.`); };
    const itNhat = () => { const b = r(4, 6), q = r(30, 80), d = r(1, b - 1), a = b * q + d; return go(`Có ${a} người đi tham quan, mỗi xe chở được ${b} người. Cần ít nhất … chuyến xe.`, q + 1, `${a} : ${b} = ${q} (dư ${d}). ${d} người còn lại cần thêm 1 chuyến: ${q} + 1 = ${q + 1}.`); };
    const nhieuNhat = () => { const b = r(3, 6), q = r(40, 90), d = r(1, b - 1), a = b * q + d; return go(`May mỗi bộ quần áo hết ${b} m vải. Có ${a} m vải thì may được nhiều nhất … bộ.`, q, `${a} : ${b} = ${q} (dư ${d}). Phần vải dư không đủ may thêm một bộ.`); };
    const timSBC = () => { const { a, b, q, d } = pc(true); return go(`Một số chia cho ${b} được ${q}, dư ${d}. Số đó là …`, a, `${q} × ${b} + ${d} = ${a}.`); };
    const haiBuoc = () => { const b = r(3, 6), q = r(30, 90), lay = r(5, 20); return go(`Có ${b * q} quả cam xếp đều vào ${b} sọt. Bán đi ${lay} quả ở một sọt. Sọt đó còn … quả.`, q - lay, `${b * q} : ${b} = ${q}; ${q} − ${lay} = ${q - lay}.`); };

    window.BAI_HOC["toan-37"] = {
      mucTieu: ["Đặt tính rồi chia số có ba chữ số cho số có một chữ số.", "Biết chia hết và chia có dư.", "Giải được bài toán có lời văn dùng phép chia."],
      khoiDong: {
        video: "video/toan37-mo-bai",
        cauHoi: "Làm sao chia đều 639 quyển sách cho 3 thư viện?",
        goiY: ["Chia hàng trăm trước, rồi đến hàng chục, hàng đơn vị.", "Phát từng quyển một cho đến hết.", "Đoán đại một số."],
        doanNhanh: [chon("Theo em, mỗi thư viện được khoảng bao nhiêu quyển?", "hơn 200 quyển", ["khoảng 20 quyển", "hơn 600 quyển"])]
      },
      khamPha: {
        manh: [
          manh("✏️", "Chia lần lượt từ trái sang phải", ["639 : 3 = ?", "6 chia 3 được 2, viết 2.", "Hạ 3; 3 chia 3 được 1, viết 1.", "Hạ 9; 9 chia 3 được 3, viết 3.", "639 : 3 = 213."], go("848 : 4 = …", 212)),
          manh("🧩", "Khi chữ số đầu nhỏ hơn số chia", ["236 : 4 = ?", "2 nhỏ hơn 4, nên lấy 23.", "23 chia 4 được 5, dư 3.", "Hạ 6 được 36; 36 chia 4 được 9.", "236 : 4 = 59 (thương chỉ có hai chữ số)."], go("148 : 2 = …", 74)),
          manh("⚠️", "Nhớ viết số 0 ở thương", ["624 : 6 = ?", "6 chia 6 được 1.", "Hạ 2; 2 chia 6 được 0, PHẢI viết 0.", "Hạ 4 được 24; 24 chia 6 được 4.", "624 : 6 = 104, không phải 14."], go("535 : 5 = …", 107)),
          manh("🍪", "Chia có dư", ["337 : 5 = 67 (dư 2).", "Số dư luôn bé hơn số chia.", "Thử lại: 67 × 5 + 2 = 337."], go("263 : 4 = 65 (dư …)", 3))
        ]
      },
      hieuBai: [
        ds("624 : 6 = 14. Đúng hay sai?", false, "624 : 6 = 104. Phải viết số 0 ở hàng chục của thương."),
        chon("Trong phép chia cho 5, số dư lớn nhất có thể là:", "4", ["5", "6", "0"]),
        chon("Muốn thử lại phép chia có dư, ta làm thế nào?", "Thương nhân số chia, rồi cộng số dư", ["Thương cộng số chia", "Số bị chia nhân số chia"]),
        { k: "xep", q: "Xếp các bước chia 236 : 4 theo đúng thứ tự.", manh: ["Lấy 23 chia 4 được 5", "5 nhân 4 bằng 20, 23 trừ 20 còn 3", "Hạ 6 được 36", "36 chia 4 được 9"] },
        { k: "noi", q: "Nối phép chia với thương.", cap: [["400 : 2", "200"], ["369 : 3", "123"], ["505 : 5", "101"], ["128 : 4", "32"]] },
        { k: "mo", q: "Vì sao số dư phải bé hơn số chia?", goiY: "Vì nếu số dư còn bằng hoặc lớn hơn số chia thì vẫn chia thêm được một lần nữa." }
      ],
      thucHanh: { cau: () => [tron100(), tinh(), tinh(), soDu(), soChuSo(), goiHang()] },
      luyenTap: () => [tron100(), tron100(), chonTinh(), chonTinh(), tinh(), tinh(), tinh(), tinh(), soDu(), soDu(), thuong(), soChuSo(), goiHang(), nhieuNhat(), itNhat()],
      baiTap: [
        { icon: "⭐", ten: "Thử sức nâng cao", yeuCau: "Bài khó hơn: tìm số bị chia, bài toán hai bước, bài toán phải làm tròn lên.", goiY: ["Số bị chia = thương × số chia + số dư.", "Đọc kĩ: bài hỏi “nhiều nhất” hay “ít nhất”?"], cau: () => [timSBC(), timSBC(), haiBuoc(), itNhat(), go("Số lớn nhất có ba chữ số chia cho 7 thì dư …", 5, "999 : 7 = 142 (dư 5)."), go("Thay dấu ? bằng chữ số: ?48 : 6 = 108. Chữ số đó là …", 6, "108 × 6 = 648.")] },
        xa("Chia kẹo thật", "🍬", "Lấy 30 hạt đỗ (hoặc kẹo), chia đều vào 4 cái bát.", ["Chia lần lượt mỗi bát một hạt.", "Đếm xem mỗi bát mấy hạt, còn thừa mấy hạt."], ["Mỗi bát bằng nhau.", "Em nói được: 30 : 4 = 7 dư 2."])
      ],
      troChoi: {
        latThe: { ten: "Lật thẻ: phép chia và kết quả", cap: [["300 : 3", "100"], ["248 : 2", "124"], ["450 : 5", "90"], ["306 : 3", "102"], ["168 : 4", "42"], ["560 : 7", "80"]] },
        thaDieu: { ten: "Thả diều: số dư là mấy?", chon: ["0", "1", "2", "3"], cau: [["205 : 2", "1"], ["303 : 3", "0"], ["402 : 4", "2"], ["503 : 5", "3"], ["127 : 4", "3"], ["500 : 2", "0"], ["608 : 3", "2"]], duoi: " → dư …" }
      },
      thuThach: thu3(
        () => [tron100(), tron100(), tron100(), chonTinh(), chonTinh(), chonTinh(), soChuSo(), soChuSo(), ds("Số dư phải bé hơn số chia. Đúng hay sai?", true), chon("Trong phép chia 84 : 4 = 21, số 84 gọi là:", "số bị chia", ["số chia", "thương", "số dư"])],
        () => [...lap(4, tinh), ...lap(3, soDu), thuong(), thuong(), ds("535 : 5 = 17. Đúng hay sai?", false, "535 : 5 = 107.")],
        () => [goiHang(), goiHang(), nhieuNhat(), nhieuNhat(), itNhat(), itNhat(), haiBuoc(), haiBuoc(), timSBC(), timSBC()]
      )
    };
  })();

  /* ================= BÀI 38: Biểu thức số ================= */
  (function () {
    const congTru = () => { const a = r(50, 300), b = r(20, 200), c = r(10, a); return go(`Tính giá trị: ${a} − ${c} + ${b} = …`, a - c + b, `Từ trái sang phải: ${a} − ${c} = ${a - c}; ${a - c} + ${b} = ${a - c + b}.`); };
    const nhanChia = () => { const b = r(2, 6), q = r(4, 20), m = r(2, 5); return go(`Tính giá trị: ${b * q} : ${b} × ${m} = …`, q * m, `Từ trái sang phải: ${b * q} : ${b} = ${q}; ${q} × ${m} = ${q * m}.`); };
    const tronCong = () => { const a = r(10, 200), b = r(3, 30), c = r(2, 5); return go(`Tính giá trị: ${a} + ${b} × ${c} = …`, a + b * c, `Nhân trước: ${b} × ${c} = ${b * c}; rồi ${a} + ${b * c} = ${a + b * c}.`); };
    const tronTru = () => { const b = r(2, 6), q = r(3, 20), a = r(q + 10, 200); return go(`Tính giá trị: ${a} − ${b * q} : ${b} = …`, a - q, `Chia trước: ${b * q} : ${b} = ${q}; rồi ${a} − ${q} = ${a - q}.`); };
    const ngoacNhan = () => { const a = r(5, 60), b = r(3, 40), c = r(2, 5); return go(`Tính giá trị: (${a} + ${b}) × ${c} = …`, (a + b) * c, `Trong ngoặc trước: ${a} + ${b} = ${a + b}; rồi ${a + b} × ${c} = ${(a + b) * c}.`); };
    const ngoacChia = () => { const c = r(2, 8), q = r(5, 30), b = r(3, 50), a = c * q + b; return go(`Tính giá trị: (${a} − ${b}) : ${c} = …`, q, `Trong ngoặc trước: ${a} − ${b} = ${c * q}; rồi ${c * q} : ${c} = ${q}.`); };
    const chonDau = () => { const a = r(5, 20), b = r(2, 9), c = r(2, 5); return chonSo(`${a} + ${b} × ${c} = ?`, a + b * c, `Nhân trước, cộng sau.`, [(a + b) * c]); };
    const soSanh = () => { const a = r(3, 9), b = r(3, 9), c = r(2, 4), x = (a + b) * c, y = a + b * c; return chon(`Điền dấu: (${a} + ${b}) × ${c} … ${a} + ${b} × ${c}`, ">", ["<", "="], { gt: `Bên trái bằng ${x}, bên phải bằng ${y}.` }); };
    const muaVo = () => { const n = r(3, 8), g = r(4, 9), t = 100; return go(`Mai có ${t} nghìn đồng, mua ${n} quyển vở, mỗi quyển ${g} nghìn đồng. Mai còn … nghìn đồng.`, t - n * g, `${t} − ${g} × ${n} = ${t - n * g}.`); };
    const haiLoai = () => { const a = r(2, 6), b = r(8, 15), c = r(2, 6), d = r(5, 12); return go(`Có ${a} hộp bút, mỗi hộp ${b} chiếc, và ${c} túi bút, mỗi túi ${d} chiếc. Có tất cả … chiếc bút.`, a * b + c * d, `${b} × ${a} + ${d} × ${c} = ${a * b + c * d}.`); };
    const chiaNhom = () => { const c = r(3, 6), q = r(8, 25), b = r(10, c * q - 10), a = c * q - b; return go(`Lớp 3A góp ${a} quyển truyện, lớp 3B góp ${b} quyển. Xếp đều vào ${c} ngăn tủ. Mỗi ngăn có … quyển.`, q, `(${a} + ${b}) : ${c} = ${q}.`); };

    window.BAI_HOC["toan-38"] = {
      mucTieu: ["Biết thế nào là biểu thức số và giá trị của biểu thức.", "Tính từ trái sang phải khi chỉ có cộng, trừ hoặc chỉ có nhân, chia.", "Nhân, chia trước; cộng, trừ sau. Có dấu ngoặc thì tính trong ngoặc trước."],
      khoiDong: {
        video: "video/toan38-mo-bai",
        cauHoi: "2 + 3 × 4 bằng 20 hay bằng 14?",
        goiY: ["Bằng 14, vì làm phép nhân trước.", "Bằng 20, vì làm từ trái sang phải.", "Cả hai đều đúng."],
        doanNhanh: [chon("Rô-bốt mua 1 cái bút 2 nghìn và 3 quyển vở, mỗi quyển 4 nghìn. Hết bao nhiêu?", "14 nghìn đồng", ["20 nghìn đồng", "9 nghìn đồng"], { gt: "2 + 4 × 3 = 14." })]
      },
      khamPha: {
        manh: [
          manh("📝", "Biểu thức số là gì?", ["62 + 11, 15 − 6 + 7, 4 × 5 : 2 là các biểu thức số.", "Tính xong được một số: đó là giá trị của biểu thức.", "Giá trị của biểu thức 62 + 11 là 73."], go("Giá trị của biểu thức 40 + 25 là …", 65)),
          manh("➡️", "Chỉ có + − hoặc chỉ có × :", ["Tính lần lượt từ trái sang phải.", "20 − 5 + 3 = 15 + 3 = 18.", "24 : 4 × 2 = 6 × 2 = 12."], go("30 : 5 × 3 = …", 18)),
          manh("⭐", "Có cả + − và × :", ["Nhân, chia TRƯỚC; cộng, trừ SAU.", "2 + 3 × 4 = 2 + 12 = 14.", "20 − 12 : 4 = 20 − 3 = 17."], go("10 + 6 × 5 = …", 40)),
          manh("🫂", "Có dấu ngoặc ( )", ["Tính trong ngoặc TRƯỚC.", "(2 + 3) × 4 = 5 × 4 = 20.", "Ngoặc làm kết quả có thể khác hẳn."], go("(10 + 6) : 4 = …", 4))
        ]
      },
      hieuBai: [
        ds("12 + 8 : 4 = 5. Đúng hay sai?", false, "Chia trước: 12 + 2 = 14."),
        ds("50 − 20 + 10 = 40. Đúng hay sai?", true, "Từ trái sang phải: 30 + 10 = 40."),
        chon("Trong biểu thức 36 − (4 + 5) × 2, em làm phép tính nào trước?", "4 + 5", ["36 − 4", "5 × 2"]),
        { k: "noi", q: "Nối biểu thức với giá trị.", cap: [["3 + 2 × 5", "13"], ["(3 + 2) × 5", "25"], ["18 : 3 + 3", "9"], ["18 : (3 + 3)", "3"]] },
        { k: "mo", q: "Vì sao (2 + 3) × 4 khác 2 + 3 × 4?", goiY: "Vì dấu ngoặc bắt ta cộng trước. Không có ngoặc thì phải nhân trước." }
      ],
      thucHanh: { cau: () => [congTru(), nhanChia(), tronCong(), tronTru(), ngoacNhan(), ngoacChia()] },
      luyenTap: () => [congTru(), congTru(), nhanChia(), nhanChia(), chonDau(), chonDau(), tronCong(), tronCong(), tronTru(), tronTru(), ngoacNhan(), ngoacChia(), soSanh(), muaVo(), chiaNhom()],
      baiTap: [
        { icon: "⭐", ten: "Thử sức nâng cao", yeuCau: "Tính nhanh, điền dấu ngoặc và bài toán hai bước.", goiY: ["Thử đặt ngoặc ở từng chỗ rồi tính lại.", "Tính nhanh: ghép các số thành số tròn chục, tròn trăm."], cau: () => [go("Tính nhanh: 37 + 48 + 63 = …", 148, "(37 + 63) + 48 = 100 + 48."), go("Tính nhanh: 6 × 7 + 6 × 3 = …", 60, "6 × (7 + 3) = 6 × 10."), chon("Đặt ngoặc ở đâu để 24 : 4 + 2 = 4?", "24 : (4 + 2)", ["(24 : 4) + 2", "Không cần ngoặc"]), haiLoai(), chiaNhom(), go("(100 − 1) : 9 × 8 = …", 88, "99 : 9 = 11; 11 × 8 = 88.")] },
        xa("Đi chợ cùng bố mẹ", "🛒", "Chọn 3 gói bánh cùng giá và 1 hộp sữa, viết một biểu thức tính tiền phải trả.", ["Giá một gói bánh × 3 + giá hộp sữa.", "Đưa một tờ tiền rồi viết biểu thức tính tiền thừa."], ["Em viết đúng biểu thức.", "Em tính đúng và nói phép nào làm trước."])
      ],
      troChoi: {
        latThe: { ten: "Lật thẻ: biểu thức và giá trị", cap: [["4 + 4 × 4", "20"], ["(4 + 4) × 4", "32"], ["40 − 10 : 5", "38"], ["(40 − 10) : 5", "6"], ["9 × 2 + 3", "21"], ["9 × (2 + 3)", "45"]] },
        thaDieu: { ten: "Thả diều: làm phép nào trước?", chon: ["+", "−", "×", ":"], cau: [["5 + 6 × 2", "×"], ["20 − 8 : 4", ":"], ["(9 − 3) × 5", "−"], ["7 × (2 + 1)", "+"], ["30 : 5 − 2", ":"], ["4 × 6 + 1", "×"], ["18 : (6 − 3)", "−"]], duoi: " → làm trước:" }
      },
      thuThach: thu3(
        () => [congTru(), congTru(), congTru(), nhanChia(), nhanChia(), chon("Trong biểu thức 8 + 2 × 6, làm phép tính nào trước?", "2 × 6", ["8 + 2"]), chon("Biểu thức có ngoặc thì tính phần nào trước?", "Trong ngoặc", ["Ngoài ngoặc", "Phép cộng"]), ds("20 : 2 × 5 = 2. Đúng hay sai?", false, "Từ trái sang phải: 10 × 5 = 50."), chonDau(), chonDau()],
        () => [...lap(3, tronCong), ...lap(3, tronTru), ngoacNhan(), ngoacNhan(), ngoacChia(), ngoacChia()],
        () => [muaVo(), muaVo(), haiLoai(), haiLoai(), chiaNhom(), chiaNhom(), soSanh(), soSanh(), ngoacNhan(), tronTru()]
      )
    };
  })();

  /* ================= BÀI 39: So sánh số lớn gấp mấy lần số bé ================= */
  (function () {
    const cap = () => { const b = r(2, 9), k = r(2, 9); return { a: b * k, b, k }; };
    const gap = () => { const { a, b, k } = cap(); return go(`${a} gấp ${b} số lần là: …`, k, `${a} : ${b} = ${k}.`); };
    const gapChon = () => { const { a, b, k } = cap(); return chonSo(`Số ${a} gấp mấy lần số ${b}?`, k, `${a} : ${b} = ${k}.`, [a - b]); };
    const day = () => { const { a, b, k } = cap(); return go(`Sợi dây đỏ dài ${a} cm, sợi dây xanh dài ${b} cm. Dây đỏ dài gấp … lần dây xanh.`, k, `${a} : ${b} = ${k}.`); };
    const vat = () => { const { a, b, k } = cap(); return go(`Trong vườn có ${a} cây cam và ${b} cây bưởi. Số cây cam gấp … lần số cây bưởi.`, k, `${a} : ${b} = ${k}.`); };
    const honKem = () => { const { a, b } = cap(); return go(`${a} hơn ${b} bao nhiêu đơn vị? Trả lời: …`, a - b, `Hơn bao nhiêu thì làm phép trừ: ${a} − ${b} = ${a - b}.`); };
    const phanBiet = () => { const { a, b, k } = cap(); return chon(`Muốn biết ${a} gấp mấy lần ${b}, em tính:`, `${a} : ${b}`, [`${a} − ${b}`, `${a} × ${b}`], { gt: `${a} : ${b} = ${k}.` }); };
    const haiBuoc = () => { const b = r(3, 9), them = r(2, 6) * b; return go(`An có ${b} viên bi. Bình có nhiều hơn An ${them} viên. Số bi của Bình gấp … lần số bi của An.`, (b + them) / b, `Bình có ${b} + ${them} = ${b + them} viên; ${b + them} : ${b} = ${(b + them) / b}.`); };
    const tuoi = () => { const c = r(5, 9), k = r(4, 6); return go(`Con ${c} tuổi, bố ${c * k} tuổi. Tuổi bố gấp … lần tuổi con.`, k, `${c * k} : ${c} = ${k}.`); };
    const nguoc = () => { const b = r(3, 9), k = r(2, 8); return go(`Số lớn gấp ${k} lần số bé. Số bé là ${b}. Số lớn là …`, b * k, `${b} × ${k} = ${b * k}.`); };
    const tong = () => { const b = r(3, 12), k = r(2, 6); return go(`Buổi sáng bán ${b} kg gạo, buổi chiều bán gấp ${k} lần buổi sáng. Cả hai buổi bán … kg.`, b + b * k, `Chiều: ${b} × ${k} = ${b * k}; cả hai: ${b} + ${b * k} = ${b + b * k}.`); };

    window.BAI_HOC["toan-39"] = {
      mucTieu: ["Biết tìm số lớn gấp mấy lần số bé: lấy số lớn chia cho số bé.", "Phân biệt “gấp mấy lần” với “hơn bao nhiêu”.", "Giải được bài toán so sánh."],
      khoiDong: {
        video: "video/toan39-mo-bai",
        cauHoi: "Mai hái 12 quả táo, Việt hái 3 quả. Số táo của Mai gấp mấy lần của Việt?",
        goiY: ["Xem 12 quả chia được mấy nhóm 3 quả.", "Lấy 12 trừ 3.", "Lấy 12 cộng 3."],
        doanNhanh: [chon("Theo em, đáp án là:", "4 lần", ["9 lần", "15 lần"], { gt: "12 : 3 = 4." })]
      },
      khamPha: {
        manh: [
          manh("🍎", "Đếm số nhóm", ["Hàng trên có 6 ô, hàng dưới có 2 ô.", "6 ô chia thành 3 nhóm, mỗi nhóm 2 ô.", "Vậy 6 gấp 2 ba lần.", "Ta tính: 6 : 2 = 3 (lần)."], go("8 gấp 2 mấy lần?", 4)),
          manh("📏", "Quy tắc", ["Muốn biết số lớn gấp mấy lần số bé,", "ta lấy số lớn chia cho số bé."], go("35 gấp 5 mấy lần?", 7)),
          manh("⚖️", "Đừng nhầm!", ["“Gấp mấy lần” → làm phép CHIA.", "“Hơn bao nhiêu” → làm phép TRỪ.", "12 gấp 3 bốn lần; 12 hơn 3 chín đơn vị."], go("20 hơn 4 bao nhiêu đơn vị?", 16))
        ]
      },
      hieuBai: [
        ds("18 gấp 3 số lần là 15. Đúng hay sai?", false, "Gấp mấy lần thì chia: 18 : 3 = 6."),
        chon("Số bé là 4, số lớn là 24. Số lớn gấp số bé:", "6 lần", ["20 lần", "28 lần", "4 lần"]),
        { k: "noi", q: "Nối câu hỏi với phép tính.", cap: [["15 gấp 5 mấy lần?", "15 : 5"], ["15 hơn 5 bao nhiêu?", "15 − 5"], ["Gấp 15 lên 5 lần", "15 × 5"], ["15 thêm 5", "15 + 5"]] },
        { k: "mo", q: "“Gấp 3 lần” khác “thêm 3” thế nào? Lấy ví dụ với số 5.", goiY: "Gấp 3 lần là 5 × 3 = 15. Thêm 3 là 5 + 3 = 8." }
      ],
      thucHanh: { cau: () => [gap(), day(), vat(), honKem(), phanBiet(), tuoi()] },
      luyenTap: () => [gap(), gap(), gap(), gapChon(), gapChon(), day(), day(), vat(), vat(), honKem(), honKem(), phanBiet(), phanBiet(), tuoi(), nguoc()],
      baiTap: [
        { icon: "⭐", ten: "Thử sức nâng cao", yeuCau: "Bài toán hai bước và bài toán ngược.", goiY: ["Tìm số còn thiếu trước, rồi mới so sánh.", "Vẽ sơ đồ đoạn thẳng cho dễ thấy."], cau: () => [haiBuoc(), haiBuoc(), nguoc(), tong(), tong(), go("Số bé nhất có hai chữ số gấp mấy lần 5?", 2, "Số đó là 10; 10 : 5 = 2.")] },
        xa("So sánh đồ trong nhà", "🥄", "Lấy 3 cái thìa và 12 cái đũa. Số đũa gấp mấy lần số thìa? Hơn bao nhiêu cái?", ["Xếp đũa thành từng nhóm, mỗi nhóm 3 cái.", "Đếm số nhóm."], ["Em nói đúng: gấp 4 lần.", "Em nói đúng: hơn 9 cái."])
      ],
      troChoi: {
        latThe: { ten: "Lật thẻ: so sánh và phép tính", cap: [["10 gấp 2", "5 lần"], ["24 gấp 8", "3 lần"], ["42 gấp 7", "6 lần"], ["16 gấp 8", "2 lần"], ["36 gấp 4", "9 lần"], ["28 gấp 7", "4 lần"]] },
        thaDieu: { ten: "Thả diều: gấp mấy lần?", chon: ["2", "3", "4", "5"], cau: [["14 gấp 7", "2"], ["27 gấp 9", "3"], ["32 gấp 8", "4"], ["45 gấp 9", "5"], ["12 gấp 4", "3"], ["20 gấp 5", "4"], ["30 gấp 6", "5"]], duoi: " … lần" }
      },
      thuThach: thu3(
        () => [gap(), gap(), gap(), gap(), gapChon(), gapChon(), gapChon(), phanBiet(), phanBiet(), ds("Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé. Đúng hay sai?", true)],
        () => [day(), day(), day(), vat(), vat(), honKem(), honKem(), tuoi(), tuoi(), phanBiet()],
        () => [...lap(3, haiBuoc), nguoc(), nguoc(), tong(), tong(), tong(), day(), honKem()]
      )
    };
  })();
})();
