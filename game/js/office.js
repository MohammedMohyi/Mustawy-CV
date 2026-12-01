import {S} from './state.js';
import {NPCS,CLUES,talk} from './story.js';
import {say} from './ui.js';
import {ent,fx,snd} from './horror.js';
export const hooks={sit(){},leave(){}};
const walls=[[10,420,120,8],[190,420,170,8],[420,420,140,8],[640,420,310,8],[305,428,8,162],[485,428,8,162],[630,10,8,80],[630,140,8,140],[630,340,8,80],[638,205,312,8]];
const DESKS=[[70,110],[200,110],[330,110],[460,110],[70,250],[200,250],[330,250],[460,250]];
const solid=[...walls,...DESKS.map(([x,y])=>[x,y,60,34]),[40,450,150,26],[250,440,26,40],[690,60,110,40],[680,280,170,70],[660,500,150,30]];
const blocked=(x,y)=>solid.some(([a,b,w,h])=>x>a-7&&x<a+w+7&&y>b-7&&y<b+h+7);
const clue=i=>{if(!S.clues.includes(i)){S.clues.push(i);S.truth++}say(CLUES[i],5200);snd('creak')};
const OBJ=[{x:100,y:168,l:'Sit at your desk',a:()=>hooks.sit()},{x:600,y:578,l:'Leave for the day',a:()=>hooks.leave()},
{x:745,y:112,l:'Read the note',a:()=>clue(0)},{x:790,y:218,l:'Read the whiteboard',a:()=>clue(1)},{x:262,y:486,l:'Open the fridge',a:()=>clue(2)},{x:395,y:446,l:'Look in the mirror',a:()=>clue(3)},{x:555,y:332,l:'Check the printer',a:()=>clue(4)},
{x:110,y:488,l:'Make coffee (10 min)',a:()=>{S.t+=10;S.san=Math.min(100,S.san+6);say('Hot, bitter, human. You feel a little better.')}}];
const AIS=[165,295,425,560],BOSS='Mr. Halvorsen';
let npcs=[];
export function resetNPCs(){npcs=NPCS.map(n=>({...n,x:n.hx,y:n.hy,st:'work',route:[],t:15+Math.random()*50,gone:S.t>n.leave,b:0}))}
function path(n,k){const a=AIS.reduce((p,c)=>Math.abs(c-n.hx)<Math.abs(p-n.hx)?c:p);
  const o=n.n===BOSS?[[680,125],[600,125],[600,380]]:[[a,n.hy],[a,380]];
  return o.concat({k:[[160,380],[160,470],[200,520]],b:[[390,380],[390,470],[400,540]],m:[[600,380],[600,310],[690,255]],x:[[600,380],[600,575]]}[k])}
function step(n,dt){const r=n.route[0];if(!r)return 1;const dx=r[0]-n.x,dy=r[1]-n.y,d=Math.hypot(dx,dy);if(d<3){n.route.shift();return 0}n.x+=dx/d*55*dt;n.y+=dy/d*55*dt;n.b+=dt*9;return 0}
function updateNpcs(dt){for(const n of npcs){if(n.gone)continue;
  if(n.st==='work'){n.t-=dt;if(S.t>n.leave){n.route=path(n,'x');n.st='leave'}else if(n.t<=0&&n.n!==BOSS){n.k='kbm'[Math.floor(Math.random()*3)];n.route=path(n,n.k);n.st='go'}}
  else if(n.st==='go'){if(step(n,dt)){n.st='stay';n.t=6+Math.random()*8}}
  else if(n.st==='stay'){n.t-=dt;if(n.t<=0){n.route=path(n,n.k).reverse();n.route.push([n.hx,n.hy]);n.st='back'}}
  else if(n.st==='back'){if(step(n,dt)){n.st='work';n.t=25+Math.random()*40}}
  else if(n.st==='leave'){if(step(n,dt))n.gone=true}}}
