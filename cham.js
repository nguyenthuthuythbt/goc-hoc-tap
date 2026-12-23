// Máy chấm bài viết theo quy tắc. Chấm được hình thức (số câu, chữ hoa, dấu câu, chính tả theo quy tắc),
// KHÔNG hiểu nghĩa. Điểm máy là điểm tạm, giáo viên xem lại.
(function (g) {
  const THANH = /[̣̀́̃̉]/g;
  const boThanh = (s) => s.normalize("NFD").replace(THANH, "").normalize("NFC");
  const AM_TIET = /^(ngh|ng|nh|ch|gh|gi|kh|ph|th|tr|qu|[bcdđghklmnpqrstvx])?[aăâeêioôơuưy]{1,3}(ch|ng|nh|[cmnpt])?$/;
  const tachTieng = (s) => s.normalize("NFC").split(/[^\p{L}\p{M}]+/u).filter(Boolean);

  // Trả về lời nhắc nếu tiếng sai, ngược lại null.
  function loiTieng(tieng) {
    const t = tieng.toLowerCase().normalize("NFC");
    const k = boThanh(t);
    const iee = "[ieêy]";
    if (new RegExp("^k(?!h)(?!" + iee + ")").test(k)) return `“${tieng}”: trước chữ này viết c, không viết k`;
    if (new RegExp("^c(?!h)" + iee).test(k)) return `“${tieng}”: trước i, e, ê, y viết k`;
    if (/^ngh(?![ieê])/.test(k)) return `“${tieng}”: ngh chỉ đứng trước i, e, ê`;
    if (/^ng(?!h)[ieê]/.test(k)) return `“${tieng}”: trước i, e, ê viết ngh`;
    if (/^gh(?![ieê])/.test(k)) return `“${tieng}”: gh chỉ đứng trước i, e, ê`;
    if (/^g[eê]/.test(k)) return `“${tieng}”: trước e, ê viết gh`;
    if (!AM_TIET.test(k) || (t.normalize("NFD").match(THANH) || []).length > 1) return `“${tieng}”: em xem lại chữ này`;
    return null;
  }
  const loiChinhTa = (s) => [...new Set(tachTieng(s).map(loiTieng).filter(Boolean))];
  const tron1 = (x) => Math.round(Math.max(0, Math.min(10, x)) * 10) / 10;
  const muc = (ten, dat, toiDa) => ({ ten, dat: tron1(dat), toiDa });
  const tong = (ds, loi) => ({ diem: tron1(ds.reduce((a, m) => a + m.dat, 0)), muc: ds, loi });

  // Đoạn 2 – 3 câu
  function chamDoan(bai, { min = 2, max = 3, tuKhoa = [] } = {}) {
    const s = bai.normalize("NFC").trim();
    const cau = (s.match(/[^.!?…\n]+[.!?…]*/g) || []).map((x) => x.trim()).filter((x) => tachTieng(x).length);
    const loi = loiChinhTa(s);
    const tieng = tachTieng(s);
    if (tieng.length < 6 || tieng.filter(loiTieng).length > tieng.length / 2) return { diem: 0, muc: [], loi: ["Em viết thành câu có nghĩa, mỗi câu ít nhất vài từ."] };
    const du = cau.filter((c) => tachTieng(c).length >= 4).length;
    const hoa = cau.filter((c) => /^[^\p{L}]*\p{Lu}/u.test(c)).length;
    const dau = cau.filter((c) => /[.!?…]$/.test(c)).length;
    if (hoa < cau.length) loi.push("Chữ đầu mỗi câu phải viết hoa.");
    if (dau < cau.length) loi.push("Cuối mỗi câu phải có dấu chấm (hoặc ? !).");
    if (/\s[,.!?:;]/.test(s)) loi.push("Không để dấu cách trước dấu câu.");
    if (/[,.!?:;]\p{L}/u.test(s)) loi.push("Sau dấu câu phải có một dấu cách.");
    if (du < min) loi.push(`Em cần viết ít nhất ${min} câu, mỗi câu từ 4 tiếng trở lên.`);
    if (cau.length > max) loi.push(`Bài yêu cầu ${min} – ${max} câu.`);
    const dungY = !tuKhoa.length || tieng.some((t) => tuKhoa.includes(t.toLowerCase()));
    if (!dungY) loi.push("Bài viết chưa thấy nói đúng chủ đề.");
    const soLoiChu = loiChinhTa(s).length;
    return tong([
      muc("Đủ số câu", (3 * Math.min(du, min)) / min - (cau.length > max ? 1 : 0), 3),
      muc("Viết hoa đầu câu", (2 * hoa) / cau.length, 2),
      muc("Dấu câu", (2 * dau) / cau.length - (/\s[,.!?:;]|[,.!?:;]\p{L}/u.test(s) ? 0.5 : 0), 2),
      muc("Chính tả", 2 - soLoiChu * 0.5, 2),
      muc("Đúng chủ đề", dungY ? 1 : 0, 1)
    ], loi);
  }

  // Tìm từ bắt đầu bằng từng chữ: o = { c: "cá, cặp sách", k: "kẹo, kính" }
  function chamTu(o, { chu = ["c", "k"], can = 4 } = {}) {
    const loi = [], thay = new Set();
    const ds = chu.map((ch) => {
      let dung = 0;
      for (const tu of (o[ch] || "").normalize("NFC").split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean)) {
        const tieng = tachTieng(tu), khoa = tu.toLowerCase();
        const batDau = (t) => { const k = boThanh(t.toLowerCase()); return k.startsWith(ch) && !k.startsWith(ch + "h"); };
        const sai = tieng.map(loiTieng).filter(Boolean);
        if (sai.length) loi.push(...sai);
        else if (!tieng.some(batDau)) loi.push(`“${tu}” không có tiếng bắt đầu bằng ${ch}`);
        else if (thay.has(khoa)) loi.push(`“${tu}” bị viết lặp`);
        else dung++;
        thay.add(khoa);
      }
      if (dung < can) loi.push(`Chữ ${ch}: mới đúng ${Math.min(dung, can)}/${can} từ`);
      return muc(`Từ có chữ ${ch}`, (10 / chu.length) * (Math.min(dung, can) / can), 10 / chu.length);
    });
    return tong(ds, loi);
  }

  // Các ô trả lời ngắn: o = ["bãi biển", "nhặt vỏ sò", "xây lâu đài cát"]
  function chamO(o, { ten, diem }) {
    const loi = [], thay = new Set();
    const ds = ten.map((t, i) => {
      const v = (o[i] || "").normalize("NFC").trim(), tieng = tachTieng(v);
      let d = diem[i];
      if (tieng.length < 2) { d = 0; loi.push(`${t}: em viết ít nhất 2 tiếng`); }
      else if (thay.has(v.toLowerCase())) { d = 0; loi.push(`${t}: trùng với ô khác`); }
      else {
        const sai = loiChinhTa(v);
        d -= sai.length;
        loi.push(...sai);
      }
      thay.add(v.toLowerCase());
      return muc(t, Math.max(0, d), diem[i]);
    });
    return tong(ds, loi);
  }

  // Chính tả: so từng chữ với bài mẫu (phân biệt hoa thường và dấu thanh).
  function chamChinhTa(mau, bai) {
    const tach = (s) => s.normalize("NFC").replace(/[.,!?:;…"“”()–]/g, " ").split(/\s+/).filter(Boolean);
    const a = tach(mau), b = tach(bai);
    const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const chu = [];
    for (let i = 0, j = 0; i < a.length || j < b.length;) {
      if (i < a.length && j < b.length && a[i] === b[j]) { chu.push([a[i], "dung"]); i++; j++; }
      else if (j < b.length && (i === a.length || L[i][j + 1] >= L[i + 1][j])) { chu.push([b[j], "sai"]); j++; }
      else { chu.push([a[i], "thieu"]); i++; }
    }
    return { diem: tron1((10 * L[0][0]) / Math.max(a.length, b.length, 1)), dung: L[0][0], tong: a.length, chu };
  }

  g.CHAM = { loiTieng, loiChinhTa, chamDoan, chamTu, chamO, chamChinhTa };
})(typeof window !== "undefined" ? window : globalThis);
