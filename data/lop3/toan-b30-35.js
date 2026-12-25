// Toán 3 tập một, bài 30–35 (mi-li-mét, gam, mi-li-lít, độ C). Dạng bài theo Vở bài tập Toán 3.
(function () {
  const T = window.TOAN, { bai, r, lay, mot, so, chon, go, noi, xep, nhom, svg, net, chuSvg, nhietKe } = T;
  const thuocMm = (mm) => { const X = (v) => 20 + v * 8; let s = `<rect x="14" y="40" width="${X(60) - 8}" height="40" fill="#ffe9a8" stroke="#24314f"/>`; for (let i = 0; i <= 60; i++) { s += net(X(i), 40, X(i), i % 10 === 0 ? 62 : 50).replace('stroke-width="3"', 'stroke-width="1"'); if (i % 10 === 0) s += chuSvg(X(i), 76, i / 10, 13); } s += net(X(0), 26, X(mm), 26) + chuSvg(X(0), 18, "A", 15) + chuSvg(X(mm), 18, "B", 15); return svg(520, 90, s, "Đoạn thẳng trên thước"); };

  // ===== Bài 30: Mi-li-mét =====
  const cmMm = () => { const a = r(2, 30); return go(`${a} cm = … mm`, a * 10, `1 cm = 10 mm nên ${a} cm = ${a * 10} mm.`); };
  const mmCm = () => { const a = r(2, 30); return go(`${a * 10} mm = … cm`, a, `10 mm = 1 cm.`); };
  const hon = () => { const a = r(2, 9), b = r(1, 9); return go(`${a} cm ${b} mm = … mm`, a * 10 + b, `${a} cm = ${a * 10} mm, thêm ${b} mm.`); };
  const mMm = () => mot([go("1 m = … mm", 1000, "1 m = 100 cm = 1 000 mm."), go("1 dm = … mm", 100, "1 dm = 10 cm = 100 mm."), go("1 000 mm = … m", 1, "1 000 mm = 1 m."), go("100 mm = … dm", 1, "100 mm = 1 dm.")]);
  const doThuoc = () => { const mm = r(12, 58); return go("Đoạn thẳng AB dài bao nhiêu mi-li-mét?", mm, `Mỗi cm có 10 vạch mm: đoạn dài ${Math.floor(mm / 10)} cm ${mm % 10} mm = ${mm} mm.`, thuocMm(mm)); };
  const tinhMm = () => { const a = r(150, 500), b = r(120, 400), cong = mot([true, false]); return go(cong ? `${a} mm + ${b} mm = … mm` : `${a + b} mm − ${b} mm = … mm`, cong ? a + b : a, "Tính như số tự nhiên rồi ghi đơn vị mm."); };
  const nhanMm = () => { const a = r(12, 45), k = r(2, 4); return mot([go(`${a} mm × ${k} = … mm`, a * k, `${a} × ${k} = ${a * k}.`), go(`${a * k} mm : ${k} = … mm`, a, `${a * k} : ${k} = ${a}.`)]); };
  const go7 = () => { const d = r(2, 5), n = r(4, 9); return go(`Mỗi tấm gỗ ép dày ${d} mm. Ghép chồng ${n} tấm thì dày … mm.`, d * n, `${d} × ${n} = ${d * n}.`); };
  const mang = () => { const a = r(120, 200), b = r(50, 150); return go(`Búp măng hôm qua cao ${a} mm, hôm nay cao ${a + b} mm. Sau một ngày cao thêm … mm.`, b, `${a + b} − ${a} = ${b}.`); };
  const mua = () => { const a = r(11, 24), k = r(2, 4); return go(`Thứ Ba mưa ${a} mm, Thứ Tư mưa gấp ${k} lần. Thứ Tư mưa … mm.`, a * k, `${a} × ${k} = ${a * k}.`); };
  const ssMm = () => { const a = r(2, 9), lech = mot([-3, 0, 3]); return T.ss(`${a} cm`, a * 10, `${a * 10 + lech} mm`, a * 10 + lech, `${a} cm = ${a * 10} mm, so với ${a * 10 + lech} mm.`); };
  const chauChau = () => { const a = r(3, 4) * 10, b = r(12, 19), c = r(20, 28); return chon(`Cào cào nhảy ${a / 10} cm, bọ ngựa ${b} mm, châu chấu ${c} mm. Ai nhảy xa nhất?`, "Cào cào", ["Bọ ngựa", "Châu chấu"], `Đổi ${a / 10} cm = ${a} mm, lớn hơn ${b} mm và ${c} mm.`); };
  bai(30, { video: true,
    mucTieu: ["Biết đơn vị mi-li-mét (mm).", "Biết 1 cm = 10 mm, 1 m = 1 000 mm.", "Đo, đổi và tính với mi-li-mét."],
    truyen: ["Bạn Kiến Đỏ đi may áo mới ở tiệm của cô Ohmin.", "Cô đo bằng thước xăng-ti-mét, áo lúc thì chật, lúc thì rộng.", "Kiến bé quá, phải dùng đơn vị nhỏ hơn nữa.", "Con học mi-li-mét để đo cho bạn Kiến thật khéo nhé!"],
    hinh: "🐜📏🧵",
    hoi: ["Đo con kiến bằng xăng-ti-mét có chính xác không?", ["Nên dùng mi-li-mét cho đúng hơn.", "Dùng mét.", "Dùng ki-lô-mét."]],
    manh: [["📏", "Mi-li-mét", ["Mi-li-mét viết tắt là mm, là đơn vị đo độ dài rất nhỏ.", "Trên thước, 1 cm được chia thành 10 vạch mm."], thuocMm(35)], ["🔁", "Đổi đơn vị", ["1 cm = 10 mm.", "1 dm = 100 mm.", "1 m = 1 000 mm."]], ["👀", "Ước lượng", ["Bề dày đồng xu khoảng 2 mm.", "Con kiến dài khoảng 5 mm."]]],
    de: [cmMm, mmCm, doThuoc, mMm, cmMm, doThuoc],
    vua: [hon, tinhMm, nhanMm, ssMm, doThuoc, hon],
    kho: [mang, go7, mua, mang, go7, chauChau],
    tt: [() => noi("Nối hai số đo bằng nhau.", [["3 cm", "30 mm"], ["1 m", "1 000 mm"], ["2 dm", "200 mm"], ["5 cm 5 mm", "55 mm"]], "1 cm = 10 mm."), () => xep("Xếp các độ dài từ NGẮN đến DÀI.", ["9 mm", "2 cm", "35 mm", "1 dm"], "Đổi ra mm: 9, 20, 35, 100."), () => nhom("Đo vật này nên dùng đơn vị nào?", ["Mi-li-mét", "Mét"], ["bề dày quyển vở", "con kiến", "hạt gạo"], ["chiều dài lớp học", "chiều cao cột cờ", "sân trường"], "Vật rất nhỏ đo bằng mm.")],
    ds: [["1 cm = 10 mm", true, "Đúng."], ["1 m = 100 mm", false, "1 m = 1 000 mm."], ["3 cm = 30 mm", true, "3 × 10 = 30."], ["20 mm = 20 cm", false, "20 mm = 2 cm."], ["1 dm = 100 mm", true, "Đúng."], ["5 cm 2 mm = 7 mm", false, "5 cm 2 mm = 52 mm."], ["15 mm dài hơn 1 cm.", true, "1 cm = 10 mm."], ["4 cm ngắn hơn 35 mm.", false, "4 cm = 40 mm, dài hơn."], ["Bề dày đồng xu khoảng 2 mm.", true, "Đúng."], ["Chiều dài bút chì khoảng 15 mm.", false, "Khoảng 15 cm."]],
    lat: [["1 cm", "10 mm"], ["1 dm", "100 mm"], ["1 m", "1 000 mm"], ["3 cm 5 mm", "35 mm"], ["70 mm", "7 cm"], ["250 mm + 250 mm", "500 mm"]],
    mo: ["Vì sao cần đơn vị mi-li-mét khi đã có xăng-ti-mét?", "Vì có những vật ngắn hơn 1 cm hoặc dài không tròn xăng-ti-mét; mm giúp đo chính xác hơn."],
    doi: [() => go("Ruột chì bút kim dày 1 mm. Xếp sát 10 ruột chì rộng … cm.", 1, "10 mm = 1 cm."), () => go("Con cao thêm 2 cm, tức là thêm … mm.", 20, "2 × 10 = 20."), () => chon("Bề dày quyển sách Toán khoảng:", "6 mm", ["6 m", "6 dm"], "Sách dày chưa tới 1 cm.")],
    boMe: ["Đo những vật tí hon", "Con dùng thước đo hạt gạo, cúc áo, đồng xu theo mm.", ["Con đặt vạch 0 trùng một đầu.", "Con đọc đúng số mm.", "Con đổi được cm sang mm."]]
  });

  // ===== Bài 31: Gam =====
  const can = (ds) => { const tong = ds.reduce((a, b) => a + b, 0); let s = net(40, 100, 360, 100) + `<path d="M200 100 l-20 36 h40Z" fill="#8a94a6"/>`; ds.forEach((g, i) => { s += `<rect x="${50 + i * 46}" y="68" width="40" height="30" rx="5" fill="#c9d3e3" stroke="#24314f"/>` + chuSvg(70 + i * 46, 88, g + "", 13); }); s += `<circle cx="300" cy="76" r="24" fill="#ffb347" stroke="#24314f"/>` + chuSvg(300, 82, "?", 18); return { tong, hinh: svg(400, 140, s, "Cân thăng bằng") }; };
  const canThang = () => { const { tong, hinh } = can(lay([500, 200, 100, 50, 20], 2 + r(0, 1))); return go("Cân thăng bằng. Vật bên phải nặng bao nhiêu gam? (quả cân ghi theo gam)", tong, `Cân thăng bằng nên vật nặng bằng tổng các quả cân: ${tong} g.`, hinh); };
  const kgG = () => mot([go("1 kg = … g", 1000, "1 kg = 1 000 g."), go("1 000 g = … kg", 1, "1 000 g = 1 kg."), (() => { const a = r(1, 9) * 100; return go(`1 kg − ${a} g = … g`, 1000 - a, `1 000 g − ${a} g.`); })()]);
  const tinhG = () => { const a = r(150, 450), b = r(120, 400), cong = mot([true, false]); return go(cong ? `${a} g + ${b} g = … g` : `${a + b} g − ${b} g = … g`, cong ? a + b : a, "Tính như số tự nhiên, đơn vị là g."); };
  const nhanG = () => { const a = r(8, 90), k = r(3, 9); return mot([go(`${a} g × ${k} = … g`, a * k, `${a} × ${k} = ${a * k}.`), go(`${a * k} g : ${k} = … g`, a, `${a * k} : ${k} = ${a}.`)]); };
  const uocG = () => { const [v, dung, sai] = mot([["Quả táo nặng khoảng:", "200 g", ["2 g", "200 kg"]], ["Cái bút máy nặng khoảng:", "20 g", ["20 kg", "2 kg"]], ["Xe đạp trẻ em nặng khoảng:", "20 kg", ["20 g", "200 g"]], ["Máy tính xách tay nặng khoảng:", "2 kg", ["20 g", "20 kg"]], ["Quả trứng gà nặng khoảng:", "60 g", ["6 kg", "600 g"]]]); return chon(v, dung, sai, "Vật cầm nhẹ tay đo bằng gam; vật nặng đo bằng ki-lô-gam."); };
  const duong = () => { const a = r(1, 3) * 100 + 50, b = r(1, 3) * 100; return go(`Lọ có 1 kg đường, lấy ra ${a} g rồi lấy thêm ${b} g. Còn … g.`, 1000 - a - b, `1 kg = 1 000 g; 1 000 − ${a} − ${b} = ${1000 - a - b}.`); };
  const mi = () => { const g = r(6, 9) * 10 + 5, n = r(3, 5); return go(`Một gói mì nặng ${g} g, một hộp ngũ cốc nặng 500 g. ${n} gói mì và 1 hộp nặng … g.`, g * n + 500, `${g} × ${n} = ${g * n}; thêm 500.`); };
  const hopQua = () => { const b = r(1, 4) * 100, n = r(2, 4); return go(`Một hộp quà A nặng bằng ${n} hộp B và 1 quả cân 100 g. Mỗi hộp B nặng ${b} g. Hộp A nặng … g.`, n * b + 100, `${b} × ${n} + 100.`); };
  const gao = () => mot([go("Có quả cân 100 g và 200 g, cân một lần để lấy 300 g gạo thì đặt … quả cân cùng một đĩa.", 2, "100 + 200 = 300."), go("Đặt quả cân 200 g một đĩa, 100 g và gạo đĩa kia, cân thăng bằng. Gạo nặng … g.", 100, "200 − 100 = 100.")]);
  bai(31, { video: true,
    mucTieu: ["Biết đơn vị gam (g), 1 kg = 1 000 g.", "Đọc cân đĩa, cân đồng hồ.", "Tính và giải toán với đơn vị gam."],
    truyen: ["Cô Ohmin làm bánh sinh nhật cho bạn Sóc.", "Công thức ghi 200 gam bột, 50 gam đường.", "Cái cân ki-lô-gam to quá, không đo nổi chút bột bé xíu.", "Con làm quen với gam và cân cho đúng nhé!"],
    hinh: "⚖️🎂🌾",
    hoi: ["Cân một cái thìa nên dùng đơn vị nào?", ["Gam.", "Ki-lô-gam.", "Lít."]],
    manh: [["⚖️", "Gam", ["Gam viết tắt là g, dùng cân vật nhẹ.", "Các quả cân thường gặp: 500 g, 200 g, 100 g, 50 g, 20 g."]], ["🔁", "Đổi đơn vị", ["1 kg = 1 000 g."]], ["👀", "Đọc cân", ["Cân đĩa thăng bằng thì hai bên nặng bằng nhau.", "Cộng các quả cân để biết khối lượng."], can([200, 100]).hinh]],
    de: [canThang, kgG, canThang, uocG, canThang, uocG],
    vua: [tinhG, nhanG, canThang, tinhG, nhanG, kgG],
    kho: [duong, mi, hopQua, duong, mi, gao],
    tt: [() => noi("Nối vật với cân nặng hợp lí.", [["cái bút", "20 g"], ["quả táo", "200 g"], ["máy tính xách tay", "2 kg"], ["xe đạp trẻ em", "20 kg"]], "Ước lượng theo vật quen thuộc."), () => xep("Xếp từ NHẸ đến NẶNG.", ["50 g", "500 g", "1 kg", "2 kg"], "1 kg = 1 000 g."), () => nhom("Nặng hơn hay nhẹ hơn 1 kg?", ["Nhẹ hơn 1 kg", "Nặng hơn 1 kg"], ["quả trứng", "quyển vở", "cái thìa"], ["bao gạo", "em bé", "cái tủ"], "1 kg xấp xỉ 1 lít nước.")],
    ds: [["1 kg = 1 000 g", true, "Đúng."], ["1 kg = 100 g", false, "1 kg = 1 000 g."], ["500 g + 500 g = 1 kg", true, "1 000 g."], ["Quả cam nặng khoảng 200 kg.", false, "Khoảng 200 g."], ["Gam viết tắt là g.", true, "Đúng."], ["900 g nặng hơn 1 kg.", false, "900 < 1 000."], ["200 g + 100 g = 300 g", true, "Đúng."], ["72 g : 8 = 8 g", false, "72 : 8 = 9."], ["8 g × 9 = 72 g", true, "Đúng."], ["Cân thăng bằng thì hai bên nặng khác nhau.", false, "Hai bên bằng nhau."]],
    lat: [["1 kg", "1 000 g"], ["500 g + 200 g", "700 g"], ["430 g − 180 g", "250 g"], ["8 g × 9", "72 g"], ["72 g : 8", "9 g"], ["1 kg − 500 g", "500 g"]],
    mo: ["1 kg bông và 1 kg sắt, cái nào nặng hơn? Vì sao?", "Nặng bằng nhau vì đều là 1 kg; bông chỉ to hơn thôi."],
    doi: [() => go("Con ăn hộp sữa chua 100 g, uống thêm một hộp như thế. Tất cả … g.", 200, "100 × 2 = 200."), () => go("Gói kẹo 250 g, 4 gói nặng … g.", 1000, "250 × 4 = 1 000 g = 1 kg."), () => chon("Trên gói muối ghi 500 g. Đó là:", "nửa ki-lô-gam", ["5 ki-lô-gam", "một phần mười ki-lô-gam"], "500 g bằng nửa của 1 000 g.")],
    boMe: ["Đọc nhãn trong bếp", "Con đọc số gam ghi trên các gói đồ ăn và so xem gói nào nặng hơn.", ["Con đọc đúng 3 nhãn.", "Con xếp được từ nhẹ đến nặng.", "Con nói được 1 kg = 1 000 g."]]
  });

  // ===== Bài 32: Mi-li-lít =====
  const ca = (ds) => svg(ds.length * 90 + 10, 140, ds.map((v, i) => { const x = 14 + i * 90, h = v / 5; return `<rect x="${x}" y="10" width="60" height="100" fill="#fff" stroke="#24314f" stroke-width="3"/><rect x="${x + 2}" y="${108 - h * 0.98}" width="56" height="${h * 0.98}" fill="#9fd3ff"/>` + chuSvg(x + 30, 132, v + " ml", 15); }).join(""), "Các ca nước");
  const lMl = () => mot([go("1 l = … ml", 1000, "1 l = 1 000 ml."), go("1 000 ml = … l", 1, "1 000 ml = 1 l.")]);
  const tongCa = () => { const ds = [r(1, 4) * 100, r(1, 3) * 100, r(1, 3) * 100]; return go("Rót hết nước từ một bình sang 3 ca như hình. Lúc đầu bình có … ml.", ds[0] + ds[1] + ds[2], `${ds.join(" + ")} = ${ds[0] + ds[1] + ds[2]} ml.`, ca(ds)); };
  const tinhMl = () => { const a = r(2, 6) * 50, b = r(1, 5) * 50, cong = mot([true, false]); return go(cong ? `${a} ml + ${b} ml = … ml` : `${a + b} ml − ${b} ml = … ml`, cong ? a + b : a, "Tính rồi ghi đơn vị ml."); };
  const nhanMl = () => { const a = r(3, 9), k = r(2, 9); return mot([go(`${a} ml × ${k} = … ml`, a * k, `${a} × ${k} = ${a * k}.`), go(`${a * k} ml : ${k} = … ml`, a, `${a * k} : ${k} = ${a}.`)]); };
  const nhieuNhat = () => { const ds = lay([150, 200, 300, 450, 500], 3), m = Math.max(...ds), i = ds.indexOf(m), ten = ["Ca A", "Ca B", "Ca C"]; return chon("Ca nào đựng nhiều nước nhất?", ten[i], ten.filter((_, k) => k !== i), `${ten[i]} có ${m} ml, nhiều nhất.`, ca(ds)); };
  const conLai = () => { const a = r(3, 6) * 100, b = r(1, 3) * 100; return go(`Bình có 1 l nước, Việt rót ra một ca ${a} ml và một ca ${b} ml. Bình còn … ml.`, 1000 - a - b, `1 000 − ${a} − ${b} = ${1000 - a - b}.`); };
  const sua = () => { const n = r(6, 12) * 10; return go(`Hộp sữa 250 ml, Việt dùng ${n} ml làm bánh. Còn … ml.`, 250 - n, `250 − ${n} = ${250 - n}.`); };
  const coc = () => { const c = mot([100, 200, 250, 500]); return go(`Rót 1 l nước vào đầy các cốc ${c} ml. Được … cốc.`, 1000 / c, `1 000 ml : ${c} ml = ${1000 / c}.`); };
  const haiCa = () => mot([go("Có ca 250 ml và ca 100 ml. Đong đầy ca 250 ml rồi rót đầy 2 lần ca 100 ml. Trong ca to còn … ml.", 50, "250 − 100 − 100 = 50."), go("Có ca 400 ml và ca 250 ml. Đong đầy ca 400 ml rồi rót sang đầy ca 250 ml. Trong ca to còn … ml.", 150, "400 − 250 = 150.")]);
  const uocMl = () => { const [q, d, s] = mot([["Một thìa thuốc ho khoảng:", "5 ml", ["5 l", "500 ml"]], ["Một hộp sữa nhỏ con uống khoảng:", "180 ml", ["18 l", "2 ml"]], ["Một xô nước khoảng:", "10 l", ["10 ml", "100 ml"]], ["Một bát nước khoảng:", "200 ml", ["2 l", "20 l"]]]); return chon(q, d, s, "Lượng ít đo bằng ml, nhiều đo bằng l."); };
  bai(32, { video: true,
    mucTieu: ["Biết đơn vị mi-li-lít (ml), 1 l = 1 000 ml.", "Đọc vạch chia trên ca đong.", "Tính và giải toán với ml."],
    truyen: ["Bạn Gấu Trúc bị ho, cô Ohmin đi lấy thuốc.", "Bác sĩ dặn uống đúng 5 mi-li-lít mỗi lần.", "Cả nhà chỉ có cái ca một lít, to quá.", "Con học mi-li-lít để đong thuốc cho đúng nhé!"],
    hinh: "🐼🥄🧪",
    hoi: ["Hộp sữa nhỏ con uống ghi số nào hợp lí?", ["180 ml.", "1 l.", "5 l."]],
    manh: [["🥛", "Mi-li-lít", ["Mi-li-lít viết tắt là ml, đo lượng chất lỏng ít."], ca([100, 300, 500])], ["🔁", "Đổi đơn vị", ["1 l = 1 000 ml."]], ["🧪", "Đọc ca đong", ["Đặt ca trên mặt phẳng, đọc vạch ngang với mặt nước."]]],
    de: [lMl, uocMl, nhieuNhat, uocMl, nhieuNhat, lMl],
    vua: [tongCa, tinhMl, nhanMl, tongCa, tinhMl, nhanMl],
    kho: [conLai, sua, coc, conLai, sua, haiCa],
    tt: [() => noi("Nối vật với lượng nước hợp lí.", [["thìa thuốc", "5 ml"], ["hộp sữa nhỏ", "180 ml"], ["chai nước lọc", "500 ml"], ["xô nước", "10 l"]], "Ước lượng."), () => xep("Xếp từ ÍT đến NHIỀU.", ["50 ml", "500 ml", "1 l", "2 l"], "1 l = 1 000 ml."), () => nhom("Nhiều hơn hay ít hơn 1 l?", ["Ít hơn 1 l", "Nhiều hơn 1 l"], ["một cốc nước", "một thìa canh", "một hộp sữa"], ["một bồn tắm", "một xô đầy", "một bể cá"], "1 l bằng chai nước to.")],
    ds: [["1 l = 1 000 ml", true, "Đúng."], ["1 l = 100 ml", false, "1 l = 1 000 ml."], ["500 ml + 500 ml = 1 l", true, "1 000 ml."], ["Một thìa canh đựng khoảng 2 l.", false, "Khoảng 15 ml."], ["Mi-li-lít viết tắt là ml.", true, "Đúng."], ["999 ml nhiều hơn 1 l.", false, "999 < 1 000."], ["250 ml + 100 ml = 350 ml", true, "Đúng."], ["27 ml : 9 = 4 ml", false, "27 : 9 = 3."], ["9 ml × 3 = 27 ml", true, "Đúng."], ["Đo sữa bằng gam và đo nước bằng mét.", false, "Chất lỏng đong bằng l, ml."]],
    lat: [["1 l", "1 000 ml"], ["250 ml + 100 ml", "350 ml"], ["350 ml − 250 ml", "100 ml"], ["9 ml × 3", "27 ml"], ["1 l − 700 ml", "300 ml"], ["2 ca 500 ml", "1 l"]],
    mo: ["Làm sao biết cái cốc ở nhà đựng được bao nhiêu mi-li-lít?", "Đổ đầy nước vào cốc rồi rót sang ca đong có vạch và đọc số."],
    doi: [() => go("Mỗi ngày con uống 6 cốc nước, mỗi cốc 150 ml. Cả ngày uống … ml.", 900, "150 × 6 = 900."), () => go("Chai dầu ăn 1 l, mẹ dùng 250 ml. Còn … ml.", 750, "1 000 − 250 = 750."), () => go("Nước rửa tay 500 ml chia vào 5 chai nhỏ, mỗi chai … ml.", 100, "500 : 5 = 100.")],
    boMe: ["Đong nước", "Con dùng ca đong rót nước vào cốc, chai rồi đọc số ml.", ["Con đọc đúng vạch.", "Con ước lượng rồi kiểm tra.", "Con nói được 1 l = 1 000 ml."]]
  });

  // ===== Bài 33: Nhiệt độ =====
  const docNk = () => { const t = mot([5, 10, 15, 20, 25, 30, 35, 40]); return chon(`Cột đỏ của nhiệt kế dâng tới vạch ${t}. Nhiệt độ là:`, `${t} °C`, [`${t + 5} °C`, `${t} g`, `${t} ml`], "Đơn vị đo nhiệt độ là độ xê, viết °C.", nhietKe(t)); };
  const docChu = () => { const [t, chu] = mot([[20, "Hai mươi độ xê"], [35, "Ba mươi lăm độ xê"], [31, "Ba mươi mốt độ xê"], [15, "Mười lăm độ xê"], [37, "Ba mươi bảy độ xê"], [24, "Hai mươi tư độ xê"]]); return chon(`${t} °C đọc là:`, chu, ["Hai mươi độ xê", "Ba mươi lăm độ xê", "Mười lăm độ xê", "Ba mươi mốt độ xê"].filter((x) => x !== chu).slice(0, 3), "Đọc số rồi đọc “độ xê”."); };
  const vietSoNd = () => { const t = r(11, 40); return go(`Viết số đo “${window.TOAN_CHU(t)} độ xê” bằng số: … °C`, t, `Viết ${t} °C.`); };
  window.TOAN_CHU = (n) => { const C = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]; const c = Math.floor(n / 10), d = n % 10; let s = c === 0 ? "" : c === 1 ? "mười" : C[c] + " mươi"; if (d) s += " " + (d === 1 && c > 1 ? "mốt" : d === 5 && c ? "lăm" : d === 4 && c > 1 ? "tư" : C[d]); return s.trim(); };
  const moc = () => mot([chon("Nước đá đang tan có nhiệt độ:", "0 °C", ["100 °C", "37 °C"], "Đó là mốc 0 °C."), chon("Nước đang sôi có nhiệt độ khoảng:", "100 °C", ["0 °C", "37 °C"], "Nước sôi ở 100 °C."), chon("Nhiệt độ cơ thể người khoẻ mạnh khoảng:", "37 °C", ["10 °C", "70 °C"], "Khoảng 37 °C."), chon("Dụng cụ đo nhiệt độ là:", "nhiệt kế", ["cân", "cốc đong"], "Nhiệt kế đo nhiệt độ.")]);
  const caoHon = () => { const a = r(26, 35), b = r(14, a - 4); return go(`Hạ Long ${a} °C, Sa Pa ${b} °C. Hạ Long cao hơn Sa Pa … °C.`, a - b, `${a} − ${b} = ${a - b}.`); };
  const tang = () => { const a = r(18, 26), b = r(3, 10), lenXuong = mot(["tăng", "giảm"]); const kq = lenXuong === "tăng" ? a + b : a - b; return go(`Buổi sáng ${a} °C, buổi trưa ${lenXuong} ${b} °C. Buổi trưa là … °C.`, kq, `${a} ${lenXuong === "tăng" ? "+" : "−"} ${b} = ${kq}.`); };
  const sot = () => { const t = mot([36, 37, 38, 39, 40]); return chon(`Bạn Nam đo được ${t} °C. Nam có sốt không?`, t >= 38 ? "Có sốt" : "Không sốt", [t >= 38 ? "Không sốt" : "Có sốt"], t >= 38 ? "Cao hơn mức bình thường 37 °C." : "Quanh 37 °C là bình thường."); };
  const nong = () => { const ds = lay([[32, "Nha Trang"], [15, "Sa Pa"], [26, "Hạ Long"], [22, "Đà Lạt"]], 3), m = ds.reduce((a, b) => (b[0] > a[0] ? b : a)); return chon(`${ds.map((x) => `${x[1]} ${x[0]} °C`).join(", ")}. Nơi nào nóng nhất?`, m[1], ds.filter((x) => x !== m).map((x) => x[1]), "Số độ lớn hơn thì nóng hơn."); };
  const xepNd = () => { const ds = lay([12, 18, 24, 30, 33], 3); return go(`Trong ngày đo được ${ds.join(" °C, ")} °C. Nhiệt độ cao nhất hơn thấp nhất … °C.`, Math.max(...ds) - Math.min(...ds), `${Math.max(...ds)} − ${Math.min(...ds)}.`); };
  const giua = () => { return go("Ba người có nhiệt độ 38 °C, 36 °C, 37 °C. Người thứ nhất cao nhất, người thứ hai thấp nhất. Người thứ ba là … °C.", 37, "Cao nhất 38, thấp nhất 36, còn lại 37."); };
  bai(33, { video: true,
    mucTieu: ["Biết đơn vị đo nhiệt độ là độ C (°C).", "Đọc được nhiệt kế.", "So sánh nhiệt độ, biết khi nào bị sốt."],
    truyen: ["Sáng nay bạn Cáo đi học mà người nóng bừng.", "Cô Ohmin sờ trán thấy lo lắm.", "Sờ tay thì không biết chính xác, phải có nhiệt kế.", "Con học đọc nhiệt kế để chăm bạn Cáo nhé!"],
    hinh: "🦊🌡️🤒",
    hoi: ["Muốn biết bạn Cáo có sốt không, con dùng gì?", ["Nhiệt kế.", "Cân.", "Thước."]],
    manh: [["🌡️", "Độ C", ["Đơn vị đo nhiệt độ là độ xê, viết °C."], nhietKe(25)], ["🤒", "Cơ thể", ["Khoảng 37 °C là bình thường.", "Từ 38 °C trở lên là sốt, cần báo người lớn."]], ["❄️", "Mốc quen thuộc", ["Nước đá đang tan: 0 °C.", "Nước đang sôi: 100 °C."]]],
    de: [docNk, docChu, moc, docNk, moc, vietSoNd],
    vua: [caoHon, tang, sot, nong, caoHon, tang],
    kho: [xepNd, tang, caoHon, xepNd, giua, sot],
    tt: [() => noi("Nối vật với nhiệt độ.", [["nước đá đang tan", "0 °C"], ["ngày mùa hè nóng", "35 °C"], ["cơ thể khoẻ mạnh", "37 °C"], ["nước đang sôi", "100 °C"]], "Các mốc quen thuộc."), () => xep("Xếp từ LẠNH đến NÓNG.", ["0 °C", "15 °C", "30 °C", "100 °C"], "Số càng lớn càng nóng."), () => nhom("Nên mặc gì?", ["Áo ấm", "Áo mát"], ["8 °C", "12 °C", "15 °C"], ["30 °C", "33 °C", "36 °C"], "Trời lạnh mặc ấm, trời nóng mặc mát.")],
    ds: [["Đơn vị đo nhiệt độ là °C.", true, "Đúng."], ["Đo nhiệt độ bằng cân.", false, "Bằng nhiệt kế."], ["Nước đá đang tan ở 0 °C.", true, "Đúng."], ["Người khoẻ mạnh có nhiệt độ 70 °C.", false, "Khoảng 37 °C."], ["39 °C là bị sốt.", true, "Cao hơn 37 °C."], ["15 °C nóng hơn 30 °C.", false, "30 °C nóng hơn."], ["Nước sôi khoảng 100 °C.", true, "Đúng."], ["Trời 10 °C thì mặc áo cộc.", false, "Trời lạnh, mặc ấm."], ["32 °C là trời nóng.", true, "Đúng."], ["0 °C là rất nóng.", false, "Rất lạnh."]],
    lat: [["nước đá tan", "0 °C"], ["nước sôi", "100 °C"], ["cơ thể khoẻ", "37 °C"], ["đọc 25 °C", "hai mươi lăm độ xê"], ["đo nhiệt độ", "nhiệt kế"], ["sốt cao", "39 °C"]],
    mo: ["Khi thấy người nóng và mệt, con nên làm gì?", "Báo ngay cho bố mẹ hoặc cô giáo, đo nhiệt độ, uống nước và nghỉ ngơi."],
    doi: [() => go("Sáng nay 19 °C, trưa 27 °C. Nhiệt độ tăng … °C.", 8, "27 − 19 = 8."), () => chon("Trời hôm nay 12 °C, con nên:", "mặc áo ấm", ["mặc áo cộc", "đi bơi"], "12 °C là lạnh."), () => go("Nam sốt 39 °C, uống thuốc xong giảm 2 °C. Còn … °C.", 37, "39 − 2 = 37.")],
    boMe: ["Dự báo thời tiết", "Con xem dự báo thời tiết rồi đọc to nhiệt độ cho cả nhà.", ["Con đọc đúng “độ xê”.", "Con so được ngày nào nóng hơn.", "Con khuyên cả nhà mặc gì."]]
  });

  // ===== Bài 34: Thực hành với mm, g, ml, °C =====
  const donVi = () => { const [v, d] = mot([["bề dày đồng xu", "mm"], ["cân nặng quả cam", "g"], ["sữa trong hộp nhỏ", "ml"], ["nhiệt độ phòng", "°C"]]); return chon(`Đo ${v} dùng đơn vị nào?`, d, ["mm", "g", "ml", "°C"].filter((x) => x !== d), "Độ dài: mm; cân nặng: g; chất lỏng: ml; nóng lạnh: °C."); };
  const dungCuDo = () => { const [v, d] = mot([["độ dài", "thước"], ["cân nặng", "cái cân"], ["lượng nước", "ca đong"], ["nhiệt độ", "nhiệt kế"]]); return chon(`Muốn đo ${v}, con dùng:`, d, ["thước", "cái cân", "ca đong", "nhiệt kế"].filter((x) => x !== d), "Mỗi đại lượng có dụng cụ đo riêng."); };
  const uoc = () => { const [q, d, s] = mot([["Quân xe cờ vua nặng khoảng:", "10 g", ["1 kg", "5 kg"]], ["Gói đường to nặng khoảng:", "1 kg", ["10 g", "1 g"]], ["Quả tạ tay nặng khoảng:", "5 kg", ["500 g", "5 g"]], ["Hộp bút dài khoảng:", "15 cm", ["15 mm", "15 dm"]], ["Bát nước đầy khoảng:", "200 ml", ["2 l", "20 ml"]], ["Nước ấm để uống khoảng:", "25 °C", ["70 °C", "100 °C"]]]); return chon(q, d, s, "So với vật con đã biết."); };
  bai(34, { video: true,
    mucTieu: ["Dùng đúng dụng cụ để đo độ dài, cân nặng, dung tích, nhiệt độ.", "Ước lượng rồi đo kiểm tra.", "Tính toán với mm, g, ml, °C."],
    truyen: ["Hôm nay lớp học mở phòng thí nghiệm nhí.", "Trên bàn có thước, cân, ca đong và nhiệt kế.", "Cô Ohmin phát phiếu: đoán trước, đo sau, xem ai đoán gần đúng nhất.", "Con làm nhà khoa học cùng cô nhé!"],
    hinh: "🔬📏⚖️🌡️",
    hoi: ["Muốn biết hộp sữa đựng bao nhiêu, con dùng gì?", ["Ca đong có vạch ml.", "Thước.", "Nhiệt kế."]],
    manh: [["🧰", "Bốn dụng cụ", ["Thước đo mm; cân đo g; ca đong đo ml; nhiệt kế đo °C."]], ["👀", "Ước lượng", ["Đoán trước, rồi đo để kiểm tra."]], ["📝", "Ghi kết quả", ["Luôn viết số kèm đơn vị."]]],
    de: [donVi, dungCuDo, uoc, donVi, uoc, dungCuDo],
    vua: [doThuoc34, canThang34, tongCa34, hon34, tinhTron, uoc],
    kho: [duong34, mang34, conLai34, hopQua34, xepNd34, duong34],
    tt: [() => noi("Nối dụng cụ với đại lượng đo.", [["thước", "độ dài"], ["cái cân", "cân nặng"], ["ca đong", "dung tích"], ["nhiệt kế", "nhiệt độ"]], "Mỗi dụng cụ một việc."), () => nhom("Đơn vị nào đo cân nặng, đơn vị nào đo độ dài?", ["Cân nặng", "Độ dài"], ["g", "kg"], ["mm", "cm", "dm", "m"], "g, kg là cân nặng."), () => xep("Xếp các bước làm thí nghiệm.", ["Đoán kết quả", "Chọn dụng cụ", "Đo cẩn thận", "Ghi số và đơn vị"], "Đoán, chọn, đo, ghi.")],
    ds: [["Đo nước bằng ca đong.", true, "Đúng."], ["Đo bề dày quyển vở bằng nhiệt kế.", false, "Bằng thước."], ["1 cm = 10 mm", true, "Đúng."], ["1 kg = 10 g", false, "1 kg = 1 000 g."], ["1 l = 1 000 ml", true, "Đúng."], ["Quân cờ nặng khoảng 1 kg.", false, "Khoảng 10 g."], ["Trời 35 °C là nóng.", true, "Đúng."], ["150 ml nhiều hơn 500 ml.", false, "Ít hơn."], ["Ghi số đo phải kèm đơn vị.", true, "Đúng."], ["Hộp bút dài khoảng 15 mm.", false, "Khoảng 15 cm."]],
    lat: [["độ dài", "thước"], ["cân nặng", "cân"], ["dung tích", "ca đong"], ["nhiệt độ", "nhiệt kế"], ["1 kg", "1 000 g"], ["1 cm", "10 mm"]],
    mo: ["Vì sao nên ước lượng trước khi đo?", "Để rèn mắt nhìn, tay cầm; và nếu đo ra số quá khác thì biết là mình đọc nhầm."],
    doi: [() => go("Con đo bàn tay dài 12 cm, tức là … mm.", 120, "12 × 10."), () => go("Cân cặp sách được 2 kg, tức là … g.", 2000, "2 × 1 000."), () => go("Con uống 2 hộp sữa 180 ml, tất cả … ml.", 360, "180 × 2.")],
    boMe: ["Phiếu thí nghiệm", "Con đoán và đo 4 thứ trong nhà, ghi vào giấy.", ["Con đoán trước khi đo.", "Con dùng đúng dụng cụ.", "Con ghi đủ đơn vị."]]
  });
  function doThuoc34() { return doThuoc(); }
  function canThang34() { return canThang(); }
  function tongCa34() { return tongCa(); }
  function hon34() { return hon(); }
  function tinhTron() { return mot([tinhG, tinhMl, tinhMm])(); }
  function duong34() { return duong(); }
  function mang34() { return mang(); }
  function conLai34() { return conLai(); }
  function hopQua34() { return hopQua(); }
  function xepNd34() { return xepNd(); }

  // ===== Bài 35: Luyện tập chung (chủ đề 5) =====
  const gapDo = () => { const k = r(2, 3), a = r(12, 30) * k, giam = mot([true, false]); return go(giam ? `${a} mm giảm ${k} lần được … mm` : `${a} mm gấp ${k} lần được … mm`, giam ? a / k : a * k, giam ? `${a} : ${k} = ${a / k}.` : `${a} × ${k} = ${a * k}.`); };
  const ba = () => { const a = r(20, 50), b = r(10, a - 2), c = r(20, 80); return go(`${a} ml − ${b} ml + ${c} ml = … ml`, a - b + c, "Tính từ trái sang phải."); };
  bai(35, { video: true,
    mucTieu: ["Ôn mm, g, ml, °C và đổi đơn vị.", "Tính, so sánh số đo.", "Giải toán thực tế."],
    truyen: ["Cô Ohmin mở quán nước ép trong ngày hội.", "Phải cân quả, đong nước, đo đá và cắt ống hút cho đều.", "Một mình cô làm không xuể.", "Con làm phụ bếp giúp cô nhé!"],
    hinh: "🍹🍊🧊",
    hoi: ["Đong nước ép cho vào cốc dùng đơn vị nào?", ["Mi-li-lít.", "Gam.", "Mi-li-mét."]],
    manh: [["📏", "Độ dài", ["1 cm = 10 mm; 1 m = 1 000 mm."]], ["⚖️", "Khối lượng", ["1 kg = 1 000 g."]], ["🥛", "Dung tích – nhiệt độ", ["1 l = 1 000 ml.", "Đo nhiệt độ bằng °C."]]],
    de: [cmMm, kgG, lMl, donVi, moc, doThuoc],
    vua: [tinhG, tinhMl, tinhMm, gapDo, ba, canThang],
    kho: [duong, conLai, mang, mi, hopQua, coc],
    tt: [() => noi("Nối hai số đo bằng nhau.", [["1 kg", "1 000 g"], ["1 l", "1 000 ml"], ["5 cm", "50 mm"], ["500 g + 500 g", "1 kg "]], "Nhớ cách đổi."), () => nhom("Thuộc đại lượng nào?", ["Dung tích (ml, l)", "Khối lượng (g, kg)"], ["250 ml", "1 l", "5 ml"], ["250 g", "1 kg", "5 g"], "Nhìn đơn vị."), () => xep("Xếp từ BÉ đến LỚN.", ["24 mm", "4 cm", "1 dm", "1 m"], "24, 40, 100, 1 000 mm.")],
    ds: [["832 mm − 228 mm = 604 mm", true, "Đúng."], ["215 ml + 37 ml = 242 ml", false, "215 + 37 = 252."], ["1 kg nặng hơn 800 g.", true, "1 000 > 800."], ["42 mm giảm 2 lần là 40 mm.", false, "42 : 2 = 21."], ["42 mm gấp 2 lần là 84 mm.", true, "Đúng."], ["60 ml : 4 = 16 ml", false, "60 : 4 = 15."], ["24 mm × 4 = 96 mm", true, "Đúng."], ["37 g + 182 g = 209 g", false, "219 g."], ["Người khoẻ khoảng 37 °C.", true, "Đúng."], ["1 m = 100 mm", false, "1 m = 1 000 mm."]],
    lat: [["1 kg", "1 000 g"], ["1 l", "1 000 ml"], ["5 cm", "50 mm"], ["42 mm : 2", "21 mm"], ["24 mm × 4", "96 mm"], ["1 000 ml − 300 ml", "700 ml"]],
    mo: ["Kể một lần ở nhà con cần đo lường.", "Ví dụ: đong gạo nấu cơm, đo chiều cao, cân hoa quả, đo nhiệt độ khi ốm."],
    doi: [() => go("Mẹ mua 1 kg táo và 500 g nho. Tất cả … g.", 1500, "1 000 + 500."), () => go("Ống hút dài 20 cm cắt đôi, mỗi đoạn … mm.", 100, "10 cm = 100 mm."), () => go("Pha 200 ml nước cam với 100 ml nước lọc, được … ml.", 300, "200 + 100.")],
    boMe: ["Pha nước cùng bố mẹ", "Con đong nước, cân đường theo công thức rồi pha nước chanh.", ["Con đong đúng ml.", "Con cân đúng g.", "Con nói được công thức."]]
  });
})();
