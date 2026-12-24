// Khung dựng nhanh một bài Tiếng Việt. Mỗi câu viết dạng ["câu hỏi","đáp án đúng","sai","sai"];
// câu đúng/sai viết ["câu", true|false]; câu khác viết nguyên đối tượng.
(function () {
  const C = (x) => !Array.isArray(x) ? x : typeof x[1] === "boolean" ? { k: "chon", q: x[0], o: ["Đúng", "Sai"], a: x[1] ? 0 : 1 } : { k: "chon", q: x[0], o: x.slice(1), a: 0 };
  window.TV_BAI = function (id, m) {
    window.BAI_HOC[id] = {
      mucTieu: m.mucTieu,
      khoiDong: { cauHoi: m.hoi[0], goiY: m.hoi.slice(1), doanNhanh: [C(m.doan)] },
      khamPha: { trangDoc: m.trang, tacGia: m.tacGia, tomTat: m.tomTat, luyenDoc: m.luyenDoc, tuNgu: m.tuNgu },
      hieuBai: m.hieu.map(C),
      thucHanh: { cau: m.hanh.map(C) },
      luyenTap: m.tap.map(C),
      baiTap: m.baiTap.map(([icon, ten, yeuCau, ...goiY]) => ({ icon, ten, yeuCau, goiY, kiem: ["Con nói (hoặc viết) đủ ý.", "Đầu câu viết hoa, cuối câu có dấu."] })),
      troChoi: { latThe: { ten: "Lật thẻ: ghép cặp", cap: m.lat }, thaDieu: m.dieu },
      kiemTra: m.thu.map(C)
    };
  };
})();
