// Animaciones del video: sobres extra al subir cantidad, números que suben, slider neón al arrastrar
(()=>{
const st=document.createElement('style');
st.textContent=`
@keyframes rollin{from{transform:translateY(55%);opacity:0;filter:blur(2px)}60%{opacity:1}to{transform:none;opacity:1;filter:none}}
.rolling{display:inline-block;animation:rollin .32s cubic-bezier(.2,.8,.25,1) both}
@keyframes cpin{from{opacity:0;transform:var(--t0)}to{opacity:1;transform:var(--t1)}}
.pk .xc{position:absolute;left:0;top:0;width:100%;z-index:-1;filter:brightness(.5) drop-shadow(0 14px 18px rgba(0,0,0,.5));transform:var(--t1);animation:cpin .38s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d)}
.pk .xc.old{animation:none}
@keyframes bump{0%{transform:translateX(-50%) scale(1)}40%{transform:translateX(-50%) scale(1.045)}100%{transform:translateX(-50%) scale(1)}}
@keyframes _x{}.od{position:relative;display:inline-block;overflow:hidden;vertical-align:bottom;line-height:1.3;height:1.3em}.od .odo{position:absolute;left:0;top:0}
#view,#sbs{-webkit-user-select:none;user-select:none}
#sbs{overflow:visible!important;background:rgba(48,46,84,.5)!important;border:1.5px solid rgba(255,255,255,.2)!important;box-shadow:inset 0 2px 8px rgba(0,0,0,.35)!important}
#sbs>div:nth-child(2){top:3px!important;bottom:3px!important;left:3px!important;width:calc((100% - 58px)*var(--p,0) + 32px)!important;border-radius:99px;background:linear-gradient(90deg,#2b1485 0%,#4a26d4 70%,#8656ff 100%)!important;box-shadow:inset 0 0 0 1.5px rgba(170,135,255,.9),inset 0 0 10px rgba(150,110,255,.55),0 0 14px 1px rgba(118,78,255,.65)!important;overflow:hidden}
#sbs>div:nth-child(3){top:3px!important;bottom:3px!important;width:48px!important;left:calc((100% - 58px)*var(--p,0) + 3px)!important;box-shadow:0 0 12px rgba(190,170,255,.45),0 3px 8px rgba(12,6,48,.5)!important}
#sbs{transition:box-shadow .25s,border-color .25s}
#sbs.drag{box-shadow:0 0 22px rgba(130,90,255,.55),inset 0 0 0 999px rgba(0,0,0,.2)!important;border-color:rgba(170,140,255,.7)!important}
#sbs>div:nth-child(2){box-shadow:0 0 18px 2px rgba(122,77,255,.7)}
#sbs>div:nth-child(3){transition:transform .22s,box-shadow .22s}
#sbs.drag>div:nth-child(3){transform:scale(1.14);box-shadow:0 0 20px 6px rgba(150,110,255,.85),0 3px 10px rgba(12,6,48,.45)!important}
.spk{position:absolute;width:3px;height:3px;border-radius:9px;background:#fff;box-shadow:0 0 6px 2px #b79cff;pointer-events:none;animation:spk .7s ease-out forwards}
@keyframes spk{from{opacity:1;transform:translate(0,0)}to{opacity:0;transform:translate(var(--x),var(--y))}}
`;
document.head.appendChild(st);

let prevQ=1,prevIdx=null,prevTxt={},dragging=false;
const targets=()=>{
  const o={};
  const lab=t=>[...document.querySelectorAll('#view div')].find(d=>d.children.length===0&&d.textContent.trim()===t);
  const mn=lab('Min Pull'),mx=lab('Max Pull');
  if(mn)o.min=mn.nextElementSibling;if(mx)o.max=mx.nextElementSibling;
  const b=document.querySelector('[data-a="sbbuy"]');if(b)o.buy=b;
  const nm=document.querySelector('[data-a="odds2"]');if(nm&&nm.previousElementSibling)o.name=nm.previousElementSibling;
  return o;
};
const wrapRoll=el=>{if(!el||!el.animate)return;el.animate([{transform:'translateY(40%)',opacity:0},{transform:'none',opacity:1}],{duration:340,easing:'cubic-bezier(.25,.9,.25,1)'})};
// odómetro por carácter: solo los dígitos que cambian suben; el contenedor (botón) no se mueve
const odo=(el,oldT)=>{
  const newT=el.textContent,off=newT.length-oldT.length;let idx=0;const made=[];
  const walk=n=>{
    if(n.nodeType===3){
      const t=n.nodeValue,f=document.createDocumentFragment();
      for(const ch of t){
        const i=idx++,o=oldT[i-off];
        if(ch===' '||o===ch){f.appendChild(document.createTextNode(ch));continue}
        const w=document.createElement('span');w.className='od';
        const nn=document.createElement('span');nn.className='odn';nn.textContent=ch;
        w.appendChild(nn);
        if(o!==undefined){const oo=document.createElement('span');oo.className='odo';oo.textContent=o;w.appendChild(oo)}
        made.push([w,nn,w.querySelector('.odo'),ch]);f.appendChild(w);
      }
      n.parentNode.replaceChild(f,n);
    }else[...n.childNodes].forEach(walk);
  };
  walk(el);
  made.forEach(([w,nn,oo,ch],k)=>{
    const d=k*22,o={duration:380,delay:d,easing:'cubic-bezier(.25,.9,.25,1)',fill:'both'};
    nn.animate([{transform:'translateY(110%)',opacity:0},{transform:'translateY(0)',opacity:1}],o);
    if(oo)oo.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-110%)',opacity:0}],o);
    setTimeout(()=>{if(w.isConnected)w.replaceWith(document.createTextNode(ch))},380+d+60);
  });
};
const afterRender=()=>{
  const sbs=document.getElementById('sbs');
  if(sbs){sbs.style.setProperty('--p',((SB.q-1)/9).toFixed(4));if(dragging)sbs.classList.add('drag')}
  const T=targets();
  for(const k in T){
    const t=T[k].textContent;
    if(prevTxt[k]!==undefined&&prevTxt[k]!==t){if(k==='max')wrapRoll(T[k]);else odo(T[k],prevTxt[k])}
    prevTxt[k]=t;
  }
  // sobres extra detrás del central
  const c=document.querySelector('#sbc2 .pk[data-k="0"]');
  if(c&&typeof SB!=='undefined'){
    const q=SB.q,n=Math.min(q-1,6),src=c.querySelector('img').getAttribute('src');
    const first=c.querySelector('img');
    for(let i=0;i<n;i++){
      const side=i%2?1:-1,lvl=Math.floor(i/2)+1;
      const x=side*(14+lvl*13),rot=side*(3+lvl*3.2),y=-lvl*2;
      const im=document.createElement('img');im.src=src;
      im.className='xc'+(i<prevQ-1&&prevIdx===SB.idx?' old':'');
      im.style.setProperty('--t1',`translate(${x}px,${y}px) rotate(${rot}deg) scale(${1-lvl*.03})`);
      im.style.setProperty('--t0',`translate(0,6px) rotate(0deg) scale(.92)`);
      im.style.setProperty('--d',(i*.03)+'s');
      c.insertBefore(im,first);
    }
    if(q!==prevQ&&prevIdx===SB.idx){const f=c.querySelector('img:not(.xc)');if(f){f.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:260,easing:'ease-out'})}}
    prevQ=q;prevIdx=SB.idx;
  }
};
const r1=render;
render=function(){r1();try{afterRender()}catch(e){console.error(e)}};
// chispas y estado neón al arrastrar
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#sbs')){dragging=true;const s=document.getElementById('sbs');if(s)s.classList.add('drag')}},true);
document.addEventListener('pointermove',e=>{
  if(!dragging)return;const s=document.getElementById('sbs');if(!s)return;
  if(Math.random()<.5){const r=s.getBoundingClientRect(),d=document.createElement('i');d.className='spk';
    d.style.left=Math.max(6,Math.min(r.width-6,e.clientX-r.left+(Math.random()*30-15)))+'px';d.style.top=(r.height/2+Math.random()*20-10)+'px';
    d.style.setProperty('--x',(Math.random()*30-15)+'px');d.style.setProperty('--y',(Math.random()*-26-4)+'px');s.appendChild(d);setTimeout(()=>d.remove(),750)}
},true);
const end=()=>{if(!dragging)return;dragging=false;const s=document.getElementById('sbs');if(s)s.classList.remove('drag');
  setTimeout(()=>{if(dragging||typeof SB==='undefined'||SB.q<=1)return;const p=catPacks()[SB.idx];if(p&&S.bal<p.p*100*SB.q){SB.q=1;render()}},1100)};
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
// primer estado
prevTxt={};afterRender();
})();
