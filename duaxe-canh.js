// Cảnh đường đua của Cú Ohmin: tự vẽ bằng canvas, không dùng tranh ngoài.
// window.CANH_DUA(canvas) -> { dat, chay, vap, dung }
(function (g) {
  const W = 960, H = 600, CT = 250, PI2 = Math.PI * 2; // CT = độ cao đường chân trời
  const NHO = {};
  // hình nhỏ: vẽ một lần vào ô 300x300, gốc ở giữa cạnh đáy
  function hinh(ten) {
    if (NHO[ten]) return NHO[ten];
    const o = document.createElement("canvas"); o.width = o.height = 420;
    const c = o.getContext("2d"); c.scale(1.4, 1.4); c.translate(150, 296); c.lineJoin = c.lineCap = "round";
    VE[ten](c);
    return (NHO[ten] = o);
  }
  const o = (c, mau, x, y, w, h, r = 0) => { c.fillStyle = mau; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const tr = (c, mau, x, y, rx, ry = rx, xoay = 0) => { c.fillStyle = mau; c.beginPath(); c.ellipse(x, y, rx, ry, xoay, 0, PI2); c.fill(); };
  const da = (c, mau, ...p) => { c.fillStyle = mau; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
  const net = (c, mau, day, ...p) => { c.strokeStyle = mau; c.lineWidth = day; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const bong = (c, rx) => tr(c, "#0003", 0, -4, rx, 9);
  const tan = (c, dam, vua, sang) => { [[-52, -150, 48], [50, -150, 50], [0, -128, 58]].forEach(([x, y, r]) => tr(c, dam, x, y, r)); [[-34, -186, 46], [36, -188, 48], [0, -212, 44]].forEach(([x, y, r]) => tr(c, vua, x, y, r)); [[-26, -204, 22], [30, -214, 20], [-54, -164, 16]].forEach(([x, y, r]) => tr(c, sang, x, y, r)); };
  const denLong = (c, x, y, r, mau) => { net(c, "#7a3b12", 2, [x, y - r - 12], [x, y - r]); tr(c, mau, x, y, r * 1.12, r); c.strokeStyle = "#ffffff66"; c.lineWidth = 2; [-0.55, 0, 0.55].forEach((k) => { c.beginPath(); c.ellipse(x, y, Math.abs(r * k) + 1, r, 0, 0, PI2); c.stroke(); }); o(c, "#ffd45a", x - r * 0.5, y - r - 3, r, 6, 2); o(c, "#ffd45a", x - r * 0.5, y + r - 3, r, 6, 2); net(c, "#ffb020", 3, [x, y + r + 3], [x, y + r + 16]); };
  const nhaPho = (tuong, vien, cua, mai) => (c) => {
    bong(c, 100); o(c, tuong, -78, -214, 156, 212, 3); o(c, "#0000000f", 40, -214, 38, 212);
    da(c, mai, [-96, -210], [-70, -262], [70, -262], [96, -210]); for (let x = -78; x < 90; x += 17) net(c, "#0002", 3, [x, -212], [x * 0.76, -260]);
    o(c, vien, -82, -122, 164, 9, 2); o(c, vien, -82, -214, 164, 8, 2);
    [-46, 16].forEach((x) => { o(c, "#5b3a1a", x - 4, -192, 38, 58, 3); o(c, cua, x, -188, 14, 50, 2); o(c, cua, x + 16, -188, 14, 50, 2); [0, 1, 2, 3].forEach((i) => net(c, "#0003", 2, [x + 2, -180 + i * 11], [x + 28, -180 + i * 11])); });
    o(c, "#4a2c12", -34, -100, 68, 98, 4); o(c, "#ffdf8a", -28, -94, 27, 90, 2); o(c, "#ffdf8a", 2, -94, 26, 90, 2);
    da(c, "#e8483a", [-84, -112], [84, -112], [96, -88], [-96, -88]); for (let x = -80; x < 80; x += 40) da(c, "#fff3d6", [x + 12, -112], [x + 28, -112], [x + 30, -88], [x + 10, -88]);
    denLong(c, -60, -62, 13, "#e53b2e"); denLong(c, 60, -62, 13, "#f59a1b");
    [[-62, "#ff6fa5"], [-46, "#ffd23c"], [52, "#ff6fa5"], [68, "#fff"]].forEach(([x, m]) => { tr(c, "#2f8f45", x, -12, 12, 11); tr(c, m, x - 3, -20, 6); tr(c, m, x + 6, -15, 5); });
  };
  const nhaCao = (mau, sang) => (c) => { o(c, mau, -62, -286, 124, 284, 4); for (let y = -272; y < -20; y += 24) for (let x = -50; x < 50; x += 22) o(c, (x * 7 + y * 3) % 5 ? sang : "#ffffff18", x, y, 13, 14, 2); };
  const VE = {
    pho1: nhaPho("#f7c948", "#fff4d0", "#2f8d6a", "#c4472d"), pho2: nhaPho("#f3a65a", "#fff0dc", "#2b6fa8", "#a83a28"), pho3: nhaPho("#8fd0c0", "#f4fffb", "#c2553a", "#b5452e"),
    cayBang(c) { bong(c, 60); da(c, "#7b4a22", [-15, 0], [-10, -130], [12, -130], [17, 0]); tan(c, "#2c7a35", "#45a845", "#83d463"); },
    ganhHoa(c) { bong(c, 80); net(c, "#8a5a2b", 6, [-74, -78], [0, -92], [74, -78]); [-74, 74].forEach((x) => { net(c, "#8a5a2b", 3, [x, -78], [x - 24, -30]); net(c, "#8a5a2b", 3, [x, -78], [x + 24, -30]); da(c, "#c98a45", [x - 34, -32], [x + 34, -32], [x + 24, 0], [x - 24, 0]); ["#ff5f93", "#ffd23c", "#fff", "#c56bff", "#ff8a3c"].forEach((m, i) => tr(c, m, x - 26 + i * 13, -38 - (i % 2) * 9, 10)); }); o(c, "#7a4bb5", -17, -78, 34, 50, 12); o(c, "#23233a", -15, -34, 13, 32, 4); o(c, "#23233a", 3, -34, 13, 32, 4); tr(c, "#f3c69a", 0, -92, 14); da(c, "#ecd9a0", [-34, -96], [0, -126], [34, -96]); },
    tre(c) { bong(c, 50); [[-34, -8], [-14, -3], [8, 4], [28, 9]].forEach(([x, n], i) => { net(c, i % 2 ? "#5fa83a" : "#78bd45", 10, [x, 0], [x + n * 1.5, -130], [x + n * 5, -252 + i * 9]); for (let y = -30; y > -240; y -= 34) net(c, "#3f7a26", 3, [x - 6 - n * y / 60, y], [x + 6 - n * y / 60, y]); }); for (let i = 0; i < 46; i++) { const x = Math.sin(i * 7.3) * 82, y = -150 - ((i * 37) % 130); tr(c, i % 3 ? "#4e9d38" : "#86cc52", x, y, 22, 5.5, Math.sin(i * 3.1)); } },
    rom(c) { bong(c, 78); c.fillStyle = "#e3b23f"; c.beginPath(); c.moveTo(-74, 0); c.bezierCurveTo(-86, -92, -34, -150, 0, -160); c.bezierCurveTo(34, -150, 86, -92, 74, 0); c.fill(); for (let i = 0; i < 26; i++) { const x = ((i * 29) % 128) - 64, y = -10 - ((i * 47) % 105); net(c, i % 2 ? "#c8922a" : "#f6d271", 4, [x * (1 + y / 260), y], [x * (1 + y / 260) - 5, y + 22]); } net(c, "#7b4a22", 8, [0, -150], [0, -186]); },
    trau(c) { bong(c, 90); o(c, "#4b5160", -56, -46, 17, 46, 6); o(c, "#4b5160", -30, -42, 16, 42, 6); o(c, "#4b5160", 24, -46, 17, 46, 6); o(c, "#4b5160", 46, -42, 15, 42, 6); tr(c, "#5d6475", 0, -68, 72, 38); tr(c, "#6b7386", -4, -80, 58, 20); net(c, "#4b5160", 6, [70, -76], [84, -44]); tr(c, "#5d6475", -76, -84, 27, 25); tr(c, "#848da1", -88, -74, 15, 12); c.strokeStyle = "#e6dcc4"; c.lineWidth = 9; c.beginPath(); c.arc(-76, -122, 31, 0.25, Math.PI - 0.25); c.stroke(); tr(c, "#fff", -80, -90, 6); tr(c, "#1b1f2a", -81, -89, 3.4); tr(c, "#1b1f2a", -94, -75, 2.4); // chú bé chăn trâu
      o(c, "#d9483b", -14, -138, 30, 42, 10); tr(c, "#f3c69a", 1, -150, 15); da(c, "#ecd9a0", [-32, -156], [1, -184], [34, -156]); },
    lua(c) { for (let i = 0; i < 34; i++) { const x = -100 + i * 6, h = 54 + ((i * 17) % 28), n = Math.sin(i) * 14; net(c, i % 2 ? "#6cae35" : "#96c93e", 4, [x, 0], [x + n * 0.5, -h * 0.6], [x + n, -h]); tr(c, "#f2c53d", x + n + 3, -h, 4, 10, 0.5); } },
    nhaSan(c) { bong(c, 110); [-74, -26, 26, 74].forEach((x) => o(c, "#6b4423", x - 6, -66, 12, 66, 2)); o(c, "#8a5a2e", -96, -74, 192, 14, 3); o(c, "#c08a4c", -82, -140, 164, 68, 2); for (let x = -70; x < 82; x += 16) net(c, "#0002", 2, [x, -138], [x, -76]); o(c, "#4a2c12", -16, -124, 32, 50, 2); o(c, "#ffdf8a", -62, -122, 28, 26, 2); o(c, "#ffdf8a", 34, -122, 28, 26, 2); da(c, "#9a7a48", [-116, -132], [-62, -228], [62, -228], [116, -132]); for (let i = 0; i < 4; i++) net(c, "#0002", 4, [-106 + i * 13, -150 - i * 21], [106 - i * 13, -150 - i * 21]); net(c, "#6b4423", 6, [-6, -70], [-34, 0]); net(c, "#6b4423", 6, [12, -70], [-14, 0]); for (let i = 1; i < 5; i++) net(c, "#8a5a2e", 5, [-6 - i * 5.6, -70 + i * 14], [12 - i * 5.2, -70 + i * 14]); },
    thong(c) { bong(c, 48); o(c, "#7b4a22", -9, -50, 18, 50, 3); [["#1f6b45", 72, -36, -120], ["#2a8354", 58, -92, -178], ["#38a068", 42, -148, -244]].forEach(([m, w, y1, y2]) => da(c, m, [-w, y1], [0, y2], [w, y1])); },
    hoa(c) { [[-50, 26], [0, 34], [48, 27]].forEach(([x, r]) => tr(c, "#2f8f45", x, -r * 0.7, r * 1.2, r)); for (let i = 0; i < 20; i++) tr(c, ["#ff5f93", "#ffd23c", "#fff", "#ff8a3c"][i % 4], ((i * 43) % 144) - 72, -8 - ((i * 23) % 42), 8); },
    dua(c) { bong(c, 46); c.strokeStyle = "#a87442"; c.lineWidth = 19; c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(-24, -120, 20, -206); c.stroke(); for (let i = 1; i < 9; i++) net(c, "#7d5229", 3, [-25 + i * i * 0.5, -i * 22], [-7 + i * i * 0.5, -i * 22 - 3]); [[-2.95, 1], [-2.5, 0], [-1.9, 1], [-1.2, 0], [-0.6, 1], [-0.1, 0], [0.45, 1], [2.75, 0]].forEach(([a, k]) => { c.save(); c.translate(20, -208); c.rotate(a); c.fillStyle = k ? "#2f9a4a" : "#57c25a"; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(50, -30, 104, 12); c.quadraticCurveTo(50, 2, 0, 9); c.fill(); c.restore(); }); [[10, -196], [30, -194], [21, -184]].forEach(([x, y]) => tr(c, "#8a5a2b", x, y, 11)); },
    dua2(c) { c.save(); c.scale(-1, 1); VE.dua(c); c.restore(); },
    oBien(c) { bong(c, 80); net(c, "#fff", 7, [0, 0], [0, -140]); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#fff" : "#ff5a4a"; c.beginPath(); c.moveTo(0, -186); c.arc(0, -108, 92, Math.PI + (i * Math.PI) / 6, Math.PI + ((i + 1) * Math.PI) / 6); c.fill(); } o(c, "#ffd23c", 28, -26, 72, 13, 6); o(c, "#ffb020", 84, -50, 13, 38, 6); },
    thung(c) { bong(c, 80); c.fillStyle = "#b9803f"; c.beginPath(); c.arc(0, -46, 78, 0.05, Math.PI - 0.05); c.fill(); for (let i = -3; i < 4; i++) net(c, "#8a5a2b", 3, [i * 21, -42], [i * 14, 18 + -Math.abs(i) * 9]); tr(c, "#7a4f24", 0, -44, 78, 21); tr(c, "#5e3b18", 0, -42, 66, 15); net(c, "#e2bf86", 8, [-34, -50], [66, -124]); },
    lauDai(c) { bong(c, 70); o(c, "#e9c274", -62, -58, 124, 58, 6); [-48, 0, 48].forEach((x, i) => { o(c, "#f3d48e", x - 18, -98 - (i === 1 ? 34 : 0), 36, 98, 4); da(c, "#e0b25c", [x - 23, -96 - (i === 1 ? 34 : 0)], [x, -132 - (i === 1 ? 34 : 0)], [x + 23, -96 - (i === 1 ? 34 : 0)]); }); da(c, "#ff5a4a", [0, -166], [0, -194], [30, -180]); net(c, "#7b4a22", 4, [0, -162], [0, -196]); tr(c, "#a87838", 0, -4, 16, 28); },
    denDuong(c) { const s = c.createRadialGradient(48, -236, 4, 48, -236, 58); s.addColorStop(0, "#fff3b0"); s.addColorStop(1, "#ffd45a00"); net(c, "#8fa3d6", 9, [0, 0], [0, -236], [46, -250]); tr(c, s, 48, -236, 58); o(c, "#fff6c8", 34, -252, 32, 12, 6); },
    denDuong2(c) { c.save(); c.scale(-1, 1); VE.denDuong(c); c.restore(); },
    cao1: nhaCao("#27347a", "#ffd766"), cao2: nhaCao("#3b2b78", "#7fe3ff"),
    denHoa(c) { net(c, "#c9a24a", 7, [-66, 0], [-66, -210], [66, -210], [66, 0]); denLong(c, -34, -150, 25, "#ff4f6d"); denLong(c, 32, -142, 29, "#ffb020"); denLong(c, 0, -84, 22, "#57d3a0"); },
    // chướng ngại vật
    rao(c) { bong(c, 110); [-78, 78].forEach((x) => o(c, "#5a6478", x - 6, -92, 12, 92, 3)); [-96, -56].forEach((y) => { c.save(); c.beginPath(); c.roundRect(-108, y, 216, 28, 5); c.clip(); o(c, "#fff", -108, y, 216, 28); for (let x = -120; x < 120; x += 50) da(c, "#f0452f", [x, y + 28], [x + 24, y + 28], [x + 44, y], [x + 20, y]); c.restore(); }); [-78, 78].forEach((x) => tr(c, "#ffb020", x, -108, 13)); },
    vit(c) { [[-72, 0, 1], [0, 8, 1.15], [70, 0, 0.95]].forEach(([x, y, k]) => { c.save(); c.translate(x, -y + 6); c.scale(k, k); tr(c, "#0002", 0, -4, 36, 7); net(c, "#f08a24", 5, [-8, -16], [-8, -2]); net(c, "#f08a24", 5, [8, -16], [8, -2]); tr(c, "#fff6d8", 0, -34, 34, 23); tr(c, "#f0dca0", 9, -36, 20, 12, 0.2); tr(c, "#fff6d8", -24, -68, 18); da(c, "#f7941d", [-38, -70], [-60, -63], [-38, -58]); tr(c, "#22283a", -29, -72, 3.6); c.restore(); }); },
    da(c) { bong(c, 90); da(c, "#7f8896", [-86, 0], [-74, -58], [-26, -98], [34, -92], [80, -46], [90, 0]); da(c, "#a5aebb", [-74, -58], [-26, -98], [34, -92], [4, -56]); da(c, "#6a7280", [34, -92], [80, -46], [90, 0], [28, 0], [4, -56]); tr(c, "#5fae4c", -40, -84, 26, 9, -0.6); },
    cua(c) { bong(c, 92); [-1, 1].forEach((k) => { [0, 1, 2].forEach((i) => net(c, "#c93a22", 8, [k * 44, -36], [k * (76 + i * 8), -46 + i * 16], [k * (84 + i * 7), -4])); net(c, "#e8513a", 12, [k * 46, -54], [k * 78, -92]); tr(c, "#e8513a", k * 84, -108, 25, 21, k * 0.6); da(c, "#0000", [0, 0]); da(c, "#ffd9a8", [k * 84, -108], [k * 78, -140], [k * 102, -132]); }); tr(c, "#f0624a", 0, -46, 62, 40); tr(c, "#ff8a70", -10, -60, 36, 16); [-18, 18].forEach((x) => { net(c, "#e8513a", 7, [x, -76], [x, -98]); tr(c, "#fff", x, -102, 12); tr(c, "#1b1f2a", x, -101, 6); }); c.strokeStyle = "#7d1f10"; c.lineWidth = 4; c.beginPath(); c.arc(0, -44, 17, 0.3, Math.PI - 0.3); c.stroke(); },
    coc(c) { [-74, 0, 74].forEach((x) => { tr(c, "#0003", x, -3, 34, 8); o(c, "#e85d1c", x - 31, -13, 62, 12, 4); da(c, "#ff7a2c", [x - 22, -12], [x - 6, -94], [x + 6, -94], [x + 22, -12]); da(c, "#fff", [x - 16, -42], [x - 12, -62], [x + 12, -62], [x + 16, -42]); tr(c, "#ffe27a", x, -98, 10); }); },
    // xe nhìn từ sau, người lái là cú (quay lưng) hoặc rô-bốt
    xeCu: xe("#0f74ea", "#0a4fb0", "#ffc83d", cu("#2f5b86", null)), xeBan: xe("#e0448a", "#a82c66", "#ffe27a", cu("#8a2f52", "#ff5f93")), xeMay: xe("#17a36b", "#0d7049", "#e8fff5", roBot)
  };
  function cu(mu, no) {
    return (c) => { // lưng cú: tai nhọn, mũ tốt nghiệp
      da(c, "#8a5a34", [-50, -150], [-58, -206], [-20, -182]); da(c, "#8a5a34", [50, -150], [58, -206], [20, -182]);
      tr(c, "#a9734a", 0, -148, 52, 45); tr(c, "#c79265", 0, -138, 36, 28); [-20, 0, 20].forEach((x, i) => [0, 1].forEach((j) => { c.strokeStyle = "#8a5a34"; c.lineWidth = 3; c.beginPath(); c.arc(x + j * 10 - 5, -146 + j * 15, 8, 0.2, Math.PI - 0.2); c.stroke(); }));
      o(c, mu, -36, -200, 72, 24, 8); da(c, mu, [-72, -204], [0, -228], [72, -204], [0, -182]); da(c, "#ffffff22", [-72, -204], [0, -228], [72, -204], [0, -210]);
      net(c, "#ffc83d", 4, [0, -205], [52, -198], [58, -168]); o(c, "#ffc83d", 53, -172, 11, 20, 4);
      if (no) { tr(c, no, -14, -110, 15, 10, 0.5); tr(c, no, 14, -110, 15, 10, -0.5); tr(c, "#fff", 0, -110, 6); }
    };
  }
  function roBot(c) { net(c, "#7c8aa5", 5, [0, -196], [0, -222]); tr(c, "#ff5a4a", 0, -226, 9); o(c, "#dfe7f5", -44, -198, 88, 74, 18); o(c, "#b7c4dc", -32, -184, 64, 46, 10); [0, 1, 2].forEach((i) => net(c, "#7c8aa5", 4, [-20, -174 + i * 12], [20, -174 + i * 12])); o(c, "#7c8aa5", -54, -174, 12, 28, 5); o(c, "#7c8aa5", 42, -174, 12, 28, 5); }
  function xe(mau, dam, vien, lai) {
    return (c) => {
      tr(c, "#0005", 0, -4, 118, 14);
      [-94, 94].forEach((x) => { o(c, "#1d2230", x - 21, -62, 42, 60, 12); [0, 1, 2, 3].forEach((i) => net(c, "#3b4258", 4, [x - 15, -52 + i * 13], [x + 15, -52 + i * 13])); });
      lai(c);
      da(c, dam, [-88, -20], [-78, -84], [-50, -112], [50, -112], [78, -84], [88, -20]); o(c, mau, -86, -78, 172, 58, 20); da(c, "#ffffff2e", [-76, -72], [76, -72], [66, -58], [-66, -58]);
      o(c, dam, -84, -122, 168, 14, 7); o(c, vien, -84, -122, 168, 5, 3); [-60, 60].forEach((x) => o(c, dam, x - 5, -114, 10, 34, 2));
      [-58, 58].forEach((x) => { tr(c, "#7d1410", x, -52, 17); tr(c, "#ff4d3d", x, -52, 13); tr(c, "#ffb3a6", x - 4, -56, 4); });
      da(c, vien, ...[...Array(10)].map((_, i) => { const r = i % 2 ? 9 : 21, a = -Math.PI / 2 + (i * Math.PI) / 5; return [Math.cos(a) * r, -50 + Math.sin(a) * r]; }));
      o(c, "#2a3146", -70, -26, 140, 16, 7); [-24, 24].forEach((x) => { tr(c, "#aab4c8", x, -16, 11); tr(c, "#2a3146", x, -16, 6); });
    };
  }

  const doi = (c, mau, y, cao, n, p) => { c.fillStyle = mau; c.beginPath(); c.moveTo(0, CT); for (let x = 0; x <= 1400; x += 10) c.lineTo(x, y - cao * (0.5 + 0.32 * Math.sin(x / n + p) + 0.18 * Math.sin(x / (n * 0.43) + p * 2))); c.lineTo(1400, CT); c.fill(); };
  const may = (c, x, y, k, mau = "#ffffffd9") => [[0, 0, 26], [28, -10, 32], [62, -2, 26], [30, 8, 40]].forEach(([a, b, r]) => tr(c, mau, x + a * k, y + b * k, r * k * 1.15, r * k * 0.72));
  const CANH = [
    { ten: "Phố cổ", icon: "🏮", troi: ["#59b8f5", "#ffe9c4"], dat: ["#d9c39a", "#cdb588"], le: ["#e8483a", "#fff"], duong: ["#59616f", "#535b69"], vach: "#fff", vat: ["pho1", "cayBang", "pho2", "ganhHoa", "pho3", "cayBang"], can: "rao",
      xa(c) { may(c, 160, 60, 1.1); may(c, 760, 44, 1.3); may(c, 1150, 80, 0.9); doi(c, "#a9d6c6", CT, 70, 170, 1); for (let i = 0; i < 26; i++) { const x = i * 55, h = 46 + ((i * 31) % 40); o(c, ["#f0b95a", "#e99a5e", "#f3cf7a", "#a8cfc0"][i % 4], x, CT - h, 52, h); da(c, "#b8502f", [x - 4, CT - h], [x + 9, CT - h - 20], [x + 43, CT - h - 20], [x + 56, CT - h]); o(c, "#5b7d8a", x + 10, CT - h + 12, 9, 14); o(c, "#5b7d8a", x + 32, CT - h + 12, 9, 14); }
        o(c, "#dfe3e0", 640, CT - 74, 110, 74); da(c, "#7a8f7c", [630, CT - 74], [656, CT - 98], [734, CT - 98], [760, CT - 74]); da(c, "#7a8f7c", [660, CT - 104], [678, CT - 126], [712, CT - 126], [730, CT - 104]); o(c, "#dfe3e0", 668, CT - 106, 54, 12); c.fillStyle = "#52605a"; c.beginPath(); c.arc(695, CT - 18, 18, Math.PI, 0); c.lineTo(713, CT); c.lineTo(677, CT); c.fill(); } },
    { ten: "Đồng lúa", icon: "🌾", troi: ["#3fa9f0", "#d9f4ff"], dat: ["#a8cf3f", "#95c235"], le: ["#c98a3c", "#f4dfa8"], duong: ["#b98a5c", "#b18254"], vach: "#f6e6c4", vat: ["lua", "tre", "trau", "lua", "rom", "lua"], can: "vit",
      xa(c) { tr(c, "#fff3b0", 1000, 66, 42); may(c, 220, 70, 1.2); may(c, 640, 50, 1); doi(c, "#8fc9d6", CT - 4, 96, 190, 0.4); doi(c, "#6fb59a", CT, 54, 120, 2); for (let i = 0; i < 34; i++) tr(c, i % 2 ? "#3f8f4a" : "#55a550", i * 43, CT - 4, 28, 20 + ((i * 7) % 12)); } },
    { ten: "Ruộng bậc thang", icon: "⛰️", troi: ["#6fb4ea", "#fdf0d8"], dat: ["#7dbb4a", "#6fae40"], le: ["#8a5a2e", "#e9d2a0"], duong: ["#6b6f78", "#646871"], vach: "#ffe9a8", vat: ["nhaSan", "thong", "hoa", "thong", "lua", "thong"], can: "da",
      xa(c) { doi(c, "#a9c4dd", CT - 10, 190, 210, 0.8); doi(c, "#7fa9b8", CT, 140, 160, 2.4); may(c, 300, 116, 1.5, "#ffffffc0"); may(c, 880, 96, 1.6, "#ffffffc0"); ["#5d9a4a", "#8fc24a", "#6aa83f", "#d8c648", "#7cb843", "#a9cf4d", "#5fa03e"].forEach((m, i) => { doi(c, m, CT + i * 1, 104 - i * 15, 230, 1.6 + i * 0.05); c.strokeStyle = "#ffffff55"; c.lineWidth = 2; c.stroke(); }); } },
    { ten: "Bờ biển", icon: "🌊", troi: ["#1fa2ee", "#c9f3ff"], dat: ["#f6dfa2", "#f0d592"], le: ["#19a7c9", "#fff"], duong: ["#5d6675", "#566070"], vach: "#fff", vat: ["dua", "oBien", "thung", "dua2", "lauDai", "dua"], can: "cua",
      xa(c) { tr(c, "#fff3b0", 300, 58, 40); may(c, 520, 64, 1.1); may(c, 1080, 50, 1.3); doi(c, "#7fc4d8", CT - 58, 70, 150, 3); o(c, "#1791cf", 0, CT - 62, 1400, 62); for (let i = 0; i < 60; i++) o(c, "#ffffff66", (i * 131) % 1400, CT - 56 + ((i * 17) % 50), 34, 3, 2); [[420, "#e8483a"], [700, "#ffd23c"], [980, "#2f8d6a"]].forEach(([x, m]) => { da(c, m, [x - 44, CT - 34], [x + 48, CT - 38], [x + 30, CT - 16], [x - 28, CT - 16]); net(c, "#6b4423", 4, [x, CT - 36], [x, CT - 92]); da(c, "#fff", [x + 4, CT - 90], [x + 40, CT - 44], [x + 4, CT - 42]); }); } },
    { ten: "Cầu Rồng về đêm", icon: "🐉", troi: ["#0b1440", "#4a3a92"], dat: ["#14306e", "#123066"], le: ["#ffc83d", "#e0448a"], duong: ["#3b4263", "#363d5c"], vach: "#ffe27a", vat: ["denDuong", "cao1", "denHoa", "denDuong2", "cao2", "denDuong"], can: "coc", dem: true,
      xa(c) { for (let i = 0; i < 90; i++) tr(c, "#ffffffcc", (i * 157) % 1400, (i * 61) % 170, i % 5 ? 1.4 : 2.6); tr(c, "#fff6cf", 1010, 58, 30); tr(c, "#1a1f57", 1022, 50, 27); for (let i = 0; i < 40; i++) { const h = 30 + ((i * 47) % 78); o(c, i % 2 ? "#1c2560" : "#28246b", i * 36, CT - h, 34, h); for (let y = CT - h + 7; y < CT - 8; y += 12) o(c, (i + y) % 3 ? "#ffd766" : "#7fe3ff", i * 36 + 7 + ((y * 3) % 14), y, 6, 6); }
        // rồng vàng uốn ba nhịp, đầu phun lửa
        c.strokeStyle = "#7a4a00"; c.lineWidth = 27; const than = () => { c.beginPath(); c.moveTo(330, CT); c.bezierCurveTo(380, CT - 120, 480, CT - 120, 540, CT - 22); c.bezierCurveTo(600, CT - 150, 720, CT - 150, 780, CT - 22); c.bezierCurveTo(820, CT - 110, 880, CT - 122, 930, CT - 96); c.stroke(); }; than(); c.strokeStyle = "#ffc22e"; c.lineWidth = 20; than(); c.setLineDash([9, 13]); c.strokeStyle = "#fff0a8"; c.lineWidth = 7; than(); c.setLineDash([]);
        tr(c, "#ffc22e", 946, CT - 100, 34, 23, 0.1); da(c, "#ffc22e", [962, CT - 112], [1000, CT - 102], [964, CT - 98]); da(c, "#e59a10", [962, CT - 94], [992, CT - 86], [954, CT - 80]); da(c, "#ffe27a", [936, CT - 118], [908, CT - 152], [924, CT - 112]); da(c, "#ffe27a", [950, CT - 120], [934, CT - 156], [962, CT - 116]); tr(c, "#fff", 954, CT - 108, 7); tr(c, "#a01c10", 956, CT - 108, 3.6); da(c, "#ff6a2a", [998, CT - 98], [1086, CT - 122], [1064, CT - 98], [1092, CT - 78]); da(c, "#ffe27a", [1000, CT - 98], [1056, CT - 108], [1044, CT - 97], [1058, CT - 88]); } }
  ];

  g.CANH_DUA = function (cv) {
    const it = matchMedia("(prefers-reduced-motion: reduce)").matches, c = cv.getContext("2d");
    const td = Math.min(2, devicePixelRatio || 1); cv.width = W * td; cv.height = H * td; c.scale(td, td);
    let so = 0, xaVe = null, pos = 0, di = null, can = null, lac = 0, buiSao = [], mo = 0, toc = 0, xeToi = "xeCu", ban = null, banZ = null, lanCu = 0, song = true, truoc = 0;
    function dat(s) { // đổi cảnh
      so = s; const k = document.createElement("canvas"); k.width = 1400; k.height = CT + 2; CANH[s].xa(k.getContext("2d")); xaVe = k; mo = 1; can = { z0: pos + 6, ten: CANH[s].can, bay: 0 };
    }
    const nhip = (z) => Math.sin(z / 34) * 150 + Math.sin(z / 15) * 50; // đường uốn
    const pj = (z, lan) => { const s = 1 / (1 + z * 0.3), b = (1 - s) * (1 - s); return { s, y: CT + (H - CT) * s, x: W / 2 + lan * W * 0.4 * s + (nhip(pos + z) - nhip(pos)) * b * 0.9 }; };
    function dan(ten, z, lan, to, len = 0, xoay = 0) {
      if (z < -0.75 || z > 44) return; const p = pj(z, lan), r = to * p.s; if (p.x + r < 0 || p.x - r > W) return;
      c.save(); c.globalAlpha *= Math.min(1, (44 - z) / 8); c.translate(p.x, p.y - len * p.s); if (xoay) c.rotate(xoay); c.drawImage(hinh(ten), -r / 2, -r * 0.987, r, r); c.restore();
    }
    function ve(t) {
      if (!song) return; if (!cv.isConnected) { if (truoc) { song = false; return; } } 
      const dt = Math.min(50, t - (truoc || t)); truoc = t;
      if (di) { di.t += dt; const k = Math.min(1, di.t / di.ms), e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); const cu = pos; pos = di.tu + di.xa * e; toc = dt ? ((pos - cu) / dt) * di.he : 0; if (k === 1) { const x = di.xong; di = null; toc = 0; x && x(); } }
      const C = CANH[so], g1 = c.createLinearGradient(0, 0, 0, CT); g1.addColorStop(0, C.troi[0]); g1.addColorStop(1, C.troi[1]);
      c.globalAlpha = 1; c.fillStyle = g1; c.fillRect(0, 0, W, CT + 1); c.drawImage(xaVe, -220 - Math.max(-200, Math.min(200, nhip(pos + 14) - nhip(pos))) * 0.35, 0);
      for (let y = CT; y < H; y += 2) { // mặt đất và đường, từng dải ngang
        const s = Math.max(0.012, (y + 1 - CT) / (H - CT)), z = (1 / s - 1) / 0.3, w = pos + z, x = W / 2 + (nhip(w) - nhip(pos)) * (1 - s) * (1 - s) * 0.9, r = W * 0.4 * s, l = Math.floor(w / 1.6) & 1, xa = z > 40;
        c.fillStyle = C.dat[xa ? 0 : l]; c.fillRect(0, y, W, 2); c.fillStyle = C.le[xa ? 1 : l]; c.fillRect(x - r * 1.1, y, r * 2.2, 2); c.fillStyle = C.duong[xa ? 0 : l]; c.fillRect(x - r, y, r * 2, 2);
        if (l && !xa) { c.fillStyle = C.vach; c.fillRect(x - r * 0.025, y, r * 0.05, 2); }
      }
      const vt = []; // xa vẽ trước, gần vẽ sau
      for (let i = Math.floor((pos + 44) / 2.6); i >= Math.floor(pos / 2.6) - 1; i--) { const z = i * 2.6 - pos, h = ((i * 7919) % 101 + 101) % 101; vt.push([z, () => dan(C.vat[((i * 5 + (h % 3)) % C.vat.length + C.vat.length) % C.vat.length], z, (i & 1 ? 1 : -1) * (1.62 + (h % 30) / 60), 400)]); }
      const lan = ban ? -0.42 : 0; lanCu += (lan - lanCu) * 0.08;
      if (can) { if (can.di) can.bay = Math.min(1, can.bay + dt / 700); vt.push([can.z0 - pos, () => { c.globalAlpha = 1 - can.bay * 0.6; dan(can.ten, can.z0 - pos, lan + can.bay * (lan ? -1.25 : 1.5), ban ? 400 : 600, Math.sin(can.bay * Math.PI) * 90, 0); c.globalAlpha = 1; }]); }
      const rung = it ? 0 : Math.sin(t / 46) * (toc ? 2.2 : 0.7);
      if (ban) { const mt = 0.55 + Math.max(-3, Math.min(16, ban.hon * 1.3)); banZ = banZ == null ? mt : banZ + (mt - banZ) * 0.04; vt.push([banZ, () => dan(ban.xe, banZ, 0.45, 285, rung, 0)]); }
      if (lac > 0) lac = Math.max(0, lac - dt / 600);
      vt.push([0.55, () => { dan(xeToi, 0.55, lanCu + (it ? 0 : Math.sin(lac * 24) * 0.05 * lac), 285, rung, it ? 0 : Math.sin(lac * 20) * 0.06 * lac); }]);
      vt.sort((a, b) => b[0] - a[0]).forEach((v) => v[1]());
      if (toc > 0.004 && !it) { c.strokeStyle = C.dem ? "#ffe27a66" : "#ffffff88"; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = (i / 12) * PI2 + 0.2, d = 260 + ((t * 0.9 + i * 77) % 260); c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * d * 1.4, 330 + Math.sin(a) * d); c.lineTo(W / 2 + Math.cos(a) * (d + 42) * 1.4, 330 + Math.sin(a) * (d + 42)); c.stroke(); } }
      buiSao = buiSao.filter((b) => (b.t += dt) < 1000); buiSao.forEach((b) => { const k = b.t / 1000; c.globalAlpha = 1 - k; tr(c, b.mau, b.x + b.vx * k, b.y + b.vy * k + (b.roi || 0) * k * k, b.r * (b.khoi ? 1 + k : 1)); }); c.globalAlpha = 1;
      if (mo > 0) { c.fillStyle = `rgba(255,255,255,${mo})`; c.fillRect(0, 0, W, H); mo = Math.max(0, mo - dt / 700); }
      requestAnimationFrame(ve);
    }
    dat(0); requestAnimationFrame(ve);
    return {
      dat, soCanh: () => so, dung() { song = false; },
      xe(toi, kia, hon) { if (toi !== xeToi) banZ = null; xeToi = toi; ban = kia ? { xe: kia, hon } : null; }, // hon = xe kia hơn bao nhiêu câu
      vuot(he) { // trả lời đúng: vật cản tránh ra, xe lao đi
        const v = lanCu * W * 0.35 + W / 2; if (!it) for (let i = 0; i < 26; i++) buiSao.push({ t: 0, x: v, y: 420, vx: Math.cos(i) * (120 + ((i * 53) % 190)), vy: -120 - ((i * 71) % 220), roi: 260, r: 5 + (i % 4) * 2, mau: ["#ffd23c", "#ff5f93", "#57d3a0", "#7fd3ff"][i % 4] });
        const cu = can; if (cu) cu.di = true; if (di) pos = di.tu + di.xa;
        const dich = pos + 34; setTimeout(() => { if (can === cu) can = { z0: dich + 6, ten: CANH[so].can, bay: 0 }; }, it ? 0 : 900);
        di = { tu: pos, xa: 34, t: 0, ms: it ? 60 : 2300, he };
      },
      vap() { lac = 1; if (!it) for (let i = 0; i < 10; i++) buiSao.push({ t: 0, x: W / 2 + lanCu * W * 0.35 + (i - 5) * 14, y: 520, vx: (i - 5) * 26, vy: -60 - i * 9, r: 13, khoi: 1, mau: "#ffffffaa" }); },
      lach() { const cu = can; if (cu) cu.di = true; if (di) pos = di.tu + di.xa; const dich = pos + 12; setTimeout(() => { if (can === cu) can = { z0: dich + 6, ten: CANH[so].can, bay: 0 }; }, it ? 0 : 750); di = { tu: pos, xa: 12, t: 0, ms: it ? 60 : 1500, he: 1 }; },
      kmh: () => toc
    };
  };
  g.CANH_DUA.CANH = CANH.map((x) => ({ ten: x.ten, icon: x.icon }));
})(window);