let tgt=null,stuck=0;
export const setTarget=(x,y)=>{tgt=[x,y];stuck=0};
export function update(dt,K){
  let dx=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),dy=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);
  if(dx||dy)tgt=null;
  else if(tgt){const ex=tgt[0]-S.px,ey=tgt[1]-S.py,d=Math.hypot(ex,ey);if(d<6||stuck>.5)tgt=null;else{dx=ex/d;dy=ey/d}}
  const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
  const sp=(K.ShiftLeft||K.ShiftRight?230:150)*dt,nx=S.px+dx*sp,ny=S.py+dy*sp,ox=S.px,oy=S.py;
  if(!blocked(nx,S.py))S.px=Math.max(16,Math.min(944,nx));if(!blocked(S.px,ny))S.py=Math.max(16,Math.min(584,ny));
  stuck=tgt&&Math.hypot(S.px-ox,S.py-oy)<sp*.2?stuck+dt:0;
  updateNpcs(dt);
}
export function near(){let b=null,bd=1e9;
  for(const o of OBJ){const d=Math.hypot(o.x-S.px,o.y-S.py);if(d<60&&d<bd){bd=d;b=o}}
  for(const n of npcs){if(n.gone)continue;const d=Math.hypot(n.x-S.px,n.y-S.py);if(d<52&&d<bd){bd=d;b={x:n.x,y:n.y,l:'Talk to '+n.n,a:()=>{say(n.n+': '+talk(n.n,S.day,S.t>1080));const k=n.n+S.day;if(!S.talked[k]){S.talked[k]=1;S.rel++}}}}}
  return b}
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const sky=()=>{const t=S.t,d=[142,197,255],u=[255,154,107],n=[11,16,48];return 'rgb('+(t<1020?d:t<1110?mix(d,u,(t-1020)/90):t<1200?mix(u,n,(t-1110)/90):n)+')'};
function person(g,x,y,c,b=0,skin='#d9b08c',hair='#2a2018'){const w=Math.sin(b)*3;
  g.fillStyle='#0005';g.beginPath();g.ellipse(x,y+17,12,4,0,0,7);g.fill();
  R(g,x-5,y+4,4,13+w*.4,'#2b2f3d');R(g,x+1,y+4,4,13-w*.4,'#2b2f3d');
  R(g,x-8,y-9,16,15,c);R(g,x-11,y-8+w*.3,3,12,c);R(g,x+8,y-8-w*.3,3,12,c);
  g.fillStyle=skin;g.beginPath();g.arc(x,y-14,6.5,0,7);g.fill();g.fillStyle=hair;g.beginPath();g.arc(x,y-16,6.8,3.2,6.2);g.fill()}
