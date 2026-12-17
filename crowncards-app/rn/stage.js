// Zona del carrusel de sobres (hecha a mano con las imágenes reales de los packs)
(function(){
 var PACKS=[['pok-mon-starter-pack','Pokémon Starter Pack'],['pok-mon-select-pack','Pokémon Plus Pack'],['pok-mon-basic-pack','Pokémon Pro Pack'],['pok-mon-signature-pack','Pokémon Elite Pack'],['pok-mon-bronze-pack','Pokémon Bronze Pack'],['pok-mon-silver-pack','Pokémon Silver Pack'],['pok-mon-gold-pack','Pokémon Gold Pack'],['pok-mon-sapphire-pack','Pokémon Amethyst Pack'],['pok-mon-amethyst-pack','Pokémon Sapphire Pack'],['pok-mon-ruby-pack','Pokémon Ruby Pack'],['pok-mon-emerald-pack','Pokémon Emerald Pack'],['pok-mon-diamond-pack','Pokémon Diamond Pack']];
 var N=PACKS.length,idx=0,drag=0,STEP=201,W=238,H=345,CY=327,CX=201;
 var root=null,items=[],titleEl=null,glow=null;
 function mod(i){return ((i%N)+N)%N}
 function build(){
  root=document.createElement('div');root.id='stage';root.style.cssText='position:absolute;left:0;top:0;width:402px;height:874px;z-index:1;pointer-events:none;overflow:hidden';
  glow=document.createElement('div');glow.style.cssText='position:absolute;left:-40px;top:60px;width:482px;height:560px;background:radial-gradient(ellipse at 50% 52%,rgba(110,60,255,.50) 0%,rgba(60,30,160,.28) 38%,rgba(12,11,28,0) 68%)';root.appendChild(glow);
  var hit=document.createElement('div');hit.style.cssText='position:absolute;left:0;top:110px;width:402px;height:440px;pointer-events:auto;touch-action:pan-y;cursor:grab';root.appendChild(hit);
  for(var k=-2;k<=2;k++){var im=document.createElement('img');im.draggable=false;im.style.cssText='position:absolute;left:'+(CX-W/2)+'px;top:'+(CY-H/2)+'px;width:'+W+'px;height:'+H+'px;will-change:transform;pointer-events:none;filter:drop-shadow(0 18px 22px rgba(0,0,0,.55))';root.appendChild(im);items.push({k:k,el:im})}
  titleEl=document.createElement('div');titleEl.style.cssText="position:absolute;left:36px;top:553px;width:330px;height:34px;background:#0c0b1c;color:#fff;font:600 24px/34px 'Manrope-SemiBold',Manrope,system-ui,sans-serif;text-align:center;display:none;pointer-events:none";root.appendChild(titleEl);
  var sx=0,down=false,t0=0;
  hit.addEventListener('pointerdown',function(e){down=true;sx=e.clientX;drag=0;t0=Date.now();hit.setPointerCapture(e.pointerId);hit.style.cursor='grabbing';e.stopPropagation()});
  hit.addEventListener('pointermove',function(e){if(!down)return;drag=(e.clientX-sx);layout(false);e.stopPropagation()});
  function end(e){if(!down)return;down=false;hit.style.cursor='grab';var v=drag/Math.max(1,Date.now()-t0);var d=Math.abs(drag)>STEP*0.28||Math.abs(v)>0.5?(drag<0?1:-1):0;if(Math.abs(drag)<6){var r=(e.clientX-hit.getBoundingClientRect().left-CX);d=r>W/2?1:r<-W/2?-1:0}idx=mod(idx+d);drag=0;layout(true);e&&e.stopPropagation()}
  hit.addEventListener('pointerup',end);hit.addEventListener('pointercancel',end);
  layout(false)}
 function layout(anim){
  var base=-drag/STEP;
  items.forEach(function(it){var pi=mod(idx+it.k);var r=it.k+(drag/STEP);var ar=Math.min(1,Math.abs(r));var sc=1-0.45*ar;var x=r*STEP;var op=Math.abs(r)>1.6?0:1;
   var el=it.el;if(el.dataset.p!==PACKS[pi][0]){el.src='../rpacks/'+PACKS[pi][0]+'.webp';el.dataset.p=PACKS[pi][0]}
   el.style.transition=anim?'transform .28s cubic-bezier(.2,.8,.2,1),opacity .2s':'none';el.style.opacity=op;el.style.zIndex=String(10-Math.round(Math.abs(r)*3));
   el.style.transform='translateX('+x+'px) scale('+sc+')';el.style.filter='drop-shadow(0 18px 22px rgba(0,0,0,.55)) brightness('+(1-0.35*ar)+')'});
  var show=idx!==0;titleEl.style.display=show?'block':'none';titleEl.textContent=PACKS[idx][1]}
 window.mountStage=function(P){if(!root)build();if(root.parentNode!==P)P.appendChild(root);else P.appendChild(root);
  // sube el regalo (giveaway) por encima del sobre
  [].forEach.call(P.querySelectorAll('div'),function(d){var bg=d.style&&d.style.background;if(bg&&bg.indexOf('giveaways')>-1){var a=d;for(var i=0;i<3&&a.parentElement&&a.parentElement!==P;i++)a=a.parentElement;a.style.zIndex='5';a.style.position=a.style.position||'relative'}})}
})();
