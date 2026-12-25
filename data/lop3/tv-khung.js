// Khung dựng nhanh một bài Tiếng Việt. Mỗi câu viết dạng ["câu hỏi","đáp án đúng","sai","sai"];
// câu đúng/sai viết ["câu", true|false]; câu khác viết nguyên đối tượng.
(function () {
  // Thêm giải thích và bằng chứng: phần tử cuối là { gt: "vì sao", bc: [số thứ tự câu trong bài đọc] }.
  const C = (x) => { const c = x[x.length - 1]; return Array.isArray(x) && c && typeof c === "object" ? { ...C0(x.slice(0, -1)), ...c } : C0(x); };
  const C0 = (x) => !Array.isArray(x) ? x : typeof x[1] === "boolean" ? { k: "chon", q: x[0], o: ["Đúng", "Sai"], a: x[1] ? 0 : 1 } : { k: "chon", q: x[0], o: x.slice(1), a: 0 };
  window.TV_BAI = function (id, m) {
    window.BAI_HOC[id] = {
      mucTieu: m.mucTieu,
      khoiDong: { video: m.video && `video/tv${id}-mo-bai`, cauHoi: m.hoi[0], goiY: m.hoi.slice(1), doanNhanh: [C(m.doan)] },
      khamPha: { trangDoc: m.trang, tacGia: m.tacGia, tomTat: m.tomTat, luyenDoc: m.luyenDoc, tuNgu: m.tuNgu },
      hieuBai: m.hieu.map(C),
      thucHanh: { cau: m.hanh.map(C) },
      luyenTap: m.tap.map(C),
      baiTap: m.baiTap.map(([icon, ten, yeuCau, ...goiY]) => ({ icon, ten, yeuCau, goiY, kiem: ["Con nói (hoặc viết) đủ ý.", "Đầu câu viết hoa, cuối câu có dấu."] })),
      troChoi: { latThe: { ten: "Lật thẻ: ghép cặp", cap: m.lat }, thaDieu: m.dieu },
      kiemTra: m.thuThach ? undefined : m.thu.map(C),
      thuThach: m.thuThach && m.thuThach.map((t) => ({ xe: "🦉", dich: "🔓", ...t, cau: t.cau.map(C) }))
    };
  };
})();
