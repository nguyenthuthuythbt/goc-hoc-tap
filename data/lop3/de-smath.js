// 4 đề kiểm tra cuối học kì I (nhập 29/12/2026 từ 4 tệp PDF "Toán cô Hiền – S Math", năm học 2026 – 2027).
// Đề không kèm đáp án: đáp án và lời giải tự giải. Hình vẽ lại bằng mã. Chỗ khác đề giấy ghi "SỬA".
(function () {
  const { svg, net, chu, c, go, mo, chia, toan } = window.DE_HELP;
  const e = (x, y, t, co = 30) => `<text x="${x}" y="${y}" font-size="${co}" text-anchor="middle">${t}</text>`;
  const da = (h, mau, them = "") => `<polygon points="${h}" fill="${mau}" stroke="#233" stroke-width="2.5" stroke-linejoin="round" ${them}/>`;
  const dat = (bt, a, gt) => go(0.5, `Đặt tính rồi tính: ${bt} = …`, a, { gt });
  const datDu = (bt, t, du, gt) => ({ ...chia(0.5, `Đặt tính rồi tính: ${bt} = …`, t, du), gt });
  const dungSai = (q, muc, gt, them) => ({ k: "nhom", d: 0.5, q, chonTu: ["Đúng", "Sai"], muc: muc.map(([t, d]) => [t, d ? 0 : 1]), gt, ...them });
  const them = (d) => window.DE_THI.push({ ...d, ky: "ck1" });

  // ---------- hình ----------
  const lapPhuong = svg(170, 150, net("M15 45 H105 V135 H15 Z M55 12 H145 V102 H55 Z M15 45 L55 12 M105 45 L145 12 M105 135 L145 102 M15 135 L55 102"), "Khối lập phương ghép bằng các que gỗ");

  // Dãy ô nối bằng mũi tên. o: [[dạng, chữ]], t: [chữ trên mũi tên]
  const VE = {
    vuong: (x) => `<rect x="${x - 30}" y="30" width="60" height="60" fill="#dcebfb" stroke="#233" stroke-width="2.5"/>`,
    tron: (x) => `<circle cx="${x}" cy="60" r="33" fill="#fff1cf" stroke="#233" stroke-width="2.5"/>`,
    tamgiac: (x) => da(`${x},14 ${x + 46},92 ${x - 46},92`, "#fff1cf"),
    sao: (x) => da(Array.from({ length: 14 }, (_, i) => { const g = i * Math.PI / 7, r = i % 2 ? 27 : 40; return `${(x + r * Math.sin(g)).toFixed(1)},${(60 - r * Math.cos(g)).toFixed(1)}`; }).join(" "), "#fff1cf"),
    ngu: (x) => da(Array.from({ length: 5 }, (_, i) => { const g = i * 2 * Math.PI / 5; return `${(x + 41 * Math.sin(g)).toFixed(1)},${(62 - 41 * Math.cos(g)).toFixed(1)}`; }).join(" "), "#fff1cf")
  };
  const day = (o, t, cach, ten) => svg(100 + cach * (o.length - 1), 105,
    t.map((s, i) => { const a = 50 + cach * i + 42, b = 50 + cach * (i + 1) - 44; return net(`M${a} 60 H${b} M${b - 10} 53 L${b} 60 L${b - 10} 67`) + chu((a + b) / 2, 44, s); }).join("") +
    o.map(([k, s], i) => VE[k](50 + cach * i) + chu(50 + cach * i, k === "tamgiac" ? 80 : 68, s)).join(""), ten);
  const day1 = day([["vuong", "923"], ["tron", "?"], ["tamgiac", "?"]], ["giảm 23 đơn vị", "giảm 3 lần"], 245, "923 giảm 23 đơn vị được số trong hình tròn, giảm tiếp 3 lần được số trong hình tam giác");
  const day2 = day([["vuong", "135"], ["tron", "?"], ["tamgiac", "?"]], ["gấp 3 lần", "thêm 10 đơn vị"], 245, "135 gấp 3 lần được số trong hình tròn, thêm 10 đơn vị được số trong hình tam giác");
  const day3 = day([["vuong", "999"], ["sao", "?"], ["ngu", "729"], ["tron", "?"]], ["− 756", "× …", ": 9"], 170, "999 trừ 756 được ngôi sao, nhân với một số được 729, chia 9 được hình tròn");
  const day4 = day([["vuong", "?"], ["sao", "?"], ["ngu", "?"], ["tron", "125"]], ["× 8", "+ 387", ": 7"], 170, "Hình vuông nhân 8 được ngôi sao, cộng 387 được hình ngũ giác, chia 7 được 125");

  const hop = (x, y, w, h, s, m) => da(`${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}`, m[0]) + da(`${x},${y} ${x + s},${y - s} ${x + w + s},${y - s} ${x + w},${y}`, m[1]) + da(`${x + w},${y} ${x + w + s},${y - s} ${x + w + s},${y + h - s} ${x + w},${y + h}`, m[2]);
  const V = ["#ffc000", "#ffd34d", "#d09c00"], X = ["#548235", "#7aa35c", "#3f6428"];
  const khoi = svg(480, 210, '<rect x="3" y="3" width="474" height="204" rx="26" fill="#fff4d6" stroke="#44546a" stroke-width="2"/>' +
    hop(40, 42, 46, 46, 15, V) + '<path d="M158 28 V84 A25 8 0 0 0 208 84 V28 Z" fill="#4472c4" stroke="#233" stroke-width="2"/><ellipse cx="183" cy="28" rx="25" ry="8" fill="#8faadc" stroke="#233" stroke-width="2"/>' +
    '<circle cx="295" cy="55" r="32" fill="#2e75a8" stroke="#233" stroke-width="2"/><circle cx="284" cy="43" r="8" fill="#9cc7e6"/>' + hop(380, 42, 50, 50, 16, X) +
    hop(25, 138, 100, 50, 16, X) + hop(182, 140, 46, 46, 15, V) +
    '<path d="M285 130 H335 V184 H285 A8 27 0 0 1 285 130 Z" fill="#c00000" stroke="#233" stroke-width="2"/><ellipse cx="335" cy="157" rx="8" ry="27" fill="#e07070" stroke="#233" stroke-width="2"/>' +
    '<circle cx="412" cy="157" r="30" fill="#5b4a72" stroke="#233" stroke-width="2"/><circle cx="402" cy="146" r="8" fill="#b7a9c9"/>', "Tám khối hình: các khối lập phương, khối trụ, khối cầu và khối hộp chữ nhật");
  const cn5 = svg(130, 140, Array.from({ length: 5 }, (_, i) => `<rect x="5" y="${5 + i * 26}" width="120" height="26" fill="${i ? "#ed7d31" : "#fff"}" stroke="#233" stroke-width="2.5"/>`).join(""), "Hình chữ nhật chia 5 phần bằng nhau, tô màu 4 phần");
  const vuong4 = svg(130, 130, [0, 1, 2, 3].map((i) => `<rect x="${5 + (i % 2) * 60}" y="${5 + (i > 1 ? 60 : 0)}" width="60" height="60" fill="${i === 1 ? "#fff" : "#4472c4"}" stroke="#233" stroke-width="2.5"/>`).join(""), "Hình vuông chia 4 phần bằng nhau, tô màu 3 phần");
  const tronO = svg(230, 190, '<circle cx="115" cy="98" r="80" fill="#ffee32" stroke="#233" stroke-width="3"/>' + net("M35 98 H195 M115 98 L69 33") + '<circle cx="115" cy="98" r="4.5" fill="#233"/>' + chu(18, 105, "A") + chu(212, 105, "B") + chu(115, 124, "O") + chu(56, 26, "M"), "Hình tròn tâm O, đường kính AB, bán kính OM");
  const boCon = svg(400, 160, chu(34, 67, "Bố:") + chu(36, 137, "Con:") + net("M80 60 H380 M80 53 V67 M250 53 V67 M380 53 V67 M80 130 H250 M80 123 V137 M250 123 V137") +
    '<path d="M80 46 Q80 36 92 36 H218 Q230 36 230 26 Q230 36 242 36 H368 Q380 36 380 46 M250 74 Q250 84 262 84 H303 Q315 84 315 94 Q315 84 327 84 H368 Q380 84 380 74" fill="none" stroke="#233" stroke-width="2"/>' + chu(230, 20, "? cm") + chu(165, 120, "92 cm") + chu(315, 113, "68 cm"), "Tóm tắt: con 92 cm, bố hơn con 68 cm, hỏi bố bao nhiêu xăng-ti-mét");
  const giaCan = net("M25 112 H185 M215 112 H375") + '<path d="M95 112 V126 H305 V112 M200 126 V148" fill="none" stroke="#1f6fd0" stroke-width="7"/><path d="M125 162 H275 L255 146 H145 Z" fill="#1f6fd0"/>';
  // SỬA: hình trong đề giấy ghi "? kg" nhưng câu hỏi hỏi gam
  const canKeo = svg(400, 170, giaCan + '<path d="M75 60 H135 V110 H75 Z M92 48 H118 V60 H92 Z" fill="#b9c2cc" stroke="#233" stroke-width="2"/>' + chu(105, 92, "? g") + e(248, 104, "🍬", 40) + [295, 324, 353].map((x) => e(x, 106, "🥚", 28)).join("") + chu(248, 52, "454 g") + chu(330, 48, "mỗi quả") + chu(330, 70, "30 g"), "Cân thăng bằng: một gói kẹo 454 g và 3 quả trứng, mỗi quả 30 g");

  const banh = (n, ruot, ten) => `<figure>${svg(190, 110, ruot, ten)}<figcaption>Hình ${n}</figcaption></figure>`;
  const goc = `<div class="bo-hinh">${banh(1, da("15,10 125,10 175,55 125,100 15,100", "#70ad47"), "Hình năm cạnh có hai góc ở bên trái là góc vuông")}${banh(2, da("10,28 180,8 180,102 10,102", "#ffee32") + net("M10 28 L180 102"), "Hình tứ giác có cạnh trên xiên và một đường chéo")}${banh(3, da("5,8 125,8 185,100 5,100", "#8faadc") + net("M125 8 V100"), "Hình chữ nhật ghép với hình tam giác vuông")}</div>`;
  const chim = svg(400, 105, '<rect x="2" y="2" width="396" height="101" rx="10" fill="#cfeaf7" stroke="#2f7d95" stroke-width="2"/>' + Array.from({ length: 18 }, (_, i) => e(32 + (i % 9) * 42, 40 + (i > 8 ? 48 : 0), "🐦", 28)).join("") + '<rect x="10" y="9" width="86" height="43" rx="14" fill="none" stroke="#c0262d" stroke-width="3.5"/>', "18 con chim, khoanh 2 con");
  const nhaO = svg(320, 240, `<path d="${Array.from({ length: 13 }, (_, i) => `M${10 + i * 25} 5 V230`).join("")}${Array.from({ length: 10 }, (_, i) => `M10 ${5 + i * 25} H310`).join("")}" stroke="#d5dbe3" stroke-width="1.5" fill="none"/>` +
    net("M60 80 H260 V180 H60 Z M60 80 L160 30 L260 80") + [[60, 130], [110, 80], [160, 80], [210, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#c0262d"/>`).join("") +
    chu(160, 22, "A") + chu(45, 76, "B") + chu(275, 76, "C") + chu(45, 198, "E") + chu(275, 198, "D") + chu(42, 137, "M") + chu(110, 102, "P") + chu(160, 102, "N") + chu(210, 204, "Q"), "Hình chữ nhật BCDE, tam giác ABC ở trên; M trên BE, P và N trên BC, Q trên ED");

  const bang = svg(560, 190, [["Mai", "👧", ["= 16 : 4 × 2", "= 4 × 2", "= 8"]], ["Hùng", "👦", ["= 24 − 2 × 2", "= 24 − 4", "= 20"]], ["Trúc", "👧", ["= 24 − 8 : 8", "= 24 − 1", "= 23"]]].map(([t, h, d], i) => {
    const x = 8 + i * 185;
    return e(x + 45, 38, h, 34) + chu(x + 105, 34, t) + `<rect x="${x}" y="50" width="175" height="134" rx="8" fill="#1f6b4a" stroke="#b9813f" stroke-width="6"/><g fill="#fff">` + ["24 − 8 : 4 × 2", ...d].map((s, j) => `<text x="${x + (j ? 18 : 33)}" y="${82 + j * 29}" font-size="19" font-weight="700">${s}</text>`).join("") + "</g>";
  }).join(""), "Bài làm của Mai, Hùng và Trúc");
  const qua = (x) => `<path d="M${x - 28} 66 H${x + 28} V110 H${x - 28} Z M${x - 11} 55 H${x + 11} V66 H${x - 11} Z" fill="#b9c2cc" stroke="#233" stroke-width="2"/><text x="${x}" y="95" font-size="17" font-weight="700" text-anchor="middle">300 g</text>`;
  const canCam = svg(400, 170, giaCan + qua(72) + qua(138) + [250, 295, 340].map((x) => e(x, 106, "🍊", 38)).join(""), "Cân thăng bằng: bên trái hai quả cân, mỗi quả 300 g; bên phải 3 quả cam");
  const vuongLon = svg(250, 170, [["#ed7d31", 0, 0], ["#4472c4", 1, 0], ["#ffee32", 0, 1], ["#70ad47", 1, 1]].map(([m, x, y]) => `<rect x="${5 + x * 78}" y="${6 + y * 78}" width="78" height="78" fill="${m}" stroke="#233" stroke-width="2.5"/>`).join("") + net("M168 8 Q176 8 176 20 V34 Q176 45 184 45 Q176 45 176 56 V70 Q176 82 168 82") + chu(217, 52, "4 dm"), "Bốn hình vuông nhỏ cạnh 4 dm ghép thành hình vuông lớn");
  const vuongTron = svg(260, 235, net("M60 35 H230 V205 H60 Z M60 205 L230 35") + '<circle cx="145" cy="120" r="85" fill="none" stroke="#233" stroke-width="3"/><circle cx="145" cy="35" r="5.5" fill="#c0262d"/>' + chu(46, 32, "A") + chu(145, 22, "I") + chu(244, 32, "B") + chu(244, 222, "C") + chu(46, 222, "D") + chu(29, 127, "4 cm"), "Hình vuông ABCD cạnh 4 cm, đoạn thẳng BD, hình tròn nằm vừa khít trong hình vuông, I ở trên cạnh AB");

  // ---------- ĐỀ 1 ----------
  them(toan("s1", "Đề kiểm tra học kì I số 1", [
    c(0.5, "Trong phép tính 50 : 5 = 10, số 10 được gọi là:", "A", ["Thương", "Hiệu", "Tích", "Thừa số"], { gt: "Kết quả của phép chia gọi là thương." }),
    c(0.5, "Mẹ chia 24 l nước mắm vào các can, mỗi can 5 l. Hỏi mẹ chia được nhiều nhất mấy can và còn thừa mấy lít nước mắm?", "B", ["5 can, thừa 3 l nước mắm", "4 can, thừa 4 l nước mắm", "6 can", "4 can, thừa 3 l nước mắm"], { gt: "24 : 5 = 4 (dư 4)." }),
    dungSai("Đúng hay sai?", [["507 cm = 5 m 7 cm", true], ["63 ml + 27 ml = 1 l", false], ["Nhiệt độ cơ thể người bình thường là 39 °C", false], ["1 m = 999 mm + 1 mm", true]], "63 ml + 27 ml = 90 ml, mà 1 l = 1 000 ml. Nhiệt độ cơ thể người bình thường khoảng 37 °C. 999 mm + 1 mm = 1 000 mm = 1 m."),
    c(0.5, "Điền dấu thích hợp vào chỗ trống: 900 g + 90 g + 9 g … 1 kg", "B", [">", "<", "=", "Không so sánh được"], { gt: "900 + 90 + 9 = 999 (g), mà 1 kg = 1 000 g. Vì 999 < 1 000 nên điền dấu <." }),
    c(0.5, "Cho dãy số: 32; 40; 48; … Số thứ sáu của dãy số là:", "B", ["56", "72", "80", "64"], { gt: "Mỗi số hơn số đứng trước 8 đơn vị: 32; 40; 48; 56; 64; 72. Số thứ sáu là 72." }),
    c(0.5, "Trong một phép chia có dư, nếu số chia là 6 thì số dư có thể là:", "B", ["0; 1; 2; 3; 4; 5", "1; 2; 3; 4; 5", "1", "5"], { gt: "Số dư luôn bé hơn số chia. Phép chia có dư thì số dư khác 0. Vậy số dư có thể là 1; 2; 3; 4; 5." }),
    c(0.5, "Quan sát hình, để ghép được khối lập phương cần số que gỗ là:", "B", ["8 que", "12 que", "6 que", "10 que"], { hinh: lapPhuong, gt: "Mỗi que gỗ là một cạnh. Khối lập phương có 12 cạnh." }),
    c(0.5, "Trong rổ có 6 quả táo. Số cam nhiều hơn số táo 30 quả. Hỏi số cam gấp mấy lần số táo?", "B", ["3 lần", "6 lần", "5 lần", "18 lần"], { gt: "Số cam: 6 + 30 = 36 (quả). Số cam gấp số táo: 36 : 6 = 6 (lần)." })
  ], [
    dat("568 + 174", 742, "Có nhớ ở hàng đơn vị và hàng chục."), dat("931 − 218", 713, "Thử lại: 713 + 218 = 931."), dat("164 × 3", 492, "4 × 3 = 12 viết 2 nhớ 1; 6 × 3 = 18 thêm 1 là 19 viết 9 nhớ 1; 1 × 3 = 3 thêm 1 là 4."), datDu("786 : 8", 98, 2, "Thử lại: 98 × 8 + 2 = 786."),
    go(0.25, "Số trong hình tròn là …", 900, { hinh: day1, gt: "923 − 23 = 900." }), go(0.25, "Số trong hình tam giác ở câu trên là …", 300, { gt: "900 : 3 = 300." }),
    go(0.25, "Số trong hình tròn là …", 405, { hinh: day2, gt: "135 × 3 = 405." }), go(0.25, "Số trong hình tam giác ở câu trên là …", 415, { gt: "405 + 10 = 415." }),
    go(1.5, "Đàn gà nhà Hoa có 427 con gà mái, số gà mái giảm đi 7 lần thì được số gà trống. Hỏi nhà Hoa có tất cả bao nhiêu con gà?", 488, { donVi: "con", gt: "Gà trống: 427 : 7 = 61 (con). Tất cả: 427 + 61 = 488 (con)." }),
    go(0.5, "Tính bằng cách thuận tiện nhất: 234 + 168 + 266 + 332 = …", ["1000", "1 000"], { gt: "(234 + 266) + (168 + 332) = 500 + 500 = 1 000." }),
    go(0.5, "Tính bằng cách thuận tiện nhất: 14 × 6 + 5 × 14 − 14 = …", 140, { gt: "14 × (6 + 5 − 1) = 14 × 10 = 140." }),
    go(0.5, "Tìm một số, biết rằng nếu lấy số đó chia cho 9 thì được thương là số bé nhất có ba chữ số và số dư là số lớn nhất có thể trong phép chia.", 908, { gt: "Thương là 100, số dư lớn nhất là 8. Số cần tìm: 100 × 9 + 8 = 908." })
  ]));

  // ---------- ĐỀ 2 ----------
  them(toan("s2", "Đề kiểm tra học kì I số 2", [
    c(0.5, "Thương của số lớn nhất có ba chữ số với số lớn nhất có một chữ số là:", "B", ["999", "111", "100", "900"], { gt: "999 : 9 = 111." }),
    c(0.5, "Em đi bộ từ nhà đến trường hết 15 phút. Nếu em đi xe đạp từ nhà đến trường thì thời gian đó giảm đi 3 lần. Hỏi em đi xe đạp từ nhà đến trường hết bao nhiêu phút?", "A", ["5 phút", "18 phút", "12 phút", "10 phút"], { gt: "15 : 3 = 5 (phút)." }),
    c(0.5, "Số 496 gấp số 4 số lần là:", "B", ["125 lần", "124 lần", "123 lần", "122 lần"], { gt: "496 : 4 = 124 (lần)." }),
    c(0.5, "Giá trị của biểu thức 235 : 5 − 47 là:", "A", ["0", "1", "2", "3"], { gt: "Chia trước, trừ sau: 235 : 5 = 47; 47 − 47 = 0." }),
    c(0.5, "Loại khối nào nhiều nhất trong các hình dưới đây?", "B", ["Khối trụ", "Khối lập phương", "Khối hộp chữ nhật", "Khối cầu"], { hinh: khoi, gt: "Có 3 khối lập phương, 2 khối trụ, 2 khối cầu, 1 khối hộp chữ nhật." }),
    c(0.5, "Một đoàn khách nước ngoài có 67 người muốn tham quan Hà Nội. Hỏi cần chuẩn bị ít nhất bao nhiêu xe taxi để chở hết đoàn khách đó, biết rằng mỗi xe taxi chở được 4 người khách?", "B", ["16 xe", "17 xe", "15 xe", "16 xe và thừa 3 người"], { gt: "67 : 4 = 16 (dư 3). 3 người còn lại cần thêm 1 xe: 16 + 1 = 17 (xe)." }),
    // SỬA: đề giấy để điền phân số vào chỗ chấm, trên máy cho bấm chọn để con khỏi phải gõ phân số
    c(0.25, "Chưa tô màu vào một phần mấy hình chữ nhật?", "C", ["1/3", "1/4", "1/5", "1/6"], { hinh: cn5, gt: "Hình chữ nhật chia thành 5 phần bằng nhau, còn 1 phần chưa tô." }),
    c(0.25, "Chưa tô màu vào một phần mấy hình vuông?", "B", ["1/3", "1/4", "1/5", "1/2"], { hinh: vuong4, gt: "Hình vuông chia thành 4 phần bằng nhau, còn 1 phần chưa tô." }),
    // SỬA: hình trong đề giấy thiếu chữ M ở đầu bán kính
    dungSai("Quan sát hình tròn rồi chọn đúng hay sai.", [["Tâm O là trung điểm của đường kính AB.", true], ["Đường kính hình tròn dài gấp 2 lần bán kính.", true], ["Bán kính hình tròn bằng 1/3 lần đường kính.", false], ["AO = OB = OM", true]], "Bán kính bằng 1/2 đường kính. AO, OB, OM đều là bán kính nên dài bằng nhau.", { hinh: tronO })
  ], [
    dat("67 × 5", 335, "7 × 5 = 35 viết 5 nhớ 3; 6 × 5 = 30 thêm 3 là 33."), dat("235 × 8", ["1880", "1 880"], "5 × 8 = 40 viết 0 nhớ 4; 3 × 8 = 24 thêm 4 là 28 viết 8 nhớ 2; 2 × 8 = 16 thêm 2 là 18."), dat("324 : 4", 81, "Thử lại: 81 × 4 = 324."), datDu("239 : 3", 79, 2, "Thử lại: 79 × 3 + 2 = 239."),
    go(0.5, "Tính giá trị biểu thức: 853 − (215 + 189) = …", 449, { gt: "Trong ngoặc trước: 215 + 189 = 404; 853 − 404 = 449." }),
    go(0.5, "Tính giá trị biểu thức: 129 : (27 : 9) = …", 43, { gt: "Trong ngoặc trước: 27 : 9 = 3; 129 : 3 = 43." }),
    mo(0.5, "Dựa vào tóm tắt dưới đây, con hãy đặt một đề bài toán.", "Đề bài phải có đủ: con cao 92 cm, bố cao hơn con 68 cm, hỏi bố cao bao nhiêu xăng-ti-mét. Ví dụ: Con cao 92 cm, bố cao hơn con 68 cm. Hỏi bố cao bao nhiêu xăng-ti-mét?", { hinh: boCon }),
    go(0.5, "Giải bài toán theo tóm tắt ở câu trên. Đáp số: …", 160, { donVi: "cm", gt: "92 + 68 = 160 (cm)." }),
    go(1, "Mỗi gói kẹo cân nặng 454 g, mỗi quả trứng nặng 30 g. Hỏi 1 gói kẹo và 3 quả trứng cân nặng bao nhiêu gam?", 544, { donVi: "g", hinh: canKeo, gt: "3 quả trứng: 30 × 3 = 90 (g). Tất cả: 454 + 90 = 544 (g)." }),
    go(1, "Tìm một số, biết rằng nếu lấy số đó cộng với số nhỏ nhất có ba chữ số khác nhau thì được 587.", 485, { gt: "Số nhỏ nhất có ba chữ số khác nhau là 102. Số cần tìm: 587 − 102 = 485." })
  ]));

  // ---------- ĐỀ 3 ----------
  them(toan("s3", "Đề kiểm tra học kì I số 3", [
    c(0.5, "Số gồm 7 đơn vị và 5 trăm là:", "B", ["570", "507", "750", "705"], { gt: "5 trăm, 0 chục, 7 đơn vị viết là 507." }),
    c(0.5, "Phép chia nào dưới đây có số dư là 6?", "B", ["389 : 7", "390 : 8", "107 : 7", "389 : 9"], { gt: "389 : 7 = 55 (dư 4); 390 : 8 = 48 (dư 6); 107 : 7 = 15 (dư 2); 389 : 9 = 43 (dư 2)." }),
    c(0.5, "Cho đoạn thẳng AB = 42 cm. Nếu giảm độ dài đoạn thẳng đó đi 7 lần thì được đoạn thẳng CD. Độ dài đoạn thẳng CD là:", "A", ["6 cm", "7 cm", "5 cm", "8 cm"], { gt: "42 : 7 = 6 (cm)." }),
    c(0.5, "Hình nào có nhiều góc vuông nhất?", "C", ["Hình 1", "Hình 2", "Hình 3"], { hinh: goc, gt: "Hình 1 có 2 góc vuông, Hình 2 có 2 góc vuông, Hình 3 có 5 góc vuông (4 góc của hình chữ nhật và 1 góc của hình tam giác)." }),
    c(0.5, "Giá trị của biểu thức 129 − 32 × 4 + 168 : 4 là:", "C", ["63", "33", "43", "53"], { gt: "Nhân, chia trước: 32 × 4 = 128; 168 : 4 = 42. Rồi 129 − 128 + 42 = 43." }),
    c(0.5, "Hình dưới đây khoanh vào một phần mấy số con chim?", "A", ["1/9", "1/7", "1/8", "1/6"], { hinh: chim, gt: "Có 18 con chim, khoanh 2 con. 18 : 2 = 9 nên đã khoanh 1/9 số con chim." }),
    c(0.5, "Trong đợt thi đua giành hoa điểm tốt, Bình được cô giáo tặng 15 bông hoa. Nếu giảm số bông hoa của Bình đi 3 lần thì được số bông hoa của Vinh. Tìm số bông hoa của Vinh.", "D", ["20 bông", "10 bông", "45 bông", "5 bông"], { gt: "15 : 3 = 5 (bông)." }),
    c(0.5, "Hùng có 35 viên bi. Hải có ít hơn Hùng 28 viên bi. Hỏi số bi của Hùng gấp mấy lần số bi của Hải?", "C", ["8 lần", "6 lần", "5 lần", "7 lần"], { gt: "Hải có: 35 − 28 = 7 (viên). 35 : 7 = 5 (lần)." })
  ], [
    go(0.5, "Tính giá trị biểu thức: 594 − 594 : 9 = …", 528, { gt: "Chia trước: 594 : 9 = 66; 594 − 66 = 528." }),
    go(0.5, "Tính giá trị biểu thức: 134 × 4 : 2 = …", 268, { gt: "Tính từ trái sang phải: 134 × 4 = 536; 536 : 2 = 268." }),
    go(0.25, "Số trong hình ngôi sao là …", 243, { hinh: day3, gt: "999 − 756 = 243." }), go(0.25, "Ở câu trên, ngôi sao nhân với số nào thì được 729?", 3, { gt: "729 : 243 = 3." }), go(0.25, "Số trong hình tròn ở câu trên là …", 81, { gt: "729 : 9 = 81." }),
    go(0.25, "Tính ngược từ 125. Số trong hình ngũ giác là …", 875, { hinh: day4, gt: "125 × 7 = 875." }), go(0.25, "Số trong hình ngôi sao ở câu trên là …", 488, { gt: "875 − 387 = 488." }), go(0.25, "Số trong hình vuông ở câu trên là …", 61, { gt: "488 : 8 = 61." }),
    go(0.25, "Điểm … là trung điểm của đoạn thẳng BE.", "M", { hinh: nhaO, gt: "M nằm giữa B và E, MB = ME = 2 ô." }), go(0.25, "Trung điểm của đoạn thẳng BC ở hình trên là điểm …", "N", { gt: "N nằm giữa B và C, NB = NC = 4 ô." }),
    go(0.25, "Hình ở câu trên có … góc vuông.", 4, { gt: "Đó là 4 góc của hình chữ nhật BCDE." }),
    // SỬA: thêm câu trong ngoặc, vì nếu tính cả góc ghép ABE và ACD thì ra 5
    go(0.25, "Hình ở câu trên có … góc không vuông. (Chỉ đếm góc của hình chữ nhật và hình tam giác, không đếm góc ghép.)", 3, { gt: "Đó là 3 góc của hình tam giác ABC." }),
    go(0.5, "Có 152 m vải, may 1 bộ quần áo hết 3 m. Hỏi may được nhiều nhất bao nhiêu bộ quần áo?", 50, { donVi: "bộ", gt: "152 : 3 = 50 (dư 2)." }), go(0.5, "Ở câu trên, còn thừa mấy mét vải?", 2, { donVi: "m", gt: "152 : 3 = 50 (dư 2) nên còn thừa 2 m vải." }),
    go(1, "Để giúp đỡ các bạn học sinh bị ảnh hưởng bởi lũ lụt, tuần đầu trường em ủng hộ được 15 thùng sách vở và đồ dùng học tập. Tuần sau trường em góp được số thùng gấp 2 lần số thùng ở tuần đầu. Hỏi sau hai tuần đầu trường em góp được tất cả bao nhiêu thùng sách vở và đồ dùng học tập?", 45, { donVi: "thùng", gt: "Tuần sau: 15 × 2 = 30 (thùng). Cả hai tuần: 15 + 30 = 45 (thùng)." }),
    go(0.5, "Tính A = 60 − 6 − 6 − … − 6 (có 10 số 6).", 0, { gt: "10 số 6 là 6 × 10 = 60. A = 60 − 60 = 0." })
  ]));

  // ---------- ĐỀ 4 ----------
  them(toan("s4", "Đề kiểm tra học kì I số 4", [
    c(0.5, "Kết quả của phép chia 630 : 7 là:", "B", ["9", "90", "70 (dư 3)", "109"], { gt: "63 chục : 7 = 9 chục, tức là 90." }),
    c(0.5, "Số nhỏ hơn giá trị của biểu thức 605 − 160 : 5 là:", "A", ["572", "573", "574", "575"], { gt: "160 : 5 = 32; 605 − 32 = 573. Số nhỏ hơn 573 là 572." }),
    c(0.5, "Theo con, bạn nào tính đúng?", "B", ["Mai", "Hùng", "Trúc", "Tất cả đều sai"], { hinh: bang, gt: "Nhân, chia trước (từ trái sang phải), trừ sau: 8 : 4 = 2; 2 × 2 = 4; 24 − 4 = 20." }),
    c(0.5, "Hôm nay Sơn bị ốm. Mẹ dùng nhiệt kế đo nhiệt độ cơ thể thì thấy Sơn bị sốt cao, biết nhiệt độ cơ thể người bình thường là 37 °C. Nhiệt độ cơ thể của Sơn lúc này khoảng:", "D", ["35 °C", "36 °C", "38 °C", "40 °C"], { gt: "Sốt cao thì nhiệt độ cao hơn 37 °C nhiều. 38 °C mới là sốt nhẹ, nên chọn 40 °C." }),
    // SỬA: đề giấy ghi đáp án D là "200", gần như trùng với B "200 g"; đổi D thành 300 g
    c(0.5, "Tính cân nặng mỗi quả cam. Biết ba quả cam có cân nặng như nhau và mỗi quả cân nặng 300 g.", "B", ["100 g", "200 g", "120 g", "300 g"], { hinh: canCam, gt: "Hai quả cân: 300 × 2 = 600 (g). Mỗi quả cam: 600 : 3 = 200 (g)." }),
    c(0.5, "Bạn Hà ghép 4 hình vuông nhỏ có cạnh 4 dm thành một hình vuông lớn (như hình vẽ). Tính độ dài một cạnh của hình vuông lớn.", "B", ["6 dm", "8 dm", "4 dm", "16 dm"], { hinh: vuongLon, gt: "Mỗi cạnh hình vuông lớn gồm 2 cạnh hình vuông nhỏ: 4 × 2 = 8 (dm)." }),
    c(0.5, "Số thích hợp để điền vào chỗ chấm là: 24 × 8 < … < 97 × 2", "A", ["193", "198", "194", "192"], { gt: "24 × 8 = 192; 97 × 2 = 194. Số lớn hơn 192 và bé hơn 194 là 193." }),
    c(0.5, "Bác Hà đem chia 125 quả trứng vào các giỏ, mỗi giỏ 5 quả để đem ra chợ bán. Hỏi bác đã chia trứng vào mấy giỏ?", "B", ["120 giỏ", "25 giỏ", "20 giỏ", "15 giỏ"], { gt: "125 : 5 = 25 (giỏ)." })
  ], [
    dat("128 + 572", 700, "Có nhớ ở hàng đơn vị và hàng chục."), dat("621 − 527", 94, "Thử lại: 94 + 527 = 621."), dat("216 × 4", 864, "6 × 4 = 24 viết 4 nhớ 2; 1 × 4 = 4 thêm 2 là 6; 2 × 4 = 8."), datDu("761 : 5", 152, 1, "Thử lại: 152 × 5 + 1 = 761."),
    // SỬA: đề giấy cho viết thêm dấu ngoặc, trên máy cho bấm chọn cách đặt ngoặc
    c(0.25, "Đặt dấu ngoặc đơn ở đâu để 137 + 123 × 3 có kết quả là 780?", "A", ["(137 + 123) × 3", "137 + (123 × 3)"], { gt: "(137 + 123) × 3 = 260 × 3 = 780. Còn 137 + (123 × 3) = 137 + 369 = 506." }),
    c(0.25, "Đặt dấu ngoặc đơn ở đâu để 992 : 2 × 4 có kết quả là 124?", "B", ["(992 : 2) × 4", "992 : (2 × 4)"], { gt: "992 : (2 × 4) = 992 : 8 = 124. Còn (992 : 2) × 4 thì lớn hơn 992." }),
    go(0.25, "Điền số: 8 × … = 984", 123, { gt: "984 : 8 = 123." }), go(0.25, "Điền số: 126 : … = 3", 42, { gt: "126 : 3 = 42." }),
    go(0.2, "Hình bên có … góc vuông.", 4, { hinh: vuongTron, gt: "Đó là 4 góc ở các đỉnh A, B, C, D của hình vuông." }), go(0.2, "Hình ở câu trên có … góc không vuông.", 4, { gt: "Đoạn thẳng BD chia góc đỉnh B thành 2 góc nhỏ, góc đỉnh D thành 2 góc nhỏ: 2 + 2 = 4." }),
    go(0.2, "Ở hình trên, I là … của đoạn thẳng AB.", ["trung điểm", "trung diem"], { mau: "Gõ hai chữ", gt: "I nằm giữa A và B, IA = IB." }),
    go(0.2, "Đường kính của hình tròn ở hình trên bằng … cm.", 4, { donVi: "cm", gt: "Hình tròn nằm vừa khít trong hình vuông nên đường kính bằng cạnh hình vuông." }), go(0.2, "Bán kính của hình tròn ở hình trên bằng … cm.", 2, { donVi: "cm", gt: "4 : 2 = 2 (cm)." }),
    go(1, "Cô Trang có 165 chiếc nhãn vở. Cô phát cho 32 bạn, mỗi bạn 4 chiếc nhãn vở. Hỏi cô Trang còn lại bao nhiêu chiếc nhãn vở?", 37, { donVi: "chiếc", gt: "Đã phát: 4 × 32 = 128 (chiếc). Còn lại: 165 − 128 = 37 (chiếc)." }),
    go(0.5, "Mẹ 42 tuổi, tuổi mẹ gấp 6 lần tuổi con. Hỏi mẹ hơn con bao nhiêu tuổi?", 35, { donVi: "tuổi", gt: "Tuổi con: 42 : 6 = 7. Mẹ hơn con: 42 − 7 = 35 (tuổi)." }),
    go(0.5, "Tìm một số, biết rằng nếu giảm số đó đi 5 lần, sau đó thêm vào 12 đơn vị thì được 24.", 60, { gt: "Trước khi thêm 12: 24 − 12 = 12. Trước khi giảm 5 lần: 12 × 5 = 60." })
  ]));
})();
