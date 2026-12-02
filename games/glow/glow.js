/* Glow — bend one beam of light with a limited number of mirrors and light every bulb. */
const N=7,C=80,OX=46,W=OX+N*C+8,H=N*C+8,$=id=>document.getElementById(id),K=(x,y)=>x+','+y;
const cv=$('board'),g=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1);
cv.width=W*dpr;cv.height=H*dpr;
const inside=(x,y)=>x>=0&&y>=0&&x<N&&y<N,turn=(d,m)=>m==='/'?[-d[1],-d[0]]:[d[1],d[0]];
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* beam simulation: returns the polyline (in cell units) and the set of lit bulbs */
function trace(P,mir){
  let x=0,y=P.row,d=[1,0];const pts=[[-.4,y+.5]],seen=new Set(),lit=new Set();
  for(let i=0;i<300;i++){
    const k=K(x,y)+d;if(seen.has(k))break;seen.add(k);
    if(P.wallSet.has(K(x,y))){pts.push([x+.5-d[0]*.5,y+.5-d[1]*.5]);break}
    pts.push([x+.5,y+.5]);if(P.bulbSet.has(K(x,y)))lit.add(K(x,y));
    const m=mir.get(K(x,y));if(m)d=turn(d,m);
    x+=d[0];y+=d[1];if(!inside(x,y)){pts.push([x+.5-d[0]*.5,y+.5-d[1]*.5]);break}
  }
  return{pts,lit};
}

/* puzzle generator: walk a random path with k turns, put the mirrors there, scatter bulbs on the path and decoy walls off it */
function make(seed){
  const r=rng(seed);
  for(let tries=0;tries<3000;tries++){
    const row=1+Math.floor(r()*(N-2)),turns=3+(r()<.5?1:0);let x=0,y=row,d=[1,0],ok=true;
    const used=new Set([K(x,y)]),sol=new Map(),path=[[x,y]];
    for(let k=0;k<turns&&ok;k++){
      const L=1+Math.floor(r()*3);
      for(let s=0;s<L&&ok;s++){x+=d[0];y+=d[1];if(!inside(x,y)||used.has(K(x,y)))ok=false;else{used.add(K(x,y));path.push([x,y])}}
      if(!ok)break;
      const opts=['/','\\'].filter(m=>{const n=turn(d,m),nx=x+n[0],ny=y+n[1];return inside(nx,ny)&&!used.has(K(nx,ny))});
      if(!opts.length){ok=false;break}
      const m=opts[Math.floor(r()*opts.length)];sol.set(K(x,y),m);d=turn(d,m);
    }
    while(ok){x+=d[0];y+=d[1];if(!inside(x,y))break;if(used.has(K(x,y)))ok=false;else{used.add(K(x,y));path.push([x,y])}}
    if(!ok||path.length<13)continue;
    const free=path.filter(([a,b])=>!sol.has(K(a,b))&&!(a===0&&b===row)).sort(()=>r()-.5);
    const bulbs=free.slice(0,3+(r()<.5?1:0)),cells=[];
    for(let a=0;a<N;a++)for(let b=0;b<N;b++)if(!used.has(K(a,b)))cells.push([a,b]);
    const walls=cells.sort(()=>r()-.5).slice(0,6);
    const P={row,limit:turns,sol,bulbs,walls,bulbSet:new Set(bulbs.map(b=>K(...b))),wallSet:new Set(walls.map(w=>K(...w)))};
    if(trace(P,sol).lit.size===bulbs.length)return P;
  }
  const P={row:3,limit:0,sol:new Map(),bulbs:[[3,3]],walls:[[5,1]]};P.bulbSet=new Set(['3,3']);P.wallSet=new Set(['5,1']);return P;
}

/* ---------- game state ---------- */
let P,mir,T,lit,t0=0,won=false,hints=0,reveal=0,mode='daily',label='',parts=[],toastT;
const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
function start(m){
  mode=m;const seed=m==='daily'?today():Math.floor(Math.random()*1e9);
  P=make(seed);mir=new Map();won=false;hints=0;t0=0;parts=[];$('win').hidden=true;
  label=m==='daily'?'Daily · '+new Date().toLocaleDateString(undefined,{day:'numeric',month:'short'}):'Practice';
  $('mode').textContent=label;$('daily').classList.toggle('on',m==='daily');$('practice').classList.toggle('on',m!=='daily');update();
}
function update(){T=trace(P,mir);lit=T.lit;reveal=performance.now();
  $('mc').textContent=mir.size+'/'+P.limit;$('bc').textContent=lit.size+'/'+P.bulbs.length;
  if(!won&&lit.size===P.bulbs.length&&t0)win();}
