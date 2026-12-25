// Toán 3 tập hai, bài 45–81. Tên bài theo mục lục SGK, câu hỏi tự soạn, số đổi mỗi lần làm.
// Bài 45–61 đối chiếu SGK; bài 62–81 đã soát mục lục và một số trang trọng điểm (tiền, lịch, bảng số liệu, khả năng) trên tập huấn.
(function () {
  const { r, lay, tron, lap, chon, go, bai, G, MT, ten, vat, hai } = window.TOAN_K;
  const f = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const khac = (q, dung, sai, gt) => chon(q, dung, [...new Set(sai)].filter((x) => x !== dung).slice(0, 3), gt);

  // ---------- đọc, viết, so sánh, làm tròn ----------
  const HANG = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn"];
  const tien = (cs) => () => r(10 ** (cs - 1), 10 ** cs - 1);
  const gom = (cs) => () => { const n = tien(cs)(), s = String(n); return go(`Số gồm ${[...s].map((c, i) => `${c} ${HANG[cs - 1 - i]}`).join(", ")} là …`, n); };
  const hang = (cs) => () => { const d = tron([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, cs), n = Number(d.join("")), i = r(0, cs - 1); return chon(`Trong số ${f(n)}, chữ số hàng ${HANG[cs - 1 - i]} là:`, String(d[i]), [d[(i + 1) % cs], d[(i + 2) % cs], d[(i + 3) % cs]].map(String)); };
  const lien = (cs) => () => { const n = r(10 ** (cs - 1) + 1, 10 ** cs - 2), t = lay(["trước", "sau"]); return go(`Số liền ${t} của ${f(n)} là …`, t === "trước" ? n - 1 : n + 1); };
  const tachTong = (cs) => () => { const n = tien(cs)(), s = String(n), i = r(0, cs - 1), p = [...s].map((c, k) => Number(c) * 10 ** (cs - 1 - k)); if (!p[i]) return gom(cs)(); return go(`${f(n)} = ${p.map((x, k) => (k === i ? "…" : x ? f(x) : null)).filter(Boolean).join(" + ")}`, p[i]); };
  const demTiep = (b) => () => { const a = r(10, 80) * b; return go(`Điền số: ${f(a)}, ${f(a + b)}, ${f(a + 2 * b)}, …`, a + 3 * b, `Mỗi số hơn số trước ${f(b)}.`); };
  const dau = (a, b) => (a > b ? ">" : a < b ? "<" : "=");
  const soSanh = (cs) => () => { const a = tien(cs)(), b = lay([a + lay([1, 10, 100]), a - lay([1, 10, 100]), tien(cs)(), a]); return khac(`Điền dấu: ${f(a)} … ${f(b)}`, dau(a, b), [">", "<", "="]); };
  const lonNhat = (cs) => () => { const s = new Set(); const g = String(tien(cs)()); while (s.size < 4) s.add(Number(tron([...g]).join("").replace(/^0/, "1")) + r(0, 9)); const a = [...s], k = lay(["lớn nhất", "bé nhất"]), d = k === "lớn nhất" ? Math.max(...a) : Math.min(...a); return khac(`Số ${k} trong các số ${a.map(f).join("; ")} là:`, f(d), a.map(f)); };
  const sapXep = (cs) => () => { const s = new Set(); while (s.size < 4) s.add(tien(cs)()); return { k: "xep", q: "Sắp xếp các số từ bé đến lớn.", manh: [...s].sort((a, b) => a - b).map(f) }; };
  const lapSo = () => { const d = tron([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), k = lay(["bé nhất", "lớn nhất"]); const c = [0, ...d].sort((a, b) => a - b); const kq = k === "bé nhất" ? Number(`${c[1]}${c[0]}${c[2]}${c[3]}`) : Number([...c].reverse().join("")); return go(`Từ bốn thẻ số ${tron(c).join(", ")}, số có bốn chữ số ${k} lập được là …`, kq, "Chữ số 0 không đứng đầu."); };
  const tron_ = (n, h) => Math.floor(n / h + 0.5) * h;
  const lamTron = (cs, ...hs) => () => { const h = lay(hs), n = tien(cs)(), t = { 10: "chục", 100: "trăm", 1000: "nghìn", 10000: "chục nghìn" }[h]; return go(`Làm tròn ${f(n)} đến hàng ${t} được …`, tron_(n, h), `Nhìn chữ số hàng liền sau: từ 5 trở lên thì làm tròn lên.`); };

  // ---------- chữ số La Mã ----------
  const LM = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
  const docLM = () => { const n = r(1, 20); return go(`Số La Mã ${LM[n]} là số …`, n); };
  const vietLM = () => { const n = r(3, 19); return khac(`Số ${n} viết bằng chữ số La Mã là:`, LM[n], [LM[n + 1], LM[n - 1], LM[n > 5 ? n - 5 : n + 5], LM[n - 2]]); };
  const xepLM = () => { const a = tron(lap(20, (i) => i + 1)).slice(0, 4).sort((x, y) => x - y); return { k: "xep", q: "Sắp xếp từ bé đến lớn.", manh: a.map((n) => LM[n]) }; };
  const tongLM = () => { const a = r(2, 10), b = r(2, 10); return go(`${LM[a]} + ${LM[b]} = … (viết bằng số thường)`, a + b, `${a} + ${b} = ${a + b}.`); };

  // ---------- chu vi, diện tích ----------
  const cvTG = () => { const a = r(4, 20), b = r(4, 20), c = r(Math.abs(a - b) + 1, a + b - 1); return go(`Tam giác có ba cạnh ${a} cm, ${b} cm, ${c} cm. Chu vi là … cm.`, a + b + c, `${a} + ${b} + ${c}.`); };
  const cvCN = () => { const d = r(6, 40), w = r(2, d - 1); return go(`Hình chữ nhật dài ${d} cm, rộng ${w} cm. Chu vi là … cm.`, (d + w) * 2, `(${d} + ${w}) × 2.`); };
  const cvHV = () => { const a = r(3, 90); return go(`Hình vuông cạnh ${a} cm. Chu vi là … cm.`, a * 4, `${a} × 4.`); };
  const canhHV = () => { const a = r(3, 30); return go(`Hình vuông có chu vi ${a * 4} cm. Cạnh dài … cm.`, a, `${a * 4} : 4.`); };
  const rongCN = () => { const d = r(8, 30), w = r(2, d - 1); return go(`Hình chữ nhật có chu vi ${(d + w) * 2} cm, chiều dài ${d} cm. Chiều rộng là … cm.`, w, `Nửa chu vi ${d + w}; ${d + w} − ${d} = ${w}.`); };
  const rao = () => { const d = r(8, 30), w = r(4, d - 1), c = r(1, 3); return go(`Vườn hình chữ nhật dài ${d} m, rộng ${w} m, rào xung quanh, chừa cổng rộng ${c} m. Hàng rào dài … m.`, (d + w) * 2 - c, `Chu vi ${(d + w) * 2} m, trừ cổng ${c} m.`); };
  const oVuong = () => { const n = r(4, 40); return go(`Một hình ghép từ ${n} ô vuông 1 cm². Diện tích hình đó là … cm².`, n); };
  const cmv = () => { const a = r(15, 60), b = r(5, a - 5), k = r(2, 6); return lay([() => go(`${a} cm² + ${b} cm² = … cm²`, a + b), () => go(`${a} cm² − ${b} cm² = … cm²`, a - b), () => go(`${a} cm² × ${k} = … cm²`, a * k), () => go(`${b * k} cm² : ${k} = … cm²`, b)])(); };
  const dtCN = () => { const d = r(4, 20), w = r(2, 9); return go(`Hình chữ nhật dài ${d} cm, rộng ${w} cm. Diện tích là … cm².`, d * w, `${d} × ${w}.`); };
  const dtHV = () => { const a = r(2, 10); return go(`Hình vuông cạnh ${a} cm. Diện tích là … cm².`, a * a, `${a} × ${a}.`); };
  const dtTuCV = () => { const a = r(3, 9); return go(`Hình vuông có chu vi ${a * 4} cm. Diện tích là … cm².`, a * a, `Cạnh ${a * 4} : 4 = ${a} cm; diện tích ${a} × ${a}.`); };
  const dtGap = () => { const w = r(3, 9), k = r(2, 4); return go(`Hình chữ nhật có chiều rộng ${w} cm, chiều dài gấp ${k} lần chiều rộng. Diện tích là … cm².`, w * w * k, `Dài ${w * k} cm; ${w * k} × ${w}.`); };
  const dtGhep = () => { const a = r(5, 10), b = r(3, 9), c = r(5, 12), d = r(3, 8); return go(`Hình H ghép từ hai hình chữ nhật: ${a} cm × ${b} cm và ${c} cm × ${d} cm (không chồng nhau). Diện tích hình H là … cm².`, a * b + c * d, `${a * b} + ${c * d}.`); };

  // ---------- bốn phép tính ----------
  const cong = (max) => () => { const a = r(Math.floor(max / 10), Math.floor(max * 0.6)), b = r(Math.floor(max / 20), max - a - 1); return go(`${f(a)} + ${f(b)} = …`, a + b); };
  const tru = (max) => () => { const a = r(Math.floor(max / 3), max - 1), b = r(Math.floor(max / 20), a - 10); return go(`${f(a)} − ${f(b)} = …`, a - b); };
  const nham = (h, max) => () => { const a = r(2, max / h / 2), b = r(1, max / h / 2 - 1); return lay([() => go(`Tính nhẩm: ${f(a * h)} + ${f(b * h)} = …`, (a + b) * h), () => go(`Tính nhẩm: ${f((a + b) * h)} − ${f(b * h)} = …`, a * h)])(); };
  const tongHai = (max) => () => { const a = r(max / 10, max / 3), b = r(max / 100, max / 20); return go(`Kho thứ nhất có ${f(a)} kg thóc, kho thứ hai nhiều hơn ${f(b)} kg. Cả hai kho có … kg.`, 2 * a + b, `Kho hai: ${f(a + b)} kg; cả hai: ${f(2 * a + b)} kg.`); };
  const conLai = (max) => () => { const a = r(max / 2, max - 1), b = r(max / 20, a / 3), c = r(max / 20, a / 3); return go(`Cửa hàng có ${f(a)} l dầu, buổi sáng bán ${f(b)} l, buổi chiều bán ${f(c)} l. Còn lại … l.`, a - b - c, `${f(a)} − ${f(b)} − ${f(c)}.`); };
  const timCong = (max) => () => { const x = r(max / 20, max / 3), b = r(max / 20, max / 3); return lay([() => go(`… + ${f(b)} = ${f(x + b)}`, x), () => go(`… − ${f(b)} = ${f(x)}`, x + b), () => go(`${f(x + b)} − … = ${f(x)}`, b)])(); };
  const nhan = (cs) => () => { const k = r(2, cs > 4 ? 4 : 6), a = r(10 ** (cs - 1), Math.floor((10 ** cs - 1) / k)); return go(`${f(a)} × ${k} = …`, a * k); };
  const chia = (cs) => () => { const k = r(2, 8), q = r(Math.ceil(10 ** (cs - 1) / k), Math.floor((10 ** cs - 1) / k)); return go(`${f(q * k)} : ${k} = …`, q, `Thử lại: ${f(q)} × ${k} = ${f(q * k)}.`); };
  const chiaDu = (cs) => () => { const k = r(3, 9), n = tien(cs)(), q = Math.floor(n / k), d = n % k, hoi = lay(["thương", "số dư"]); return go(`${f(n)} : ${k} có ${hoi} là …`, hoi === "thương" ? q : d, `${f(n)} = ${f(q)} × ${k} + ${d}.`); };
  const nhamNC = (h) => () => { const k = r(2, 4), a = r(1, Math.floor(9 / k)); return lay([() => go(`Tính nhẩm: ${f(a * h)} × ${k} = …`, a * h * k), () => go(`Tính nhẩm: ${f(a * h * k)} : ${k} = …`, a * h)])(); };
  const gapLan = (max) => () => { const k = r(2, 4), a = r(max / 20, max / 8); return go(`Xã A trồng ${f(a)} cây, xã B trồng gấp ${k} lần xã A. Cả hai xã trồng … cây.`, a * (k + 1), `Xã B: ${f(a * k)}; cả hai: ${f(a * (k + 1))}.`); };
  const chiaDeu = (cs) => () => { const k = r(3, 8), q = r(10 ** (cs - 2), Math.floor((10 ** cs - 1) / k)), m = r(2, k - 1); return go(`${f(q * k)} quyển vở chia đều cho ${k} trường. ${m} trường nhận được … quyển.`, q * m, `Một trường: ${f(q)}; ${m} trường: ${f(q * m)}.`); };
  const timNC = (cs) => () => { const k = r(2, 6), q = r(10 ** (cs - 2), Math.floor((10 ** cs - 1) / k)); return lay([() => go(`… × ${k} = ${f(q * k)}`, q), () => go(`… : ${k} = ${f(q)}`, q * k)])(); };
  const bieuThuc = (h) => () => { const a = r(2, 9) * h, b = r(1, 4) * h, k = r(2, 4); return lay([() => go(`(${f(a)} + ${f(b)}) × ${k} = …`, (a + b) * k, "Trong ngoặc trước."), () => go(`${f(a)} + ${f(b)} × ${k} = …`, a + b * k, "Nhân trước, cộng sau."), () => go(`${f(a * k)} : ${k} − ${f(h)} = …`, a - h, "Chia trước, trừ sau.")])(); };

  // ---------- đồng hồ, lịch, tiền ----------
  const NGAY = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], THU = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"];
  const soNgay = () => { const t = lay([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]); return khac(`Tháng ${t} có bao nhiêu ngày?`, String(NGAY[t]), ["30", "31", "28", "29"]); };
  const gio = () => { const h = r(1, 11), p = r(1, 11) * 5; return p > 30 ? khac(`${h} giờ ${p} phút còn gọi là:`, `${h + 1} giờ kém ${60 - p} phút`, [`${h} giờ kém ${60 - p} phút`, `${h + 1} giờ kém ${p} phút`, `${h - 1} giờ kém ${60 - p} phút`]) : khac(`Kim phút chỉ số ${p / 5}, kim giờ vừa qua số ${h}. Đồng hồ chỉ:`, `${h} giờ ${p} phút`, [`${p / 5} giờ ${h} phút`, `${h} giờ ${p / 5} phút`, `${h + 1} giờ ${p} phút`]); };
  const phut = () => { const h = r(1, 9), p = r(1, 4) * 5, d = r(2, 7) * 5; return go(`${ten[r(0, 7)]} bắt đầu học lúc ${h} giờ ${p} phút, học ${d} phút. Học xong lúc ${h} giờ … phút.`, p + d, `${p} + ${d} = ${p + d}.`); };
  const lich = () => { const n = r(1, 20), t = r(0, 6), k = r(1, 9); return khac(`Ngày ${n} là ${THU[t]}. Ngày ${n + k} cùng tháng là:`, THU[(t + k) % 7], [THU[(t + k + 1) % 7], THU[(t + k + 6) % 7], THU[(t + k + 2) % 7]]); };
  const gio24 = () => { const h = r(13, 23), b = h < 18 ? "chiều" : h < 22 ? "tối" : "đêm"; return go(`Đồng hồ điện tử chỉ ${h}:00, tức là … giờ ${b}.`, h - 12, `${h} − 12 = ${h - 12}.`); };
  const namThang = () => lay([() => go("Một năm có … tháng.", 12), () => go("Một tuần có … ngày.", 7), () => go("1 giờ = … phút", 60), () => go("1 ngày = … giờ", 24)])();
  const TO = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
  const tongTien = () => { const a = lay(TO), b = lay(TO), c = lay(TO.slice(0, 4)); return go(`Có ba tờ tiền ${f(a)} đồng, ${f(b)} đồng, ${f(c)} đồng. Tất cả … đồng.`, a + b + c); };
  const thoi = () => { const m = r(3, 19) * 1000, t = lay([20000, 50000, 100000]); const g = m < t ? m : 7000; return go(`Mua hàng hết ${f(g)} đồng, đưa tờ ${f(t)} đồng. Được trả lại … đồng.`, t - g, `${f(t)} − ${f(g)}.`); };
  const muaNhieu = () => { const g = r(3, 12) * 1000, n = r(3, 6), v = lay(vat); return go(`Mỗi ${v} giá ${f(g)} đồng. Mua ${n} ${v} hết … đồng.`, g * n); };

  // ---------- thống kê, khả năng ----------
  const bang = () => { const d = lap(3, () => r(12, 45)), t = tron(ten).slice(0, 3); return { d, t, s: `Bảng số sách đã đọc: ${t.map((x, i) => `${x} ${d[i]} quyển`).join("; ")}.` }; };
  const docBang = () => { const b = bang(), i = r(0, 2); return go(`${b.s} ${b.t[i]} đọc … quyển.`, b.d[i]); };
  const nhieuNhat = () => { let b; do b = bang(); while (new Set(b.d).size < 3); return khac(`${b.s} Ai đọc nhiều nhất?`, b.t[b.d.indexOf(Math.max(...b.d))], b.t); };
  const tongBang = () => { const b = bang(); return go(`${b.s} Cả ba bạn đọc … quyển.`, b.d[0] + b.d[1] + b.d[2]); };
  const hon = () => { let b; do b = bang(); while (b.d[0] === b.d[1]); const [x, y] = b.d[0] > b.d[1] ? [0, 1] : [1, 0]; return go(`${b.s} ${b.t[x]} đọc nhiều hơn ${b.t[y]} … quyển.`, b.d[x] - b.d[y]); };
  const khaNang = () => { const x = lay(["đỏ", "xanh", "vàng"]), y = x === "đỏ" ? "xanh" : "đỏ", n = r(2, 6), m = r(2, 6); return lay([
    () => khac(`Hộp có ${n} bóng ${x}. Lấy 1 quả, lấy được bóng ${x} là việc:`, "chắc chắn", ["có thể", "không thể"]),
    () => khac(`Hộp có ${n} bóng ${x}. Lấy 1 quả, lấy được bóng ${y} là việc:`, "không thể", ["chắc chắn", "có thể"]),
    () => khac(`Hộp có ${n} bóng ${x} và ${m} bóng ${y}. Lấy 1 quả, lấy được bóng ${y} là việc:`, "có thể", ["chắc chắn", "không thể"])
  ])(); };

  // ---------- các bài ----------
  const soLat = (cs) => { const s = new Set(); while (s.size < 8) s.add(r(10 ** (cs - 1), 10 ** cs - 1)); return [...s].map((n) => [`${[...String(n)].map((c, i) => Number(c) * 10 ** (cs - 1 - i)).filter(Boolean).map(f).join(" + ")}`, f(n)]); };
  const latLM = [["IV", "4"], ["VI", "6"], ["IX", "9"], ["XI", "11"], ["XIV", "14"], ["XV", "15"], ["XIX", "19"], ["XX", "20"]];
  const latCV = [["vuông cạnh 2 cm: chu vi", "8 cm"], ["vuông cạnh 3 cm: chu vi", "12 cm"], ["vuông cạnh 3 cm: diện tích", "9 cm²"], ["vuông cạnh 5 cm: diện tích", "25 cm²"], ["chữ nhật 5 × 4 cm: diện tích", "20 cm²"], ["vuông cạnh 5 cm: chu vi", "20 cm"], ["chữ nhật 6 × 2 cm: chu vi", "16 cm"], ["chữ nhật 8 × 3 cm: diện tích", "24 cm²"]];
  const latTinh = [["3 000 + 4 000", "7 000"], ["9 000 − 4 000", "5 000"], ["2 000 × 3", "6 000"], ["8 000 : 2", "4 000"], ["4 200 + 600", "4 800"], ["5 000 + 500", "5 500"], ["10 000 − 1 000", "9 000"], ["9 000 : 3", "3 000"]];
  const latTinhLon = [["30 000 + 40 000", "70 000"], ["90 000 − 40 000", "50 000"], ["20 000 × 3", "60 000"], ["80 000 : 2", "40 000"], ["42 000 + 6 000", "48 000"], ["100 000 − 10 000", "90 000"], ["15 000 × 2", "30 000"], ["99 999 + 1", "100 000"]];
  const latDH = [["1 giờ", "60 phút"], ["1 ngày", "24 giờ"], ["1 tuần", "7 ngày"], ["1 năm", "12 tháng"], ["tháng 4", "30 ngày"], ["tháng 1", "31 ngày"], ["7 giờ 45 phút", "8 giờ kém 15"], ["nửa giờ", "30 phút"]];
  const latTK = [["hộp toàn bóng đỏ, lấy được bóng đỏ", "chắc chắn"], ["hộp toàn bóng đỏ, lấy được bóng xanh", "không thể"], ["tung đồng xu được mặt ngửa", "có thể"], ["1 chục", "10"], ["số liền sau 99", "100"], ["15, 20, 25, …", "30"], ["số ngày một tuần", "7"], ["12 + 18 + 20", "50"]];

  const K = (id, muc, hoi, manh, de, vua, kho, lat) => bai("toan-" + id, MT([muc], hoi, manh, de, vua, kho, lat));
  K(45, "Đọc, viết các số có bốn chữ số; biết số 10 000.", ["Số 3 421 gồm mấy nghìn, mấy trăm, mấy chục, mấy đơn vị?", ["3 nghìn, 4 trăm, 2 chục, 1 đơn vị.", "34 trăm và 21.", "Con chưa biết."]],
    [G("🔢", "Bốn hàng", "Từ trái sang: nghìn, trăm, chục, đơn vị.", "3 421: ba nghìn bốn trăm hai mươi mốt."), G("0️⃣", "Chữ số 0", "4 007 đọc là bốn nghìn không trăm linh bảy."), G("🔟", "Số 10 000", "Mười nghìn; liền sau 9 999.")],
    [gom(4), hang(4), lien(4)], [tachTong(4), demTiep(100), lien(4)], [lapSo, tachTong(4), demTiep(10)], soLat(4));
  K(46, "So sánh, sắp xếp các số trong phạm vi 10 000.", ["3 143 và 2 427, số nào lớn hơn?", ["3 143.", "2 427.", "Bằng nhau."]],
    [G("📏", "Đếm chữ số", "Số nào ít chữ số hơn thì bé hơn: 998 < 2 021."), G("➡️", "So từ trái", "Cùng số chữ số: so hàng nghìn, rồi trăm, chục, đơn vị."), G("📚", "Sắp xếp", "So sánh từng cặp rồi xếp thứ tự.")],
    [soSanh(4), lonNhat(4), soSanh(4)], [lonNhat(4), sapXep(4), soSanh(4)], [sapXep(4), lapSo, lonNhat(4)], soLat(4));
  K(47, "Đọc, viết chữ số La Mã từ I đến XX.", ["Con đã thấy đồng hồ ghi I, V, X chưa?", ["Thấy rồi.", "Chưa thấy.", "Thấy trên sách."]],
    [G("Ⅰ", "Ba chữ số", "I là một, V là năm, X là mười."), G("➕", "Viết bên phải là cộng", "VI = 6, VII = 7, XII = 12."), G("➖", "I viết bên trái là trừ", "IV = 4, IX = 9, XIX = 19.")],
    [docLM, vietLM, docLM], [vietLM, xepLM, docLM], [tongLM, xepLM, vietLM], latLM);
  K(48, "Làm tròn số đến hàng chục, hàng trăm.", ["Đường sắt dài 1 726 km, nói gọn là khoảng bao nhiêu?", ["Khoảng 1 700 km.", "Khoảng 2 000 km.", "Khoảng 1 000 km."]],
    [G("🔟", "Đến hàng chục", "Xem chữ số hàng đơn vị: bé hơn 5 làm tròn xuống, còn lại làm tròn lên.", "1 723 → 1 720; 1 725 → 1 730."), G("💯", "Đến hàng trăm", "Xem chữ số hàng chục.", "1 726 → 1 700; 1 756 → 1 800."), G("🗣️", "Dùng chữ “khoảng”", "Số làm tròn cho ta con số gần đúng.")],
    [lamTron(4, 10), lamTron(4, 100), lamTron(3, 10)], [lamTron(4, 10, 100), lamTron(4, 100), lamTron(4, 10)], [lamTron(4, 100), lamTron(4, 10, 100), lapSo], soLat(4));
  K(49, "Ôn số có bốn chữ số, so sánh, làm tròn, chữ số La Mã.", ["Trong chủ đề này con thích phần nào nhất?", ["Số La Mã.", "Làm tròn số.", "So sánh số."]],
    [G("🔢", "Cấu tạo số", "Nghìn – trăm – chục – đơn vị."), G("⚖️", "So sánh", "So từ hàng cao nhất."), G("🎯", "Làm tròn", "Nhìn hàng liền sau, mốc là 5.")],
    [gom(4), soSanh(4), docLM], [tachTong(4), lamTron(4, 10, 100), sapXep(4)], [lapSo, lonNhat(4), vietLM], soLat(4));
  K(50, "Tính chu vi tam giác, tứ giác, chữ nhật, vuông.", ["Muốn dán dây kim tuyến quanh bảng, con cần biết gì?", ["Độ dài các cạnh.", "Màu bảng.", "Cân nặng bảng."]],
    [G("🔺", "Tam giác, tứ giác", "Chu vi = tổng độ dài các cạnh."), G("▭", "Hình chữ nhật", "(dài + rộng) × 2, cùng đơn vị đo."), G("⬛", "Hình vuông", "cạnh × 4.")],
    [cvTG, cvHV, cvCN], [cvCN, canhHV, cvHV], [rao, rongCN, canhHV], latCV);
  K(51, "Hiểu diện tích của một hình; biết xăng-ti-mét vuông.", ["Tờ giấy và cái nhãn vở, cái nào chiếm nhiều chỗ hơn?", ["Tờ giấy.", "Nhãn vở.", "Bằng nhau."]],
    [G("🟦", "Diện tích", "Là phần mặt phẳng hình đó chiếm."), G("1️⃣", "cm²", "Diện tích hình vuông cạnh 1 cm."), G("🧮", "Đếm ô", "Hình gồm mấy ô 1 cm² thì có diện tích bấy nhiêu cm².")],
    [oVuong, cmv, oVuong], [cmv, oVuong, cmv], [cmv, dtGhep, cmv], latCV);
  K(52, "Tính diện tích hình chữ nhật, hình vuông.", ["Hình chữ nhật có 3 hàng, mỗi hàng 4 ô. Có mấy ô?", ["12 ô.", "7 ô.", "14 ô."]],
    [G("▭", "Chữ nhật", "Diện tích = dài × rộng."), G("⬛", "Vuông", "Diện tích = cạnh × cạnh."), G("⚠️", "Đừng nhầm", "Chu vi đo bằng cm, diện tích đo bằng cm².")],
    [dtCN, dtHV, dtCN], [dtCN, dtTuCV, cvCN], [dtGap, dtGhep, dtTuCV], latCV);
  K(53, "Ôn chu vi, diện tích.", ["Viền khung ảnh là tính chu vi hay diện tích?", ["Chu vi.", "Diện tích.", "Cả hai đều không."]],
    [G("📏", "Chu vi", "Đi quanh hình."), G("🟦", "Diện tích", "Phần bên trong."), G("🧩", "Hình ghép", "Chia thành các hình chữ nhật rồi cộng diện tích.")],
    [cvCN, dtCN, cvHV], [dtHV, rongCN, dtGhep], [dtGap, rao, dtTuCV], latCV);
  K(54, "Cộng trong phạm vi 10 000.", ["2 729 + 4 827: con cộng hàng nào trước?", ["Hàng đơn vị.", "Hàng nghìn.", "Hàng nào cũng được."]],
    [G("➕", "Đặt tính", "Viết thẳng cột các hàng."), G("➡️", "Cộng từ phải sang trái", "Được 10 trở lên thì viết hàng đơn vị, nhớ 1."), G("🧠", "Tính nhẩm", "4 200 + 600 = 4 800.")],
    [cong(10000), nham(1000, 10000), cong(10000)], [cong(10000), nham(100, 10000), tongHai(9000)], [tongHai(9000), timCong(9000), cong(10000)], latTinh);
  K(55, "Trừ trong phạm vi 10 000.", ["Có 5 000 đồng, mua hết 2 000 đồng, còn bao nhiêu?", ["3 000 đồng.", "7 000 đồng.", "2 500 đồng."]],
    [G("➖", "Đặt tính", "Thẳng cột, trừ từ phải sang trái."), G("🔁", "Có nhớ", "Không trừ được thì mượn 10 ở hàng bên trái."), G("✅", "Thử lại", "Hiệu + số trừ = số bị trừ.")],
    [tru(10000), nham(1000, 10000), tru(10000)], [tru(10000), timCong(9000), nham(100, 10000)], [conLai(9000), timCong(9000), tru(10000)], latTinh);
  K(56, "Nhân số có bốn chữ số với số có một chữ số.", ["1 200 × 3 con nhẩm thế nào?", ["12 trăm × 3 = 36 trăm.", "1 200 + 3.", "Con chưa biết."]],
    [G("✖️", "Nhân từ phải sang trái", "Nhân lần lượt đơn vị, chục, trăm, nghìn."), G("🔁", "Nhớ", "Nhớ sang hàng nào thì cộng thêm sau khi nhân hàng đó."), G("🧠", "Nhẩm", "2 000 × 4 = 8 000.")],
    [nhan(4), nhamNC(1000), nhan(4)], [nhan(4), gapLan(9000), bieuThuc(1000)], [gapLan(9000), timNC(4), bieuThuc(100)], latTinh);
  K(57, "Chia số có bốn chữ số cho số có một chữ số.", ["6 000 : 2 bằng bao nhiêu?", ["3 000.", "300.", "4 000."]],
    [G("➗", "Chia từ trái sang phải", "Chia – nhân – trừ – hạ."), G("🧩", "Số dư", "Số dư luôn bé hơn số chia."), G("✅", "Thử lại", "Thương × số chia + số dư = số bị chia.")],
    [chia(4), nhamNC(1000), chia(4)], [chia(4), chiaDu(4), chiaDeu(4)], [chiaDeu(4), chiaDu(4), timNC(4)], latTinh);
  K(58, "Ôn bốn phép tính trong phạm vi 10 000.", ["Phép nào làm trước trong 2 000 + 1 000 × 3?", ["Nhân trước.", "Cộng trước.", "Làm từ phải sang."]],
    [G("➕", "Cộng, trừ", "Từ phải sang trái."), G("✖️", "Nhân, chia", "Nhân từ phải, chia từ trái."), G("🧮", "Biểu thức", "Ngoặc → nhân, chia → cộng, trừ.")],
    [cong(10000), nhan(4), chia(4)], [tru(10000), bieuThuc(1000), timNC(4)], [gapLan(9000), chiaDeu(4), conLai(9000)], latTinh);
  K(59, "Đọc, viết số có năm chữ số; biết số 100 000.", ["Số 10 000 thêm 1 là số nào?", ["10 001.", "11 000.", "20 000."]],
    [G("🔢", "Năm hàng", "Chục nghìn, nghìn, trăm, chục, đơn vị."), G("🗣️", "Đọc số", "45 327: bốn mươi lăm nghìn ba trăm hai mươi bảy."), G("💯", "Số 100 000", "Một trăm nghìn; liền sau 99 999.")],
    [gom(5), hang(5), lien(5)], [tachTong(5), demTiep(1000), lien(5)], [tachTong(5), demTiep(10000), demTiep(100)], soLat(5));
  K(60, "So sánh các số trong phạm vi 100 000.", ["99 999 và 100 000, số nào lớn hơn?", ["100 000.", "99 999.", "Bằng nhau."]],
    [G("📏", "Nhiều chữ số hơn", "thì lớn hơn."), G("➡️", "So từ trái", "Bắt đầu từ hàng chục nghìn."), G("📚", "Sắp xếp", "Tìm số bé nhất trước.")],
    [soSanh(5), lonNhat(5), soSanh(5)], [lonNhat(5), sapXep(5), soSanh(5)], [sapXep(5), lonNhat(5), sapXep(5)], soLat(5));
  K(61, "Làm tròn số đến hàng nghìn, hàng chục nghìn.", ["Sân vận động có 39 800 người, nói gọn là khoảng bao nhiêu?", ["Khoảng 40 000.", "Khoảng 30 000.", "Khoảng 39 000."]],
    [G("🎯", "Hàng nghìn", "Xem chữ số hàng trăm."), G("🎯", "Hàng chục nghìn", "Xem chữ số hàng nghìn."), G("5️⃣", "Mốc 5", "Bé hơn 5 làm tròn xuống, còn lại làm tròn lên.")],
    [lamTron(5, 1000), lamTron(5, 10000), lamTron(4, 1000)], [lamTron(5, 1000, 10000), lamTron(5, 1000), lamTron(5, 100)], [lamTron(5, 10000), lamTron(5, 1000, 10000), lamTron(5, 100)], soLat(5));
  K(62, "Ôn số có năm chữ số, so sánh, làm tròn.", ["Số lớn nhất có năm chữ số là số nào?", ["99 999.", "100 000.", "90 000."]],
    [G("🔢", "Cấu tạo", "Tách số theo từng hàng."), G("⚖️", "So sánh", "So từ hàng chục nghìn."), G("🎯", "Làm tròn", "Nhìn hàng liền sau.")],
    [gom(5), soSanh(5), lien(5)], [tachTong(5), lamTron(5, 1000, 10000), sapXep(5)], [lonNhat(5), demTiep(1000), tachTong(5)], soLat(5));
  K(63, "Cộng trong phạm vi 100 000.", ["30 000 + 20 000 con nhẩm thế nào?", ["3 chục nghìn + 2 chục nghìn.", "30 + 2.", "Con chưa biết."]],
    [G("➕", "Đặt tính", "Thẳng cột năm hàng."), G("🔁", "Có nhớ", "Cộng từ phải sang trái."), G("🧠", "Nhẩm", "25 000 + 5 000 = 30 000.")],
    [cong(100000), nham(1000, 100000), cong(100000)], [cong(100000), nham(10000, 100000), tongHai(90000)], [tongHai(90000), timCong(90000), cong(100000)], latTinhLon);
  K(64, "Trừ trong phạm vi 100 000.", ["100 000 − 40 000 bằng bao nhiêu?", ["60 000.", "6 000.", "140 000."]],
    [G("➖", "Đặt tính", "Thẳng cột, trừ từ phải."), G("🔁", "Mượn", "Mượn 10 ở hàng bên trái khi cần."), G("✅", "Thử lại", "Bằng phép cộng.")],
    [tru(100000), nham(1000, 100000), tru(100000)], [tru(100000), timCong(90000), nham(10000, 100000)], [conLai(90000), timCong(90000), tru(100000)], latTinhLon);
  K(65, "Ôn cộng, trừ trong phạm vi 100 000.", ["Muốn kiểm tra phép trừ, con làm gì?", ["Cộng hiệu với số trừ.", "Trừ thêm lần nữa.", "Đoán."]],
    [G("➕", "Cộng", "Số hạng + số hạng = tổng."), G("➖", "Trừ", "Số bị trừ − số trừ = hiệu."), G("🧩", "Tìm số chưa biết", "Làm phép tính ngược.")],
    [cong(100000), tru(100000), nham(1000, 100000)], [timCong(90000), cong(100000), tru(100000)], [conLai(90000), tongHai(90000), timCong(90000)], latTinhLon);
  K(66, "Xem đồng hồ đến từng phút; biết tháng, năm.", ["Hôm nay là tháng mấy? Tháng này có mấy ngày?", ["Con biết.", "Con xem lịch.", "Con chưa biết."]],
    [G("🕒", "Đồng hồ", "Kim phút chỉ số nào thì nhân với 5 ra số phút."), G("📅", "Một năm", "Có 12 tháng."), G("✊", "Số ngày", "Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29; còn lại 31.")],
    [gio, soNgay, namThang], [gio, gio24, lich], [lich, phut, gio], latDH);
  K(67, "Thực hành xem đồng hồ, xem lịch.", ["Con thức dậy lúc mấy giờ?", ["6 giờ.", "6 giờ 30 phút.", "7 giờ."]],
    [G("⏰", "Giờ kém", "8 giờ 45 phút là 9 giờ kém 15 phút."), G("📆", "Xem lịch", "Cách 7 ngày là cùng thứ."), G("⏳", "Khoảng thời gian", "Đếm số phút từ lúc bắt đầu đến lúc xong.")],
    [gio, namThang, gio24], [gio, lich, phut], [lich, phut, lich], latDH);
  K(68, "Nhận biết tiền Việt Nam, tính tiền mua bán.", ["Con đã tự mua gì bằng tiền chưa?", ["Mua vở.", "Mua bút.", "Chưa."]],
    [G("💵", "Mệnh giá", "Đọc số và chữ “đồng” trên tờ tiền."), G("➕", "Cộng tiền", "Cộng các mệnh giá."), G("🔄", "Trả lại", "Tiền đưa − tiền hàng.")],
    [tongTien, muaNhieu, tongTien], [thoi, muaNhieu, tongTien], [thoi, muaNhieu, thoi], latTinhLon);
  K(69, "Ôn đồng hồ, lịch, tiền.", ["Một tuần con đi học mấy ngày?", ["5 ngày.", "7 ngày.", "3 ngày."]],
    [G("🕒", "Giờ, phút", "1 giờ = 60 phút."), G("📅", "Tuần, tháng, năm", "7 ngày; 12 tháng."), G("💵", "Tiền", "Tính cẩn thận các số 0.")],
    [gio, soNgay, tongTien], [lich, thoi, namThang], [phut, muaNhieu, lich], latDH);
  K(70, "Nhân số có năm chữ số với số có một chữ số.", ["12 000 × 3 bằng bao nhiêu?", ["36 000.", "15 000.", "3 600."]],
    [G("✖️", "Đặt tính", "Nhân từ phải sang trái."), G("🔁", "Nhớ", "Cộng số nhớ vào tích của hàng kế."), G("🧠", "Nhẩm", "20 000 × 4 = 80 000.")],
    [nhan(5), nhamNC(10000), nhan(5)], [nhan(5), gapLan(90000), bieuThuc(10000)], [gapLan(90000), timNC(5), bieuThuc(1000)], latTinhLon);
  K(71, "Chia số có năm chữ số cho số có một chữ số.", ["80 000 : 4 bằng bao nhiêu?", ["20 000.", "2 000.", "40 000."]],
    [G("➗", "Chia từ trái sang phải", "Chia – nhân – trừ – hạ."), G("0️⃣", "Chữ số 0 ở thương", "Hạ xuống mà không đủ chia thì viết 0."), G("🧩", "Số dư", "Bé hơn số chia.")],
    [chia(5), nhamNC(10000), chia(5)], [chia(5), chiaDu(5), chiaDeu(5)], [chiaDeu(5), chiaDu(5), timNC(5)], latTinhLon);
  K(72, "Ôn nhân, chia trong phạm vi 100 000.", ["Gấp 3 lần là làm phép gì?", ["Phép nhân.", "Phép cộng 3.", "Phép chia."]],
    [G("✖️", "Gấp lên", "Nhân với số lần."), G("➗", "Giảm đi", "Chia cho số lần."), G("🧮", "Hai bước", "Tìm một phần trước rồi mới tính tiếp.")],
    [nhan(5), chia(5), nhamNC(10000)], [bieuThuc(10000), chiaDu(5), timNC(5)], [gapLan(90000), chiaDeu(5), bieuThuc(1000)], latTinhLon);
  K(73, "Thu thập, phân loại số liệu; đọc bảng số liệu.", ["Muốn biết cả lớp thích quả gì, con làm thế nào?", ["Hỏi từng bạn rồi ghi lại.", "Đoán.", "Chỉ hỏi một bạn."]],
    [G("📝", "Thu thập", "Hỏi, đếm, quan sát rồi ghi chép."), G("🗂️", "Phân loại", "Xếp những thứ cùng loại vào một nhóm."), G("📊", "Bảng số liệu", "Đọc theo hàng và cột.")],
    [docBang, nhieuNhat, docBang], [tongBang, hon, nhieuNhat], [hon, tongBang, hon], latTK);
  K(74, "Nhận biết có thể, chắc chắn, không thể.", ["Mai là ngày Mặt Trời mọc ở hướng tây. Con thấy thế nào?", ["Không thể.", "Có thể.", "Chắc chắn."]],
    [G("✅", "Chắc chắn", "Luôn xảy ra."), G("❓", "Có thể", "Lúc xảy ra, lúc không."), G("⛔", "Không thể", "Không bao giờ xảy ra.")],
    [khaNang, khaNang, khaNang], [khaNang, khaNang, docBang], [khaNang, hon, khaNang], latTK);
  K(75, "Thực hành thu thập, phân loại, đọc bảng số liệu.", ["Trong nhà con, đồ vật nào nhiều nhất?", ["Bát đũa.", "Sách vở.", "Con sẽ đếm."]],
    [G("🔍", "Chọn việc cần tìm hiểu", "Ví dụ: số cây mỗi loại trong vườn."), G("✏️", "Ghi chép", "Mỗi lần đếm gạch một vạch."), G("📊", "Lập bảng", "Ghi số lượng rồi nhận xét.")],
    [docBang, tongBang, nhieuNhat], [hon, nhieuNhat, tongBang], [hon, tongBang, khaNang], latTK);
  K(76, "Ôn các số trong phạm vi 10 000, 100 000.", ["Số con thích nhất có mấy chữ số?", ["Một chữ số.", "Hai chữ số.", "Nhiều hơn."]],
    [G("🔢", "Đọc, viết", "Theo từng hàng."), G("⚖️", "So sánh", "Đếm chữ số trước."), G("🎯", "Làm tròn", "Mốc là 5.")],
    [gom(5), soSanh(5), docLM], [tachTong(5), lamTron(5, 100, 1000), sapXep(5)], [lonNhat(5), lapSo, lamTron(5, 10000)], soLat(5));
  K(77, "Ôn cộng, trừ trong phạm vi 100 000.", ["Con thấy cộng hay trừ khó hơn?", ["Trừ có nhớ.", "Cộng có nhớ.", "Cả hai dễ."]],
    [G("➕", "Cộng", "Thẳng cột, nhớ 1."), G("➖", "Trừ", "Mượn 1 hàng bên trái."), G("📝", "Giải toán", "Đọc kĩ: hỏi gì, cho gì.")],
    [cong(100000), tru(100000), nham(1000, 100000)], [timCong(90000), tongHai(90000), tru(100000)], [conLai(90000), tongHai(90000), timCong(90000)], latTinhLon);
  K(78, "Ôn nhân, chia trong phạm vi 100 000.", ["Bảng nhân nào con còn hay quên?", ["Bảng 7.", "Bảng 8.", "Con thuộc hết."]],
    [G("✖️", "Nhân", "Từ phải sang trái."), G("➗", "Chia", "Từ trái sang phải."), G("🧮", "Biểu thức", "Ngoặc trước, nhân chia trước cộng trừ.")],
    [nhan(5), chia(5), nhamNC(10000)], [bieuThuc(1000), chiaDu(5), timNC(5)], [chiaDeu(5), gapLan(90000), bieuThuc(10000)], latTinhLon);
  K(79, "Ôn hình học và đo lường.", ["Đo diện tích dùng đơn vị nào con đã học?", ["cm².", "cm.", "kg."]],
    [G("📏", "Chu vi", "Tổng các cạnh."), G("🟦", "Diện tích", "Chữ nhật: dài × rộng; vuông: cạnh × cạnh."), G("🕒", "Đo lường", "mm, g, ml, °C, giờ, phút, tiền.")],
    [cvCN, dtCN, cvHV], [dtHV, rongCN, gio], [dtGap, rao, dtTuCV], latCV);
  K(80, "Ôn bảng số liệu, khả năng xảy ra.", ["Tung đồng xu, được mặt sấp là việc thế nào?", ["Có thể.", "Chắc chắn.", "Không thể."]],
    [G("📊", "Bảng số liệu", "Đọc tên hàng, tên cột."), G("➕", "So và cộng", "Tìm nhiều nhất, ít nhất, tổng."), G("🎲", "Khả năng", "Chắc chắn, có thể, không thể.")],
    [docBang, nhieuNhat, khaNang], [tongBang, hon, khaNang], [hon, tongBang, khaNang], latTK);
  K(81, "Tổng ôn cuối năm.", ["Cả năm học toán, con tiến bộ nhất phần nào?", ["Bảng nhân chia.", "Giải toán.", "Hình học."]],
    [G("🔢", "Số đến 100 000", "Đọc, viết, so sánh, làm tròn."), G("🧮", "Bốn phép tính", "Cẩn thận khi đặt tính."), G("📐", "Hình và đo", "Chu vi, diện tích, giờ, tiền.")],
    [cong(100000), nhan(5), soSanh(5)], [tru(100000), chia(5), dtCN], [gapLan(90000), rongCN, chiaDeu(5)], latTinhLon);
})();
