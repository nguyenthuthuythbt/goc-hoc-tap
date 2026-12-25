// Toán 3 tập một, bài 16–22 (hình phẳng, hình khối). Dạng bài theo SGK và Vở bài tập Toán 3.
(function () {
  const T = window.TOAN, { bai, r, lay, mot, chon, go, chonSo, noi, xep, nhom, doan, gocHinh, vongTron, svg, net, cham, chuSvg } = T;
  const luoi = (hinh, ten) => svg(220, 150, hinh, ten);
  const chuNhatH = (a, b) => luoi(`<rect x="30" y="20" width="160" height="100" fill="#eef6ff" stroke="#24314f" stroke-width="3"/>` + chuSvg(110, 142, a + " cm", 16) + chuSvg(205, 75, b + "", 16), "Hình chữ nhật");

  // ===== Bài 16: Điểm ở giữa, trung điểm =====
  const nuaDoan = () => { const x = r(2, 25); return go(`M là trung điểm của đoạn thẳng AB dài ${x * 2} cm. AM = … cm.`, x, `Trung điểm chia đoạn thẳng thành hai phần bằng nhau: ${x * 2} : 2 = ${x}.`, doan([["A", 0], ["M", x], ["B", x * 2]], false)); };
  const caDoan = () => { const x = r(2, 25); return go(`O là trung điểm của CD, CO = ${x} cm. CD dài … cm.`, x * 2, `CD gồm hai phần bằng CO: ${x} × 2 = ${x * 2}.`, doan([["C", 0], ["O", x], ["D", x * 2]], false)); };
  const coPhai = () => { const x = r(3, 8), dung = Math.random() < 0.5, y = dung ? x : x + r(2, 4); return chon(`M có phải trung điểm của AB không?`, dung ? "Có" : "Không", [dung ? "Không" : "Có"], dung ? `A, M, B thẳng hàng và AM = MB = ${x} cm.` : `AM = ${x} cm, MB = ${y} cm không bằng nhau, nên M chỉ là điểm ở giữa.`, doan([["A", 0], ["M", x], ["B", x + y]])); };
  const oGiua = () => { const t = lay(["A", "B", "C", "M", "N", "P"], 3); return chon(`Trên đoạn thẳng, điểm nào ở giữa hai điểm còn lại?`, t[1], [t[0], t[2]], `${t[1]} nằm giữa ${t[0]} và ${t[2]}.`, doan([[t[0], 0], [t[1], r(3, 5)], [t[2], 10]], false)); };
  const thuoc = () => { const x = r(2, 6); return go(`Đoạn AB dài từ vạch 0 đến vạch ${x * 2} cm trên thước. Trung điểm của AB ở vạch số …`, x, `${x * 2} : 2 = ${x}.`); };
  const buocDa = () => { const k = r(3, 8), a = r(0, k - 2); return go(`Cây cầu có các tảng đá đánh số từ 0 đến ${2 * k}. Chuột túi đang ở tảng ${a}. Nhảy thêm … lần thì đến tảng chính giữa cầu.`, k - a, `Tảng chính giữa là ${2 * k} : 2 = ${k}; ${k} − ${a} = ${k - a}.`); };
  const haiTrung = () => { const a = r(2, 9); return go(`M là trung điểm AB, N là trung điểm AM. AB = ${a * 4} cm thì AN = … cm.`, a, `AM = ${a * 2} cm, AN = ${a} cm.`); };
  const dmcm = () => { const x = r(1, 5); return go(`Trung điểm chia đoạn thẳng ${x * 2} dm thành hai phần, mỗi phần … cm.`, x * 10, `Mỗi phần ${x} dm = ${x * 10} cm.`); };
  bai(16, {
    mucTieu: ["Nhận biết ba điểm thẳng hàng, điểm ở giữa.", "Nhận biết trung điểm của đoạn thẳng.", "Tìm độ dài khi biết trung điểm."],
    truyen: ["Hai bạn Sóc Nâu và Sóc Xám nhặt được một hạt dẻ trên cành cây dài.", "Hạt dẻ phải đặt đúng chính giữa thì mới công bằng.", "Bạn nào cũng bảo bạn kia đặt lệch.", "Con đo giúp cô để tìm đúng điểm giữa cành nhé!"],
    hinh: "🐿️🌰🐿️",
    hoi: ["Làm sao tìm đúng chính giữa một sợi dây?", ["Gập cho hai đầu chạm nhau, chỗ gập là giữa dây.", "Cắt đại ở đâu cũng được.", "Lấy chỗ gần một đầu."]],
    manh: [["📍", "Điểm ở giữa", ["Ba điểm A, M, B cùng nằm trên một đường thẳng.", "M nằm giữa A và B thì M là điểm ở giữa."], doan([["A", 0], ["M", 3], ["B", 10]], false)], ["🎯", "Trung điểm", ["M là điểm ở giữa A và B.", "MA = MB thì M là trung điểm của AB."], doan([["A", 0], ["M", 4], ["B", 8]])], ["➗", "Cách tìm", ["Lấy độ dài đoạn thẳng chia 2 rồi đo từ một đầu."]]],
    de: [nuaDoan, caDoan, coPhai, oGiua, nuaDoan, coPhai],
    vua: [nuaDoan, caDoan, thuoc, dmcm, coPhai, buocDa],
    kho: [haiTrung, buocDa, dmcm, haiTrung, () => { const x = r(2, 9); return go(`Đoạn AB được chia đôi tại M, đoạn MB dài ${x} cm. Đoạn AB cộng đoạn AM dài … cm.`, x * 3, `AB = ${x * 2}, AM = ${x}; tổng ${x * 3}.`); }, thuoc],
    tt: [() => noi("Nối độ dài đoạn thẳng với khoảng cách từ đầu đến trung điểm.", [["AB = 8 cm", "4 cm"], ["CD = 20 cm", "10 cm"], ["EG = 6 cm", "3 cm"], ["HK = 1 dm", "5 cm"]], "Lấy độ dài chia 2."), () => xep("Xếp các đoạn thẳng có nửa độ dài từ NGẮN đến DÀI.", ["AB = 4 cm", "CD = 10 cm", "EG = 14 cm", "HK = 3 dm"], "Nửa độ dài: 2, 5, 7, 15 cm."), () => nhom("M có là trung điểm AB không?", ["Là trung điểm", "Không phải"], ["AM 3 cm, MB 3 cm", "AM 5 cm, MB 5 cm", "AM 1 dm, MB 10 cm"], ["AM 2 cm, MB 3 cm", "AM 6 cm, MB 4 cm", "AM 7 cm, MB 8 cm"], "Trung điểm thì hai đoạn phải bằng nhau.")],
    ds: [["Trung điểm chia đoạn thẳng thành hai phần bằng nhau.", true, "Đúng định nghĩa."], ["Điểm ở giữa lúc nào cũng là trung điểm.", false, "Phải cách đều hai đầu mới là trung điểm."], ["AB = 10 cm, M là trung điểm thì AM = 5 cm.", true, "10 : 2 = 5."], ["CO = 3 cm, O là trung điểm CD thì CD = 3 cm.", false, "CD = 6 cm."], ["Ba điểm thẳng hàng cùng nằm trên một đường thẳng.", true, "Đúng."], ["AB = 14 cm thì nửa đoạn dài 6 cm.", false, "14 : 2 = 7."], ["Một đoạn thẳng chỉ có một trung điểm.", true, "Chỉ có một điểm cách đều hai đầu."], ["AM = 9 cm, M là trung điểm AB thì AB = 18 cm.", true, "9 × 2 = 18."], ["AM = 2 cm, MB = 3 cm thì M là trung điểm.", false, "2 cm khác 3 cm."], ["Trung điểm của đoạn 1 dm cách đầu mút 5 cm.", true, "1 dm = 10 cm."]],
    lat: [["AB = 8 cm, nửa đoạn", "4 cm"], ["AB = 20 cm, nửa đoạn", "10 cm"], ["CO = 3 cm, cả đoạn CD", "6 cm"], ["AB = 14 cm, nửa đoạn", "7 cm"], ["AB = 1 dm, nửa đoạn", "5 cm"], ["AM = 9 cm, cả đoạn AB", "18 cm"]],
    mo: ["Điểm ở giữa và trung điểm khác nhau chỗ nào?", "Điểm ở giữa chỉ cần nằm giữa hai đầu; trung điểm còn phải cách đều hai đầu."],
    doi: [() => go("Con muốn dán ảnh vào chính giữa mảnh bìa dài 30 cm. Con đánh dấu ở vạch … cm.", 15, "30 : 2 = 15."), () => go("Sợi ruy băng 40 cm gập đôi. Mỗi nửa dài … cm.", 20, "40 : 2 = 20."), () => go("Cái bàn dài 12 dm. Lọ hoa đặt giữa bàn, cách mỗi đầu … dm.", 6, "12 : 2 = 6.")],
    boMe: ["Gấp giấy tìm trung điểm", "Con gấp đôi một băng giấy để tìm trung điểm rồi đo kiểm tra.", ["Con gấp đúng hai đầu trùng nhau.", "Con đo hai nửa bằng nhau.", "Con nói được vì sao đó là trung điểm."]]
  });

  // ===== Bài 17: Hình tròn =====
  const dk = () => { const x = r(2, 25); return go(`Hình tròn có bán kính ${x} cm thì đường kính dài … cm.`, x * 2, `Đường kính gấp 2 lần bán kính: ${x} × 2 = ${x * 2}.`); };
  const bk = () => { const x = r(2, 25); return go(`Hình tròn có đường kính ${x * 2} cm thì bán kính dài … cm.`, x, `Bán kính bằng nửa đường kính: ${x * 2} : 2 = ${x}.`); };
  const goiTen = () => { const [q, a, sai, gt] = mot([["Trong hình, đoạn thẳng AB gọi là gì?", "Đường kính", ["Bán kính", "Tâm"], "AB đi qua tâm O và nối hai điểm trên đường tròn."], ["Trong hình, đoạn thẳng OM gọi là gì?", "Bán kính", ["Đường kính", "Tâm"], "OM nối tâm O với một điểm trên đường tròn."], ["Trong hình, điểm O gọi là gì?", "Tâm", ["Bán kính", "Đường kính"], "O ở chính giữa hình tròn."], ["Trong hình, O là gì của đoạn thẳng AB?", "Trung điểm", ["Một đầu mút", "Điểm ngoài"], "OA = OB (đều là bán kính)."]]); return chon(q, a, sai, gt, vongTron()); };
  const dungCu = () => mot([chon("Vẽ hình tròn bằng dụng cụ nào?", "Com pa", ["Ê ke", "Cân"], "Com pa giữ một chân ở tâm và quay chân kia."), chon("Bánh xe có dạng hình gì?", "Hình tròn", ["Hình vuông", "Hình tam giác"], "Bánh xe tròn nên lăn được."), chon("Đường kính của hình tròn luôn đi qua:", "tâm", ["một đầu bán kính duy nhất", "điểm bên ngoài"], "Đó là điều phân biệt đường kính.")]);
  const haiTron = () => { const x = r(2, 9), n = r(2, 4); return go(`${n} hình tròn bán kính ${x} cm đặt sát nhau thành một hàng. Cả hàng dài … cm.`, x * 2 * n, `Mỗi hình rộng ${x * 2} cm; ${x * 2} × ${n} = ${x * 2 * n}.`); };
  const ong = () => { const x = r(3, 9); return go(`Ba hình tròn bán kính ${x} cm tiếp xúc nhau. Chú ong bay từ tâm A đến tâm B rồi đến tâm C. Ong bay … cm.`, x * 4, `AB = BC = ${x} × 2; cả đường ${x * 4} cm.`); };
  const vuongTron = () => { const x = r(2, 9); return go(`Bốn hình tròn bán kính ${x} cm xếp khít trong một hình vuông (2 hàng, 2 cột). Cạnh hình vuông dài … cm.`, x * 4, `Mỗi cạnh chứa 2 đường kính: ${x * 2} × 2 = ${x * 4}.`); };
  const trongHCN = () => { const x = r(3, 9); return go(`Hình tròn bán kính ${x} cm nằm khít trong hình vuông. Cạnh hình vuông dài … cm.`, x * 2, "Cạnh hình vuông bằng đường kính."); };
  bai(17, {
    mucTieu: ["Nhận biết tâm, bán kính, đường kính của hình tròn.", "Biết đường kính gấp 2 lần bán kính.", "Vẽ được hình tròn bằng com pa."],
    truyen: ["Bác Gấu muốn làm một cái bánh xe mới cho xe đẩy mật ong.", "Bác vẽ bằng tay, bánh xe méo mó, xe đi cứ lọc cọc.", "Cô Ohmin đưa cho bác một cái com pa thần kì.", "Con cùng tìm tâm, bán kính, đường kính để bánh xe thật tròn nhé!"],
    hinh: "🐻🛞🍯",
    hoi: ["Muốn vẽ hình tròn thật tròn thì dùng gì?", ["Com pa.", "Ê ke.", "Thước thẳng."]],
    manh: [["⭕", "Tâm và bán kính", ["Điểm O ở chính giữa là tâm.", "Đoạn thẳng từ tâm đến một điểm trên đường tròn là bán kính.", "Các bán kính đều bằng nhau."], vongTron()], ["➖", "Đường kính", ["Đoạn thẳng đi qua tâm, nối hai điểm trên đường tròn.", "Tâm là trung điểm của đường kính."]], ["✖️", "Liên hệ", ["Đường kính = bán kính × 2.", "Bán kính = đường kính : 2."]]],
    de: [dk, bk, goiTen, dungCu, goiTen, dk],
    vua: [dk, bk, haiTron, trongHCN, goiTen, bk],
    kho: [haiTron, ong, vuongTron, ong, vuongTron, haiTron],
    tt: [() => noi("Nối bán kính với đường kính.", [["bán kính 3 cm", "đường kính 6 cm"], ["bán kính 5 cm", "đường kính 10 cm"], ["bán kính 4 cm", "đường kính 8 cm"], ["bán kính 1 dm", "đường kính 2 dm"]], "Đường kính gấp đôi bán kính."), () => xep("Xếp các hình tròn từ NHỎ đến TO.", ["bán kính 2 cm", "đường kính 6 cm", "bán kính 4 cm", "đường kính 1 dm"], "Đổi ra đường kính: 4, 6, 8, 10 cm."), () => nhom("Hình gì là hình tròn?", ["Có dạng hình tròn", "Không phải"], ["mặt đồng hồ tròn", "bánh xe", "đồng xu"], ["viên gạch", "cửa ra vào", "quyển vở"], "Hình tròn không có góc, không có cạnh thẳng.")],
    ds: [["Đường kính gấp 2 lần bán kính.", true, "Đúng."], ["Bán kính 4 cm thì đường kính 6 cm.", false, "4 × 2 = 8 cm."], ["Tâm ở chính giữa hình tròn.", true, "Đúng."], ["Các bán kính trong một hình tròn dài ngắn khác nhau.", false, "Chúng bằng nhau."], ["Đường kính đi qua tâm.", true, "Đúng."], ["Đường kính 10 cm thì bán kính 20 cm.", false, "10 : 2 = 5 cm."], ["Tâm là trung điểm của đường kính.", true, "Hai bên đều là bán kính."], ["Vẽ hình tròn bằng ê ke.", false, "Dùng com pa."], ["Đường kính 18 cm thì bán kính 9 cm.", true, "18 : 2 = 9."], ["Một hình tròn chỉ có một bán kính.", false, "Có rất nhiều bán kính."]],
    lat: [["bán kính 3 cm", "đường kính 6 cm"], ["bán kính 5 cm", "đường kính 10 cm"], ["đường kính 8 cm", "bán kính 4 cm"], ["điểm chính giữa", "tâm"], ["dụng cụ vẽ tròn", "com pa"], ["đoạn đi qua tâm", "đường kính"]],
    mo: ["Vì sao bánh xe làm hình tròn mà không làm hình vuông?", "Vì mọi điểm trên bánh xe tròn cách tâm bằng nhau nên trục xe luôn ở một độ cao, xe đi êm."],
    doi: [() => go("Mặt đồng hồ có bán kính 9 cm. Đường kính là … cm.", 18, "9 × 2 = 18."), () => go("Cái đĩa đường kính 20 cm. Bán kính là … cm.", 10, "20 : 2 = 10."), () => go("Kim phút dài 6 cm, đầu kim vẽ ra hình tròn đường kính … cm.", 12, "Kim là bán kính: 6 × 2 = 12.")],
    boMe: ["Vẽ hoa bằng com pa", "Con dùng com pa hoặc úp cốc để vẽ hình tròn, chỉ tâm, bán kính, đường kính.", ["Con chỉ đúng tâm.", "Con chỉ đúng bán kính, đường kính.", "Con vẽ được một hình trang trí."]]
  });

  // ===== Bài 18: Góc, góc vuông, góc không vuông =====
  const vuongKo = () => { const doC = mot([90, 90, 40, 60, 120, 140]); return chon("Góc trong hình là góc vuông hay góc không vuông?", doC === 90 ? "Góc vuông" : "Góc không vuông", [doC === 90 ? "Góc không vuông" : "Góc vuông"], doC === 90 ? "Đặt ê ke thì hai cạnh khít nhau: góc vuông." : "Đặt ê ke thì hai cạnh không khít: góc không vuông.", gocHinh(doC, mot(["O", "A", "M", "I"]))); };
  const dinhCanh = () => mot([chon("Một góc gồm có:", "1 đỉnh và 2 cạnh", ["2 đỉnh và 1 cạnh", "3 đỉnh và 3 cạnh"], "Hai cạnh chung một đỉnh."), chon("Muốn kiểm tra góc vuông, dùng:", "ê ke", ["com pa", "cân"], "Ê ke có sẵn một góc vuông."), chon("Góc nào của quyển vở là góc vuông?", "Cả bốn góc", ["Chỉ một góc", "Không góc nào"], "Quyển vở hình chữ nhật có 4 góc vuông.")]);
  const dongHoGoc = () => { const g = mot([3, 9, 2, 5, 10, 4]), v = g === 3 || g === 9; return chon(`Lúc ${g} giờ đúng, kim giờ và kim phút tạo thành góc gì?`, v ? "Góc vuông" : "Góc không vuông", [v ? "Góc không vuông" : "Góc vuông"], "Chỉ lúc 3 giờ và 9 giờ đúng hai kim mới vuông góc."); };
  const demVuong = () => { const n = r(2, 6), [hinh, k] = mot([["hình chữ nhật", 4], ["hình vuông", 4]]); return go(`${n} ${hinh} rời nhau có tất cả … góc vuông.`, n * k, `Mỗi hình có ${k} góc vuông: ${k} × ${n} = ${n * k}.`); };
  const nhieuVuong = () => chon("Hình nào có nhiều góc vuông nhất?", "Hình chữ nhật", ["Hình tam giác có một góc vuông", "Góc vuông đứng một mình"], "Hình chữ nhật có 4, hai hình kia chỉ có 1.");
  const gioVuong = () => chon("Giờ đúng nào hai kim đồng hồ tạo góc vuông?", "3 giờ và 9 giờ", ["6 giờ và 12 giờ", "2 giờ và 10 giờ"], "Kim phút ở số 12, kim giờ ở số 3 hoặc số 9.");
  const gocCat = () => mot([chon("Cắt đi một góc của hình chữ nhật bằng một nhát thẳng chéo, hình mới có mấy góc?", "5 góc", ["3 góc", "4 góc"], "Mất 1 góc nhưng tạo thêm 2 góc."), chon("Gấp đôi rồi gấp đôi một tờ giấy, góc ở chỗ hai nếp gấp là:", "góc vuông", ["góc không vuông", "không phải góc"], "Đó là cách làm ê ke bằng giấy.")]);
  bai(18, {
    mucTieu: ["Nhận biết góc, đỉnh, cạnh của góc.", "Phân biệt góc vuông và góc không vuông.", "Dùng ê ke để kiểm tra."],
    truyen: ["Bác Hải Ly đang đóng một cái bàn học cho bạn Thỏ.", "Góc bàn mà lệch thì bàn kênh, sách vở cứ trượt.", "Bác cần một người có con mắt tinh và một chiếc ê ke.", "Con giúp bác kiểm tra từng góc nhé!"],
    hinh: "🦫📐🪚",
    hoi: ["Góc nào sau đây thường là góc vuông?", ["Góc bảng lớp.", "Góc miếng bánh pizza.", "Góc mái nhà nhọn."]],
    manh: [["📐", "Góc", ["Góc có một đỉnh và hai cạnh."], gocHinh(50)], ["✅", "Góc vuông", ["Đặt đỉnh góc vuông của ê ke trùng đỉnh góc.", "Một cạnh ê ke trùng một cạnh góc, cạnh kia cũng trùng thì là góc vuông."], gocHinh(90)], ["❌", "Góc không vuông", ["Cạnh còn lại không khít với ê ke."], gocHinh(130)]],
    de: [vuongKo, vuongKo, dinhCanh, vuongKo, dinhCanh, vuongKo],
    vua: [vuongKo, dongHoGoc, demVuong, dongHoGoc, vuongKo, demVuong],
    kho: [demVuong, gocCat, gioVuong, nhieuVuong, demVuong, dongHoGoc],
    tt: [() => noi("Nối đồ vật với hình dạng góc.", [["góc quyển vở", "góc vuông"], ["mũi bút chì gọt nhọn", "góc nhọn hơn góc vuông"], ["cánh quạt mở rộng", "góc rộng hơn góc vuông"], ["cạnh thẳng tắp", "không tạo góc"]], "So với góc vuông của ê ke."), () => nhom("Lúc này hai kim có tạo góc vuông không?", ["Góc vuông", "Không vuông"], ["3 giờ", "9 giờ"], ["1 giờ", "5 giờ", "7 giờ", "11 giờ"], "Chỉ 3 giờ và 9 giờ đúng."), () => xep("Xếp số góc vuông từ ÍT đến NHIỀU.", ["đoạn thẳng", "chữ L", "chữ T", "hình vuông"], "0, 1, 2, 4 góc vuông.")],
    ds: [["Góc có 1 đỉnh và 2 cạnh.", true, "Đúng."], ["Dùng com pa để kiểm tra góc vuông.", false, "Dùng ê ke."], ["Hình vuông có 4 góc vuông.", true, "Đúng."], ["Lúc 6 giờ hai kim tạo góc vuông.", false, "Hai kim thẳng hàng."], ["Lúc 9 giờ hai kim tạo góc vuông.", true, "Đúng."], ["Mọi góc đều là góc vuông.", false, "Có góc không vuông."], ["Chữ L in hoa có một góc vuông.", true, "Đúng."], ["Hình tròn có một góc vuông.", false, "Hình tròn không có góc."], ["Góc vuông kiểm tra được bằng ê ke.", true, "Đúng."], ["Cạnh của góc vẽ dài hơn thì góc to hơn.", false, "Độ to của góc do độ mở, không do cạnh dài."]],
    lat: [["kiểm tra góc vuông", "ê ke"], ["vẽ đường tròn", "com pa"], ["3 giờ đúng", "góc vuông"], ["6 giờ đúng", "hai kim thẳng hàng"], ["hình chữ nhật", "4 góc vuông"], ["một góc", "1 đỉnh, 2 cạnh"]],
    mo: ["Không có ê ke, con làm thế nào để có một góc vuông?", "Gấp tờ giấy làm đôi, rồi gấp đôi lần nữa cho mép trùng nhau; chỗ hai nếp gấp là góc vuông."],
    doi: [() => go("Cái cửa hình chữ nhật có … góc vuông.", 4, "Bốn góc đều vuông."), () => go("Con có 3 quyển vở, tổng cộng bìa trước có … góc vuông.", 12, "4 × 3 = 12."), () => chon("Vật nào trong phòng có góc vuông?", "Mặt bàn học", ["Quả bóng", "Cái cốc tròn"], "Mặt bàn hình chữ nhật.")],
    boMe: ["Đi tìm góc vuông", "Con làm ê ke bằng giấy gấp rồi đi kiểm tra đồ vật trong nhà.", ["Con làm được ê ke giấy.", "Con tìm được 3 góc vuông.", "Con tìm được 1 góc không vuông."]]
  });

  // ===== Bài 19: Tam giác, tứ giác, chữ nhật, vuông =====
  const demCanh = () => { const [t, k] = mot([["tam giác", 3], ["tứ giác", 4], ["chữ nhật", 4], ["vuông", 4]]), [ten] = mot([["cạnh"], ["đỉnh"], ["góc"]]); return chonSo(`Hình ${t} có mấy ${ten}?`, k, `Hình ${t} có ${k} cạnh, ${k} đỉnh, ${k} góc.`); };
  const dacDiem = () => mot([chon("Hình nào có 4 góc vuông và 4 cạnh bằng nhau?", "Hình vuông", ["Hình chữ nhật", "Hình tam giác"], "Đó là đặc điểm của hình vuông."), chon("Hình chữ nhật có đặc điểm gì?", "4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau", ["4 cạnh luôn bằng nhau", "3 cạnh và 3 góc"], "Đúng đặc điểm hình chữ nhật."), chon("Viên gạch vuông lát nền có các cạnh:", "bằng nhau", ["dài ngắn khác nhau", "cong"], "Hình vuông có 4 cạnh bằng nhau.")]);
  const canhHV = () => { const a = r(3, 25); return go(`Hình vuông cạnh ${a} cm. Tổng độ dài bốn cạnh là … cm.`, a * 4, `${a} × 4 = ${a * 4}.`); };
  const canhHCN = () => { const b = r(3, 15), a = b + r(2, 20); return go(`Hình chữ nhật dài ${a} cm, rộng ${b} cm. Đi một vòng quanh hình dài … cm.`, (a + b) * 2, `${a} + ${b} + ${a} + ${b} = ${(a + b) * 2}.`, chuNhatH(a, b + " cm")); };
  const kien = () => { const b = r(10, 30), a = b + r(10, 30); return go(`Hình chữ nhật ABCD có AB = ${a} cm, BC = ${b} cm. Kiến bò từ A qua B đến C. Kiến bò … cm.`, a + b, `AB + BC = ${a} + ${b}.`); };
  const queTinh = () => mot([go("Xếp một hình vuông mỗi cạnh 2 que tính cần … que tính.", 8, "2 × 4 = 8."), go("Xếp một hình chữ nhật dài 3 que, rộng 2 que cần … que tính.", 10, "3 + 2 + 3 + 2 = 10."), go("Xếp 3 hình tam giác rời nhau cần … que tính.", 9, "3 × 3 = 9.")]);
  const gach = () => { const d = r(2, 4), h = 2, a = r(3, 6); return go(`Ghép các viên gạch vuông cạnh ${a} dm thành hình chữ nhật có ${h} hàng, mỗi hàng ${d + 1} viên. Chiều dài hình chữ nhật là … dm.`, a * (d + 1), `${a} × ${d + 1} = ${a * (d + 1)}.`); };
  const nuaVong = () => { const b = r(5, 20), a = b + r(3, 20); return go(`Đi một vòng quanh hình chữ nhật dài ${(a + b) * 2} m. Chiều dài ${a} m, chiều rộng là … m.`, b, `Nửa vòng ${a + b} m; ${a + b} − ${a} = ${b}.`); };
  bai(19, {
    mucTieu: ["Nhận biết đỉnh, cạnh, góc của tam giác, tứ giác.", "Biết đặc điểm hình chữ nhật, hình vuông.", "Tính độ dài quanh hình."],
    truyen: ["Bạn Ong muốn rào mảnh vườn hoa để bò không vào giẫm.", "Vườn có mảnh vuông, mảnh chữ nhật, mảnh tam giác.", "Ong không biết phải mua bao nhiêu mét hàng rào.", "Con đếm cạnh, đo cạnh rồi tính giúp Ong nhé!"],
    hinh: "🔺🟦🌷",
    hoi: ["Muốn rào quanh mảnh vườn, cần biết gì?", ["Độ dài các cạnh.", "Màu của hoa.", "Số góc nhọn."]],
    manh: [["🔺", "Tam giác và tứ giác", ["Tam giác: 3 đỉnh, 3 cạnh, 3 góc.", "Tứ giác: 4 đỉnh, 4 cạnh, 4 góc."]], ["▭", "Hình chữ nhật", ["4 góc vuông.", "2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau."]], ["◻️", "Hình vuông", ["4 góc vuông, 4 cạnh bằng nhau."]]],
    de: [demCanh, dacDiem, demCanh, dacDiem, demCanh, canhHV],
    vua: [canhHV, canhHCN, kien, canhHCN, queTinh, canhHV],
    kho: [nuaVong, gach, queTinh, nuaVong, gach, () => { const a = r(3, 12); return go(`Hình chữ nhật rộng ${a} cm, dài gấp 3 lần rộng. Đi một vòng quanh hình dài … cm.`, a * 8, `Dài ${a * 3} cm; (${a * 3} + ${a}) × 2 = ${a * 8}.`); }],
    tt: [() => noi("Nối hình với đặc điểm.", [["hình tam giác", "3 cạnh"], ["hình vuông", "4 cạnh bằng nhau"], ["hình chữ nhật", "2 cạnh dài, 2 cạnh ngắn"], ["hình tròn", "không có cạnh thẳng"]], "Nhớ đặc điểm từng hình."), () => nhom("Hình nào chắc chắn có 4 góc vuông?", ["Có 4 góc vuông", "Không chắc"], ["hình vuông", "hình chữ nhật"], ["hình tam giác", "hình tròn", "hình tứ giác bất kì"], "Chỉ hình vuông và hình chữ nhật."), () => xep("Xếp các hình vuông theo độ dài đi một vòng từ NGẮN đến DÀI.", ["cạnh 3 cm", "cạnh 5 cm", "cạnh 8 cm", "cạnh 2 dm"], "12, 20, 32, 80 cm.")],
    ds: [["Hình tam giác có 3 đỉnh.", true, "Đúng."], ["Hình tứ giác có 5 cạnh.", false, "Có 4 cạnh."], ["Hình vuông có 4 cạnh bằng nhau.", true, "Đúng."], ["Hình chữ nhật có 4 cạnh luôn bằng nhau.", false, "Chỉ từng cặp đối diện bằng nhau."], ["Hình vuông có 4 góc vuông.", true, "Đúng."], ["Hình chữ nhật chỉ có 2 góc vuông.", false, "Có 4 góc vuông."], ["Hình vuông cạnh 5 cm có đi một vòng dài 20 cm.", true, "5 × 4 = 20."], ["Hình chữ nhật dài 6 cm, rộng 4 cm đi một vòng dài 10 cm.", false, "(6 + 4) × 2 = 20 cm."], ["Tam giác có thể có một góc vuông.", true, "Ê ke chính là hình tam giác có góc vuông."], ["Bảng lớp thường có dạng hình tam giác.", false, "Thường là hình chữ nhật."]],
    lat: [["tam giác", "3 cạnh"], ["tứ giác", "4 đỉnh"], ["vuông cạnh 3 cm", "vòng quanh 12 cm"], ["chữ nhật 6 cm và 4 cm", "vòng quanh 20 cm"], ["vuông cạnh 5 cm", "vòng quanh 20 cm "], ["chữ nhật 5 cm và 2 cm", "vòng quanh 14 cm"]],
    mo: ["Hình vuông và hình chữ nhật giống, khác nhau chỗ nào?", "Giống: đều có 4 góc vuông. Khác: hình vuông có 4 cạnh bằng nhau, hình chữ nhật có cạnh dài và cạnh ngắn."],
    doi: [() => go("Khung ảnh vuông cạnh 20 cm. Viền quanh khung cần … cm dây.", 80, "20 × 4 = 80."), () => go("Sân chơi hình chữ nhật dài 30 m, rộng 20 m. Chạy một vòng là … m.", 100, "(30 + 20) × 2 = 100."), () => chon("Quyển sách Toán có dạng hình gì?", "Hình chữ nhật", ["Hình tròn", "Hình tam giác"], "Bìa sách có 4 góc vuông, cạnh dài cạnh ngắn.")],
    boMe: ["Đo đồ vật bằng gang tay", "Con đo chiều dài, chiều rộng mặt bàn rồi tính đi một vòng.", ["Con đo đủ hai chiều.", "Con tính đúng độ dài một vòng.", "Con gọi đúng tên hình."]]
  });

  // ===== Bài 20: Thực hành vẽ góc vuông, đường tròn, hình vuông, chữ nhật =====
  const chonDungCu = () => { const [viec, cu] = mot([["vẽ góc vuông", "Ê ke"], ["vẽ đường tròn", "Com pa"], ["đo độ dài đoạn thẳng", "Thước kẻ có vạch"], ["kiểm tra một góc có vuông không", "Ê ke"], ["vẽ bông hoa nhiều cánh tròn đều", "Com pa"]]); return chon(`Muốn ${viec}, con dùng gì?`, cu, ["Ê ke", "Com pa", "Thước kẻ có vạch", "Cân"].filter((x) => x !== cu).slice(0, 3), `${cu} là dụng cụ để ${viec}.`); };
  const buocVe = () => mot([chon("Vẽ đường tròn bán kính 3 cm, con mở com pa rộng:", "3 cm", ["6 cm", "9 cm"], "Độ mở com pa chính là bán kính."), chon("Khi quay com pa, chân nhọn phải:", "giữ yên ở tâm", ["chạy theo đầu chì", "nhấc lên"], "Tâm không được xê dịch."), chon("Vẽ hình vuông trên lưới ô, một cạnh 4 ô thì cạnh bên cạnh dài:", "4 ô", ["2 ô", "8 ô"], "Hình vuông có 4 cạnh bằng nhau.")]);
  const moCompa = () => { const x = r(2, 8); return go(`Muốn vẽ đường tròn đường kính ${x * 2} cm, con mở com pa … cm.`, x, `Mở bằng bán kính: ${x * 2} : 2 = ${x}.`); };
  const demO = () => { const a = r(3, 9), b = r(2, a - 1); return go(`Trên lưới ô, vẽ hình chữ nhật dài ${a} ô, rộng ${b} ô. Đi một vòng quanh hình là … ô.`, (a + b) * 2, `(${a} + ${b}) × 2 = ${(a + b) * 2}.`); };
  const chiaO = () => { const a = r(3, 8), b = r(2, 6); return go(`Hình chữ nhật trên lưới ô dài ${a} ô, rộng ${b} ô. Bên trong có … ô vuông nhỏ.`, a * b, `${b} hàng, mỗi hàng ${a} ô: ${a} × ${b}.`); };
  const trangTri = () => { const x = r(2, 6); return go(`Vẽ một hàng 4 hình tròn bán kính ${x} cm sát nhau để trang trí. Hàng hoa dài … cm.`, x * 8, `${x * 2} × 4 = ${x * 8}.`); };
  bai(20, {
    mucTieu: ["Vẽ góc vuông bằng ê ke.", "Vẽ đường tròn bằng com pa.", "Vẽ hình vuông, hình chữ nhật trên lưới ô và trang trí."],
    truyen: ["Lớp học trong rừng tổ chức thi trang trí bảng.", "Cô Ohmin phát cho mỗi bạn ê ke, com pa và giấy ô li.", "Bạn Thỏ muốn vẽ ngôi nhà, bạn Cáo muốn vẽ bông hoa tròn.", "Con chọn đúng dụng cụ và vẽ cùng cô nhé!"],
    hinh: "📐✏️🌸",
    hoi: ["Muốn vẽ bông hoa cánh tròn đều, con dùng gì?", ["Com pa.", "Tẩy.", "Kéo."]],
    manh: [["📐", "Vẽ góc vuông", ["Chấm đỉnh O, đặt góc vuông của ê ke vào O.", "Kẻ theo hai cạnh góc vuông của ê ke."], gocHinh(90)], ["⭕", "Vẽ đường tròn", ["Mở com pa bằng bán kính.", "Giữ chân nhọn ở tâm rồi quay một vòng."], vongTron()], ["▦", "Vẽ trên lưới ô", ["Đếm số ô cho mỗi cạnh.", "Nối các đỉnh bằng thước."]]],
    de: [chonDungCu, buocVe, chonDungCu, buocVe, chonDungCu, moCompa],
    vua: [moCompa, demO, chiaO, demO, moCompa, chiaO],
    kho: [trangTri, chiaO, demO, trangTri, () => { const a = r(3, 9); return go(`Vẽ hình vuông đi một vòng ${a * 4} ô. Mỗi cạnh … ô.`, a, `${a * 4} : 4 = ${a}.`); }, moCompa],
    tt: [() => noi("Nối việc cần làm với dụng cụ.", [["vẽ góc vuông", "ê ke"], ["vẽ đường tròn", "com pa"], ["đo đoạn thẳng", "thước vạch"], ["xoá nét sai", "tẩy"]], "Mỗi dụng cụ một việc."), () => xep("Xếp các bước vẽ đường tròn theo đúng thứ tự.", ["Chấm tâm O", "Mở com pa bằng bán kính", "Đặt chân nhọn vào O", "Quay một vòng"], "Có tâm, mở com pa, đặt, rồi quay."), () => xep("Xếp các bước vẽ góc vuông đỉnh O.", ["Chấm đỉnh O", "Đặt ê ke trùng đỉnh O", "Kẻ hai cạnh", "Ghi tên góc"], "Đỉnh trước, cạnh sau.")],
    ds: [["Vẽ đường tròn bằng com pa.", true, "Đúng."], ["Vẽ góc vuông bằng com pa là tiện nhất.", false, "Dùng ê ke."], ["Độ mở com pa bằng bán kính.", true, "Đúng."], ["Muốn vẽ đường tròn đường kính 8 cm thì mở com pa 8 cm.", false, "Mở 4 cm."], ["Hình vuông trên lưới ô có các cạnh cùng số ô.", true, "Đúng."], ["Khi quay com pa có thể dời chân nhọn.", false, "Chân nhọn giữ yên."], ["Hai đường tròn cùng tâm có thể to nhỏ khác nhau.", true, "Khác bán kính."], ["Hình chữ nhật 5 ô × 3 ô có 8 ô vuông nhỏ.", false, "5 × 3 = 15 ô."], ["Ê ke có một góc vuông.", true, "Đúng."], ["Đo đoạn thẳng phải đặt vạch 0 trùng một đầu.", true, "Đúng."]],
    lat: [["vẽ góc vuông", "ê ke"], ["vẽ đường tròn", "com pa"], ["đường kính 8 cm", "mở com pa 4 cm"], ["đường kính 12 cm", "mở com pa 6 cm"], ["vuông cạnh 3 ô", "9 ô vuông nhỏ"], ["chữ nhật 4 ô × 2 ô", "8 ô vuông nhỏ"]],
    mo: ["Con sẽ vẽ ngôi nhà bằng những hình nào?", "Ví dụ: thân nhà hình vuông, mái hình tam giác, cửa hình chữ nhật, cửa sổ hình tròn."],
    doi: [() => go("Con vẽ 3 hình tam giác trang trí, mỗi hình 3 cạnh. Có … cạnh.", 9, "3 × 3 = 9."), () => go("Bức tranh lưới ô có 6 hàng, mỗi hàng 8 ô. Có … ô để tô.", 48, "8 × 6 = 48."), () => chon("Vẽ mặt đồng hồ, con dùng dụng cụ nào trước?", "Com pa", ["Cân", "Nhiệt kế"], "Vẽ vòng tròn mặt đồng hồ.")],
    boMe: ["Triển lãm ở nhà", "Con vẽ một bức tranh gồm hình vuông, chữ nhật, tam giác, tròn rồi giới thiệu.", ["Con vẽ góc vuông bằng ê ke.", "Con vẽ được đường tròn.", "Con gọi tên đúng các hình."]]
  });

  // ===== Bài 21: Khối lập phương, khối hộp chữ nhật =====
  const demKhoi = () => { const [k, m, so, x] = mot([["lập phương", "mặt", 6], ["lập phương", "đỉnh", 8], ["lập phương", "cạnh", 12], ["hộp chữ nhật", "mặt", 6], ["hộp chữ nhật", "đỉnh", 8], ["hộp chữ nhật", "cạnh", 12]]); return chonSo(`Khối ${k} có mấy ${m}?`, so, `Khối ${k} có 8 đỉnh, 12 cạnh, 6 mặt.`, [4, 6, 8, 12]); };
  const vatKhoi = () => { const [v, k] = mot([["Con xúc xắc", "Khối lập phương"], ["Hộp sữa giấy dài", "Khối hộp chữ nhật"], ["Viên gạch xây", "Khối hộp chữ nhật"], ["Khối ru-bích", "Khối lập phương"]]); return chon(`${v} có dạng gì?`, k, ["Khối lập phương", "Khối hộp chữ nhật", "Khối cầu", "Khối trụ"].filter((x) => x !== k).slice(0, 3), "Lập phương có 6 mặt vuông; hộp chữ nhật có các mặt chữ nhật."); };
  const matGi = () => mot([chon("Các mặt của khối lập phương là hình gì?", "Hình vuông", ["Hình tròn", "Hình tam giác"], "6 mặt đều là hình vuông."), chon("Các mặt của khối hộp chữ nhật thường là hình gì?", "Hình chữ nhật", ["Hình tròn", "Hình tam giác"], "Có khi có mặt vuông, còn lại là chữ nhật.")]);
  const nhieuKhoi = () => { const n = r(2, 9), [k, m, s] = mot([["lập phương", "mặt", 6], ["hộp chữ nhật", "đỉnh", 8], ["lập phương", "cạnh", 12]]); return go(`${n} khối ${k} rời nhau có tất cả … ${m}.`, n * s, `Mỗi khối ${s} ${m}: ${s} × ${n} = ${n * s}.`); };
  const khungDen = () => { const a = r(2, 9) * 10; return go(`Làm khung đèn lồng hình lập phương cạnh ${a} cm. Cần tất cả … cm nan tre.`, a * 12, `12 cạnh: ${a} × 12 = ${a * 12}.`); };
  const dayBuoc = () => { const n = r(2, 6); return go(`Mỗi đỉnh khung đèn lập phương buộc 1 sợi lạt. Làm ${n} khung cần … sợi.`, 8 * n, `Mỗi khung 8 đỉnh: 8 × ${n}.`); };
  const sonMat = () => { const n = r(2, 6); return go(`Sơn tất cả các mặt của ${n} khối hộp chữ nhật, mỗi mặt một lần. Sơn … mặt.`, 6 * n, `6 × ${n}.`); };
  const ru = () => mot([go("Ghép 8 khối lập phương nhỏ thành một khối lập phương lớn. Mỗi mặt của khối lớn nhìn thấy … mặt vuông nhỏ.", 4, "Mỗi mặt có 2 hàng, mỗi hàng 2."), go("Xếp các khối lập phương nhỏ thành 2 tầng, mỗi tầng 6 khối. Có … khối.", 12, "6 × 2 = 12.")]);
  bai(21, {
    mucTieu: ["Nhận biết khối lập phương, khối hộp chữ nhật.", "Đếm đúng đỉnh, cạnh, mặt.", "Tìm vật quanh em có dạng hai khối này."],
    truyen: ["Sinh nhật bạn Nhím, cô Ohmin muốn gói hai hộp quà.", "Một hộp hình xúc xắc, một hộp dài như viên gạch.", "Phải biết hộp có mấy mặt mới cắt đủ giấy gói.", "Con đếm mặt, đỉnh, cạnh cùng cô nhé!"],
    hinh: "🎁🎲📦",
    hoi: ["Con xúc xắc có mấy mặt?", ["6 mặt.", "4 mặt.", "8 mặt."]],
    manh: [["🎲", "Khối lập phương", ["8 đỉnh, 12 cạnh.", "6 mặt đều là hình vuông."]], ["📦", "Khối hộp chữ nhật", ["8 đỉnh, 12 cạnh, 6 mặt.", "Các mặt là hình chữ nhật."]], ["🔍", "Cách đếm mặt", ["Trên, dưới, trước, sau, trái, phải: đủ 6 mặt."]]],
    de: [demKhoi, vatKhoi, matGi, demKhoi, vatKhoi, demKhoi],
    vua: [nhieuKhoi, sonMat, vatKhoi, nhieuKhoi, dayBuoc, ru],
    kho: [khungDen, dayBuoc, ru, khungDen, nhieuKhoi, sonMat],
    tt: [() => noi("Nối đồ vật với dạng khối.", [["con xúc xắc", "khối lập phương"], ["viên gạch", "khối hộp chữ nhật"], ["quả bóng", "khối cầu"], ["lon nước", "khối trụ"]], "Nhìn hình các mặt."), () => xep("Xếp số đỉnh, mặt, cạnh của khối lập phương từ BÉ đến LỚN.", ["số mặt", "số đỉnh", "số cạnh"], "6 mặt, 8 đỉnh, 12 cạnh."), () => nhom("Đồ vật nào có 8 đỉnh?", ["Có 8 đỉnh", "Không có đỉnh"], ["hộp bánh vuông", "tủ lạnh", "xúc xắc"], ["quả bóng", "quả cam", "viên bi"], "Khối cầu không có đỉnh.")],
    ds: [["Khối lập phương có 6 mặt.", true, "Đúng."], ["Khối hộp chữ nhật có 6 đỉnh.", false, "Có 8 đỉnh."], ["Khối lập phương có 12 cạnh.", true, "Đúng."], ["Mặt khối lập phương là hình tròn.", false, "Là hình vuông."], ["Viên gạch có dạng khối hộp chữ nhật.", true, "Đúng."], ["Quả bóng có dạng khối lập phương.", false, "Khối cầu."], ["Hai khối lập phương có 16 đỉnh.", true, "8 × 2 = 16."], ["Khối hộp chữ nhật có 8 cạnh.", false, "Có 12 cạnh."], ["Xúc xắc có 6 mặt.", true, "Đúng."], ["Khối lập phương có các cạnh dài ngắn khác nhau.", false, "Các cạnh bằng nhau."]],
    lat: [["số mặt", "6"], ["số đỉnh", "8"], ["số cạnh", "12"], ["2 khối, số mặt", "12 mặt"], ["2 khối, số đỉnh", "16"], ["xúc xắc", "lập phương"]],
    mo: ["Khối lập phương và khối hộp chữ nhật giống, khác nhau thế nào?", "Giống: 8 đỉnh, 12 cạnh, 6 mặt. Khác: mặt khối lập phương đều là hình vuông bằng nhau."],
    doi: [() => go("Nhà con có 3 hộp bánh hình hộp chữ nhật, tổng cộng … mặt.", 18, "6 × 3 = 18."), () => chon("Đồ nào giống khối hộp chữ nhật?", "Hộp đựng giày", ["Quả bóng rổ", "Cái nón"], "Có 6 mặt chữ nhật."), () => go("Xếp 4 con xúc xắc, tổng có … đỉnh.", 32, "8 × 4 = 32.")],
    boMe: ["Làm hộp quà", "Con sờ vào một cái hộp ở nhà, đếm đỉnh, cạnh, mặt cho bố mẹ nghe.", ["Con đếm đúng 6 mặt.", "Con đếm đúng 8 đỉnh.", "Con đếm đúng 12 cạnh."]]
  });

  // ===== Bài 22: Luyện tập chung (chủ đề 3) =====
  const L = window.BAI_HOC;
  bai(22, {
    mucTieu: ["Ôn trung điểm, hình tròn, góc vuông.", "Ôn hình phẳng và hình khối.", "Giải toán về độ dài các cạnh."],
    truyen: ["Cô Ohmin dẫn con đi thăm công viên Hình Học.", "Cổng hình chữ nhật, hồ nước hình tròn, ghế là khối hộp.", "Muốn qua mỗi khu, con phải giải một câu đố về hình.", "Đi thôi con, bản đồ công viên đây rồi!"],
    hinh: "🗺️⛲🏛️",
    hoi: ["Kể tên các hình phẳng con đã học.", ["Tam giác, tứ giác, hình tròn.", "Xúc xắc, viên gạch.", "Mét, lít."]],
    manh: [["📍", "Trung điểm", ["Chia đoạn thẳng thành hai phần bằng nhau."], doan([["A", 0], ["M", 4], ["B", 8]])], ["⭕", "Hình tròn", ["Đường kính = bán kính × 2."], vongTron()], ["📦", "Khối", ["Lập phương, hộp chữ nhật: 8 đỉnh, 12 cạnh, 6 mặt."]]],
    de: [nuaDoan, goiTen, vuongKo, demCanh, demKhoi, dacDiem],
    vua: [caDoan, dk, bk, canhHV, canhHCN, dongHoGoc],
    kho: [haiTron, vuongTron, nuaVong, khungDen, haiTrung, nhieuKhoi],
    tt: [() => noi("Nối tên với đặc điểm.", [["trung điểm", "chia đôi đoạn thẳng"], ["bán kính", "nối tâm với đường tròn"], ["góc vuông", "kiểm tra bằng ê ke"], ["khối lập phương", "6 mặt vuông"]], "Nhớ lại từng bài."), () => nhom("Hình phẳng hay hình khối?", ["Hình phẳng", "Hình khối"], ["hình vuông", "hình tròn", "hình tam giác"], ["khối lập phương", "khối trụ", "khối cầu"], "Hình khối cầm được, có bề dày."), () => xep("Xếp số cạnh hoặc số mặt từ ÍT đến NHIỀU.", ["tam giác (cạnh)", "tứ giác (cạnh)", "lập phương (mặt)", "lập phương (cạnh)"], "3, 4, 6, 12.")],
    ds: [["AB = 12 cm, trung điểm cách A 6 cm.", true, "12 : 2 = 6."], ["Đường kính bằng nửa bán kính.", false, "Đường kính gấp đôi."], ["Hình vuông có 4 góc vuông.", true, "Đúng."], ["Tam giác có 4 đỉnh.", false, "3 đỉnh."], ["Lập phương có 8 đỉnh.", true, "Đúng."], ["Hộp chữ nhật có 4 mặt.", false, "6 mặt."], ["Bán kính 7 cm thì đường kính 14 cm.", true, "7 × 2 = 14."], ["Lúc 4 giờ hai kim tạo góc vuông.", false, "Chỉ 3 giờ và 9 giờ."], ["Hình chữ nhật dài 8 cm, rộng 2 cm có vòng quanh 20 cm.", true, "(8 + 2) × 2 = 20."], ["Trung điểm có thể nằm ngoài đoạn thẳng.", false, "Nằm trên đoạn thẳng."]],
    lat: [["bán kính 6 cm", "đường kính 12 cm"], ["vuông cạnh 4 cm", "vòng quanh 16 cm"], ["AB = 18 cm, nửa đoạn", "9 cm"], ["lập phương", "12 cạnh"], ["tam giác", "3 góc"], ["ê ke", "góc vuông"]],
    mo: ["Trong phòng con có những hình và khối nào?", "Ví dụ: cửa sổ hình chữ nhật, đồng hồ hình tròn, hộp bút khối hộp chữ nhật, xúc xắc khối lập phương."],
    doi: [() => go("Rào vườn rau vuông cạnh 6 m cần … m rào.", 24, "6 × 4 = 24."), () => go("Bánh sinh nhật tròn đường kính 24 cm, bán kính … cm.", 12, "24 : 2 = 12."), () => go("Sợi dây 36 cm uốn thành hình vuông. Mỗi cạnh … cm.", 9, "36 : 4 = 9.")],
    boMe: ["Bản đồ hình học", "Con vẽ bản đồ phòng mình bằng các hình đã học.", ["Con dùng ít nhất 3 loại hình.", "Con chỉ được một góc vuông.", "Con kể được một vật dạng khối."]]
  });
})();
