// Pantalla completa: Android/Chrome (Fullscreen API al primer toque) y iPhone (aviso para "Añadir a pantalla de inicio")
(()=>{
const standalone=window.navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
if(standalone)return;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
// Android / navegadores con Fullscreen API
if(!ios&&document.documentElement.requestFullscreen){
  const go=()=>{try{document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}catch(e){}document.removeEventListener('click',go,true)};
  document.addEventListener('click',go,true);
}
// iPhone: Safari no permite pantalla completa desde la página; hay que instalarla en la pantalla de inicio
if(ios){
  try{if(localStorage.getItem('a2hs_dismissed')==='1')return}catch(e){}
  const b=document.createElement('div');
  b.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom) + 12px);z-index:9999;padding:12px 14px;border-radius:16px;background:rgba(30,22,80,.96);border:1px solid rgba(160,130,255,.5);color:#fff;font:500 13px/1.35 Manrope,system-ui,sans-serif;display:flex;gap:10px;align-items:center;box-shadow:0 8px 30px rgba(0,0,0,.5)';
  b.innerHTML='<div style="flex:1">For full screen: tap <b>Share</b> <span style="display:inline-block;transform:translateY(2px)">⬆︎</span> then <b>Add to Home Screen</b>, and open it from the icon.</div><button style="flex:none;width:30px;height:30px;border-radius:99px;background:rgba(255,255,255,.15);color:#fff;font-size:14px">✕</button>';
  b.querySelector('button').onclick=()=>{b.remove();try{localStorage.setItem('a2hs_dismissed','1')}catch(e){}};
  setTimeout(()=>document.body.appendChild(b),1500);
}
})();
