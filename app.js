(function () {
  const app = document.getElementById("app");
  // cau-hinh.js của từng lớp đổi được các mục này; không có tệp đó thì là app lớp 3
  const CH = Object.assign({ tienTo: "tv3:", lop: "Lớp 3", vuongQuoc: "Vương quốc Cú thông thái", baiDau: "toan-14", tiengAnh: "English 3" }, window.CAU_HINH);
  const PHAN = [
    ["khoiDong", "🌞", "Khởi động"], ["khamPha", "🔭", "Khám phá"], ["hieuBai", "💡", "Hiểu bài"], ["thucHanh", "✏️", "Thực hành"],
    ["luyenTap", "💪", "Luyện tập"], ["troChoi", "🎮", "Trò chơi"], ["baiTap", "🚀", "Vận dụng nâng cao"], ["kiemTra", "🎁", "Thử thách"], ["thuThach", "🎁", "Thử thách 30 câu"]
  ];

  // ---------- tiện ích ----------
  function el(tag, attrs, ...con) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...con.flat(Infinity).filter((c) => c != null && c !== false));
    return e;
  }
  const nut = (chu, onclick, lop) => el("button", { type: "button", class: lop, onclick }, chu);
  const chu = (s) => (window.SIM ? window.SIM.chu(s) : s); // viết 1/4 dạng đứng
  const tranh = (h) => { if (!h) return null; const e = el("div", { class: "tranh" }); e.innerHTML = h; return e; };
  // deu = true: xáo ngẫu nhiên thật (cho lựa chọn). Mặc định: luôn khác thứ tự gốc (cho câu sắp xếp).
  function tron(a, deu) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    if (!deu && b.length > 1 && b.every((x, i) => x === a[i])) b.push(b.shift());
    return b;
  }
  const doc = (khoa) => { try { return JSON.parse(localStorage.getItem(CH.tienTo + khoa)); } catch { return null; } };
  const ghi = (khoa, v) => { try { localStorage.setItem(CH.tienTo + khoa, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
  let keuRieng = null; // trò đua xe tự hiện lời khen trên đường đua
  function keu(ok) {
    if (keuRieng) return keuRieng(ok);
    window.LINHVAT.traLoi(ok); // mọi câu trả lời đều đi qua đây
  }
  const gon = (s) => s.normalize("NFC").replace(/(\d)[\s.](?=\d{3}(\D|$))/g, "$1").toLowerCase().replace(/[.!?,]/g, "").replace(/\s+/g, " ").trim();

  // ---------- một câu hỏi ----------
  // xong(đúng) được gọi một lần. an = true (kiểm tra): không báo đúng/sai ngay.
  // Giải thích hiện cả khi đúng lẫn khi sai; bài đọc thì tô câu làm bằng chứng (c.bc = số thứ tự câu)
  function viSao(c, id) {
    const v = c.bc && baiDocCua(id);
    if (!c.gt && !(v && v.baiDoc)) return null;
    let n = -1, dau = null;
    const doan = v && v.baiDoc ? v.baiDoc.split(/\n+/).map((p) => el("p", null, tachCau(p).map((t) => {
      const la = c.bc.includes(++n), s = el(la ? "mark" : "span", null, t);
      if (la && !dau) dau = s;
      return s;
    }))) : null;
    const khung = el("div", { class: "vi-sao" }, c.gt && el("p", null, el("b", null, "💡 Vì sao: "), chu(c.gt)),
      doan && el("div", null, el("p", null, el("b", null, "🔎 Bằng chứng trong bài đọc (chỗ tô vàng):")), el("div", { class: "doan-bc" }, doan)));
    if (dau) setTimeout(() => { const h = dau.closest(".doan-bc"); h.scrollTop = dau.getBoundingClientRect().top - h.getBoundingClientRect().top + h.scrollTop - 40; }, 60);
    return khung;
  }
  const tachCau = (p) => p.match(/[^.!?:…]+[.!?:…]+[”"]?\s*|[^.!?:…]+$/g) || [];

  // Câu "kín" (chỉ có ở bản có máy chủ, window.MAY): đáp án nằm ở máy chủ, trả lời rồi mới lấy về. App thường không có câu kín.
  const moKin = (c, traLoi) => (c.kin && window.MAY ? window.MAY.moCau(c, traLoi) : true);
  function veCau(c, xong, an, id) {
    const hop = el("div", null, el("p", { class: "cau-hoi" }, chu(c.q)), tranh(c.hinh));
    const ph = el("p", { class: "phan-hoi", "aria-live": "polite" });
    function ket(ok, dapAn) {
      if (!an) {
        ph.className = "phan-hoi " + (ok ? "ok" : "no");
        ph.textContent = ok ? "🌟 Đúng rồi!" : "Chưa đúng. " + (dapAn ? "Đáp án: " + dapAn + "." : "");
        ph.replaceChildren(...[chu(ph.textContent)].flat());
        const vs = viSao(c, id);
        if (vs) hop.append(vs);
        keu(ok);
      } else ph.textContent = "Đã ghi câu trả lời.";
      xong(ok);
    }

    if (c.k === "chon") {
      const ds = el("div", { class: "lua-chon" });
      const thuTu = !c.giu && !["Đúng", "Sai"].includes(c.o[0]) ? tron(c.o.map((_, i) => i), true) : c.o.map((_, i) => i);
      thuTu.forEach((i) => ds.append(el("button", { type: "button", "data-i": i, onclick: async (ev) => {
        const nay = ev.currentTarget;
        [...ds.children].forEach((b) => (b.disabled = true));
        if (c.kin && !(await moKin(c, i))) { [...ds.children].forEach((b) => (b.disabled = false)); return; }
        if (an) nay.classList.add("chon");
        else {
          nay.classList.add(i === c.a ? "dung" : "sai");
          ds.querySelector(`[data-i="${c.a}"]`).classList.add("dung");
        }
        ket(i === c.a);
      } }, chu(c.o[i]))));
      hop.append(ds);
    }

    if (c.k === "go") {
      const o = el("input", { type: "text", "aria-label": "Câu trả lời", autocomplete: "off", spellcheck: "false" });
      const b = nut("Trả lời", gui, "chinh");
      async function gui() {
        if (!o.value.trim() || b.disabled) return;
        b.disabled = o.disabled = true;
        if (c.kin && !(await moKin(c, o.value))) { b.disabled = o.disabled = false; return; }
        const v = c.donVi ? o.value.trim().replace(new RegExp("\\s*" + c.donVi + "$", "i"), "") : o.value;
        ket(c.a.some((x) => gon(x) === gon(v)), c.a[0]);
      }
      o.addEventListener("keydown", (e) => e.key === "Enter" && gui());
      hop.append(el("div", { class: "hang" }, o, b));
    }

    if (c.k === "xep") {
      const dich = el("div", { class: "o-xep" + (c.cot ? " cot" : "") });
      const nguon = el("div", { class: "lua-chon" + (c.cot ? " cot" : "") });
      const b = nut("Xong", async () => {
        const bai = [...dich.children].map((x) => x.textContent);
        if (c.kin && !(await moKin(c, bai))) return;
        const ok = bai.join("|") === c.manh.join("|");
        hop.querySelectorAll("button").forEach((x) => (x.disabled = true));
        ket(ok, c.manh.join(c.cot ? " → " : " "));
      }, "chinh");
      b.disabled = true;
      tron(c.manh).forEach((m) => nguon.append(el("button", { type: "button", onclick: (e) => {
        const x = e.currentTarget;
        (x.parentNode === nguon ? dich : nguon).append(x);
        b.disabled = nguon.children.length > 0;
      } }, m)));
      hop.append(dich, nguon, el("p", null, b));
    }

    if (c.k === "noi") {
      const luoi = el("div", { class: "noi" });
      let dang = null, conLai = c.cap.length, loi = 0;
      const trai = tron(c.cap.map((_, i) => i)), phai = tron(c.cap.map((_, i) => i));
      trai.forEach((t, hang) => {
        const a = nut(chu(c.cap[t][0]), () => {
          luoi.querySelectorAll(".chon").forEach((x) => x.classList.remove("chon"));
          a.classList.add("chon"); dang = { i: t, nut: a };
        });
        const p = nut(chu(c.cap[phai[hang]][1]), async () => {
          if (!dang) { ph.textContent = "Em bấm vào hình trước nhé."; return; }
          if (c.kin && !(await moKin(c, [dang.i, phai[hang]]))) return;
          if (!dang) return;
          // capDung: cặp đúng do máy chủ gửi về; không có thì cặp đúng là cùng số thứ tự
          if (c.capDung ? c.capDung.some(([x, y]) => x === c.cap[dang.i][0] && y === c.cap[phai[hang]][1]) : dang.i === phai[hang]) {
            [dang.nut, p].forEach((x) => { x.className = "dung"; x.disabled = true; });
            dang = null; ph.textContent = ""; keu(true);
            if (--conLai === 0) ket(loi === 0);
          } else { loi++; keu(false); ph.textContent = "Chưa khớp, em thử lại."; }
        });
        luoi.append(a, p);
      });
      hop.append(luoi);
    }

    if (c.k === "nhom") {
      const chon = {};
      const b = nut("Xong", async () => {
        if (c.kin && !(await moKin(c, chon))) return;
        let ok = true;
        hop.querySelectorAll(".muc-nhom").forEach((h) => {
          const i = +h.dataset.i, dung = c.muc[i][1], ds = h.querySelectorAll("button");
          if (chon[i] !== dung) ok = false;
          ds.forEach((x) => (x.disabled = true));
          if (!an) { ds[chon[i]].classList.remove("chon"); ds[chon[i]].classList.add(chon[i] === dung ? "dung" : "sai"); ds[dung].classList.add("dung"); }
        });
        b.disabled = true;
        ket(ok);
      }, "chinh");
      b.disabled = true;
      tron(c.muc.map((_, i) => i)).forEach((i) => {
        const h = el("div", { class: "muc-nhom", "data-i": i }, el("b", null, c.muc[i][0]));
        c.nhom.forEach((ten, n) => h.append(nut(ten, () => {
          chon[i] = n;
          h.querySelectorAll("button").forEach((x, j) => x.classList.toggle("chon", j === n));
          b.disabled = Object.keys(chon).length < c.muc.length;
        })));
        hop.append(h);
      });
      hop.append(el("p", null, b));
    }

    if (c.k === "mo") {
      const goiY = el("p", { class: "goi-sach", hidden: true }, c.goiY);
      hop.append(el("textarea", { rows: 3, "aria-label": "Câu trả lời của em" }),
        el("p", null, nut("Xem gợi ý", () => { goiY.hidden = false; xong(null); })), goiY);
    }

    hop.append(ph);
    return hop;
  }

  // ---------- bộ câu hỏi làm lần lượt ----------
  const layCau = (x) => (typeof x === "function" ? x() : x);
  function nhoSai(id, q) {
    const ds = doc(id + ":sai") || [];
    if (!ds.includes(q)) ghi(id + ":sai", [...ds, q].slice(-30));
  }
  function boCau(nguonCau, { an, khoa, xongHet, traLoi, batDau }) {
    const hop = el("div", { class: "khung" });
    const id = khoa.split(":")[0];
    let ds, i, dung, tinhDiem;
    const DANG = { chon: ["👆", "Chọn"], go: ["⌨️", "Tự viết"], xep: ["🔢", "Xếp"], noi: ["🔗", "Nối"], nhom: ["🧺", "Thả nhóm"], mo: ["🗣️", "Nói, viết"] };
    let man = [], roi = []; // mỗi câu giữ nguyên bài làm khi con nhảy qua lại
    function lamMoi() { ds = layCau(nguonCau); i = 0; dung = 0; man = []; roi = []; tinhDiem = ds.filter((c) => c.k !== "mo").length; batDau && batDau(); hien(); }
    function thanh() {
      return el("div", { class: "thanh-cau" }, ds.map((c, n) => el("button", { type: "button", class: (n === i ? "dang " : "") + (roi[n] || ""), title: (DANG[c.k] || ["", ""])[1], "aria-label": "Câu " + (n + 1), onclick: () => { i = n; hien(); } }, el("span", null, (DANG[c.k] || ["❓"])[0]), String(n + 1))));
    }
    function hien() {
      const c = ds[i];
      if (!man[i]) {
        const so = i;
        const tiep = nut("Câu tiếp ➜", () => {
          const con = ds.map((_, n) => n).filter((n) => !roi[n]);
          if (!con.length) return tong();
          i = con.find((n) => n > i) ?? con[0]; hien();
        }, "chinh");
        tiep.disabled = true;
        const than = veCau(c, (ok) => {
          if (!roi[so]) { if (ok) dung++; else if (ok === false) nhoSai(id, c.q); traLoi && traLoi(ok); roi[so] = ok === false && !an ? "sai" : "xong"; }
          tiep.disabled = false;
          if (ds.every((_, n) => roi[n])) tiep.textContent = "Xem kết quả";
          const moi = thanh(); hop.querySelector(".thanh-cau")?.replaceWith(moi);
        }, an, id);
        man[i] = [than, el("p", null, tiep)];
      }
      hop.replaceChildren(thanh(), el("p", { class: "dem" }, `Câu ${i + 1} trong ${ds.length} câu · ${(DANG[c.k] || ["", ""])[1]}`), ...man[i]);
    }
    function tong() {
      const diem = Math.round((dung / tinhDiem) * 100) / 10;
      const cu = doc(khoa);
      if (cu == null) ghi(khoa, diem); // điểm ghi lại là điểm lần làm đầu
      ghi("tot:" + khoa, Math.max(diem, doc("tot:" + khoa) || 0)); // điểm cao nhất: dùng để mở chặng sau
      ghi("nhatKy", [...(doc("nhatKy") || []), { luc: Date.now(), khoa, diem }].slice(-500));
      const chang = /:(hieuBai|thucHanh|luyenTap|muc\d)$/.test(khoa);
      hop.replaceChildren(...[
        el("div", { class: "diem-to" }, an ? `${diem}/10` : `⭐ ${dung}/${tinhDiem}`),
        window.LINHVAT.ten() && el("p", { class: "loi-ten" }, window.LINHVAT.goi((an ? diem : (dung / tinhDiem) * 10) >= 8 ? "Con làm rất tốt!" : "Mình làm lại lần nữa cho chắc nhé!")),
        el("p", null, diem >= 8 ? "Tuyệt vời! Em làm rất tốt." : chang ? "Con cần đúng từ 8 phần 10 trở lên mới được đi tiếp. Xem lại rồi bấm “Làm lại” nhé." : diem >= 5 ? "Khá lắm! Em xem lại câu chưa đúng nhé." : "Em đọc lại phần Khám phá rồi làm lại nhé."),
        cu != null && el("p", null, `Điểm lần làm đầu của em: ${cu}/10.`),
        nut("Làm lại", lamMoi),
        an && el("details", null, el("summary", null, "Xem đáp án"), ds.map((c, n) => [el("p", null, `${n + 1}. ${c.q} → `, el("b", null, dapAnChu(c))), viSao(c, id)]))
      ].filter(Boolean));
      xongHet && xongHet(dung);
    }
    lamMoi();
    return hop;
  }
  function dapAnChu(c) {
    if (c.k === "chon") return c.o[c.a];
    if (c.k === "go") return c.a[0];
    if (c.k === "xep") return c.manh.join(" ");
    if (c.k === "nhom") return c.nhom.map((t, n) => t + ": " + c.muc.filter((m) => m[1] === n).map((m) => m[0]).join(", ")).join("; ");
    return "";
  }

  // ---------- bài đọc giáo viên dán + máy chấm ----------
  const baiDocCua = (id) => (doc("baiDoc") || {})[id] || window.BAI_DOC[id] || {};
  // Bấm một câu để nghe; "Nghe cả bài" đọc lần lượt. Giọng: am/doc/<id>-<n>.mp3, chưa có thì dùng giọng tiếng Việt của máy.
  let dangDoc = null;
  function docCau(file, chuDoc, xongDoc) {
    if (dangDoc) { dangDoc.onended = null; dangDoc.pause(); }
    speechSynthesis.cancel();
    const may = () => {
      const u = new SpeechSynthesisUtterance(chuDoc.replace(/(^|\s)[–—-](?=\s)/g, "$1").trim()); // bỏ gạch đầu lời thoại
      u.lang = "vi-VN"; u.rate = 0.85; u.onend = xongDoc;
      speechSynthesis.speak(u);
    };
    dangDoc = new Audio(file);
    dangDoc.onended = xongDoc;
    dangDoc.play().catch(may);
  }
  function baiDocKhung(b, d, id) {
    const v = baiDocCua(id);
    if (!v.baiDoc) return null;
    const cau = [];
    let chon = 0;
    const cauChon = el("p", { class: "mic-cau" });
    const hopMic = window.MIC.khung(el, keu, () => cau[chon].textContent.trim());
    const chonCau = (n) => { if (n !== chon) hopMic.xoa(); chon = n; cauChon.textContent = cau[n].textContent.trim(); };
    const doan = v.baiDoc.split(/\n+/).map((p) => el("p", null, tachCau(p).map((c) => {
      const n = cau.length;
      const s = el("span", { class: "cau-doc", role: "button", tabindex: "0", onclick: () => nghe(n), onkeydown: (e) => e.key === "Enter" && nghe(n) }, c);
      cau.push(s);
      return s;
    })));
    function nghe(n, lienTuc) {
      cau.forEach((s) => s.classList.remove("dang"));
      if (n >= cau.length) return;
      cau[n].classList.add("dang");
      chonCau(n);
      cau[n].scrollIntoView({ block: "nearest" });
      docCau(`am/doc/${id}-${n}.mp3`, cau[n].textContent, () => (lienTuc ? nghe(n + 1, true) : cau[n].classList.remove("dang")));
    }
    const dung = () => { if (dangDoc) { dangDoc.onended = null; dangDoc.pause(); } speechSynthesis.cancel(); cau.forEach((s) => s.classList.remove("dang")); };
    chonCau(0);
    return el("article", { class: "khung bai-doc" }, el("h3", null, b.ten),
      el("p", { class: "hang" }, nut("🔊 Nghe cả bài", () => nghe(0, true), "chinh"), nut("⏹ Dừng", dung), el("small", null, " Bấm vào một câu để nghe câu đó.")),
      doan, el("div", { class: "mic-doc" }, el("h3", null, "🎤 Con đọc theo từng câu"), el("p", null, "Bấm vào một câu ở trên để nghe mẫu, rồi bấm mic và đọc:"), cauChon, hopMic), nguon(b, d.khamPha.trangDoc, v.tacGia));
  }
  const nguon = (b, trang, tacGia) => el("p", { class: "nguon" },
    `Nguồn: ${tacGia ? tacGia + " – " : ""}SGK ${b.mon} ${b.m.lop}, tập ${b.tap}, trang ${trang}, NXB Giáo dục Việt Nam.`);

  // Hiện kết quả chấm; điểm ghi lại là điểm lần nộp đầu.
  function ketQua(cho, khoa, r) {
    const dau = doc(khoa);
    if (dau == null) ghi(khoa, r.diem);
    cho.replaceChildren(...[
      el("p", { class: "phan-hoi " + (r.diem >= 8 ? "ok" : "no") }, `Máy chấm: ${r.diem}/10` + (dau != null ? ` (lần nộp đầu: ${dau}/10)` : "")),
      r.muc && el("ul", null, r.muc.map((m) => el("li", null, `${m.ten}: ${m.dat}/${m.toiDa}`))),
      r.loi && r.loi.length > 0 && el("div", null, el("b", null, "Em sửa lại:"), el("ul", null, r.loi.map((l) => el("li", null, l)))),
      r.chu && el("p", { class: "soat" }, r.chu.map(([t, k]) => [el("span", { class: k }, t), " "])),
      r.chu && el("p", { class: "nguon" }, "Gạch ngang đỏ: chữ viết sai hoặc thừa. Nền vàng: chữ đúng trong bài.")].filter(Boolean));
    keu(r.diem >= 8);
  }

  // Cảnh thật (ảnh) có thẻ số: con bấm thẻ, đọc to vào mic, đủ 3 số thì xếp từ bé đến lớn.
  function canhTimSo({ canh, kiem }, xong) {
    const hop = el("div");
    function choi() {
      const so = tron([...Array(900)].map((_, i) => i + 100)).slice(0, canh.the.length);
      const daTim = []; // [số, chỗ]
      let dang = null;
      const chu3 = el("p", { class: "so-to" }, "?");
      const cau = el("p", { class: "cau-hoi", "aria-live": "polite" }, "Con bấm vào một thẻ số trong ảnh.");
      const mic = window.MIC.khung(el, (ok) => keu(ok), () => (dang ? canh.doc(dang) : ""));
      const xep = el("div");
      const anh = el("div", { class: "canh-that" }, el("img", { src: canh.anh, alt: canh.ta }),
        canh.the.map(([x, y, cho], i) => el("button", { type: "button", class: "the-so", style: `left:${x}%;top:${y}%`, "aria-label": `Thẻ số ${so[i]}, ${cho}`, onclick: (e) => {
          dang = so[i];
          chu3.textContent = so[i];
          cau.textContent = `Con hãy đọc to số này, rồi nói: “Con thấy số … ở ${cho}.”`;
          mic.xoa();
          e.currentTarget.classList.add("da");
          if (daTim.length < 3 && !daTim.some((d) => d[0] === so[i])) { daTim.push([so[i], cho]); veXep(); }
        } }, String(so[i]))));
      function veXep() {
        if (daTim.length < 3) return xep.replaceChildren(el("p", { class: "dem" }, `Con đã tìm được ${daTim.length} trong 3 số.`));
        const dung = daTim.map((d) => d[0]).sort((a, b) => a - b);
        const chon = [];
        const o = el("p", { class: "so-to" }, "…");
        const bao = el("div", { "aria-live": "polite" });
        const hang = el("div", { class: "lua-chon" }, tron(dung).map((v) => nut(String(v), (e) => {
          e.currentTarget.disabled = true;
          chon.push(v);
          o.textContent = chon.join("  <  ");
          if (chon.length < 3) return;
          const ok = chon.join() === dung.join();
          keu(ok);
          bao.replaceChildren(el("p", { class: "phan-hoi " + (ok ? "ok" : "no") }, ok ? "🌟 Đúng rồi!" : `Chưa đúng. Đáp án: ${dung.join(" < ")}.`),
            el("div", { class: "vi-sao" }, el("p", null, el("b", null, "💡 Vì sao: "), "So hàng trăm trước; hàng trăm bằng nhau thì so hàng chục, rồi đến hàng đơn vị.")),
            el("p", null, nut("Tìm 3 số khác", choi, "chinh")));
          if (ok) xong();
        })));
        xep.replaceChildren(el("p", { class: "cau-hoi" }, "Con bấm ba số theo thứ tự từ BÉ đến LỚN."), hang, o, bao);
      }
      hop.replaceChildren(anh, chu3, cau, mic, xep);
      veXep();
    }
    choi();
    return [hop, danhDau(kiem, xong)];
  }

  function baiViet(t, n, id, xong) {
    const khoa = `${id}:viet${n}`, c = t.cham;
    const cu = doc(khoa) || {};
    const nhan = c.kieu === "tu" ? c.chu.map((x) => `Từ có chữ ${x} (cách nhau bằng dấu phẩy)`) : c.kieu === "o" ? c.ten : ["Bài viết của em"];
    const o = nhan.map((ten, i) => {
      const x = el(c.kieu === "o" ? "input" : "textarea", { type: c.kieu === "o" ? "text" : null, rows: c.kieu === "doan" ? 4 : 2, spellcheck: "false", "aria-label": ten,
        oninput: () => { cu[i] = x.value; ghi(khoa, cu); } });
      x.value = cu[i] || "";
      return x;
    });
    const cho = el("div", { "aria-live": "polite" });
    return [nhan.map((ten, i) => el("p", null, el("b", null, ten), o[i])),
      el("p", null, nut("Nộp bài", () => {
        const v = o.map((x) => x.value);
        if (!v.some((x) => x.trim())) { cho.textContent = "Em viết bài rồi mới nộp nhé."; return; }
        const r = c.kieu === "doan" ? window.CHAM.chamDoan(v[0], c)
          : c.kieu === "tu" ? window.CHAM.chamTu(Object.fromEntries(c.chu.map((x, i) => [x, v[i]])), c)
          : window.CHAM.chamO(v, c);
        ketQua(cho, khoa + ":diem", r); xong();
      }, "chinh")), cho];
  }

  function chinhTa(b, d, id, xong) {
    const t = d.thucHanh.chinhTa, v = baiDocCua(id);
    const dau = el("h3", null, `🖊️ Nghe – viết: ${t.ten} (trang ${t.trang})`);
    if (!v.chinhTa) return el("div", { class: "khung" }, dau, el("p", null, t.loiDan), danhDau(t.kiem));
    const o = el("textarea", { rows: 8, spellcheck: "false", autocomplete: "off", "aria-label": "Bài chính tả của em" });
    const cho = el("div", { "aria-live": "polite" });
    return el("div", { class: "khung" }, dau, el("p", null, "Nhờ người lớn đọc bài ở trang sách, em gõ vào ô dưới đây rồi nộp. Máy so từng chữ."), o,
      el("p", null, nut("Nộp bài", () => {
        if (!o.value.trim()) return;
        ketQua(cho, id + ":chinhTa", window.CHAM.chamChinhTa(v.chinhTa, o.value));
        cho.append(nguon(b, t.trang, v.tacGiaCT)); xong();
      }, "chinh")), cho);
  }

  // ---------- 8 phần ----------
  const VE = {
    khoiDong(b, d, id, xong) {
      const k = d.khoiDong;
      let cauNoi = "";
      const micNoi = window.MIC.khung(el, keu, () => cauNoi);
      const loi = el("p", { class: "phan-hoi ok", "aria-live": "polite" });
      return [
        k.video && el("div", { class: "khung" }, el("h3", null, "🎬 Xem phim mở bài"), el("video", { class: "phim", controls: true, playsinline: true, preload: "metadata", src: k.video + ".mp4", poster: k.video + ".jpg" })),
        !k.video && k.truyen && el("div", { class: "khung truyen" }, el("h3", null, "✨ Chuyện kể mở bài"), tranh(k.hinh), k.truyen.map((t) => el("p", null, t))),
        el("div", { class: "khung" }, el("h3", null, "Em sẽ học được"), el("ul", null, d.mucTieu.map((m) => el("li", null, m)))),
        el("div", { class: "khung" }, el("p", { class: "cau-hoi" }, "👫 " + k.cauHoi), el("p", null, "Chọn một câu em thích rồi nói thật to:"),
          el("div", { class: "chips" }, k.goiY.map((g) => nut(g, () => { if (cauNoi !== g) micNoi.xoa(); cauNoi = g; loi.textContent = "💬 Em nói: “" + g + "”"; window.LINHVAT.ghiNgay(); xong(); }))), loi, micNoi),
        ...k.doanNhanh.map((c) => el("div", { class: "khung" }, veCau(c, xong))),
        k.goiYNguoiDay && el("details", null, el("summary", null, "👩‍🏫 Gợi ý cho người dạy: làm sao để con tò mò"), el("div", { class: "khung" }, el("ul", null, k.goiYNguoiDay.map((t) => el("li", null, t)))))
      ].filter(Boolean);
    },
    khamPha(b, d, id, xong) {
      const k = d.khamPha;
      const trangSach = !baiDocCua(id).baiDoc && b.sach && el("a", { href: linkSach(b), target: "_blank", rel: "noopener" }, "Mở trang sách trên NXB Giáo dục ↗");
      return [
        window.OMIN && window.OMIN.khung(id, b.m.ma, { el, xong, keu }),
        k.trangDoc
          ? el("p", { class: "goi-sach" }, `📖 Đọc bài “${b.ten}” 2 lần: một lần đọc thầm, một lần đọc to (trang ${k.trangDoc}). `, trangSach)
          : b.trang && el("p", { class: "goi-sach" }, `📖 Sách ${b.mon} ${b.m.lop}, trang ${b.trang}. `, trangSach),
        baiDocKhung(b, d, id),
        k.videos && k.videos.map(([ten, src]) => el("div", { class: "khung" }, el("h3", null, ten), el("video", { class: "phim", controls: true, playsinline: true, preload: "metadata", src }))),
        k.hat && window.HAT && k.hat.map((ma) => window.BAI_HAT && window.BAI_HAT[ma] && window.HAT.khung(el, keu, window.BAI_HAT[ma])),
        k.moPhong && k.moPhong.map((m) => el("div", { class: "khung" }, el("h3", null, m.ten), m.ve(el, xong))),
        k.manh && k.manh.map((m) => el("div", { class: "khung" }, el("h3", null, `${m.icon} ${m.ten}`), el("ul", null, m.y.map((y) => el("li", null, chu(y)))), tranh(m.hinh),
          m.thu && el("div", { class: "thu-ngay" }, el("p", { class: "dem" }, "Thử ngay"), veCau(m.thu, xong)))),
        k.tomTat && el("div", { class: "khung" }, el("h3", null, "Câu chuyện đi theo thứ tự này"), el("ul", { class: "tom-tat" }, k.tomTat.map(([h, t]) => el("li", null, el("span", null, h), t)))),
        k.luyenDoc && el("div", { class: "khung" }, el("h3", null, "Luyện đọc từ"), el("p", null, "Bấm vào từ đã đọc đúng."),
          el("div", { class: "chips" }, k.luyenDoc.map((t) => nut(t, (e) => { e.currentTarget.classList.toggle("dung"); xong(); })))),
        k.tuNgu && el("div", { class: "khung" }, el("h3", null, "Hiểu nghĩa từ"), k.tuNgu.map(([t, n, h]) => el("p", null, `${h} `, el("b", null, t), `: ${n}`))),
        k.quyTac && el("div", { class: "khung" }, el("h3", null, "🔤 " + k.quyTac.ten),
          el("table", { class: "bang" }, el("tr", null, el("th", null, "Viết"), el("th", null, "Đứng trước"), el("th", null, "Ví dụ")),
            k.quyTac.dong.map((r) => el("tr", null, el("td", null, r.chu), el("td", null, r.truoc), el("td", null, r.viDu)))),
          el("p", null, el("b", null, k.quyTac.nho)))
      ].flat().filter(Boolean);
    },
    hieuBai(b, d, id, xong) {
      const bd = baiDocKhung(b, d, id);
      return [bd && el("details", null, el("summary", null, "📖 Xem lại bài đọc"), bd), boCau(d.hieuBai, { khoa: id + ":hieuBai", xongHet: xong })].filter(Boolean);
    },
    thucHanh(b, d, id, xong) {
      const t = d.thucHanh;
      return [
        t.chinhTa && chinhTa(b, d, id, xong),
        boCau(t.cau, { khoa: id + ":thucHanh", xongHet: xong })
      ];
    },
    luyenTap(b, d, id, xong) { return [boCau(d.luyenTap, { khoa: id + ":luyenTap", xongHet: xong })]; },
    baiTap(b, d, id, xong) {
      return [...(d.videoNangCao || []).map(([ten, src]) => el("div", { class: "khung" }, el("h3", null, ten), el("video", { class: "phim", controls: true, playsinline: true, preload: "metadata", src, poster: src.replace(".mp4", ".jpg") }))), ...d.baiTap.map((t, n) => el("div", { class: "khung" }, el("h3", null, `${t.icon} ${t.ten}`), el("p", null, el("b", null, t.yeuCau)),
        el("ul", null, t.goiY.map((g) => el("li", null, g))),
        t.canh ? canhTimSo(t, xong) : t.cham ? baiViet(t, n, id, xong) : t.cau ? boCau(t.cau, { khoa: `${id}:baiTap${n}`, xongHet: xong }) : [t.ve && t.ve(el, xong, keu), /nói|kể|đọc|giới thiệu|đóng vai|hỏi|trao đổi|chia sẻ|hát/i.test(t.ten + " " + t.yeuCau) && window.MIC.khung(el, keu), danhDau(t.kiem, xong)]))];
    },
    troChoi(b, d, id, xong) { const g = d.troChoi.khung; return [g && el("div", { class: "khung" }, el("h3", null, g.ten), el("p", null, el("a", { class: "choi-to", href: g.src, target: "_blank", rel: "noopener" }, "⛶ Mở to màn hình để chơi")), el("iframe", { class: "game-khung", src: g.src, title: g.ten, loading: "lazy" })), latThe(d.troChoi.latThe, xong), thaDieu(d.troChoi.thaDieu, xong, id), d.troChoi.banBong && window.SIM.banBong(el, keu, xong)].filter(Boolean); },
    thuThach(b, d, id, xong) { return [window.SIM.thuThach(d.thuThach, { el, boCau, id, doc, ghi, keu, xong })]; },
    kiemTra(b, d, id, xong) {
      const cho = el("div");
      const cu = doc(id + ":kiemTra");
      const soCau = layCau(d.kiemTra).length;
      cho.append(el("div", { class: "khung" },
        el("p", null, `Bài kiểm tra có ${soCau} câu, chấm theo thang 10. Làm xong mới xem đáp án. Điểm được ghi là lần làm đầu tiên.`),
        cu != null && el("p", null, el("b", null, `Điểm lần đầu của em: ${cu}/10`)),
        nut("Bắt đầu làm bài", () => cho.replaceChildren(boCau(d.kiemTra, { an: true, khoa: id + ":kiemTra", xongHet: xong })), "chinh")));
      return [cho];
    }
  };
  function danhDau(ds, xong) {
    return el("div", null, el("p", null, el("b", null, "Em tự kiểm tra:")),
      ds.map((t) => el("label", { class: "tick" }, el("input", { type: "checkbox", onchange: () => xong && xong() }), t)));
  }

  function latThe({ ten, cap }, xong) {
    const khung = el("div", { class: "khung" });
    function choi() {
      const the = tron(tron(cap).slice(0, 6).flatMap(([h, t], i) => [{ i, chu: h, hinh: [...h].length <= 2 }, { i, chu: t }]));
      let mo = [], con = 6, luot = 0, khoa = false;
      const bao = el("p", { class: "phan-hoi ok", "aria-live": "polite" });
      const luoi = el("div", { class: "bai-lat" });
      the.forEach((c) => {
        const x = el("button", { type: "button", "data-cap": c.i, "aria-label": "Thẻ úp" }, "?");
        x.onclick = () => {
          if (khoa || x.classList.contains("mo")) return;
          x.className = "mo"; x.replaceChildren(el("span", { class: c.hinh ? "hinh" : null }, chu(c.chu))); x.removeAttribute("aria-label");
          mo.push({ x, c });
          if (mo.length < 2) return;
          luot++;
          const [m, n] = mo; mo = [];
          if (m.c.i === n.c.i) {
            m.x.classList.add("dung"); n.x.classList.add("dung"); keu(true);
            if (--con === 0) { bao.textContent = `🎉 Em tìm đủ 6 cặp sau ${luot} lượt!`; xong(); }
          } else {
            khoa = true;
            setTimeout(() => { [m.x, n.x].forEach((y) => { y.className = ""; y.textContent = "?"; y.setAttribute("aria-label", "Thẻ úp"); }); khoa = false; }, 900);
          }
        };
        luoi.append(x);
      });
      khung.replaceChildren(el("h3", null, "🃏 Trò chơi 1: " + ten), luoi, bao, nut("Chơi lại", choi));
    }
    choi();
    return khung;
  }

  function thaDieu({ ten, chon, cau: ds, duoi = "" }, xong, id) {
    const khung = el("div", { class: "khung" });
    function choi() {
      const cau = tron(ds);
      let i = 0, diem = 0;
      const roi = []; // đúng/sai từng câu, hiện ở hàng ô số bên dưới
      const oSo = () => el("div", { class: "thanh-cau mot-hang", "aria-label": `Câu ${i + 1} trong ${cau.length} câu` }, cau.map((_, n) => el("span", { class: (roi[n] || "") + (n === i ? " dang" : "") }, String(n + 1))));
      const dieu = el("div", { class: "dieu", "aria-hidden": "true" }, "🪁");
      const san = el("div");
      function hien() {
        if (i === cau.length) {
          san.replaceChildren(el("div", { class: "diem-to" }, `${diem}/${cau.length}`), nut("Chơi lại", choi, "chinh"));
          const d10 = Math.round((diem / cau.length) * 100) / 10, khoa = `${id}:thaDieu`;
          ghi("tot:" + khoa, Math.max(d10, doc("tot:" + khoa) || 0));
          ghi("nhatKy", [...(doc("nhatKy") || []), { luc: Date.now(), khoa, diem: d10 }].slice(-500));
          if (d10 < 8) san.append(el("p", null, "Con cần đúng 7 câu trở lên mới được đi tiếp. Bấm “Chơi lại” nhé."));
          xong(); return;
        }
        const [tu, dung] = cau[i];
        const bao = el("p", { class: "phan-hoi", "aria-live": "polite" });
        const hang = el("div", { class: "lua-chon" }, chon.map((nhan) => nut(nhan, (e) => {
          hang.querySelectorAll("button").forEach((b) => (b.disabled = true));
          const ok = nhan === dung;
          e.currentTarget.classList.add(ok ? "dung" : "sai");
          keu(ok);
          roi[i] = ok ? "xong" : "sai";
          san.querySelector(".thanh-cau").replaceWith(oSo());
          if (ok) { diem++; dieu.style.bottom = 30 + diem * (140 / cau.length) + "px"; dieu.style.left = 46 + (diem % 2 ? 6 : -6) + "%"; }
          bao.className = "phan-hoi " + (ok ? "ok" : "no");
          bao.replaceChildren(...[chu(tu.includes("…") ? tu.replace("…", dung) : `${tu}${duoi ? duoi.replace("…", dung) : " → " + dung}`)].flat());
          setTimeout(() => { i++; hien(); }, ok ? 1100 : 2200);
        })));
        san.replaceChildren(el("p", { class: "cau-hoi" }, chu(`${tu}${duoi}`)), hang, bao, oSo());
      }
      khung.replaceChildren(el("h3", null, "🪁 Trò chơi 2: " + ten), el("div", { class: "troi" }, dieu), san);
      hien();
    }
    choi();
    return khung;
  }

  // ---------- trang ----------
  const linkSach = (b) => `https://taphuan.nxbgd.vn/tap-huan/doc-sach/${b.sach}#page=${b.trang + 1}`;
  const duongMon = (m) => `#/mon/${m.lop}/${m.ma}`;
  function timBai(id) {
    for (const m of window.MON) for (let t = 0; t < m.tap.length; t++) for (const cd of m.tap[t].chuDe) {
      const b = cd.bai.find((x) => x.id === id);
      if (b) return { ...b, mon: m.ten, m, soTap: t + 1, tap: t + 1, tenTap: m.tap[t].ten, chuDe: cd.ten };
    }
  }
  const tenSo = (b) => b.nhan || (isNaN(b.so) ? "Ôn tập" : "Bài " + b.so); // "Bài 3", "Tuần 3", "Chủ đề 3"
  const baiCua = (m) => m.tap.flatMap((t) => t.chuDe.flatMap((c) => c.bai));

  // mỗi môn một bạn cú, theo thứ tự trong window.MON (ảnh img/cu-mon-1…6.jpg)
  const CU_MON = [["cu-mon-4", "#1f8fe0"], ["cu-mon-2", "#e0432f"], ["cu-mon-6", "#1f9a58"], ["cu-mon-5", "#7a3fd0"], ["cu-mon-3", "#e8820c"], ["cu-mon-1", "#d63b7c"], ["cu-am-nhac", "#2a6fb0"], ["cu-mi-thuat", "#d9480f"], ["cu-trai-nghiem", "#5f7f00"], ["cu-the-chat", "#0b7f96"]];
  // ⭐ = số phần bài đã làm xong; một môn cứ 3 phần được 1 ngôi sao, nhiều nhất 3
  const phanXong = (m) => baiCua(m).reduce((n, b) => n + PHAN.filter((p) => doc(`${b.id}:xong:${p[0]}`)).length, 0);
  function trangChu() {
    const cuoi = doc("baiCuoi"), id = window.BAI_HOC[cuoi] ? cuoi : CH.baiDau, b = timBai(id);
    const xong = window.MON.map(phanXong), tong = xong.reduce((a, x) => a + x, 0);
    const cup = window.DE_THI.filter((d) => doc("de:" + d.id) >= 9).length;
    const huy = (chu, ...con) => el("div", { class: "huy" }, chu, ...con);
    app.replaceChildren(el("div", { class: "vq" },
      el("div", { class: "vq-dau" }, el("h1", null, CH.vuongQuoc), el("strong", { class: "lop" }, CH.lop),
        huy(`🔥 ${window.LINHVAT.chuoi().n} ngày`), huy(`⭐ ${tong} sao`),
        el("div", { class: "huy ruong", title: "Đủ 10 sao mở được một rương" }, `🎁 ${Math.floor(tong / 10)}`, el("u", null, el("s", { style: `width:${(tong % 10) * 10}%` })))),
      el("div", { class: "vq-chu" }, el("p", { class: "noi-cu" }, window.LINHVAT.loiChao()),
        el("a", { class: "choi", href: "#/bai/" + id }, window.BAI_HOC[cuoi] ? "▶ HỌC TIẾP" : "▶ VÀO HỌC", el("small", null, `${b.mon} · ${b.ten}`))),
      el("div", { class: "vq-mon" }, window.MON.map((m, i) => {
        const [anh, mau] = CU_MON[i % CU_MON.length], sao = Math.min(3, Math.floor(xong[i] / 3));
        return el("a", { class: "o-cu", href: duongMon(m), style: "--m:" + mau },
          el("span", { class: "anh", style: `background-image:url(img/${anh}.jpg)` }, el("img", { src: `img/${anh}.jpg`, alt: "" })), el("b", null, m.ten),
          el("span", { class: "sao", "aria-label": `${sao} trên 3 sao` }, "★".repeat(sao), el("em", null, "★".repeat(3 - sao))));
      }), window.TIENG_ANH && el("a", { class: "o-cu", href: "#/tieng-anh", style: "--m:#0f8f8a" },
        el("span", { class: "anh", style: "background-image:url(img/cu-tieng-anh.jpg)" }, el("img", { src: "img/cu-tieng-anh.jpg", alt: "" })), el("b", null, CH.tiengAnh),
        el("span", { class: "sao", "aria-label": `${saoTiengAnh()} trên 3 sao` }, "★".repeat(saoTiengAnh()), el("em", null, "★".repeat(3 - saoTiengAnh()))))),
      el("a", { class: "dau-truong happy", href: "happy-racing/index.html" }, "🏁 Happy Racing"),
      el("a", { class: "dau-truong", href: "#/de" }, "🏆 Đấu trường luyện đề · ", cup ? `con có ${cup} cúp vàng · đạt ` : "đạt ", el("span", { "aria-label": "9 điểm trở lên" }, "9", el("sup", null, "+")), " điểm nhận cúp vàng")));
  }

  // Sao English 3: bài tiếng Anh tự ghi các phần đã làm vào máy (lesson-done-g3-…); cứ 3 phần được 1 sao như môn khác
  function saoTiengAnh() {
    let n = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith("lesson-done-g3-")) try { n += JSON.parse(localStorage.getItem(k)).length; } catch (e) {}
    }
    return Math.min(3, Math.floor(n / 3));
  }

  // ---------- ổ khoá bài (khoa.js) ----------
  // 25/12: mở sẵn học kì 1 và đề kì 1 trên mọi máy. Môn chỉ có một sách "Cả năm" thì học kì 1 = các bài đầu, tới số ghi ở HET_KY1.
  const HET_KY1 = { tnxh: 17, "tin-hoc": 9, "cong-nghe": 6, "dao-duc": 6, "mi-thuat": 5, "trai-nghiem": 18, "the-chat": 8 };
  const MO_SAN = new Set([
    ...window.MON.flatMap((m) => m.tap[0].chuDe.flatMap((c) => c.bai).filter((b) => m.tap.length > 1 || b.so <= (HET_KY1[m.ma] || 0)).map((b) => b.id)),
    ...window.DE_THI.filter((d) => ["gk1", "ck1"].includes(d.ky || "ck1")).map((d) => "de:" + d.id)
  ]);
  const KHOA = window.taoKhoa({ el, nut, doc, ghi, veLai: () => dinhTuyen(), moSan: (k) => MO_SAN.has(k) || k.startsWith("ta:hk1/") });
  window.KHOA = KHOA;
  const nhomKhoa = () => [
    ...window.MON.flatMap((m) => m.tap.map((t, i) => ({ ten: `${m.icon} ${m.ten}${m.tap.length > 1 ? " · " + t.ten : ""}`, muc: t.chuDe.flatMap((c) => c.bai).filter((b) => window.BAI_HOC[b.id]).map((b) => [b.id, `${b.nhan || "Bài " + b.so}: ${b.ten}`]) }))),
    ...[...new Set(window.DE_THI.map((d) => d.mon))].map((mon) => ({ ten: `🏆 Đề ${mon}`, muc: window.DE_THI.filter((d) => d.mon === mon).map((d) => ["de:" + d.id, d.ten]) })),
    ...(window.TIENG_ANH || []).map((g) => ({ ten: `🔤 ${CH.tiengAnh} · ${g.ten}`, muc: g.bai.map((b) => [maTA(b), b.ten]) }))
  ].filter((g) => g.muc.length);
  const maTA = (b) => "ta:" + b.url.replace(/^.*?(hk\d\/)/, "$1");

  // ---------- trang trong của từng môn ----------
  // hình nhỏ của từng bài, theo đúng thứ tự bài; ô nào là chữ số, dấu tính thì hiện chữ to màu trắng
  const HINH = Object.fromEntries(Object.entries({
    "toan-": "123|+ −|❓|×2 ×5|×3|×4|📏|🎯|×6|×7|×8|×9|🔍|🍕|🎯|📍|⭕|📐|🔺|🎨|🧊|🎯|12×3|🚀|🍬|48:4|🪜|✌️|🎯|🐜|🍎|🥛|🌡️|⚖️|🎯|123×2|246:2|🧮|🐘|🎯|× :|🧮|📏|🏁|1000|< >|XII|🔟|🎯|🖼️|🟩|⬛|🎯|➕|➖|✖️|➗|🎯|💯|< >|🔟|🎯|➕|➖|🎯|⏰|📅|💵|🎯|✖️|➗|🎯|📊|🎲|📋|🔢|+ −|× :|📏|📊|🏁",
    "1-": "👋|🏡|🌳|🌊|🏊|🍳|☀️|🏖️|🎒|🛤️|💡|📝|🖐️|🔤|📚|🧣|🚪|🎁|🍼|💞|🌤️|👴|👧|🧸|⛰️|🌅|🧥|🚸|🏠|🗼|🪆|🖌️",
    "2-": "☁️|🌧️|🐸|🏷️|🎉|🌺|🌴|🐘|🤸|🍅|🪟|🙌|🐱|🧑‍🏫|🌞|📞|🇻🇳|🏔️|🏞️|🗣️|🛖|🗿|⚔️|🌉|🔥|🤖|💌|🌱|🩺|🌍",
    "tnxh-": "🎂|🧯|🧹|🏠|🤝|🏫|🚮|🎒|🌾|🏭|🏯|🏘️|🍃|🌱|🐟|🧺|🌳|🍽️|🥗|❤️|🏃|🧠|😴|🚭|💪|🧭|🌏|🗻|🌙|🌌",
    "tin-": "💬|⚙️|🖥️|💻|⌨️|🌐|🗃️|🌲|📁|🔐|📽️|🦋|🖱️|📋|🔀|🤖",
    "cn-": "🌿|💡|🌀|📻|📺|⚠️|✂️|📐|🚦|🚗",
    "dd-": "🇻🇳|⭐|🏘️|🔎|🤞|✅|🪞|🕊️|🚶|🚌",
    "an-": "🥁|🇻🇳|🏫|🌄|⭐|🎻|🌈|🐦|🐬|🏆",
    "mt-": "🎨|👘|🌈|🧊|🧵|💐|🏞️|👵|🏠|🚦",
    "hdtn-": "🪞|⚽|🌟|📖|⏰|📒|👕|🛒|🏫|💞|🧣|👩‍🏫|🗄️|🖍️|🪺|🧹|🧶|💌|💼|💡|🍳|🥬|🍚|🍜|🏮|🧥|🦽|🏞️|📣|🏭|🌳|👩‍⚕️|👷|🦺|🏆",
    "tc-": "🚩|↔️|⭕|🥁|🙆|🦵|🤸|🚧|〽️|⛰️|🏐|🤾|🏀|⛹️|🤲|🗑️|🫧|👐|🦶|🏊"
  }).flatMap(([tien, ds]) => ds.split("|").map((h, i) => [tien + (i + 1), h])).concat([["1-on9", "🏅"], ["1-on18", "🏆"], ["tc-0", "🌤️"]]));
  // mỗi chủ đề một màu, lần lượt theo dải này
  const MAU = ["#1f74dd", "#e06900", "#12964a", "#7b3fd4", "#d62f74", "#0a848c", "#d23c2a"];
  const mauMon = (m) => CU_MON[window.MON.indexOf(m) % CU_MON.length] || CU_MON[0];

  // thẻ bài: ô hình màu, tên bài chữ to đậm, nhãn trạng thái. Bài khoá vẫn rõ chữ, chỉ khác ổ khoá và nút.
  function theBai({ href, so, phu, ten, hinh, nhan, khoa, soan, xong, ...them }) {
    return el(href ? "a" : "div", { class: "tb" + (khoa ? " khoa" : soan ? " soan" : " mo") + (xong ? " xong" : ""), href, ...them },
      el("span", { class: "tb-hinh" + (/^[\dX× :+−<>I]+$/.test(hinh) ? " chu" : ""), "aria-hidden": "true" }, el("i", null, hinh)),
      el("span", { class: "tb-so" }, so),
      el("strong", null, ten), phu ? el("small", null, phu) : "", el("span", { class: "tb-nhan" }, nhan));
  }
  // xong bài = làm xong phần Thử thách ở cuối bài
  const xongBai = (b) => doc(b.id + ":kiemTra") != null || !!doc(`${b.id}:xong:thuThach`);
  function theCua(b, icon) {
    const co = !!window.BAI_HOC[b.id], diem = doc(b.id + ":kiemTra"), k = co && KHOA.khoa(b.id), xong = xongBai(b);
    const dangHoc = PHAN.some((p) => doc(`${b.id}:xong:${p[0]}`));
    return theBai({ href: "#/bai/" + b.id, so: tenSo(b), ten: b.ten, hinh: HINH[b.id] || icon, khoa: k, soan: !co, xong: co && !k && xong,
      phu: [b.tuan && "Tuần " + b.tuan, b.trang && "Trang " + b.trang].filter(Boolean).join(" · "),
      nhan: k ? "🔒 Đang khoá" : diem != null ? `⭐ ${diem}/10` : xong ? "⭐ Đã xong" : dangHoc ? "▶ Học tiếp" : co ? "▶ Vào học" : "Đang soạn" });
  }
  const chuDe = (ten, icon, i, cac) => el("section", { class: "chu-de" + (cac.length < 3 ? " nho" : ""), style: "--c:" + MAU[i % MAU.length] },
    el("h2", null, el("span", { "aria-hidden": "true" }, icon), ten), el("div", { class: "luoi-bai" }, cac));
  function dauMon({ ve, ten, anh, mau, xong, tong, chu, tiep }) {
    return el("header", { class: "mon-dau", style: "--m:" + mau },
      el("img", { src: `img/${anh}.jpg`, alt: "" }),
      el("div", { class: "mon-ten" }, el("a", { class: "ve-nha", href: "#/" }, ve), el("h1", null, ten),
        el("div", { class: "tien-do" }, el("u", null, el("s", { style: `width:${tong ? (xong / tong) * 100 : 0}%` })), el("b", null, chu)),
        tiep || ""));
  }

  // Tiếng Anh: mỗi bài là một trang riêng, mở ở thẻ mới để app vẫn còn đó
  const HINH_TA = [[/advanced/i, "🏅"], [/test/i, "📝"], [/listening/i, "🎧"], [/speaking/i, "🎤"], [/writing/i, "✏️"], [/lesson 1/i, "👋"], [/lesson 2/i, "💬"], [/lesson 3/i, "🔤"]];
  function trangTiengAnh() {
    const tat = window.TIENG_ANH.flatMap((g) => g.bai), mo = tat.filter((b) => !KHOA.khoa(maTA(b))).length;
    app.replaceChildren(dauMon({ ve: "← Subjects", ten: CH.tiengAnh, anh: "cu-tieng-anh", mau: "#0f8f8a", xong: mo, tong: tat.length, chu: `${mo} / ${tat.length} open` }),
      el("div", { class: "cac-chu-de" }, window.TIENG_ANH.map((g, i) => chuDe(g.ten, "🔤", i, g.bai.map((b) => {
        const k = KHOA.khoa(maTA(b)), [, so, ten] = b.ten.match(/^(Lesson \d+)\s*[–-]\s*(.+)$/) || [0, g.ten, b.ten];
        const chung = { so, ten, hinh: (HINH_TA.find(([r]) => r.test(b.ten)) || [0, "⭐"])[1], khoa: k, nhan: k ? "🔒 Locked" : "▶ Start" };
        return theBai(k ? { ...chung, href: "#/tieng-anh", onclick: (e) => { e.preventDefault(); KHOA.trangKhoa(app, maTA(b), `${g.ten}: ${b.ten}`, "#/", trangTiengAnh); window.scrollTo(0, 0); } } : { ...chung, href: b.url, target: "_blank" });
      })))));
  }

  function trangMon(m, chonTap) {
    const tat = baiCua(m), [anh, mau] = mauMon(m);
    const duoc = tat.filter((b) => window.BAI_HOC[b.id] && !KHOA.khoa(b.id)), cuoi = doc("baiCuoi");
    const tiep = duoc.find((b) => b.id === cuoi && !xongBai(b)) || duoc.find((b) => !xongBai(b)); // bài đang học dở, không có thì bài mở đầu tiên chưa xong
    const t = chonTap != null ? chonTap : Math.max(0, m.tap.findIndex((x) => tiep && x.chuDe.some((c) => c.bai.includes(tiep))));
    const xong = tat.filter(xongBai).length;
    app.replaceChildren(...[
      dauMon({ ve: "← Các môn", ten: `${m.ten} ${m.lop}`, anh, mau, xong, tong: tat.length, chu: `Đã xong ${xong} / ${tat.length} bài`,
        tiep: tiep && el("a", { class: "hoc-tiep", href: "#/bai/" + tiep.id }, tiep.id === cuoi || PHAN.some((p) => doc(`${tiep.id}:xong:${p[0]}`)) ? "▶ Học tiếp" : "▶ Vào học", el("small", null, `${isNaN(tiep.so) ? "" : tenSo(tiep) + ": "}${tiep.ten}`)) }),
      m.tap.length > 1 && el("div", { class: "chon-tap", style: "--m:" + mau }, m.tap.map((x, i) => el("button", { type: "button", class: i === t ? "on" : "", "aria-pressed": String(i === t), onclick: () => trangMon(m, i) }, `${i ? "📗" : "📘"} ${x.ten}`))),
      el("div", { class: "cac-chu-de" }, m.tap[t].chuDe.map((cd, i) => chuDe(cd.ten, cd.icon, i, [...cd.bai.map((b) => theCua(b, cd.icon)),
        cd.onTap && theBai({ so: "Ôn tập", ten: cd.onTap.ten, phu: `Tuần ${cd.onTap.tuan} · Trang ${cd.onTap.trang}`, hinh: "🏅", soan: true, nhan: "Đang soạn" })].filter(Boolean))))
    ].filter(Boolean));
  }

  function trangBai(id, phan) {
    const b = timBai(id);
    if (!b) return trangChu();
    const d = window.BAI_HOC[id];
    const dau = [el("div", { class: "bia" }, el("img", { src: "img/cu-dau.jpg", alt: "" }), el("div", null,
      el("small", null, `${b.mon} · ${b.chuDe}${b.tuan ? " · Tuần " + b.tuan : ""}`), el("h1", null, `${b.nhan || "Bài " + b.so}: ${b.ten}`)),
      el("a", { class: "ve", href: duongMon(b.m) }, `← ${b.mon}`))];
    if (!d) {
      app.replaceChildren(...dau, el("div", { class: "khung" },
        el("p", { class: "goi-sach" }, "Bài này đang được soạn. Con có thể đọc trước trong sách."),
        (b.them || []).map((x) => el("p", null, x)),
        el("p", null, b.sach ? el("a", { href: linkSach(b), target: "_blank", rel: "noopener" }, `Mở sách trang ${b.trang} ↗`) : `Sách giáo khoa trang ${b.trang}`)));
      return;
    }
    if (KHOA.khoa(id)) return KHOA.trangKhoa(app, id, `${b.nhan || "Bài " + b.so}: ${b.ten}`, duongMon(b.m));
    if (d && d.cho && window.MAY) return window.MAY.taiBai(id, app, () => trangBai(id, phan)); // bản có máy chủ: tải riêng từng bài
    ghi("baiCuoi", id);
    const cac = PHAN.filter((p) => d[p[0]]);
    let n = Math.max(0, cac.findIndex((p) => p[0] === phan));
    const thanh = el("nav", { class: "buoc", "aria-label": "Các phần của bài", style: `--so:${cac.length}` });
    const than = el("div");
    const chan = el("div", { class: "dieu-huong" });
    // Qua chặng phải đạt 80% (bố mẹ có thể mở khoá ở trang bo-me.html)
    const datChang = ([k]) => {
      if (k === "hieuBai" || k === "luyenTap" || (k === "thucHanh" && d.thucHanh.cau)) return (doc(`tot:${id}:${k}`) || 0) >= 8;
      if (k === "troChoi" && d.troChoi.thaDieu) return (doc(`tot:${id}:thaDieu`) || 0) >= 8;
      return true;
    };
    const khoaToi = () => { if (doc("moKhoa")) return cac.length; const j = cac.findIndex((p) => !datChang(p)); return j < 0 ? cac.length : j; };
    if (n > khoaToi()) n = khoaToi();
    function veThanh() {
      const gioiHan = khoaToi();
      thanh.replaceChildren(...cac.map(([k, icon, ten], j) => el("button", { type: "button", class: (j === n ? "on " : "") + (doc(`${id}:xong:${k}`) && datChang(cac[j]) ? "xong" : ""), "aria-current": j === n ? "step" : null, disabled: j > gioiHan, onclick: () => mo(j) }, el("span", null, j > gioiHan ? "🔒" : icon), `${j + 1}. ${ten}`)));
      const sau = cac[n + 1];
      chan.replaceChildren(n ? nut("← " + cac[n - 1][2], () => mo(n - 1)) : el("span"),
        !sau ? el("span") : n + 1 <= gioiHan ? nut(sau[2] + " →", () => mo(n + 1), "chinh") : el("p", { class: "can-dat" }, "🔒 Đạt từ 8/10 ở chặng này để mở chặng sau"));
    }
    function mo(i) {
      n = i;
      const khoa = cac[i][0];
      const xong = () => { ghi(`${id}:xong:${khoa}`, true); veThanh(); };
      than.replaceChildren(el("h2", null, `${cac[i][1]} ${cac[i][2]}`), ...VE[khoa](b, d, id, xong).filter(Boolean));
      veThanh();
      history.replaceState(null, "", `#/bai/${id}/${khoa}`);
      window.scrollTo(0, 0);
    }
    app.replaceChildren(...dau, thanh, than, chan);
    mo(n);
  }

  function dinhTuyen() {
    document.body.classList.toggle("nha", !/^#\/./.test(location.hash));
    const [, loai, a, c] = location.hash.split("/");
    window.scrollTo(0, 0);
    const m = loai === "mon" && window.MON.find((x) => String(x.lop) === a && x.ma === c);
    window.LUYENDE.dung();
    if (loai === "tieng-anh" && window.TIENG_ANH) trangTiengAnh();
    else if (loai === "dua") location.replace("happy-racing/index.html"); // đường dẫn trò cũ
    else if (loai === "quan-tri") KHOA.trangQuanTri(app, nhomKhoa());
    else if (loai === "de") {
      const d = window.DE_THI.find((x) => x.id === a);
      if (d && KHOA.khoa("de:" + a)) KHOA.trangKhoa(app, "de:" + a, `${d.mon}: ${d.ten}`, "#/de"); else if (d && d.cho && window.MAY) window.MAY.taiDe(a, app, () => window.LUYENDE.ve(app, a)); else window.LUYENDE.ve(app, a);
    }
    else if (loai === "bai") trangBai(a, c);
    else if (m) trangMon(m);
    else trangChu();
  }
  window.addEventListener("hashchange", dinhTuyen);
  dinhTuyen();
})();

// Cửa sổ app để mở nhiều ngày vẫn nhớ bản cũ: mỗi khi quay lại trang chủ thì hỏi web xem có bản mới không, có thì tải lại.
(function tuCapNhat() {
  const the = document.querySelector('script[src*="app.js?v="]'), ban = the && the.getAttribute("src").split("v=")[1];
  if (!ban) return; // bản trên máy không đánh số
  let luc = 0;
  async function xem() {
    if (document.hidden || !/^(#\/?)?$/.test(location.hash) || Date.now() - luc < 60000) return;
    luc = Date.now();
    try {
      const m = (await (await fetch("index.html?moi=" + luc, { cache: "no-store" })).text()).match(/app\.js\?v=([^"]+)/);
      if (!m || m[1] === ban || sessionStorage.getItem("tv3:daTaiLai") === m[1]) return;
      sessionStorage.setItem("tv3:daTaiLai", m[1]); // chỉ tự tải lại một lần cho mỗi bản
      await fetch(location.pathname, { cache: "reload" }); location.reload();
    } catch (e) { /* mất mạng thì thôi */ }
  }
  document.addEventListener("visibilitychange", xem); window.addEventListener("focus", xem); window.addEventListener("hashchange", xem); xem();
})();
