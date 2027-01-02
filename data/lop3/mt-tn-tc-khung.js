// 02/01/2027: viết trọn một bài (Mĩ thuật, HĐTN, GDTC) trong một khối. Mỗi câu có "!vì sao" ở cuối.
// BAI_TRON(id, { mt:[3], hoi:[hỏi, gợi ý…], doan, manh:[[icon, tên, [ý], câu]×3], tap, lat, dieu:[tên, [chọn], [[câu, đáp án]×8]], hieu, hanh, mo:[hỏi, gợi ý], kho, viec:[icon, tên, yêu cầu, [gợi ý], [tự kiểm]], m1, m2, m3, ve?, moPhong?:[tên, ve] })
(function () {
  const C = (x) => {
    if (!Array.isArray(x)) return x;
    const c = x[x.length - 1], co = typeof c === "string" && c[0] === "!", gt = co ? c.slice(1) : undefined, y = co ? x.slice(0, -1) : x;
    return typeof y[1] === "boolean" ? { k: "chon", q: y[0], o: ["Đúng", "Sai"], a: y[1] ? 0 : 1, gt } : { k: "chon", q: y[0], o: y.slice(1), a: 0, gt };
  };
  const nhom = (q, gt, n, ...muc) => ({ k: "nhom", q, gt, nhom: n, muc: muc.flatMap((ds, i) => ds.map((x) => [x, i])) });
  const noi = (q, gt, ...cap) => ({ k: "noi", q, gt, cap }), xep = (q, gt, ...manh) => ({ k: "xep", q, gt, manh, cot: true });
  window.BAI_TRON = function (id, m) {
    window.MON_BAI(id, { mucTieu: m.mt, hoi: m.hoi, doan: C(m.doan), manh: m.manh.map(([i, t, y, c]) => [i, t, y, C(c)]), tap: m.tap.map(C), lat: m.lat, dieu: { ten: m.dieu[0], chon: m.dieu[1], cau: m.dieu[2] }, thu: m.m1.map(C) });
    if (!window.MON_THEM) return; // trang bố mẹ chỉ cần phần trên
    window.MON_THEM(id, { hieu: m.hieu, hanh: m.hanh, mo: m.mo, kho: m.kho, viec: m.viec, m1: [], m2: m.m2, m3: m.m3 });
    const b = window.BAI_HOC[id], goi = ([ten, ...a]) => (el, xong, keu) => window.VETAP[ten](el, xong, ...a.map((x) => (x === "keu" ? keu : typeof x === "function" ? x() : x)));
    if (m.ve) b.baiTap[1].ve = goi(m.ve);
    if (m.moPhong) b.khamPha.moPhong = [{ ten: m.moPhong[0], ve: goi(m.moPhong[1]) }];
  };
  window.BAI_TRON.H = nhom; window.BAI_TRON.O = noi; window.BAI_TRON.X = xep;
})();
