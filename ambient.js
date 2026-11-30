'use strict';
(() => {
 const scene=document.querySelector('.ambient-scene');
 const flight=document.querySelector('.ambient-flight');
 if(!scene||!flight)return;
 const desktop=matchMedia('(min-width:541px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let timer;
 function active(){return desktop.matches&&!reduced.matches&&!document.hidden;}
 function dropCoin(){
  if(!active())return;
  const plane=flight.getBoundingClientRect(),game=document.querySelector('.game-shell').getBoundingClientRect();
  const x=plane.left+plane.width*.60,y=plane.top+plane.height*.78;
  if(x<0||x>innerWidth||(x>game.left-40&&x<game.right+40))return;
  const coin=document.createElement('span');coin.className='ambient-coin';
  coin.style.left=x+'px';coin.style.top=y+'px';coin.style.setProperty('--coin-drift',(Math.random()*60-30)+'px');
  const face=document.createElement('img');face.src='assets/lucky-coin-painted.png';face.alt='';face.width=34;face.height=34;coin.append(face);scene.append(coin);
  coin.addEventListener('animationend',()=>coin.remove(),{once:true});
 }
 function refresh(){
  clearInterval(timer);document.documentElement.classList.toggle('ambient-paused',!active());
  if(active())timer=setInterval(dropCoin,340);
  else scene.querySelectorAll('.ambient-coin').forEach(c=>c.remove());
 }
 desktop.addEventListener('change',refresh);reduced.addEventListener('change',refresh);
 document.addEventListener('visibilitychange',refresh);window.addEventListener('pagehide',()=>clearInterval(timer));
 window.addEventListener('pageshow',refresh);refresh();
})();
