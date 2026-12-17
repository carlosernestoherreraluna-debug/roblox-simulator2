// ---------- app11: zona del sobre (carrusel) + hoja "Modos del sobre" como las capturas del iPhone ----------
// Imágenes sacadas de las páginas guardadas por el usuario (carpeta web/). La barra de abajo y el slider no se tocan.
(()=>{
const ES=false; // la app va en inglés y dólares
const T=(es,en)=>ES?es:en;
// imagen del sobre por id (los slugs "sapphire"/"amethyst" vienen cruzados en los datos reales)
const PKIMG={'pok-mon-starter-pack':'starter','pok-mon-select-pack':'plus','pok-mon-basic-pack':'pro','pok-mon-signature-pack':'elite','pok-mon-bronze-pack':'bronze','pok-mon-silver-pack':'silver','pok-mon-gold-pack':'gold','pok-mon-sapphire-pack':'amethyst','pok-mon-amethyst-pack':'sapphire','pok-mon-ruby-pack':'ruby','pok-mon-emerald-pack':'emerald','pok-mon-diamond-pack':'diamond'};
const pimg=p=>PKIMG[p.id]?'web/packs/'+PKIMG[p.id]+'.webp':IMG(p.i);
const mod=(i,n)=>((i%n)+n)%n;

// ---- estilos nuevos ----
const css=document.createElement('style');css.textContent=`
.sheet.big{height:calc(100% - 64px);max-height:none;background:linear-gradient(180deg,#171635,#101026 40%);border-top:1px solid rgba(255,255,255,.14);border-radius:26px 26px 0 0;padding:10px 18px 120px;box-shadow:0 -10px 40px rgba(0,0,0,.5)}
.sheet.big .grab{width:44px;height:5px;background:rgba(255,255,255,.32);margin:0 auto 18px}
.sm-title{font-size:24px;font-weight:500;color:#fff;margin:0 0 14px}
.sm-info{display:flex;gap:12px;border-radius:14px;background:rgba(120,110,255,.12);padding:14px;margin-bottom:16px}
.sm-info b{display:block;font-size:15px;font-weight:600;color:#fff;margin-bottom:3px}
.sm-info span{font-size:13px;line-height:1.35;color:#c9c9dc}
.sm-modes{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sm-tile{position:relative;aspect-ratio:267/357;border-radius:16px;overflow:hidden;display:block;background:#222;border:0;padding:0;color:#fff}
.sm-tile img.art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sm-tile .lb{position:absolute;left:0;right:0;bottom:12px;text-align:center;white-space:nowrap;font-size:14px;font-weight:800;letter-spacing:.2px;text-shadow:0 2px 6px rgba(0,0,0,.55)}
.sm-tile.sel{outline:2px solid #f3efff;outline-offset:-2px}
.sm-tile .ck{position:absolute;top:6px;right:6px;width:24px;height:24px;border-radius:99px;background:#fff;color:#14122b;display:grid;place-items:center}
.sm-tmr{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);display:flex;gap:4px;align-items:center;font-size:11px;font-weight:700;color:#f6c070;background:rgba(15,15,45,.78);border:1px solid rgba(246,192,112,.5);border-radius:99px;padding:2px 8px;white-space:nowrap}
.sm-h2{font-size:24px;font-weight:500;color:#fff;margin:28px 0 4px}
.sm-sub{font-size:16px;color:#a8a8c0;margin-bottom:14px}
.sm-cats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.sm-cat{position:relative;aspect-ratio:260/325;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.09);padding:0;color:#fff;
 background:radial-gradient(circle at 50% 42%,rgba(190,70,200,.34),transparent 62%),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 7px),linear-gradient(180deg,#2c1d57,#17162f 75%);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding-bottom:12px}
.sm-cat img{position:absolute;left:50%;top:36%;width:58%;transform:translate(-50%,-50%);filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))}
.sm-cat .n{position:relative;font-size:13.5px;font-weight:700;line-height:1.2;text-align:center;white-space:nowrap;letter-spacing:-.1px}
.sm-cat .c{position:relative;font-size:13.5px;color:#a8a8c0}
.sm-cat.sel{border:2px solid #efe8ff;box-shadow:0 0 0 1px rgba(150,120,255,.6),0 0 20px rgba(150,110,255,.45)}
.sm-cat.lim{border:1.5px solid #c99a3c;background:radial-gradient(circle at 50% 42%,rgba(255,200,120,.2),transparent 60%),linear-gradient(180deg,#1b1a33,#0f0f22)}
.sm-cat.lim .bd{position:absolute;left:8px;top:8px;display:flex;gap:4px;align-items:center;font-size:11px;font-weight:700;letter-spacing:.3px;color:#f6c070;background:rgba(40,30,15,.75);border:1px solid rgba(246,192,112,.5);border-radius:99px;padding:3px 8px;z-index:2}
.sm-cat.lim .c{color:#f6c070;display:flex;gap:4px;align-items:center;font-weight:600}
.sm-float{position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom) + 26px);height:44px;display:flex;align-items:center;gap:12px;padding:0 6px 0 18px;border-radius:99px;background:linear-gradient(90deg,#1a1936,#232049);border:1px solid rgba(255,255,255,.16);color:#fff;font-size:17px;font-weight:500;box-shadow:0 8px 26px rgba(0,0,0,.55);z-index:40}
.sm-float i{width:34px;height:34px;border-radius:99px;background:#fff;color:#14122b;display:grid;place-items:center}
.sbstage{position:relative;height:410px;flex:none;overflow:hidden;touch-action:pan-y;cursor:grab}
.sbstage .pk{position:absolute;left:50%;top:22px;width:238px;height:341px;will-change:transform;pointer-events:none}
.sbstage .pk img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
`;
document.head.appendChild(css);

// ---- carrusel ----
const W=238,H=341,STEP=201;
const stageHTML=()=>{
 const L=catPacks();if(SB.idx>=L.length)SB.idx=0;const n=L.length;const circ=false;
 let h='<div id="sbc" style="display:none"></div><div class="sbstage" id="sbc2" style="background:radial-gradient(ellipse 85% 62% at 50% 50%,rgba(122,69,253,.52),rgba(60,30,150,.22) 50%,transparent 74%)">';
 for(let k=-2;k<=2;k++){
  const raw=SB.idx+k;if(!circ&&(raw<0||raw>=n))continue;const p=L[circ?mod(raw,n):raw];const c=k===0;
  const acc=p.acc||'#7a45fd';
  h+=`<div class="pk" data-k="${k}" style="z-index:${10-Math.abs(k)*2};transform:translateX(calc(-50% + ${k*STEP}px)) scale(${c?1:.55});opacity:${Math.abs(k)>1?0:1}">${c?`<span style="position:absolute;left:0;right:0;bottom:-34px;height:76px;background:radial-gradient(closest-side,${acc}70,transparent)"></span><span style="position:absolute;left:5%;right:5%;bottom:-18px;height:40px;background:radial-gradient(closest-side,rgba(0,0,0,.7),transparent)"></span>`:''}<img src="${pimg(p)}" style="filter:${c?'drop-shadow(0 24px 30px rgba(0,0,0,.6))':'brightness(.58) drop-shadow(0 24px 30px rgba(0,0,0,.6))'}"></div>`}
 // regalo (giveaway) y evento
 h+=`<div style="position:absolute;right:8px;top:4px;display:flex;flex-direction:column;align-items:center;gap:2px;z-index:20">
  <button data-a="sbfish" style="text-align:center"><div class="b" style="color:#7fd4ff;font-style:italic;font-size:15px;line-height:1;text-shadow:0 0 8px #1b6bff">ICE<br>FISHING</div><div id="sbt1" style="margin-top:3px;font-size:10px;font-weight:700;padding:2px 8px;border:1px solid rgba(255,255,255,.6);border-radius:99px;background:rgba(20,20,60,.8)">${hms(LIMEND-Date.now())}</div></button>
  <button data-a="go" data-v="giveaway" style="display:flex;flex-direction:column;align-items:center;width:84px;margin-top:6px"><img src="web/ui/fab-car.webp" style="width:76px;height:37px;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))"><img src="web/ui/fab-word.webp" style="width:70px;height:15px;object-fit:contain;margin-top:-3px"><span id="sbt2" style="transform:rotate(-3deg);margin-top:1px;border:1.5px solid #e9b84c;border-radius:99px;background:rgba(36,24,8,.88);padding:1px 7px;font-size:10px;font-weight:700;color:#ffdc7a;box-shadow:0 0 10px rgba(255,190,60,.55);white-space:nowrap">${gvs(GVEND-Date.now())}</span></button></div>`;
 return h+'</div>'};
const oldHome=V.home;
V.home=()=>{const h=oldHome();const a=h.indexOf('<div style="position:relative;height:410px;flex:none">');const b=h.indexOf('<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px">');if(a<0||b<0)return h;return h.slice(0,a)+stageHTML()+h.slice(b)};

// arrastre del carrusel
{let down=false,sx=0,dx=0,t0=0,box=null;
 const place=(drag)=>{if(!box)return;box.querySelectorAll('.pk').forEach(el=>{const k=+el.dataset.k;const r=k+drag/STEP;const ar=Math.min(1,Math.abs(r));el.style.transition='none';el.style.transform=`translateX(calc(-50% + ${r*STEP}px)) scale(${1-0.45*ar})`;el.style.opacity=Math.abs(r)>1.6?0:1;const im=el.querySelector('img');if(im)im.style.filter=(ar>0.02?`brightness(${1-0.42*ar}) `:'')+'drop-shadow(0 24px 30px rgba(0,0,0,.6))'})};
 document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#sbc2');if(!b||e.target.closest('button'))return;box=b;down=true;sx=e.clientX;dx=0;t0=Date.now()},true);
 document.addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;const n=catPacks().length;let sh=dx;if((dx>0&&SB.idx<=0)||(dx<0&&SB.idx>=n-1))sh=dx*.25;place(sh)},true);
 const end=e=>{if(!down)return;down=false;const v=dx/Math.max(1,Date.now()-t0);let d=0;if(Math.abs(dx)>STEP*0.28||Math.abs(v)>0.5)d=dx<0?1:-1;else if(Math.abs(dx)<6&&box){const r=box.getBoundingClientRect();const rel=e.clientX-(r.left+r.width/2);d=rel>W/2?1:rel<-W/2?-1:0}
  const L=catPacks();const n=L.length;let ni=SB.idx+d;ni=Math.max(0,Math.min(n-1,ni));box=null;if(ni!==SB.idx){SB.idx=ni;render()}else{render()}};
 document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true)}

