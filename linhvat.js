// Bạn Cú và chuỗi ngày học. Một ngày được tính khi con trả lời câu hỏi hoặc nộp đề, không tính chỉ mở app.
(function (g) {
  const KHOA = "tv3:ngayHoc";
  const doc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || []; } catch { return []; } };
  const ngay = (lui = 0) => { const d = new Date(); d.setDate(d.getDate() - lui); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  function chuoi() {
    const da = new Set(doc());
    let i = da.has(ngay()) ? 0 : 1, n = 0; // hôm nay chưa học thì chuỗi của hôm qua vẫn còn
    while (da.has(ngay(i))) { n++; i++; }
    return { n, homNay: da.has(ngay()) };
  }
  function ghiNgay() {
    const da = doc();
    if (da.includes(ngay())) return false;
    try { localStorage.setItem(KHOA, JSON.stringify([...da, ngay()].slice(-400))); } catch { return false; }
    return true;
  }

  // tranh cô chọn, lấy từ app OnThiHSG6 (img/cu-dau.jpg)
  const cu = (buon) => `<img class="cu${buon ? " buon" : ""}" src="img/cu-dau.jpg" alt="Bạn Cú">`;

  const KHEN = ["Giỏi quá!", "Đúng rồi!", "Tuyệt vời!", "Con làm hay lắm!", "Cú phục con luôn!"];
  const DONG_VIEN = ["Không sao, thử lại nhé!", "Gần đúng rồi!", "Đọc kĩ lại đề nha!", "Sai thì mình học thêm!"];
  const chon = (a) => a[Math.floor(Math.random() * a.length)];

  let goc, hen;
  function noi(chu, buon) {
    if (!goc) { goc = document.createElement("div"); goc.className = "cu-goc"; goc.setAttribute("aria-live", "polite"); document.body.append(goc); }
    goc.innerHTML = `<p></p>${cu(buon)}`;
    goc.firstChild.textContent = chu;
    goc.classList.add("hien");
    clearTimeout(hen);
    hen = setTimeout(() => goc.classList.remove("hien"), 2600);
  }
  g.LINHVAT = {
    hinh: cu, noi, chuoi, ghiNgay,
    traLoi(ok) {
      const moi = ghiNgay();
      noi(moi ? `🔥 Chuỗi ${chuoi().n} ngày! ` + (ok ? chon(KHEN) : chon(DONG_VIEN)) : chon(ok ? KHEN : DONG_VIEN), !ok);
    },
    the() {
      const { n, homNay } = chuoi(), da = new Set(doc()), e = document.createElement("div");
      e.className = "chao";
      const tuan = [6, 5, 4, 3, 2, 1, 0].map((i) => { const d = new Date(); d.setDate(d.getDate() - i);
        return `<li class="${da.has(ngay(i)) ? "co" : ""}"><span>${da.has(ngay(i)) ? "🔥" : ""}</span>${["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()]}</li>`; }).join("");
      const loi = homNay ? "Hôm nay con đã học rồi, giỏi quá!" : n ? "Học một câu để giữ ngọn lửa nhé!" : "Chào con! Mình cùng học nào!";
      e.innerHTML = `<div class="cu-to">${cu(false)}</div><div><p class="loi">${loi}</p><p class="so-chuoi">🔥 <b>${n}</b> ngày liên tiếp</p><ul class="tuan">${tuan}</ul></div>`;
      return e;
    }
  };
})(window);
