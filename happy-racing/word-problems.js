// Structured word problems: explicit teacher-approved equivalent sentences and
// calculations, plus normalization of common Vietnamese school phrasing.
const wordNorm=s=>String(s??"").normalize("NFC").toLocaleLowerCase("vi").trim().replace(/[.,:;!?]+$/g,"").trim().replace(/\s+/g," ");
const NUMBER_WORDS={"một":"1","hai":"2","ba":"3","bốn":"4","tư":"4","năm":"5","sáu":"6","bảy":"7","tám":"8","chín":"9","mười":"10"};
const SENTENCE_FILLERS=new Set(["số","là","có","được","của","thì","ra","em","ta","mà","ấy","đó","này"]);
function sentenceKey(s){
 let text=wordNorm(s).replace(/^(bài giải|lời giải)\s*:\s*/,"")
 .replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim()
 // These refer back to the same objects without changing their number or meaning.
 .replace(/(^|\s)(?:như thế|như vậy|như trên|nêu trên|nói trên)(?=\s|$)/g,"$1")
 .replace(/tất cả|tổng cộng|tổng số|cả thảy|cộng lại|toàn bộ/g," tổng ")
 .replace(/còn lại|còn dư|còn có/g," còn ").replace(/nhận được|được nhận|được chia/g," nhận ")
 .replace(/sau khi mua|mua xong/g," sau mua ").replace(/bị héo/g," héo ")
 .replace(/xăng ti mét/g,"cm").replace(/ki lô gam|kilôgam/g,"kg").replace(/học sinh/g,"bạn").replace(/ngàn/g,"nghìn")
 .replace(/bông hoa|đóa hoa|đoá hoa/g,"hoa");
 // Only standalone number words, and never remove quantities or negations.
 return text.split(/\s+/).filter(w=>w&&!SENTENCE_FILLERS.has(w)&&w!=="chiếc"&&w!=="cái")
 .map(w=>Object.prototype.hasOwnProperty.call(NUMBER_WORDS,w)?NUMBER_WORDS[w]:w).map(w=>w==="cả"?"tổng":w).sort().join(" ");
}
function sentenceMatches(value,answers){let k=sentenceKey(value);return !!k&&answers.some(a=>k===sentenceKey(a));}
const calcKey=s=>wordNorm(s).replace(/\s+/g,"").replace(/[×✕⋅·xX*]/g,"*").replace(/[÷:]/g,"/").replace(/[−–—]/g,"-");
function unitKey(s){return wordNorm(s).replace(/^chiếc\s+/,"").replace(/^cái\s+/,"").replace(/ngàn/g,"nghìn").replace(/ki[- ]lô[- ]gam|kilôgam/g,"kg").replace(/xăng[- ]ti[- ]mét/g,"cm")}
function unitMatches(a,b){let x=unitKey(a),y=unitKey(b);return x===y||[["quả","quả cam","cam"],["hộp","hộp bút"],["bạn","học sinh","bạn học sinh","bạn xem văn nghệ"],["kg","kg gạo"],["ngày","ngày học"],["bánh","cái bánh","chiếc bánh"],["bông","bông hoa","hoa"],["cánh","cánh hoa"]].some(pair=>pair.includes(x)&&pair.includes(y));}
function equationMatches(value,answers,unit){
 let v=String(value??"").trim().replace(/[.!?;]+$/,"").trim();
 // First preserve complete expressions (including unit conversions).
 if(answers.some(a=>calcKey(a)===calcKey(v)))return true;
 let m=v.match(/\s*\(([^()]+)\)\s*$/);
 if(m){if(unit&&!unitMatches(m[1],unit))return false;v=v.slice(0,m.index);}
 else if(unit){let suffix=v.match(/^(.+?=\s*[-+]?\d+(?:[.,]\d+)?)(\s*)([\p{L}][\p{L}\p{M}\s-]*)$/u);if(suffix){if(!unitMatches(suffix[3],unit))return false;v=suffix[1];}}
 return answers.some(a=>calcKey(a)===calcKey(v));
}
function answerKey(s){return wordNorm(s).replace(/^đáp\s*số\s*:\s*/,"").replace(/(\d)[., ](?=\d{3}(?:\D|$))/g,"$1").replace(/(\d)(?=\p{L})/gu,"$1 ").replace(/(\d)\s*\(([^()]+)\)$/,"$1 $2");}
function answerMatches(value,q){return [q.answer,...(q.accepted||[])].some(a=>answerKey(a)===answerKey(value));}
// Extra context-aware sentence templates for the published lesson. These apply to
// previously saved copies of the same question as well as the current lesson.
function totalPhrases(groups,things){
 let out=[];
 for(let g of groups)for(let t of things){
  for(let modifier of ["","tất cả ","tổng cộng ","cả "]){
   out.push(
    g+" có "+modifier+"số "+t+" là",
    g+" có "+modifier+t+" là",
    "Số "+t+" "+modifier+"trong "+g+" là",
    "Số "+t+" có trong "+modifier+g+" là",
    "Số "+t+" "+modifier+"của "+g+" là",
    "Số "+t+" ở "+modifier+g+" là",
    modifier+g+" có số "+t+" là",
    "Tổng số "+t+" trong "+g+" là",
    "Số "+t+" có ở "+g+" là"
   );
  }
 }
 return out;
}
const EXTRA_WORD_SENTENCES=[
 {text:"Mỗi chậu hoa có 5 bông hoa. Hỏi 4 chậu như thế có tất cả bao nhiêu bông hoa?",answer:"20 bông hoa",anchor:[4,"chậu"],steps:[[
  ...totalPhrases(["4 chậu","4 chậu hoa"],["bông hoa","hoa"]),
  "Số bông hoa trong các chậu là","Số bông hoa ở các chậu là","Số bông hoa có trong các chậu là","Số hoa là"
 ]]},
 {text:"Trong vườn có 6 giỏ, mỗi giỏ có 5 quả cam. Hỏi 6 giỏ có tất cả bao nhiêu quả cam?",answer:"30 quả cam",anchor:[6,"giỏ"],steps:[[
  ...totalPhrases(["6 giỏ","6 giỏ cam"],["quả cam","cam"]),
  "Số quả cam trong vườn là","Số quả cam trong các giỏ là","Số quả cam có trong các giỏ là","Số cam là","Số quả cam có trong vườn là"
 ]]},
 {text:"Mỗi bông hoa có 5 cánh. Hỏi 9 bông hoa như thế có tất cả bao nhiêu cánh hoa?",answer:"45 cánh hoa",anchor:[9,"(?:bông hoa|bông|hoa|đóa hoa|đoá hoa)"],steps:[[
  ...totalPhrases(["9 bông hoa","9 bông","9 hoa"],["cánh hoa","cánh"]),
  "Số cánh hoa của các bông hoa là","Số cánh hoa của các bông là","Số cánh hoa là","Số cánh là","Tổng số cánh là"
 ]]},
 {text:"Một cửa hàng có 7 túi gạo, mỗi túi nặng 5 kg. Hỏi 7 túi gạo đó nặng tất cả bao nhiêu ki-lô-gam?",answer:"35 kg",anchor:[7,"túi"],steps:[[
  ...totalPhrases(["7 túi","7 túi gạo"],["kg gạo","kg"]),
  "7 túi gạo nặng số kg là","7 túi gạo nặng bao nhiêu kg","7 túi gạo có khối lượng là","Khối lượng gạo trong 7 túi là","Số kg gạo trong cả 7 túi là","Cả 7 túi gạo cân nặng là","Cân nặng của 7 túi gạo là","Tổng cân nặng của 7 túi gạo là","Cân nặng của số gạo là","Số ki-lô-gam gạo là"
 ]]},
 {text:"Trong 4 tuần, mỗi tuần Hùng đi học đủ 5 ngày. Hỏi trong 4 tuần đó Hùng đi học bao nhiêu ngày?",answer:"20 ngày",anchor:[4,"tuần"],steps:[[
  "Hùng đi học trong 4 tuần số ngày là","Số ngày Hùng đã đi học trong 4 tuần là","Số ngày Hùng đi học trong cả 4 tuần là","Số ngày đi học của Hùng trong 4 tuần là","Hùng đi học trong 4 tuần tất cả số ngày là","Tất cả số ngày Hùng đi học trong 4 tuần là","Hùng đi học số ngày là","Số ngày Hùng đi học là","Hùng đã đi học tất cả số ngày là","Số ngày đi học của Hùng trong cả 4 tuần là","Trong cả 4 tuần Hùng đi học số ngày là"
 ]]},
 {text:"Mẹ mua 8 hộp bánh, mỗi hộp có 5 cái bánh. Mẹ biếu bà 15 cái bánh. Hỏi mẹ còn lại bao nhiêu cái bánh?",answer:"25 cái bánh",anchor:[8,"hộp"],steps:[[
  ...totalPhrases(["8 hộp","8 hộp bánh"],["cái bánh","bánh"]),
  "Mẹ mua số bánh là","Số bánh mẹ đã mua là","Mẹ có tất cả số bánh lúc đầu là","Số bánh mẹ có lúc đầu là","Số bánh ở các hộp là","Số bánh trong các hộp là","Số bánh mẹ mua ban đầu là","Mẹ mua tất cả số bánh là","Tổng số bánh trong 8 hộp là","Mẹ mua 8 hộp có tất cả số bánh là"
 ],[
  "Số bánh của mẹ còn lại là","Mẹ còn lại tất cả số bánh là","Sau khi biếu bà mẹ còn số bánh là","Số bánh mẹ còn lại sau khi biếu bà là","Số bánh còn lại sau khi mẹ biếu bà là","Số cái bánh còn lại sau khi biếu bà 15 cái là","Mẹ còn lại số bánh sau khi biếu bà 15 cái bánh là"
 ]]},
 {text:"Có 6 chiếc ghế dài, mỗi ghế có 5 bạn ngồi xem văn nghệ. Sau đó có thêm 3 bạn đứng xem. Hỏi có tất cả bao nhiêu bạn xem văn nghệ?",answer:"33 bạn",anchor:[6,"ghế"],steps:[[
  ...totalPhrases(["6 ghế","6 ghế dài","6 chiếc ghế","6 chiếc ghế dài"],["bạn","bạn ngồi","bạn ngồi xem văn nghệ","bạn xem văn nghệ","học sinh"]),
  "Số bạn ngồi trên cả 6 ghế là","Số bạn có trên 6 ghế là","Số bạn có trên 6 ghế dài là","Cả 6 ghế có tất cả số bạn là","Tất cả 6 ghế có số bạn là","Số bạn trên 6 ghế là","Số bạn trên 6 ghế dài là","Số bạn ngồi ở 6 ghế là","Số bạn ngồi trên 6 chiếc ghế dài là","Số bạn ngồi trên các ghế là","Số bạn trên các ghế là","Số bạn ngồi xem văn nghệ ban đầu là","Số bạn xem văn nghệ lúc đầu là","Lúc đầu có số bạn xem văn nghệ là","Số bạn xem lúc đầu là","Ban đầu có số bạn là"
 ],[
  "Số bạn xem văn nghệ là","Số bạn xem văn nghệ sau khi có thêm 3 bạn là","Số bạn sau khi có thêm 3 bạn đứng xem là","Số bạn ngồi và đứng xem văn nghệ là","Số bạn ngồi và đứng xem là","Số bạn xem văn nghệ sau đó là","Số người xem văn nghệ là","Có tất cả số học sinh xem văn nghệ là","Tổng số bạn sau khi thêm 3 bạn là"
 ]]}
];
function extraWordRules(q){return EXTRA_WORD_SENTENCES.find(x=>wordNorm(x.text)===wordNorm(q.text)&&wordNorm(x.answer)===wordNorm(q.answer)&&x.steps.length===q.steps?.length)}
function groupAnchorMatches(value,rule,i){
 if(!rule||i!==0)return true;
 let text=wordNorm(value).replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").split(" ").map(w=>Object.prototype.hasOwnProperty.call(NUMBER_WORDS,w)?NUMBER_WORDS[w]:w).join(" ");
 let nums=text.match(/\b\d+\b/g)||[];
 if(!nums.length)return true; // A short solution may name the result instead of repeating a quantity.
 if(nums.some(n=>Number(n)!==rule.anchor[0]))return false;
 return new RegExp("(?:^|\\s)"+rule.anchor[0]+"\\s+(?:(?:chiếc|cái)\\s+)?"+rule.anchor[1]+"(?=\\s|$)","u").test(text);
}
function gradeWord(q,steps,answer){
 const rule=extraWordRules(q);
 return {steps:q.steps.map((s,i)=>({sentence:groupAnchorMatches(steps[i]?.sentence,rule,i)&&sentenceMatches(steps[i]?.sentence,[...s.sentences,...(rule?.steps[i]||[])]),equation:equationMatches(steps[i]?.equation,s.equations,s.unit)})),answer:answerMatches(answer,q)};
}
const step=(sentences,equations,unit)=>({sentences,equations,unit});
const word=(steps,answer,accepted=[])=>({type:"word",steps,answer,accepted});
const WORD_UPGRADES={
 "1:0":word([step(["4 giỏ có tất cả số quả cam là","Số quả cam trong 4 giỏ là","Cả 4 giỏ có số quả cam là","Số cam của 4 giỏ là","Có tất cả số quả cam là","Tổng số quả cam là"],["2 × 4 = 8","4 × 2 = 8","2 + 2 + 2 + 2 = 8"],"quả cam")],"8 quả cam",["8 quả"]),
 "2:0":word([step(["Nam có số nhãn vở là","Số nhãn vở của Nam là","Nam có tất cả số nhãn vở là"],["36 - 9 = 27"],"nhãn vở")],"27 nhãn vở"),
 "2:1":word([step(["Đổi 1 m ra xăng-ti-mét","Đổi đơn vị","1 m bằng bao nhiêu xăng-ti-mét"],["1 m = 100 cm","1m=100cm"],""),step(["Sợi dây còn lại dài là","Độ dài sợi dây còn lại là","Sợi dây còn lại có độ dài là","Sợi dây còn dài số xăng-ti-mét là","Sợi dây còn dài bao nhiêu xăng-ti-mét"],["100 - 30 = 70"],"cm")],"70 cm"),
 "2:3":word([step(["Có tất cả số bạn là","Tổng số học sinh là","Số bạn trong 4 nhóm là","Số học sinh trong 4 nhóm là"],["5 × 4 = 20","4 × 5 = 20","5 + 5 + 5 + 5 = 20"],"bạn")],"20 bạn",["20 học sinh"]),
 "3:0":word([step(["Lan còn lại số vỏ sò là","Số vỏ sò còn lại của Lan là","Số vỏ sò Lan còn sau khi tặng bạn là","Lan còn số vỏ sò là"],["24 - 7 = 17"],"vỏ sò")],"17 vỏ sò"),
 "3:1":word([step(["Mỗi nhóm được số chiếc phao là","Số phao mỗi nhóm nhận được là","Mỗi nhóm có số phao là","Mỗi nhóm được chia số phao là"],["15 : 3 = 5"],"chiếc phao")],"5 chiếc phao",["5 phao"]),
 "3:2":word([step(["Số tiền còn lại là","Số tiền em còn sau khi mua thuyền là","Em còn số nghìn đồng là","Em còn lại số tiền là","Sau khi mua thuyền em còn số tiền là"],["50 - 35 = 15"],"nghìn đồng")],"15 nghìn đồng",["15000 đồng","15 ngàn đồng"]),
 "3:3":word([step(["Sau 3 giờ nữa là","Thời gian sau 3 giờ nữa là","Lúc đó là","Sau 3 giờ nữa sẽ là mấy giờ"],["8 + 3 = 11","3 + 8 = 11"],"giờ")],"11 giờ"),
 "4:0":word([step(["Số bạn trên 4 xe là","4 xe chở tất cả số bạn là","Tổng số bạn trên 4 xe là"],["5 × 4 = 20","4 × 5 = 20","5 + 5 + 5 + 5 = 20"],"bạn"),step(["Có tất cả số bạn là","Tổng số bạn sau khi thêm là","Số bạn sau khi thêm 3 bạn là"],["20 + 3 = 23","3 + 20 = 23"],"bạn")],"23 bạn"),
 "4:1":word([step(["Số hộp bút đã phát là","Cả hai buổi phát số hộp bút là","Tổng số hộp đã phát là","Số hộp bút phát cả ngày là"],["18 + 12 = 30","12 + 18 = 30"],"hộp bút"),step(["Kho còn lại số hộp bút là","Số hộp bút còn lại trong kho là","Kho còn số hộp là"],["64 - 30 = 34"],"hộp bút")],"34 hộp bút",["34 hộp"]),
 "4:2":word([step(["Số cây 4 nhóm trồng là","Tổng số cây đã trồng là","4 nhóm trồng tất cả số cây là"],["5 × 4 = 20","4 × 5 = 20","5 + 5 + 5 + 5 = 20"],"cây"),step(["Số cây khỏe còn lại là","Số cây còn khỏe là","Số cây khỏe là","Còn lại số cây khỏe là","Số cây không bị héo là"],["20 - 3 = 17"],"cây")],"17 cây")
};
const LEGACY_WORDS=Object.fromEntries(Object.entries(WORD_UPGRADES).map(([key,v])=>{let [i,j]=key.split(":").map(Number),q=ORIGINAL.stages[i].questions[j];return [key,{text:q.text,answer:q.answer,upgrade:v}]}));
function upgradeBank(b){for(let [key,{text,answer,upgrade}] of Object.entries(LEGACY_WORDS)){let [i,j]=key.split(":").map(Number),q=b.stages?.[i]?.questions?.[j];if(q&&q.type!=="word"&&wordNorm(q.text)===wordNorm(text)&&wordNorm(q.answer)===wordNorm(answer)){Object.assign(q,JSON.parse(JSON.stringify(upgrade)));delete q.options;if(key==="2:3")q.text="Có 4 nhóm học sinh, mỗi nhóm 5 bạn. Có tất cả bao nhiêu bạn?";}}return b;}
upgradeBank(ORIGINAL);
