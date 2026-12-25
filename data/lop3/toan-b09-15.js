// Toán 3 tập một, bài 9–15. Dạng bài theo SGK và Vở bài tập Toán 3 (Kết nối tri thức).
(function () {
  const T = window.TOAN, { bai, bang1, bang, r, lay, mot, chon, go, chonSo, ss, noi, xep, nhom, phan, nhomVat } = T;

  bang1(9, 6, ["Cô Ohmin được tặng một hộp bút chì màu thật đẹp.", "Mỗi hộp nhỏ có đúng 6 chiếc bút đủ màu.", "Cô muốn chia bút cho cả lớp thú rừng mà chưa biết có bao nhiêu chiếc.", "Con học bảng 6 rồi đếm bút giúp cô nhé!"], "🖍️🦉🖍️", ["5 hộp bút, mỗi hộp 6 chiếc. Có tất cả bao nhiêu chiếc?", ["6 × 5 = 30 chiếc.", "6 + 5 = 11 chiếc.", "65 chiếc."]],
    [() => go("Mỗi hộp có 6 bút chì màu. 5 hộp có … bút.", 30, "6 × 5 = 30."), () => go("Xếp 48 cái bánh vào các hộp, mỗi hộp 6 cái. Được … hộp.", 8, "48 : 6 = 8."), () => go("Phòng họp có 36 ghế xếp đều thành 6 hàng. Mỗi hàng … ghế.", 6, "36 : 6 = 6.")]);
  bang1(10, 7, ["Một tuần lễ có bảy ngày, con biết rồi đúng không?", "Cô Ohmin hẹn bạn Nhím mấy tuần nữa sẽ đi dã ngoại.", "Bạn Nhím sốt ruột muốn biết còn bao nhiêu ngày nữa.", "Con dùng bảng nhân 7 để đếm ngày giúp bạn ấy nhé!"], "📅🦔⛺", ["3 tuần lễ có bao nhiêu ngày?", ["7 × 3 = 21 ngày.", "7 + 3 = 10 ngày.", "73 ngày."]],
    [() => go("Một tuần có 7 ngày. 4 tuần có … ngày.", 28, "7 × 4 = 28."), () => go("Thanh tre dài 49 cm cắt thành 7 đoạn bằng nhau. Mỗi đoạn … cm.", 7, "49 : 7 = 7."), () => go("Mỗi lọ cắm 7 bông hoa. 6 lọ cắm … bông.", 42, "7 × 6 = 42.")]);
  bang1(11, 8, ["Dưới hồ có bác Bạch Tuộc đang đan lưới.", "Bác ấy có đúng 8 cái tay, tay nào cũng bận.", "Cả nhà Bạch Tuộc đến giúp, thế là có rất nhiều tay.", "Con đếm tay bằng bảng nhân 8 cùng cô nhé!"], "🐙🕸️🐙", ["5 con bạch tuộc có bao nhiêu cái tay?", ["8 × 5 = 40 tay.", "8 + 5 = 13 tay.", "85 tay."]],
    [() => go("Mỗi hộp có 8 cái bánh. 5 hộp có … cái.", 40, "8 × 5 = 40."), () => go("Chia đều 64 viên bi vào 8 hộp. Mỗi hộp … viên.", 8, "64 : 8 = 8."), () => go("48 cái bánh xếp đều vào 8 khay. Mỗi khay … cái.", 6, "48 : 8 = 6.")]);
  bang1(12, 9, ["Đội múa rồng của khu rừng đang tập cho ngày hội.", "Mỗi đội cần đúng 9 bạn nâng thân rồng.", "Cô Ohmin phải tính xem cần gọi bao nhiêu bạn cho đủ các đội.", "Con giúp cô bằng bảng nhân, bảng chia 9 nhé!"], "🐉🥁🐉", ["3 đội múa rồng, mỗi đội 9 bạn. Cần bao nhiêu bạn?", ["9 × 3 = 27 bạn.", "9 + 3 = 12 bạn.", "93 bạn."]],
    [() => go("Mỗi đội múa rồng có 9 người. 3 đội có … người.", 27, "9 × 3 = 27."), () => go("Cô Lan có 36 bông hồng, mỗi lọ cắm 9 bông. Cắm được … lọ.", 4, "36 : 9 = 4."), () => go("27 bạn nhảy dây chia đều thành 9 nhóm. Mỗi nhóm … bạn.", 3, "27 : 9 = 3.")]);

  // ===== Bài 13: Tìm thành phần trong phép nhân, phép chia =====
  const bq = () => [r(2, 9), r(2, 10)];
  const thuaSo = () => { const [b, q] = bq(), truoc = mot([true, false]); return go(truoc ? `… × ${b} = ${b * q}` : `${b} × … = ${b * q}`, q, `Thừa số = tích : thừa số kia: ${b * q} : ${b} = ${q}.`); };
  const sbc = () => { const [b, q] = bq(); return go(`… : ${b} = ${q}`, b * q, `Số bị chia = thương × số chia: ${q} × ${b} = ${b * q}.`); };
  const soChia = () => { const [b, q] = bq(); return go(`${b * q} : … = ${q}`, b, `Số chia = số bị chia : thương: ${b * q} : ${q} = ${b}.`); };
  const tenTP = () => { const b = r(2, 9), q = lay([2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== b), 1)[0], [ten, s] = mot([["số bị chia", b * q], ["số chia", b], ["thương", q]]); return chon(`Trong phép chia ${b * q} : ${b} = ${q}, số ${s} gọi là:`, ten, ["số bị chia", "số chia", "thương", "thừa số"].filter((x) => x !== ten).slice(0, 3), "Số đem chia là số bị chia, số chia cho là số chia, kết quả là thương."); };
  const cachTim = () => mot([chon("Muốn tìm số bị chia, con làm thế nào?", "Lấy thương nhân số chia", ["Lấy thương chia số chia", "Lấy thương cộng số chia"], "Chia ngược lại với nhân."), chon("Muốn tìm thừa số, con làm thế nào?", "Lấy tích chia thừa số kia", ["Lấy tích nhân thừa số kia", "Lấy tích trừ thừa số kia"], "Tích chia một thừa số được thừa số kia."), chon("Muốn tìm số chia, con làm thế nào?", "Lấy số bị chia chia cho thương", ["Lấy số bị chia nhân thương", "Lấy thương chia số bị chia"], "Ví dụ 12 : … = 4 thì số chia là 12 : 4 = 3.")]);
  const canMam = () => { const k = r(3, 9), l = r(4, 9); return go(`Có ${k} can nước mắm như nhau chứa tất cả ${k * l} l. Mỗi can chứa … l.`, l, `${k * l} : ${k} = ${l}.`); };
  const oTo = () => { const q = r(3, 9); return go(`Đếm được ${4 * q} bánh xe, mỗi ô tô con có 4 bánh. Có … ô tô.`, q, `${4 * q} : 4 = ${q}.`); };
  const thuyen = () => { const q = r(3, 9), b = r(4, 8); return go(`Có ${b * q} khách du lịch, mỗi thuyền chở ${b} khách. Cần … thuyền.`, q, `${b * q} : ${b} = ${q}.`); };
  const chiaKeo = () => { const n = r(2, 9), q = r(3, 8); return go(`Chia một số kẹo cho ${n} bạn, mỗi bạn được ${q} cái. Lúc đầu có … cái kẹo.`, n * q, `Số bị chia = ${q} × ${n} = ${n * q}.`); };
  const haiBuocX = () => { const b = r(2, 7), q = r(3, 9), c = r(10, 40); return go(`Một số nhân với ${b} rồi cộng ${c} thì được ${b * q + c}. Số đó là …`, q, `Làm ngược: ${b * q + c} − ${c} = ${b * q}; ${b * q} : ${b} = ${q}.`); };
  const haiSo = () => { const q = r(2, 3), m = r(5, 9); return go(`Hai số bé hơn ${m} có thương là ${m - 1 >= q * 2 ? q : 2}, số bé là 2. Số lớn là …`, (m - 1 >= q * 2 ? q : 2) * 2, "Số lớn = thương × số bé."); };
  const mamThung = () => { const b = r(3, 6), q = r(4, 9); return go(`${b} can như nhau đựng ${b * q} l. Hỏi ${b + 2} can như thế đựng … l.`, (b + 2) * q, `Một can: ${b * q} : ${b} = ${q} l. ${b + 2} can: ${q} × ${b + 2} = ${(b + 2) * q} l.`); };
  bai(13, {
    mucTieu: ["Gọi đúng tên thừa số, tích, số bị chia, số chia, thương.", "Tìm được thừa số, số bị chia, số chia chưa biết.", "Giải toán tìm một phần khi biết tổng số."],
    truyen: ["Đêm qua chuột nhắt gặm mất vài con số trong sổ của cô Ohmin.", "Phép nhân, phép chia nào cũng thủng một lỗ.", "May là trong phép tính, các số luôn mách nhau.", "Con làm thám tử tìm lại số bị mất cùng cô nhé!"],
    hinh: "🐭📒❓",
    hoi: ["… × 5 = 30. Con tìm số bị mất thế nào?", ["Lấy 30 chia 5.", "Lấy 30 trừ 5.", "Lấy 30 nhân 5."]],
    manh: [["✖️", "Tìm thừa số", ["Thừa số × thừa số = tích.", "Thừa số chưa biết = tích : thừa số kia.", "… × 4 = 12: tính 12 : 4 = 3."]], ["➗", "Tìm số bị chia", ["Số bị chia : số chia = thương.", "Số bị chia = thương × số chia.", "… : 4 = 9: tính 9 × 4 = 36."]], ["🔎", "Tìm số chia", ["Số chia = số bị chia : thương.", "18 : … = 2: tính 18 : 2 = 9."]]],
    de: [thuaSo, sbc, soChia, thuaSo, tenTP, cachTim],
    vua: [canMam, oTo, thuyen, chiaKeo, sbc, soChia],
    kho: [haiBuocX, mamThung, haiBuocX, mamThung, chiaKeo, haiSo],
    tt: [() => noi("Nối phép tính bị mất số với số cần tìm.", [["… × 4 = 12", 3], ["8 × … = 40", 5], ["… : 4 = 9", 36], ["42 : … = 7", 6]], "Nhân thì tìm bằng chia; tìm số bị chia bằng nhân."), () => nhom("Muốn tìm số bị mất, làm phép NHÂN hay CHIA?", ["Làm phép NHÂN", "Làm phép CHIA"], ["… : 4 = 9", "… : 7 = 5", "… : 8 = 6"], ["… × 9 = 45", "18 : … = 2", "7 × … = 49"], "Chỉ khi tìm số bị chia mới làm phép nhân."), () => xep("Xếp các số cần tìm từ BÉ đến LỚN.", ["… × 9 = 18", "… × 5 = 25", "… : 2 = 4", "… : 4 = 3"], "Các số cần tìm: 2, 5, 8, 12.")],
    ds: [["… × 4 = 12 thì số cần tìm là 3.", true, "12 : 4 = 3."], ["… : 4 = 9 thì số cần tìm là 13.", false, "Số bị chia = 9 × 4 = 36."], ["40 : … = 8 thì số cần tìm là 5.", true, "40 : 8 = 5."], ["7 × … = 49 thì số cần tìm là 42.", false, "49 : 7 = 7."], ["… : 7 = 5 thì số cần tìm là 35.", true, "5 × 7 = 35."], ["Muốn tìm thừa số, lấy tích chia thừa số kia.", true, "Đúng quy tắc."], ["Muốn tìm số chia, lấy thương nhân số bị chia.", false, "Số chia = số bị chia : thương."], ["18 : … = 2 thì số cần tìm là 9.", true, "18 : 2 = 9."], ["8 × … = 40 thì số cần tìm là 32.", false, "40 : 8 = 5."], ["Trong 54 : 6 = 9, số 54 là số bị chia.", true, "54 là số đem chia."]],
    lat: [["… × 4 = 12", "3"], ["8 × … = 40", "5"], ["… : 4 = 9", "36"], ["42 : … = 7", "6"], ["… × 9 = 72", "8"], ["… : 7 = 5", "35"]],
    mo: ["12 : … = 4 và … : 4 = 3: vì sao một câu làm phép chia, một câu làm phép nhân?", "Câu đầu tìm số chia: 12 : 4 = 3. Câu sau tìm số bị chia: 3 × 4 = 12."],
    doi: [() => go("Con xếp 24 quyển sách đều vào 4 ngăn. Mỗi ngăn … quyển.", 6, "24 : 4 = 6."), () => go("Mẹ chia kẹo cho 3 anh em, mỗi người 5 cái. Mẹ có … cái.", 15, "5 × 3 = 15."), () => go("6 bạn ngồi đều vào các bàn, mỗi bàn 2 bạn. Cần … bàn.", 3, "6 : 2 = 3.")],
    boMe: ["Trò “che số”", "Bố mẹ viết một phép nhân hoặc chia, che một số. Con tìm số bị che.", ["Con nói đúng tên số bị che.", "Con tìm đúng số.", "Con tự ra đề cho bố mẹ."]]
  });

  // ===== Bài 14: Một phần mấy (giữ video mở bài và máy cắt bánh đã làm) =====
  const DOC = { 2: "hai", 3: "ba", 4: "tư", 5: "năm", 6: "sáu", 7: "bảy", 8: "tám", 9: "chín" };
  const khac = (n, k = 3) => lay([2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== n), k);
  const nhinHinh = () => { const n = r(2, 9), ve = mot([window.SIM.tron, window.SIM.chuNhat]); return chon("Đã tô màu một phần mấy hình?", "1/" + n, khac(n).map((x) => "1/" + x), `Hình chia ${n} phần bằng nhau, tô 1 phần.`, ve(n)); };
  const cachDoc = () => { const n = r(2, 9); return chon(`1/${n} đọc là:`, "Một phần " + DOC[n], khac(n).map((x) => "Một phần " + DOC[x]), "Đọc số dưới gạch ngang sau chữ “một phần”."); };
  const cachViet = () => { const n = r(2, 9); return chon(`“Một phần ${DOC[n]}” viết là:`, "1/" + n, khac(n).map((x) => "1/" + x), `Viết 1 ở trên, ${n} ở dưới.`); };
  const bangNhau = () => { const n = r(3, 8), dung = Math.random() < 0.5; return chon(`Đã tô màu 1/${n} hình. Đúng hay sai?`, dung ? "Đúng" : "Sai", [dung ? "Sai" : "Đúng"], dung ? `Hình chia ${n} phần BẰNG NHAU, tô 1 phần.` : "Các phần không bằng nhau nên không gọi là một phần mấy.", window.SIM.tron(n, 1, !dung)); };
  const soQua = () => { const n = r(2, 6), q = r(2, 4), [vat, ten] = mot([["🍎", "quả táo"], ["🍊", "quả cam"], ["🌸", "bông hoa"], ["🐟", "con cá"], ["🌰", "hạt dẻ"]]); return go(`Có ${n * q} ${ten}. 1/${n} số ${ten} là … ${ten}.`, q, `Chia ${n * q} thành ${n} phần bằng nhau: ${n * q} : ${n} = ${q}.`, nhomVat(vat, n * q, q)); };
  const motPhanSo = () => { const n = r(2, 9), q = r(3, 10), dv = mot(["kg", "l", "m", "cm"]); return go(`1/${n} của ${n * q} ${dv} là … ${dv}.`, q, `${n * q} : ${n} = ${q}.`); };
  const conLai = () => { const n = r(3, 6), q = r(4, 9); return go(`Mẹ có ${n * q} quả trứng, dùng 1/${n} số trứng. Mẹ còn … quả.`, n * q - q, `Đã dùng ${n * q} : ${n} = ${q} quả; còn ${n * q} − ${q} = ${n * q - q}.`); };
  const soSanhP = () => { const [a, b] = lay([2, 3, 4, 5, 6, 8], 2); return chon(`Hai cái bánh to bằng nhau. Miếng nào to hơn?`, "1/" + Math.min(a, b) + " cái bánh", ["1/" + Math.max(a, b) + " cái bánh", "Hai miếng bằng nhau"], "Chia càng nhiều phần thì mỗi phần càng nhỏ.", `<div class="bo-hinh">${phan(a)}${phan(b)}</div>`); };
  const tong = () => { const n = r(3, 8), q = r(3, 9); return go(`1/${n} số bi của Nam là ${q} viên. Nam có tất cả … viên bi.`, n * q, `${n} phần bằng nhau, mỗi phần ${q} viên: ${q} × ${n} = ${n * q}.`); };
  const gio = () => mot([chon("1/2 của 1 giờ là bao nhiêu phút?", "30 phút", ["12 phút", "50 phút", "20 phút"], "60 : 2 = 30."), chon("1/4 của 1 giờ là bao nhiêu phút?", "15 phút", ["25 phút", "40 phút", "4 phút"], "60 : 4 = 15."), chon("Số nào lớn nhất?", "1/2 của 18", ["1/3 của 18", "1/6 của 18", "1/9 của 18"], "18 : 2 = 9 là lớn nhất.")]);
  bai(14, {
    mucTieu: ["Nhận biết một phần hai, một phần ba, … một phần chín.", "Đọc và viết được một phần mấy.", "Tìm được một phần mấy của một nhóm đồ vật."],
    truyen: ["Đêm Trung thu, Mai và Rô-bốt chỉ còn một chiếc bánh nướng.", "Rô-bốt nói: mình chia đôi, mỗi bạn một phần nhé.", "Đúng lúc đó Việt và Nam chạy tới.", "Có 4 bạn mà chỉ có 1 cái bánh, chia sao cho công bằng?"],
    hinh: phan(1),
    hoi: ["Làm thế nào để 4 bạn đều được phần bánh như nhau?", ["Cắt bánh làm 4 phần bằng nhau.", "Cắt đôi, rồi lại cắt đôi mỗi nửa.", "Ai đến trước được miếng to."]],
    manh: [["🌓", "Một phần hai", ["Chia hình tròn thành 2 phần bằng nhau, tô 1 phần.", "Đã tô màu một phần hai hình tròn. Viết là 1/2."], phan(2)], ["🍕", "Một phần tư", ["Chia thành 4 phần bằng nhau, tô 1 phần.", "Viết là 1/4, đọc là một phần tư."], phan(4)], ["🧺", "Một phần mấy của một nhóm", ["Chia đồ vật thành các phần bằng nhau, lấy 1 phần.", "Muốn tìm 1/3 của 12, ta tính 12 : 3 = 4."], nhomVat("🍊", 12, 4)]],
    de: [nhinHinh, cachDoc, cachViet, nhinHinh, bangNhau, soQua],
    vua: [soQua, motPhanSo, soSanhP, motPhanSo, bangNhau, conLai],
    kho: [conLai, tong, gio, tong, () => { const n = r(3, 8), q = r(4, 9); return go(`Sợi dây dài ${n * q} cm, cắt đi 1/${n} sợi dây. Đoạn còn lại dài … cm.`, n * q - q, `Cắt đi ${n * q} : ${n} = ${q}; còn ${n * q - q}.`); }, () => { const q = r(3, 8); return go(`Bà chia ${q * 8} cái bánh vào 8 đĩa như nhau. An lấy 1 đĩa, tức là An lấy 1/… số bánh.`, 8, "Có 8 đĩa bằng nhau, lấy 1 đĩa là một phần tám."); }],
    tt: [() => noi("Nối cách viết với cách đọc.", [["1/5", "Một phần năm"], ["1/3", "Một phần ba"], ["1/2", "Một phần hai"], ["1/4", "Một phần tư"]], "Nhìn số ở dưới gạch ngang."), () => xep("Xếp các miếng bánh từ NHỎ đến TO.", ["1/8", "1/5", "1/3", "1/2"], "Chia càng nhiều phần thì miếng càng nhỏ."), () => nhom("Cái nào bằng 3, cái nào bằng 4?", ["Bằng 3", "Bằng 4"], ["1/2 của 6", "1/3 của 9", "1/5 của 15"], ["1/2 của 8", "1/3 của 12", "1/4 của 16"], "Lấy số đó chia cho số phần.")],
    ds: [["1/4 đọc là một phần tư.", true, "Đúng."], ["1/3 của 12 là 3.", false, "12 : 3 = 4."], ["1/2 của 10 kg là 5 kg.", true, "10 : 2 = 5."], ["Miếng 1/8 cái bánh to hơn miếng 1/4 cái bánh đó.", false, "Chia 8 phần thì mỗi phần nhỏ hơn."], ["1/6 của 18 là 3.", true, "18 : 6 = 3."], ["Chia hình thành 3 phần to nhỏ khác nhau, mỗi phần là 1/3.", false, "Phải chia các phần bằng nhau."], ["1/5 của 30 phút là 6 phút.", true, "30 : 5 = 6."], ["1/9 của 27 là 18.", false, "27 : 9 = 3."], ["1/2 cái bánh còn gọi là một nửa cái bánh.", true, "Đúng."], ["1/7 đọc là bảy phần một.", false, "Đọc là một phần bảy."]],
    lat: [["1/2 của 10", "5"], ["1/3 của 12", "4"], ["1/4 của 24", "6"], ["1/5 của 15", "3"], ["1/6 của 42", "7"], ["1/8 của 64", "8"]],
    mo: ["Vì sao phải chia thành các phần BẰNG NHAU?", "Vì nếu các phần to nhỏ khác nhau thì lấy 1 phần mỗi lần được một lượng khác nhau, không gọi là một phần mấy được."],
    doi: [() => go("Nhà con mua 12 quả trứng, sáng nay ăn 1/4. Đã ăn … quả.", 3, "12 : 4 = 3."), () => go("Hộp sữa chua có 8 hũ, con được 1/2. Con được … hũ.", 4, "8 : 2 = 4."), () => go("Tổ con có 10 bạn, 1/5 số bạn trực nhật. Có … bạn trực.", 2, "10 : 5 = 2.")],
    boMe: ["Chia bánh công bằng", "Con chia một cái bánh hoặc quả cam thành các phần bằng nhau cho cả nhà.", ["Con chia được các phần bằng nhau.", "Con nói đúng mỗi người được một phần mấy.", "Con đố bố mẹ: 1/2 và 1/4, phần nào to hơn?"]]
  });

  // ===== Bài 15: Luyện tập chung (chủ đề 2) =====
  const k = bang([4, 6, 7, 8, 9]);
  const dia = () => { const q = r(3, 8); return go(`Nam có ${7 * q} quả cam, xếp mỗi đĩa 7 quả. Được … đĩa.`, q, `${7 * q} : 7 = ${q}.`); };
  const li = () => { const n = r(5, 9); return go(`Mai xếp mỗi bàn 6 cái li, xếp ${n} bàn. Tất cả … cái li.`, 6 * n, `6 × ${n} = ${6 * n}.`); };
  const sao = () => { const q = r(2, 6); return go(`Có ${q * 8} ngôi sao. 1/8 số sao là … ngôi.`, q, `${q * 8} : 8 = ${q}.`); };
  const lonNhat = () => { const ds = lay([[6, 5], [4, 7], [3, 9], [8, 4], [7, 7], [9, 6], [8, 8]], 4), m = ds.reduce((a, b) => (b[0] * b[1] > a[0] * a[1] ? b : a)); return chon("Phép tính nào có kết quả LỚN NHẤT?", `${m[0]} × ${m[1]}`, ds.filter((x) => x !== m).map((x) => `${x[0]} × ${x[1]}`), ds.map((x) => `${x[0]} × ${x[1]} = ${x[0] * x[1]}`).join("; ") + "."); };
  const chuoi = () => { const q = r(2, 9), m = r(2, 9); return go(`${q * 4} → chia 4 → nhân ${m}. Kết quả là …`, q * m, `${q * 4} : 4 = ${q}; ${q} × ${m} = ${q * m}.`); };
  bai(15, {
    mucTieu: ["Ôn bảng nhân, chia từ 2 đến 9.", "Ôn một phần mấy và tìm thành phần chưa biết.", "Giải toán hai bước."],
    truyen: ["Sắp đến ngày hội, cô Ohmin chuẩn bị quà cho cả khu rừng.", "Cam xếp đĩa, li xếp bàn, sao treo lên cây.", "Việc gì cũng cần nhân, chia và chia phần cho đều.", "Con ôn lại các bảng rồi làm cùng cô nhé!"],
    hinh: "🍊⭐🥛",
    hoi: ["6 × 7 và 7 × 6 có bằng nhau không?", ["Bằng nhau, đều là 42.", "Không bằng nhau.", "Con chưa biết."]],
    manh: [["✖️", "Đổi chỗ thừa số", ["6 × 7 = 7 × 6 = 42.", "Nhớ một phép là được hai phép."]], ["🍕", "Một phần mấy", ["Muốn tìm 1/4 của 20, lấy 20 : 4 = 5."]], ["🧩", "Tìm số chưa biết", ["Làm phép tính ngược lại."]]],
    de: [k.de[0], k.de[1], k.de[5], sao, motPhanSo, k.de[6]],
    vua: [dia, li, thuaSo, sbc, soQua, chuoi],
    kho: [lonNhat, conLai, chuoi, haiBuocX, tong, conLai],
    tt: [() => noi("Nối phép tính với kết quả.", [["7 × 4", 28], ["8 × 6", 48], ["9 × 5", 45], ["8 × 8", 64]], "Đọc thuộc bảng nhân."), () => nhom("Kết quả bé hơn 7 hay lớn hơn hoặc bằng 7?", ["Bé hơn 7", "Từ 7 trở lên"], ["28 : 7", "45 : 9", "48 : 8"], ["35 : 5", "72 : 9", "63 : 7"], "Tính thương rồi so với 7."), () => xep("Xếp kết quả từ BÉ đến LỚN.", ["16 : 2", "3 × 4", "6 × 5", "8 × 7"], "8 < 12 < 30 < 56.")],
    ds: [["6 × 7 = 7 × 6", true, "Đổi chỗ thừa số, tích không đổi."], ["9 × 6 = 56", false, "9 × 6 = 54."], ["63 : 7 = 9", true, "7 × 9 = 63."], ["1/3 của 27 là 8.", false, "27 : 3 = 9."], ["8 × 4 = 32", true, "Đúng bảng 8."], ["42 : 6 = 8", false, "42 : 6 = 7."], ["1/5 của 30 là 6.", true, "30 : 5 = 6."], ["5 × 8 = 45", false, "5 × 8 = 40."], ["… × 8 = 56 thì số cần tìm là 7.", true, "56 : 8 = 7."], ["72 : … = 9 thì số cần tìm là 9.", false, "72 : 9 = 8."]],
    lat: [["6 × 7", "42"], ["8 × 4", "32"], ["9 × 9", "81"], ["56 : 7", "8"], ["1/3 của 27", "9"], ["7 × 7", "49"]],
    mo: ["Con quên 7 × 8. Con nghĩ cách nào?", "Đổi thành 8 × 7; hoặc lấy 7 × 7 = 49 rồi cộng 7 được 56."],
    doi: [() => go("Nhà có 4 người, mỗi người uống 2 cốc nước buổi sáng. Cả nhà uống … cốc.", 8, "2 × 4 = 8."), () => go("Con gấp 36 con hạc trong 6 ngày, mỗi ngày như nhau. Mỗi ngày … con.", 6, "36 : 6 = 6."), () => go("Đĩa có 16 quả nho, con ăn 1/4. Còn … quả.", 12, "Ăn 4 quả, còn 12.")],
    boMe: ["Thi đọc bảng nhân", "Con đọc các bảng nhân từ 2 đến 9, bố mẹ bấm giờ.", ["Con đọc đúng bảng 6, 7.", "Con đọc đúng bảng 8, 9.", "Con tính được một phần mấy của một nhóm đồ."]]
  });
})();
