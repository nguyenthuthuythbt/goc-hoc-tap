// Mic cho con: ghi âm để nghe lại, và máy chấm đọc (nhận dạng tiếng Việt của Chrome – cần mạng).
// MIC.khung(el, keu, layCau): layCau() trả về câu cần đọc; không truyền thì chỉ ghi âm và nghe lại.
(function () {
  "use strict";
  const Nghe = window.SpeechRecognition || window.webkitSpeechRecognition;
  let dang = null; // phiên đang ghi (chỉ một phiên trong cả trang)
  const SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
  function docChu(n) {
    if (n <= 10) return SO[n];
    if (n >= 1000) return SO[Math.floor(n / 1000)] + " nghìn" + (n % 1000 ? " " + docChu(n % 1000) : "");
    const t = Math.floor(n / 100), c = Math.floor((n % 100) / 10), d = n % 10;
    const cuoi = d === 0 ? "" : d === 5 && c ? "lăm" : d === 1 && c > 1 ? "mốt" : SO[d];
    const sau = c === 0 ? (d ? "linh " + SO[d] : "") : ((c === 1 ? "mười" : SO[c] + " mươi") + " " + cuoi).trim();
    return ((t ? SO[t] + " trăm " : "") + sau).trim();
  }
  const chuan = (t) => t.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean)
    .flatMap((w) => (/^\d{1,4}$/.test(w) ? docChu(+w).split(" ") : [w])) // máy nghe trả về chữ số: đổi lại thành chữ
    // hai cách đặt dấu: hoà = hòa, thuỷ = thủy
    .map((w) => w.replace(/(o)([àáảãạ])(?=$)/, (m, o, a) => "òóỏõọ"["àáảãạ".indexOf(a)] + "a").replace(/(o)([èéẻẽẹ])(?=$)/, (m, o, e) => "òóỏõọ"["èéẻẽẹ".indexOf(e)] + "e").replace(/u([ỳýỷỹỵ])(?=$)/, (m, y) => "ùúủũụ"["ỳýỷỹỵ".indexOf(y)] + "y"));

  // So từng chữ theo thứ tự (dãy con chung dài nhất): trả về mảng đúng/sai cho từng chữ của câu mẫu.
  function so(mau, nghe) {
    const n = mau.length, m = nghe.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = mau[i] === nghe[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const dung = new Array(n).fill(false);
    for (let i = 0, j = 0; i < n && j < m;) {
      if (mau[i] === nghe[j]) { dung[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    return dung;
  }

  function dungHet() { if (dang) dang.dung(); }
  window.addEventListener("hashchange", dungHet);

  function khung(el, keu, layCau) {
    const bao = el("p", { class: "mic-bao", "aria-live": "polite" });
    const cho = el("div", { class: "mic-kq", "aria-live": "polite" });
    const nghe = el("audio", { controls: true, class: "mic-nghe", hidden: true });
    const nutMic = el("button", { type: "button", class: "mic-nut" }, "🎤 Con đọc");
    let url = null, xin = false;

    function cham(cau, chu) {
      const mauGoc = cau.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
      const tach = mauGoc.map(chuan), mau = tach.flat(), dung = so(mau, chuan(chu));
      let k = 0;
      const mauTo = mauGoc.map((w, i) => { const ok = tach[i].every(() => dung[k++]); return [el("span", { class: ok ? "dung" : "sai" }, w), " "]; });
      const so_dung = dung.filter(Boolean).length;
      // Còn một chữ sai thì không được 10.
      const diem = so_dung === mau.length ? 10 : Math.min(9, Math.floor((so_dung / mau.length) * 10));
      cho.replaceChildren(
        el("p", { class: "phan-hoi " + (diem >= 8 ? "ok" : "no") }, `Máy chấm: ${diem}/10 – đúng ${so_dung}/${mau.length} chữ`),
        el("p", { class: "mic-chu" }, mauTo),
        el("p", { class: "nguon" }, "Máy nghe được: “" + (chu || "…") + "”. Chữ tô đỏ là chữ con đọc lại nhé. Máy đôi khi nghe nhầm, con bấm nghe lại giọng mình để kiểm tra."));
      keu(diem >= 8);
    }

    async function batDau() {
      if (xin) return;
      dungHet();
      const cau = layCau ? layCau() : null;
      cho.replaceChildren();
      if (!navigator.mediaDevices || !window.MediaRecorder) { bao.textContent = "Trình duyệt này không ghi âm được. Con mở bằng Google Chrome nhé."; return; }
      let stream;
      xin = true;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { bao.textContent = "Chưa dùng được mic. Bố mẹ bấm “Cho phép” dùng micrô giúp con nhé."; return; }
      finally { xin = false; }
      const ghi = new MediaRecorder(stream), manh = [];
      let chu = "", loiNghe = "", may = null, xongNghe = Promise.resolve();
      if (layCau && cau && Nghe) {
        may = new Nghe();
        may.lang = "vi-VN"; may.continuous = true; may.interimResults = false;
        may.onresult = (e) => { chu = Array.from(e.results).map((r) => r[0].transcript).join(" ").trim(); };
        may.onerror = (e) => { loiNghe = e.error; };
        xongNghe = new Promise((ok) => { may.onend = ok; setTimeout(ok, 60000); });
        try { may.start(); } catch (e) { may = null; xongNghe = Promise.resolve(); }
      }
      ghi.ondataavailable = (e) => manh.push(e.data);
      ghi.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob(manh, { type: ghi.mimeType }));
        nghe.src = url; nghe.hidden = false;
        nutMic.textContent = "🎤 Đọc lại"; nutMic.classList.remove("dang");
        if (!layCau || !cau) { bao.textContent = "Con bấm ▶ để nghe lại giọng của mình."; return; }
        bao.textContent = "Đang chấm…";
        await Promise.race([xongNghe, new Promise((ok) => setTimeout(ok, 4000))]);
        bao.textContent = "Con bấm ▶ để nghe lại giọng của mình.";
        if (!may || (!chu && loiNghe && loiNghe !== "no-speech")) cho.replaceChildren(el("p", { class: "nguon" }, "Máy chấm cần mở bằng Google Chrome và có mạng. Con vẫn nghe lại giọng mình được."));
        else if (!chu) cho.replaceChildren(el("p", { class: "phan-hoi no" }, "Máy chưa nghe được. Con đọc to hơn, gần máy hơn nhé."));
        else cham(cau, chu);
      };
      const hen = setTimeout(() => phien.dung(), 60000);
      const phien = { dung() { if (dang !== phien) return; dang = null; clearTimeout(hen); if (may) may.stop(); if (ghi.state !== "inactive") ghi.stop(); } };
      dang = phien;
      nghe.hidden = true;
      ghi.start();
      nutMic.textContent = "⏹ Con đọc xong"; nutMic.classList.add("dang");
      bao.textContent = "Đang nghe con…";
      nutMic.phien = phien;
    }

    nutMic.addEventListener("click", () => (dang && dang === nutMic.phien ? dang.dung() : batDau()));
    const hop = el("div", { class: "mic" }, el("p", { class: "hang" }, nutMic, nghe), bao, cho);
    hop.xoa = () => { if (dang && dang === nutMic.phien) dang.dung(); cho.replaceChildren(); bao.textContent = ""; nghe.hidden = true; nutMic.textContent = "🎤 Con đọc"; };
    return hop;
  }

  window.MIC = { khung, dungHet, so, chuan };
})();
