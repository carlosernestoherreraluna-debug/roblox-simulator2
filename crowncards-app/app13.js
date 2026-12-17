// Barra inferior igual a la real (captura del usuario): iconos rellenos, etiquetas finas, activo dorado, esquinas redondeadas. Inglés.
(()=>{
const G=c=>`<text x="12" y="20.2" text-anchor="middle" font-family="UIF" font-size="24" fill="currentColor" stroke="none">&#x${c};</text>`;
I.t_packs=G('e92b');I.t_star=G('e92e');I.t_box=G('e92a');I.t_gift=G('e92d');I.t_user=G('e92c');
TABS.splice(0,TABS.length,['home','PACKS','t_packs'],['rewards','REWARDS','t_star'],['inventory','INVENTORY','t_box'],['refer','REFER','t_gift'],['profile','PROFILE','t_user']);
const st=document.createElement('style');
st.textContent=`@font-face{font-family:UIF;src:url(assets/fonts/ui.ttf)}

.tabs{background:#0b0b1a!important;border-top:0!important;padding:14px 4px calc(env(safe-area-inset-bottom) + 20px)!important;border-radius:0 0 8px 8px}
.tabs button{gap:9px!important;font-size:11.5px!important;font-weight:300!important;letter-spacing:.2px;color:#7c7b86!important;padding:0!important}
.tabs button svg{width:32px;height:32px;color:inherit;overflow:visible}
.tabs button.on{color:#f0c880!important}
.tabs button.on svg{filter:none!important}
.tabs button[data-v="rewards"]::after{content:"1";top:0!important;left:auto!important;right:calc(50% - 26px);width:18px!important;height:18px!important;line-height:18px!important;font-size:12px!important;background:#e8554a!important;font-weight:500!important}
`;
document.head.appendChild(st);
if(typeof stack!=='undefined'&&stack.length===1&&stack[0]==='rewards')stack=['home'];
render();
})();
