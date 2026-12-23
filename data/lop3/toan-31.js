// Toán 3 – Bài 31: Gam (SGK tập một, trang 87–88). Luyện tập và kiểm tra tạo số mới mỗi lần làm.
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const chuc = (a, b) => r(a, b) * 10;
  const so = (q, a, gt) => ({ k: "go", q, a: [String(a)], donVi: "g", gt });
  const chon = (q, dung, ...sai) => ({ k: "chon", q, o: [dung, ...sai], a: 0 });

  const cong = () => { const a = chuc(10, 40), b = chuc(10, 40); return so(`Tính: ${a} g + ${b} g = … g`, a + b); };
  const tru = () => { const a = chuc(50, 90), b = chuc(10, 40); return so(`Tính: ${a} g − ${b} g = … g`, a - b); };
  const nhan = () => { const a = r(11, 49), b = r(2, 5); return so(`Tính: ${a} g × ${b} = … g`, a * b); };
  const chia = () => { const b = r(2, 9), c = r(5, 12); return so(`Tính: ${b * c} g : ${b} = … g`, c); };
  const can = () => { const q = [500, 200, 100, 50, 20].sort(() => Math.random() - 0.5).slice(0, 3);
    return so(`⚖️ Cân thăng bằng. Một đĩa có gói hàng, đĩa kia có các quả cân ${q.map((x) => x + " g").join(", ")}. Gói hàng nặng … g`, q[0] + q[1] + q[2]); };
  const doi = () => { const t = r(1, 9) * 100; return so(`1 kg − ${t} g = … g`, 1000 - t, "Đổi 1 kg = 1 000 g rồi trừ."); };
  const soSanh = () => { const n = r(1, 9) * 100 + [-50, 0, 50][r(0, 2)];
    const dau = n > 1000 ? ">" : n < 1000 ? "<" : "=";
    return { k: "chon", q: `Điền dấu: ${n} g … 1 kg`, o: [">", "<", "="], a: [">", "<", "="].indexOf(dau) }; };
  const loiVan1 = () => { const a = chuc(15, 45), n = r(2, 4); return so(`Mỗi hộp sữa chua nặng ${a} g. ${n} hộp như thế nặng … g`, a * n, `Lấy ${a} × ${n}.`); };
  const loiVan2 = () => { const b = r(2, 6), m = r(3, 9) * 10; return so(`${b} gói bánh như nhau nặng ${b * m} g. Một gói nặng … g`, m, `Lấy ${b * m} : ${b}.`); };
  const haiBuoc = () => { const a = chuc(20, 40), them = chuc(5, 15);
    return so(`Quả táo nặng ${a} g, quả lê nặng hơn quả táo ${them} g. Cả hai quả nặng … g`, a + a + them, `Quả lê nặng ${a + them} g, rồi cộng với ${a} g.`); };
  const uocLuong = () => [
    chon("Vật nào nặng khoảng 5 g?", "một chiếc bút chì", "một quả dưa hấu", "một bao gạo"),
    chon("Quả táo nặng khoảng bao nhiêu?", "200 g", "2 g", "20 kg"),
    chon("Con gà trưởng thành nặng khoảng bao nhiêu?", "2 kg", "2 g", "200 kg"),
    chon("Em cân bao gạo lớn bằng đơn vị nào cho hợp?", "ki-lô-gam (kg)", "gam (g)", "mét (m)")
  ];

  window.BAI_HOC["toan-31"] = {
    mucTieu: ["Biết gam là đơn vị đo khối lượng, viết tắt là g.", "Nhớ 1 kg = 1 000 g.", "Đọc được cân đĩa, cân đồng hồ.", "Tính và giải toán với số đo gam."],
    khoiDong: {
      cauHoi: "Gói muối nhỏ nhẹ hơn 1 kg. Làm sao nói được nó nặng bao nhiêu?",
      goiY: ["Cần một đơn vị bé hơn ki-lô-gam.", "Em đã thấy chữ “g” trên gói bánh.", "Em sẽ đặt lên cân để xem."],
      doanNhanh: [chon("Vật nào nhẹ hơn 1 kg?", "🍬 một cái kẹo", "🧍 một người lớn", "🚲 một chiếc xe đạp")]
    },
    khamPha: {
      manh: [
        { icon: "⚖️", ten: "Gam là gì?", y: ["Gam là một đơn vị đo khối lượng.", "Gam viết tắt là g.", "Các quả cân nhỏ: 1 g, 2 g, 5 g, 10 g, 20 g, 50 g, 100 g, 200 g, 500 g."], thu: chon("“Hai trăm gam” viết là:", "200 g", "200 kg", "2 g") },
        { icon: "🔁", ten: "Ki-lô-gam và gam", y: ["1 kg = 1 000 g", "1 000 g = 1 kg", "Hai quả cân 500 g nặng bằng 1 kg."], thu: so("2 quả cân 500 g nặng tất cả … g", 1000) },
        { icon: "👀", ten: "Đọc cân", y: ["Cân đĩa thăng bằng: cộng các quả cân ở một đĩa, ra khối lượng vật ở đĩa kia.", "Cân đồng hồ: xem kim chỉ vào số nào."], thu: so("Đĩa bên kia có quả cân 100 g và 50 g, cân thăng bằng. Vật nặng … g", 150) }
      ]
    },
    hieuBai: [
      chon("Gam dùng để đo gì?", "Khối lượng (nặng, nhẹ)", "Độ dài", "Thời gian"),
      so("1 kg = … g", 1000),
      { k: "xep", q: "Sắp xếp từ nhẹ đến nặng.", manh: ["5 g", "200 g", "900 g", "1 kg"] },
      chon("Cân đĩa lệch xuống bên trái. Bên nào nặng hơn?", "Bên trái", "Bên phải", "Bằng nhau"),
      { k: "mo", q: "Vì sao khi tính 1 kg − 300 g, em phải đổi 1 kg ra gam trước?", goiY: "Vì chỉ cộng, trừ được hai số đo khi chúng cùng một đơn vị. 1 kg = 1 000 g, nên 1 000 g − 300 g = 700 g." }
    ],
    thucHanh: { cau: () => [can(), can(), soSanh(), doi(), { k: "noi", q: "Nối hai cách viết bằng nhau.", cap: [["1 kg", "1 000 g"], ["500 g + 100 g", "600 g"], ["200 g × 2", "400 g"], ["900 g : 3", "300 g"]] }] },
    luyenTap: () => [cong(), cong(), tru(), tru(), nhan(), nhan(), chia(), chia(), can(), doi(), soSanh(), soSanh(), ...uocLuong().slice(0, 3), loiVan1()],
    baiTap: [
      { icon: "🧁", ten: "Giải toán", yeuCau: "Làm ra nháp rồi ghi đáp số.", goiY: ["Đọc kĩ đề, tìm điều đã cho và điều cần tìm.", "Xem có phải đổi đơn vị không."], cau: () => [loiVan1(), loiVan2(), haiBuoc(), doi()] },
      { icon: "🏠", ten: "Làm cùng bố mẹ", yeuCau: "Tìm trong bếp 3 gói đồ ăn, đọc số gam ghi trên bao bì.", goiY: ["Gói nào nặng nhất?", "Gói nào nhẹ nhất?", "Mấy gói nhẹ nhất thì gần được 1 kg?"], kiem: ["Con đọc đúng số gam của 3 gói", "Con chỉ ra gói nặng nhất"] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: tìm hai thẻ bằng nhau", cap: [["1 kg", "1 000 g"], ["300 g + 200 g", "500 g"], ["800 g − 100 g", "700 g"], ["50 g × 4", "200 g"], ["600 g : 2", "300 g"], ["450 g + 450 g", "900 g"]] },
      thaDieu: { ten: "Thả diều: nhẹ hơn, bằng hay nặng hơn 1 kg?", chon: ["<", "=", ">"], cau: [["999 g", "<"], ["1 000 g", "="], ["500 g + 600 g", ">"], ["200 g × 5", "="], ["900 g + 50 g", "<"], ["1 200 g", ">"], ["400 g × 2", "<"], ["700 g + 300 g", "="], ["300 g × 4", ">"]], duoi: " … 1 kg" }
    },
    kiemTra: () => [chon("Gam viết tắt là:", "g", "kg", "m"), so("1 kg = … g", 1000), can(), cong(), tru(), nhan(), chia(), soSanh(), loiVan2(), haiBuoc()]
  };
})();
