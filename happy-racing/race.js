/* Lightweight perspective renderer: real XYZ meshes, no external 3D library. */
const CAR_COLORS=["#e73536","#2589e9","#f5b92a","#27b77a"],CAR_DARK=["#ab1e2a","#12579d","#b17b0c","#0c8053"],CAR_NAMES=["Đỏ tia chớp","Xanh đại dương","Vàng mặt trời","Xanh lá tốc hành"];
class Raceway{
 constructor(canvas){this.c=canvas;this.ctx=canvas.getContext("2d",{alpha:false});this.stage=0;this.teams=[];this.active=0;this.scroll=0;this.speed=0;this.speedTarget=0;this.obs=52;this.obsTarget=52;this.frames=0;this.running=false;this.last=0;this.raf=0;this.variant=0;this.scenes=["city","field","mountain","coast","highway"].map(n=>{let im=new Image();im.src=(window.EMBED_MEDIA||{})["assets/"+n+".webp"]||"assets/"+n+".webp";return im});this.render=this.render.bind(this);}
 start(stage,teams,active,variant=0){this.stage=stage;this.teams=teams;this.active=active;this.variant=variant;this.running=true;this.obs=54;this.obsTarget=13;this.speedTarget=12+stage*6;this.last=performance.now();if(!this.raf)this.raf=requestAnimationFrame(this.render)}
 stop(){this.speedTarget=0;this.obsTarget=13;}
 passed(){this.obsTarget=-4;this.speedTarget=16+this.stage*7}
 pause(){this.running=false;cancelAnimationFrame(this.raf);this.raf=0;this.speed=0;this.speedTarget=0;}
 project(p){let [x,y,z]=p,d=z+8; if(d<.25)return null;let f=this.W*.55/d;return [this.W/2+x*f,this.H*.34+(4.6-y)*f]}
 poly(points,fill,stroke){const ps=points.map(p=>this.project(p));if(ps.some(p=>p===null))return;let depth=points.reduce((sum,p)=>sum+p[2],0)/points.length;this.polys.push({ps,fill,stroke,depth})}
 box(x,y,z,w,h,l,colors,topScale=1){let a=w/2,b=l/2,t=a*topScale,c=b*topScale,cs=Array.isArray(colors)?colors:[colors,colors,colors];let p=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b],[x-t,y+h,z-c],[x+t,y+h,z-c],[x+t,y+h,z+c],[x-t,y+h,z+c]];this.poly([p[0],p[1],p[5],p[4]],cs[1]||cs[0]);this.poly([p[1],p[2],p[6],p[5]],cs[2]||cs[0]);this.poly([p[2],p[3],p[7],p[6]],cs[1]||cs[0]);this.poly([p[3],p[0],p[4],p[7]],cs[2]||cs[0]);this.poly([p[4],p[5],p[6],p[7]],cs[0]);}
 wheel(x,y,z,r,w){let sides=10;for(let i=0;i<sides;i++){let a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides;let v=(side,t,rad=r)=>[x+side*w/2,y+Math.sin(t)*rad,z+Math.cos(t)*rad];this.poly([v(-1,a),v(-1,b),v(1,b),v(1,a)],i%2?"#1d2831":"#35404a");for(let sign of [-1,1])this.poly([[x+sign*w*.51,y,z],v(sign,a),v(sign,b)],i%2?"#4f626d":"#27323a");for(let sign of [-1,1])this.poly([[x+sign*w*.52,y,z],v(sign,a,r*.54),v(sign,b,r*.54)],"#b7c9d1");}}
 sphere(x,y,z,rx,ry,rz,col,dark){const n=7,m=5;for(let i=0;i<m;i++){let t0=-Math.PI/2+i*Math.PI/m,t1=t0+Math.PI/m;for(let j=0;j<n;j++){let p0=j*2*Math.PI/n,p1=p0+2*Math.PI/n;const p=(t,b)=>[x+rx*Math.cos(t)*Math.cos(b),y+ry*Math.sin(t),z+rz*Math.cos(t)*Math.sin(b)];this.poly([p(t0,p0),p(t0,p1),p(t1,p1),p(t1,p0)],j%3===0?dark:col)}}}
 car(x,z,i,active){let color=CAR_COLORS[i],dark=CAR_DARK[i],w=[1.82,1.7,1.95,1.77][i],len=[2.8,3.03,2.6,2.65][i],h=[.45,.38,.55,.43][i];let y=.17+Math.sin(this.scroll*2+i)*.022;this.poly([[x-w*.7,.03,z-len*.67],[x+w*.7,.03,z-len*.67],[x+w*.7,.03,z+len*.67],[x-w*.7,.03,z+len*.67]],"#263b4555");for(let s of [-1,1])for(let k of [-1,1])this.wheel(x+s*w*.49,y+.22,z+k*len*.32,.31,.25);
 this.box(x,y+.15,z,w,h,len,[color,dark,dark],.84);this.box(x,y+.13,z-len*.45,w*.77,.17,.19,["#3a4962","#202b37"]);this.box(x,y+h+.15,z+len*.23,w*.82,.30,len*.39,[color,dark],.65);this.box(x,y+h+.154,z-len*.16,w*.65,.05,len*.31,["#222f40","#172635"]);
 // Four distinct open-cockpit silhouettes and helmeted little drivers.
 this.box(x,y+h+.13,z-.02,w*.57,.25,.45,["#344351","#192b38"],.8);let helmets=["#ffeced","#72d9ff","#f9dc63","#d0ffd5"],skins=["#f6c39a","#bd845e","#f2b076","#d8a16b"];
 this.sphere(x,y+h+.58,z-.02,.26,.28,.23,helmets[i],CAR_DARK[i]);this.sphere(x,y+h+.53,z+.095,.18,.17,.14,skins[i],"#b17856");
 if(i===1)this.box(x,y+h+.72,z-.05,.28,.08,.40,["#153b6b","#1c5b91"],.86);
 if(i===2)this.sphere(x+.17,y+h+.64,z-.16,.13,.14,.12,"#7e4d22","#54301b");
 if(i===3){this.sphere(x-.19,y+h+.57,z-.18,.10,.15,.12,"#4b3027","#30231c");this.sphere(x+.19,y+h+.57,z-.18,.10,.15,.12,"#4b3027","#30231c");}this.box(x,y+h+.19,z-.07,.34,.23,.28,["#eef3f6",dark],.8);
 this.box(x,y+h+.2,z+len*.06,w*.77,.19,.07,["#a8edff","#4991a7"],.85);
 if(i===0||i===1){this.box(x-w*.3,y+h+.18,z-len*.43,.12,.36,.12,[dark,dark]);this.box(x+w*.3,y+h+.18,z-len*.43,.12,.36,.12,[dark,dark]);this.box(x,y+h+.52,z-len*.43,w*1.05,.13,.43,[color,dark]);}
 if(i===2){this.box(x,y+h+.13,z-len*.38,w*.8,.12,.27,["#ffe9a5",dark]);this.box(x,y+.45,z-len*.49,w*.91,.11,.05,["#fff5d0","#f8df97"])}
 if(i===3){this.box(x,y+h+.16,z-len*.39,w*.77,.11,.30,["#a2ffd5",dark]);this.box(x-w*.49,y+.34,z-.22,.18,.15,.85,["#d9f8dc",dark]);this.box(x+w*.49,y+.34,z-.22,.18,.15,.85,["#d9f8dc",dark])}
 for(let s of [-1,1])this.box(x+s*w*.3,y+.32,z-len*.49,.33,.14,.10,[i===0?"#ffec80":"#ff7558","#ffad59"]);
 this.box(x,y+.36,z-len*.51,.30,.17,.035,["#fff","#eee"]);this.labels.push({p:[x,y+.44,z-len*.54],label:String(i+1),size:Math.max(12,this.W*.018),col:"#142835"});
 let p=this.project([x,y+h+1.1,z]);if(p)this.tags.push({p,label:(active?"▶ ":"")+"XE "+(i+1),col:color,active});
 }
 tree(x,z,s=1,palm=false){this.box(x,0,z,.22*s,1.3*s,.22*s,["#91653d","#6d4932"]);if(!palm){this.box(x,.9*s,z,1.4*s,1.7*s,1.4*s,["#62b947","#31894e","#469f4d"],.15)}else{for(let i=0;i<5;i++){let t=i*2*Math.PI/5;this.poly([[x,1.5*s,z],[x+Math.cos(t)*1.3*s,1.15*s,z+Math.sin(t)*1.3*s],[x+Math.cos(t+.20)*.68*s,1.65*s,z+Math.sin(t+.2)*.68*s]],"#399950")}}}
 obstacle(x,z){const stage=this.stage,variant=this.variant%4;if(z<-2)return;
 const gate=(check=false)=>{for(let k of [-1,1])this.box(x+k*1.12,0,z,.19,2.4,.30,["#e9f5fc","#50748d"]);for(let i=0;i<8;i++)this.box(x-1.05+i*.3,2.12,z,.30,.43,.24,[check?(i%2?"#fff":"#24313c"):(i%2?"#ffdf63":"#f49232"),"#a76933"]);};
 const barrier=()=>{for(let k of [-1,1]){this.box(x+k*.95,0,z,.18,1.10,.24,["#ffdf80","#cf720d"]);this.box(x+k*.95,0,z,.55,.13,.55,["#ffac35","#8f5935"])}for(let i=0;i<7;i++)this.box(x-1+i*.33,.67,z,.32,.28,.28,[i%2?"#fef3c8":"#f88e24",i%2?"#fff":"#d16e12"]);};
 const cones=()=>{for(let i=-1;i<=1;i++){this.box(x+i*.7,0,z,.54,.10,.54,["#f3ad32","#986b2c"]);this.box(x+i*.7,.10,z,.44,.8,.44,["#ff9231","#cb5b22"],.20);this.box(x+i*.7,.45,z,.34,.11,.34,["#fff","#d9e0de"],.8)}};
 const bridge=()=>{for(let i=0;i<8;i++)this.box(x,0,z-1.2+i*.34,2.35,.13,.32,["#b97e49","#65462d"]);for(let s of [-1,1]){this.box(x+s*1.13,.12,z,.15,.68,2.6,["#d9aa72","#9e6c39"]);for(let k of [-1,1])this.box(x+s*1.13,0,z+k*1.22,.22,.8,.22,["#ddad75","#7c552d"]) }};
 if(stage===0){if(variant===0)barrier();else if(variant===1)cones();else if(variant===2)gate();else {for(let j=-2;j<=2;j++)this.box(x+j*.45,.015,z,.30,.03,2.2,["#fff","#eee"]);cones()}}
 if(stage===1){if(variant===0){for(let i=-1;i<=1;i++)this.box(x+i*.63,0,z,.63,.72,.83,["#efbf59","#bf8e2c","#cea043"],.89)}else if(variant===1)bridge();else if(variant===2){this.box(x,0,z,1.8,.5,1.4,["#89be63","#497b43"]);for(let v of [-1,1]){this.wheel(x+v*.8,.3,z,.28,.17);this.box(x+v*.42,.50,z,.7,.65,1.0,["#e4b65a","#b68234"],.9)}}else gate()}
 if(stage===2){if(variant===0){for(let i=-1;i<=1;i++)this.box(x+i*.68,0,z,.8,.65+(i===0?.4:0),.8,["#a5aca5","#6b7776","#8b9690"],.46)}else if(variant===1){this.box(x,.1,z,2.1,.46,.65,["#b38156","#7d4b29"],.9);this.box(x-.7,.34,z+.19,.38,.37,.51,["#8b6441","#6b492b"],.6)}else if(variant===2)gate();else bridge()}
 if(stage===3){if(variant===0){for(let i=-1;i<=1;i++){this.box(x+i*.6,0,z,.45,.1,.6,["#e2e6d8","#b5c1af"]);this.box(x+i*.6,.08,z,.49,.7,.49,[i%2?"#f79734":"#fbd75e","#e87328"],.54);this.box(x+i*.6,.40,z,.35,.12,.35,["#fff","#e9eae0"],.9)}}else if(variant===1){for(let i=-1;i<=1;i++)this.box(x+i*.65,0,z,.87,.62,.85,["#f4dba6","#c5ad76"],.3);barrier()}else if(variant===2){this.box(x,0,z,1.9,.37,.83,["#dc7845","#964225"],.68);this.box(x,.33,z,.1,1.55,.1,["#f9f2db","#bca675"]);this.poly([[x,.55,z],[x,1.85,z],[x+1,.55,z]],"#ffffff")}else gate()}
 if(stage===4){if(variant===0)barrier();else if(variant===1){this.box(x+1.0,0,z,.52,1.7,.65,["#9acee4","#5895ae"]);this.box(x,.7,z,1.8,.17,.16,["#ffb935","#d37a12"]);gate()}else gate(variant===3)}
 this.tags.push({p:this.project([x,variant>=2?2.7:1.5,z]),label:"? ",col:"#f6b91e",active:true});
 }
 drawBackground(){let c=this.ctx,W=this.W,H=this.H;let sky=c.createLinearGradient(0,0,0,H*.72);sky.addColorStop(0,"#238cde");sky.addColorStop(.7,"#bfe8f7");sky.addColorStop(1,"#e5f5f3");c.fillStyle=sky;c.fillRect(0,0,W,H);c.fillStyle="#ffffffbb";for(let j=0;j<5;j++){let x=((j*221+60-this.scroll*.35)%(W+220)+W+220)%(W+220)-100,y=38+(j%3)*27;c.beginPath();c.ellipse(x,y,49,16,0,0,Math.PI*2);c.ellipse(x+31,y-10,30,19,0,0,Math.PI*2);c.fill()}
 if(this.stage===2||this.stage===1){for(let j=0;j<10;j++){let x=j*W/8-70;let y=35+(j*31%90);c.beginPath();c.moveTo(x,H*.36);c.lineTo(x+W*.13,y);c.lineTo(x+W*.25,H*.36);c.closePath();c.fillStyle=j%2?"#5b9587":"#81b7a3";c.fill()}}
 const backdrop=this.scenes[this.stage];if(backdrop&&backdrop.complete&&backdrop.naturalWidth){
 const sourceH=backdrop.naturalHeight*.43;c.drawImage(backdrop,0,0,backdrop.naturalWidth,sourceH,0,0,W,H*.36);
 }
 c.fillStyle=["#5bba76","#88c756","#5c9763","#c8d48b","#6cad78"][this.stage];c.fillRect(0,H*.34,W,H);
 if(this.stage===3){c.fillStyle="#25b8dc";c.fillRect(W*.58,H*.34,W*.42,H*.66)}
 }
 render(now){if(!this.running){this.raf=0;return}let dt=Math.min(.05,(now-this.last)/1000||.016);this.last=now;this.speed+=(this.speedTarget-this.speed)*Math.min(1,dt*4);this.scroll+=this.speed*dt;this.obs+=(this.obsTarget-this.obs)*Math.min(1,dt*1.8);
 const c=this.ctx,canvas=this.c;let rect=canvas.getBoundingClientRect();let W=Math.max(420,Math.min(1100,Math.round(rect.width*(window.devicePixelRatio>1?1.25:1)))),H=Math.round(W*480/900);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}this.W=W;this.H=H;this.polys=[];this.labels=[];this.tags=[];this.drawBackground();
 let width=this.teams.length===1?6:this.teams.length*3.1;let left=-width/2,right=width/2;
 this.poly([[left,-.03,-6],[right,-.03,-6],[right,-.03,150],[left,-.03,150]],"#465363");
 for(let side of [left,right]){this.poly([[side-.12,.01,-6],[side+.12,.01,-6],[side+.12,.01,150],[side-.12,.01,150]],"#f3f3e9");}
 for(let j=0;j<20;j++){let z=j*8-(this.scroll%8);if(z<-6)continue;for(let lane=1;lane<this.teams.length;lane++){let x=left+width*lane/this.teams.length;this.poly([[x-.045,.04,z],[x+.045,.04,z],[x+.045,.04,z+4],[x-.045,.04,z+4]],"#f6db7f")}
 if(this.teams.length===1)this.poly([[-.045,.04,z],[.045,.04,z],[.045,.04,z+3],[-.045,.04,z+3]],"#e9e8bd");
 for(let s of [-1,1]){let x=s*(width/2+.34);this.box(x,0,z,.36,.12,Math.min(4.2,8),[j%2?"#f3e9cd":"#eb5944","#aa4638"])}}
 for(let j=0;j<8;j++){let z=5+j*19-(this.scroll%19);if(z<-4)continue;for(let s of [-1,1]){let x=s*(width/2+2.3+(j%2)*2);if(this.stage===0||this.stage===4){if(j%2===0){let h=2.0+(j*3+s+1)%5;this.box(x,0,z,2.5,h,2.5,[j%3?"#dbe8ed":"#f0ba81","#809caf","#b5cdd6"]);for(let iy=0;iy<Math.floor(h);iy++)this.box(x,iy+.4,z-1.27,1.4,.36,.05,["#8ac9e5","#6397b6"])}else this.tree(x,z,1.0);}
 else if(this.stage===1){if(j%3===0)this.box(x,0,z,1.85,.7,1.3,["#f6cd64","#b88c38"],.79);else this.tree(x,z,.8)}
 else if(this.stage===2){this.tree(x,z,1.45);if(j%3===0)this.box(x+s*2,0,z,3,2.6,3,["#8a9d96","#647c73"],.29)}
 else{if(s===-1)this.tree(x,z,1.1,true);else if(j%3===0)this.box(x,.0,z,1.0,.55,.7,["#e6cc9c","#ae936c"],.75)} }}
 const n=this.teams.length;const lane=i=>n===1?0:(i-(n-1)/2)*3.1;
 this.obstacle(lane(this.active),Math.max(-3,this.obs));
 this.teams.forEach((team,i)=>{let z=2.5+Math.min(4,team.points*.53)+(i===this.active?.26:0);this.car(lane(i),z,i,i===this.active);});
 this.polys.sort((a,b)=>b.depth-a.depth);for(let p of this.polys){c.beginPath();p.ps.forEach((pt,i)=>i?c.lineTo(...pt):c.moveTo(...pt));c.closePath();c.fillStyle=p.fill;c.fill()}
 for(let l of this.labels){let p=this.project(l.p);if(!p)continue;c.fillStyle=l.col;c.font="900 "+l.size+"px \"Chu SGK\",\"Times New Roman\",serif";c.textAlign="center";c.fillText(l.label,p[0],p[1])}
 for(let t of this.tags){if(!t.p)continue;let [x,y]=t.p,fs=Math.max(11,W*.018);c.font="900 "+fs+"px \"Chu SGK\",\"Times New Roman\",serif";let tw=c.measureText(t.label).width+12;c.fillStyle=t.active?"#fff9dc":"#142e40ee";c.fillRect(x-tw/2,y-fs,tw,fs+7);c.fillStyle=t.active?"#122a3c":"white";c.textAlign="center";c.fillText(t.label,x,y+2)}
 this.raf=requestAnimationFrame(this.render)
 }
}
