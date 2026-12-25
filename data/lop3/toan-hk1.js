// Toán 3 tập một – các bài học kì 1 còn lại. Tên bài, thứ tự, trang theo mục lục SGK; câu hỏi tự soạn,
// dạng nâng cao tham khảo "Hướng dẫn học Toán 3" (Archimedes) quyển 1, 2. Số đổi mỗi lần làm.
// Bài 13–44: bản SGK gia đình tải chỉ tới bài 12 nên phần này CHƯA đối chiếu từng trang.
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const lay = (ds) => ds[r(0, ds.length - 1)];
  const tron = (ds) => ds.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const lap = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const chon = (q, dung, sai, gt) => ({ k: "chon", q, o: [String(dung), ...sai.map(String)], a: 0, gt });
  const go = (q, a, gt) => ({ k: "go", q, a: [String(a)], gt });
  const ds = (q, dung, gt) => chon(q, dung ? "Đúng" : "Sai", [dung ? "Sai" : "Đúng"], gt);
  const so = (q, dung, gt, them = []) => {
    const s = new Set(them.filter((x) => x !== dung && x >= 0));
    for (const d of tron([1, -1, 2, -2, 10, -10, 3, 5])) if (s.size < 3 && dung + d >= 0) s.add(dung + d);
    return chon(q, dung, [...s].slice(0, 3), gt);
  };
  const ten = ["Lan", "Nam", "Mai", "Minh", "Hà", "Bình", "An", "Khoa"];
  const vat = ["quyển vở", "nhãn vở", "viên bi", "bông hoa", "quả cam", "con tem", "cái kẹo", "chiếc bút"];
  // trả về hai tên khác nhau
  const hai = () => tron(ten).slice(0, 2);

  // ---------- các loại câu dùng chung ----------
  const nhan = (b) => () => { const a = r(2, 10); return so(`${b} × ${a} = ?`, a * b, `${b} × ${a} = ${a * b}.`, [a * b + b, a * b - b]); };
  const chia = (b) => () => { const q = r(1, 10); return go(`${b * q} : ${b} = …`, q, `Vì ${b} × ${q} = ${b * q}.`); };
  const demThem = (b) => () => { const k = r(1, 7); return go(`Đếm thêm ${b}: ${k * b}, ${(k + 1) * b}, ${(k + 2) * b}, …`, (k + 3) * b, `Mỗi số hơn số trước ${b}.`); };
  const nhom = (b) => () => { const q = r(3, 10), v = lay(vat); return lay([
    () => go(`Mỗi hộp có ${b} ${v}. ${q} hộp có … ${v}.`, b * q, `${b} × ${q} = ${b * q}.`),
    () => go(`Chia đều ${b * q} ${v} vào ${b} hộp. Mỗi hộp có … ${v}.`, q, `${b * q} : ${b} = ${q}.`),
    () => go(`Có ${b * q} ${v}, xếp mỗi hộp ${b} cái. Xếp được … hộp.`, q, `${b * q} : ${b} = ${q}.`)
  ])(); };
  const thieuThuaSo = (b) => () => { const q = r(2, 10); return go(`… × ${b} = ${q * b}`, q, `${q * b} : ${b} = ${q}.`); };
  const haiPhep = (b) => () => { const q = r(2, 9), c = r(5, 40); return go(`${b} × ${q} + ${c} = …`, b * q + c, `Nhân trước: ${b} × ${q} = ${b * q}; rồi cộng ${c}.`); };
  const nhieuNhom = (b) => () => { const q = r(3, 8), them = r(2, b * 2), v = lay(vat), [x] = hai(); return go(`${x} có ${q} túi, mỗi túi ${b} ${v}, còn để riêng ${them} ${v}. ${x} có tất cả … ${v}.`, b * q + them, `${b} × ${q} = ${b * q}; ${b * q} + ${them} = ${b * q + them}.`); };
  const tichGiam = (b) => () => { const q = r(3, 9); return go(`Một tích có thừa số thứ nhất là ${b}, thừa số thứ hai là ${q}. Nếu thừa số thứ hai tăng thêm 1 thì tích tăng thêm … đơn vị.`, b, `Thêm một lần ${b} nữa.`); };

  const bang = (b) => ({
    mucTieu: [`Thuộc bảng nhân ${b}, bảng chia ${b}.`, `Dùng bảng ${b} để giải toán.`],
    khoiDong: [`Mỗi nhóm có ${b} bạn. Làm sao biết nhanh 4 nhóm có bao nhiêu bạn?`, [`Lấy ${b} nhân với 4.`, `Đếm thêm ${b} bốn lần.`, "Đếm từng bạn một."]],
    manh: [
      ["🔁", `Lập bảng nhân ${b}`, lap(10, (i) => `${b} × ${i + 1} = ${b * (i + 1)}`)],
      ["➗", `Từ bảng nhân suy ra bảng chia ${b}`, [`${b} × 4 = ${b * 4} nên ${b * 4} : ${b} = 4.`, `Số bị chia của bảng chia ${b} là: ${lap(10, (i) => b * (i + 1)).join(", ")}.`]],
      ["💡", "Mẹo nhớ", [`Muốn có kết quả tiếp theo, chỉ cần cộng thêm ${b}.`, `${b} × 7 = ${b} × 6 + ${b} = ${b * 7}.`]]
    ],
    de: [nhan(b), chia(b), demThem(b)], vua: [nhom(b), thieuThuaSo(b), haiPhep(b)], kho: [nhieuNhom(b), tichGiam(b), thieuThuaSo(b)],
    lat: lap(10, (i) => [`${b} × ${i + 1}`, String(b * (i + 1))])
  });

  // ---------- phép cộng, trừ, số đến 1 000 ----------
  const tramChuc = () => { const t = r(1, 9), c = r(0, 9), d = r(0, 9); return go(`Số gồm ${t} trăm, ${c} chục, ${d} đơn vị là …`, t * 100 + c * 10 + d); };
  const lienKe = () => { const n = r(101, 998), t = lay(["trước", "sau"]); return go(`Số liền ${t} của ${n} là …`, t === "trước" ? n - 1 : n + 1); };
  const soSanh = () => { const a = r(100, 999), b = lay([a + r(1, 9), a - r(1, 9), r(100, 999), a]); return chon(`Điền dấu: ${a} … ${b}`, a > b ? ">" : a < b ? "<" : "=", [">", "<", "="].filter((x) => x !== (a > b ? ">" : a < b ? "<" : "="))); };
  const cong = () => { const a = r(120, 560), b = r(105, 999 - a); return go(`Đặt tính rồi tính: ${a} + ${b} = …`, a + b, "Cộng từ hàng đơn vị, nhớ sang hàng bên trái."); };
  const tru = () => { const a = r(300, 999), b = r(105, a - 50); return go(`Đặt tính rồi tính: ${a} − ${b} = …`, a - b, `Thử lại: ${a - b} + ${b} = ${a}.`); };
  const nhieuHon = () => { const a = r(120, 400), b = r(15, 99), k = lay(["nhiều hơn", "ít hơn"]), kq = k === "nhiều hơn" ? a + b : a - b; return go(`Buổi sáng bán ${a} kg gạo, buổi chiều bán ${k} buổi sáng ${b} kg. Buổi chiều bán … kg.`, kq); };
  const caHai = () => { const a = r(120, 300), b = r(20, 90); return go(`Thùng thứ nhất có ${a} l dầu, thùng thứ hai nhiều hơn ${b} l. Cả hai thùng có … l dầu.`, a * 2 + b, `Thùng hai: ${a + b} l; cả hai: ${a} + ${a + b} = ${a * 2 + b}.`); };
  const timCong = () => { const x = r(100, 400), b = r(100, 400); return lay([
    () => go(`… + ${b} = ${x + b}`, x, `Số hạng = tổng − số hạng kia.`),
    () => go(`… − ${b} = ${x}`, x + b, `Số bị trừ = hiệu + số trừ.`),
    () => go(`${x + b} − … = ${x}`, b, `Số trừ = số bị trừ − hiệu.`)
  ])(); };
  const tongDoi = () => { const t = r(200, 600), d = r(12, 90), k = lay(["tăng", "giảm"]); return go(`Tổng của hai số là ${t}. Giữ nguyên một số hạng, ${k} số hạng kia ${d} đơn vị thì tổng mới là …`, k === "tăng" ? t + d : t - d, `Số hạng ${k} ${d} thì tổng cũng ${k} ${d}.`); };
  const hieuDoi = () => { const h = r(200, 500), a = r(12, 60), b = r(3, 20); return go(`Hiệu của hai số là ${h}. Tăng số bị trừ thêm ${a} và giảm số trừ đi ${b} thì hiệu mới là …`, h + a + b, `Hiệu tăng ${a} rồi tăng thêm ${b}: ${h} + ${a} + ${b}.`); };

  // ---------- tìm thành phần trong phép nhân, chia ----------
  const timNhan = () => { const b = r(2, 9), q = r(2, 10); return lay([
    () => go(`… × ${b} = ${b * q}`, q, `Thừa số = tích : thừa số kia.`),
    () => go(`… : ${b} = ${q}`, b * q, `Số bị chia = thương × số chia.`),
    () => go(`${b * q} : … = ${q}`, b, `Số chia = số bị chia : thương.`)
  ])(); };
  const timHaiBuoc = () => { const b = r(2, 7), q = r(3, 9), c = r(10, 40); return go(`Số cần tìm nhân với ${b} rồi cộng ${c} thì được ${b * q + c}. Số đó là …`, q, `${b * q + c} − ${c} = ${b * q}; ${b * q} : ${b} = ${q}.`); };

  // ---------- một phần mấy ----------
  const motPhan = () => { const b = r(2, 9), q = r(3, 10); return go(`1/${b} của ${b * q} là …`, q, `${b * q} : ${b} = ${q}.`); };
  const motPhanDV = () => { const b = r(2, 6), q = r(4, 12), dv = lay(["kg", "l", "m", "cm"]); return go(`1/${b} của ${b * q} ${dv} là … ${dv}.`, q, `${b * q} : ${b} = ${q}.`); };
  const conLai = () => { const b = r(3, 6), q = r(8, 30), v = lay(vat), [x] = hai(); return go(`${x} có ${b * q} ${v}, đã cho bạn 1/${b} số đó. ${x} còn … ${v}.`, b * q - q, `Cho ${b * q} : ${b} = ${q}; còn ${b * q} − ${q} = ${b * q - q}.`); };
  const caSoPhan = () => { const b = r(2, 4), q = r(6, 15); return go(`Vải xanh dài ${b * q} m, vải đỏ dài bằng 1/${b} vải xanh. Cả hai tấm dài … m.`, b * q + q, `Vải đỏ ${q} m; cả hai ${b * q} + ${q} = ${b * q + q}.`); };
  const nhanDienPhan = () => { const b = r(2, 9); return chon(`Chia một cái bánh thành ${b} phần bằng nhau, lấy 1 phần. Đó là:`, `1/${b} cái bánh`, [`1/${b + 1} cái bánh`, `${b} cái bánh`]); };

  // ---------- hình học ----------
  const trungDiem = () => { const x = r(2, 15); return lay([
    () => go(`M là trung điểm của đoạn AB dài ${x * 2} cm. AM = … cm.`, x, "Trung điểm chia đoạn thẳng thành hai phần bằng nhau."),
    () => go(`O là trung điểm của CD, CO = ${x} cm. CD = … cm.`, x * 2),
    () => ds(`Điểm ở giữa hai điểm A và B lúc nào cũng là trung điểm của AB. Đúng hay sai?`, false, "Trung điểm phải cách đều A và B.")
  ])(); };
  const hinhTron = () => { const x = r(2, 25); return lay([
    () => go(`Hình tròn có bán kính ${x} cm thì đường kính dài … cm.`, x * 2, "Đường kính gấp 2 lần bán kính."),
    () => go(`Hình tròn có đường kính ${x * 2} cm thì bán kính dài … cm.`, x),
    () => chon("Đường kính của hình tròn đi qua điểm nào?", "Tâm", ["Một điểm bất kì", "Không qua điểm nào"])
  ])(); };
  const goc = () => lay([
    () => chon("Muốn kiểm tra góc vuông, ta dùng:", "ê ke", ["com pa", "cân"]),
    () => chon("Hình chữ nhật có mấy góc vuông?", "4", ["2", "3", "1"]),
    () => chon("Đồng hồ chỉ mấy giờ đúng thì hai kim tạo góc vuông?", "3 giờ", ["6 giờ", "12 giờ", "2 giờ"]),
    () => ds("Hình tam giác có thể có một góc vuông. Đúng hay sai?", true)
  ])();
  const cv = () => { const a = r(3, 20), b = r(3, 20), c = r(3, 20); return lay([
    () => go(`Hình vuông cạnh ${a} cm. Tổng độ dài bốn cạnh là … cm.`, a * 4, `${a} × 4 = ${a * 4}.`),
    () => go(`Hình chữ nhật dài ${a + b} cm, rộng ${a} cm. Đi một vòng quanh hình dài … cm.`, (2 * a + b) * 2, `(${a + b} + ${a}) × 2.`),
    () => go(`Đường gấp khúc gồm ba đoạn ${a} cm, ${b} cm, ${c} cm dài … cm.`, a + b + c)
  ])(); };
  const hinh = () => lay([
    () => chon("Hình nào có 4 cạnh bằng nhau và 4 góc vuông?", "Hình vuông", ["Hình chữ nhật", "Hình tam giác", "Hình tròn"]),
    () => chon("Hình tam giác có mấy cạnh?", "3", ["4", "2", "5"]),
    () => chon("Hình chữ nhật có:", "2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau", ["4 cạnh luôn bằng nhau", "3 cạnh và 3 góc"]),
    () => chon("Hình tứ giác có mấy đỉnh?", "4", ["3", "5", "6"])
  ])();
  const khoi = () => lay([
    () => chon("Khối lập phương có mấy mặt?", "6", ["4", "8", "12"]),
    () => chon("Khối hộp chữ nhật có mấy đỉnh?", "8", ["6", "12", "4"]),
    () => chon("Khối lập phương có mấy cạnh?", "12", ["6", "8", "10"]),
    () => chon("Các mặt của khối lập phương là hình gì?", "Hình vuông", ["Hình tròn", "Hình tam giác"]),
    () => chon("Vật nào có dạng khối lập phương?", "con xúc xắc", ["hộp sữa bò", "quả bóng", "cái phễu"])
  ])();

  // ---------- nhân, chia trong phạm vi 100 ----------
  const nhan2cs = () => { let a, b; do { a = r(11, 48); b = r(2, 6); } while (a * b > 99); return go(`Đặt tính rồi tính: ${a} × ${b} = …`, a * b, "Nhân từ hàng đơn vị, nhớ sang hàng chục."); };
  const nhanNham = () => { const a = r(1, 4) * 10, b = r(2, Math.floor(90 / a)); return go(`Tính nhẩm: ${a} × ${b} = …`, a * b, `${a / 10} chục × ${b} = ${(a * b) / 10} chục.`); };
  const chia2cs = () => { const b = r(2, 6), q = r(11, Math.floor(99 / b)); return go(`Đặt tính rồi tính: ${b * q} : ${b} = …`, q, `Thử lại: ${q} × ${b} = ${b * q}.`); };
  const gap = () => { const a = r(3, 24), k = r(2, 6), [x, y] = hai(), v = lay(vat); return lay([
    () => go(`Gấp ${a} lên ${k} lần được …`, a * k, `${a} × ${k}.`),
    () => go(`${x} có ${a} ${v}, ${y} có số ${v} gấp ${k} lần ${x}. ${y} có … ${v}.`, a * k),
    () => go(`${x} có ${a} ${v}, ${y} có số ${v} gấp ${k} lần ${x}. Cả hai bạn có … ${v}.`, a * k + a, `${y}: ${a * k}; cả hai: ${a * k + a}.`)
  ])(); };
  const themGap = () => { const a = r(3, 20), k = r(2, 6); return chon(`Số ${a} thêm ${k} đơn vị và số ${a} gấp ${k} lần lần lượt là:`, `${a + k} và ${a * k}`, [`${a * k} và ${a + k}`, `${a + k} và ${a + k}`]); };
  const giam = () => { const k = r(2, 7), q = r(3, 12), [x] = hai(); return lay([
    () => go(`Giảm ${k * q} đi ${k} lần được …`, q, `${k * q} : ${k}.`),
    () => go(`${x} có ${k * q} cái kẹo, sau khi ăn thì số kẹo giảm đi ${k} lần. ${x} còn … cái.`, q),
    () => go(`${x} có ${k * q} cái kẹo, sau khi ăn thì số kẹo giảm đi ${k} lần. ${x} đã ăn … cái.`, k * q - q, `Còn ${q}; đã ăn ${k * q} − ${q}.`)
  ])(); };
  const chuoi = () => { const q = r(3, 9), k = r(2, 5), c = r(2, 15); return go(`Gấp ${q} lên ${k} lần, rồi bớt đi ${c}. Kết quả là …`, q * k - c > 0 ? q * k - c : q * k, q * k - c > 0 ? `${q} × ${k} = ${q * k}; ${q * k} − ${c}.` : `${q} × ${k} = ${q * k}.`); };
  const du = () => { const b = r(3, 9), q = r(2, 9), d = r(1, b - 1); return lay([
    () => go(`${b * q + d} : ${b} được thương ${q}, số dư là …`, d, `${b} × ${q} = ${b * q}; ${b * q + d} − ${b * q} = ${d}.`),
    () => go(`${b * q + d} : ${b} = … (dư ${d})`, q),
    () => go(`Trong phép chia cho ${b}, số dư lớn nhất là …`, b - 1, "Số dư luôn bé hơn số chia.")
  ])(); };
  const sbcDu = () => { const b = r(3, 8), q = r(3, 9), d = b - 1; return go(`Phép chia cho ${b} có thương ${q} và số dư lớn nhất. Số bị chia là …`, b * q + d, `Số dư lớn nhất là ${d}: ${q} × ${b} + ${d}.`); };
  const canThuyen = () => { const b = r(3, 6), q = r(4, 9), d = r(1, b - 1); return go(`Có ${b * q + d} người, mỗi thuyền chở nhiều nhất ${b} người. Cần ít nhất … thuyền.`, q + 1, `${b * q + d} : ${b} = ${q} dư ${d}, thêm 1 thuyền.`); };
  const haiBuoc = () => { const a = r(12, 40), k = r(2, 4), [x, y] = hai(), v = lay(vat); return lay([
    () => go(`${x} có ${a} ${v}. ${y} có nhiều hơn ${x} ${k * 3} ${v}. Cả hai bạn có … ${v}.`, a * 2 + k * 3),
    () => go(`Có ${k} thùng, mỗi thùng ${a} l nước, đã dùng ${a - 5} l. Còn … l.`, k * a - (a - 5), `${a} × ${k} = ${a * k}; ${a * k} − ${a - 5}.`),
    () => go(`Lớp có ${a * k} bạn, chia đều thành ${k} tổ, mỗi tổ thêm 2 bạn. Mỗi tổ có … bạn.`, a + 2)
  ])(); };

  // ---------- đo lường ----------
  const mm = () => { const a = r(2, 9), b = r(1, 9); return lay([
    () => go(`${a} cm = … mm`, a * 10, "1 cm = 10 mm."),
    () => go(`${a} cm ${b} mm = … mm`, a * 10 + b),
    () => go(`${a * 100} mm = … dm`, a, "100 mm = 1 dm."),
    () => go("1 m = … mm", 1000)
  ])(); };
  const ml = () => { const a = r(1, 9) * 100, b = r(1, 9) * 10; return lay([
    () => go(`1 l = … ml`, 1000),
    () => go(`${a} ml + ${b} ml = … ml`, a + b),
    () => go(`Chai có 1 l nước, rót ra ${a} ml. Còn … ml.`, 1000 - a, `1 000 − ${a}.`),
    () => go(`Mỗi cốc ${a} ml, 2 cốc như thế có … ml.`, a * 2)
  ])(); };
  const nd = () => { const a = r(15, 35), b = r(2, 8); return lay([
    () => chon("Nhiệt độ cơ thể người khoẻ mạnh khoảng:", "37 °C", ["10 °C", "70 °C", "100 °C"]),
    () => chon("Nước đá đang tan có nhiệt độ:", "0 °C", ["100 °C", "37 °C"]),
    () => chon("Dụng cụ đo nhiệt độ là:", "nhiệt kế", ["cân", "thước", "cốc đong"]),
    () => go(`Buổi sáng ${a} °C, buổi trưa tăng thêm ${b} °C. Buổi trưa là … °C.`, a + b)
  ])(); };
  const doTron = () => lay([mm, ml, nd, () => { const a = r(1, 8) * 100; return go(`1 kg = … g. Vậy 1 kg − ${a} g = … g (điền số cuối)`, 1000 - a, "1 kg = 1 000 g."); }])();

  // ---------- nhân, chia, biểu thức đến 1 000 ----------
  const nhan3 = () => { let a, b; do { a = r(105, 332); b = r(2, 6); } while (a * b > 999); return go(`${a} × ${b} = …`, a * b); };
  const chia3 = () => { const b = r(2, 8), q = r(21, Math.floor(999 / b)); return go(`${b * q} : ${b} = …`, q, `${q} × ${b} = ${b * q}.`); };
  const bt = () => { const a = r(20, 90), b = r(2, 9), c = r(2, 9); return lay([
    () => go(`${a} + ${b} × ${c} = …`, a + b * c, "Nhân trước, cộng sau."),
    () => go(`(${a} − ${b}) × ${c} = …`, (a - b) * c, "Trong ngoặc trước."),
    () => go(`${b * c} : ${c} + ${a} = …`, b + a, "Chia trước, cộng sau.")
  ])(); };
  const gapMayLan = () => { const k = r(2, 9), b = r(2, 10); return lay([
    () => go(`${k * b} gấp … lần ${b}.`, k, `${k * b} : ${b}.`),
    () => go(`Dây đỏ dài ${k * b} m, dây xanh dài ${b} m. Dây đỏ dài gấp … lần dây xanh.`, k)
  ])(); };
  const thuanTien = () => { const a = r(11, 49), b = r(11, 39); return go(`Tính cách thuận tiện: ${a} + ${b} + ${100 - a} + ${100 - b} = …`, 200, `(${a} + ${100 - a}) + (${b} + ${100 - b}).`); };

  // ---------- khung một bài ----------
  const ONTAP = { cong: [[cong, tru, soSanh], [timCong, nhieuHon, caHai], [tongDoi, hieuDoi, timCong]] };
  const tapTu = (ds3, n) => lap(n, (i) => ds3[i % ds3.length]());
  function bai(id, m) {
    const cauKho = () => tapTu(m.kho, 3);
    window.BAI_HOC[id] = {
      mucTieu: m.mucTieu,
      khoiDong: { cauHoi: m.khoiDong[0], goiY: m.khoiDong[1], doanNhanh: [m.de[0]()] },
      khamPha: { manh: m.manh.map(([icon, t, y], i) => ({ icon, ten: t, y, thu: m.de[i % m.de.length]() })) },
      hieuBai: [...tapTu(m.de, 3), ...tapTu(m.vua, 3)],
      thucHanh: { cau: () => tron([...tapTu(m.de, 3), ...tapTu(m.vua, 3)]) },
      luyenTap: () => [...tapTu(m.de, 6), ...tapTu(m.vua, 6), ...cauKho()],
      baiTap: [
        { icon: "⭐", ten: "Thử sức nâng cao", yeuCau: "Bài khó hơn, con đọc kĩ rồi làm ra nháp.", goiY: ["Bài hỏi gì? Đã cho biết gì?", "Có phải làm hai bước không?"], cau: () => [...tapTu(m.kho, 5)] },
        { icon: "🗣️", ten: "Con làm cô giáo", yeuCau: "Giải thích lại bài hôm nay cho bố mẹ nghe và tự đặt một đề toán.", goiY: ["Nói cách làm bằng lời của con.", "Đặt đề toán về đồ vật trong nhà."], kiem: ["Con nói được cách làm.", "Con đặt được một đề toán và giải đúng."] }
      ],
      troChoi: {
        latThe: { ten: "Lật thẻ", cap: m.lat },
        thaDieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: m.lat.slice(0, 8).map(([h, t], i) => (i % 2 ? [`${h} → ${m.lat[(i + 1) % m.lat.length][1]}`, "Sai"] : [`${h} → ${t}`, "Đúng"])) }
      },
      thuThach: [
        { icon: "🌱", ten: "Vườn hoa", muc: "Mức 1: Nhận biết", xe: "🐝", dich: "🌻", cau: () => tapTu(m.de, 10), qua: [["🌻", "Hoa hướng dương"], ["🐞", "Bọ rùa may mắn"], ["🍭", "Kẹo mút cầu vồng"]] },
        { icon: "🚀", ten: "Đua tên lửa", muc: "Mức 2: Thông hiểu", xe: "🚀", dich: "🪐", cau: () => tapTu(m.vua, 10), qua: [["🧑‍🚀", "Huy hiệu phi công"], ["🛸", "Đĩa bay bí mật"], ["🌟", "Ngôi sao vàng"]] },
        { icon: "🏴‍☠️", ten: "Săn kho báu", muc: "Mức 3: Vận dụng", xe: "⛵", dich: "💰", cau: () => tapTu(m.kho, 10), qua: [["👑", "Vương miện nhà toán học"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]] }
      ]
    };
  }
  const G = (icon, t, ...y) => [icon, t, y];
  const MT = (mucTieu, khoiDong, manh, de, vua, kho, lat) => ({ mucTieu, khoiDong, manh, de, vua, kho, lat });

  const latCong = [["300 + 400", "700"], ["900 − 400", "500"], ["250 + 250", "500 đơn vị"], ["640 − 40", "600"], ["199 + 1", "200"], ["1 000 − 1", "999"], ["450 + 50", "5 trăm"], ["820 − 20", "8 trăm"]];
  bai("toan-1", MT(["Đọc, viết, so sánh các số đến 1 000.", "Biết số liền trước, số liền sau, cấu tạo số."], ["Số 352 gồm mấy trăm, mấy chục, mấy đơn vị?", ["3 trăm, 5 chục, 2 đơn vị.", "2 trăm, 5 chục, 3 đơn vị.", "35 trăm."]],
    [G("🔢", "Cấu tạo số", "352 = 300 + 50 + 2.", "Đọc là: ba trăm năm mươi hai."), G("⚖️", "So sánh số", "So hàng trăm trước, rồi hàng chục, hàng đơn vị.", "489 < 512 vì 4 trăm < 5 trăm."), G("↔️", "Số liền trước, liền sau", "Liền trước thì bớt 1, liền sau thì thêm 1.")],
    [tramChuc, lienKe, soSanh], [soSanh, lienKe, () => { const a = r(100, 800); return go(`Điền số: ${a}, ${a + 10}, ${a + 20}, …`, a + 30); }], [() => { const c = r(2, 8); return go(`Số lớn nhất có ba chữ số mà hàng trăm là ${c} là …`, c * 100 + 99); }, () => go("Số chẵn lớn nhất có ba chữ số khác nhau là …", 986), () => { const s = r(2, 6); return go(`Có … số có hai chữ số mà tổng hai chữ số bằng ${s}.`, s, `Liệt kê: ${lap(s, (i) => (i + 1) * 10 + s - i - 1).join(", ")}.`); }],
    [["300 + 5", "305"], ["300 + 50", "350"], ["3 trăm 5 chục 3", "353"], ["liền sau 199", "200"], ["liền trước 400", "399"], ["tròn trăm sau 450", "500"], ["5 trăm 5", "505"], ["chín trăm chín mươi", "990"]]));
  bai("toan-2", MT(["Cộng, trừ (có nhớ) trong phạm vi 1 000.", "Giải bài toán nhiều hơn, ít hơn."], ["Cửa hàng có 250 kg gạo, nhập thêm 130 kg. Làm sao biết có tất cả bao nhiêu?", ["Lấy 250 cộng 130.", "Lấy 250 trừ 130.", "Cân lại từng bao."]],
    [G("➕", "Đặt tính cộng", "Viết thẳng cột: trăm – chục – đơn vị.", "Cộng từ phải sang trái, nhớ 1 sang hàng bên."), G("➖", "Đặt tính trừ", "Không trừ được thì mượn 1 chục (hoặc 1 trăm)."), G("💡", "Nhiều hơn – ít hơn", "Nhiều hơn thì cộng, ít hơn thì trừ.")],
    [cong, tru, soSanh], [nhieuHon, caHai, cong], [thuanTien, tongDoi, hieuDoi], latCong));
  bai("toan-3", MT(["Tìm số hạng, số bị trừ, số trừ chưa biết.", "Biết tổng, hiệu thay đổi thế nào."], ["… + 30 = 100. Con tìm số trong chỗ trống thế nào?", ["Lấy 100 trừ 30.", "Lấy 100 cộng 30.", "Đoán đại."]],
    [G("🧩", "Tìm số hạng", "Số hạng = tổng − số hạng kia."), G("🧩", "Tìm số bị trừ", "Số bị trừ = hiệu + số trừ."), G("🧩", "Tìm số trừ", "Số trừ = số bị trừ − hiệu.")],
    [timCong, timCong, cong], [timCong, nhieuHon, tru], [tongDoi, hieuDoi, thuanTien], [["… + 200 = 500", "300"], ["… − 100 = 250", "350"], ["600 − … = 150", "450"], ["… + 25 = 100", "75"], ["… − 45 = 55", "100"], ["900 − … = 100", "800"], ["120 + … = 200", "80"], ["… − 300 = 300", "600"]]));
  const tu2 = (a, b) => () => lay([a, b])();
  bai("toan-4", MT(["Thuộc bảng nhân 2, 5 và bảng chia 2, 5."], ["Một bàn tay có 5 ngón. 6 bàn tay có bao nhiêu ngón?", ["5 × 6 = 30 ngón.", "5 + 6 = 11 ngón.", "Đếm từng ngón."]],
    [G("✌️", "Bảng 2", "Đếm thêm 2: 2, 4, 6, 8, 10, …"), G("🖐️", "Bảng 5", "Kết quả bảng 5 có tận cùng là 0 hoặc 5."), G("➗", "Bảng chia", "5 × 4 = 20 nên 20 : 5 = 4.")],
    [tu2(nhan(2), nhan(5)), tu2(chia(2), chia(5)), tu2(demThem(2), demThem(5))], [tu2(nhom(2), nhom(5)), tu2(haiPhep(2), haiPhep(5)), tu2(thieuThuaSo(2), thieuThuaSo(5))], [tu2(nhieuNhom(2), nhieuNhom(5)), tu2(tichGiam(2), tichGiam(5)), tu2(thieuThuaSo(2), thieuThuaSo(5))],
    [["2 × 6", "12"], ["2 × 9", "18"], ["5 × 3", "15"], ["5 × 7", "35"], ["40 : 5", "8"], ["14 : 2", "7"], ["5 × 9", "45"], ["20 : 2", "10"]]));
  for (const [id, b] of [["toan-5", 3], ["toan-6", 4], ["toan-9", 6], ["toan-10", 7], ["toan-11", 8], ["toan-12", 9]]) bai(id, bang(b));
  bai("toan-7", MT(["Nhận biết hình, đường gấp khúc.", "Tính độ dài quanh hình; đổi đơn vị đo."], ["Muốn viền quanh một khung ảnh hình vuông, con cần đo gì?", ["Đo độ dài một cạnh rồi nhân 4.", "Đo màu khung.", "Đo một góc."]],
    [G("📐", "Các hình đã học", "Tam giác 3 cạnh, tứ giác 4 cạnh, hình vuông 4 cạnh bằng nhau."), G("📏", "Đường gấp khúc", "Độ dài = tổng độ dài các đoạn."), G("⭕", "Đi quanh hình", "Cộng tất cả các cạnh của hình.")],
    [hinh, cv, goc], [cv, mm, hinh], [cv, () => { const a = r(3, 15); return go(`Sợi dây dài ${a * 4} cm uốn vừa đủ thành một hình vuông. Cạnh hình vuông dài … cm.`, a); }, cv],
    [["cạnh của tam giác", "3"], ["đỉnh của tứ giác", "4"], ["1 dm", "10 cm"], ["1 m", "100 cm"], ["vuông cạnh 2 cm, quanh hình", "8 cm"], ["1 cm", "10 mm"], ["2 dm", "20 cm"], ["góc vuông của hình chữ nhật", "4 góc"]]));
  bai("toan-8", MT(["Ôn cộng, trừ, bảng nhân chia và hình học."], ["Trong chủ đề 1, con thấy phần nào khó nhất?", ["Trừ có nhớ.", "Bảng chia.", "Tính quanh hình."]],
    [G("➕", "Cộng, trừ", "Đặt thẳng cột, tính từ phải sang trái."), G("✖️", "Bảng 2, 3, 4, 5", "Thuộc lòng để tính nhanh."), G("📏", "Hình học", "Độ dài đường gấp khúc = tổng các đoạn.")],
    [cong, tru, tu2(nhan(3), nhan(4))], [timCong, haiPhep(4), cv], [hieuDoi, caHai, nhieuNhom(3)], latCong));
  bai("toan-13", MT(["Tìm thừa số, số bị chia, số chia chưa biết."], ["… × 5 = 30. Con tìm thế nào?", ["Lấy 30 chia 5.", "Lấy 30 trừ 5.", "Lấy 30 nhân 5."]],
    [G("✖️", "Tìm thừa số", "Thừa số = tích : thừa số kia."), G("➗", "Tìm số bị chia", "Số bị chia = thương × số chia."), G("➗", "Tìm số chia", "Số chia = số bị chia : thương.")],
    [timNhan, timNhan, chia(6)], [timNhan, nhom(7), timNhan], [timHaiBuoc, sbcDu, timHaiBuoc], [["… × 3 = 18", "6"], ["… : 4 = 5", "20"], ["35 : … = 5", "7"], ["… × 8 = 32", "4"], ["… : 6 = 6", "36"], ["63 : … = 7", "9"], ["5 × … = 25", "5"], ["… : 2 = 9", "18"]]));
  bai("toan-15", MT(["Ôn bảng nhân, bảng chia và một phần mấy."], ["6 × 7 và 7 × 6 có bằng nhau không?", ["Bằng nhau, đều là 42.", "Không bằng nhau.", "Con chưa biết."]],
    [G("✖️", "Đổi chỗ thừa số", "Tích không đổi: 6 × 7 = 7 × 6."), G("🍕", "Một phần mấy", "Muốn tìm 1/4 của 20, lấy 20 : 4."), G("🧩", "Tìm số chưa biết", "Làm phép tính ngược lại.")],
    [nhan(7), chia(8), motPhan], [timNhan, haiPhep(9), conLai], [timHaiBuoc, caSoPhan, nhieuNhom(6)], [["6 × 7", "42"], ["8 × 4", "32"], ["9 × 9", "81"], ["56 : 7", "8"], ["1/3 của 27", "9"], ["1/5 của 30", "6"], ["7 × 7", "49"], ["72 : 6", "12"]]));
  bai("toan-14b", MT([], ["", []], [], [motPhan], [motPhanDV], [conLai], [])); delete window.BAI_HOC["toan-14b"]; // bài 14 đã soạn riêng
  bai("toan-16", MT(["Nhận biết điểm ở giữa, trung điểm của đoạn thẳng."], ["Làm sao gấp đôi một sợi dây cho thật đều?", ["Gập cho hai đầu chạm nhau, chỗ gập là giữa dây.", "Cắt đại ở đâu cũng được.", "Đo một nửa chiều dài."]],
    [G("📍", "Điểm ở giữa", "A, M, B thẳng hàng, M nằm giữa A và B."), G("🎯", "Trung điểm", "M ở giữa A, B và MA = MB."), G("📏", "Cách tìm", "Lấy độ dài đoạn thẳng chia 2.")],
    [trungDiem, trungDiem, motPhanDV], [trungDiem, cv, trungDiem], [() => { const a = r(2, 9); return go(`M là trung điểm AB, N là trung điểm AM. AB = ${a * 4} cm thì AN = … cm.`, a); }, trungDiem, conLai],
    [["AB = 8, trung điểm cách A", "4 cm"], ["AB = 20, trung điểm cách A", "10 cm"], ["CO = 3, O trung điểm CD", "CD = 6 cm"], ["AB = 14, một nửa", "7 cm"], ["AB = 1 dm, một nửa", "5 cm"], ["AB = 30, một nửa", "15 cm"], ["AM = 9, AB", "18 cm"], ["AB = 2 cm, một nửa", "1 cm"]]));
  bai("toan-17", MT(["Nhận biết tâm, bán kính, đường kính.", "Biết đường kính gấp 2 lần bán kính."], ["Vẽ hình tròn thật tròn bằng dụng cụ gì?", ["Com pa.", "Ê ke.", "Thước thẳng."]],
    [G("⭕", "Tâm và bán kính", "Tâm O ở chính giữa. Đoạn từ O ra đường tròn là bán kính."), G("➖", "Đường kính", "Đoạn thẳng đi qua tâm, nối hai điểm trên đường tròn."), G("✖️", "Liên hệ", "Đường kính = bán kính × 2.")],
    [hinhTron, hinhTron, trungDiem], [hinhTron, hinhTron, hinh], [() => { const x = r(2, 9); return go(`Hai hình tròn bằng nhau bán kính ${x} cm đặt sát nhau trên một hàng. Cả hàng dài … cm.`, x * 4); }, hinhTron, cv],
    [["bán kính 3 cm", "đường kính 6 cm"], ["bán kính 5 cm", "đường kính 10 cm"], ["đường kính 8 cm", "bán kính 4 cm"], ["đường kính 2 dm", "bán kính 1 dm"], ["bán kính 7 cm", "đường kính 14 cm"], ["đường kính 18 cm", "bán kính 9 cm"], ["dụng cụ vẽ tròn", "com pa"], ["điểm chính giữa", "tâm"]]));
  const latHinh = [["góc vuông", "kiểm tra bằng ê ke"], ["hình vuông", "4 cạnh bằng nhau"], ["hình tam giác", "3 cạnh"], ["hình chữ nhật", "2 dài, 2 ngắn"], ["hình tròn", "vẽ bằng com pa"], ["khối lập phương", "6 mặt vuông"], ["khối hộp chữ nhật", "8 đỉnh"], ["tứ giác", "4 đỉnh"]];
  bai("toan-18", MT(["Nhận biết góc vuông, góc không vuông; dùng ê ke."], ["Góc bảng lớp và góc miếng bánh pizza, góc nào vuông?", ["Góc bảng.", "Góc bánh pizza.", "Cả hai."]],
    [G("📐", "Góc", "Góc có một đỉnh và hai cạnh."), G("✅", "Góc vuông", "Dùng ê ke: đặt đỉnh trùng đỉnh, cạnh trùng cạnh."), G("❌", "Góc không vuông", "Hai cạnh không khít với ê ke.")],
    [goc, goc, hinh], [goc, hinh, goc], [goc, cv, hinh], latHinh));
  bai("toan-19", MT(["Nhận biết đỉnh, cạnh, góc của tam giác, tứ giác, chữ nhật, vuông."], ["Trong nhà con, vật nào có dạng hình chữ nhật?", ["Quyển sách.", "Cái cửa.", "Quả bóng."]],
    [G("🔺", "Tam giác và tứ giác", "Tam giác: 3 đỉnh, 3 cạnh, 3 góc. Tứ giác: 4."), G("▭", "Hình chữ nhật", "4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau."), G("◻️", "Hình vuông", "4 góc vuông, 4 cạnh bằng nhau.")],
    [hinh, hinh, goc], [hinh, cv, goc], [cv, cv, () => { const a = r(3, 12); return go(`Hình chữ nhật rộng ${a} cm, dài gấp 3 lần rộng. Đi một vòng quanh hình dài … cm.`, a * 8, `Dài ${a * 3}; (${a * 3} + ${a}) × 2.`); }], latHinh));
  bai("toan-20", MT(["Vẽ góc vuông bằng ê ke, vẽ đường tròn bằng com pa, vẽ hình vuông, chữ nhật trên lưới ô."], ["Muốn vẽ bông hoa nhiều cánh tròn đều, con dùng gì?", ["Com pa.", "Tẩy.", "Kéo."]],
    [G("📐", "Vẽ góc vuông", "Đặt ê ke, vẽ theo hai cạnh góc vuông."), G("⭕", "Vẽ đường tròn", "Mở com pa bằng bán kính, giữ chân nhọn ở tâm rồi quay."), G("▦", "Vẽ trên lưới ô", "Đếm số ô cho mỗi cạnh.")],
    [goc, hinhTron, hinh], [hinhTron, goc, cv], [hinhTron, cv, goc], latHinh));
  bai("toan-21", MT(["Nhận biết khối lập phương, khối hộp chữ nhật: đỉnh, cạnh, mặt."], ["Con xúc xắc có mấy mặt?", ["6 mặt.", "4 mặt.", "8 mặt."]],
    [G("🎲", "Khối lập phương", "8 đỉnh, 12 cạnh, 6 mặt đều là hình vuông."), G("📦", "Khối hộp chữ nhật", "8 đỉnh, 12 cạnh, 6 mặt là hình chữ nhật."), G("🔍", "Đếm mặt", "Trên, dưới, trước, sau, trái, phải.")],
    [khoi, khoi, khoi], [khoi, hinh, khoi], [khoi, () => { const n = r(2, 5); return go(`${n} khối lập phương có tất cả … mặt.`, n * 6); }, () => { const n = r(2, 5); return go(`${n} khối hộp chữ nhật có tất cả … đỉnh.`, n * 8); }], latHinh));
  bai("toan-22", MT(["Ôn hình phẳng, hình khối."], ["Kể tên các hình con đã học trong chủ đề này.", ["Tam giác, tứ giác, tròn.", "Khối lập phương, khối hộp chữ nhật.", "Góc vuông."]],
    [G("📍", "Trung điểm", "Chia đoạn thẳng thành hai phần bằng nhau."), G("⭕", "Hình tròn", "Đường kính = 2 bán kính."), G("📦", "Khối", "8 đỉnh, 12 cạnh, 6 mặt.")],
    [hinh, trungDiem, khoi], [hinhTron, goc, cv], [cv, hinhTron, khoi], latHinh));
  const latNhan = [["12 × 3", "36"], ["23 × 2", "46"], ["31 × 3", "93"], ["40 × 2", "80"], ["84 : 4", "21"], ["69 : 3", "23"], ["48 : 2", "24"], ["55 : 5", "11"]];
  bai("toan-23", MT(["Nhân số có hai chữ số với số có một chữ số."], ["Mỗi hộp có 12 bút. 3 hộp có bao nhiêu bút?", ["12 × 3.", "12 + 3.", "12 − 3."]],
    [G("✖️", "Không nhớ", "12 × 3: 3 × 2 = 6, 3 × 1 = 3, được 36."), G("➕", "Có nhớ", "26 × 3: 3 × 6 = 18 viết 8 nhớ 1; 3 × 2 = 6 thêm 1 bằng 7, được 78."), G("⚡", "Nhẩm số tròn chục", "30 × 3 = 3 chục × 3 = 90.")],
    [nhanNham, nhan2cs, nhanNham], [nhan2cs, haiBuoc, gap], [timHaiBuoc, haiBuoc, gap], latNhan));
  bai("toan-24", MT(["Biết gấp một số lên một số lần bằng phép nhân.", "Phân biệt “gấp” và “thêm”."], ["Lan có 3 cái kẹo, Nam có gấp 4 lần Lan. Nam có mấy cái?", ["3 × 4 = 12 cái.", "3 + 4 = 7 cái.", "4 − 3 = 1 cái."]],
    [G("🔼", "Gấp lên nhiều lần", "Lấy số đó nhân với số lần."), G("⚠️", "Gấp khác thêm", "3 gấp 4 lần là 12. 3 thêm 4 là 7."), G("📊", "Vẽ sơ đồ", "Một đoạn là số bé, số lớn gồm nhiều đoạn bằng nhau.")],
    [gap, themGap, gap], [gap, chuoi, haiBuoc], [chuoi, haiBuoc, () => { const a = r(3, 9), k = r(2, 5); return go(`Năm nay con ${a} tuổi, mẹ gấp ${k + 2} lần tuổi con. Mẹ hơn con … tuổi.`, a * (k + 1)); }],
    [["3 gấp 4 lần", "12"], ["5 gấp 6 lần", "30"], ["7 gấp 2 lần", "14"], ["9 gấp 3 lần", "27"], ["4 gấp 8 lần", "32"], ["6 gấp 6 lần", "36"], ["8 gấp 5 lần", "40"], ["2 gấp 9 lần", "18"]]));
  bai("toan-25", MT(["Phân biệt phép chia hết và chia có dư.", "Biết số dư luôn bé hơn số chia."], ["Chia 7 cái bánh cho 2 bạn thì thế nào?", ["Mỗi bạn 3 cái, còn thừa 1.", "Mỗi bạn 4 cái.", "Không chia được."]],
    [G("✅", "Chia hết", "8 : 2 = 4, không còn thừa."), G("➗", "Chia có dư", "7 : 2 = 3 (dư 1)."), G("⚠️", "Số dư", "Số dư bé hơn số chia. Thử lại: thương × số chia + số dư.")],
    [du, du, chia(5)], [du, canThuyen, du], [sbcDu, canThuyen, sbcDu], [["7 : 2", "3 dư 1"], ["13 : 4", "3 dư 1 "], ["17 : 5", "3 dư 2"], ["20 : 6", "3 dư 2 "], ["29 : 7", "4 dư 1"], ["38 : 5", "7 dư 3"], ["26 : 3", "8 dư 2"], ["50 : 8", "6 dư 2"]]));
  bai("toan-26", MT(["Chia số có hai chữ số cho số có một chữ số."], ["Có 48 quyển vở chia đều cho 4 tổ. Con chia thế nào?", ["Chia hàng chục trước, rồi hàng đơn vị.", "Phát từng quyển.", "Lấy 48 − 4."]],
    [G("➗", "Chia từ hàng chục", "48 : 4: 4 chia 4 được 1, 8 chia 4 được 2, kết quả 12."), G("🔁", "Có dư ở hàng chục", "72 : 3: 7 chia 3 được 2 dư 1, hạ 2 được 12, 12 chia 3 được 4."), G("✔️", "Thử lại", "Thương × số chia = số bị chia.")],
    [chia2cs, chia2cs, du], [chia2cs, motPhan, canThuyen], [conLai, timHaiBuoc, canThuyen], latNhan));
  bai("toan-27", MT(["Biết giảm một số đi một số lần bằng phép chia.", "Phân biệt “giảm đi … lần” và “bớt đi”."], ["Giảm 12 đi 3 lần và bớt 12 đi 3, kết quả có giống nhau không?", ["Không: 4 và 9.", "Giống nhau.", "Con chưa biết."]],
    [G("🔽", "Giảm đi nhiều lần", "Lấy số đó chia cho số lần."), G("⚠️", "Giảm khác bớt", "12 giảm 3 lần là 4. 12 bớt 3 là 9."), G("🔁", "Gấp và giảm", "Gấp thì nhân, giảm thì chia.")],
    [giam, giam, gap], [giam, chuoi, du], [chuoi, haiBuoc, () => { const k = r(2, 6), q = r(5, 12), c = r(3, 9); return go(`Giảm ${k * q} đi ${k} lần rồi gấp lên 3 lần, thêm ${c}. Kết quả là …`, q * 3 + c); }],
    [["12 giảm 3 lần", "4"], ["30 giảm 5 lần", "6"], ["42 giảm 6 lần", "7"], ["64 giảm 8 lần", "8"], ["81 giảm 9 lần", "9"], ["50 giảm 5 lần", "10"], ["22 giảm 2 lần", "11"], ["36 giảm 3 lần", "12"]]));
  bai("toan-28", MT(["Giải bài toán bằng hai bước tính."], ["Lan có 5 bông hoa, Mai có nhiều hơn 3 bông. Hỏi cả hai bạn: con làm mấy bước?", ["Hai bước: tìm của Mai rồi cộng.", "Một bước 5 + 3.", "Không làm được."]],
    [G("1️⃣", "Bước 1", "Tìm cái chưa biết mà bài không hỏi ngay."), G("2️⃣", "Bước 2", "Dùng kết quả bước 1 để trả lời câu hỏi."), G("📝", "Trình bày", "Mỗi bước một lời giải, một phép tính; cuối cùng ghi đáp số.")],
    [haiBuoc, gap, giam], [haiBuoc, caHai, conLai], [haiBuoc, caSoPhan, nhieuNhom(7)], latNhan));
  bai("toan-29", MT(["Ôn nhân, chia trong phạm vi 100, gấp và giảm, toán hai bước."], ["Chủ đề này con thích phần nào nhất?", ["Gấp lên nhiều lần.", "Chia có dư.", "Toán hai bước."]],
    [G("✖️", "Nhân, chia", "Đặt tính thẳng cột."), G("🔼", "Gấp – giảm", "Gấp thì nhân, giảm thì chia."), G("📝", "Hai bước", "Mỗi bước một lời giải.")],
    [nhan2cs, chia2cs, du], [gap, giam, haiBuoc], [sbcDu, canThuyen, chuoi], latNhan));
  const latDo = [["1 cm", "10 mm"], ["1 m", "1 000 mm"], ["1 kg", "1 000 g"], ["1 l", "1 000 ml"], ["đo nhiệt độ", "nhiệt kế"], ["đo khối lượng", "cái cân"], ["đo độ dài", "thước"], ["nước đá đang tan", "0 °C"]];
  bai("toan-30", MT(["Biết đơn vị mi-li-mét; 1 cm = 10 mm, 1 m = 1 000 mm."], ["Con kiến dài khoảng bao nhiêu? Dùng xăng-ti-mét có tiện không?", ["Dùng mi-li-mét cho đúng hơn.", "Dùng mét.", "Dùng ki-lô-mét."]],
    [G("📏", "Mi-li-mét", "Viết tắt là mm, đơn vị đo độ dài rất nhỏ."), G("🔁", "Đổi đơn vị", "1 cm = 10 mm; 1 dm = 100 mm; 1 m = 1 000 mm."), G("👀", "Ước lượng", "Bề dày đồng xu khoảng 1–2 mm.")],
    [mm, mm, mm], [mm, mm, cv], [mm, () => { const a = r(2, 8); return go(`Con ốc sên bò được ${a} cm, rồi bò thêm ${a * 3} mm. Tất cả … mm.`, a * 13); }, mm], latDo));
  bai("toan-32", MT(["Biết đơn vị mi-li-lít; 1 l = 1 000 ml."], ["Hộp sữa nhỏ con uống ghi số bao nhiêu ml?", ["180 ml.", "1 l.", "5 l."]],
    [G("🥛", "Mi-li-lít", "Viết tắt là ml, đo lượng chất lỏng ít."), G("🔁", "Đổi đơn vị", "1 l = 1 000 ml."), G("🧪", "Cốc đong", "Đọc vạch ngang với mặt nước.")],
    [ml, ml, ml], [ml, ml, haiBuoc], [() => { const c = lay([100, 200, 250, 500]); return go(`Rót 1 l nước vào các cốc ${c} ml. Được … cốc.`, 1000 / c); }, ml, ml], latDo));
  bai("toan-33", MT(["Đọc nhiệt độ, biết đơn vị độ C."], ["Hôm nay trời nóng hay lạnh? Đo bằng gì?", ["Đo bằng nhiệt kế.", "Đo bằng cân.", "Đo bằng thước."]],
    [G("🌡️", "Độ C", "Viết là °C, đọc là độ xê."), G("🤒", "Cơ thể", "Khoảng 37 °C là bình thường, cao hơn là sốt."), G("❄️", "Mốc quen", "Nước đá tan 0 °C, nước sôi 100 °C.")],
    [nd, nd, nd], [nd, nd, () => { const a = r(28, 36), b = r(3, 9); return go(`Trưa ${a} °C, tối giảm ${b} °C. Tối là … °C.`, a - b); }], [nd, () => { const a = r(38, 40); return go(`Bé sốt ${a} °C. Cao hơn mức 37 °C là … °C.`, a - 37); }, nd], latDo));
  const latLon = [["213 × 3", "639"], ["104 × 5", "520"], ["320 × 2", "640"], ["486 : 2", "243"], ["306 : 3", "102"], ["450 : 5", "90"], ["7 + 3 × 5", "22"], ["(7 + 3) × 5", "50"]];
  bai("toan-35", MT(["Ôn các đơn vị đo mm, g, ml, °C."], ["Kể tên các dụng cụ đo trong nhà con.", ["Cân.", "Thước.", "Nhiệt kế."]],
    [G("📏", "Độ dài", "1 cm = 10 mm."), G("⚖️", "Khối lượng", "1 kg = 1 000 g."), G("🥛", "Dung tích", "1 l = 1 000 ml.")],
    [mm, ml, nd], [doTron, doTron, haiBuoc], [doTron, canThuyen, doTron], latDo));
  bai("toan-40", MT(["Ôn nhân, chia trong phạm vi 1 000, biểu thức, so sánh gấp mấy lần."], ["Trong biểu thức 5 + 2 × 4, làm phép nào trước?", ["Nhân trước.", "Cộng trước.", "Phép nào cũng được."]],
    [G("✖️", "Nhân, chia số ba chữ số", "Nhân từ phải sang trái, chia từ trái sang phải."), G("🧮", "Biểu thức", "Ngoặc trước, rồi nhân chia, rồi cộng trừ."), G("🔍", "Gấp mấy lần", "Lấy số lớn chia số bé.")],
    [nhan3, chia3, bt], [bt, gapMayLan, haiBuoc], [bt, thuanTien, sbcDu], latLon));
  bai("toan-41", MT(["Ôn phép nhân, phép chia học kì 1."], ["Con đã thuộc hết bảng nhân chưa?", ["Thuộc rồi.", "Còn bảng 7, 8.", "Con sẽ ôn."]],
    [G("✖️", "Bảng nhân, chia", "Từ 2 đến 9."), G("🧮", "Đặt tính", "Thẳng cột, nhớ cẩn thận."), G("➗", "Chia có dư", "Số dư bé hơn số chia.")],
    [nhan(7), chia(8), nhan(9)], [nhan3, chia3, du], [sbcDu, canThuyen, timHaiBuoc], latLon));
  bai("toan-42", MT(["Ôn tính giá trị biểu thức."], ["(2 + 3) × 4 khác 2 + 3 × 4 ở đâu?", ["Một bên tính ngoặc trước, ra 20; bên kia ra 14.", "Giống nhau.", "Con chưa rõ."]],
    [G("( )", "Có ngoặc", "Tính trong ngoặc trước."), G("✖️", "Nhân, chia", "Làm trước cộng, trừ."), G("➡️", "Cùng loại", "Làm từ trái sang phải.")],
    [bt, bt, bt], [bt, gapMayLan, thuanTien], [bt, timHaiBuoc, hieuDoi], latLon));
  bai("toan-43", MT(["Ôn hình học và đo lường."], ["Con nhớ 1 m bằng bao nhiêu cm, bao nhiêu mm?", ["100 cm, 1 000 mm.", "10 cm, 100 mm.", "1 000 cm."]],
    [G("📐", "Hình", "Góc vuông, hình vuông, hình chữ nhật, hình tròn."), G("📦", "Khối", "8 đỉnh, 12 cạnh, 6 mặt."), G("📏", "Đo", "mm, g, ml, °C.")],
    [hinh, khoi, mm], [hinhTron, trungDiem, doTron], [cv, doTron, cv], latHinh));
  bai("toan-44", MT(["Tổng ôn học kì 1 trước khi thi."], ["Trước khi thi, con nên làm gì?", ["Đọc kĩ đề.", "Làm xong kiểm tra lại.", "Làm thật vội."]],
    [G("🔢", "Số và phép tính", "Cộng, trừ, nhân, chia đến 1 000."), G("📐", "Hình và đo", "Hình phẳng, khối, mm, g, ml, °C."), G("📝", "Giải toán", "Đọc kĩ, làm từng bước, thử lại.")],
    [nhan3, chia3, bt], [haiBuoc, gapMayLan, doTron], [canThuyen, hieuDoi, conLai], latLon));
  window.TOAN_K = { r, lay, tron, lap, chon, go, ds, so, bai, G, MT, ten, vat, hai }; // dùng lại cho tập hai
})();
