// Cú Ohmin giảng bài trên bảng xanh. Bài giảng: window.OMIN_BAI[id] = [{noi, tieuDe, dong, hoi}]
// dong: [vế trái, vế phải, phần gạch chân] – các dấu "=" luôn thẳng cột như khi viết vở.
(function (g) {
  // Ohmin: ba dáng vẽ bằng Google Flow từ tranh Cú đội mũ tốt nghiệp: giảng (cầm thước), viết bảng, reo vui
  const hinh = () => `<div class="omin-than">${["chi", "viet", "khen"].map((d) => `<img class="d-${d}" src="img/omin-${d}.png" alt="${d === "chi" ? "Cú Ohmin" : ""}">`).join("")}<img class="d-chi khep" src="img/omin-chi-khep.png" alt=""><img class="d-khen khep" src="img/omin-khen-khep.png" alt=""></div>
<span class="omin-song" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><b class="omin-ten">Cô Ohmin</b>`;

  function khung(id, mon, { el, xong, keu }) {
    const bai = g.OMIN_BAI && g.OMIN_BAI[id];
    if (!bai) return null;
    let i = -1, am;
    const cu = el("div", { class: "omin-cu" });
    cu.innerHTML = hinh();
    const bang = el("div", { class: "omin-bang", "aria-live": "polite" });
    const loi = el("p", { class: "omin-loi" }, "Chào con, mình là Ohmin. Bấm nút để mình giảng bài nhé!");
    const nutTiep = el("button", { type: "button", class: "chinh" }, "▶ Nghe Ohmin giảng");
    nutTiep.onclick = () => giang(0); // chỉ gán một chỗ, tránh bấm một lần nhảy hai đoạn
    const nutLai = el("button", { type: "button", onclick: () => giang(i), hidden: true }, "🔁 Giảng lại");
    const hop = el("div", { class: "khung omin" }, el("h3", null, "🦉 Học cùng Ohmin"),
      el("div", { class: "omin-lop" }, cu, bang), loi, el("div", { class: "hang" }, nutTiep, nutLai));

    function noi(file) {
      if (am) am.pause();
      am = new Audio(`am/${file}.mp3`);
      am.onplaying = () => cu.classList.add("noi");
      am.onended = am.onpause = () => cu.classList.remove("noi");
      am.play().catch(() => {
        cu.classList.add("noi"); // chưa có file giọng: vẫn cử động trong lúc viết bảng
        setTimeout(() => cu.classList.remove("noi"), 3500);
      });
    }
    // viết từng dòng, dòng sau đợi dòng trước
    function viet(dong, tre) {
      return dong.map(([trai, phai, gach], k) => {
        const p = el("span", { class: "phai viet", style: `animation-delay:${tre + k * 1.1}s` });
        if (gach && phai.includes(gach)) {
          const [a, ...b] = phai.split(gach);
          p.append(a, el("u", null, gach), b.join(gach));
        } else p.textContent = phai;
        return [el("span", { class: "trai viet", style: `animation-delay:${tre + k * 1.1}s` }, trai), p];
      }).flat();
    }
    // cầm phấn: viên phấn chạy theo từng dòng đang viết, Ohmin quay sang viết bảng
    let hen = [];
    function cam() {
      hen.forEach(clearTimeout); hen = [];
      bang.querySelectorAll(".phan").forEach((p) => p.remove());
      const dong = [...bang.querySelectorAll(".phep .phai")];
      cu.classList.add("viet-bang");
      dong.forEach((d, k) => hen.push(setTimeout(() => {
        if (!d.isConnected) return;
        const b0 = bang.getBoundingClientRect(), r = d.getBoundingClientRect();
        const x = r.left - b0.left - bang.clientLeft, y = r.top - b0.top - bang.clientTop + r.height * .55;
        const phan = el("i", { class: "phan", "aria-hidden": "true" });
        bang.append(phan);
        phan.animate([{ transform: `translate(${x}px,${y}px) rotate(35deg)` }, { transform: `translate(${x + r.width * .5}px,${y - 12}px) rotate(35deg)` }, { transform: `translate(${x + r.width}px,${y}px) rotate(35deg)` }], { duration: 900, fill: "forwards" });
        hen.push(setTimeout(() => phan.remove(), 1050));
      }, (parseFloat(d.style.animationDelay) || 0) * 1000)));
      hen.push(setTimeout(() => cu.classList.remove("viet-bang"), dong.length * 1100 + 1800));
    }
    function giang(n) {
      i = n;
      const b = bai[i];
      loi.textContent = b.noi;
      nutLai.hidden = false;
      bang.replaceChildren(el("p", { class: "tieu viet" }, b.tieuDe), el("div", { class: "phep" }, viet(b.dong, 0.6)));
      noi(`omin/${id}-${i}`);
      cam();
      const het = i === bai.length - 1;
      nutTiep.textContent = het ? "↺ Học lại từ đầu" : "Tiếp theo ➜";
      nutTiep.onclick = () => giang(het ? 0 : i + 1);
      nutTiep.hidden = !!b.hoi;
      if (b.hoi) {
        const ds = el("div", { class: "chips" });
        b.hoi.chon.forEach(([chu, giai], k) => ds.append(el("button", { type: "button", onclick: () => {
          keu(k === b.hoi.dung);
          loi.textContent = giai;
          if (k !== b.hoi.dung) return;
          ds.remove();
          bang.querySelector(".phep").replaceChildren(...viet(b.hoi.viet, 0.2));
          cam();
          cu.classList.add("vui"); // reo vui khen con, rồi quay sang viết tiếp
          setTimeout(() => cu.classList.remove("vui"), 2600);
          nutTiep.hidden = false;
          xong();
        } }, chu)));
        bang.append(ds);
      }
    }
    return hop;
  }
  g.OMIN = { khung, hinh };
})(window);
