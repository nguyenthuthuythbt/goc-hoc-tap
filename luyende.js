// Luyện đề: cả đề trên một trang, có đếm giờ, nộp bài mới chấm. Câu viết tự do do bố mẹ / cô chấm theo gợi ý.
(function (g) {
  function el(tag, attrs, ...con) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...con.flat(Infinity).filter((c) => c != null && c !== false));
    return e;
  }
  const chu = (s) => g.SIM.chu(s);
  const tranh = (h) => { if (!h) return null; const e = el("div", { class: "tranh" }); e.innerHTML = h; return e; };
  const doc = (k) => { try { return JSON.parse(localStorage.getItem(((window.CAU_HINH || {}).tienTo || "tv3:") + k)); } catch { return null; } };
  const ghi = (k, v) => { try { localStorage.setItem(((window.CAU_HINH || {}).tienTo || "tv3:") + k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
  const gon = (s) => s.normalize("NFC").toLowerCase().replace(/[().,!?]/g, " ").replace(/\s+/g, " ").trim();
  const lam = (x) => Math.round(x * 100) / 100;
  const tron = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const chonO = (ds, nhan) => el("select", { "aria-label": nhan }, el("option", { value: "" }, "…"), ds.map((t) => el("option", { value: t }, t)));

  // Mỗi loại câu trả về { than, cham() -> 0..1, dapAn, daLam() }
  const LOAI = {
    chon(c, ten) {
      const hop = el("div", { class: "lua-chon" + (c.o.some((x) => x.length > 25) ? " cot" : "") }, c.o.map((t, i) =>
        el("label", { class: "o-chon" }, el("input", { type: "radio", name: ten, value: i }), " ", el("span", null, chu(t)))));
      const lay = () => hop.querySelector("input:checked");
      return { than: hop, daLam: () => !!lay(), cham: () => (lay() && +lay().value === c.a ? 1 : 0), dapAn: c.o[c.a] };
    },
    go(c) {
      const o = el("input", { type: "text", autocomplete: "off", spellcheck: "false", "aria-label": "Câu trả lời", placeholder: c.mau || "Gõ câu trả lời" });
      return { than: el("div", { class: "hang" }, o, c.donVi && el("b", null, c.donVi)), daLam: () => !!o.value.trim(),
        cham: () => (c.a.some((x) => gon(x) === gon(c.donVi ? o.value.replace(new RegExp("\\s*" + c.donVi + "\\s*$", "i"), "") : o.value)) ? 1 : 0), dapAn: c.a[0] + (c.donVi ? " " + c.donVi : "") };
    },
    // muc: [[chữ, số thứ tự đáp án trong chon]]
    nhom(c) {
      const o = c.muc.map(([t]) => chonO(c.chonTu, t));
      return { than: el("div", null, c.muc.map(([t], i) => el("div", { class: "muc-nhom" }, el("b", null, chu(t)), o[i]))), daLam: () => o.every((x) => x.value),
        cham: () => c.muc.filter((m, i) => o[i].value === c.chonTu[m[1]]).length / c.muc.length,
        dapAn: c.muc.map(([t, n]) => `${t} → ${c.chonTu[n]}`).join("; ") };
    },
    noi(c) {
      const phai = tron(c.cap.map((x) => x[1]));
      const o = c.cap.map(([t]) => chonO(phai, t));
      return { than: el("div", null, c.cap.map(([t], i) => el("div", { class: "muc-nhom" }, el("b", null, t), o[i]))), daLam: () => o.every((x) => x.value),
        cham: () => c.cap.filter((x, i) => o[i].value === x[1]).length / c.cap.length, dapAn: c.cap.map((x) => x.join(" – ")).join("; ") };
    },
    gach(c) {
      const nut = c.tu.map((t) => el("button", { type: "button", class: "tu-gach", "aria-pressed": "false", onclick: (e) => {
        const b = e.currentTarget; b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      } }, t));
      const chon = () => nut.filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.textContent);
      return { than: el("div", null, el("p", { class: "goi-y-nho" }, c.nhac || "Bấm vào từ để gạch chân."), el("div", { class: "cau-gach" }, nut)), daLam: () => chon().length > 0,
        cham: () => { const s = chon(), trung = s.filter((t) => c.dung.includes(t)).length; return Math.max(0, trung - (s.length - trung)) / c.dung.length; },
        dapAn: c.dung.join(", ") };
    },
    // doan: chuỗi có {…} là ô điền dấu, ví dụ "Cụ ơi {!,} Mấy giờ ạ {?}" – mỗi kí tự trong ngoặc là một đáp án được chấp nhận
    dau(c) {
      const o = [], dung = [];
      const than = el("div", { class: "doan-dau" }, c.doan.map((dong) => el("p", null, dong.split(/\{([^}]*)\}/).map((m, i) => {
        if (!(i % 2)) return m;
        const s = chonO([".", ",", "?", "!", ":"], "Dấu câu");
        o.push(s); dung.push(m); return s;
      }))));
      return { than, daLam: () => o.every((x) => x.value), cham: () => { const m = c.doan.flatMap((t) => t.split(/\{([^}]*)\}/).filter((_, i) => i % 2)); return o.filter((x, i) => x.value && m[i].includes(x.value)).length / o.length; },
        dapAn: dung.map((m, i) => `ô ${i + 1}: ${[...m].join(" hoặc ")}`).join("; ") };
    },
    mo() {
      const o = el("textarea", { rows: 3, "aria-label": "Bài làm của em" });
      return { than: o, daLam: () => !!o.value.trim(), cham: null };
    }
  };

  let dongHo;
  function dungGio() { clearInterval(dongHo); }

  // Năm cửa của Đấu trường. Đề không ghi "ky" là đề cuối kì I.
  const CUA = (g.CAU_HINH || {}).cua || [["gk1", "Giữa kì 1", "🌱", "#2f9e6e", "Các số đến 1 000, bảng nhân chia; bài đọc về mái trường"],
    ["ck1", "Cuối kì 1", "🍂", "#d9772b", "Ôn cả học kì 1"],
    ["gk2", "Giữa kì 2", "🌸", "#c2478a", "Các số đến 10 000, chu vi, diện tích; bài đọc về thiên nhiên"],
    ["ck2", "Cuối kì 2", "☀️", "#2f6fc4", "Các số đến 100 000; bài đọc về đất nước, Trái Đất"],
    ["nc", "Thử thách nâng cao", "🚀", "#6b4fc0", "Câu khó, cần suy nghĩ kĩ. Sai cũng không sao, xem lời giải rồi thử lại"]];
  const kyCua = (d) => d.ky || "ck1";

  function cacCua(app, des) {
    app.replaceChildren(el("p", null, el("a", { href: "#/" }, "← Trang chủ")), el("h1", null, "🏆 Đấu trường luyện đề"),
      el("p", { class: "goi-sach" }, "Chọn một cửa để vào đường đua."),
      el("div", { class: "cac-cua" }, CUA.map(([ma, ten, hinh, mau, ta]) => {
        const ds = des.filter((d) => kyCua(d) === ma), diem = ds.map((d) => doc("de:" + d.id)).filter((x) => x != null), cup = diem.filter((x) => x >= 9).length;
        return el("a", { class: "cua", href: "#/de/cua-" + ma, style: "--m:" + mau }, el("span", { class: "cua-hinh", "aria-hidden": "true" }, hinh), el("strong", null, ten), el("small", null, ta),
          el("span", { class: "cua-diem" }, `Đã làm ${diem.length} trong ${ds.length} đề${cup ? ` · 🏆 ${cup}` : ""}`));
      })));
  }

  function danhSach(app, des, cua) {
    app.replaceChildren(el("p", null, el("a", { href: "#/de" }, "← Chọn cửa khác")), el("h1", null, `${cua[2]} ${cua[1]}`),
      el("p", { class: "goi-sach" }, "Mỗi đề là một đường đua 5 chặng, có đếm giờ. Con chọn xe, chọn cách chơi rồi xuất phát. Điểm được ghi là lần làm đầu cả đường đua."),
      ...[...new Set(des.filter((d) => kyCua(d) === cua[0]).map((d) => d.mon))].map((mon) => el("section", null, el("h2", null, mon),
        el("div", { class: "grid" }, des.filter((d) => d.mon === mon && kyCua(d) === cua[0]).map((d) => {
          const diem = doc("de:" + d.id);
          const k = window.KHOA.khoa("de:" + d.id);
          return el("a", { class: "the co" + (k ? " bi-khoa" : ""), href: "#/de/" + d.id }, el("small", null, `${d.phut} phút · ${d.phan.reduce((n, p) => n + p.cau.length, 0)} câu`), el("strong", null, d.ten),
            el("span", { class: "nhan" }, k ? "🔒 Đang khoá" : diem != null ? `${diem >= 9 ? "🏆" : "⭐"} ${diem}/10` : "🏁 Vào đường đua"));
        })))));
  }

  function lamDe(app, d) {
    const cau = [];
    let so = 0;
    const than = d.phan.map((p) => el("section", null, el("h2", null, p.ten), p.doc && el("article", { class: "khung bai-doc" }, el("h3", null, p.doc.ten), p.doc.doan.map((t) => el("p", null, t)), el("p", { class: "nguon" }, p.doc.nguon)),
      p.cau.map((c) => {
        const x = LOAI[c.k](c, "c" + ++so);
        const ph = el("div", { class: "phan-hoi", "aria-live": "polite" });
        const hop = el("div", { class: "khung cau-de" }, el("p", { class: "cau-hoi" }, el("span", { class: "so-cau" }, `Câu ${so}`), " ", chu(c.q), " ", el("small", null, `(${lam(c.d)} điểm)`)), tranh(c.hinh), x.than, ph);
        cau.push({ ...x, c, hop, ph, so });
        return hop;
      })));
    const tong = cau.reduce((n, x) => n + x.c.d, 0);
    let con = d.phut * 60, daNop = false;
    const gio = el("b", { class: "dong-ho" });
    const bao = el("span", { "aria-live": "polite" });
    const veGio = () => (gio.textContent = `⏰ ${Math.floor(con / 60)}:${String(con % 60).padStart(2, "0")}`);
    const ket = el("div", { "aria-live": "polite" });
    let hoi = false;
    const nutNop = el("button", { type: "button", class: "chinh", onclick: () => {
      const thieu = cau.filter((x) => !x.daLam()).length;
      if (thieu && !hoi) { hoi = true; bao.textContent = `Còn ${thieu} câu chưa làm. Bấm “Nộp bài” lần nữa nếu vẫn muốn nộp.`; return; }
      nop();
    } }, "Nộp bài");

    async function nop() {
      if (daNop) return;
      daNop = true; dungGio();
      if (d.kin && window.MAY) { // bản có máy chủ: nộp rồi mới nhận đáp án
        nutNop.disabled = true;
        if (!(await window.MAY.moDe(d, cau.map((x) => x.c)))) { daNop = false; nutNop.disabled = false; bao.textContent = "Chưa nộp được, con kiểm tra mạng rồi bấm lại nhé."; return; }
        cau.forEach((x) => (x.dapAn = LOAI[x.c.k](x.c, "dap" + x.so).dapAn));
      }
      if (cau.some((x) => x.daLam())) g.LINHVAT.ghiNgay(); nutNop.disabled = true; bao.textContent = "";
      let may = 0;
      const choCham = new Set(), tay = new Map();
      function tongKet() {
        const diem = lam(may + [...tay.values()].reduce((a, b) => a + b, 0)), thang10 = Math.round((diem / tong) * 100) / 10;
        if (choCham.size) {
          ket.replaceChildren(el("div", { class: "khung" }, el("p", null, `Máy đã chấm được ${lam(may)} điểm. Còn ${choCham.size} câu viết: bố mẹ / cô đọc gợi ý rồi bấm điểm ở từng câu.`)));
        } else {
          if (doc("de:" + d.id) == null) ghi("de:" + d.id, thang10);
          g.LINHVAT.am(thang10 >= 5); g.LINHVAT.noi(thang10 >= 8 ? "Xuất sắc! Cú tặng con một tràng vỗ cánh!" : thang10 >= 5 ? "Khá lắm! Xem lại câu sai nhé." : "Không sao, lần sau mình làm tốt hơn!", thang10 < 5);
          ket.replaceChildren(el("div", { class: "khung" }, el("div", { class: "diem-to" }, `${thang10}/10`), el("p", { class: "loi-ten" }, window.LINHVAT.goi(thang10 >= 9 ? "Con đạt cúp vàng rồi, giỏi lắm!" : thang10 >= 7 ? "Con làm tốt lắm. Xem lại câu sai rồi thử đề khác nhé!" : "Không sao cả. Con đọc lời giải rồi mình làm lại nhé!")),
            el("p", null, `Điểm lần làm đầu: ${doc("de:" + d.id)}/10.`), el("a", { href: "#/de/cua-" + kyCua(d) }, "← Chọn đề khác")));
        }
      }
      cau.forEach((x) => {
        x.hop.querySelectorAll("input,select,textarea,button").forEach((e) => (e.disabled = true));
        if (x.cham) {
          const t = x.cham();
          may += t * x.c.d;
          x.ph.className = "phan-hoi " + (t === 1 ? "ok" : "no");
          x.ph.replaceChildren(...[t === 1 ? "🌟 Đúng" : [t > 0 ? `Đúng một phần (${lam(t * x.c.d)} điểm). Đáp án: ` : "Chưa đúng. Đáp án: ", chu(x.dapAn)], x.c.gt ? [". ", chu(x.c.gt)] : ""].flat(3));
        } else {
          choCham.add(x.so);
          const nut = [["Đạt", 1], ["Được một nửa", 0.5], ["Chưa đạt", 0]].map(([t, he]) => el("button", { type: "button", onclick: (e) => {
            nut.forEach((b) => b.classList.remove("chon")); e.currentTarget.classList.add("chon");
            tay.set(x.so, he * x.c.d); choCham.delete(x.so); tongKet();
          } }, t));
          x.ph.className = "phan-hoi";
          x.ph.replaceChildren(el("p", { class: "goi-sach" }, "Gợi ý chấm: " + x.c.goiY), el("div", { class: "hang" }, nut));
        }
      });
      tongKet();
      ket.scrollIntoView({ block: "start" });
    }

    dungGio(); veGio();
    dongHo = setInterval(() => { con--; veGio(); if (con <= 0) { nop(); bao.textContent = "Hết giờ, máy đã thu bài."; } }, 1000);
    app.replaceChildren(el("p", null, el("a", { href: "#/de/cua-" + kyCua(d) }, "← Chọn đề khác")), el("h1", null, `${d.mon}: ${d.ten}`), ket,
      el("div", { class: "thanh-gio" }, gio), ...than, el("p", null, nutNop, " ", bao));
  }

  g.LUYENDE = { dung: dungGio, ve(app, id) {
    const cua = CUA.find((c) => "cua-" + c[0] === id), d = g.DE_THI.find((x) => x.id === id);
    // 2/1/2027: đề mở ở đường đua (dau-truong/, dựng bằng cong-cu/dung_dau_truong.py). Bản có máy chủ vẫn dùng trang đề cũ (lamDe).
    if (d && !g.MAY) { location.replace("dau-truong/index.html?de=" + encodeURIComponent(d.id)); return; }
    d ? lamDe(app, d) : cua ? danhSach(app, g.DE_THI, cua) : cacCua(app, g.DE_THI);
  } };
})(window);
