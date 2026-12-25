// Hình vẽ, mô phỏng, trò bắn bóng và thử thách 3 mức. Dùng chung cho các bài có hình.
(function (g) {
  const DOC = { 2: "hai", 3: "ba", 4: "tư", 5: "năm", 6: "sáu", 7: "bảy", 8: "tám", 9: "chín" };
  const doc1 = (n) => "Một phần " + DOC[n];

  // ---------- hình (trả về chuỗi SVG) ----------
  const svg = (w, h, ruot, ten) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${ten}">${ruot}</svg>`;
  const diemTron = (a, r) => [70 + r * Math.sin(a), 70 - r * Math.cos(a)];
  // to: số phần được tô; lech: chia không bằng nhau
  function tron(n, to = 1, lech = false) {
    if (n === 1) return svg(140, 140, '<circle cx="70" cy="70" r="64" fill="#e8a33d" stroke="#8a5311" stroke-width="5"/><circle cx="70" cy="70" r="44" fill="none" stroke="#8a5311" stroke-width="3" stroke-dasharray="10 7"/><text x="70" y="85" font-size="44" text-anchor="middle">🌸</text>', "Một chiếc bánh nướng");
    let goc = Array.from({ length: n + 1 }, (_, i) => (i / n) * 2 * Math.PI);
    if (lech) goc = goc.map((a, i) => (i === 1 ? a * 1.7 : a));
    let s = "";
    for (let i = 0; i < n; i++) {
      const [x1, y1] = diemTron(goc[i], 64), [x2, y2] = diemTron(goc[i + 1], 64);
      s += `<path d="M70 70 L${x1} ${y1} A64 64 0 ${goc[i + 1] - goc[i] > Math.PI ? 1 : 0} 1 ${x2} ${y2}Z" fill="${i < to ? "#ff8a3d" : "#fff"}" stroke="#233" stroke-width="2.5"/>`;
    }
    return svg(140, 140, s, `Hình tròn chia ${n} phần, tô ${to} phần`);
  }
  function chuNhat(n, to = 1, lech = false) {
    const rong = Array.from({ length: n }, (_, i) => (lech && i === 0 ? 2.2 : 1)), tong = rong.reduce((a, b) => a + b);
    let x = 4, s = "";
    rong.forEach((r, i) => {
      const w = (192 * r) / tong;
      s += `<rect x="${x}" y="4" width="${w}" height="72" fill="${i < to ? "#3aa8ff" : "#fff"}" stroke="#233" stroke-width="2.5"/>`;
      x += w;
    });
    return svg(200, 80, s, `Hình chữ nhật chia ${n} phần, tô ${to} phần`);
  }
  // tong đồ vật xếp thành hàng, mỗi nhóm cot cái; khoanh một nhóm
  function nhom(vat, tong, khoanh, cot = 6) {
    const w = cot * 34 + 12, h = Math.ceil(tong / cot) * 36 + 12;
    let s = "";
    for (let i = 0; i < tong; i++) s += `<text x="${23 + (i % cot) * 34}" y="${34 + Math.floor(i / cot) * 36}" font-size="26" text-anchor="middle">${vat}</text>`;
    if (khoanh) {
      const hang = Math.ceil(khoanh / cot);
      s += `<rect x="6" y="6" width="${Math.min(khoanh, cot) * 34}" height="${hang * 36}" rx="18" fill="none" stroke="#e0343c" stroke-width="3.5"/>`;
    }
    return svg(w, h, s, `${tong} đồ vật, khoanh ${khoanh} cái`);
  }
  // nhiều hình đặt cạnh nhau, có chữ A, B, C, D
  const boHinh = (ds) => `<div class="bo-hinh">${ds.map((h, i) => `<figure>${h}<figcaption>Hình ${"ABCD"[i]}</figcaption></figure>`).join("")}</div>`;

  // viết "1/4" thành một phần tư dạng đứng
  function chu(s) {
    const manh = String(s).split(/(\b1\/[2-9]\b)/);
    return manh.map((m, i) => {
      if (!(i % 2)) return m;
      const e = document.createElement("span");
      e.className = "ps";
      e.setAttribute("aria-label", doc1(+m[2]));
      e.innerHTML = `<span>1</span><span>${m[2]}</span>`;
      return e;
    });
  }

  // ---------- mô phỏng 1: máy cắt bánh ----------
  function catBanh(el, xong) {
    let n = 2, hinh = "tron", to = 0;
    const san = el("div", { class: "san", "aria-live": "polite" });
    function ve() {
      san.innerHTML = hinh === "tron" ? tron(n, to) : chuNhat(n, to);
      san.firstChild.classList.add("to-bam");
      san.append(el("p", { class: "noi-to" }, to
        ? [`Em đã tô 1 trong ${n} phần bằng nhau. Đó là `, el("b", null, doc1(n).toLowerCase()), ", viết là ", chu("1/" + n), "."]
        : `Bánh đã cắt thành ${n} phần bằng nhau. Bấm vào bánh để lấy 1 phần.`));
    }
    san.addEventListener("click", (e) => { if (e.target.closest("svg")) { to = to ? 0 : 1; ve(); xong(); } });
    const soPhan = el("div", { class: "chips" }, [2, 3, 4, 5, 6, 7, 8, 9].map((i) => el("button", { type: "button", onclick: (e) => {
      n = i; to = 0; ve();
      soPhan.querySelectorAll("button").forEach((b) => b.classList.remove("chon")); e.currentTarget.classList.add("chon");
    } }, String(i))));
    soPhan.firstChild.classList.add("chon");
    ve();
    return el("div", { class: "mo-phong" },
      el("p", null, el("b", null, "1. Chọn số phần muốn cắt:")), soPhan,
      el("div", { class: "chips" }, [["tron", "🥮 Bánh tròn"], ["cn", "🍫 Thanh sô-cô-la"]].map(([k, t]) => el("button", { type: "button", onclick: () => { hinh = k; to = 0; ve(); } }, t))),
      san);
  }

  // ---------- mô phỏng 2: chia cam vào đĩa ----------
  function chiaCam(el, xong) {
    const san = el("div", { "aria-live": "polite" });
    function chia(n) {
      const dia = Array.from({ length: n }, () => el("div", { class: "dia" }));
      const bao = el("p", { class: "noi-to" }, "Đang chia từng quả…");
      san.replaceChildren(el("div", { class: "dia-hang" }, dia), bao);
      let i = 0;
      (function tha() {
        if (!san.contains(bao)) return;
        dia[i % n].append(el("span", { class: "qua-roi" }, "🍊"));
        if (++i < 12) return setTimeout(tha, 180);
        dia[0].classList.add("sang");
        bao.replaceChildren(`Chia 12 quả cam thành ${n} phần bằng nhau. `, ...[chu("1/" + n)].flat(), ` số quả cam là `, el("b", null, `${12 / n} quả`), `.  Phép tính: 12 : ${n} = ${12 / n}.`);
        xong();
      })();
    }
    return el("div", { class: "mo-phong" }, el("p", null, el("b", null, "Có 12 quả cam. Em muốn chia vào mấy đĩa?")),
      el("div", { class: "chips" }, [2, 3, 4, 6].map((n) => el("button", { type: "button", onclick: () => chia(n) }, n + " đĩa"))), san);
  }

  // ---------- trò bắn bóng ----------
  function banBong(el, keu, xong) {
    const khung = el("div", { class: "khung" });
    function choi() {
      let vong = 0, diem = 0;
      const san = el("div");
      function hien() {
        if (vong === 8) {
          san.replaceChildren(el("div", { class: "diem-to" }, `${diem}/8`), el("p", null, el("button", { type: "button", class: "chinh", onclick: choi }, "Chơi lại")));
          return xong();
        }
        const dung = 2 + Math.floor(Math.random() * 8);
        const so = [dung];
        while (so.length < 4) { const x = 2 + Math.floor(Math.random() * 8); if (!so.includes(x)) so.push(x); }
        so.sort(() => Math.random() - 0.5);
        let khoa = false;
        const troi = el("div", { class: "troi-bong" }, so.map((n, i) => el("button", { type: "button", class: "bong b" + i, onclick: (e) => {
          if (khoa) return; khoa = true;
          const ok = n === dung;
          if (ok) diem++;
          keu(ok);
          e.currentTarget.classList.add(ok ? "no-bong" : "truot");
          setTimeout(() => { vong++; hien(); }, 700);
        } }, chu("1/" + n))));
        san.replaceChildren(el("p", { class: "cau-hoi" }, `${vong + 1}/8. Bắn quả bóng ghi: “${doc1(dung)}”`), troi);
      }
      khung.replaceChildren(el("h3", null, "🎈 Trò chơi 3: Bắn bóng bay"), san);
      hien();
    }
    choi();
    return khung;
  }

  // ---------- thử thách 3 mức, mỗi mức một trò và một hộp quà ----------
  function thuThach(ds, { el, boCau, id, doc, ghi, keu, xong }) {
    const hop = el("div");
    const dat = (i) => doc(`${id}:muc${i}:dat`);
    function sanh() {
      const qua = doc("qua") || [];
      hop.replaceChildren(
        el("p", { class: "goi-sach" }, "30 câu, chia 3 chặng. Đúng từ 8/10 câu thì mở được hộp quà và sang chặng sau."),
        el("div", { class: "grid cac-chang" }, ds.map((m, i) => {
          const khoa = i > 0 && !dat(i - 1), diem = doc(`${id}:muc${i}`);
          return el("button", { type: "button", class: "chang c" + i, disabled: khoa, onclick: () => choi(i) },
            el("span", { class: "mon-icon" }, khoa ? "🔒" : m.icon), el("strong", null, m.ten), el("small", null, m.muc),
            el("small", null, diem != null ? `Điểm lần đầu: ${diem}/10` : "10 câu"));
        })),
        el("div", { class: "khung" }, el("h3", null, "🎒 Túi quà của em"),
          el("div", { class: "tui" }, qua.length ? qua.map((q) => el("span", null, q)) : "Chưa có quà nào. Vượt chặng 1 để mở hộp đầu tiên!")));
    }
    function choi(i) {
      const m = ds[i];
      let dung = 0;
      const xe = el("span", { class: "xe" }, m.xe);
      const duong = el("div", { class: "duong c" + i }, xe, el("span", { class: "dich" }, m.dich));
      const qua = el("div");
      hop.replaceChildren(
        el("p", null, el("button", { type: "button", onclick: sanh }, "← Ba chặng")),
        el("h3", null, `${m.icon} ${m.ten} · ${m.muc}`), duong,
        boCau(m.cau, {
          khoa: `${id}:muc${i}`,
          traLoi: (ok) => { if (ok) xe.style.left = Math.min(86, ++dung * 8.6) + "%"; },
          batDau: () => { dung = 0; xe.style.left = "0%"; qua.replaceChildren(); },
          xongHet: (soDung) => {
            const d = ds.map((_, j) => doc(`${id}:muc${j}`));
            if (d.every((x) => x != null) && doc(id + ":kiemTra") == null) ghi(id + ":kiemTra", Math.round((d[0] + d[1] + d[2]) / 3 * 10) / 10);
            if (soDung < 8) return qua.replaceChildren(el("p", { class: "goi-sach" }, `Em đúng ${soDung}/10. Cần 8 câu để mở quà. Bấm “Làm lại” nhé!`));
            ghi(`${id}:muc${i}:dat`, true);
            if (d.every((_, j) => dat(j))) xong();
            moQua(qua, m);
          }
        }),
        qua);
    }
    function moQua(cho, m) {
      let da = false;
      const hang = el("div", { class: "hop-qua" }, [0, 1, 2].map(() => el("button", { type: "button", "aria-label": "Hộp quà", onclick: (e) => {
        if (da) return; da = true;
        const q = m.qua[Math.floor(Math.random() * m.qua.length)];
        e.currentTarget.textContent = q[0]; e.currentTarget.classList.add("mo");
        const tui = doc("qua") || [];
        ghi("qua", [...tui, q[0]].slice(-60));
        keu(true);
        cho.append(el("p", { class: "noi-to" }, `🎉 Em được ${q[1]}! ${q[0]}`), el("p", null, el("button", { type: "button", class: "chinh", onclick: sanh }, "Về ba chặng")));
      } }, "🎁")));
      cho.replaceChildren(el("p", { class: "cau-hoi" }, "Chọn một hộp quà bí mật:"), hang);
      cho.scrollIntoView({ block: "nearest" });
    }
    sanh();
    return hop;
  }

  g.SIM = { tron, chuNhat, nhom, boHinh, chu, doc1, catBanh, chiaCam, banBong, thuThach };
})(window);
