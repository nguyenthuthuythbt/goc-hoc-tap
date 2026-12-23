// Toán 3 – Bài 14: Một phần mấy (SGK Kết nối tri thức, tập một, trang 42 – 45). Câu hỏi tự soạn theo dạng bài trong sách.
(function () {
  const S = window.SIM;
  const DOC = { 2: "hai", 3: "ba", 4: "tư", 5: "năm", 6: "sáu", 7: "bảy", 8: "tám", 9: "chín" };
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const lay = (ds, n) => ds.slice().sort(() => Math.random() - 0.5).slice(0, n);
  const khac = (n, k) => lay([2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== n), k);
  const chon = (q, dung, sai, them) => ({ k: "chon", q, o: [dung, ...sai], a: 0, ...them });
  const go = (q, a, them) => ({ k: "go", q, a: [String(a)], ...them });
  const ds = (q, dung, them) => chon(q, dung ? "Đúng" : "Sai", [dung ? "Sai" : "Đúng"], them);

  // ----- các dạng câu -----
  const nhinHinh = (n, ve = S.tron) => chon("Đã tô màu một phần mấy hình?", "1/" + n, khac(n, 3).map((x) => "1/" + x), { hinh: ve(n), q: `Đã tô màu một phần mấy ${ve === S.tron ? "hình tròn" : "hình chữ nhật"}?` });
  const cachDoc = (n) => chon(`1/${n} đọc là:`, "Một phần " + DOC[n], khac(n, 3).map((x) => "Một phần " + DOC[x]));
  const cachViet = (n) => chon(`“Một phần ${DOC[n]}” viết là:`, "1/" + n, khac(n, 3).map((x) => "1/" + x));
  const dungSai = (n, m, ve = S.chuNhat, lech = false) => ds(`Đã tô màu 1/${m} hình. Đúng hay sai?`, n === m && !lech, { hinh: ve(n, 1, lech), gt: lech ? "Các phần không bằng nhau nên không gọi là một phần mấy." : `Hình chia ${n} phần bằng nhau, tô 1 phần.` });
  const chonHinh = (n) => {
    const khacN = khac(n, 2), o = lay([[n, false], [khacN[0], false], [khacN[1], false], [n, true]], 4);
    const i = o.findIndex(([x, l]) => x === n && !l);
    return { k: "chon", q: `Hình nào đã tô màu 1/${n}?`, o: ["Hình A", "Hình B", "Hình C", "Hình D"], a: i, giu: true, hinh: S.boHinh(o.map(([x, l]) => S.tron(x, 1, l))), gt: "Phải chia các phần BẰNG NHAU rồi mới tô 1 phần." };
  };
  const soQua = (vat, ten, tong, n) => go(`Có ${tong} ${ten}. 1/${n} số ${ten} là … ${ten}.`, tong / n, { hinh: S.nhom(vat, tong, 0, tong / n), gt: `${tong} : ${n} = ${tong / n}.` });
  const khoanh = (vat, ten, tong, cot) => {
    const n = tong / cot;
    return chon(`Đã khoanh vào một phần mấy số ${ten}?`, "1/" + n, khac(n, 3).map((x) => "1/" + x), { hinh: S.nhom(vat, tong, cot, cot), gt: `Có ${n} nhóm bằng nhau, khoanh 1 nhóm.` });
  };
  const loiVan = (q, a, gt) => go(q, a, { gt });
  const soSanh = (a, b) => chon(`Hai cái bánh to bằng nhau. Miếng nào to hơn: 1/${a} cái bánh hay 1/${b} cái bánh?`, "1/" + Math.min(a, b) + " cái bánh", ["1/" + Math.max(a, b) + " cái bánh", "Hai miếng bằng nhau"], { hinh: `<div class="bo-hinh">${S.tron(a)}${S.tron(b)}</div>`, gt: "Chia càng nhiều phần thì mỗi phần càng nhỏ." });

  // ----- 3 chặng, mỗi chặng 10 câu -----
  const mucNhanBiet = () => [
    ...lay([2, 3, 4, 5], 3).map((n) => nhinHinh(n)), nhinHinh(r(6, 9), S.chuNhat),
    cachDoc(r(2, 5)), cachDoc(r(6, 9)), cachViet(r(2, 5)), cachViet(r(6, 9)),
    dungSai(3, 3), dungSai(5, 4)
  ];
  const mucThongHieu = () => [
    chonHinh(4), chonHinh(8), dungSai(4, 4, S.tron, true), dungSai(6, 6, S.tron),
    khoanh("🌰", "hạt dẻ", 8, 2), khoanh("🥬", "cây rau", 15, 3), khoanh("🌸", "bông hoa", 12, 6),
    soQua("🍎", "quả táo", 6, 2), soQua("🍊", "quả cam", 12, 3),
    soSanh(2, 4)
  ];
  const mucVanDung = () => [
    soQua("🐟", "con cá", 20, 4), soQua("🍬", "cái kẹo", 18, 6),
    loiVan("Mẹ có 24 quả trứng, đã dùng 1/4 số trứng. Mẹ đã dùng … quả trứng.", 6, "24 : 4 = 6."),
    loiVan("Lớp có 35 bạn, 1/5 số bạn đi đá cầu. Có … bạn đi đá cầu.", 7, "35 : 5 = 7."),
    loiVan("Sợi dây dài 40 cm, cắt đi 1/8 sợi dây. Đoạn cắt đi dài … cm.", 5, "40 : 8 = 5."),
    loiVan("Rổ có 27 quả xoài, bán 1/3 số xoài. Trong rổ còn … quả.", 18, "Đã bán 27 : 3 = 9 quả. Còn 27 − 9 = 18 quả."),
    loiVan("1/6 số bi của Nam là 5 viên. Nam có tất cả … viên bi.", 30, "6 phần bằng nhau, mỗi phần 5 viên: 5 × 6 = 30."),
    chon("1/2 của 1 giờ là bao nhiêu phút?", "30 phút", ["12 phút", "50 phút", "20 phút"], { gt: "1 giờ = 60 phút; 60 : 2 = 30." }),
    chon("Số nào lớn nhất?", "1/2 của 18", ["1/3 của 18", "1/6 của 18", "1/9 của 18"], { gt: "18 : 2 = 9 là lớn nhất." }),
    loiVan("Bà có 32 cái bánh, chia đều vào 8 đĩa. An lấy 1 đĩa, tức là An lấy 1/… số bánh.", 8, "Có 8 đĩa bằng nhau, lấy 1 đĩa là một phần tám.")
  ];

  window.BAI_HOC["toan-14"] = {
    mucTieu: ["Nhận biết một phần hai, một phần ba, … một phần chín.", "Đọc và viết được một phần mấy.", "Tìm được một phần mấy của một nhóm đồ vật."],
    khoiDong: {
      video: "video/toan14-mo-bai",
      truyen: ["🌕 Đêm Trung thu, Mai và Rô-bốt chỉ còn MỘT chiếc bánh nướng thơm phức.", "🤖 Rô-bốt nói: “Mình chia đôi, mỗi bạn một phần nhé!”", "👦👧 Đúng lúc đó Việt và Nam chạy tới. Bây giờ có 4 bạn mà vẫn chỉ có 1 cái bánh!"],
      hinh: S.tron(1, 1),
      goiYNguoiDay: [
        "Mang một cái bánh (hoặc tờ giấy tròn) thật. Giả vờ cắt lệch, miếng to miếng nhỏ, để con kêu “không công bằng!”. Từ đó con tự nói ra chữ “bằng nhau”.",
        "Hỏi trước khi dạy: “Con thích được một phần hai hay một phần tám cái bánh? Vì sao?”. Chưa sửa vội, hẹn con cuối bài trả lời lại.",
        "Cho con làm “người chia bánh”, người lớn là khách. Con được quyền đặt câu đố lại cho người lớn."
      ],
      cauHoi: "Làm thế nào để 4 bạn đều được phần bánh như nhau?",
      goiY: ["Cắt bánh làm 4 phần bằng nhau.", "Cắt đôi, rồi lại cắt đôi mỗi nửa.", "Ai đến trước được miếng to."],
      doanNhanh: [chon("Theo em, miếng bánh của mỗi bạn khi có 4 bạn sẽ thế nào so với khi có 2 bạn?", "Nhỏ hơn", ["To hơn", "Bằng nhau"])]
    },
    khamPha: {
      moPhong: [{ ten: "🔪 Máy cắt bánh", ve: S.catBanh }, { ten: "🍊 Chia cam vào đĩa", ve: S.chiaCam }],
      manh: [
        { icon: "🌓", ten: "Một phần hai", y: ["Chia hình tròn thành 2 phần bằng nhau, tô màu 1 phần.", "Đã tô màu một phần hai hình tròn.", "Một phần hai viết là 1/2."], hinh: S.tron(2), thu: cachDoc(2) },
        { icon: "🍕", ten: "Một phần tư", y: ["Chia hình tròn thành 4 phần bằng nhau, tô màu 1 phần.", "Đã tô màu một phần tư hình tròn.", "Một phần tư viết là 1/4."], hinh: S.tron(4), thu: cachViet(4) },
        { icon: "🧺", ten: "Một phần mấy của một nhóm", y: ["Chia đồ vật thành các phần bằng nhau.", "Lấy 1 phần.", "Muốn tìm 1/3 của 12, ta tính 12 : 3 = 4."], hinh: S.nhom("🍊", 12, 4, 4), thu: soQua("🍎", "quả táo", 8, 4) }
      ]
    },
    hieuBai: () => [
      dungSai(3, 3), dungSai(4, 2), dungSai(5, 5), dungSai(6, 6), dungSai(4, 4, S.chuNhat, true),
      { k: "noi", q: "Nối cách viết với cách đọc.", cap: [["1/5", "Một phần năm"], ["1/3", "Một phần ba"], ["1/2", "Một phần hai"], ["1/4", "Một phần tư"]] },
      { k: "mo", q: "Vì sao phải chia thành các phần BẰNG NHAU?", goiY: "Vì nếu các phần to nhỏ khác nhau thì lấy 1 phần mỗi lần được một lượng khác nhau, không gọi là một phần mấy được." }
    ],
    thucHanh: { cau: () => [nhinHinh(7), nhinHinh(9), chonHinh(8), khoanh("🥬", "cây bắp cải", 6, 2), khoanh("🌱", "cây xà lách", 15, 3), soQua("🍊", "quả cam", 12, 3), soQua("🌰", "hạt dẻ", 16, 4)] },
    luyenTap: () => [
      nhinHinh(2), nhinHinh(5, S.chuNhat), nhinHinh(6), nhinHinh(8, S.chuNhat), cachDoc(r(2, 9)), cachViet(r(2, 9)), dungSai(7, 7, S.tron), dungSai(8, 9, S.tron),
      chonHinh(3), chonHinh(6), khoanh("⭐", "ngôi sao", 10, 2), soQua("🍓", "quả dâu", 14, 2), soQua("🥚", "quả trứng", 15, 5), soQua("🎈", "quả bóng", 21, 7), soSanh(3, 6)
    ],
    baiTap: [
      { icon: "✂️", ten: "Gấp giấy", yeuCau: "Lấy một tờ giấy vuông, gấp thành 4 phần bằng nhau rồi tô màu 1/4 tờ giấy.", goiY: ["Gấp đôi, rồi gấp đôi lần nữa.", "Có hai cách gấp khác nhau, em thử tìm cả hai."], kiem: ["4 phần chồng khít lên nhau.", "Em chỉ tô 1 phần.", "Em đọc to: một phần tư."] },
      // dạng bài theo vở "Hướng dẫn học Toán 3" (Archimedes), đổi số
      { icon: "⭐", ten: "Thử sức nâng cao", yeuCau: "Ba dạng khó hơn: tìm một phần của số đo, tìm số ban đầu, bài toán hai bước.", goiY: ["Muốn tìm một trong các phần bằng nhau của một số, ta lấy số đó chia cho số phần.", "Biết một phần, muốn tìm cả số, ta lấy giá trị một phần nhân với số phần."], cau: [
        go("1/4 của 36 kg là … kg.", 9, { gt: "36 : 4 = 9." }),
        go("1/6 của 48 lít là … lít.", 8, { gt: "48 : 6 = 8." }),
        go("Biết 1/5 của một số là 7. Số đó là …", 35, { gt: "7 × 5 = 35." }),
        go("Hà có 42 nhãn vở, Hà cho em 1/6 số nhãn vở. Hà còn lại … nhãn vở.", 35, { gt: "Cho em 42 : 6 = 7 (nhãn vở). Còn 42 − 7 = 35." }),
        go("Một quyển truyện dày 72 trang. Ngày đầu đọc 1/8 quyển, ngày sau đọc 15 trang. Cả hai ngày đọc … trang.", 24, { gt: "72 : 8 = 9, rồi 9 + 15 = 24." })
      ] },
      { icon: "🍽️", ten: "Chia đồ ăn cho cả nhà", yeuCau: "Lấy 12 chiếc đũa hoặc 12 cái kẹo, chia đều cho 2, 3, 4, 6 người.", goiY: ["Chia lần lượt từng cái một.", "Nói: “Một phần … của 12 là …”."], kiem: ["Các phần bằng nhau.", "Em nói đúng kết quả của cả 4 lần chia."] }
    ],
    troChoi: {
      latThe: { ten: "Lật thẻ: tìm hai thẻ bằng nhau", cap: [["1/2", "Một phần hai"], ["1/3", "Một phần ba"], ["1/4", "Một phần tư"], ["1/5", "Một phần năm"], ["1/2 của 10", "5"], ["1/3 của 9", "3"]] },
      thaDieu: { ten: "Thả diều: tính nhanh", chon: ["2", "3", "4", "5"], cau: [["1/2 của 8 là …", "4"], ["1/3 của 15 là …", "5"], ["1/4 của 12 là …", "3"], ["1/5 của 10 là …", "2"], ["1/6 của 18 là …", "3"], ["1/7 của 14 là …", "2"], ["1/8 của 32 là …", "4"], ["1/9 của 45 là …", "5"]] },
      banBong: true
    },
    thuThach: [
      { icon: "🌱", ten: "Vườn bánh", muc: "Mức 1: Nhận biết", xe: "🐝", dich: "🌻", cau: mucNhanBiet, qua: [["🌻", "Hoa hướng dương"], ["🐞", "Bọ rùa may mắn"], ["🍭", "Kẹo mút cầu vồng"]] },
      { icon: "🚀", ten: "Đua tên lửa", muc: "Mức 2: Thông hiểu", xe: "🚀", dich: "🪐", cau: mucThongHieu, qua: [["🧑‍🚀", "Huy hiệu phi công"], ["🛸", "Đĩa bay bí mật"], ["🌟", "Ngôi sao vàng"]] },
      { icon: "🏴‍☠️", ten: "Săn kho báu", muc: "Mức 3: Vận dụng", xe: "⛵", dich: "💰", cau: mucVanDung, qua: [["👑", "Vương miện nhà toán học"], ["🏆", "Cúp vàng"], ["💎", "Viên kim cương xanh"]] }
    ]
  };
})();
