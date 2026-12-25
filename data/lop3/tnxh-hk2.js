// Tự nhiên và Xã hội 3 – học kì 2, bài 18–30. Câu hỏi tự soạn theo SGK trang 74–121.
(function () {
const B = window.MON_BAI, N = window.MON_NHOM;
const dn = ["Đúng", "Sai"];

B("tnxh-18", {
  mucTieu: ["Chỉ và nói được tên các bộ phận của cơ quan tiêu hoá.", "Biết thức ăn được biến đổi thế nào.", "Nói được chức năng của cơ quan tiêu hoá."],
  hoi: ["Con đoán xem miếng cơm đi đâu sau khi con nuốt?", "Xuống dạ dày.", "Đi qua ruột.", "Con chưa biết."],
  doan: ["Thức ăn từ miệng xuống dạ dày qua đâu?", "thực quản", "ruột già", "túi mật"],
  manh: [
    ["🫃", "Các bộ phận", ["Ống tiêu hoá: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn.", "Tuyến tiêu hoá: tuyến nước bọt, gan (có túi mật), tuỵ."], ["Bộ phận nào tiết nước bọt?", "tuyến nước bọt", "gan", "tuỵ"]],
    ["🦷", "Ở miệng và dạ dày", ["Răng cắt, nghiền nhỏ; lưỡi nhào trộn; nước bọt làm ướt thức ăn.", "Dạ dày co bóp, nhào trộn thức ăn thành dạng lỏng."], ["Bộ phận nào co bóp, nhào trộn thức ăn thành dạng lỏng?", "dạ dày", "miệng", "hậu môn"]],
    ["🌀", "Ở ruột", ["Ruột non: biến thức ăn thành chất dinh dưỡng và hấp thu vào máu.", "Ruột già: hấp thu nước, chất cặn bã thành phân."], ["Chất dinh dưỡng được hấp thu vào máu chủ yếu ở đâu?", "ruột non", "ruột già", "thực quản"]]
  ],
  tap: [
    { k: "xep", q: "Sắp xếp đường đi của thức ăn.", cot: true, manh: ["Miệng", "Thực quản", "Dạ dày", "Ruột non", "Ruột già", "Hậu môn"] },
    { k: "noi", q: "Nối bộ phận với việc nó làm.", cap: [["răng", "cắt, nghiền thức ăn"], ["dạ dày", "co bóp, nhào trộn"], ["ruột non", "hấp thu chất dinh dưỡng"], ["ruột già", "hấp thu phần lớn nước"]] },
    N("Xếp vào đúng nhóm.", ["Thuộc ống tiêu hoá", "Thuộc tuyến tiêu hoá"], ["Thực quản", "Dạ dày", "Ruột non"], ["Gan", "Tuỵ", "Tuyến nước bọt"]),
    ["Ống tiêu hoá bắt đầu từ miệng và kết thúc ở:", "hậu môn", "dạ dày", "ruột non"],
    ["Dịch mật được chứa trong:", "túi mật", "dạ dày", "tuỵ"],
    ["Nhai kĩ giúp dạ dày đỡ phải làm việc nhiều.", true],
    ["Tim là một bộ phận của cơ quan tiêu hoá.", false]
  ],
  lat: [["răng", "nghiền thức ăn"], ["thực quản", "đưa thức ăn xuống"], ["dạ dày", "co bóp"], ["ruột non", "hấp thu dinh dưỡng"], ["ruột già", "hấp thu nước"], ["gan", "tiết mật"]],
  dieu: { ten: "Thả diều: có thuộc cơ quan tiêu hoá không?", chon: ["Có", "Không"], cau: [["Dạ dày", "Có"], ["Phổi", "Không"], ["Ruột non", "Có"], ["Tim", "Không"], ["Gan", "Có"], ["Não", "Không"]] },
  thu: [["Cơ quan tiêu hoá gồm:", "ống tiêu hoá và tuyến tiêu hoá", "tim và mạch máu", "não và tuỷ sống"], ["Lưỡi giúp:", "nhào trộn thức ăn", "bơm máu", "hít thở"], ["Chất cặn bã được thải ra qua:", "hậu môn", "miệng", "gan"], ["Ruột non nằm sau dạ dày trên đường đi của thức ăn.", true], ["Thức ăn đi từ miệng thẳng vào ruột già.", false], ["Cơ quan tiêu hoá giúp cơ thể:", "lấy chất dinh dưỡng từ thức ăn", "nhìn rõ hơn", "nghe rõ hơn"]]
});

B("tnxh-19", {
  mucTieu: ["Biết thức ăn, đồ uống có lợi và không có lợi cho tiêu hoá.", "Kể được việc nên làm, nên tránh.", "Giải thích vì sao không chạy nhảy ngay sau khi ăn."],
  hoi: ["Con đã bao giờ bị đau bụng chưa? Vì sao?", "Con ăn quá no.", "Con ăn đồ để lâu.", "Con chưa bị."],
  doan: ["Trước khi ăn con cần làm gì?", "rửa tay sạch", "chạy một vòng", "uống nước ngọt"],
  manh: [
    ["🥦", "Ăn uống đủ chất, sạch sẽ", ["Ăn đủ chất: cơm, rau, quả, thịt, cá, sữa.", "Ăn chín, uống sôi; đậy thức ăn để ruồi không đậu."], ["Đồ nào tốt cho tiêu hoá?", "rau luộc", "bim bim", "nước ngọt"]],
    ["🧼", "Thói quen tốt", ["Rửa tay trước khi ăn và sau khi đi vệ sinh.", "Ăn đúng giờ, không bỏ bữa sáng, nhai kĩ.", "Ăn no xong thì nghỉ ngơi."], ["Ăn no xong con nên:", "ngồi nghỉ", "chạy nhảy ngay", "đi ngủ ngay"]],
    ["🤢", "Ăn uống không hợp vệ sinh", ["Có thể bị tiêu chảy, táo bón, đau dạ dày, bệnh giun."], ["Uống nước lã chưa đun sôi có thể bị:", "đau bụng, nhiễm giun", "cận thị", "sâu tai"]]
  ],
  tap: [
    N("Xếp việc làm vào đúng nhóm.", ["Nên làm", "Cần tránh"], ["Rửa tay trước khi ăn", "Đậy lồng bàn", "Ăn đúng giờ"], ["Ăn bánh bị mốc", "Vừa ăn vừa xem ti vi", "Ăn thật nhanh"]),
    ["Bánh mì có màu và mùi lạ, con nên:", "không ăn, báo người lớn", "bỏ phần mốc rồi ăn", "ăn thật nhanh"],
    ["Quả vừa hái trên cây, con cần làm gì trước khi ăn?", "rửa sạch", "lau vào áo", "ăn ngay cho tươi"],
    ["Vì sao không nên chạy nhảy sau khi ăn no?", "dễ đau bụng vì dạ dày đang làm việc", "vì sẽ bị cận thị", "vì tóc sẽ rối"],
    ["Ngày nào cũng bỏ bữa sáng là tốt cho dạ dày.", false],
    ["Đi vệ sinh xong phải rửa tay bằng xà phòng.", true],
    ["Ăn đồ cay, uống nước ngọt thật nhiều không tốt cho tiêu hoá.", true]
  ],
  lat: [["rửa tay", "trước khi ăn"], ["ăn chín", "uống sôi"], ["lồng bàn", "tránh ruồi"], ["nhai kĩ", "dễ tiêu"], ["bữa sáng", "không bỏ"], ["ăn no", "nghỉ ngơi"]],
  dieu: { ten: "Thả diều: có lợi hay có hại?", chon: ["Có lợi", "Có hại"], cau: [["Ăn nhiều rau, quả", "Có lợi"], ["Ăn thức ăn ôi thiu", "Có hại"], ["Uống đủ nước sạch", "Có lợi"], ["Ăn khuya rồi ngủ ngay", "Có hại"], ["Nhai kĩ", "Có lợi"], ["Uống nước lã", "Có hại"]] },
  thu: [["Việc bảo vệ cơ quan tiêu hoá:", "ăn chín, uống sôi", "bỏ bữa", "ăn vội"], ["Bệnh nào thuộc đường tiêu hoá?", "tiêu chảy", "cận thị", "viêm tai"], ["Ăn thức ăn chưa nấu chín:", "dễ bị đau bụng", "rất tốt", "giúp cao nhanh"], ["Ruồi có thể mang mầm bệnh vào thức ăn.", true], ["Vừa ăn vừa cười đùa là thói quen tốt.", false], ["Nên ăn đúng giờ, đủ bữa.", true]]
});

B("tnxh-20", {
  mucTieu: ["Chỉ được tim và mạch máu.", "Biết có động mạch, tĩnh mạch, mao mạch.", "Nói được chức năng của cơ quan tuần hoàn; biết đếm nhịp tim."],
  hoi: ["Đặt tay lên ngực trái, con cảm thấy gì?", "Có cái gì đập thình thịch.", "Tim con đang đập.", "Con chưa để ý."],
  doan: ["Bộ phận nào co bóp, đẩy máu đi khắp cơ thể?", "tim", "dạ dày", "phổi"],
  manh: [
    ["❤️", "Tim và mạch máu", ["Cơ quan tuần hoàn gồm tim và các mạch máu.", "Mạch máu gồm động mạch, tĩnh mạch, mao mạch.", "Máu chảy trong mạch máu."], ["Cơ quan tuần hoàn gồm:", "tim và mạch máu", "não và tuỷ sống", "dạ dày và ruột"]],
    ["🔄", "Đường đi của máu", ["Động mạch đưa máu từ tim đến các cơ quan.", "Tĩnh mạch đưa máu từ các cơ quan về tim."], ["Mạch máu đưa máu từ tim đi là:", "động mạch", "tĩnh mạch"]],
    ["⏱️", "Nhịp tim", ["Đặt ngón trỏ và ngón giữa lên cổ tay hoặc cổ để đếm.", "Vận động thì tim đập nhanh hơn.", "Tim trẻ em đập nhanh hơn tim người lớn."], ["Sau khi chạy, tim đập:", "nhanh hơn", "chậm hơn", "ngừng lại"]]
  ],
  tap: [
    { k: "noi", q: "Nối bộ phận với việc nó làm.", cap: [["tim", "co bóp, đẩy máu đi"], ["động mạch", "đưa máu từ tim đi"], ["tĩnh mạch", "đưa máu về tim"]] },
    ["Tĩnh mạch đưa máu:", "từ các cơ quan về tim", "từ tim đến các cơ quan", "từ miệng xuống dạ dày"],
    ["Máu mang gì đến nuôi cơ thể?", "khí ô-xi và chất dinh dưỡng", "bụi bẩn", "thức ăn chưa nhai"],
    ["Ngồi yên, An đếm được 80 nhịp một phút. Vừa nhảy dây xong, số nhịp của An sẽ:", "nhiều hơn 80", "ít hơn 80", "bằng 0"],
    ["Tim chỉ đập khi con thức, lúc ngủ thì tim nghỉ hẳn.", false],
    ["Có thể đếm nhịp mạch ở cổ tay.", true],
    ["Tim mẹ đập 72 nhịp một phút, thường chậm hơn tim con.", true]
  ],
  lat: [["tim", "bơm máu"], ["động mạch", "máu đi từ tim"], ["tĩnh mạch", "máu về tim"], ["mao mạch", "mạch rất nhỏ"], ["cổ tay", "chỗ đếm mạch"], ["vận động", "tim đập nhanh"]],
  dieu: { ten: "Thả diều: thuộc tuần hoàn hay tiêu hoá?", chon: ["Tuần hoàn", "Tiêu hoá"], cau: [["Tim", "Tuần hoàn"], ["Dạ dày", "Tiêu hoá"], ["Động mạch", "Tuần hoàn"], ["Ruột non", "Tiêu hoá"], ["Tĩnh mạch", "Tuần hoàn"], ["Thực quản", "Tiêu hoá"]] },
  thu: [["Bộ phận quan trọng nhất để đẩy máu đi là:", "tim", "gan", "ruột"], ["Mạch máu gồm:", "động mạch, tĩnh mạch, mao mạch", "thực quản, dạ dày", "não, tuỷ sống"], ["Mạch đưa máu từ tim đến các cơ quan:", "động mạch", "tĩnh mạch", "dây thần kinh"], ["Máu lưu thông trong các mạch máu.", true], ["Vận động xong tim đập chậm hơn lúc ngồi yên.", false], ["Cơ quan tuần hoàn có nhiệm vụ:", "vận chuyển máu đi khắp cơ thể", "tiêu hoá thức ăn", "điều khiển suy nghĩ"]]
});

B("tnxh-21", {
  mucTieu: ["Biết thức ăn, đồ uống có lợi và có hại cho tim mạch.", "Kể được việc cần làm, cần tránh.", "Biết vận động vừa sức."],
  hoi: ["Con đã bao giờ thấy tim đập rất nhanh chưa? Khi nào?", "Khi con chạy.", "Khi con sợ.", "Khi con hồi hộp."],
  doan: ["Đi giày quá chật thì:", "máu khó lưu thông", "chân đẹp hơn", "chạy nhanh hơn"],
  manh: [
    ["🥗", "Ăn uống hợp lí", ["Nên ăn rau, quả, cá; uống đủ nước.", "Hạn chế ăn mặn, đồ chiên rán, mỡ.", "Không dùng rượu, bia, thuốc lá."], ["Ăn quá nhiều đồ chiên rán dễ:", "béo phì, hại tim mạch", "khoẻ tim", "sáng mắt"]],
    ["🏃", "Vận động vừa sức", ["Tập thể dục, đi bộ, đạp xe, nhảy dây vừa phải.", "Không chạy nhảy, làm việc quá sức.", "Không đi giày dép, mặc quần áo quá chật."], ["Thấy rất mệt khi đang chạy, con nên:", "dừng lại nghỉ", "chạy nhanh hơn"]],
    ["🩺", "Phòng bệnh", ["Bị viêm họng lâu cần đi khám, vì có thể dẫn đến thấp tim.", "Thấp tim hay gặp ở tuổi học sinh tiểu học."], ["Viêm họng kéo dài, con cần:", "báo bố mẹ để đi khám", "giấu đi", "uống nước đá"]]
  ],
  tap: [
    N("Xếp vào đúng nhóm.", ["Việc cần làm", "Việc cần tránh"], ["Tập thể dục", "Nghỉ ngơi hợp lí", "Ăn nhiều rau"], ["Ăn thật mặn", "Vận động quá sức", "Hút thuốc lá"]),
    ["Thức uống nào không tốt cho tim mạch?", "bia, rượu", "nước lọc", "sữa"],
    ["Mẹ nấu canh, con đòi thêm nhiều nước mắm. Con nên:", "ăn nhạt hơn", "thêm cả muối", "chỉ ăn nước mắm"],
    ["Đôi giày đã chật, con nên:", "đổi giày vừa chân", "cố đi tiếp vì thích", "buộc dây chặt hơn"],
    ["Chơi đá bóng vừa sức tốt cho tim.", true],
    ["Trẻ em không bị bệnh tim bao giờ.", false],
    ["Vui vẻ, ngủ đủ giấc cũng tốt cho tim.", true]
  ],
  lat: [["rau quả", "tốt cho tim"], ["muối", "ăn ít thôi"], ["giày", "vừa chân"], ["vận động", "vừa sức"], ["thuốc lá", "có hại"], ["viêm họng", "đi khám"]],
  dieu: { ten: "Thả diều: tốt hay không tốt cho tim?", chon: ["Tốt", "Không tốt"], cau: [["Đi bộ mỗi ngày", "Tốt"], ["Ăn nhiều mỡ", "Không tốt"], ["Ăn cá, rau", "Tốt"], ["Uống bia", "Không tốt"], ["Ngủ đủ giấc", "Tốt"], ["Mặc đồ bó chặt", "Không tốt"]] },
  thu: [["Để bảo vệ tim mạch, con nên:", "vận động vừa sức", "chạy đến kiệt sức", "ngồi cả ngày"], ["Đồ ăn nên hạn chế:", "đồ chiên rán", "rau luộc", "hoa quả"], ["Chất kích thích gồm:", "rượu, bia, thuốc lá", "sữa, nước lọc", "cơm, canh"], ["Đi dép quá chật ảnh hưởng đến lưu thông máu.", true], ["Ăn càng mặn càng tốt cho tim.", false], ["Bệnh thấp tim có thể làm hỏng van tim.", true]]
});

B("tnxh-22", {
  mucTieu: ["Chỉ được não, tuỷ sống, dây thần kinh.", "Biết não và tuỷ sống làm việc gì.", "Nhận biết được phản xạ."],
  hoi: ["Nghe tiếng động to bất ngờ, con làm gì?", "Con giật mình.", "Con quay lại nhìn.", "Con bịt tai."],
  doan: ["Bộ phận nào giúp con suy nghĩ?", "não", "tim", "dạ dày"],
  manh: [
    ["🧠", "Các bộ phận", ["Cơ quan thần kinh gồm não, tuỷ sống và các dây thần kinh.", "Não nằm trong hộp sọ.", "Tuỷ sống nằm trong cột sống."], ["Não nằm ở đâu?", "trong hộp sọ", "trong lồng ngực", "trong bụng"]],
    ["💭", "Não", ["Điều khiển suy nghĩ, cảm xúc, cách ứng xử và mọi hoạt động.", "Nhận tin từ mắt, tai, mũi, lưỡi, da qua dây thần kinh."], ["Khi con làm toán, bộ phận nào điều khiển?", "não", "ruột", "tim"]],
    ["⚡", "Phản xạ", ["Gặp kích thích bất ngờ, cơ thể tự động phản ứng rất nhanh, gọi là phản xạ.", "Tuỷ sống điều khiển phản xạ này.", "Ví dụ: chạm cốc nước nóng thì rụt tay lại."], ["Chạm tay vào vật nóng, con:", "rụt tay ngay", "giữ nguyên tay"]]
  ],
  tap: [
    { k: "noi", q: "Nối bộ phận với vị trí hoặc việc làm.", cap: [["não", "nằm trong hộp sọ"], ["tuỷ sống", "nằm trong cột sống"], ["dây thần kinh", "truyền tin khắp cơ thể"]] },
    N("Xếp vào đúng nhóm.", ["Phản xạ", "Hoạt động con suy nghĩ rồi làm"], ["Chớp mắt khi có vật bay tới", "Rụt tay khi chạm vật nóng", "Giật mình khi nghe tiếng nổ"], ["Giải bài toán", "Chọn quà tặng mẹ", "Viết bài văn"]),
    ["Bộ phận điều khiển phản xạ rụt tay là:", "tuỷ sống", "dạ dày", "tim"],
    ["Khi viết bài: mắt nhìn, tai nghe, tay viết. Cơ quan nào phối hợp tất cả?", "cơ quan thần kinh", "cơ quan tiêu hoá", "cơ quan tuần hoàn"],
    ["Vui hay buồn cũng do não điều khiển.", true],
    ["Tuỷ sống nằm trong hộp sọ.", false],
    ["Vì sao đi xe máy phải đội mũ bảo hiểm?", "để bảo vệ não", "để tóc đỡ bay", "để đi nhanh hơn"]
  ],
  lat: [["não", "suy nghĩ"], ["hộp sọ", "che chở não"], ["cột sống", "che chở tuỷ sống"], ["dây thần kinh", "truyền tin"], ["rụt tay", "phản xạ"], ["mũ bảo hiểm", "bảo vệ đầu"]],
  dieu: { ten: "Thả diều: phản xạ đúng không?", chon: dn, cau: [["Chớp mắt khi bụi bay tới là phản xạ.", "Đúng"], ["Làm bài tập là phản xạ.", "Sai"], ["Giật mình khi bị hù là phản xạ.", "Đúng"], ["Chọn áo mặc đi chơi là phản xạ.", "Sai"], ["Rụt chân khi giẫm phải gai là phản xạ.", "Đúng"], ["Đọc truyện là phản xạ.", "Sai"]] },
  thu: [["Cơ quan thần kinh gồm:", "não, tuỷ sống, dây thần kinh", "tim, mạch máu", "dạ dày, ruột"], ["Tuỷ sống nằm trong:", "cột sống", "hộp sọ", "bụng"], ["Cơ quan nào điều khiển cảm xúc?", "não", "gan", "phổi"], ["Phản xạ diễn ra rất nhanh.", true], ["Dây thần kinh chỉ có ở đầu.", false], ["Khi học bài cần tập trung vì:", "não phải điều khiển mắt, tai, tay cùng làm việc", "tim sẽ ngừng đập", "dạ dày sẽ đói"]]
});

B("tnxh-23", {
  mucTieu: ["Biết việc có lợi, có hại cho thần kinh.", "Biết ăn, ngủ, học, chơi điều độ.", "Lập được thời gian biểu trong ngày."],
  hoi: ["Con thích khuôn mặt vui hay khuôn mặt buồn? Vì sao?", "Con thích mặt vui.", "Vui thì học dễ hơn.", "Buồn thì mệt."],
  doan: ["Trẻ 6 đến 13 tuổi nên ngủ ít nhất mấy tiếng mỗi ngày?", "9 tiếng", "5 tiếng", "3 tiếng"],
  manh: [
    ["😊", "Vui vẻ", ["Có lợi: gia đình quây quần, vui chơi ngoài trời, ca hát, được khen, được động viên.", "Có hại: cãi nhau, đánh bạn, bị tẩy chay, sợ hãi, căng thẳng."], ["Việc nào có lợi cho thần kinh?", "thả diều cùng bạn", "đánh bạn", "chơi điện tử suốt đêm"]],
    ["😴", "Ngủ và nghỉ", ["Ngủ đủ, ngủ sâu; nên đi ngủ trước hoặc khoảng 9 giờ tối.", "Học, chơi, nghỉ xen kẽ.", "Không xem màn hình quá lâu."], ["Chơi điện tử 2 giờ liền, con nên:", "dừng lại, nghỉ mắt", "chơi thêm 2 giờ nữa"]],
    ["🚫", "Ăn uống", ["Ăn đủ chất: rau, quả, cá, trứng, sữa.", "Không dùng cà phê, rượu, bia, thuốc lá."], ["Đồ uống nào không tốt cho thần kinh của trẻ?", "cà phê", "nước cam", "nước dừa"]]
  ],
  tap: [
    N("Xếp vào đúng nhóm.", ["Có lợi", "Có hại"], ["Ngủ đúng giờ", "Ca hát", "Trò chuyện với bố mẹ"], ["Thức khuya", "Cãi nhau với bạn", "Uống cà phê đậm"]),
    { k: "xep", q: "Sắp xếp thời gian biểu buổi sáng.", cot: true, manh: ["6 giờ: thức dậy, tập thể dục", "6 giờ 15: vệ sinh cá nhân", "6 giờ 30: ăn sáng", "7 giờ: đến trường"] },
    ["11 giờ đêm bạn Hoa vẫn ngồi vẽ. Con khuyên bạn:", "đi ngủ, mai vẽ tiếp", "vẽ cho xong rồi thức luôn", "uống cà phê cho tỉnh"],
    ["Khi bạn buồn, con nên:", "hỏi han, chơi cùng bạn", "trêu bạn", "không cho bạn chơi"],
    ["Ngủ đủ giấc giúp con tập trung và nhớ bài tốt hơn.", true],
    ["Bị mắng nhiều, sợ hãi kéo dài không ảnh hưởng gì đến thần kinh.", false],
    ["Khi tức giận, con có thể:", "hít thở sâu rồi nói chuyện", "đập đồ", "hét thật to vào tai bạn"]
  ],
  lat: [["ngủ", "ít nhất 9 tiếng"], ["vui chơi", "điều độ"], ["cà phê", "không uống"], ["thời gian biểu", "giờ nào việc nấy"], ["lời khen", "vui, học tốt"], ["hít thở sâu", "bớt giận"]],
  dieu: { ten: "Thả diều: nên hay không nên?", chon: ["Nên", "Không nên"], cau: [["Đi ngủ lúc 9 giờ tối", "Nên"], ["Xem điện thoại đến khuya", "Không nên"], ["Chơi ngoài trời", "Nên"], ["Tẩy chay bạn", "Không nên"], ["Kể chuyện buồn với bố mẹ", "Nên"], ["Uống bia", "Không nên"]] },
  thu: [["Việc bảo vệ thần kinh:", "ngủ đủ giấc", "thức khuya", "chơi điện tử liên tục"], ["Trạng thái nào tốt cho thần kinh?", "vui vẻ", "tức giận", "lo sợ"], ["Thời gian biểu giúp con:", "làm việc, nghỉ ngơi hợp lí", "thức khuya hơn", "bỏ bữa"], ["Cà phê là chất kích thích, trẻ em không nên uống.", true], ["Học liên tục không nghỉ là tốt nhất.", false], ["Lời động viên giúp con vui và học tốt hơn.", true]]
});

B("tnxh-24", {
  mucTieu: ["Biết một số chất và hoạt động có hại cho sức khoẻ.", "Biết tìm thông tin từ nhiều nguồn.", "Ghi được phiếu thu thập thông tin."],
  hoi: ["Muốn biết thuốc lá có hại thế nào, con tìm ở đâu?", "Hỏi bố mẹ.", "Đọc sách, báo.", "Xem ti vi."],
  doan: ["Chất nào có hại cho sức khoẻ?", "thuốc lá", "nước lọc", "sữa"],
  manh: [
    ["📚", "Nguồn thông tin", ["Sách, báo, ti vi.", "In-tơ-nét (nhờ người lớn cùng tìm).", "Hỏi bố mẹ, thầy cô, bác sĩ."], ["Đâu là một nguồn thu thập thông tin?", "sách, báo", "cái thìa", "đôi dép"]],
    ["☠️", "Chất có hại", ["Thuốc lá, rượu, bia, ma tuý là chất kích thích, rất có hại cho tiêu hoá, tuần hoàn, thần kinh.", "Không thử, không tiếp xúc."], ["Người lạ mời con ăn kẹo lạ, con nên:", "từ chối và báo người lớn", "nhận và ăn", "đem chia cho bạn"]],
    ["📋", "Phiếu thu thập", ["Ghi: tên chất hoặc hoạt động, tác hại, cách phòng tránh, nguồn thông tin."], ["Phiếu thu thập thông tin KHÔNG cần ghi:", "màu cặp của con", "tác hại", "cách phòng tránh"]]
  ],
  tap: [
    { k: "noi", q: "Nối việc có hại với tác hại.", cap: [["hút thuốc lá", "hại phổi, gây nghiện"], ["chơi điện tử quá lâu", "hại mắt, đau đầu"], ["uống rượu, bia", "hại gan, thần kinh"], ["thức khuya", "mệt mỏi, kém tập trung"]] },
    N("Xếp vào đúng nhóm.", ["Nên làm", "Cần tránh"], ["Tránh xa khói thuốc", "Hạn chế giờ chơi điện tử", "Hỏi người lớn khi chưa rõ"], ["Uống thử bia", "Nhận đồ của người lạ", "Chơi điện tử đến khuya"]),
    ["Bố hút thuốc trong phòng, con nên:", "nhẹ nhàng đề nghị bố không hút trong nhà", "ngồi sát bên", "bắt chước bố"],
    ["Tìm trên in-tơ-nét, từ khoá nào phù hợp?", "tác hại của thuốc lá", "bài hát vui", "trò chơi hay"],
    ["Hít phải khói thuốc của người khác cũng có hại.", true],
    ["Mọi thông tin trên mạng đều đúng.", false],
    ["Ma tuý:", "tuyệt đối không thử", "thử một lần không sao", "chỉ có hại cho người già"]
  ],
  lat: [["thuốc lá", "gây nghiện"], ["ma tuý", "không bao giờ thử"], ["điện tử lâu", "hại mắt"], ["sách báo", "nguồn thông tin"], ["người lạ", "từ chối"], ["phiếu", "ghi thông tin"]],
  dieu: { ten: "Thả diều: có hại hay có lợi?", chon: ["Có hại", "Có lợi"], cau: [["Hút thuốc lá", "Có hại"], ["Tập thể dục", "Có lợi"], ["Uống rượu", "Có hại"], ["Đọc sách", "Có lợi"], ["Thức khuya xem phim", "Có hại"], ["Ăn hoa quả", "Có lợi"]] },
  thu: [["Chất kích thích có hại:", "rượu, bia, thuốc lá", "cơm, rau", "sữa, trứng"], ["Muốn có thông tin đáng tin cậy, con nên:", "đọc sách và hỏi người lớn", "tin ngay tin đồn", "tự đoán"], ["Chơi điện tử quá lâu gây:", "mỏi mắt, đau đầu", "cao thêm", "tiêu hoá tốt"], ["Con được phép nếm thử rượu.", false], ["Nên sinh hoạt, vui chơi điều độ.", true], ["Thuốc lá hại cả người hút và người ở gần.", true]]
});

B("tnxh-25", {
  mucTieu: ["Ôn ba cơ quan: tiêu hoá, tuần hoàn, thần kinh.", "Ôn cách chăm sóc, bảo vệ.", "Phân biệt thức ăn có lợi, không có lợi."],
  hoi: ["Con nhớ nhất cơ quan nào? Vì sao?", "Tiêu hoá, vì liên quan đến ăn.", "Tuần hoàn, vì nghe được tim.", "Thần kinh, vì có não."],
  doan: ["Tim thuộc cơ quan nào?", "tuần hoàn", "tiêu hoá", "thần kinh"],
  manh: [
    ["🫃", "Tiêu hoá", ["Miệng, thực quản, dạ dày, ruột, hậu môn, gan, tuỵ…", "Biến thức ăn thành chất dinh dưỡng, thải cặn bã."], ["Cơ quan biến thức ăn thành chất dinh dưỡng:", "tiêu hoá", "tuần hoàn", "thần kinh"]],
    ["❤️", "Tuần hoàn", ["Tim và mạch máu.", "Vận chuyển máu đi khắp cơ thể rồi về tim."], ["Máu đi khắp cơ thể nhờ:", "tim co bóp", "dạ dày co bóp", "tay vỗ"]],
    ["🧠", "Thần kinh", ["Não, tuỷ sống, dây thần kinh.", "Tiếp nhận kích thích, điều khiển hoạt động."], ["Cơ quan điều khiển mọi hoạt động:", "thần kinh", "tiêu hoá", "tuần hoàn"]]
  ],
  tap: [
    N("Xếp bộ phận vào đúng cơ quan.", ["Tiêu hoá", "Tuần hoàn", "Thần kinh"], ["Dạ dày", "Ruột non"], ["Tim", "Tĩnh mạch"], ["Não", "Tuỷ sống"]),
    N("Xếp thức ăn, đồ uống.", ["Có lợi", "Nên hạn chế"], ["Canh cua", "Rau củ quả luộc", "Nước đã đun sôi"], ["Bim bim", "Nước ngọt có ga", "Khoai tây chiên"]),
    ["Thói quen nào hại cả ba cơ quan?", "uống rượu, hút thuốc", "tập thể dục", "ăn rau"],
    ["Ăn no xong chạy nhảy ngay dễ:", "đau bụng", "sâu răng", "ù tai"],
    ["Ngủ đủ giấc tốt cho cơ quan thần kinh.", true],
    ["Não nằm trong cột sống.", false],
    ["Việc nào tốt cho tim?", "đi bộ, đạp xe vừa sức", "ăn thật mặn", "đi giày chật"]
  ],
  lat: [["tim", "tuần hoàn"], ["dạ dày", "tiêu hoá"], ["não", "thần kinh"], ["rửa tay", "phòng bệnh tiêu hoá"], ["ngủ đủ", "khoẻ thần kinh"], ["vận động", "khoẻ tim"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: dn, cau: [["Gan thuộc cơ quan tiêu hoá.", "Đúng"], ["Tim nghỉ khi ta ngủ.", "Sai"], ["Tuỷ sống nằm trong cột sống.", "Đúng"], ["Uống nước lã rất tốt.", "Sai"], ["Động mạch đưa máu từ tim đi.", "Đúng"], ["Thức khuya tốt cho não.", "Sai"]] },
  thu: [["Cơ quan có não:", "thần kinh", "tiêu hoá", "tuần hoàn"], ["Bộ phận hấp thu chất dinh dưỡng:", "ruột non", "tim", "não"], ["Bộ phận bơm máu:", "tim", "gan", "tuỵ"], ["Cần ăn uống đủ chất, hợp vệ sinh.", true], ["Rượu bia không hại gì cho gan.", false], ["Phản xạ do tuỷ sống điều khiển, như:", "rụt tay khi chạm vật nóng", "làm bài tập", "kể chuyện"]]
});

B("tnxh-26", {
  mucTieu: ["Kể được bốn phương chính: đông, tây, nam, bắc.", "Xác định phương dựa vào Mặt Trời.", "Biết dùng la bàn."],
  hoi: ["Buổi sáng, con thấy Mặt Trời ở phía nào nhà mình?", "Trước cửa.", "Sau nhà.", "Con chưa để ý."],
  doan: ["Mặt Trời mọc ở phương nào?", "đông", "tây", "nam"],
  manh: [
    ["🌅", "Mặt Trời", ["Mặt Trời mọc ở phương đông vào buổi sáng.", "Mặt Trời lặn ở phương tây vào buổi chiều."], ["Mặt Trời lặn ở phương:", "tây", "đông", "bắc"]],
    ["🧍", "Đứng xác định phương", ["Dang hai tay ngang vai.", "Tay phải chỉ về phía Mặt Trời mọc: đó là phương đông; tay trái là phương tây.", "Trước mặt là phương bắc, sau lưng là phương nam."], ["Tay phải chỉ phương đông thì trước mặt là phương:", "bắc", "nam", "tây"]],
    ["🧭", "La bàn", ["Đặt la bàn nằm ngang, đợi kim đứng yên.", "Xoay cho chữ N khớp với đầu kim màu đỏ.", "N: bắc, S: nam, E: đông, W: tây."], ["Trên la bàn, chữ N là phương:", "bắc", "nam", "đông"]]
  ],
  tap: [
    { k: "noi", q: "Nối chữ trên la bàn với phương.", cap: [["N", "bắc"], ["S", "nam"], ["E", "đông"], ["W", "tây"]] },
    { k: "xep", q: "Sắp xếp các bước dùng la bàn.", cot: true, manh: ["Đặt la bàn nằm ngang trên lòng bàn tay.", "Đợi kim đứng yên.", "Xoay la bàn cho chữ N khớp đầu kim đỏ.", "Đọc các phương."] },
    ["Buổi chiều, con đi thẳng về phía Mặt Trời. Con đang đi về phương:", "tây", "đông", "bắc"],
    ["Buổi sáng, con quay lưng về phía Mặt Trời. Trước mặt con là phương:", "tây", "đông", "nam"],
    ["Đối diện với phương bắc là phương nam.", true],
    ["Mặt Trời mọc ở phương tây.", false],
    ["Đứng mặt hướng về phương bắc thì bên tay trái là phương:", "tây", "đông", "nam"]
  ],
  lat: [["đông", "Mặt Trời mọc"], ["tây", "Mặt Trời lặn"], ["E", "đông"], ["W", "tây"], ["N", "bắc"], ["S", "nam"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: dn, cau: [["Có bốn phương chính.", "Đúng"], ["Mặt Trời lặn ở phương đông.", "Sai"], ["La bàn giúp xác định phương.", "Đúng"], ["Chữ S trên la bàn là phương bắc.", "Sai"], ["Đối diện phương đông là phương tây.", "Đúng"], ["Tay phải chỉ đông thì sau lưng là phương bắc.", "Sai"]] },
  thu: [["Bốn phương chính là:", "đông, tây, nam, bắc", "trên, dưới, trái, phải", "sáng, trưa, chiều, tối"], ["Dụng cụ xác định phương:", "la bàn", "nhiệt kế", "cân"], ["Phương Mặt Trời mọc:", "đông", "tây", "nam"], ["Tay phải chỉ phương đông thì sau lưng là phương nam.", true], ["Kim la bàn đỏ thường chỉ phương nam.", false], ["Đối diện phương tây là phương:", "đông", "nam", "bắc"]]
});

B("tnxh-27", {
  mucTieu: ["Biết Trái Đất có dạng hình cầu.", "Chỉ được cực, đường Xích đạo, hai bán cầu.", "Kể được ba đới khí hậu; Việt Nam ở đới nóng."],
  hoi: ["Con biết gì về Trái Đất?", "Trái Đất tròn.", "Trái Đất có biển.", "Chúng ta sống trên Trái Đất."],
  doan: ["Trái Đất có dạng:", "hình cầu", "hình vuông", "hình tam giác"],
  manh: [
    ["🌍", "Quả địa cầu", ["Quả địa cầu là mô hình thu nhỏ của Trái Đất.", "Đường Xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.", "Hai đầu là cực Bắc và cực Nam."], ["Đường chia Trái Đất thành hai bán cầu là:", "đường Xích đạo", "đường chân trời", "đường quốc lộ"]],
    ["🌡️", "Các đới khí hậu", ["Đới nóng: ở hai bên Xích đạo.", "Đới ôn hoà: có bốn mùa rõ rệt.", "Đới lạnh: ở gần hai cực, băng tuyết."], ["Gần hai cực là đới:", "lạnh", "nóng", "ôn hoà"]],
    ["🧑‍🌾", "Con người", ["Đới lạnh: nuôi tuần lộc, câu cá trên băng.", "Đới ôn hoà: trồng nho, táo, lúa mì; du lịch theo mùa.", "Đới nóng: hoang mạc đi bằng lạc đà; nơi nóng ẩm trồng trọt tốt."], ["Người ta hay đi bằng lạc đà ở đâu?", "hoang mạc đới nóng", "đới lạnh", "giữa biển"]]
  ],
  tap: [
    N("Xếp cảnh vào đúng đới khí hậu.", ["Đới nóng", "Đới ôn hoà", "Đới lạnh"], ["Sa mạc cát", "Vườn cà phê"], ["Rừng lá vàng mùa thu", "Vườn nho"], ["Gấu trắng trên băng", "Xe tuần lộc kéo"]),
    ["Việt Nam nằm ở đới khí hậu:", "nóng", "lạnh", "ôn hoà"],
    { k: "xep", q: "Sắp xếp các đới khí hậu từ cực Bắc đến Xích đạo.", cot: true, manh: ["Đới lạnh", "Đới ôn hoà", "Đới nóng"] },
    ["Quả địa cầu là:", "mô hình thu nhỏ của Trái Đất", "một quả bóng đá", "bản đồ phẳng"],
    ["Mỗi bán cầu đều có đới ôn hoà và đới lạnh.", true],
    ["Ở cực Bắc quanh năm nóng bức.", false],
    ["Chim cánh cụt, băng tuyết thường thấy ở đới:", "lạnh", "nóng", "ôn hoà"]
  ],
  lat: [["Xích đạo", "chia hai bán cầu"], ["đới nóng", "có Việt Nam"], ["đới lạnh", "gần hai cực"], ["đới ôn hoà", "bốn mùa"], ["địa cầu", "mô hình Trái Đất"], ["lạc đà", "hoang mạc"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: dn, cau: [["Trái Đất hình cầu.", "Đúng"], ["Việt Nam ở đới lạnh.", "Sai"], ["Có ba loại đới khí hậu.", "Đúng"], ["Đới nóng ở gần hai cực.", "Sai"], ["Đới lạnh có nhiều băng tuyết.", "Đúng"], ["Bán cầu Bắc ở phía dưới Xích đạo.", "Sai"]] },
  thu: [["Trên Trái Đất có các đới khí hậu:", "nóng, ôn hoà, lạnh", "xuân, hạ, thu", "mưa, nắng, gió"], ["Đường Xích đạo nằm ở:", "giữa quả địa cầu", "cực Bắc", "cực Nam"], ["Nơi lạnh nhất là:", "hai cực", "Xích đạo", "hoang mạc"], ["Nước ta thuộc đới nóng.", true], ["Trái Đất phẳng như cái mâm.", false], ["Đới ôn hoà nằm giữa đới nóng và đới lạnh.", true]]
});

B("tnxh-28", {
  mucTieu: ["Kể được 6 châu lục và 4 đại dương.", "Phân biệt núi, đồi, cao nguyên, đồng bằng.", "Nhận biết sông, hồ, biển."],
  hoi: ["Nơi con sống có cảnh thiên nhiên gì?", "Có sông, hồ.", "Có đồng lúa.", "Có đồi núi."],
  doan: ["Trên bề mặt Trái Đất, phần nào rộng hơn?", "đại dương", "lục địa", "bằng nhau"],
  manh: [
    ["🗺️", "Châu lục, đại dương", ["6 châu lục: Á, Âu, Phi, Mỹ, Đại Dương, Nam Cực.", "4 đại dương: Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương.", "Việt Nam ở châu Á, giáp Thái Bình Dương."], ["Việt Nam ở châu lục nào?", "châu Á", "châu Âu", "châu Phi"]],
    ["⛰️", "Núi, đồi, cao nguyên, đồng bằng", ["Núi: cao, đỉnh thường nhọn, sườn dốc.", "Đồi: thấp hơn núi, đỉnh tròn, sườn thoải.", "Cao nguyên: tương đối bằng phẳng, ở trên cao.", "Đồng bằng: thấp, bằng phẳng."], ["Dạng địa hình có đỉnh tròn, sườn thoải là:", "đồi", "núi", "biển"]],
    ["🌊", "Sông, hồ, biển", ["Sông: dòng nước chảy thường xuyên trên lục địa.", "Hồ: vùng trũng chứa nước.", "Biển: một bộ phận của đại dương."], ["Vùng trũng chứa nước trên đất liền là:", "hồ", "núi", "cao nguyên"]]
  ],
  tap: [
    N("Xếp vào đúng nhóm.", ["Châu lục", "Đại dương"], ["Châu Á", "Châu Phi", "Châu Âu"], ["Thái Bình Dương", "Ấn Độ Dương", "Đại Tây Dương"]),
    { k: "noi", q: "Nối dạng địa hình với đặc điểm.", cap: [["núi", "cao, đỉnh nhọn"], ["đồi", "đỉnh tròn, sườn thoải"], ["cao nguyên", "bằng phẳng, ở trên cao"], ["đồng bằng", "thấp, bằng phẳng"]] },
    ["Có mấy châu lục?", "6", "4", "5"],
    ["Có mấy đại dương?", "4", "6", "3"],
    ["Núi và đồi giống nhau ở chỗ đều nhô cao hơn xung quanh.", true],
    ["Biển là một dòng nước ngọt chảy trên đất liền.", false],
    ["Trên quả địa cầu tự nhiên, màu xanh nước biển chỉ:", "đại dương", "đồng bằng", "núi"]
  ],
  lat: [["châu Á", "có Việt Nam"], ["châu Nam Cực", "băng giá"], ["đại dương", "4"], ["châu lục", "6"], ["sông", "nước chảy"], ["hồ", "vùng trũng chứa nước"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: dn, cau: [["Đại dương rộng hơn lục địa.", "Đúng"], ["Việt Nam ở châu Phi.", "Sai"], ["Núi cao hơn đồi.", "Đúng"], ["Đồng bằng có đỉnh nhọn.", "Sai"], ["Biển thuộc đại dương.", "Đúng"], ["Có 10 châu lục.", "Sai"]] },
  thu: [["Đại dương giáp Việt Nam:", "Thái Bình Dương", "Đại Tây Dương", "Bắc Băng Dương"], ["Nơi thấp, bằng phẳng, thường trồng lúa:", "đồng bằng", "núi", "đồi"], ["Châu lục lạnh giá ở cực Nam:", "Nam Cực", "châu Phi", "châu Á"], ["Cao nguyên tương đối bằng phẳng.", true], ["Hồ là một châu lục.", false], ["Màu nâu đỏ, vàng trên địa cầu tự nhiên chỉ:", "núi, đồi, cao nguyên", "đại dương", "sông băng"]]
});

B("tnxh-29", {
  mucTieu: ["Biết Trái Đất là hành tinh thứ ba trong hệ Mặt Trời.", "Biết chiều chuyển động của Trái Đất, Mặt Trăng.", "Giải thích được ngày và đêm."],
  hoi: ["Con thường thấy Mặt Trăng khi nào?", "Buổi tối.", "Đêm rằm.", "Có khi thấy cả ban ngày."],
  doan: ["Trong hệ Mặt Trời, từ Mặt Trời ra, Trái Đất là hành tinh thứ mấy?", "ba", "một", "tám"],
  manh: [
    ["🪐", "Hệ Mặt Trời", ["Có 8 hành tinh quay quanh Mặt Trời.", "Trái Đất là hành tinh thứ ba.", "Mặt Trăng là vệ tinh của Trái Đất."], ["Hệ Mặt Trời có mấy hành tinh?", "8", "3", "10"]],
    ["🔄", "Chuyển động", ["Trái Đất vừa quay quanh mình nó, vừa quay quanh Mặt Trời, từ tây sang đông.", "Nhìn từ cực Bắc: ngược chiều kim đồng hồ.", "Mặt Trăng quay quanh Trái Đất."], ["Mặt Trăng quay quanh:", "Trái Đất", "sao Hoả", "chính Mặt Trăng mà thôi"]],
    ["🌗", "Ngày và đêm", ["Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng được một nửa.", "Nửa được chiếu sáng là ngày, nửa kia là đêm.", "Một vòng quanh mình: một ngày đêm. Một vòng quanh Mặt Trời: một năm."], ["Trái Đất quay một vòng quanh Mặt Trời hết:", "một năm", "một ngày", "một tuần"]]
  ],
  tap: [
    { k: "xep", q: "Sắp xếp ba hành tinh từ gần Mặt Trời ra xa.", cot: true, manh: ["Thuỷ tinh", "Kim tinh", "Trái Đất"] },
    { k: "noi", q: "Nối cho đúng.", cap: [["Trái Đất quay quanh mình nó", "một ngày đêm"], ["Trái Đất quay quanh Mặt Trời", "một năm"], ["Mặt Trăng", "vệ tinh của Trái Đất"]] },
    ["Vì sao có ngày và đêm kế tiếp nhau?", "vì Trái Đất hình cầu và luôn quay quanh mình nó", "vì Mặt Trời tắt vào buổi tối", "vì mây che Mặt Trời"],
    ["Nước ta đang là ban ngày thì nửa bên kia Trái Đất đang là:", "ban đêm", "ban ngày", "buổi trưa"],
    ["Mặt Trời quay quanh Trái Đất.", false],
    ["Nhìn từ cực Bắc, Trái Đất quay ngược chiều kim đồng hồ.", true],
    ["Nếu Trái Đất ngừng quay quanh mình nó thì:", "ngày đêm không còn thay nhau như bây giờ", "không có gì thay đổi", "Mặt Trăng biến thành Mặt Trời"]
  ],
  lat: [["Mặt Trời", "chiếu sáng"], ["Trái Đất", "hành tinh thứ ba"], ["Mặt Trăng", "vệ tinh"], ["ngày", "phần được chiếu sáng"], ["đêm", "phần tối"], ["một năm", "một vòng quanh Mặt Trời"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: dn, cau: [["Trái Đất là một hành tinh.", "Đúng"], ["Mặt Trăng là hành tinh thứ ba.", "Sai"], ["Trái Đất quay từ tây sang đông.", "Đúng"], ["Cả Trái Đất cùng là ban ngày một lúc.", "Sai"], ["Mặt Trăng quay quanh Trái Đất.", "Đúng"], ["Hành tinh gần Mặt Trời nhất là Trái Đất.", "Sai"]] },
  thu: [["Vệ tinh của Trái Đất:", "Mặt Trăng", "Mặt Trời", "Kim tinh"], ["Trái Đất quay quanh mình nó theo hướng:", "từ tây sang đông", "từ đông sang tây", "từ bắc xuống nam"], ["Trung tâm của hệ Mặt Trời:", "Mặt Trời", "Trái Đất", "Mặt Trăng"], ["Phần Trái Đất không được chiếu sáng là đêm.", true], ["Trái Đất đứng yên một chỗ.", false], ["Trái Đất vừa tự quay vừa quay quanh Mặt Trời.", true]]
});

B("tnxh-30", {
  mucTieu: ["Ôn các phương, đới khí hậu, địa hình.", "Ôn chuyển động của Trái Đất.", "Giới thiệu được về quê hương, đất nước."],
  hoi: ["Nếu viết thư cho bạn ở xa, con kể gì về nơi con sống?", "Nhà con ở đâu.", "Cảnh đẹp quanh nhà.", "Mọi người làm nghề gì."],
  doan: ["Đi học về buổi chiều, Mặt Trời ở trước mặt. Con đang đi về phương:", "tây", "đông", "nam"],
  manh: [
    ["🧭", "Phương hướng", ["Đông, tây, nam, bắc.", "Dựa vào Mặt Trời hoặc la bàn."], ["Mặt Trời mọc ở phương:", "đông", "tây", "bắc"]],
    ["🌏", "Trái Đất", ["Hình cầu; 6 châu lục, 4 đại dương.", "Đới nóng, ôn hoà, lạnh.", "Núi, đồi, cao nguyên, đồng bằng, sông, hồ, biển."], ["Có mấy đại dương?", "4", "6", "8"]],
    ["🌗", "Chuyển động", ["Trái Đất tự quay và quay quanh Mặt Trời.", "Mặt Trăng quay quanh Trái Đất."], ["Trái Đất tự quay một vòng hết:", "một ngày đêm", "một năm"]]
  ],
  tap: [
    N("Xếp vào đúng nhóm.", ["Phương", "Đới khí hậu", "Dạng địa hình"], ["Đông", "Bắc"], ["Đới nóng", "Đới lạnh"], ["Núi", "Đồng bằng"]),
    ["Việt Nam thuộc châu lục và đới khí hậu nào?", "châu Á, đới nóng", "châu Âu, đới ôn hoà", "châu Á, đới lạnh"],
    ["Buổi sáng đi về phía Mặt Trời là đi về phương:", "đông", "tây", "nam"],
    ["Vệ tinh của Trái Đất là:", "Mặt Trăng", "Mặt Trời", "sao Kim"],
    ["Đồng bằng thấp và bằng phẳng.", true],
    ["Trái Đất là hành tinh duy nhất trong hệ Mặt Trời.", false],
    ["Ban đêm là do:", "phần Trái Đất đó quay khuất Mặt Trời", "Mặt Trời ngủ", "Mặt Trăng che kín Trái Đất"]
  ],
  lat: [["đông", "Mặt Trời mọc"], ["6", "châu lục"], ["4", "đại dương"], ["đới nóng", "Việt Nam"], ["đồi", "đỉnh tròn"], ["Mặt Trăng", "quay quanh Trái Đất"]],
  dieu: { ten: "Thả diều: đúng hay sai?", chon: dn, cau: [["La bàn dùng để tìm phương.", "Đúng"], ["Đới lạnh ở hai bên Xích đạo.", "Sai"], ["Sông là dòng nước chảy trên lục địa.", "Đúng"], ["Việt Nam không giáp biển.", "Sai"], ["Trái Đất có dạng hình cầu.", "Đúng"], ["Mặt Trời lặn ở phương đông.", "Sai"]] },
  thu: [["Hình dạng Trái Đất:", "hình cầu", "hình hộp", "hình tròn phẳng"], ["Phương Mặt Trời lặn:", "tây", "đông", "bắc"], ["Trái Đất quay quanh:", "Mặt Trời", "Mặt Trăng", "sao Hoả"], ["Biển là một bộ phận của đại dương.", true], ["Châu Á là một đại dương.", false], ["Nơi có hoang mạc, đi lại bằng lạc đà thuộc đới:", "nóng", "lạnh"]]
});
})();
