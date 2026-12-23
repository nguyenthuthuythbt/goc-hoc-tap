// Đề Toán ôn cuối học kì I, số 4 – 12 (lấy đề chẵn nếu đề có chẵn/lẻ). Đáp án tự giải; chỗ sửa so với đề giấy ghi "SỬA".
(function () {
  const { svg, net, chu, c, go, ds, mo, chia, toan } = window.DE_HELP;
  const e = (x, y, t, co = 30) => `<text x="${x}" y="${y}" font-size="${co}" text-anchor="middle">${t}</text>`;
  const luoi = (t, cot, hang, o = 42) => svg(cot * o, hang * o, Array.from({ length: cot * hang }, (_, i) => e((i % cot) * o + o / 2, Math.floor(i / cot) * o + o * 0.75, t)).join(""), `${cot * hang} hình ${t}`);
  const hop = (x, y, w, h, t, mau = "#fff") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${mau}" stroke="#233" stroke-width="2"/>` + chu(x + w / 2, y + h / 2 + 7, t);
  const can = (trai, phai, ten) => svg(340, 130, trai + phai + net("M20 80 H140 M200 80 H320 M80 80 V95 H260 V80 M170 95 V115 M140 118 H200"), ten);
  const tinh = (d, bt, a, donVi) => go(d, `Tính: ${bt} = …`, a, donVi && { donVi });
  const dat = (d, bt, a) => go(d, `Đặt tính rồi tính: ${bt} = …`, a);
  const datDu = (d, bt, t, du) => chia(d, `Đặt tính rồi tính: ${bt} = …`, t, du);
  const giai = (d, q, a, donVi, gt) => go(d, q, a, { donVi, gt });
  const nhom = (d, q, chonTu, muc, them) => ({ k: "nhom", d, q, chonTu, muc, ...them });
  const noi = (d, q, cap) => ({ k: "noi", d, q, cap });
  const gach = (d, q, tu, dung) => ({ k: "gach", d, q, tu, dung, nhac: "Bấm để chọn các đáp án." });
  const DAU = [">", "<", "="];

  const sao = svg(190, 140, Array.from({ length: 12 }, (_, i) => e(30 + (i % 4) * 45, 37 + Math.floor(i / 4) * 42, "⭐")).join("") + '<ellipse cx="30" cy="68" rx="26" ry="65" fill="none" stroke="#233" stroke-width="2"/>', "12 ngôi sao, khoanh tròn cột đầu 3 ngôi sao");
  const canMien = can(hop(45, 30, 70, 50, "650 g", "#f7b4b4"), hop(205, 40, 45, 40, "? g", "#ffe066") + hop(255, 50, 60, 30, "235 g", "#e3b3f2"), "Cân thăng bằng: bên trái 650 g, bên phải vương miện và 235 g");
  const hopSao = svg(230, 160, net("M20 50 H160 V140 H20 Z M20 50 L75 15 H215 L160 50 M215 15 V105 L160 140 M75 15 V105 H215 M75 105 L20 140") + e(140, 46, "☆", 22) + e(150, 68, "☆", 22) + e(172, 60, "☆", 22), "Hộp chữ nhật, một đỉnh dán 3 ngôi sao");
  const tron = svg(220, 220, '<circle cx="110" cy="110" r="85" fill="#fff" stroke="#233" stroke-width="3"/>' + net("M110 25 V195 M25 110 H195 M33 146 L146 33") + '<circle cx="110" cy="110" r="5" fill="#233"/>' +
    chu(110, 18, "B") + chu(110, 215, "A") + chu(12, 117, "C") + chu(209, 117, "D") + chu(158, 28, "G") + chu(20, 160, "E") + chu(124, 130, "O"), "Hình tròn tâm O, AB và CD đi qua O, đoạn EG không đi qua O");
  const canNho = can(hop(30, 45, 55, 35, "200 g") + e(115, 76, "🍇", 36), hop(205, 40, 55, 40, "500 g") + hop(262, 40, 55, 40, "500 g"), "Cân thăng bằng: 200 g và chùm nho, bên kia hai quả cân 500 g");
  const day = svg(340, 60, hop(5, 12, 45, 40, "5") + net("M50 32 H145 M135 25 L145 32 L135 39") + chu(98, 22, "gấp 6 lần") + hop(147, 12, 45, 40, "?") + net("M192 32 H290 M280 25 L290 32 L280 39") + chu(241, 22, "giảm 3 lần") + '<circle cx="312" cy="32" r="21" fill="none" stroke="#233" stroke-width="2"/>' + chu(312, 39, "?"), "5 gấp 6 lần rồi giảm 3 lần");
  const trai = svg(330, 100, Array.from({ length: 6 }, (_, i) => e(25 + i * 36, 40, "🍒")).join("") + Array.from({ length: 6 }, (_, i) => e(250 + (i % 3) * 32, 40 + Math.floor(i / 3) * 38, "🍎")).join("") + chu(115, 85, "Mỗi chùm: 2 quả"), "6 chùm cherry, mỗi chùm 2 quả; 6 quả táo");
  const tg6 = svg(150, 135, net("M50 8 L11 115 H134 Z M50 8 V115 M50 8 L89 115 M50 70 H99"), "Tam giác lớn chia bởi hai đoạn từ đỉnh và một đoạn ngang");
  const vuong7 = svg(210, 130, net("M15 10 L95 52 V120 H15 Z M95 52 H200 V120 H95"), "Một hình thang vuông ghép với một hình chữ nhật");
  const tg7 = svg(150, 135, net("M72 8 L11 122 H132 Z M49 51 L110 80 M33 82 L110 80 M33 82 L132 122"), "Tam giác chia bởi các đoạn thẳng");
  const hcn8 = svg(230, 150, net("M15 15 H215 V135 H15 Z M115 15 V135 M15 15 L115 135"), "Hình chữ nhật chia đôi, nửa trái có một đường chéo");
  const nhiet = svg(360, 170, [["Sa Pa", 14], ["TP HCM", 32], ["Đà Lạt", 19], ["Huế", 36]].map(([ten, t], i) => {
    const x = 30 + i * 90, y = (v) => 125 - v * 2;
    return `<rect x="${x}" y="15" width="14" height="120" rx="7" fill="#fff" stroke="#233"/><rect x="${x + 4}" y="${y(t)}" width="6" height="${135 - y(t)}" fill="#e5484d"/><circle cx="${x + 7}" cy="138" r="10" fill="#e5484d"/>` +
      [0, 10, 20, 30, 40, 50].map((v) => `<line x1="${x + 14}" y1="${y(v)}" x2="${x + 20}" y2="${y(v)}" stroke="#233"/>` + `<text x="${x + 24}" y="${y(v) + 4}" font-size="11">${v}</text>`).join("") + chu(x + 10, 166, ten);
  }).join(""), "Nhiệt kế ở bốn nơi: Sa Pa 14 độ, TP Hồ Chí Minh 32 độ, Đà Lạt 19 độ, Huế 36 độ");
  const hcn9 = svg(240, 165, net("M10 10 H230 V155 H10 Z M120 10 V155 M120 10 L10 155 M120 10 L230 155"), "Hình chữ nhật có đoạn giữa và hai đường chéo từ trung điểm cạnh trên");
  const canCam = can(chu(80, 60, "?"), [0, 1, 2, 3].map((i) => e(215 + i * 30, 74, "🍊", 28)).join(""), "Cân: bên trái dấu hỏi, bên phải 4 quả cam");
  const phepQua = svg(260, 130, e(30, 35, "🍊") + chu(140, 33, "× 3  =  960") + chu(35, 80, "550  −") + e(95, 82, "🍊") + chu(160, 80, ": 2  =") + e(220, 82, "🥭") + e(110, 122, "🥭") + chu(160, 120, "=  ?"), "Cam nhân 3 bằng 960; 550 trừ cam chia 2 bằng xoài");
  const khoi = svg(380, 120, '<g fill="#e8c28e" stroke="#7a5a30" stroke-width="2"><path d="M25 20 V95 A20 8 0 0 0 65 95 V20"/><ellipse cx="45" cy="20" rx="20" ry="8"/><path d="M115 45 H165 V95 H115 Z M115 45 L132 30 H182 L165 45 M165 45 L182 30 V80 L165 95 Z"/><path d="M215 20 L250 30 V95 L215 90 Z M215 20 L240 14 L250 30 Z"/><path d="M310 25 H330 V100 H310 Z M310 25 L322 15 H342 L330 25 M330 25 L342 15 V90 L330 100 Z"/></g>' + ["A", "B", "C", "D"].map((t, i) => chu(45 + i * 93, 117, t)).join(""), "Bốn khối gỗ: A hình trụ, B khối lập phương, C lăng trụ tam giác, D khối hộp chữ nhật");
  const cao = svg(360, 130, [["Nam", 115, "🧍‍♂️"], ["Hoa", 123, "🧍‍♀️"], ["Linh", 109, "🧍‍♀️"], ["Hùng", 130, "🧍‍♂️"]].map(([t, h, hinh], i) => chu(45 + i * 90, 18, t) + e(45 + i * 90, 95, hinh, (h - 90) * 1.6 + 12) + chu(45 + i * 90, 122, `${h} cm`)).join(""), "Chiều cao: Nam 115 cm, Hoa 123 cm, Linh 109 cm, Hùng 130 cm");
  const tg10 = svg(190, 155, net("M59 4 L5 145 H181 Z M32 76 L93 44 M32 76 L117 72 M5 145 L117 72 M70 145 L144 103 M122 145 L144 103"), "Tam giác chia bởi nhiều đoạn thẳng");
  const ngu = svg(280, 225, net("M138 5 L272 87 L221 220 H56 L5 87 Z M5 87 L221 220 M272 87 L56 220"), "Hình năm cạnh có hai đoạn thẳng cắt nhau");
  const haiO = svg(180, 75, net("M8 8 H172 V68 H8 Z M86 8 V68"), "Hình chữ nhật được chia thành hai hình chữ nhật");
  const thang = svg(240, 95, net("M6 85 L64 5 H174 L234 85 Z M64 5 V85 M174 5 V85 M64 45 H174"), "Hình thang có hình chữ nhật chia đôi ở giữa");

  const t4 = toan("t4", "Đề ôn số 4 (TH Bát Tràng)", [
    c(0.5, "Tích của 43 và 2 là:", "C", ["45", "41", "86"]),
    c(0.5, "45 giảm đi 9 lần thì được:", "B", ["4", "5", "6"]),
    c(0.5, "Hình dưới đây đã khoanh tròn vào một phần mấy số ngôi sao?", "C", ["1/2", "1/3", "1/4"], { hinh: sao }),
    c(0.5, "Hình tứ giác có:", "A", ["4 góc và 4 cạnh", "3 góc và 4 cạnh", "4 góc và 3 cạnh"]),
    go(0.5, "Chiếc vương miện nặng … g.", 415, { hinh: canMien, donVi: "g", gt: "650 − 235 = 415 (g)." }),
    go(0.5, "Năm nay con 8 tuổi. Tuổi bố gấp 5 lần tuổi con. 5 năm sau bố … tuổi.", 45, { donVi: "tuổi", gt: "8 × 5 = 40; 40 + 5 = 45." }),
    ds(0.25, "6 m 4 cm = 604 cm", true), ds(0.25, "Đường kính hình tròn là 12 cm thì bán kính là 24 cm", false), ds(0.5, "400 ml + 600 ml > 1 l", false)
  ], [
    dat(0.5, "428 + 357", 785), dat(0.5, "783 − 568", 215), dat(0.5, "224 × 3", 672), datDu(0.5, "87 : 4", 21, 3),
    tinh(0.5, "142 + 320 : 5", 206), tinh(0.5, "(76 + 56) × 2", 264),
    giai(2, "Buổi sáng cửa hàng bán 375 kg gạo, buổi chiều bán ít hơn buổi sáng 58 kg. Cả hai buổi bán được bao nhiêu ki-lô-gam gạo?", 692, "kg", "Chiều: 375 − 58 = 317. Cả hai: 375 + 317 = 692."),
    c(0.5, "Bác Hà dán một tờ giấy màu vừa khít vào mặt trước chiếc hộp gỗ dạng khối hộp chữ nhật. Tờ giấy có dạng hình gì?", "B", ["Hình tròn", "Hình chữ nhật", "Hình tam giác"], { hinh: hopSao }),
    go(0.5, "Ở mỗi đỉnh của hộp gỗ, bác Hà dán 3 ngôi sao. Bác đã dán tất cả … ngôi sao.", 24, { gt: "Có 8 đỉnh: 3 × 8 = 24." })
  ]);

  const t5 = toan("t5", "Đề ôn số 5", [
    c(0.5, "Số dư của phép chia 129 : 6 là:", "A", ["3", "4", "5", "6"]),
    c(0.5, "Nam bị sốt. Nhiệt độ cơ thể của Nam lúc này khoảng:", "D", ["35 °C", "36 °C", "37 °C", "38,5 °C"]),
    c(0.5, "Trong các phép chia với số chia là 5, số dư lớn nhất là:", "B", ["3", "4", "5", "6"]),
    c(0.5, "Trong hộp có 8 bi xanh và 136 bi đỏ. Số bi đỏ gấp mấy lần số bi xanh?", "C", ["16 lần", "18 lần", "17 lần", "21 lần"]),
    { ...gach(0.25, "Các đường kính của hình tròn là:", ["AB", "CD", "EG"], ["AB", "CD"]), hinh: tron },
    gach(0.25, "Các bán kính của hình tròn ở trên là:", ["OA", "OB", "OC", "OD", "OE", "OG"], ["OA", "OB", "OC", "OD"]),
    gach(0.25, "O là trung điểm của những đoạn thẳng nào?", ["AB", "CD", "EG"], ["AB", "CD"]),
    go(0.25, "Đường kính CD gấp … lần bán kính OD.", 2),
    go(0.5, "Chùm nho nặng … g.", 800, { hinh: canNho, donVi: "g", gt: "1000 − 200 = 800 (g)." }),
    nhom(0.5, "Điền số vào ô vuông và ô tròn.", ["2", "10", "15", "30", "90"], [["Ô vuông", 3], ["Ô tròn", 1]], { hinh: day })
  ], [
    tinh(0.5, "258 + 126 : 6", 279), tinh(0.5, "(39 + 371) : 5", 82),
    go(0.5, "Điền số: 628 : … = 4", 157), go(0.5, "Điền số: 6 × … = 146 + 28", 29),
    giai(2, "Người ta đóng 576 cái bánh vào các hộp, mỗi hộp 8 cái. Sau đó xếp các hộp vào thùng, mỗi thùng 6 hộp. Xếp được bao nhiêu thùng bánh?", 12, "thùng", "Hộp: 576 : 8 = 72. Thùng: 72 : 6 = 12."),
    go(1, "Tích của số bé nhất có ba chữ số khác nhau với 6 là …", 612, { gt: "Số đó là 102; 102 × 6 = 612." }),
    c(0.5, "145 − (145 … 0). Điền dấu nào để biểu thức có giá trị lớn nhất?", "C", ["+", "−", "×"]),
    go(0.5, "Giá trị lớn nhất đó là …", 145)
  ]);

  const t6 = toan("t6", "Đề ôn số 6", [
    c(0.5, "Số gồm 4 trăm, 2 đơn vị, 9 chục là:", "B", ["429", "492", "249", "294"]),
    c(0.5, "Giá trị của biểu thức 145 + 784 − 87 là:", "C", ["732", "742", "842", "832"]),
    ds(0.25, "Số 235 là số liền sau của 236", false), ds(0.25, "Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ", true),
    ds(0.25, "Hình vuông có 4 góc vuông và 5 cạnh bằng nhau", false), ds(0.25, "Các mặt của khối hộp chữ nhật đều là hình chữ nhật", true),
    c(0.25, "1/5 số con ong là:", "A", ["2 con ong", "3 con ong", "4 con ong", "5 con ong"], { hinh: luoi("🐝", 5, 2) }),
    c(0.25, "Số quả cherry gấp mấy lần số quả táo?", "D", ["3 lần", "4 lần", "6 lần", "2 lần"], { hinh: trai }),
    go(0.5, "Một tấm ván dày 5 mm. 6 tấm chồng lên nhau dày … cm.", 3, { donVi: "cm", gt: "5 × 6 = 30 mm = 3 cm." }),
    c(0.5, "Nhiệt độ nào phù hợp với ngày nắng nóng?", "D", ["0 °C", "2 °C", "100 °C", "36 °C"]),
    go(0.5, "Hình bên có … hình tam giác.", 9, { hinh: tg6 }), go(0.5, "Hình ở câu trên có … hình tứ giác.", 3)
  ], [
    dat(0.5, "157 + 650", 807), dat(0.5, "509 − 397", 112), dat(0.5, "35 × 5", 175), datDu(0.5, "86 : 6", 14, 2),
    go(0.25, "145 cm + … cm = 231 cm", 86), go(0.25, "… mm − 84 mm = 261 mm", 345), go(0.25, "144 l : … = 3 l", 48), go(0.25, "… g : 2 = 98 g", 196),
    giai(2, "Bác Dũng nuôi 120 con gà. Sau khi bán, số gà giảm đi 4 lần. Bác đã bán bao nhiêu con gà?", 90, "con", "Còn lại: 120 : 4 = 30. Đã bán: 120 − 30 = 90."),
    go(0.5, "Một số chia cho 5 được thương là số lớn nhất có hai chữ số khác nhau và dư 3. Số đó là …", 493, { gt: "Thương là 98: 98 × 5 + 3 = 493." })
  ]);

  const t7 = toan("t7", "Đề ôn số 7", [
    c(0.25, "Số 285 được đọc là:", "A", ["Hai trăm tám mươi lăm", "Hai tám năm", "Hai trăm tám năm", "Hai trăm tám chục năm đơn vị"]),
    c(0.25, "Dãy số xếp từ bé đến lớn là:", "C", ["324; 423; 342; 243; 234; 432", "234; 243; 324; 342; 432; 423", "234; 243; 324; 342; 423; 432", "432; 423; 324; 342; 423; 432"]),
    c(0.25, "18 kg gấp lên 5 lần được:", "D", ["60 kg", "70 kg", "80 kg", "90 kg"]),
    c(0.25, "Hình vẽ bên có mấy góc vuông?", "C", ["4", "5", "6", "7"], { hinh: vuong7 }),
    noi(1, "Nối phép tính với kết quả đúng.", [["56 : 7 × 6", "48"], ["122 × 4 − 153", "335"], ["639 : 3 + 192", "405"], ["213 + 428 : 4", "320"]]),
    go(0.5, "1/3 số trái dứa là … trái.", 6, { hinh: luoi("🍍", 6, 3) }), go(0.5, "1/6 số trái dứa ở trên là … trái.", 3),
    nhom(1, "Phép chia nào chia hết, phép chia nào có dư?", ["Phép chia hết", "Phép chia có dư"], [["15 : 3", 0], ["96 : 3", 0], ["53 : 5", 1], ["43 : 7", 1]])
  ], [
    dat(0.5, "134 + 456", 590), dat(0.5, "965 − 749", 216), dat(0.5, "215 × 3", 645), dat(0.5, "284 : 2", 142),
    nhom(1, "Điền dấu >, <, =", DAU, [["62 × 1 … 63 × 0", 0], ["640 : 8 … 15 × 6", 1], ["1 kg … 900 g + 10 g", 0], ["180 mm … 19 cm", 1]]),
    giai(2, "An có 9 nhãn vở. Bình có số nhãn vở gấp 5 lần An. Chi có số nhãn vở gấp 2 lần Bình. Chi có bao nhiêu nhãn vở?", 90, "nhãn vở", "Bình: 9 × 5 = 45. Chi: 45 × 2 = 90."),
    go(0.5, "Có 14 khách sang sông, mỗi chuyến thuyền chở nhiều nhất 4 khách. Cần ít nhất … chuyến.", 4, { gt: "14 : 4 = 3 (dư 2), cần thêm 1 chuyến." }),
    go(0.25, "Hình bên có … hình tam giác.", 7, { hinh: tg7 }), go(0.25, "Hình ở câu trên có … hình tứ giác.", 3)
  ]);

  const t8 = toan("t8", "Đề ôn số 8", [
    noi(0.75, "Nối số với cách đọc.", [["909", "Chín trăm linh chín"], ["990", "Chín trăm chín mươi"], ["911", "Chín trăm mười một"], ["901", "Chín trăm linh một"]]),
    go(0.25, "Hiệu của số lớn nhất và số bé nhất trong các số 909; 990; 911; 901 là …", 89),
    c(0.5, "Dãy số 8; 16; 24; 32; …; …; …; 64. Các số cần điền là:", "B", ["33; 34; 35", "40; 48; 56", "33; 49; 57", "40; 50; 60"]),
    c(0.5, "Trong phép chia có số chia là 7, số dư lớn nhất có thể là:", "A", ["6", "5", "1", "0"]),
    // SỬA: bỏ ý đếm góc không vuông (đếm cách nào cũng có lí)
    go(0.5, "Hình bên có … góc vuông.", 8, { hinh: hcn8 }), go(0.25, "Hình ở câu trên có … hình chữ nhật.", 3), go(0.25, "Hình ở câu trên có … hình tam giác.", 2),
    go(0.25, "Cần khoanh mấy ngôi sao để được 1/4 số ngôi sao?", 3, { hinh: luoi("⭐", 6, 2) }),
    go(0.25, "Cần khoanh mấy đám mây để được 1/5 số đám mây?", 2, { hinh: luoi("☁️", 5, 2) }),
    c(0.5, "110 mm + 59 mm … 1 dm 7 cm. Dấu thích hợp là:", "B", [">", "<", "=", "Không có dấu nào"]),
    c(0.5, "Một giờ có 60 phút. 5 giờ có số phút là:", "D", ["65", "650", "12", "300"]),
    noi(1, "Nối mỗi vật với số đo thích hợp.", [["🧒 Chiều cao bạn nhỏ", "130 cm"], ["🏠 Chiều cao ngôi nhà", "3 m"], ["🪑 Chiều cao cái bàn", "8 dm"], ["📕 Độ dày quyển vở", "5 mm"]]),
    c(0.5, "Mỗi bước chân của Mai dài 20 cm. Mai bước 6 bước thì đi được:", "D", ["100 cm", "120 m", "1 dm 20 cm", "1 m 2 dm"])
  ], [
    dat(0.5, "125 + 238", 363), dat(0.5, "424 − 81", 343), dat(0.5, "105 × 7", 735), dat(0.5, "963 : 3", 321),
    tinh(0.5, "12 + 73 × 4", 304), tinh(0.5, "606 : 6 × 8", 808),
    giai(1, "Khối Hai chuẩn bị được 213 quyển truyện. Khối Ba chuẩn bị gấp đôi khối Hai. Cả hai khối có bao nhiêu quyển truyện?", 639, "quyển", "Khối Ba: 213 × 2 = 426. Cả hai: 213 + 426 = 639.")
  ]);

  const t9 = toan("t9", "Đề ôn số 9", [
    c(0.5, "Số 478 đọc là:", "A", ["Bốn trăm bảy mươi tám", "Bốn trăm bảy tám", "Bốn trăm tám mươi bảy", "Bốn bảy tám"]),
    c(0.5, "Nơi lạnh nhất trong 4 địa điểm là:", "A", ["Sa Pa", "TP Hồ Chí Minh", "Đà Lạt", "Huế"], { hinh: nhiet }),
    c(0.5, "Đường gấp khúc ABCDE có AB = BC = 13 cm, CD = 15 cm, DE = 19 cm. Đường gấp khúc dài … dm.", "D", ["47", "60", "37", "6"]),
    // SỬA: bỏ ý đếm góc không vuông (đếm cách nào cũng có lí)
    c(0.5, "Hình bên có bao nhiêu góc vuông?", "D", ["5 góc", "6 góc", "7 góc", "8 góc"], { hinh: hcn9 }),
    c(0.5, "Mỗi quả cam nặng 200 g, mỗi quả táo nặng 100 g. Cần mấy quả táo để cân thăng bằng?", "C", ["10", "20", "8", "12"], { hinh: canCam }),
    // SỬA: "2nm" → "2 mm"
    nhom(1, "Điền dấu >, <, =", DAU, [["615 + 121 − 247 … 528", 1], ["573 + 505 : 5 … 630", 0], ["3 dm + 5 dm + 2 dm … 100 cm", 2], ["1 dm … 8 mm + 2 mm", 0]]),
    go(0.5, "Quả xoài có giá trị là …", 390, { hinh: phepQua, gt: "Cam = 320; 550 − 320 : 2 = 390." })
  ], [
    dat(0.5, "872 : 4", 218), dat(0.5, "621 + 319", 940), dat(0.5, "150 × 5", 750), dat(0.5, "704 − 593", 111),
    tinh(0.5, "(54 m + 36 m) × 7", 630, "m"), tinh(0.5, "280 kg − 80 kg : 4", 260, "kg"),
    giai(1.5, "Thư viện có 95 quyển truyện cổ tích và 55 quyển truyện tranh, chia hết cho các lớp, mỗi lớp 5 quyển. Có bao nhiêu lớp được chia truyện?", 30, "lớp", "(95 + 55) : 5 = 30."),
    giai(1.5, "Lớp 3A có 25 học sinh đi xem phim bằng taxi, mỗi xe chở tối đa 4 học sinh. Cần ít nhất bao nhiêu xe?", 7, "xe", "25 : 4 = 6 (dư 1), cần thêm 1 xe.")
  ]);

  const t10 = toan("t10", "Đề ôn số 10", [
    c(0.5, "Số 756 được đọc là:", "B", ["Bảy năm sáu", "Bảy trăm năm mươi sáu", "Bảy trăm năm sáu", "Bảy trăm năm chục sáu đơn vị"]),
    c(0.5, "Giá trị của chữ số 9 trong số 209 là:", "A", ["9", "90", "900", "19"]),
    c(0.5, "Đồ vật nào có dạng khối lập phương?", "B", ["A", "B", "C", "D"], { hinh: khoi }),
    c(0.5, "1/5 số bông hồng là:", "C", ["6 bông", "5 bông", "4 bông", "7 bông"], { hinh: luoi("🌹", 5, 4) }),
    c(0.5, "Buổi sáng bà Năm bán được 60 quả trứng, buổi chiều số trứng bán được giảm 5 lần. Buổi chiều bà bán được:", "D", ["16 quả", "14 quả", "55 quả", "12 quả"]),
    c(0.5, "5 dm 47 mm = … mm", "A", ["547", "970", "457", "870"]),
    nhom(0.25, "Bạn nào cao nhất, bạn nào thấp nhất?", ["Nam", "Hoa", "Linh", "Hùng"], [["Cao nhất", 3], ["Thấp nhất", 2]], { hinh: cao }),
    go(0.25, "Bạn Hoa cao hơn bạn Nam … cm.", 8),
    nhom(0.5, "Sắp xếp các bạn theo chiều cao từ thấp đến cao.", ["Nam", "Hoa", "Linh", "Hùng"], [["Thứ nhất (thấp nhất)", 2], ["Thứ hai", 0], ["Thứ ba", 1], ["Thứ tư", 3]])
  ], [
    dat(0.5, "98 + 640", 738), dat(0.5, "540 − 341", 199), dat(0.5, "158 × 3", 474), dat(0.5, "423 : 9", 47),
    go(0.5, "Hình bên có … hình tứ giác.", 7, { hinh: tg10 }), go(0.5, "Hình ở câu trên có … hình tam giác.", 10),
    tinh(0.5, "460 cm + 253 cm − 150 cm", 563, "cm"), tinh(0.5, "159 kg + 159 kg × 5", 954, "kg"),
    giai(1, "Năm nay mẹ 40 tuổi, mẹ hơn con 35 tuổi. Tuổi mẹ gấp mấy lần tuổi con?", 8, "lần", "Con: 40 − 35 = 5. 40 : 5 = 8."),
    tinh(0.5, "25 + 91 + 75 (cách thuận tiện)", 191), tinh(0.5, "2 × 7 × 5 (cách thuận tiện)", 70)
  ]);

  const t11 = toan("t11", "Đề ôn số 11", [
    c(0.5, "317 × 2 = ?", "B", ["624", "634", "324", "614"]), c(0.5, "396 : 9 = ?", "D", ["31", "24", "34", "44"]),
    c(0.5, "6 m 40 cm = … cm", "D", ["604", "64", "406", "640"]), c(0.5, "Hình vuông có cạnh 9 cm thì chu vi là:", "A", ["36 cm", "18 cm", "9 cm", "72 cm"]),
    c(0.5, "Một phép chia có số dư lớn nhất là 8. Số chia là:", "B", ["7", "9", "12", "18"]), c(0.5, "Giá trị của biểu thức 210 + 10 × 3 là:", "A", ["240", "660", "550", "313"])
  ], [
    dat(0.5, "152 + 378", 530), dat(0.5, "703 − 96", 607), dat(0.5, "187 × 6", 1122), datDu(0.5, "892 : 6", 148, 4),
    // SỬA: "có them" → "có thêm"
    giai(1, "Một chuyến tàu chở 100 hành khách. Bến thứ nhất có 25 người xuống, bến thứ hai có thêm 18 người xuống. Trên tàu còn bao nhiêu hành khách?", 57, "hành khách", "100 − 25 − 18 = 57."),
    go(0.5, "Điền số: … : 458 = 2", 916), go(0.5, "Điền số: 9 × … = 513", 57),
    giai(2, "Một thùng đựng 64 l nước, người ta lấy ra 1/8 số nước đó. Trong thùng còn lại bao nhiêu lít?", 56, "l", "Lấy ra 64 : 8 = 8. Còn 64 − 8 = 56."),
    go(0.5, "Hình bên có … hình tam giác.", 5, { hinh: ngu }), go(0.5, "Hình ở câu trên có … hình tứ giác.", 3)
  ]);

  const t12 = toan("t12", "Đề ôn số 12", [
    c(0.5, "Số 907 được đọc là:", "B", ["Chín bảy", "Chín trăm linh bảy", "Chín mươi bảy", "Bảy trăm linh chín"]),
    c(0.5, "Số 17 gấp lên 3 lần là:", "A", ["51", "37", "31", "317"]),
    // SỬA: đề giấy mất phương án A, thêm "29"
    c(0.5, "Giá trị của biểu thức 153 : 9 − 96 : 8 là:", "D", ["29", "655", "15", "5"]),
    c(0.5, "Số hình chữ nhật trong hình vẽ là:", "B", ["2", "3", "4", "5"], { hinh: haiO }),
    c(0.5, "8 kg = … g", "A", ["8000", "80", "800", "8"]),
    c(0.5, "Hình vuông có chu vi 24 cm thì cạnh là:", "B", ["12 cm", "6 cm", "3 cm", "1 cm"])
  ], [
    go(0.5, "6 dm 9 mm = … mm", 609), go(0.5, "3 kg 4 g = … g", 3004),
    tinh(0.5, "356 + 118", 474), tinh(0.5, "985 − 237", 748), tinh(0.5, "256 × 3", 768), tinh(0.5, "453 : 3", 151),
    go(1, "Tìm số: … : 101 = 8", 808), tinh(1, "1000 − 896 : 8", 888),
    giai(1, "Anh có 69 viên bi, số bi của em bằng 1/3 số bi của anh. Cả hai anh em có bao nhiêu viên bi?", 92, "viên", "Em: 69 : 3 = 23. Cả hai: 69 + 23 = 92."),
    go(0.5, "Hình bên có … hình tam giác.", 2, { hinh: thang }), go(0.5, "Hình ở câu trên có … hình tứ giác.", 6)
  ]);

  const i = window.DE_THI.findIndex((d) => d.mon !== "Toán");
  window.DE_THI.splice(i, 0, t4, t5, t6, t7, t8, t9, t10, t11, t12);
})();
