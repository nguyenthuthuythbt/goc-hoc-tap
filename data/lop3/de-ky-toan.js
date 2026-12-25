// Đề Toán giữa kì I, giữa kì II, cuối kì II – tự soạn theo mục lục sách Kết nối tri thức. Đáp án do máy tính, số cố định theo từng đề.
(function () {
  const { svg, net, chu } = window.DE_HELP;
  const f = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const soGo = (n) => (n > 999 ? [f(n), String(n)] : [String(n)]);
  const tong = (a) => Math.round(a.reduce((n, x) => n + x.d, 0) * 100) / 100;

  function may(hat) {
    let h = hat * 7919 + 101;
    const r = (a, b) => { h = (h * 48271) % 2147483647; return a + (h % (b - a + 1)); };
    const xao = (a) => { const s = a.slice(); for (let i = s.length - 1; i > 0; i--) { const j = r(0, i); [s[i], s[j]] = [s[j], s[i]]; } return s; };
    const abc = (q, dung, sai, gt, them) => { const o = xao([dung, ...sai]); return { k: "chon", d: 0.5, q, o, a: o.indexOf(dung), gt, ...them }; };
    // trắc nghiệm số: tự bù phương án nhiễu nếu trùng
    const tn = (q, dung, sai, gt, dv = "", them) => {
      const s = [];
      for (const x of [...sai, dung + 10, dung - 10, dung + 1, dung - 1, dung + 2]) if (x > 0 && x !== dung && Number.isInteger(x) && !s.includes(x) && s.length < 3) s.push(x);
      return abc(q, f(dung) + dv, s.map((x) => f(x) + dv), gt, them);
    };
    const go = (d, q, a, gt, donVi, them) => ({ k: "go", d, q, a: (Array.isArray(a) ? a : soGo(a)).flatMap((x) => (/²/.test(donVi) ? [x, `${x} ${donVi.replace("²", "2")}`] : [x])), gt, ...(donVi && { donVi }), ...them });
    const ds = (q, dung, gt) => ({ k: "chon", d: 0.5, q: "Đúng hay sai? " + q, o: ["Đúng", "Sai"], a: dung ? 0 : 1, gt });
    return { r, xao, abc, tn, go, ds };
  }

  // ---------- Hình ----------
  const hcn = (dai, rong, dv = "cm") => svg(290, 150, `<rect x="20" y="15" width="190" height="95" fill="#dff1fb" stroke="#233" stroke-width="3"/>` + chu(115, 138, `${dai} ${dv}`) + chu(250, 68, `${rong} ${dv}`), `Hình chữ nhật dài ${dai} ${dv}, rộng ${rong} ${dv}`);
  const vuong = (c, dv = "cm") => svg(190, 150, `<rect x="20" y="10" width="100" height="100" fill="#fff1cc" stroke="#233" stroke-width="3"/>` + chu(70, 138, `${c} ${dv}`), `Hình vuông cạnh ${c} ${dv}`);
  const doan = (dai) => svg(300, 70, net("M20 30 H280 M20 22 V38 M150 22 V38 M280 22 V38") + chu(20, 60, "A") + chu(150, 60, "M") + chu(280, 60, "B") + chu(150, 16, `AB = ${dai} cm`), `Đoạn thẳng AB dài ${dai} cm, M là trung điểm`);
  const tron = svg(170, 150, '<circle cx="85" cy="75" r="65" fill="#fff" stroke="#233" stroke-width="3"/>' + net("M20 75 H150") + '<circle cx="85" cy="75" r="4" fill="#233"/>' + chu(85, 98, "O") + chu(9, 82, "A") + chu(161, 82, "B"), "Hình tròn tâm O, đường kính AB");
  const phan = (n) => svg(n * 45 + 10, 60, Array.from({ length: n }, (_, i) => `<rect x="${5 + i * 45}" y="8" width="45" height="44" fill="${i ? "#fff" : "#ffb347"}" stroke="#233" stroke-width="2"/>`).join(""), `Hình chia ${n} phần bằng nhau, tô màu 1 phần`);
  const oVuong = (hang) => svg(230, hang.length * 30 + 10, hang.map((n, i) => Array.from({ length: n }, (_, j) => `<rect x="${5 + j * 30}" y="${5 + i * 30}" width="30" height="30" fill="#c9e8c5" stroke="#233" stroke-width="2"/>`).join("")).join(""), "Hình gồm các ô vuông 1 cm²");
  const dongHo = (gio, phut) => {
    let s = '<circle cx="80" cy="80" r="74" fill="#fff" stroke="#2f6fe0" stroke-width="6"/>';
    for (let i = 0; i < 60; i++) { const g = i * Math.PI / 30, a = i % 5 ? 67 : 63; s += `<line x1="${80 + a * Math.sin(g)}" y1="${80 - a * Math.cos(g)}" x2="${80 + 71 * Math.sin(g)}" y2="${80 - 71 * Math.cos(g)}" stroke="#233" stroke-width="${i % 5 ? 1 : 2}"/>`; }
    for (let i = 1; i <= 12; i++) s += `<text x="${80 + 51 * Math.sin(i * Math.PI / 6)}" y="${86 - 51 * Math.cos(i * Math.PI / 6)}" font-size="16" font-weight="700" text-anchor="middle">${i}</text>`;
    const kim = (g, dai, rong, mau) => `<line x1="80" y1="80" x2="${80 + dai * Math.sin(g)}" y2="${80 - dai * Math.cos(g)}" stroke="${mau}" stroke-width="${rong}" stroke-linecap="round"/>`;
    return svg(160, 160, s + kim((gio % 12 + phut / 60) * Math.PI / 6, 30, 6, "#233") + kim(phut * Math.PI / 30, 56, 3, "#d33"), "Mặt đồng hồ có kim giờ ngắn và kim phút dài");
  };
  const bang = (dau, hang) => `<table style="border-collapse:collapse;margin:auto;font-size:18px">${[dau, ...hang].map((h, i) => `<tr>${h.map((o, j) => `<t${i && j ? "d" : "h"} style="border:2px solid #233;padding:6px 12px;background:${i && j ? "#fff" : "#fff1cc"}">${o}</t${i && j ? "d" : "h"}>`).join("")}</tr>`).join("")}</table>`;
  const LM = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

  // ---------- Dựng một đề: mỗi ô câu hỏi có 3 kiểu, đề sau đổi kiểu và đổi số ----------
  const DE = [];
  function dung(ky, ten, soDe, hat, o1, o2) {
    for (let i = 0; i < soDe; i++) {
      const m = may(hat + i);
      const lay = (o, j) => o[(i + j) % o.length](m);
      const p1 = o1.map(lay), p2 = o2.map(lay);
      DE.push({ id: `${ky}-t${i + 1}`, ky, mon: "Toán", ten: `${ten} số ${i + 1}`, phut: 40, phan: [{ ten: `Phần I. Trắc nghiệm (${tong(p1)} điểm)`, cau: p1 }, { ten: `Phần II. Tự luận (${tong(p2)} điểm)`, cau: p2 }] });
    }
  }
  const batKi = (m, a, b, n) => { const s = []; while (s.length < n) { const x = m.r(a, b); if (!s.includes(x)) s.push(x); } return s; };
  const chuSo = (m, n) => { let a; do a = Array.from({ length: n }, (_, i) => m.r(i ? 0 : 1, 9)); while (new Set(a).size < n || a[n - 1] === 0); return a; };
  const lonBe = (a, b) => (m) => { const lon = m.r(0, 1), s = batKi(m, a, b, 4), k = lon ? Math.max(...s) : Math.min(...s); return m.abc(`Trong các số ${s.map(f).join("; ")}, số ${lon ? "lớn" : "bé"} nhất là:`, f(k), s.filter((x) => x !== k).map(f), "So sánh từ hàng cao nhất, bằng nhau thì xét hàng tiếp theo."); };
  const thuTu = (a, b) => (m) => { const s = batKi(m, a, b, 4), t = s.slice().sort((x, y) => x - y), v = (x) => x.map(f).join("; "); return m.abc("Dãy số nào được viết theo thứ tự từ bé đến lớn?", v(t), [v(t.slice().reverse()), v([t[1], t[0], t[2], t[3]]), v([t[0], t[1], t[3], t[2]])], `Số bé nhất là ${f(t[0])}, số lớn nhất là ${f(t[3])}.`); };
  const lienKe = (a, b) => (m) => { const x = m.r(a, b) * 10 + (m.r(0, 1) ? 9 : 0), sau = x % 10 === 9; const d = sau ? x + 1 : x - 1; return m.tn(`Số liền ${sau ? "sau" : "trước"} của số ${f(x)} là:`, d, [sau ? x - 1 : x + 1, sau ? x + 10 : x - 10, sau ? x + 2 : x - 2], `Số liền ${sau ? "sau thì cộng thêm 1" : "trước thì bớt đi 1"}: ${f(x)} ${sau ? "+" : "−"} 1 = ${f(d)}.`); };
  const cong = (a, b, max) => (m) => { let x, y; do { x = m.r(a, b); y = m.r(a, b); } while (x + y > max || x % 10 + y % 10 < 10); return m.go(0.5, `Đặt tính rồi tính: ${f(x)} + ${f(y)} = …`, x + y, "Cộng từ phải sang trái, nhớ sang hàng bên cạnh."); };
  const tru = (a, b) => (m) => { let x, y; do { x = m.r(a, b); y = m.r(a, b); } while (x - y < 100 || x % 10 >= y % 10); return m.go(0.5, `Đặt tính rồi tính: ${f(x)} − ${f(y)} = …`, x - y, `Thử lại: ${f(x - y)} + ${f(y)} = ${f(x)}.`); };
  const nhan = (a, b, max) => (m) => { let x, y; do { x = m.r(a, b); y = m.r(3, 7); } while (x * y > max); return m.go(0.5, `Đặt tính rồi tính: ${f(x)} × ${y} = …`, x * y, "Nhân từ phải sang trái, nhớ cộng phần nhớ."); };
  const chiaH = (a, b) => (m) => { const y = m.r(3, 8), t = m.r(Math.ceil(a / y), Math.floor(b / y)); return m.go(0.5, `Đặt tính rồi tính: ${f(t * y)} : ${y} = …`, t, `Thử lại: ${f(t)} × ${y} = ${f(t * y)}.`); };

  // ================= GIỮA KÌ I (Toán bài 1–19) =================
  dung("gk1", "Đề giữa kì I", 5, 11, [
    [(m) => { const [a, b, c] = chuSo(m, 3), n = a * 100 + b * 10 + c; return m.tn(`Số gồm ${a} trăm, ${b} chục và ${c} đơn vị là:`, n, [a * 100 + c * 10 + b, c * 100 + b * 10 + a, b * 100 + a * 10 + c].filter((x) => x > 99), `${a} trăm, ${b} chục, ${c} đơn vị viết là ${n}.`); },
      lienKe(20, 98),
      (m) => { const [a, b, c] = chuSo(m, 3).map((x) => x || 5), n = a * 100 + b * 10 + c; return m.tn(`Trong số ${n}, chữ số ở hàng chục có giá trị là:`, b * 10, [b, b * 100, a * 100], `Chữ số hàng chục là ${b}, giá trị là ${b * 10}.`); }],
    [lonBe(310, 989), thuTu(310, 989)],
    [(m) => { const a = m.r(6, 9), b = m.r(4, 9); return m.tn(`${a} × ${b} = ?`, a * b, [a * b + a, a * b - a, a * b + 1], `Bảng nhân ${a}: ${a} × ${b} = ${a * b}.`); },
      (m) => { const a = m.r(6, 9), b = m.r(4, 9); return m.tn(`${a * b} : ${a} = ?`, b, [b + 1, b - 1, b + 2], `Vì ${a} × ${b} = ${a * b}.`); },
      (m) => { const a = m.r(6, 9), b = m.r(3, 8); return m.tn(`${a} × ${b} + ${a} = ?`, a * (b + 1), [a * b, a * (b + 2), a * b + b].filter((x) => x !== a * (b + 1)), `${b} lần ${a} thêm 1 lần ${a} là ${b + 1} lần ${a}: ${a} × ${b + 1} = ${a * (b + 1)}.`); }],
    [(m) => { const a = m.r(115, 380), x = m.r(120, 400); return m.tn(`Số thích hợp: … + ${a} = ${a + x}`, x, [a + x + a, x + 10, x - 10], `Số hạng = tổng trừ số hạng kia: ${a + x} − ${a} = ${x}.`); },
      (m) => { const b = m.r(115, 380), x = m.r(120, 400); return m.tn(`Số thích hợp: … − ${b} = ${x}`, x + b, [Math.abs(x - b), x + b + 10, x + b - 10], `Số bị trừ = hiệu cộng số trừ: ${x} + ${b} = ${x + b}.`); },
      (m) => { const x = m.r(115, 380), h = m.r(120, 400); return m.tn(`Số thích hợp: ${x + h} − … = ${h}`, x, [x + h + h, x + 10, x - 10], `Số trừ = số bị trừ trừ hiệu: ${x + h} − ${h} = ${x}.`); }],
    [(m) => { const a = m.r(6, 9), x = m.r(5, 9); return m.tn(`Số thích hợp: … × ${a} = ${a * x}`, x, [x + 1, x - 1, a * x - a], `Thừa số = tích chia thừa số kia: ${a * x} : ${a} = ${x}.`); },
      (m) => { const b = m.r(6, 9), t = m.r(4, 9); return m.tn(`Số thích hợp: … : ${b} = ${t}`, b * t, [b + t, b * t + b, b * t - b], `Số bị chia = thương nhân số chia: ${t} × ${b} = ${b * t}.`); },
      (m) => { const x = m.r(6, 9), t = m.r(4, 9); return m.tn(`Số thích hợp: ${x * t} : … = ${t}`, x, [x + 1, x - 1, x * t - t], `Số chia = số bị chia chia cho thương: ${x * t} : ${t} = ${x}.`); }],
    [(m) => { const n = m.r(3, 9), x = m.r(4, 9); return m.tn(`1/${n} của ${n * x} quả cam là … quả cam.`, x, [n * x - n, x + 1, n * x - x], `${n * x} : ${n} = ${x}.`); },
      (m) => { const n = m.r(3, 8), x = m.r(4, 9); return m.tn(`Lan có ${n * x} nhãn vở, Lan cho em 1/${n} số nhãn vở. Lan cho em bao nhiêu nhãn vở?`, x, [n * x - x, n * x - n, x + n], `${n * x} : ${n} = ${x} (nhãn vở).`); }],
    [(m) => { const n = m.r(3, 7); return m.abc("Đã tô màu một phần mấy hình bên?", `1/${n}`, [`1/${n + 1}`, `1/${n - 1}`, `1/${n + 2}`], `Hình chia thành ${n} phần bằng nhau, tô màu 1 phần.`, { hinh: phan(n) }); }],
    [(m) => { const a = m.r(4, 12); return m.tn(`M là trung điểm của đoạn thẳng AB. Độ dài đoạn AM là:`, a, [a * 2, a + 2, a * 4], `AM = ${2 * a} : 2 = ${a} (cm).`, " cm", { hinh: doan(2 * a) }); },
      (m) => { const a = m.r(5, 14); return m.tn(`O là trung điểm của đoạn thẳng CD, biết CO dài ${a} cm. Đoạn CD dài:`, 2 * a, [a, a + 2, 3 * a], `CD gấp 2 lần CO: ${a} × 2 = ${2 * a} (cm).`, " cm"); }],
    [(m) => { const a = m.r(3, 9); return m.tn(`Hình tròn tâm O có đường kính AB dài ${2 * a} cm. Bán kính OA dài:`, a, [2 * a, 4 * a, a + 2], `Bán kính bằng một nửa đường kính: ${2 * a} : 2 = ${a} (cm).`, " cm", { hinh: tron }); },
      (m) => m.abc("Nhìn hình tròn tâm O, AB đi qua O. Câu nào đúng?", "O là trung điểm của AB.", ["AB là bán kính.", "OA dài gấp 2 lần AB.", "OA dài hơn OB."], "OA và OB đều là bán kính nên bằng nhau, O ở chính giữa AB.", { hinh: tron })],
    [(m) => { const a = m.r(2, 8), b = m.r(3, 9); return m.tn(`${a} m ${b} cm = … cm`, a * 100 + b, [a * 10 + b, a * 100 + b * 10, a + b], `${a} m = ${a * 100} cm, thêm ${b} cm.`); },
      (m) => m.ds("Hình chữ nhật có 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.", true, "Đó là đặc điểm của hình chữ nhật."),
      (m) => m.ds("Hình vuông có 4 góc vuông nhưng các cạnh dài ngắn khác nhau.", false, "Hình vuông có 4 góc vuông và 4 cạnh bằng nhau.")]
  ], [
    [cong(150, 700, 999)], [tru(210, 980)],
    [(m) => { const a = m.r(6, 9), b = m.r(4, 9), c = m.r(25, 130); return m.go(0.5, `Tính: ${a} × ${b} + ${c} = …`, a * b + c, `${a} × ${b} = ${a * b}; ${a * b} + ${c} = ${a * b + c}.`); },
      (m) => { const a = m.r(6, 9), b = m.r(4, 9), c = m.r(125, 330); return m.go(0.5, `Tính: ${a * b} : ${a} + ${c} = …`, b + c, `${a * b} : ${a} = ${b}; ${b} + ${c} = ${b + c}.`); }],
    [(m) => { const n = m.r(3, 6), k = m.r(2, 3), x = m.r(4, 9); return m.go(0.5, `Tính: ${n * x} : ${n} × ${k} = …`, x * k, `Tính từ trái sang phải: ${n * x} : ${n} = ${x}; ${x} × ${k} = ${x * k}.`); }],
    [(m) => { const b = m.r(6, 9), t = m.r(6, 9); return m.go(0.5, `Điền số: … : ${b} = ${t}`, b * t, `${t} × ${b} = ${b * t}.`); },
      (m) => { const x = m.r(140, 420), a = m.r(135, 450); return m.go(0.5, `Điền số: ${a} + … = ${a + x}`, x, `${a + x} − ${a} = ${x}.`); }],
    [(m) => { const a = m.r(6, 9), b = m.r(4, 8); return m.go(1, `Mỗi hộp có ${a} chiếc bánh. Hỏi ${b} hộp như thế có bao nhiêu chiếc bánh?`, a * b, `${a} × ${b} = ${a * b} (chiếc).`, "chiếc"); },
      (m) => { const a = m.r(6, 9), b = m.r(5, 9); return m.go(1, `Cô giáo chia đều ${a * b} quyển vở cho ${a} bạn. Mỗi bạn được bao nhiêu quyển vở?`, b, `${a * b} : ${a} = ${b} (quyển).`, "quyển"); },
      (m) => { const a = m.r(6, 8), b = m.r(4, 5); return m.go(1, `Lớp 3A có ${a * b} bạn xếp thành các hàng, mỗi hàng ${a} bạn. Lớp 3A xếp được bao nhiêu hàng?`, b, `${a * b} : ${a} = ${b} (hàng).`, "hàng"); }],
    [(m) => { const a = m.r(215, 420), b = m.r(35, 160); return m.go(1, `Buổi sáng cửa hàng bán ${a} kg gạo, buổi chiều bán nhiều hơn buổi sáng ${b} kg. Buổi chiều cửa hàng bán bao nhiêu ki-lô-gam gạo?`, a + b, `${a} + ${b} = ${a + b} (kg).`, "kg"); },
      (m) => { const a = m.r(315, 620), b = m.r(135, 260); return m.go(1, `Khối 3 thu được ${a} vỏ hộp sữa, khối 2 thu được ít hơn khối 3 là ${b} vỏ hộp. Khối 2 thu được bao nhiêu vỏ hộp?`, a - b, `${a} − ${b} = ${a - b} (vỏ hộp).`, "vỏ hộp"); }],
    [(m) => { const x = m.r(4, 9), a = m.r(6, 9); return m.go(0.5, `Nâng cao: Lấy một số nhân với ${a} rồi cộng 10 thì được ${x * a + 10}. Số đó là …`, x, `Tính ngược: ${x * a + 10} − 10 = ${x * a}; ${x * a} : ${a} = ${x}.`); },
      (m) => { const [a, b, c] = chuSo(m, 3).sort((p, q) => q - p).map((x, i) => x || 1); const s = [...new Set([a, b, c])]; const t = s.length < 3 ? [7, 4, 1] : s; const L = +t.join(""), B = +t.slice().reverse().join(""); return m.go(0.5, `Nâng cao: Từ ba chữ số ${t.slice().sort((p, q) => (p * 7) % 10 - (q * 7) % 10).join(", ")}, lập số lớn nhất và số bé nhất có ba chữ số khác nhau. Hiệu của hai số đó là …`, L - B, `Lớn nhất ${L}, bé nhất ${B}: ${L} − ${B} = ${L - B}.`); },
      (m) => { const n = m.r(6, 9), k = m.r(3, 6); return m.go(0.5, `Nâng cao: Trồng ${n} cây thành một hàng thẳng, hai cây liền nhau cách nhau ${k} m, đầu và cuối hàng đều có cây. Hàng cây dài … m.`, (n - 1) * k, `${n} cây có ${n - 1} khoảng cách: ${k} × ${n - 1} = ${(n - 1) * k} (m).`, "m"); }]
  ]);

  // ================= GIỮA KÌ II (Toán bài 45–58) =================
  const laMa = [
    (m) => { const n = m.r(11, 20); return m.tn(`Số La Mã ${LM[n]} có giá trị là:`, n, [n - 2, n + 1, n - 1], `${LM[n]} đọc là ${n}.`); },
    (m) => { const n = [4, 9, 14, 19][m.r(0, 3)], s = { 4: ["IIII", "VI", "IX"], 9: ["VIIII", "XI", "IV"], 14: ["XVI", "XIIII", "XIX"], 19: ["XXI", "XVIIII", "XIV"] }[n]; return m.abc(`Số ${n} viết bằng chữ số La Mã là:`, LM[n], s, `${n} viết là ${LM[n]}: chữ I đứng trước để bớt đi 1.`); },
    (m) => { const s = batKi(m, 4, 20, 4), k = Math.max(...s); return m.abc(`Trong các số ${s.map((x) => LM[x]).join(", ")}, số lớn nhất là:`, LM[k], s.filter((x) => x !== k).map((x) => LM[x]), `Đổi ra: ${s.map((x) => `${LM[x]} = ${x}`).join(", ")}.`); }];
  const chuVi = [
    (m) => { const b = m.r(12, 40), a = b + m.r(8, 45); return m.tn("Chu vi hình chữ nhật bên là:", (a + b) * 2, [a + b, a * 2 + b, (a + b) * 2 + 10], `(${a} + ${b}) × 2 = ${(a + b) * 2} (cm).`, " cm", { hinh: hcn(a, b) }); },
    (m) => { const a = m.r(12, 95); return m.tn("Chu vi hình vuông bên là:", a * 4, [a * 2, a * 3, a * 4 + 4], `${a} × 4 = ${a * 4} (cm).`, " cm", { hinh: vuong(a) }); },
    (m) => { const a = m.r(15, 30), b = a + m.r(2, 8), c = b + m.r(2, 8); return m.tn(`Hình tam giác có độ dài ba cạnh là ${a} cm, ${b} cm và ${c} cm. Chu vi hình tam giác đó là:`, a + b + c, [a + b, (a + b + c) * 2, a + b + c + 10], `${a} + ${b} + ${c} = ${a + b + c} (cm).`, " cm"); }];
  const dienTich = [
    (m) => { const b = m.r(4, 9), a = m.r(11, 25); return m.tn("Diện tích hình chữ nhật bên là:", a * b, [(a + b) * 2, a + b, a * b + 10], `Diện tích = chiều dài × chiều rộng: ${a} × ${b} = ${a * b} (cm²).`, " cm²", { hinh: hcn(a, b) }); },
    (m) => { const a = m.r(5, 9); return m.tn("Diện tích hình vuông bên là:", a * a, [a * 4, a * 2, a * a + a], `Diện tích = cạnh × cạnh: ${a} × ${a} = ${a * a} (cm²).`, " cm²", { hinh: vuong(a) }); },
    (m) => { const h = [m.r(4, 7), m.r(3, 7), m.r(2, 5)], t = h.reduce((x, y) => x + y); return m.tn("Mỗi ô vuông có diện tích 1 cm². Diện tích hình bên là:", t, [t + 1, t - 1, t + 2], `Đếm từng hàng: ${h.join(" + ")} = ${t} (ô vuông).`, " cm²", { hinh: oVuong(h) }); }];

  dung("gk2", "Đề giữa kì II", 5, 41, [
    [(m) => { const [a, b, c, d] = chuSo(m, 4), n = a * 1000 + b * 100 + c * 10 + d; return m.tn(`Số gồm ${a} nghìn, ${b} trăm, ${c} chục và ${d} đơn vị là:`, n, [a * 1000 + c * 100 + b * 10 + d, a * 1000 + b * 100 + d * 10 + c, d * 1000 + b * 100 + c * 10 + a], `Viết lần lượt từ hàng nghìn: ${f(n)}.`); },
      lienKe(130, 980),
      (m) => { const a = m.r(2, 9), c = m.r(1, 9), d = m.r(1, 9); return m.abc(`Số ${f(a * 1000 + c * 10 + d)} viết thành tổng là:`, `${f(a * 1000)} + ${c * 10} + ${d}`, [`${f(a * 1000)} + ${c * 100} + ${d}`, `${a * 100} + ${c * 10} + ${d}`, `${f(a * 1000)} + ${c} + ${d}`], `Số này có ${a} nghìn, 0 trăm, ${c} chục, ${d} đơn vị.`); }],
    [lonBe(3010, 9890), thuTu(3010, 9890)],
    laMa,
    [(m) => { const c = m.r(120, 980), d = m.r(1, 9), n = c * 10 + d, k = d >= 5 ? (c + 1) * 10 : c * 10; return m.tn(`Làm tròn số ${f(n)} đến hàng chục, ta được:`, k, [d >= 5 ? c * 10 : (c + 1) * 10, Math.floor(n / 100) * 100, k + 100].filter((x) => x !== k), `Chữ số hàng đơn vị là ${d}, ${d >= 5 ? "từ 5 trở lên nên làm tròn lên" : "bé hơn 5 nên làm tròn xuống"}.`); },
      (m) => { const c = m.r(12, 97), t = m.r(1, 9), n = c * 100 + t * 10 + m.r(1, 9), k = t >= 5 ? (c + 1) * 100 : c * 100; return m.tn(`Làm tròn số ${f(n)} đến hàng trăm, ta được:`, k, [t >= 5 ? c * 100 : (c + 1) * 100, Math.floor(n / 10) * 10, k + 1000], `Chữ số hàng chục là ${t}, ${t >= 5 ? "từ 5 trở lên nên làm tròn lên" : "bé hơn 5 nên làm tròn xuống"}.`); }],
    chuVi, dienTich,
    [(m) => { const a = m.r(2, 5), b = m.r(1, 4); return m.tn(`Tính nhẩm: ${f(a * 1000)} + ${f(b * 1000 + 500)} = ?`, (a + b) * 1000 + 500, [(a + b) * 1000, (a + b) * 100 + 50, (a + b + 1) * 1000 + 500], `${a} nghìn + ${b} nghìn = ${a + b} nghìn, thêm 5 trăm.`); },
      (m) => { const a = m.r(2, 4), b = m.r(2, 2); return m.tn(`Tính nhẩm: ${f(a * 1000)} × ${b} = ?`, a * b * 1000, [a * b * 100, (a + b) * 1000, a * b * 1000 + 1000], `${a} nghìn × ${b} = ${a * b} nghìn.`); },
      (m) => { const b = m.r(2, 4), a = m.r(2, 2); return m.tn(`Tính nhẩm: ${f(a * b * 1000)} : ${b} = ?`, a * 1000, [a * 100, a * b * 100, a * 1000 + 1000], `${a * b} nghìn : ${b} = ${a} nghìn.`); }],
    [(m) => { const c = m.r(5, 9); return m.tn(`Một hình vuông có chu vi ${c * 4} cm. Diện tích hình vuông đó là:`, c * c, [c * 4, c * 2, c * c + c], `Cạnh: ${c * 4} : 4 = ${c} (cm). Diện tích: ${c} × ${c} = ${c * c} (cm²).`, " cm²"); },
      (m) => { const b = m.r(4, 9), k = m.r(2, 3); return m.tn(`Hình chữ nhật có chiều rộng ${b} cm, chiều dài gấp ${k} lần chiều rộng. Diện tích hình chữ nhật là:`, b * b * k, [(b + b * k) * 2, b * k, b * b], `Chiều dài: ${b} × ${k} = ${b * k} (cm). Diện tích: ${b * k} × ${b} = ${b * b * k} (cm²).`, " cm²"); }],
    [(m) => { const a = m.r(2, 8); return m.ds(`${f(a * 1000)} + 99 lớn hơn ${f(a * 1000 + 100)}.`, false, `${f(a * 1000)} + 99 = ${f(a * 1000 + 99)}, bé hơn ${f(a * 1000 + 100)}.`); },
      (m) => m.ds("Số bé nhất có bốn chữ số là 1 000.", true, "Bớt 1 nữa là 999, chỉ còn ba chữ số."),
      (m) => { const a = m.r(4, 9); return m.ds(`Hình vuông cạnh ${a} cm có chu vi là ${a * a} cm.`, a === 4, a === 4 ? "4 × 4 = 16 (cm)." : `Chu vi là ${a} × 4 = ${a * 4} (cm).`); }],
    [(m) => { const a = m.r(1, 6) * 1000 + m.r(1, 5) * 100, b = [100, 200, 500][m.r(0, 2)]; return m.tn(`Số tiếp theo của dãy ${[0, 1, 2, 3].map((i) => f(a + i * b)).join("; ")}; … là:`, a + 4 * b, [a + 5 * b, a + 4 * b + 10, a + 3 * b + 10], `Mỗi số hơn số trước ${b} đơn vị.`); },
      (m) => { const n = 9876 - 0; return m.tn("Số lớn nhất có bốn chữ số khác nhau là:", n, [9999, 9867, 1023], "Chọn bốn chữ số lớn nhất khác nhau 9, 8, 7, 6 xếp từ lớn đến bé."); },
      (m) => m.tn("Số bé nhất có bốn chữ số khác nhau là:", 1023, [1000, 1234, 1032], "Hàng nghìn bé nhất là 1, sau đó đến 0, 2, 3.")]
  ], [
    [cong(1250, 7200, 9999)], [tru(2100, 9800)], [nhan(1105, 3200, 9999)], [chiaH(2400, 9900)],
    [(m) => { const x = m.r(1105, 2300), k = m.r(3, 4); return m.go(0.5, `Điền số: … : ${k} = ${f(x)}`, x * k, `${f(x)} × ${k} = ${f(x * k)}.`); },
      (m) => { const x = m.r(1205, 4300), a = m.r(1130, 4500); return m.go(0.5, `Điền số: … + ${f(a)} = ${f(a + x)}`, x, `${f(a + x)} − ${f(a)} = ${f(x)}.`); },
      (m) => { const a = m.r(2, 6) * 1000 + m.r(100, 900), b = m.r(105, 320), k = m.r(3, 6); return m.go(0.5, `Tính giá trị biểu thức: ${f(a)} − ${b} × ${k} = …`, a - b * k, `Nhân trước: ${b} × ${k} = ${f(b * k)}; ${f(a)} − ${f(b * k)} = ${f(a - b * k)}.`); }],
    [(m) => { const a = m.r(1120, 2100), k = m.r(2, 3); return m.go(1, `Đội Một trồng được ${f(a)} cây, đội Hai trồng được gấp ${k} lần đội Một. Cả hai đội trồng được bao nhiêu cây?`, a * (k + 1), `Đội Hai: ${f(a)} × ${k} = ${f(a * k)} (cây). Cả hai đội: ${f(a)} + ${f(a * k)} = ${f(a * (k + 1))} (cây).`, "cây"); },
      (m) => { const k = m.r(3, 5), x = m.r(425, 980); return m.go(1, `Kho có ${f(k * x)} kg thóc, đã chuyển đi 1/${k} số thóc. Trong kho còn lại bao nhiêu ki-lô-gam thóc?`, k * x - x, `Đã chuyển: ${f(k * x)} : ${k} = ${f(x)} (kg). Còn lại: ${f(k * x)} − ${f(x)} = ${f(k * x - x)} (kg).`, "kg"); },
      (m) => { const k = m.r(3, 4), x = m.r(1150, 2100), b = m.r(520, 990); return m.go(1, `Có ${k} xe, mỗi xe chở ${f(x)} viên gạch. Đã dỡ xuống ${b} viên. Trên các xe còn lại bao nhiêu viên gạch?`, k * x - b, `${f(x)} × ${k} = ${f(k * x)}; ${f(k * x)} − ${b} = ${f(k * x - b)} (viên).`, "viên"); }],
    [(m) => { const b = m.r(6, 9), a = b * m.r(2, 3); return m.go(1, `Mảnh bìa hình chữ nhật có chiều rộng ${b} cm, chiều dài ${a} cm. Diện tích mảnh bìa là bao nhiêu xăng-ti-mét vuông?`, a * b, `${a} × ${b} = ${a * b} (cm²).`, "cm²"); },
      (m) => { const b = m.r(25, 48), k = m.r(2, 3); return m.go(1, `Khu vườn hình chữ nhật có chiều rộng ${b} m, chiều dài gấp ${k} lần chiều rộng. Bác Tư rào quanh vườn. Hàng rào dài bao nhiêu mét?`, b * (k + 1) * 2, `Chiều dài: ${b} × ${k} = ${b * k} (m). Hàng rào là chu vi: (${b * k} + ${b}) × 2 = ${b * (k + 1) * 2} (m).`, "m"); }],
    [(m) => { const c = m.r(6, 9), k = m.r(3, 5); return m.go(0.5, `Nâng cao: Ghép ${k} hình vuông cạnh ${c} cm thành một hàng, được một hình chữ nhật. Chu vi hình chữ nhật đó là … cm.`, (c * k + c) * 2, `Dài ${c} × ${k} = ${c * k} (cm), rộng ${c} cm. Chu vi: (${c * k} + ${c}) × 2 = ${(c * k + c) * 2} (cm).`, "cm"); },
      (m) => { const a = m.r(3, 9); return m.go(0.5, `Nâng cao: Có bao nhiêu số tròn trăm lớn hơn ${f(a * 1000)} và bé hơn ${f((a + 1) * 1000)}?`, 9, `Từ ${f(a * 1000 + 100)} đến ${f(a * 1000 + 900)}: có 9 số.`, "số"); },
      (m) => { const x = m.r(1100, 1900), k = m.r(3, 4); return m.go(0.5, `Nâng cao: Lấy một số trừ đi 500 rồi chia cho ${k} thì được ${f(x)}. Số đó là …`, x * k + 500, `Tính ngược: ${f(x)} × ${k} = ${f(x * k)}; ${f(x * k)} + 500 = ${f(x * k + 500)}.`); }]
  ]);

  // ================= CUỐI KÌ II (cả học kì II) =================
  dung("ck2", "Đề cuối kì II", 6, 71, [
    [(m) => { const [a, b, c, d, e] = chuSo(m, 5), n = +[a, b, c, d, e].join(""); return m.tn(`Số gồm ${a} chục nghìn, ${b} nghìn, ${c} trăm, ${d} chục và ${e} đơn vị là:`, n, [+[a, c, b, d, e].join(""), +[a, b, c, e, d].join(""), +[a, b, d, c, e].join("")], `Viết lần lượt từ hàng chục nghìn: ${f(n)}.`); },
      lienKe(2300, 9800),
      (m) => { const [a, b, c, d, e] = chuSo(m, 5).map((x) => x || 6), n = +[a, b, c, d, e].join(""); return m.tn(`Trong số ${f(n)}, chữ số ở hàng nghìn có giá trị là:`, b * 1000, [b * 100, b, a * 10000], `Chữ số hàng nghìn là ${b}, giá trị là ${f(b * 1000)}.`); }],
    [lonBe(30100, 98900), thuTu(30100, 98900)],
    [(m) => { const c = m.r(12, 97), t = m.r(1, 9), n = c * 1000 + t * 100 + m.r(11, 89), k = t >= 5 ? (c + 1) * 1000 : c * 1000; return m.tn(`Làm tròn số ${f(n)} đến hàng nghìn, ta được:`, k, [t >= 5 ? c * 1000 : (c + 1) * 1000, Math.floor(n / 100) * 100, k + 10000], `Chữ số hàng trăm là ${t}, ${t >= 5 ? "từ 5 trở lên nên làm tròn lên" : "bé hơn 5 nên làm tròn xuống"}.`); },
      (m) => { const c = m.r(2, 8), t = m.r(1, 9), n = c * 10000 + t * 1000 + m.r(111, 889), k = t >= 5 ? (c + 1) * 10000 : c * 10000; return m.tn(`Làm tròn số ${f(n)} đến hàng chục nghìn, ta được:`, k, [t >= 5 ? c * 10000 : (c + 1) * 10000, Math.floor(n / 1000) * 1000, k + 1000], `Chữ số hàng nghìn là ${t}, ${t >= 5 ? "từ 5 trở lên nên làm tròn lên" : "bé hơn 5 nên làm tròn xuống"}.`); }],
    [(m) => { const g = m.r(1, 11), p = m.r(1, 11) * 5; return m.abc("Đồng hồ bên chỉ mấy giờ?", `${g} giờ ${p} phút`, [`${g === 12 ? 1 : g + 1} giờ ${p} phút`, `${g} giờ ${p === 55 ? 50 : p + 5} phút`, `${g} giờ ${Math.max(1, p / 5)} phút`], `Kim ngắn vừa qua số ${g}, kim dài chỉ số ${p / 5} là ${p} phút.`, { hinh: dongHo(g, p) }); },
      (m) => { const g = m.r(1, 5), p = m.r(1, 5) * 5, t = m.r(3, 6) * 5; const k = p + t; return m.abc(`Nam học bài từ ${g} giờ ${p} phút đến ${g} giờ ${k} phút. Nam học bài trong bao lâu?`, `${t} phút`, [`${t + 5} phút`, `${t - 5} phút`, `${k} phút`], `${k} − ${p} = ${t} (phút).`); },
      (m) => { const g = m.r(1, 10); return m.abc(`${g + 12} giờ còn gọi là mấy giờ?`, `${g} giờ ${g < 7 ? "chiều" : "tối"}`, [`${g + 1} giờ ${g < 7 ? "chiều" : "tối"}`, `${g + 2} giờ ${g < 7 ? "chiều" : "tối"}`, `${g} giờ sáng`], `${g + 12} − 12 = ${g}.`); }],
    [(m) => { const o = [["Bốn", "Sáu"], ["Chín", "Mười một"]][m.r(0, 1)]; return m.abc("Tháng nào sau đây có 30 ngày?", "Tháng " + o[0], ["Tháng Bảy", "Tháng Tám", "Tháng Hai"], "Các tháng có 30 ngày: tháng Tư, Sáu, Chín, Mười một.".replace("tháng Tư", o[0] === "Bốn" ? "tháng Bốn (tháng Tư)" : "tháng Tư")); },
      (m) => { const a = m.r(27, 30), b = m.r(3, 8); return m.tn(`Hoa về quê từ ngày ${a} tháng 7 đến hết ngày ${b} tháng 8. Hoa ở quê bao nhiêu ngày?`, 31 - a + 1 + b, [31 - a + b, 31 - a + 2 + b, 30 - a + b], `Tháng 7 có 31 ngày: từ ${a} đến 31 là ${31 - a + 1} ngày, thêm ${b} ngày của tháng 8.`, " ngày"); },
      (m) => { const T = ["Chủ nhật", "thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"], i = m.r(0, 6), n = m.r(2, 12), k = m.r(8, 13), d = (i + k) % 7; return m.abc(`Ngày ${n} tháng 5 là ${T[i]}. Ngày ${n + k} tháng 5 là:`, T[d], [T[(d + 1) % 7], T[(d + 6) % 7], T[(d + 3) % 7]], `Sau 7 ngày thứ lặp lại, nên ngày ${n + 7} cũng là ${T[i]}; đếm thêm ${k - 7} ngày nữa.`); }],
    [(m) => { const a = m.r(3, 8) * 1000, k = m.r(2, 4); return m.tn(`Mỗi quyển vở giá ${f(a)} đồng. Mua ${k} quyển vở hết:`, a * k, [a * k + 1000, a + k * 1000, a * (k + 1)], `${f(a)} × ${k} = ${f(a * k)} (đồng).`, " đồng"); },
      (m) => { const a = m.r(21, 28) * 1000, b = m.r(5, 9) * 1000; return m.tn(`Mẹ mua quyển truyện giá ${f(a)} đồng và cái bút giá ${f(b)} đồng. Mẹ đưa cô bán hàng tờ 50 000 đồng. Cô trả lại mẹ:`, 50000 - a - b, [a + b, 50000 - a, 60000 - a - b], `${f(a)} + ${f(b)} = ${f(a + b)}; 50 000 − ${f(a + b)} = ${f(50000 - a - b)} (đồng).`, " đồng"); },
      (m) => m.abc("Đổi tờ 50 000 đồng thành các tờ có tổng bằng đúng 50 000 đồng. Cách nào đúng?", "2 tờ 20 000 đồng và 1 tờ 10 000 đồng", ["2 tờ 20 000 đồng và 2 tờ 10 000 đồng", "3 tờ 20 000 đồng", "3 tờ 10 000 đồng và 1 tờ 5 000 đồng"], "20 000 + 20 000 + 10 000 = 50 000 (đồng).")],
    [...dienTich.slice(0, 2), chuVi[0]],
    [(m) => { const s = batKi(m, 12, 40, 4), t = ["3A", "3B", "3C", "3D"], k = s.indexOf(Math.max(...s)); return m.abc("Bảng ghi số quyển sách mỗi lớp góp cho thư viện. Lớp nào góp nhiều nhất?", "Lớp " + t[k], t.filter((x, i) => i !== k).map((x) => "Lớp " + x), `Số lớn nhất trong bảng là ${s[k]}.`, { hinh: bang(["Lớp", ...t], [["Số sách", ...s]]) }); },
      (m) => { const s = batKi(m, 15, 40, 3), t = s.reduce((a, b) => a + b); return m.tn("Bảng ghi số cây ba khối đã trồng. Cả ba khối trồng được bao nhiêu cây?", t, [s[0] + s[1], t + 10, t - 10], `${s.join(" + ")} = ${t} (cây).`, " cây", { hinh: bang(["Khối", "3", "4", "5"], [["Số cây", ...s]]) }); },
      (m) => { const s = batKi(m, 11, 40, 4).sort((a, b) => b - a), h = s[0] - s[3]; return m.tn("Bảng ghi số cốc nước bán được trong bốn ngày. Ngày bán nhiều nhất hơn ngày bán ít nhất bao nhiêu cốc?", h, [s[0] - s[1], h + 1, h + 2], `${s[0]} − ${s[3]} = ${h} (cốc).`, " cốc", { hinh: bang(["Ngày", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm"], [["Số cốc", s[1], s[0], s[3], s[2]]]) }); }],
    [(m) => { const a = m.r(3, 6); return m.abc(`Hộp có ${a} viên bi đỏ, không có viên màu khác. Lấy ra 1 viên. Câu nào đúng?`, "Chắc chắn lấy được bi đỏ.", ["Có thể lấy được bi xanh.", "Không thể lấy được bi đỏ.", "Có thể lấy được bi đỏ hoặc bi xanh."], "Trong hộp chỉ có bi đỏ nên lấy viên nào cũng là bi đỏ."); },
      (m) => { const a = m.r(2, 4), b = m.r(2, 4); return m.abc(`Túi có ${a} quả bóng xanh và ${b} quả bóng vàng. Nhắm mắt lấy 1 quả. Câu nào đúng?`, "Có thể lấy được bóng xanh.", ["Chắc chắn lấy được bóng vàng.", "Không thể lấy được bóng xanh.", "Có thể lấy được bóng đỏ."], "Túi có cả bóng xanh và bóng vàng nên quả nào cũng có thể được lấy; không có bóng đỏ."); },
      (m) => m.abc("Tung một con xúc xắc có các mặt từ 1 đến 6 chấm. Điều nào không thể xảy ra?", "Mặt trên có 7 chấm.", ["Mặt trên có 6 chấm.", "Mặt trên có 1 chấm.", "Mặt trên có số chấm bé hơn 7."], "Xúc xắc chỉ có từ 1 đến 6 chấm nên không thể ra 7 chấm.")],
    laMa
  ], [
    [cong(12500, 58000, 99999)], [tru(21000, 98000)], [nhan(11050, 32000, 99999)], [chiaH(12000, 98000)],
    [(m) => { const a = m.r(21000, 60000), b = m.r(1105, 3200), k = m.r(3, 5); return m.go(0.5, `Tính giá trị biểu thức: ${f(a)} + ${f(b)} × ${k} = …`, a + b * k, `Nhân trước: ${f(b)} × ${k} = ${f(b * k)}; cộng với ${f(a)}.`); },
      (m) => { const k = m.r(3, 6), a = m.r(2100, 5200), b = m.r(1100, 4200); return m.go(0.5, `Tính giá trị biểu thức: (${f(a * k - b > 0 ? b : 1000)} + ${f(a * k - (a * k - b > 0 ? b : 1000))}) : ${k} = …`, a, `Trong ngoặc trước: được ${f(a * k)}; ${f(a * k)} : ${k} = ${f(a)}.`); },
      (m) => { const k = m.r(3, 6), x = m.r(5200, 15000); return m.go(0.5, `Điền số: … : ${k} = ${f(x)}`, x * k, `${f(x)} × ${k} = ${f(x * k)}.`); }],
    [(m) => { const k = m.r(3, 5), x = m.r(5200, 12800); return m.go(1, `Một kho có ${f(k * x)} kg thóc, trong đó 1/${k} là thóc nếp, còn lại là thóc tẻ. Trong kho có bao nhiêu ki-lô-gam thóc tẻ?`, k * x - x, `Thóc nếp: ${f(k * x)} : ${k} = ${f(x)} (kg). Thóc tẻ: ${f(k * x)} − ${f(x)} = ${f(k * x - x)} (kg).`, "kg"); },
      (m) => { const k = m.r(3, 4), x = m.r(12100, 18500), b = m.r(15200, 25000); return m.go(1, `Có ${k} kho, mỗi kho chứa ${f(x)} kg xi măng. Người ta đã lấy ra ${f(b)} kg. Cả ${k} kho còn lại bao nhiêu ki-lô-gam xi măng?`, k * x - b, `${f(x)} × ${k} = ${f(k * x)}; ${f(k * x)} − ${f(b)} = ${f(k * x - b)} (kg).`, "kg"); },
      (m) => { const n = m.r(3, 5), g = m.r(6, 12) * 1000, l = m.r(6, 8); return m.go(1, `Mua ${n} hộp bút hết ${f(n * g)} đồng. Mua ${l} hộp bút như thế hết bao nhiêu tiền?`, g * l, `Một hộp: ${f(n * g)} : ${n} = ${f(g)} (đồng). ${l} hộp: ${f(g)} × ${l} = ${f(g * l)} (đồng).`, "đồng"); }],
    [(m) => { const b = m.r(6, 9), a = m.r(20, 40), c = m.r(3, 5); return m.go(1, `Sân chơi hình chữ nhật dài ${a} m, rộng ${b} m. Ở giữa có bồn hoa hình vuông cạnh ${c} m. Phần sân còn lại rộng bao nhiêu mét vuông?`, a * b - c * c, `Sân: ${a} × ${b} = ${a * b} (m²). Bồn hoa: ${c} × ${c} = ${c * c} (m²). Còn lại: ${a * b - c * c} (m²).`, "m²"); },
      (m) => { const b = m.r(5, 9), k = m.r(3, 5); return m.go(1, `Tấm bìa hình chữ nhật có chiều rộng ${b} cm, chiều dài gấp ${k} lần chiều rộng. Diện tích tấm bìa là bao nhiêu xăng-ti-mét vuông?`, b * b * k, `Chiều dài: ${b} × ${k} = ${b * k} (cm). Diện tích: ${b * k} × ${b} = ${b * b * k} (cm²).`, "cm²"); }],
    [(m) => { const a = [16, 9, 4][m.r(0, 1)], c = Math.sqrt(a), r = 2, d = (4 * c * c) / r; const canh = 2 * c; return m.go(0.5, `Nâng cao: Hình vuông có diện tích bằng diện tích hình chữ nhật dài ${d} cm, rộng ${r} cm. Chu vi hình vuông là … cm.`, canh * 4, `Diện tích: ${d} × ${r} = ${d * r} (cm²) = ${canh} × ${canh}, nên cạnh ${canh} cm. Chu vi: ${canh} × 4 = ${canh * 4} (cm).`, "cm"); },
      (m) => { const x = m.r(2100, 5200), k = m.r(3, 5), d = k - 1; return m.go(0.5, `Nâng cao: Một số chia cho ${k} được thương là ${f(x)} và số dư lớn nhất. Số đó là …`, x * k + d, `Số dư lớn nhất là ${d}. ${f(x)} × ${k} + ${d} = ${f(x * k + d)}.`); },
      () => ({ k: "go", d: 0.5, q: "Nâng cao: Hiệu của số bé nhất có năm chữ số và số lớn nhất có ba chữ số là …", a: ["9 001", "9001"], gt: "10 000 − 999 = 9 001." })]
  ]);

  window.DE_HELP.may = may; window.DE_HELP.bang = bang; window.DE_HELP.so = f;
  window.DE_THI.push(...DE);
})();
