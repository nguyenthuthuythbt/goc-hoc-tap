// Ổ KHOÁ BÀI: mọi bài, đề, bài English đều khoá, chỉ người có mật khẩu quản trị mở được, trên từng máy.
// mat-khau.js chỉ chứa mã băm (tạo bằng cong-cu/dat_mat_khau.py); chưa có tệp đó thì không khoá gì.
// Đây là khoá trên trình duyệt: đủ để con học đúng bài mẹ giao, không phải két sắt.
window.taoKhoa = function ({ el, nut, doc, ghi, veLai, moSan = () => false }) {
  const MK = window.KHOA_MK, HAN = 15 * 60e3;
  let hetHan = 0; // quyền quản trị chỉ nằm trong bộ nhớ trang, tải lại trang là mất
  const laQT = () => Date.now() < hetHan;
  const daMo = () => doc("moBai") || {};
  // moBai ghi riêng từng máy: 1 = mở, 0 = khoá. Chưa ghi gì thì theo danh sách mở sẵn cho mọi máy (moSan trong app.js).
  const dangMo = (k) => { const o = daMo(); return k in o ? !!o[k] : moSan(k); };
  const khoa = (k) => !!MK && !laQT() && !dangMo(k);
  const dat = (ds, mo) => { const o = { ...daMo() }; ds.forEach((k) => { o[k] = mo ? 1 : 0; }); ghi("moBai", o); };

  async function dung(chu) {
    const e = new TextEncoder(), goc = await crypto.subtle.importKey("raw", e.encode(chu.normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
    const muoi = Uint8Array.from(MK.muoi.match(/../g), (x) => parseInt(x, 16));
    const b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: muoi, iterations: MK.lan }, goc, 256);
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("") === MK.bam;
  }
  function oMatKhau(nhan, xong) {
    const o = el("input", { type: "password", autocomplete: "off", "aria-label": "Mật khẩu quản trị", placeholder: "Mật khẩu quản trị" });
    const bao = el("p", { class: "phan-hoi no", "aria-live": "polite" });
    const f = el("form", { class: "o-khoa" }, o, el("button", { type: "submit", class: "chinh" }, nhan), bao);
    f.onsubmit = async (e) => {
      e.preventDefault();
      const s = doc("saiKhoa") || { n: 0, luc: 0 }, cho = Math.ceil((s.luc + 60e3 - Date.now()) / 1000);
      if (s.n >= 5 && cho > 0) { bao.textContent = `Sai nhiều lần. Đợi ${cho} giây rồi thử lại.`; return; }
      if (!o.value) return;
      const b = f.querySelector("button"); b.disabled = true; bao.textContent = "Đang kiểm tra…";
      let ok = false; try { ok = await dung(o.value); } catch { bao.textContent = "Trình duyệt này không kiểm tra được mật khẩu."; b.disabled = false; return; }
      b.disabled = false; o.value = "";
      if (ok) { ghi("saiKhoa", { n: 0, luc: 0 }); xong(); }
      else { ghi("saiKhoa", { n: (s.n >= 5 ? 0 : s.n) + 1, luc: Date.now() }); bao.textContent = "Mật khẩu chưa đúng."; o.focus(); }
    };
    return f;
  }

  // Trang hiện ra khi bấm vào bài đang khoá
  function trangKhoa(app, k, ten, ve, sau) {
    app.replaceChildren(el("p", null, el("a", { href: ve }, "← Quay lại")),
      el("div", { class: "khung khoa-bai" }, el("div", { class: "khoa-to", "aria-hidden": "true" }, "🔒"), el("h1", null, ten),
        el("p", null, "Bài này đang khoá. Con nhờ bố mẹ mở nhé."),
        oMatKhau("Mở bài này", () => { dat([k], true); sau ? sau() : veLai(); })));
  }

  function thoat() { hetHan = 0; veThanh(); veLai(); }
  function veThanh() {
    document.querySelector(".thanh-qt")?.remove();
    if (laQT()) document.body.append(el("div", { class: "thanh-qt" }, "🔑 Quản trị", el("a", { href: "#/quan-tri" }, "Bảng khoá"), nut("Thoát", thoat)));
  }
  let hen;
  // nhom: [{ ten, muc: [[khoá, tên bài]] }]
  function trangQuanTri(app, nhom) {
    const dau = [el("p", null, el("a", { href: "#/" }, "← Trang chủ")), el("h1", null, "🔑 Quản trị: khoá và mở bài")];
    if (!MK) return app.replaceChildren(...dau, el("p", { class: "khung" }, "Chưa đặt mật khẩu quản trị nên chưa bài nào bị khoá."));
    if (!laQT()) return app.replaceChildren(...dau, el("div", { class: "khung khoa-bai" }, el("p", null, "Gõ mật khẩu để vào bảng khoá."),
      oMatKhau("Vào", () => { hetHan = Date.now() + HAN; clearTimeout(hen); hen = setTimeout(thoat, HAN + 500); veThanh(); trangQuanTri(app, nhom); })));
    const chang = el("input", { type: "checkbox", checked: !!doc("moKhoa"), onchange: () => ghi("moKhoa", chang.checked) });
    const tat = nhom.flatMap((g) => g.muc.map((x) => x[0]));
    app.replaceChildren(...dau,
      el("div", { class: "khung" }, el("p", null, "Học kì 1 và đề kì 1 đã mở sẵn trên mọi máy. Tích vào bài nào thì con học được bài đó. Tích hay bỏ tích chỉ có tác dụng trên máy và trình duyệt này."),
        el("p", { class: "hang" }, nut("Mở tất cả", () => { dat(tat, true); trangQuanTri(app, nhom); }), nut("Khoá tất cả", () => { dat(tat, false); trangQuanTri(app, nhom); })),
        el("p", null, el("label", null, chang, " Cho vào mọi chặng trong bài đã mở (bỏ tích: con phải đạt 8/10 mới qua chặng sau)"))),
      ...nhom.map((g) => {
        const dem = el("small"), ds = g.muc.map((x) => x[0]);
        const o = g.muc.map(([k, ten]) => { const c = el("input", { type: "checkbox", checked: dangMo(k), onchange: () => { dat([k], c.checked); tinh(); } }); return [c, el("label", { class: "tick" }, c, ten)]; });
        const tinh = () => { dem.textContent = ` đang mở ${ds.filter(dangMo).length} trong ${ds.length} bài`; };
        const ca = (mo) => { dat(ds, mo); o.forEach(([c]) => (c.checked = mo)); tinh(); };
        tinh();
        return el("details", { class: "khung nhom-khoa" }, el("summary", null, el("b", null, g.ten), dem),
          el("p", { class: "hang" }, nut("Mở cả nhóm", () => ca(true)), nut("Khoá cả nhóm", () => ca(false))), el("div", { class: "ds-khoa" }, o.map((x) => x[1])));
      }));
  }
  return { khoa, trangKhoa, trangQuanTri };
};
