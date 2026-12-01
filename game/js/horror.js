import {S} from './state.js';
import {say} from './ui.js';
export const ent={on:0,x:0,y:0};
export const fx={flick:0,shadow:0,jit:0,glitch:0,ring:0};
export const opt={vol:.6};
let ac,gain;
export const level=()=>Math.max(0,Math.min(1,(S.t-1050)/220+(S.day-1)*.12+(100-S.san)/220));
export function audio(){
  if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();
  const o=ac.createOscillator();gain=ac.createGain();o.type='sawtooth';o.frequency.value=46;gain.gain.value=0;o.connect(gain).connect(ac.destination);o.start();
}
export function snd(k){
  if(!ac||!opt.vol)return;const t=ac.currentTime,v=opt.vol;
  if(k==='ring'){[0,.25].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=d?480:440;g.gain.setValueAtTime(.12*v,t+d);g.gain.linearRampToValueAtTime(0,t+d+.22);o.connect(g).connect(ac.destination);o.start(t+d);o.stop(t+d+.25)});return}
  const o=ac.createOscillator(),g=ac.createGain();o.type=k==='hit'?'square':'sine';
  o.frequency.setValueAtTime(k==='hit'?90:70,t);o.frequency.exponentialRampToValueAtTime(30,t+.9);
  g.gain.setValueAtTime(.25*v,t);g.gain.exponentialRampToValueAtTime(.001,t+1);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1);
}
const WHISPER=['Did you hear that?','Someone is typing. The office is empty.','The elevator moved by itself.','Your name… from the dark corridor.','The lights are watching.'];
export function reset(){Object.assign(fx,{flick:0,shadow:0,jit:0,glitch:0,ring:0});ent.on=0}
export function tick(dt,h){
  for(const k in fx)fx[k]=Math.max(0,fx[k]-dt);
  if(gain)gain.gain.value=(.01+h*.1)*opt.vol;
  if(h>.05&&Math.random()<dt*h*.45){
    const e=Math.floor(Math.random()*6);
    if(e===0){fx.flick=1.4;snd('creak')}else if(e===1)fx.shadow=5;else if(e===2){fx.jit=4;snd('creak')}
    else if(e===3){fx.ring=14;snd('ring')}else if(e===4)fx.glitch=3;else say(WHISPER[Math.floor(Math.random()*WHISPER.length)]);
  }
  if(fx.ring>0&&Math.random()<dt*.35)snd('ring');
}
export function chase(dt,h){
  if(S.view!=='office'||h<.5){if(h<.4)ent.on=0;return 0}
  if(!ent.on){if(Math.random()<dt*.12){ent.on=1;ent.x=900;ent.y=500;snd('hit');say('Something is in the office with you.')}return 0}
  const dx=S.px-ent.x,dy=S.py-ent.y,d=Math.hypot(dx,dy)||1,sp=55+h*35;
  ent.x+=dx/d*sp*dt;ent.y+=dy/d*sp*dt;
  if(d<18){S.san-=35;S.px=560;S.py=520;ent.x=900;ent.y=80;snd('hit');say('It touched you. Everything goes cold.');return 1}
  return 0;
}
let dk;
export function dark(g,h){
  const a=Math.min(.94,h*.9)+(fx.flick>0&&Math.random()<.5?.4:0);if(a<.02)return;
  dk=dk||document.createElement('canvas');dk.width=960;dk.height=600;const d=dk.getContext('2d');
  d.fillStyle='rgba(3,4,12,'+a+')';d.fillRect(0,0,960,600);d.globalCompositeOperation='destination-out';
  const r=280-170*h,gr=d.createRadialGradient(S.px,S.py,12,S.px,S.py,r);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');
  d.fillStyle=gr;d.fillRect(0,0,960,600);g.drawImage(dk,0,0);
}
