// Sonidos emparejados con el video del usuario (correlación espectral contra los audios reales de la app)
(()=>{
const cache={};
const play=(f,v)=>{try{if(typeof S!=='undefined'&&!S.sound)return;let a=cache[f];if(!a){a=cache[f]=new Audio('snd/'+f)}const c=a.cloneNode();c.volume=v||.8;c.play().catch(()=>{})}catch{}};
window.sfx=play;
// tap en tabs/botones
document.addEventListener('pointerdown',e=>{
  const t=e.target.closest&&e.target.closest('[data-a]');
  if(!t)return;
  const a=t.dataset.a;
  if(a==='sbcat'||a==='sbmode'||a==='sbpick')return;
  if(t.closest('#sbc2')||t.closest('#sbs'))return;
  play('tap.mp3',.7);
},true);
// slider: tick al cambiar de valor
let lastQ=null;
document.addEventListener('pointermove',e=>{
  if(!(e.buttons&1)||!e.target.closest)return;
  if(e.target.closest('#sbs')&&typeof SB!=='undefined'&&SB.q!==lastQ){lastQ=SB.q;play('carouseltick.wav',.6)}
},true);
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#sbs')){lastQ=null}},true);
// carrusel: swipe al cambiar de pack
let lastIdx=null;
new MutationObserver(()=>{
  if(typeof SB!=='undefined'){if(lastIdx!==null&&SB.idx!==lastIdx&&document.getElementById('sbc2'))play('swipe.m4a',.8);lastIdx=SB.idx}
  const sh=document.getElementById('sheet');
  if(sh&&!sh._s){sh._s=1;play('toggleon.mp3',.8)}
}).observe(document.body,{childList:true,subtree:true});
// cierre de hoja
const oc=window.closeSheet;
document.addEventListener('click',e=>{const sh=document.getElementById('sheet');if(sh&&e.target===sh)play('toggleoff.mp3',.8)},true);
})();
