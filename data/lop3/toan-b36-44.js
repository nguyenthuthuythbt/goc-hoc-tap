// Toán 3 tập một, bài 36–44 (nhân chia đến 1 000, biểu thức, ôn tập học kì 1). Dạng bài theo Vở bài tập Toán 3.
(function () {
  const T = window.TOAN, { bai, r, lay, mot, chon, go, ss, noi, xep, nhom, doan, gocHinh, vongTron, nhietKe } = T;

  // ----- các dạng dùng chung cho chủ đề 6 và phần ôn tập -----
  const nhan3 = () => { let a, b; do { a = r(105, 332); b = r(2, 6); } while (a * b > 999 || a % 10 === 0); return go(`Đặt tính rồi tính: ${a} × ${b} = …`, a * b, `Nhân từ hàng đơn vị sang trái, có nhớ thì cộng thêm: ${a} × ${b} = ${a * b}.`); };
  const nham3 = () => { const a = r(1, 4) * 100, b = r(2, Math.floor(9 / (a / 100))); return go(`Tính nhẩm: ${a} × ${b} = …`, a * b, `${a / 100} trăm × ${b} = ${(a * b) / 100} trăm.`); };
  const chia3 = () => { const b = r(2, 8), q = r(21, Math.floor(999 / b)); return go(`Đặt tính rồi tính: ${b * q} : ${b} = …`, q, `Chia từ hàng trăm. Thử lại: ${q} × ${b} = ${b * q}.`); };
  const chiaDu3 = () => { const b = r(3, 8), q = r(21, Math.floor(900 / b)), d = r(1, b - 1); return go(`${b * q + d} : ${b} = … (dư ${d})`, q, `${q} × ${b} + ${d} = ${b * q + d}.`); };
  const soDu3 = () => { const b = r(3, 8), q = r(21, Math.floor(900 / b)), d = r(1, b - 1); return go(`Số dư của phép chia ${b * q + d} : ${b} là …`, d, `${b * q + d} : ${b} = ${q} dư ${d}.`); };
  const chiaNham3 = () => { const b = r(2, 9), q = r(2, 9) * 10; return go(`Tính nhẩm: ${b * q} : ${b} = …`, q, `${(b * q) / 10} chục : ${b} = ${q / 10} chục.`); };
  const gapDai = () => { const a = r(120, 330), k = r(2, 3); return go(`Mai chạy ${a} m, Việt chạy dài gấp ${k} lần. Việt chạy … m.`, a * k, `${a} × ${k} = ${a * k}.`); };
  const dongVang = () => { const k = r(2, 4), q = r(105, 240); return go(`Thuyền phó có ${k * q} đồng vàng, gấp ${k} lần thuyền trưởng. Thuyền trưởng có … đồng.`, q, `${k * q} : ${k} = ${q}.`); };
  const banhBan = () => { const k = r(3, 5), q = r(40, 150); return go(`Hôm qua bán ${k * q} cái bánh, hôm nay giảm đi ${k} lần. Hôm nay bán … cái.`, q, `${k * q} : ${k} = ${q}.`); };
  const matOng = () => { const q = r(120, 320), k = 3; return go(`Bác Gấu chia đều ${q * k} ml mật ong vào ${k} hũ. Mỗi hũ có … ml.`, q, `${q * k} : ${k} = ${q}.`); };
  const cuu = () => { const a = r(30, 50) * 10, t = r(10, 18) * 10; return go(`Đảo có ${a} con cừu, mỗi năm tăng thêm ${t} con. Sau 2 năm có … con.`, a + t * 2, `${t} × 2 = ${t * 2}; ${a} + ${t * 2} = ${a + t * 2}.`); };
  const botMi = () => { const n = r(2, 4), g = r(15, 22) * 10; return go(`Có 1 kg bột, làm ${n} chiếc bánh, mỗi chiếc ${g} g. Còn … g bột.`, 1000 - n * g, `${g} × ${n} = ${g * n}; 1 000 − ${g * n}.`); };
  const chuSoNhan = () => { let a, b; do { a = r(112, 249); b = r(3, 4); } while (a * b > 999); return go(`Chữ số bị che: ${Math.floor(a / 100)}■${a % 10} × ${b} = ${a * b}. Chữ số ■ là …`, Math.floor(a / 10) % 10, `${a * b} : ${b} = ${a}.`); };
  const canChia = () => { const q = r(6, 20), d = r(1, 6); return go(`Có ${7 * q + d} l nước mắm, rót vào can 7 l. Cần ít nhất … can để đựng hết.`, q + 1, `${7 * q + d} : 7 = ${q} dư ${d}, thêm 1 can.`); };
  const daoNguoc = () => { const b = r(3, 6), q = r(102, 160); return go(`Một số chia cho ${b} được ${q}. Số đó là …`, b * q, `${q} × ${b} = ${b * q}.`); };
  const nhanRoiChia = () => { const a = r(110, 160), k = r(2, 4), c = r(2, 4); return go(`${a} gấp ${k} lần rồi giảm ${k} lần, sau đó cộng ${c * 10}. Kết quả là …`, a + c * 10, `Gấp rồi giảm cùng số lần thì về ${a}; thêm ${c * 10}.`); };

  // biểu thức
  const btCT = () => { const a = r(120, 500), b = r(30, 200), c = r(10, 100); return go(`${a} + ${b} − ${c} = …`, a + b - c, `Chỉ có cộng, trừ: tính từ trái sang phải: ${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`); };
  const btNC = () => { const b = r(2, 9), c = r(2, 9), d = r(2, 6); return go(`${b * c} : ${c} × ${d} = …`, b * d, `Chỉ có nhân, chia: từ trái sang phải: ${b * c} : ${c} = ${b}; ${b} × ${d} = ${b * d}.`); };
  const btHai = () => { const a = r(40, 99), b = r(2, 9), c = r(2, 9); return mot([go(`${a} + ${b} × ${c} = …`, a + b * c, `Nhân trước: ${b} × ${c} = ${b * c}; rồi ${a} + ${b * c}.`), go(`${b * c} : ${c} + ${a} = …`, b + a, `Chia trước: ${b * c} : ${c} = ${b}; rồi cộng ${a}.`), go(`${a + 50} − ${b} × ${c} = …`, a + 50 - b * c, `Nhân trước: ${b * c}; rồi ${a + 50} − ${b * c}.`)]); };
  const btNgoac = () => { const b = r(2, 9), c = r(2, 9), a = b + r(5, 30), k = r(2, 5); return mot([go(`(${a} − ${b}) × ${k} = …`, (a - b) * k, `Trong ngoặc trước: ${a - b}; rồi × ${k}.`), go(`${k * (b + c)} : (${b} + ${c}) = …`, k, `Trong ngoặc: ${b + c}; rồi ${k * (b + c)} : ${b + c}.`), go(`${200 + a} − (${a} − ${b}) = …`, 200 + b, `Trong ngoặc: ${a - b}; rồi ${200 + a} − ${a - b}.`)]); };
  const thuTu = () => mot([chon("Biểu thức có cả cộng và nhân, làm phép nào trước?", "Nhân", ["Cộng", "Phép nào cũng được"], "Nhân, chia trước; cộng, trừ sau."), chon("Biểu thức có dấu ngoặc, làm gì trước?", "Tính trong ngoặc", ["Tính ngoài ngoặc", "Nhân chia ngoài ngoặc"], "Trong ngoặc trước."), chon("Biểu thức chỉ có nhân và chia, làm theo thứ tự nào?", "Từ trái sang phải", ["Từ phải sang trái", "Chia trước"], "Cùng loại thì từ trái sang phải.")]);
  const thuanTien = () => { const a = r(11, 49), b = r(105, 199); return go(`Tính thuận tiện: ${a} + ${b} + ${100 - a} = …`, b + 100, `(${a} + ${100 - a}) + ${b} = 100 + ${b}.`); };
  const thuanNhan = () => { const k = r(3, 9); return go(`Tính thuận tiện: ${k} × 5 × 2 = …`, k * 10, `5 × 2 = 10 trước, rồi ${k} × 10.`); };
  const thungDau = () => { const n = r(2, 4), d = 10, t = r(5, 9) * 10; return go(`Thùng có ${t} l dầu, lấy ra ${n} lần, mỗi lần ${d} l. Còn … l.`, t - n * d, `${t} − ${d} × ${n} = ${t - n * d}.`); };
  const chanThoGa = () => { const n = r(3, 9); return go(`Có ${n} con thỏ và ${n} con gà. Tất cả có … chân.`, n * 6, `Mỗi cặp 4 + 2 = 6 chân: 6 × ${n}.`); };
  const dienDau = () => { const k = r(3, 5); const d = mot([["+", k + k * k], ["×", k * k * k], ["−", k * k - k]]); return chon(`${k} × ${k} … ${k} = ${d[1]}. Dấu cần điền là:`, d[0], ["+", "×", "−"].filter((x) => x !== d[0]), "Thử từng dấu rồi tính."); };
  const lon90 = () => { const ds = [[`20 × 3 + 30`, 90], [`70 + 80 : 2`, 110], [`100 : 5 + 80`, 100], [`20 × 5 − 20`, 80]] ; const p = lay([ds[0], ds[2], ds[3], [`70 + 80 : 2`, 110]], 4), m = p.reduce((a, b) => (b[1] > a[1] ? b : a)); return chon("Biểu thức nào có giá trị LỚN NHẤT?", m[0], p.filter((x) => x !== m).map((x) => x[0]), p.map((x) => `${x[0]} = ${x[1]}`).join("; ") + "."); };

  const dsBT = [["30 + 9 : 3 = 13", false, "Chia trước: 9 : 3 = 3, được 33."], ["40 + 60 : 2 = 70", true, "60 : 2 = 30; 40 + 30."], ["(40 + 60) : 2 = 50", true, "Ngoặc trước: 100 : 2."], ["70 − 30 : 5 = 8", false, "30 : 5 = 6; 70 − 6 = 64."], ["15 + 4 × 9 = 51", true, "4 × 9 = 36; 15 + 36."], ["90 − 7 × 3 = 249", false, "7 × 3 = 21; 90 − 21 = 69."], ["50 − (50 − 10) = 10", true, "50 − 40."], ["64 : (25 − 17) = 8", true, "64 : 8."], ["98 + 42 : 6 = 105", true, "42 : 6 = 7."], ["2 × (35 − 31) = 39", false, "2 × 4 = 8."]];
  const ttBT = [() => noi("Nối biểu thức với giá trị.", [["81 : 9", 9], ["17 × 3", 51], ["36 + 17 − 45", 8], ["62 − 45 + 28", 45]], "Tính theo đúng thứ tự."), () => xep("Xếp các biểu thức theo giá trị từ BÉ đến LỚN.", ["74 : (6 − 4)", "(24 + 60) : 4", "15 × (7 − 4)", "12 × 7 − 4"], "21 < 37 < 45 < 80."), () => nhom("Phép nào làm TRƯỚC trong biểu thức?", ["Nhân, chia trước", "Trong ngoặc trước"], ["5 + 3 × 4", "20 − 8 : 2", "40 + 6 × 2"], ["(5 + 3) × 4", "(20 − 8) : 2", "9 × (7 − 2)"], "Có ngoặc thì ngoặc trước.")];

  // ===== Bài 36 =====
  bai(36, {
    mucTieu: ["Đặt tính và nhân số có ba chữ số với số có một chữ số.", "Nhân nhẩm số tròn trăm.", "Giải toán bằng phép nhân, gấp lên nhiều lần."],
    truyen: ["Đảo Cừu gửi thư nhờ cô Ohmin kiểm kê đàn cừu.", "Mỗi chuồng hơn một trăm con, mà có đến mấy chuồng.", "Bạn chăn cừu đếm đến con thứ hai trăm thì ngủ gật mất.", "Con nhân số có ba chữ số để đếm cừu giúp nhé!"],
    hinh: "🐑🐑🏝️",
    hoi: ["Mỗi chuồng 120 con, 3 chuồng có bao nhiêu con?", ["120 × 3.", "120 + 3.", "120 − 3."]],
    manh: [["✖️", "Cách đặt tính", ["Viết thừa số một chữ số dưới hàng đơn vị.", "Nhân lần lượt: đơn vị, chục, trăm."]], ["➕", "Có nhớ", ["125 × 3: 3 × 5 = 15 viết 5 nhớ 1; 3 × 2 = 6 thêm 1 là 7; 3 × 1 = 3. Được 375."]], ["⚡", "Nhẩm tròn trăm", ["200 × 4: 2 trăm × 4 = 8 trăm = 800."]]],
    de: [nhan3, nham3, nhan3, nham3, nhan3, () => { const a = r(110, 240), k = r(3, 4); return chon(`${Array(k).fill(a).join(" + ")} bằng:`, `${a} × ${k}`, [`${a} + ${k}`, `${a} × ${k + 1}`, `${a} × ${k - 1}`], `${a} được lấy ${k} lần.`); }],
    vua: [gapDai, cuu, botMi, nhan3, gapDai, cuu],
    kho: [botMi, chuSoNhan, nhanRoiChia, chuSoNhan, cuu, botMi],
    tt: [() => noi("Nối phép nhân với tích.", [["105 × 2", 210], ["120 × 5", 600], ["126 × 4", 504], ["141 × 6", 846]], "Đặt tính rồi nhân."), () => xep("Xếp tích từ BÉ đến LỚN.", ["110 × 3", "210 × 2", "105 × 5", "200 × 4"], "330 < 420 < 525 < 800."), () => nhom("Tích lớn hơn hay bé hơn 500?", ["Bé hơn 500", "Lớn hơn 500"], ["120 × 3", "214 × 2", "101 × 4"], ["250 × 3", "132 × 4", "300 × 2"], "Tính rồi so với 500.")],
    ds: [["314 × 2 = 628", true, "Đúng."], ["150 × 5 = 550", false, "150 × 5 = 750."], ["230 × 3 = 690", true, "Đúng."], ["205 × 4 = 802", false, "205 × 4 = 820."], ["200 × 4 = 800", true, "2 trăm × 4."], ["600 × 1 = 1", false, "600 × 1 = 600."], ["123 × 2 = 246", true, "Đúng."], ["251 × 3 = 653", false, "251 × 3 = 753."], ["224 × 4 = 896", true, "Đúng."], ["Khi nhân có nhớ thì quên số nhớ cũng được.", false, "Phải cộng số nhớ."]],
    lat: [["200 × 3", "600"], ["314 × 2", "628"], ["150 × 5", "750"], ["230 × 3", "690"], ["105 × 4", "420"], ["110 × 4", "440"]],
    mo: ["Con ước lượng 298 × 3 khoảng bao nhiêu? Vì sao?", "Khoảng 900, vì 298 gần bằng 300 và 300 × 3 = 900."],
    doi: [() => go("Một vòng sân trường 150 m. Con chạy 4 vòng là … m.", 600, "150 × 4 = 600."), () => go("Mỗi hộp bút giá 105 nghìn đồng, mua 3 hộp hết … nghìn.", 315, "105 × 3 = 315."), () => go("Một quyển truyện 120 trang. 5 quyển có … trang.", 600, "120 × 5 = 600.")],
    boMe: ["Đếm bước chân", "Con đếm số bước một vòng quanh nhà rồi tính đi 3 vòng.", ["Con đặt tính đúng.", "Con nhân đúng số nhớ.", "Con ước lượng để kiểm tra."]]
  });

  // ===== Bài 37 =====
  bai(37, {
    mucTieu: ["Đặt tính và chia số có ba chữ số cho số có một chữ số.", "Chia hết và chia có dư.", "Giải toán chia đều, giảm đi nhiều lần."],
    truyen: ["Thuyền trưởng Mèo vừa tìm được một hòm đầy đồng vàng.", "Cả đoàn thuỷ thủ đang chờ chia phần.", "Chia lệch một đồng là cãi nhau cả đêm.", "Con đặt tính chia thật chuẩn giúp thuyền trưởng nhé!"],
    hinh: "🏴‍☠️💰⛵",
    hoi: ["Chia 375 đồng vàng cho 3 người, con bắt đầu chia từ hàng nào?", ["Hàng trăm.", "Hàng đơn vị.", "Hàng nào cũng được."]],
    manh: [["➗", "Chia từ hàng trăm", ["375 : 3: 3 chia 3 được 1.", "Hạ 7: 7 chia 3 được 2, dư 1.", "Hạ 5 được 15: 15 chia 3 được 5. Kết quả 125."]], ["0️⃣", "Chữ số 0 ở thương", ["Khi hạ xuống mà số còn bé hơn số chia, viết 0 vào thương.", "Ví dụ 812 : 4 = 203."]], ["✔️", "Thử lại", ["Thương × số chia + số dư = số bị chia."]]],
    de: [chia3, chiaNham3, chia3, chiaNham3, soDu3, chia3],
    vua: [chiaDu3, dongVang, banhBan, matOng, chia3, soDu3],
    kho: [canChia, daoNguoc, nhanRoiChia, canChia, daoNguoc, dongVang],
    tt: [() => noi("Nối phép chia với thương.", [["375 : 3", 125], ["448 : 2", 224], ["930 : 3", 310], ["812 : 4", 203]], "Chia từ hàng trăm."), () => xep("Xếp thương từ BÉ đến LỚN.", ["270 : 3", "450 : 2", "900 : 3", "840 : 2"], "90 < 225 < 300 < 420."), () => nhom("Chia hết hay có dư?", ["Chia hết", "Có dư"], ["240 : 4", "625 : 5", "812 : 4"], ["425 : 6", "317 : 3", "125 : 6"], "Chia xong không còn thừa là chia hết.")],
    ds: [["375 : 3 = 125", true, "125 × 3 = 375."], ["448 : 2 = 244", false, "448 : 2 = 224."], ["240 : 4 = 60", true, "24 chục : 4 = 6 chục."], ["240 : 4 = 6", false, "Thiếu chữ số 0: 60."], ["812 : 4 = 203", true, "203 × 4 = 812."], ["425 : 6 = 70 (dư 5)", true, "70 × 6 + 5 = 425."], ["354 : 5 = 7 (dư 4)", false, "354 : 5 = 70 dư 4."], ["930 : 3 = 310", true, "Đúng."], ["270 : 3 = 900", false, "270 : 3 = 90."], ["Số dư bé hơn số chia.", true, "Đúng."]],
    lat: [["270 : 3", "90"], ["450 : 9", "50"], ["360 : 6", "60"], ["375 : 3", "125"], ["448 : 2", "224"], ["812 : 4", "203"]],
    mo: ["Vì sao 812 : 4 có chữ số 0 ở giữa thương?", "Sau khi chia 8 trăm, hạ 1 chục thì 1 bé hơn 4 nên được 0 chục, viết 0 rồi hạ tiếp."],
    doi: [() => go("365 ngày chia thành các tuần 7 ngày: được 52 tuần và dư … ngày.", 1, "365 = 7 × 52 + 1."), () => go("Mẹ mua 3 món bằng giá hết 450 nghìn. Mỗi món … nghìn.", 150, "450 : 3."), () => go("Cuốn sách 120 trang đọc trong 5 ngày. Mỗi ngày … trang.", 24, "120 : 5.")],
    boMe: ["Chia kho báu", "Con dùng que tính hoặc tiền đồ chơi chia cho cả nhà rồi đặt tính kiểm tra.", ["Con đặt tính đúng.", "Con nói được số dư.", "Con thử lại bằng phép nhân."]]
  });

  // ===== Bài 38 =====
  bai(38, {
    mucTieu: ["Nhận biết biểu thức số và giá trị của biểu thức.", "Tính đúng thứ tự: ngoặc, nhân chia, cộng trừ.", "Tính bằng cách thuận tiện."],
    truyen: ["Cửa kho báu của Rồng Con có một ổ khoá bằng phép tính.", "Bạn Cáo bấm từ trái sang phải, chuông báo sai inh ỏi.", "Hoá ra phép tính cũng phải xếp hàng, phép nào trước, phép nào sau.", "Con học luật xếp hàng để mở khoá nhé!"],
    hinh: "🐉🔐➗",
    hoi: ["Trong 5 + 2 × 4, làm phép nào trước?", ["Nhân trước.", "Cộng trước.", "Phép nào cũng được."]],
    manh: [["➡️", "Chỉ cộng trừ, hoặc chỉ nhân chia", ["Tính từ trái sang phải."]], ["✖️", "Có cả hai loại", ["Nhân, chia trước; cộng, trừ sau.", "30 + 9 : 3 = 30 + 3 = 33."]], ["( )", "Có dấu ngoặc", ["Tính trong ngoặc trước."]]],
    de: [btCT, btNC, btHai, thuTu, btNgoac, btHai],
    vua: [btHai, btNgoac, thungDau, btHai, btNgoac, chanThoGa],
    kho: [thuanTien, thuanNhan, dienDau, thuanTien, chanThoGa, thungDau],
    tt: ttBT, ds: dsBT,
    lat: [["15 + 4 × 9", "51"], ["(70 − 15) : 5", "11"], ["64 − 25 : 5", "59"], ["18 × 4", "72"], ["(80 + 40) : 4", "30"], ["12 × 7 − 4", "80"]],
    mo: ["(2 + 3) × 4 và 2 + 3 × 4 khác nhau ở đâu?", "Một bên tính ngoặc trước ra 20; bên kia nhân trước ra 14."],
    doi: [() => go("Con mua 3 quyển vở, mỗi quyển 8 nghìn và 1 cái bút 6 nghìn. Hết … nghìn.", 30, "8 × 3 + 6."), () => go("Đưa 50 nghìn mua 4 gói bánh giá 9 nghìn. Trả lại … nghìn.", 14, "50 − 9 × 4."), () => go("Hai lớp 32 và 28 bạn xếp hàng 6. Được … hàng.", 10, "(32 + 28) : 6.")],
    boMe: ["Viết hoá đơn", "Con viết một biểu thức cho lần mua đồ thật rồi tính.", ["Con viết đúng biểu thức.", "Con tính đúng thứ tự.", "Con giải thích được dấu ngoặc."]]
  });

  // ===== Bài 39: So sánh số lớn gấp mấy lần số bé =====
  const gapLan = () => { const k = r(2, 9), b = r(2, 9); return go(`${k * b} gấp … lần ${b}.`, k, `Lấy số lớn chia số bé: ${k * b} : ${b} = ${k}.`); };
  const honKem = () => { const k = r(2, 6), b = r(3, 9); return go(`Số ${k * b} hơn số ${b} … đơn vị.`, k * b - b, `Hơn bao nhiêu đơn vị thì trừ: ${k * b} − ${b}.`); };
  const chonCach = () => { const k = r(3, 8), b = r(3, 9); return chon(`Muốn biết ${k * b} gấp mấy lần ${b}, con làm phép gì?`, `${k * b} : ${b}`, [`${k * b} − ${b}`, `${k * b} + ${b}`, `${k * b} × ${b}`], "Gấp mấy lần thì chia."); };
  const day = () => { const k = r(2, 8), b = r(3, 12); return go(`Đoạn AB dài ${k * b} cm, đoạn CD dài ${b} cm. AB dài gấp … lần CD.`, k, `${k * b} : ${b} = ${k}.`); };
  const lopHoc = () => { const k = r(2, 5), b = r(5, 9); return go(`Lớp cờ vua có ${k * b} bạn, lớp đá cầu có ${b} bạn. Cờ vua gấp … lần đá cầu.`, k, `${k * b} : ${b} = ${k}.`); };
  const conVat = () => { const g = r(2, 3), k = r(2, 4), m = r(2, 3); return go(`Gà ${g} kg, ngỗng ${g * k} kg, chó ${g * k * m} kg. Chó nặng gấp … lần gà.`, k * m, `${g * k * m} : ${g} = ${k * m}.`); };
  const haiBuocG = () => { const a = r(3, 8), them = r(1, 3) * a; return go(`Lan có ${a} bông, được tặng thêm ${them} bông. Bây giờ số hoa gấp … lần lúc đầu.`, (a + them) / a, `${a} + ${them} = ${a + them}; ${a + them} : ${a}.`); };
  const lon = () => { const a = r(6, 12), k = r(3, 5); return go(`Con lợn mua về nặng ${a} kg, nay nặng ${a * k} kg. Nặng hơn lúc mới mua … kg.`, a * k - a, `${a * k} − ${a}.`); };
  const nguocG = () => { const k = r(2, 6), q = r(4, 9); return go(`${q * k} gấp ${k} lần số nào? Số đó là …`, q, `${q * k} : ${k} = ${q}.`); };
  bai(39, {
    mucTieu: ["Tìm số lớn gấp mấy lần số bé bằng phép chia.", "Phân biệt “gấp mấy lần” và “hơn bao nhiêu đơn vị”.", "Giải toán hai bước liên quan."],
    truyen: ["Bạn Voi và bạn Chuột cãi nhau xem ai ăn khoẻ hơn.", "Voi bảo mình ăn nhiều hơn 16 quả, Chuột bảo chỉ gấp mấy lần thôi.", "Hai cách nói ấy không giống nhau đâu nhé.", "Con làm trọng tài cùng cô Ohmin nào!"],
    hinh: "🐘⚖️🐭",
    hoi: ["18 cm gấp mấy lần 6 cm?", ["3 lần.", "12 lần.", "24 lần."]],
    manh: [["➗", "Gấp mấy lần", ["Lấy số lớn chia cho số bé.", "8 gấp 4 số lần là: 8 : 4 = 2."]], ["➖", "Hơn bao nhiêu", ["Lấy số lớn trừ số bé.", "8 hơn 4 là 4 đơn vị."]], ["📝", "Đọc kĩ câu hỏi", ["“Mấy lần” thì chia, “bao nhiêu đơn vị” thì trừ."], doan([["A", 0], ["B", 6], ["C", 18]])]],
    de: [gapLan, chonCach, gapLan, honKem, gapLan, chonCach],
    vua: [day, lopHoc, gapLan, honKem, day, lopHoc],
    kho: [conVat, haiBuocG, lon, nguocG, conVat, haiBuocG],
    tt: [() => noi("Nối câu hỏi với đáp số.", [["24 gấp mấy lần 6?", "4 lần"], ["24 hơn 6 mấy đơn vị?", "18 đơn vị"], ["35 gấp mấy lần 7?", "5 lần"], ["35 hơn 7 mấy đơn vị?", "28 đơn vị"]], "Gấp thì chia, hơn thì trừ."), () => nhom("Làm phép chia hay phép trừ?", ["Phép CHIA", "Phép TRỪ"], ["gấp mấy lần", "gấp bao nhiêu lần", "bằng một phần mấy"], ["hơn bao nhiêu kg", "kém mấy đơn vị", "nhẹ hơn bao nhiêu"], "Từ khoá quyết định phép tính."), () => xep("Xếp số lần từ ÍT đến NHIỀU.", ["10 so với 5", "18 so với 6", "35 so với 7", "48 so với 6"], "2, 3, 5, 8 lần.")],
    ds: [["8 gấp 2 lần 4.", true, "8 : 4 = 2."], ["20 gấp 5 lần 5.", false, "20 : 5 = 4 lần."], ["18 cm gấp 3 lần 6 cm.", true, "18 : 6."], ["18 hơn 6 là 3 đơn vị.", false, "18 − 6 = 12."], ["24 gấp 3 lần 8.", true, "24 : 8."], ["24 gấp 8 lần 4.", false, "24 : 4 = 6."], ["27 bạn gấp 3 lần 9 bạn.", true, "27 : 9."], ["Gấp mấy lần thì làm phép trừ.", false, "Làm phép chia."], ["70 gấp 10 lần 7.", true, "70 : 7."], ["48 gấp 8 lần 8.", false, "48 : 8 = 6."]],
    lat: [["10 so với 2", "gấp 5 lần"], ["18 so với 6", "gấp 3 lần"], ["35 so với 7", "gấp 5 lần "], ["48 so với 8", "gấp 6 lần"], ["70 so với 7", "gấp 10 lần"], ["24 so với 3", "gấp 8 lần"]],
    mo: ["Số tuổi của bố gấp mấy lần tuổi con? Năm sau số lần ấy có thay đổi không?", "Có thay đổi: hiệu số tuổi không đổi, nhưng số lần thì giảm dần."],
    doi: [() => go("Bố 36 tuổi, con 9 tuổi. Bố gấp … lần tuổi con.", 4, "36 : 9."), () => go("Con có 20 quyển truyện, em có 5. Con gấp … lần em.", 4, "20 : 5."), () => go("Bao gạo 25 kg, túi gạo 5 kg. Bao nặng gấp … lần túi.", 5, "25 : 5.")],
    boMe: ["So tuổi cả nhà", "Con hỏi tuổi mọi người rồi so: hơn bao nhiêu, gấp mấy lần.", ["Con làm đúng phép trừ.", "Con làm đúng phép chia.", "Con nói thành câu đầy đủ."]]
  });

  // ===== Bài 40: Luyện tập chung (chủ đề 6) =====
  bai(40, {
    mucTieu: ["Ôn nhân, chia số có ba chữ số.", "Ôn tính giá trị biểu thức.", "Ôn so sánh gấp mấy lần."],
    truyen: ["Xưởng bánh Trung thu của cô Ohmin làm không kịp thở.", "Bánh ra lò cả trăm cái, phải xếp hộp, tính tiền, chia quà.", "Phép nhân, phép chia, biểu thức đều cần đến.", "Con vào ca làm cùng cô nhé!"],
    hinh: "🥮🏭📦",
    hoi: ["Con nhớ thứ tự tính biểu thức không?", ["Ngoặc, nhân chia, cộng trừ.", "Cộng trừ trước.", "Trái sang phải hết."]],
    manh: [["✖️", "Nhân, chia", ["Nhân từ phải sang trái, chia từ trái sang phải."]], ["🧮", "Biểu thức", ["Ngoặc trước, rồi nhân chia, rồi cộng trừ."]], ["🔍", "Gấp mấy lần", ["Lấy số lớn chia số bé."]]],
    de: [nhan3, chia3, btHai, btNgoac, gapLan, nham3],
    vua: [gapDai, matOng, banhBan, lopHoc, btNgoac, chiaDu3],
    kho: [canChia, botMi, thuanTien, conVat, chuSoNhan, lon],
    tt: ttBT, ds: [...dsBT.slice(0, 5), ["116 × 5 = 580", true, "Đúng."], ["642 : 3 = 241", false, "642 : 3 = 214."], ["308 × 3 = 924", true, "Đúng."], ["815 : 5 = 136", false, "815 : 5 = 163."], ["12 gấp lên 3 lần được 36.", true, "12 × 3."]],
    lat: [["116 × 5", "580"], ["308 × 3", "924"], ["815 : 5", "163"], ["642 : 3", "214"], ["185 + 71 × 2", "327"], ["370 − (319 − 270)", "321"]],
    mo: ["Con hay sai nhất ở phép nào? Con sẽ kiểm tra lại thế nào?", "Ví dụ: chia xong lấy thương nhân số chia; nhân xong ước lượng xem có hợp lí không."],
    doi: [() => go("Hộp bánh 4 cái giá 120 nghìn. Mỗi cái … nghìn.", 30, "120 : 4."), () => go("Làm 3 khay, mỗi khay 108 cái bánh. Được … cái.", 324, "108 × 3."), () => go("Con có 2 l nước, can của bố gấp 5 lần. Cả hai có … l.", 12, "10 + 2.")],
    boMe: ["Ca làm bánh", "Con đóng vai chủ tiệm, tính tiền cho khách bố mẹ.", ["Con nhân đúng.", "Con chia đúng.", "Con viết được một biểu thức."]]
  });

  // ===== Bài 41: Ôn tập phép nhân, phép chia =====
  const nhan2 = () => { let a, b; do { a = r(12, 48); b = r(2, 7); } while (a * b > 99); return go(`Đặt tính rồi tính: ${a} × ${b} = …`, a * b, `${a} × ${b} = ${a * b}.`); };
  const chia2 = () => { const b = r(2, 7), q = r(11, Math.floor(99 / b)); return go(`Đặt tính rồi tính: ${b * q} : ${b} = …`, q, `Thử lại: ${q} × ${b} = ${b * q}.`); };
  const bang9 = () => { const b = r(6, 9), q = r(3, 9); return mot([go(`${b} × ${q} = …`, b * q, `Bảng nhân ${b}.`), go(`${b * q} : ${b} = …`, q, `Bảng chia ${b}.`)]); };
  const tim41 = () => { const b = r(3, 8), q = r(21, 90); return mot([go(`… × ${b} = ${b * q}`, q, `${b * q} : ${b} = ${q}.`), go(`… : ${b} = ${q}`, b * q, `${q} × ${b} = ${b * q}.`), go(`${b * q} : … = ${q}`, b, `${b * q} : ${q} = ${b}.`)]); };
  const xeCho = () => { const x = r(3, 8), n = r(31, 45); return go(`Có ${x} xe chở học sinh, mỗi xe ${n} bạn. Có tất cả … bạn.`, x * n, `${n} × ${x} = ${x * n}.`); };
  const khayTao = () => { const b = r(4, 8), q = r(15, 30); return go(`${b * q} quả táo xếp vào khay, mỗi khay ${b} quả. Được … khay.`, q, `${b * q} : ${b} = ${q}.`); };
  const vuonCay = () => { const a = r(12, 24), k = r(3, 5); return go(`Vườn có ${a} cây chanh, số cây cam gấp ${k} lần. Có tất cả … cây chanh và cam.`, a * (k + 1), `Cam ${a * k}; tất cả ${a * (k + 1)}.`); };
  bai(41, {
    mucTieu: ["Ôn nhân, chia trong phạm vi 100 và 1 000.", "Tìm thành phần chưa biết.", "Giải toán có nhân, chia."],
    truyen: ["Kì thi học kì đến gần rồi con ơi.", "Cô Ohmin dựng một đường đua phép tính quanh khu rừng.", "Mỗi chặng là một phép nhân hoặc phép chia.", "Con buộc dây giày, mình đua về đích nhé!"],
    hinh: "🏃‍♂️➗🏁",
    hoi: ["Chia có dư thì số dư phải thế nào?", ["Bé hơn số chia.", "Lớn hơn số chia.", "Bằng số chia."]],
    manh: [["✖️", "Bảng nhân, chia", ["Thuộc từ bảng 2 đến bảng 9."]], ["🧮", "Đặt tính", ["Thẳng cột, nhớ cẩn thận."]], ["➗", "Chia có dư", ["Số dư bé hơn số chia."]]],
    de: [bang9, nhan2, chia2, bang9, nham3, chiaNham3],
    vua: [nhan3, chia3, xeCho, khayTao, chiaDu3, tim41],
    kho: [vuonCay, canChia, tim41, chuSoNhan, daoNguoc, vuonCay],
    tt: [() => noi("Nối phép tính với kết quả.", [["46 × 2", 92], ["72 : 6", 12], ["105 × 7", 735], ["936 : 3", 312]], "Đặt tính rồi tính."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["97 : 9", "82 : 2", "29 × 3", "81 × 9"], "10 dư 7 < 41 < 87 < 729."), () => nhom("Phép tính đúng hay sai?", ["Đúng", "Sai"], ["23 × 4 = 92", "18 × 5 = 90", "92 : 7 = 13 (dư 1)"], ["96 × 8 = 728", "108 × 5 = 500", "74 : 4 = 16"], "Tính lại từng phép.")],
    ds: [["181 × 4 = 724", true, "Đúng."], ["806 : 2 = 43", false, "806 : 2 = 403."], ["465 : 7 có số dư là 3.", true, "7 × 66 = 462."], ["23 × 4 = 82", false, "23 × 4 = 92."], ["18 × 5 = 90", true, "Đúng."], ["74 : 4 = 18 (dư 4)", false, "74 : 4 = 18 dư 2."], ["200 × 3 = 600", true, "Đúng."], ["900 : 3 = 30", false, "900 : 3 = 300."], ["1 000 : 5 = 200", true, "Đúng."], ["81 × 9 = 721", false, "81 × 9 = 729."]],
    lat: [["46 × 2", "92"], ["13 × 7", "91"], ["82 : 2", "41"], ["72 : 6", "12"], ["200 × 4", "800"], ["600 : 2", "300"]],
    mo: ["Làm xong phép chia, con thử lại bằng cách nào?", "Lấy thương nhân số chia rồi cộng số dư, phải bằng số bị chia."],
    doi: [() => go("Lớp có 32 bạn, ngồi 4 tổ. Mỗi tổ … bạn.", 8, "32 : 4."), () => go("Một thùng 24 hộp sữa, 5 thùng có … hộp.", 120, "24 × 5."), () => go("Con gấp 100 ngôi sao trong 5 ngày, mỗi ngày … ngôi.", 20, "100 : 5.")],
    boMe: ["Đường đua 10 câu", "Bố mẹ đọc 10 phép tính, con làm và bấm giờ.", ["Con đúng từ 8 câu.", "Con đặt tính thẳng cột.", "Con biết thử lại."]]
  });

  // ===== Bài 42: Ôn tập biểu thức số =====
  bai(42, {
    mucTieu: ["Ôn thứ tự thực hiện phép tính.", "Tính thuận tiện.", "Giải toán bằng biểu thức."],
    truyen: ["Rô-bốt của cô Ohmin bị chập mạch.", "Nó cứ tính từ trái sang phải, bất kể nhân hay ngoặc.", "Muốn sửa, phải dạy lại nó luật tính biểu thức.", "Con làm thầy giáo của Rô-bốt nhé!"],
    hinh: "🤖🔧( )",
    hoi: ["(2 + 3) × 4 bằng bao nhiêu?", ["20.", "14.", "24."]],
    manh: [["( )", "Ngoặc trước", ["Tính trong ngoặc đầu tiên."]], ["✖️", "Nhân chia rồi cộng trừ", ["Nhân, chia trước; cộng, trừ sau."]], ["🤝", "Thuận tiện", ["Ghép số tròn chục, tròn trăm lại trước."]]],
    de: [btCT, btNC, btHai, btNgoac, thuTu, btHai],
    vua: [btHai, btNgoac, thungDau, chanThoGa, btCT, btNgoac],
    kho: [thuanTien, thuanNhan, dienDau, lon90, thuanTien, chanThoGa],
    tt: ttBT, ds: dsBT,
    lat: [["75 − (68 − 23)", "30"], ["8 × (63 : 7)", "72"], ["24 × 3 − 52", "20"], ["91 : 7 + 69", "82"], ["200 − 18 × 5", "110"], ["42 : (2 × 3)", "7"]],
    mo: ["Con đặt một dấu ngoặc vào 2 + 3 × 4 để được 20, rồi giải thích.", "(2 + 3) × 4 = 20 vì tính trong ngoặc trước được 5, rồi nhân 4."],
    doi: [() => go("Khối Ba có 7 lớp mỗi lớp 31 bạn và 1 lớp 34 bạn. Tất cả … bạn.", 251, "31 × 7 + 34."), () => go("Đóng 280 cái bánh, hộp 8 cái, thùng 5 hộp. Được … thùng.", 7, "280 : 8 : 5."), () => go("Con có 100 nghìn, mua 2 quyển sách 35 nghìn. Còn … nghìn.", 30, "100 − 35 × 2.")],
    boMe: ["Dạy Rô-bốt", "Bố mẹ giả làm Rô-bốt tính sai, con phát hiện và sửa.", ["Con tìm ra chỗ sai.", "Con nói đúng luật.", "Con tính lại đúng."]]
  });

  // ===== Bài 43: Ôn tập hình học và đo lường =====
  const tdiem = () => { const x = r(3, 25); return go(`M là trung điểm AB dài ${x * 2} cm. AM = … cm.`, x, `${x * 2} : 2 = ${x}.`, doan([["A", 0], ["M", x], ["B", x * 2]], false)); };
  const dkbk = () => { const x = r(2, 30); return mot([go(`Bán kính ${x} cm thì đường kính … cm.`, x * 2, `${x} × 2.`), go(`Đường kính ${x * 2} cm thì bán kính … cm.`, x, `${x * 2} : 2.`)]); };
  const vuong43 = () => { const d = mot([90, 90, 50, 130]); return chon("Góc này là góc gì?", d === 90 ? "Góc vuông" : "Góc không vuông", [d === 90 ? "Góc không vuông" : "Góc vuông"], "Đặt ê ke để kiểm tra.", gocHinh(d)); };
  const khoi43 = () => mot([chon("Khối lập phương có mấy đỉnh?", "8", ["6", "12"], "8 đỉnh, 12 cạnh, 6 mặt."), chon("Khối hộp chữ nhật có mấy cạnh?", "12", ["6", "8"], "12 cạnh."), chon("Khối lập phương có mấy mặt?", "6", ["8", "12"], "6 mặt."), chon("Quả bóng là khối gì?", "Khối cầu", ["Khối trụ", "Khối lập phương"], "Tròn đều.")]);
  const gapKhuc43 = () => { const a = r(18, 45), n = r(3, 4); return go(`Đường gấp khúc gồm ${n} đoạn bằng nhau, mỗi đoạn ${a} mm. Độ dài là … mm.`, a * n, `${a} × ${n}.`); };
  const doi43 = () => mot([(() => { const a = r(2, 30); return go(`${a} cm = … mm`, a * 10, "1 cm = 10 mm."); })(), go("1 kg = … g", 1000, "1 kg = 1 000 g."), go("1 l = … ml", 1000, "1 l = 1 000 ml."), go("1 m = … mm", 1000, "1 m = 1 000 mm.")]);
  const tinh43 = () => { const a = r(120, 540), b = r(100, 400), dv = mot(["mm", "ml", "g"]); return go(`${a} ${dv} + ${b} ${dv} = … ${dv}`, a + b, "Cộng số rồi ghi đơn vị."); };
  const uoc43 = () => { const [q, d, s] = mot([["Hộp bút dài khoảng:", "15 cm", ["15 mm", "15 dm"]], ["Bút bi nặng khoảng:", "8 g", ["80 g", "8 kg"]], ["Một bát nước khoảng:", "200 ml", ["2 l", "20 ml"]], ["Nước em nên uống ấm khoảng:", "25 °C", ["70 °C", "100 °C"]]]); return chon(q, d, s, "So với vật quen thuộc."); };
  const thung = () => { const a = r(3, 9), n = r(2, 4); return go(`Đường gấp khúc ${n} đoạn bằng nhau dài ${a * n} cm. Mỗi đoạn … cm.`, a, `${a * n} : ${n}.`); };
  const goi = () => { const g = r(6, 9) * 10 + 5; return go(`Một gói mì nặng ${g} g, hộp ngũ cốc 500 g. 5 gói mì và 1 hộp nặng … g.`, g * 5 + 500, `${g} × 5 + 500.`); };
  const canGao = () => go("Có quả cân 5 kg và 2 kg, cân đĩa. Đặt 5 kg một bên, 2 kg và gạo bên kia, cân thăng bằng. Gạo nặng … kg.", 3, "5 − 2 = 3.");
  const sonKhoi = () => mot([go("Khối hộp ghép 3 hàng dọc, 2 hàng ngang, 1 tầng. Cần … khối lập phương nhỏ.", 6, "3 × 2 = 6."), go("Khối hộp ghép từ 4 khối dài, 2 khối rộng, 2 tầng. Cần … khối nhỏ.", 16, "4 × 2 × 2 = 16.")]);
  bai(43, {
    mucTieu: ["Ôn góc, trung điểm, hình tròn, hình khối.", "Ôn mm, g, ml, °C.", "Giải toán đo lường."],
    truyen: ["Cô Ohmin làm kiến trúc sư cho ngôi trường mới trong rừng.", "Cần góc tường thật vuông, cột thật giữa, cân xi măng thật đúng.", "Sai một li là đi một dặm.", "Con kiểm tra công trình cùng cô nhé!"],
    hinh: "🏫📐🧱",
    hoi: ["Kiểm tra góc tường có vuông không bằng gì?", ["Ê ke.", "Com pa.", "Cân."]],
    manh: [["📐", "Hình phẳng", ["Góc vuông, trung điểm, đường kính gấp đôi bán kính."], vongTron()], ["📦", "Khối", ["8 đỉnh, 12 cạnh, 6 mặt."]], ["📏", "Đo lường", ["1 cm = 10 mm; 1 kg = 1 000 g; 1 l = 1 000 ml."]]],
    de: [tdiem, dkbk, vuong43, khoi43, doi43, uoc43],
    vua: [tinh43, gapKhuc43, tdiem, dkbk, tinh43, goi],
    kho: [thung, goi, canGao, sonKhoi, thung, goi],
    tt: [() => noi("Nối hai số đo bằng nhau.", [["1 cm", "10 mm"], ["1 kg", "1 000 g"], ["1 l", "1 000 ml"], ["1 dm", "10 cm"]], "Nhớ cách đổi."), () => nhom("Hình phẳng hay hình khối?", ["Hình phẳng", "Hình khối"], ["hình tròn", "hình vuông", "hình tam giác"], ["khối trụ", "khối cầu", "khối lập phương"], "Khối cầm được."), () => xep("Xếp từ NGẮN đến DÀI.", ["15 mm", "15 cm", "15 dm", "15 m"], "mm < cm < dm < m.")],
    ds: [["Đường kính gấp đôi bán kính.", true, "Đúng."], ["Hình chữ nhật có 3 góc vuông.", false, "4 góc vuông."], ["Trung điểm cách đều hai đầu đoạn thẳng.", true, "Đúng."], ["Khối lập phương có 8 mặt.", false, "6 mặt."], ["1 m = 1 000 mm", true, "Đúng."], ["1 kg = 10 g", false, "1 000 g."], ["200 ml + 300 ml = 500 ml", true, "Đúng."], ["Bút bi nặng khoảng 8 kg.", false, "Khoảng 8 g."], ["Nhiệt kế đo nhiệt độ.", true, "Đúng."], ["3 đoạn 35 mm dài 95 mm.", false, "105 mm."]],
    lat: [["1 cm", "10 mm"], ["1 kg", "1 000 g"], ["1 l", "1 000 ml"], ["bán kính 4 cm", "đường kính 8 cm"], ["khối lập phương", "6 mặt"], ["3 đoạn 35 mm", "105 mm"]],
    mo: ["Kể 3 đơn vị đo con đã học và mỗi đơn vị dùng để đo gì.", "Ví dụ: mm đo độ dài nhỏ, g đo khối lượng nhẹ, ml đo lượng chất lỏng ít."],
    doi: [() => go("Bàn học dài 1 m 20 cm, tức là … cm.", 120, "100 + 20."), () => go("Bánh xe đạp đường kính 40 cm, bán kính … cm.", 20, "40 : 2."), () => go("Con uống 3 cốc 200 ml, tất cả … ml.", 600, "200 × 3.")],
    boMe: ["Kiến trúc sư nhí", "Con xếp một ngôi nhà từ hộp giấy rồi giới thiệu hình và số đo.", ["Con chỉ được góc vuông.", "Con gọi đúng tên khối.", "Con đo và ghi đơn vị."]]
  });

  // ===== Bài 44: Ôn tập chung cuối học kì 1 =====
  const haiNgay = () => { const a = r(120, 340), b = r(30, 95); return go(`Ngày đầu trồng ${a} cây, ngày sau nhiều hơn ${b} cây. Cả hai ngày trồng … cây.`, a * 2 + b, `Ngày sau ${a + b}; cả hai ${a * 2 + b}.`); };
  const mam = () => { const c = r(3, 8), t = r(12, 15) * 10; return go(`Thùng có ${t} l nước mắm, lấy ra ${c} can, mỗi can 10 l. Còn … l.`, t - c * 10, `${t} − 10 × ${c}.`); };
  const cong44 = () => { const a = r(150, 560), b = r(120, 999 - a); return mot([go(`${a} + ${b} = …`, a + b, "Đặt tính thẳng cột."), go(`${a + b} − ${b} = …`, a, "Đặt tính thẳng cột.")]); };
  bai(44, {
    mucTieu: ["Tổng ôn số và phép tính học kì 1.", "Ôn hình học và đo lường.", "Sẵn sàng làm bài kiểm tra cuối kì."],
    truyen: ["Con đã đi cùng cô Ohmin suốt cả học kì rồi đấy.", "Hôm nay là chuyến leo núi cuối cùng: đỉnh Học Kì Một.", "Trên đường có đủ số, phép tính, hình và đo lường.", "Con đeo ba lô lên, mình chinh phục đỉnh núi nhé!"],
    hinh: "⛰️🚩🎒",
    hoi: ["Trước khi nộp bài kiểm tra, con nên làm gì?", ["Đọc lại đề và kiểm tra kết quả.", "Nộp thật nhanh.", "Bỏ câu khó."]],
    manh: [["🔢", "Số và phép tính", ["Cộng, trừ, nhân, chia đến 1 000."]], ["📐", "Hình và đo", ["Hình phẳng, khối, mm, g, ml, °C."]], ["📝", "Giải toán", ["Đọc kĩ, làm từng bước, thử lại."]]],
    de: [cong44, nhan3, chia3, btHai, doi43, tdiem],
    vua: [haiNgay, mam, goi, xeCho, khayTao, btNgoac],
    kho: [vuonCay, canChia, thuanTien, haiNgay, conVat, chuSoNhan],
    tt: [() => noi("Nối phép tính với kết quả.", [["132 × 4", 528], ["75 : 5", 15], ["216 + 148", 364], ["576 : 3", 192]], "Đặt tính cẩn thận."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["96 : 6", "68 : 4 + 10", "32 × 6 : 3", "113 × 6"], "16 < 27 < 64 < 678."), () => nhom("Phép tính đúng hay sai?", ["Đúng", "Sai"], ["209 × 4 = 836", "847 : 7 = 121", "160 × 5 = 800"], ["309 × 3 = 917", "645 : 5 = 139", "217 × 4 = 848"], "Tính lại từng phép.")],
    ds: [["132 × 4 = 528", true, "Đúng."], ["96 : 6 = 14", false, "96 : 6 = 16."], ["576 : 3 = 192", true, "Đúng."], ["32 × (6 − 3) = 189", false, "32 × 3 = 96."], ["32 × 6 : 3 = 64", true, "192 : 3."], ["216 + 148 − 144 = 200", false, "Được 220."], ["Trung điểm chia đoạn thẳng làm đôi.", true, "Đúng."], ["1 l = 100 ml", false, "1 000 ml."], ["Hình vuông có 4 góc vuông.", true, "Đúng."], ["75 : 5 = 25", false, "75 : 5 = 15."]],
    lat: [["132 × 4", "528"], ["75 : 5", "15"], ["160 × 5", "800"], ["847 : 7", "121"], ["1 kg", "1 000 g"], ["32 × (6 − 3)", "96"]],
    mo: ["Học kì này con tự hào nhất điều gì? Con muốn luyện thêm phần nào?", "Con kể một phần làm tốt và một phần sẽ luyện thêm, rồi cùng bố mẹ lên kế hoạch."],
    doi: [() => go("Con tiết kiệm mỗi tháng 45 nghìn đồng, 4 tháng được … nghìn.", 180, "45 × 4."), () => go("Đội trồng cây: 235 cây, ngày sau nhiều hơn 80. Cả hai ngày … cây.", 550, "235 + 315."), () => go("5 gói mì 75 g và 1 hộp 500 g nặng … g.", 875, "375 + 500.")],
    boMe: ["Lễ tổng kết ở nhà", "Con làm một đề 10 câu, bố mẹ chấm và khen.", ["Con làm đúng từ 8 câu.", "Con trình bày bài giải rõ ràng.", "Con nói được điều sẽ cố gắng ở học kì 2."]]
  });
})();
