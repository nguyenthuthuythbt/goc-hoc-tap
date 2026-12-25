// Mic hát của con: nghe mẫu, đếm nhịp, con hát, máy chấm theo tiêu chí môn Âm nhạc
// (cao độ 4đ, nhịp – trường độ 3đ, lời ca 2đ, to rõ 1đ). Ghi âm và chấm ngay trên máy;
// riêng phần nghe lời dùng nhận dạng tiếng Việt của Chrome (cần mạng).
(function () {
  "use strict";
  const TB = 0.025; // mỗi 25 ms đo một lần

  // Đo cao độ (YIN). Trả về số MIDI (số thực) hoặc null nếu không phải tiếng hát.
  function caoDo(x, sr) {
    let rms = 0;
    for (let i = 0; i < x.length; i++) rms += x[i] * x[i];
    rms = Math.sqrt(rms / x.length);
    const min = Math.floor(sr / 1100), max = Math.min(Math.floor(sr / 130), x.length >> 1), w = x.length - max;
    if (rms < 0.008) return { midi: null, rms };
    const d = new Float32Array(max + 1);
    let tong = 0, chon = 0;
    for (let t = 1; t <= max; t++) {
      let s = 0;
      for (let i = 0; i < w; i++) { const e = x[i] - x[i + t]; s += e * e; }
      tong += s;
      d[t] = tong ? (s * t) / tong : 1;
    }
    for (let t = min; t < max; t++) if (d[t] < 0.18) { while (t + 1 < max && d[t + 1] < d[t]) t++; chon = t; break; }
    if (!chon) return { midi: null, rms };
    const a = d[chon - 1], b = d[chon], c = d[chon + 1], m = a - 2 * b + c;
    const tre = chon + (m ? (a - c) / (2 * m) : 0);
    return { midi: 69 + 12 * Math.log2(sr / tre / 440), rms };
  }

  const giua = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
  const vong = (d) => ((d % 12) + 18) % 12 - 6; // bỏ chênh quãng tám: con hát giọng nào cũng được

  // khung: [{t (giây từ lúc bắt đầu câu), midi, rms}]; not: [[midi, phách, dài, chữ]]
  function chamNot(khung, not, toc) {
    const g = 60 / toc, goc = not[0][1];
    let tot = null;
    // thử lệch đều -0,2 … +0,8 giây (con vào chậm, máy trễ)
    for (let lech = -0.2; lech <= 0.801; lech += 0.05) {
      const o = not.map(([midi, t, dai]) => {
        const a = (t - goc) * g + lech, b = a + dai * g;
        const trong = khung.filter((k) => k.t >= a && k.t < b), co = trong.filter((k) => k.midi != null);
        const sau = co.filter((k) => k.t >= a + Math.min(0.1, (b - a) / 3));
        return { midi, co: trong.length ? co.length / trong.length : 0, hat: giua((sau.length ? sau : co).map((k) => k.midi)) };
      });
      const du = o.filter((n) => n.hat != null);
      const dich = giua(du.map((n) => vong(n.hat - n.midi))) || 0; // con hát cao/thấp hơn đàn bao nhiêu
      o.forEach((n) => { n.dungCao = n.hat != null && Math.abs(vong(n.hat - n.midi - dich)) <= 0.8; n.dungNhip = n.co >= 0.45; });
      const diem = o.reduce((s, n) => s + n.dungCao + n.dungNhip + n.co * 0.1, 0) - Math.abs(lech) * 0.01;
      if (!tot || diem > tot.diem) tot = { diem, o, dich, lech };
    }
    // đọc đều một giọng thì không tính là đúng cao độ
    const hat = tot.o.filter((n) => n.hat != null);
    const rong = (a) => (a.length ? Math.max(...a) - Math.min(...a) : 0);
    const deu = rong(not.map((n) => n[0])) >= 4 && rong(hat.map((n) => n.hat)) < 2;
    if (deu) tot.o.forEach((n) => (n.dungCao = false));
    return { o: tot.o, dich: tot.dich, deu };
  }

  // Tổng hợp điểm các tiêu chí. loi = tỉ lệ chữ nghe đúng (null = không nghe được/đọc nhạc).
  function tongKet(o, loi, to) {
    const n = o.length, cao = o.filter((x) => x.dungCao).length, nhip = o.filter((x) => x.dungNhip).length;
    const muc = [["Cao độ (hát đúng nốt)", (4 * cao) / n, 4], ["Trường độ, nhịp", (3 * nhip) / n, 3]];
    if (loi != null) muc.push(["Lời ca", 2 * loi, 2]);
    muc.push(["Giọng hát to, rõ", to >= 0.04 ? 1 : to >= 0.02 ? 0.5 : 0, 1]);
    const dat = muc.reduce((s, m) => s + m[1], 0), toiDa = muc.reduce((s, m) => s + m[2], 0);
    let diem = Math.round((dat / toiDa) * 10);
    if (diem === 10 && (cao < n || nhip < n || (loi != null && loi < 1))) diem = 9; // còn chỗ sai thì chưa được 10
    // hát đúng là chính: sai nhiều nốt thì không thể điểm cao
    diem = Math.min(diem, cao / n < 0.5 ? 4 : cao / n < 0.7 ? 6 : cao / n < 0.9 ? 8 : 10);
    if (!nhip) diem = 0;
    return { diem, muc: muc.map(([ten, d, t]) => [ten, Math.round(d * 2) / 2, t]), xep: diem >= 8 ? "Hoàn thành tốt" : diem >= 5 ? "Hoàn thành" : "Cần tập thêm" };
  }

  if (typeof module !== "undefined") { module.exports = { caoDo, chamNot, tongKet }; return; }

  let ac = null, dang = null;
  const amThanh = () => (ac || (ac = new (window.AudioContext || window.webkitAudioContext)()));
  const tan = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function keu(midi, luc, dai, to = 0.25, kieu = "triangle") {
    const o = ac.createOscillator(), v = ac.createGain();
    o.type = kieu; o.frequency.value = tan(midi);
    v.gain.setValueAtTime(0, luc); v.gain.linearRampToValueAtTime(to, luc + 0.02); v.gain.setValueAtTime(to, luc + dai * 0.8); v.gain.linearRampToValueAtTime(0, luc + dai);
    o.connect(v).connect(ac.destination); o.start(luc); o.stop(luc + dai + 0.02);
    return o;
  }
  function dungHet() { if (dang) dang(); }
  window.addEventListener("hashchange", dungHet);

  function khung(el, keuDungSai, bai) {
    let chon = 0;
    const chu = el("p", { class: "hat-loi" }), bao = el("p", { class: "mic-bao", "aria-live": "polite" });
    const cho = el("div", { "aria-live": "polite" }), nghe = el("audio", { controls: true, class: "mic-nghe", hidden: true });
    const nutCau = bai.cau.map((c, i) => el("button", { type: "button", onclick: () => doi(i) }, `Câu ${i + 1}`));
    const nutMau = el("button", { type: "button", onclick: mau }, "🔊 Nghe mẫu");
    const nutHat = el("button", { type: "button", class: "mic-nut", onclick: () => (dang ? dungHet() : hat()) }, bai.loi ? "🎤 Con hát" : "🎤 Con đọc nhạc");
    const tenNut = nutHat.textContent;
    function doi(i) {
      dungHet(); chon = i; cho.replaceChildren(); bao.textContent = ""; nghe.hidden = true;
      nutCau.forEach((b, j) => b.classList.toggle("on", i === j));
      chu.replaceChildren(...bai.cau[i].flatMap((n) => [el("span", null, n[3]), " "]));
    }
    // tô sáng chữ đang hát
    function chaySang(sauGiay) {
      const c = bai.cau[chon], g = 60 / bai.toc, spans = chu.querySelectorAll("span");
      const hen = c.map((n, i) => setTimeout(() => { spans.forEach((s) => s.classList.remove("sang")); spans[i].classList.add("sang"); }, (sauGiay + (n[1] - c[0][1]) * g) * 1000));
      return () => { hen.forEach(clearTimeout); spans.forEach((s) => s.classList.remove("sang")); };
    }
    async function mau() {
      dungHet(); await amThanh().resume();
      const c = bai.cau[chon], g = 60 / bai.toc, t0 = ac.currentTime + 0.1;
      const os = c.map((n) => keu(n[0], t0 + (n[1] - c[0][1]) * g, n[2] * g));
      const tat = chaySang(0.1);
      const het = setTimeout(() => dang && dang(), ((c[c.length - 1][1] + c[c.length - 1][2] - c[0][1]) * g + 0.3) * 1000);
      dang = () => { dang = null; clearTimeout(het); os.forEach((o) => { try { o.stop(); } catch (e) {} }); tat(); };
    }
    async function hat() {
      cho.replaceChildren(); nghe.hidden = true;
      let stream;
      // tắt khử ồn/khử vọng vì chúng làm méo cao độ tiếng hát
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
      catch (e) { bao.textContent = "Chưa dùng được mic. Con mở bằng Google Chrome và nhờ bố mẹ bấm “Cho phép” dùng micrô."; return; }
      await amThanh().resume();
      const c = bai.cau[chon], g = 60 / bai.toc, demSo = bai.phach === 3 ? 3 : 4;
      const dai = (c[c.length - 1][1] + c[c.length - 1][2] - c[0][1]) * g;
      // báo nốt bắt đầu, rồi đếm nhịp; khi con hát thì máy im để mic chỉ nghe giọng con
      const luc = ac.currentTime + 0.1, giay = Math.max(g, 0.5);
      keu(c[0][0], luc, 0.8);
      for (let i = 0; i < demSo; i++) keu(i ? 88 : 93, luc + 1 + i * g, 0.07, 0.3, "square");
      const batDau = luc + 1 + demSo * g;
      const nguon = ac.createMediaStreamSource(stream), pt = ac.createAnalyser();
      pt.fftSize = 2048; nguon.connect(pt);
      const x = new Float32Array(pt.fftSize), khungDo = [];
      const ghi = new MediaRecorder(stream), manh = [];
      ghi.ondataavailable = (e) => manh.push(e.data);
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      let may = null, chuNghe = "";
      if (SR && bai.loi) {
        may = new SR(); may.lang = "vi-VN"; may.continuous = true; may.interimResults = false;
        may.onresult = (e) => { chuNghe = Array.from(e.results).map((r) => r[0].transcript).join(" "); };
      }
      let daGhi = false, tat = () => {};
      const dem = setInterval(() => {
        const t = ac.currentTime - batDau;
        if (t < -0.25) { bao.textContent = "Chuẩn bị… nghe nhịp nhé: " + Math.max(1, Math.ceil(-t / g)); return; }
        if (!daGhi) { daGhi = true; ghi.start(); if (may) try { may.start(); } catch (e) { may = null; } tat = chaySang(Math.max(0, -t)); bao.textContent = "🎵 Con hát đi!"; }
        pt.getFloatTimeDomainData(x);
        const r = caoDo(x, ac.sampleRate);
        khungDo.push({ t: t - pt.fftSize / 2 / ac.sampleRate, midi: r.midi, rms: r.rms });
        if (t > dai + 1) xong(true);
      }, TB * 1000);
      let het = false;
      function xong(cham) {
        if (het) return;
        het = true; dang = null; clearInterval(dem); tat(); nguon.disconnect();
        nutHat.textContent = tenNut; nutHat.classList.remove("dang");
        const sauCung = async () => {
          stream.getTracks().forEach((t) => t.stop());
          if (manh.length) { if (nghe.src) URL.revokeObjectURL(nghe.src); nghe.src = URL.createObjectURL(new Blob(manh, { type: ghi.mimeType })); nghe.hidden = false; }
          if (!cham) { bao.textContent = "Con dừng rồi. Bấm mic để hát lại nhé."; return; }
          bao.textContent = "Đang chấm…";
          if (may) await new Promise((ok) => { may.onend = ok; may.stop(); setTimeout(ok, 3500); });
          ketQua(khungDo, chuNghe);
        };
        if (ghi.state !== "inactive") { ghi.onstop = sauCung; ghi.stop(); } else { if (may) may.abort(); sauCung(); }
      }
      dang = () => xong(false);
      nutHat.textContent = "⏹ Dừng"; nutHat.classList.add("dang");
    }
    function ketQua(khungDo, chuNghe) {
      const c = bai.cau[chon], r = chamNot(khungDo, c, bai.toc);
      let loi = null;
      if (bai.loi && chuNghe.trim()) {
        const M = window.MIC, mau = M.chuan(c.map((n) => n[3]).join(" "));
        loi = M.so(mau, M.chuan(chuNghe)).filter(Boolean).length / mau.length;
      }
      const coTieng = khungDo.filter((k) => k.midi != null);
      const k = tongKet(r.o, loi, coTieng.length ? giua(coTieng.map((x) => x.rms)) : 0);
      bao.textContent = "Con bấm ▶ để nghe lại giọng mình.";
      chu.querySelectorAll("span").forEach((s, i) => (s.className = r.o[i].dungCao && r.o[i].dungNhip ? "dung" : "sai"));
      const nhac = [];
      if (!coTieng.length) nhac.push("Máy chưa nghe thấy con hát. Con hát to hơn, gần máy hơn nhé.");
      else {
        if (r.deu) nhac.push("Con đang đọc đều một giọng. Nghe mẫu rồi hát lên cao, xuống thấp nhé.");
        const sai = c.filter((n, i) => !r.o[i].dungCao).map((n) => n[3]);
        if (sai.length && !r.deu) nhac.push("Chưa đúng cao độ ở: " + sai.join(", "));
        const nhanh = c.filter((n, i) => !r.o[i].dungNhip).map((n) => n[3]);
        if (nhanh.length) nhac.push("Chưa đủ nhịp (hát thiếu hoặc ngân chưa đủ) ở: " + nhanh.join(", "));
        if (bai.loi && loi == null) nhac.push("Máy chưa nghe rõ lời nên lần này không tính điểm lời ca.");
        if (!nhac.length) nhac.push("Con hát đúng cả câu. Hay lắm!");
      }
      cho.replaceChildren(
        el("p", { class: "phan-hoi " + (k.diem >= 8 ? "ok" : "no") }, `Máy chấm: ${k.diem}/10 – ${k.xep}`),
        el("ul", null, k.muc.map(([ten, d, t]) => el("li", null, `${ten}: ${d}/${t}`))),
        el("ul", null, nhac.map((t) => el("li", null, t))),
        el("p", { class: "nguon" }, "Máy chấm để con tập, có lúc chưa chính xác. Bố mẹ nghe lại và khen con nhé."));
      keuDungSai(k.diem >= 8);
    }
    const hop = el("div", { class: "khung mic hat" }, el("h3", null, (bai.loi ? "🎤 Con hát – " : "🎤 Con đọc nhạc – ") + bai.ten),
      el("p", null, "Chọn một câu, nghe mẫu, rồi bấm mic. Máy báo nốt đầu và đếm nhịp, sau đó con hát theo chữ sáng."),
      el("div", { class: "chips" }, nutCau), chu, el("p", { class: "hang" }, nutMau, nutHat, nghe), bao, cho);
    doi(0);
    return hop;
  }
  window.HAT = { khung, caoDo, chamNot, tongKet };
})();
