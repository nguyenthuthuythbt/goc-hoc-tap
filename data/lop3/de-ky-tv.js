// Đề Tiếng Việt giữa kì I, giữa kì II, cuối kì II – bài đọc và câu hỏi viết mới, dạng bài theo sách Kết nối tri thức. Mỗi đề 10 câu, mỗi câu 1 điểm.
(function () {
  const de = (ky, so, ten, doan, cau) => {
    const m = window.DE_HELP.may(ky.charCodeAt(0) * 31 + ky.charCodeAt(2) * 7 + so);
    const nho = { ...m };
    const ds = cau(nho).map((c) => ({ ...c, d: 1 }));
    window.DE_THI.push({ id: `${ky}-v${so}`, ky, mon: "Tiếng Việt", ten: `Đề số ${so}: ${ten}`, phut: 40, phan: [{ ten: "Đọc thầm và làm bài tập", doc: { ten, nguon: "Bài đọc viết riêng để ôn tập", doan }, cau: ds }] });
  };
  const noi = (q, cap, gt) => ({ k: "noi", q, cap, gt });
  const nhom = (q, chonTu, muc, gt) => ({ k: "nhom", q, chonTu, muc, gt });
  const gach = (q, tu, dung, gt) => ({ k: "gach", q, tu, dung, gt });
  const dau = (doan, gt) => ({ k: "dau", q: "Chọn dấu câu thích hợp cho mỗi ô.", doan, gt });
  const mo = (q, goiY) => ({ k: "mo", q, goiY });
  const go = (q, a, gt) => ({ k: "go", q, a, gt });
  window.DE_TV = { noi, nhom, gach, dau, mo, go };
  const DS = ["Đúng", "Sai"], TU3 = ["Từ chỉ sự vật", "Từ chỉ hoạt động", "Từ chỉ đặc điểm"], CAU3 = ["Câu giới thiệu", "Câu nêu hoạt động", "Câu nêu đặc điểm"];

  // ================= GIỮA KÌ I =================
  de("gk1", 1, "Con diều của Bin", [
    "Nghỉ hè, Bin về quê với ông. Chiều nào Bin cũng ra bờ đê xem các anh thả diều.",
    "Một hôm, ông chẻ tre, cắt giấy làm cho Bin một con diều. Con diều màu đỏ, có chiếc đuôi dài. Bin thích lắm, chạy ngay ra đê.",
    "Lần đầu, Bin chạy ngược chiều gió nhưng diều chúi xuống cỏ. Lần thứ hai, diều vướng vào bụi cây. Bin buồn thiu, định bỏ về. Ông bảo:",
    "– Cháu chờ gió lên rồi thả dây từ từ nhé!",
    "Bin làm theo lời ông. Con diều chao nhẹ rồi bay vút lên cao. Bin reo to: “Ông ơi, diều bay rồi!”. Cả bờ đê rộn tiếng cười."
  ], ({ abc }) => [
    abc("Chiều nào Bin cũng ra bờ đê làm gì?", "Xem các anh thả diều.", ["Chăn trâu cùng ông.", "Tắm sông.", "Đá bóng."], "Đoạn 1: “Chiều nào Bin cũng ra bờ đê xem các anh thả diều.”"),
    abc("Con diều ông làm cho Bin như thế nào?", "Màu đỏ, có chiếc đuôi dài.", ["Màu xanh, có chiếc đuôi dài.", "Màu đỏ, không có đuôi.", "Màu vàng, rất to."], "Đoạn 2: “Con diều màu đỏ, có chiếc đuôi dài.”"),
    nhom("Đúng hay sai?", DS, [["Lần đầu thả, diều chúi xuống cỏ.", 0], ["Lần thứ hai, diều bay vút lên cao.", 1], ["Bin định bỏ về vì buồn.", 0]], "Lần thứ hai diều vướng vào bụi cây; làm theo lời ông thì diều mới bay lên."),
    abc("Nhờ đâu Bin thả được diều?", "Nhờ làm theo lời ông: chờ gió lên rồi thả dây từ từ.", ["Nhờ các anh thả giúp.", "Nhờ chạy thật nhanh.", "Nhờ thay con diều khác."], "Ông dặn chờ gió, thả dây từ từ và “Bin làm theo lời ông”."),
    abc("Câu chuyện khuyên con điều gì?", "Gặp khó đừng vội bỏ cuộc, hãy nghe lời chỉ dẫn và thử lại.", ["Không nên thả diều.", "Chỉ nên chơi một mình.", "Gặp khó thì nên về nhà."], "Bin hỏng hai lần nhưng thử lại theo lời ông và thành công."),
    nhom("Xếp mỗi từ vào nhóm đúng.", TU3, [["con diều", 0], ["chạy", 1], ["dài", 2], ["bờ đê", 0], ["reo", 1], ["đỏ", 2]], "Sự vật gọi tên đồ vật, nơi chốn; hoạt động là việc làm; đặc điểm tả màu sắc, hình dáng."),
    abc("Câu nào là câu nêu hoạt động?", "Ông chẻ tre, cắt giấy.", ["Con diều rất đẹp.", "Bin là cháu của ông.", "Chiếc đuôi diều dài."], "“Chẻ, cắt” là từ chỉ hoạt động."),
    dau(["Mẹ mua cho Bin ba thứ {:} giấy màu {,} hồ dán và kéo {.}", "Bin hỏi {:} – Mình làm diều nhé mẹ {?}"], "Dấu hai chấm báo hiệu phần liệt kê hoặc lời nói; cuối câu hỏi là dấu chấm hỏi."),
    abc("Từ nào viết đúng chính tả?", "nghỉ hè", ["ngỉ hè", "nghĩ hè", "ngĩ hè"], "Âm “ngờ” đứng trước i viết là ngh; “nghỉ” trong nghỉ ngơi có dấu hỏi."),
    mo("Viết 3–4 câu kể về một trò chơi con thích.", "Có tên trò chơi, cách chơi hoặc chơi cùng ai, cảm xúc của con. Đầu câu viết hoa, cuối câu có dấu.")
  ]);

  de("gk1", 2, "Bình nước của lớp", [
    "Lớp 3B có một bình nước to đặt ở góc lớp. Sáng nào bình cũng đầy nước mát.",
    "Các bạn cứ tưởng cô lao công mang nước đến. Một hôm, Hà đi học sớm. Qua cửa sổ, Hà thấy bạn Nam đang nhấc từng chai nước nhỏ rót vào bình. Trán Nam lấm tấm mồ hôi.",
    "– Sao bạn không nói cho cả lớp biết? – Hà hỏi.",
    "Nam gãi đầu, cười:",
    "– Nhà tớ gần trường mà. Có gì đâu!",
    "Từ hôm ấy, tổ của Hà cùng đến sớm giúp Nam. Bình nước vẫn đầy mỗi sáng, còn lớp 3B thì thân nhau hơn."
  ], ({ abc }) => [
    abc("Bình nước của lớp 3B đặt ở đâu?", "Ở góc lớp.", ["Ở ngoài hành lang.", "Trên bàn cô giáo.", "Ở sân trường."], "Đoạn 1: “… một bình nước to đặt ở góc lớp.”"),
    abc("Ai là người rót nước vào bình mỗi sáng?", "Bạn Nam", ["Cô lao công", "Bạn Hà", "Cô giáo"], "Hà thấy “bạn Nam đang nhấc từng chai nước nhỏ rót vào bình”."),
    abc("Chi tiết nào cho thấy Nam làm việc vất vả?", "Trán Nam lấm tấm mồ hôi.", ["Nam gãi đầu, cười.", "Nhà Nam gần trường.", "Bình nước đặt ở góc lớp."], "Mồ hôi trên trán cho thấy Nam đã làm mệt."),
    abc("Câu nói “Có gì đâu!” cho thấy Nam là người thế nào?", "Khiêm tốn, không khoe việc tốt.", ["Hay cáu giận.", "Lười biếng.", "Không thích Hà."], "Nam làm việc tốt mà coi là chuyện nhỏ, không kể công."),
    abc("Sau khi biết chuyện, tổ của Hà làm gì?", "Cùng đến sớm giúp Nam.", ["Mua một bình nước mới.", "Nhờ cô lao công làm thay.", "Không uống nước nữa."], "Đoạn cuối: “tổ của Hà cùng đến sớm giúp Nam.”"),
    nhom("Các câu sau thuộc kiểu câu nào?", CAU3, [["Nam là học sinh lớp 3B.", 0], ["Hà đi học sớm.", 1], ["Bình nước to và đầy.", 2]], "Câu giới thiệu thường có từ “là”; câu nêu hoạt động nói về việc làm; câu nêu đặc điểm tả sự vật."),
    abc("Dấu hai chấm sau “Nam gãi đầu, cười” dùng để làm gì?", "Báo hiệu lời nói của nhân vật.", ["Báo hiệu phần liệt kê.", "Kết thúc câu.", "Ngăn cách các từ."], "Ngay sau dấu hai chấm là lời nói của Nam."),
    abc("Câu nào là câu hỏi?", "Sao bạn không nói cho cả lớp biết?", ["Nhà tớ gần trường mà.", "Lớp 3B thân nhau hơn.", "Hà đi học sớm."], "Câu này dùng để hỏi và có dấu chấm hỏi ở cuối."),
    gach("Bấm vào các từ chỉ hoạt động trong câu: “Nam nhấc chai nước rót vào bình.”", ["Nam", "nhấc", "chai nước", "rót", "vào", "bình"], ["nhấc", "rót"], "“Nhấc” và “rót” là việc Nam làm."),
    mo("Viết 3–4 câu kể một việc tốt con đã làm cho lớp hoặc cho bạn.", "Kể rõ việc gì, làm cùng ai, con thấy thế nào. Đầu câu viết hoa, cuối câu có dấu.")
  ]);

  de("gk1", 3, "Buổi học bơi đầu tiên", [
    "Hôm nay, mẹ đưa An đến bể bơi. Nước trong xanh, nhìn rõ cả những viên gạch dưới đáy.",
    "Thầy dạy bơi cho cả nhóm tập thở. An vừa cúi mặt xuống nước đã sặc, vội bám chặt thành bể. An nhìn các bạn mà muốn khóc.",
    "Thầy đến bên An, nói nhỏ: “Hồi bé thầy cũng sặc nước đấy. Mình đếm một, hai, ba rồi thở ra thật chậm nhé!”.",
    "An hít một hơi, cúi xuống và thở ra. Những bọt nước nhỏ nổi lên như chuỗi hạt. Lần này An không sặc nữa.",
    "Trên đường về, An khoe với mẹ: “Tuần sau con sẽ tập đạp chân!”."
  ], ({ abc }) => [
    abc("Nước bể bơi được tả như thế nào?", "Trong xanh, nhìn rõ cả gạch dưới đáy.", ["Đục và lạnh.", "Ấm và có nhiều bọt.", "Sâu và tối."], "Đoạn 1: “Nước trong xanh, nhìn rõ cả những viên gạch dưới đáy.”"),
    abc("Vì sao An muốn khóc?", "Vì An bị sặc nước, sợ mình không làm được.", ["Vì mẹ về trước.", "Vì thầy mắng An.", "Vì nước quá lạnh."], "An cúi mặt xuống nước đã sặc rồi nhìn các bạn mà muốn khóc."),
    abc("Thầy đã làm gì để giúp An?", "Kể mình cũng từng sặc nước và chỉ cách thở ra thật chậm.", ["Cho An nghỉ học.", "Bảo An xem các bạn bơi.", "Bế An xuống nước."], "Đoạn 3 là lời thầy động viên và hướng dẫn An."),
    nhom("Đúng hay sai?", DS, [["Bọt nước nổi lên như chuỗi hạt.", 0], ["Lần thứ hai An vẫn bị sặc.", 1], ["Tuần sau An muốn tập đạp chân.", 0]], "Lần thứ hai An thở ra chậm và “không sặc nữa”."),
    abc("Câu cuối bài cho thấy An cảm thấy thế nào?", "Tự tin và muốn học tiếp.", ["Vẫn rất sợ nước.", "Chán học bơi.", "Giận thầy giáo."], "An khoe với mẹ và mong đến buổi học sau."),
    nhom("Xếp mỗi từ vào nhóm đúng.", TU3, [["bể bơi", 0], ["hít", 1], ["trong xanh", 2], ["viên gạch", 0], ["bám", 1], ["chậm", 2]], "Hỏi “là cái gì?” được sự vật, “làm gì?” được hoạt động, “thế nào?” được đặc điểm."),
    abc("Câu nào là câu cảm?", "Ôi, nước mát quá!", ["Nước trong xanh.", "An học bơi.", "Mấy giờ mình về hả mẹ?"], "Câu có từ “ôi”, “quá” và dấu chấm than, bộc lộ cảm xúc."),
    noi("Nối để được câu nêu đặc điểm.", [["Nước bể bơi", "trong xanh"], ["Thầy giáo", "hiền và kiên nhẫn"], ["Những bọt nước", "nhỏ li ti"]], "Chọn đặc điểm hợp với từng sự vật."),
    abc("Chữ nào cần điền vào chỗ trống: “…ồng cây xanh, che …ở”?", "tr – ch", ["ch – tr", "tr – tr", "ch – ch"], "Viết đúng: trồng cây, che chở."),
    mo("Viết 3–4 câu kể về lần đầu con làm được một việc khó.", "Nêu việc gì, lúc đầu thế nào, sau đó con làm ra sao, cảm xúc. Đầu câu viết hoa, cuối câu có dấu.")
  ]);

  de("gk1", 4, "Cái cây ở cổng trường", [
    "Ngay cổng trường em có một cây phượng già. Thân cây to, xù xì, phải hai bạn ôm mới hết.",
    "Mùa hè, phượng nở hoa đỏ rực. Mùa thu, những chiếc lá nhỏ rơi như mưa bụi. Mùa đông, cây trơ cành, đứng im lặng trong gió. Nhưng chỉ cần vài cơn mưa xuân, chồi non lại nhú lên xanh mướt.",
    "Bác bảo vệ kể rằng cây được trồng từ ngày trường mới xây. Bao lớp học trò đã ngồi dưới gốc cây đọc sách, chờ bố mẹ đón.",
    "Mỗi sáng đến trường, em đều vẫy tay chào cây như chào một người bạn lớn."
  ], ({ abc }) => [
    abc("Cây phượng đứng ở đâu?", "Ngay cổng trường.", ["Sau lớp học.", "Giữa sân trường.", "Bên bờ hồ."], "Câu đầu: “Ngay cổng trường em có một cây phượng già.”"),
    noi("Nối mỗi mùa với hình ảnh của cây phượng.", [["Mùa hè", "nở hoa đỏ rực"], ["Mùa thu", "lá nhỏ rơi như mưa bụi"], ["Mùa đông", "trơ cành"], ["Mùa xuân", "nhú chồi non xanh mướt"]], "Tìm trong đoạn 2, mỗi câu tả một mùa."),
    abc("Chi tiết nào cho thấy cây rất to?", "Phải hai bạn ôm mới hết.", ["Hoa đỏ rực.", "Lá rơi như mưa bụi.", "Cây trơ cành."], "Thân cây to đến mức hai bạn cùng ôm mới hết."),
    abc("Cây được trồng từ khi nào?", "Từ ngày trường mới xây.", ["Từ mùa xuân năm nay.", "Từ khi bạn nhỏ vào lớp 1.", "Bài không nói đến."], "Đoạn 3, lời bác bảo vệ kể."),
    abc("Bạn nhỏ coi cây phượng như ai?", "Một người bạn lớn.", ["Một người thầy.", "Bác bảo vệ.", "Một em bé."], "Câu cuối: “… như chào một người bạn lớn.”"),
    gach("Bấm vào các từ chỉ đặc điểm: “Thân cây to, xù xì, chồi non xanh mướt.”", ["Thân cây", "to", "xù xì", "chồi", "non", "xanh mướt"], ["to", "xù xì", "non", "xanh mướt"], "Các từ này trả lời câu hỏi “thế nào?”."),
    abc("Câu “Cây phượng là người bạn của học trò.” thuộc kiểu câu nào?", "Câu giới thiệu", ["Câu nêu hoạt động", "Câu nêu đặc điểm", "Câu hỏi"], "Câu có từ “là” để giới thiệu cây phượng."),
    dau(["Dưới gốc cây, học trò đọc sách {,} trò chuyện và chờ bố mẹ {.}", "Cây phượng này bao nhiêu tuổi rồi ạ {?}", "Ôi {,} hoa phượng đẹp quá {!}"], "Dấu phẩy ngăn các việc được kể; câu hỏi dùng dấu chấm hỏi; câu cảm dùng dấu chấm than."),
    abc("Từ nào viết sai chính tả?", "gế đá", ["gốc cây", "ghi nhớ", "gọn gàng"], "Âm “gờ” trước ê viết là gh: ghế đá."),
    mo("Viết 3–4 câu tả một cái cây con thích.", "Có tên cây, nơi trồng, 2 đặc điểm (thân, lá, hoa…) và tình cảm của con. Đầu câu viết hoa, cuối câu có dấu.")
  ]);

  // ================= GIỮA KÌ II =================
  de("gk2", 1, "Giọt nước đi chơi", [
    "Giọt Nước sống cùng các bạn trong một hồ nhỏ trên núi. Một buổi trưa nắng gắt, ông Mặt Trời gọi: “Có ai muốn bay lên trời không?”. Giọt Nước nhẹ bẫng người rồi bay lên.",
    "Trên cao, Giọt Nước nắm tay hàng nghìn bạn khác, kết thành một đám mây trắng như bông. Gió đưa mây qua những cánh đồng lúa. Bên dưới, đất khô nứt nẻ, cây lúa cúi đầu vì khát.",
    "– Chúng mình xuống giúp cây lúa đi! – Giọt Nước nói.",
    "Đám mây chuyển màu xám rồi tối sầm. Ào ào, mưa rơi xuống. Cánh đồng tỉnh dậy, xanh trở lại. Giọt Nước thấm vào đất, theo mạch ngầm trở về hồ cũ.",
    "Về đến nhà, nó kể: “Đi chơi vui nhất là khi mình giúp được ai đó.”"
  ], ({ abc }) => [
    abc("Giọt Nước bay lên trời khi nào?", "Vào một buổi trưa nắng gắt.", ["Vào một đêm trăng.", "Vào sáng sớm.", "Vào một chiều mưa."], "Đoạn 1: “Một buổi trưa nắng gắt, ông Mặt Trời gọi…”."),
    abc("Khi bay qua cánh đồng, Giọt Nước thấy gì?", "Đất nứt nẻ, cây lúa cúi đầu vì khát.", ["Lúa chín vàng.", "Cánh đồng ngập nước.", "Các bác nông dân gặt lúa."], "Đoạn 2 tả cánh đồng khô hạn."),
    nhom("Sắp xếp hành trình của Giọt Nước.", ["Việc thứ nhất", "Việc thứ hai", "Việc thứ ba", "Việc thứ tư"], [["Kết thành đám mây trắng", 1], ["Bay lên trời", 0], ["Theo mạch ngầm về hồ", 3], ["Rơi xuống thành mưa", 2]], "Bay lên → thành mây → thành mưa → thấm vào đất, về hồ."),
    abc("Theo Giọt Nước, đi chơi vui nhất là khi nào?", "Khi giúp được ai đó.", ["Khi bay thật cao.", "Khi có nhiều bạn.", "Khi được về nhà."], "Lời kể của Giọt Nước ở câu cuối."),
    abc("Trong câu “Giọt Nước kết thành một đám mây trắng như bông.”, hai sự vật nào được so sánh với nhau?", "đám mây – bông", ["Giọt Nước – đám mây", "Giọt Nước – bông", "đám mây – gió"], "Đám mây trắng được so sánh với bông, từ so sánh là “như”."),
    abc("Từ nào có nghĩa giống với từ “giúp”?", "hỗ trợ", ["phá phách", "chờ đợi", "nhờ vả"], "“Hỗ trợ” cũng có nghĩa là giúp thêm vào."),
    abc("Bộ phận nào trả lời câu hỏi “Ở đâu?” trong câu: “Giọt Nước sống trong một hồ nhỏ trên núi.”", "trong một hồ nhỏ trên núi", ["Giọt Nước", "sống", "một hồ nhỏ"], "Bộ phận chỉ nơi Giọt Nước sống."),
    abc("Dấu gạch ngang trong bài dùng để làm gì?", "Đánh dấu lời nói của nhân vật.", ["Liệt kê các sự vật.", "Kết thúc câu.", "Đánh dấu tên bài."], "Gạch ngang đứng đầu dòng lời nói của Giọt Nước."),
    noi("Nối mỗi câu với kiểu câu.", [["Có ai muốn bay lên trời không?", "Câu hỏi"], ["Chúng mình xuống giúp cây lúa đi!", "Câu khiến"], ["Mưa mát quá!", "Câu cảm"], ["Đám mây chuyển màu xám.", "Câu kể"]], "Nhìn mục đích của câu: hỏi, đề nghị, bộc lộ cảm xúc hay kể."),
    mo("Viết 3–5 câu kể về một cơn mưa con nhớ.", "Có thời gian, cảnh vật trước hoặc sau mưa, cảm xúc của con; nên có một hình ảnh so sánh.")
  ]);

  de("gk2", 2, "Chú ốc sên và cuộc đua", [
    "Khu rừng mở hội đua lên đồi Hoa Sim. Thỏ, Sóc, Nhím đều ghi tên. Ốc Sên cũng xin dự thi. Các bạn bật cười:",
    "– Cậu đi cả ngày chưa chắc tới nơi!",
    "Ốc Sên chỉ mỉm cười. Tiếng còi vang lên, ai cũng lao đi. Thỏ mải đuổi bướm nên lạc đường. Sóc leo lên cây hái hạt dẻ rồi ngủ quên. Nhím dừng lại vì mỏi chân.",
    "Ốc Sên cứ bò đều đều, bỏ lại phía sau một vệt sáng lấp lánh như sợi chỉ bạc. Chiều muộn, Ốc Sên lên đến đỉnh đồi. Bác Gấu trao cho Ốc Sên một bông hoa sim tím.",
    "Tối ấy, các bạn lần theo vệt sáng mà tìm được đường lên đồi. Thỏ nói: “Cảm ơn cậu, vệt sáng của cậu đã dẫn đường cho bọn mình!”"
  ], ({ abc }) => [
    abc("Cuộc đua của khu rừng có đích ở đâu?", "Đồi Hoa Sim", ["Bờ suối", "Nhà bác Gấu", "Gốc cây dẻ"], "Câu đầu: “đua lên đồi Hoa Sim”."),
    noi("Nối mỗi con vật với lí do dừng lại giữa đường.", [["Thỏ", "đuổi bướm nên lạc đường"], ["Sóc", "hái hạt dẻ rồi ngủ quên"], ["Nhím", "mỏi chân"]], "Tìm trong đoạn 3."),
    abc("Vì sao Ốc Sên về đích?", "Vì bò đều đều, không bỏ cuộc.", ["Vì đi đường tắt.", "Vì được bác Gấu cõng.", "Vì chạy nhanh nhất."], "“Ốc Sên cứ bò đều đều” cho đến chiều muộn."),
    abc("Vệt sáng của Ốc Sên giúp được gì cho các bạn?", "Dẫn đường cho các bạn lên đồi.", ["Làm đẹp khu rừng.", "Giúp Thỏ bắt bướm.", "Giúp Sóc tìm hạt dẻ."], "Đoạn cuối: các bạn lần theo vệt sáng mà tìm được đường."),
    abc("Câu tục ngữ nào hợp với câu chuyện?", "Có công mài sắt, có ngày nên kim.", ["Ăn quả nhớ kẻ trồng cây.", "Gần mực thì đen, gần đèn thì sáng.", "Lá lành đùm lá rách."], "Câu tục ngữ khen người bền bỉ, kiên trì thì sẽ thành công."),
    abc("Trong bài, vệt sáng được so sánh với gì?", "sợi chỉ bạc", ["bông hoa sim", "ngôi sao", "con đường"], "“… một vệt sáng lấp lánh như sợi chỉ bạc.”"),
    abc("Dấu ngoặc kép trong đoạn cuối dùng để làm gì?", "Đánh dấu lời nói của Thỏ.", ["Đánh dấu tên cuộc đua.", "Liệt kê các con vật.", "Kết thúc đoạn văn."], "Trong ngoặc kép là lời cảm ơn của Thỏ."),
    noi("Nối các từ có nghĩa giống nhau.", [["chăm chỉ", "siêng năng"], ["hiền lành", "hiền hậu"], ["vội vã", "hấp tấp"], ["to lớn", "khổng lồ"]], "Mỗi cặp là hai từ có nghĩa giống hoặc gần giống nhau."),
    abc("Bộ phận nào trả lời câu hỏi “Khi nào?”: “Chiều muộn, Ốc Sên lên đến đỉnh đồi.”", "Chiều muộn", ["Ốc Sên", "lên đến", "đỉnh đồi"], "“Chiều muộn” chỉ thời gian."),
    mo("Viết 3–5 câu nêu suy nghĩ của con về nhân vật Ốc Sên.", "Nêu con thích điểm gì ở Ốc Sên, dẫn chứng trong bài, con học được gì. Câu đủ ý, có dấu câu.")
  ]);

  de("gk2", 3, "Khu vườn trên mái nhà", [
    "Nhà Minh ở giữa phố, chẳng có mảnh đất nào. Một hôm, ông ngoại mang lên sân thượng mấy chiếc thùng xốp cũ. Minh tò mò hỏi:",
    "– Ông làm gì thế ạ?",
    "– Ông làm vườn cho cháu đấy!",
    "Hai ông cháu đổ đất, gieo hạt. Mỗi buổi sáng, Minh tưới cây bằng chiếc bình nhỏ. Mấy hôm sau, những mầm rau cải nhú lên, bé như hạt đỗ. Rồi giàn mướp leo xanh kín lan can, hoa vàng như những chiếc chuông nhỏ. Ong bướm từ đâu cũng bay về.",
    "Hôm Minh hái quả mướp đầu tiên, cả nhà ăn canh mướp ngọt lành. Minh mang biếu cô hàng xóm một quả. Tháng sau, sân thượng nhà cô cũng có những chiếc thùng xốp xanh rau."
  ], ({ abc }) => [
    abc("Ông ngoại làm vườn ở đâu?", "Trên sân thượng", ["Trước cửa nhà", "Trong công viên", "Ở quê"], "Đoạn 1: ông mang thùng xốp lên sân thượng."),
    abc("Ông dùng gì để trồng rau?", "Những chiếc thùng xốp cũ", ["Chậu sứ", "Chai nhựa", "Bồn xi măng"], "“… mấy chiếc thùng xốp cũ.”"),
    abc("Hoa mướp được so sánh với gì?", "những chiếc chuông nhỏ", ["hạt đỗ", "con bướm", "ngôi sao"], "“… hoa vàng như những chiếc chuông nhỏ.”"),
    abc("Vì sao tháng sau sân thượng nhà cô hàng xóm cũng có rau?", "Vì cô thích việc trồng rau của nhà Minh và làm theo.", ["Vì ông ngoại chuyển sang đó.", "Vì cô mua rau về để.", "Vì gió thổi hạt sang."], "Được biếu mướp, cô hàng xóm cũng làm vườn như nhà Minh."),
    abc("Bộ phận nào trả lời câu hỏi “Bằng gì?”: “Minh tưới cây bằng chiếc bình nhỏ.”", "bằng chiếc bình nhỏ", ["Minh", "tưới cây", "cây"], "Bộ phận này cho biết Minh tưới bằng đồ vật nào."),
    go("Đặt vào chỗ trống một từ có nghĩa trái ngược với “cũ”: chiếc thùng …", ["mới", "mới tinh"], "Cũ trái nghĩa với mới."),
    abc("Từ nào KHÔNG cùng nhóm với các từ còn lại?", "bàn ghế", ["rau cải", "mướp", "đậu"], "Rau cải, mướp, đậu là cây trồng; bàn ghế là đồ dùng."),
    dau(["Minh trồng rau cải {,} mướp và cà chua {.}", "Ông ơi {,} hôm nay cháu tưới cây chưa ạ {?}", "Giàn mướp đẹp quá {!}"], "Dấu phẩy ngăn các từ kể ra và sau lời gọi; cuối câu hỏi và câu cảm dùng dấu riêng."),
    gach("Bấm vào các từ chỉ hoạt động: “Hai ông cháu đổ đất, gieo hạt rồi tưới nước.”", ["Hai", "ông cháu", "đổ", "đất", "gieo", "hạt", "rồi", "tưới", "nước"], ["đổ", "gieo", "tưới"], "Ba việc hai ông cháu làm: đổ, gieo, tưới."),
    mo("Viết 3–5 câu tả một cảnh vật con yêu thích.", "Có tên cảnh, nơi chốn, 2–3 đặc điểm, một hình ảnh so sánh và cảm xúc.")
  ]);

  de("gk2", 4, "Mùa hoa ban", [
    "Tháng Ba, bản của Pá nằm giữa một biển hoa ban trắng. Hoa nở dọc hai bên suối, trên sườn núi, bên cả những bậc thang nhà sàn.",
    "Sáng sớm, sương còn vương trên cành, Pá theo bà vào rừng. Bà nhặt những bông ban mới rụng, bỏ vào chiếc gùi tre. Bà bảo:",
    "– Mình chỉ nhặt hoa rụng thôi. Hoa trên cành để dành cho ong, cho người đi đường ngắm.",
    "Trưa về, bà nấu món nộm hoa ban. Vị hoa ngọt nhẹ, hơi chát, thơm mùi núi rừng.",
    "Chiều, có đoàn khách ghé bản. Một cô định bẻ một cành hoa. Pá chạy lại, lễ phép nói: “Cô ơi, cô nhặt hoa dưới gốc nhé, hoa trên cành để mọi người cùng ngắm ạ!”. Cô khách mỉm cười, rút tay lại."
  ], ({ abc }) => [
    abc("Hoa ban nở vào tháng nào?", "Tháng Ba", ["Tháng Một", "Tháng Năm", "Tháng Mười"], "Câu đầu bài."),
    abc("“Một biển hoa ban trắng” cho con biết điều gì?", "Hoa ban rất nhiều, nở trắng khắp nơi.", ["Hoa ban mọc dưới biển.", "Bản ở gần biển.", "Hoa ban có vị mặn."], "Dùng từ “biển” để nói hoa nhiều, trải rộng như biển."),
    abc("Vì sao bà chỉ nhặt hoa rụng?", "Để dành hoa trên cành cho ong và cho mọi người ngắm.", ["Vì hoa trên cành cao quá.", "Vì hoa trên cành bị đắng.", "Vì bà không có dao."], "Lời bà nói trong đoạn 2."),
    abc("Việc Pá nhắc cô khách cho thấy điều gì?", "Pá đã học được cách giữ gìn hoa từ bà.", ["Pá không thích có khách.", "Pá muốn bán hoa.", "Pá muốn giữ hoa cho riêng mình."], "Pá nói lại đúng điều bà đã dạy."),
    nhom("Đúng hay sai?", DS, [["Nộm hoa ban có vị ngọt nhẹ, hơi chát.", 0], ["Cô khách vẫn bẻ cành hoa.", 1], ["Bà đựng hoa trong gùi tre.", 0]], "Cô khách “mỉm cười, rút tay lại”, không bẻ hoa nữa."),
    abc("Bộ phận nào trả lời câu hỏi “Ở đâu?”: “Dọc hai bên suối, hoa ban nở trắng.”", "Dọc hai bên suối", ["hoa ban", "nở", "trắng"], "Bộ phận chỉ nơi hoa nở."),
    abc("Câu nào có hình ảnh so sánh?", "Cánh hoa mỏng như cánh bướm.", ["Hoa ban nở dọc bờ suối.", "Bà nấu món nộm hoa ban.", "Pá theo bà vào rừng."], "Cánh hoa được so sánh với cánh bướm bằng từ “như”."),
    abc("Câu “Cô nhặt hoa dưới gốc nhé!” dùng để làm gì?", "Đề nghị", ["Hỏi", "Kể", "Bộc lộ cảm xúc"], "Có từ “nhé” để đề nghị người khác làm việc gì."),
    noi("Nối các từ có nghĩa giống nhau.", [["ngắm", "xem"], ["thơm", "ngát"], ["bé", "nhỏ"], ["giữ gìn", "bảo vệ"]], "Hai từ trong mỗi cặp có thể dùng gần như nhau."),
    mo("Viết 3–5 câu kể về một lần con được đi chơi giữa thiên nhiên.", "Đi đâu, với ai, thấy gì, cảm xúc; nên có hình ảnh so sánh. Đầu câu viết hoa, cuối câu có dấu.")
  ]);

  // ================= CUỐI KÌ II =================
  de("ck2", 1, "Chiếc nón của bà Tư", [
    "Làng bên sông có nghề làm nón lá từ lâu đời. Bà Tư là người khâu nón khéo nhất làng. Lan hay sang nhà bà xem bà làm việc.",
    "Bà chọn những chiếc lá trắng, là cho thật phẳng rồi xếp đều lên khung tre. Tay bà đưa kim thoăn thoắt, đường khâu đều như kẻ chỉ. Lan hỏi:",
    "– Sao bà không dùng máy cho nhanh ạ?",
    "– Nón khâu tay bền và đẹp, cháu ạ. Mỗi chiếc nón còn giữ cả cái tình của người làm.",
    "Lan xin bà dạy khâu. Mấy hôm đầu, kim đâm vào tay đau điếng, đường khâu của Lan xiêu vẹo như giun bò. Bà vẫn kiên nhẫn chỉ từng mũi. Hết hè, Lan làm được một chiếc nón nhỏ.",
    "Ngày khai giảng, Lan đội chiếc nón ấy đến trường. Lan kể cho các bạn nghe về làng nghề quê mình, giọng đầy tự hào."
  ], ({ abc }) => [
    abc("Làng của bà Tư có nghề gì?", "Làm nón lá", ["Dệt vải", "Làm gốm", "Đan rổ"], "Câu đầu: “nghề làm nón lá từ lâu đời”."),
    abc("Vì sao bà Tư không dùng máy?", "Vì nón khâu tay bền, đẹp và giữ cái tình của người làm.", ["Vì máy đắt tiền.", "Vì bà không biết dùng máy.", "Vì máy làm chậm hơn."], "Lời bà Tư trả lời Lan."),
    abc("Lan gặp khó khăn gì khi học khâu nón?", "Kim đâm vào tay, đường khâu xiêu vẹo.", ["Không có lá để khâu.", "Bà Tư không chịu dạy.", "Khung tre quá nặng."], "Đoạn 5 kể mấy hôm đầu Lan học khâu."),
    abc("Vì sao Lan kể về làng nghề với giọng tự hào?", "Vì Lan yêu nghề của quê hương và đã tự tay làm được nón.", ["Vì Lan được điểm mười.", "Vì Lan bán được nhiều nón.", "Vì các bạn khen áo của Lan."], "Lan đội chiếc nón tự làm và giới thiệu làng nghề quê mình."),
    noi("Nối mỗi sự vật với hình ảnh so sánh trong bài.", [["Đường khâu của bà", "như kẻ chỉ"], ["Đường khâu của Lan", "như giun bò"]], "Đường khâu của bà đều, đường khâu của Lan xiêu vẹo."),
    abc("Bộ phận nào trả lời câu hỏi “Để làm gì?”: “Lan sang nhà bà để học khâu nón.”", "để học khâu nón", ["Lan", "sang nhà bà", "nhà bà"], "Bộ phận này nêu mục đích."),
    abc("Từ nào có nghĩa giống với “thoăn thoắt”?", "nhanh nhẹn", ["chậm chạp", "nặng nề", "vụng về"], "“Thoăn thoắt” tả động tác nhanh, đều."),
    dau(["Bà Tư chuẩn bị {:} lá {,} kim {,} chỉ và khung tre {.}", "Bà ơi {,} cháu khâu thế này đúng chưa ạ {?}"], "Dấu hai chấm báo hiệu phần liệt kê; dấu phẩy ngăn các vật được kể."),
    noi("Nối mỗi câu với kiểu câu.", [["Chiếc nón đẹp quá!", "Câu cảm"], ["Bà dạy cháu khâu nhé!", "Câu khiến"], ["Bà học nghề từ bao giờ ạ?", "Câu hỏi"], ["Lan đội nón đến trường.", "Câu kể"]], "Xem câu dùng để cảm thán, đề nghị, hỏi hay kể."),
    mo("Viết 5–6 câu giới thiệu một cảnh đẹp hoặc một nghề ở quê con (hoặc nơi con ở).", "Có tên, ở đâu, 2–3 điều đặc biệt, tình cảm của con. Câu đủ ý, đúng chính tả, có dấu câu.")
  ]);

  de("ck2", 2, "Lá thư gửi Đại Dương", [
    "Đại Dương thân mến!",
    "Mình là Vy, học sinh lớp 3. Hè năm ngoái, mình được gặp bạn lần đầu. Sóng của bạn hát rì rào suốt đêm, còn cát thì mịn như bột.",
    "Năm nay trở lại, mình buồn lắm. Trên bãi cát có nhiều túi ni lông, vỏ chai và ống hút. Một chú rùa nhỏ bị mắc trong mảnh lưới cũ. May mà bác cứu hộ gỡ ra kịp.",
    "Tối hôm đó, mình rủ mấy bạn ở cùng khu nghỉ làm “Đội nhặt rác tí hon”. Sáng nào chúng mình cũng xách giỏ đi dọc bãi biển. Sau năm ngày, bãi cát sạch hẳn. Nhiều cô chú đi tắm cũng cúi xuống nhặt rác cùng.",
    "Mình hứa về nhà sẽ mang bình nước riêng để không phải mua chai nhựa. Bạn cố gắng khoẻ mạnh nhé!",
    "Bạn của Đại Dương, Hà Vy"
  ], ({ abc }) => [
    abc("Bài đọc được viết dưới hình thức nào?", "Một bức thư", ["Một bài thơ", "Một bản tin", "Một thông báo"], "Có lời chào đầu thư, lời hứa và tên người viết."),
    abc("Vì sao năm nay trở lại biển, Vy buồn?", "Vì bãi biển có nhiều rác và chú rùa bị mắc lưới.", ["Vì trời mưa suốt.", "Vì không có bạn chơi.", "Vì sóng quá to."], "Đoạn 3 kể điều Vy nhìn thấy."),
    abc("“Đội nhặt rác tí hon” làm được gì sau năm ngày?", "Bãi cát sạch hẳn, nhiều người lớn cùng nhặt rác.", ["Xây được một thùng rác lớn.", "Cứu được mười chú rùa.", "Được lên truyền hình."], "Đoạn 4 kể kết quả."),
    abc("Vy hứa sẽ làm gì khi về nhà?", "Mang bình nước riêng để không phải mua chai nhựa.", ["Không đi biển nữa.", "Viết thêm nhiều thư.", "Nuôi một chú rùa."], "Lời hứa ở đoạn 5."),
    nhom("Việc nào nên làm, việc nào không nên làm để biển sạch đẹp?", ["Nên", "Không nên"], [["Mang túi vải khi đi chợ", 0], ["Vứt vỏ chai xuống biển", 1], ["Nhặt rác bỏ vào thùng", 0], ["Bỏ lưới cũ lại trên bãi", 1]], "Rác nhựa và lưới cũ làm hại các con vật ở biển."),
    abc("Trong bài, cát được so sánh với gì?", "bột", ["sóng", "đường", "bông"], "“… cát thì mịn như bột.”"),
    abc("Dấu ngoặc kép trong “Đội nhặt rác tí hon” dùng để làm gì?", "Đánh dấu tên riêng do các bạn đặt.", ["Đánh dấu lời nói.", "Báo hiệu liệt kê.", "Kết thúc câu."], "Trong ngoặc kép là tên của đội."),
    abc("Bộ phận nào trả lời câu hỏi “Để làm gì?”: “Vy mang bình nước để không phải mua chai nhựa.”", "để không phải mua chai nhựa", ["Vy", "mang bình nước", "chai nhựa"], "Đây là mục đích của việc mang bình nước."),
    noi("Nối các từ có nghĩa trái ngược nhau.", [["sạch", "bẩn"], ["buồn", "vui"], ["khoẻ", "yếu"], ["nhiều", "ít"]], "Mỗi cặp là hai từ trái nghĩa."),
    mo("Viết 5–6 câu kể một việc con đã làm hoặc sẽ làm để bảo vệ môi trường.", "Nêu việc gì, ở đâu, làm thế nào, kết quả hoặc mong muốn. Câu đủ ý, có dấu câu.")
  ]);

  de("ck2", 3, "Rô-bốt Bông Gòn", [
    "Trong bệnh viện nhi có một chú rô-bốt tên là Bông Gòn. Chú cao bằng một em bé năm tuổi, thân tròn, màu trắng, hai mắt là hai ngọn đèn xanh.",
    "Mỗi sáng, Bông Gòn đẩy xe thuốc đến từng phòng. Chú còn biết kể chuyện, hát và nhắc các bạn nhỏ uống nước.",
    "Bé Na sợ tiêm, nằm co ro trong chăn. Bông Gòn lăn đến, nháy mắt đèn: “Tớ cũng phải cắm sạc mỗi tối đấy. Lúc đầu tớ sợ, sau thì quen!”. Na bật cười, chìa tay cho cô y tá.",
    "Hôm Na ra viện, em dán lên thân Bông Gòn một hình trái tim. Bông Gòn không biết khóc, nhưng đôi mắt đèn của chú sáng lên lâu hơn mọi ngày.",
    "Các cô y tá nói rằng rô-bốt giúp được nhiều việc, còn tình thương thì vẫn cần có con người."
  ], ({ abc }) => [
    abc("Bông Gòn làm việc ở đâu?", "Trong bệnh viện nhi", ["Trong trường học", "Trong siêu thị", "Trong nhà máy"], "Câu đầu bài."),
    nhom("Bông Gòn có làm việc này không?", ["Có", "Không"], [["Đẩy xe thuốc", 0], ["Tiêm cho bệnh nhân", 1], ["Kể chuyện, hát", 0], ["Nhắc uống nước", 0]], "Tiêm là việc của cô y tá."),
    abc("Bông Gòn làm gì để Na bớt sợ tiêm?", "Nói vui rằng mình cũng phải cắm sạc mỗi tối.", ["Cho Na kẹo.", "Giấu kim tiêm đi.", "Hát ru Na ngủ."], "Lời nói của Bông Gòn ở đoạn 3."),
    abc("Chi tiết nào cho thấy Bông Gòn như cũng xúc động?", "Đôi mắt đèn sáng lên lâu hơn mọi ngày.", ["Thân tròn, màu trắng.", "Đẩy xe thuốc mỗi sáng.", "Cao bằng em bé năm tuổi."], "Khi Na tặng hình trái tim, mắt đèn của chú sáng lâu hơn."),
    abc("Câu cuối bài muốn nói điều gì?", "Máy móc rất có ích nhưng không thay được tình thương của con người.", ["Rô-bốt giỏi hơn con người.", "Không nên dùng rô-bốt.", "Cô y tá không thích rô-bốt."], "Rô-bốt giúp nhiều việc, “tình thương thì vẫn cần có con người”."),
    gach("Bấm vào các từ chỉ đặc điểm: “Chú rô-bốt nhỏ có thân tròn, màu trắng và đôi mắt sáng.”", ["Chú", "rô-bốt", "nhỏ", "có", "thân", "tròn", "màu", "trắng", "đôi mắt", "sáng"], ["nhỏ", "tròn", "trắng", "sáng"], "Các từ này trả lời câu hỏi “thế nào?”."),
    dau(["Bông Gòn biết nhiều việc {:} đẩy xe {,} kể chuyện và hát {.}", "Na hỏi {:} – Cậu có thấy đau không {?}"], "Dấu hai chấm báo hiệu liệt kê hoặc lời nói; câu hỏi kết thúc bằng dấu chấm hỏi."),
    abc("Bộ phận nào trả lời câu hỏi “Khi nào?”: “Mỗi sáng, Bông Gòn đẩy xe thuốc đến từng phòng.”", "Mỗi sáng", ["Bông Gòn", "đẩy xe thuốc", "đến từng phòng"], "“Mỗi sáng” chỉ thời gian."),
    go("Tìm một từ trái nghĩa với “dũng cảm”.", ["nhút nhát", "hèn nhát", "nhát gan", "nhát", "sợ hãi", "sợ sệt"], "Ví dụ: nhút nhát, hèn nhát, nhát gan."),
    mo("Viết 5–6 câu về một chú rô-bốt con muốn có.", "Tên, hình dáng, làm được việc gì, vì sao con muốn có. Câu đủ ý, có dấu câu.")
  ]);

  de("ck2", 4, "Cây cầu của bản Nậm", [
    "Bản Nậm và trường học cách nhau một con suối. Mùa khô, học trò lội qua. Mùa lũ, nước dâng cao, chảy xiết, cả bản phải nghỉ học.",
    "Thầy Sơn bàn với trưởng bản làm một cây cầu. Người lớn vào rừng lấy tre. Các bà bện dây. Lũ trẻ gùi đá nhỏ chèn chân cầu. Ai cũng góp một tay.",
    "Sau nửa tháng, cây cầu tre bắc ngang suối, cong cong như vầng trăng non. Hôm khánh thành, trưởng bản mời bé Mỷ, học sinh nhỏ nhất, bước qua đầu tiên. Mỷ hồi hộp nắm chặt tay vịn. Sang đến bờ bên kia, em quay lại vẫy tay. Cả bản vỗ tay vang núi rừng.",
    "Mùa lũ năm ấy, tiếng trống trường vẫn vang lên đều đặn. Không bạn nào phải nghỉ học nữa."
  ], ({ abc }) => [
    abc("Trước khi có cầu, mùa lũ học trò bản Nậm phải làm gì?", "Nghỉ học", ["Đi thuyền đến trường", "Đi đường vòng", "Học ở nhà trưởng bản"], "Đoạn 1: “cả bản phải nghỉ học”."),
    noi("Nối mỗi người với công việc.", [["Người lớn", "lấy tre"], ["Các bà", "bện dây"], ["Lũ trẻ", "gùi đá nhỏ"]], "Đoạn 2 kể việc của từng nhóm người."),
    abc("Vì sao trưởng bản mời bé Mỷ qua cầu đầu tiên?", "Vì cây cầu làm ra cho học trò, Mỷ là học sinh nhỏ nhất.", ["Vì Mỷ là con trưởng bản.", "Vì Mỷ chạy nhanh nhất.", "Vì Mỷ làm cầu nhiều nhất."], "Bài viết: “bé Mỷ, học sinh nhỏ nhất”; cầu giúp các em đi học."),
    abc("Câu tục ngữ nào hợp với việc cả bản cùng làm cầu?", "Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.", ["Đói cho sạch, rách cho thơm.", "Đi một ngày đàng, học một sàng khôn.", "Uống nước nhớ nguồn."], "Câu tục ngữ nói về sức mạnh của đoàn kết."),
    abc("Chi tiết nào cho thấy cây cầu mang lại niềm vui?", "Mùa lũ, tiếng trống trường vẫn vang lên đều đặn.", ["Nước suối chảy xiết.", "Mỷ nắm chặt tay vịn.", "Người lớn vào rừng lấy tre."], "Có cầu nên mùa lũ các bạn vẫn đến trường."),
    abc("Trong bài, cây cầu được so sánh với gì?", "vầng trăng non", ["con suối", "dãy núi", "cây tre"], "“… cong cong như vầng trăng non.”"),
    abc("Từ nào có nghĩa giống với “đoàn kết”?", "chung sức", ["chia rẽ", "cãi nhau", "một mình"], "“Chung sức” là cùng góp sức làm một việc."),
    nhom("Bộ phận in trong ngoặc trả lời câu hỏi nào?", ["Khi nào?", "Ở đâu?", "Để làm gì?"], [["(Mùa lũ), nước dâng cao.", 0], ["Cây cầu bắc (ngang con suối).", 1], ["Cả bản làm cầu (để học trò đến trường).", 2]], "Thời gian – Khi nào; nơi chốn – Ở đâu; mục đích – Để làm gì."),
    dau(["Trưởng bản nói {:} – Mời Mỷ bước qua cầu trước nào {!}", "Mỷ hồi hộp {,} nắm chặt tay vịn {.}"], "Dấu hai chấm báo hiệu lời nói; câu đề nghị kết thúc bằng dấu chấm than."),
    mo("Viết 5–6 câu kể về một việc con cùng mọi người chung tay làm.", "Việc gì, với ai, con làm phần nào, kết quả, cảm xúc. Câu đủ ý, có dấu câu.")
  ]);

  de("ck2", 5, "Người giữ hạt giống", [
    "Ông Khảm sống một mình dưới chân núi. Trong nhà ông, trên giá gỗ xếp hàng trăm chiếc lọ nhỏ. Mỗi lọ đựng một loại hạt: lúa, ngô, đỗ, bầu, bí.",
    "Lũ trẻ hay hỏi ông giữ hạt để làm gì. Ông chỉ cười: “Mai kia có người cần.”",
    "Năm ấy, bão lớn quét qua làng. Ruộng ngập, thóc giống của mọi nhà đều hỏng. Dân làng ngồi nhìn cánh đồng, lòng nặng như đá.",
    "Ông Khảm mở cửa nhà, mang từng lọ hạt ra sân. Ông chia cho mỗi nhà một ít. Có người muốn trả tiền, ông xua tay: “Mùa sau, bà con trả lại tôi một lọ hạt mới là được.”",
    "Mùa sau, cánh đồng lại xanh. Trước nhà ông Khảm, những lọ hạt xếp dài. Có cả những loại hạt ông chưa từng thấy bao giờ."
  ], ({ abc }) => [
    abc("Trong những chiếc lọ của ông Khảm có gì?", "Các loại hạt giống", ["Mật ong", "Thuốc lá cây", "Kẹo cho trẻ con"], "Đoạn 1: mỗi lọ đựng một loại hạt."),
    abc("Chuyện gì xảy ra với làng năm ấy?", "Bão lớn làm ruộng ngập, thóc giống hỏng hết.", ["Hạn hán kéo dài.", "Chuột phá lúa.", "Làng được mùa lớn."], "Đoạn 3 kể về cơn bão."),
    abc("Ông Khảm muốn bà con trả lại ông thứ gì?", "Một lọ hạt mới", ["Tiền", "Một bao thóc", "Không cần trả gì, kể cả hạt"], "Lời ông Khảm: “trả lại tôi một lọ hạt mới là được.”"),
    abc("Hình ảnh những lọ hạt xếp dài ở cuối bài nói lên điều gì?", "Dân làng biết ơn và giữ lời hứa với ông.", ["Ông Khảm mua thêm lọ.", "Dân làng không cần hạt nữa.", "Ông Khảm bán hạt giống."], "Bà con mang hạt đến trả ông, còn nhiều hơn trước."),
    abc("Ông Khảm là người như thế nào?", "Biết lo xa và giàu lòng thương người.", ["Keo kiệt.", "Thích ở một mình, không quan tâm ai.", "Hay khoe khoang."], "Ông giữ hạt phòng khi có người cần và chia cho cả làng, không lấy tiền."),
    abc("Trong câu “Dân làng ngồi nhìn cánh đồng, lòng nặng như đá.”, điều gì được so sánh?", "lòng nặng – đá", ["dân làng – cánh đồng", "cánh đồng – đá", "dân làng – đá"], "Nỗi buồn trong lòng nặng như đá."),
    abc("Dấu hai chấm trong câu “Mỗi lọ đựng một loại hạt: lúa, ngô, đỗ, bầu, bí.” dùng để làm gì?", "Báo hiệu phần liệt kê.", ["Báo hiệu lời nói.", "Kết thúc câu.", "Đánh dấu tên riêng."], "Sau dấu hai chấm là tên các loại hạt."),
    noi("Nối các từ có nghĩa giống nhau.", [["cho", "tặng"], ["làng", "thôn"], ["mang", "đem"], ["lớn", "to"]], "Hai từ trong mỗi cặp có nghĩa giống hoặc gần giống nhau."),
    nhom("Các câu sau thuộc kiểu câu nào?", ["Câu kể", "Câu hỏi", "Câu cảm", "Câu khiến"], [["Ông giữ hạt để làm gì ạ?", 1], ["Cánh đồng xanh quá!", 2], ["Bà con hãy nhận hạt giống này!", 3], ["Bão lớn quét qua làng.", 0]], "Dựa vào mục đích của câu và dấu cuối câu."),
    mo("Viết 5–6 câu nêu suy nghĩ của con về ông Khảm.", "Con thích điều gì ở ông, dẫn chứng trong bài, con muốn học điều gì. Câu đủ ý, có dấu câu.")
  ]);
})();
