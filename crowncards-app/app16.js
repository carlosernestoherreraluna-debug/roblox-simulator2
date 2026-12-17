// Amigos, Añadir amigos, Regalos (Send/Received/Sent), elegir sobre y "Gift sent" — según el video del usuario, en inglés y USD
(()=>{
if(!S.gsent)S.gsent=[];
if(!I.lock)I.lock='<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>';
const st=document.createElement('style');
st.textContent=`
.gs-sheet{margin:-14px -16px 0;padding:14px 20px 26px;min-height:84vh;background:linear-gradient(180deg,#6b3fd4 0%,#3a2290 22%,#1d1450 55%,#14103a);border-radius:24px 24px 0 0}
.gs-top{display:flex;align-items:center;gap:10px;margin-top:6px}
.gs-top .t{flex:1;font-size:22px;font-weight:600;letter-spacing:-.2px}
.gs-top.c .t{text-align:center;font-size:19px}
.gs-x{width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,.15);display:grid;place-items:center;font-size:16px}
.gs-seg{display:flex;margin-top:16px;padding:4px;border-radius:99px;border:1.5px solid rgba(255,255,255,.18);background:rgba(20,10,60,.35)}
.gs-seg button{flex:1;height:36px;border-radius:99px;font-size:14px;font-weight:500;color:#d8cffa}
.gs-seg button.on{background:linear-gradient(180deg,#d9c9ff,#b79cff);color:#2a1a66}
.gs-in{display:flex;align-items:center;gap:10px;margin-top:16px;height:46px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#b5acdc}
.gs-in input{flex:1;background:none;border:0;outline:0;color:#fff;font-size:15px;min-width:0}
.gs-in.f{border-color:#e8c27a}
.gs-card{display:flex;align-items:center;gap:12px;padding:14px;border-radius:14px;margin-top:16px;background:linear-gradient(110deg,#8a4de8,#5f3ae0 55%,#4258d6);border:1px solid rgba(255,255,255,.25);text-align:left;width:100%}
.gs-ico{width:34px;height:34px;border-radius:99px;display:grid;place-items:center;background:#2fcf6e;flex:none}
.gs-h{font-size:14px;font-weight:600;margin:20px 0 8px;color:#e8e2ff}
.gs-row{display:flex;align-items:center;gap:12px;width:100%;padding:8px 0;text-align:left}
.gs-av{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;font-size:13px;font-weight:600;background:#5b30d6;flex:none}
.gs-grid{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.gs-pk{width:calc(50% - 5px);padding:10px 6px 12px;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(10,8,30,.5);text-align:center}
.gs-pk img{height:104px;object-fit:contain;margin:0 auto;display:block}
.gs-chips{display:flex;gap:8px;overflow-x:auto;margin:14px -20px 0;padding:0 20px;scrollbar-width:none}
.gs-chips button{flex:none;height:34px;padding:0 16px;border-radius:99px;font-size:13px;border:1.5px solid rgba(255,255,255,.2)}
.gs-chips button.on{background:rgba(255,255,255,.12);border-color:#dccfff}
.gs-empty{text-align:center;color:#a99fe0;font-size:14px;margin-top:34px}
.gs-done{position:absolute;inset:0;z-index:40;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;animation:f .2s}
.gs-done .box{width:100%;padding:12px 22px 30px;border-radius:26px 26px 0 0;text-align:center;background:linear-gradient(180deg,#5a35c8,#2b1a74 45%,#161040);border-top:1px solid rgba(190,160,255,.5);animation:gsup .42s cubic-bezier(.2,.9,.25,1.05)}
@keyframes gsup{from{transform:translateY(100%)}to{transform:none}}
@keyframes gspop{0%{transform:scale(.5) translateY(30px);opacity:0}60%{transform:scale(1.08)}100%{transform:none;opacity:1}}
.gs-done .pk{width:150px;margin:6px auto 0;animation:gspop .6s .15s cubic-bezier(.2,.9,.3,1.2) both;filter:drop-shadow(0 16px 22px rgba(0,0,0,.55))}
.bd-card{margin:22px 14px 0}
.fr-pill{display:flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:99px;font-size:14px;font-weight:500;background:linear-gradient(180deg,#8f6bff,#6a3df0);border:1px solid rgba(255,255,255,.25)}
`;
document.head.appendChild(st);

const AV={mufasa:'#5b30d6',pou:'#0a7a2a'};
const av=n=>`<span class="gs-av" style="background:${AV[n]||'#5b30d6'}">${n.slice(0,2).toUpperCase()}</span>`;
const me=()=>(S.name||'player').toLowerCase().replace(/\W/g,'');
// ---- Amigos
const oldProfile=V.profile;
V.profile=()=>{
  const h=oldProfile();if(PF.tab!=='friends')return h;
  const a=h.indexOf('<div class="body"');if(a<0)return h;
  const seg=h.slice(a,h.indexOf('<div style="display:flex;margin:14px 14px 0;padding:6px')+0);
  const segEnd=h.indexOf('</div></div>',h.indexOf('data-a="pftab" data-v="chat"'))+12;
  const bump=friendsTab();const card=bump.slice(0,bump.indexOf('<div style="display:flex;justify-content:flex-end'));
  const content=`${card}<div style="display:flex;align-items:center;gap:8px;margin:22px 14px 0"><span style="flex:1;font-size:17px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">All friends</span><button class="fr-pill" data-a="gifts">${ic('gift',15)}Gifts</button><button class="fr-pill" data-a="addfr">${ic('users',15)}Add friends</button></div>
  <div style="display:flex;align-items:center;gap:12px;margin:18px 14px 0">${av('mufasa').replace('gs-av','gs-av" style="width:40px;height:40px;border-radius:11px;background:#5b30d6;font-size:14px').replace('style="background:#5b30d6"','')}<div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:600">mufasa</div><div style="font-size:12px;color:#a99cff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Counts toward the goal from tomo…</div></div><button data-a="gpick" data-v="mufasa" style="width:36px;height:36px;border-radius:99px;border:1.5px solid rgba(255,255,255,.5);display:grid;place-items:center;background:rgba(255,255,255,.06)">${ic('gift',16)}</button><button data-a="toast" data-v="Bump sent" style="display:flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);font-size:14px">${ic('lock',13)}Bump</button></div>`;
  return h.replace(/(data-v="chat"[\s\S]*?<\/button>)<\/div>[\s\S]*$/,(m,g)=>g+'</div>'+content+'</div>');
};
// ---- Añadir amigos (hoja)
const qr=()=>{let s='',r=7;const seed=[...me()].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);let x=seed;const n=21;const rnd=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296};
  const f=(i,j)=>(i<7&&j<7)||(i<7&&j>=n-7)||(i>=n-7&&j<7);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){let on;if(f(i,j)){const a=i<7?i:i-(n-7),b=j<7?j:j-(n-7);on=(a===0||a===6||b===0||b===6||(a>=2&&a<=4&&b>=2&&b<=4))}else on=rnd()>.5;if(on)s+=`<rect x="${j}" y="${i}" width="1.02" height="1.02"/>`}
  return `<svg viewBox="0 0 21 21" width="56" height="56" fill="#111">${s}</svg>`};
