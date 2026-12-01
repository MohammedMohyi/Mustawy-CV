import {S} from './state.js';
import {say,$,fmt} from './ui.js';
import {fx,snd,level} from './horror.js';
import {CLUES} from './story.js';
let cur=null,g={};
const MAIL=[['Your invoice is overdue','reply'],['WIN A FREE CRUISE!!!','spam'],['Meeting notes (FYI)','archive'],['Client: urgent quote needed','reply'],['Newsletter: Office Plants','archive'],['Re: Re: Re: Lunch?','archive'],['Verify your password now','spam']];
const LINES=['Quarterly revenue rose four percent across all regional offices.','Please review the attached figures before the board meeting tomorrow.','All incident logs must be filed before the building is locked.'];
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
export const open=()=>{S.view='desk';$('desk').hidden=false;cur=null;render()};
export const close=()=>{S.view='office';$('desk').hidden=true};
function finish(t){t.done=1;S.t+=t.cost;const ok=S.t<=t.due;S.perf+=ok?2:1;cur=null;say(ok?'Done: '+t.name+'.':'Done — but late: '+t.name+'.');render()}
export function render(){
  const s=$('scr');if(!s)return;
  if(!cur){s.innerHTML='<h3>Inbox — '+fmt(S.t)+'</h3>'+S.tasks.map((t,i)=>'<div class="task"><span>'+(t.done?'✔ ':'')+t.name+' <small>(due '+fmt(t.due)+')</small></span>'+(t.done?'':'<button data-t="'+i+'">Start</button>')+'</div>').join('');
    s.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>start(S.tasks[b.dataset.t]));return}
  const t=cur;
  if(t.type==='mail'){const m=g.m[g.i];s.innerHTML='<h3>'+t.name+' ('+(g.i+1)+'/3)</h3><p><b>'+m[0]+'</b></p>'+['reply','archive','spam'].map(a=>'<button data-a="'+a+'">'+a+'</button>').join('');
    s.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a===m[1]){if(++g.i>=3)finish(t);else render()}else{S.t+=5;say('Wrong call — you lose 5 minutes.')}})}
  else if(t.type==='type'){s.innerHTML='<h3>'+t.name+'</h3><p>Type this:</p><p><i>'+g.l+'</i></p><input id="ti" autocomplete="off">';const i=$('ti');i.focus();i.oninput=()=>{if(i.value.trim().toLowerCase()===g.l.toLowerCase())finish(t)}}
  else{s.innerHTML='<h3>'+t.name+'</h3><p>Click the slides in order: '+g.o.join(' → ')+'</p>'+g.s.map(x=>'<button data-s="'+x+'">'+x+'</button>').join('');
    s.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(b.dataset.s===g.o[g.i]){b.disabled=true;if(++g.i>=4)finish(t)}else{g.i=0;S.t+=5;say('Wrong order — start over.');render()}})}
}
function start(t){cur=t;g={i:0,m:sh(MAIL).slice(0,3),l:LINES[Math.floor(Math.random()*LINES.length)],o:['Title','Problem','Solution','Budget']};g.s=sh(g.o);render()}
export function frame(){const d=$('desk');d.classList.toggle('glitch',fx.glitch>0);$('phone').classList.toggle('ring',fx.ring>0)}
export function init(){
  $('back').onclick=close;
  $('notes').onclick=()=>{cur=null;$('scr').innerHTML='<h3>Documents</h3>'+(S.clues.length?S.clues.map(i=>'<p>'+CLUES[i]+'</p>').join(''):'<p>Nothing unusual. Yet.</p>')+'<button id="rb">Back</button>';$('rb').onclick=render};
  $('phone').onclick=()=>{if(fx.ring>0){fx.ring=0;const late=level()>.2;say(late?['"…don\'t leave your desk."','Breathing. Then: "He knows you are still here."','Static, and a voice that sounds like yours.'][Math.floor(Math.random()*3)]:'Dana: "Did you finish the report?"',5200);if(late){S.truth+=.5;S.san-=6}else S.rel+=.5}else say('No dial tone.')};
}