function say(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1600)}
let ac;function beep(f,d=.12,v=.06){try{ac=ac||new AudioContext();const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f;a.gain.setValueAtTime(v,ac.currentTime);a.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(a).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function win(){
  won=true;const sec=Math.round((performance.now()-t0)/1000),tm=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),stars=hints?'★★☆':'★★★';
  $('stars').textContent=stars;$('res').textContent=tm+' · '+mir.size+' mirrors'+(hints?' · '+hints+' hint'+(hints>1?'s':''):'');
  $('win').hidden=false;[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.25,.08),i*110));
  P.bulbs.forEach(([x,y])=>{for(let i=0;i<26;i++){const a=Math.random()*6.28,s=1+Math.random()*3;parts.push({x:OX+x*C+C/2,y:y*C+C/2+4,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1})}});
  $('share').onclick=()=>{const txt='Glow '+label+' '+stars+' ⏱ '+tm+' · '+mir.size+' mirrors 💡\n'+location.href.split('?')[0];(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>say('Copied!'),()=>say(txt))};
}
/* ---------- input ---------- */
cv.addEventListener('pointerdown',e=>{
  if(won)return;const r=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*W/r.width-OX)/C),y=Math.floor(((e.clientY-r.top)*H/r.height-4)/C);
  if(!inside(x,y))return;const k=K(x,y);
  if(P.wallSet.has(k)||P.bulbSet.has(k)){say(P.wallSet.has(k)?'Walls cannot hold mirrors':'Bulbs cannot hold mirrors');beep(150);return}
  if(!t0)t0=performance.now();const m=mir.get(k);
  if(!m){if(mir.size>=P.limit){say('No mirrors left — remove one first');beep(150);return}mir.set(k,'/')}else if(m==='/')mir.set(k,'\\');else mir.delete(k);
  beep(m?420:560,.08);update();
});
$('reset').onclick=()=>{if(won)return;mir=new Map();update()};
$('daily').onclick=()=>start('daily');$('practice').onclick=()=>start('practice');$('next').onclick=()=>start('practice');
$('hint').onclick=()=>{if(won)return;if(!t0)t0=performance.now();
  const miss=[...P.sol].find(([k,m])=>mir.get(k)!==m);if(!miss)return;
  if(!mir.has(miss[0])&&mir.size>=P.limit){const bad=[...mir.keys()].find(k=>!P.sol.has(k))||[...mir.keys()][0];mir.delete(bad)}
  mir.set(miss[0],miss[1]);hints++;say('Hint: a mirror was placed for you');update()};
setInterval(()=>{if(t0&&!won){const s=Math.round((performance.now()-t0)/1000);$('time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}},500);
/* ---------- drawing ---------- */
function glowDot(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c.replace('A',a));q.addColorStop(1,c.replace('A',0));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function frame(now){
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);const t=now/1000;
  for(let x=0;x<N;x++)for(let y=0;y<N;y++){const px=OX+x*C,py=4+y*C,k=K(x,y);
    g.fillStyle=(x+y)%2?'#0d1428':'#0a1022';g.beginPath();g.roundRect(px+2,py+2,C-4,C-4,10);g.fill();
    if(P.wallSet.has(k)){g.fillStyle='#1c2438';g.beginPath();g.roundRect(px+6,py+6,C-12,C-12,8);g.fill();g.strokeStyle='#2c3756';g.lineWidth=2;g.stroke();g.strokeStyle='#36426a';g.beginPath();g.moveTo(px+18,py+C-18);g.lineTo(px+C-18,py+18);g.stroke()}}
  // lamp
  const ly=4+P.row*C+C/2;glowDot(OX-20,ly,46,'rgba(255,214,120,A)',.6+.1*Math.sin(t*5));g.fillStyle='#ffd678';g.beginPath();g.arc(OX-22,ly,11,0,7);g.fill();g.fillStyle='#ffd678';g.beginPath();g.moveTo(OX-12,ly-9);g.lineTo(OX+2,ly);g.lineTo(OX-12,ly+9);g.fill();
  // beam (draws itself in)
  const pts=T.pts.map(([a,b])=>[OX+a*C,4+b*C]);let tot=0;const segs=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);segs.push(l);tot+=l}
  let left=tot*Math.min(1,(performance.now()-reveal)/420);
  [['#3fd5ff',9,.28],['#aef3ff',4,.95],['#ffffff',1.6,1]].forEach(([c,w,a])=>{g.strokeStyle=c;g.globalAlpha=a;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';let rem=left;g.beginPath();g.moveTo(...pts[0]);
    for(let i=1;i<pts.length&&rem>0;i++){const f=Math.min(1,rem/segs[i-1]);g.lineTo(pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f);rem-=segs[i-1]}g.stroke();g.globalAlpha=1});
  // mirrors
  mir.forEach((m,k)=>{const[x,y]=k.split(',').map(Number),cx=OX+x*C+C/2,cy=4+y*C+C/2,s=C*.34;g.fillStyle='#17306055';g.beginPath();g.roundRect(OX+x*C+4,4+y*C+4,C-8,C-8,10);g.fill();
    g.strokeStyle='#eaf6ff';g.lineWidth=7;g.lineCap='round';g.shadowColor='#7fe3ff';g.shadowBlur=14;g.beginPath();if(m==='/'){g.moveTo(cx-s,cy+s);g.lineTo(cx+s,cy-s)}else{g.moveTo(cx-s,cy-s);g.lineTo(cx+s,cy+s)}g.stroke();g.shadowBlur=0});
  // bulbs
  P.bulbs.forEach(([x,y])=>{const cx=OX+x*C+C/2,cy=4+y*C+C/2,on=lit.has(K(x,y));
    if(on){glowDot(cx,cy,58+4*Math.sin(t*4+x),'rgba(255,200,90,A)',.75);g.fillStyle='#fff3c4';g.strokeStyle='#ffb43a'}else{g.fillStyle='#161d33';g.strokeStyle='#4a5680'}
    g.lineWidth=3;g.beginPath();g.arc(cx,cy,17,0,7);g.fill();g.stroke();g.fillStyle=on?'#ffb43a':'#2c3556';g.fillRect(cx-7,cy+15,14,6)});
  parts=parts.filter(p=>p.l>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.l-=.014;g.fillStyle='rgba(255,215,120,'+p.l+')';g.beginPath();g.arc(p.x,p.y,2.6,0,7);g.fill()});
  requestAnimationFrame(frame);
}
start('daily');requestAnimationFrame(frame);
