// Thử thách nâng cao Toán và Tiếng Việt – câu tự soạn, chỉ dùng kiến thức lớp 3 chương trình hiện hành. Mỗi đề 10 câu, mỗi câu 1 điểm.
(function () {
  const { svg, net, chu } = window.DE_HELP;
  const { noi, nhom, gach, dau, mo } = window.DE_TV;
  const so = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const go = (q, a, gt, donVi, hinh) => ({ k: "go", d: 1, q, a: Array.isArray(a) ? a : [so(a), String(a)].filter((x, i, m) => m.indexOf(x) === i).flatMap((x) => (/²/.test(donVi) ? [x, `${x} ${donVi.replace("²", "2")}`] : [x])), gt, ...(donVi && { donVi }), ...(hinh && { hinh }) });
  const de = (id, mon, ten, phan, doc, tenPhan) => window.DE_THI.push({ id, ky: "nc", mon, ten, phut: 40, phan: [{ ten: tenPhan, doc, cau: phan.map((c) => ({ ...c, d: 1 })) }] });
  const M = (n) => window.DE_HELP.may(900 + n);

  // ================= TOÁN =================
  let { abc } = M(1);
  de("nc-t1", "Toán", "Thử thách 1: Dãy số và quy luật", [
    go("Dãy số: 1; 4; 7; 10; … Số thứ 10 của dãy là …", 28, "Mỗi số hơn số trước 3. Từ số thứ nhất đến số thứ 10 có 9 lần cộng 3: 1 + 3 × 9 = 28."),
    go("Dãy số: 2; 3; 5; 8; 12; 17; … Số tiếp theo là …", 23, "Các số lần lượt hơn nhau 1, 2, 3, 4, 5 nên tiếp theo cộng 6: 17 + 6 = 23."),
    go("Dãy số: 1; 2; 3; 5; 8; 13; … Số tiếp theo là …", 21, "Từ số thứ ba, mỗi số bằng tổng hai số đứng ngay trước: 8 + 13 = 21."),
    go("Dãy số: 3; 6; 12; 24; … Số tiếp theo là …", 48, "Mỗi số gấp đôi số trước: 24 × 2 = 48."),
    go("Từ 1 đến 50 có bao nhiêu số chia hết cho 5?", 10, "Các số 5; 10; 15; …; 50, chính là 5 × 1 đến 5 × 10: có 10 số.", "số"),
    go("Viết liền nhau các số từ 1 đến 20 thì phải viết bao nhiêu chữ số?", 31, "Từ 1 đến 9 có 9 chữ số. Từ 10 đến 20 có 11 số, mỗi số 2 chữ số: 11 × 2 = 22. Tất cả: 9 + 22 = 31.", "chữ số"),
    go("Dây cờ treo theo thứ tự đỏ, vàng, xanh, đỏ, vàng, xanh, … Lá cờ thứ 20 màu gì?", ["vàng", "màu vàng"], "Cứ 3 lá lặp lại một lần. 20 : 3 = 6 (dư 2) nên lá thứ 20 giống lá thứ 2: màu vàng."),
    go("Hôm nay là thứ Ba. Sau 30 ngày nữa là thứ mấy?", ["thứ Năm", "Năm", "thứ 5", "5"], "30 : 7 = 4 (dư 2). Sau 4 tuần vẫn là thứ Ba, thêm 2 ngày là thứ Năm."),
    abc("Hình thứ nhất có 1 chấm, hình thứ hai có 4 chấm, hình thứ ba có 9 chấm, hình thứ tư có 16 chấm. Hình thứ sáu có bao nhiêu chấm?", "36", ["25", "30", "32"], "1 = 1 × 1; 4 = 2 × 2; 9 = 3 × 3; 16 = 4 × 4 nên hình thứ sáu có 6 × 6 = 36 chấm."),
    go("Tổng các số 1 + 2 + 3 + … + 9 + 10 = …", 55, "Ghép cặp: 1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6 đều bằng 11. Có 5 cặp: 11 × 5 = 55.")
  ], null, "Tìm quy luật (10 điểm)");

  ({ abc } = M(2));
  de("nc-t2", "Toán", "Thử thách 2: Tính nhanh và tìm số bí ẩn", [
    go("Tính nhanh: 36 + 47 + 64 + 53 = …", 200, "(36 + 64) + (47 + 53) = 100 + 100 = 200."),
    go("Tính nhanh: 7 × 6 + 7 × 4 = …", 70, "7 được lấy 6 lần rồi thêm 4 lần, tất cả 10 lần: 7 × 10 = 70."),
    go("Tính nhanh: 5 × 37 × 2 = …", 370, "Nhân 5 × 2 = 10 trước, rồi 37 × 10 = 370."),
    go("Tính nhanh: 25 × 9 × 4 = …", 900, "25 × 4 = 100; 100 × 9 = 900."),
    go("Tìm số có hai chữ số, biết tổng hai chữ số là 9 và chữ số hàng chục gấp đôi chữ số hàng đơn vị. Số đó là …", 63, "Các cặp có tổng 9: 6 và 3 thoả mãn vì 6 = 3 × 2. Số đó là 63."),
    go("Bình nghĩ một số. Lấy số đó cộng 8, rồi nhân 3, rồi trừ 9 thì được 60. Số Bình nghĩ là …", 15, "Tính ngược: 60 + 9 = 69; 69 : 3 = 23; 23 − 8 = 15."),
    go("Khi nhân một số với 5, bạn Hoa nhầm thành cộng với 5 nên được 41. Kết quả đúng của phép nhân là …", 180, "Số đó là 41 − 5 = 36. Kết quả đúng: 36 × 5 = 180."),
    go("Một phép chia có số chia là 7, thương là 25 và số dư là số lớn nhất có thể. Số bị chia là …", 181, "Số dư lớn nhất là 6. 25 × 7 + 6 = 181."),
    go("Số bé nhất có bốn chữ số mà tổng các chữ số bằng 12 là …", 1029, "Để số bé nhất, hàng nghìn là 1, hàng trăm là 0. Còn 11 = 2 + 9, chữ số bé đứng trước: 1 029."),
    go("Tích của hai số là 24, tổng của hai số là 11. Số lớn hơn là …", 8, "24 = 3 × 8 và 3 + 8 = 11. Số lớn hơn là 8.")
  ], null, "Tính nhanh, tính ngược (10 điểm)");

  ({ abc } = M(3));
  de("nc-t3", "Toán", "Thử thách 3: Nhà thám tử suy luận", [
    go("Trong chuồng có gà và thỏ, tất cả 8 con và 22 cái chân. Có bao nhiêu con thỏ?", 3, "Nếu cả 8 con đều là gà thì có 16 chân, thiếu 22 − 16 = 6 chân. Mỗi con thỏ hơn gà 2 chân nên có 6 : 2 = 3 con thỏ.", "con"),
    go("Cưa một khúc gỗ thành 6 đoạn. Mỗi lần cưa hết 4 phút. Cưa xong hết bao nhiêu phút?", 20, "Muốn có 6 đoạn chỉ cần cưa 5 lần: 4 × 5 = 20 (phút).", "phút"),
    go("Năm nay mẹ 39 tuổi, con 9 tuổi. Mấy năm nữa tuổi mẹ gấp 3 lần tuổi con?", 6, "Mẹ luôn hơn con 30 tuổi. Khi tuổi mẹ gấp 3 lần tuổi con thì 30 tuổi chính là 2 lần tuổi con: con 30 : 2 = 15 (tuổi). Số năm: 15 − 9 = 6. Thử lại: mẹ 45, con 15, 45 = 15 × 3.", "năm"),
    abc("An, Bình, Chi thi chạy. An về trước Bình. Chi về sau Bình. Ai về nhất?", "An", ["Bình", "Chi", "Không biết được"], "An trước Bình, Bình trước Chi nên thứ tự là An, Bình, Chi."),
    go("Trong túi có 5 viên bi đỏ và 5 viên bi xanh. Nhắm mắt lấy ít nhất bao nhiêu viên để chắc chắn có 2 viên cùng màu?", 3, "Lấy 2 viên có thể là 1 đỏ, 1 xanh. Lấy thêm viên thứ ba thì chắc chắn trùng màu với một viên đã lấy.", "viên"),
    go("Hà xếp hàng mua kem. Trước Hà có 4 bạn, sau Hà có 7 bạn. Hàng có tất cả bao nhiêu bạn?", 12, "4 + 7 + 1 (chính Hà) = 12 (bạn).", "bạn"),
    go("Hai túi có tất cả 30 viên kẹo. Chuyển 3 viên từ túi thứ nhất sang túi thứ hai thì hai túi bằng nhau. Lúc đầu túi thứ nhất có bao nhiêu viên?", 18, "Khi bằng nhau, mỗi túi có 30 : 2 = 15 viên. Túi thứ nhất đã cho đi 3 viên: 15 + 3 = 18.", "viên"),
    go("4 bạn gặp nhau, mỗi bạn bắt tay mỗi bạn khác đúng một lần. Có tất cả bao nhiêu cái bắt tay?", 6, "Bạn thứ nhất bắt tay 3 bạn, bạn thứ hai thêm 2, bạn thứ ba thêm 1: 3 + 2 + 1 = 6.", "cái"),
    go("Dùng ba chữ số 0, 3, 5 lập được bao nhiêu số có ba chữ số khác nhau?", 4, "Chữ số 0 không đứng ở hàng trăm. Các số là 305; 350; 503; 530: có 4 số.", "số"),
    go("Một con ốc sên bò lên cây cột cao 5 m. Ban ngày bò lên 2 m, ban đêm tụt xuống 1 m. Đến ngày thứ mấy ốc sên lên tới đỉnh?", ["4", "ngày thứ 4", "thứ 4", "ngày thứ tư", "thứ tư"], "Sau 3 ngày đêm ốc sên ở độ cao 3 m. Ngày thứ 4 bò thêm 2 m là tới đỉnh 5 m, không tụt xuống nữa.")
  ], null, "Suy luận (10 điểm)");

  const luoi = (cot, hang, o = 40) => svg(cot * o + 10, hang * o + 10, net(Array.from({ length: hang + 1 }, (_, i) => `M5 ${5 + i * o} H${5 + cot * o}`).join(" ") + " " + Array.from({ length: cot + 1 }, (_, i) => `M${5 + i * o} 5 V${5 + hang * o}`).join(" ")), `Lưới ô vuông ${cot} cột, ${hang} hàng`);
  const tgChia = svg(240, 160, net("M120 10 L15 145 H225 Z M120 10 L85 145 M120 10 L155 145"), "Tam giác lớn chia bởi hai đoạn thẳng kẻ từ đỉnh xuống đáy");
  const chuL = svg(320, 200, `<path d="M70 15 H140 V95 H245 V155 H70 Z" fill="#dff1fb" stroke="#233" stroke-width="3"/>` + chu(35, 92, "8 cm") + chu(157, 184, "10 cm") + chu(105, 42, "4 cm") + chu(280, 132, "3 cm"), "Hình chữ L: cạnh trái 8 cm, đáy 10 cm, cạnh trên 4 cm, cạnh phải 3 cm");
  de("nc-t4", "Toán", "Thử thách 4: Vua hình học", [
    go("Hình bên có bao nhiêu hình tam giác?", 6, "3 hình nhỏ, 2 hình ghép từ 2 hình nhỏ, 1 hình lớn: 3 + 2 + 1 = 6.", "hình", tgChia),
    go("Hình bên có bao nhiêu hình vuông?", 5, "4 hình vuông nhỏ và 1 hình vuông lớn: 5 hình.", "hình", luoi(2, 2)),
    go("Hình bên có bao nhiêu hình vuông, tính cả to và nhỏ?", 8, "6 hình vuông nhỏ và 2 hình vuông ghép từ 4 ô: 6 + 2 = 8.", "hình", luoi(3, 2)),
    go("Diện tích hình bên là bao nhiêu xăng-ti-mét vuông?", 50, "Chia thành 2 hình chữ nhật: phần trái 8 × 4 = 32 (cm²); phần phải dài 10 − 4 = 6 (cm), rộng 3 cm: 6 × 3 = 18 (cm²). Tất cả 32 + 18 = 50 (cm²).", "cm²", chuL),
    go("Hình chữ nhật có chu vi 36 cm, chiều dài 11 cm. Diện tích hình chữ nhật là bao nhiêu xăng-ti-mét vuông?", 77, "Dài + rộng = 36 : 2 = 18 (cm). Rộng: 18 − 11 = 7 (cm). Diện tích: 11 × 7 = 77 (cm²).", "cm²"),
    go("Nếu tăng cạnh hình vuông thêm 2 cm thì chu vi tăng thêm bao nhiêu xăng-ti-mét?", 8, "Hình vuông có 4 cạnh, mỗi cạnh thêm 2 cm: 2 × 4 = 8 (cm).", "cm"),
    go("Uốn một sợi dây thép vừa đủ thành hình vuông cạnh 9 cm. Nếu uốn sợi dây đó thành hình chữ nhật có chiều rộng 6 cm thì chiều dài là bao nhiêu xăng-ti-mét?", 12, "Dây dài 9 × 4 = 36 (cm). Dài + rộng = 36 : 2 = 18 (cm). Chiều dài: 18 − 6 = 12 (cm).", "cm"),
    go("Đoạn thẳng AB dài 16 cm. M là trung điểm của AB, N là trung điểm của AM. Đoạn NB dài bao nhiêu xăng-ti-mét?", 12, "AM = 16 : 2 = 8 (cm); AN = 8 : 2 = 4 (cm); NB = 16 − 4 = 12 (cm).", "cm"),
    go("Một khối lập phương ghép từ các khối nhỏ bằng nhau: dài 3 khối, rộng 3 khối, cao 3 khối. Cần bao nhiêu khối nhỏ?", 27, "Mỗi tầng có 3 × 3 = 9 khối, có 3 tầng: 9 × 3 = 27 (khối).", "khối"),
    go("Lát nền phòng hình chữ nhật dài 6 m, rộng 4 m bằng các tấm thảm hình vuông cạnh 2 m. Cần bao nhiêu tấm thảm?", 6, "Chiều dài đặt được 6 : 2 = 3 tấm, chiều rộng đặt được 4 : 2 = 2 tấm: 3 × 2 = 6 (tấm).", "tấm")
  ], null, "Hình học (10 điểm)");

  de("nc-t5", "Toán", "Thử thách 5: Đại chiến tổng hợp", [
    go("Một bếp ăn có 45 kg gạo, đã dùng 1/5 số gạo, sau đó dùng tiếp 1/4 số gạo còn lại. Bếp còn bao nhiêu ki-lô-gam gạo?", 27, "Lần đầu dùng 45 : 5 = 9 (kg), còn 36 kg. Lần sau dùng 36 : 4 = 9 (kg), còn 36 − 9 = 27 (kg).", "kg"),
    go("5 quyển vở giá 40 000 đồng. Có 64 000 đồng thì mua được bao nhiêu quyển vở như thế?", 8, "Một quyển giá 40 000 : 5 = 8 000 (đồng). 64 000 : 8 000 = 8 vì 8 000 × 8 = 64 000.", "quyển"),
    go("Mẹ có 3 tờ 20 000 đồng. Mẹ mua rau hết 15 000 đồng và cá hết 38 000 đồng. Mẹ còn lại bao nhiêu tiền?", 7000, "Mẹ có 20 000 × 3 = 60 000 (đồng). Đã mua hết 15 000 + 38 000 = 53 000 (đồng). Còn 7 000 đồng.", "đồng"),
    go("Đoàn tham quan có 50 người, mỗi xe chở được nhiều nhất 7 người. Cần ít nhất bao nhiêu xe?", 8, "50 : 7 = 7 (dư 1). 7 xe chở 49 người, còn 1 người cần thêm 1 xe: 8 xe.", "xe"),
    go("Phim bắt đầu lúc 7 giờ 45 phút tối và kết thúc lúc 9 giờ 10 phút tối. Phim dài bao nhiêu phút?", 85, "Từ 7 giờ 45 phút đến 8 giờ là 15 phút, đến 9 giờ thêm 60 phút, thêm 10 phút nữa: 85 phút.", "phút"),
    go("Một can đầy nước nặng 12 kg. Đổ đi một nửa số nước thì can nặng 7 kg. Vỏ can nặng bao nhiêu ki-lô-gam?", 2, "Một nửa số nước nặng 12 − 7 = 5 (kg), cả số nước nặng 10 kg. Vỏ can: 12 − 10 = 2 (kg).", "kg"),
    go("Chỉ có can 5 l và can 3 l. Đong đầy can 5 l rồi rót sang cho đầy can 3 l. Trong can 5 l còn lại bao nhiêu lít?", 2, "5 − 3 = 2 (l).", "l"),
    go("Lớp có 32 bạn. Số bạn nam bằng số bạn nữ. 1/4 số bạn nam thích bóng đá. Có bao nhiêu bạn nam thích bóng đá?", 4, "Số bạn nam: 32 : 2 = 16. Thích bóng đá: 16 : 4 = 4 (bạn).", "bạn"),
    go("3 con mèo bắt được 3 con chuột trong 3 phút. Mỗi con mèo luôn bắt với tốc độ như nhau. 6 con mèo bắt 6 con chuột trong bao nhiêu phút?", 3, "Mỗi con mèo bắt 1 con chuột hết 3 phút. 6 con mèo cùng bắt, mỗi con bắt 1 con chuột, vẫn hết 3 phút.", "phút"),
    go("Quyển truyện đang mở, tổng hai số trang ở hai mặt là 41. Số trang lớn hơn là …", 21, "Hai trang liền nhau hơn kém nhau 1: 20 + 21 = 41. Trang lớn hơn là 21.")
  ], null, "Toán tổng hợp (10 điểm)");

  // ================= TIẾNG VIỆT =================
  ({ abc } = M(11));
  de("nc-v1", "Tiếng Việt", "Thử thách 1: Kho báu từ ngữ", [
    abc("Từ nào KHÔNG cùng nhóm nghĩa với các từ còn lại?", "lười nhác", ["cần cù", "chăm chỉ", "siêng năng"], "Ba từ kia đều chỉ người chịu khó làm việc, “lười nhác” thì ngược lại."),
    noi("Nối các từ có nghĩa giống nhau.", [["bao la", "mênh mông"], ["tí hon", "nhỏ xíu"], ["tĩnh mịch", "yên ắng"], ["rực rỡ", "chói lọi"]], "Mỗi cặp có nghĩa giống hoặc gần giống nhau: rộng, bé, không tiếng động, sáng đẹp."),
    noi("Nối các từ có nghĩa trái ngược nhau.", [["rộng rãi", "chật hẹp"], ["dày", "mỏng"], ["thật thà", "gian dối"], ["bắt đầu", "kết thúc"]], "Mỗi cặp là hai từ trái nghĩa."),
    abc("Chọn từ hay nhất cho chỗ trống: “Dòng suối … chảy qua khe đá, nghe như tiếng ai thì thầm.”", "róc rách", ["ầm ầm", "ào ào", "sừng sững"], "Tiếng thì thầm là tiếng nhỏ, êm nên hợp với “róc rách”."),
    abc("Trong câu “Mùa xuân là Tết trồng cây.”, từ “xuân” chỉ gì?", "Một mùa trong năm", ["Tuổi trẻ", "Tên một người", "Vẻ đẹp"], "Ở đây “mùa xuân” là mùa đầu năm."),
    noi("Nối để hoàn thành câu tục ngữ.", [["Ăn quả", "nhớ kẻ trồng cây"], ["Uống nước", "nhớ nguồn"], ["Gần mực thì đen,", "gần đèn thì sáng"], ["Có công mài sắt,", "có ngày nên kim"]], "Đây là các câu tục ngữ quen thuộc về lòng biết ơn, chọn bạn và sự kiên trì."),
    abc("Câu tục ngữ nào khuyên mọi người yêu thương, giúp đỡ nhau?", "Lá lành đùm lá rách.", ["Có công mài sắt, có ngày nên kim.", "Học thầy không tày học bạn.", "Tốt gỗ hơn tốt nước sơn."], "Lá lành che cho lá rách, giống người may mắn giúp người khó khăn."),
    nhom("Xếp các từ vào nhóm đúng.", ["Tả âm thanh", "Tả hình dáng, màu sắc"], [["rì rào", 0], ["xanh biếc", 1], ["líu lo", 0], ["cong cong", 1], ["leng keng", 0], ["gầy gò", 1]], "Nghe được thì là âm thanh, nhìn thấy thì là hình dáng, màu sắc."),
    { k: "go", q: "Giải đố: “Để nguyên thì ở trên trời, đêm rằm tròn sáng cho người ngắm trông.” Đó là gì?", a: ["trăng", "mặt trăng", "ông trăng", "vầng trăng", "ánh trăng"], gt: "Đêm rằm, trăng tròn và sáng nhất." },
    mo("Đặt 2 câu: một câu có từ “mênh mông”, một câu có từ “thoang thoảng”.", "“Mênh mông” tả nơi rộng (biển, cánh đồng); “thoang thoảng” tả mùi thơm nhẹ. Đầu câu viết hoa, cuối câu có dấu.")
  ], null, "Từ ngữ (10 điểm)");

  ({ abc } = M(12));
  de("nc-v2", "Tiếng Việt", "Thử thách 2: Bậc thầy so sánh", [
    abc("Câu nào có hình ảnh so sánh?", "Trăng rằm tròn như chiếc đĩa bạc.", ["Trăng rằm rất tròn và sáng.", "Trăng lên cao dần sau rặng tre.", "Đêm rằm, trẻ em rước đèn."], "Trăng được so sánh với chiếc đĩa bạc bằng từ “như”."),
    abc("“Tiếng ve như một dàn nhạc mùa hè.” Hai sự vật được so sánh giống nhau ở điểm nào?", "Âm thanh vang, rộn ràng", ["Màu sắc", "Hình dáng", "Mùi hương"], "Tiếng ve và dàn nhạc đều là âm thanh."),
    abc("Chọn hình ảnh hợp nhất: “Những giọt sương đọng trên lá long lanh như …”", "những hạt ngọc", ["những viên gạch", "những sợi dây", "những chiếc lá khô"], "Giọt sương tròn, trong, sáng nên giống hạt ngọc."),
    noi("Nối để có hình ảnh so sánh hay.", [["Tán bàng xoè rộng", "như chiếc ô khổng lồ"], ["Mặt hồ phẳng lặng", "như tấm gương"], ["Đàn cò bay lả", "như những dải lụa trắng"], ["Hạt mưa rơi lộp độp", "như tiếng trống nhỏ"]], "Hai sự vật phải giống nhau về hình dáng, màu sắc hoặc âm thanh."),
    abc("Câu nào có từ “như” nhưng KHÔNG phải so sánh hai sự vật?", "Em làm đúng như lời cô dặn.", ["Mắt mèo sáng như đèn.", "Lá non mượt như nhung.", "Dòng sông uốn như dải lụa."], "Câu này chỉ nói làm theo lời cô, không ví sự vật này với sự vật khác."),
    { k: "go", q: "“Bầu trời đêm tựa tấm thảm nhung đính đầy sao.” Từ so sánh trong câu là từ nào?", a: ["tựa"], gt: "Ngoài “như”, ta còn dùng “tựa”, “là”, “giống” để so sánh." },
    abc("“Mẹ là ngọn lửa ấm trong nhà.” Câu này muốn nói điều gì?", "Mẹ mang lại sự ấm áp, yêu thương cho cả nhà.", ["Mẹ hay nấu ăn.", "Mẹ hay nóng giận.", "Nhà rất nóng."], "So sánh mẹ với ngọn lửa ấm để nói về tình thương của mẹ."),
    gach("Bấm vào hai sự vật được so sánh với nhau: “Cánh diều cong cong như lưỡi liềm trên bầu trời.”", ["Cánh diều", "cong cong", "như", "lưỡi liềm", "trên", "bầu trời"], ["Cánh diều", "lưỡi liềm"], "Cánh diều được ví với lưỡi liềm vì đều cong."),
    abc("Muốn tả bạn nhỏ chạy rất nhanh, câu nào hay và hợp nhất?", "Bạn ấy chạy nhanh như một cơn gió.", ["Bạn ấy chạy nhanh như một cái cây.", "Bạn ấy chạy như chạy.", "Bạn ấy chạy nhanh như ốc sên."], "Cơn gió đi rất nhanh nên hợp để so sánh."),
    mo("Viết 3 câu tả buổi sáng ở nơi con ở, trong đó có ít nhất 2 hình ảnh so sánh.", "Có 2 hình ảnh so sánh hợp lí (âm thanh, màu sắc hoặc hình dáng), câu đủ ý, có dấu câu.")
  ], null, "Hình ảnh so sánh (10 điểm)");

  ({ abc } = M(13));
  de("nc-v3", "Tiếng Việt", "Thử thách 3: Thám tử đọc hiểu", [
    abc("Vì sao bác thợ gốm không vứt chiếc bình nứt?", "Vì bác thấy chiếc bình vẫn có ích theo cách riêng.", ["Vì bác không có tiền mua bình mới.", "Vì bác không biết bình bị nứt.", "Vì chiếc bình rất đắt."], "Bác biết bình nứt và gieo hạt hoa dọc phía đường có nước rơi."),
    abc("Lúc đầu, chiếc bình nứt cảm thấy thế nào?", "Buồn và xấu hổ", ["Tự hào", "Tức giận", "Vui vẻ"], "Bình nứt nói: “Cháu xin lỗi bác. Cháu chẳng giữ được nước.”"),
    abc("Hoa chỉ mọc ở một bên đường vì sao?", "Vì nước rỉ từ bình nứt chỉ tưới cho bên đó.", ["Vì bên kia không có đất.", "Vì bên kia có nhiều người đi.", "Vì bình lành đổ nước nóng."], "Bình nứt luôn ở một bên vai nên nước rơi xuống một phía đường."),
    abc("Điều gì KHÔNG được nói trong bài?", "Bác thợ gốm bán hoa ở chợ.", ["Bác gánh nước mỗi sáng.", "Hoa nở dọc một bên đường.", "Bình nứt chỉ còn nửa bình nước khi về nhà."], "Bài chỉ kể bác cắm hoa trong nhà, không nói đến bán hoa."),
    abc("Con hiểu câu “Vết nứt của cháu đã vẽ nên con đường hoa.” như thế nào?", "Nhờ nước rỉ qua vết nứt mà hoa mọc lên.", ["Chiếc bình biết vẽ tranh.", "Trên bình có vẽ hoa.", "Bình bị nứt thành hình bông hoa."], "“Vẽ nên” ở đây nghĩa là làm cho có, tạo ra."),
    abc("Bài học đúng nhất của câu chuyện là gì?", "Ai cũng có điểm chưa hoàn hảo, nhưng ai cũng có thể có ích.", ["Đồ vật cũ thì nên vứt đi.", "Phải luôn làm mọi việc hoàn hảo.", "Không nên trồng hoa bên đường."], "Vết nứt tưởng là điểm yếu lại giúp nuôi con đường hoa."),
    nhom("Xếp thứ tự các việc xảy ra trong truyện.", ["Việc thứ nhất", "Việc thứ hai", "Việc thứ ba", "Việc thứ tư"], [["Bình nứt xin lỗi bác", 2], ["Bác gieo hạt hoa bên đường", 1], ["Bình bị nứt một đường nhỏ", 0], ["Bác chỉ cho bình thấy con đường hoa", 3]], "Bình nứt → bác lặng lẽ gieo hạt → bình xin lỗi → bác chỉ con đường hoa."),
    abc("Dấu gạch ngang trong bài dùng để làm gì?", "Đánh dấu lời nói của nhân vật.", ["Liệt kê đồ vật.", "Kết thúc câu.", "Giải thích tên bài."], "Đứng đầu dòng lời nói của bình nứt và bác thợ gốm."),
    dau(["Bác thợ gốm nói {:} – Cháu nhìn xem {,} hoa đẹp biết bao {!}", "Chiếc bình hỏi {:} – Có thật là nhờ cháu không ạ {?}"], "Dấu hai chấm báo hiệu lời nói; câu cảm có dấu chấm than, câu hỏi có dấu chấm hỏi."),
    mo("Nếu là chiếc bình nứt, con sẽ nói gì với bác thợ gốm? Viết 3–4 câu.", "Xưng “cháu”, có lời cảm ơn, nêu điều mình hiểu ra và cảm xúc. Câu đủ ý, có dấu câu.")
  ], { ten: "Chiếc bình nứt", nguon: "Kể lại theo truyện dân gian, viết mới để ôn tập", doan: [
    "Mỗi sáng, bác thợ gốm gánh hai bình nước từ suối về nhà. Một ngày kia, chiếc bình bên trái bị nứt một đường nhỏ. Từ đó, về đến nhà, bình chỉ còn một nửa nước.",
    "Bác thợ gốm nhìn thấy vết nứt nhưng không nói gì. Hôm sau, bác lặng lẽ gieo hạt hoa dọc bên trái con đường.",
    "Ít lâu sau, chiếc bình nứt buồn bã nói:",
    "– Cháu xin lỗi bác. Cháu chẳng giữ được nước.",
    "Bác thợ gốm mỉm cười, đặt gánh xuống:",
    "– Cháu nhìn xem, bên đường phía cháu có gì nào?",
    "Chiếc bình ngẩng lên. Suốt dọc đường, hoa vàng, hoa tím nở rộ. Bên kia đường chỉ có đất khô.",
    "– Mỗi ngày cháu đều tưới cho chúng đấy. Vết nứt của cháu đã vẽ nên con đường hoa. Nhờ cháu mà nhà bác lúc nào cũng có hoa tươi cắm trên bàn."
  ] }, "Đọc hiểu (10 điểm)");

  ({ abc } = M(14));
  de("nc-v4", "Tiếng Việt", "Thử thách 4: Kĩ sư câu văn", [
    abc("Câu nào sắp xếp đúng từ các từ: “trên / chim sơn ca / hót / cành cây / líu lo”?", "Chim sơn ca hót líu lo trên cành cây.", ["Cành cây hót líu lo trên chim sơn ca.", "Trên líu lo chim sơn ca hót cành cây.", "Chim sơn ca cành cây hót trên líu lo."], "Ai làm gì, thế nào, ở đâu: chim sơn ca – hót – líu lo – trên cành cây."),
    abc("Câu nào viết đúng?", "Vì trời mưa to, em mặc áo mưa đi học.", ["Vì trời mưa to em mặc áo mưa đi học", "vì trời mưa to, em mặc áo mưa đi học.", "Vì trời mưa to. Em mặc áo mưa đi học."], "Đầu câu viết hoa, cuối câu có dấu chấm, giữa hai ý có dấu phẩy và không ngắt làm hai câu."),
    nhom("Bộ phận trong ngoặc trả lời câu hỏi nào?", ["Khi nào?", "Ở đâu?", "Bằng gì?", "Để làm gì?"], [["Bà quạt cho em (bằng quạt nan).", 2], ["(Sáng Chủ nhật), cả nhà về quê.", 0], ["Em dậy sớm (để tập thể dục).", 3], ["Bầy ong làm tổ (trong hốc cây).", 1]], "Thời gian, nơi chốn, đồ dùng, mục đích lần lượt trả lời bốn câu hỏi này."),
    abc("Câu “Em đóng cửa sổ.” chuyển thành câu khiến là:", "Em đóng cửa sổ giúp chị nhé!", ["Em đóng cửa sổ chưa?", "Em đóng cửa sổ rồi.", "Cửa sổ đẹp quá!"], "Câu khiến dùng để nhờ, đề nghị; có từ “nhé”, “hãy”, “giúp”."),
    abc("Câu nào dùng dấu hai chấm đúng?", "Trong cặp em có: sách, vở và hộp bút.", ["Trong: cặp em có sách, vở và hộp bút.", "Trong cặp em có sách: vở và hộp bút.", "Trong cặp em: có sách, vở và hộp bút."], "Dấu hai chấm đứng ngay trước phần liệt kê."),
    dau(["Sáng nay {,} Lan {,} Hoa và Mai đến thăm cô giáo cũ {.}", "Cô hỏi {:} – Các con dạo này học thế nào {?}"], "Dấu phẩy sau phần chỉ thời gian và giữa các tên; dấu hai chấm trước lời nói."),
    noi("Nối hai nửa để thành câu hợp lí.", [["Vì chăm luyện tập,", "Nam đã bơi được."], ["Để cây mau lớn,", "em tưới nước mỗi ngày."], ["Khi mặt trời lặn,", "đàn chim bay về tổ."], ["Bằng đôi tay khéo léo,", "bà đan xong chiếc áo len."]], "Xem nửa đầu chỉ lí do, mục đích, thời gian hay cách làm để nối cho hợp."),
    abc("Câu nào thừa trong đoạn văn: “(1) Mèo Mun có bộ lông đen mượt. (2) Đôi mắt nó tròn, xanh biếc. (3) Hôm qua em đi siêu thị. (4) Mun thích nằm sưởi nắng bên cửa sổ.”?", "Câu 3", ["Câu 1", "Câu 2", "Câu 4"], "Các câu khác đều tả mèo Mun, câu 3 nói chuyện khác."),
    abc("Chọn câu mở đầu hợp nhất cho đoạn văn tả chiếc cặp sách.", "Nhân dịp năm học mới, mẹ tặng em một chiếc cặp xinh xắn.", ["Quai cặp êm và chắc.", "Em hứa sẽ giữ cặp cẩn thận.", "Trong ngăn nhỏ em để hộp bút."], "Câu mở đầu giới thiệu đồ vật định tả."),
    mo("Viết đoạn văn 5–6 câu tả một đồ dùng học tập, có câu mở đầu và câu kết.", "Mở đầu giới thiệu đồ vật; tả hình dáng, màu sắc, công dụng (có 1 hình ảnh so sánh); câu kết nêu tình cảm. Đúng chính tả, dấu câu.")
  ], null, "Câu và đoạn văn (10 điểm)");
})();
