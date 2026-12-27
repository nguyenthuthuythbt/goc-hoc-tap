// "Cú Ohmin đua xe": lấy câu hỏi từ phần Thử thách 30 câu của các bài đang mở. Cảnh vẽ ở duaxe-canh.js.
// Đúng ngay: 10 điểm. Sai: hiện giải thích, cuối chặng hỏi lại; sửa đúng được 5 điểm.
(function (g) {
  const MUC = [0, 0, 1, 1, 2], TEN_MUC = ["Nắm chắc", "Nắm chắc", "Vận dụng", "Vận dụng", "Câu đố"];
  const MAY = [["de", "🐢 Dễ", 0.55], ["vua", "🐇 Vừa", 0.75], ["kho", "🚀 Khó", 0.9]];
  // Câu Tiếng Việt phải nhớ bài đọc mới trả lời được thì không đưa vào đường đua
  const CAN_BAI = /bài thơ|truyện|chuyện (này|trên)|bài đọc|với bài|tác giả|đọc theo|của:\s*$|khổ thơ|viết thêm|đặt tên khác|người đọc|bạn nhỏ|thỏ|hai mèo|một mèo|ếch|Huy-gô|Cô-li-a|cậu bé|đàn chim|Còng gió|tranh biển|Cuộc chiến|“rất chăm”|Sơn Tinh|bút thần|Lông Cúp|hai bàn chân|nghề\?$/i;
  let H, cho = { mon: null, nguon: "tat", kieu: "mot", may: "vua", dai: 5, ten: ["", "Bố mẹ"] };

  function cauCua(id) {
    const d = g.BAI_HOC[id]; if (!d || !d.thuThach) return [];
    return d.thuThach.flatMap((m, i) => (typeof m.cau === "function" ? m.cau() : m.cau || []).filter((c) => (c.k === "chon" || c.k === "go") && !c.bc && !c.kin && !(/^\d-/.test(id) && CAN_BAI.test(c.q))).map((c) => ({ c, muc: Math.min(2, i), id })));
  }
  const gop = (ids) => { const da = new Set(); return ids.flatMap(cauCua).filter(({ c }) => { const k = c.q + (c.hinh || ""); return da.has(k) ? false : da.add(k); }); };
  // các nguồn câu của một môn: cả môn, từng chủ đề, từng bài (chỉ bài đang mở)
  function nguon(m) {
    const mo = (b) => g.BAI_HOC[b.id] && g.BAI_HOC[b.id].thuThach && !H.KHOA.khoa(b.id), ds = [];
    const tat = m.tap.flatMap((t) => t.chuDe.flatMap((c) => c.bai)).filter(mo);
    if (tat.length) ds.push({ ma: "tat", ten: "🎲 Trộn tất cả bài đang mở", ids: tat.map((b) => b.id) });
    m.tap.forEach((t, i) => t.chuDe.forEach((c, j) => { const b = c.bai.filter(mo); if (b.length > 1) ds.push({ ma: `cd${i}-${j}`, nhom: "Theo chủ đề", ten: `${c.icon || "📚"} ${c.ten}`, ids: b.map((x) => x.id) }); }));
    tat.forEach((b) => ds.push({ ma: b.id, nhom: "Theo bài", ten: `${isNaN(b.so) ? "" : `Bài ${b.so}: `}${b.ten}`, ids: [b.id] }));
    ds.forEach((n) => { n.so = gop(n.ids).length; });
    return ds;
  }
  const canSo = () => cho.dai * 5 * (cho.kieu === "hai" ? 2 : 1);

  function ve(app, h) {
    H = h; H.batKeu(null); document.body.classList.add("dua");
    const mons = g.MON.filter((m) => m.tap.some((t) => t.chuDe.some((c) => c.bai.some((b) => g.BAI_HOC[b.id] && g.BAI_HOC[b.id].thuThach && !H.KHOA.khoa(b.id)))));
    if (!mons.length) { app.replaceChildren(H.el("div", { class: "khung" }, "Chưa có bài nào đang mở để đua. Con nhờ bố mẹ mở bài nhé.")); return; }
    if (!mons.some((m) => m.ma === cho.mon)) cho.mon = mons[0].ma;
    sanh(app, mons, {});
  }

  function sanh(app, mons, nho) {
    const { el, nut, doc } = H, m = mons.find((x) => x.ma === cho.mon), tat = nho[m.ma] || (nho[m.ma] = nguon(m));
    const lai = () => sanh(app, mons, nho), ds = tat.filter((n) => n.so >= canSo());
    if (!ds.some((n) => n.ma === cho.nguon)) cho.nguon = ds.length ? ds[0].ma : "";
    const chon = (cac, dang, dat, lop) => el("div", { class: "dx-chon " + (lop || "") }, cac.map(([k, t, p]) => el("button", { type: "button", "aria-pressed": String(k === dang), class: k === dang ? "on" : "", onclick: () => { dat(k); lai(); } }, t, p && el("small", null, p))));
    const o = el("select", { "aria-label": "Chọn bài để đua", onchange: () => { cho.nguon = o.value; kiLuc(); } });
    ["", "Theo chủ đề", "Theo bài"].forEach((nh) => { const c = ds.filter((n) => (n.nhom || "") === nh).map((n) => el("option", { value: n.ma, selected: n.ma === cho.nguon }, n.ten)); if (c.length) o.append(...(nh ? [el("optgroup", { label: nh }, c)] : c)); });
    const kl = el("p", { class: "dx-ki-luc" });
    const kiLuc = () => { const k = (doc("duaXe") || {})[`${cho.mon}:${cho.nguon}:${cho.dai}`]; kl.textContent = k != null ? `🏆 Kỉ lục của con ở đường này: ${k}/${cho.dai * 50} điểm` : "Con chưa đua đường này lần nào."; };
    kiLuc();
    const oTen = (i, nhan) => el("label", null, nhan, el("input", { type: "text", maxlength: 16, value: cho.ten[i] || (i ? "" : g.LINHVAT.ten() || "Con"), oninput: (e) => { cho.ten[i] = e.target.value; } }));
    const cv = el("canvas", { class: "dx-canh", role: "img", "aria-label": "Cú Ohmin lái xe đua" });
    app.replaceChildren(el("a", { class: "dx-ve", href: "#/" }, "← Trang chủ"),
      el("div", { class: "dx-sanh" },
        el("div", { class: "dx-bia" }, cv, el("h1", null, "Cú Ohmin đua xe"), el("div", { class: "dx-duong" }, g.CANH_DUA.CANH.map((c, i) => el("span", null, c.icon, el("small", null, `${i + 1}. ${c.ten}`))))),
        el("div", { class: "khung dx-bang" },
          el("h3", null, "Con đua môn gì?"), chon(mons.map((x) => [x.ma, `${x.icon} ${x.ten}`]), cho.mon, (k) => { cho.mon = k; cho.nguon = "tat"; }),
          el("h3", null, "Đường đua"), ds.length ? o : el("p", null, "Môn này chưa đủ câu cho cách chơi này. Con chọn đường ngắn hoặc môn khác nhé."),
          el("h3", null, "Con đua với ai?"), chon([["mot", "🦉 Một mình"], ["may", "🤖 Với máy"], ["hai", "👨‍👩‍👧 Hai người"]], cho.kieu, (k) => { cho.kieu = k; cho.dai = k === "hai" ? 3 : 5; }),
          cho.kieu === "may" && chon(MAY.map(([k, t]) => [k, t]), cho.may, (k) => { cho.may = k; }, "nho"),
          cho.kieu === "hai" && el("div", { class: "dx-ten" }, oTen(0, "Xe xanh"), oTen(1, "Xe hồng")),
          chon([[3, "15 câu", cho.kieu === "hai" ? " mỗi người" : ""], [5, "25 câu", cho.kieu === "hai" ? " mỗi người" : ""]], cho.dai, (k) => { cho.dai = k; }, "nho"),
          el("button", { type: "button", class: "chinh dx-di", disabled: !ds.length, onclick: () => dua(app, tat.find((n) => n.ma === cho.nguon), m) }, "🏁 Xuất phát"), cho.kieu !== "hai" && kl)));
    g.CANH_DUA(cv);
  }

  function dua(app, ng, mon) {
    const { el, nut, tron, veCau, doc, ghi } = H, n = cho.dai, hai = cho.kieu === "hai", may = cho.kieu === "may", cd = n * 50;
    const kho = tron(gop(ng.ids), true);
    // lấy đúng mức trước, thiếu thì lấy mức gần nhất
    const lay = (muc) => { let v = -1; for (const k of [muc, muc === 1 ? 0 : 1, muc === 2 ? 0 : 2]) { v = kho.findIndex((x) => x.muc === k); if (v >= 0) break; } return kho.splice(v, 1)[0]; };
    const nguoi = [{ ten: (hai && cho.ten[0].trim()) || g.LINHVAT.ten() || "Con", xe: "xeCu", mau: "#0f74ea" }];
    if (hai) nguoi.push({ ten: cho.ten[1].trim() || "Bạn", xe: "xeBan", mau: "#e0448a" });
    if (may) nguoi.push({ ten: "Rô-bốt", xe: "xeMay", mau: "#17a36b", may: true });
    nguoi.forEach((p) => Object.assign(p, { diem: 0, dung: 0, sai: [], xem: [], chuoi: 0, no: 0 }));
    const that = nguoi.filter((p) => !p.may), chang = MUC.map((mu) => that.map(() => [...Array(n)].map(() => lay(mu))));
    const tyLe = (MAY.find((x) => x[0] === cho.may) || MAY[1])[2];
    let s = 0, hang = [], sua = false, dem = 0;

    const cv = el("canvas", { class: "dx-canh", role: "img", "aria-label": "Đường đua" }), loi = el("p", { class: "dx-loi", "aria-live": "polite" }), nhan = el("b", { class: "dx-nhan" }), toc = el("b", { class: "dx-toc" });
    const duong = el("div", { class: "dx-ban" }), the = el("div", { class: "khung dx-the" });
    app.replaceChildren(el("div", { class: "dx-dau" }, nut("← Đổi đường đua", () => ve(app, H)), el("strong", null, `${mon.icon} ${ng.ten.replace(/^🎲 /, "")}`)),
      el("div", { class: "dx-san" }, el("div", { class: "dx-trai" }, el("div", { class: "dx-khung" }, cv, nhan, toc, loi), duong), the));
    const canh = g.CANH_DUA(cv);
    let henLoi; const noi = (t) => { loi.textContent = t; loi.classList.add("hien"); clearTimeout(henLoi); henLoi = setTimeout(() => loi.classList.remove("hien"), 4200); };
    const dhToc = setInterval(() => { if (!cv.isConnected) return clearInterval(dhToc); toc.textContent = `${Math.round(canh.kmh() * 4200)} km/h`; }, 120);
    // mọi tiếng khen, động viên vẫn dùng của cô Cú; lời hiện ngay trên đường đua thay cho hình cô Cú ở góc trang
    H.batKeu((ok) => { g.LINHVAT.ghiNgay(); noi(g.LINHVAT.am(ok)); });

    function veBan() {
      duong.replaceChildren(...nguoi.map((p) => el("div", { class: "dx-lan", style: `--x:${(p.diem / cd) * 100}%;--m:${p.mau}` }, el("b", null, p.ten), el("div", { class: "dx-ray" }, [1, 2, 3, 4].map((i) => el("i", { style: `left:${i * 20}%` })), el("u"), el("span", null, p.may ? "🤖" : "🏎️")), el("em", null, `${p.diem} điểm`))));
    }
    const kia = (p) => nguoi.find((x) => x !== p);
    const datXe = (p) => { const k = kia(p); canh.xe(p.xe, k && k.xe, k ? (k.diem - p.diem) / 10 : 0); };
    const mayChay = () => { const r = nguoi.find((p) => p.may); if (!r) return; if (Math.random() < tyLe) { r.diem += 10; r.dung++; } else r.no++; };

    function vaoChang() {
      sua = false; dem = 0; canh.dat(s); nhan.textContent = `${g.CANH_DUA.CANH[s].icon} Chặng ${s + 1}: ${g.CANH_DUA.CANH[s].ten}`;
      hang = [...Array(n)].flatMap((_, i) => that.map((p, j) => ({ p, x: chang[s][j][i] })));
      veBan(); hoi();
    }
    function hoi() {
      if (!hang.length) {
        const con = that.flatMap((p) => p.sai.map((x) => ({ p, x }))); that.forEach((p) => { p.sai = []; });
        if (!con.length) return hetChang();
        if (!sua) { sua = true; dem = 0; hang = con; return tram(con.length); }
        hang = con;
      }
      const { p, x } = hang.shift(); dem++;
      datXe(p);
      const tiep = nut("Chạy tiếp ➜", () => { if (!tiep.dataset.ok) canh.lach(); hoi(); }, "chinh dx-tiep"); tiep.hidden = true;
      const than = veCau(x.c, (ok) => {
        tiep.dataset.ok = ok ? "1" : "";
        if (ok) { p.chuoi++; if (sua) p.diem += 5; else { p.diem += 10; p.dung++; } }
        else { p.chuoi = 0; p.sai.push(x); if (!sua) p.xem.push(x); }
        if (!sua) mayChay();
        datXe(p); veBan(); ok ? canh.vuot(1 + Math.min(5, p.chuoi) * 0.12) : canh.vap();
        tiep.hidden = false; setTimeout(() => { tiep.focus({ preventScroll: true }); const r = tiep.getBoundingClientRect(); if (r.bottom > innerHeight) tiep.scrollIntoView({ block: "end", behavior: "smooth" }); }, 450);
      }, false, x.id);
      the.style.setProperty("--m", p.mau);
      the.replaceChildren(...[el("p", { class: "dx-tt" }, hai && el("b", { class: "dx-luot" }, `Lượt của ${p.ten}`), el("span", null, sua ? "🔧 Trạm sửa xe: làm lại câu sai" : `Câu ${dem} trong ${n * that.length} câu · ${TEN_MUC[s]}`), p.chuoi > 2 && el("span", { class: "dx-chuoi" }, `🔥 Đúng ${p.chuoi} câu liền`)), than, tiep].filter(Boolean));
      const go = than.querySelector("input"); if (go) { if (/^[\d\s.,]+$/.test(x.c.a[0])) go.inputMode = "numeric"; if (matchMedia("(pointer:fine)").matches) go.focus({ preventScroll: true }); }
      if (matchMedia("(max-width:900px)").matches && the.getBoundingClientRect().top < 0) app.querySelector(".dx-san").scrollIntoView();
    }
    const theGiua = (...con) => { the.style.setProperty("--m", "#ffc83d"); the.replaceChildren(el("div", { class: "dx-giua" }, ...con)); the.querySelector(".chinh")?.focus({ preventScroll: true }); };
    function tram(so) { theGiua(el("div", { class: "dx-to" }, "🔧"), el("h2", null, "Trạm sửa xe"), el("p", null, `Còn ${so} câu chưa đúng. Sửa xong thì xe chạy tiếp, mỗi câu sửa đúng được 5 điểm.`), nut("Sửa xe", hoi, "chinh")); }
    function hetChang() {
      const r = nguoi.find((p) => p.may); if (r) { r.diem += r.no * 5; r.no = 0; } veBan();
      if (s === 4) return veDich();
      const sau = g.CANH_DUA.CANH[s + 1], ds = [...nguoi].sort((a, b) => b.diem - a.diem);
      theGiua(el("div", { class: "dx-to" }, sau.icon), el("h2", null, `Xong chặng ${s + 1}!`), el("p", null, nguoi.length < 2 ? `Con đang có ${ds[0].diem} điểm.` : ds[0].diem === ds[1].diem ? "Hai xe đang ngang nhau!" : `${ds[0].ten} đang dẫn trước ${ds[0].diem - ds[1].diem} điểm.`), nut(`Sang chặng ${s + 2}: ${sau.ten} ➜`, () => { s++; vaoChang(); }, "chinh"));
    }
    function veDich() {
      H.batKeu(null);
      const a = that[0], b = nguoi[1], tong = n * 5, sao = (p) => (p.dung >= tong * 0.9 ? 3 : p.dung >= tong * 0.7 ? 2 : 1), kl = doc("duaXe") || {}, k = `${mon.ma}:${ng.ma}:${n}`, cu = kl[k];
      if (!hai && (cu == null || a.diem > cu)) ghi("duaXe", { ...kl, [k]: a.diem });
      const tin = !b ? "Con về đích rồi!" : a.diem === b.diem ? "Hai xe về đích cùng lúc!" : hai ? `${(a.diem > b.diem ? a : b).ten} về nhất!` : a.diem > b.diem ? "Con về nhất, thắng Rô-bốt!" : "Rô-bốt về trước một chút. Đua lại nhé!";
      const xem = that.flatMap((p) => p.xem.map((x) => [p, x]));
      app.replaceChildren(el("div", { class: "khung dx-het" }, el("img", { src: "img/omin-khen.png", alt: "Cô Cú Ohmin" }), el("h1", null, `🏁 ${tin}`),
        el("div", { class: "dx-diem" }, nguoi.map((p) => el("div", { style: `--m:${p.mau}` }, el("b", null, p.ten), el("strong", null, `${p.diem} điểm`), el("span", { class: "sao", "aria-label": `${sao(p)} trên 3 sao` }, "★".repeat(sao(p)), el("em", null, "★".repeat(3 - sao(p)))), el("small", null, `Đúng ngay ${p.dung}/${tong} câu`)))),
        !hai && (cu == null ? el("p", null, "Đây là kỉ lục đầu tiên của con ở đường này.") : a.diem > cu ? el("p", null, `🏆 Kỉ lục mới! Lần trước con được ${cu} điểm.`) : el("p", null, `Kỉ lục của con là ${cu} điểm.`)),
        el("p", { class: "hang" }, nut("🔁 Đua lại", () => dua(app, ng, mon), "chinh"), nut("Chọn đường khác", () => ve(app, H))),
        xem.length > 0 && el("details", { class: "dx-xem", open: true }, el("summary", null, `Xem lại ${xem.length} câu con làm chưa đúng`), xem.map(([p, x]) => { const t = el("div"); if (x.c.hinh) { t.className = "tranh"; t.innerHTML = x.c.hinh; } return el("div", { class: "vi-sao" }, el("p", null, hai && `${p.ten}: `, H.chu(x.c.q), " ", el("b", null, "→ ", H.chu(x.c.k === "go" ? x.c.a[0] : x.c.o[x.c.a]))), x.c.hinh && t, x.c.gt && el("p", null, "💡 ", H.chu(x.c.gt))); }))));
      window.scrollTo(0, 0);
    }
    vaoChang(); window.scrollTo(0, 0);
  }
  g.DUAXE = { ve, cauCua, thoat() { document.body.classList.remove("dua"); if (H) H.batKeu(null); } };
})(window);
