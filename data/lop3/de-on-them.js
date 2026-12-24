// Đề ôn cuối học kì I tự soạn (6 đề Toán, 4 đề Tiếng Việt). Cấu trúc và dạng bài tham khảo đề của trường và sách Archimedes.
// Bài đọc Tiếng Việt do người soạn app viết mới. Số trong đề Toán cố định theo từng đề (đáp án do máy tính).
(function () {
  const { c, go, ds, mo, chia, toan, tv } = window.DE_HELP;

  function deToan(so) {
    let h = so * 7919 + 13;
    const r = (a, b) => { h = (h * 48271) % 2147483647; return a + (h % (b - a + 1)); };
    const L = "ABCD";
    // trắc nghiệm số: đáp án đúng xoay vị trí theo câu
    let k = so;
    const tn = (q, dung, ...them) => {
      const s = [];
      for (const x of [...them, dung + 1, dung - 1, dung + 10, dung - 10, dung + 2]) if (x !== dung && x >= 0 && !s.includes(x) && s.length < 3) s.push(x);
      const v = k++ % 4;
      s.splice(v, 0, dung);
      return c(0.5, q, L[v], s.map(String));
    };
    const chu = (q, dung, ...sai) => { const v = k++ % (sai.length + 1); sai.splice(v, 0, dung); return c(0.5, q, L[v], sai); };

    const t = r(2, 9), ch = r(1, 9), dv = r(1, 9);
    const b1 = r(6, 9), q1 = r(4, 9);
    const sbc = r(3, 7), qd = r(5, 9), du = r(1, sbc - 1);
    const n1 = r(3, 8), k1 = r(3, 6);
    const p = r(3, 8), pq = r(6, 12);
    const bk = r(3, 12);
    const a = r(21, 80), b = r(3, 8), d = r(3, 8);
    const l1 = r(4, 9), l2 = r(3, 8);
    const g1 = r(2, 8) * 50;
    const p1 = [
      tn(`Số gồm ${t} trăm, ${ch} chục, ${dv} đơn vị là:`, t * 100 + ch * 10 + dv, t * 100 + dv * 10 + ch, ch * 100 + t * 10 + dv),
      tn(`${b1} × ${q1} = ?`, b1 * q1, b1 * q1 + b1, b1 * q1 - b1),
      tn(`Số dư trong phép chia ${sbc * qd + du} : ${sbc} là:`, du, qd, sbc),
      tn(`Gấp ${n1} lên ${k1} lần được:`, n1 * k1, n1 + k1),
      tn(`1/${p} của ${p * pq} kg là … kg.`, pq, p * pq - pq),
      tn(`Hình tròn có bán kính ${bk} cm thì đường kính là … cm.`, bk * 2, bk, bk * 4),
      tn(`Giá trị của biểu thức ${a} + ${b} × ${d} là:`, a + b * d, (a + b) * d),
      tn(`Giảm ${l1 * l2} đi ${l2} lần được:`, l1, l1 * l2 - l2),
      chu("Khối lập phương có:", "6 mặt, 8 đỉnh, 12 cạnh", "4 mặt, 8 đỉnh, 12 cạnh", "6 mặt, 12 đỉnh, 8 cạnh"),
      tn(`1 kg − ${g1} g = … g`, 1000 - g1, 100 - g1 / 10)
    ];
    let x, y; do { x = r(104, 330); y = r(2, 6); } while (x * y > 999);
    const s = r(3, 8), sq = r(105, Math.floor(999 / s));
    const m = r(2, 9), mq = r(3, 9), mc = r(20, 90);
    const e = r(120, 400), f = r(3, 6), g = r(2, 5);
    const kg = r(24, 45), lan = r(2, 4);
    const sp = r(3, 6), mo1 = r(20, 45), da = r(8, 15);
    const p2 = [
      go(0.5, `Đặt tính rồi tính: ${x} × ${y} = …`, x * y),
      go(0.5, `Đặt tính rồi tính: ${s * sq} : ${s} = …`, sq),
      go(0.5, `Tính giá trị biểu thức: (${e} − ${g * f}) : ${f} + ${mc} = …`, (e - g * f) % f === 0 ? (e - g * f) / f + mc : "?"),
      go(0.5, `Tìm số trong chỗ trống: … : ${m} = ${mq}`, m * mq),
      go(1, `Bao gạo thứ nhất nặng ${kg} kg, bao thứ hai nặng gấp ${lan} lần bao thứ nhất. Cả hai bao nặng bao nhiêu ki-lô-gam?`, kg * (lan + 1), { donVi: "kg", gt: `Bao hai: ${kg} × ${lan} = ${kg * lan}; cả hai: ${kg} + ${kg * lan} = ${kg * (lan + 1)}.` }),
      go(1, `Có ${sp} thùng, mỗi thùng ${mo1} l dầu. Đã bán ${da} l. Còn lại bao nhiêu lít dầu?`, sp * mo1 - da, { donVi: "l", gt: `${mo1} × ${sp} = ${sp * mo1}; ${sp * mo1} − ${da} = ${sp * mo1 - da}.` }),
      go(0.5, `Nâng cao: Một phép chia cho ${s} có thương là ${mq} và số dư lớn nhất. Số bị chia là …`, s * mq + s - 1, { gt: `Số dư lớn nhất là ${s - 1}.` }),
      go(0.5, `Nâng cao: Tính cách thuận tiện: ${a} + ${b * 7} + ${100 - a} + ${100 - b * 7} = …`, 200)
    ];
    // biểu thức phải chia hết: chỉnh lại số bị trừ
    const e2 = g * f + f * r(12, 40);
    p2[2] = go(0.5, `Tính giá trị biểu thức: (${e2} − ${g * f}) : ${f} + ${mc} = …`, (e2 - g * f) / f + mc);
    return toan("h" + so, `Đề thi thử học kì I số ${so}`, p1, p2);
  }

  const abc = (q, dung, ...sai) => { const v = q.length % (sai.length + 1); sai.splice(v, 0, dung); return c(0, q, "ABCD"[v], sai); };
  const doc = (ten, doan) => ({ ten, nguon: "Bài đọc viết riêng để ôn tập", doan });
  const trai = (tu, ...a) => go(0, `Từ trái nghĩa với “${tu}” là …`, a);

  const h1 = tv("tv-h1", "Đề thi thử số 1: Chiếc ô của bà", 40, doc("Chiếc ô của bà", [
    "Chiều nay trời đổ mưa to. Na đứng ở cửa lớp, nhìn sân trường trắng xoá và lo lắng vì quên mang áo mưa.",
    "Bỗng Na thấy bà đang đi vào cổng. Bà cầm chiếc ô tím đã cũ, ống quần xắn cao. Đến nơi, bà nghiêng ô che hết cho Na, còn một bên vai bà ướt sũng.",
    "Na kéo cán ô về phía bà và nói: “Bà ơi, bà che đi, cháu đi sát vào bà là được ạ.” Bà cười, đôi mắt ánh lên niềm vui."
  ]), [
    abc("Vì sao Na lo lắng?", "Vì trời mưa to mà Na quên áo mưa.", "Vì Na chưa làm xong bài.", "Vì Na bị lạc đường."),
    abc("Ai đến đón Na?", "Bà", "Mẹ", "Anh trai"),
    abc("Chi tiết nào cho thấy bà rất thương Na?", "Bà che hết ô cho Na, vai mình bị ướt.", "Bà cầm chiếc ô tím.", "Bà đi vào cổng trường."),
    abc("Việc Na kéo ô về phía bà cho thấy Na là người thế nào?", "Biết quan tâm, thương bà.", "Nhõng nhẽo.", "Nghịch ngợm."),
    abc("Câu “Bà ơi, bà che đi, cháu đi sát vào bà là được ạ.” là lời của ai?", "Na", "Bà", "Cô giáo"),
    abc("Từ nào là từ chỉ đặc điểm?", "cũ", "ô", "che"),
    abc("Dấu hai chấm trong bài dùng để:", "báo hiệu lời nói của nhân vật", "liệt kê sự vật", "kết thúc câu"),
    abc("Câu nào có hình ảnh so sánh?", "Giọt mưa trong như hạt ngọc.", "Trời đổ mưa to.", "Bà đi vào cổng."),
    trai("to", "nhỏ", "bé"), trai("ướt", "khô", "khô ráo"),
    mo(0, "Viết 3–4 câu kể về một lần người thân chăm sóc con.", "Kể đúng một việc, nói được tình cảm của mình; đầu câu viết hoa, cuối câu có dấu.")
  ]);
  const h2 = tv("tv-h2", "Đề thi thử số 2: Vườn rau của lớp", 40, doc("Vườn rau của lớp", [
    "Góc sân sau trường có một mảnh đất nhỏ. Cô giáo cùng lớp 3A quyết định biến nó thành vườn rau.",
    "Các bạn nam cuốc đất, các bạn nữ gieo hạt. Mỗi sáng, tổ trực mang bình tưới nước cho vườn. Ban đầu, Tuấn chẳng thích việc này vì sợ bẩn tay.",
    "Một tuần sau, những mầm cải xanh non nhú lên khỏi mặt đất. Tuấn reo to: “Cây của mình mọc rồi!” Từ hôm đó, ngày nào Tuấn cũng đến sớm để thăm vườn."
  ]), [
    abc("Vườn rau được làm ở đâu?", "Góc sân sau trường", "Trên sân thượng", "Trước cổng trường"),
    abc("Ai tưới vườn mỗi sáng?", "Tổ trực", "Cô giáo", "Bác bảo vệ"),
    abc("Lúc đầu vì sao Tuấn không thích?", "Vì sợ bẩn tay.", "Vì mệt.", "Vì không có bình tưới."),
    abc("Điều gì làm Tuấn thay đổi?", "Thấy mầm cải mọc lên.", "Được cô tặng quà.", "Được ăn rau."),
    abc("Bài đọc muốn nói với con điều gì?", "Tự tay chăm sóc sẽ thấy yêu công việc.", "Không nên trồng rau.", "Chỉ bạn nữ mới làm vườn được."),
    abc("Từ nào chỉ hoạt động?", "gieo", "non", "vườn"),
    abc("Câu “Cây của mình mọc rồi!” là câu:", "cảm", "hỏi", "khiến"),
    abc("Câu nào là câu khiến?", "Bạn tưới rau giúp tớ nhé!", "Rau đã lên xanh.", "Ai gieo hạt đấy?"),
    trai("sớm", "muộn", "trễ"), trai("sạch", "bẩn", "dơ"),
    mo(0, "Đặt một câu có hình ảnh so sánh nói về cây rau non.", "Ví dụ: “Mầm cải xanh như những ngọn đèn nhỏ.”")
  ]);
  const h3 = tv("tv-h3", "Đề thi thử số 3: Bác đưa thư", 40, doc("Bác đưa thư", [
    "Xóm nhỏ của Vy nằm tít cuối con đường đất. Ngày nào bác Tư đưa thư cũng đạp xe qua đó, dù trời nắng như đổ lửa hay mưa tầm tã.",
    "Hôm ấy mưa lớn, đường trơn. Bác Tư vẫn đến, áo mưa sũng nước. Bác lấy từ trong ngực ra một phong thư khô nguyên: thư của bố Vy gửi từ đảo xa.",
    "Vy mời bác vào nhà và rót cho bác cốc nước ấm. Bác xoa đầu Vy rồi lại lên đường, vì còn nhiều nhà đang chờ thư."
  ]), [
    abc("Bác Tư làm nghề gì?", "Đưa thư", "Lái xe", "Dạy học"),
    abc("Bác giữ thư khỏi ướt bằng cách nào?", "Cất thư trong ngực áo.", "Để thư ở giỏ xe.", "Phơi thư ngoài nắng."),
    abc("Thư do ai gửi?", "Bố của Vy", "Bà của Vy", "Bạn của Vy"),
    abc("Vy đã làm gì để cảm ơn bác?", "Mời bác vào nhà, rót nước ấm.", "Tặng bác chiếc ô.", "Đưa bác về."),
    abc("Bác Tư là người thế nào?", "Tận tuỵ, có trách nhiệm.", "Vội vàng, cẩu thả.", "Lười biếng."),
    abc("“Trời nắng như đổ lửa” muốn nói trời:", "rất nóng", "rất lạnh", "có cháy"),
    abc("Từ nào chỉ sự vật?", "phong thư", "rót", "ấm"),
    abc("Câu nào dùng để hỏi?", "Bác có lạnh không ạ?", "Cháu mời bác uống nước ạ.", "Trời mưa to quá!"),
    trai("xa", "gần"), trai("ấm", "lạnh", "nguội"),
    mo(0, "Viết 3–4 câu nói lời cảm ơn một người làm việc giúp ích cho xóm con.", "Nói được người đó làm việc gì, con cảm ơn vì điều gì.")
  ]);
  const h4 = tv("tv-h4", "Đề thi thử số 4: Con suối nhỏ", 40, doc("Con suối nhỏ", [
    "Đầu bản có một con suối nhỏ. Nước suối trong veo, nhìn thấy cả những viên sỏi trắng dưới đáy.",
    "Mùa hè, suối là chiếc quạt mát của cả bản. Trẻ con lội suối bắt cua, các mẹ giặt áo, tiếng cười vang khắp bờ.",
    "Có lần, vài người vứt túi rác xuống suối. Già làng gọi mọi người cùng vớt rác và dặn: “Suối sạch thì bản mình mới khoẻ.” Từ đó, không ai vứt rác xuống suối nữa."
  ]), [
    abc("Con suối ở đâu?", "Đầu bản", "Giữa phố", "Sau núi tuyết"),
    abc("Nước suối thế nào?", "Trong veo", "Đục ngầu", "Đen sẫm"),
    abc("Câu “Suối là chiếc quạt mát của cả bản” ý nói:", "Suối làm cho bản mát mẻ.", "Trong suối có quạt.", "Người bản bán quạt."),
    abc("Khi có rác, già làng đã làm gì?", "Gọi mọi người cùng vớt rác.", "Lấp suối.", "Chuyển bản đi nơi khác."),
    abc("Bài đọc nhắc chúng ta:", "giữ sạch nguồn nước", "không được chơi ngoài trời", "không giặt áo"),
    abc("Từ nào chỉ đặc điểm?", "trắng", "sỏi", "vớt"),
    abc("Tên riêng viết đúng là:", "Tây Bắc", "tây Bắc", "Tây bắc"),
    abc("Điền dấu câu: “Mọi người ơi, hãy giữ suối sạch nhé…”", "!", "?", ","),
    trai("trong", "đục"), trai("vui", "buồn"),
    mo(0, "Viết 3–4 câu kể một việc con đã làm để giữ sạch trường, lớp hoặc nhà.", "Có việc làm cụ thể và cảm nghĩ; đầu câu viết hoa, cuối câu có dấu.")
  ]);

  const toanMoi = [1, 2, 3, 4, 5, 6].map(deToan);
  const i = window.DE_THI.findIndex((d) => d.mon !== "Toán");
  window.DE_THI.splice(i, 0, ...toanMoi);
  window.DE_THI.push(h1, h2, h3, h4);
})();