// ---- hoja "Modos del sobre" ----
const CATN=ES?{'ice-fishing':'Pesca en hielo','pokemon':'Pokémon','basketball':'Baloncesto','watches':'Relojes','baseball':'Béisbol','football':'Fútbol americano','one_piece':'One Piece','sneakers':'Zapatillas','handbags':'Bolsos'}:{'ice-fishing':'Ice Fishing','pokemon':'Pokémon','basketball':'Basketball','watches':'Watches','baseball':'Baseball','football':'American Football','one_piece':'One Piece','sneakers':'Sneakers','handbags':'Handbags'};
const CATIMG={'pokemon':'web/cats/pokemon.webp','basketball':'web/cats/basketball.webp','watches':'web/cats/watches.webp','baseball':'web/cats/baseball.webp','football':'web/cats/football.webp','one_piece':'web/cats/one_piece.webp','sneakers':'web/cats/sneakers.webp','handbags':'web/cats/handbags.webp'};
const svgClock='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const svgFlame='<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-7 1-10z"/></svg>';
ACTS.sbcat=()=>{
 const left=Math.max(0,LIMEND-Date.now());
 const modes=[['packs',T('SOBRES','PACKS'),'web/modes/bag.webp',1],['fish',T('PESCA EN HIELO','ICE FISHING'),'',0],['fusion',T('FUSIÓN','FUSION'),'web/modes/fusion.webp',0],['match','MATCH','web/modes/match.webp',0]];
 const order=['ice-fishing','pokemon','basketball','watches','baseball','football','one_piece','sneakers','handbags'];
 const tile=m=>`<button class="sm-tile${m[3]?' sel':''}" data-a="sbmode" data-v="${m[0]}">${m[2]?`<img class="art" src="${m[2]}">`:`<div class="art" style="position:absolute;inset:0;background:linear-gradient(170deg,#1f58ff,#12a7b0 80%)"></div><img src="rpacks/ice-fishing-sardine-pack.webp" style="position:absolute;left:50%;top:8%;width:62%;transform:translateX(-50%) rotate(-8deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))"><span class="sm-tmr">${svgClock}${hms(left)}</span>`}${m[3]?'<span class="ck"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></span>':''}<span class="lb">${m[1]}</span></button>`;
 const cat=id=>{const n=PACKS.filter(p=>p.c===id).length;const lim=id==='ice-fishing';const nm=CATN[id]||id;
  const art=lim?`<img src="rpacks/ice-fishing-sardine-pack.webp" style="width:36%;top:47%;transform:translate(-50%,-50%) rotate(8deg)">`:`<img src="${CATIMG[id]||''}">`;
  return `<button class="sm-cat${lim?' lim':''}${SB.cat===id?' sel':''}" data-a="sbpick" data-v="${id}">${lim?`<span class="bd">${svgFlame}${T('LIMITADO','LIMITED')}</span>`:''}${art}<span class="n">${nm}</span><span class="c">${lim?svgClock+T('Termina en ','Ends in ')+Math.max(1,Math.ceil(left/36e5))+'h':n+T(' sobres',' packs')}</span></button>`};
 sheet(`<div class="sm-title" id="smtop">${T('Modos del sobre','Pack modes')}</div>
 <div class="sm-info"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8f86ff" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><div><b>${T('Cómo funcionan los modos del sobre','How pack modes work')}</b><span>${T('Cada modo del sobre abre un sobre de cartas real. Funciona igual que abrir un sobre normal, ¡pero con una revelación diferente!','Each pack mode opens a real card pack. It works just like a normal pack, but with a different reveal!')}</span></div></div>
 <div class="sm-modes">${modes.map(tile).join('')}</div>
 <div class="sm-h2" id="smcats">${T('Categorías','Categories')}</div><div class="sm-sub">${T('Elige una categoría para ver sus sobres','Pick a category to see its packs')}</div>
 <div class="sm-cats">${order.map(cat).join('')}</div>`);
 const bg=document.getElementById('sheet'),sh=bg&&bg.querySelector('.sheet');if(!sh)return;sh.classList.add('big');
 const fl=document.createElement('button');fl.className='sm-float';const ar=(up)=>`<i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${up?'<path d="M12 19V5M5 12l7-7 7 7"/>':'<path d="M12 5v14M5 12l7 7 7-7"/>'}</svg></i>`;
 const setFl=()=>{const down=sh.scrollTop>140;fl.innerHTML=(down?T('Modos del sobre','Pack modes'):T('Categorías','Categories'))+ar(down);fl.dataset.up=down?'1':''};
 setFl();sh.addEventListener('scroll',setFl);
 fl.addEventListener('click',e=>{e.stopPropagation();const t=fl.dataset.up?0:document.getElementById('smcats').offsetTop-70;sh.scrollTo({top:t,behavior:'smooth'})});
 bg.appendChild(fl)};
ACTS.sbmode=v=>{if(v==='packs'){closeSheet()}else if(v==='fish'){ACTS.sbpick('ice-fishing')}else if(v==='fusion'){ACTS.sbfus()}else{closeSheet();toast(T('Próximamente','Coming soon'))}};
// sin login: la app abre directo en Sobres
if(!S.logged){S.logged=true;save()}
if(typeof stack!=='undefined'&&(stack[0]==='login'||stack[0]==='welcome'))stack=['home'];
ACTS.signout=()=>{S.logged=true;save();stack=['home'];render()};
ACTS.guest=()=>{S.logged=true;save();stack=['home'];render()};
render();
})();