ACTS.addfr=()=>{sheet(`<div class="gs-sheet" style="min-height:0;background:linear-gradient(180deg,#1b1740,#100d2c)"><div class="gs-top"><div class="t">Add friends</div><button class="gs-x" data-a="closesheet">✕</button></div>
 <div class="gs-in" style="margin-top:18px">@<input id="afu" placeholder="Type the exact username"></div>
 <button data-a="afsend" style="display:block;width:100%;height:44px;margin-top:8px;border-radius:12px;background:rgba(255,255,255,.14);color:#c5c3d6;font-size:15px">Send friend request</button>
 <div class="gs-h" style="margin-top:24px;font-size:16px">Add me</div>
 <div style="display:flex;gap:14px;align-items:center"><div style="width:62px;height:62px;border-radius:10px;background:#fff;display:grid;place-items:center">${qr()}</div><div><div style="font-size:15px;font-weight:500">@${me()}</div><button data-a="toast" data-v="Link copied" style="display:flex;align-items:center;gap:6px;margin-top:8px;height:30px;padding:0 12px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px">${ic('share',12)}Share link</button></div></div>
 <img src="web/ui/invite-banner.png" style="width:100%;margin-top:18px;border-radius:10px;display:block"></div>`)};
ACTS.afsend=()=>{const i=document.getElementById('afu');const v=i&&i.value.trim();if(!v){toast('Type a username');return}closeSheet();toast('Friend request sent to @'+v)};
// ---- Regalos
const KNOWN=['mufasa'];
const shx=(title,inner,back)=>{
  const html=`<div style="display:flex;align-items:center;gap:10px;margin-top:10px">${back?`<button data-a="${back}" style="width:38px;height:38px;border-radius:99px;background:rgba(255,255,255,.14)">${ic('back',18)}</button>`:''}<div style="flex:1;font-size:${back?20:24}px;font-weight:600;${back?'text-align:center':''}">${title}</div><button data-a="closesheet" style="width:38px;height:38px;border-radius:99px;background:rgba(255,255,255,.14);font-size:18px">✕</button></div>${inner}`;
  const cur=document.querySelector('#sheet .pfs');const had=!!cur;
  if(cur){cur.innerHTML=html}else{sh8(title,inner,back)}
  const s=document.querySelector('#sheet .pfs');if(s)s.className='gs-sheet pfs';
  const t=document.querySelector('#sheet .pfs > div');if(t){t.className='gs-top'+(back?' c':'');}
  const b=document.querySelector('#sheet .sheet');if(b&&had)b.style.animation='none';
};
const sentRow=g=>`<div style="display:flex;align-items:center;gap:12px;padding:12px;margin-top:10px;border-radius:14px;background:rgba(10,8,30,.5);border:1px solid rgba(255,255,255,.1)"><img src="${g.img}" style="width:42px;height:56px;object-fit:contain"><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${g.n}</div><div style="font-size:12px;color:#b6aae8;margin-top:3px">To @${g.to} · ${g.t}</div></div><b style="font-size:14px;color:#cdbdff">$${mxf(g.v)}</b></div>`;
const sendList=q=>{
  const res=q?[q].concat(KNOWN.filter(k=>k.includes(q)&&k!==q)):[];
  return q?res.map(r=>`<button class="gs-row" data-a="gpick" data-v="${r}" style="margin-top:8px">${av(r)}<span style="flex:1;font-size:15px;font-weight:500">@${r}</span><span style="color:#cbbff5">›</span></button>`).join(''):`<button class="gs-card" data-a="toast" data-v="Link copied — share it anywhere"><span class="gs-ico">${ic('share',18)}</span><span style="flex:1"><b style="font-size:15px;display:block">Send a gift to anyone</b><span style="font-size:12px;color:#e6dcff">Share it by SMS, email or other apps.</span></span><span>›</span></button>
  <div class="gs-h">Friends</div>${KNOWN.map(k=>`<button class="gs-row" data-a="gpick" data-v="${k}">${av(k)}<span style="flex:1;font-size:15px;font-weight:500">${k}</span><span style="color:#cbbff5">›</span></button>`).join('')}`};
