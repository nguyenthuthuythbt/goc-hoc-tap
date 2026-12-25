// Nâng bài TNXH, Tin học, Công nghệ, Đạo đức lên đủ 8 chặng như Toán và Tiếng Việt, không sửa tệp bài gốc.
// Câu viết gọn: ["hỏi","đúng","sai","sai","!vì sao"] hoặc ["mệnh đề", true|false, "!vì sao"].
// MON_THEM(id, { gk, gm:[3], gt:[theo luyenTap], gu:[theo kiemTra], hieu, hanh, mo:[hỏi, gợi ý], kho, viec:[icon, tên, yêu cầu, [gợi ý], [tự kiểm]], dieu:[thêm cho đủ 8], m1, m2, m3 })
(function () {
  const C = (x) => {
    if (!Array.isArray(x)) return x;
    const co = typeof x[x.length - 1] === "string" && x[x.length - 1][0] === "!", gt = co ? x[x.length - 1].slice(1) : undefined, y = co ? x.slice(0, -1) : x;
    return typeof y[1] === "boolean" ? { k: "chon", q: y[0], o: ["Đúng", "Sai"], a: y[1] ? 0 : 1, gt } : { k: "chon", q: y[0], o: y.slice(1), a: 0, gt };
  };
  window.MT = {
    X: (q, gt, ...manh) => ({ k: "xep", q, gt, manh, cot: true }),
    O: (q, gt, ...cap) => ({ k: "noi", q, gt, cap }),
    H: (q, gt, nhom, ...muc) => ({ k: "nhom", q, gt, nhom, muc: muc.flatMap((ds, i) => ds.map((x) => [x, i])) })
  };
  const QUA = [["🪁", "Cánh diều"], ["🐟", "Cá vàng"], ["🌻", "Hoa hướng dương"], ["🚲", "Xe đạp thần tốc"], ["🔭", "Kính thiên văn"], ["🌟", "Ngôi sao vàng"], ["👑", "Vương miện nhà thông thái"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]];
  window.MON_THEM = function (id, m) {
    const b = window.BAI_HOC[id];
    const gan = (ds, gt) => (gt || []).forEach((t, i) => { if (t && ds[i]) ds[i].gt = t; });
    gan(b.khoiDong.doanNhanh, [m.gk]); gan(b.khamPha.manh.map((x) => x.thu), m.gm); gan(b.luyenTap, m.gt); gan(b.kiemTra, m.gu);
    const mo = { k: "mo", q: m.mo[0], goiY: m.mo[1] };
    b.hieuBai = [...m.hieu.map(C), mo];
    b.thucHanh = { cau: m.hanh.map(C) };
    const [icon, ten, yeuCau, goiY, kiem] = m.viec;
    b.baiTap = [
      { icon: "⭐", ten: "Thử tài thám tử", yeuCau: "Con đọc kĩ tình huống, nghĩ xem vì sao rồi mới chọn.", goiY: ["Câu chuyện hỏi điều gì?", "Con nhớ lại phần Khám phá."], cau: m.kho.map(C) },
      { icon, ten, yeuCau, goiY, kiem }
    ];
    const d = b.troChoi.thaDieu; d.cau = [...d.cau, ...(m.dieu || [])].slice(0, 8);
    b.thuThach = [["🌱", "Ổ khoá đồng", "Mức 1: Nắm chắc", "🔓", [...b.kiemTra, ...m.m1.map(C)]], ["🚀", "Ổ khoá bạc", "Mức 2: Vận dụng", "🔓", m.m2.map(C)], ["🏴‍☠️", "Ổ khoá vàng", "Mức 3: Câu đố", "💰", m.m3.map(C)]]
      .map(([icon, ten, muc, dich, cau], i) => ({ icon, ten, muc, xe: "🦉", dich, qua: QUA.slice(i * 3, i * 3 + 3), cau }));
    delete b.kiemTra;
  };
  // Bài nào dựng xong video thì thêm mã vào đây: [mở bài, giảng bài]
  window.MON_VIDEO = function (ds) {
    ds.forEach((id) => {
      const b = window.BAI_HOC[id], t = "video/" + id;
      if (!b) return;
      b.khoiDong.video = t + "-mo-bai";
      b.khamPha.videos = [["🖊️ Cô Cú Ohmin giảng bài", t + "-giang.mp4"], ...(b.khamPha.videos || [])];
    });
  };
})();
