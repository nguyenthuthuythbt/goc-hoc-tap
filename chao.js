// Trang chào dùng trên mạng: KHÔNG chứa tên ai. Tên con gõ một lần, chỉ lưu trong máy đang dùng (tenCon), không gửi đi đâu.
// Máy nhà đã có chao-nha.js (có sẵn tên và giọng) thì tệp này tự nghỉ.
(function () {
  if (document.querySelector(".chao")) return;
  const doc = () => { try { return (localStorage.getItem("tenCon") || "").trim(); } catch { return ""; } };
  const am = new Audio("am/chao.mp3");
  const nen = document.createElement("div");
  nen.className = "chao";
  nen.setAttribute("role", "dialog"); nen.setAttribute("aria-modal", "true"); nen.setAttribute("aria-labelledby", "chao-ten");
  nen.innerHTML = `<div class="chao-hop"><img src="img/cu-dau.jpg" alt="Cô Cú Ohmin">
<h2 id="chao-ten">Xin chào<br><b></b></h2>
<label class="chao-nhap">Họ và tên của con:<input type="text" maxlength="40" autocomplete="off" placeholder="Gõ đủ họ và tên con"></label>
<p>Chào mừng con đến với bài học mới.<br>Chúng mình bắt đầu bài học nhé.</p>
<button type="button" class="chinh">Bắt đầu học ▶</button><button type="button" class="chao-doi">Đổi tên</button></div>`;
  const b = nen.querySelector("h2 b"), nhap = nen.querySelector("label"), o = nen.querySelector("input"), nut = nen.querySelector(".chinh"), doi = nen.querySelector(".chao-doi");
  const ve = (sua) => { const t = doc(); b.textContent = t ? t + "!" : "con!"; nhap.hidden = !!t && !sua; doi.hidden = !t || sua; if (sua) { o.value = t; o.focus(); } };
  // chỉ một giọng cô Cú (Gemini). am/chao-ten.bin là bản có đọc tên, bị khoá bằng chính họ tên đã gõ (cong-cu/khoa_loi_chao.mjs);
  // gõ đúng tên thì mở được và phát bản đó, tên khác thì phát am/chao.mp3 (không đọc tên). Không dùng giọng máy.
  const kho = {};
  const chuan = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d").trim().replace(/\s+/g, " ");
  // mạng chập chờn thì tải lại, tối đa 3 lần
  const tai = (n) => fetch("am/chao-ten.bin?2").then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => (n > 1 ? new Promise((r) => setTimeout(r, 400)).then(() => tai(n - 1)) : null));
  const tep = window.crypto && crypto.subtle ? tai(3) : Promise.resolve(null);
  const moTen = (t) => kho[t] || (kho[t] = tep.then(async (d) => {
    if (!d || !t) return null;
    const goc = await crypto.subtle.importKey("raw", new TextEncoder().encode(t), "PBKDF2", false, ["deriveKey"]);
    const k = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: d.slice(0, 16), iterations: 600000 }, goc, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    return new Audio(URL.createObjectURL(new Blob([await crypto.subtle.decrypt({ name: "AES-GCM", iv: d.slice(16, 28) }, k, d.slice(28))], { type: "audio/mpeg" })));
  }).catch(() => null));
  let dang; // bản đang phát
  const chao = async (t) => { const a = (await moTen(chuan(t))) || am; if (dang && !dang.paused) { if (dang === a) return; dang.pause(); } dang = a; a.currentTime = 0; a.play().catch(() => {}); };
  // chào ngay khi mở trang nếu có bản đọc tên (trình duyệt thường chặn tự phát, khi đó nghe lúc bấm nút)
  moTen(chuan(doc())).then((a) => { if (a && nen.isConnected) chao(doc()); });
  let hen;
  o.oninput = () => { clearTimeout(hen); hen = setTimeout(() => moTen(chuan(o.value)), 300); };
  doi.onclick = () => ve(true);
  o.onkeydown = (e) => { if (e.key === "Enter") nut.click(); };
  nut.onclick = () => {
    if (!nhap.hidden && o.value.trim()) try { localStorage.setItem("tenCon", o.value.trim()); } catch { /* trình duyệt chặn lưu */ }
    chao(doc()); nen.remove();
    window.dispatchEvent(new HashChangeEvent("hashchange")); // vẽ lại để Cú gọi đúng tên vừa gõ
  };
  document.body.append(nen);
  // mới lưu tên gọi (một chữ) thì mời gõ đủ họ tên, vì bản ghi có tên chỉ mở được bằng đủ họ tên
  const thieu = !/\S\s+\S/.test(doc());
  ve(thieu); (thieu ? o : nut).focus();
})();
