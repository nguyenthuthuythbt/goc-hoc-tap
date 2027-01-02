// Ba khung thực hành cho Mĩ thuật, Hoạt động trải nghiệm, Giáo dục thể chất. Mỗi hàm trả về một phần tử để đặt vào bài.
//   VETAP.bangVe(el, xong, mau)       bảng vẽ: cọ, tẩy, lùi, lưu ảnh
//   VETAP.guongMat(el, xong)          ghép gương mặt vui nhộn
//   VETAP.doiHinh(el, xong, keu)      sân tập: bấm khẩu lệnh, các bạn số 1, 2, 3 di chuyển
//   VETAP.khoiDong(el, xong, dongTac) tập theo nhịp đếm 1–8
(function () {
  const nut = (el, chu, bam, lop) => el("button", { type: "button", class: lop, onclick: bam }, chu);

  function bangVe(el, xong, { goiY = [], lap = "", dau = false } = {}) {
    const MAU = [["đỏ", "#e03131"], ["cam", "#f76707"], ["vàng", "#fcc419"], ["xanh lá", "#2f9e44"], ["xanh lam", "#1c7ed6"], ["tím", "#7048e8"], ["hồng", "#f06595"], ["nâu", "#8d5524"], ["đen", "#212529"], ["trắng", "#ffffff"]];
    const c = el("canvas", { class: "bang-ve", width: 1200, height: 750, "aria-label": "Bảng vẽ: con vẽ bằng ngón tay hoặc chuột" });
    const g = c.getContext("2d"); let mau = MAU[4][1], co = 14, net = null;
    // mỗi điểm con vẽ được lặp lại: "diem" = 6 ô nối nhau, "tron" = 8 cánh quanh tâm
    const nhan = ([x, y]) => lap === "diem" ? [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => [x + k * 200, y]) : lap === "tron" ? [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k * Math.PI / 4, u = x - 600, v = y - 375; return [600 + u * Math.cos(a) - v * Math.sin(a), 375 + u * Math.sin(a) + v * Math.cos(a)]; }) : [[x, y]];
    const la = ([x, y]) => { const r = 40 + co * 2.6; g.save(); g.translate(x, y); g.rotate((lui.length * 47 % 90 - 45) * Math.PI / 180); g.fillStyle = mau; g.globalAlpha = .82; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(r * .8, -r * .1, 0, r); g.quadraticCurveTo(-r * .8, -r * .1, 0, -r); g.fill(); g.globalAlpha = 1; g.strokeStyle = "#fff"; g.lineWidth = Math.max(2, r / 24); g.beginPath(); g.moveTo(0, -r * .85); g.lineTo(0, r * .9); for (let i = -2; i < 3; i++) { const t = i * r * .28; g.moveTo(0, t + r * .16); g.lineTo(r * .3, t); g.moveTo(0, t + r * .16); g.lineTo(-r * .3, t); } g.stroke(); g.strokeStyle = mau; g.lineWidth = Math.max(4, r / 14); g.beginPath(); g.moveTo(0, r * .9); g.lineTo(0, r * 1.25); g.stroke(); g.restore(); };
    let inLa = dau;
    const lui = []; // ảnh trước mỗi nét, để bấm "Lùi lại"
    const trang = () => { g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); };
    const nho = () => { lui.push(g.getImageData(0, 0, c.width, c.height)); if (lui.length > 12) lui.shift(); };
    trang(); g.lineCap = g.lineJoin = "round";
    const cho = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
    c.onpointerdown = (e) => { e.preventDefault(); nho(); c.setPointerCapture(e.pointerId); net = cho(e); if (inLa) { la(net); return; } g.fillStyle = mau; nhan(net).forEach(([x, y]) => { g.beginPath(); g.arc(x, y, co / 2, 0, 7); g.fill(); }); };
    c.onpointermove = (e) => { if (!net || inLa) return; const p = cho(e), tu = nhan(net), den = nhan(p); g.strokeStyle = mau; g.lineWidth = co; g.beginPath(); tu.forEach((t, i) => { g.moveTo(...t); g.lineTo(...den[i]); }); g.stroke(); net = p; };
    c.onpointerup = c.onpointercancel = () => { net = null; if (lui.length >= 5) xong && xong(); };
    const chonMot = (hang, x) => [...hang.children].forEach((b) => { b.classList.toggle("on", b === x); b.setAttribute("aria-pressed", String(b === x)); });
    const hMau = el("div", { class: "hang-mau" }, MAU.map(([ten, m]) => el("button", { type: "button", class: m === mau ? "on" : "", style: "--o:" + m, "aria-label": "Màu " + ten, "aria-pressed": String(m === mau), title: ten, onclick: (e) => { mau = m; chonMot(hMau, e.currentTarget); } })));
    const hCo = el("div", { class: "hang-nut" }, [["Nét nhỏ", 6], ["Nét vừa", 14], ["Nét to", 36]].map(([t, n]) => nut(el, t, (e) => { co = n; chonMot(hCo, e.currentTarget); }, n === co ? "on" : "")));
    const hDau = dau ? el("div", { class: "hang-nut" }, [["🍃 In lá", true], ["🖌️ Cọ vẽ", false]].map(([t, v]) => nut(el, t, (e) => { inLa = v; chonMot(hDau, e.currentTarget); }, v ? "on" : ""))) : "";
    return el("div", { class: "ve-tap" }, goiY.length ? el("p", null, goiY.join(" · ")) : "", hMau, hCo, hDau, c,
      el("div", { class: "hang-nut" }, nut(el, "↩ Lùi lại", () => { const a = lui.pop(); if (a) g.putImageData(a, 0, 0); }),
        nut(el, "🧽 Vẽ lại từ đầu", () => { nho(); trang(); }),
        nut(el, "💾 Lưu tranh", () => { const a = document.createElement("a"); a.download = "tranh-cua-con.png"; a.href = c.toDataURL("image/png"); a.click(); xong && xong(); }, "chinh")));
  }

  function guongMat(el, xong) {
    const S = { toc: ["Tóc thẳng", "Tóc xoăn", "Hai bím", "Đầu đinh"], mat: ["Mắt tròn", "Mắt cười", "Đeo kính"], mui: ["Mũi nhỏ", "Mũi to"], mieng: ["Cười tươi", "Răng khểnh", "Răng sún"], them: ["Không có", "Lúm đồng tiền", "Nốt ruồi", "Tàn nhang"] };
    const TEN = { toc: "Mái tóc", mat: "Đôi mắt", mui: "Cái mũi", mieng: "Nụ cười", them: "Nét đặc biệt" }, ch = { toc: 0, mat: 0, mui: 0, mieng: 0, them: 0 }, T = "#3b2314", da = new Set();
    const toc = () => [
      `<path d="M78 170 Q70 50 200 48 Q330 50 322 170 L322 250 L296 250 L292 150 Q200 100 108 150 L104 250 L78 250Z" fill="${T}"/>`,
      [[95, 150], [88, 112], [112, 78], [150, 58], [200, 50], [250, 58], [288, 78], [312, 112], [305, 150], [150, 96], [200, 90], [250, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="29" fill="${T}"/>`).join(""),
      `<path d="M86 165 Q80 52 200 50 Q320 52 314 165 Q260 100 200 100 Q140 100 86 165Z" fill="${T}"/>` + [60, 340].map((x) => [180, 214, 248].map((y) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="21" fill="${T}"/>`).join("") + `<circle cx="${x}" cy="274" r="9" fill="#f0416c"/>`).join(""),
      `<path d="M90 150 Q95 62 200 60 Q305 62 310 150 Q255 108 200 108 Q145 108 90 150Z" fill="${T}"/>` + [110, 140, 170, 200, 230, 260, 290].map((x) => `<path d="M${x - 11} 84 L${x} 42 L${x + 11} 84Z" fill="${T}"/>`).join("")][ch.toc];
    const mat = () => ch.mat === 1 ? '<path d="M132 190 q20 -26 40 0 M228 190 q20 -26 40 0" fill="none" stroke="#222" stroke-width="8" stroke-linecap="round"/>'
      : [152, 248].map((x) => `<circle cx="${x}" cy="186" r="14" fill="#222"/><circle cx="${x + 5}" cy="181" r="5" fill="#fff"/>` + (ch.mat === 2 ? `<circle cx="${x}" cy="186" r="33" fill="none" stroke="#1c7ed6" stroke-width="7"/>` : "")).join("") + (ch.mat === 2 ? '<path d="M185 184 h30" stroke="#1c7ed6" stroke-width="7"/>' : "");
    const mui = () => `<ellipse cx="200" cy="224" rx="${ch.mui ? 23 : 11}" ry="${ch.mui ? 17 : 9}" fill="#e8a077"/>`;
    const mieng = () => '<path d="M146 256 Q200 320 254 256Z" fill="#a3262e"/><path d="M152 257 h96 l-8 12 h-80Z" fill="#fff"/>' + ["", '<path d="M176 268 l8 17 l8 -17Z" fill="#fff"/>', '<rect x="193" y="256" width="17" height="14" fill="#a3262e"/>'][ch.mieng];
    const them = () => ["", '<path d="M122 250 q-8 9 0 18 M278 250 q8 9 0 18" fill="none" stroke="#c97b56" stroke-width="6" stroke-linecap="round"/>', '<circle cx="268" cy="240" r="6" fill="#4a2c1a"/>', [[128, 222], [142, 230], [126, 238], [258, 230], [272, 222], [274, 238]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#b9744d"/>`).join("")][ch.them];
    const anh = el("div", { class: "guong-mat" }), loi = el("p", { class: "cau-hoi", "aria-live": "polite" });
    function ve() {
      anh.innerHTML = `<svg viewBox="0 0 400 380" role="img" aria-label="Gương mặt con vừa ghép"><ellipse cx="86" cy="205" rx="18" ry="26" fill="#f3bd94"/><ellipse cx="314" cy="205" rx="18" ry="26" fill="#f3bd94"/><ellipse cx="200" cy="205" rx="116" ry="128" fill="#ffd3ae"/>${toc()}${mat()}${mui()}${mieng()}${them()}</svg>`;
      const ds = [S.toc[ch.toc], S.mat[ch.mat], S.mui[ch.mui], S.mieng[ch.mieng], ch.them ? S.them[ch.them] : ""].filter(Boolean).map((x) => x.toLowerCase());
      loi.textContent = `“Đây là mình: ${ds.join(", ")}.”`;
    }
    const chon = Object.keys(S).map((k) => {
      const h = el("div", { class: "hang-nut" }, S[k].map((t, i) => nut(el, t, (e) => { ch[k] = i; [...h.children].forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-pressed", String(j === i)); }); da.add(k); ve(); if (da.size >= 3) xong && xong(); }, i ? "" : "on")));
      return el("div", { class: "chon-net" }, el("b", null, TEN[k]), h);
    });
    ve();
    return el("div", { class: "ve-tap" }, el("p", null, "Con soi gương rồi chọn nét giống mình nhất."), el("div", { class: "hai-cot" }, el("div", null, anh, loi), el("div", null, chon)));
  }

  // Nhìn từ trên xuống, các bạn quay mặt về phía thầy. Hàng dọc: "lên" là đi về phía thầy. Hàng ngang: bạn đầu hàng đứng bên phải màn hình. Vòng tròn: thầy ở giữa, điểm số theo chiều kim đồng hồ.
  function doiHinh(el, xong, keu, dang = "doc") {
    const MAU = ["", "#1c7ed6", "#e8590c", "#2f9e44"], O = 62, san = el("div", { class: "san-tap" }), loi = el("p", { class: "cau-hoi", "aria-live": "polite" }), nutLenh = el("div", { class: "hang-nut" });
    const SO = dang === "tron" ? 8 : 6, TEN = { doc: "hàng dọc", ngang: "hàng ngang", tron: "vòng tròn" }[dang], DEM = ["", "một", "hai", "ba"];
    let kieu = 2, buoc = 0, daLam = new Set();
    const ban = Array.from({ length: SO }, () => el("div", { class: "ban-tap" }, el("i"), el("b")));
    san.append(el("div", { class: "thay-tap", style: dang === "tron" ? "top:164px" : "" }, "🧑‍🏫 Thầy"), ...ban);
    const so = (i) => (i % kieu) + 1;
    const lui = { ngang: (s) => kieu === 2 ? (s === 2 ? 1 : 0) : s - 2 }[dang];
    function cho(i, tach) {
      const s = so(i);
      if (dang === "doc") { const [x, y] = !tach ? [0, 0] : kieu === 2 ? (s === 2 ? [-1, -1] : [0, 0]) : s === 1 ? [1, 1] : s === 3 ? [-1, -1] : [0, 0]; return [x * 84, (i + y) * O, 0]; }
      if (dang === "ngang") { const k = tach ? lui(s) : 0; return [(2.5 - i + k) * 48, 84 + k * 70, 0]; } // lùi một bước chếch phải thì đứng sau bạn bên phải
      const goc = Math.PI * 2 / SO, n = tach && s === 2 ? i - 1 : i, r = tach && s === 2 ? 142 : 88, t = -Math.PI / 2 + goc * (n + .5);
      return [r * Math.cos(t), 112 + r * Math.sin(t), t * 180 / Math.PI - 90];
    }
    function xep() {
      ban.forEach((b, i) => {
        const s = so(i), [x, y, q] = cho(i, buoc === 2);
        b.style.transform = `translate(${x}px,${y}px) rotate(${q}deg)`;
        b.style.setProperty("--o", buoc ? MAU[s] : "#868e96");
        const c = b.querySelector("b"); c.textContent = buoc ? s : ""; c.style.transform = `rotate(${-q}deg)`;
      });
      san.style.height = dang === "doc" ? 74 + 6 * O + "px" : dang === "ngang" ? "290px" : "370px";
    }
    const thanh = (k) => `${DEM[k]} ${TEN}`;
    const LENH = () => [`“${dang === "tron" ? "Bạn A làm chuẩn, theo" : "Theo"} ${kieu === 2 ? "1, 2; 1, 2" : "1, 2, 3; 1, 2, 3"} – Điểm số!”`, `“Thành ${thanh(kieu)} – Bước!”`, "“Về vị trí cũ – Bước!”"];
    const L2 = "Số 1 đứng yên. Số 2 bước chân trái lên, chếch sang trái, ", P2 = "Số 1 đứng yên. Số 2 bước chân phải lùi, chếch sang phải, ";
    const LOI = () => dang === "doc" ? [
      "Từng bạn quay mặt qua trái, ra sau, hô to số của mình rồi quay về. Bạn cuối hô số và hô “Hết”.",
      kieu === 2 ? L2 + "ngang với số 1, rồi thu chân phải." : "Số 2 đứng yên. Số 1 bước chân phải lùi, chếch sang phải. Số 3 bước chân trái lên, chếch sang trái. Cả hai đứng ngang số 2.",
      kieu === 2 ? P2 + "về chỗ cũ, rồi thu chân trái." : "Số 2 đứng yên. Số 1 bước chân trái lên, chếch sang trái. Số 3 bước chân phải lùi, chếch sang phải. Cả hai về chỗ cũ."]
      : ["Lần lượt từng bạn quay mặt qua trái, hô to số của mình rồi quay về. Bạn cuối hô số và hô “Hết”.",
        kieu === 2 ? P2 + "về sau số 1, rồi thu chân trái." : "Số 2 đứng yên. Số 1 bước chân trái tiến, chếch sang trái, lên trước số 2. Số 3 bước chân phải lùi, chếch sang phải, về sau số 2.",
        kieu === 2 ? L2 + "về chỗ cũ, rồi thu chân phải." : "Số 2 đứng yên. Số 1 bước chân phải lùi, chếch sang phải. Số 3 bước chân trái lên, chếch sang trái. Cả hai về chỗ cũ."];
    function ve() {
      xep();
      nutLenh.replaceChildren(...LENH().map((t, i) => nut(el, `${i + 1}. ${t}`, () => bam(i), i === buoc ? "chinh" : "")));
    }
    const CAN = dang === "tron" ? 1 : 2;
    function bam(i) {
      if (i !== buoc) { loi.textContent = ["Các bạn chưa điểm số. Con hô lệnh 1 trước nhé.", "Con hô lệnh 2 để tách đội hình nhé.", `Các bạn đang đứng thành ${thanh(kieu)}. Con hô lệnh 3 để về chỗ cũ nhé.`][buoc]; return; }
      loi.textContent = LOI()[i];
      if (i === 2) { buoc = 0; daLam.add(kieu); keu && keu(true); if (daLam.size === CAN) xong && xong(); } else buoc = i + 1;
      ve();
    }
    const chon = CAN === 1 ? "" : el("div", { class: "hang-nut" }, [2, 3].map((k) => nut(el, "Thành " + thanh(k), (e) => { kieu = k; buoc = 0; [...chon.children].forEach((b) => b.classList.toggle("on", b === e.currentTarget)); loi.textContent = "Con làm chỉ huy: bấm khẩu lệnh 1."; ve(); }, k === 2 ? "on" : "")));
    loi.textContent = "Con làm chỉ huy: bấm khẩu lệnh 1."; ve();
    return el("div", { class: "ve-tap" }, el("p", null, "Sân nhìn từ trên xuống. Con hô to khẩu lệnh rồi bấm nút, xem các bạn bước."), chon, el("div", { class: "hai-cot" }, san, el("div", null, nutLenh, loi)));
  }

  function khoiDong(el, xong, dongTac) {
    const to = el("div", { class: "nhip-to" }, "👟"), ten = el("p", { class: "cau-hoi", "aria-live": "polite" }, "Con đứng chỗ rộng, xa bàn ghế rồi bấm Bắt đầu."), ta = el("p"), cham = el("div", { class: "cham-dt" }, dongTac.map(() => el("i")));
    let hen = null, ac = null;
    const keng = (cao) => { try { ac = ac || new AudioContext(); const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = cao; v.gain.setValueAtTime(.18, ac.currentTime); v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .16); o.connect(v).connect(ac.destination); o.start(); o.stop(ac.currentTime + .18); } catch { /* máy không có tiếng */ } };
    const dung = (chu) => { clearInterval(hen); hen = null; b.textContent = chu; };
    function chay() {
      if (hen) { dung("▶ Tập lại"); ten.textContent = "Đã dừng."; to.textContent = "⏸"; return; }
      let n = -4; const SO = 16; b.textContent = "⏹ Dừng";
      [...cham.children].forEach((x) => (x.className = ""));
      hen = setInterval(() => {
        if (!san.isConnected) return dung(""); // con đã sang phần khác
        if (n < 0) { to.textContent = -n; ten.textContent = "Chuẩn bị: " + dongTac[0][1]; ta.textContent = dongTac[0][2]; keng(440); n++; return; }
        const i = Math.floor(n / SO), nhip = (n % 8) + 1;
        if (i >= dongTac.length) { dung("▶ Tập lại"); [...cham.children].forEach((x) => (x.className = "xong")); to.textContent = "🎉"; ten.textContent = "Con khởi động xong rồi, giỏi lắm!"; ta.textContent = "Con hít vào thật sâu, thở ra thật chậm."; xong && xong(); return; }
        [...cham.children].forEach((x, j) => (x.className = j < i ? "xong" : j === i ? "dang" : ""));
        to.textContent = `${dongTac[i][0]} ${nhip}`; ten.textContent = dongTac[i][1]; ta.textContent = dongTac[i][2]; keng(nhip === 1 ? 880 : 587); n++;
      }, 900);
    }
    const b = nut(el, "▶ Bắt đầu", chay, "chinh");
    const san = el("div", { class: "ve-tap" }, to, ten, ta, cham, el("p", null, b));
    return san;
  }
  window.VETAP = { bangVe, guongMat, doiHinh, khoiDong };
})();
