// Toán 3 tập hai, bài 66–81 (đồng hồ, lịch, tiền; nhân chia trong phạm vi 100 000; số liệu, khả năng; ôn tập cuối năm).
(function () {
  const { bai, r, lay, mot, tron, chon, go, noi, nhom, xep } = window.TOAN, H = window.TOAN2, { f, dsT, latT, noiT, xepT, nhomT, LM } = H;
  const L = 100000, KN = ["Chắc chắn", "Không thể"];
  const noiGio = () => { const g = new Set(); while (g.size < 4) g.add(r(1, 11) * 60 + r(7, 11) * 5); return noi("Nối hai cách đọc cùng một giờ.", [...g].map((x) => { const h = Math.floor(x / 60), p = x % 60; return [`${h} giờ ${p} phút`, `${h + 1} giờ kém ${60 - p} phút`]; }), "Lấy 60 phút trừ số phút sẽ biết còn kém bao nhiêu."); };
  const noi24 = () => noi("Nối giờ trên đồng hồ điện tử với cách nói.", lay([13, 14, 15, 16, 17, 19, 20, 21], 4).map((h) => [`${h}:00`, `${h - 12} giờ ${h < 18 ? "chiều" : "tối"}`]), "Lấy số giờ trừ đi 12.");
  const nhomThang = () => nhom("Tháng nào có 30 ngày, tháng nào có 31 ngày?", ["30 ngày", "31 ngày"], lay([4, 6, 9, 11], 3).map((x) => "tháng " + x), lay([1, 3, 5, 7, 8, 10, 12], 3).map((x) => "tháng " + x), "Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày; còn lại 31 ngày.");
  const xepViec = () => { const v = [["ngủ dậy", "6 giờ sáng"], ["vào học", "7 giờ 30 phút sáng"], ["ăn trưa", "11 giờ 15 phút"], ["tan học", "4 giờ 30 phút chiều"], ["ăn tối", "7 giờ tối"], ["đi ngủ", "9 giờ 30 phút tối"]], i = lay([0, 1, 2, 3, 4, 5], 4).sort((a, b) => a - b); return xep("Xếp các việc trong ngày từ SỚM đến MUỘN.", i.map((k) => `${v[k][0]}: ${v[k][1]}`), "Sáng, trưa, chiều, rồi đến tối."); };
  const noiTien = () => { const s = [[[10000, 5000], 15000], [[20000, 20000], 40000], [[50000, 2000], 52000], [[50000, 20000], 70000], [[5000, 2000, 1000], 8000], [[20000, 5000], 25000], [[50000, 50000], 100000]]; return noi("Nối các tờ tiền với tổng số tiền.", lay(s, 4).map(([a, b]) => [a.map(f).join(" + "), f(b) + " đồng"]), "Cộng các mệnh giá, để ý số chữ số 0."); };
  const xepTien = () => { const a = lay([1000, 2000, 5000, 10000, 20000, 50000, 100000], 4).sort((x, y) => x - y); return xep("Xếp các tờ tiền từ giá trị BÉ đến LỚN.", a.map((x) => f(x) + " đồng"), "Đếm chữ số trước, rồi so chữ số đầu."); };
  const nhomTien = () => nhom("Có 50 000 đồng. Món nào đủ tiền mua, món nào không?", ["Đủ tiền", "Không đủ"], lay(["bút 12 000", "vở 9 500", "truyện 48 000", "mũ 50 000"], 3), lay(["cặp 85 000", "bóng 50 500", "áo 99 000", "giày 95 000"], 3), "So giá với 50 000 đồng.");
  const noiKN = () => noi("Nối việc với khả năng xảy ra.", [mot([["Sau thứ Sáu là thứ Bảy", "chắc chắn"], ["Một tuần có 7 ngày", "chắc chắn"]]), mot([["Gieo xúc xắc được 9 chấm", "không thể"], ["Tháng 4 có 31 ngày", "không thể"]]), mot([["Tung đồng xu được mặt ngửa", "có thể"], ["Ngày mai trời mưa", "có thể"]])], "Luôn xảy ra là chắc chắn, không bao giờ xảy ra là không thể, lúc có lúc không là có thể.");
  const nhomKN = () => nhom("Việc nào chắc chắn, việc nào không thể?", KN, lay(["Một giờ có 60 phút", "Hộp toàn bóng đỏ, lấy được bóng đỏ", "Sau tháng 5 là tháng 6", "Gieo xúc xắc được số bé hơn 7"], 3), lay(["Gieo xúc xắc được 8 chấm", "Hộp toàn bóng đỏ, lấy được bóng xanh", "Một tuần có 8 ngày", "Tháng 2 có 30 ngày"], 3), "Chắc chắn là luôn xảy ra, không thể là không bao giờ xảy ra.");
  const nhomBang = () => { const m = r(18, 28), s = lay([9, 11, 14, 16, 17], 3), k = lay([30, 33, 36, 41, 45], 3); return nhom(`Số cây các lớp trồng: lớp nào trồng được ít hơn, lớp nào nhiều hơn ${m} cây?`, [`Ít hơn ${m}`, `Nhiều hơn ${m}`], s.map((x, i) => `3${"ABC"[i]}: ${x} cây`), k.map((x, i) => `3${"DEG"[i]}: ${x} cây`), `So từng số với ${m}.`); };
  const noiVach = () => noi("Nối cách gạch vạch với số đếm được.", lay([[1, 2], [2, 0], [2, 3], [3, 1], [3, 4], [4, 0], [1, 4]], 4).map(([b, v]) => [`${b} bó 5 vạch${v ? ` và ${v} vạch lẻ` : ""}`, b * 5 + v]), "Mỗi bó là 5, đếm thêm các vạch lẻ.");
  const noiLM = () => noi("Nối số La Mã với số thường.", lay(Array.from({ length: 20 }, (_, i) => i + 1), 4).map((n) => [LM[n], n]), "I đứng bên trái thì bớt, bên phải thì thêm.");
  const noiHinh = () => noi("Nối hình với diện tích.", lay([[9, 4], [8, 7], [10, 5], [6, 3], [12, 2], [9, 7]], 4).map(([d, w]) => [`chữ nhật ${d} cm × ${w} cm`, `${d * w} cm²`]), "Diện tích = dài × rộng.");

  // ===== Bài 66 =====
  bai(66, {
    mucTieu: ["Xem đồng hồ chính xác đến từng phút.", "Đọc giờ theo hai cách: giờ hơn và giờ kém.", "Biết một năm có 12 tháng, số ngày của từng tháng."],
    truyen: ["Tàu lên Sao Hoả khởi hành lúc 8 giờ 47 phút, không đợi ai.", "Phi công Thỏ liếc đồng hồ: “Mới hơn 9 giờ kém tí, còn sớm chán!”", "Khi Thỏ ra đến nơi, tàu đã bé bằng hạt đậu trên trời.", "Con học xem giờ thật chuẩn để không lỡ chuyến tàu sau nhé!"],
    hinh: "🚀🐰⏰",
    hoi: ["8 giờ 47 phút còn mấy phút nữa thì đến 9 giờ?", ["13 phút.", "47 phút.", "3 phút."]],
    manh: [["🕒", "Đến từng phút", ["Từ số này sang số kế là 5 phút, mỗi vạch nhỏ là 1 phút.", "Kim phút qua số 9 thêm 2 vạch: 45 + 2 = 47 phút."], H.dongHo(8, 47)], ["➖", "Giờ kém", ["8 giờ 47 phút còn 13 phút nữa đến 9 giờ, đọc là 9 giờ kém 13 phút."]], ["📅", "Tháng – năm", ["Một năm có 12 tháng.", "Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày; còn lại 31 ngày."]]],
    de: [H.xemGio(5), H.soNgay, H.namThang, H.xemGio(1), H.xemGio(5)],
    vua: [H.gioKem, H.xemGio(1), H.gio24, H.phut, H.cungThu],
    kho: [H.quaGio, H.quaThang, H.lich, H.quaGio, H.quaThang],
    tt: [noiGio, nhomThang, xepViec],
    ds: [["7 giờ 55 phút còn đọc là 8 giờ kém 5 phút.", true, "60 − 55 = 5."], ["Tháng 6 có 31 ngày.", false, "Tháng 6 có 30 ngày."], ["Một năm có 12 tháng.", true, "Từ tháng 1 đến tháng 12."], ["Kim phút chỉ số 4 là 4 phút.", false, "4 × 5 = 20 phút."], ["Kim phút qua số 2 thêm 3 vạch là 13 phút.", true, "10 + 3."], ["Tháng 7 và tháng 8 đều có 31 ngày.", true, "Hai tháng liền nhau cùng có 31 ngày."], ["9 giờ kém 20 phút là 9 giờ 20 phút.", false, "Là 8 giờ 40 phút."], ["Tháng 2 là tháng ít ngày nhất.", true, "28 hoặc 29 ngày."], ["Kim giờ dài hơn kim phút.", false, "Kim phút dài hơn."]],
    lat: [["1 giờ", "60 phút"], ["1 ngày", "24 giờ"], ["1 năm", "12 tháng"], ["tháng 4", "30 ngày"], ["tháng 5", "31 ngày"], ["6 giờ 45 phút", "7 giờ kém 15"]],
    mo: ["Vì sao kim phút chỉ số 9 lại là 45 phút?", "Vì mỗi khoảng giữa hai số là 5 phút, 9 khoảng là 9 × 5 = 45."],
    doi: [() => go("Con vào học lúc 7 giờ 30 phút, ra chơi lúc 7 giờ 55 phút. Con đã học … phút.", 25, "55 − 30 = 25."), () => go("Tháng 9 có … ngày.", 30, "Tháng 4, 6, 9, 11 có 30 ngày."), () => chon("Con đi ngủ lúc 9 giờ kém 10 phút tối, tức là:", "8 giờ 50 phút tối", ["9 giờ 10 phút tối", "9 giờ 50 phút tối"], "60 − 10 = 50.")],
    boMe: ["Phóng viên giờ giấc", "Trong ngày, bố mẹ hỏi bất chợt ba lần “Mấy giờ rồi?”, con đọc đúng đến từng phút.", ["Con đếm được vạch nhỏ.", "Con đọc được cả giờ kém.", "Con nói được hôm nay là ngày mấy, tháng mấy."]]
  });

  // ===== Bài 67 =====
  bai(67, {
    mucTieu: ["Thực hành xem đồng hồ kim, đồng hồ điện tử.", "Xem lịch, tính ngày trong tuần.", "Tính khoảng thời gian một việc diễn ra."],
    truyen: ["Cô Ohmin lên lịch cho cả tuần: tập múa, tưới cây, chữa mái tổ.", "Gió thổi bay tờ lịch, các ngày rơi tung toé khắp sân!", "Bạn Sóc nhặt được “ngày 12”, nhưng ngày 12 là thứ mấy?", "Con giúp cô xếp lại lịch trước khi trời tối nhé!"],
    hinh: "📆🍃🐿️",
    hoi: ["Ngày 5 là thứ Hai. Ngày 12 là thứ mấy?", ["Thứ Hai.", "Thứ Ba.", "Chủ nhật."]],
    manh: [["⏰", "Đồng hồ điện tử", ["16:00 là 4 giờ chiều, vì 16 − 12 = 4."]], ["📆", "Xem lịch", ["Cứ sau 7 ngày thì thứ lặp lại.", "Ngày 5 là thứ Hai thì ngày 12, 19, 26 cũng là thứ Hai."]], ["⏳", "Khoảng thời gian", ["Từ 7 giờ 45 phút đến 8 giờ là 15 phút, thêm 20 phút nữa là 8 giờ 20 phút."]]],
    de: [H.xemGio(1), H.namThang, H.gio24, H.cungThu, H.xemGio(5)],
    vua: [H.lich, H.gioKem, H.phut, H.lich, H.soNgay],
    kho: [H.quaGio, H.quaThang, H.lich, () => { const n = r(1, 7), t = 4 + (n + 28 <= 31 ? 1 : 0); return go(`Tháng có 31 ngày, ngày ${n} là Chủ nhật. Tháng đó có … ngày Chủ nhật.`, t, `Các ngày Chủ nhật: ${[0, 1, 2, 3, 4].map((k) => n + 7 * k).filter((x) => x <= 31).join(", ")}.`); }, H.quaGio],
    tt: [noi24, noiGio, xepViec],
    ds: [["Ngày 3 là thứ Tư thì ngày 10 cũng là thứ Tư.", true, "Cách nhau 7 ngày."], ["20:00 là 8 giờ tối.", true, "20 − 12 = 8."], ["15:00 là 5 giờ chiều.", false, "15 − 12 = 3 giờ chiều."], ["Từ 9 giờ 40 phút đến 10 giờ là 20 phút.", true, "60 − 40 = 20."], ["Hai tuần có 12 ngày.", false, "7 × 2 = 14 ngày."], ["Ngày cuối cùng của tháng 11 là ngày 30.", true, "Tháng 11 có 30 ngày."], ["Phim bắt đầu lúc 7 giờ 50 phút, dài 30 phút thì hết lúc 7 giờ 80 phút.", false, "Phải đọc là 8 giờ 20 phút."], ["Hôm qua là thứ Năm thì ngày mai là thứ Bảy.", true, "Hôm nay là thứ Sáu."], ["Nửa đêm là 12 giờ trưa.", false, "Nửa đêm là 12 giờ đêm."]],
    lat: [["13:00", "1 giờ chiều"], ["18:00", "6 giờ tối"], ["21:00", "9 giờ tối"], ["2 tuần", "14 ngày"], ["nửa giờ", "30 phút"], ["2 giờ", "120 phút"]],
    mo: ["Con tính sinh nhật con năm nay rơi vào thứ mấy bằng cách nào?", "Tìm trên lịch, hoặc từ một ngày đã biết thứ rồi đếm mỗi tuần 7 ngày."],
    doi: [() => go("Con tập đàn từ 5 giờ 10 phút đến 5 giờ 45 phút chiều. Con tập … phút.", 35, "45 − 10 = 35."), () => go("Con uống thuốc từ ngày 6 đến hết ngày 10. Con uống … ngày.", 5, "Ngày 6, 7, 8, 9, 10 là 5 ngày."), () => chon("Đồng hồ điện tử nhà con chỉ 17:30. Lúc đó là:", "5 giờ 30 phút chiều", ["7 giờ 30 phút tối", "3 giờ 30 phút chiều"], "17 − 12 = 5.")],
    boMe: ["Lịch cả tuần", "Con lập bảng việc trong tuần, ghi giờ bắt đầu và giờ kết thúc của ba việc.", ["Con ghi đúng thứ, ngày.", "Con tính được mỗi việc bao lâu.", "Con làm đúng giờ một việc."]]
  });

  // ===== Bài 68 =====
  bai(68, {
    mucTieu: ["Nhận biết các tờ tiền Việt Nam đến 100 000 đồng.", "Cộng tiền, đổi tiền.", "Tính tiền mua hàng, tiền trả lại."],
    truyen: ["Chợ đêm Rừng Xanh khai trương, đèn lồng sáng rực.", "Bạn Gấu cầm nguyên một nắm tiền, thấy gì cũng thích.", "Gấu đưa 50 000 đồng mua kẹo 12 000 đồng rồi chạy đi mất, quên cả tiền thừa!", "Con làm bạn đồng hành giữ ví giúp Gấu nhé!"],
    hinh: "🏮🐻💵",
    hoi: ["Gấu đưa 50 000 đồng mua kẹo 12 000 đồng. Gấu được trả lại bao nhiêu?", ["38 000 đồng.", "62 000 đồng.", "42 000 đồng."]],
    manh: [["💵", "Mệnh giá", ["Con số in trên tờ tiền là giá trị của tờ đó."], H.toTien([10000, 20000, 50000])], ["➕", "Cộng tiền", ["Cộng tờ lớn trước cho dễ: 20 000 + 10 000 + 5 000 = 35 000 đồng."]], ["🔄", "Tiền trả lại", ["Tiền trả lại = tiền đưa − tiền hàng."]]],
    de: [H.tongTien, H.doiTien, H.tongTien, H.muaNhieu],
    vua: [H.thoi, H.muaNhieu, H.tongTien, H.thoi, H.doiTien],
    kho: [H.muaThoi, () => { const a = r(3, 9), g = a * 5000; return go(`Con chỉ có các tờ 5 000 đồng. Mua món hàng ${f(g)} đồng, con cần đưa … tờ.`, a, `${f(g)} : 5 000 = ${a}, vì 5 000 × ${a} = ${f(g)}.`); }, H.muaThoi, () => { const g = r(6, 12) * 1000, n = r(3, 5), c = r(3, 15) * 1000; return go(`Mua ${n} quyển vở, mỗi quyển ${f(g)} đồng và một hộp màu ${f(c)} đồng. Tất cả hết … đồng.`, g * n + c, `${f(g)} × ${n} = ${f(g * n)}; ${f(g * n)} + ${f(c)} = ${f(g * n + c)}.`); }],
    tt: [noiTien, xepTien, nhomTien],
    ds: [["2 tờ 10 000 đồng bằng 1 tờ 20 000 đồng.", true, "10 000 × 2 = 20 000."], ["5 tờ 10 000 đồng bằng 1 tờ 100 000 đồng.", false, "Chỉ bằng 50 000 đồng."], ["Mua 15 000 đồng, đưa 20 000 đồng thì được trả lại 5 000 đồng.", true, "20 000 − 15 000."], ["Có nhiều tờ tiền hơn thì chắc chắn có nhiều tiền hơn.", false, "5 tờ 1 000 đồng ít hơn 1 tờ 10 000 đồng."], ["3 món, mỗi món 8 000 đồng, hết 24 000 đồng.", true, "8 000 × 3."], ["Có 30 000 đồng, mua được món 30 500 đồng.", false, "Còn thiếu 500 đồng."], ["4 tờ 5 000 đồng là 20 000 đồng.", true, "5 000 × 4."], ["10 tờ 2 000 đồng là 12 000 đồng.", false, "2 000 × 10 = 20 000."]],
    lat: [["2 tờ 5 000 đồng", "10 000 đồng"], ["4 tờ 5 000 đồng", "20 000 đồng"], ["2 tờ 50 000 đồng", "100 000 đồng"], ["5 tờ 1 000 đồng", "5 000 đồng"], ["5 tờ 10 000 đồng", "50 000 đồng"], ["3 tờ 2 000 đồng", "6 000 đồng"]],
    mo: ["Con có 50 000 đồng để mua quà tặng mẹ. Con sẽ mua gì, còn thừa bao nhiêu?", "Con nêu món quà, giá tiền, rồi lấy 50 000 trừ đi giá."],
    doi: [() => go("Con mua bánh mì 15 000 đồng, đưa tờ 20 000 đồng. Được trả lại … đồng.", 5000, "20 000 − 15 000."), () => go("Vé xem xiếc trẻ em 40 000 đồng. Hai anh em mua hết … đồng.", 80000, "40 000 × 2."), () => go("Mỗi ngày bỏ lợn 2 000 đồng. 10 ngày có … đồng.", 20000, "2 000 × 10.")],
    boMe: ["Người giữ ví", "Đi chợ hoặc siêu thị, con cầm danh sách, cộng nhẩm tiền và đếm tiền thừa.", ["Con nhận đúng mệnh giá.", "Con cộng tiền đúng.", "Con kiểm tra tiền trả lại."]]
  });

  // ===== Bài 69 =====
  bai(69, {
    mucTieu: ["Ôn xem đồng hồ, xem lịch.", "Ôn tính tiền mua bán.", "Giải bài toán thực tế có thời gian và tiền."],
    truyen: ["Cả lớp đi dã ngoại, cô Ohmin làm trưởng đoàn.", "Xe chạy lúc 7 giờ 15 phút, vé mỗi bạn 12 000 đồng.", "Bạn Mèo đến trễ 10 phút, còn đưa nhầm tờ tiền!", "Con làm phó đoàn, lo giờ giấc và tiền vé giúp cô nhé!"],
    hinh: "🚌🎒🐱",
    hoi: ["Xe chạy lúc 7 giờ 15 phút, Mèo đến trễ 10 phút. Mèo đến lúc mấy giờ?", ["7 giờ 25 phút.", "7 giờ 5 phút.", "8 giờ 15 phút."]],
    manh: [["🕒", "Giờ, phút", ["1 giờ = 60 phút; qua 60 phút thì sang giờ mới."]], ["📅", "Tuần, tháng, năm", ["1 tuần = 7 ngày, 1 năm = 12 tháng, 1 ngày = 24 giờ."]], ["💵", "Tiền", ["Tính tiền hàng trước, rồi mới tính tiền trả lại."]]],
    de: [H.xemGio(1), H.soNgay, H.tongTien, H.namThang, H.doiTien],
    vua: [H.lich, H.thoi, H.gioKem, H.muaNhieu, H.phut],
    kho: [H.quaGio, H.muaThoi, H.quaThang, H.lich, H.muaThoi],
    tt: [noiGio, noiTien, nhomThang],
    ds: [["Từ 7 giờ 15 phút đến 8 giờ là 45 phút.", true, "60 − 15 = 45."], ["3 vé, mỗi vé 12 000 đồng, hết 36 000 đồng.", true, "12 000 × 3."], ["Tháng 12 có 30 ngày.", false, "Tháng 12 có 31 ngày."], ["19:00 là 9 giờ tối.", false, "19 − 12 = 7 giờ tối."], ["Đưa 100 000 đồng mua hàng 65 000 đồng, được trả 35 000 đồng.", true, "100 000 − 65 000."], ["3 tuần là 21 ngày.", true, "7 × 3."], ["Ngày 30 tháng 4, hôm sau là ngày 31 tháng 4.", false, "Tháng 4 chỉ có 30 ngày, hôm sau là 1 tháng 5."], ["2 giờ là 200 phút.", false, "60 × 2 = 120 phút."], ["10 giờ kém 5 phút là 9 giờ 55 phút.", true, "60 − 5 = 55."]],
    lat: [["3 tuần", "21 ngày"], ["2 năm", "24 tháng"], ["2 ngày", "48 giờ"], ["11 giờ 50 phút", "12 giờ kém 10"], ["10 tờ 10 000 đồng", "100 000 đồng"], ["3 tờ 5 000 đồng", "15 000 đồng"]],
    mo: ["Con lập kế hoạch một buổi sáng Chủ nhật với 50 000 đồng: đi đâu, mấy giờ, tiêu gì?", "Kế hoạch nên có giờ đi, giờ về, tiền từng việc và số tiền còn lại."],
    doi: [() => go("Bộ phim dài 90 phút. Vậy phim dài 1 giờ … phút.", 30, "90 − 60 = 30."), () => go("Bơi 2 buổi mỗi tuần, mỗi vé 20 000 đồng. Một tuần hết … đồng.", 40000, "20 000 × 2."), () => go("Con sinh ngày 1 tháng 6. Hôm nay 27 tháng 5. Còn … ngày nữa là sinh nhật.", 5, "Tháng 5 có 31 ngày: còn 4 ngày hết tháng, thêm 1 ngày.")],
    boMe: ["Kế hoạch dã ngoại", "Con lập bảng giờ và tiền cho một chuyến đi chơi gần nhà.", ["Con ghi đủ giờ bắt đầu, kết thúc.", "Con cộng đúng tổng tiền.", "Con để dành một ít tiền dự phòng."]]
  });

  // ===== Bài 70 =====
  bai(70, {
    mucTieu: ["Nhân số có năm chữ số với số có một chữ số.", "Nhân nhẩm số tròn chục nghìn.", "Giải bài toán gấp lên nhiều lần."],
    truyen: ["Tàu vũ trụ của cô Ohmin bay một vòng quanh Mặt Trăng hết 10 921 km.", "Cô muốn bay 3 vòng ngắm cho đã mắt.", "Máy tính trên tàu hết pin đúng lúc cần tính nhiên liệu!", "Con tính tay thật nhanh cứu cả phi hành đoàn nhé!"],
    hinh: "🛸🌕🦉",
    hoi: ["Bay 3 vòng, mỗi vòng 10 921 km, con làm phép tính gì?", ["10 921 × 3.", "10 921 + 3.", "10 921 : 3."]],
    manh: [["✖️", "Đặt tính", ["Nhân từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn."]], ["🔁", "Số nhớ", ["10 921 × 3: 3 × 9 = 27 viết 7 nhớ 2; 3 × 0 = 0 thêm 2 bằng 2. Nhân tiếp hai hàng còn lại được 32 763."]], ["⚡", "Nhẩm", ["20 000 × 4: 2 chục nghìn × 4 = 8 chục nghìn."]]],
    de: [H.nhan(5), H.nhamNC(10000), H.nhan(5), H.nhamNC(10000)],
    vua: [H.nhan(5), H.gapLan(90000), H.bieuThuc(1000), H.nhan(5)],
    kho: [H.gapLan(90000), H.timNC(5), H.bieuThuc(10000), () => { const a = r(11000, 24000), k = r(2, 4), c = r(1000, 6000); return go(`Mỗi chuyến tàu chở ${f(a)} kg gạo. ${k} chuyến chở được, đã bán ${f(c)} kg. Còn … kg.`, a * k - c, `${f(a)} × ${k} = ${f(a * k)}; ${f(a * k)} − ${f(c)} = ${f(a * k - c)}.`); }],
    tt: [noiT("Nối phép nhân với tích.", "20 000 × 4", "12 000 × 3", "15 000 × 2", "31 000 × 3", "10 921 × 3", "25 000 × 4"), xepT("Xếp các tích từ BÉ đến LỚN.", "11 000 × 2", "10 500 × 4", "30 000 × 3", "23 000 × 3", "15 000 × 5"), nhomT(60000, "12 000 × 4", "25 000 × 2", "19 000 × 3", "21 000 × 3", "40 000 × 2", "16 000 × 5")],
    ds: dsT("10 921 × 3 = 32 763", "10 921 × 3 = 30 763", "20 000 × 5 = 100 000", "12 000 × 4 = 48 000", "15 000 × 3 = 35 000", "11 111 × 9 = 99 999", "30 000 × 3 = 60 000", "25 000 × 2 = 50 000", "10 005 × 6 = 60 030", "10 005 × 6 = 60 300"),
    lat: latT("20 000 × 3", "12 000 × 4", "15 000 × 5", "33 000 × 3", "10 100 × 7", "25 000 × 2"),
    mo: ["Làm sao biết 10 921 × 3 không thể là 327 630?", "10 921 gần 11 000, nhân 3 khoảng 33 000, nên 327 630 quá lớn."],
    doi: [() => go("Vé tàu 35 000 đồng một người. 2 người hết … đồng.", 70000, "35 000 × 2."), () => go("Mỗi tuần con tiết kiệm 12 000 đồng. 4 tuần có … đồng.", 48000, "12 000 × 4."), () => go("Mỗi gói kẹo 16 500 đồng. 3 gói giá … đồng.", 49500, "16 500 × 3.")],
    boMe: ["Tính tiền cho cả nhà", "Con chọn một món ăn, nhân giá với số người trong nhà.", ["Con đặt tính đúng.", "Con ước lượng trước.", "Con nói được kết quả có hợp lí không."]]
  });

  // ===== Bài 71 =====
  bai(71, {
    mucTieu: ["Chia số có năm chữ số cho số có một chữ số.", "Viết đúng chữ số 0 ở thương.", "Giải bài toán chia đều, có dư."],
    truyen: ["Nhà máy Bong Bóng làm được 40 020 quả bóng bay.", "Cần chia đều cho 4 thành phố trước giờ lễ hội.", "Máy chia in ra “10 05”, cả nhà máy đứng nhìn nhau: thiếu số nào rồi?", "Con sửa máy chia, tìm chữ số bị mất nhé!"],
    hinh: "🎈🏭🎈",
    hoi: ["40 020 : 4 bằng bao nhiêu?", ["10 005.", "1 005.", "10 050."]],
    manh: [["➗", "Chia từ trái sang phải", ["Chia, nhân, trừ, hạ lần lượt đến hết."]], ["0️⃣", "Chữ số 0 ở thương", ["Hạ một chữ số mà chưa đủ chia thì viết 0 rồi hạ tiếp.", "40 020 : 4 = 10 005."]], ["🧩", "Số dư và thử lại", ["Số dư bé hơn số chia.", "Thương × số chia + số dư = số bị chia."]]],
    de: [H.chia(5), H.nhamNC(10000), H.chia(5), H.nhamNC(10000)],
    vua: [H.chia(5), H.chiaDu(5), H.quen0(5), H.chia(5), H.chiaDu(5)],
    kho: [H.chiaDeu(5), H.thungHang(5), H.timNC(5), H.chiaDeu(5)],
    tt: [noiT("Nối phép chia với thương.", "60 000 : 3", "80 000 : 2", "40 020 : 4", "90 000 : 9", "45 000 : 5", "36 000 : 6"), xepT("Xếp các thương từ BÉ đến LỚN.", "60 000 : 6", "84 000 : 4", "90 000 : 3", "15 000 : 5", "80 000 : 2"), () => nhom("Chia hết hay có dư?", ["Chia hết", "Có dư"], lay(["40 020 : 4", "90 000 : 3", "40 005 : 5", "82 000 : 4"], 3), lay(["40 003 : 5", "90 001 : 3", "77 777 : 2", "10 006 : 4"], 3), "Chia xong không thừa gì là chia hết.")],
    ds: dsT("40 020 : 4 = 10 005", "40 020 : 4 = 1 005", "80 000 : 4 = 20 000", "90 015 : 3 = 30 005", "42 000 : 7 = 6 000", "50 000 : 5 = 1 000", "63 000 : 9 = 7 000").concat([["Chia cho 7 thì số dư có thể là 7.", false, "Số dư phải bé hơn 7."], ["12 345 : 5 là phép chia hết.", true, "2 469 × 5 = 12 345."]]),
    lat: latT("80 000 : 2", "90 000 : 3", "40 020 : 4", "42 000 : 7", "70 000 : 7", "82 000 : 4"),
    mo: ["Con chỉ cho bạn cách kiểm tra 90 015 : 3 = 30 005.", "Lấy 30 005 × 3 = 90 015, bằng số bị chia nên đúng."],
    doi: [() => go("Ba bạn góp đều nhau mua bóng 75 000 đồng. Mỗi bạn góp … đồng.", 25000, "75 000 : 3."), () => go("Mua 5 quyển vở hết 45 000 đồng. Mỗi quyển … đồng.", 9000, "45 000 : 5."), () => go("Đi 4 ngày được 48 000 m, mỗi ngày như nhau. Mỗi ngày đi … m.", 12000, "48 000 : 4.")],
    boMe: ["Chia hoá đơn", "Cả nhà ăn quà vặt, con chia đều tiền cho từng người.", ["Con chia đúng từ hàng cao nhất.", "Con thử lại bằng phép nhân.", "Con nói được chia hết hay có dư."]]
  });

  // ===== Bài 72 =====
  bai(72, {
    mucTieu: ["Ôn nhân, chia trong phạm vi 100 000.", "Tính giá trị biểu thức, tìm số chưa biết.", "Giải bài toán hai bước."],
    truyen: ["Lâu đài Phép Tính có hai anh em sinh đôi: Nhân và Chia.", "Anh Nhân làm cái gì cũng to ra, em Chia làm cái gì cũng bé lại.", "Hôm nay hai anh em nghịch đũa thần, cả lâu đài lúc phình lúc xẹp!", "Con dùng phép tính ngược để trả mọi thứ về như cũ nhé!"],
    hinh: "🏰🪄👬",
    hoi: ["Một số nhân 3 thành 36 000. Muốn tìm số ban đầu, con làm gì?", ["Lấy 36 000 : 3.", "Lấy 36 000 × 3.", "Lấy 36 000 − 3."]],
    manh: [["🔄", "Phép tính ngược", ["Tìm thừa số: lấy tích chia cho thừa số kia.", "Tìm số bị chia: lấy thương nhân số chia."]], ["🧮", "Biểu thức", ["Ngoặc trước, nhân chia sau đó, cộng trừ cuối cùng."]], ["📝", "Hai bước", ["Biết nhiều phần, muốn tìm vài phần: tìm một phần trước."]]],
    de: [H.nhan(5), H.chia(5), H.nhamNC(10000), H.nhan(5)],
    vua: [H.bieuThuc(10000), H.chiaDu(5), H.timNC(5), H.quen0(5), H.bieuThuc(1000)],
    kho: [H.gapLan(90000), H.chiaDeu(5), H.thungHang(5), H.timNC(5), () => { const q = r(2, 9) * 1000, m = r(3, 5), n = r(6, 9); return go(`${m} hộp bánh giá ${f(q * m)} đồng. ${n} hộp như thế giá … đồng.`, q * n, `Một hộp: ${f(q * m)} : ${m} = ${f(q)}. ${n} hộp: ${f(q)} × ${n} = ${f(q * n)}.`); }],
    tt: [noiT("Nối biểu thức với giá trị.", "20 000 + 10 000 × 3", "(20 000 + 10 000) × 3", "80 000 : 2 − 10 000", "90 000 − 30 000 : 3", "(90 000 − 30 000) : 3"), xepT("Xếp giá trị từ BÉ đến LỚN.", "10 000 × 4 − 5 000", "60 000 : 3 + 1 000", "12 500 × 4", "90 000 : 9", "12 000 × 6"), nhomT(40000, "80 000 : 4", "10 000 × 3", "9 500 × 4", "20 000 × 4", "11 000 × 4", "90 000 : 2")],
    ds: dsT("24 000 : 6 × 2 = 8 000", "24 000 : 6 × 2 = 2 000", "10 000 + 20 000 × 2 = 60 000", "10 000 + 20 000 × 2 = 50 000", "(30 000 + 10 000) : 8 = 5 000", "72 000 : 8 = 9 000", "72 000 : 9 = 9 000", "18 000 × 5 = 90 000", "36 000 : 3 : 2 = 6 000"),
    lat: latT("18 000 × 5", "72 000 : 8", "36 000 : 6", "24 000 × 2", "81 000 : 3", "16 000 × 4"),
    mo: ["Có 24 000 đồng mua được 3 cái bánh. Muốn biết 5 cái giá bao nhiêu, vì sao phải tìm giá 1 cái trước?", "Vì từ giá 1 cái mới nhân lên được 5 cái: 24 000 : 3 = 8 000; 8 000 × 5 = 40 000."],
    doi: [() => go("3 hộp sữa giá 27 000 đồng. 5 hộp giá … đồng.", 45000, "27 000 : 3 = 9 000; 9 000 × 5 = 45 000."), () => go("Con để dành gấp 3 lần em. Em có 15 000 đồng, con có … đồng.", 45000, "15 000 × 3."), () => go("Có 60 000 đồng, mua vé 7 000 đồng một vé. Mua được nhiều nhất … vé.", 8, "7 000 × 8 = 56 000; 7 000 × 9 = 63 000 thì vượt.")],
    boMe: ["Săn giá rẻ", "Con so giá một hộp khi mua lẻ và khi mua cả lốc ở siêu thị.", ["Con chia để tìm giá một hộp.", "Con so sánh đúng.", "Con nói được nên mua kiểu nào."]]
  });

  // ===== Bài 73 =====
  bai(73, {
    mucTieu: ["Biết thu thập, phân loại, ghi chép số liệu.", "Đọc bảng số liệu.", "Trả lời câu hỏi dựa vào bảng."],
    truyen: ["Căng tin Rừng Xanh hỏi: “Ngày mai nấu món gì?”", "Cả trăm cái miệng cùng hét, bác Gấu đầu bếp chẳng nghe ra món nào.", "Bác nấu đại nồi súp cà rốt, chỉ có Thỏ ăn hết.", "Con giúp bác hỏi ý kiến và lập bảng cho rõ ràng nhé!"],
    hinh: "🐻👨‍🍳🥕",
    hoi: ["Muốn biết món nào nhiều bạn thích nhất, bác Gấu nên làm gì?", ["Hỏi từng bạn rồi ghi lại.", "Hỏi một bạn thôi.", "Tự đoán."]],
    manh: [["📝", "Thu thập", ["Hỏi, đếm, quan sát rồi ghi lại.", "Mỗi lần gạch một vạch, đủ 5 vạch thành một bó."]], ["🗂️", "Phân loại", ["Xếp những thứ giống nhau vào cùng một nhóm rồi đếm từng nhóm."]], ["📊", "Đọc bảng", ["Hàng trên ghi tên, hàng dưới ghi số. Dóng thẳng cột để đọc."], H.veBang({ t: "Số bạn thích mỗi món", c: ["Phở", "Cơm", "Bún"], d: [18, 12, 9] })]],
    de: [H.docBang, H.nhieuNhat, H.vach, H.docBang],
    vua: [H.hon, H.tongBang, H.nhieuNhat, H.vach, H.hon],
    kho: [H.tongBang, H.banDau, H.hon, H.banDau, () => { const a = r(10, 20), b = r(5, 12), t = a + b + r(6, 15); return go(`Lớp có ${t} bạn, mỗi bạn chọn một món: ${a} bạn thích phở, ${b} bạn thích cơm, còn lại thích bún. Có … bạn thích bún.`, t - a - b, `${t} − ${a} − ${b} = ${t - a - b}.`); }],
    tt: [H.xepBang, noiVach, nhomBang],
    ds: [["Thu thập số liệu là hỏi, đếm và ghi lại.", true, "Đúng."], ["2 bó 5 vạch và 3 vạch lẻ là 13.", true, "5 × 2 + 3."], ["Chỉ hỏi một bạn là biết cả lớp thích gì.", false, "Phải hỏi từng bạn."], ["Bảng số liệu giúp so sánh nhanh hơn.", true, "Nhìn các số là biết."], ["Phân loại là trộn lẫn mọi thứ vào nhau.", false, "Là xếp thứ cùng loại vào một nhóm."], ["Trong bảng, số lớn nhất ứng với cột nhiều nhất.", true, "Đúng."], ["Phở 18 bạn, cơm 12 bạn: phở nhiều hơn 6 bạn.", true, "18 − 12 = 6."], ["4 bó 5 vạch là 9.", false, "5 × 4 = 20."]],
    lat: [["1 bó 5 vạch", "5"], ["3 bó 5 vạch", "15"], ["2 bó và 4 vạch", "14"], ["4 bó và 1 vạch", "21"], ["18 nhiều hơn 10", "8"], ["12 + 9 + 9", "30"]],
    mo: ["Con muốn biết trong nhà mọi người thích quả gì nhất. Con sẽ làm những bước nào?", "Hỏi từng người, gạch vạch theo từng loại quả, đếm, lập bảng rồi tìm số lớn nhất."],
    doi: [() => go("Con đếm giày trong nhà: 6 đôi của mẹ, 4 đôi của bố, 5 đôi của con. Tất cả … đôi.", 15, "6 + 4 + 5."), () => go("Trong tuần có 4 ngày nắng, còn lại là ngày mưa. Có … ngày mưa.", 3, "7 − 4 = 3."), () => chon("Muốn biết trong tủ có bao nhiêu áo mỗi màu, việc đầu tiên là:", "Xếp áo theo từng màu", ["Đoán một con số", "Đếm số móc áo"], "Phân loại trước rồi mới đếm từng nhóm.")],
    boMe: ["Nhà mình thích gì?", "Con hỏi mọi người về món ăn yêu thích, gạch vạch và lập bảng.", ["Con hỏi đủ mọi người.", "Con đếm đúng số vạch.", "Con nêu được một nhận xét."]]
  });

  // ===== Bài 74 =====
  bai(74, {
    mucTieu: ["Hiểu các từ “chắc chắn”, “có thể”, “không thể”.", "Nhận xét khả năng xảy ra của một việc.", "Giải thích được vì sao."],
    truyen: ["Ảo thuật gia Mèo đội mũ cao, chìa ra chiếc hộp bí mật.", "“Tôi đoán bạn sẽ lấy được bóng đỏ!” Cả sân khấu vỗ tay rào rào.", "Nhưng Sóc ghé mắt nhìn: trong hộp toàn là bóng đỏ!", "Con xem lúc nào là tài thật, lúc nào là mẹo của Mèo nhé!"],
    hinh: "🎩🐱🔴",
    hoi: ["Hộp toàn bóng đỏ, lấy một quả thì được bóng đỏ. Việc đó thế nào?", ["Chắc chắn.", "Có thể.", "Không thể."]],
    manh: [["✅", "Chắc chắn", ["Lần nào cũng xảy ra: hộp toàn bóng đỏ, lấy được bóng đỏ."], H.bong(["🔴", "🔴", "🔴"])], ["❓", "Có thể", ["Lúc xảy ra, lúc không: hộp có cả bóng đỏ và bóng xanh."], H.bong(["🔴", "🔵", "🔴"])], ["⛔", "Không thể", ["Không bao giờ xảy ra: hộp không có bóng vàng mà đòi lấy bóng vàng."]]],
    de: [H.khaNang, H.khaDoi, H.khaNang],
    vua: [H.khaNang, H.khaDoi, H.khaNang, () => { const n = r(2, 6); return go(`Hộp có ${n} bóng đỏ. Muốn chắc chắn lấy được bóng đỏ thì trong hộp được có … quả bóng màu khác.`, 0, "Chỉ khi toàn bóng đỏ mới chắc chắn."); }],
    kho: [H.layBong, H.khaDoi, H.layBong, H.khaNang, () => { const n = r(3, 6); return go(`Ngăn kéo có ${n} chiếc tất trắng và ${n} chiếc tất đen. Không nhìn, phải lấy ít nhất … chiếc để chắc chắn có hai chiếc cùng màu.`, 3, "Lấy 2 chiếc có thể khác màu; chiếc thứ ba chắc chắn trùng một trong hai màu."); }],
    tt: [noiKN, nhomKN, () => xep("Xếp theo khả năng lấy được bóng đỏ: KHÔNG THỂ, CÓ THỂ, CHẮC CHẮN.", ["hộp có 4 bóng xanh", "hộp có 2 bóng đỏ, 2 bóng xanh", "hộp có 4 bóng đỏ"], "Không có bóng đỏ, có lẫn bóng đỏ, toàn bóng đỏ.")],
    ds: [["Hộp có bóng đỏ và bóng xanh, lấy được bóng đỏ là chắc chắn.", false, "Chỉ là có thể, vì cũng có thể lấy bóng xanh."], ["Gieo xúc xắc được 0 chấm là không thể.", true, "Mặt ít nhất có 1 chấm."], ["Hôm nay thứ Hai thì chắc chắn ngày mai là thứ Ba.", true, "Thứ tự ngày không đổi."], ["Tung đồng xu chắc chắn được mặt ngửa.", false, "Có thể ngửa, có thể sấp."], ["“Có thể” nghĩa là lần nào cũng xảy ra.", false, "Lúc xảy ra, lúc không."], ["Hộp chỉ có bút xanh, lấy được bút đỏ là không thể.", true, "Trong hộp không có bút đỏ."], ["Tháng sau có ít nhất 28 ngày là chắc chắn.", true, "Tháng nào cũng có từ 28 ngày."], ["Con có thể gặp cầu vồng sau cơn mưa.", true, "Lúc có, lúc không."]],
    lat: [["lấy bóng đỏ từ hộp toàn bóng đỏ", "chắc chắn"], ["lấy bóng đỏ từ hộp toàn bóng xanh", "không thể"], ["tung đồng xu được mặt sấp", "có thể"], ["số chấm lớn nhất của xúc xắc", "6 chấm"], ["số mặt của đồng xu", "2 mặt"], ["số mặt của xúc xắc", "6 mặt"]],
    mo: ["Con kể một việc chắc chắn, một việc có thể, một việc không thể xảy ra ngày mai.", "Ví dụ: Mặt Trời mọc (chắc chắn), trời mưa (có thể), con cao bằng ngôi nhà (không thể)."],
    doi: [() => chon("Mẹ để trong túi 3 kẹo dâu và 1 kẹo bạc hà. Con thò tay lấy được kẹo dâu là việc:", "có thể", ["chắc chắn", "không thể"], "Cũng có khi lấy phải kẹo bạc hà."), () => chon("Tủ lạnh hết kem. Con mở tủ lấy được kem là việc:", "không thể", ["có thể", "chắc chắn"], "Trong tủ không có kem."), () => chon("Con ăn hết bánh thì đĩa trống. Đó là việc:", "chắc chắn", ["có thể", "không thể"], "Ăn hết thì không còn gì.")],
    boMe: ["Chiếc túi bí mật", "Bố mẹ bỏ vài món vào túi, con hỏi và nói khả năng lấy được từng món.", ["Con dùng đúng ba từ.", "Con giải thích được vì sao.", "Con tự nghĩ ra một chiếc túi đố lại."]]
  });

  // ===== Bài 75 =====
  bai(75, {
    mucTieu: ["Tự thu thập và phân loại số liệu.", "Lập bảng và đọc bảng số liệu.", "Rút ra nhận xét từ bảng."],
    truyen: ["Trạm cứu hộ động vật vừa đón một xe đầy ắp thú con.", "Mèo, chó, thỏ, rùa chạy lung tung, sổ ghi chép bị rùa nhai mất!", "Cô bác sĩ cần biết mỗi loài mấy con để chuẩn bị sữa.", "Con đếm và lập lại bảng cho trạm nhé!"],
    hinh: "🐶🐱🐢",
    hoi: ["Các con vật chạy lung tung, con đếm thế nào cho khỏi sót?", ["Gom từng loài lại rồi đếm.", "Đếm con nào cũng được.", "Nhìn lướt một cái."]],
    manh: [["🔍", "Chọn điều cần biết", ["Ví dụ: mỗi loài có bao nhiêu con?"]], ["✏️", "Ghi chép", ["Gạch vạch theo từng loài, đủ 5 vạch buộc một bó."]], ["📊", "Lập bảng, nhận xét", ["Ghi số vào bảng.", "Nhận xét: loài nào nhiều nhất, ít nhất, tất cả bao nhiêu?"], H.veBang({ t: "Số thú ở trạm cứu hộ", c: ["Mèo", "Chó", "Thỏ", "Rùa"], d: [11, 8, 14, 5] })]],
    de: [H.docBang, H.vach, H.nhieuNhat, () => { const v = lay(["🐶", "🐱", "🐰", "🐢"], 3), n = v.map(() => r(2, 7)), i = r(0, 2); return go(`Đếm xem có … con ${{ "🐶": "chó", "🐱": "mèo", "🐰": "thỏ", "🐢": "rùa" }[v[i]]}.`, n[i], `Con gạch từng con đã đếm để khỏi sót: có ${n[i]} con.`, `<div style="font-size:34px;line-height:1.5;max-width:420px;margin:auto">${tron(v.flatMap((x, k) => Array(n[k]).fill(x))).join(" ")}</div>`); }],
    vua: [H.hon, H.tongBang, H.vach, H.nhieuNhat, H.hon],
    kho: [H.tongBang, H.banDau, H.hon, H.banDau, () => { const a = r(5, 12), k = r(2, 3); return go(`Trạm có ${a} con rùa, số thỏ gấp ${k} lần số rùa. Cả thỏ và rùa có … con.`, a * (k + 1), `Thỏ: ${a} × ${k} = ${a * k}; cả hai: ${a * (k + 1)}.`); }],
    tt: [H.xepBang, noiVach, nhomBang],
    ds: [["Đếm xong nên gạch bỏ để khỏi đếm lại.", true, "Tránh đếm sót hoặc đếm trùng."], ["Mèo 11, chó 8, thỏ 14, rùa 5: thỏ nhiều nhất.", true, "14 lớn nhất."], ["Mèo 11, chó 8, thỏ 14, rùa 5: tất cả 38 con.", true, "11 + 8 + 14 + 5 = 38."], ["Mèo 11, rùa 5: mèo nhiều hơn rùa 16 con.", false, "11 − 5 = 6."], ["Lập bảng xong là hết việc, không cần nhận xét.", false, "Nhận xét mới trả lời được câu hỏi ban đầu."], ["3 bó 5 vạch và 1 vạch là 16.", true, "15 + 1."], ["Mỗi loài phải ghi vào đúng cột của mình.", true, "Ghi nhầm cột là sai số liệu."], ["Bảng chỉ ghi được số người.", false, "Đếm được thứ gì cũng ghi vào bảng được."]],
    lat: [["2 bó 5 vạch", "10"], ["3 bó và 1 vạch", "16"], ["5 bó 5 vạch", "25"], ["11 + 8", "19"], ["14 nhiều hơn 5", "9"], ["gấp đôi 14", "28"]],
    mo: ["Con vừa lập bảng số đồ chơi. Con viết hai nhận xét từ bảng.", "Ví dụ: Ô tô nhiều nhất, có 9 chiếc. Ô tô nhiều hơn bóng 6 chiếc."],
    doi: [() => go("Trong hộp bút có 5 bút chì, 3 bút mực, 7 bút màu. Tất cả … cái bút.", 15, "5 + 3 + 7."), () => go("Con đếm 10 phút thấy 24 xe máy và 9 ô tô. Xe máy nhiều hơn ô tô … xe.", 15, "24 − 9."), () => chon("Con đếm được 6 cây hoa hồng, 9 cây hoa cúc, 4 cây hoa lan. Loại nào ít nhất?", "Hoa lan", ["Hoa hồng", "Hoa cúc"], "4 bé nhất.")],
    boMe: ["Đếm xe qua cửa", "Hai mẹ con đứng ở cửa sổ 10 phút, gạch vạch số xe theo từng loại rồi lập bảng.", ["Con phân loại đúng.", "Con lập được bảng.", "Con nêu được hai nhận xét."]]
  });

  // ===== Bài 76 =====
  bai(76, {
    mucTieu: ["Ôn đọc, viết, so sánh số đến 100 000.", "Ôn làm tròn số, chữ số La Mã.", "Lập số theo điều kiện."],
    truyen: ["Bảo tàng Những Con Số mất điện đúng giờ mở cửa.", "Số 40 200 lạc sang phòng số bé, số XIX trốn sau tấm rèm.", "Khách tham quan va phải số 100 000 kêu cái cốp!", "Con cầm đèn pin đưa từng con số về đúng phòng nhé!"],
    hinh: "🏛️🔦🔢",
    hoi: ["Số 40 200 thuộc phòng nào?", ["Phòng số có năm chữ số.", "Phòng số có bốn chữ số.", "Phòng số La Mã."]],
    manh: [["🔢", "Đọc, viết", ["Đọc phần nghìn trước, rồi ba chữ số còn lại.", "40 200: bốn mươi nghìn hai trăm."]], ["⚖️", "So sánh", ["Đếm chữ số, rồi so từ hàng cao nhất."]], ["🎯", "Làm tròn, La Mã", ["Nhìn hàng liền sau, mốc là 5.", "XIX = 19, XX = 20."]]],
    de: [H.gom(5), H.soSanh(5), H.docLM, H.docS(5), H.lien(5)],
    vua: [H.tachTong(5), H.lamTron(5, 100, 1000), H.sapXep(5), H.docKhong(5), H.giaTri(5)],
    kho: [H.lapSo(5), H.bienTron(1000), H.doanSo(5), H.tronVe(5, 1000), H.tongLM],
    tt: [noiLM, H.sapXep(5), xepT("Xếp giá trị từ BÉ đến LỚN.", "40 000 + 200", "40 000 + 2 000", "40 000 + 20", "30 000 + 9 999", "42 000 + 200")],
    ds: [["40 200 đọc là bốn mươi nghìn hai trăm.", true, "Đúng."], ["Số tròn nghìn liền sau 59 000 là 60 000.", true, "59 nghìn thêm 1 nghìn."], ["XIX lớn hơn XX.", false, "19 < 20."], ["Làm tròn 67 499 đến hàng nghìn được 67 000.", true, "Hàng trăm là 4."], ["100 000 là số có năm chữ số.", false, "Có sáu chữ số."], ["Số bé nhất có năm chữ số khác nhau là 12 345.", false, "Là 10 234."], ...dsT("90 000 + 90 = 90 090", "30 000 + 3 000 + 3 = 33 030", "50 000 − 1 = 49 999")],
    lat: [["XVIII", "18"], ["40 000 + 200", "40 200"], ["40 000 + 20", "40 020"], ["liền sau 40 999", "41 000"], ["58 600 (tròn nghìn)", "59 000"], ["10 chục nghìn", "100 000"]],
    mo: ["Dùng các thẻ 0, 2, 4, 6, 8, số lớn nhất và bé nhất có năm chữ số lập được là số nào?", "Lớn nhất 86 420; bé nhất 20 468."],
    doi: [() => go("Trận bóng có 23 680 khán giả. Làm tròn đến hàng nghìn là khoảng …", 24000, "Hàng trăm là 6."), () => go("Đồng hồ chỉ 19 999 bước, con bước thêm 1 bước nữa thành … bước.", 20000, "Liền sau 19 999."), () => chon("Quỹ lớp nào nhiều nhất?", "91 500 đồng", ["89 900 đồng", "90 500 đồng", "19 500 đồng"], "So từ hàng chục nghìn, rồi hàng nghìn.")],
    boMe: ["Bảo tàng số tại nhà", "Con sưu tầm 5 con số quanh nhà, dán lên giấy và thuyết minh từng số.", ["Con đọc đúng.", "Con xếp được thứ tự.", "Con làm tròn được số lớn nhất."]]
  });

  // ===== Bài 77 =====
  bai(77, {
    mucTieu: ["Ôn cộng, trừ trong phạm vi 100 000.", "Tìm số chưa biết.", "Giải bài toán hai bước."],
    truyen: ["Cuộc đua xe Rùa siêu tốc đã đến chặng cuối.", "Đội Mai Xanh đi 45 600 m, còn cách đích 12 850 m.", "Bảng điện tử hỏng, đội Mai Đỏ tuyên bố bừa là mình thắng!", "Con tính lại quãng đường để trao cúp cho đúng nhé!"],
    hinh: "🐢🏎️🏁",
    hoi: ["Cả chặng đua dài bao nhiêu, con làm phép tính gì?", ["45 600 + 12 850.", "45 600 − 12 850.", "45 600 × 2."]],
    manh: [["➕", "Cộng", ["Đặt thẳng cột, cộng từ phải sang trái, đủ 10 thì nhớ 1."]], ["➖", "Trừ", ["Không trừ được thì lấy thêm 10, nhớ 1 sang hàng tiếp theo.", "Thử lại bằng phép cộng."]], ["📝", "Giải toán", ["Tìm điều đã cho, điều phải tìm, rồi chọn phép tính."]]],
    de: [H.cong(L), H.tru(L), H.nham(1000, L), H.nham(10000, L)],
    vua: [H.timCong(90000), H.tongHai(90000), H.tru(L), H.cong(L)],
    kho: [H.conLai(90000), H.chuSoCong(5), H.tongHai(90000), H.timCong(90000)],
    tt: [noiT("Nối phép tính với kết quả.", "45 000 + 15 000", "90 000 − 20 000", "33 000 + 7 000", "100 000 − 5 000", "80 000 − 800", "12 000 + 13 000"), xepT("Xếp kết quả từ BÉ đến LỚN.", "60 000 − 55 000", "18 000 + 2 000", "75 000 − 40 000", "44 000 + 44 000", "50 000 + 5 000"), nhomT(45000, "20 000 + 24 000", "90 000 − 50 000", "61 000 − 20 000", "30 000 + 16 000", "100 000 − 50 000", "44 000 + 4 000")],
    ds: dsT("45 600 + 12 850 = 58 450", "45 600 + 12 850 = 57 450", "70 000 − 25 000 = 45 000", "36 000 + 4 000 − 10 000 = 30 000", "99 000 − 900 = 90 000", "50 500 + 500 = 51 000", "80 000 − 8 = 79 992", "61 000 − 1 000 = 51 000", "27 500 + 27 500 = 55 000"),
    lat: latT("45 000 + 15 000", "90 000 − 20 000", "27 500 + 27 500", "100 000 − 5 000", "66 000 − 6 600", "9 999 + 1"),
    mo: ["Con ra một đề toán có hai phép tính cộng và trừ, số trong phạm vi 100 000.", "Đề cần có số ban đầu, phần thêm vào, phần bớt đi và một câu hỏi."],
    doi: [() => go("Lợn đất có 68 000 đồng, con mua quà 35 000 đồng. Còn … đồng.", 33000, "68 000 − 35 000."), () => go("Nhà con đi 18 500 m, nghỉ, rồi đi tiếp 21 500 m. Tất cả … m.", 40000, "18 500 + 21 500."), () => go("Bóng 42 000 đồng, bơm 26 000 đồng. Đưa 100 000 đồng, được trả lại … đồng.", 32000, "42 000 + 26 000 = 68 000; 100 000 − 68 000.")],
    boMe: ["Kế toán gia đình", "Con cộng tiền ba món chi trong ngày rồi trừ vào số tiền mẹ đưa ban đầu.", ["Con ghi đủ các khoản.", "Con tính đúng.", "Con thử lại được."]]
  });

  // ===== Bài 78 =====
  bai(78, {
    mucTieu: ["Ôn nhân, chia trong phạm vi 100 000.", "Tính giá trị biểu thức.", "Giải bài toán gấp, giảm, chia đều."],
    truyen: ["Phòng thí nghiệm có hai lọ thuốc: lọ Phóng To và lọ Thu Nhỏ.", "Giáo sư Chuột nhỏ nhầm, viên phô mai phóng to gấp 4 lần, chặn kín cửa!", "Muốn ra ngoài phải thu nhỏ đúng số lần.", "Con tính liều thuốc chuẩn xác cứu giáo sư nhé!"],
    hinh: "🐭🧪🧀",
    hoi: ["Phô mai to gấp 4 lần. Muốn về như cũ phải làm gì?", ["Giảm đi 4 lần.", "Bớt đi 4.", "Gấp lên 4 lần nữa."]],
    manh: [["✖️", "Nhân", ["Nhân từ phải sang trái, có nhớ thì cộng thêm."]], ["➗", "Chia", ["Chia từ trái sang phải, chưa đủ chia thì viết 0 vào thương."]], ["🧮", "Biểu thức", ["Ngoặc trước; nhân, chia trước; cộng, trừ sau."]]],
    de: [H.nhan(5), H.chia(5), H.nhamNC(10000), H.nhan(4), H.chia(4)],
    vua: [H.bieuThuc(1000), H.chiaDu(5), H.timNC(5), H.quen0(5), H.bieuThuc(10000)],
    kho: [H.chiaDeu(5), H.gapLan(90000), H.thungHang(5), H.timNC(5)],
    tt: [noiT("Nối biểu thức với giá trị.", "15 000 × 4", "72 000 : 9", "(8 000 + 2 000) × 3", "8 000 + 2 000 × 3", "50 000 : 2", "9 000 × 6"), xepT("Xếp giá trị từ BÉ đến LỚN.", "35 000 : 7", "3 000 × 5", "80 000 : 4", "6 500 × 4", "16 000 × 5"), nhomT(20000, "4 000 × 4", "60 000 : 5", "90 000 : 6", "7 000 × 4", "50 000 : 2", "11 000 × 3")],
    ds: dsT("12 500 × 4 = 50 000", "12 500 × 4 = 48 000", "56 000 : 8 = 7 000", "56 000 : 7 = 7 000", "81 000 : 9 = 9 000", "10 000 − 2 000 × 4 = 32 000", "10 000 − 2 000 × 4 = 2 000", "(10 000 − 2 000) × 4 = 32 000", "60 000 : 6 : 2 = 5 000"),
    lat: latT("15 000 × 4", "72 000 : 9", "12 500 × 4", "56 000 : 8", "81 000 : 9", "30 000 × 3"),
    mo: ["Gấp 3 lần khác gì với thêm 3 đơn vị?", "Gấp 3 lần thì nhân với 3; thêm 3 đơn vị thì cộng 3. 1 000 gấp 3 lần là 3 000, thêm 3 là 1 003."],
    doi: [() => go("Một chục trứng 32 000 đồng. Mua 3 chục hết … đồng.", 96000, "32 000 × 3."), () => go("Gói 6 hộp sữa giá 48 000 đồng. Mỗi hộp … đồng.", 8000, "48 000 : 6."), () => go("Đồ chơi 80 000 đồng, giảm giá 2 lần. Còn … đồng.", 40000, "80 000 : 2.")],
    boMe: ["Công thức nấu ăn", "Con nhân công thức một món ăn (gam bột, ml nước) cho gấp đôi, gấp ba số người.", ["Con nhân đủ mọi nguyên liệu.", "Con giữ đúng đơn vị.", "Con giải thích được cách làm."]]
  });

  // ===== Bài 79 =====
  bai(79, {
    mucTieu: ["Ôn góc, hình tròn, chu vi, diện tích.", "Ôn đơn vị đo: mm, cm, m, km, g, kg, ml, l, °C.", "Ôn đồng hồ, lịch, tiền."],
    truyen: ["Kiến trúc sư Nhện nhận xây công viên cho côn trùng.", "Hàng rào bao nhiêu mét? Bãi cỏ rộng bao nhiêu? Mấy giờ khai trương?", "Nhện có tám chân mà vẫn không cầm hết từng ấy thước!", "Con đeo túi dụng cụ, làm phụ tá cho Nhện nhé!"],
    hinh: "🕷️📐🌳",
    hoi: ["Muốn biết cần bao nhiêu mét hàng rào, Nhện tính gì?", ["Chu vi.", "Diện tích.", "Nhiệt độ."]],
    manh: [["📏", "Chu vi", ["Chữ nhật: (dài + rộng) × 2; vuông: cạnh × 4; hình khác: cộng các cạnh."]], ["🟦", "Diện tích", ["Chữ nhật: dài × rộng; vuông: cạnh × cạnh. Đơn vị cm²."]], ["⚖️", "Đo lường", ["1 cm = 10 mm; 1 m = 100 cm; 1 km = 1 000 m.", "1 kg = 1 000 g; 1 l = 1 000 ml; 1 giờ = 60 phút."]]],
    de: [H.cvCN, H.dtCN, H.cvHV, H.dtHV, H.xemGio(1), () => { const [t, a, s] = mot([["cm", 10, "mm"], ["m", 100, "cm"], ["km", 1000, "m"], ["kg", 1000, "g"], ["l", 1000, "ml"]]), k = r(2, 9); return go(`${k} ${t} = … ${s}`, k * a, `1 ${t} = ${f(a)} ${s}, nên ${k} ${t} = ${f(k * a)} ${s}.`); }],
    vua: [H.rongCN, H.canhHV, H.dtDoi, H.gioKem, H.dtCanh, H.cvDoi],
    kho: [H.dtGap, H.rao, H.dtTuCV, H.dtGhep, H.quaGio, H.muaThoi],
    tt: [noiHinh, () => noi("Nối số đo bằng nhau.", lay([["3 cm", "30 mm"], ["2 km", "2 000 m"], ["4 kg", "4 000 g"], ["2 l", "2 000 ml"], ["3 m", "300 cm"], ["2 giờ", "120 phút"]], 4), "Đổi về đơn vị bé hơn rồi so."), () => nhom("Đo độ dài hay đo cân nặng?", ["Độ dài", "Cân nặng"], lay(["mm", "cm", "km", "m"], 3), ["g", "kg", mot(["ki-lô-gam", "gam"])], "mm, cm, m, km đo độ dài; g, kg đo cân nặng.")],
    ds: [["1 km = 1 000 m", true, "Đúng."], ["5 cm = 500 mm", false, "5 cm = 50 mm."], ["Hình vuông cạnh 6 cm có diện tích 36 cm².", true, "6 × 6."], ["Đường kính dài gấp đôi bán kính.", true, "Đúng."], ["Góc vuông lớn hơn mọi góc.", false, "Có góc không vuông lớn hơn góc vuông."], ["Quả trứng gà nặng khoảng 50 kg.", false, "Khoảng 50 g."], ["Cơ thể khoẻ mạnh khoảng 37 °C.", true, "Đúng."], ["1 l 500 ml = 1 500 ml", true, "1 000 + 500."], ["Chữ nhật 9 cm × 3 cm có chu vi 27 cm.", false, "(9 + 3) × 2 = 24; 27 là diện tích."]],
    lat: [["1 km", "1 000 m"], ["1 m", "100 cm"], ["1 cm", "10 mm"], ["vuông cạnh 9 cm: diện tích", "81 cm²"], ["vuông cạnh 9 cm: chu vi", "36 cm"], ["2 giờ", "120 phút"]],
    mo: ["Con chọn đơn vị nào để đo: chiều dài con kiến, đường về quê, cân nặng quả cam, nước trong thìa?", "mm, km, g, ml."],
    doi: [() => go("Bể cá dài 60 cm, rộng 30 cm. Dán băng quanh miệng bể hết … cm.", 180, "(60 + 30) × 2."), () => go("Con uống 3 cốc nước, mỗi cốc 250 ml. Tất cả … ml.", 750, "250 × 3."), () => go("Bàn cờ vuông cạnh 8 ô. Bàn cờ có … ô.", 64, "8 × 8.")],
    boMe: ["Kĩ sư đo đạc", "Con đo cửa ra vào, cân một quả táo, đo nhiệt độ nước uống và ghi lại.", ["Con chọn đúng dụng cụ.", "Con ghi đúng đơn vị.", "Con ước lượng trước khi đo."]]
  });

  // ===== Bài 80 =====
  bai(80, {
    mucTieu: ["Ôn đọc bảng số liệu, trả lời câu hỏi.", "Ôn thu thập, phân loại.", "Ôn khả năng xảy ra của một việc."],
    truyen: ["Đài khí tượng Đom Đóm dự báo: “Mai có thể mưa, có thể nắng!”", "Cả xóm cười ồ: nói thế ai chẳng nói được.", "Đom Đóm đưa ra cuốn sổ ghi thời tiết cả tháng để chứng minh.", "Con đọc sổ, giúp Đom Đóm dự báo cho thuyết phục nhé!"],
    hinh: "✨🌦️📒",
    hoi: ["“Mai có thể mưa” nghĩa là gì?", ["Có khi mưa, có khi không.", "Chắc chắn mưa.", "Không bao giờ mưa."]],
    manh: [["📊", "Bảng số liệu", ["Đọc tên bảng, rồi dóng cột để tìm số."], H.veBang({ t: "Thời tiết tháng này", c: ["Nắng", "Mưa", "Nhiều mây"], d: [14, 9, 7] })], ["➕", "So sánh, tính tổng", ["Nhiều hơn bao nhiêu: làm phép trừ. Tất cả bao nhiêu: làm phép cộng."]], ["🎲", "Khả năng", ["Chắc chắn, có thể, không thể."]]],
    de: [H.docBang, H.nhieuNhat, H.khaNang, H.khaDoi, H.vach],
    vua: [H.tongBang, H.hon, H.khaNang, H.nhieuNhat, H.khaDoi],
    kho: [H.hon, H.tongBang, H.banDau, H.layBong, H.layBong],
    tt: [H.xepBang, noiKN, nhomKN, noiVach],
    ds: [["Nắng 14 ngày, mưa 9 ngày: nắng nhiều hơn 5 ngày.", true, "14 − 9."], ["14 + 9 + 7 = 30 ngày.", true, "Cả tháng có 30 ngày."], ["Gieo xúc xắc được 3 chấm là chắc chắn.", false, "Chỉ là có thể."], ["Tháng này có 9 ngày mưa thì tháng sau chắc chắn có 9 ngày mưa.", false, "Mỗi tháng một khác."], ["Hộp toàn kẹo dâu, lấy được kẹo cam là không thể.", true, "Không có kẹo cam."], ["Muốn biết cột nào ít nhất thì tìm số bé nhất.", true, "Đúng."], ["6 bó 5 vạch là 30.", true, "5 × 6."], ["Hôm nay ngày 30 tháng 6, ngày mai chắc chắn là ngày 31 tháng 6.", false, "Tháng 6 chỉ có 30 ngày."]],
    lat: [["14 nhiều hơn 9", "5"], ["6 bó 5 vạch", "30"], ["ngày mai là một ngày trong tuần", "chắc chắn"], ["một tuần có 10 ngày", "không thể"], ["ngày mai trời nắng", "có thể"], ["2 bó và 2 vạch", "12"]],
    mo: ["Trong sổ có 14 ngày nắng, 9 ngày mưa. Theo con ngày mai dễ nắng hay dễ mưa hơn? Có chắc chắn không?", "Dễ nắng hơn vì tháng này nắng nhiều hơn, nhưng không chắc chắn."],
    doi: [() => go("Tuần này con đọc sách các ngày: 10, 15, 20, 15 phút. Tất cả … phút.", 60, "10 + 15 + 20 + 15."), () => chon("Trong túi có 1 viên bi xanh và 9 viên bi đỏ. Con lấy được bi xanh là việc:", "có thể", ["chắc chắn", "không thể"], "Ít nhưng vẫn có thể."), () => go("Con ghi: thứ Hai 3 điểm tốt, thứ Ba 2, thứ Tư 5. Ngày nhiều nhất hơn ngày ít nhất … điểm tốt.", 3, "5 − 2 = 3.")],
    boMe: ["Nhật kí thời tiết", "Con ghi thời tiết 7 ngày, lập bảng rồi đoán thời tiết ngày thứ tám.", ["Con ghi đủ 7 ngày.", "Con lập đúng bảng.", "Con dùng đúng từ “có thể”."]]
  });

  // ===== Bài 81 =====
  bai(81, {
    mucTieu: ["Tổng ôn số và bốn phép tính trong phạm vi 100 000.", "Tổng ôn hình học, đo lường.", "Tổng ôn giải toán, bảng số liệu, khả năng."],
    truyen: ["Chiếc rương cuối cùng của năm học hiện ra, to gấp đôi mọi khi.", "Trên nắp có bốn ổ khoá: Số, Phép tính, Hình, Đo lường.", "Cô Ohmin trao cho con cả chùm chìa khoá đã góp suốt năm.", "Con mở nốt bốn ổ khoá này để nhận bằng nhà toán học lớp Ba nhé!"],
    hinh: "🎓🔑🧰",
    hoi: ["Ổ khoá nào con tự tin mở đầu tiên?", ["Số và phép tính.", "Hình học.", "Đo lường và giải toán."]],
    manh: [["🔢", "Số và phép tính", ["Đọc, viết, so sánh, làm tròn số đến 100 000.", "Cộng, trừ, nhân: tính từ phải; chia: tính từ trái."]], ["📐", "Hình và đo", ["Chu vi đi quanh, diện tích phủ kín.", "Nhớ đổi về cùng đơn vị trước khi tính."]], ["📝", "Giải toán", ["Đọc kĩ, gạch chân câu hỏi, tính từng bước, thử lại."]]],
    de: [H.cong(L), H.tru(L), H.nhan(5), H.chia(5), H.soSanh(5), H.dtCN, H.xemGio(1), H.gom(5)],
    vua: [H.bieuThuc(1000), H.timCong(90000), H.timNC(5), H.lamTron(5, 1000, 10000), H.rongCN, H.lich, H.thoi, H.hon],
    kho: [H.gapLan(90000), H.chiaDeu(5), H.conLai(90000), H.dtGhep, H.lapSo(5), H.quaGio, H.muaThoi, H.layBong],
    tt: [noiT("Nối phép tính với kết quả.", "25 000 × 3", "96 000 : 3", "48 000 + 12 000", "100 000 − 1", "(5 000 + 5 000) × 4", "81 000 : 9"), H.sapXep(5), nhomT(50000, "12 000 × 4", "90 000 : 2", "70 000 − 25 000", "13 000 × 4", "26 000 + 26 000", "100 000 − 45 000")],
    ds: dsT("25 000 × 3 = 75 000", "96 000 : 3 = 32 000", "96 000 : 3 = 3 200", "48 000 + 12 000 = 50 000", "100 000 − 1 = 99 999", "7 000 + 3 000 × 5 = 22 000").concat([["Hình vuông chu vi 20 cm có diện tích 25 cm².", true, "Cạnh 5 cm; 5 × 5 = 25."], ["Làm tròn 45 500 đến hàng nghìn được 45 000.", false, "Hàng trăm là 5 nên được 46 000."], ["XIV = 16", false, "XIV = 14."], ["Tháng 10 có 31 ngày.", true, "Đúng."]]),
    lat: [["25 000 × 3", "75 000"], ["XIX", "19"], ["vuông cạnh 5 cm: diện tích", "25 cm²"], ["16:00", "4 giờ chiều"], ["2 kg", "2 000 g"], ["99 999 + 1", "100 000"]],
    mo: ["Cả năm học Toán, điều gì làm con thấy thích nhất? Con dùng nó vào việc gì ở nhà?", "Con kể một việc thật: đi chợ tính tiền, xem giờ, đo đồ vật…"],
    doi: [() => go("Hè này con đọc mỗi ngày 12 trang trong 30 ngày. Tất cả … trang.", 360, "12 × 30: lấy 12 × 3 = 36, thêm một chữ số 0 thành 360."), () => go("Phòng con dài 4 m, rộng 3 m, lát gạch vuông cạnh 1 m. Cần … viên gạch.", 12, "4 × 3."), () => go("Mẹ đưa 100 000 đồng, con mua 3 quyển vở, mỗi quyển 11 000 đồng. Còn … đồng.", 67000, "11 000 × 3 = 33 000; 100 000 − 33 000.")],
    boMe: ["Lễ trao bằng", "Cả nhà ra cho con 5 câu bất kì trong năm; con trả lời xong thì trao “Bằng nhà toán học lớp Ba”.", ["Con tự tin trả lời.", "Con giải thích được cách làm.", "Con chọn một mục tiêu cho năm lớp Bốn."]]
  });
})();
