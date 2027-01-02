/* Happy Racing chase-camera renderer. All positions are in world coordinates;
   generated 3D art sprites are depth-scaled, with original XYZ meshes as fallback. */
class RoadWorld extends Raceway {
 constructor(canvas){
  super(canvas);this.focusId=0;this.roadPlayers=[];this.camera=0;this.motionFrame=0;this.worldRunning=false;this.staticDirty=true;
  this.reduced=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  this.carArt=this.loadAtlas("cars-atlas.webp",4,2);this.propArt=this.loadAtlas("props-atlas.webp",4,3);
  this.resizeObserver=typeof ResizeObserver!=="undefined"?new ResizeObserver(()=>this.request()):null;this.resizeObserver?.observe(canvas);
  this.frame=this.frame.bind(this);
  this.scenes.forEach(im=>im.addEventListener("load",()=>this.request()));
 }
 loadAtlas(name,cols,rows){
  const atlas={image:new Image(),cols,rows,rects:null};atlas.image.onload=()=>{
   try{const c=document.createElement("canvas");c.width=atlas.image.naturalWidth;c.height=atlas.image.naturalHeight;let ctx=c.getContext("2d",{willReadFrequently:true});ctx.drawImage(atlas.image,0,0);let data=ctx.getImageData(0,0,c.width,c.height).data;atlas.rects=[];
    for(let index=0;index<cols*rows;index++){let a=Math.round(index%cols*c.width/cols),b=Math.round(Math.floor(index/cols)*c.height/rows),endX=Math.round((index%cols+1)*c.width/cols),endY=Math.round((Math.floor(index/cols)+1)*c.height/rows);let left=endX,top=endY,right=a,bottom=b;for(let y=b;y<endY;y++)for(let x=a;x<endX;x++)if(data[(y*c.width+x)*4+3]>35){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}if(right>=left&&bottom>=top){let pad=2;left=Math.max(a,left-pad);top=Math.max(b,top-pad);right=Math.min(endX-1,right+pad);bottom=Math.min(endY-1,bottom+pad);atlas.rects.push([left,top,right-left+1,bottom-top+1])}else atlas.rects.push(null)}
   }catch{atlas.rects=null;}this.request();
  };atlas.image.src="assets/"+name;return atlas;
 }
 reset(players){this.roadPlayers=players;this.focusId=players[0]?.id??0;this.camera=0;this.worldRunning=true;
  for(let p of players){p.roadPosition=0;p.roadMotion=null;p.roadObstacle=null}
  this.request();
 }
 halt(){this.worldRunning=false;if(this.motionFrame)cancelAnimationFrame(this.motionFrame);this.motionFrame=0;}
 request(){if(this.worldRunning&&!this.motionFrame)this.motionFrame=requestAnimationFrame(this.frame);}
 follow(p){if(!p)return;this.focusId=p.id;this.request()}
 focus(){return this.roadPlayers.find(p=>p.id===this.focusId)||this.roadPlayers[0]}
 position(p,now){let m=p.roadMotion;if(!m)return p.roadPosition||0;let t=Math.max(0,Math.min(1,(now-m.started)/m.duration));let ease=m.kind==="approach"?1-Math.pow(1-t,2):t*t*(3-2*t);return m.from+(m.to-m.from)*ease}
 motionT(p,now){let m=p.roadMotion;return m?Math.max(0,Math.min(1,(now-m.started)/m.duration)):1}
 begin(p,kind,duration,item,variant){let now=performance.now(),from=this.position(p,now);p.roadPosition=from;p.roadMotion={kind,started:now,duration:Math.max(1,duration),from,to:from+(kind==="pass"?15:27)};if(item){p.roadObstacle={stage:item.stage,variant,label:bank.stages[item.stage].obstacles[variant]||"Chướng ngại vật"}}this.request()}
 hold(p,item,variant){let now=performance.now();p.roadPosition=p.roadMotion?.to??this.position(p,now);p.roadMotion=null;if(item)p.roadObstacle={stage:item.stage,variant,label:bank.stages[item.stage].obstacles[variant]||"Chướng ngại vật"};this.request()}
 project([x,y,z]){const d=z+9;if(d<.40)return null;let f=Math.min(this.W*.65,this.H*1.45)/d;return[this.W/2+x*f,this.H*.33+(4.3-y)*f]}
 shape(points,color){let ps=points.map(p=>this.project(p));if(ps.some(p=>!p))return;this.ctx.beginPath();ps.forEach((p,i)=>i?this.ctx.lineTo(...p):this.ctx.moveTo(...p));this.ctx.closePath();this.ctx.fillStyle=color;this.ctx.fill()}
 ground(x0,x1,z0,z1,color,y=0){this.shape([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],color)}
 glowShadow(x,z,w=1.5,h=.25){let p=this.project([x,.03,z]),f=Math.min(this.W*.65,this.H*1.45)/(z+9);if(!p||f<=0)return;const c=this.ctx;let r=Math.max(1,w*f);let g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],r);g.addColorStop(0,"#091d3a55");g.addColorStop(1,"#091d3a00");c.save();c.translate(p[0],p[1]);c.scale(1,h);c.translate(-p[0],-p[1]);c.fillStyle=g;c.fillRect(p[0]-r,p[1]-r,2*r,2*r);c.restore()}
 sprite(atlas,index,x,z,w,base=0,bob=0){
  const r=atlas.rects?.[index],p=this.project([x,base,z]);if(!r||!p)return false;const f=Math.min(this.W*.65,this.H*1.45)/(z+9),ww=w*f,hh=ww*r[3]/r[2];if(p[0]+ww*.5<0||p[0]-ww*.5>this.W||p[1]-hh>this.H)return true;
  this.ctx.drawImage(atlas.image,...r,p[0]-ww/2,p[1]-hh+bob,ww,hh);return true;
 }
 flushMeshes(){const c=this.ctx;this.polys.sort((a,b)=>b.depth-a.depth);for(let p of this.polys){c.beginPath();p.ps.forEach((pt,i)=>i?c.lineTo(...pt):c.moveTo(...pt));c.closePath();c.fillStyle=p.fill;c.fill();if(p.stroke){c.strokeStyle=p.stroke;c.lineWidth=.65;c.stroke()}}this.polys=[]}
 backdrop(stage){
  let c=this.ctx,W=this.W,H=this.H;let sky=c.createLinearGradient(0,0,0,H*.58);sky.addColorStop(0,"#2499e8");sky.addColorStop(.8,"#d5f1ff");sky.addColorStop(1,"#f4f8e8");c.fillStyle=sky;c.fillRect(0,0,W,H);
  const img=this.scenes[stage];if(img?.complete&&img.naturalWidth){let sh=img.naturalHeight*.31;c.drawImage(img,0,0,img.naturalWidth,sh,0,0,W,H*.39)}
  else {c.fillStyle="#fff9";for(let j=0;j<5;j++){c.beginPath();c.ellipse(W*(.08+j*.24),H*(.08+(j%2)*.08),W*.075,H*.035,0,0,Math.PI*2);c.fill()}}
  const palettes=[["#8fcb83","#4e9d68"],["#c6de79","#85ba45"],["#8dc68b","#468b64"],["#b2dbc4","#dfce8c"],["#9ec984","#589b68"]];
  let g=c.createLinearGradient(0,H*.33,0,H);g.addColorStop(0,palettes[stage][0]);g.addColorStop(1,palettes[stage][1]);c.fillStyle=g;c.fillRect(0,H*.36,W,H);
  let horizon=c.createLinearGradient(0,H*.30,0,H*.39);horizon.addColorStop(0,palettes[stage][0]+"00");horizon.addColorStop(1,palettes[stage][0]);c.fillStyle=horizon;c.fillRect(0,H*.30,W,H*.09);
  // The sea is visible beside the road; deeper water and bands of sunlit surf.
  if(stage===3){let sea=c.createLinearGradient(0,H*.35,W,H);sea.addColorStop(0,"#27bfdc");sea.addColorStop(.55,"#4bd8db");sea.addColorStop(1,"#b0edf1");c.fillStyle=sea;c.beginPath();c.moveTo(W*.61,H*.35);c.lineTo(W,H*.35);c.lineTo(W,H);c.lineTo(W*.89,H);c.closePath();c.fill();c.strokeStyle="#e9f9e4a0";c.lineWidth=3;for(let j=0;j<4;j++){c.beginPath();c.moveTo(W*.66,H*(.38+j*.13));c.quadraticCurveTo(W*.84,H*(.41+j*.13),W,H*(.38+j*.13));c.stroke()}}
 }
 road(width,stage,scroll){
  let l=-width/2,r=width/2,c=this.ctx;
  this.ground(l-.95,r+.95,-8.25,145,stage===3?"#efd79a":stage===0?"#c7d3d9":"#afbd8b",-.018);
  let grad=c.createLinearGradient(0,this.H*.34,0,this.H);grad.addColorStop(0,"#697d8c");grad.addColorStop(.38,"#48596a");grad.addColorStop(1,"#34444f");
  this.ground(l,r,-8.25,145,grad,0);
  this.ground(l+.07,l+.14,-8.25,145,"#fffedc",.02);this.ground(r-.14,r-.07,-8.25,145,"#fffedc",.02);
  let off=scroll%8;if(off<0)off+=8;
  for(let j=20;j>=-1;j--){let z=j*8-off;if(z<-8)z=-8.15;let end=z+3.6;if(end<=-8.2)continue;for(let k=1;k<this.roadPlayers.length;k++){let x=l+width*k/this.roadPlayers.length;this.ground(x-.045,x+.045,Math.max(-8.15,z),Math.min(145,end),"#f6e8bd",.03)}
   if(this.roadPlayers.length===1){for(let side of [-1,1]){let x=side*width*.29;this.ground(x-.045,x+.045,Math.max(-8.15,z),Math.min(145,end),"#e1eacb",.03)}}
  }
  let kerb=scroll%4;
  for(let j=36;j>=-2;j--){let z=j*4-kerb;if(z+2<-8.2)continue;let zz=Math.max(z,-8.2),end=Math.max(zz,z+2);for(let side of [-1,1]){let x=side*width/2;let color=(Math.floor((scroll+z)/4)%2+2)%2?"#fff5da":"#f55c41";this.ground(Math.min(x,x+side*.38),Math.max(x,x+side*.38),zz,end,color,.06);this.ground(Math.min(x+side*.38,x+side*.53),Math.max(x+side*.38,x+side*.53),zz,end,"#25443853",.03)}}
 }
 fallbackProp(type,x,z,w){
  this.polys=[];const t=w/3;
  if(type===0||type===1){let h=(type===0?4.8:2.7)*t;this.box(x,0,z,w*.80,h,w*.62,[type===0?"#d5edf4":"#ffe8c7",type===0?"#7b9bbf":"#d19e68","#9bb8d4"],.98);this.box(x,h,z,w*.91,.32*t,w*.68,[type===0?"#91bdce":"#db6b47","#a64f3b"],.65);for(let y=.6*t;y<h-.2;y+=.8*t)for(let ss of [-1,1])this.box(x+ss*w*.19,y,z-w*.32,w*.22,.32*t,.06,["#c4f4ff","#4f81a1"]);this.box(x,0,z-w*.33,w*.19,.75*t,.08,["#8b6b4d","#68492f"])}
  else if(type===2||type===6||type===8){if(type===8)this.tree(x,z,w*.38,true);else{this.box(x,0,z,.25*t,1.6*t,.23*t,["#af8256","#805b3d"]);if(type===6){for(let i=0;i<3;i++)this.box(x,1.0*t+i*.7*t,z,(1.9-i*.45)*t,.95*t,(1.9-i*.45)*t,["#469d64","#1c634a","#388557"],.12)}else{this.sphere(x,1.95*t,z,1.0*t,.89*t,.87*t,"#73c953","#389644");this.sphere(x-.63*t,1.73*t,z-.14*t,.65*t,.62*t,.57*t,"#a0d65e","#68a945");this.sphere(x+.6*t,1.8*t,z+.12*t,.64*t,.63*t,.57*t,"#81c75d","#449c45")}}}
  else if(type===4){for(let i=-2;i<=2;i++){let xx=x+i*w*.15;this.box(xx,0,z,.10,.40*t,.10,["#93c04a","#619449"]);this.sphere(xx,.37*t,z,.12*t,.23*t,.12*t,"#edca4c","#b59b28")}}
  else if(type===5){for(let i=-1;i<=1;i++)this.box(x+i*w*.25,0,z,w*.26,w*.25,w*.28,["#f6d46f","#c59a4e","#d8ab4c"],.89)}
  else if(type===7){for(let i=-1;i<=1;i++)this.box(x+i*w*.25,0,z,w*.32,w*(i===0?.37:.26),w*.27,["#9cabb2","#687e88","#7d939c"],.48)}
  else if(type===9){for(let i=-2;i<=2;i++){let xx=x+i*w*.16;this.sphere(xx,.18*t,z,.3*t,.23*t,.25*t,"#64bb67","#429b4f");this.sphere(xx,.35*t,z-.07,.14*t,.11*t,.12*t,i%2?"#f7d255":"#f18abb","#df6694")}}
  this.flushMeshes()
 }
 roadside(stage,width,scroll,objects){
  const pattern=[[0,2,1,9,0,2],[4,5,1,2,4,9],[6,7,6,2,7,6],[8,9,8,1,9,8],[2,9,0,2,7,9]][stage];let step=11;
  for(let j=0;j<15;j++){let z=145-j*step-(scroll%step);if(z<-.5)continue;let index=Math.floor(scroll/step)+Math.floor(z/step);for(let side of [-1,1]){let k=((index+(side<0?0:3))%pattern.length+pattern.length)%pattern.length,type=pattern[k],w=[0,1].includes(type)?4.6:[2,6,8].includes(type)?3.4:[4,5,7,9].includes(type)?2.4:3;let x=side*(width/2+.75+w*.34+(k%2)*.45);objects.push({z,draw:()=>{this.glowShadow(x,z,w*.45,.18);if(!this.sprite(this.propArt,type,x,z,w))this.fallbackProp(type,x,z,w)}})}}
  // Layered foreground and midground: textured verge strips and additional decorations.
  let edge=width/2;
  for(let side of [-1,1]){
   let x0=side*(edge+.55),x1=side*(edge+1.10),a=Math.min(x0,x1),b=Math.max(x0,x1);
   this.ground(a,b,-8.2,145,stage===0?"#f3dcae":stage===3?"#f7e8b8":"#6c9b4b",.015);
   for(let j=0;j<20;j++){let z=145-j*7-scroll%7;if(z<0)continue;
    let ix=Math.floor((scroll+z)/7),type=stage===0?(ix%3===0?2:9):stage===1?(ix%4===0?5:4):stage===2?(ix%3===0?7:6):stage===3?(side<0?9:8):(ix%3===0?2:9);
    let w=type===4?3.4:type===6||type===8?3.9:type===2?4.0:2.0,x=side*(edge+(ix%2?3.3:5.0)+w*.25);
    objects.push({z,draw:()=>{this.glowShadow(x,z,w*.43,.2);if(!this.sprite(this.propArt,type,x,z,w))this.fallbackProp(type,x,z,w)}});
    if(stage===0||stage===1){let xa=side*(edge+1.1),xb=side*(edge+14);this.ground(Math.min(xa,xb),Math.max(xa,xb),z,z+2,stage===0?"#bacebd88":"#9bb76677",.01)}
   }
  }
  if(stage===4||stage===2){for(let j=12;j>=0;j--){let z=j*11-scroll%11;if(z<-.5)continue;for(let side of [-1,1]){let x=side*(width/2+.8);objects.push({z,draw:()=>{this.polys=[];this.box(x,0,z,.12,.69,.15,["#bdc9cc","#6e8893"]);this.box(x,.52,z+2.7,.10,.15,5.4,["#edf1f1","#9daeb5"]);this.flushMeshes()}})}}}
 }
 drawObstacle(x,z,p,stage,variant,open){
  if(z<-4||z>135)return;
  this.glowShadow(x,z,1.2,.25);
  // Rich 3D checkpoint and regional obstacles, with mesh fallback for every variant.
  let atlasIdx=stage===0?[3,10,11,10][variant]:stage===1?[5,-1,-1,11][variant]:stage===2?[7,-1,11,-1][variant]:stage===3?[10,3,-1,11][variant]:[3,11,11,11][variant];
  let rendered=atlasIdx>=0&&this.sprite(this.propArt,atlasIdx,x,z,this.roadPlayers.length===1?(atlasIdx===11?3.65:3.7):(atlasIdx===11?2.85:2.3),open&&atlasIdx===3?1.7:0);
  if(!rendered){this.polys=[];let saveS=this.stage,saveV=this.variant;this.stage=stage;this.variant=variant;this.obstacle(x,z);this.stage=saveS;this.variant=saveV;this.flushMeshes();this.tags=[];}
  let pp=this.project([x,this.roadPlayers.length===1?4.6:atlasIdx===11?3.0:1.75,z]);if(!pp||open)return;let c=this.ctx,r=Math.max(9,this.W*.017*12/(z+9));c.beginPath();c.arc(pp[0],pp[1]-r*.45,r,0,Math.PI*2);c.fillStyle="#fff0a3";c.fill();c.lineWidth=2;c.strokeStyle="#dba531";c.stroke();c.fillStyle="#6e490f";c.textAlign="center";c.textBaseline="middle";c.font="700 "+Math.round(r*1.37)+"px \"Chu SGK\",\"Times New Roman\",serif";c.fillText("?",pp[0],pp[1]-r*.45);
 }
 drawCar(x,z,p,now){let c=this.ctx,moving=!!p.roadMotion&&this.motionT(p,now)<1;this.glowShadow(x,z,1.45,.33);let w=this.roadPlayers.length===1?2.8:2.65,bob=moving?Math.sin(now*.019+p.id)*Math.min(2.5,this.W*.004):0;
  if(!this.sprite(this.carArt,p.id,x,z,w,.06,bob)){this.polys=[];let saved=this.scroll;this.scroll=moving?now*.008:0;this.car(x,z,p.id,p.id===this.focusId);this.flushMeshes();this.scroll=saved;this.tags=[]}
  let pt=this.project([x,.16,z]);if(pt){let fs=Math.max(11,Math.min(19,this.W*.021)),label=(p.robot?"🤖 ":"")+String(p.name).slice(0,16);c.font="700 "+fs+"px \"Chu SGK\",\"Times New Roman\",serif";let ww=Math.min(c.measureText(label).width+16,this.W*.24),h=fs+9,y=Math.min(this.H-h-6,pt[1]+9);c.fillStyle=p.id===this.focusId?"#102e40ee":"#192d3bc7";c.beginPath();if(c.roundRect)c.roundRect(pt[0]-ww/2,y,ww,h,6);else c.rect(pt[0]-ww/2,y,ww,h);c.fill();c.fillStyle="#ffffff";c.textBaseline="middle";c.textAlign="center";c.fillText(label,pt[0],y+h/2,ww-8);c.fillStyle=CAR_COLORS[p.id];c.fillRect(pt[0]-ww/2+5,y+3,4,h-6)}
 }
 frame(now){
  this.motionFrame=0;if(!this.worldRunning||!this.roadPlayers.length)return;let f=this.focus();if(!f)return;
  // Cap pixel load on tablets and phones. Never run indefinitely while stopped.
  let rect=this.c.getBoundingClientRect();if(!rect.width||!rect.height)return;let dpr=Math.min(window.devicePixelRatio||1,1.6),W=Math.round(Math.min(rect.width>930?1920:1200,rect.width*dpr)),H=Math.round(W*rect.height/rect.width);
  if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}this.W=W;this.H=H;this.polys=[];this.labels=[];this.tags=[];
  let focusPos=this.position(f,now);this.camera=focusPos;this.scroll=focusPos;let stage=f.roadObstacle?.stage??f.queue[Math.min(f.pos,f.queue.length-1)]?.stage??0;this.stage=stage;
  this.backdrop(stage);let n=this.roadPlayers.length,width=n===1?7.0:n*3.1;this.road(width,stage,focusPos);let objects=[];
  this.roadside(stage,width,focusPos,objects);
  this.roadPlayers.forEach((p,i)=>{let x=n===1?0:(i-(n-1)/2)*3.1,rel=this.position(p,now)-focusPos,z=(n===1?1.5:3.4)+Math.max(-1.7,Math.min(21,rel*.22)),m=p.roadMotion,t=this.motionT(p,now);
   let obstacle=p.roadObstacle;if(!p.finished&&!p.reviewPrompt&&obstacle&&!(m?.kind==="pass"&&t>=.92)){let oz=z+(m?.kind==="approach"?7+31*(1-t):m?.kind==="pass"?7-21*t:7);objects.push({z:oz,draw:()=>this.drawObstacle(x+(n===1?.48:0),oz,p,obstacle.stage,obstacle.variant,m?.kind==="pass")})}
   objects.push({z,draw:()=>this.drawCar(x,z,p,now)});
  });
  objects.sort((a,b)=>b.z-a.z).forEach(o=>o.draw());
  let moving=this.roadPlayers.some(p=>p.roadMotion&&this.motionT(p,now)<1);let fm=f.roadMotion,ft=this.motionT(f,now),s=bank.stages[stage];let mph=fm&&ft<1?Math.round(s.speed*(fm.kind==="pass"?1:Math.max(0,Math.min(1,(1-ft)*2)))):0;
  let speed=document.getElementById("driveSpeed");if(speed)speed.textContent=String(mph);let label=document.getElementById("driveFocus");if(label)label.textContent=f.name;let msg=document.getElementById("driveMessage");if(msg){let txt=f.finished?"ĐÃ KẾT THÚC":f.reviewPrompt?"ÔN LẠI CÂU CHƯA ĐÚNG":fm&&ft<1?(fm.kind==="pass"?"VƯỢT CHƯỚNG NGẠI!":"ĐANG TIẾN ĐẾN THỬ THÁCH"):"DỪNG · TRẢ LỜI";if(fm&&ft<1)msg.dataset.motion=fm.kind;else msg.dataset.motion="stop";if(msg.textContent!==txt)msg.textContent=txt}
  let tag=document.getElementById("trackTag");if(tag)tag.textContent="📍 "+s.name+" · Chặng "+(stage+1)+"/5";
  if(moving)this.motionFrame=requestAnimationFrame(this.frame)
 }
}
