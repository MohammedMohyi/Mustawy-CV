export const $=id=>document.getElementById(id);
let st;
export function say(t,ms=3800){const e=$('say');e.textContent=t;e.hidden=false;clearTimeout(st);st=setTimeout(()=>e.hidden=true,ms)}
export function prompt(t){const e=$('prompt');e.textContent=t?'[E] '+t:'';e.hidden=!t}
export const fmt=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
