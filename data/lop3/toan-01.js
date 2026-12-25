// Toán 3 – Bài 1: Ôn tập các số đến 1 000 (bài mẫu). Chuyện cú Ohmin mở kho báu; câu hỏi tự soạn theo dạng bài SGK, có mở rộng.
// Nạp sau toan-hk1.js để thay bài "toan-1" tạo tự động.
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const lay = (ds, n) => ds.slice().sort(() => Math.random() - 0.5).slice(0, n);
  const mot = (ds) => ds[r(0, ds.length - 1)];
  const chon = (q, dung, sai, them) => ({ k: "chon", q, o: [dung, ...sai].map(String), a: 0, ...them });
  const go = (q, a, them) => ({ k: "go", q, a: [String(a)], ...them });
  // ba chữ số khác nhau, trăm và đơn vị khác 0 – để đổi chỗ không bị trùng
  const baSo = () => { const [t, c, d] = lay([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return [t, c, d, t * 100 + c * 10 + d]; };
  const CHU = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
  function docSo(n) {
    const t = Math.floor(n / 100), c = Math.floor(n / 10) % 10, d = n % 10;
    let s = CHU[t] + " trăm";
    if (c === 0 && d) s += " linh " + CHU[d];
    else if (c) {
      s += c === 1 ? " mười" : " " + CHU[c] + " mươi";
      if (d) s += " " + (d === 1 && c > 1 ? "mốt" : d === 5 ? "lăm" : d === 4 && c > 1 ? "tư" : CHU[d]);
    }
    return s[0].toUpperCase() + s.slice(1);
  }

  // ---------- hình ----------
  const svg = (w, h, ruot, ten) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" role="img" aria-label="${ten}">${ruot}</svg>`;
  // khối trăm (tấm 10×10), thanh chục, ô đơn vị
  function khoi(t, c, d) {
    let s = "", x = 4;
    const o = (ox, oy, w, h, mau) => `<rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="${mau}" stroke="#24314f" stroke-width="1"/>`;
    for (let k = 0; k < t; k++) {
      const bx = x + (k % 5) * 88, by = 4 + Math.floor(k / 5) * 88;
      for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) s += o(bx + i * 8, by + j * 8, 8, 8, "#6cb4ff");
    }
    x += Math.min(t, 5) * 88 + (t ? 12 : 0);
    for (let k = 0; k < c; k++) for (let j = 0; j < 10; j++) s += o(x + k * 14, 4 + j * 8, 10, 8, "#7ed37e");
    x += c * 14 + (c ? 12 : 0);
    for (let k = 0; k < d; k++) s += o(x + (k % 3) * 14, 72 - Math.floor(k / 3) * 14 + 0, 10, 10, "#ffb347");
    x += (d ? 44 : 0);
    return svg(x + 4, 4 + Math.max(1, Math.ceil(t / 5)) * 88, s, "Các khối trăm, chục và đơn vị");
  }
  // tia số 6 vạch, giấu một số
  function tiaSo(dau, buoc, an) {
    let s = '<line x1="10" y1="34" x2="470" y2="34" stroke="#24314f" stroke-width="3"/><path d="M470 27 L486 34 L470 41Z" fill="#24314f"/>';
    for (let i = 0; i < 6; i++) {
      const x = 36 + i * 80;
      s += `<line x1="${x}" y1="24" x2="${x}" y2="44" stroke="#24314f" stroke-width="3"/>`;
      s += i === an
        ? `<rect x="${x - 26}" y="50" width="52" height="32" rx="8" fill="#ffe08a" stroke="#b7791f" stroke-width="2"/><text x="${x}" y="73" font-size="22" font-weight="700" text-anchor="middle">?</text>`
        : `<text x="${x}" y="73" font-size="22" text-anchor="middle">${dau + i * buoc}</text>`;
    }
    return svg(490, 90, s, "Tia số");
  }
  // thẻ số
  const the = (ds) => svg(ds.length * 72 + 8, 96, ds.map((n, i) => `<rect x="${8 + i * 72}" y="6" width="60" height="82" rx="12" fill="#fff" stroke="${["#e0343c", "#2f80ed", "#27ae60", "#f2994a"][i % 4]}" stroke-width="5"/><text x="${38 + i * 72}" y="62" font-size="42" font-weight="800" text-anchor="middle">${n}</text>`).join(""), "Các thẻ số " + ds.join(", "));

  // ---------- mức 1: nắm chắc ----------
  const demKhoi = () => { const t = r(1, 5), c = r(0, 9), d = r(0, 9); return go("Ohmin xếp các khối như hình. Đó là số nào?", t * 100 + c * 10 + d, { hinh: khoi(t, c, d), gt: `${t} trăm, ${c} chục, ${d} đơn vị.` }); };
  const docViet = () => { const [t, c, d, n] = baSo(); return chon(`Số ${n} đọc là:`, docSo(n), [docSo(d * 100 + c * 10 + t), docSo(t * 100 + d * 10 + c), docSo(c * 100 + t * 10 + d)], { gt: `${n} có ${t} trăm, ${c} chục, ${d} đơn vị. Đọc lần lượt từ hàng trăm.` }); };
  const vietSo = () => { const t = r(2, 9), c = mot([0, 1, 2, 5, 7]), d = mot([1, 4, 5]), n = t * 100 + c * 10 + d; return go(`Viết bằng chữ số: “${docSo(n)}”.`, n, { gt: `${t} trăm, ${c} chục, ${d} đơn vị nên viết ${n}.` }); };
  const tachSo = () => { const [t, c, d, n] = baSo(); return go(`${n} = ${t * 100} + … + ${d}`, c * 10, { gt: `Chữ số ${c} ở hàng chục nên có giá trị ${c * 10}.` }); };
  const giaTri = () => { const [t, c, d, n] = baSo(); const [ten, v, he] = mot([["trăm", t, 100], ["chục", c, 10]]); return chon(`Trong số ${n}, chữ số ${v} có giá trị là bao nhiêu?`, v * he, [v, v * (he === 100 ? 10 : 100), v * 1000], { gt: `Chữ số ${v} đứng ở hàng ${ten}.` }); };
  const tia = () => { const buoc = mot([1, 10, 100]), dau = buoc === 100 ? r(1, 4) * 100 : r(11, 80) * 10 + (buoc === 1 ? r(0, 3) : 0), an = r(1, 4); return go("Số nào còn thiếu trên tia số?", dau + an * buoc, { hinh: tiaSo(dau, buoc, an), gt: `Mỗi vạch hơn vạch trước ${buoc}.` }); };
  const lienKe = () => { const n = mot([r(2, 9) * 100, r(2, 9) * 100 - 1, r(21, 98) * 10]), t = mot(["trước", "sau"]); return go(`Số liền ${t} của ${n} là …`, t === "trước" ? n - 1 : n + 1, { gt: t === "trước" ? `Số liền trước bé hơn 1 đơn vị: ${n} − 1 = ${n - 1}.` : `Số liền sau lớn hơn 1 đơn vị: ${n} + 1 = ${n + 1}.` }); };
  const soSanhSo = () => { const t = r(1, 8), c = r(1, 8), d = r(1, 8); const a = t * 100 + c * 10 + d; const b = mot([t * 100 + d * 10 + c, a + 10, a - 1, t * 100 + c * 10 + d]); const dau = a > b ? ">" : a < b ? "<" : "="; return chon(`Điền dấu: ${a} … ${b}`, dau, [">", "<", "="].filter((x) => x !== dau), { gt: "So hàng trăm, rồi hàng chục, rồi hàng đơn vị." }); };

  // ---------- mức 2: vận dụng ----------
  const xepCao = () => { const ten = lay(["Nam", "Mai", "Việt", "Rô-bốt"], 4), t = r(1, 8), cao = lay([t * 100 + 9, t * 100 + 19, t * 100 + 90, t * 100 + 91], 4); const max = Math.max(...cao); return chon(`Bốn bạn thi nhảy dây: ${ten.map((x, i) => `${x} ${cao[i]} lần`).join(", ")}. Ai nhảy được nhiều nhất?`, ten[cao.indexOf(max)], ten.filter((_, i) => cao[i] !== max), { gt: `Các số cùng ${t} trăm, so hàng chục rồi hàng đơn vị: ${max} lớn nhất.` }); };
  const sapXep = () => { const t = r(1, 8), so = [t * 100 + 8, t * 100 + 18, t * 100 + 80, t * 100 + 81]; return { k: "xep", q: "Xếp các toa tàu từ số BÉ đến số LỚN.", manh: so.map(String), gt: `Cùng ${t} trăm nên so hàng chục, rồi hàng đơn vị: ${so.join(" < ")}.` }; };
  const nhomChanLe = () => { const g = r(3, 6) * 100; const be = lay([g - 1, g - 25, g - 90, g - 199], 3), lon = lay([g + 1, g + 9, g + 60, g + 200], 3); return { k: "nhom", q: `Thả mỗi quả bóng vào đúng rổ.`, nhom: [`Bé hơn ${g}`, `Lớn hơn ${g}`], muc: lay([...be.map((x) => [String(x), 0]), ...lon.map((x) => [String(x), 1])], 6), gt: `So hàng trăm trước: số bé hơn ${g} có ít trăm hơn, số lớn hơn thì bằng trăm và còn thêm, hoặc nhiều trăm hơn.` }; };
  const doiDonVi = () => { const t = r(2, 7), c = r(11, 19), d = r(0, 9); return go(`Số gồm ${t} trăm, ${c} chục và ${d} đơn vị là …`, t * 100 + c * 10 + d, { gt: `${c} chục = 1 trăm ${c - 10} chục. Vậy có ${t + 1} trăm ${c - 10} chục ${d} đơn vị.` }); };
  const dayQuyLuat = () => { const buoc = mot([2, 5, 20, 25, 50]), a = r(2, 20) * 10; return go(`Bậc thang lên kho báu ghi: ${a}, ${a + buoc}, ${a + 2 * buoc}, ${a + 3 * buoc}, … Bậc tiếp theo ghi số nào?`, a + 4 * buoc, { gt: `Mỗi bậc thêm ${buoc}.` }); };
  const oBiChe = () => { const h = r(2, 8), c = r(3, 7), u = r(2, 8); const so2 = h * 100 + c * 10 + u - 0; const d2 = r(1, u - 1); const moc = h * 100 + c * 10 + d2; return go(`Một chữ số bị mực che: ${h}■${u} < ${moc}. Chữ số LỚN NHẤT có thể thay vào ■ là …`, c - 1, { gt: `${h}${c}${u} = ${so2} lớn hơn ${moc}, nên ■ lớn nhất là ${c - 1}.` }); };
  const trangSach = () => { const a = r(1, 30) * 10 + r(1, 4), them = r(12, 25); return go(`Hôm qua Mai đọc đến hết trang ${a}. Hôm nay Mai đọc thêm ${them} trang. Trang đầu tiên Mai đọc hôm nay là trang …`, a + 1, { gt: `Đã đọc hết trang ${a} thì đọc tiếp từ trang liền sau.` }); };
  const bao = () => { const t = r(3, 8), c = r(2, 9); return go(`Kho có ${t} thùng lớn, mỗi thùng 100 quả bóng và ${c} túi, mỗi túi 10 quả. Kho có tất cả … quả bóng.`, t * 100 + c * 10, { gt: `${t} thùng là ${t * 100} quả, ${c} túi là ${c * 10} quả. Tất cả ${t * 100 + c * 10} quả.` }); };

  // ---------- mức 3: câu đố ----------
  const lapSo = () => {
    const co0 = Math.random() < 0.5, ds = co0 ? [0, ...lay([2, 3, 4, 5, 6, 7, 8, 9], 2)] : lay([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
    return go("Mỗi thẻ dùng đúng một lần. Lập được tất cả bao nhiêu số có ba chữ số?", co0 ? 4 : 6, { hinh: the(ds), gt: co0 ? "Thẻ 0 không đứng ở hàng trăm: 2 cách chọn hàng trăm, 2 cách xếp hai thẻ còn lại." : "Có 3 cách chọn hàng trăm, mỗi cách xếp được 2 số." });
  };
  const lonBe = () => { const [x, y] = lay([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((a, b) => a - b); return go(`Dùng ba thẻ, lập số lớn nhất và số bé nhất có ba chữ số. Số lớn nhất trừ số bé nhất bằng …`, (y * 100 + x * 10) - (x * 100 + y), { hinh: the([0, x, y]), gt: `Lớn nhất ${y}${x}0, bé nhất ${x}0${y}.` }); };
  const matMa = () => { const c = r(1, 4), d = 2 * c, t = r(1, 9), tong = t + c + d; return go(`Mật mã là số có ba chữ số: hàng trăm là ${t}, chữ số hàng đơn vị gấp đôi chữ số hàng chục, tổng ba chữ số bằng ${tong}. Mật mã là …`, t * 100 + c * 10 + d, { gt: `${tong} − ${t} = ${c + d}. Chục 1 phần, đơn vị 2 phần nên chục là ${c}, đơn vị là ${d}.` }); };
  const demChuSo = () => { const a = r(95, 98), b = r(101, 106), kq = (100 - a) * 2 + (b - 99) * 3; return go(`Đánh số trang từ trang ${a} đến trang ${b} cần viết tất cả bao nhiêu chữ số?`, kq, { gt: `Trang ${a}–99 có ${100 - a} trang × 2 chữ số; trang 100–${b} có ${b - 99} trang × 3 chữ số.` }); };
  const doiCho = () => { const t = r(5, 9), d = r(1, t - 2), c = r(0, 9), n = t * 100 + c * 10 + d, m = d * 100 + c * 10 + t; return go(`Đổi chỗ chữ số hàng trăm và hàng đơn vị của số ${n}. Số mới bé hơn số cũ bao nhiêu đơn vị?`, n - m, { gt: `Số mới là ${m}. ${n} − ${m} = ${n - m}.` }); };
  const demSoGiong = () => { const g = r(1, 6) * 100 + 50, ds = [111, 222, 333, 444, 555, 666, 777, 888, 999].filter((x) => x > g); return go(`Có bao nhiêu số có ba chữ số GIỐNG NHAU mà lớn hơn ${g}?`, ds.length, { gt: ds.join(", ") + "." }); };
  const haiDau = () => chon("Tổng của số lớn nhất có hai chữ số và số bé nhất có ba chữ số khác nhau là:", 201, [199, 200, 1098], { gt: "99 + 102 = 201." });
  const demDay = () => { const a = r(12, 48) * 10 + r(1, 8), k = r(8, 15); return go(`Từ số ${a} đến số ${a + k} có tất cả bao nhiêu số?`, k + 1, { gt: `${a + k} − ${a} + 1 = ${k + 1}. Nhớ đếm cả số đầu.` }); };

  // thêm dạng để con không đoán mò: đúng/sai, nối, thả nhóm, xếp, tự gõ
  const dungSai = () => { const [t, c, d, n] = baSo(); const dung = Math.random() < 0.5; const ve = dung ? `${t * 100} + ${c * 10} + ${d}` : `${t * 100} + ${d * 10} + ${c}`; return chon(`Đúng hay sai?  ${n} = ${ve}`, dung || c === d ? "Đúng" : "Sai", [dung || c === d ? "Sai" : "Đúng"], { gt: `${n} = ${t * 100} + ${c * 10} + ${d}.` }); };
  const noiTach = () => { const ds = lay([2, 3, 4, 5, 6, 7, 8, 9], 4); return { k: "noi", q: "Nối phép cộng với số đúng.", cap: ds.map((t, i) => { const c = [0, 4, 6, 1][i], d = [7, 0, 2, 9][i]; return [[t * 100, c * 10, d].filter(Boolean).join(" + "), String(t * 100 + c * 10 + d)]; }), gt: "Cộng trăm, chục, đơn vị: mỗi chữ số đứng đúng hàng của nó, hàng trống viết 0." }; };
  const nhomTron = () => { const tram = lay([200, 300, 500, 600, 800, 900], 3), khac = lay([250, 360, 405, 510, 709, 840], 3); return { k: "nhom", q: "Số nào tròn trăm, số nào không?", nhom: ["Tròn trăm", "Không tròn trăm"], muc: lay([...tram.map((x) => [String(x), 0]), ...khac.map((x) => [String(x), 1])], 6), gt: "Số tròn trăm có chữ số hàng chục và hàng đơn vị đều là 0." }; };
  const xepGiam = () => { const t = r(2, 8); return { k: "xep", q: "Xếp các số từ LỚN đến BÉ.", manh: [t * 100 + 70, t * 100 + 7, (t - 1) * 100 + 77, (t - 1) * 100 + 7].map(String), gt: "Số nhiều trăm hơn thì lớn hơn. Cùng số trăm thì so tiếp hàng chục, hàng đơn vị." }; };
  const goLienTiep = () => { const n = r(2, 9) * 100 - 2; return go(`Viết tiếp: ${n}, ${n + 1}, …`, n + 2, { gt: "Mỗi số hơn số trước 1 đơn vị." }); };

  const m1 = () => [demKhoi(), demKhoi(), docViet(), vietSo(), tachSo(), giaTri(), tia(), tia(), lienKe(), soSanhSo()];
  const m2 = () => [sapXep(), nhomChanLe(), doiDonVi(), dayQuyLuat(), oBiChe(), xepCao(), trangSach(), bao(), doiDonVi(), tia()];
  const m3 = () => [lapSo(), lapSo(), lonBe(), matMa(), matMa(), demChuSo(), doiCho(), demSoGiong(), haiDau(), demDay()];

  window.BAI_HOC["toan-1"] = {
    mucTieu: ["Đọc, viết, phân tích các số có ba chữ số.", "So sánh, sắp xếp số; điền số trên tia số.", "Lập số, giải câu đố về chữ số."],
    khoiDong: {
      video: "video/toan01-mo-bai",
      truyen: ["🦉 Sáng nay cú Ohmin tìm thấy một chiếc rương cổ sau thư viện.", "🔒 Rương có ba ổ khoá, mỗi ổ cần một mật mã là số có ba chữ số.", "🗝️ Ổ thứ nhất: đọc đúng số. Ổ thứ hai: tính đường đi. Ổ thứ ba: giải câu đố. Con giúp Ohmin mở rương nhé!"],
      hinh: the(["?", "?", "?"]),
      cauHoi: "Con nghĩ mật mã có ba chữ số thì lớn nhất là số nào?",
      goiY: ["999, vì hàng nào cũng là 9.", "900, vì nó tròn trăm.", "1 000, vì nó to nhất."],
      doanNhanh: [chon("Ohmin nhìn thấy trên nắp rương có hình này. Đó là số nào?", 235, [253, 325, 532], { hinh: khoi(2, 3, 5), gt: "2 tấm trăm, 3 thanh chục, 5 ô đơn vị." })]
    },
    khamPha: {
      videos: [["🖊️ Cô Cú giảng trên bảng: đơn vị – chục – trăm", "video/toan01-giang.mp4"]],
      moPhong: [{ ten: "🎤 Con đọc số cho Ohmin nghe", ve: (el, xong) => {
        const ds = [307, 215, 640, 583, 999, 105];
        let i = 0;
        const so = el("p", { class: "so-to" }, String(ds[0]));
        const mic = window.MIC.khung(el, (ok) => { window.LINHVAT.traLoi(ok); xong(); }, () => docSo(ds[i]));
        return el("div", null, el("p", null, "Con nhìn số, bấm mic rồi đọc thật to."), so, mic,
          el("button", { type: "button", onclick: () => { mic.xoa(); i = (i + 1) % ds.length; so.textContent = ds[i]; } }, "Số khác ➜"));
      } }],
      manh: [
        { icon: "🧱", ten: "Trăm – chục – đơn vị", y: ["1 tấm = 100, 1 thanh = 10, 1 ô = 1.", "Hình dưới có 3 tấm, 0 thanh, 7 ô: số 307 (ba trăm linh bảy).", "307 = 300 + 7. Hàng chục không có gì nhưng vẫn phải viết chữ số 0."], hinh: khoi(3, 0, 7), thu: demKhoi() },
        { icon: "📏", ten: "Tia số", y: ["Đi sang phải thì số lớn dần.", "Muốn tìm số còn thiếu, xem mỗi vạch hơn nhau bao nhiêu."], hinh: tiaSo(350, 10, 3), thu: tia() },
        { icon: "⚖️", ten: "So sánh số", y: ["So hàng trăm trước.", "Hàng trăm bằng nhau thì so hàng chục, rồi đến hàng đơn vị.", "Ví dụ: 489 < 512 vì 4 trăm bé hơn 5 trăm."], thu: soSanhSo() },
        { icon: "🃏", ten: "Bí quyết lập số", y: ["Chọn chữ số hàng trăm trước (không chọn 0).", "Rồi xếp các thẻ còn lại vào hàng chục và đơn vị.", "Ví dụ với 0, 4, 7: được 407, 470, 704, 740."], hinh: the([0, 4, 7]), thu: lapSo() }
      ]
    },
    hieuBai: () => [
      demKhoi(), docViet(), tachSo(), giaTri(),
      { k: "noi", q: "Nối số với cách đọc.", cap: [["105", docSo(105)], ["150", docSo(150)], ["501", docSo(501)], ["515", docSo(515)]], gt: "105: chục là 0 nên đọc “linh”. 150 và 515, 501 khác nhau ở chỗ chữ số 5, 1 đứng hàng nào." },
      sapXep(), nhomChanLe(),
      dungSai(), vietSo(), noiTach(), goLienTiep(), dungSai(),
      { k: "mo", q: "Vì sao số 307 phải viết chữ số 0 ở giữa? Nếu bỏ đi thì sao?", goiY: "Chữ số 0 giữ chỗ cho hàng chục. Bỏ đi thì thành 37, là ba chục bảy đơn vị, không còn là ba trăm nữa." }
    ],
    thucHanh: { cau: () => [demKhoi(), vietSo(), dungSai(), tia(), noiTach(), lienKe(), nhomTron(), soSanhSo(), xepGiam(), doiDonVi(), bao(), dayQuyLuat()] },
    luyenTap: () => [demKhoi(), docViet(), vietSo(), tachSo(), giaTri(), tia(), lienKe(), soSanhSo(), sapXep(), nhomChanLe(), doiDonVi(), dayQuyLuat(), oBiChe(), trangSach(), xepCao(), lapSo(), matMa(), demDay(), noiTach(), dungSai(), nhomTron(), xepGiam()],
    videoNangCao: [["🎬 Cô Cú bày bí quyết mở ổ khoá vàng", "video/toan01-nang-cao.mp4"]],
    baiTap: [
      { icon: "⭐", ten: "Ổ khoá vàng: câu đố khó", yeuCau: "Con đọc kĩ, làm ra nháp rồi mới trả lời.", goiY: ["Đề cho biết gì? Hỏi gì?", "Có thể viết các số ra nháp để đếm cho khỏi sót."], cau: () => [lonBe(), matMa(), demChuSo(), doiCho(), demSoGiong()] },
      { icon: "🏠", ten: "Toán quanh em", yeuCau: "Số có ba chữ số ở ngay quanh mình. Con giải rồi đi tìm thật nhé.", goiY: ["Đọc to đề một lần trước khi làm."], cau: () => [
        chon("Siêu thị tí hon: hộp bút giá 100 nghìn đồng được mua 2 hộp, thêm 1 quyển vở 15 nghìn đồng. Hết bao nhiêu nghìn đồng?", 215, [205, 125, 115], { gt: "2 hộp bút là 200 nghìn, thêm vở 15 nghìn: 200 + 15 = 215." }),
        chon("Nhà bạn An ở số 126, đi về phía số tăng dần. Nhà ngay sau nhà An (cùng dãy số chẵn) là số mấy?", 128, [127, 124, 136], { gt: "Dãy số chẵn hơn kém nhau 2: sau 126 là 128." }),
        chon("Trường có khối 3 gồm 305 học sinh, khối 4 gồm 350 học sinh. Khối nào đông hơn?", "Khối 4", ["Khối 3", "Hai khối bằng nhau", "Không so được"], { gt: "Cùng 3 trăm, 5 chục lớn hơn 0 chục." }),
        chon("Cuốn truyện có 180 trang, con đã đọc đến hết trang 99. Mai con bắt đầu từ trang nào?", 100, [98, 109, 181], { gt: "Đã đọc hết trang 99 thì đọc tiếp trang liền sau là 100." })
      ] },
      { icon: "🛒", ten: "Con đi tìm số trong siêu thị", yeuCau: "Con bấm vào ba thẻ số trên kệ hàng, đọc to từng số, rồi xếp từ bé đến lớn.", goiY: ["Nói thành câu: Con thấy số … ở …"], canh: { anh: "img/canh/sieu-thi.jpg", ta: "Gian siêu thị có kệ sữa, vở, bánh và đồ chơi", doc: docSo, the: [[62, 9, "kệ sữa trên cao"], [77, 40, "kệ vở"], [41, 37, "kệ bánh quy"], [72, 71, "kệ sữa hộp"], [30, 63, "kệ bim bim"], [62, 88, "kệ đồ chơi"]] }, kiem: ["Con đọc đúng cả ba số.", "Con nói thành câu đầy đủ.", "Về nhà con tìm thêm một số có ba chữ số và đọc cho bố mẹ nghe."] },
      { icon: "🃏", ten: "Trò chơi thẻ số với bố mẹ", yeuCau: "Viết các chữ số 0 đến 9 lên mười mảnh giấy. Rút ba mảnh rồi lập số lớn nhất, số bé nhất.", goiY: ["Thẻ 0 không đứng ở hàng trăm.", "Đọc to hai số con lập được."], kiem: ["Con lập đúng số lớn nhất.", "Con lập đúng số bé nhất.", "Con đọc đúng cả hai số."] }
    ],
    troChoi: {
      khung: { ten: "🐲 Ấp trứng rồng: 20 câu", src: "game/toan01-ap-trung.html" },
      latThe: { ten: "Lật thẻ: tìm hai thẻ bằng nhau", cap: [["300 + 7", "307"], ["3 trăm 7 chục", "370"], ["liền sau 399", "400"], ["liền trước 700", "699"], ["5 trăm 12 đơn vị", "512"], ["2 trăm 15 chục", "350"]] },
      thaDieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: [["405 = 400 + 50", "Sai"], ["405 = 400 + 5", "Đúng"], ["609 > 590", "Đúng"], ["1 000 là số liền sau của 999", "Đúng"], ["Số bé nhất có ba chữ số là 111", "Sai"], ["12 chục = 120", "Đúng"], ["Số liền trước 500 là 490", "Sai"], ["780 đọc là bảy trăm tám mươi", "Đúng"]] }
    },
    thuThach: [
      { icon: "🌱", ten: "Ổ khoá đồng", muc: "Mức 1: Nắm chắc", xe: "🦉", dich: "🔓", cau: m1, qua: [["🌻", "Hoa hướng dương"], ["🐞", "Bọ rùa may mắn"], ["🍭", "Kẹo mút cầu vồng"]] },
      { icon: "🚀", ten: "Ổ khoá bạc", muc: "Mức 2: Vận dụng", xe: "🦉", dich: "🔓", cau: m2, qua: [["🧑‍🚀", "Huy hiệu phi công"], ["🛸", "Đĩa bay bí mật"], ["🌟", "Ngôi sao vàng"]] },
      { icon: "🏴‍☠️", ten: "Ổ khoá vàng", muc: "Mức 3: Câu đố", xe: "🦉", dich: "💰", cau: m3, qua: [["👑", "Vương miện nhà toán học"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]] }
    ]
  };
})();
