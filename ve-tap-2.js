// 02/01/2027: thêm khung thực hành cho Mĩ thuật, Hoạt động trải nghiệm, Giáo dục thể chất (học kì 1).
//   VETAP.phaMau(el, xong)                 chọn hai màu cơ bản, xem ra màu thứ cấp nào
//   VETAP.xoayKhoi(el, xong)               cầm khối 3D xoay mọi phía
//   VETAP.phieu(el, xong, ma, ten, o)      phiếu kế hoạch / thư / sổ: bấm gợi ý hoặc tự viết, máy nhớ lại
//   VETAP.nguoiTap(el, xong, dongTac)      hình người tập theo nhịp; dongTac: [[tên, [[nhịp, tư thế]×4], đổi chân?]]
//   VETAP.vuotVat(el, xong, keu)           gặp vật nhỏ bước qua, vật lớn vòng qua
(function () {
  const V = window.VETAP, nut = (el, chu, bam, lop) => el("button", { type: "button", class: lop, onclick: bam }, chu);

  V.phaMau = function (el, xong) {
    const CB = { do: ["Đỏ", "#e5202b"], vang: ["Vàng", "#ffdf1b"], lam: ["Xanh lam", "#2452c4"] };
    const RA = { "do+vang": ["Cam", "#f98b16", "Giống quả cam, cá vàng."], "do+lam": ["Tím", "#6b2c91", "Giống hoa dạ yến thảo, quả cà tím."], "lam+vang": ["Xanh lá cây", "#12a150", "Giống lá cây, bình tưới."] };
    let chon = []; const da = new Set(), o = [0, 1, 2].map(() => el("span")), loi = el("p", { class: "cau-hoi", "aria-live": "polite" }, "Con chọn hai màu cơ bản để pha."), dem = el("p");
    const to = (x, t, m, toi) => { x.textContent = t; x.style.setProperty("--o", m); x.style.color = toi ? "#fff" : "#1a2340"; };
    const sach = () => { chon = []; to(o[0], "?", "#e9ecef"); to(o[1], "?", "#e9ecef"); to(o[2], "?", "#e9ecef"); };
    function bam(k) {
      if (chon.length === 2) sach();
      to(o[chon.length], CB[k][0], CB[k][1], k !== "vang"); chon.push(k);
      if (chon.length < 2) { loi.textContent = "Con chọn thêm một màu nữa."; return; }
      if (chon[0] === chon[1]) { to(o[2], CB[k][0], CB[k][1], k !== "vang"); loi.textContent = "Hai màu giống nhau thì vẫn là màu ấy. Con thử hai màu khác nhau nhé."; return; }
      const r = [...chon].sort().join("+"), [t, m, g] = RA[r]; to(o[2], t, m, 1); da.add(r);
      loi.textContent = `${CB[chon[0]][0]} pha với ${CB[chon[1]][0].toLowerCase()} ra màu ${t.toLowerCase()}. ${g}`;
      dem.textContent = `Con đã tìm được ${da.size} trong 3 màu thứ cấp.`; if (da.size === 3) xong && xong();
    }
    sach();
    return el("div", { class: "ve-tap" }, el("p", null, "Ba màu cơ bản: đỏ, vàng, xanh lam. Pha từng đôi để tìm đủ ba màu thứ cấp."), el("div", { class: "hang-nut" }, Object.keys(CB).map((k) => nut(el, CB[k][0], () => bam(k)))), el("div", { class: "binh-mau" }, o[0], "+", o[1], "=", o[2]), loi, dem);
  };

  V.xoayKhoi = function (el, xong) {
    const c = el("canvas", { class: "khoi-3d", width: 840, height: 640, "aria-label": "Khối 3D, kéo để xoay" }), g = c.getContext("2d"), P = Math.PI;
    const luoi = (n, m, f) => { const a = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) a.push([f(i / n, j / m), f((i + 1) / n, j / m), f((i + 1) / n, (j + 1) / m), f(i / n, (j + 1) / m)]); return a; };
    const q = [-1, 1], hop = [0, 1, 2].flatMap((t) => q.map((d) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const p = [u, v]; p.splice(t, 0, d); return p; })));
    const nap = (y) => luoi(24, 1, (u, v) => [v * Math.cos(u * 2 * P), y, v * Math.sin(u * 2 * P)]);
    const K = {
      "Khối lập phương": ["#e03131", hop, "Mặt phẳng, cạnh thẳng, đứng vững: cho cảm giác cứng, đặc và tĩnh."],
      "Khối cầu": ["#f5a30a", luoi(24, 14, (u, v) => [1.35 * Math.sin(v * P) * Math.cos(u * 2 * P), 1.35 * Math.cos(v * P), 1.35 * Math.sin(v * P) * Math.sin(u * 2 * P)]), "Tròn đều, không có cạnh: cho cảm giác mềm, dễ lăn."],
      "Khối trụ": ["#1c7ed6", [...luoi(24, 1, (u, v) => [Math.cos(u * 2 * P), v * 2.4 - 1.2, Math.sin(u * 2 * P)]), ...nap(-1.2), ...nap(1.2)], "Hai đáy tròn phẳng, thân cong: dựng thì đứng yên, đặt nằm thì lăn."],
      "Khối vòng": ["#2f9e44", luoi(28, 14, (u, v) => { const r = 1.05 + .42 * Math.cos(v * 2 * P); return [r * Math.cos(u * 2 * P), .42 * Math.sin(v * 2 * P), r * Math.sin(u * 2 * P)]; }), "Ở giữa có lỗ trống: cho cảm giác rỗng, như đang xoay."]
    };
    let ten = Object.keys(K)[0], a = .6, b = .5, keo = null; const da = new Set([ten]), loi = el("p", { class: "cau-hoi", "aria-live": "polite" });
    const xoay = ([x, y, z]) => { const X = x * Math.cos(a) + z * Math.sin(a), Z = z * Math.cos(a) - x * Math.sin(a); return [X, y * Math.cos(b) - Z * Math.sin(b), y * Math.sin(b) + Z * Math.cos(b)]; };
    function ve() {
      g.clearRect(0, 0, 840, 640); g.fillStyle = "#0001"; g.beginPath(); g.ellipse(420, 585, 210, 26, 0, 0, 7); g.fill();
      const [m, mat] = K[ten], rgb = [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16));
      mat.map((f) => f.map(xoay)).map((f) => [f, f.reduce((t, p) => t + p[2], 0)]).sort((x, y) => x[1] - y[1]).forEach(([f]) => {
        const [p, r, s] = [f[0], f[1], f[2]], u = r.map((v, i) => v - p[i]), w = s.map((v, i) => v - p[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], d = Math.hypot(...n) || 1, sg = n[2] < 0 ? -1 : 1;
        const l = .5 + .5 * Math.max(0, sg * (-.35 * n[0] - .65 * n[1] + .67 * n[2]) / d), k = `rgb(${rgb.map((v) => Math.round(v * l + 34 * l * l)).join()})`;
        g.fillStyle = g.strokeStyle = k; g.lineWidth = 1.5; g.beginPath(); f.forEach(([x, y, z], i) => { const t = 900 / (6 - z); g[i ? "lineTo" : "moveTo"](420 + x * t, 310 + y * t); }); g.closePath(); g.fill(); g.stroke();
      });
      loi.textContent = ten + ". " + K[ten][2];
    }
    c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); keo = [e.clientX, e.clientY]; };
    c.onpointermove = (e) => { if (!keo) return; a -= (e.clientX - keo[0]) / 90; b += (e.clientY - keo[1]) / 90; keo = [e.clientX, e.clientY]; ve(); };
    c.onpointerup = c.onpointercancel = () => { keo = null; };
    const h = el("div", { class: "hang-nut" }, Object.keys(K).map((t) => nut(el, t, (e) => { ten = t; da.add(t); [...h.children].forEach((x) => x.classList.toggle("on", x === e.currentTarget)); ve(); if (da.size === 4) xong && xong(); }, t === ten ? "on" : "")));
    ve();
    return el("div", { class: "ve-tap" }, el("p", null, "Con chọn một khối rồi kéo ngón tay hoặc chuột để xoay, nhìn khối từ mọi phía."), h, c, loi);
  };

  V.phieu = function (el, xong, ma, ten, o) {
    const KH = "tv3:phieu:" + ma; let gt = {}; try { gt = JSON.parse(localStorage.getItem(KH) || "{}") || {}; } catch { /* máy không cho nhớ */ }
    const tam = el("div", { class: "tam-phieu" });
    function ve() {
      tam.replaceChildren(el("h4", null, ten), ...o.map(([t], i) => el("div", null, el("b", null, t + ": "), gt[i] || "……")));
      try { localStorage.setItem(KH, JSON.stringify(gt)); } catch { /* bỏ qua */ }
      if (o.every((_, i) => (gt[i] || "").trim())) xong && xong();
    }
    const dong = o.map(([t, goi], i) => {
      const vao = el("input", { type: "text", "aria-label": t, placeholder: "Chọn hoặc tự viết", oninput: (e) => { gt[i] = e.target.value; ve(); } }); vao.value = gt[i] || "";
      return el("div", null, el("label", null, t), el("div", { class: "hang-nut" }, goi.map((x) => nut(el, x, () => { vao.value = gt[i] = x; ve(); }))), vao);
    });
    tam.append(el("h4", null, ten)); ve();
    return el("div", { class: "phieu" }, dong, tam);
  };

  // Tư thế nhìn từ trước như soi gương: bên trái của con ở bên trái màn hình (màu xanh), bên phải màu cam.
  const DUNG = { ban: [9, 9], dau: [150, 58], co: [150, 88], hong: [150, 190], kT: [118, 145], tT: [114, 192], kP: [182, 145], tP: [186, 192], gT: [138, 247], cT: [136, 305], gP: [162, 247], cP: [164, 305] };
  const TAY = { ngang: { kT: [86, 100], tT: [38, 100], kP: [214, 100], tP: [262, 100] }, v: { kT: [106, 58], tT: [84, 14], kP: [194, 58], tP: [216, 14] }, truoc: { ban: [16, 16], kT: [122, 122], tT: [132, 104], kP: [178, 122], tP: [168, 104] }, vo: { kT: [118, 124], tT: [145, 110], kP: [182, 124], tP: [155, 110] }, hong: { kT: [92, 148], tT: [130, 184], kP: [208, 148], tP: [170, 184] }, dau: { kT: [94, 66], tT: [134, 46], kP: [206, 66], tP: [166, 46] }, caoVo: { kT: [112, 54], tT: [145, 10], kP: [188, 54], tP: [155, 10] } };
  const CHAN = { rong: { gT: [112, 247], cT: [90, 305] }, rongHon: { gT: [104, 247], cT: [74, 305], gP: [172, 247], cP: [184, 305] }, ngang: { gT: [104, 232], cT: [62, 272] }, khuyu: { gT: [84, 242], cT: [72, 305], gP: [176, 252], cP: [202, 305] }, tach: { gT: [122, 247], cT: [104, 305], gP: [178, 247], cP: [196, 305] }, len: { gT: [132, 250], cT: [126, 318], gP: [164, 240], cP: [170, 292] }, lenKhuyu: { gT: [96, 250], cT: [92, 318], gP: [172, 248], cP: [194, 296] }, haiGoi: { gT: [124, 254], gP: [176, 254] }, kiengT: { gT: [110, 246], cT: [90, 297] } };
  const dich = (p, x, y) => Object.fromEntries(Object.entries(p).map(([k, [a, b]]) => [k, [a + x, b + y]]));
  const TU = (tay, chan, than) => {
    const p = { ...DUNG, ...(tay ? TAY[tay] : {}), ...(chan ? CHAN[chan] : {}) };
    if (than) { const [x, y, hx] = than; ["dau", "co", "kT", "tT", "kP", "tP"].forEach((k) => (p[k] = dich({ k: p[k] }, x, y).k)); p.hong = [150 + (hx || 0), 190 + y]; }
    return p;
  };
  const CUI = (chan, buong) => ({ ...DUNG, ...(chan ? CHAN[chan] : {}), hong: [150, 178], co: [150, 226], dau: [150, 256], kT: [122, 252], kP: [178, 252], tT: buong ? [126, 284] : [chan ? 98 : 134, 298], tP: buong ? [174, 284] : [chan ? 180 : 166, 298] });
  const NGHIENG = { ...DUNG, ...CHAN.kiengT, co: [118, 96], dau: [96, 72], kT: [58, 96], tT: [84, 62], kP: [128, 40], tP: [104, 54], hong: [156, 190] };
  // đi đều nhìn nghiêng, mặt hướng sang phải màn hình
  const DI1 = { ban: [9, 9], dau: [150, 58], co: [148, 88], hong: [148, 190], gT: [150, 247], cT: [152, 305], gP: [190, 218], cP: [178, 274], kT: [168, 136], tT: [192, 116], kP: [122, 138], tP: [98, 178] };
  const DI2 = { ...DI1, gP: DI1.gT, cP: DI1.cT, gT: DI1.gP, cT: DI1.cP, kP: DI1.kT, tP: DI1.tT, kT: DI1.kP, tT: DI1.tP };
  const lat = (p) => { const m = ([x, y]) => [300 - x, y]; return { ban: p.ban, dau: m(p.dau), co: m(p.co), hong: m(p.hong), kT: m(p.kP), tT: m(p.tP), kP: m(p.kT), tP: m(p.tT), gT: m(p.gP), cT: m(p.cP), gP: m(p.gT), cP: m(p.cT) }; };
  V.TU_THE = { dung: DUNG, TU, CUI, NGHIENG, DI1, DI2 };

  const hinhNguoi = (p, canh) => { // canh: nhìn từ bên cạnh, hai vai và hai hông chồng lên nhau
    const d = (m, w, ...x) => `<polyline points="${x.map((a) => a.map((v) => v.toFixed(1)).join()).join(" ")}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, X = "#1c7ed6", C = "#f2850d", v = canh ? 5 : 20, h = canh ? 4 : 11, vT = [p.co[0] - v, p.co[1] + 8], vP = [p.co[0] + v, p.co[1] + 8], hT = [p.hong[0] - h, p.hong[1]], hP = [p.hong[0] + h, p.hong[1]];
    return `<path d="M20 322 H280" stroke="#9bd29b" stroke-width="6" stroke-linecap="round"/>` + d(X, 17, hT, p.gT, p.cT) + d(C, 17, hP, p.gP, p.cP) + [[p.cT, X], [p.cP, C]].map(([a, m]) => `<ellipse cx="${a[0]}" cy="${a[1] + 5}" rx="15" ry="9" fill="${m}"/>`).join("") + `<polygon points="${[vT, vP, hP, hT].map((a) => a.join()).join(" ")}" fill="#fff" stroke="#05297f" stroke-width="15" stroke-linejoin="round"/><polygon points="${[vT, vP, hP, hT].map((a) => a.join()).join(" ")}" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>` + `<circle cx="${p.dau[0]}" cy="${p.dau[1]}" r="27" fill="#ffd3ae" stroke="#3b2314" stroke-width="4"/><path d="M${p.dau[0] - 26} ${p.dau[1] - 6} a26 26 0 0 1 52 0 q-26 -14 -52 0Z" fill="#3b2314"/>` + d(X, 14, vT, p.kT, p.tT) + d(C, 14, vP, p.kP, p.tP) + [p.tT, p.tP].map((a, i) => `<circle cx="${a[0]}" cy="${a[1]}" r="${p.ban[i]}" fill="#ffd3ae" stroke="#3b2314" stroke-width="2"/>`).join("");
  };

  V.nguoiTap = function (el, xong, dongTac, { nghieng = false, lap = 2 } = {}) {
    const anh = el("div", { class: "nguoi-tap" }), ten = el("p", { class: "cau-hoi", "aria-live": "polite" }), ta = el("p"), so = el("div", { class: "nhip-to", style: "font-size:64px" }, "👟");
    let dt = 0, n = -1, hen = null, nay = DUNG, ac = null; const da = new Set();
    const SVG = (p) => { anh.innerHTML = `<svg viewBox="0 0 300 340" role="img" aria-label="Hình người tập">${hinhNguoi(p, nghieng)}</svg>`; };
    const keng = (cao) => { try { ac = ac || new AudioContext(); const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = cao; v.gain.setValueAtTime(.16, ac.currentTime); v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .16); o.connect(v).connect(ac.destination); o.start(); o.stop(ac.currentTime + .18); } catch { /* máy không có tiếng */ } };
    function toi(p) { const tu = nay, t0 = performance.now(); nay = p; (function b(t) { const k = Math.min(1, Math.max(0, (t - t0) / 380)), e = k * k * (3 - 2 * k); if (nay !== p) return; SVG(Object.fromEntries(Object.keys(p).map((x) => [x, p[x].map((v, i) => tu[x][i] + (v - tu[x][i]) * e)]))); if (k < 1 && anh.isConnected) requestAnimationFrame(b); })(t0); }
    function nhip() {
      const [t, ds, doi = true] = dongTac[dt], L = ds.length, i = n % 8, [chu, tu] = ds[i % L], sau = L === 4 && i >= 4;
      so.textContent = L === 4 ? i + 1 : (i % L) + 1; ten.textContent = t; ta.textContent = (sau && doi ? "Đổi bên: làm như nhịp " + (i - 3) + ", bên phải. " : "") + (sau && doi ? "" : chu); keng(i % L === 0 ? 880 : 587); toi(sau && doi ? lat(tu) : tu);
    }
    const dung = () => { clearInterval(hen); hen = null; bC.textContent = "▶ Tập theo nhịp"; };
    const het = () => { dung(); da.add(dt); so.textContent = "🎉"; ten.textContent = `Xong ${dongTac[dt][0].toLowerCase()}! ` + (da.size < dongTac.length ? "Con chọn động tác tiếp theo nhé." : "Con hít vào sâu, thở ra chậm."); ta.textContent = ""; toi(DUNG); [...h.children].forEach((b, i) => { if (da.has(i) && !b.textContent.startsWith("✅")) b.textContent = "✅ " + b.textContent; }); if (da.size === dongTac.length) xong && xong(); };
    const bC = nut(el, "▶ Tập theo nhịp", () => { if (hen) { dung(); return; } n = -1; bC.textContent = "⏹ Dừng"; hen = setInterval(() => { if (!anh.isConnected) return dung(); n++; if (n >= 8 * lap) return het(); nhip(); }, 1100); }, "chinh");
    const bT = nut(el, "⏭ Xem từng nhịp", () => { if (hen) dung(); n = (n + 1) % 8; nhip(); });
    const chon = (i) => { if (hen) dung(); dt = i; n = -1; [...h.children].forEach((b, j) => b.classList.toggle("on", j === i)); so.textContent = "👟"; ten.textContent = dongTac[i][0]; ta.textContent = "Chuẩn bị: đứng nghiêm."; toi(DUNG); };
    const h = el("div", { class: "hang-nut" }, dongTac.map(([t], i) => nut(el, t, () => chon(i)))); SVG(DUNG); chon(0);
    return el("div", { class: "ve-tap" }, el("p", null, nghieng ? "Hình nhìn từ bên cạnh. Màu xanh là chân, tay trái; màu cam là chân, tay phải." : "Con tập theo hình như soi gương. Màu xanh là chân, tay trái; màu cam là chân, tay phải."), h, el("div", { class: "hai-cot" }, anh, el("div", null, so, ten, ta, el("div", { class: "hang-nut" }, bC, bT))));
  };

  V.vuotVat = function (el, xong, keu) {
    const VAT = [["📕", "quyển sách", 0], ["🪑", "cái ghế", 1], ["✏️", "chiếc bút chì", 0], ["🪴", "chậu cây to", 1], ["👟", "chiếc giày", 0], ["📦", "thùng giấy lớn", 1], ["🧱", "viên gạch", 0], ["🛢️", "cái thùng cao", 1]];
    let ds, i; const duong = el("div", { class: "duong-vat" }), loi = el("p", { class: "cau-hoi", "aria-live": "polite" }), h = el("div", { class: "hang-nut" });
    function ve() { duong.replaceChildren(...ds.flatMap((v, j) => [j === i ? el("span", null, "🚶") : "", el("span", { class: j < i ? "qua" : "" }, j <= i ? v[0] : "❔")]), el("span", null, i === ds.length ? "🏁🚶" : "🏁")); }
    function moi() { ds = VAT.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, 5); if (new Set(ds.map((v) => v[2])).size < 2) return moi(); i = 0; h.replaceChildren(nut(el, "🦶 Bước qua", () => bam(0)), nut(el, "↪️ Vòng qua", () => bam(1))); loi.textContent = `Trước mặt con là ${ds[0][1]}. Con vượt thế nào?`; ve(); }
    function bam(k) {
      const v = ds[i], dung = v[2] === k; keu && keu(dung);
      if (!dung) { loi.textContent = v[2] ? `Vật này lớn: ${v[1]}. Bước qua dễ vấp, con chọn cách khác nhé.` : `Vật này nhỏ: ${v[1]}. Con nhấc cao chân là qua được, không cần đi vòng.`; return; }
      i++; if (i === ds.length) { h.replaceChildren(nut(el, "🔁 Đi đường khác", moi)); loi.textContent = "Con đã tới đích an toàn! Nhớ luôn nhìn đường đi."; xong && xong(); } else loi.textContent = `Giỏi lắm! Tiếp theo là ${ds[i][1]}. Con vượt thế nào?`;
      ve();
    }
    moi();
    return el("div", { class: "ve-tap" }, el("p", null, "Con đi từ vạch xuất phát tới đích. Gặp vật nhỏ hay vật lớn, con chọn cách vượt cho đúng."), duong, loi, h);
  };
})();
