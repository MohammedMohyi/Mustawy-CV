import {S,fresh,save,load,has} from './state.js';
import {mkTasks,ENDS,pick} from './story.js';
import {$,say,prompt,fmt} from './ui.js';
import {level,tick,chase,dark,audio,reset,opt,fx} from './horror.js';
import * as O from './office.js';
import * as D from './desk.js';
import * as Title from './title.js';
const g=$('c').getContext('2d'),K={};let run=0,paused=0,last=0,tt=0,cur=null,seen=0;
const show=(id,v)=>$(id).hidden=!v;
function startDay(){
  S.tasks=mkTasks(S.day);S.t=540;S.px=100;S.py=168;S.over=0;seen=0;S.view='office';reset();O.resetNPCs();D.close();
  say('Day '+S.day+'. '+['Be on time. Be invisible.','The coffee machine is still broken. So are the rules.','Everyone is nervous today.'][S.day-1],5000);save();
}
function begin(newGame){audio();const hn=$('hint');hn.style.animation='none';void hn.offsetWidth;hn.style.animation='';if(newGame)fresh();else if(!load())fresh();O.resetNPCs();if(newGame)startDay();else if(S.view==='desk')D.open();show('menu',0);show('pause',0);run=1;paused=0}
function fade(f){const e=$('fade');e.style.opacity=1;setTimeout(()=>{f();e.style.opacity=0},800)}
function leave(){
  const open=S.tasks.filter(t=>!t.done).length;
  if(open){S.perf-=open;S.san-=5;say('You leave with '+open+' task(s) undone. The manager will hear about it.')}else S.perf+=1;
  run=0;const last=S.day>=3;
  $('et').textContent=last?'The last night':'End of day '+S.day;
  $('ep').textContent=last?'The doors close behind you.':'Performance '+S.perf+' · Trust '+S.rel+' · Clues '+S.clues.length+' · Sanity '+Math.round(S.san);
  show('end',1);$('enext').onclick=()=>{show('end',0);if(last||S.san<=0)return ending();S.day++;S.san=Math.min(100,S.san+20);fade(()=>{startDay();run=1})}
}
function ending(){const [t,p]=ENDS[pick(S)];$('et').textContent='ENDING — '+t;$('ep').textContent=p;show('end',1);$('enext').textContent='Main menu';$('enext').onclick=()=>{show('end',0);toMenu()}}
function toMenu(){run=0;$('desk').hidden=true;show('pause',0);show('menu',1);$('cont').disabled=!has();$('enext').textContent='Continue'}
O.hooks.sit=()=>{S.view='desk';D.open()};O.hooks.leave=leave;
addEventListener('keydown',e=>{K[e.code]=1;if(!run)return;
  if(e.code==='Escape'){paused=!paused;show('pause',paused)}
  if(paused)return;
  if(e.code==='Tab'){e.preventDefault();if(S.view==='desk')D.close();else if(cur&&cur.l==='Sit at your desk')D.open();else say('You need to be at your desk.')}
  if((e.code==='KeyE'||e.code==='Space')&&S.view==='office'&&cur){e.preventDefault();cur.a()}
  else if((e.code==='KeyE'||e.code==='Space')&&S.view==='desk'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();D.close()}});
$('c').addEventListener('pointerdown',e=>{if(!run||paused||S.view!=='office')return;const r=$('c').getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*600/r.height;if(cur&&Math.hypot(cur.x-x,cur.y-y)<30)cur.a();else O.setTarget(x,y)});
$('prompt').onclick=()=>{if(cur&&S.view==='office')cur.a()};
addEventListener('keyup',e=>K[e.code]=0);
$('new').onclick=()=>begin(1);$('cont').onclick=()=>begin(0);$('cont').disabled=!has();
$('vol').oninput=e=>opt.vol=+e.target.value;
$('resume').onclick=()=>{paused=0;show('pause',0)};$('save').onclick=()=>{save();say('Game saved.')};$('load').onclick=()=>{if(load()){O.resetNPCs();D.close();paused=0;show('pause',0);say('Game loaded.')}};$('tomenu').onclick=toMenu;
D.init();
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
  if(run&&!paused){
    S.t+=dt*1.2;const h=level();tick(dt,h);
    if(S.view==='office'){O.update(dt,K);cur=O.near();prompt(cur&&cur.l);if(chase(dt,h)&&S.san<=0){run=0;ending()}}
    else{prompt('');S.san-=dt*h*.6;D.frame();if(S.san<=0){run=0;ending()}}
    if(S.t>=1020&&!S.over&&S.tasks.some(t=>!t.done)){S.over=1;say('Overtime. Nobody leaves until the work is done.',5000)}
    if(S.t>=1020&&S.tasks.every(t=>t.done)&&!seen){seen=1;say('All done. Head for the exit — before the lights go.',5000)}
    if(S.t>=1440){say('You black out at your desk…');S.san-=25;leave()}
    if(S.view==='desk'&&Math.floor(S.t)!==tt){tt=Math.floor(S.t);D.render()}
    $('clock').textContent=fmt(S.t);$('day').textContent='Day '+S.day+'/3';$('san').style.width=Math.max(0,S.san)+'%';$('san').style.background=S.san>50?'#6fd3a0':S.san>25?'#e8c05a':'#e55';
    $('tasks').innerHTML=S.tasks.map(t=>'<li class="'+(t.done?'ok':'')+'">'+t.name+' · '+fmt(t.due)+'</li>').join('');
  }
  if(!run)Title.draw(g,ts/1000);else if(S.view==='office')O.draw(g,K,cur),dark(g,level());
}
requestAnimationFrame(loop);
