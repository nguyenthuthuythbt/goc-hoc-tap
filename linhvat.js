// Bạn Cú và chuỗi ngày học. Một ngày được tính khi con trả lời câu hỏi hoặc nộp đề, không tính chỉ mở app.
(function (g) {
  const KHOA = ((g.CAU_HINH || {}).tienTo || "tv3:") + "ngayHoc";
  // Tên gọi của bạn đang học: chữ cuối trong họ tên gõ ở trang chào (tenCon), chỉ lưu trên máy này
  const ten = () => { try { return (localStorage.getItem("tenCon") || "").trim().split(/\s+/).pop(); } catch { return ""; } };
  const goi = (cau) => (ten() ? `${ten()} ơi! ${cau}` : cau);
  // đọc tên bằng giọng Việt có sẵn trong máy; máy không có giọng Việt thì bỏ qua, chỉ hiện chữ
  function docTen(sau) {
    const s = g.speechSynthesis, v = ten() && s && s.getVoices().find((x) => /^vi/i.test(x.lang));
    if (!v) return sau();
    const u = new SpeechSynthesisUtterance(ten() + " ơi!"); u.voice = v; u.lang = v.lang; u.rate = 0.95;
    let da = false; const mot = () => { if (!da) { da = true; sau(); } };
    u.onend = u.onerror = mot; setTimeout(mot, 2500); s.cancel(); s.speak(u);
  }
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

  // câu chữ khớp với file giọng am/dung<i>.mp3, am/sai<i>.mp3 (giọng Gemini "Leda", miền Bắc)
  const KHEN = ["Giỏi quá! Con làm đúng rồi!", "Tuyệt vời! Cú phục con luôn!", "Đúng rồi! Con thông minh lắm!", "Hoan hô! Con làm hay quá!", "Chính xác! Cố lên nào, con đang làm rất tốt!", "Xuất sắc! Con làm Cú bất ngờ đấy!", "Đúng phóc! Con tính giỏi thật!", "Ôi hay quá! Thêm một ngôi sao cho con!", "Con đọc đề kĩ lắm, đúng rồi!", "Cú vỗ cánh khen con đây!", "Đỉnh quá! Con sắp mở được rương rồi!", "Chuẩn luôn! Con tiến bộ nhiều lắm!", "Tuyệt cú mèo! Mình làm câu tiếp nhé!"];
  const DONG_VIEN = ["Chưa đúng rồi. Không sao, mình thử lại nhé!", "Gần đúng rồi đấy! Con cố lên nào!", "Con đọc kĩ lại đề nhé, Cú tin con làm được!", "Sai một chút thôi! Mình học thêm là giỏi ngay!"];
  const CHI_TOAN = KHEN.findIndex((c) => c.includes("tính giỏi")); // câu này chỉ khen trong bài Toán
  const laToan = () => /^#\/bai\/toan-/.test(location.hash);
  let truoc = -1; // không lặp lại câu vừa khen
  const so = (a) => { let i; do { i = Math.floor(Math.random() * a.length); } while (i === truoc || (a === KHEN && i === CHI_TOAN && !laToan())); return (truoc = i); };

  // tiếng chuông (đúng) hoặc tiếng "tụt" nhẹ (sai), rồi tới giọng bạn Cú
  let actx, giong, cho, lanGoi = 0;
  function tieng(ok) {
    try {
      actx = actx || new AudioContext();
      actx.resume();
      (ok ? [523, 659, 784, 1047] : [330, 247]).forEach((f, i) => {
        const o = actx.createOscillator(), v = actx.createGain(), t = actx.currentTime + i * (ok ? 0.09 : 0.2), dai = ok ? 0.5 : 0.32;
        o.type = ok ? "triangle" : "sine"; o.frequency.value = f;
        v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.2, t + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, t + dai);
        o.connect(v); v.connect(actx.destination); o.start(t); o.stop(t + dai);
      });
    } catch { /* máy không có âm thanh */ }
  }
  function doc_(ok, i) {
    clearTimeout(cho);
    if (giong) giong.pause();
    const am = (giong = new Audio(`am/${ok ? "dung" : "sai"}${i}.mp3`));
    const phat = () => { if (giong === am) am.play().catch(() => {}); };
    cho = setTimeout(() => (lanGoi++ % 4 ? phat() : docTen(phat)), 500); // cứ 4 câu gọi tên thành tiếng một lần, khỏi nhàm
  }

  // cô Cú đứng thật: đúng thì dang cánh reo, sai thì cầm thước chỉ bảo; mỏ mấp máy theo tiếng, lời chạy trên màn hình
  let goc, hen, chay;
  function noi(chu, buon) {
    if (!goc) { goc = document.createElement("div"); goc.className = "cu-goc"; goc.setAttribute("aria-live", "polite"); document.body.append(goc); }
    const dang = buon ? "chi" : "khen";
    goc.innerHTML = `<div class="cu-than"><img src="img/omin-${dang}.png" alt="Cô Cú Ohmin"><img class="khep" src="img/omin-${dang}-khep.png" alt=""></div><p></p>`;
    const p = goc.lastChild, tu = chu.split(" ");
    let i = 1;
    clearInterval(chay);
    p.textContent = tu[0];
    chay = setInterval(() => { if (i >= tu.length) return clearInterval(chay); p.textContent += " " + tu[i++]; }, 220);
    const than = goc.firstChild, am = giong;
    than.classList.add("noi"); // chưa có tiếng thì mỏ vẫn mấp máy cho đến khi lời chạy xong
    const im = () => than.classList.remove("noi");
    if (am) am.addEventListener("ended", im);
    setTimeout(im, 3600);
    goc.classList.add("hien");
    clearTimeout(hen);
    hen = setTimeout(() => goc.classList.remove("hien"), 4600);
  }
  g.LINHVAT = {
    hinh: cu, noi, chuoi, ghiNgay, ten, goi,
    am(ok) { const i = so(ok ? KHEN : DONG_VIEN); tieng(ok); doc_(ok, i); return (ok ? KHEN : DONG_VIEN)[i]; },
    traLoi(ok) {
      const moi = ghiNgay();
      const cau = this.am(ok);
      noi(goi(moi ? `🔥 Chuỗi ${chuoi().n} ngày! ${cau}` : cau), !ok);
    },
    loiChao() {
      const { n, homNay } = chuoi();
      return homNay ? goi("Hôm nay con đã học rồi, giỏi quá!") : n ? goi("Học một câu để giữ ngọn lửa nhé!") : `Chào ${ten() || "con"}, mình là Ohmin! Học cùng Ohmin nhé!`;
    }
  };
})(window);