const plant=(g,x,y)=>{R(g,x-6,y,12,10,'#7a5a3a');g.fillStyle='#2f8a4b';[[0,-6],[-6,-2],[6,-2],[0,-12]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,6,0,7);g.fill()})};
function grid(g,x,y,w,h,st,c){g.strokeStyle=c;g.lineWidth=1;g.beginPath();for(let i=x;i<=x+w;i+=st){g.moveTo(i,y);g.lineTo(i,y+h)}for(let j=y;j<=y+h;j+=st){g.moveTo(x,j);g.lineTo(x+w,j)}g.stroke()}
export function draw(g,K,hl){
  R(g,0,0,960,600,'#262a36');
  R(g,10,10,620,410,'#8c95a6');grid(g,10,10,620,410,40,'#0000001a');R(g,638,10,312,195,'#a08d74');R(g,638,213,312,207,'#7f8aa0');grid(g,638,213,312,207,40,'#0000001a');
  R(g,10,428,295,162,'#d9dcda');grid(g,10,428,295,162,30,'#0002');R(g,313,428,172,162,'#e7edf0');grid(g,313,428,172,162,24,'#0002');R(g,493,428,457,162,'#a99f8d');
  R(g,60,300,150,90,'#5b6b8a22');R(g,720,520,90,60,'#7a2a3a55');
  for(let x=40;x<620;x+=110){R(g,x-2,9,84,14,'#1c202b');R(g,x,11,80,10,sky())}
  g.fillStyle='#ffffffb0';g.font='600 11px sans-serif';[['OPEN OFFICE',20,40],['MANAGER',650,28],['MEETING ROOM',650,228],['KITCHEN',20,446],['WC',325,446],['RECEPTION',505,446],['EXIT',584,592]].forEach(([t,x,y])=>g.fillText(t,x,y));
  const j=fx.jit>0?Math.sin(performance.now()/90)*3:0;
  DESKS.forEach(([x,y],i)=>{const on=S.t<1080&&i<5;R(g,x+2,y+3,60,34,'#0003');R(g,x,y,60,34,'#b78d5c');R(g,x,y+30,60,4,'#9a7248');R(g,x+17,y+3,26,16,'#10131a');R(g,x+19,y+5,22,12,on?'#5b94d6':'#1c2430');if(on){g.fillStyle='#5b94d633';g.fillRect(x+8,y+19,44,6)}R(g,x+10,y+23,30,7,'#dcdcdc');R(g,x+46,y+20,8,10,'#f2f2f2');g.fillStyle='#e8e0d0';g.beginPath();g.arc(x+6,y+24,3,0,7);g.fill();g.fillStyle='#2d3340';g.beginPath();g.arc(x+30+j,y+52,10,0,7);g.fill();R(g,x+22+j,y+38,16,6,'#2d3340')});
  R(g,692,64,110,40,'#0003');R(g,690,60,110,40,'#6b4a30');R(g,700,66,26,14,'#10131a');R(g,682,284,170,70,'#0003');R(g,680,280,170,70,'#c9b79a');[[700,290],[740,290],[780,290],[700,326],[740,326],[780,326]].forEach(([x,y])=>R(g,x,y,22,14,'#2d3340'));
  R(g,40,450,150,26,'#b9bcc0');R(g,52,454,24,14,'#2b2b30');R(g,250,440,26,40,'#e8e8ea');R(g,254,446,18,6,'#c9ced2');R(g,660,500,150,30,'#6b4a30');R(g,545,320,22,24,'#bdbdbd');R(g,380,432,30,12,'#a9c6d8');R(g,780,208,60,6,'#fafafa');
  [[30,50],[610,50],[30,405],[610,405],[960-35,185],[498,445]].forEach(([x,y])=>plant(g,x,y));
  for(const n of npcs)if(!n.gone)person(g,n.x,n.y,n.c,n.b);
  if(fx.shadow>0){g.fillStyle='#000c';g.beginPath();g.ellipse(930,330,10,34,0,0,7);g.fill()}
  if(ent.on){const p=Math.sin(performance.now()/160);g.fillStyle='#000';g.beginPath();g.ellipse(ent.x,ent.y-8,11,30+p*2,0,0,7);g.fill();g.fillStyle='#d22';g.fillRect(ent.x-5,ent.y-30,3,2);g.fillRect(ent.x+2,ent.y-30,3,2)}
  person(g,S.px,S.py,'#e8e8ee',performance.now()/90*(K.KeyW||K.KeyA||K.KeyS||K.KeyD||K.ArrowUp||K.ArrowDown||K.ArrowLeft||K.ArrowRight||tgt?1:0),'#c89d78');
  if(hl){const q=.5+.5*Math.sin(performance.now()/200);g.strokeStyle='rgba(255,212,121,'+(.55+q*.4)+')';g.lineWidth=2;g.beginPath();g.arc(hl.x,hl.y,16+q*3,0,7);g.stroke();
    g.font='600 12px sans-serif';const w=g.measureText(hl.l).width+16;g.fillStyle='#000c';g.fillRect(hl.x-w/2,hl.y-44,w,20);g.fillStyle='#ffd479';g.textAlign='center';g.fillText(hl.l,hl.x,hl.y-30);g.textAlign='left'}
}
