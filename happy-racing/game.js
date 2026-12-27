/* Happy Racing – independent local player lanes and question panels. */
const MODE_INFO={
 solo:{title:"Cá nhân",desc:"Một tay đua tự luyện {total} nhiệm vụ."},
 duel:{title:"Hai người thi (1 đối 1)",desc:"Hai tay đua cùng xuất phát, mỗi bạn có {total} nhiệm vụ và điểm riêng."},
 race:{title:"Nhiều người",desc:"2–4 tay đua cùng đua, mỗi bạn hoàn thành {total} nhiệm vụ độc lập."},
 team:{title:"Thi đồng đội",desc:"Mỗi đội cùng bàn bạc, trả lời {total} nhiệm vụ và có điểm riêng."},
 relay:{title:"Thi tiếp sức",desc:"Mỗi đội hoàn thành {total} nhiệm vụ. Sau mỗi chặng, trao lượt lái cho thành viên kế tiếp."},
 coop:{title:"Hợp tác",desc:"Chia {total} nhiệm vụ cho các bạn. Cùng hỗ trợ nhau hoàn thành và cộng điểm chung."},
 robot:{title:"Cùng Rô-bốt",desc:"Thi đua với Rô-bốt mô phỏng. Không cần chạy đua với đồng hồ."}
};
const DEFAULT_NAMES=["Mèo con","Thỏ trắng","Gấu trúc","Sóc nâu"],TEAM_NAMES=["Đội Cầu vồng","Đội Mặt trời","Đội Ngôi sao","Đội Mây xanh"];
const HISTORY_KEY="happyRacingResultsV3",PREF_KEY="happyRacingNamesV3";
const AUTO_NEXT_MS=800;
const roadWorld=new RoadWorld($("raceCanvas"));
let mode="solo",counts={race:2,team:2,relay:2,coop:3},names={},players=[],phase="home",sound=true,log=[],raceEnded=false,gameId="",resultHistory=[],sprites=[];
try{const v=JSON.parse(localStorage.getItem(PREF_KEY)||"{}");if(v&&typeof v==="object")names=v;const h=JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]");if(Array.isArray(h))resultHistory=h;}catch{}
function playerCount(m=mode){return m==="solo"||m==="robot"?1:m==="duel"?2:(counts[m]||3)}
function getNames(m=mode){let d=isTeamMode(m)?TEAM_NAMES:DEFAULT_NAMES;return Array.from({length:playerCount(m)},(_,i)=>typeof names[m]?.[i]==="string"?names[m][i].slice(0,80):d[i])}
function persistNames(){try{localStorage.setItem(PREF_KEY,JSON.stringify(names))}catch{}}
function show(id){if(id!=="play")roadWorld.halt();["home","play","finish"].forEach(n=>$(n).hidden=n!==id);$("homeBtn").hidden=id==="home";phase=id;window.scrollTo({top:0,behavior:"instant"})}
function drawHome(){
 renderLessonChooser();$("lessonTitle").textContent=bank.title;$("setupSummary").textContent=totalQuestions()+" nhiệm vụ · 5 chặng · Không giới hạn thời gian";let route=$("route");route.replaceChildren();bank.stages.forEach((s,i)=>{let card=el("div","route-card"),img=el("img"),num=el("span","num","CHẶNG "+(i+1)),div=el("div");img.src=media("assets/"+s.image+".webp");img.alt="Tranh xe đua ở "+s.name;div.append(el("b","",s.name),el("small","",s.questions.length+" câu · "+s.level+" · "+s.speed+" km/h"));card.append(img,num,div);route.append(card)});drawSetup()
}
function drawSetup(){
 document.querySelectorAll("[data-mode]").forEach(b=>{let yes=b.dataset.mode===mode;b.classList.toggle("selected",yes);b.setAttribute("aria-pressed",String(yes))});
 const variable=["race","team","relay","coop"].includes(mode);$("countControl").hidden=!variable;$("relaySettings").hidden=!isTeamMode(mode);$("robotSettings").hidden=mode!=="robot";
 if(variable){let sel=$("countSelect");sel.replaceChildren();$("countLabel").textContent=isTeamMode(mode)?"Số đội":"Số người";for(let n of [2,3,4]){let opt=el("option","",n+(isTeamMode(mode)?" đội":" người"));opt.value=n;sel.append(opt)}sel.value=String(counts[mode])}
 renderRosterClass();$("nicknameLabel").textContent=isTeamMode(mode)?"Tên đội và thành viên":"Tên hoặc biệt danh người chơi";let wrap=$("teamNames");wrap.replaceChildren();let current=getNames();current.forEach((n,i)=>{let label=el("label","name-field"),badge=el("span","name-dot");badge.style.background=CAR_COLORS[i];badge.textContent=i+1;let inp=el("input");inp.value=n;inp.maxLength=80;inp.placeholder=(isTeamMode(mode)?"Đội ":"Tay đua ")+(i+1);inp.setAttribute("aria-label",(isTeamMode(mode)?"Tên đội ":"Tên hoặc biệt danh người chơi ")+(i+1));inp.oninput=()=>{if(!Array.isArray(names[mode]))names[mode]=getNames(mode);names[mode][i]=inp.value;persistNames();clearRosterPick(mode,"p:"+i)};label.append(badge,inp);let slot=el("div","roster-player");slot.append(label);if(isTeamMode(mode))renderTeamMembers(slot,i);else attachRosterSelect(slot,"p:"+i,"Chọn học sinh "+(i+1),student=>{inp.value=student;if(!Array.isArray(names[mode]))names[mode]=getNames(mode);names[mode][i]=student;persistNames()});wrap.append(slot)});
 if(mode==="robot"){let item=el("div","name-field robot-name"),badge=el("span","name-dot","🤖");badge.style.background=CAR_COLORS[1];item.append(badge,el("span","","Rô-bốt Happy"));wrap.append(item)}
 $("modeDesc").textContent=MODE_INFO[mode].desc.replace("{total}",String(totalQuestions()));
}
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;drawSetup()});$("countSelect").onchange=()=>{counts[mode]=Number($("countSelect").value);drawSetup()};$("relaySize").onchange=drawSetup;
$("chooseModeBtn").onclick=()=>$("setup").scrollIntoView({behavior:"smooth",block:"start"});
function playFX(name){if(!sound)return;let a=$("sfx");a.src=media("assets/"+name+".mp3");a.volume=.43;a.play().catch(()=>{})}
function musicPlay(){if(sound){$("music").volume=.24;$("music").play().catch(()=>{})}}
$("audioBtn").onclick=()=>{sound=!sound;$("audioBtn").innerHTML=sound?"🔊 <span>Âm thanh</span>":"🔇 <span>Đã tắt</span>";if(sound&&phase==="play")musicPlay();else{$("music").pause();$("sfx").pause()}};
$("bigBtn").onclick=()=>{document.documentElement.classList.toggle("big");$("bigBtn").textContent=document.documentElement.classList.contains("big")?"A−":"A+"};
$("fullBtn").onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});else alert("Thiết bị chưa hỗ trợ nút toàn màn hình. Cô có thể xoay ngang màn hình.")};
$("rulesBtn").onclick=()=>$("rulesDialog").showModal();document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).close());
/* Use the original 3D mesh from Raceway; render a side-view model once for each lane. */
function carSprite(i){
 if(sprites[i])return sprites[i];const c=document.createElement("canvas");c.width=256;c.height=148;let ctx=c.getContext("2d"),r=Object.create(Raceway.prototype);Object.assign(r,{W:256,H:148,scroll:0,polys:[],tags:[],labels:[]});
 r.project=([x,y,z])=>[128+z*55-x*28,111-y*57+x*17-z*5];
 r.poly=function(points,fill){const ps=points.map(p=>this.project(p)),depth=points.reduce((sum,p)=>sum-p[0]+p[2]*.055-p[1]*.15,0)/points.length;this.polys.push({ps,fill,depth})};
 r.car(0,0,i,false);r.polys.sort((a,b)=>b.depth-a.depth).forEach(p=>{ctx.beginPath();p.ps.forEach((pt,j)=>j?ctx.lineTo(...pt):ctx.moveTo(...pt));ctx.closePath();ctx.fillStyle=p.fill;ctx.fill()});
 sprites[i]=c.toDataURL("image/png");return sprites[i]
}
const obstacleSprites={};
function obstacleSprite(stage,variant){
 const key=stage+":"+variant;if(obstacleSprites[key])return obstacleSprites[key];const c=document.createElement("canvas");c.width=126;c.height=105;let ctx=c.getContext("2d"),r=Object.create(Raceway.prototype);Object.assign(r,{stage,variant,W:126,H:105,scroll:0,polys:[],tags:[],labels:[]});
 r.project=([x,y,z])=>[63+z*27-x*22,89-y*28+x*7-z*3];r.poly=function(points,fill){const ps=points.map(p=>this.project(p)),depth=points.reduce((sum,p)=>sum-p[0]+p[2]*.05-p[1]*.15,0)/points.length;this.polys.push({ps,fill,depth})};
 r.obstacle(0,0);r.polys.sort((a,b)=>b.depth-a.depth).forEach(p=>{ctx.beginPath();p.ps.forEach((pt,j)=>j?ctx.lineTo(...pt):ctx.moveTo(...pt));ctx.closePath();ctx.fillStyle=p.fill;ctx.fill()});return obstacleSprites[key]=c.toDataURL("image/png")
}
function makeQueue(b,m,i,n){
 let out=[];if(m==="coop"){let globalIndex=0;b.stages.forEach((s,si)=>s.questions.forEach((q,qi)=>{if(globalIndex++%n===i)out.push({stage:si,index:qi,q})}));return out}
 b.stages.forEach((s,si)=>{const off=m==="solo"?0:(i+si)%s.questions.length;for(let j=0;j<s.questions.length;j++){let qi=(j+off)%s.questions.length;out.push({stage:si,index:qi,q:s.questions[qi]})}});return out
}
function optionOrder(q,i,index){
 if(q.type!=="mc")return [];let options=[...q.options],shift=(i+index)%options.length;return options.slice(shift).concat(options.slice(0,shift))
}
function start(){
 const n=playerCount();if(!validateRosterSetup())return;names[mode]=getNames().map((s,i)=>s.trim()||(isTeamMode(mode)?TEAM_NAMES[i]:DEFAULT_NAMES[i]));persistNames();
 players=names[mode].map((name,i)=>({id:i,name,members:isTeamMode(mode)?teamMembersFor(i):[],points:0,done:0,hints:0,wrong:0,pos:0,used:false,cleared:false,turnWrong:0,finished:false,driving:true,deferred:new Map(),reviewing:false,reviewPrompt:false,reviewQueue:[],lastWork:"",queue:makeQueue(bank,mode,i,n)}));
 if(mode==="robot")players.push({id:1,name:"Rô-bốt Happy",robot:true,points:0,done:0,hints:0,wrong:0,pos:0,finished:false,queue:makeQueue(bank,mode,1,2)});
 log=[];raceEnded=false;gameId=String(Date.now())+"-"+Math.random().toString(36).slice(2,7);show("play");musicPlay();$("roundLabel").textContent=MODE_INFO[mode].title.toUpperCase()+" · "+bank.title;$("scoreLabel").textContent=mode==="coop"?"ĐIỂM CHUNG":"TỔNG ĐIỂM";$("playerHeading").textContent=mode==="solo"?"Nhiệm vụ của em":mode==="coop"?"Cùng chinh phục đường đua":"Nhiệm vụ của các tay đua";$("keyboardHint").textContent=players.length===2&&!players[1].robot?"Xe 1: A S D F | Xe 2: J K L ; · Tự chuyển câu":(mode==="solo"||mode==="robot")?"A S D F · Đúng sẽ tự chuyển câu":"Chọn đáp án · Đúng sẽ tự chuyển câu";
 $("raceLayout").dataset.layout=(mode==="solo"||mode==="robot")?"focus":"parallel";
 $("raceLayout").dataset.mode=mode;roadWorld.reset(players);buildTrack();$("playerGrid").replaceChildren();$("playerGrid").style.setProperty("--players",players.length);players.forEach(p=>{$("playerGrid").append(makePanel(p))});
 players.forEach(p=>{if(p.robot){let item=p.queue[0],v=obstacleInfo(item,p).variant;roadWorld.begin(p,"approach",1100,item,v);let current=gameId;setTimeout(()=>{if(phase==="play"&&gameId===current&&players.includes(p)&&p.pos===0)roadWorld.hold(p,item,v)},1100)}else approachPlayer(p,true)});updateHud()
}
$("startBtn").onclick=start;
function buildTrack(){
 let m=$("milestones");m.replaceChildren();bank.stages.forEach((s,i)=>{let x=el("div","milestone");x.append(el("b","",["🏙","🌾","⛰","🌊","🏁"][i]),el("span","",s.name));m.append(x)});
 let lanes=$("raceLanes");lanes.replaceChildren();
 players.forEach(p=>{let row=el("div","compact-lane");row.style.setProperty("--team",CAR_COLORS[p.id]);let label=el("button","lane-choice"),dot=el("span","lane-dot",p.robot?"🤖":String(p.id+1)),name=el("b","",p.name),num=el("small","");label.type="button";label.setAttribute("aria-label","Theo dõi xe "+p.name);label.onclick=()=>{roadWorld.follow(p);updateHud()};label.append(dot,name,num);let road=el("div","compact-road"),fill=el("div","compact-fill");road.append(fill);row.append(label,road);lanes.append(row);p.lane={row,num,fill,label}});
}
function obstacleInfo(item,p){let s=bank.stages[item.stage],variant=item.index%s.obstacles.length;if(item.stage===4)variant=item===p.queue[p.queue.length-1]?3:item.index%3;return {variant,label:s.obstacles[variant]}}
function stageOf(p){return p.queue[Math.min(p.pos,p.queue.length-1)]?.stage??4}
function updateHud(){
 if(phase!=="play")return;let total=players.reduce((a,p)=>a+p.queue.length,0),done=players.reduce((a,p)=>a+p.done,0),score=players.reduce((a,p)=>a+p.points,0);
 $("progress").textContent=done+"/"+total;$("score").textContent=score;
 $("stageName").textContent=mode==="coop"?"Mục tiêu chung: "+done+"/"+total+" nhiệm vụ":"Đường đua tri thức";
 $("trackStatus").textContent=players.filter(p=>p.finished).length+"/"+players.length+" tay đua đã hoàn thành";
 let focus=roadWorld.focus();if(focus){let stage=stageOf(focus);Array.from($("milestones").children).forEach((e,i)=>{e.classList.toggle("current",i===stage);e.classList.toggle("done",i<stage)})}
 players.forEach(p=>{let pct=p.queue.length?p.done/p.queue.length*100:100,lane=p.lane;lane.num.textContent=p.done+"/"+p.queue.length+" · "+p.points+" điểm";lane.fill.style.width=pct+"%";lane.label.setAttribute("aria-pressed",String(p===focus));lane.row.classList.toggle("focused",p===focus);if(p.panel){p.panel.querySelector(".player-score").textContent="★ "+p.points+" điểm";p.panel.querySelector(".player-count").textContent=p.done+"/"+p.queue.length+" hoàn thành";p.panel.querySelector(".player-bar > i").style.width=pct+"%"}});
 roadWorld.request();
}
function approachPlayer(p,first=false){
 if(phase!=="play"||p.finished||p.robot||p.reviewPrompt)return;
 let item=p.queue[p.pos],info=obstacleInfo(item,p),duration=roadWorld.reduced?140:first?1350:Math.max(620,1050-item.stage*90);
 p.driving=true;p.item=item;
 roadWorld.begin(p,"approach",duration,item,info.variant);renderPanel(p);updateHud();
 let current=gameId,pos=p.pos;setTimeout(()=>{if(phase!=="play"||gameId!==current||!players.includes(p)||p.finished||p.pos!==pos||!p.driving)return;p.driving=false;roadWorld.hold(p,item,info.variant);renderPanel(p);updateHud()},duration)
}
function makePanel(p){let card=el("article","player-card");card.style.setProperty("--team",CAR_COLORS[p.id]);card.style.setProperty("--team-dark",CAR_DARK[p.id]);p.panel=card;renderPanel(p);return card}
function renderPanel(p){
 let card=p.panel;card.replaceChildren();p.choiceButtons=[];let head=el("div","player-header"),identity=el("div","player-identity"),icon=el("span","player-icon",p.robot?"🤖":String(p.id+1));identity.append(icon,el("strong","",p.name));head.append(identity,el("span","player-score","★ "+p.points+" điểm"));card.append(head);
 let progress=el("div","player-progress"),bar=el("div","player-bar"),barFill=el("i");bar.append(barFill);progress.append(bar,el("span","player-count",p.done+"/"+p.queue.length+" hoàn thành"));card.append(progress);
 if(p.robot){let b=el("div","robot-body");b.append(el("div","robot-mascot","🤖"),el("h2","",p.finished?"Rô-bốt đã về đích!":"Rô-bốt Happy"),el("p","",p.robotMessage||"Rô-bốt sẽ tiến sau mỗi nhiệm vụ em hoàn thành. Không có đồng hồ đếm ngược."));card.append(b);return}
 if(p.finished){let b=el("div","player-done"),complete=p.done===p.queue.length;b.append(el("div","",complete?"🏆":"🌟"),el("h2","",complete?"Đã về đích!":"Đã nộp bài!"),el("p","",complete?"Tuyệt vời, "+p.name+" đã hoàn thành đường đua.":"Em đã rất cố gắng! Còn "+(p.queue.length-p.done)+" câu cần luyện thêm."));card.append(b);return}
 if(p.reviewPrompt){let b=el("div","review-prompt");b.append(el("h2","","🌟 Cố lên, tay đua!"),el("p","","Em còn "+p.deferred.size+" câu chưa đúng. Hãy thử lại để giúp xe vượt qua những chướng ngại vật còn lại nhé!"));let list=el("ul","pending-questions");for(let pos of p.deferred.keys()){let item=p.queue[pos];list.append(el("li","","Câu "+(pos+1)+" · "+item.q.text))}b.append(list);let retry=el("button","primary","Làm lại câu chưa đúng"),submit=el("button","secondary","Nộp bài");retry.onclick=()=>startReview(p);submit.onclick=()=>submitPending(p);b.append(retry,submit,el("small","","Nếu chưa sẵn sàng, em vẫn có thể nộp bài. Hãy luyện thêm vào lần sau nhé!"));card.append(b);return}
 const item=p.queue[p.pos],q=item.q,s=bank.stages[item.stage];p.item=item;let context=el("div","player-context"),tag=el("span","",(p.reviewing?"LÀM LẠI · ":"")+"CHẶNG "+(item.stage+1)+" · "+questionLevel(s,q)),speed=el("span","",s.speed+" km/h");context.append(tag,speed);card.append(context);
 if(mode==="relay"){card.append(el("div","relay-turn","Đến lượt: "+relayMemberFor(p,item.stage)))}else if(mode==="team"&&p.members?.length){card.append(el("div","relay-turn","Cùng trả lời: "+p.members.join(", ")))}
 if(p.driving){let waiting=el("div","arrival-panel");waiting.append(el("div","arrival-wheel","🏎️"),el("h2","","Xe đang tiến đến thử thách…"),el("p","","Câu hỏi sẽ xuất hiện khi xe dừng trước chướng ngại vật."));let loading=el("div","arrival-loading");loading.append(el("i"));waiting.append(loading);card.append(waiting);return}
 let obs=el("div","player-obstacle","🚧 "+obstacleInfo(item,p).label);card.append(obs);
 let form=el("div","player-body"),question=el("h2","player-question",q.text);form.append(question);
 let actionArea=el("div","answer-area");form.append(actionArea);p.controls=[];p.choiceButtons=[];
 if(q.type==="mc"){let options=el("div","parallel-options");optionOrder(q,p.id,p.pos).forEach((v,i)=>{let btn=el("button","parallel-option");btn.type="button";btn.append(el("small","option-key",String.fromCharCode(65+i)),el("span","",v));btn.onclick=()=>submitPlayer(p,v,btn);p.controls.push(btn);p.choiceButtons.push(btn);options.append(btn)});actionArea.append(options)}
 else if(q.type==="write"){let f=el("form","answer-form"),l=el("label","","Đáp án của em"),input=el("input");input.placeholder="Nhập đáp án";input.required=true;input.autocomplete="off";input.setAttribute("aria-label",p.name+" – Đáp án");l.append(input);let b=el("button","primary","Nộp đáp án");b.type="submit";f.append(l,b);f.onsubmit=e=>{e.preventDefault();submitPlayer(p,input.value,null)};p.controls.push(input,b);actionArea.append(f)}
 else if(q.type==="word"){let f=el("form","answer-form word-answer-form"),inputs=[];q.steps.forEach((s,i)=>{let box=el("fieldset","wordStep");box.append(el("legend","",q.steps.length>1?"Bước "+(i+1):"Bài giải"));let pair={};for(const [key,label,ph] of [["sentence","Lời giải","Viết câu lời giải"],["equation","Phép tính","Viết phép tính và kết quả"]]){let l=el("label","",label),inp=el("input");inp.placeholder=ph;inp.required=true;inp.autocomplete="off";inp.setAttribute("aria-label",p.name+" – "+label+" "+(i+1));l.append(inp);box.append(l);pair[key]=inp;p.controls.push(inp)}inputs.push(pair);f.append(box)});let l=el("label","","Đáp số (kèm đơn vị)"),ans=el("input");ans.placeholder="Viết đáp số của em";ans.required=true;ans.autocomplete="off";ans.setAttribute("aria-label",p.name+" – Đáp số");l.append(ans);let b=el("button","primary","Nộp bài giải");b.type="submit";f.append(l,b);p.controls.push(ans,b);f.onsubmit=e=>{e.preventDefault();let work=inputs.map(x=>({sentence:x.sentence.value,equation:x.equation.value})),r=gradeWord(q,work,ans.value),errors=[];function mark(inp,ok){inp.classList.toggle("wordCorrect",ok);inp.classList.toggle("wordWrong",!ok);inp.setAttribute("aria-invalid",String(!ok))}r.steps.forEach((s,i)=>{mark(inputs[i].sentence,s.sentence);mark(inputs[i].equation,s.equation);if(!s.sentence)errors.push("Lời giải"+(work.length>1?" bước "+(i+1):""));if(!s.equation)errors.push("Phép tính"+(work.length>1?" bước "+(i+1):""))});mark(ans,r.answer);if(!r.answer)errors.push("Đáp số");submitPlayer(p,ans.value,null,{correct:!errors.length,message:errors.join(", ")+" chưa khớp. Em kiểm tra lại nhé! Các ô xanh đã đúng.",work:work.map((s,i)=>(work.length>1?"Bước "+(i+1)+": ":"")+s.sentence+"\n"+s.equation).join("\n")+"\nĐáp số: "+ans.value})};actionArea.append(f)}
 let hintBtn=el("button","hintBtn","💡 Gợi ý"),hintText=el("div","hintText");hintText.hidden=true;hintBtn.append(el("span","","Không tính điểm"));hintBtn.onclick=()=>hintPlayer(p);
 let feedback=el("div","feedback");feedback.hidden=true;feedback.setAttribute("role","status");let defer=el("button","secondary player-defer","Để câu này làm sau");defer.type="button";defer.hidden=true;defer.onclick=()=>deferPlayer(p);
 if(p.used){hintBtn.disabled=true;hintBtn.textContent="💡 Đã dùng gợi ý · 0 điểm";hintText.textContent=q.hint;hintText.hidden=false}
 if(p.reviewing){let back=el("button","plain review-back","Về danh sách câu cần làm lại");back.type="button";back.onclick=()=>returnReviewPrompt(p);p.controls.push(back);form.append(back)}
 form.append(hintBtn,hintText,feedback,defer);p.hintBtn=hintBtn;p.hintText=hintText;p.feedback=feedback;p.deferBtn=defer;card.append(form)
}
function hintPlayer(p){if(p.driving||p.cleared||p.used||p.finished)return;roadWorld.follow(p);p.used=true;p.hints++;p.hintBtn.disabled=true;p.hintBtn.textContent="💡 Đã dùng gợi ý · 0 điểm";p.hintText.textContent=p.item.q.hint;p.hintText.hidden=false;updateHud()}
function submitPlayer(p,value,button,wordResult){
 if(phase!=="play"||p.driving||p.cleared||p.finished||p.reviewPrompt||!String(value).trim())return;roadWorld.follow(p);let q=p.item.q,correct=wordResult?wordResult.correct:[q.answer,...(q.type==="write"?q.accepted||[]:[])].some(a=>normalize(a)===normalize(value));p.feedback.hidden=false;
 if(!correct){p.turnWrong++;p.wrong++;p.lastWork=wordResult?.work||String(value);p.feedback.className="feedback bad";p.feedback.textContent=(wordResult?wordResult.message:"Chưa đúng. Em thử lại nhé!")+" Xe đang dừng trước chướng ngại vật. Em có thể thử lại hoặc làm sau.";p.deferBtn.hidden=false;if(button)button.classList.add("wrong");playFX("retry");return}
 p.cleared=true;let earned=p.used?0:1;p.points+=earned;p.done++;if(p.reviewing)p.deferred.delete(p.pos);
 if(button)button.classList.add("right");p.controls.forEach(x=>x.disabled=true);p.hintBtn.disabled=true;p.deferBtn.hidden=true;p.feedback.className="feedback";p.feedback.textContent=(earned?"Chính xác! +1 điểm. ":"Đúng rồi! Đã dùng gợi ý nên câu này nhận 0 điểm. ")+q.explanation;
 log.push({team:p.name,member:mode==="relay"?relayMemberFor(p,p.item.stage):"",stage:p.item.stage+1,text:q.text,answer:q.answer,earned,hint:p.used,wrong:p.turnWrong,explanation:q.explanation,studentWork:wordResult?.work});playFX("correct");
 let passMs=roadWorld.reduced?140:AUTO_NEXT_MS;roadWorld.begin(p,"pass",passMs,p.item,obstacleInfo(p.item,p).variant);
 if(mode==="robot"&&!p.reviewing)robotStep();updateHud();
 const currentGame=gameId,currentPos=p.pos;
 setTimeout(()=>{if(phase==="play"&&gameId===currentGame&&players.includes(p)&&p.pos===currentPos&&p.cleared){roadWorld.hold(p);advance(p)}},passMs)
}
function robotStep(){
 let r=players.find(p=>p.robot);if(!r||r.finished)return;let level=$("robotLevel").value,prob={easy:.55,normal:.74,hard:.9}[level]??.74,earned=Math.random()<prob?1:0;r.done++;r.pos++;r.points+=earned;if(!earned)r.hints++;r.robotMessage=earned?"Rô-bốt vừa vượt chướng ngại vật · +1 điểm":"Rô-bốt đã cần gợi ý · 0 điểm";if(r.done===r.queue.length){r.finished=true;r.robotMessage="Rô-bốt hoàn thành "+r.done+" nhiệm vụ."}let prev=r.queue[Math.max(0,r.pos-1)],duration=roadWorld.reduced?140:800;roadWorld.begin(r,"pass",duration,prev,obstacleInfo(prev,r).variant);let current=gameId,pos=r.pos;setTimeout(()=>{if(phase==="play"&&gameId===current&&players.includes(r)&&r.pos===pos){let item=r.queue[pos];roadWorld.hold(r,item,item?obstacleInfo(item,r).variant:0)}},duration);renderPanel(r)
}
function resetTurn(p){p.driving=false;p.cleared=false;p.used=false;p.turnWrong=0;p.lastWork=""}
function refreshPlayer(p){if(p.finished||p.reviewPrompt){p.driving=false;roadWorld.hold(p);renderPanel(p);updateHud();if(players.every(x=>x.finished))finish()}else approachPlayer(p)}
function endPlayerPass(p){resetTurn(p);p.pos=p.queue.length;p.reviewing=false;p.reviewQueue=[];p.reviewPrompt=p.deferred.size>0;if(!p.reviewPrompt){p.finished=true;playFX("level")}refreshPlayer(p)}
function advance(p){if(phase!=="play"||!p.cleared||p.finished)return;let old=p.item.stage;resetTurn(p);if(p.reviewing){openNextReview(p);return}p.pos++;if(p.pos>=p.queue.length){endPlayerPass(p);return}if(p.queue[p.pos].stage!==old)playFX("level");refreshPlayer(p)}
function rememberDeferred(p){p.deferred.set(p.pos,{used:p.used,turnWrong:p.turnWrong,work:p.lastWork})}
function deferPlayer(p){if(phase!=="play"||p.driving||p.cleared||p.finished||p.reviewPrompt||!p.turnWrong)return;roadWorld.follow(p);rememberDeferred(p);if(p.reviewing){resetTurn(p);openNextReview(p);return}if(mode==="robot")robotStep();let old=p.item.stage;resetTurn(p);p.pos++;if(p.pos>=p.queue.length){endPlayerPass(p);return}if(p.queue[p.pos].stage!==old)playFX("level");refreshPlayer(p)}
function startReview(p){if(phase!=="play"||!p.reviewPrompt||p.finished)return;roadWorld.follow(p);p.reviewPrompt=false;p.reviewing=true;p.reviewQueue=[...p.deferred.keys()];openNextReview(p)}
function openNextReview(p){if(!p.reviewQueue.length){endPlayerPass(p);return}p.pos=p.reviewQueue.shift();p.reviewing=true;p.reviewPrompt=false;let saved=p.deferred.get(p.pos);p.used=saved.used;p.turnWrong=saved.turnWrong;p.lastWork=saved.work;p.cleared=false;refreshPlayer(p)}
function returnReviewPrompt(p){if(phase!=="play"||!p.reviewing||p.cleared||p.finished)return;rememberDeferred(p);endPlayerPass(p)}
function submitPending(p){if(phase!=="play"||!p.reviewPrompt||p.finished)return;for(let [pos,saved] of p.deferred){let item=p.queue[pos],q=item.q;log.push({team:p.name,member:mode==="relay"?relayMemberFor(p,item.stage):"",stage:item.stage+1,text:q.text,answer:q.answer,earned:0,hint:saved.used,wrong:saved.turnWrong,explanation:q.explanation,studentWork:saved.work,unresolved:true})}p.reviewPrompt=false;p.reviewing=false;p.finished=true;p.pos=p.queue.length;refreshPlayer(p)}
function saveResult(){
 let entry={id:gameId,time:new Date().toISOString(),title:bank.title,mode,players:players.map(p=>({name:p.name,members:p.members||[],points:p.points,total:p.queue.length,done:p.done,hints:p.hints,wrong:p.wrong,robot:!!p.robot}))};
 resultHistory=[entry,...resultHistory].slice(0,100);try{localStorage.setItem(HISTORY_KEY,JSON.stringify(resultHistory))}catch{}
}
function finish(){
 if(raceEnded)return;raceEnded=true;show("finish");playFX("win");$("music").pause();let ranked=[...players].sort((a,b)=>b.points-a.points),winners=ranked.filter(t=>t.points===ranked[0].points).map(t=>t.name);
 let remaining=players.filter(p=>!p.robot).reduce((sum,p)=>sum+p.queue.length-p.done,0);
 $("finishEyebrow").textContent=remaining?"ĐÃ NỘP BÀI · CÙNG LUYỆN THÊM":"HOÀN THÀNH CẢ 5 CHẶNG";
 $("finishNote").hidden=!remaining;$("finishNote").textContent=remaining?"Tuyệt vời vì em đã cố gắng! Còn "+remaining+" câu cần luyện thêm. Em có thể xem lại các câu chưa đúng bên dưới và luyện tập lần sau.":"";
 if(mode==="solo")$("finishText").textContent=players[0].name+(remaining?" đã nộp bài và vượt qua ":" đã hoàn thành ")+players[0].done+"/"+players[0].queue.length+" nhiệm vụ!";
 else if(mode==="coop")$("finishText").textContent="Cả nhóm "+(remaining?"đã nộp bài, hoàn thành ":"cùng hoàn thành ")+players.reduce((a,p)=>a+p.done,0)+"/"+totalQuestions()+" nhiệm vụ, đạt "+players.reduce((a,p)=>a+p.points,0)+"/"+totalQuestions()+" điểm chung!";
 else $("finishText").textContent=winners.length>1?"Đồng hạng nhất: "+winners.join(", "):"Chiếc cúp thuộc về "+winners[0]+"!";
 $("results").replaceChildren();(mode==="coop"?players:ranked).forEach(t=>{let rank=1+ranked.filter(a=>a.points>t.points).length,line=el("div","resultLine");line.append(el("span","",mode==="coop"?"🤝":rank===1?"🥇":"#"+rank),el("b","",t.name),el("span","",t.hints+" gợi ý · "+t.wrong+" lần thử lại"+(t.done<t.queue.length?" · "+(t.queue.length-t.done)+" câu chưa đúng":"")),el("strong","",t.points+" / "+t.queue.length));$("results").append(line)});
 $("review").hidden=true;$("review").replaceChildren();log.forEach(l=>{let d=el("div","reviewItem");d.append(el("strong","",l.text),el("small","","Chặng "+l.stage+" · "+l.team+(l.member?" · "+l.member:"")+" · "+l.earned+" điểm"+(l.hint?" · Đã dùng gợi ý":"")+(l.wrong?" · "+l.wrong+" lần thử lại":"")+(l.unresolved?" · Câu chưa đúng, nên luyện thêm":"")),el("div","","Đáp án: "+l.answer+". "+l.explanation));if(l.studentWork)d.append(el("div","studentWork",l.studentWork));$("review").append(d)});saveResult()
}
function home(confirmExit=false,setup=false){if(confirmExit&&phase==="play"&&!confirm("Cô có muốn kết thúc lượt đua đang chơi và chọn lại chế độ không?"))return;$("music").pause();$("sfx").pause();show("home");drawHome();if(setup)$("setup").scrollIntoView({behavior:"smooth",block:"start"})}
$("homeBtn").onclick=()=>home(true);$("changeModeBtn").onclick=()=>home(true,true);$("finishHome").onclick=()=>home(false);$("retryBtn").onclick=start;$("reportBtn").onclick=()=>$("review").hidden=!$("review").hidden;
function renderHistory(){let d=$("historyList");d.replaceChildren();if(!resultHistory.length){d.append(el("p","history-empty","Chưa có lượt đua đã hoàn thành."));return}resultHistory.forEach(entry=>{let card=el("div","history-card");card.append(el("strong","",entry.title),el("small","",(MODE_INFO[entry.mode]?.title||entry.mode)+" · "+new Date(entry.time).toLocaleString("vi-VN")));for(let p of entry.players||[]){let row=el("div","history-row");row.append(el("span","",p.name),el("b","",p.points+"/"+p.total+" điểm"));card.append(row)}d.append(card)})}
$("historyBtn").onclick=()=>{renderHistory();$("historyDialog").showModal()};$("clearHistory").onclick=()=>{if(confirm("Xóa các kết quả đã lưu trên trình duyệt này?")){resultHistory=[];try{localStorage.removeItem(HISTORY_KEY)}catch{}renderHistory()}};
$("exportHistory").onclick=()=>{if(!resultHistory.length)return;let csv=[["Thời gian","Bài học","Chế độ","Biệt danh / đội","Thành viên","Điểm","Số nhiệm vụ","Đã hoàn thành","Gợi ý","Thử lại"]];for(let e of resultHistory)for(let p of e.players||[])csv.push([e.time,e.title,MODE_INFO[e.mode]?.title||e.mode,p.name,(p.members||[]).join("; "),p.points,p.total,p.done,p.hints,p.wrong]);let esc=x=>{let v=String(x??"");if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};download(new Blob(["\uFEFF"+csv.map(a=>a.map(esc).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}),"Happy_Racing_Ket_qua.csv")};
document.addEventListener("keydown",e=>{if(phase!=="play"||e.repeat||e.altKey||e.ctrlKey||e.metaKey||document.querySelector("dialog[open]")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;let key=e.key.toLowerCase(),sets=[["a","s","d","f"],["j","k","l",";"]],p=null,index=-1;
 if(players.length===1||mode==="robot"){p=players[0];index=sets[0].indexOf(key)}
 else if(players.length===2){for(let i=0;i<2;i++){let j=sets[i].indexOf(key);if(j>=0){p=players[i];index=j;break}}}
 if(p&&index>=0&&!p.driving&&!p.cleared&&!p.finished&&!p.reviewPrompt&&p.choiceButtons[index]){e.preventDefault();p.choiceButtons[index].click()}
});
drawHome();
