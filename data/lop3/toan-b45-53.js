// Toán 3 tập hai, bài 45–53 (số có bốn chữ số, chữ số La Mã, làm tròn, chu vi, diện tích).
(function () {
  const { bai, r, lay, mot, chon, go, noi, nhom } = window.TOAN, H = window.TOAN2, { f, dsT, latT, noiT, xepT, docSo, LM } = H;
  const noiSo = (...ds) => () => noi("Nối số với cách đọc.", lay(ds, 4).map((n) => [f(n), docSo(n)]), "Đọc từ hàng cao nhất. Hàng trăm là 0 vẫn đọc “không trăm”.");
  const noiTong = (cs) => () => { const s = new Set(); while (s.size < 4) s.add(r(10 ** (cs - 1), 10 ** cs - 1)); return noi("Nối tổng với số.", [...s].map((n) => [H.tach(n).map(f).join(" + "), f(n)]), "Gộp các hàng lại thành một số."); };
  const noiLM = () => noi("Nối số La Mã với số thường.", lay(Array.from({ length: 20 }, (_, i) => i + 1), 4).map((n) => [LM[n], n]), "I = 1, V = 5, X = 10. Chữ bé đứng trái thì bớt, đứng phải thì thêm.");
  const nhomSo = (moc, a, b) => () => nhom(`Số nào bé hơn, số nào lớn hơn ${f(moc)}?`, ["Bé hơn " + f(moc), "Lớn hơn " + f(moc)], lay(a, 3).map(f), lay(b, 3).map(f), `So từng số với ${f(moc)}, bắt đầu từ hàng cao nhất.`);

  // ===== Bài 45 =====
  bai(45, {
    mucTieu: ["Đọc, viết số có bốn chữ số; biết số 10 000.", "Biết mỗi chữ số đứng ở hàng nào, có giá trị bao nhiêu.", "Viết số thành tổng nghìn, trăm, chục, đơn vị."],
    truyen: ["Kho báu của cô Ohmin có một ổ khoá xoay bốn vòng số.", "Mật mã ghi trên giấy: ba nghìn bốn trăm hai mươi mốt.", "Bạn Sóc xoay thành 1 243, khoá kêu cạch một tiếng rồi im re.", "Con học số có bốn chữ số để xoay đúng mật mã nhé!"],
    hinh: "🔐🐿️📜",
    hoi: ["Ba nghìn bốn trăm hai mươi mốt viết thế nào?", ["3 421.", "1 243.", "30 421."]],
    manh: [["🔢", "Bốn hàng", ["Từ trái sang phải: nghìn, trăm, chục, đơn vị.", "3 421 gồm 3 nghìn, 4 trăm, 2 chục, 1 đơn vị."]], ["0️⃣", "Có chữ số 0", ["4 007 đọc là bốn nghìn không trăm linh bảy.", "Hàng nào không có thì viết 0, không được bỏ trống."]], ["🔟", "Số 10 000", ["9 999 thêm 1 được 10 000, đọc là mười nghìn.", "10 000 bằng 10 nghìn, hay 100 trăm."]]],
    de: [H.gom(4), H.docS(4), H.hang(4), H.lien(4), H.demTiep(1000), H.gom(4)],
    vua: [H.docKhong(4), H.tachTong(4), H.giaTri(4), H.demTiep(100), H.docKhong(4), H.lien(4)],
    kho: [H.lapSo(4), H.demTiep(10), H.lapSo(4), () => { const a = r(2, 9); return go(`Có ${a * 10 + 3} trăm. Viết thành số là …`, (a * 10 + 3) * 100, `10 trăm = 1 nghìn, nên ${a * 10 + 3} trăm = ${a} nghìn 3 trăm.`); }, () => { const n = r(3, 8); return go(`Số bé nhất có bốn chữ số mà tổng các chữ số bằng ${n} là …`, 1000 + n - 1, `Hàng nghìn bé nhất là 1, còn ${n - 1} dồn về hàng đơn vị.`); }],
    tt: [noiSo(4007, 4070, 4700, 7004, 7040, 7400), noiTong(4), nhomSo(5000, [4999, 1050, 3875, 4500], [5001, 9100, 7250, 5432])],
    ds: [["4 007 đọc là bốn nghìn không trăm linh bảy.", true, "Hàng trăm và hàng chục đều là 0."], ["Số liền sau 9 999 là 10 000.", true, "9 999 + 1 = 10 000."], ["Trong số 5 283, chữ số 2 ở hàng chục.", false, "Chữ số 2 ở hàng trăm."], ["Số gồm 6 nghìn và 5 chục là 6 050.", true, "Hàng trăm và đơn vị là 0."], ["Số bé nhất có bốn chữ số là 1 111.", false, "Là 1 000."], ...dsT("3 000 + 400 + 20 + 1 = 3 421", "8 000 + 60 = 8 600", "7 000 + 5 = 7 005", "2 000 + 900 + 9 = 2 990"), ["10 trăm bằng 1 nghìn.", true, "10 trăm = 1 000."]],
    lat: latT("3 000 + 400 + 5", "3 000 + 40 + 5", "7 000 + 700", "7 000 + 70", "9 999 + 1", "1 000 + 1"),
    mo: ["Vì sao trong số 4 007 phải viết hai chữ số 0?", "Vì không có trăm, không có chục nào. Bỏ số 0 đi thì thành 47, bé hơn rất nhiều."],
    doi: [() => go("Bố sinh năm một nghìn chín trăm tám mươi lăm. Viết bằng số: …", 1985, "1 nghìn 9 trăm 8 chục 5 đơn vị."), () => go("Đồng hồ nước nhà con chỉ 2 099. Dùng thêm 1 khối thì chỉ …", 2100, "Liền sau 2 099 là 2 100."), () => go("Có 2 tờ 1 000 đồng và 3 đồng xu 200 đồng. Tất cả … đồng.", 2600, "2 000 + 600 = 2 600.")],
    boMe: ["Săn số bốn chữ số", "Con tìm quanh nhà ba số có bốn chữ số (năm sinh, biển số xe, công tơ điện) rồi đọc to.", ["Con đọc đúng cả ba số.", "Con chỉ được chữ số hàng trăm.", "Con nói được số liền sau."]]
  });

  // ===== Bài 46 =====
  bai(46, {
    mucTieu: ["So sánh hai số trong phạm vi 10 000.", "Tìm số lớn nhất, bé nhất.", "Sắp xếp các số theo thứ tự."],
    truyen: ["Bốn đỉnh núi cãi nhau xem ai cao nhất.", "Núi Mây 3 143 m, núi Gió 2 427 m, núi Tuyết 3 134 m, núi Nắng 998 m.", "Núi Nắng gân cổ: “Tôi có số 9 đứng đầu cơ mà!”", "Con làm trọng tài, xếp hạng cho công bằng nhé!"],
    hinh: "⛰️🏔️🗻",
    hoi: ["Núi 998 m có cao hơn núi 2 427 m không?", ["Không, vì 998 chỉ có ba chữ số.", "Có, vì 9 lớn hơn 2.", "Hai núi bằng nhau."]],
    manh: [["📏", "Đếm chữ số trước", ["Số nào ít chữ số hơn thì bé hơn: 998 < 2 427."]], ["➡️", "So từ hàng cao nhất", ["Cùng bốn chữ số thì so hàng nghìn, rồi trăm, chục, đơn vị.", "3 143 > 3 134 vì ở hàng chục 4 > 3."]], ["📚", "Sắp xếp", ["Tìm số bé nhất xếp trước, rồi tìm tiếp trong các số còn lại."]]],
    de: [H.soSanh(4), H.lonNhat(4), H.soSanh(4), H.soSanh(4)],
    vua: [H.soTong(4), H.lonNhat(4), H.sapXep(4), H.soSanh(4), H.soTong(4)],
    kho: [H.doanSo(4), H.lapSo(4), H.sapXep(4), H.doanSo(4), () => { const a = r(11, 98) * 100, k = r(3, 9); return go(`Có … số tự nhiên lớn hơn ${f(a)} và bé hơn ${f(a + k)}.`, k - 1, `Từ ${f(a + 1)} đến ${f(a + k - 1)} có ${k - 1} số.`); }],
    tt: [H.sapXep(4), xepT("Xếp giá trị từ BÉ đến LỚN.", "4 000 + 50", "4 000 + 500", "4 000 + 5", "5 000 + 4", "3 000 + 900"), nhomSo(3500, [3499, 3050, 998, 2999], [3501, 3510, 5300, 4000])],
    ds: [["998 > 1 002", false, "998 chỉ có ba chữ số nên bé hơn."], ["3 143 > 3 134", true, "Hàng chục: 4 > 3."], ["5 005 < 5 050", true, "Hàng chục: 0 < 5."], ["7 899 > 7 900", false, "Hàng trăm: 8 < 9."], ["6 000 + 70 > 6 007", true, "6 070 > 6 007."], ["Số lớn nhất có bốn chữ số là 9 999.", true, "Thêm 1 là 10 000, đã có năm chữ số."], ["Số có chữ số đầu lớn hơn thì luôn lớn hơn.", false, "Phải đếm số chữ số trước: 998 < 2 427."], ["10 000 > 9 999", true, "Năm chữ số nhiều hơn bốn chữ số."], ["4 321 = 4 000 + 300 + 20 + 1", true, "Đúng cấu tạo số."], ["2 090 > 2 900", false, "Hàng trăm: 0 < 9."]],
    lat: [["1 nghìn thêm 5 chục", "1 050"], ["1 nghìn thêm 5 trăm", "1 500"], ["liền trước 1 000", "999"], ["liền sau 9 999", "10 000"], ["số bé nhất có 4 chữ số", "1 000"], ["số lớn nhất có 4 chữ số", "9 999"]],
    mo: ["Con nói cách so sánh 6 789 và 6 798.", "Hàng nghìn, hàng trăm giống nhau; hàng chục 8 < 9 nên 6 789 < 6 798."],
    doi: [() => chon("Bốn cửa hàng bán cùng một món đồ chơi. Mua ở giá nào rẻ nhất?", "8 500 đồng", ["8 900 đồng", "9 000 đồng", "8 950 đồng"], "Hàng nghìn 8 bé hơn 9; hàng trăm 5 bé hơn 9."), () => chon("Quãng đường nào dài hơn: 1 km hay 995 m?", "1 km", ["995 m", "Bằng nhau"], "1 km = 1 000 m > 995 m."), () => go("Con đi 3 250 bước, bố đi 3 520 bước. Người đi nhiều hơn đi … bước.", 3520, "Hàng trăm: 5 > 2.")],
    boMe: ["Rút thẻ so số", "Hai mẹ con mỗi người rút bốn thẻ số, xếp thành số lớn nhất có thể rồi so xem ai thắng.", ["Con xếp chữ số lớn ở hàng nghìn.", "Con so từ hàng cao nhất.", "Con đọc đúng cả hai số."]]
  });

  // ===== Bài 47 =====
  bai(47, {
    mucTieu: ["Nhận biết chữ số La Mã I, V, X.", "Đọc, viết số La Mã từ I đến XX.", "Xem được đồng hồ ghi số La Mã."],
    truyen: ["Trên tháp cổ có chiếc đồng hồ không có số nào con quen.", "Toàn là I, V, X xếp cạnh nhau như que diêm.", "Bạn Mèo tưởng đó là chữ cái, đọc thành “i, vờ, xờ”.", "Con học số La Mã để xem giờ, mở cửa tháp nhé!"],
    hinh: "🏰🕰️🐱",
    hoi: ["Trên đồng hồ, số XII là số mấy?", ["12.", "7.", "102."]],
    manh: [["Ⅰ", "Ba chữ số", ["I là 1, V là 5, X là 10.", "I, II, III là 1, 2, 3."]], ["➕", "Đứng bên phải thì thêm", ["VI = 5 + 1 = 6; XII = 10 + 2 = 12."]], ["➖", "I đứng bên trái thì bớt", ["IV = 5 − 1 = 4; IX = 10 − 1 = 9; XIX = 19."]]],
    de: [H.docLM, H.vietLM, H.docLM, H.theKi, H.vietLM],
    vua: [H.vietLM, H.xepLM, H.theKi, H.docLM, () => { const n = r(2, 19), t = mot(["trước", "sau"]), k = t === "trước" ? n - 1 : n + 1; return H.khac(`Số liền ${t} của ${LM[n]} là:`, LM[k], [LM[n], LM[t === "trước" ? n + 1 : n - 1], LM[k > 10 ? k - 6 : k + 6]], `${LM[n]} = ${n}, liền ${t} là ${k}, viết ${LM[k]}.`); }],
    kho: [H.tongLM, () => { const a = r(6, 20), b = r(2, a - 2); return go(`${LM[a]} − ${LM[b]} = … (viết kết quả bằng số thường)`, a - b, `${a} − ${b} = ${a - b}.`); }, () => mot([() => go("Dùng 3 que diêm xếp được số La Mã IV. Chuyển que I sang bên phải thì được số …", 6, "I đứng sau V: VI = 6."), () => go("Dùng 3 que diêm xếp được số La Mã IX. Chuyển que I sang bên phải thì được số …", 11, "I đứng sau X: XI = 11."), () => go("Xếp số XX bằng que diêm cần … que.", 4, "Mỗi chữ X cần 2 que."), () => go("Xếp số VIII bằng que diêm cần … que.", 5, "V cần 2 que, ba chữ I cần 3 que.")])(), H.tongLM],
    tt: [noiLM, H.xepLM, () => nhom("Số La Mã nào bé hơn 10, số nào lớn hơn 10?", ["Bé hơn 10", "Lớn hơn 10"], lay(["IV", "VI", "IX", "VIII", "VII"], 3), lay(["XI", "XIV", "XIX", "XV", "XX"], 3), "X = 10; I đứng bên trái X là 9.")],
    ds: [["IV là số 4.", true, "5 bớt 1."], ["VI là số 4.", false, "VI = 5 + 1 = 6."], ["IX là số 9.", true, "10 bớt 1."], ["XI là số 9.", false, "XI = 10 + 1 = 11."], ["Số 5 viết là IIIII.", false, "Số 5 viết là V."], ["XX là số 20.", true, "10 + 10."], ["XIV là số 14.", true, "10 + 4."], ["Số 19 viết là XIX.", true, "10 + 9."], ["VX là số 5.", false, "Không viết như vậy; số 5 là V."], ["VIII lớn hơn IX.", false, "8 < 9."]],
    lat: [["IV", "4"], ["VI", "6"], ["IX", "9"], ["XI", "11"], ["XIV", "14"], ["XX", "20"]],
    mo: ["Vì sao IV và VI cùng có I và V mà lại là hai số khác nhau?", "I đứng bên trái V thì bớt 1, được 4; đứng bên phải thì thêm 1, được 6."],
    doi: [() => go("Trên bìa sách ghi “Chương XII”. Đó là chương …", 12, "X + II = 12."), () => go("Con học lớp 3. Viết số La Mã III cần … chữ I.", 3, "III là ba chữ I."), () => go("Đồng hồ La Mã, kim giờ chỉ VIII, kim phút chỉ VI. Lúc đó là 8 giờ … phút.", 30, "VI là 6; 6 × 5 = 30 phút.")],
    boMe: ["Xếp que tăm", "Con dùng tăm xếp các số từ I đến X, vừa xếp vừa đọc.", ["Con xếp đúng IV và IX.", "Con đọc được số mẹ xếp.", "Con xếp được tuổi của con."]]
  });

  // ===== Bài 48 =====
  bai(48, {
    mucTieu: ["Làm tròn số đến hàng chục, hàng trăm.", "Biết dùng từ “khoảng”, “gần bằng” khi nói về số.", "Dùng số tròn để ước lượng nhanh."],
    truyen: ["Bạn Thỏ khoe đã nhặt được 1 726 cái hạt dẻ.", "Đi kể khắp xóm, đến nhà thứ ba bạn quên mất số lẻ.", "Cô Ohmin mách: “Cứ nói khoảng một nghìn bảy trăm là được!”", "Con học làm tròn để kể chuyện nhanh như cô nhé!"],
    hinh: "🐰🌰🌰",
    hoi: ["Số 38 gần 30 hơn hay gần 40 hơn?", ["Gần 40 hơn.", "Gần 30 hơn.", "Bằng nhau."]],
    manh: [["🔟", "Đến hàng chục", ["Nhìn hàng đơn vị. Bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.", "1 723 thành 1 720; 1 725 thành 1 730."]], ["💯", "Đến hàng trăm", ["Nhìn hàng chục.", "1 726 thành 1 700; 1 756 thành 1 800."]], ["🗣️", "Khi nào dùng?", ["Khi chỉ cần biết gần đúng: khoảng 1 700 km, khoảng 400 học sinh."]]],
    de: [H.lamTron(2, 10), H.lamTron(3, 10), H.lamTron(3, 100), H.lamTron(4, 10)],
    vua: [H.lamTron(4, 100), H.tronVe(4, 100), H.lamTron(4, 10), H.tronVe(3, 10), H.lamTron(4, 100)],
    kho: [H.bienTron(10), H.bienTron(100), H.tronVe(4, 100), () => { const a = r(3, 8), b = r(2, 9), x = a * 100 - 3 + r(0, 5), y = b * 100 - 4 + r(0, 7); return go(`Ước lượng ${f(x)} + ${f(y)} bằng cách làm tròn từng số đến hàng trăm. Kết quả khoảng …`, (a + b) * 100, `${f(x)} gần ${f(a * 100)}, ${f(y)} gần ${f(b * 100)}.`); }],
    tt: [() => { const s = lay([1, 2, 3, 4, 5, 6, 7, 8], 4); return noi("Nối số với số tròn trăm gần nhất.", s.map((k) => [f(k * 1000 + mot([-41, 23, 48, -12])), f(k * 1000)]), "Nhìn hàng chục để làm tròn đến hàng trăm."); }, () => nhom("Làm tròn đến hàng trăm: làm tròn xuống hay lên?", ["Làm tròn xuống", "Làm tròn lên"], lay([1726, 2349, 5808, 6410], 3).map(f), lay([1756, 2350, 5899, 6470], 3).map(f), "Chữ số hàng chục bé hơn 5 thì xuống, từ 5 trở lên thì lên."), H.sapXep(4)],
    ds: [["Làm tròn 45 đến hàng chục được 50.", true, "Hàng đơn vị là 5 nên làm tròn lên."], ["Làm tròn 1 723 đến hàng chục được 1 730.", false, "Hàng đơn vị là 3 nên được 1 720."], ["Làm tròn 1 756 đến hàng trăm được 1 800.", true, "Hàng chục là 5."], ["Làm tròn 2 349 đến hàng trăm được 2 400.", false, "Chỉ nhìn hàng chục là 4, được 2 300."], ["Làm tròn 996 đến hàng chục được 1 000.", true, "99 chục thêm 1 chục là 100 chục."], ["Số làm tròn luôn bé hơn số ban đầu.", false, "Có khi lớn hơn: 38 thành 40."], ["Làm tròn 4 050 đến hàng trăm được 4 100.", true, "Hàng chục là 5."], ["Làm tròn 604 đến hàng chục được 600.", true, "Hàng đơn vị là 4."], ["Muốn làm tròn đến hàng trăm thì nhìn hàng đơn vị.", false, "Phải nhìn hàng chục."]],
    lat: [["72 (tròn chục)", "70"], ["78 (tròn chục)", "80"], ["149 (tròn trăm)", "100"], ["151 (tròn trăm)", "200"], ["2 951 (tròn trăm)", "3 000"], ["2 949 (tròn trăm)", "2 900"]],
    mo: ["Khi nào nên nói số gần đúng, khi nào phải nói số đúng?", "Kể chuyện, ước lượng thì nói gần đúng; trả tiền, đếm bài, số điện thoại thì phải đúng."],
    doi: [() => go("Quyển truyện giá 48 nghìn đồng. Làm tròn đến hàng chục là khoảng … nghìn.", 50, "Hàng đơn vị là 8 nên làm tròn lên."), () => go("Trường có 1 268 học sinh. Làm tròn đến hàng trăm là khoảng …", 1300, "Hàng chục là 6 nên làm tròn lên."), () => go("Nhà cách trường 1 120 m. Làm tròn đến hàng trăm là khoảng … m.", 1100, "Hàng chục là 2 nên làm tròn xuống.")],
    boMe: ["Đi chợ nói khoảng", "Mẹ đọc giá ba món hàng, con làm tròn đến hàng chục nghìn hoặc hàng nghìn rồi cộng nhẩm.", ["Con nhìn đúng hàng cần xem.", "Con biết khi nào làm tròn lên.", "Con nói được từ “khoảng”."]]
  });

  // ===== Bài 49 =====
  bai(49, {
    mucTieu: ["Ôn đọc, viết, so sánh số có bốn chữ số.", "Ôn chữ số La Mã.", "Ôn làm tròn số."],
    truyen: ["Hôm nay cô Ohmin mở hội thi “Vua số học”.", "Có ba cửa: cửa Đọc số, cửa La Mã, cửa Làm tròn.", "Bạn Sóc qua cửa một rồi đứng khóc ở cửa hai.", "Con ôn cả ba cửa để dắt bạn Sóc về đích nhé!"],
    hinh: "👑🚪🐿️",
    hoi: ["Cửa La Mã ghi XIV. Đó là số mấy?", ["14.", "16.", "104."]],
    manh: [["🔢", "Cấu tạo số", ["Nghìn, trăm, chục, đơn vị.", "Hàng nào không có thì viết 0."]], ["⚖️", "So sánh", ["Đếm chữ số, rồi so từ hàng cao nhất."]], ["🎯", "La Mã và làm tròn", ["IV = 4, VI = 6, IX = 9, XI = 11.", "Làm tròn: nhìn hàng liền sau, mốc là 5."]]],
    de: [H.gom(4), H.soSanh(4), H.docLM, H.lamTron(3, 10), H.docS(4)],
    vua: [H.tachTong(4), H.lamTron(4, 10, 100), H.sapXep(4), H.vietLM, H.giaTri(4)],
    kho: [H.lapSo(4), H.bienTron(100), H.tongLM, H.doanSo(4), H.tronVe(4, 100)],
    tt: [noiTong(4), H.xepLM, nhomSo(6000, [5999, 5060, 1987, 4600], [6001, 6100, 9000, 7650])],
    ds: [["5 060 đọc là năm nghìn không trăm sáu mươi.", true, "Hàng trăm là 0."], ["XIX là số 21.", false, "XIX = 19."], ["6 099 < 6 100", true, "Hàng trăm: 0 < 1."], ["Làm tròn 3 450 đến hàng trăm được 3 500.", true, "Hàng chục là 5."], ["Số liền trước 7 000 là 6 999.", true, "7 000 − 1."], ["IX > XI", false, "9 < 11."], ["8 888 có bốn chữ số 8 giá trị như nhau.", false, "Mỗi chữ số 8 ở một hàng nên giá trị khác nhau."], ...dsT("4 000 + 30 + 2 = 4 302", "9 000 + 900 = 9 900")],
    lat: [["XV", "15"], ["XVI", "16"], ["7 000 + 80", "7 080"], ["7 000 + 800", "7 800"], ["liền trước 2 000", "1 999"], ["1 996 (tròn chục)", "2 000"]],
    mo: ["Trong ba phần đã ôn, con thấy phần nào dễ nhầm nhất? Làm sao để không nhầm?", "Ví dụ: IV và VI hay nhầm, con nhớ I đứng trái là bớt, đứng phải là thêm."],
    doi: [() => go("Năm nay là năm 2026. Mười năm nữa là năm …", 2036, "2 026 + 10 = 2 036."), () => go("Đồng hồ La Mã, kim giờ chỉ IX, kim phút chỉ XII. Lúc đó là … giờ.", 9, "IX = 9."), () => go("Cầu dài 2 290 m. Làm tròn đến hàng trăm là khoảng … m.", 2300, "Hàng chục là 9 nên làm tròn lên.")],
    boMe: ["Đố số ngược", "Con nghĩ một số có bốn chữ số, gợi ý bằng cấu tạo để bố mẹ đoán.", ["Con nói đúng từng hàng.", "Con biết đáp án của mẹ đúng hay sai.", "Con làm tròn được số đó."]]
  });

  // ===== Bài 50 =====
  bai(50, {
    mucTieu: ["Tính chu vi hình tam giác, hình tứ giác.", "Tính chu vi hình chữ nhật, hình vuông.", "Giải bài toán thực tế về chu vi."],
    truyen: ["Bạn Kiến Đỏ mở đường chạy quanh chiếc khăn trải bàn.", "Chạy hết một vòng, bạn thở phì phò: “Dài bao nhiêu nhỉ?”", "Đo từng cạnh thì lâu, mà khăn lại là hình chữ nhật.", "Con tìm cách tính nhanh một vòng giúp bạn nhé!"],
    hinh: "🐜🏃🟥",
    hoi: ["Muốn biết một vòng quanh khăn dài bao nhiêu, con làm gì?", ["Cộng độ dài bốn cạnh.", "Đo một cạnh là đủ.", "Đếm số hoa trên khăn."]],
    manh: [["🔺", "Tam giác, tứ giác", ["Chu vi là tổng độ dài các cạnh."]], ["▭", "Hình chữ nhật", ["Chu vi = (chiều dài + chiều rộng) × 2.", "Hai cạnh phải cùng đơn vị đo."], H.hcn(8, 5)], ["⬛", "Hình vuông", ["Bốn cạnh bằng nhau nên chu vi = cạnh × 4."]]],
    de: [H.cvTG, H.cvHV, H.cvCN, H.cvTuG, H.cvCN],
    vua: [H.cvCN, H.canhHV, H.cvDoi, H.cvHV, H.canhHV],
    kho: [H.rao, H.rongCN, H.rongCN, () => { const n = r(3, 6), a = r(3, 9); return go(`Xếp ${n} hình vuông cạnh ${a} cm thành một hàng, được một hình chữ nhật. Chu vi hình đó là … cm.`, (n * a + a) * 2, `Dài ${a} × ${n} = ${n * a} cm, rộng ${a} cm. (${n * a} + ${a}) × 2 = ${(n * a + a) * 2}.`); }, H.rao],
    tt: [() => { const a = lay([3, 4, 5, 6, 7, 8, 9, 10], 4); return noi("Nối cạnh hình vuông với chu vi.", a.map((x) => [`cạnh ${x} cm`, `${x * 4} cm`]), "Chu vi hình vuông = cạnh × 4."); }, xepT("Mỗi biểu thức là chu vi một hình. Xếp từ BÉ đến LỚN.", "(8 + 5) × 2", "7 × 4", "(12 + 3) × 2", "4 + 5 + 6", "9 × 4", "(6 + 4) × 2"), () => nhom("Tính chu vi hình này bằng cách nào?", ["cạnh × 4", "(dài + rộng) × 2"], ["viên gạch vuông", "ô cờ vua", "khăn tay vuông"], ["bảng lớp chữ nhật", "tờ giấy A4", "lá cờ Tổ quốc"], "Bốn cạnh bằng nhau thì nhân 4.")],
    ds: [["Hình vuông cạnh 5 cm có chu vi 20 cm.", true, "5 × 4 = 20."], ["Hình chữ nhật dài 6 cm, rộng 4 cm có chu vi 10 cm.", false, "(6 + 4) × 2 = 20 cm."], ["Chu vi là độ dài đường đi quanh hình.", true, "Đúng."], ["Tam giác có ba cạnh 3 cm, 4 cm, 5 cm có chu vi 12 cm.", true, "3 + 4 + 5 = 12."], ["Hình vuông có chu vi 36 cm thì cạnh 9 cm.", true, "36 : 4 = 9."], ["Dài 1 dm, rộng 5 cm thì chu vi là 12 cm.", false, "1 dm = 10 cm; (10 + 5) × 2 = 30 cm."], ["Chu vi hình chữ nhật = dài + rộng × 2.", false, "Phải cộng trong ngoặc trước."], ["Hai hình khác nhau có thể có chu vi bằng nhau.", true, "Vuông cạnh 5 cm và chữ nhật 6 cm × 4 cm đều 20 cm."], ["Hình tam giác có 4 cạnh để cộng.", false, "Tam giác có 3 cạnh."]],
    lat: [["vuông cạnh 2 cm", "8 cm"], ["vuông cạnh 6 cm", "24 cm"], ["chữ nhật 5 cm, 3 cm", "16 cm"], ["chữ nhật 7 cm, 2 cm", "18 cm"], ["chữ nhật 9 cm, 1 cm", "20 cm"], ["tam giác 4, 5, 6 cm", "15 cm"]],
    mo: ["Vì sao chu vi hình chữ nhật chỉ cần biết hai cạnh?", "Vì hai cạnh dài bằng nhau, hai cạnh rộng bằng nhau, nên cộng một dài một rộng rồi nhân 2."],
    doi: [() => go("Tấm ảnh dài 15 cm, rộng 10 cm. Viền quanh ảnh dài … cm.", 50, "(15 + 10) × 2 = 50."), () => go("Sân bóng dài 40 m, rộng 20 m. Con chạy 1 vòng là … m.", 120, "(40 + 20) × 2 = 120."), () => go("Khăn vuông cạnh 30 cm. Mẹ cần … cm ren để viền quanh.", 120, "30 × 4 = 120.")],
    boMe: ["Đo khung ảnh", "Con đo chiều dài, chiều rộng một khung ảnh hoặc quyển vở rồi tính chu vi.", ["Con đo đúng từ vạch 0.", "Con cộng trước rồi mới nhân 2.", "Con ghi đơn vị đo."]]
  });

  // ===== Bài 51 =====
  bai(51, {
    mucTieu: ["Hiểu diện tích của một hình là gì.", "Biết xăng-ti-mét vuông (cm²).", "Tìm diện tích bằng cách đếm ô vuông."],
    truyen: ["Hai anh em nhà Gấu chia nhau tấm bánh mì.", "Gấu em kêu: “Miếng anh to hơn!” Gấu anh cãi: “Miếng em dài hơn!”", "Cô Ohmin lấy ô vuông bé xíu đặt kín lên từng miếng rồi đếm.", "Con đếm ô để phân xử cho hai bạn nhé!"],
    hinh: "🐻🍞🐻",
    hoi: ["Tờ giấy và cái nhãn vở, cái nào che kín nhiều chỗ hơn?", ["Tờ giấy.", "Nhãn vở.", "Bằng nhau."]],
    manh: [["🟦", "Diện tích", ["Là phần bề mặt mà hình đó chiếm chỗ.", "Hình nằm gọn trong hình khác thì diện tích bé hơn."]], ["1️⃣", "Xăng-ti-mét vuông", ["1 cm² là diện tích hình vuông có cạnh 1 cm.", "Viết là cm²."]], ["🧮", "Đếm ô", ["Hình gồm bao nhiêu ô 1 cm² thì diện tích bằng bấy nhiêu cm²."], H.luoi([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]])]],
    de: [H.demO, H.cmv, H.demO, () => { const a = r(4, 30); return go(`Hình ghép từ ${a} ô vuông 1 cm². Diện tích là … cm².`, a, "Mỗi ô là 1 cm²."); }],
    vua: [H.cmv, H.demO, H.cmv, () => { const a = r(12, 30), b = r(4, 11); return go(`Hình A gồm ${a} ô vuông, hình B gồm ${b} ô vuông. Hình A lớn hơn hình B … ô.`, a - b, `${a} − ${b} = ${a - b}.`); }],
    kho: [H.cmv, () => { const a = r(3, 8); return go(`Cắt một hình chữ nhật gồm ${a * 2} ô vuông thành 2 phần bằng nhau. Mỗi phần có diện tích … cm² (mỗi ô 1 cm²).`, a, `${a * 2} : 2 = ${a}.`); }, () => { const a = r(6, 15); return go(`Một ô vuông 1 cm² cắt chéo thành 2 tam giác bằng nhau. ${a * 2} tam giác như thế có diện tích tất cả … cm².`, a, `Cứ 2 tam giác là 1 cm²: ${a * 2} : 2 = ${a}.`); }, () => { const a = r(20, 60), b = r(5, 15), c = r(2, 4); return go(`Tờ giấy ${a + b * c} cm², cắt đi ${c} mảnh, mỗi mảnh ${b} cm². Còn lại … cm².`, a, `Cắt đi ${b} × ${c} = ${b * c}; còn ${a + b * c} − ${b * c} = ${a}.`); }, H.demO],
    tt: [noiT("Nối phép tính với kết quả (cm²).", "18 + 6", "9 × 4", "40 : 5", "50 − 35", "7 × 3", "60 : 3"), xepT("Xếp diện tích (cm²) từ BÉ đến LỚN.", "15 + 9", "8 × 4", "36 : 4", "70 − 52", "6 × 7"), () => nhom("Đo bằng đơn vị nào?", ["cm", "cm²"], ["chiều dài bút chì", "một vòng quanh nhãn vở", "chiều cao cốc nước"], ["bề mặt con tem", "phần giấy che kín bìa", "diện tích nhãn vở"], "Độ dài đo bằng cm, bề mặt đo bằng cm².")],
    ds: [["1 cm² là diện tích hình vuông cạnh 1 cm.", true, "Đúng."], ["Hình gồm 6 ô vuông 1 cm² có diện tích 6 cm².", true, "Đếm được 6 ô."], ["Diện tích đo bằng xăng-ti-mét.", false, "Đo bằng xăng-ti-mét vuông."], ["Cắt một hình rồi ghép lại khác đi thì diện tích thay đổi.", false, "Không thêm, không bớt thì diện tích giữ nguyên."], ["15 cm² + 5 cm² = 20 cm²", true, "15 + 5 = 20."], ["Hai hình khác nhau có thể có diện tích bằng nhau.", true, "Miễn là số ô bằng nhau."], ["8 cm² × 3 = 11 cm²", false, "8 × 3 = 24."], ["Hình nằm gọn trong hình khác có diện tích bé hơn.", true, "Nó chỉ chiếm một phần."], ["Tờ giấy gấp đôi lại thì phần nhìn thấy có diện tích lớn gấp đôi.", false, "Chỉ còn một nửa."]],
    lat: [["5 ô vuông 1 cm²", "5 cm²"], ["12 cm² + 8 cm²", "20 cm²"], ["30 cm² − 6 cm²", "24 cm²"], ["6 cm² × 3", "18 cm²"], ["40 cm² : 4", "10 cm²"], ["một nửa của 16 cm²", "8 cm²"]],
    mo: ["Diện tích khác chu vi ở chỗ nào?", "Chu vi là đường đi quanh mép hình, diện tích là phần bề mặt bên trong."],
    doi: [() => go("Con dán kín nhãn vở bằng 32 ô giấy 1 cm². Nhãn vở có diện tích … cm².", 32, "Mỗi ô 1 cm²."), () => chon("Mặt bàn hay bìa sách có diện tích lớn hơn?", "Mặt bàn", ["Bìa sách", "Bằng nhau"], "Bìa sách đặt gọn trong mặt bàn."), () => go("Mỗi con tem 6 cm². 5 con tem dán cạnh nhau chiếm … cm².", 30, "6 × 5 = 30.")],
    boMe: ["Đếm ô giấy kẻ", "Con đặt bàn tay lên giấy ô li, vẽ theo rồi đếm xem tay chiếm khoảng bao nhiêu ô.", ["Con đếm hết các ô nguyên.", "Con ghép các ô lẻ lại.", "Con nói được từ “diện tích”."]]
  });

  // ===== Bài 52 =====
  bai(52, {
    mucTieu: ["Tính diện tích hình chữ nhật, hình vuông.", "Phân biệt chu vi với diện tích.", "Giải bài toán thực tế về diện tích."],
    truyen: ["Bạn Gấu đặt từng viên gạch lát sân, đếm đến viên thứ bốn mươi thì ngủ gật.", "Tỉnh dậy, bạn phải đếm lại từ đầu.", "Cô Ohmin chỉ nhìn một hàng và một cột rồi nói luôn số gạch.", "Bí quyết của cô nằm trong rương, con mở ra nhé!"],
    hinh: "🐻🧱🧱",
    hoi: ["Sân có 3 hàng, mỗi hàng 4 viên gạch. Có tất cả mấy viên?", ["12 viên.", "7 viên.", "14 viên."]],
    manh: [["▭", "Hình chữ nhật", ["Mỗi hàng 4 ô, có 3 hàng: 4 × 3 = 12 ô.", "Diện tích = chiều dài × chiều rộng."], H.luoi(H.oLuoi(4, 3))], ["⬛", "Hình vuông", ["Diện tích = cạnh × cạnh.", "Cạnh 3 cm: 3 × 3 = 9 cm²."], H.luoi(H.oLuoi(3, 3))], ["⚠️", "Đừng nhầm", ["Chu vi: đi quanh, đo bằng cm.", "Diện tích: phủ kín, đo bằng cm².", "Hai cạnh phải cùng đơn vị."]]],
    de: [H.dtCN, H.dtHV, H.dtCN, H.cvHayDt, H.dtHV],
    vua: [H.dtDoi, H.dtTuCV, H.dtCN, H.dtCanh, H.cvHayDt, H.cvCN],
    kho: [H.dtGap, H.dtGhep, H.dtTuCV, H.dtGhep, () => { const w = r(3, 8), c = (r(w + 1, 12) + w) * 2, d = c / 2 - w; return go(`Hình chữ nhật có chu vi ${c} cm, chiều rộng ${w} cm. Diện tích là … cm².`, d * w, `Chiều dài: ${c} : 2 − ${w} = ${d} cm. Diện tích: ${d} × ${w} = ${d * w}.`); }],
    tt: [() => noi("Nối cạnh hình vuông với diện tích.", lay([2, 3, 4, 5, 6, 7, 8, 9], 4).map((x) => [`cạnh ${x} cm`, `${x * x} cm²`]), "Diện tích hình vuông = cạnh × cạnh."), xepT("Mỗi phép nhân là một diện tích (cm²). Xếp từ BÉ đến LỚN.", "8 × 3", "5 × 5", "9 × 2", "7 × 6", "10 × 3", "4 × 4"), () => nhom("Việc này cần tính chu vi hay diện tích?", ["Chu vi", "Diện tích"], ["rào quanh vườn", "viền ren quanh khăn", "chạy một vòng sân"], ["lát gạch nền nhà", "dán giấy kín bìa", "sơn kín bức tường"], "Đi quanh là chu vi, phủ kín là diện tích.")],
    ds: [["Hình vuông cạnh 5 cm có diện tích 25 cm².", true, "5 × 5 = 25."], ["Hình vuông cạnh 5 cm có diện tích 20 cm².", false, "20 cm là chu vi; diện tích là 25 cm²."], ["Hình chữ nhật 8 cm × 3 cm có diện tích 24 cm².", true, "8 × 3."], ["Hình chữ nhật 1 dm × 4 cm có diện tích 4 cm².", false, "1 dm = 10 cm; 10 × 4 = 40 cm²."], ["Diện tích hình vuông = cạnh × 4.", false, "Đó là chu vi. Diện tích = cạnh × cạnh."], ["Hình vuông chu vi 12 cm có diện tích 9 cm².", true, "Cạnh 12 : 4 = 3; 3 × 3 = 9."], ["Hai hình cùng chu vi thì chắc chắn cùng diện tích.", false, "Vuông 4 × 4 = 16, chữ nhật 6 × 2 = 12, cùng chu vi 16 cm."], ["Diện tích 30 cm², rộng 5 cm thì dài 6 cm.", true, "30 : 5 = 6."], ["Lát gạch kín nền là tính diện tích.", true, "Phủ kín bề mặt."]],
    lat: [["vuông cạnh 3 cm", "9 cm²"], ["vuông cạnh 6 cm", "36 cm²"], ["vuông cạnh 10 cm", "100 cm²"], ["chữ nhật 5 cm × 4 cm", "20 cm²"], ["chữ nhật 8 cm × 3 cm", "24 cm²"], ["chữ nhật 7 cm × 5 cm", "35 cm²"]],
    mo: ["Hình vuông cạnh 4 cm có chu vi 16 cm, diện tích 16 cm². Nói chu vi bằng diện tích có đúng không?", "Không so được, vì một bên là độ dài (cm), một bên là bề mặt (cm²)."],
    doi: [() => go("Nhãn vở dài 8 cm, rộng 5 cm. Diện tích là … cm².", 40, "8 × 5 = 40."), () => go("Viên gạch men vuông cạnh 10 cm. Diện tích là … cm².", 100, "10 × 10 = 100."), () => go("Sàn bếp lát 9 viên gạch theo chiều dài, 6 viên theo chiều rộng. Cần … viên.", 54, "9 × 6 = 54.")],
    boMe: ["Đếm gạch nhà mình", "Con đếm số gạch theo chiều dài và chiều rộng một căn phòng rồi nhân lại.", ["Con chỉ đếm một hàng và một cột.", "Con nhân đúng.", "Con nói được vì sao không cần đếm hết."]]
  });

  // ===== Bài 53 =====
  bai(53, {
    mucTieu: ["Ôn chu vi, diện tích hình chữ nhật, hình vuông.", "Tính diện tích hình ghép.", "Chọn đúng cách tính cho bài toán thực tế."],
    truyen: ["Cô Ohmin sửa lại ngôi nhà trên cây.", "Cô cần dây đèn chạy quanh cửa sổ và thảm phủ kín sàn.", "Bác bán hàng hỏi: “Cô mua mấy mét dây, mấy ô thảm?”", "Con tính giúp cô, nhớ đừng lẫn hai thứ nhé!"],
    hinh: "🌳🏠💡",
    hoi: ["Dây đèn chạy quanh cửa sổ là tính gì?", ["Chu vi.", "Diện tích.", "Cân nặng."]],
    manh: [["📏", "Chu vi", ["Chữ nhật: (dài + rộng) × 2. Vuông: cạnh × 4."]], ["🟦", "Diện tích", ["Chữ nhật: dài × rộng. Vuông: cạnh × cạnh."]], ["🧩", "Hình ghép", ["Chia thành các hình chữ nhật, tính từng hình rồi cộng lại."], H.luoi([[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2]])]],
    de: [H.cvCN, H.dtCN, H.cvHV, H.dtHV, H.cvHayDt],
    vua: [H.canhHV, H.rongCN, H.dtDoi, H.dtCanh, H.demO, H.cvDoi],
    kho: [H.dtGap, H.rao, H.dtTuCV, H.dtGhep, () => { const a = r(8, 12), b = r(2, 5); return go(`Tờ giấy vuông cạnh ${a} cm, khoét đi một hình vuông cạnh ${b} cm. Phần còn lại có diện tích … cm².`, a * a - b * b, `${a} × ${a} − ${b} × ${b} = ${a * a} − ${b * b} = ${a * a - b * b}.`); }],
    tt: [() => noi("Nối hình với diện tích.", lay([[9, 4], [8, 7], [10, 5], [6, 3], [12, 2], [9, 7]], 4).map(([d, w]) => [`chữ nhật ${d} cm × ${w} cm`, `${d * w} cm²`]), "Diện tích = dài × rộng."), xepT("Xếp giá trị từ BÉ đến LỚN.", "(9 + 6) × 2", "7 × 7", "6 × 4", "(15 + 5) × 2", "8 × 8"), () => nhom("Công thức nào là chu vi, công thức nào là diện tích?", ["Chu vi", "Diện tích"], ["cạnh × 4", "(dài + rộng) × 2", "cộng các cạnh"], ["cạnh × cạnh", "dài × rộng", "đếm ô vuông"], "Chu vi là một vòng, diện tích là phần bên trong.")],
    ds: [["Chữ nhật 6 cm × 5 cm có chu vi 22 cm.", true, "(6 + 5) × 2 = 22."], ["Chữ nhật 6 cm × 5 cm có diện tích 11 cm².", false, "6 × 5 = 30 cm²."], ["Vuông cạnh 9 cm có diện tích 81 cm².", true, "9 × 9."], ["Vuông có chu vi 40 cm thì cạnh 10 cm.", true, "40 : 4."], ["Chu vi 26 cm, dài 8 cm thì rộng 5 cm.", true, "26 : 2 = 13; 13 − 8 = 5."], ["Cạnh hình vuông gấp đôi thì diện tích gấp đôi.", false, "Diện tích gấp 4: cạnh 2 được 4, cạnh 4 được 16."], ["Hình ghép có diện tích bằng tổng các phần.", true, "Khi các phần không chồng nhau."], ["2 dm × 3 cm có diện tích 6 cm².", false, "2 dm = 20 cm; 20 × 3 = 60 cm²."], ["Dây viền khung ảnh là tính chu vi.", true, "Đi quanh mép."]],
    lat: [["vuông cạnh 7 cm: chu vi", "28 cm"], ["vuông cạnh 7 cm: diện tích", "49 cm²"], ["chữ nhật 9 × 2 cm: chu vi", "22 cm"], ["chữ nhật 9 × 2 cm: diện tích", "18 cm²"], ["vuông cạnh 8 cm: chu vi", "32 cm"], ["vuông cạnh 8 cm: diện tích", "64 cm²"]],
    mo: ["Có 20 cm dây, con xếp được hình chữ nhật nào có diện tích lớn nhất?", "Hình vuông cạnh 5 cm, diện tích 25 cm². Các hình 6 × 4, 7 × 3, 8 × 2 đều bé hơn."],
    doi: [() => go("Cửa sổ dài 12 dm, rộng 8 dm. Dây đèn quanh cửa sổ dài … dm.", 40, "(12 + 8) × 2 = 40."), () => go("Tấm thiệp dài 15 cm, rộng 9 cm. Diện tích là … cm².", 135, "15 × 9 = 135."), () => go("Hai tấm thảm vuông cạnh 10 dm ghép cạnh nhau thành hình chữ nhật. Chu vi là … dm.", 60, "Dài 20, rộng 10: (20 + 10) × 2 = 60.")],
    boMe: ["Thiết kế góc học tập", "Con đo mặt bàn học, tính chu vi để dán băng dính viền và diện tích để trải giấy.", ["Con đo cùng một đơn vị.", "Con nói đúng cái nào là chu vi, cái nào là diện tích.", "Con ghi đúng cm và cm²."]]
  });
})();
