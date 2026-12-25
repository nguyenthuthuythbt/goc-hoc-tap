// Toán 3 tập hai, bài 54–65 (cộng trừ nhân chia trong phạm vi 10 000; số có năm chữ số; cộng trừ trong phạm vi 100 000).
(function () {
  const { bai, r, lay, mot, chon, go, noi, nhom } = window.TOAN, H = window.TOAN2, { f, dsT, latT, noiT, xepT, nhomT, docSo } = H;
  const M = 10000, L = 100000;
  const noiSo = (...ds) => () => noi("Nối số với cách đọc.", lay(ds, 4).map((n) => [f(n), docSo(n)]), "Đọc phần nghìn trước, rồi đọc ba chữ số còn lại.");
  const noiTong = () => { const s = new Set(); while (s.size < 4) s.add(r(10000, 99999)); return noi("Nối tổng với số.", [...s].map((n) => [H.tach(n).map(f).join(" + "), f(n)]), "Gộp các hàng lại thành một số."); };
  const nhomSo = (moc, a, b) => () => nhom(`Số nào bé hơn, số nào lớn hơn ${f(moc)}?`, ["Bé hơn " + f(moc), "Lớn hơn " + f(moc)], lay(a, 3).map(f), lay(b, 3).map(f), `So từng số với ${f(moc)}, bắt đầu từ hàng cao nhất.`);

  // ===== Bài 54 =====
  bai(54, {
    mucTieu: ["Cộng các số trong phạm vi 10 000, có nhớ.", "Cộng nhẩm số tròn nghìn, tròn trăm.", "Giải bài toán hai bước bằng phép cộng."],
    truyen: ["Đàn ong tổ chức ngày hội góp mật.", "Tổ Vàng góp 2 729 giọt, tổ Nâu góp 4 827 giọt.", "Ong Thư kí cộng quên nhớ 1, thế là mất tiêu mười giọt mật!", "Con cộng thật chuẩn để cả đàn không cãi nhau nhé!"],
    hinh: "🐝🍯🐝",
    hoi: ["2 729 + 4 827, con cộng hàng nào trước?", ["Hàng đơn vị.", "Hàng nghìn.", "Hàng nào cũng được."]],
    manh: [["✍️", "Đặt tính", ["Viết thẳng cột: đơn vị dưới đơn vị, chục dưới chục, trăm dưới trăm, nghìn dưới nghìn."]], ["🔁", "Cộng có nhớ", ["Cộng từ phải sang trái.", "9 + 7 = 16: viết 6, nhớ 1 sang hàng chục."]], ["⚡", "Tính nhẩm", ["4 000 + 3 000: 4 nghìn + 3 nghìn = 7 nghìn."]]],
    de: [H.cong(M), H.nham(1000, M), H.cong(M), H.nham(1000, M)],
    vua: [H.cong(M), H.nham(100, M), H.tongHai(9000), H.cong(M), H.nham(100, M)],
    kho: [H.tongHai(9000), H.timCong(9000), H.chuSoCong(4), () => { const a = r(11, 49) * 100, b = r(1050, 3990); return go(`Tính thuận tiện: ${f(a)} + ${f(b)} + ${f(5000 - a)} = …`, 5000 + b, `${f(a)} + ${f(5000 - a)} = 5 000, rồi cộng ${f(b)}.`); }],
    tt: [noiT("Nối phép cộng với tổng.", "3 000 + 4 500", "2 600 + 400", "5 200 + 800", "1 750 + 250", "4 400 + 4 600", "3 300 + 1 700"), xepT("Xếp các tổng từ BÉ đến LỚN.", "1 200 + 900", "3 000 + 50", "2 500 + 2 500", "4 100 + 1 900", "6 000 + 600"), nhomT(5000, "2 100 + 1 900", "3 600 + 700", "1 500 + 2 500", "4 800 + 900", "2 700 + 2 700", "3 000 + 3 000")],
    ds: dsT("2 000 + 3 000 = 5 000", "2 729 + 4 827 = 7 556", "2 729 + 4 827 = 7 546", "1 500 + 500 = 2 000", "4 600 + 40 = 5 000", "3 999 + 1 = 4 000", "7 000 + 300 = 10 000", "1 268 + 3 732 = 5 000", "5 555 + 5 = 5 550", "9 000 + 1 000 = 10 000"),
    lat: latT("3 000 + 4 000", "4 200 + 600", "5 000 + 500", "2 999 + 1", "1 500 + 1 500", "6 000 + 60").map(([a, b]) => [a, b]).filter((x, i, m) => m.findIndex((y) => y[1] === x[1]) === i).concat([["8 000 + 2 000", "10 000"]]),
    mo: ["Vì sao phải cộng từ hàng đơn vị mà không cộng từ hàng nghìn?", "Vì nếu hàng bên phải đủ 10 thì phải nhớ sang hàng bên trái; cộng từ trái sẽ phải sửa lại."],
    doi: [() => go("Buổi sáng bảo tàng có 1 350 khách, buổi chiều có 1 650 khách. Cả ngày có … khách.", 3000, "1 350 + 1 650 = 3 000."), () => go("Con gấp 1 000 ngôi sao, bạn gấp 850 ngôi sao. Cả hai gấp … ngôi sao.", 1850, "1 000 + 850."), () => go("Hộp sữa 4 500 đồng, bánh 5 000 đồng. Mua cả hai hết … đồng.", 9500, "4 500 + 5 000 = 9 500.")],
    boMe: ["Cộng số bước chân", "Con xem số bước hôm qua và hôm nay trên điện thoại của bố mẹ rồi cộng lại.", ["Con đặt tính thẳng cột.", "Con không quên số nhớ.", "Con ước lượng trước khi tính."]]
  });

  // ===== Bài 55 =====
  bai(55, {
    mucTieu: ["Trừ các số trong phạm vi 10 000, có nhớ.", "Trừ nhẩm số tròn nghìn, tròn trăm.", "Tìm số chưa biết trong phép cộng, phép trừ."],
    truyen: ["Kho hạt dẻ của Sóc có 8 154 hạt.", "Sáng ra Sóc kiểm lại, chỉ còn 3 726 hạt!", "“Ai lấy hạt của tôi?” Dưới gốc cây có dấu chân bé tí.", "Con tính xem mất bao nhiêu hạt để đi tìm thủ phạm nhé!"],
    hinh: "🐿️🌰🐾",
    hoi: ["Muốn biết mất bao nhiêu hạt, con làm phép tính gì?", ["Phép trừ.", "Phép cộng.", "Phép nhân."]],
    manh: [["✍️", "Đặt tính", ["Viết số bị trừ ở trên, số trừ ở dưới, thẳng cột."]], ["🔁", "Trừ có nhớ", ["4 không trừ được 6, lấy 14 trừ 6 bằng 8, nhớ 1.", "Số nhớ thêm vào hàng tiếp theo của số trừ."]], ["✅", "Thử lại", ["Hiệu + số trừ = số bị trừ."]]],
    de: [H.tru(M), H.nham(1000, M), H.tru(M), H.nham(1000, M)],
    vua: [H.tru(M), H.nham(100, M), H.timCong(9000), H.tru(M), H.conLai(9000)],
    kho: [H.conLai(9000), H.timCong(9000), () => { const b = r(1200, 4000); return go(`10 000 − ${f(b)} = …`, 10000 - b, `Mẹo: 9 999 − ${f(b)} = ${f(9999 - b)}, rồi thêm 1.`); }, () => { const a = r(3000, 6000), b = r(300, 900); return go(`Lớp trên quyên góp ${f(a)} quyển sách, lớp dưới ít hơn ${b} quyển. Cả hai lớp góp … quyển.`, 2 * a - b, `Lớp dưới: ${f(a)} − ${b} = ${f(a - b)}. Cả hai: ${f(2 * a - b)}.`); }],
    tt: [noiT("Nối phép trừ với hiệu.", "9 000 − 4 000", "7 500 − 500", "10 000 − 1 000", "6 200 − 200", "8 000 − 7 900", "5 000 − 2 500"), xepT("Xếp các hiệu từ BÉ đến LỚN.", "9 000 − 8 500", "4 000 − 1 000", "10 000 − 100", "7 600 − 600", "5 050 − 50"), nhomT(3000, "5 000 − 3 000", "9 900 − 7 000", "4 200 − 1 300", "8 000 − 4 000", "7 000 − 3 500", "10 000 − 6 000")],
    ds: dsT("8 154 − 3 726 = 4 428", "8 154 − 3 726 = 5 428", "9 000 − 4 000 = 5 000", "10 000 − 1 = 9 999", "5 000 − 50 = 4 500", "7 200 − 200 = 7 000", "6 000 − 1 500 = 4 500", "3 400 − 400 = 3 400", "4 000 − 3 999 = 1", "8 000 − 800 = 7 200"),
    lat: latT("9 000 − 4 000", "10 000 − 1 000", "7 000 − 500", "6 000 − 60", "3 000 − 1", "8 800 − 800"),
    mo: ["Con làm cách nào để biết mình trừ đúng hay sai?", "Lấy hiệu cộng với số trừ, nếu ra số bị trừ là đúng."],
    doi: [() => go("Con có 5 000 đồng, mua kẹo hết 3 500 đồng. Con còn … đồng.", 1500, "5 000 − 3 500."), () => go("Núi Phan Xi Păng cao 3 143 m, núi Bà Đen cao 986 m. Phan Xi Păng cao hơn … m.", 2157, "3 143 − 986 = 2 157."), () => go("Bình nước có 2 000 ml, cả nhà uống 1 250 ml. Còn … ml.", 750, "2 000 − 1 250.")],
    boMe: ["Bán hàng tí hon", "Bố mẹ đóng vai khách đưa 10 000 đồng, con đóng vai người bán, tính tiền trả lại.", ["Con trừ đúng.", "Con thử lại bằng phép cộng.", "Con nói cảm ơn khách."]]
  });

  // ===== Bài 56 =====
  bai(56, {
    mucTieu: ["Nhân số có bốn chữ số với số có một chữ số.", "Nhân nhẩm số tròn nghìn.", "Giải bài toán gấp lên nhiều lần."],
    truyen: ["Nhà máy kẹo của Gấu làm mỗi ngày 1 214 chiếc kẹo.", "Khách đặt hàng trong 3 ngày, Gấu lấy giấy ra cộng đi cộng lại.", "Cộng đến lần thứ ba thì kẹo dính hết vào giấy!", "Con dùng phép nhân tính một phát xong ngay nhé!"],
    hinh: "🐻🍬🏭",
    hoi: ["1 214 + 1 214 + 1 214 viết gọn thành phép nhân nào?", ["1 214 × 3.", "1 214 + 3.", "1 214 × 2."]],
    manh: [["✖️", "Nhân từ phải sang trái", ["Nhân lần lượt đơn vị, chục, trăm, nghìn.", "1 214 × 3: 3 × 4 = 12 viết 2 nhớ 1."]], ["🔁", "Số nhớ", ["Nhân xong hàng tiếp theo rồi mới cộng số nhớ.", "3 × 1 = 3, thêm 1 bằng 4."]], ["⚡", "Nhẩm", ["2 000 × 4: 2 nghìn × 4 = 8 nghìn."]]],
    de: [H.nhan(4), H.nhamNC(1000), H.nhan(4), H.nhamNC(1000), () => { const a = r(1050, 2400), k = r(3, 4); return chon(`${Array(k).fill(f(a)).join(" + ")} bằng:`, `${f(a)} × ${k}`, [`${f(a)} + ${k}`, `${f(a)} × ${k + 1}`, `${f(a)} × ${k - 1}`], `${f(a)} được lấy ${k} lần.`); }],
    vua: [H.nhan(4), H.bieuThuc(1000), H.gapLan(9000), H.nhan(4)],
    kho: [H.gapLan(9000), H.timNC(4), H.bieuThuc(1000), () => { const a = r(1100, 2300), k = r(3, 4), c = r(200, 900); return go(`Mỗi xe chở ${f(a)} viên gạch. ${k} xe chở, dùng hết ${c} viên. Còn lại … viên.`, a * k - c, `${f(a)} × ${k} = ${f(a * k)}; ${f(a * k)} − ${c} = ${f(a * k - c)}.`); }],
    tt: [noiT("Nối phép nhân với tích.", "2 000 × 4", "1 200 × 3", "1 500 × 2", "3 100 × 3", "1 111 × 5", "2 500 × 4"), xepT("Xếp các tích từ BÉ đến LỚN.", "1 100 × 2", "1 050 × 4", "3 000 × 3", "2 300 × 3", "1 500 × 6"), nhomT(6000, "1 200 × 4", "2 500 × 2", "1 900 × 3", "2 100 × 3", "4 000 × 2", "1 600 × 5")],
    ds: dsT("1 214 × 3 = 3 642", "2 000 × 4 = 8 000", "1 300 × 3 = 3 900", "2 050 × 4 = 8 020", "2 050 × 4 = 8 200", "1 111 × 9 = 9 999", "3 000 × 3 = 6 000", "1 500 × 2 = 3 000", "1 007 × 5 = 5 035", "2 400 × 0 = 2 400"),
    lat: latT("2 000 × 3", "1 200 × 4", "1 500 × 5", "3 300 × 3", "1 010 × 7", "2 500 × 2"),
    mo: ["Bạn tính 1 026 × 4 = 4 084. Bạn sai ở đâu?", "4 × 6 = 24 viết 4 nhớ 2; 4 × 2 = 8 thêm 2 là 10 viết 0 nhớ 1; 4 × 0 = 0 thêm 1 là 1. Đúng là 4 104, bạn quên số nhớ."],
    doi: [() => go("Một vòng hồ dài 4 500 m. Con đạp xe 2 vòng hồ là … m.", 9000, "4 500 × 2 = 9 000."), () => go("Một hộp sữa giá 3 200 đồng. 3 hộp giá … đồng.", 9600, "3 200 × 3 = 9 600."), () => go("Mỗi ngày con uống 1 500 ml nước. 5 ngày con uống … ml.", 7500, "1 500 × 5 = 7 500.")],
    boMe: ["Tính tiền sữa cả tuần", "Mẹ cho biết giá một món nhỏ dưới 2 000 đồng, con nhân để tính cho 5 ngày.", ["Con đặt tính đúng.", "Con cộng số nhớ sau khi nhân.", "Con ước lượng trước."]]
  });

  // ===== Bài 57 =====
  bai(57, {
    mucTieu: ["Chia số có bốn chữ số cho số có một chữ số.", "Biết viết 0 ở thương khi chưa đủ chia.", "Giải bài toán chia đều, có dư."],
    truyen: ["Tàu cướp biển Râu Xanh có 6 408 đồng tiền vàng.", "Có 6 thuỷ thủ, ai cũng đòi phần bằng nhau.", "Thuyền phó chia ra 168 đồng một người, cả tàu la ó: “Sao ít thế?”", "Con chia lại cho đúng kẻo tàu lật mất nhé!"],
    hinh: "🏴‍☠️🪙⛵",
    hoi: ["6 408 : 6, con bắt đầu chia từ hàng nào?", ["Hàng nghìn.", "Hàng đơn vị.", "Hàng nào cũng được."]],
    manh: [["➗", "Chia từ trái sang phải", ["Mỗi lượt: chia, nhân, trừ, hạ."]], ["0️⃣", "Chữ số 0 ở thương", ["6 408 : 6: hạ 4, 4 chưa chia được cho 6, viết 0 vào thương.", "Hạ tiếp 0 được 40, chia được 6. Kết quả 1 068."]], ["✅", "Thử lại", ["Thương × số chia + số dư = số bị chia.", "Số dư luôn bé hơn số chia."]]],
    de: [H.chia(4), H.nhamNC(1000), H.chia(4), H.nhamNC(1000)],
    vua: [H.chia(4), H.chiaDu(4), H.quen0(4), H.chia(4), H.chiaDu(4)],
    kho: [H.chiaDeu(4), H.thungHang(4), H.timNC(4), H.chiaDeu(4), H.thungHang(4)],
    tt: [noiT("Nối phép chia với thương.", "6 000 : 3", "8 000 : 2", "6 408 : 6", "9 000 : 9", "4 500 : 5", "3 600 : 4", "8 040 : 4"), xepT("Xếp các thương từ BÉ đến LỚN.", "6 000 : 6", "8 400 : 4", "9 000 : 3", "1 500 : 5", "8 000 : 2"), () => nhom("Chia hết hay có dư?", ["Chia hết", "Có dư"], lay(["6 408 : 6", "9 000 : 3", "4 005 : 5", "8 200 : 4"], 3), lay(["4 003 : 5", "9 001 : 3", "7 777 : 2", "1 006 : 4"], 3), "Chia xong không thừa gì là chia hết.")],
    ds: dsT("6 408 : 6 = 1 068", "6 408 : 6 = 168", "8 000 : 4 = 2 000", "9 015 : 3 = 3 005", "9 015 : 3 = 305", "4 200 : 7 = 600", "5 000 : 5 = 100").concat([["Số dư có thể lớn hơn số chia.", false, "Số dư luôn bé hơn số chia."], ["Chia cho 5 thì số dư lớn nhất là 4.", true, "Dư 5 thì chia tiếp được."], ["Muốn thử phép chia hết, lấy thương nhân số chia.", true, "Ra số bị chia là đúng."]]),
    lat: latT("8 000 : 2", "9 000 : 3", "6 408 : 6", "4 200 : 7", "7 000 : 7", "8 200 : 4"),
    mo: ["Vì sao 6 408 : 6 không phải là 168?", "Vì 168 × 6 = 1 008, không phải 6 408. Đã quên viết 0 vào thương khi hạ chữ số 4."],
    doi: [() => go("Chai dầu 1 500 ml rót đều vào 3 lọ. Mỗi lọ có … ml.", 500, "1 500 : 3 = 500."), () => go("Bố đi 6 000 bước trong 2 lần tập, mỗi lần như nhau. Mỗi lần đi … bước.", 3000, "6 000 : 2."), () => go("Có 1 002 quả trứng, mỗi vỉ 6 quả. Xếp được … vỉ.", 167, "1 002 : 6 = 167.")],
    boMe: ["Chia đều cho cả nhà", "Con lấy 4 000 đồng tiền lẻ (hoặc giấy ghi số) chia đều cho 4 người, rồi thử với 5 000 đồng chia 4.", ["Con chia từ hàng cao nhất.", "Con biết viết 0 vào thương.", "Con thử lại bằng phép nhân."]]
  });

  // ===== Bài 58 =====
  bai(58, {
    mucTieu: ["Ôn bốn phép tính trong phạm vi 10 000.", "Tính giá trị biểu thức.", "Giải bài toán hai bước."],
    truyen: ["Robot dọn kho bị chập mạch, phép nào cũng làm lộn xộn.", "2 000 + 1 000 × 3, robot bảo là 9 000.", "Cả kho hàng đảo lộn, thùng kẹo bay vào thùng giày!", "Con dạy lại robot thứ tự tính giúp cô Ohmin nhé!"],
    hinh: "🤖📦👟",
    hoi: ["Trong 2 000 + 1 000 × 3, làm phép nào trước?", ["Phép nhân.", "Phép cộng.", "Phép nào cũng được."]],
    manh: [["➕", "Cộng, trừ", ["Đặt thẳng cột, tính từ phải sang trái."]], ["✖️", "Nhân, chia", ["Nhân từ phải sang trái, chia từ trái sang phải."]], ["🧮", "Biểu thức", ["Trong ngoặc trước, rồi nhân chia, sau cùng cộng trừ."]]],
    de: [H.cong(M), H.nhan(4), H.chia(4), H.tru(M), H.nhamNC(1000)],
    vua: [H.bieuThuc(1000), H.timNC(4), H.timCong(9000), H.chiaDu(4), H.quen0(4)],
    kho: [H.gapLan(9000), H.chiaDeu(4), H.conLai(9000), H.thungHang(4), H.chuSoCong(4)],
    tt: [noiT("Nối biểu thức với giá trị.", "2 000 + 1 000 × 3", "(2 000 + 1 000) × 3", "8 000 : 2 − 1 000", "9 000 − 3 000 : 3", "(9 000 − 3 000) : 3"), xepT("Xếp giá trị từ BÉ đến LỚN.", "1 000 × 4 − 500", "6 000 : 3 + 100", "2 500 + 2 500", "9 000 : 9", "1 200 × 6"), nhomT(4000, "8 000 : 4", "1 000 × 3", "5 000 − 1 500", "2 000 × 4", "2 200 + 2 200", "9 000 − 3 000")],
    ds: dsT("2 000 + 1 000 × 3 = 9 000", "2 000 + 1 000 × 3 = 5 000", "(2 000 + 1 000) × 3 = 9 000", "8 000 − 4 000 : 2 = 2 000", "8 000 − 4 000 : 2 = 6 000", "6 000 : 3 × 2 = 4 000", "6 000 : 3 × 2 = 1 000", "5 000 − 2 000 + 1 000 = 4 000", "1 500 × 4 = 6 000", "7 000 : 7 + 7 = 1 007"),
    lat: latT("1 000 × 5", "9 000 : 3", "4 500 + 1 500", "8 000 − 1 000", "2 000 × 4", "8 400 : 2"),
    mo: ["Con đặt thêm dấu ngoặc vào 8 000 − 2 000 × 2 để được 12 000.", "(8 000 − 2 000) × 2 = 6 000 × 2 = 12 000."],
    doi: [() => go("Mẹ có 10 000 đồng, mua 3 gói tăm, mỗi gói 2 500 đồng. Còn … đồng.", 2500, "2 500 × 3 = 7 500; 10 000 − 7 500 = 2 500."), () => go("Con tiết kiệm 1 000 đồng mỗi ngày trong 7 ngày, có sẵn 2 000 đồng. Tất cả … đồng.", 9000, "1 000 × 7 + 2 000 = 9 000."), () => go("Có 4 000 ml nước chia vào 8 chai như nhau. Mỗi chai … ml.", 500, "4 000 : 8 = 500.")],
    boMe: ["Ai ra đề hay hơn", "Con tự nghĩ một bài toán hai bước có số đến 10 000 đố bố mẹ.", ["Đề có đủ điều cho biết.", "Con biết đáp án trước.", "Con giải thích được từng bước."]]
  });

  // ===== Bài 59 =====
  bai(59, {
    mucTieu: ["Đọc, viết số có năm chữ số; biết số 100 000.", "Biết giá trị của chữ số theo hàng.", "Viết số thành tổng các hàng."],
    truyen: ["Đàn chim di cư bay về, che kín cả một góc trời.", "Trạm quan sát đếm được bốn mươi lăm nghìn ba trăm hai mươi bảy con.", "Bạn Vẹt ghi sổ: 45 300 27. Nhìn vào ai cũng nhức đầu!", "Con viết lại con số thật gọn giúp Vẹt nhé!"],
    hinh: "🦜🐦🐦",
    hoi: ["9 999 thêm 1 là 10 000. Vậy 10 000 có mấy chữ số?", ["Năm chữ số.", "Bốn chữ số.", "Sáu chữ số."]],
    manh: [["🔢", "Năm hàng", ["Chục nghìn, nghìn, trăm, chục, đơn vị.", "45 327 gồm 4 chục nghìn, 5 nghìn, 3 trăm, 2 chục, 7 đơn vị."]], ["🗣️", "Đọc số", ["Đọc phần nghìn trước: bốn mươi lăm nghìn; rồi ba trăm hai mươi bảy.", "20 005 đọc là hai mươi nghìn không trăm linh năm."]], ["💯", "Số 100 000", ["99 999 thêm 1 được 100 000, đọc là một trăm nghìn."]]],
    de: [H.gom(5), H.docS(5), H.hang(5), H.lien(5), H.demTiep(10000, 5)],
    vua: [H.docKhong(5), H.tachTong(5), H.giaTri(5), H.demTiep(1000, 5), H.docKhong(5)],
    kho: [H.lapSo(5), H.demTiep(100, 5), H.docKhong(5), H.lapSo(5), () => { const a = r(12, 98); return go(`${a} nghìn và 15 trăm gộp lại được số …`, a * 1000 + 1500, `15 trăm = 1 500. ${f(a * 1000)} + 1 500 = ${f(a * 1000 + 1500)}.`); }],
    tt: [noiSo(20005, 20050, 20500, 25000, 45327, 41015, 90909), noiTong, nhomSo(50000, [9999, 45327, 49999, 30500], [50001, 71200, 99999, 50100])],
    ds: [["20 005 đọc là hai mươi nghìn không trăm linh năm.", true, "Hàng trăm, hàng chục là 0."], ["Số liền sau 99 999 là 100 000.", true, "99 999 + 1."], ["Trong số 63 182, chữ số 3 có giá trị 3 000.", true, "Chữ số 3 ở hàng nghìn."], ["Trong số 63 182, chữ số 6 ở hàng nghìn.", false, "Chữ số 6 ở hàng chục nghìn."], ["Số bé nhất có năm chữ số là 10 000.", true, "Bớt 1 là 9 999, chỉ còn bốn chữ số."], ["Số lớn nhất có năm chữ số là 100 000.", false, "100 000 có sáu chữ số; đúng là 99 999."], ...dsT("40 000 + 500 = 45 000", "70 000 + 7 000 + 7 = 77 007", "30 000 + 900 = 30 900")],
    lat: latT("20 000 + 500", "20 000 + 5 000", "60 000 + 60", "60 000 + 6", "99 999 + 1", "9 999 + 1"),
    mo: ["Con viết số tám mươi nghìn không trăm linh tám như thế nào cho khỏi thiếu số 0?", "Phần nghìn là 80, ba hàng sau luôn đủ ba chữ số: 008. Ghép lại 80 008."],
    doi: [() => go("Sân vận động có bốn mươi nghìn một trăm chín mươi hai chỗ. Viết số: …", 40192, "40 nghìn và 192."), () => go("Tờ 50 000 đồng và tờ 5 000 đồng, tất cả là … đồng.", 55000, "50 000 + 5 000."), () => go("Công tơ xe máy chỉ 29 999 km. Đi thêm 1 km thì chỉ …", 30000, "Liền sau 29 999.")],
    boMe: ["Đọc công tơ", "Con đọc số ki-lô-mét trên xe của bố mẹ rồi nói từng hàng.", ["Con đọc phần nghìn trước.", "Con đọc đủ ba chữ số sau.", "Con nói được số liền sau."]]
  });

  // ===== Bài 60 =====
  bai(60, {
    mucTieu: ["So sánh các số trong phạm vi 100 000.", "Tìm số lớn nhất, bé nhất trong nhóm số.", "Sắp xếp các số theo thứ tự."],
    truyen: ["Bốn đội rùa thi bơi vòng quanh đại dương.", "Đội Xanh bơi 54 120 m, đội Đỏ 45 210 m, đội Vàng 54 210 m, đội Tím 9 999 m.", "Loa hỏng, trọng tài Cua chỉ giơ được bảng số.", "Con nhìn bảng số trao huy chương giúp trọng tài nhé!"],
    hinh: "🐢🏅🦀",
    hoi: ["Đội nào chắc chắn về cuối?", ["Đội Tím, vì chỉ có bốn chữ số.", "Đội Đỏ.", "Đội Tím nhất vì có toàn số 9."]],
    manh: [["📏", "Đếm chữ số", ["9 999 có bốn chữ số nên bé hơn 45 210."]], ["➡️", "So từ hàng chục nghìn", ["54 120 và 54 210: chục nghìn, nghìn giống nhau; hàng trăm 1 < 2.", "Vậy 54 120 < 54 210."]], ["📚", "Sắp xếp", ["Từ bé đến lớn: tìm số bé nhất trước."]]],
    de: [H.soSanh(5), H.lonNhat(5), H.soSanh(5), H.soSanh(5)],
    vua: [H.soTong(5), H.lonNhat(5), H.sapXep(5), H.soSanh(5), H.soTong(5)],
    kho: [H.doanSo(5), H.lapSo(5), H.sapXep(5), H.doanSo(5), () => { const a = r(12, 97) * 1000, k = r(2, 6); return go(`Có … số tròn trăm lớn hơn ${f(a)} và bé hơn ${f(a + k * 100)}.`, k - 1, `Từ ${f(a + 100)} đến ${f(a + (k - 1) * 100)}.`); }],
    tt: [H.sapXep(5), xepT("Xếp giá trị từ BÉ đến LỚN.", "50 000 + 500", "50 000 + 5 000", "50 000 + 50", "40 000 + 9 000", "60 000 + 6"), nhomSo(65000, [64999, 56000, 60500, 9999], [65001, 65010, 70000, 65500])],
    ds: [["9 999 > 10 000", false, "Bốn chữ số bé hơn năm chữ số."], ["54 120 < 54 210", true, "Hàng trăm: 1 < 2."], ["70 005 > 70 050", false, "Hàng chục: 0 < 5."], ["100 000 > 99 999", true, "Sáu chữ số nhiều hơn năm chữ số."], ["32 000 + 100 > 32 010", true, "32 100 > 32 010."], ["Số tròn chục nghìn lớn nhất bé hơn 80 000 là 70 000.", true, "Đúng."], ["48 999 > 49 000", false, "Hàng nghìn: 8 < 9."], ["60 606 > 60 660", false, "Hàng chục: 0 < 6."], ["25 000 = 20 000 + 5 000", true, "Đúng cấu tạo số."]],
    lat: [["1 chục nghìn", "10 000"], ["10 chục nghìn", "100 000"], ["12 nghìn", "12 000"], ["120 nghìn bớt 100 nghìn", "20 000"], ["liền trước 50 000", "49 999"], ["liền sau 50 000", "50 001"]],
    mo: ["Con giải thích vì sao 54 210 lớn hơn 54 120.", "Hai hàng đầu giống nhau, đến hàng trăm thì 2 lớn hơn 1."],
    doi: [() => chon("Đôi giày nào rẻ nhất?", "89 000 đồng", ["98 000 đồng", "90 000 đồng", "89 900 đồng"], "So từ hàng chục nghìn: 8 < 9; rồi 89 000 < 89 900."), () => chon("Xe nào đã đi nhiều nhất?", "31 020 km", ["30 999 km", "13 200 km", "30 120 km"], "Hàng chục nghìn và hàng nghìn 31 lớn nhất."), () => chon("Con có 35 000 đồng. Món nào con đủ tiền mua?", "Truyện 34 500 đồng", ["Bóng 35 500 đồng", "Cờ 53 000 đồng", "Xếp hình 40 000 đồng"], "34 500 < 35 000.")],
    boMe: ["So giá đi chợ", "Con đọc giá ba món hàng trong siêu thị rồi xếp từ rẻ đến đắt.", ["Con đếm số chữ số trước.", "Con so từ hàng cao nhất.", "Con chọn được món rẻ nhất."]]
  });

  // ===== Bài 61 =====
  bai(61, {
    mucTieu: ["Làm tròn số đến hàng nghìn, hàng chục nghìn.", "Ước lượng kết quả bằng số tròn.", "Biết chọn hàng làm tròn phù hợp."],
    truyen: ["Đài phát thanh Rừng Xanh đưa tin về trận bóng.", "“Hôm nay sân có ba mươi chín nghìn tám trăm linh bảy khán giả!”", "Phát thanh viên Vẹt đọc hụt cả hơi, uống ba cốc nước.", "Con mách Vẹt cách nói thật ngắn mà vẫn đúng ý nhé!"],
    hinh: "🦜🎙️🏟️",
    hoi: ["39 807 người, nói gọn là khoảng bao nhiêu?", ["Khoảng 40 000.", "Khoảng 30 000.", "Khoảng 39 000."]],
    manh: [["🎯", "Đến hàng nghìn", ["Nhìn chữ số hàng trăm.", "24 380 thành 24 000; 24 580 thành 25 000."]], ["🏹", "Đến hàng chục nghìn", ["Nhìn chữ số hàng nghìn.", "24 580 thành 20 000; 25 100 thành 30 000."]], ["5️⃣", "Mốc 5", ["Bé hơn 5: làm tròn xuống.", "Từ 5 trở lên: làm tròn lên."]]],
    de: [H.lamTron(4, 1000), H.lamTron(5, 1000), H.lamTron(5, 10000), H.lamTron(5, 1000)],
    vua: [H.lamTron(5, 1000, 10000), H.tronVe(5, 1000), H.lamTron(5, 100), H.tronVe(5, 1000)],
    kho: [H.bienTron(1000), H.tronVe(5, 1000), H.bienTron(1000), () => { const a = r(12, 45), b = r(12, 45), x = a * 1000 - 40 + r(0, 80), y = b * 1000 - 60 + r(0, 120); return go(`Ước lượng ${f(x)} + ${f(y)} bằng cách làm tròn từng số đến hàng nghìn. Kết quả khoảng …`, (a + b) * 1000, `${f(a * 1000)} + ${f(b * 1000)} = ${f((a + b) * 1000)}.`); }],
    tt: [() => noi("Nối số với số tròn nghìn gần nhất.", lay([12, 27, 35, 46, 58, 63, 74], 4).map((k) => [f(k * 1000 + mot([-420, 230, 480, -120])), f(k * 1000)]), "Nhìn hàng trăm để làm tròn đến hàng nghìn."), () => nhom("Làm tròn đến hàng chục nghìn: xuống hay lên?", ["Làm tròn xuống", "Làm tròn lên"], lay([24999, 31200, 53870, 82000], 3).map(f), lay([25000, 36100, 57400, 88888], 3).map(f), "Nhìn hàng nghìn: bé hơn 5 thì xuống, từ 5 trở lên thì lên."), H.sapXep(5)],
    ds: [["Làm tròn 24 580 đến hàng nghìn được 25 000.", true, "Hàng trăm là 5."], ["Làm tròn 24 580 đến hàng chục nghìn được 30 000.", false, "Hàng nghìn là 4 nên được 20 000."], ["Làm tròn 39 807 đến hàng nghìn được 40 000.", true, "Hàng trăm là 8."], ["Làm tròn đến hàng nghìn thì nhìn hàng chục.", false, "Nhìn hàng trăm."], ["Làm tròn 95 000 đến hàng chục nghìn được 100 000.", true, "Hàng nghìn là 5."], ["Làm tròn 7 499 đến hàng nghìn được 8 000.", false, "Hàng trăm là 4 nên được 7 000."], ["Làm tròn 60 200 đến hàng nghìn được 60 000.", true, "Hàng trăm là 2."], ["Số bé nhất làm tròn đến hàng nghìn được 5 000 là 4 500.", true, "4 499 thì chỉ được 4 000."]],
    lat: [["12 300 (tròn nghìn)", "12 000"], ["12 700 (tròn nghìn)", "13 000"], ["44 000 (tròn chục nghìn)", "40 000"], ["46 000 (tròn chục nghìn)", "50 000"], ["29 900 (tròn nghìn)", "30 000"], ["97 500 (tròn chục nghìn)", "100 000"]],
    mo: ["Làm tròn 24 580 đến hàng nghìn và hàng chục nghìn ra hai số khác nhau. Số nào sát hơn?", "25 000 sát hơn vì chỉ lệch 420; còn 20 000 lệch 4 580."],
    doi: [() => go("Xe đạp trẻ em giá 98 600 đồng. Làm tròn đến hàng nghìn là khoảng … đồng.", 99000, "Hàng trăm là 6."), () => go("Vòng Trái Đất dài khoảng 40 075 km. Làm tròn đến hàng nghìn là … km.", 40000, "Hàng trăm là 0."), () => go("Mẹ mua rau 18 200 đồng và thịt 61 900 đồng. Làm tròn đến hàng nghìn rồi cộng, khoảng … đồng.", 80000, "18 000 + 62 000 = 80 000.")],
    boMe: ["Nhẩm hoá đơn", "Con nhìn hoá đơn siêu thị, làm tròn từng món đến hàng nghìn rồi ước lượng tổng.", ["Con chọn đúng hàng cần nhìn.", "Con cộng nhẩm số tròn.", "Con so với số tiền thật."]]
  });

  // ===== Bài 62 =====
  bai(62, {
    mucTieu: ["Ôn đọc, viết, so sánh số có năm chữ số.", "Ôn làm tròn số.", "Lập số theo điều kiện."],
    truyen: ["Thám tử Cú nhận một bức thư bí ẩn.", "“Kho báu ở toà nhà có số năm chữ số, hàng chục nghìn là 4, hàng đơn vị là 7…”", "Cả phố có hàng trăm toà nhà, biết tìm đâu bây giờ?", "Con làm trợ lí thám tử, lần theo từng hàng nhé!"],
    hinh: "🕵️🦉✉️",
    hoi: ["Số có hàng chục nghìn là 4, hàng đơn vị là 7 có thể là số nào?", ["43 207.", "74 304.", "4 307."]],
    manh: [["🔢", "Cấu tạo", ["Tách số ra từng hàng để đọc và viết cho đúng."]], ["⚖️", "So sánh", ["Đếm chữ số, rồi so từ hàng chục nghìn."]], ["🎯", "Làm tròn", ["Nhìn hàng ngay bên phải hàng cần làm tròn."]]],
    de: [H.gom(5), H.soSanh(5), H.lien(5), H.hang(5), H.lamTron(5, 1000)],
    vua: [H.tachTong(5), H.lamTron(5, 1000, 10000), H.sapXep(5), H.giaTri(5), H.docKhong(5)],
    kho: [H.lapSo(5), H.doanSo(5), H.bienTron(1000), H.tronVe(5, 1000), () => { const d = lay([1, 2, 3, 4, 6, 7, 8, 9], 3); return go(`Số có năm chữ số: chục nghìn là ${d[0]}, đơn vị là ${d[1]}, hàng trăm là ${d[2]}, hai hàng còn lại là 0. Số đó là …`, d[0] * 10000 + d[2] * 100 + d[1], `Hàng nghìn và hàng chục viết 0: ${f(d[0] * 10000 + d[2] * 100 + d[1])}.`); }],
    tt: [noiSo(40307, 43007, 43070, 47300, 74003, 70430), noiTong, nhomSo(40000, [39999, 4999, 31750, 30400], [40001, 41000, 94000, 40100])],
    ds: [["43 207 có chữ số hàng nghìn là 3.", true, "4 chục nghìn, 3 nghìn."], ["Số liền trước 40 000 là 39 999.", true, "40 000 − 1."], ["55 555 < 55 550", false, "Hàng đơn vị: 5 > 0."], ["Làm tròn 43 207 đến hàng chục nghìn được 40 000.", true, "Hàng nghìn là 3."], ["Có hai số tròn chục nghìn ở giữa 30 000 và 60 000.", true, "40 000 và 50 000."], ["Số 80 080 đọc là tám mươi nghìn không trăm linh tám.", false, "Là tám mươi nghìn không trăm tám mươi."], ...dsT("90 000 + 9 = 90 009", "10 000 + 2 000 + 30 = 12 030", "60 000 + 600 = 66 000")],
    lat: latT("40 000 + 7", "40 000 + 70", "40 000 + 700", "40 000 + 7 000", "39 999 + 1", "50 000 − 1"),
    mo: ["Con tự nghĩ một số có năm chữ số rồi viết ba câu gợi ý để người khác đoán.", "Ví dụ 25 000: số tròn nghìn, lớn hơn 24 000, bé hơn 26 000."],
    doi: [() => go("Mật mã két sắt là số bé nhất có năm chữ số khác nhau. Mật mã là …", 10234, "Chục nghìn là 1, rồi 0, 2, 3, 4."), () => go("Tủ sách có 12 480 cuốn. Làm tròn đến hàng nghìn là khoảng … cuốn.", 12000, "Hàng trăm là 4."), () => go("Con có 5 tờ 10 000 đồng và 7 tờ 1 000 đồng. Tất cả … đồng.", 57000, "50 000 + 7 000.")],
    boMe: ["Thám tử số", "Bố mẹ nghĩ một số có năm chữ số, con hỏi tối đa 8 câu “lớn hơn hay bé hơn” để đoán gần đúng.", ["Con hỏi từ hàng cao nhất.", "Con nhớ các câu trả lời.", "Con đoán đúng hàng chục nghìn."]]
  });

  // ===== Bài 63 =====
  bai(63, {
    mucTieu: ["Cộng các số trong phạm vi 100 000.", "Cộng nhẩm số tròn nghìn, tròn chục nghìn.", "Giải bài toán bằng hai phép tính."],
    truyen: ["Hai trang trại Dưa Hấu đua nhau xem ai trồng nhiều hơn.", "Trại Gấu 28 547 quả, trại Lợn 31 268 quả.", "Bác Voi muốn chở hết đi chợ, cần biết tổng để gọi đủ xe.", "Con cộng giúp bác Voi nhé, thiếu xe là dưa lăn xuống sông đấy!"],
    hinh: "🍉🐘🚚",
    hoi: ["Hai trại có khoảng bao nhiêu quả dưa?", ["Khoảng 60 000 quả.", "Khoảng 6 000 quả.", "Khoảng 30 000 quả."]],
    manh: [["✍️", "Đặt tính", ["Viết thẳng cột năm hàng rồi cộng từ phải sang trái."]], ["🔁", "Có nhớ", ["7 + 8 = 15: viết 5 nhớ 1; 4 + 6 = 10 thêm 1 bằng 11: viết 1 nhớ 1."]], ["⚡", "Nhẩm", ["30 000 + 20 000: 3 chục nghìn + 2 chục nghìn = 5 chục nghìn."]]],
    de: [H.cong(L), H.nham(10000, L), H.cong(L), H.nham(1000, L)],
    vua: [H.cong(L), H.nham(1000, L), H.tongHai(90000), H.cong(L)],
    kho: [H.tongHai(90000), H.timCong(90000), H.chuSoCong(5), () => { const a = r(11, 48) * 1000, b = r(10500, 39900); return go(`Tính thuận tiện: ${f(a)} + ${f(b)} + ${f(50000 - a)} = …`, 50000 + b, `${f(a)} + ${f(50000 - a)} = 50 000, rồi cộng ${f(b)}.`); }],
    tt: [noiT("Nối phép cộng với tổng.", "30 000 + 40 000", "25 000 + 5 000", "42 000 + 6 000", "50 000 + 500", "19 000 + 1 000", "61 000 + 9 000 + 5 000"), xepT("Xếp các tổng từ BÉ đến LỚN.", "12 000 + 8 000", "30 000 + 300", "30 000 + 3 000", "45 000 + 45 000", "70 000 + 5 000"), nhomT(60000, "28 000 + 30 000", "40 000 + 15 000", "50 000 + 9 000", "45 000 + 20 000", "60 000 + 600", "35 000 + 35 000")],
    ds: dsT("28 547 + 31 268 = 59 815", "28 547 + 31 268 = 59 705", "30 000 + 40 000 = 70 000", "25 000 + 5 000 = 75 000", "99 999 + 1 = 100 000", "46 000 + 400 = 50 000", "15 000 + 35 000 = 50 000", "80 000 + 800 = 80 800", "12 345 + 54 321 = 66 666"),
    lat: latT("30 000 + 40 000", "42 000 + 6 000", "15 000 + 15 000", "50 000 + 50 000", "60 000 + 600", "9 000 + 11 000"),
    mo: ["Trước khi cộng 28 547 + 31 268, vì sao nên ước lượng?", "Ước lượng khoảng 60 000 để biết kết quả 59 815 là hợp lí; nếu ra 5 981 thì biết ngay là sai."],
    doi: [() => go("Áo giá 45 000 đồng, mũ giá 28 000 đồng. Mua cả hai hết … đồng.", 73000, "45 000 + 28 000 = 73 000."), () => go("Xe đã đi 12 500 km, năm nay đi thêm 9 500 km. Tất cả … km.", 22000, "12 500 + 9 500."), () => go("Lợn đất có 36 000 đồng, bà cho thêm 50 000 đồng. Con có … đồng.", 86000, "36 000 + 50 000.")],
    boMe: ["Cộng hoá đơn", "Con chọn hai món trong hoá đơn, đặt tính cộng rồi dùng máy tính của mẹ kiểm tra.", ["Con đặt thẳng cột.", "Con nhớ đúng.", "Con ước lượng trước khi tính."]]
  });

  // ===== Bài 64 =====
  bai(64, {
    mucTieu: ["Trừ các số trong phạm vi 100 000.", "Trừ nhẩm số tròn nghìn, tròn chục nghìn.", "Giải bài toán tìm phần còn lại."],
    truyen: ["Hồ nước của Hà Mã có 85 000 lít.", "Sau một buổi tắm vui quá là vui, hồ chỉ còn 47 350 lít.", "“Nước chạy đi đâu hết rồi?” Hà Mã ngơ ngác ngụp xuống tìm.", "Con tính xem nước vơi đi bao nhiêu để bơm bù nhé!"],
    hinh: "🦛💦🏞️",
    hoi: ["Muốn biết nước vơi đi bao nhiêu, con tính gì?", ["85 000 − 47 350.", "85 000 + 47 350.", "47 350 − 85 000."]],
    manh: [["✍️", "Đặt tính", ["Số bị trừ ở trên, số trừ ở dưới, thẳng cột."]], ["0️⃣", "Gặp nhiều chữ số 0", ["0 không trừ được 5 thì lấy 10 trừ 5, nhớ 1; cứ thế sang hàng tiếp theo."]], ["✅", "Thử lại", ["Hiệu + số trừ = số bị trừ."]]],
    de: [H.tru(L), H.nham(10000, L), H.tru(L), H.nham(1000, L)],
    vua: [H.tru(L), H.timCong(90000), H.nham(1000, L), H.conLai(90000)],
    kho: [H.conLai(90000), H.timCong(90000), () => { const b = r(12000, 70000); return go(`100 000 − ${f(b)} = …`, 100000 - b, `Mẹo: 99 999 − ${f(b)} = ${f(99999 - b)}, rồi thêm 1.`); }, () => { const a = r(30000, 48000), b = r(1500, 9000); return go(`Tháng trước bán ${f(a)} gói mì, tháng này bán ít hơn ${f(b)} gói. Cả hai tháng bán … gói.`, 2 * a - b, `Tháng này: ${f(a - b)}. Cả hai: ${f(a)} + ${f(a - b)} = ${f(2 * a - b)}.`); }],
    tt: [noiT("Nối phép trừ với hiệu.", "90 000 − 40 000", "75 000 − 5 000", "100 000 − 10 000", "62 000 − 2 000", "50 000 − 49 000", "80 000 − 500"), xepT("Xếp các hiệu từ BÉ đến LỚN.", "100 000 − 99 000", "40 000 − 10 000", "90 000 − 9 000", "56 000 − 6 000", "70 000 − 700"), nhomT(30000, "90 000 − 70 000", "50 000 − 25 000", "38 000 − 9 000", "80 000 − 40 000", "60 000 − 6 000", "45 000 − 10 000")],
    ds: dsT("85 000 − 47 350 = 37 650", "85 000 − 47 350 = 48 350", "100 000 − 1 = 99 999", "90 000 − 9 000 = 80 000", "90 000 − 9 000 = 81 000", "70 000 − 30 000 = 40 000", "54 000 − 4 000 = 50 000", "60 000 − 600 = 54 000", "33 333 − 3 333 = 30 000"),
    lat: latT("90 000 − 40 000", "100 000 − 10 000", "75 000 − 5 000", "60 000 − 600", "20 000 − 1", "88 000 − 8 000"),
    mo: ["Tính 100 000 − 36 472, con thấy khó ở đâu? Có mẹo nào không?", "Phải nhớ liên tục nhiều lần. Mẹo: lấy 99 999 trừ rồi cộng thêm 1."],
    doi: [() => go("Con có 100 000 đồng, mua cặp sách hết 78 000 đồng. Còn … đồng.", 22000, "100 000 − 78 000."), () => go("Đường dài 42 000 m, đã đi 27 500 m. Còn phải đi … m.", 14500, "42 000 − 27 500."), () => go("Đôi giày 95 000 đồng được giảm 15 000 đồng. Giá mới là … đồng.", 80000, "95 000 − 15 000.")],
    boMe: ["Tiền thừa đi chợ", "Mẹ đưa 100 000 đồng (giả), con mua một món rồi tính tiền thừa.", ["Con trừ đúng khi có nhiều số 0.", "Con thử lại bằng phép cộng.", "Con đếm đủ tiền thừa."]]
  });

  // ===== Bài 65 =====
  bai(65, {
    mucTieu: ["Ôn cộng, trừ trong phạm vi 100 000.", "Tìm số chưa biết.", "Giải bài toán hai bước."],
    truyen: ["Ngân hàng Hạt Dẻ mở cửa, khách xếp hàng dài đến tận bờ suối.", "Người gửi vào, người rút ra, chị Sóc kế toán hoa cả mắt.", "Cuối ngày sổ sách lệch đúng một hạt!", "Con làm kiểm toán viên, tìm hạt dẻ bị lệch nhé!"],
    hinh: "🏦🐿️🌰",
    hoi: ["Gửi vào thì số hạt thay đổi thế nào?", ["Tăng lên.", "Giảm đi.", "Giữ nguyên."]],
    manh: [["➕", "Cộng", ["Muốn tìm số hạng, lấy tổng trừ số hạng kia."]], ["➖", "Trừ", ["Muốn tìm số bị trừ, lấy hiệu cộng số trừ.", "Muốn tìm số trừ, lấy số bị trừ trừ hiệu."]], ["📝", "Hai bước", ["Gạch chân điều đề hỏi, tìm bước trung gian trước."]]],
    de: [H.cong(L), H.tru(L), H.nham(1000, L), H.nham(10000, L)],
    vua: [H.timCong(90000), H.cong(L), H.tru(L), H.timCong(90000), H.conLai(90000)],
    kho: [H.conLai(90000), H.tongHai(90000), H.chuSoCong(5), H.timCong(90000), () => { const a = r(20000, 50000), b = r(5000, 15000), c = r(3000, 9000); return go(`Ngân hàng có ${f(a)} hạt, khách gửi thêm ${f(b)} hạt rồi rút ${f(c)} hạt. Còn … hạt.`, a + b - c, `${f(a)} + ${f(b)} = ${f(a + b)}; ${f(a + b)} − ${f(c)} = ${f(a + b - c)}.`); }],
    tt: [noiT("Nối phép tính với kết quả.", "40 000 + 5 000", "90 000 − 30 000", "27 000 + 3 000", "100 000 − 1 000", "50 000 − 500", "10 000 + 60 000"), xepT("Xếp kết quả từ BÉ đến LỚN.", "50 000 − 45 000", "20 000 + 2 000", "80 000 − 40 000", "35 000 + 35 000", "100 000 − 5 000"), nhomT(50000, "20 000 + 20 000", "90 000 − 45 000", "48 000 + 1 000", "30 000 + 30 000", "100 000 − 40 000", "51 000 + 900")],
    ds: dsT("37 000 + 13 000 = 50 000", "72 000 − 12 000 = 60 000", "64 500 + 500 = 65 000", "64 500 + 500 = 69 500", "100 000 − 50 = 99 950", "81 000 − 1 000 + 500 = 80 500", "20 000 + 30 000 − 10 000 = 60 000", "45 678 − 5 678 = 40 000", "9 000 + 90 000 = 90 900"),
    lat: latT("40 000 + 5 000", "90 000 − 30 000", "99 000 + 1 000", "70 000 − 7 000", "25 000 + 25 000", "80 000 − 800"),
    mo: ["Tìm số trừ và tìm số bị trừ khác nhau thế nào? Con cho ví dụ.", "? − 200 = 500 thì ? = 500 + 200. Còn 700 − ? = 500 thì ? = 700 − 500."],
    doi: [() => go("Con có 60 000 đồng, mẹ cho thêm 25 000 đồng, mua truyện hết 40 000 đồng. Còn … đồng.", 45000, "60 000 + 25 000 − 40 000."), () => go("Bút 12 000 đồng, vở 9 000 đồng. Đưa 50 000 đồng, được trả lại … đồng.", 29000, "12 000 + 9 000 = 21 000; 50 000 − 21 000."), () => go("Bể có 30 000 l nước, bơm thêm 18 000 l. Bể có … l.", 48000, "30 000 + 18 000.")],
    boMe: ["Sổ thu chi của con", "Con ghi số tiền có, số tiền nhận thêm và số tiền tiêu trong tuần rồi tính số còn lại.", ["Con ghi đủ thu và chi.", "Con cộng trừ đúng.", "Con kiểm tra lại với số tiền thật."]]
  });
})();
