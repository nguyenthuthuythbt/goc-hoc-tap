// Khung bài Toán theo đúng bài 1: mỗi tệp toan-bNN.js chỉ soạn nội dung, khung này ráp thành 8 chặng.
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const tron = (ds) => ds.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const lay = (ds, n) => tron(ds).slice(0, n);
  const mot = (ds) => ds[r(0, ds.length - 1)];
  const so = (n) => (n >= 1000 ? String(n).replace(/\B(?=(\d{3})+$)/g, " ") : String(n));

  // ---------- các dạng câu (gt là lời giải thích, bắt buộc) ----------
  const chon = (q, dung, sai, gt, hinh) => ({ k: "chon", q, o: [String(dung), ...[...new Set(sai.map(String))].filter((x) => x !== String(dung))], a: 0, gt, hinh });
  const go = (q, a, gt, hinh) => ({ k: "go", q, a: [String(a)], gt, hinh });
  // chọn một số, tự sinh các số nhiễu gần đúng
  const chonSo = (q, dung, gt, nhieu = [], hinh) => {
    const s = new Set(nhieu.filter((x) => x !== dung && x >= 0));
    for (const d of tron([1, -1, 2, -2, 10, -10, 3, 5])) if (s.size < 3 && dung + d >= 0) s.add(dung + d);
    return chon(q, dung, [...s].slice(0, 3), gt, hinh);
  };
  const dauSS = (a, b) => (a > b ? ">" : a < b ? "<" : "=");
  const ss = (trai, a, phai, b, gt) => { const d = dauSS(a, b); return chon(`Điền dấu: ${trai} … ${phai}`, d, [">", "<", "="].filter((x) => x !== d), gt || `${trai} = ${a}, ${phai} = ${b}, mà ${a} ${d} ${b}.`); };
  const noi = (q, cap, gt) => ({ k: "noi", q, cap: cap.map((c) => c.map(String)), gt });
  const xep = (q, manh, gt) => ({ k: "xep", q, manh: manh.map(String), gt });
  const nhom = (q, ten, a, b, gt) => ({ k: "nhom", q, nhom: ten, muc: tron([...a.map((x) => [String(x), 0]), ...b.map((x) => [String(x), 1])]), gt });

  // ---------- hình vẽ ----------
  const svg = (w, h, ruot, ten) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" role="img" aria-label="${ten}">${ruot}</svg>`;
  const chuSvg = (x, y, t, co = 20) => `<text x="${x}" y="${y}" font-size="${co}" font-weight="700" text-anchor="middle">${t}</text>`;
  const net = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#24314f" stroke-width="3"/>`;
  const cham = (x, y, ten, tren = true) => `<circle cx="${x}" cy="${y}" r="5" fill="#e0343c"/>` + chuSvg(x, tren ? y - 12 : y + 26, ten);
  // đoạn thẳng có các điểm: ds = [[tên, vị trí theo cm]]
  const doan = (ds, ghi = true) => {
    const max = ds[ds.length - 1][1], X = (v) => 30 + (v / max) * 400;
    let s = net(X(0), 40, X(max), 40);
    ds.forEach(([t, v], i) => { s += cham(X(v), 40, t); if (ghi && i) s += chuSvg((X(v) + X(ds[i - 1][1])) / 2, 68, v - ds[i - 1][1] + " cm", 18); });
    return svg(460, 80, s, "Đoạn thẳng và các điểm");
  };
  const gocHinh = (doC, ten = "O") => {
    const x = 60, y = 130, a = (doC * Math.PI) / 180;
    return svg(230, 160, net(x, y, x + 140, y) + net(x, y, x + 120 * Math.cos(a), y - 120 * Math.sin(a)) + chuSvg(x - 16, y + 18, ten), "Một góc đỉnh " + ten);
  };
  const vongTron = (ghi) => svg(240, 220, `<circle cx="120" cy="110" r="90" fill="#eef6ff" stroke="#24314f" stroke-width="3"/>` + net(30, 110, 210, 110) + net(120, 110, 165, 32) + cham(120, 110, "O", false) + chuSvg(22, 104, "A") + chuSvg(220, 104, "B") + chuSvg(176, 28, "M") + (ghi ? chuSvg(75, 102, ghi, 18) : ""), "Hình tròn tâm O, đường kính AB, bán kính OM");
  const phan = (n, to = 1) => window.SIM.tron(n, to);
  const nhomVat = (vat, tong, hang) => window.SIM.nhom(vat, tong, 0, hang);
  const nhietKe = (t) => { const h = 20 + t * 2.4; return svg(120, 180, `<rect x="50" y="10" width="20" height="140" rx="10" fill="#fff" stroke="#24314f" stroke-width="3"/><rect x="54" y="${150 - h}" width="12" height="${h}" fill="#e0343c"/><circle cx="60" cy="155" r="18" fill="#e0343c" stroke="#24314f" stroke-width="3"/>` + chuSvg(98, 154 - h, "?", 22), "Nhiệt kế"); };

  const QUA = [
    [["🌻", "Hoa hướng dương"], ["🐞", "Bọ rùa may mắn"], ["🍭", "Kẹo mút cầu vồng"]],
    [["🧑‍🚀", "Huy hiệu phi công"], ["🛸", "Đĩa bay bí mật"], ["🌟", "Ngôi sao vàng"]],
    [["👑", "Vương miện nhà toán học"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]]
  ];
  // lấy n câu, xoay vòng qua các dạng, tránh trùng đề
  const rut = (ds, n) => {
    const out = [], da = new Set(), thu = tron(ds);
    for (let i = 0; out.length < n && i < n * 30; i++) {
      const c = thu[i % thu.length]();
      const khoa = c.q + JSON.stringify(c.cap || c.manh || c.muc || c.o || c.a) + (c.hinh || "");
      if (!da.has(khoa) || i > n * 20) { da.add(khoa); out.push(c); }
    }
    return out;
  };

  function bai(n, m) {
    const id = "toan-" + n, cu = window.BAI_HOC[id] || {};
    // đúng/sai: dùng chung cho câu hỏi và trò Thả diều
    const dsCau = (k) => lay(m.ds, k).map(([menhDe, dung, vi]) => chon("Đúng hay sai?  " + menhDe, dung ? "Đúng" : "Sai", [dung ? "Sai" : "Đúng"], vi));
    const tuongTac = () => tron((m.tt || []).map((f) => f()));
    const tatCa = [...m.de, ...m.vua];
    const soNN = (n % 2) + 1;
    const d = {
      mucTieu: m.mucTieu,
      khoiDong: {
        video: m.video ? `video/toan${n}-mo-bai` : cu.khoiDong && cu.khoiDong.video,
        truyen: m.truyen, hinh: m.hinh, cauHoi: m.hoi[0], goiY: m.hoi[1],
        doanNhanh: [rut(m.de, 1)[0]]
      },
      khamPha: {
        videos: m.video ? [["🖊️ Cô Cú Ohmin giảng bài", `video/toan${n}-giang.mp4`]] : cu.khamPha && cu.khamPha.videos,
        moPhong: (cu.khamPha && cu.khamPha.moPhong) || undefined,
        manh: m.manh.map(([icon, ten, y, hinh], i) => ({ icon, ten, y, hinh, thu: m.de[i % m.de.length]() }))
      },
      hieuBai: () => {
        const tt = tuongTac();
        return [...rut(m.de, 4), ...tt.slice(0, soNN + 1), ...dsCau(2), ...rut(m.vua, 3), { k: "mo", q: m.mo[0], goiY: m.mo[1] }];
      },
      thucHanh: { cau: () => tron([...rut(tatCa, 9), ...tuongTac().slice(0, 2), ...dsCau(1)]) },
      luyenTap: () => [...rut(m.de, 7), ...tuongTac(), ...rut(m.vua, 8), ...dsCau(2), ...rut(m.kho, 4)],
      videoNangCao: m.video ? [["🎬 Cô Cú bày bí quyết", `video/toan${n}-nang-cao.mp4`]] : cu.videoNangCao,
      baiTap: [
        { icon: "⭐", ten: "Ổ khoá vàng: câu đố khó", yeuCau: "Con đọc kĩ, làm ra nháp rồi mới trả lời.", goiY: ["Đề cho biết gì? Hỏi gì?", "Có phải làm hai bước không?"], cau: () => rut(m.kho, 5) },
        { icon: "🏠", ten: "Toán quanh em", yeuCau: "Bài hôm nay có ngay quanh con. Con giải rồi đi tìm thật nhé.", goiY: ["Đọc to đề một lần trước khi làm."], cau: () => m.doi.map((f) => f()) },
        { icon: "👨‍👩‍👦", ten: m.boMe[0], yeuCau: m.boMe[1], goiY: ["Con nói cách làm bằng lời của con."], kiem: m.boMe[2] }
      ],
      troChoi: {
        latThe: { ten: "Lật thẻ: tìm hai thẻ đi với nhau", cap: m.lat },
        thaDieu: { ten: "Thả diều: đúng hay sai?", chon: ["Đúng", "Sai"], cau: lay(m.ds, 8).map(([h, dung]) => [h, dung ? "Đúng" : "Sai"]) },
        banBong: cu.troChoi && cu.troChoi.banBong
      },
      thuThach: [
        { icon: "🌱", ten: "Ổ khoá đồng", muc: "Mức 1: Nắm chắc", xe: "🦉", dich: "🔓", cau: () => rut(m.de, 10), qua: QUA[0] },
        { icon: "🚀", ten: "Ổ khoá bạc", muc: "Mức 2: Vận dụng", xe: "🦉", dich: "🔓", cau: () => rut(m.vua, 10), qua: QUA[1] },
        { icon: "🏴‍☠️", ten: "Ổ khoá vàng", muc: "Mức 3: Câu đố", xe: "🦉", dich: "💰", cau: () => rut(m.kho, 10), qua: QUA[2] }
      ]
    };
    d.loiGiang = m.manh.map(([, ten, y]) => [ten, y]); // dùng để dựng video
    window.BAI_HOC[id] = d;
  }

  window.TOAN = { bai, r, tron, lay, mot, so, chon, go, chonSo, ss, dauSS, noi, xep, nhom, svg, chuSvg, net, cham, doan, gocHinh, vongTron, phan, nhomVat, nhietKe };
})();
