// Bổ sung cho bài Tiếng Việt đã có: giải thích + bằng chứng cho từng câu, và Thử thách 30 câu (3 chặng × 10).
// TV_THEM("1-2", { hieu:[["vì sao", số câu bằng chứng…], …], hanh, tap, thu, m1:[4 câu], m2:[10 câu], m3:[10 câu] })
// Chặng 1 = 6 câu "thu" có sẵn + 4 câu m1. Câu "mo" (trả lời tự do) để null.
(function () {
  const g0 = (gt, bc) => ({ gt, ...(bc.length ? { bc } : {}) });
  window.TV_CAU = {
    c: (q, o, gt, ...bc) => ({ k: "chon", q, o, a: 0, ...g0(gt, bc) }),
    d: (q, dung, gt, ...bc) => ({ k: "chon", q, o: ["Đúng", "Sai"], a: dung ? 0 : 1, ...g0(gt, bc) }),
    x: (q, manh, gt, ...bc) => ({ k: "xep", q, manh, ...(manh.some((m) => m.length > 24) ? { cot: true } : {}), ...g0(gt, bc) }),
    n: (q, cap, gt) => ({ k: "noi", q, cap, gt }),
    h: (q, nhom, a, b, gt) => ({ k: "nhom", q, nhom, muc: [...a.map((v) => [v, 0]), ...b.map((v) => [v, 1])], gt }),
    g: (q, a, gt, ...bc) => ({ k: "go", q, a, ...g0(gt, bc) })
  };
  const QUA = [["🪁", "Cánh diều"], ["🐟", "Cá vàng"], ["🌻", "Hoa hướng dương"], ["🚲", "Xe đạp thần tốc"], ["🎒", "Cặp sách mới"], ["🌟", "Ngôi sao vàng"], ["👑", "Vương miện nhà văn nhí"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]];
  window.TV_THEM = function (id, m) {
    const b = window.BAI_HOC[id];
    const gan = (ds, gt) => gt && ds.forEach((c, i) => { if (gt[i]) { const [t, ...bc] = gt[i]; c.gt = t; if (bc.length) c.bc = bc; } });
    gan(b.hieuBai, m.hieu); gan(b.thucHanh.cau, m.hanh); gan(b.luyenTap, m.tap); gan(b.kiemTra, m.thu);
    b.thuThach = [["🌱", "Ổ khoá đồng", "Mức 1: Nắm chắc", "🔓", [...b.kiemTra, ...m.m1]], ["🚀", "Ổ khoá bạc", "Mức 2: Vận dụng", "🔓", m.m2], ["🏴‍☠️", "Ổ khoá vàng", "Mức 3: Câu đố", "💰", m.m3]]
      .map(([icon, ten, muc, dich, cau], i) => ({ icon, ten, muc, xe: "🦉", dich, qua: QUA.slice(i * 3, i * 3 + 3), cau }));
    delete b.kiemTra;
  };
})();
