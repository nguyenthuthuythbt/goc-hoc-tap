// Toán 3 tập một, bài 23–29 (nhân, chia trong phạm vi 100). Dạng bài theo Vở bài tập Toán 3.
(function () {
  const T = window.TOAN, { bai, r, lay, mot, chon, go, ss, noi, xep, nhom } = T;
  const hai = () => lay(["Lan", "Nam", "Mai", "Minh", "Hà", "Việt", "An", "Khoa"], 2);

  // ===== Bài 23: Nhân số có hai chữ số với số có một chữ số =====
  const nhanKN = () => { let a, b; do { a = r(11, 44); b = r(2, 4); } while ((a % 10) * b > 9 || Math.floor(a / 10) * b > 9 || a % 10 === 0); return go(`Đặt tính rồi tính: ${a} × ${b} = …`, a * b, `${b} × ${a % 10} = ${b * (a % 10)}, viết ${b * (a % 10)}; ${b} × ${Math.floor(a / 10)} = ${b * Math.floor(a / 10)}, viết ${b * Math.floor(a / 10)}. Được ${a * b}.`); };
  const nhanN = () => { let a, b; do { a = r(12, 48); b = r(2, 6); } while (a * b > 99 || (a % 10) * b < 10); const dv = (a % 10) * b, nho = Math.floor(dv / 10); return go(`Đặt tính rồi tính: ${a} × ${b} = …`, a * b, `${b} × ${a % 10} = ${dv}, viết ${dv % 10} nhớ ${nho}; ${b} × ${Math.floor(a / 10)} = ${b * Math.floor(a / 10)}, thêm ${nho} là ${b * Math.floor(a / 10) + nho}. Được ${a * b}.`); };
  const nham = () => { const a = r(1, 4) * 10, b = r(2, Math.floor(90 / a)); return go(`Tính nhẩm: ${a} × ${b} = …`, a * b, `${a / 10} chục × ${b} = ${(a * b) / 10} chục.`); };
  const congNhan = () => { const a = r(11, 24), k = r(3, 4); return chon(`${Array(k).fill(a).join(" + ")} viết thành phép nhân là:`, `${a} × ${k}`, [`${a} + ${k}`, `${a} × ${k + 1}`, `${a} × ${k - 1}`], `Số ${a} được lấy ${k} lần.`); };
  const hop = () => { const a = r(11, 24), k = r(2, 4), [n, v] = mot([["hộp", "bút"], ["túi", "viên bi"], ["ngăn", "quyển sách"]]); return go(`Mỗi ${n} có ${a} ${v}. ${k} ${n} như thế có … ${v}.`, a * k, `${a} × ${k} = ${a * k}.`); };
  const trang = () => { const a = r(14, 32), n = r(2, 3); return go(`Mỗi ngày Nam đọc ${a} trang truyện. Sau ${n} ngày Nam đọc được … trang.`, a * n, `${a} × ${n} = ${a * n}.`); };
  const chuSoChe = () => { let a, b; do { a = r(12, 29); b = r(3, 6); } while (a * b > 99); return go(`Chữ số bị che: ${Math.floor(a / 10)}■ × ${b} = ${a * b}. Chữ số ■ là …`, a % 10, `${a * b} : ${b} = ${a}.`); };
  const haiBuocN = () => { const a = r(12, 24), k = r(3, 4), c = r(5, 15); return go(`Có ${k} thùng, mỗi thùng ${a} l nước, đã dùng ${c} l. Còn … l.`, a * k - c, `${a} × ${k} = ${a * k}; ${a * k} − ${c} = ${a * k - c}.`); };
  const lonNhat = () => { const g = r(2, 4); return go(`Số lớn nhất có hai chữ số giống nhau nhân với ${g} mà tích vẫn bé hơn 100 là …`, Math.floor(99 / g / 11) * 11, `Thử các số 11, 22, 33, …: số lớn nhất là ${Math.floor(99 / g / 11) * 11} vì ${Math.floor(99 / g / 11) * 11} × ${g} < 100.`); };
  const gio = () => { const a = r(11, 18), k = r(3, 5); return go(`Đan một chiếc mũ len cần ${a} giờ. Đan ${k} chiếc như vậy cần … giờ.`, a * k, `${a} × ${k} = ${a * k}.`); };
  bai(23, {
    mucTieu: ["Đặt tính và nhân số có hai chữ số với số có một chữ số (không nhớ, có nhớ).", "Nhân nhẩm số tròn chục.", "Giải toán bằng phép nhân."],
    truyen: ["Bác Ong Chúa mở xưởng đóng hộp mật ong.", "Mỗi thùng xếp 12 hũ, mà có tới 3, 4 thùng liền.", "Đếm từng hũ thì mật chảy hết mất.", "Con học nhân số có hai chữ số để đếm hũ mật giúp bác nhé!"],
    hinh: "🐝🍯📦",
    hoi: ["Mỗi thùng 12 hũ, 3 thùng có bao nhiêu hũ?", ["12 × 3.", "12 + 3.", "12 − 3."]],
    manh: [["✖️", "Nhân không nhớ", ["Đặt tính, nhân từ phải sang trái.", "12 × 3: 3 × 2 = 6, viết 6; 3 × 1 = 3, viết 3. Được 36."]], ["➕", "Nhân có nhớ", ["26 × 3: 3 × 6 = 18, viết 8 nhớ 1.", "3 × 2 = 6, thêm 1 bằng 7, viết 7. Được 78."]], ["⚡", "Nhẩm số tròn chục", ["30 × 3: 3 chục × 3 = 9 chục, tức là 90."]]],
    de: [nhanKN, nham, nhanN, nhanKN, congNhan, nhanN],
    vua: [nhanN, hop, trang, nhanN, gio, hop],
    kho: [haiBuocN, chuSoChe, lonNhat, chuSoChe, haiBuocN, gio],
    tt: [() => noi("Nối phép tính với kết quả.", [["12 × 3", 36], ["22 × 4", 88], ["30 × 3", 90], ["26 × 3", 78]], "Đặt tính và nhân từ hàng đơn vị."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["11 × 2", "13 × 3", "24 × 2", "18 × 4"], "22 < 39 < 48 < 72."), () => nhom("Phép nhân nào phải nhớ?", ["Có nhớ", "Không nhớ"], ["28 × 3", "45 × 2", "24 × 4"], ["12 × 3", "22 × 4", "31 × 2"], "Có nhớ khi nhân hàng đơn vị được từ 10 trở lên.")],
    ds: [["12 × 3 = 36", true, "3 × 2 = 6, 3 × 1 = 3."], ["26 × 3 = 68", false, "26 × 3 = 78, nhớ 1 sang hàng chục."], ["40 × 2 = 80", true, "4 chục × 2 = 8 chục."], ["45 × 2 = 80", false, "45 × 2 = 90."], ["14 + 14 = 14 × 2", true, "Số 14 lấy 2 lần."], ["23 × 3 = 66", false, "23 × 3 = 69."], ["28 × 3 = 84", true, "3 × 8 = 24 viết 4 nhớ 2; 3 × 2 + 2 = 8."], ["Nhân số có hai chữ số thì làm từ hàng chục trước.", false, "Làm từ hàng đơn vị."], ["11 × 6 = 66", true, "Đúng."], ["30 × 3 = 33", false, "30 × 3 = 90."]],
    lat: [["12 × 3", "36"], ["23 × 2", "46"], ["31 × 3", "93"], ["40 × 2", "80"], ["26 × 3", "78"], ["19 × 5", "95"]],
    mo: ["Trong phép 26 × 3, chữ số “nhớ 1” là 1 gì?", "Là 1 chục: 3 × 6 đơn vị = 18 đơn vị, gồm 1 chục và 8 đơn vị."],
    doi: [() => go("Mỗi vỉ trứng có 10 quả. Mẹ mua 3 vỉ, có … quả.", 30, "10 × 3 = 30."), () => go("Con tiết kiệm mỗi tuần 15 nghìn đồng. Sau 4 tuần có … nghìn đồng.", 60, "15 × 4 = 60."), () => go("Một tiết học 35 phút. 2 tiết là … phút.", 70, "35 × 2 = 70.")],
    boMe: ["Đếm đồ theo hàng", "Con tìm đồ xếp đều hàng (vỉ trứng, hộp sữa, gạch lát) rồi tính bằng phép nhân.", ["Con viết được phép nhân.", "Con đặt tính đúng.", "Con đếm lại để kiểm tra."]]
  });

  // ===== Bài 24: Gấp một số lên một số lần =====
  const gap = () => { const a = r(3, 12), k = r(2, 7); return go(`Gấp ${a} lên ${k} lần được …`, a * k, `Gấp lên nhiều lần thì nhân: ${a} × ${k} = ${a * k}.`); };
  const them = () => { const a = r(3, 12), k = r(2, 7); return go(`Thêm ${k} đơn vị vào ${a} được …`, a + k, `Thêm thì cộng: ${a} + ${k} = ${a + k}.`); };
  const themGap = () => { const a = r(3, 12), k = r(3, 6); return chon(`Số ${a} thêm ${k} đơn vị và số ${a} gấp ${k} lần lần lượt là:`, `${a + k} và ${a * k}`, [`${a * k} và ${a + k}`, `${a + k} và ${a + k}`, `${a * k} và ${a * k}`], "Thêm thì cộng, gấp thì nhân."); };
  const loiGap = () => { const a = r(3, 12), k = r(2, 5), [x, y] = hai(), v = mot(["con tem", "viên bi", "nhãn vở", "bông hoa"]); return go(`${x} có ${a} ${v}. ${y} có số ${v} gấp ${k} lần ${x}. ${y} có … ${v}.`, a * k, `${a} × ${k} = ${a * k}.`); };
  const tuoi = () => { const a = r(5, 9), k = r(4, 7); return go(`Năm nay con ${a} tuổi, tuổi bố gấp ${k} lần tuổi con. Bố … tuổi.`, a * k, `${a} × ${k} = ${a * k}.`); };
  const caHai = () => { const a = r(4, 12), k = r(2, 4), [x, y] = hai(); return go(`${x} có ${a} quyển truyện, ${y} có gấp ${k} lần ${x}. Cả hai bạn có … quyển.`, a * k + a, `${y}: ${a} × ${k} = ${a * k}; cả hai: ${a} + ${a * k} = ${a * k + a}.`); };
  const nhieuHonG = () => { const a = r(3, 9), k = r(3, 6); return go(`Hàng trên có ${a} cái ghế, hàng dưới gấp ${k} lần hàng trên. Hàng dưới nhiều hơn hàng trên … cái.`, a * (k - 1), `Hàng dưới ${a * k}; ${a * k} − ${a} = ${a * (k - 1)}.`); };
  const banNam = () => { const nu = r(5, 12), k = r(2, 4); return go(`Có ${nu} bạn nữ, số bạn nam gấp ${k} lần số bạn nữ. Có tất cả … bạn.`, nu * (k + 1), `Nam ${nu * k}; tất cả ${nu * k} + ${nu} = ${nu * (k + 1)}.`); };
  const nguoc = () => { const a = r(3, 9), k = r(2, 6); return go(`Một số gấp lên ${k} lần thì được ${a * k}. Số đó là …`, a, `Làm ngược lại: ${a * k} : ${k} = ${a}.`); };
  const chuoi = () => { const q = r(3, 9), k = r(2, 5), c = r(2, 12); return go(`Gấp ${q} lên ${k} lần rồi thêm ${c}. Kết quả là …`, q * k + c, `${q} × ${k} = ${q * k}; ${q * k} + ${c} = ${q * k + c}.`); };
  bai(24, {
    mucTieu: ["Biết gấp một số lên nhiều lần bằng phép nhân.", "Phân biệt “gấp … lần” và “thêm … đơn vị”.", "Giải toán về gấp lên nhiều lần."],
    truyen: ["Cô Ohmin trồng một cây đậu thần trong vườn.", "Hôm đầu cây cao 3 gang, vài hôm sau đã gấp 4 lần.", "Bạn Sâu bảo cây chỉ thêm 4 gang thôi, bạn Kiến cãi lại.", "Con phân xử xem ai đúng nhé!"],
    hinh: "🌱🪜🌳",
    hoi: ["Lan có 3 cái kẹo, Nam có gấp 4 lần Lan. Nam có mấy cái?", ["3 × 4 = 12 cái.", "3 + 4 = 7 cái.", "4 − 3 = 1 cái."]],
    manh: [["🔼", "Gấp lên nhiều lần", ["Muốn gấp một số lên nhiều lần, lấy số đó nhân với số lần.", "3 gấp 4 lần: 3 × 4 = 12."]], ["⚠️", "Gấp khác thêm", ["3 gấp 4 lần là 12.", "3 thêm 4 đơn vị là 7."]], ["📊", "Vẽ sơ đồ", ["Số bé là 1 đoạn thẳng.", "Số lớn gồm nhiều đoạn bằng đoạn đó."]]],
    de: [gap, them, themGap, gap, loiGap, gap],
    vua: [loiGap, tuoi, caHai, chuoi, loiGap, tuoi],
    kho: [nhieuHonG, banNam, nguoc, nhieuHonG, banNam, nguoc],
    tt: [() => noi("Nối yêu cầu với kết quả.", [["5 gấp 3 lần", 15], ["5 thêm 3", 8], ["6 gấp 4 lần", 24], ["6 thêm 4", 10]], "Gấp thì nhân, thêm thì cộng."), () => nhom("Làm phép nhân hay phép cộng?", ["Phép NHÂN", "Phép CỘNG"], ["gấp 4 lần", "gấp 7 lần", "gấp đôi"], ["thêm 4 đơn vị", "nhiều hơn 5", "thêm vào 9"], "“Gấp” làm phép nhân; “thêm, nhiều hơn” làm phép cộng."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["4 thêm 3", "4 gấp 3 lần", "4 gấp 5 lần", "4 gấp 8 lần"], "7 < 12 < 20 < 32.")],
    ds: [["Gấp 6 lên 3 lần được 18.", true, "6 × 3 = 18."], ["Gấp 7 lên 5 lần được 30.", false, "7 × 5 = 35."], ["Thêm 3 đơn vị vào 6 được 9.", true, "6 + 3 = 9."], ["Thêm 3 đơn vị vào 6 được 18.", false, "Đó là gấp 3 lần."], ["Gấp đôi 25 là 50.", true, "25 × 2 = 50."], ["Gấp một số lên 1 lần thì được số lớn hơn.", false, "Gấp 1 lần vẫn là số đó."], ["8 gấp 4 lần là 32.", true, "8 × 4 = 32."], ["9 gấp 6 lần là 15.", false, "9 × 6 = 54."], ["Gấp một số lên nhiều lần thì làm phép nhân.", true, "Đúng."], ["Gấp 0 lên 5 lần được 5.", false, "0 × 5 = 0."]],
    lat: [["3 gấp 4 lần", "12"], ["5 gấp 6 lần", "30"], ["7 gấp 2 lần", "14"], ["9 gấp 3 lần", "27"], ["6 thêm 6", "12 "], ["8 gấp 5 lần", "40"]],
    mo: ["“Gấp 3 lần” và “nhiều hơn 3” khác nhau thế nào? Cho ví dụ.", "Với số 5: gấp 3 lần là 15 (5 + 5 + 5); nhiều hơn 3 là 8 (5 + 3)."],
    doi: [() => go("Con uống 2 cốc nước buổi sáng, cả ngày uống gấp 4 lần. Cả ngày con uống … cốc.", 8, "2 × 4 = 8."), () => go("Em 4 tuổi, anh gấp 2 lần tuổi em. Anh … tuổi.", 8, "4 × 2 = 8."), () => go("Cây bút dài 15 cm, cái bàn dài gấp 8 lần. Bàn dài … cm.", 120, "15 × 8 = 120.")],
    boMe: ["Đố “gấp” hay “thêm”", "Bố mẹ nói một số và một yêu cầu, con làm bằng đồ vật.", ["Con xếp đúng khi “gấp”.", "Con xếp đúng khi “thêm”.", "Con nói được phép tính."]]
  });

  // ===== Bài 25: Phép chia hết, phép chia có dư =====
  const duBa = () => { const b = r(2, 9), q = r(2, 9), d = r(1, b - 1); return [b, q, d, b * q + d]; };
  const timDu = () => { const [b, q, d, a] = duBa(); return go(`${a} : ${b} được thương ${q}, số dư là …`, d, `${b} × ${q} = ${b * q}; ${a} − ${b * q} = ${d}.`); };
  const timThuong = () => { const [b, q, d, a] = duBa(); return go(`${a} : ${b} = … (dư ${d})`, q, `${b} × ${q} = ${b * q}, còn thừa ${d}.`); };
  const hetDu = () => { const b = r(3, 9), q = r(2, 9), du = mot([0, r(1, b - 1)]); return chon(`Phép chia ${b * q + du} : ${b} là:`, du ? "phép chia có dư" : "phép chia hết", [du ? "phép chia hết" : "phép chia có dư"], du ? `${b * q + du} : ${b} = ${q} dư ${du}.` : `${b * q} : ${b} = ${q}, không thừa.`); };
  const duLonNhat = () => { const b = r(3, 9); return go(`Trong phép chia cho ${b}, số dư lớn nhất có thể là …`, b - 1, `Số dư luôn bé hơn số chia ${b}.`); };
  const thuLai = () => { const [b, q, d, a] = duBa(); return go(`Một phép chia cho ${b} có thương ${q}, dư ${d}. Số bị chia là …`, a, `Số bị chia = ${q} × ${b} + ${d} = ${a}.`); };
  const thuyen = () => { const b = r(3, 6), q = r(4, 9), d = r(1, b - 1); return go(`Có ${b * q + d} khách, mỗi thuyền chở nhiều nhất ${b} người. Cần ít nhất … thuyền.`, q + 1, `${b * q + d} : ${b} = ${q} dư ${d}; ${d} người còn lại cần thêm 1 thuyền.`); };
  const xepDia = () => { const b = r(3, 8), q = r(3, 9), d = r(1, b - 1); return go(`Chia ${b * q + d} quả cam vào các đĩa, mỗi đĩa ${b} quả. Được nhiều nhất … đĩa đầy.`, q, `${b * q + d} : ${b} = ${q} dư ${d}.`); };
  const lonNhatDu = () => { const b = r(3, 8), q = r(3, 9); return go(`Phép chia cho ${b} có thương ${q} và số dư lớn nhất. Số bị chia là …`, b * q + b - 1, `Số dư lớn nhất là ${b - 1}: ${q} × ${b} + ${b - 1} = ${b * q + b - 1}.`); };
  const lich = () => { const thu = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"], i = r(0, 6), n = r(9, 30); return chon(`Hôm nay là ${thu[i]}. Sau ${n} ngày nữa là:`, thu[(i + n) % 7], [thu[(i + n + 1) % 7], thu[(i + n + 6) % 7], thu[(i + n + 3) % 7]], `${n} : 7 = ${Math.floor(n / 7)} dư ${n % 7}: đếm thêm ${n % 7} ngày.`); };
  bai(25, {
    mucTieu: ["Phân biệt phép chia hết và phép chia có dư.", "Biết số dư luôn bé hơn số chia.", "Giải toán có dư trong thực tế."],
    truyen: ["Cô Ohmin có 7 cái bánh ngọt, muốn chia cho 2 bạn Chồn.", "Chia mãi mà vẫn thừa ra một cái.", "Hai bạn nhìn cái bánh thừa, không ai chịu nhường.", "Con cùng cô tìm hiểu phép chia có dư nhé!"],
    hinh: "🧁🧁🧁❓",
    hoi: ["Chia 7 cái bánh cho 2 bạn thì thế nào?", ["Mỗi bạn 3 cái, còn thừa 1.", "Mỗi bạn 4 cái.", "Không chia được."]],
    manh: [["✅", "Chia hết", ["8 : 2 = 4, không còn thừa. Đó là phép chia hết."]], ["➗", "Chia có dư", ["7 : 2 = 3 (dư 1).", "Đọc là: bảy chia hai bằng ba, dư một."]], ["⚠️", "Nhớ về số dư", ["Số dư luôn bé hơn số chia.", "Thử lại: thương × số chia + số dư = số bị chia."]]],
    de: [timDu, timThuong, hetDu, timDu, duLonNhat, hetDu],
    vua: [thuLai, xepDia, timDu, thuyen, xepDia, thuLai],
    kho: [lonNhatDu, thuyen, lich, lonNhatDu, lich, thuyen],
    tt: [() => noi("Nối phép chia với kết quả.", [["7 : 2", "3 dư 1"], ["17 : 5", "3 dư 2"], ["29 : 7", "4 dư 1"], ["38 : 5", "7 dư 3"]], "Tìm số lớn nhất nhân vào mà không vượt quá."), () => nhom("Chia hết hay có dư?", ["Chia hết", "Có dư"], ["30 : 6", "42 : 7", "27 : 9"], ["18 : 5", "41 : 5", "23 : 3"], "Chia hết khi không còn thừa."), () => xep("Xếp theo số dư từ BÉ đến LỚN.", ["12 : 4", "13 : 4", "14 : 4", "15 : 4"], "Số dư lần lượt 0, 1, 2, 3.")],
    ds: [["7 : 2 = 3 (dư 1)", true, "2 × 3 + 1 = 7."], ["15 : 4 = 2 (dư 7)", false, "Số dư phải bé hơn 4: 15 : 4 = 3 dư 3."], ["20 : 5 là phép chia hết.", true, "20 : 5 = 4."], ["23 : 3 = 7 (dư 2)", true, "3 × 7 + 2 = 23."], ["Số dư có thể bằng số chia.", false, "Số dư bé hơn số chia."], ["Trong phép chia cho 6, số dư lớn nhất là 5.", true, "6 − 1 = 5."], ["45 : 8 = 5 (dư 3)", false, "8 × 5 = 40, dư 5."], ["34 : 4 = 8 (dư 2)", true, "4 × 8 + 2 = 34."], ["Phép chia có số dư bằng 0 là phép chia hết.", true, "Đúng."], ["30 : 7 = 4 (dư 1)", false, "7 × 4 = 28, dư 2."]],
    lat: [["7 : 2", "3 dư 1"], ["17 : 5", "3 dư 2"], ["29 : 7", "4 dư 1"], ["38 : 5", "7 dư 3"], ["26 : 3", "8 dư 2"], ["50 : 8", "6 dư 2"]],
    mo: ["Vì sao số dư phải bé hơn số chia?", "Vì nếu số dư bằng hoặc lớn hơn số chia thì còn chia thêm được cho mỗi phần một cái nữa."],
    doi: [() => go("Con có 17 viên bi, chia vào các túi 5 viên. Còn thừa … viên.", 2, "17 = 5 × 3 + 2."), () => go("31 bạn ngồi bàn đôi. Cần ít nhất … bàn.", 16, "31 : 2 = 15 dư 1, thêm 1 bàn."), () => go("25 quyển vở chia đều cho 4 tổ, còn dư … quyển.", 1, "25 = 4 × 6 + 1.")],
    boMe: ["Chia kẹo thật", "Con chia một nắm kẹo cho cả nhà rồi nói số dư.", ["Con chia đều.", "Con nói đúng thương và số dư.", "Con thấy số dư bé hơn số người."]]
  });

  // ===== Bài 26: Chia số có hai chữ số cho số có một chữ số =====
  const chiaHet = () => { const b = r(2, 6), q = r(11, Math.floor(99 / b)); return go(`Đặt tính rồi tính: ${b * q} : ${b} = …`, q, `Chia từ hàng chục. Thử lại: ${q} × ${b} = ${b * q}.`); };
  const chiaNham = () => { const b = r(2, 4), q = r(1, Math.floor(9 / b)) * 10; return go(`Tính nhẩm: ${b * q} : ${b} = …`, q, `${(b * q) / 10} chục : ${b} = ${q / 10} chục.`); };
  const chiaDu = () => { const b = r(3, 7), q = r(11, Math.floor(90 / b)), d = r(1, b - 1); return go(`${b * q + d} : ${b} = … (dư ${d})`, q, `${q} × ${b} + ${d} = ${b * q + d}.`); };
  const tichMat = () => { const b = r(3, 5), q = r(11, Math.floor(99 / b)); return go(`… × ${b} = ${b * q}`, q, `${b * q} : ${b} = ${q}.`); };
  const ke = () => { const b = r(3, 6), q = r(11, Math.floor(96 / b)); return go(`Nam chia đều ${b * q} quyển truyện vào ${b} ngăn. Mỗi ngăn … quyển.`, q, `${b * q} : ${b} = ${q}.`); };
  const keoDu = () => { const b = r(3, 6), q = r(11, 14), d = r(1, b - 1); return go(`Chia đều ${b * q + d} cái kẹo cho ${b} bạn, còn dư … cái.`, d, `${b * q + d} : ${b} = ${q} dư ${d}.`); };
  const suat = () => { const q = r(12, 29), d = r(1, 2); return go(`Có ${3 * q + d} quả cam, mỗi suất 3 quả. Được nhiều nhất … suất.`, q, `${3 * q + d} : 3 = ${q} dư ${d}.`); };
  const thuyenNam = () => { const b = 5, q = r(5, 12), d = r(1, 4); return go(`${b * q + d} khách đi thuyền, mỗi thuyền chở 5 người. Cần ít nhất … thuyền.`, q + 1, `${b * q + d} : 5 = ${q} dư ${d}, thêm 1 thuyền.`); };
  const motPhan = () => { const b = r(2, 6), q = r(11, Math.floor(96 / b)); return go(`1/${b} của ${b * q} m là … m.`, q, `${b * q} : ${b} = ${q}.`); };
  const dungSaiC = () => { const b = r(3, 6), q = r(12, Math.floor(90 / b)), d = r(1, b - 1), dung = Math.random() < 0.5; return chon(`Bạn Sóc tính: ${b * q + d} : ${b} = ${dung ? q : q - 1} (dư ${dung ? d : d + b}). Đúng hay sai?`, dung ? "Đúng" : "Sai", [dung ? "Sai" : "Đúng"], dung ? `${q} × ${b} + ${d} = ${b * q + d}.` : `Số dư ${d + b} lớn hơn số chia ${b}, phải chia thêm.`); };
  bai(26, {
    mucTieu: ["Đặt tính và chia số có hai chữ số cho số có một chữ số.", "Nhẩm chia số tròn chục.", "Giải toán chia đều, chia theo nhóm."],
    truyen: ["Thư viện khu rừng vừa được tặng một xe đầy sách.", "Cô Ohmin phải xếp đều sách vào các ngăn kệ.", "Sách nhiều quá, phát từng quyển thì tối mất.", "Con chia từ hàng chục đến hàng đơn vị giúp cô nhé!"],
    hinh: "📚🦉🗄️",
    hoi: ["48 quyển vở chia đều cho 4 tổ. Con chia thế nào?", ["Chia hàng chục trước, rồi hàng đơn vị.", "Phát từng quyển.", "Lấy 48 − 4."]],
    manh: [["➗", "Chia từ hàng chục", ["48 : 4: 4 chia 4 được 1, viết 1.", "Hạ 8; 8 chia 4 được 2, viết 2. Kết quả 12."]], ["🔁", "Có dư ở hàng chục", ["72 : 3: 7 chia 3 được 2, dư 1.", "Hạ 2 được 12; 12 chia 3 được 4. Kết quả 24."]], ["✔️", "Thử lại", ["Thương × số chia + số dư = số bị chia."]]],
    de: [chiaHet, chiaNham, chiaHet, chiaNham, tichMat, chiaHet],
    vua: [chiaDu, ke, keoDu, motPhan, chiaHet, ke],
    kho: [suat, thuyenNam, dungSaiC, suat, thuyenNam, dungSaiC],
    tt: [() => noi("Nối phép chia với thương.", [["48 : 4", 12], ["72 : 3", 24], ["80 : 2", 40], ["96 : 3", 32]], "Chia từ hàng chục."), () => xep("Xếp thương từ BÉ đến LỚN.", ["55 : 5", "84 : 4", "93 : 3", "82 : 2"], "11 < 21 < 31 < 41."), () => nhom("Thương lớn hơn 20 hay bé hơn 20?", ["Bé hơn 20", "Lớn hơn 20"], ["46 : 4", "55 : 5", "72 : 6"], ["88 : 2", "69 : 3", "90 : 3"], "Tính thương rồi so với 20.")],
    ds: [["46 : 2 = 23", true, "4 : 2 = 2, 6 : 2 = 3."], ["55 : 5 = 10", false, "55 : 5 = 11."], ["80 : 2 = 40", true, "8 chục : 2 = 4 chục."], ["96 : 3 = 23", false, "96 : 3 = 32."], ["84 : 4 = 21", true, "Đúng."], ["63 : 3 = 22", false, "63 : 3 = 21."], ["72 : 3 = 24", true, "24 × 3 = 72."], ["58 : 2 = 24", false, "58 : 2 = 29."], ["Chia số có hai chữ số thì chia từ hàng chục trước.", true, "Đúng."], ["65 : 4 = 16 (dư 2)", false, "16 × 4 = 64, dư 1."]],
    lat: [["84 : 4", "21"], ["69 : 3", "23"], ["48 : 2", "24"], ["55 : 5", "11"], ["72 : 3", "24 "], ["96 : 3", "32"]],
    mo: ["Chia 72 : 3, sau khi chia hàng chục còn dư 1. Số 1 đó là gì?", "Là 1 chục còn thừa; gộp với 2 đơn vị thành 12 đơn vị rồi chia tiếp."],
    doi: [() => go("Con đọc cuốn sách 60 trang trong 4 ngày như nhau. Mỗi ngày … trang.", 15, "60 : 4 = 15."), () => go("Mẹ xếp 36 cái bánh vào 3 hộp bằng nhau. Mỗi hộp … cái.", 12, "36 : 3 = 12."), () => go("Một tuần 7 ngày, 42 ngày là … tuần.", 6, "42 : 7 = 6.")],
    boMe: ["Chia bài thật đều", "Con chia một bộ thẻ cho cả nhà rồi kiểm tra bằng phép nhân.", ["Con chia đều.", "Con đặt tính chia đúng.", "Con thử lại bằng phép nhân."]]
  });

  // ===== Bài 27: Giảm một số đi một số lần =====
  const giam = () => { const k = r(2, 7), q = r(3, 12); return go(`Giảm ${k * q} đi ${k} lần được …`, q, `Giảm đi nhiều lần thì chia: ${k * q} : ${k} = ${q}.`); };
  const bot = () => { const k = r(2, 7), q = r(3, 12); return go(`Bớt ${k} đơn vị từ ${k * q} được …`, k * q - k, `Bớt thì trừ: ${k * q} − ${k} = ${k * q - k}.`); };
  const gapGiam = () => { const k = r(2, 6), q = r(3, 12), giamQ = mot([true, false]); return chon(`Số ${giamQ ? k * q : q} ${giamQ ? "…" : "…"} ${k} lần thì được ${giamQ ? q : k * q}. Điền chữ nào?`, giamQ ? "giảm đi" : "gấp lên", [giamQ ? "gấp lên" : "giảm đi"], giamQ ? "Kết quả bé đi nên là giảm." : "Kết quả lớn lên nên là gấp."); };
  const camHong = () => { const q = r(12, 30); return go(`Bác Bình thu ${q * 3} kg cam. Sau khi cam hỏng, số còn lại giảm đi 3 lần. Còn lại … kg.`, q, `${q * 3} : 3 = ${q}.`); };
  const giayMau = () => { const k = r(3, 6), q = r(5, 9); return go(`Mai có ${k * q} tờ giấy màu. Sau giờ thủ công, số giấy giảm đi ${k} lần. Mai còn … tờ.`, q, `${k * q} : ${k} = ${q}.`); };
  const daDung = () => { const k = r(2, 6), q = r(4, 12), [x] = hai(); return go(`${x} có ${k * q} cái kẹo, ăn một ít thì số kẹo giảm đi ${k} lần. ${x} đã ăn … cái.`, k * q - q, `Còn ${k * q} : ${k} = ${q}; đã ăn ${k * q} − ${q} = ${k * q - q}.`); };
  const muiGo = () => { const x = r(5, 9); return go(`Mũi người gỗ dài ${x * 4} cm. Mỗi lần nói thật, mũi giảm đi 2 lần. Nói thật 2 lần thì mũi dài … cm.`, x, `${x * 4} : 2 = ${x * 2}; ${x * 2} : 2 = ${x}.`); };
  const chuoi5 = () => { const k = r(2, 5), q = r(4, 9), m = r(2, 4); return go(`Giảm ${k * q} đi ${k} lần rồi gấp lên ${m} lần. Kết quả là …`, q * m, `${k * q} : ${k} = ${q}; ${q} × ${m} = ${q * m}.`); };
  const nguoc5 = () => { const k = r(2, 6), q = r(4, 12); return go(`Một số giảm đi ${k} lần thì được ${q}. Số đó là …`, k * q, `Làm ngược lại: ${q} × ${k} = ${k * q}.`); };
  bai(27, {
    mucTieu: ["Biết giảm một số đi nhiều lần bằng phép chia.", "Phân biệt “giảm đi … lần” và “bớt đi … đơn vị”.", "Phân biệt gấp và giảm."],
    truyen: ["Bạn Voi uống nhầm thuốc thần của bác phù thuỷ Cóc.", "Người bạn ấy cứ nhỏ đi, giảm mấy lần liền.", "Muốn pha thuốc giải, phải biết chính xác bạn ấy còn bao nhiêu.", "Con tính cùng cô để cứu bạn Voi nhé!"],
    hinh: "🐘🧪🐭",
    hoi: ["Giảm 12 đi 3 lần và bớt 12 đi 3, kết quả có giống nhau không?", ["Không: 4 và 9.", "Giống nhau.", "Con chưa biết."]],
    manh: [["🔽", "Giảm đi nhiều lần", ["Muốn giảm một số đi nhiều lần, lấy số đó chia cho số lần.", "12 giảm 3 lần: 12 : 3 = 4."]], ["⚠️", "Giảm khác bớt", ["12 giảm đi 3 lần là 4.", "12 bớt đi 3 đơn vị là 9."]], ["🔁", "Gấp và giảm", ["Gấp thì nhân, giảm thì chia."]]],
    de: [giam, bot, giam, gapGiam, giam, bot],
    vua: [camHong, giayMau, chuoi5, gapGiam, giayMau, camHong],
    kho: [daDung, muiGo, nguoc5, daDung, muiGo, nguoc5],
    tt: [() => noi("Nối yêu cầu với kết quả.", [["24 giảm 3 lần", 8], ["24 bớt 3", 21], ["36 giảm 6 lần", 6], ["36 bớt 6", 30]], "Giảm thì chia, bớt thì trừ."), () => nhom("Làm phép chia hay phép trừ?", ["Phép CHIA", "Phép TRỪ"], ["giảm 4 lần", "giảm một nửa", "giảm 7 lần"], ["bớt 4", "ít hơn 5 đơn vị", "lấy đi 6"], "“Giảm … lần” làm phép chia."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["48 giảm 8 lần", "48 giảm 4 lần", "48 giảm 2 lần", "48 bớt 2"], "6 < 12 < 24 < 46.")],
    ds: [["Giảm 12 đi 3 lần được 4.", true, "12 : 3 = 4."], ["Giảm 30 đi 5 lần được 25.", false, "30 : 5 = 6."], ["Bớt 3 từ 12 được 9.", true, "12 − 3 = 9."], ["Giảm 42 đi 6 lần được 36.", false, "Đó là bớt 6. Giảm 6 lần được 7."], ["Gấp và giảm là hai việc ngược nhau.", true, "Gấp nhân, giảm chia."], ["Giảm 64 đi 8 lần được 9.", false, "64 : 8 = 8."], ["Giảm một nửa là giảm 2 lần.", true, "Đúng."], ["Giảm một số đi nhiều lần thì làm phép trừ.", false, "Làm phép chia."], ["81 giảm 9 lần là 9.", true, "81 : 9 = 9."], ["Gấp 6 lên 2 lần rồi giảm 2 lần được 12.", false, "Được 6."]],
    lat: [["12 giảm 3 lần", "4"], ["30 giảm 5 lần", "6"], ["42 giảm 6 lần", "7"], ["64 giảm 8 lần", "8"], ["81 giảm 9 lần", "9"], ["50 giảm 5 lần", "10"]],
    mo: ["Gấp một số lên 4 lần rồi giảm đi 4 lần thì được gì? Vì sao?", "Được lại số ban đầu, vì nhân 4 rồi chia 4."],
    doi: [() => go("Con xem ti vi 60 phút, hôm sau giảm 2 lần. Hôm sau xem … phút.", 30, "60 : 2 = 30."), () => go("Áo len cũ 80 nghìn, giảm giá còn một nửa: … nghìn.", 40, "80 : 2 = 40."), () => go("Nhà dùng 24 túi ni lông một tuần, quyết tâm giảm 4 lần còn … túi.", 6, "24 : 4 = 6.")],
    boMe: ["Xếp đồ: gấp và giảm", "Con dùng que tính hoặc hạt đỗ để làm “gấp” và “giảm”.", ["Con giảm đúng số lần.", "Con phân biệt được với bớt.", "Con nêu được phép tính."]]
  });

  // ===== Bài 28: Bài toán giải bằng hai bước tính =====
  const nhieuHon = () => { const a = r(12, 40), b = r(3, 20), [x, y] = hai(); return go(`${x} có ${a} viên bi, ${y} có nhiều hơn ${x} ${b} viên. Cả hai có … viên.`, a * 2 + b, `Bước 1: ${y} có ${a} + ${b} = ${a + b}. Bước 2: cả hai ${a} + ${a + b} = ${a * 2 + b}.`); };
  const itHon = () => { const a = r(30, 60), b = r(5, 20); return go(`Ngăn trên có ${a} quyển sách, ngăn dưới ít hơn ${b} quyển. Cả hai ngăn có … quyển.`, a * 2 - b, `Ngăn dưới ${a} − ${b} = ${a - b}; cả hai ${a} + ${a - b} = ${a * 2 - b}.`); };
  const tho = () => { const a = r(3, 8), k = r(3, 5); return go(`Trong chuồng có ${a} con thỏ, ngoài sân gấp ${k} lần. Có tất cả … con.`, a * (k + 1), `Ngoài sân ${a * k}; tất cả ${a * k} + ${a} = ${a * (k + 1)}.`); };
  const can = () => { const can = r(4, 8), l = r(2, 5), dau = r(10, 30); return go(`Thùng có ${dau} l nước mắm, đổ thêm ${can} can, mỗi can ${l} l. Trong thùng có … l.`, dau + can * l, `${l} × ${can} = ${can * l}; ${dau} + ${can * l} = ${dau + can * l}.`); };
  const conLai = () => { const k = r(3, 5), a = r(10, 20), c = r(8, 25); return go(`Có ${k} hộp, mỗi hộp ${a} cái bút, đã phát ${c} cái. Còn … cái.`, k * a - c, `${a} × ${k} = ${k * a}; ${k * a} − ${c} = ${k * a - c}.`); };
  const chiaThem = () => { const k = r(3, 6), q = r(5, 12); return go(`Có ${k * q} bạn chia đều thành ${k} tổ, sau đó mỗi tổ thêm 2 bạn. Mỗi tổ có … bạn.`, q + 2, `${k * q} : ${k} = ${q}; ${q} + 2 = ${q + 2}.`); };
  const gapKhuc = () => { const a = r(14, 30), b = r(3, 10); return go(`Đường gấp khúc ABC có AB = ${a} cm, BC ngắn hơn AB ${b} cm. Độ dài ABC là … cm.`, a * 2 - b, `BC = ${a - b} cm; ABC = ${a} + ${a - b} = ${a * 2 - b}.`); };
  const buocDau = () => { const a = r(5, 12), b = r(3, 9); return chon(`“Lan có ${a} bông hoa, Mai nhiều hơn Lan ${b} bông. Hỏi cả hai có bao nhiêu bông?” Bước 1 con tìm gì?`, "Số hoa của Mai", ["Số hoa của Lan", "Số hoa cả hai ngay"], "Chưa biết số hoa của Mai nên phải tìm trước."); };
  const tuoi6 = () => { const mi = r(4, 7), h = r(2, 5), n = r(2, 4); return go(`Mi ${mi} tuổi, chị Mai hơn Mi ${h} tuổi. Sau ${n} năm nữa chị Mai … tuổi.`, mi + h + n, `Chị Mai bây giờ ${mi + h}; sau ${n} năm là ${mi + h + n}.`); };
  const gaNgong = () => { const g = r(2, 4), k = r(3, 5); return go(`Con gà nặng ${g} kg, con ngỗng nặng gấp ${k - 1} lần con gà. Cả hai con nặng … kg.`, g * k, `Ngỗng ${g * (k - 1)} kg; cả hai ${g * k} kg.`); };
  bai(28, {
    mucTieu: ["Nhận biết bài toán cần hai bước tính.", "Trình bày lời giải, phép tính, đáp số.", "Đặt được đề toán hai bước."],
    truyen: ["Trại thỏ của bác Dê đang rối tung lên.", "Trong chuồng mấy con, ngoài sân gấp mấy lần, bác đếm không xuể.", "Câu hỏi của bác không làm được bằng một phép tính.", "Con đi từng bước một, giúp bác Dê nhé!"],
    hinh: "🐇🐇🏡",
    hoi: ["Lan có 5 bông, Mai nhiều hơn 3 bông. Hỏi cả hai: con làm mấy bước?", ["Hai bước: tìm của Mai rồi cộng.", "Một bước 5 + 3.", "Không làm được."]],
    manh: [["1️⃣", "Bước 1", ["Tìm điều chưa biết mà câu hỏi cần đến."]], ["2️⃣", "Bước 2", ["Dùng kết quả bước 1 để trả lời câu hỏi."]], ["📝", "Trình bày", ["Mỗi bước: một lời giải, một phép tính.", "Cuối cùng ghi đáp số."]]],
    de: [buocDau, can, conLai, nhieuHon, buocDau, chiaThem],
    vua: [nhieuHon, itHon, tho, can, conLai, chiaThem],
    kho: [gapKhuc, tuoi6, gaNgong, gapKhuc, tuoi6, gaNgong],
    tt: [() => xep("Xếp các bước giải toán theo đúng thứ tự.", ["Đọc kĩ đề", "Tìm điều chưa biết (bước 1)", "Trả lời câu hỏi (bước 2)", "Ghi đáp số"], "Đọc, bước 1, bước 2, đáp số."), () => noi("Nối câu chữ với phép tính.", [["5 và thêm 3", "5 + 3"], ["gấp 3 lần 5", "5 × 3"], ["giảm 15 đi 3 lần", "15 : 3"], ["15 bớt 3", "15 − 3"]], "Đọc kĩ từ khoá."), () => nhom("Bài nào cần HAI bước?", ["Hai bước", "Một bước"], ["Hỏi cả hai khi mới biết một", "Mua 3 hộp rồi dùng bớt", "Gấp 4 lần rồi hỏi tất cả"], ["Mỗi hộp 6, 3 hộp mấy cái", "Có 9, cho 2, còn mấy", "Chia 12 cho 3 bạn"], "Cần hai bước khi phải tìm một số trung gian.")],
    ds: [["Bài toán hai bước có hai phép tính.", true, "Đúng."], ["Đáp số ghi sau bước 1.", false, "Ghi sau khi giải xong."], ["Có 5 hộp 10 bút, dùng 8 cái, còn 42 cái.", true, "50 − 8 = 42."], ["Lan 6 bi, Nam hơn 4 bi, cả hai có 10 bi.", false, "Nam 10; cả hai 16."], ["3 con thỏ, ngoài sân gấp 4 lần, tất cả 15 con.", true, "12 + 3 = 15."], ["Ngăn trên 20 quyển, dưới ít hơn 5, cả hai 25 quyển.", false, "20 + 15 = 35."], ["Mỗi bước giải cần một lời giải.", true, "Đúng."], ["24 bạn chia 4 tổ, mỗi tổ thêm 1 thì mỗi tổ 7 bạn.", true, "6 + 1 = 7."], ["Thùng 10 l, thêm 3 can 5 l được 18 l.", false, "10 + 15 = 25 l."], ["Đường gấp khúc 2 đoạn 15 cm và 10 cm dài 25 cm.", true, "15 + 10 = 25."]],
    lat: [["5 hộp 10 bút, dùng 8", "42"], ["20 và ít hơn 5, cả hai", "35"], ["3 thỏ, gấp 4 lần, tất cả", "15"], ["24 bạn 4 tổ, thêm 1", "7"], ["10 l thêm 3 can 5 l", "25"], ["6 bi và hơn 4 bi, cả hai", "16"]],
    mo: ["Con hãy đặt một bài toán hai bước về đồ vật trong nhà.", "Ví dụ: Nhà có 3 vỉ trứng, mỗi vỉ 10 quả, đã ăn 12 quả. Hỏi còn bao nhiêu quả?"],
    doi: [() => go("Con có 20 nghìn, mẹ cho thêm 30 nghìn, mua sách hết 35 nghìn. Còn … nghìn.", 15, "20 + 30 = 50; 50 − 35 = 15."), () => go("Mỗi ngày con đọc 12 trang, sách 50 trang. Sau 3 ngày còn … trang.", 14, "12 × 3 = 36; 50 − 36 = 14."), () => go("Bố hái 18 quả ổi, mẹ hái nhiều hơn 6 quả. Cả hai hái … quả.", 42, "24 + 18 = 42.")],
    boMe: ["Con đặt đề, bố mẹ giải", "Con đặt một bài toán hai bước rồi chấm lời giải của bố mẹ.", ["Đề của con đủ dữ kiện.", "Con nói được bước 1 tìm gì.", "Con kiểm tra được đáp số."]]
  });

  // ===== Bài 29: Luyện tập chung (chủ đề 4) =====
  bai(29, {
    mucTieu: ["Ôn nhân, chia trong phạm vi 100.", "Ôn gấp lên, giảm đi nhiều lần.", "Ôn bài toán hai bước."],
    truyen: ["Nông trại của cô Ohmin đến mùa thu hoạch.", "Sầu riêng năm nay sai gấp 3 lần năm ngoái.", "Phải đếm quả, chia sọt, chặt tre làm cọc.", "Con ra vườn giúp cô một tay nhé!"],
    hinh: "🌳🧺🦉",
    hoi: ["Năm ngoái 9 quả, năm nay gấp 3 lần là mấy quả?", ["27 quả.", "12 quả.", "3 quả."]],
    manh: [["✖️", "Nhân, chia", ["Nhân từ hàng đơn vị, chia từ hàng chục."]], ["🔼", "Gấp – giảm", ["Gấp thì nhân, giảm thì chia."]], ["📝", "Hai bước", ["Mỗi bước một lời giải."]]],
    de: [nhanN, chiaHet, nham, gap, giam, chiaNham],
    vua: [chiaDu, hop, chuoi, nhieuHon, camHong, caHai],
    kho: [suat, daDung, tuoi, banNam, gapKhuc, thuyen],
    tt: [() => noi("Nối phép tính với kết quả.", [["28 × 3", 84], ["84 : 4", 21], ["14 gấp 5 lần", 70], ["72 giảm 6 lần", 12]], "Tính từng phép."), () => nhom("Kết quả lớn hơn hay bé hơn 50?", ["Bé hơn 50", "Lớn hơn 50"], ["90 : 2", "12 × 3", "81 : 3"], ["16 × 4", "26 × 3", "30 × 2"], "Tính rồi so với 50."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["43 : 2", "64 : 2", "21 × 2", "29 × 3"], "21 dư 1 < 32 < 42 < 87.")],
    ds: [["50 × 2 = 100", true, "5 chục × 2 = 10 chục."], ["60 : 3 = 30", false, "60 : 3 = 20."], ["Giảm 72 đi 6 lần được 12.", true, "72 : 6 = 12."], ["Gấp 14 lên 7 lần được 21.", false, "14 × 7 = 98."], ["43 : 2 = 21 (dư 1)", true, "21 × 2 + 1 = 43."], ["73 : 3 = 24 (dư 2)", false, "24 × 3 = 72, dư 1."], ["Cây tre 19 m chặt đoạn 3 m được nhiều nhất 6 đoạn.", true, "19 : 3 = 6 dư 1."], ["29 × 3 = 67", false, "29 × 3 = 87."], ["47 kg gấp 2 lần là 94 kg.", true, "47 × 2 = 94."], ["32 : 2 = 12", false, "32 : 2 = 16."]],
    lat: [["28 × 3", "84"], ["84 : 7", "12"], ["14 gấp 5 lần", "70"], ["81 giảm 3 lần", "27"], ["54 : 3", "18"], ["29 × 3", "87"]],
    mo: ["Con hay nhầm “gấp” với “thêm” hay “giảm” với “bớt” không? Con nhớ bằng cách nào?", "Gấp, giảm đi với “lần” (nhân, chia). Thêm, bớt đi với “đơn vị” (cộng, trừ)."],
    doi: [() => go("Vườn có 4 hàng cam, mỗi hàng 12 cây. Có … cây.", 48, "12 × 4 = 48."), () => go("45 quả ổi chia vào 3 rổ. Mỗi rổ … quả.", 15, "45 : 3 = 15."), () => go("Hôm qua bán 17 kg rau, hôm nay gấp đôi. Cả hai ngày bán … kg.", 51, "34 + 17 = 51.")],
    boMe: ["Phiên chợ nhỏ", "Con bán hàng, bố mẹ mua nhiều món giống nhau, con tính tiền.", ["Con nhân đúng giá tiền.", "Con chia đều được hàng.", "Con giải được một bài hai bước."]]
  });
})();
