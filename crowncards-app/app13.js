// Barra inferior igual a la real (captura del usuario): iconos rellenos, etiquetas finas, activo dorado, esquinas redondeadas. Inglés.
(()=>{
const F='fill="currentColor" stroke="none"';
const star=(cx,cy,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.5:r;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(2)+' '+(cy+rr*Math.sin(a)).toFixed(2)}return `<path ${F} stroke-linejoin="round" d="${d}Z"/>`};
I.t_packs=`<rect ${F} x="3" y="4.5" width="10" height="14" rx="2.2" transform="rotate(-9 8 11.5)"/><rect ${F} x="10.2" y="5.8" width="10" height="14.5" rx="2.2" transform="rotate(11 15.2 13)"/>`;
I.t_star=star(12.6,9.2,8.4)+star(5.6,19.2,3.4)+star(17.4,19.4,3.4);
I.t_box=`<path ${F} fill-rule="evenodd" d="M3.2 3h17.6c.7 0 1.2.5 1.2 1.2v2.6c0 .7-.5 1.2-1.2 1.2H3.2C2.5 8 2 7.5 2 6.8V4.2C2 3.5 2.5 3 3.2 3zM4 9.5h16v9.3c0 1.2-1 2.2-2.2 2.2H6.2C5 21 4 20 4 18.8zM9.2 11.8h5.6c.6 0 1 .4 1 1s-.4 1-1 1H9.2c-.6 0-1-.4-1-1s.4-1 1-1z"/>`;
I.t_gift=`<path ${F} fill-rule="evenodd" d="M12 7.2C11 4.6 9 3 7.6 3.7 6.4 4.3 6.6 6 8 7H3.8C2.8 7 2 7.8 2 8.8v2.2h8.9V7.2zm0 0C13 4.6 15 3 16.4 3.7c1.2.6 1 2.3-.4 3.3h4.2c1 0 1.8.8 1.8 1.8V11h-8.9V7.2zM3 12.4h7.9V21H5.2C4 21 3 20 3 18.8zm10.1 0H21v6.4c0 1.2-1 2.2-2.2 2.2h-5.7z"/>`;
I.t_user=`<circle cx="12" cy="12" r="9.6" fill="none" stroke="currentColor" stroke-width="1.7"/><circle ${F} cx="12" cy="9.6" r="3.6"/><path ${F} d="M5.2 18.6c1.2-3 3.7-4.4 6.8-4.4s5.6 1.4 6.8 4.4C17.2 20.3 14.8 21.4 12 21.4s-5.2-1.1-6.8-2.8z"/>`;
TABS.splice(0,TABS.length,['home','PACKS','t_packs'],['rewards','REWARDS','t_star'],['inventory','INVENTORY','t_box'],['refer','REFER','t_gift'],['profile','PROFILE','t_user']);
const st=document.createElement('style');
st.textContent=`
.tabs{background:#0b0b1a!important;border-top:0!important;padding:14px 4px calc(env(safe-area-inset-bottom) + 20px)!important;border-radius:0 0 8px 8px}
.tabs button{gap:9px!important;font-size:11.5px!important;font-weight:300!important;letter-spacing:.2px;color:#7c7b86!important;padding:0!important}
.tabs button svg{width:28px;height:28px;color:inherit}
.tabs button.on{color:#f0c880!important}
.tabs button.on svg{filter:none!important}
.tabs button[data-v="rewards"]::after{content:"1";top:0!important;left:auto!important;right:calc(50% - 26px);width:18px!important;height:18px!important;line-height:18px!important;font-size:12px!important;background:#e8554a!important;font-weight:500!important}
`;
document.head.appendChild(st);
if(typeof stack!=='undefined'&&stack.length===1&&stack[0]==='rewards')stack=['home'];
render();
})();
