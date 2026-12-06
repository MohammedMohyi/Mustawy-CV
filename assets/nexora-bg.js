/* NEXORA animated background: layered flowing gradient waves with a soft glow. */
(function(){
  'use strict';
  var root=document.documentElement;
  if(root.getAttribute('data-page')==='build')return;
  var cv=document.createElement('canvas');cv.id='nxbg';cv.setAttribute('aria-hidden','true');
  document.body.insertBefore(cv,document.body.firstChild);
  var ctx=cv.getContext('2d');if(!ctx)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W=0,H=0,DPR=1,t0=performance.now(),running=true,mx=.5,my=.5,sx=.5;
  /* y = base of wave (fraction of height), amp, wavelength, speed, phase, colour */
  var L=[
    {y:.58,a:46,l:1.15,s:.16,p:0,c:'99,102,241',al:.16},
    {y:.66,a:58,l:.85,s:-.12,p:1.7,c:'6,182,212',al:.14},
    {y:.74,a:40,l:1.4,s:.2,p:3.1,c:'139,92,246',al:.15},
    {y:.82,a:52,l:.95,s:-.1,p:4.6,c:'99,102,241',al:.18},
    {y:.9,a:34,l:1.25,s:.14,p:5.9,c:'6,182,212',al:.2}
  ];
  function size(){DPR=Math.min(window.devicePixelRatio||1,1.5);W=window.innerWidth;H=window.innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);if(reduce)draw(0);}
  function draw(t){
    var dark=root.getAttribute('data-theme')==='dark',s=t/1000,i,x,k;
    ctx.clearRect(0,0,W,H);
    sx+=(mx-sx)*.04;
    /* soft glows */
    var gl=[[.15+.05*Math.sin(s*.12),.1,.6,'99,102,241',dark?.26:.17],[.9,.2+.05*Math.cos(s*.1),.5,'6,182,212',dark?.17:.12]];
    for(i=0;i<gl.length;i++){var b=gl[i],R=Math.max(W,H)*b[2],g=ctx.createRadialGradient(b[0]*W,b[1]*H,0,b[0]*W,b[1]*H,R);g.addColorStop(0,'rgba('+b[3]+','+b[4]+')');g.addColorStop(1,'rgba('+b[3]+',0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
    var step=Math.max(8,Math.round(W/160));
    for(k=0;k<L.length;k++){
      var w=L[k],base=w.y*H+(my-.5)*18*(k+1)/L.length,amp=w.a*(.85+.25*Math.sin(s*.3+k)),wl=w.l*W;
      ctx.beginPath();ctx.moveTo(0,H);
      for(x=0;x<=W+step;x+=step){
        var ph=(x/wl)*6.283+s*w.s*6.283*.5+w.p+(sx-.5)*1.2;
        var y=base+Math.sin(ph)*amp+Math.sin(ph*2.1+s*.4+k)*amp*.28;
        ctx.lineTo(x,y);
      }
      ctx.lineTo(W,H);ctx.closePath();
      var gr=ctx.createLinearGradient(0,base-amp,0,H);
      gr.addColorStop(0,'rgba('+w.c+','+(w.al*(dark?1.25:1))+')');gr.addColorStop(1,'rgba('+w.c+',0)');
      ctx.fillStyle=gr;ctx.fill();
      /* crest line */
      ctx.beginPath();
      for(x=0;x<=W+step;x+=step){
        var p2=(x/wl)*6.283+s*w.s*6.283*.5+w.p+(sx-.5)*1.2;
        var y2=base+Math.sin(p2)*amp+Math.sin(p2*2.1+s*.4+k)*amp*.28;
        if(x===0)ctx.moveTo(x,y2);else ctx.lineTo(x,y2);
      }
      ctx.strokeStyle='rgba('+w.c+','+(dark?.42:.3)+')';ctx.lineWidth=1.25;ctx.stroke();
    }
  }
  var last=0;
  function loop(now){if(!running)return;requestAnimationFrame(loop);if(now-last<30)return;last=now;draw(now-t0);}
  size();
  window.addEventListener('resize',function(){clearTimeout(size._t);size._t=setTimeout(size,150);});
  window.addEventListener('pointermove',function(e){mx=e.clientX/Math.max(1,W);my=e.clientY/Math.max(1,H);},{passive:true});
  document.addEventListener('visibilitychange',function(){running=!document.hidden;if(running&&!reduce)requestAnimationFrame(loop);});
  if(!reduce)requestAnimationFrame(loop);
  document.addEventListener('nexora:theme',function(){if(reduce)draw(0);});
})();
