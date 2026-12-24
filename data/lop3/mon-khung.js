// Khung dựng bài các môn TNXH, Tin học, Công nghệ, Đạo đức, Âm nhạc.
// Câu: ["hỏi","đúng","sai","sai"] hoặc ["câu", true|false]; loại khác viết nguyên đối tượng.
(function () {
  const C = (x) => !Array.isArray(x) ? x : typeof x[1] === "boolean" ? { k: "chon", q: x[0], o: ["Đúng", "Sai"], a: x[1] ? 0 : 1 } : { k: "chon", q: x[0], o: x.slice(1), a: 0 };
  window.MON_BAI = function (id, m) {
    window.BAI_HOC[id] = {
      mucTieu: m.mucTieu,
      khoiDong: { cauHoi: m.hoi[0], goiY: m.hoi.slice(1), doanNhanh: [C(m.doan)] },
      khamPha: { manh: m.manh.map(([icon, ten, y, thu]) => ({ icon, ten, y, thu: C(thu) })) },
      luyenTap: m.tap.map(C),
      troChoi: { latThe: { ten: "Lật thẻ: ghép cặp", cap: m.lat }, thaDieu: m.dieu },
      kiemTra: m.thu.map(C)
    };
  };
  window.MON_NHOM = (q, ten, ...muc) => ({ k: "nhom", q, nhom: ten, muc: muc.flatMap((ds, i) => ds.map((x) => [x, i])) });
})();