const giftSheet2=()=>{
  const tab=PF.gt;const q=(PF.gu||'').trim().toLowerCase();
  let body='';
  if(tab==='send'){
    body=`<div style="display:flex;align-items:center;margin-top:22px"><div style="flex:1"><div style="font-size:26px;font-weight:600">Who's it for?</div><div style="font-size:12.5px;color:#d3c8ff;margin-top:4px">Gifts left today: 10</div></div><img src="${IMG('images_giftbox.webp')}" style="width:74px;margin:-8px 0 -10px"></div>
    <div class="gs-in" id="gsin">${ic('search',17)}<input id="gus" value="${PF.gu||''}" placeholder="Search by username" autocomplete="off" autocapitalize="off"></div><div id="gres">${sendList(q)}</div>`;
  }else if(tab==='recv'){body=`<div class="gs-empty">No gifts yet.</div>`}
  else body=S.gsent.length?S.gsent.slice().reverse().map(sentRow).join(''):`<div class="gs-empty">No gifts yet.</div>`;
  shx('Gifts',`<div class="gs-seg">${[['send','Send'],['recv','Received'],['sent','Sent']].map(t=>`<button class="${tab===t[0]?'on':''}" data-a="gtab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`);
};
ACTS.gifts=()=>{PF.gt='send';PF.gu='';giftSheet2()};
ACTS.gtab=v=>{PF.gt=v;giftSheet2()};
ACTS.gclr=()=>{PF.gu='';giftSheet2()};
let gT=null;
document.addEventListener('input',e=>{if(e.target&&e.target.id==='gus'){PF.gu=e.target.value;clearTimeout(gT);gT=setTimeout(()=>{const r=document.getElementById('gres');if(!r)return;const q=(PF.gu||'').trim().toLowerCase();r.innerHTML=sendList(q);const f=document.getElementById('gsin');if(f)f.classList.toggle('f',!!q)},2000)}});
// ---- Elegir sobre
const packCats=['baseball','one_piece','pokemon','watches','basketball','football','sneakers','handbags','ice-fishing'];
const packGrid=()=>{const cats=['all'].concat(packCats);const q=(PF.gq||'').toLowerCase();
  const L=PACKS.filter(p=>(PF.gc==='all'||p.c===PF.gc)&&(!q||p.n.toLowerCase().includes(q))).sort((a,b)=>a.p-b.p||packCats.indexOf(a.c)-packCats.indexOf(b.c));
  return L.map(p=>`<button class="gs-pk" data-a="gsel" data-v="${p.id}"><img src="${IMG(p.i)}"><div style="font-size:13px;font-weight:600;margin-top:8px">${p.n}</div><div style="font-size:13px;color:#b9a8ff;margin-top:4px;font-weight:600">$${mxf(p.p*100)}</div></button>`).join('')};
const packSheet2=()=>{
  const cats=['all'].concat(['baseball','one_piece','pokemon','watches','basketball','football','sneakers','handbags','ice-fishing']).filter(c=>c==='all'||PACKS.some(p=>p.c===c));
  const nm=c=>c==='all'?'All':((RC.find(x=>x.id===c)||{}).n||c);
  const q=(PF.gq||'').toLowerCase();
  const L=PACKS.filter(p=>(PF.gc==='all'||p.c===PF.gc)&&(!q||p.n.toLowerCase().includes(q))).sort((a,b)=>a.p-b.p||cats.indexOf(a.c)-cats.indexOf(b.c));
  shx('Choose a pack',`<div style="display:flex;align-items:center;gap:12px;margin-top:16px;padding:10px 12px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08)">${av(PF.to).replace('gs-av','gs-av" style="width:34px;height:34px').replace(/style="background:[^"]*"/,'')}<span style="flex:1"><span style="display:block;font-size:11px;color:#cbbff5">To</span><b style="font-size:15px">@${PF.to}</b></span><button data-a="gifts" style="font-size:13px;color:#e6dcff">Change</button></div>
   <div class="gs-in" style="margin-top:12px">${ic('search',17)}<input id="gpq" value="${PF.gq||''}" placeholder="Search packs" autocomplete="off"></div>
   <div class="gs-chips">${cats.map(c=>`<button class="${PF.gc===c?'on':''}" data-a="gcat" data-v="${c}">${nm(c)}</button>`).join('')}</div>
   <div class="gs-grid" id="ggrid">${packGrid()}</div>`,'gifts');
};
ACTS.gpick=v=>{PF.to=v;PF.gq='';PF.gc='all';packSheet2()};
ACTS.gcat=v=>{PF.gc=v;packSheet2()};
let pT=null;
document.addEventListener('input',e=>{if(e.target&&e.target.id==='gpq'){PF.gq=e.target.value;clearTimeout(pT);pT=setTimeout(()=>{const g=document.getElementById('ggrid');if(g)g.innerHTML=packGrid()},450)}},true);
// ---- Enviar → "Gift sent"
ACTS.gsel=v=>{
  const p=PACKS.find(x=>x.id===v);const cost=p.p*100;
  if(S.bal<cost){closeSheet();ACTS.insuf&&ACTS.insuf(cost-S.bal);return}
  S.bal-=cost;S.spent+=cost;
  S.gsent.push({id:Date.now(),to:PF.to,n:p.n,img:IMG(p.i),v:cost,t:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'})});
  save();refreshBal();snd('buy');closeSheet();
  const d=document.createElement('div');d.className='gs-done';d.id='gsdone';
  d.innerHTML=`<div class="box"><div class="grab" style="width:44px;height:5px;border-radius:9px;background:rgba(255,255,255,.25);margin:0 auto 10px"></div><img class="pk" src="${IMG(p.i)}"><div style="font-size:22px;font-weight:700;margin-top:14px">Gift sent</div><div style="font-size:15px;color:#d6cbff;margin-top:6px">Gift sent to <b style="color:#fff">@${PF.to}</b></div><div style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;padding:8px 16px;border-radius:99px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)"><span style="font-size:13px;color:#cbbff5">${p.n}</span><b style="font-size:16px;color:#ffd27a">$${mxf(cost)}</b></div><button data-a="gdone" style="display:block;width:100%;height:50px;margin-top:20px;border-radius:99px;font-size:16px;font-weight:600;color:#2a1a40;background:linear-gradient(90deg,#fff2d0,#ffd3a0 25%,#ffc7e8 55%,#b9a0ff)">Done</button><button data-a="gviewsent" style="margin-top:12px;font-size:14px;color:#cbbff5">View sent gifts</button></div>`;
  d.addEventListener('click',e=>{if(e.target===d)d.remove()});
  document.getElementById('app').appendChild(d);
};
ACTS.gdone=()=>{const d=document.getElementById('gsdone');if(d)d.remove();render()};
ACTS.gviewsent=()=>{const d=document.getElementById('gsdone');if(d)d.remove();PF.tab='friends';PF.gt='sent';render();giftSheet2()};
render();
})();
