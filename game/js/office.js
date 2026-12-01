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
export function update(dt,K){
  let dx=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),dy=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);
  if(dx&&dy){dx*=.7;dy*=.7}const sp=(K.ShiftLeft?175:115)*dt,nx=S.px+dx*sp,ny=S.py+dy*sp;
  if(!blocked(nx,S.py))S.px=Math.max(16,Math.min(944,nx));if(!blocked(S.px,ny))S.py=Math.max(16,Math.min(584,ny));
  updateNpcs(dt);
}
export function near(){let b=null,bd=1e9;
  for(const o of OBJ){const d=Math.hypot(o.x-S.px,o.y-S.py);if(d<44&&d<bd){bd=d;b=o}}
  for(const n of npcs){if(n.gone)continue;const d=Math.hypot(n.x-S.px,n.y-S.py);if(d<38&&d<bd){bd=d;b={l:'Talk to '+n.n,a:()=>{say(n.n+': '+talk(n.n,S.day,S.t>1080));const k=n.n+S.day;if(!S.talked[k]){S.talked[k]=1;S.rel++}}}}}
  return b}
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
function person(g,x,y,c,b=0,skin='#d9b08c'){g.fillStyle='#0004';g.beginPath();g.ellipse(x,y+13,11,4,0,0,7);g.fill();
  R(g,x-7,y-8+Math.sin(b),14,18,c);g.fillStyle=skin;g.beginPath();g.arc(x,y-13,6,0,7);g.fill();g.fillStyle='#2a2018';g.beginPath();g.arc(x,y-15,6,3.3,6.1);g.fill()}
export function draw(g,K){
  R(g,0,0,960,600,'#2b2f3a');
  R(g,10,10,620,410,'#8a93a1');R(g,638,10,312,195,'#9a8a76');R(g,638,213,312,207,'#7f8aa0');R(g,10,428,295,162,'#d8dbd9');R(g,313,428,172,162,'#e6ecef');R(g,493,428,457,162,'#a39a8a');
  g.fillStyle='#fff6';g.font='11px sans-serif';[['OPEN OFFICE',20,28],['MANAGER',650,28],['MEETING ROOM',650,228],['KITCHEN',20,446],['WC',325,446],['RECEPTION',505,446],['EXIT',582,592]].forEach(([t,x,y])=>g.fillText(t,x,y));
  const j=fx.jit>0?Math.sin(performance.now()/90)*3:0;
  DESKS.forEach(([x,y],i)=>{R(g,x,y,60,34,'#b38a5b');R(g,x+18,y+4,24,14,'#10131a');R(g,x+20,y+6,20,10,S.t<1080&&i<5?'#4a82c2':'#1c2430');R(g,x+10,y+22,40,8,'#d6d6d6');g.fillStyle='#2d3340';g.beginPath();g.arc(x+30+j,y+52,9,0,7);g.fill()});
  R(g,690,60,110,40,'#6b4a30');R(g,680,280,170,70,'#c9b79a');R(g,40,450,150,26,'#b9bcc0');R(g,250,440,26,40,'#e8e8ea');R(g,660,500,150,30,'#6b4a30');R(g,545,320,22,24,'#bbb');R(g,380,432,30,10,'#9ab');R(g,780,208,60,6,'#fafafa');
  for(const n of npcs)if(!n.gone)person(g,n.x,n.y,n.c,n.b);
  if(fx.shadow>0){g.fillStyle='#000c';g.beginPath();g.ellipse(930,330,10,34,0,0,7);g.fill()}
  if(ent.on){const p=Math.sin(performance.now()/160);g.fillStyle='#000';g.beginPath();g.ellipse(ent.x,ent.y-8,11,30+p*2,0,0,7);g.fill();g.fillStyle='#d22';g.fillRect(ent.x-5,ent.y-30,3,2);g.fillRect(ent.x+2,ent.y-30,3,2)}
  person(g,S.px,S.py,'#e8e8ee',performance.now()/90*(K.KeyW||K.KeyA||K.KeyS||K.KeyD?1:0),'#c89d78');
}
