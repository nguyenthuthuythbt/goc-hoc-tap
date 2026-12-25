// Toán 3 tập một, bài 2–8. Dạng bài theo SGK và Vở bài tập Toán 3 (Kết nối tri thức); số đổi mỗi lần làm.
(function () {
  const T = window.TOAN, { bai, r, lay, mot, tron, so, chon, go, chonSo, ss, noi, xep, nhom, doan, svg, net, chuSvg } = T;
  const hai = () => lay(["Lan", "Nam", "Mai", "Minh", "Hà", "Việt", "An", "Khoa"], 2);

  // ===== Bài 2: Ôn tập phép cộng, phép trừ trong phạm vi 1 000 =====
  const cong = () => { const a = r(125, 560), b = r(105, 999 - a); return go(`Đặt tính rồi tính: ${a} + ${b} = …`, a + b, `Cộng từ hàng đơn vị: ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}${(a % 10) + (b % 10) > 9 ? ", viết " + (((a % 10) + (b % 10)) % 10) + " nhớ 1" : ""}; rồi đến hàng chục, hàng trăm. Được ${a + b}.`); };
  const tru = () => { const a = r(320, 999), b = r(105, a - 55); return go(`Đặt tính rồi tính: ${a} − ${b} = …`, a - b, `Trừ từ hàng đơn vị, không trừ được thì mượn. Thử lại: ${a - b} + ${b} = ${a}.`); };
  const nham = () => mot([() => { const a = r(2, 8) * 10, b = r(1, 9 - a / 10) * 10; return go(`Tính nhẩm: ${a} + ${b} = …`, a + b, `${a / 10} chục + ${b / 10} chục = ${(a + b) / 10} chục.`); }, () => { const a = r(5, 9) * 100, b = r(1, 4) * 100; return go(`Tính nhẩm: ${a} − ${b} = …`, a - b, `${a / 100} trăm − ${b / 100} trăm = ${(a - b) / 100} trăm.`); }, () => { const a = r(1, 9) * 100; return go(`Tính nhẩm: 1 000 − ${a} = …`, 1000 - a, `10 trăm − ${a / 100} trăm = ${10 - a / 100} trăm.`); }])();
  const nhieuIt = () => { const a = r(120, 420), b = r(15, 99), hon = mot(["nhiều hơn", "ít hơn"]), kq = hon === "nhiều hơn" ? a + b : a - b; return go(`Buổi sáng cửa hàng bán ${a} l nước mắm, buổi chiều bán ${hon} buổi sáng ${b} l. Buổi chiều bán … l.`, kq, `“${hon}” nên ta ${hon === "nhiều hơn" ? "cộng" : "trừ"}: ${a} ${hon === "nhiều hơn" ? "+" : "−"} ${b} = ${kq}.`); };
  const caHai = () => { const a = r(120, 300), b = r(20, 90); return go(`Thùng một có ${a} l dầu, thùng hai nhiều hơn thùng một ${b} l. Cả hai thùng có … l dầu.`, a * 2 + b, `Bước 1: thùng hai ${a} + ${b} = ${a + b} l. Bước 2: cả hai ${a} + ${a + b} = ${a * 2 + b} l.`); };
  const canNang = () => { const a = r(55, 90), b = r(12, a - 20); return go(`Con lợn cân nặng ${a} kg, con chó cân nặng ${b} kg. Con chó nhẹ hơn con lợn … kg.`, a - b, `Nhẹ hơn bao nhiêu thì lấy số lớn trừ số bé: ${a} − ${b} = ${a - b}.`); };
  const chuoiCT = () => { const a = r(20, 60), b = r(25, 80), c = r(15, a + b - 5); return go(`${a} → cộng ${b} → trừ ${c}. Số ở ô cuối là …`, a + b - c, `${a} + ${b} = ${a + b}, rồi ${a + b} − ${c} = ${a + b - c}.`); };
  const lonNhat = () => { const t = r(200, 700), ds = lay([-41, -12, 17, 38, 56, -63], 3).map((d) => t + d), pt = ds.map((k) => { const x = r(101, k - 50); return [`${x} + ${k - x}`, k]; }), m = Math.max(...ds); return chon("Phép tính nào có kết quả LỚN NHẤT?", pt.find((p) => p[1] === m)[0], pt.filter((p) => p[1] !== m).map((p) => p[0]), pt.map((p) => `${p[0]} = ${p[1]}`).join("; ") + "."); };
  const soLonBe = () => { const d = r(1, 7); return mot([go(`Tổng của số lớn nhất có hai chữ số và ${d}00 là …`, 99 + d * 100, `Số lớn nhất có hai chữ số là 99; 99 + ${d}00 = ${99 + d * 100}.`), go(`Hiệu của số bé nhất có ba chữ số và ${d * 11} là …`, 100 - d * 11, `Số bé nhất có ba chữ số là 100; 100 − ${d * 11} = ${100 - d * 11}.`)]); };
  const thuanTien = () => { const a = r(11, 49), b = r(11, 39); return go(`Tính cách thuận tiện: ${a} + ${b} + ${100 - a} + ${100 - b} = …`, 200, `Ghép cặp tròn trăm: (${a} + ${100 - a}) + (${b} + ${100 - b}) = 100 + 100.`); };
  const oChu = () => { const a = r(2, 6), b = r(1, 8), c = r(2, 8), d = r(1, 9 - b); const x = a * 100 + b * 10 + c, y = 100 + d * 10 + r(0, 9 - c); return go(`Chữ số bị che: ${a}■${c} + ${y} = ${x + y}. Chữ số ■ là …`, b, `Lấy ${x + y} − ${y} = ${x}. Hàng chục của ${x} là ${b}.`); };
  bai(2, {
    mucTieu: ["Cộng, trừ (có nhớ) trong phạm vi 1 000.", "Tính nhẩm số tròn chục, tròn trăm.", "Giải bài toán nhiều hơn, ít hơn."],
    truyen: ["Chào con, cô Ohmin đây. Hôm nay cô mở một cửa hàng nhỏ trong khu rừng.", "Sáng sớm cô bán được 250 hộp mật ong. Buổi chiều lại nhập thêm 130 hộp nữa.", "Sổ sách rối quá, cô không biết trong kho còn bao nhiêu hộp.", "Con làm kế toán giúp cô nhé. Cộng, trừ thật cẩn thận vào!"],
    hinh: "🍯🏪🍯",
    hoi: ["Muốn biết có tất cả bao nhiêu hộp thì làm phép gì?", ["Phép cộng.", "Phép trừ.", "Đếm từng hộp."]],
    manh: [["➕", "Đặt tính cộng có nhớ", ["Viết thẳng cột: trăm dưới trăm, chục dưới chục, đơn vị dưới đơn vị.", "Cộng từ phải sang trái. Được 10 trở lên thì viết chữ số hàng đơn vị, nhớ 1 sang hàng bên trái.", "Ví dụ 275 + 18: 5 + 8 = 13 viết 3 nhớ 1; 7 + 1 = 8, thêm 1 là 9; hạ 2. Được 293."]], ["➖", "Đặt tính trừ có nhớ", ["Trừ từ phải sang trái.", "Không trừ được thì mượn 1 ở hàng bên trái.", "Ví dụ 482 − 247: 12 − 7 = 5 nhớ 1; 8 − 5 = 3; 4 − 2 = 2. Được 235."]], ["⚖️", "Nhiều hơn – ít hơn", ["“Nhiều hơn” thì cộng, “ít hơn” thì trừ.", "Hỏi “hơn, kém bao nhiêu” thì lấy số lớn trừ số bé."]]],
    de: [cong, tru, nham, cong, tru, () => { const a = r(120, 500), b = r(120, 400); return ss(`${a} + ${b}`, a + b, String(a + b + mot([-10, 10, 0])), a + b + mot([-10, 10, 0])); }],
    vua: [nhieuIt, caHai, canNang, chuoiCT, lonNhat, nhieuIt],
    kho: [thuanTien, oChu, soLonBe, caHai, oChu, () => { const t = r(300, 600), d = r(15, 90); return go(`Tổng hai số là ${t}. Giữ nguyên một số, thêm vào số kia ${d} đơn vị. Tổng mới là …`, t + d, `Một số hạng thêm ${d} thì tổng cũng thêm ${d}: ${t} + ${d} = ${t + d}.`); }],
    tt: [() => noi("Nối phép tính với kết quả.", [["60 + 20", 80], ["500 + 300", 800], ["900 + 100", 1000], ["800 − 500", 300]], "Số tròn chục, tròn trăm thì đếm theo chục, theo trăm."), () => { const k = r(3, 6) * 100; return nhom(`Thả phép tính vào đúng rổ.`, [`Bé hơn ${k}`, `Lớn hơn ${k}`], [`${k - 100} + 50`, `${k + 100} − 200`, `${k - 200} + 90`], [`${k} + 25`, `${k + 200} − 90`, `${k - 100} + 180`], `Tính từng phép rồi so với ${k}.`); }, () => { const a = r(120, 180); return xep("Xếp các kết quả từ BÉ đến LỚN.", [`${a} + 10`, `${a} + 45`, `${a + 100} − 20`, `${a + 200} − 40`], "Tính từng phép rồi mới xếp: " + [a + 10, a + 45, a + 80, a + 160].join(" < ") + "."); }],
    ds: [["47 + 53 = 100", true, "7 + 3 = 10 viết 0 nhớ 1; 4 + 5 + 1 = 10. Được 100."], ["100 − 35 = 75", false, "100 − 35 = 65. Nhớ trừ cả số mượn."], ["500 + 300 = 800", true, "5 trăm + 3 trăm = 8 trăm."], ["1 000 − 900 = 10", false, "10 trăm − 9 trăm = 1 trăm, tức là 100."], ["275 + 18 = 293", true, "5 + 8 = 13 nhớ 1, được 293."], ["482 − 247 = 245", false, "482 − 247 = 235, vì hàng chục còn phải trừ số nhớ."], ["80 − 60 = 20", true, "8 chục − 6 chục = 2 chục."], ["Muốn thử lại phép trừ, lấy hiệu cộng số trừ.", true, "Hiệu + số trừ = số bị trừ."], ["Số hạng đổi chỗ thì tổng thay đổi.", false, "Đổi chỗ các số hạng, tổng không đổi."], ["“Ít hơn 25” thì làm phép cộng.", false, "“Ít hơn” thì làm phép trừ."]],
    lat: [["60 + 20", "80"], ["500 − 300", "200"], ["47 + 53", "100"], ["100 − 35", "65"], ["900 + 100", "1 000"], ["275 + 18", "293"]],
    mo: ["Khi cộng 275 + 18, con “nhớ 1” nghĩa là gì?", "5 đơn vị + 8 đơn vị = 13 đơn vị, gồm 1 chục và 3 đơn vị. 1 chục đó được mang sang cộng ở hàng chục."],
    doi: [() => go("Mẹ có 500 nghìn đồng, mua cho con bộ sách 175 nghìn đồng. Mẹ còn … nghìn đồng.", 325, "500 − 175 = 325."), () => go("Con đọc 126 trang truyện, còn 74 trang nữa thì hết. Cuốn truyện có … trang.", 200, "126 + 74 = 200."), () => go("Con bò được 2 chặng: chặng đầu 45 bước, chặng sau nhiều hơn 18 bước. Cả hai chặng … bước.", 108, "Chặng sau 45 + 18 = 63; cả hai 45 + 63 = 108.")],
    boMe: ["Đi chợ cùng bố mẹ", "Con cộng giá hai món đồ và tính tiền thừa giúp bố mẹ.", ["Con cộng đúng tiền hai món.", "Con tính đúng tiền thừa.", "Con nói được vì sao làm phép trừ."]]
  });

  // ===== Bài 3: Tìm thành phần trong phép cộng, phép trừ =====
  const timSH = () => { const x = r(12, 400), b = r(14, 400), truoc = mot([true, false]); return go(truoc ? `… + ${b} = ${x + b}` : `${b} + … = ${x + b}`, x, `Số hạng = tổng − số hạng kia: ${x + b} − ${b} = ${x}.`); };
  const timSBT = () => { const x = r(60, 500), b = r(15, x - 20); return go(`… − ${b} = ${x - b}`, x, `Số bị trừ = hiệu + số trừ: ${x - b} + ${b} = ${x}.`); };
  const timST = () => { const x = r(60, 500), b = r(15, x - 20); return go(`${x} − … = ${x - b}`, b, `Số trừ = số bị trừ − hiệu: ${x} − ${x - b} = ${b}.`); };
  const tenTP = () => { const a = r(30, 80), b = r(10, 25), [ten, s] = mot([["số bị trừ", a], ["số trừ", b], ["hiệu", a - b]]); return chon(`Trong phép tính ${a} − ${b} = ${a - b}, số ${s} gọi là gì?`, ten, ["số bị trừ", "số trừ", "hiệu", "tổng"].filter((x) => x !== ten).slice(0, 3), `Số đứng trước dấu trừ là số bị trừ, số bị bớt đi là số trừ, kết quả là hiệu.`); };
  const biBot = () => { const con = r(12, 40), cho = r(10, 35), [x] = hai(); return go(`${x} có một số viên bi. Sau khi cho bạn ${cho} viên thì còn ${con} viên. Lúc đầu ${x} có … viên bi.`, con + cho, `Số bi lúc đầu là số bị trừ: ${con} + ${cho} = ${con + cho}.`); };
  const banTrung = () => { const t = r(60, 90), c = r(12, 30); return go(`Trong thùng có ${t} quả trứng. Mẹ bán đi một số quả thì còn ${c} quả. Mẹ đã bán … quả.`, t - c, `Số đã bán là số trừ: ${t} − ${c} = ${t - c}.`); };
  const namNu = () => { const t = r(8, 15) * 10, nu = r(35, t - 25); return go(`Đội đồng diễn có ${t} người, trong đó có ${nu} nữ. Đội đó có … nam.`, t - nu, `Nam = tất cả − nữ: ${t} − ${nu} = ${t - nu}.`); };
  const baSoHang = () => { const a = r(11, 40), b = r(11, 30), x = r(8, 30); return go(`${a} + ${b} + … = ${a + b + x}`, x, `${a} + ${b} = ${a + b}; ${a + b + x} − ${a + b} = ${x}.`); };
  const haiBuocX = () => { const x = r(20, 80), b = r(10, 40), c = r(10, 40); return go(`Một số cộng với ${b} rồi trừ đi ${c} thì được ${x + b - c > 0 ? x + b - c : x + b + c}. Số đó là …`, x + b - c > 0 ? x : x + 2 * c, x + b - c > 0 ? `Làm ngược lại: ${x + b - c} + ${c} = ${x + b}, rồi ${x + b} − ${b} = ${x}.` : `Làm ngược lại: cộng ${c} rồi trừ ${b}.`); };
  const chonPhep = () => { const a = r(30, 60), b = r(100, 150); return chon(`Muốn tìm … trong phép tính “… + ${a} = ${b}”, con làm thế nào?`, `${b} − ${a}`, [`${b} + ${a}`, `${a} − ${b}`], `Tìm số hạng thì lấy tổng trừ số hạng đã biết.`); };
  const haiHieu = () => { const h = r(200, 400), a = r(12, 60); return go(`Hiệu hai số là ${h}. Nếu thêm ${a} vào số bị trừ và giữ nguyên số trừ thì hiệu mới là …`, h + a, `Số bị trừ tăng ${a} thì hiệu cũng tăng ${a}: ${h} + ${a} = ${h + a}.`); };
  bai(3, {
    mucTieu: ["Gọi đúng tên số hạng, tổng, số bị trừ, số trừ, hiệu.", "Tìm được thành phần chưa biết trong phép cộng, phép trừ.", "Giải bài toán tìm số lúc đầu, số đã bớt."],
    truyen: ["Con ơi, đêm qua có chú sóc nghịch ngợm lấy mực bôi lên sổ của cô.", "Phép tính nào cũng bị che mất một số. Chỗ thì che số hạng, chỗ thì che số bị trừ.", "Muốn lấy lại con số bị giấu, mình phải làm thám tử, suy ngược từ kết quả.", "Con đội mũ thám tử lên, đi tìm cùng cô nào!"],
    hinh: "🕵️🐿️❓",
    hoi: ["… + 30 = 100. Con tìm số bị che bằng cách nào?", ["Lấy 100 trừ 30.", "Lấy 100 cộng 30.", "Đoán đại một số."]],
    manh: [["🧩", "Tìm số hạng", ["Số hạng + số hạng = tổng.", "Số hạng chưa biết = tổng − số hạng kia.", "Ví dụ … + 14 = 31: ta tính 31 − 14 = 17."]], ["🧲", "Tìm số bị trừ", ["Số bị trừ − số trừ = hiệu.", "Số bị trừ = hiệu + số trừ.", "Ví dụ … − 25 = 56: ta tính 56 + 25 = 81."]], ["🔎", "Tìm số trừ", ["Số trừ = số bị trừ − hiệu.", "Ví dụ 72 − … = 28: ta tính 72 − 28 = 44."]]],
    de: [timSH, timSBT, timST, tenTP, timSH, chonPhep],
    vua: [biBot, banTrung, namNu, baSoHang, timSBT, timST],
    kho: [haiBuocX, haiHieu, baSoHang, biBot, () => { const x = r(20, 60), a = r(130, 250); return go(`${a} − … = ${x} + ${x}`, a - 2 * x, `Vế phải bằng ${2 * x}. Số trừ = ${a} − ${2 * x} = ${a - 2 * x}.`); }, () => { const a = r(100, 300), b = r(20, 90); return go(`Tìm số biết: số đó trừ đi ${b} thì được số bé nhất có ba chữ số cộng ${a}.`, 100 + a + b, `Hiệu là 100 + ${a} = ${100 + a}; số cần tìm = ${100 + a} + ${b}.`); }],
    tt: [() => noi("Nối phép tính bị che với số còn thiếu.", [["… + 14 = 31", 17], ["45 + … = 80", 35], ["… − 25 = 56", 81], ["72 − … = 28", 44]], "Tìm số hạng thì trừ; tìm số bị trừ thì cộng; tìm số trừ thì lấy số bị trừ trừ hiệu."), () => nhom("Muốn tìm số bị che, làm phép cộng hay phép trừ?", ["Làm phép CỘNG", "Làm phép TRỪ"], ["… − 35 = 47", "… − 18 = 82", "… − 9 = 40"], ["… + 15 = 100", "45 − … = 10", "27 + … = 50"], "Chỉ khi tìm số bị trừ mới làm phép cộng."), () => xep("Xếp các số bị che từ BÉ đến LỚN.", ["… + 90 = 100", "… + 20 = 50", "… − 10 = 40", "100 − … = 30"], "Các số bị che là 10, 30, 50, 70.")],
    ds: [["Trong phép cộng, số hạng = tổng − số hạng kia.", true, "Đúng quy tắc tìm số hạng."], ["… − 35 = 47 thì số cần tìm là 12.", false, "Tìm số bị trừ phải cộng: 47 + 35 = 82."], ["45 + … = 80 thì số cần tìm là 35.", true, "80 − 45 = 35."], ["72 − … = 28 thì số cần tìm là 100.", false, "Số trừ = 72 − 28 = 44."], ["… + 15 = 100 thì số cần tìm là 85.", true, "100 − 15 = 85."], ["Muốn tìm số bị trừ, lấy hiệu cộng số trừ.", true, "Đúng quy tắc."], ["Muốn tìm số trừ, lấy hiệu cộng số bị trừ.", false, "Số trừ = số bị trừ − hiệu."], ["100 − … = 64 thì số cần tìm là 36.", true, "100 − 64 = 36."], ["… − 18 = 82 thì số cần tìm là 64.", false, "82 + 18 = 100."], ["12 + 28 + … = 60 thì số cần tìm là 20.", true, "12 + 28 = 40; 60 − 40 = 20."]],
    lat: [["… + 14 = 31", "17"], ["… − 25 = 56", "81"], ["72 − … = 28", "44"], ["45 + … = 80", "35"], ["100 − … = 64", "36"], ["… + 15 = 100", "85"]],
    mo: ["Vì sao tìm số bị trừ lại làm phép CỘNG?", "Vì số bị trừ là số lúc đầu, gồm phần đã bớt (số trừ) và phần còn lại (hiệu). Gộp hai phần lại thì được số lúc đầu."],
    doi: [() => go("Con có 50 nghìn đồng, mua vở xong còn 18 nghìn đồng. Con mua vở hết … nghìn đồng.", 32, "Số đã tiêu = 50 − 18 = 32."), () => go("Đĩa có một số quả nho, con ăn 9 quả thì còn 16 quả. Lúc đầu đĩa có … quả.", 25, "16 + 9 = 25."), () => go("Nhà có 4 người ăn cơm, thêm mấy khách thì thành 9 người. Có … khách.", 5, "9 − 4 = 5.")],
    boMe: ["Trò “giấu kẹo”", "Bố mẹ đặt một nắm kẹo, lén giấu đi vài cái. Con tìm số kẹo bị giấu.", ["Con nói đúng số kẹo bị giấu.", "Con nói được phép tính đã làm.", "Con đổi vai, tự ra đề cho bố mẹ."]]
  });

  // ===== Bài 4, 5, 6: các bảng nhân, chia (khung chung cho bảng) =====
  // bs: danh sách bảng (vd [2,5] hoặc [3])
  function cacDang(bs) {
    const B = () => mot(bs);
    const nhan = () => { const b = B(), a = r(2, 10); return chonSo(`${b} × ${a} = ?`, a * b, `${b} × ${a} = ${b} × ${a - 1} + ${b} = ${a * b}.`, [a * b + b, a * b - b]); };
    const chia = () => { const b = B(), q = r(1, 10); return go(`${b * q} : ${b} = …`, q, `Vì ${b} × ${q} = ${b * q} nên ${b * q} : ${b} = ${q}.`); };
    const dem = () => { const b = B(), k = r(1, 6); return go(`Đếm thêm ${b}: ${k * b}, ${(k + 1) * b}, ${(k + 2) * b}, …`, (k + 3) * b, `Mỗi số hơn số trước ${b}: ${(k + 2) * b} + ${b} = ${(k + 3) * b}.`); };
    const demBot = () => { const b = B(), k = r(7, 10); return go(`Đếm bớt ${b}: ${k * b}, ${(k - 1) * b}, ${(k - 2) * b}, …`, (k - 3) * b, `Mỗi số kém số trước ${b}.`); };
    const thua = () => { const b = B(), q = r(2, 10); return go(`${b} × … = ${b * q}`, q, `Thừa số cần tìm = ${b * q} : ${b} = ${q}.`); };
    const tich = () => { const b = B(), q = r(2, 9); return chon(`${Array(q).fill(b).join(" + ")} viết thành phép nhân là:`, `${b} × ${q}`, [`${b} + ${q}`, `${b} × ${q + 1}`, `${b} × ${q - 1}`], `Số ${b} được lấy ${q} lần.`); };
    const soSanhT = () => { const b = B(), a = r(2, 9), c = r(2, 9); return ss(`${b} × ${a}`, b * a, `${b} × ${c}`, b * c); };
    const vat = [["lọ", "bông hoa"], ["hộp", "cái bánh"], ["túi", "quả cam"], ["rổ", "quả trứng"], ["đĩa", "cái kẹo"]];
    const loiNhan = () => { const b = B(), q = r(3, 10), [n, v] = mot(vat); return go(`Mỗi ${n} có ${b} ${v}. ${q} ${n} như vậy có … ${v}.`, b * q, `${b} được lấy ${q} lần: ${b} × ${q} = ${b * q}.`); };
    const loiChiaPhan = () => { const b = B(), q = r(3, 10), [n, v] = mot(vat); return go(`Chia đều ${b * q} ${v} vào ${b} ${n}. Mỗi ${n} có … ${v}.`, q, `Chia đều thành ${b} phần: ${b * q} : ${b} = ${q}.`); };
    const loiChiaNhom = () => { const b = B(), q = r(3, 10), [n, v] = mot(vat); return go(`Có ${b * q} ${v}, mỗi ${n} đựng ${b} ${v}. Cần … ${n}.`, q, `Số ${n} = ${b * q} : ${b} = ${q}.`); };
    const chuoi = () => { const b = B(), q = r(2, 5), k = r(2, 4); return go(`${b * q * k} → chia cho ${b} → rồi nhân ${b}. Kết quả là …`, b * q * k, `${b * q * k} : ${b} = ${q * k}, rồi ${q * k} × ${b} = ${b * q * k}. Chia rồi nhân cùng một số thì về số cũ.`); };
    const nhanCong = () => { const b = B(), q = r(3, 9), c = r(5, 40); return go(`${b} × ${q} + ${c} = …`, b * q + c, `Nhân trước: ${b} × ${q} = ${b * q}; rồi cộng ${c}.`); };
    const chiaTru = () => { const b = B(), q = r(5, 10), c = r(1, 4); return go(`${b * q} : ${b} − ${c} = …`, q - c, `Chia trước: ${b * q} : ${b} = ${q}; rồi trừ ${c}.`); };
    const conDu = () => { const b = B(), q = r(3, 8), them = r(2, 9); return go(`Có ${q} túi, mỗi túi ${b} viên bi, để riêng ${them} viên. Có tất cả … viên bi.`, b * q + them, `Bước 1: ${b} × ${q} = ${b * q}. Bước 2: ${b * q} + ${them} = ${b * q + them}.`); };
    const tichTang = () => { const b = B(), q = r(3, 8); return go(`Trong tích ${b} × ${q}, tăng ${q} thêm 1 thì tích tăng thêm … đơn vị.`, b, `Lấy thêm một lần số ${b} nữa, nên tích tăng ${b}.`); };
    const daySo = () => { const b = B(), q = r(4, 9); return go(`Số bị chia là số liền sau của ${b * q - 1}, số chia là ${b}. Thương là …`, q, `Số liền sau của ${b * q - 1} là ${b * q}; ${b * q} : ${b} = ${q}.`); };
    const noiBang = () => { const b = B(), ds = lay([2, 3, 4, 5, 6, 7, 8, 9], 4); return noi("Nối phép tính với kết quả.", ds.map((a) => [`${b} × ${a}`, b * a]), `Đọc thuộc bảng ${b}.`); };
    const xepBang = () => { const b = B(), ds = lay([2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y); return xep("Xếp các phép tính có kết quả từ BÉ đến LỚN.", ds.map((a) => `${b} × ${a}`), `Cùng nhân ${b}, số lần càng nhiều thì kết quả càng lớn.`); };
    const nhomBang = () => { const b = bs[0], c = bs.length > 1 ? bs[1] : null; const trong = lay([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3).map((q) => q * b); if (c) return nhom("Thả số vào đúng bảng chia.", [`Chỉ chia hết cho ${b}`, `Chia hết cho ${c}`], lay([2, 4, 6, 8, 12, 14, 16, 18], 3), lay([5, 15, 25, 35, 45], 3), `Số chia hết cho ${c} có tận cùng là 0 hoặc 5.`); const ngoai = tron(Array.from({ length: 10 * b }, (_, i) => i + 1).filter((x) => x % b)).slice(0, 3); return nhom("Thả số vào đúng rổ.", [`Có trong bảng nhân ${b}`, "Không có"], trong, ngoai, `Số trong bảng nhân ${b}: ${Array.from({ length: 10 }, (_, i) => b * (i + 1)).join(", ")}.`); };
    return { de: [nhan, chia, dem, demBot, tich, thua, soSanhT], vua: [loiNhan, loiChiaPhan, loiChiaNhom, thua, nhanCong, chiaTru, chuoi], kho: [conDu, tichTang, daySo, nhanCong, chiaTru, conDu], tt: [noiBang, xepBang, nhomBang] };
  }
  window.TOAN.bang = cacDang;
  // mệnh đề đúng/sai và thẻ lật cho các bảng
  function dsBang(bs, them = []) {
    const out = [...them];
    for (const b of bs) out.push([`${b} × 7 = ${b * 7}`, true, `${b} × 7 = ${b * 6} + ${b} = ${b * 7}.`], [`${b} × 4 = ${b * 4 + 2}`, false, `${b} × 4 = ${b * 4}.`], [`${b * 8} : ${b} = 8`, true, `Vì ${b} × 8 = ${b * 8}.`], [`${b * 9} : ${b} = 8`, false, `${b} × 9 = ${b * 9} nên thương là 9.`], [`${b} × 6 = ${b} × 5 + ${b}`, true, `Thêm một lần ${b}.`], [`${b} × 3 > ${b} × 4`, false, `Số lần ít hơn thì tích bé hơn.`]);
    return out;
  }
  window.TOAN.dsBang = dsBang;

  bai(4, {
    mucTieu: ["Thuộc bảng nhân 2, 5 và bảng chia 2, 5.", "Hiểu phép nhân là lấy một số nhiều lần.", "Dùng bảng 2, 5 giải toán."],
    truyen: ["Trời sáng rồi, cô Ohmin ra vườn hái hoa tặng các bạn trong rừng.", "Mỗi lọ cô cắm 2 bông, rồi đến lượt 5 bông một lọ.", "Đếm từng bông thì lâu quá, các bạn đang đợi ngoài cửa rồi.", "Con đọc bảng nhân 2, bảng nhân 5 thật nhanh giúp cô cắm hoa nhé!"],
    hinh: "💐🦉💐",
    hoi: ["6 lọ, mỗi lọ 5 bông. Làm sao biết nhanh có bao nhiêu bông?", ["5 × 6.", "5 + 6.", "Đếm từng bông."]],
    manh: [["✌️", "Bảng nhân 2", ["2 × 1 = 2, 2 × 2 = 4, 2 × 3 = 6, 2 × 4 = 8, 2 × 5 = 10.", "2 × 6 = 12, 2 × 7 = 14, 2 × 8 = 16, 2 × 9 = 18, 2 × 10 = 20.", "Kết quả bảng 2 là các số chẵn."]], ["🖐️", "Bảng nhân 5", ["5, 10, 15, 20, 25, 30, 35, 40, 45, 50.", "Kết quả bảng 5 có chữ số tận cùng là 0 hoặc 5."]], ["➗", "Từ nhân suy ra chia", ["2 × 6 = 12 nên 12 : 2 = 6.", "5 × 8 = 40 nên 40 : 5 = 8."]]],
    ...cacDang([2, 5]),
    ds: dsBang([2, 5]),
    lat: [["2 × 6", "12"], ["2 × 9", "18"], ["5 × 3", "15"], ["5 × 7", "35"], ["40 : 5", "8"], ["14 : 2", "7"]],
    mo: ["2 × 5 và 5 × 2 có bằng nhau không? Vì sao?", "Bằng nhau, đều bằng 10. 2 bông lấy 5 lần cũng nhiều bằng 5 bông lấy 2 lần."],
    doi: [() => go("Một bàn tay có 5 ngón. 8 bàn tay có … ngón.", 40, "5 × 8 = 40."), () => go("Mỗi người có 2 chiếc giày. 7 người có … chiếc giày.", 14, "2 × 7 = 14."), () => go("Con có 45 nghìn đồng, chia thành các tờ 5 nghìn. Được … tờ.", 9, "45 : 5 = 9.")],
    boMe: ["Đố nhau bảng 2, bảng 5", "Bố mẹ hỏi nhanh, con đáp nhanh rồi đổi vai.", ["Con đọc thuộc bảng nhân 2.", "Con đọc thuộc bảng nhân 5.", "Con trả lời được 5 phép chia."]]
  });
  const bang1 = (n, b, truyen, hinh, hoi, doi) => bai(n, {
    mucTieu: [`Thuộc bảng nhân ${b}, bảng chia ${b}.`, "Biết thêm một lần thì tích tăng thêm đúng một thừa số.", `Dùng bảng ${b} để giải toán.`],
    truyen, hinh, hoi,
    manh: [["🔁", `Bảng nhân ${b}`, Array.from({ length: 10 }, (_, i) => `${b} × ${i + 1} = ${b * (i + 1)}`)], ["➗", `Bảng chia ${b}`, [`${b} × 4 = ${b * 4} nên ${b * 4} : ${b} = 4.`, `Số bị chia trong bảng chia ${b}: ${Array.from({ length: 10 }, (_, i) => b * (i + 1)).join(", ")}.`]], ["💡", "Mẹo nhớ", [`Muốn có kết quả tiếp theo, chỉ cần cộng thêm ${b}.`, `${b} × 7 = ${b} × 6 + ${b} = ${b * 6} + ${b} = ${b * 7}.`]]],
    ...cacDang([b]),
    ds: dsBang([b], [[`Trong bảng nhân ${b}, hai tích liền nhau hơn kém nhau ${b}.`, true, `Mỗi lần thêm một lần ${b}.`], [`0 × ${b} = ${b}`, false, "Số 0 nhân với số nào cũng bằng 0."], [`1 × ${b} = ${b}`, true, `${b} được lấy 1 lần.`], [`${b} : ${b} = 0`, false, `${b} : ${b} = 1.`]]),
    lat: [[`${b} × 3`, String(b * 3)], [`${b} × 6`, String(b * 6)], [`${b} × 8`, String(b * 8)], [`${b} × 9`, String(b * 9)], [`${b * 5} : ${b}`, "5"], [`${b * 7} : ${b}`, "7"]],
    mo: [`Con quên ${b} × 8 = ?. Con nghĩ ra bằng cách nào?`, `Lấy ${b} × 7 rồi cộng thêm ${b}; hoặc lấy ${b} × 4 rồi cộng với chính nó.`],
    doi,
    boMe: [`Đố nhau bảng ${b}`, `Con tìm đồ trong nhà xếp thành nhóm ${b} rồi đố bố mẹ.`, [`Con đọc thuộc bảng nhân ${b}.`, `Con đọc thuộc bảng chia ${b}.`, "Con đặt được một đề toán."]]
  });
  window.TOAN.bang1 = bang1;
  bang1(5, 3, ["Con ơi, bạn Rô-bốt đang làm đèn ông sao bằng que tre để tặng lớp.", "Mỗi khung hình tam giác cần đúng 3 nan tre.", "Bạn ấy muốn làm thật nhiều khung mà không biết phải chuẩn bị bao nhiêu nan.", "Con học bảng nhân 3 để giúp Rô-bốt đếm nan tre nhé!"], "🔺🤖🔺", ["Làm 8 khung tam giác thì cần bao nhiêu nan tre?", ["3 × 8 = 24 nan.", "8 + 3 = 11 nan.", "8 nan."]],
    [() => go("Mỗi khung tam giác cần 3 nan tre. 8 khung cần … nan.", 24, "3 × 8 = 24."), () => go("Lớp võ có 30 bạn, chia thành các nhóm 3 bạn. Được … nhóm.", 10, "30 : 3 = 10."), () => go("Xe ba bánh có 3 bánh. 6 xe như vậy có … bánh.", 18, "3 × 6 = 18.")]);
  bang1(6, 4, ["Hôm nay nhà cô Ohmin có tiệc, cô phải kê ghế cho khách.", "Mỗi bàn ăn xếp đúng 4 chiếc ghế.", "Khách đến mỗi lúc một đông, cô đếm mãi mà cứ nhầm.", "Con dùng bảng nhân 4 để xếp đủ ghế giúp cô nhé!"], "🪑🍲🪑", ["10 bàn như vậy xếp bao nhiêu cái ghế?", ["4 × 10 = 40 cái.", "4 + 10 = 14 cái.", "10 cái."]],
    [() => go("Mỗi con thỏ có 4 chân. 6 con thỏ có … chân.", 24, "4 × 6 = 24."), () => go("Bãi xe có các ô tô con, đếm được 16 bánh xe. Có … ô tô.", 4, "16 : 4 = 4."), () => go("Mỗi bàn ăn xếp 4 cái ghế. 10 bàn xếp … cái ghế.", 40, "4 × 10 = 40.")]);

  // ===== Bài 7: Ôn tập hình học và đo lường =====
  const gapKhuc = () => { const a = r(12, 40), b = r(10, 30), c = r(15, 45); return go(`Đường gấp khúc gồm ba đoạn ${a} cm, ${b} cm, ${c} cm. Độ dài đường gấp khúc là … cm.`, a + b + c, `Cộng độ dài các đoạn: ${a} + ${b} + ${c} = ${a + b + c}.`, svg(300, 100, net(20, 80, 100, 25) + net(100, 25, 180, 75) + net(180, 75, 280, 30) + chuSvg(40, 40, a + " cm", 16) + chuSvg(150, 35, b + " cm", 16) + chuSvg(250, 75, c + " cm", 16), "Đường gấp khúc")); };
  const khoiDang = () => { const [vat, k] = mot([["Hộp sữa bò (lon tròn)", "Khối trụ"], ["Quả bóng", "Khối cầu"], ["Con xúc xắc", "Khối lập phương"], ["Cái tủ đứng", "Khối hộp chữ nhật"], ["Cái trống", "Khối trụ"], ["Hộp phấn dài", "Khối hộp chữ nhật"]]); return chon(`${vat} có dạng khối gì?`, k, ["Khối trụ", "Khối cầu", "Khối lập phương", "Khối hộp chữ nhật"].filter((x) => x !== k), "Nhìn các mặt: khối cầu tròn đều; khối trụ có hai mặt tròn; lập phương có 6 mặt vuông; hộp chữ nhật có các mặt chữ nhật."); };
  const dongHo = () => { const g = r(1, 11), p = mot([0, 15, 30, 45]); const X = (ang, l) => [100 + l * Math.sin(ang), 100 - l * Math.cos(ang)]; const [hx, hy] = X(((g + p / 60) * Math.PI) / 6, 45), [px, py] = X((p * Math.PI) / 30, 68); let s = '<circle cx="100" cy="100" r="90" fill="#fff" stroke="#2f80ed" stroke-width="7"/>'; for (let i = 1; i <= 12; i++) { const [x, y] = X((i * Math.PI) / 6, 76); s += chuSvg(x, y + 6, i, 16); } s += net(100, 100, hx, hy) + net(100, 100, px, py); const t = (a, b) => (b ? `${a} giờ ${b} phút` : `${a} giờ`); return chon("Đồng hồ chỉ mấy giờ?", t(g, p), [t((g % 12) + 1, p), t(g, (p + 15) % 60), t((g % 12) + 1, (p + 30) % 60)], "Kim ngắn chỉ giờ, kim dài chỉ phút; mỗi số kim dài đi qua là 5 phút.", svg(200, 200, s, "Đồng hồ kim")); };
  const lich = () => { const thu = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"], i = r(0, 6), d = r(3, 15), them = r(2, 6); return chon(`Ngày ${d} là ${thu[i]}. Vậy ngày ${d + them} cùng tháng là:`, thu[(i + them) % 7], [thu[(i + them + 1) % 7], thu[(i + them + 6) % 7], thu[(i + them + 2) % 7]], `Đếm tiếp ${them} ngày kể từ ${thu[i]}.`); };
  const canDo = () => { const a = r(3, 9), b = r(1, a - 1); return mot([go(`Quả dưa hấu nặng ${a} kg, quả sầu riêng nặng ${b} kg. Sầu riêng nhẹ hơn dưa hấu … kg.`, a - b, `${a} − ${b} = ${a - b}.`), go(`Can bé đựng ${a} l, can to đựng ${a + b} l nước mắm. Cả hai can đựng … l.`, a * 2 + b, `${a} + ${a + b} = ${a * 2 + b}.`)]); };
  const gao = () => { const t = r(3, 8), k = mot([2, 3, 4, 5]); return go(`Cô Bình mua ${t * k} kg gạo, mỗi tuần ăn hết ${k} kg. Sau … tuần thì hết gạo.`, t, `${t * k} : ${k} = ${t}.`); };
  const hinhVe = () => mot([chon("Hình tam giác có mấy cạnh?", 3, [4, 5, 2], "Tam giác có 3 cạnh, 3 đỉnh."), chon("Hình tứ giác có mấy đỉnh?", 4, [3, 5, 6], "Tứ giác có 4 đỉnh, 4 cạnh."), chon("Ba điểm thẳng hàng là ba điểm:", "cùng nằm trên một đường thẳng", ["tạo thành một tam giác", "cách đều nhau"], "Đặt thước đi qua được cả ba điểm thì chúng thẳng hàng."), chon("Đường gấp khúc ABCD có mấy đoạn thẳng?", 3, [4, 2, 5], "Đó là AB, BC, CD.")]);
  const vuongKin = () => { const c = r(4, 12); return go(`Đường gấp khúc ABCDE gồm 4 đoạn, mỗi đoạn ${c} cm. Độ dài là … cm.`, c * 4, `${c} × 4 = ${c * 4}.`); };
  const can2va5 = () => mot([go("Có can 5 l và can 2 l. Đong đầy can 5 l, rót sang đầy hai lần can 2 l. Trong can 5 l còn … l.", 1, "5 − 2 − 2 = 1."), go("Muốn lấy 3 l nước bằng can 5 l và can 2 l: đong đầy can 5 l rồi rót đầy can 2 l. Trong can 5 l còn … l.", 3, "5 − 2 = 3.")]);
  bai(7, {
    mucTieu: ["Nhận biết điểm, đoạn thẳng, đường gấp khúc, hình và khối đã học.", "Tính độ dài đường gấp khúc.", "Xem đồng hồ, xem lịch, giải toán về kg, l."],
    truyen: ["Một chú kiến nhỏ đến gõ cửa nhà cô Ohmin, mặt buồn thiu.", "Kiến phải bò theo con đường gấp khúc để đến miếng bánh sinh nhật.", "Kiến không biết đường dài bao nhiêu, có kịp đến trước giờ cắt bánh không.", "Con đo đường và xem đồng hồ giúp bạn kiến nhé!"],
    hinh: "🐜〰️🎂",
    hoi: ["Muốn biết con đường gấp khúc dài bao nhiêu, con làm gì?", ["Cộng độ dài các đoạn.", "Chỉ đo đoạn dài nhất.", "Đếm số đoạn."]],
    manh: [["📏", "Đường gấp khúc", ["Đường gấp khúc gồm các đoạn thẳng nối tiếp nhau.", "Độ dài = tổng độ dài các đoạn."]], ["🧊", "Hình và khối", ["Tam giác 3 cạnh, tứ giác 4 cạnh.", "Khối trụ, khối cầu, khối lập phương, khối hộp chữ nhật."]], ["🕒", "Đồng hồ và lịch", ["Kim ngắn chỉ giờ, kim dài chỉ phút.", "Một tuần lễ có 7 ngày."]]],
    de: [gapKhuc, khoiDang, dongHo, hinhVe, dongHo, khoiDang],
    vua: [gapKhuc, lich, canDo, gao, dongHo, vuongKin],
    kho: [can2va5, lich, gao, () => { const a = r(120, 260), b = r(100, 150), c = r(150, 250); return go(`Kiến bò theo đường gấp khúc ${a} cm, ${b} cm, ${c} cm. Đã bò ${a + b} cm thì còn phải bò … cm.`, c, `Cả đường ${a + b + c} cm; ${a + b + c} − ${a + b} = ${c}.`); }, () => { const c = r(3, 9); return go(`Đường gấp khúc có 3 đoạn bằng nhau, dài tất cả ${c * 3} cm. Mỗi đoạn dài … cm.`, c, `${c * 3} : 3 = ${c}.`); }, gapKhuc],
    tt: [() => noi("Nối đồ vật với dạng khối.", [["quả bóng", "khối cầu"], ["lon sữa", "khối trụ"], ["con xúc xắc", "khối lập phương"], ["cái tủ", "khối hộp chữ nhật"]], "Nhìn hình dạng các mặt của đồ vật."), () => nhom("Vật nào đo bằng ki-lô-gam, vật nào đo bằng lít?", ["Cân: kg", "Đong: l"], ["bao gạo", "quả dưa hấu", "con lợn"], ["nước mắm", "sữa tươi", "dầu ăn"], "Chất lỏng đong bằng lít; vật rắn cân bằng ki-lô-gam."), () => xep("Xếp các giờ trong một ngày từ SỚM đến MUỘN.", ["6 giờ sáng", "11 giờ trưa", "3 giờ chiều", "8 giờ tối"], "Sáng rồi đến trưa, chiều, tối.")],
    ds: [["Đường gấp khúc ABC gồm hai đoạn thẳng AB và BC.", true, "Đúng, hai đoạn nối tiếp nhau."], ["Hình tam giác có 4 cạnh.", false, "Tam giác có 3 cạnh."], ["Quả bóng có dạng khối cầu.", true, "Quả bóng tròn đều."], ["Lon sữa có dạng khối lập phương.", false, "Lon sữa là khối trụ."], ["3 giờ chiều còn gọi là 15 giờ.", true, "12 + 3 = 15."], ["9 giờ tối là 19 giờ.", false, "12 + 9 = 21 giờ."], ["Một tuần lễ có 7 ngày.", true, "Từ Thứ Hai đến Chủ nhật."], ["Kim dài chỉ số 6 là 6 phút.", false, "Kim dài chỉ số 6 là 30 phút."], ["Đường gấp khúc hai đoạn 3 cm và 5 cm dài 8 cm.", true, "3 + 5 = 8."], ["Một giờ có 100 phút.", false, "Một giờ có 60 phút."]],
    lat: [["quả bóng", "khối cầu"], ["lon sữa", "khối trụ"], ["xúc xắc", "lập phương"], ["15 giờ", "3 giờ chiều"], ["20 giờ", "8 giờ tối"], ["3 đoạn 4 cm", "12 cm"]],
    mo: ["Kể tên đồ vật trong phòng con có dạng khối hộp chữ nhật.", "Ví dụ: tủ, hộp bút, quyển sách dày, viên gạch, tủ lạnh."],
    doi: [() => go("Con đi ngủ lúc 9 giờ tối. Đó là … giờ.", 21, "12 + 9 = 21."), () => go("Con đi từ nhà đến hiệu sách 250 m rồi đến trường 400 m. Con đi … m.", 650, "250 + 400 = 650."), () => go("Hôm nay là Thứ Hai ngày 12. Thứ Hai tuần sau là ngày …", 19, "12 + 7 = 19.")],
    boMe: ["Săn khối trong nhà", "Con tìm trong nhà mỗi dạng khối một đồ vật rồi nói tên khối.", ["Con tìm được đủ 4 dạng khối.", "Con đọc đúng giờ trên đồng hồ ở nhà.", "Con xem được lịch: hôm nay thứ mấy."]]
  });

  // ===== Bài 8: Luyện tập chung (chủ đề 1) =====
  const k2 = cacDang([2, 3, 4, 5]);
  const tachSo = () => { const [t, c, d] = lay([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), n = t * 100 + c * 10 + d; return chon(`Số ${n} viết thành tổng là:`, [t * 100, c * 10, d].filter(Boolean).join(" + "), [[t * 100, d * 10, c].filter(Boolean).join(" + "), [c * 100, t * 10, d].filter(Boolean).join(" + "), `${t} + ${c} + ${d}`], `${n} gồm ${t} trăm, ${c} chục, ${d} đơn vị.`); };
  const nhanKhong = () => { const a = r(2, 9); return mot([go(`${a} × 0 = …`, 0, "Số nào nhân với 0 cũng bằng 0."), go(`${a} × 1 = …`, a, "Số nào nhân với 1 cũng bằng chính nó."), go(`${a} : 1 = …`, a, "Số nào chia cho 1 cũng bằng chính nó."), go(`0 : ${a} = …`, 0, "0 chia cho số nào khác 0 cũng bằng 0.")]); };
  const truong = () => { const a = r(300, 700), b = r(15, 95); return go(`Trường Nguyễn Trãi có ${a} học sinh. Trường Nguyễn Huệ có nhiều hơn ${b} học sinh. Trường Nguyễn Huệ có … học sinh.`, a + b, `${a} + ${b} = ${a + b}.`); };
  const thapSo = () => { const a = r(5, 9), b = r(5, 9), c = r(5, 9); return go(`Tháp số: mỗi ô trên bằng tổng hai ô dưới. Hàng đáy là ${a}, ${b}, ${c}. Ô trên đỉnh là …`, a + 2 * b + c, `Hàng giữa: ${a + b} và ${b + c}; đỉnh: ${a + b} + ${b + c} = ${a + 2 * b + c}.`); };
  const chiaHoa = () => { const q = r(5, 10); return go(`Mẹ mua ${3 * q} bông hoa, cắm đều vào 3 lọ. Mỗi lọ có … bông.`, q, `${3 * q} : 3 = ${q}.`); };
  const canNangNhat = () => { const ds = lay([["Gấu đen", 118], ["Báo hoa", 85], ["Linh dương", 520], ["Cá sấu", 246]], 4), m = ds.reduce((a, b) => (b[1] > a[1] ? b : a)); return chon(`Con vật nào nặng nhất: ${ds.map((x) => `${x[0]} ${x[1]} kg`).join(", ")}?`, m[0], ds.filter((x) => x !== m).map((x) => x[0]), "So hàng trăm trước: 520 lớn nhất."); };
  bai(8, {
    mucTieu: ["Ôn số, cộng, trừ trong phạm vi 1 000.", "Ôn bảng nhân, chia 2, 3, 4, 5; phép tính với 0 và 1.", "Giải bài toán một, hai bước."],
    truyen: ["Hôm nay khu rừng mở hội thi, cô Ohmin làm giám khảo.", "Có bốn trạm: số, cộng trừ, nhân chia và giải toán.", "Qua mỗi trạm con được một chiếc huy hiệu lá vàng.", "Ôn lại thật chắc rồi cùng cô về đích nào!"],
    hinh: "🏁🍂🏅",
    hoi: ["Số nào nhân với 1 thì được gì?", ["Chính số đó.", "Số 1.", "Số 0."]],
    manh: [["🔢", "Số và phép tính", ["457 = 400 + 50 + 7.", "Cộng trừ: đặt thẳng cột, tính từ phải sang trái."]], ["0️⃣", "Số 0 và số 1", ["Số nào nhân với 1 cũng bằng chính nó. Số nào chia cho 1 cũng bằng chính nó.", "0 nhân với số nào cũng bằng 0. 0 chia cho số khác 0 cũng bằng 0."]], ["📝", "Giải toán", ["Đọc đề, tìm điều đã cho và câu hỏi.", "Viết lời giải, phép tính, đáp số."]]],
    de: [tachSo, cong, tru, k2.de[0], k2.de[1], nhanKhong],
    vua: [truong, chiaHoa, timSH, timSBT, k2.vua[0], canNangNhat],
    kho: [thapSo, k2.kho[0], thapSo, k2.kho[3], chiaHoa, () => { const b = r(2, 5), q = r(3, 9); return go(`Một số nhân với ${b} rồi trừ đi ${b} được ${b * q - b}. Số đó là …`, q, `${b * q - b} + ${b} = ${b * q}; ${b * q} : ${b} = ${q}.`); }],
    tt: [() => noi("Nối hai phép tính có cùng kết quả.", [["4 × 3", "2 × 6"], ["30 : 5", "12 : 2"], ["15 : 3", "20 : 4"], ["0 : 2", "6 × 0"]], "Tính từng phép rồi ghép hai phép bằng nhau."), () => xep("Xếp các số từ BÉ đến LỚN.", [687, 768, 786, 867], "So hàng trăm, rồi hàng chục, rồi hàng đơn vị."), () => nhom("Kết quả bằng 0 hay khác 0?", ["Bằng 0", "Khác 0"], ["0 × 7", "0 : 9", "5 × 0"], ["5 × 1", "4 : 1", "0 + 3"], "Nhân với 0, hoặc 0 chia cho số khác 0, thì được 0.")],
    ds: [["0 × 8 = 0", true, "0 nhân với số nào cũng bằng 0."], ["5 × 1 = 1", false, "5 × 1 = 5."], ["7 : 1 = 7", true, "Chia cho 1 được chính nó."], ["0 : 5 = 5", false, "0 : 5 = 0."], ["285 = 200 + 80 + 5", true, "2 trăm, 8 chục, 5 đơn vị."], ["710 = 700 + 1", false, "710 = 700 + 10."], ["38 + 45 = 83", true, "8 + 5 = 13 nhớ 1."], ["175 − 92 = 93", false, "175 − 92 = 83."], ["3 × 4 = 4 × 3", true, "Đổi chỗ thừa số, tích không đổi."], ["1 × 4 = 1 + 1 + 1 + 1", true, "Số 1 được lấy 4 lần."]],
    lat: [["4 × 3", "12"], ["5 × 1", "5"], ["0 × 9", "0"], ["400 + 50 + 7", "457"], ["38 + 45", "83"], ["30 : 3", "10"]],
    mo: ["Vì sao 0 nhân với số nào cũng bằng 0?", "Ví dụ 0 × 3 = 0 + 0 + 0 = 0: lấy “không có gì” nhiều lần thì vẫn không có gì."],
    doi: [() => go("Tổ Hai có 9 bạn, mỗi bạn góp 4 quyển vở. Cả tổ góp … quyển.", 36, "4 × 9 = 36."), () => go("Con có 3 chục bông hoa, cắm đều 3 lọ. Mỗi lọ … bông.", 10, "30 : 3 = 10."), () => go("Con nặng 26 kg, bố nặng hơn con 42 kg. Bố nặng … kg.", 68, "26 + 42 = 68.")],
    boMe: ["Hội thi ở nhà", "Con làm giám khảo, ra cho bố mẹ 3 câu đố rồi chấm.", ["Con ra được câu đố đúng.", "Con biết đáp án và giải thích được.", "Con kể lại một điều con nhớ nhất của chủ đề 1."]]
  });
})();
