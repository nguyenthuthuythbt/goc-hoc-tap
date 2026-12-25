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
<label class="chao-nhap">Tên của con:<input type="text" maxlength="40" autocomplete="off" placeholder="Gõ họ và tên con"></label>
<p>Chào mừng con đến với bài học mới.<br>Chúng mình bắt đầu bài học nhé.</p>
<button type="button" class="chinh">Bắt đầu học ▶</button><button type="button" class="chao-doi">Đổi tên</button></div>`;
  const b = nen.querySelector("h2 b"), nhap = nen.querySelector("label"), o = nen.querySelector("input"), nut = nen.querySelector(".chinh"), doi = nen.querySelector(".chao-doi");
  const ve = (sua) => { const t = doc(); b.textContent = t ? t + "!" : "con!"; nhap.hidden = !!t && !sua; doi.hidden = !t || sua; if (sua) { o.value = t; o.focus(); } };
  // chỉ một giọng cô Cú (Gemini, am/chao.mp3). Không cho giọng máy đọc tên: cô chê bị hai giọng (25/12)
  const chao = () => { am.currentTime = 0; am.play().catch(() => {}); };
  doi.onclick = () => ve(true);
  o.onkeydown = (e) => { if (e.key === "Enter") nut.click(); };
  nut.onclick = () => {
    if (!nhap.hidden && o.value.trim()) try { localStorage.setItem("tenCon", o.value.trim()); } catch { /* trình duyệt chặn lưu */ }
    chao(); nen.remove();
    window.dispatchEvent(new HashChangeEvent("hashchange")); // vẽ lại để Cú gọi đúng tên vừa gõ
  };
  document.body.append(nen); ve(false);
  (doc() ? nut : o).focus();
})();
