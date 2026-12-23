// Đề ôn cuối học kì I lớp 3. Đáp án tự giải; chỗ sửa so với đề giấy ghi ở chú thích "SỬA".
(function () {
  const svg = (w, h, ruot, ten) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${ten}">${ruot}</svg>`;
  const net = (d) => `<path d="${d}" fill="none" stroke="#233" stroke-width="3" stroke-linejoin="round"/>`;
  const chu = (x, y, t) => `<text x="${x}" y="${y}" font-size="20" font-weight="700" text-anchor="middle">${t}</text>`;

  const nhaMai = svg(180, 100, net("M20 30 H160 V88 H20 Z M20 30 L100 8 L160 30"), "Hình chữ nhật có mái hình tam giác");
  const tamGiac = svg(260, 165, `<path d="M94 25 L30 140 L234 140 Z" fill="#aee0ee"/>` + net("M30 25 H234 V140 H30 Z M94 25 L30 140 M94 25 L234 140") +
    chu(18, 24, "A") + chu(94, 18, "H") + chu(246, 24, "B") + chu(18, 158, "D") + chu(246, 158, "C"), "Hình chữ nhật ABCD, H nằm trên cạnh AB, nối H với D và C");
  // SỬA: đỉnh tam giác vẽ nhọn hẳn (đề gốc vẽ gần vuông nên đếm 8 hay 9 góc vuông đều có lí)
  const muiTen = svg(280, 110, net("M70 10 H260 V100 H70 Z M140 10 V100 M10 55 L70 10 M10 55 L70 100"), "Một tam giác nhọn ghép với hai hình chữ nhật");
  const dongHo = (() => {
    let s = '<circle cx="80" cy="80" r="74" fill="#fff" stroke="#2f6fe0" stroke-width="6"/>';
    for (let i = 1; i <= 12; i++) s += chu(80 + 58 * Math.sin(i * Math.PI / 6), 87 - 58 * Math.cos(i * Math.PI / 6), i);
    const kim = (goc, dai, rong) => `<line x1="80" y1="80" x2="${80 + dai * Math.sin(goc)}" y2="${80 - dai * Math.cos(goc)}" stroke="#233" stroke-width="${rong}" stroke-linecap="round"/>`;
    return svg(160, 160, s + kim(10.75 * Math.PI / 6, 34, 6) + kim(1.5 * Math.PI, 50, 3), "Đồng hồ: kim phút chỉ số 9, kim giờ gần số 11");
  })();
  const tuGiac = svg(220, 140, net("M40 40 L180 18 V115 H40 Z") + chu(24, 40, "A") + chu(196, 22, "B") + chu(196, 130, "C") + chu(24, 130, "D"), "Tứ giác ABCD: cạnh AB xiên, AD và BC thẳng đứng, DC nằm ngang");
  const caoThap = svg(420, 130, `<text x="50" y="112" font-size="100" text-anchor="middle">🧍</text><text x="130" y="112" font-size="55" text-anchor="middle">🧍‍♀️</text>` +
    `<rect x="200" y="40" width="200" height="16" fill="#e5484d"/><path d="M200 40 L180 48 L200 56Z" fill="#e0b080"/><rect x="200" y="85" width="80" height="16" fill="#2f80ed"/><path d="M200 85 L180 93 L200 101Z" fill="#e0b080"/>`, "Bạn nam và bạn nữ; hai chiếc bút chì");

  const c = (d, q, a, o, them) => ({ k: "chon", d, q, o, a: "ABCD".indexOf(a), ...them });
  const go = (d, q, a, them) => ({ k: "go", d, q, a: [].concat(a).map(String), ...them });
  const ds = (d, q, dung) => ({ k: "chon", d, q: "Đúng hay sai: " + q, o: ["Đúng", "Sai"], a: dung ? 0 : 1 });
  const mo = (d, q, goiY, them) => ({ k: "mo", d, q, goiY, ...them });
  const chia = (d, q, thuong, du) => go(d, q, [`${thuong} dư ${du}`, `${thuong} du ${du}`], { mau: "Ví dụ: 12 dư 3" });
  const tong = (p) => String(Math.round(p.reduce((n, x) => n + x.d, 0) * 100) / 100).replace(".", ",");
  const toan = (id, ten, p1, p2) => ({ id, mon: "Toán", ten, phut: 40, phan: [{ ten: `Phần I. Trắc nghiệm (${tong(p1)} điểm)`, cau: p1 }, { ten: `Phần II. Tự luận (${tong(p2)} điểm)`, cau: p2 }] });

  const t1 = toan("t1", "Đề ôn số 1", [
    c(0.5, "Phép chia 68 : 6 có số dư là:", "C", ["11", "66", "2", "3"]),
    c(0.5, "7 cm 8 mm = … mm. Số thích hợp là:", "B", ["708", "78", "780", "15"]),
    c(0.5, "Hình bên có mấy góc vuông?", "C", ["2", "3", "4", "5"], { hinh: nhaMai }),
    ds(0.25, "728 ml + 272 ml = 1 l", true), ds(0.25, "Giá trị của biểu thức 170 − 30 × 5 là 700", false),
    ds(0.25, "1/6 của 54 phút là 6 phút", false), ds(0.25, "Trong một hình tròn, bán kính gấp hai lần đường kính", false),
    // SỬA: đề gốc không có đáp án đúng (15, 21, 54, 72); đổi 21 thành 24
    c(0.5, "Đội đồng diễn có 18 học sinh nữ, số học sinh nữ gấp 3 lần số học sinh nam. Cả đội có:", "B", ["15 học sinh", "24 học sinh", "54 học sinh", "72 học sinh"], { gt: "Nam: 18 : 3 = 6. Cả đội: 18 + 6 = 24." }),
    c(0.5, "Trong vườn có 6 cây cam, số cây cam ít hơn số cây chanh là 24 cây. Số cây chanh gấp mấy lần số cây cam?", "C", ["3 lần", "4 lần", "5 lần", "6 lần"], { gt: "Chanh: 6 + 24 = 30. 30 : 6 = 5." }),
    // SỬA: thêm chữ "mỗi"
    c(0.5, "Ở gần mỗi đỉnh của một chiếc hộp dạng khối lập phương, bác thợ mộc tạo ra 3 bông hoa. Bác đã tạo ra tất cả bao nhiêu bông hoa?", "B", ["36 bông", "24 bông", "18 bông", "20 bông"], { gt: "Khối lập phương có 8 đỉnh: 3 × 8 = 24." })
  ], [
    go(0.5, "Đặt tính rồi tính: 362 + 409 = …", 771), go(0.5, "Đặt tính rồi tính: 784 − 415 = …", 369),
    go(0.5, "Đặt tính rồi tính: 196 × 4 = …", 784), chia(0.5, "Đặt tính rồi tính: 288 : 7 = …", 41, 1),
    go(0.5, "Điền số: … : 9 = 37", 333), go(0.5, "Điền số: 6 × … = 486 − 360", 21),
    go(2, "Hà mua 5 gói mì tôm và 1 gói đường. Mỗi gói mì nặng 85 g, gói đường nặng 200 g. Hà mua tất cả bao nhiêu gam?", 625, { donVi: "g", gt: "Mì: 85 × 5 = 425 (g). Tất cả: 425 + 200 = 625 (g)." }),
    mo(1, "Hãy chỉ cho Hùng cách lấy được 200 ml nước từ một xô nước, chỉ với một cốc 300 ml và một cốc 250 ml.", "Đong đầy cốc 250 ml, đổ sang cốc 300 ml (cốc to còn thiếu 50 ml). Đong đầy cốc 250 ml lần nữa, rót cho đầy cốc 300 ml (mất 50 ml). Trong cốc 250 ml còn đúng 200 ml.")
  ]);

  const t2 = toan("t2", "Đề ôn số 2", [
    c(0.4, "Chữ số 4 trong số 846 có giá trị là:", "B", ["4", "40", "400", "840"]),
    c(0.4, "Giá trị của biểu thức 216 + 30 : 6 là:", "B", ["41", "221", "31", "14"]),
    c(0.4, "Trong phép chia cho 9, số dư lớn nhất có thể là:", "B", ["10", "8", "7", "1"]),
    c(0.4, "Một đĩa cân đặt 3 quả cân 500 g, 200 g, 100 g; đĩa kia đặt 4 quả táo thì cân thăng bằng. Mỗi quả táo nặng:", "A", ["200 g", "400 g", "600 g", "800 g"]),
    c(0.4, "9 cm 8 mm = … mm", "A", ["98", "980", "908", "9080"]),
    c(0.4, "1/6 của 48 m là:", "B", ["10 m", "8 m", "15 m", "2 m"]),
    c(0.4, "Mẹ 36 tuổi, tuổi con bằng 1/4 tuổi mẹ. Con bao nhiêu tuổi?", "D", ["6 tuổi", "7 tuổi", "8 tuổi", "9 tuổi"]),
    c(0.4, "Đàn gà có 14 con, mỗi lồng nhốt 4 con. Cần ít nhất bao nhiêu cái lồng?", "B", ["3 cái", "4 cái", "5 cái", "6 cái"], { gt: "14 : 4 = 3 (dư 2), 2 con còn lại cần thêm 1 lồng." }),
    go(0.3, "Hình dưới đây có … hình tam giác.", 3, { hinh: tamGiac }), go(0.3, "Hình ở câu trên có … hình tứ giác.", 3), go(0.2, "Hình ở câu trên có … góc vuông.", 4)
  ], [
    go(0.5, "Đặt tính rồi tính: 487 + 204 = …", 691), go(0.5, "Đặt tính rồi tính: 660 − 251 = …", 409),
    go(0.5, "Đặt tính rồi tính: 124 × 3 = …", 372), chia(0.5, "Đặt tính rồi tính: 747 : 7 = …", 106, 5),
    go(0.5, "Tìm số: 345 : … = 5", 69), go(0.5, "Tính: 482 + 36 × 4 = …", 626),
    go(1.5, "Cửa hàng có 132 kg đường, đã bán 1/4 số đường đó. Cửa hàng còn lại bao nhiêu ki-lô-gam đường?", 99, { donVi: "kg", gt: "Đã bán 132 : 4 = 33 (kg). Còn 132 − 33 = 99 (kg)." }),
    go(0.75, "An nghĩ ra một số. An lấy số đó nhân với 4 rồi lấy kết quả nhân với 2 thì được 96. Số đó là …", 12, { gt: "96 : 2 = 48; 48 : 4 = 12." }),
    go(0.75, "Phép chia có số chia là số lớn nhất có một chữ số, thương là số bé nhất có hai chữ số, số dư lớn nhất có thể. Số bị chia là …", 98, { gt: "Số chia 9, thương 10, dư 8: 9 × 10 + 8 = 98." })
  ]);

  const t3 = toan("t3", "Đề ôn số 3", [
    c(0.5, "81 : 9 = 54 : …", "C", ["9", "7", "6", "5"]),
    c(0.5, "Một số chia cho 8 được thương là 4 và số dư là 3. Số đó là:", "A", ["35", "32", "15", "29"]),
    c(0.5, "Mẹ 45 tuổi, con 9 tuổi. Tuổi con bằng một phần mấy tuổi mẹ?", "D", ["1/9", "1/4", "1/6", "1/5"]),
    go(0.5, "7 dm 5 mm = … mm", 705), go(0.5, "1/3 của 57 kg = … kg", 19),
    go(0.25, "Hình bên có … hình tứ giác.", 3, { hinh: muiTen }), go(0.25, "Hình ở câu trên có … góc vuông.", 8),
    ds(0.25, "7 m 45 cm > 75 cm", true), ds(0.25, "43 + 27 × 2 = 140", false),
    ds(0.5, "Trong phép chia có dư, số chia là số lớn nhất có một chữ số thì số dư lớn nhất là 9", false)
  ], [
    go(0.5, "Đồng hồ chỉ mấy giờ? (viết theo cách “giờ … phút”)", ["10 giờ 45 phút", "11 giờ kém 15 phút", "11 giờ kém 15", "10 giờ 45"], { hinh: dongHo, mau: "Ví dụ: 7 giờ 15 phút" }),
    { k: "nhom", d: 0.5, q: "Góc ở mỗi đỉnh là góc vuông hay góc không vuông?", hinh: tuGiac, chonTu: ["Góc vuông", "Góc không vuông"], muc: [["Đỉnh A", 1], ["Đỉnh B", 1], ["Đỉnh C", 0], ["Đỉnh D", 0]] },
    go(0.5, "Đặt tính rồi tính: 324 + 68 = …", 392), go(0.5, "Đặt tính rồi tính: 809 − 135 = …", 674),
    go(0.5, "Đặt tính rồi tính: 209 × 4 = …", 836), chia(0.5, "Đặt tính rồi tính: 182 : 5 = …", 36, 2),
    go(0.5, "Điền số: 108 + … = 500", 392), go(0.5, "Tính giá trị biểu thức: 596 − 718 : 2 = …", 237),
    go(1.5, "Quyển sách dày 261 trang, Minh đã đọc được 1/3 số trang. Minh còn phải đọc bao nhiêu trang nữa?", 174, { donVi: "trang", gt: "Đã đọc 261 : 3 = 87. Còn 261 − 87 = 174." }),
    go(0.5, "Phương lấy một số chia cho 3 thì được 11. Nếu lấy số đó nhân với 3 thì được …", 99, { gt: "Số đó là 11 × 3 = 33; 33 × 3 = 99." })
  ]);

  // ---------- Tiếng Việt (đề không ghi điểm từng câu: chia đều cho tròn 10) ----------
  const tv = (id, ten, phut, doc, cau) => ({ id, mon: "Tiếng Việt", ten, phut, phan: [{ ten: doc ? "Đọc thầm và làm bài tập" : "Luyện từ và câu", doc, cau: cau.map((x) => ({ ...x, d: 10 / cau.length })) }] });
  const KIEU = ["Câu kể", "Câu hỏi", "Câu cảm", "Câu khiến"];
  const soSanh = (q, dung, ...sai) => {
    const a = q.length % 3, o = sai.slice(); o.splice(a, 0, dung); // vị trí đáp án thay đổi theo câu
    return { k: "chon", q, o, a };
  };
  const trai = (tu, ...a) => go(0, `Từ trái nghĩa với “${tu}” là …`, a);

  const v1 = tv("v1", "Đề ôn số 1", 40, null, [
    c(0, "Câu nào là câu kể?", "A", ["Ta sẽ nghiền nát ngươi bằng móng vuốt của ta.", "Ông đừng lo, tôi sẽ giúp!", "Con vật bé nhỏ kia, sao ngươi dám đánh thức chúa tể rừng xanh?", "Bác gấu ơi, hãy đến cứu sư tử!"]),
    c(0, "Câu nào có hình ảnh so sánh?", "D", ["Chú rận nước giờ đây đã lột xác và trở thành chú chuồn chuồn ớt xinh đẹp.", "Chú vui sướng lượn vòng trên bầu trời ngập tràn ánh nắng.", "Chúng tò mò không biết những chú rận nước ấy đã đi đến nơi nào.", "Đôi cánh chú trong vắt như pha lê nhú lên từ phía sau lưng."]),
    c(0, "Trong câu “Người kia xấu hổ quá, xin lỗi bạn vì mình đã bỏ bạn lại chạy trốn.”, có thể thay từ “xấu hổ” bằng từ nào?", "C", ["Gượng ngạo", "Chê trách", "Hổ thẹn"]),
    c(0, "Câu có hình ảnh so sánh là:", "B", ["Đi chăn trâu, đi bắt châu chấu, cào cào, ra đình chơi và xem múa lân.", "Tiếng chim buổi sáng như bản hoà ca rộn ràng.", "Một ngôi nhà nhỏ, xinh xắn, đáng yêu với nhiều cửa sổ.", "Ngày đẹp là do có nắng chiếu huy hoàng."]),
    c(0, "“Mùa xuân, cây gạo gọi đến bao nhiêu là chim. Từ xa nhìn lại, cây gạo sừng sững như một tháp đèn khổng lồ. Hàng ngàn bông hoa là hàng ngàn ngọn lửa hồng tươi. Hàng ngàn búp nõn là hàng ngàn ngọn nến trong xanh. Tất cả đều lóng lánh lung linh trong nắng.” Đoạn văn có mấy hình ảnh so sánh?", "C", ["1", "2", "3", "4"]),
    { k: "nhom", q: "Câu “Sư tử gầm lên kêu cứu vang động khắp khu rừng.”: xếp từ vào nhóm.", chonTu: ["Từ chỉ sự vật", "Từ chỉ hoạt động"], muc: [["sư tử", 0], ["gầm", 1], ["kêu cứu", 1], ["khu rừng", 0]] },
    soSanh("“Nhìn sâu dưới chân cỏ thấy được cả những mầm non nhỏ như những chú kiến đang ngơ ngác…” Hai sự vật nào được so sánh với nhau?", "mầm non – chú kiến", "bàn chân – chú kiến", "mầm non – học trò"),
    { k: "gach", q: "Gạch chân từ chỉ hoạt động trong câu: “Loài ta nhỏ bé, ở trên cây bị chim tha, ở mặt đất bị voi chà.”", tu: ["Loài", "ta", "nhỏ bé", "ở", "trên", "cây", "bị", "chim", "tha", "mặt đất", "voi", "chà"], dung: ["tha", "chà"] },
    { k: "gach", q: "Gạch chân các từ chỉ đặc điểm: “Mẹ em là một người phụ nữ tần tảo, chịu khó.”", tu: ["Mẹ", "em", "là", "một", "người", "phụ nữ", "tần tảo", "chịu khó"], dung: ["tần tảo", "chịu khó"] },
    { k: "nhom", q: "Các câu sau thuộc kiểu câu nào?", chonTu: KIEU, muc: [["Những chú gà con chạy rất nhanh.", 0], ["Nào, chúng ta lên đường thôi!", 3], ["Cô ấy có giọng hát hay quá!", 2], ["Các em đừng ngắt hoa, bẻ cành trong công viên!", 3]] },
    { k: "dau", q: "Điền dấu câu thích hợp.", doan: ["Mẹ nói với Khỉ con {:}", "– Mẹ bị đau chân {,} đi không được {.!} Con tự mình đi kiếm trái cây để ăn nhé {!.}", "Một hôm, Nam đi xem phim. Sợ muộn giờ {,} Nam hỏi một cụ già qua đường {:}", "– Cụ ơi {!,} Bây giờ là mấy giờ ạ {?}"] },
    { k: "dau", q: "Điền dấu câu thích hợp.", doan: ["Én sợ hãi kêu lên {:}", "– Chao ôi! Nước sông chảy xiết quá {!.}", "– Con không dám bay qua à {?} Bố Én hỏi.", "– Không, con không bay đâu.", "– Hãy dũng cảm lên con {!.}"] },
    trai("chìm", "nổi"), trai("nguy hiểm", "an toàn"), trai("hèn nhát", "dũng cảm", "can đảm", "gan dạ"), trai("tiết kiệm", "lãng phí", "hoang phí", "phung phí"),
    mo(0, "Đặt câu khiến cho mỗi tình huống: a) Em muốn mẹ mua cho một cuốn truyện. b) Em đề nghị các bạn phân loại rác trước khi bỏ vào thùng.", "Câu có từ hãy, đừng, chớ, nhé, đi, giúp… Ví dụ: “Mẹ mua cho con cuốn truyện này nhé!”, “Các bạn hãy phân loại rác trước khi bỏ vào thùng!”"),
    mo(0, "Đặt câu khiến khi em muốn mẹ mua cho một đồ chơi.", "Ví dụ: “Mẹ ơi, mẹ mua cho con bộ xếp hình này nhé!” Đầu câu viết hoa, cuối câu có dấu."),
    { k: "nhom", q: "Mỗi sự vật được so sánh với gì?", chonTu: ["một tháp canh", "hai mảnh vỏ trấu chắp lại"], muc: [["Cây sồi", 0], ["Mỏ gà con", 1]] },
    mo(0, "Điền tiếp để có hình ảnh so sánh: a) Các bạn ùa ra sân như … b) Hai mắt em bé đen láy như … c) Mặt trăng đêm rằm tròn như …", "Ví dụ: a) đàn ong vỡ tổ; b) hai hạt nhãn; c) cái đĩa / quả bóng."),
    mo(0, "Đặt 2 câu có hình ảnh so sánh.", "Mỗi câu có hai sự vật và từ so sánh (như, là, tựa). Đầu câu viết hoa, cuối câu có dấu chấm."),
    mo(0, "“Mỏ gà con nhỏ như hai mảnh vỏ trấu chắp lại.” Đặt câu hỏi cho từ chỉ sự vật.", "Ví dụ: “Cái gì nhỏ như hai mảnh vỏ trấu chắp lại?”"),
    mo(0, "“Trên sân trường, các bạn học sinh đang tập thể dục giữa giờ.” Đặt câu hỏi cho từ chỉ hoạt động.", "Ví dụ: “Trên sân trường, các bạn học sinh đang làm gì?”")
  ]);

  const v2 = tv("v2", "Đề ôn số 2: Hoa cỏ sân trường", 40, { ten: "Hoa cỏ sân trường", nguon: "Võ Diệu Thanh", doan: [
    "Sân trường tôi chạy dài giữa hai dãy lớp học. Trên đó, bước chân của thầy cô xen giữa những bước tinh nghịch của các bạn nhỏ.",
    "Sát hàng rào là một thế giới của những cây đuôi lươn dáng mềm, lá dài như những dải lụa. Cạnh đấy, những bụi cỏ may nở những cánh hoa li ti. Hàng xóm của hoa là những bụi cỏ đã kết từng hạt nhỏ như hạt bụi.",
    "Hoa và cỏ đứng bên nhau hiền lành nhìn các bạn nhỏ chạy nhảy, nô đùa. Thỉnh thoảng, đám hoa cỏ cũng rung nhè nhẹ khi một cơn gió tràn qua. Rồi cơn gió lớn hơn, đám cỏ nghiêng ngả xô vào nhau. Những hạt giống nhỏ theo gió bay đi. Gió qua rồi, đám cỏ quay trở lại trật tự hiền lành. Nhìn sâu dưới chân cỏ thấy được cả những mầm non nhỏ như những chú kiến đang ngơ ngác trước những bước chân học trò tung tăng đùa giỡn."] }, [
    c(0, "Sân trường được tác giả tả như thế nào?", "A", ["Chạy dài giữa hai dãy lớp học.", "Chạy dài giữa ba dãy lớp học.", "Chạy dài giữa bốn dãy lớp học.", "Chạy dài đến sau ngõ."]),
    c(0, "Sát hàng rào là thế giới của cây gì?", "B", ["Bụi cỏ may.", "Cây đuôi lươn.", "Cây dã quỳ.", "Cây bàng."]),
    c(0, "Cây đuôi lươn được miêu tả như thế nào?", "C", ["Những cánh hoa li ti.", "Đám cỏ nghiêng ngả xô vào nhau.", "Dáng mềm, lá dài như những dải lụa.", "Ngơ ngác trước những bước chân học trò."]),
    c(0, "Hoa và đám cỏ như thế nào khi nhìn đám học trò đùa giỡn?", "D", ["Rồi cơn gió lớn hơn, đám cỏ nghiêng ngả xô vào nhau.", "Gió qua rồi, đám cỏ quay trở lại trật tự hiền lành.", "Trò tung tăng đùa giỡn.", "Hoa và cỏ đứng bên nhau hiền lành nhìn các bạn nhỏ chạy nhảy, nô đùa."]),
    mo(0, "Nội dung của bài đọc là gì?", "Bài tả vẻ đẹp hiền lành, đáng yêu của hoa cỏ trên sân trường bên các bạn học sinh."),
    mo(0, "Theo em, cần làm gì để hoa cỏ trong trường luôn tươi đẹp?", "Nêu được việc cụ thể: không ngắt hoa, không giẫm lên cỏ, tưới cây, nhặt rác…"),
    { k: "gach", q: "Gạch chân các từ chỉ hoạt động: “Hoa và cỏ đứng bên nhau hiền lành nhìn các bạn nhỏ chạy nhảy, nô đùa.”", tu: ["Hoa", "và", "cỏ", "đứng", "bên nhau", "hiền lành", "nhìn", "các", "bạn nhỏ", "chạy nhảy", "nô đùa"], dung: ["đứng", "nhìn", "chạy nhảy", "nô đùa"] },
    c(0, "Câu nào là câu nêu đặc điểm?", "B", ["Hàng xóm của hoa là những bụi cỏ đã kết từng hạt nhỏ như hạt bụi.", "Sân trường tôi chạy dài giữa hai dãy lớp học.", "Những hạt giống nhỏ theo gió bay đi."]),
    soSanh("“…những mầm non nhỏ như những chú kiến…” Hai sự vật nào được so sánh?", "mầm non – chú kiến", "học trò – chú kiến", "cỏ – bước chân"),
    mo(0, "Đặt câu hỏi cho phần in đậm: “Cạnh đấy, NHỮNG BỤI CỎ MAY nở những cánh hoa li ti.”", "Ví dụ: “Cạnh đấy, cái gì nở những cánh hoa li ti?”"),
    mo(0, "Đặt một câu nói về cây cối trong trường có sử dụng so sánh.", "Ví dụ: “Cây bàng xoè tán như một chiếc ô xanh.”"),
    go(0, "Bạn nam cao, bạn nữ …", "thấp", { hinh: caoThap }), go(0, "Bút chì đỏ dài, bút chì xanh …", "ngắn"),
    { k: "dau", q: "Điền dấu câu thích hợp.", doan: ["Cào cào từ trên nhánh cỏ nhảy xuống {.}", "– Tớ là cào cào {.} Tiếng hát của bạn hay quá {!}"] },
    soSanh("“Cái tai con voi bè bè như cái quạt thóc.” Hai sự vật nào được so sánh?", "tai voi – quạt thóc", "con voi – thóc", "tai voi – con voi"),
    { k: "noi", q: "Nối mỗi câu với kiểu câu.", cap: [["Hôm nay con đi học thế nào?", "Câu hỏi"], ["Gió thổi càng mạnh, ầm ầm ù ù.", "Câu kể"], ["Mẹ chỉ cho con cách giải bài này nhé!", "Câu khiến"], ["Hôm nay cơm gà ngon quá!", "Câu cảm"]] },
    c(0, "Dấu hai chấm trong câu “Nó đã cho tôi một lời khuyên: đừng bao giờ đồng hành cùng một người bỏ rơi anh trong lúc hoạn nạn.” có tác dụng gì?", "C", ["Báo hiệu phần liệt kê.", "Đánh dấu chỗ kết thúc câu.", "Báo hiệu phần giải thích cho bộ phận đứng trước."])
  ]);

  const v3 = tv("v3", "Đề kiểm tra: Ai đáng khen nhiều hơn?", 30, { ten: "Ai đáng khen nhiều hơn?", nguon: "Theo Phong Thu · Đề kiểm tra cuối học kì I, năm học 2023 – 2024", doan: [
    "Ngày nghỉ, Thỏ Mẹ bảo hai con:", "– Thỏ Anh lên rừng kiếm cho mẹ mười chiếc nấm hương, Thỏ Em ra đồng cỏ hái giúp mẹ mười bông hoa thật đẹp!",
    "Thỏ Em chạy tới đồng cỏ, hái được mười bông hoa đẹp về khoe với mẹ. Thỏ Mẹ nhìn con âu yếm, hỏi:", "– Trên đường đi, con có gặp ai không?", "– Con thấy bé Sóc đứng khóc bên gốc ổi, mẹ ạ.", "– Con có hỏi vì sao Sóc khóc không?", "– Không ạ. Con vội về vì sợ mẹ mong.",
    "Lát sau, Thỏ Anh về, giỏ đầy nấm hương. Thỏ Mẹ hỏi vì sao đi lâu thế, Thỏ Anh thưa:", "– Con giúp cô Gà Mơ tìm Gà Nhép bị lạc nên về muộn, mẹ ạ.", "Thỏ Mẹ mỉm cười, nói:",
    "– Các con đều đáng khen vì biết vâng lời mẹ. Thỏ Em nghĩ đến mẹ là đúng, song Thỏ Anh còn biết nghĩ đến người khác nên đáng khen nhiều hơn!"] }, [
    c(0, "Ngày nghỉ, Thỏ Mẹ bảo hai con làm việc gì giúp mẹ?", "B", ["Thỏ Anh lên rừng hái hoa; Thỏ Em ra đồng kiếm nấm hương.", "Thỏ Anh kiếm mười chiếc nấm hương; Thỏ Em hái mười bông hoa thật đẹp.", "Thỏ Em kiếm mười chiếc nấm hương; Thỏ Anh hái mười bông hoa."]),
    c(0, "Thỏ Em làm gì khi đến đồng cỏ?", "C", ["Chạy nhảy tung tăng trên đồng cỏ.", "Hái những bông hoa đẹp nhất.", "Hái được mười bông hoa đẹp."]),
    { k: "nhom", q: "Đúng ghi Đ, sai ghi S.", chonTu: ["Đ", "S"], muc: [["Thỏ Anh về muộn hơn Thỏ Em vì đi đường xa hơn.", 1], ["Thỏ Anh biết giúp cô Gà Mơ tìm Gà Nhép bị lạc.", 0], ["Trên đường đi Thỏ Em thấy bé Sóc đứng khóc bên gốc ổi.", 0], ["Thỏ Em gặp bé Sóc đứng khóc nên dừng lại hỏi vì sao Sóc khóc.", 1]] },
    c(0, "Vì sao Thỏ Mẹ nói Thỏ Anh đáng khen nhiều hơn?", "C", ["Vì Thỏ Anh biết vâng lời mẹ.", "Vì Thỏ Anh hái được nhiều nấm hương.", "Vì Thỏ Anh biết vâng lời mẹ và còn biết nghĩ đến người khác."]),
    mo(0, "Nhập vai Thỏ Anh: viết lời cảm ơn gửi đến Thỏ Mẹ sau lời khen.", "Xưng “con”, có lời cảm ơn mẹ và nhắc đến việc đã làm. Đầu câu viết hoa, cuối câu có dấu."),
    c(0, "Dấu hai chấm dùng trong bài có tác dụng gì?", "B", ["Báo hiệu phần liệt kê.", "Báo hiệu lời nói trực tiếp của nhân vật.", "Báo hiệu phần giải thích."]),
    { k: "noi", q: "Nối các cặp từ có nghĩa trái ngược nhau.", cap: [["đúng", "sai"], ["xinh đẹp", "xấu xí"], ["khen ngợi", "chê bai"], ["muộn", "sớm"]] },
    mo(0, "Đặt 1 câu có hình ảnh so sánh nói về một đồ vật em yêu thích.", "Ví dụ: “Chiếc đèn học của em cong cong như cổ con ngỗng.”")
  ]);

  window.DE_HELP = { svg, net, chu, c, go, ds, mo, chia, toan, tv };
  window.DE_THI = [t1, t2, t3, v1, v2, v3];
})();
