// CrownCards (réplica con datos falsos). Motor de apertura de sobres: el original de la app.
const $=(s,r=document)=>r.querySelector(s);
const IMG=n=>'img/'+(IMGMAP[n.replace(/\.[a-z0-9]+$/,'')]||n);
const RAR=['Common','Uncommon','Rare','Epic','Legendary','Grail'];
const POOLC=POOL.map(([r,n,f,v])=>({r,n,img:'cards/'+f+'.webp',v})).concat([{r:5,n:'PSA 10 Charizard',img:'img/mock_cardcharizard.webp',v:4200000},{r:5,n:'PSA 9 Blastoise',img:'img/mock_cardblastoise.webp',v:1800000}]);
const pickCard=(p,used=[])=>{const od=oddsFor(p);let t=od.reduce((a,b)=>a+b),x=Math.random()*t,r=0;for(;r<5&&x>od[r];r++)x-=od[r];if(typeof S!=='undefined'&&S.force!==undefined&&S.force!==null&&S.force!==''&&+S.force>=0)r=+S.force;
 const mv=(typeof S!=='undefined'&&+S.minval>0)?Math.round(+S.minval*100):0;
 let l=POOLC.filter(c=>c.r===r&&!used.includes(c.img));if(!l.length)l=POOLC.filter(c=>c.r===r);
 if(mv){let m=l.filter(c=>c.v>=mv);if(!m.length){m=POOLC.filter(c=>c.v>=mv&&c.r>=r);if(!m.length)m=POOLC.filter(c=>c.v>=mv);if(!m.length){const top=Math.max(...POOLC.map(c=>c.v));m=POOLC.filter(c=>c.v===top)}}l=m}
 const c=l[Math.floor(Math.random()*l.length)];const v=Math.round(c.v*(.9+Math.random()*.2));return Object.assign({},c,{v:mv?Math.max(v,Math.min(mv,c.v)):v})};
const CATS=[['all','All','images_categoryartall.webp'],['pokemon','Pokémon','images_categoryartpokemon.webp'],['sneakers','Sneakers','images_categoryartsneaker.webp'],['watches','Watches','images_categoryartwatch.webp'],['bags','Handbags','images_categoryartbag.webp'],['magic','Magic','images_categoryartmagic.webp'],['onepiece','One Piece','images_categoryartonepiece.webp'],['yugioh','Yu-Gi-Oh!','images_categoryartyugioh.webp'],['football','Football','images_categoryartfootball.webp']];
const PACKS=[
 {id:'mystery',n:'Mystery Pack',c:'all',p:25,i:'images_mysterypack.webp',tag:'HOT'},
 {id:'pk5',n:'Pokémon Starter Pack',c:'pokemon',p:5,i:'images_welcomepack_mysterypackpokemon.webp',tag:'NEW'},
 {id:'pk25',n:'Pokémon Bronze Pack',c:'pokemon',p:25,i:'images_rewardpackbronze.webp'},
 {id:'pk100',n:'Pokémon Gold Pack',c:'pokemon',p:100,i:'images_whatsnewmultipack.webp'},
 {id:'pkmyth',n:'Mythical Pack',c:'pokemon',p:2500,i:'mock_packmythical.webp',tag:'GRAIL'},
 {id:'hero',n:'Hero Pack',c:'pokemon',p:50,i:'images_packhero.webp'},
 {id:'sn',n:'Sneakers Starter Pack',c:'sneakers',p:10,i:'images_welcomepack_mysterypacksneakers.webp'},
 {id:'wa',n:'Watches Starter Pack',c:'watches',p:15,i:'images_welcomepack_mysterypackwatches.webp'},
 {id:'bg',n:'Handbags Starter Pack',c:'bags',p:15,i:'images_welcomepack_mysterypackhandbags.webp'},
 {id:'op',n:'One Piece Starter Pack',c:'onepiece',p:10,i:'images_welcomepack_mysterypackonepiece.webp'},
 {id:'fb',n:'Football Starter Pack',c:'football',p:10,i:'images_welcomepack_mysterypackfootball.webp'},
 {id:'bk',n:'Basketball Starter Pack',c:'all',p:10,i:'images_welcomepack_mysterypackbasketball.webp'},
 {id:'dia',n:'Diamond Pack',c:'all',p:1000,i:'images_rewardpackdiamond.webp',tag:'VIP'}];
const ODDS={0:[62,25,9,3.2,0.7,0.1],1:[40,32,17,8,2.6,0.4],2:[20,30,28,15,6,1],3:[8,20,30,24,15,3]};
const oddsFor=p=>{const b=ODDS[p.p<20?0:p.p<80?1:p.p<500?2:3];const k=Math.max(.01,+((typeof S!=='undefined'&&S.luck)||1));if(k===1)return b;const w=b.map((v,i)=>i?v*Math.pow(k,Math.min(i,3)):v);const t=w.reduce((a,c)=>a+c,0);return w.map(v=>Math.round(v/t*1000)/10)};
const TIERS=[['Bronze',0,'images_tierbronze.webp','images_avatarringbronze.webp'],['Silver',500,'images_tiersilver.webp','images_avatarringsilver.webp'],['Gold',5000,'images_tiergold.webp','images_avatarringgold.webp'],['Platinum',50000,'images_tierplatinum.webp','images_avatarringplatinum.webp'],['King',500000,'images_tierking.webp','images_avatarringking.webp']];
const SND={buy:'buypack.mp3',claim:'dailyclaim.mp3',dep:'depositsuccess.mp3',gain:'balancegain.m4a',ach:'achievement.m4a'};

// ---------- estado ----------
const KEY='cc_state_v2';
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch{}
S=Object.assign({logged:false,friends:[],reqs:[],gifts:[],locked:[],bal:25000000,bonus:2500,name:'Player',spent:0,inv:[],hist:[],sound:true,streak:2,claimed:'',spun:'',nid:1,ship:[],lang:'English',notif:true,limit:0},S||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const $$m=c=>'$'+(c/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const $$s=c=>'$'+Math.round(c/100).toLocaleString('en-US');
const tier=()=>{let t=0;TIERS.forEach((x,i)=>{if(S.spent/100>=x[1])t=i});return t};
function snd(k){if(!S.sound)return;try{const a=new Audio('snd/'+SND[k]);a.volume=.8;a.play().catch(()=>{})}catch{}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
const I={
 home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
 inv:'<rect x="5" y="7" width="14" height="14" rx="4"/><path d="M9 7V5a3 3 0 0 1 6 0v2M9 13h6"/>',
 gift:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9c-3 0-5-4-2-4 2 0 2 4 2 4zm0 0c3 0 5-4 2-4-2 0-2 4-2 4z"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 7M18 14c2.500.7 3.500 2.500 3.500 6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h3M3 10h18"/>',
 box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
 bank:'<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
 bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17h.01"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>',
 share:'<path d="M12 3v12M8 7l4-4 4 4M5 12v8h14v-8"/>',check:'<path d="M5 13l4 4 10-10"/>',lang:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 star:'<path d="M12 3l2.800 6 6.200.7-4.600 4.300 1.300 6.300L12 17l-5.700 3.300 1.300-6.300L3 9.700 9.200 9z"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.200"/>',
 history:'<path d="M3 12a9 9 0 1 0 3-6.700M3 4v5h5M12 8v4l3 2"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
};
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;

// ---------- piezas ----------
const balPill=()=>`<button class="pill" data-a="deposit"><img src="${IMG('images_coin.webp')}"><span id="balv">${$$m(S.bal)}</span><span class="plus">+</span></button>`;
const avatar=()=>`<button class="avatar" data-a="go" data-v="profile" style="background-image:url(${IMG(TIERS[tier()][3])});background-size:cover">${S.name[0].toUpperCase()}</button>`;
const topbar=(t,back)=>`<div class="top">${back?`<button class="back" data-a="back">${ic('back',20)}</button>`:''}<h1>${t}</h1><span class="sp"></span>${balPill()}</div>`;
function cardEl(c,extra=''){return `<div class="cc ${extra}" data-a="card" data-id="${c.id}"><img src="${c.img}"><div class="rr r${c.r}">${RAR[c.r]} · ${$$s(c.v)}</div></div>`}

// ---------- pantallas ----------
const V={};
V.home=()=>{
 const f=V.home.f||'all';const list=PACKS.filter(p=>f==='all'||p.c===f||p.c==='all'&&f==='all');
 return `<div class="top"><img src="${IMG('images_crownwordmark.webp')}" style="height:19px">${'<span class="sp"></span>'}${balPill()}${avatar()}</div>
 <div class="body"><div class="ban">${['christmasbanner','whatsnewturbomode','whatsnewmysterypack','whatsnewdailyrewards','whatsnewgiveaway','whatsnewfusion','whatsnewpowerhits','whatsnewvipranks'].map(n=>`<img src="${IMG('images_'+n+'.webp')}" data-a="go" data-v="events">`).join('')}</div>
 <div class="chips" style="margin-top:12px">${CATS.map(c=>`<button class="chip ${f===c[0]?'on':''}" data-a="cat" data-v="${c[0]}"><img src="${IMG(c[2])}">${c[1]}</button>`).join('')}</div>
 <h2>Packs <small>${list.length} available</small></h2>
 <div class="grid">${list.map(p=>`<button class="pack" data-a="pack" data-v="${p.id}">${p.tag?`<span class="tag">${p.tag}</span>`:''}<img class="pi" src="${IMG(p.i)}"><div class="nm">${p.n}</div><span class="price"><img src="${IMG('images_coin.webp')}">${$$s(p.p*100)}</span></button>`).join('')}</div></div>`};
V.inventory=()=>{
 const f=V.inventory.f??-1;const l=S.inv.filter(c=>f<0||c.r===f);const tot=S.inv.reduce((a,c)=>a+c.v,0);
 return `${topbar('Inventory')}<div class="body"><div class="card row"><div><div class="mut" style="font-size:12px;font-weight:700">Total value</div><div style="font-size:26px;font-weight:800">${$$m(tot)}</div></div><span class="sp"></span><div style="text-align:right"><div class="mut" style="font-size:12px;font-weight:700">${S.inv.length} cards</div><button class="btn sm" data-a="sellall" ${S.inv.length?'':'disabled'}>Sell all</button></div></div>
 <div class="chips" style="margin-top:10px"><button class="chip ${f<0?'on':''}" data-a="inf" data-v="-1">All</button>${RAR.map((r,i)=>`<button class="chip ${f===i?'on':''}" data-a="inf" data-v="${i}"><span class="r${i}">●</span>${r}</button>`).join('')}</div>
 ${l.length?`<div class="cgrid" style="margin-top:8px">${l.slice().reverse().map(c=>cardEl(c)).join('')}</div>`:`<div style="text-align:center;padding:60px 20px"><img src="${IMG('images_vaultedchest.webp')}" style="width:150px;margin:0 auto 12px"><div class="b" style="font-size:18px">Nothing here yet</div><div class="mut" style="margin:6px 0 16px">Open a pack to start your collection.</div><button class="btn sm" data-a="go" data-v="home" style="margin:0 auto">Open packs</button></div>`}</div>`};
const WP=[5,10,25,50,100];
const DAYS=[['coin',50],['coin',100],['giftbox',1],['coin',250],['coin',500],['giftbox',2],['rewardgoldchest',1000]];
V.rewards=()=>{
 const today=new Date().toDateString();const done=S.claimed===today;
 return `${topbar('Rewards')}<div class="body"><h2 style="margin-top:4px">Daily rewards <small>Day ${(S.streak%7)+1} of 7</small></h2>
 <div class="grid" style="grid-template-columns:repeat(4,1fr);gap:8px">${DAYS.map((d,i)=>`<div class="day ${i<S.streak%7?'cl':''} ${i===S.streak%7&&!done?'now':''}"><img src="${IMG('images_'+(d[0]==='coin'?'rewardcoin':d[0])+'.webp')}">${d[0]==='coin'?'$'+d[1]:'Gift'}<span>Day ${i+1}</span></div>`).join('')}</div>
 <button class="btn" style="margin-top:12px" data-a="claim" ${done?'disabled':''}>${done?'Come back tomorrow':'Claim daily reward'}</button>
 <h2>Spin the wheel</h2><div class="card"><div class="wheel"><div class="disc" id="wheel">${WP.map((w,i)=>`<span style="transform:rotate(${i*72+36}deg) translateY(-92px)">$${w}</span>`).join('')}</div><img class="ring" src="${IMG('images_spincircle.webp')}"><img class="ptr" src="${IMG('images_spinpointer.webp')}"></div><button class="btn" data-a="spin" ${S.spun===today?'disabled':''}>${S.spun===today?'Spin again tomorrow':'Free spin'}</button></div>
 <h2>Quests</h2>${[['Open 3 packs',Math.min(3,S.hist.length),3,'$10'],['Pull an Epic card',S.inv.some(c=>c.r>=3)?1:0,1,'$25'],['Deposit funds',S.spent>0?1:0,1,'Gift']].map(q=>`<div class="li"><div class="ic">${ic('star',20)}</div><div class="sp">${q[0]}<div class="sub">${q[1]}/${q[2]}</div><div class="bar" style="margin-top:6px"><i style="width:${q[1]/q[2]*100}%"></i></div></div><b>${q[3]}</b></div>`).join('')}
 <h2>Tier <small data-a="tiers" style="cursor:pointer">See ladder ›</small></h2>${tierCard()}</div>`};
function tierCard(){const t=tier(),nx=TIERS[t+1];const pr=nx?Math.min(1,(S.spent/100-TIERS[t][1])/(nx[1]-TIERS[t][1])):1;
 return `<div class="card row" data-a="tiers"><img src="${IMG(TIERS[t][2])}" style="width:60px"><div class="sp"><div class="b" style="font-size:17px">${TIERS[t][0]}</div><div class="mut" style="font-size:12px;margin:2px 0 6px">${nx?`${$$s(Math.max(0,nx[1]*100-S.spent))} more to ${nx[0]}`:'Max tier reached'}</div><div class="bar"><i style="width:${pr*100}%"></i></div></div></div>`}
const FAKE=[['LuckyRip','Gyarados VMAX',4],['CardKing','PSA 10 Charizard',5],['Maya','Rayquaza V',3],['Dex99','Eevee',2],['Neo','Rayquaza V',3],['Sofi','Gyarados VMAX',4]];
V.social=()=>`${topbar('Social')}<div class="body"><h2 style="margin-top:4px">Leaderboard <small>This week</small></h2><div class="card"><div class="pod"><div class="a2"><div class="face">M</div><b>Maya</b><div class="mut" style="font-size:12px">$48.2K</div></div><div class="a1"><div class="face" style="box-shadow:0 0 0 3px var(--gold)">C</div><b>CardKing</b><div class="mut" style="font-size:12px">$91.7K</div></div><div class="a3"><div class="face">N</div><b>Neo</b><div class="mut" style="font-size:12px">$31.4K</div></div></div>
 <div class="li"><b>4</b><div class="face" style="margin:0;width:34px;height:34px">D</div><div class="sp">Dex99</div><b>$22.8K</b></div><div class="li"><b>5</b><div class="face" style="margin:0;width:34px;height:34px">S</div><div class="sp">Sofi</div><b>$19.1K</b></div>
 <div class="li" style="border-color:#9a7bff"><b>—</b><div class="face" style="margin:0;width:34px;height:34px">${S.name[0]}</div><div class="sp">${S.name} (you)</div><b>${$$s(S.spent)}</b></div></div>
 <h2>Live pulls</h2>${FAKE.map(f=>`<div class="li"><div class="face" style="margin:0;width:36px;height:36px">${f[0][0]}</div><div class="sp">${f[0]}<div class="sub">pulled <span class="r${f[2]}">${f[1]}</span></div></div><span class="r${f[2]} b">${RAR[f[2]]}</span></div>`).join('')}</div>`;
V.refer=()=>`${topbar('Refer friends',1)}<div class="body" style="text-align:center"><img src="${IMG('images_referralbox.webp')}" style="width:210px;margin:8px auto"><div class="b" style="font-size:22px">Get rewards together</div><div class="mut" style="margin:6px 0 16px">Invite friends. When they open their first pack you both get a free pack.</div><div class="card row"><div class="sp" style="text-align:left"><div class="mut" style="font-size:12px">Your code</div><div class="b" style="font-size:20px;letter-spacing:2px">${S.name.toUpperCase().slice(0,6)}77</div></div><button class="btn sm" data-a="copy">Copy</button></div><div class="stat" style="margin-top:12px"><div class="card"><b>0</b><span>Invited</span></div><div class="card"><b>0</b><span>Joined</span></div><div class="card"><b>$0</b><span>Earned</span></div></div></div>`;
V.profile=()=>{const t=tier();return `<div class="top"><h1>Profile</h1><span class="sp"></span>${balPill()}<button class="back" data-a="go" data-v="settings">${ic('set',20)}</button></div><div class="body">
 <div style="text-align:center;padding:6px 0 12px"><div style="position:relative;width:110px;height:110px;margin:0 auto"><div class="avatar" style="width:110px;height:110px;font-size:44px;border:0;background-image:none">${S.name[0].toUpperCase()}</div><img src="${IMG(TIERS[t][3])}" style="position:absolute;inset:-6px;width:122px;max-width:none"></div><div class="b" style="font-size:22px;margin-top:10px">${S.name}</div><div class="mut" style="font-weight:700">${TIERS[t][0]} · Member since 2026</div><button class="btn sm sec" style="margin:10px auto 0" data-a="go" data-v="editprofile">Edit profile</button></div>
 <div class="stat"><div class="card"><b>${S.hist.length}</b><span>Packs opened</span></div><div class="card"><b>${S.inv.length}</b><span>Cards</span></div><div class="card"><b>${$$s(S.spent)}</b><span>Spent</span></div></div>
 <h2>Tier</h2>${tierCard()}<h2>Quick links</h2>
 ${[['wallet','Wallet','settings/wallet'],['history','Pull history','settings/pull-history'],['box','Shipments','settings/shipments'],['users','Refer friends','refer'],['help','Support','settings/customer-support']].map(l=>`<button class="li" style="width:100%;text-align:left" data-a="go" data-v="${l[2]}"><div class="ic">${ic(l[0],20)}</div><span class="sp">${l[1]}</span>${ic('chev',18)}</button>`).join('')}</div>`};
V.editprofile=()=>`${topbar('Edit profile',1)}<div class="body"><div class="mut b" style="margin:8px 0 6px">Username</div><input class="in" id="nm" value="${S.name}" maxlength="14"><button class="btn" style="margin-top:14px" data-a="savename">Save</button></div>`;
const MENU=[['wallet','Wallet','settings/wallet'],['history','Pull history','settings/pull-history'],['box','Shipments','settings/shipments'],['pin','Addresses','settings/addresses'],['bank','Bank accounts','settings/bank-accounts'],['wallet','Payment methods','settings/payment-methods'],['gift','Daily rewards','settings/daily-rewards'],['gift','Bonus cash','settings/bonus-cash'],['users','Refer friends','refer'],['bell','Notifications','settings/notifications'],['set','Preferences','settings/preferences'],['lang','Language','settings/language'],['shield','Deposit limit','settings/deposit-limit'],['shield','Self-exclusion','settings/self-exclusion'],['help','FAQ','settings/faq'],['chat','Customer support','settings/customer-support'],['box','Shipping policy','settings/shipping-policy'],['star','Edit balance (LARP)','settings/larp']];
V.settings=()=>`${topbar('Settings',1)}<div class="body">${MENU.map(l=>`<button class="li" style="width:100%;text-align:left" data-a="go" data-v="${l[2]}"><div class="ic">${ic(l[0],20)}</div><span class="sp">${l[1]}</span>${ic('chev',18)}</button>`).join('')}<div class="mut" style="text-align:center;font-size:12px;margin-top:14px">CrownCards 1.5.8 · build 20261217-0428</div></div>`;
const FAQ=[['How do packs work?','Every pack contains real-style collectible cards. Rarity odds are shown on each pack.'],['Can I sell my cards?','Yes. Sell any card instantly for its listed value, or sell everything at once.'],['How do I ship cards?','Select cards in your inventory and tap Ship. Shipping is free over $50.'],['How do deposits work?','Tap the + next to your balance and choose an amount.'],['Is this real money?','No. This is a simulator with fake data.']];
V['settings/faq']=()=>`${topbar('FAQ',1)}<div class="body">${FAQ.map((f,i)=>`<div class="li" style="display:block" data-a="faq"><div class="row"><span class="sp">${f[0]}</span>${ic('chev',18)}</div><div class="sub" style="display:none;margin-top:8px;font-weight:600">${f[1]}</div></div>`).join('')}</div>`;
V['settings/wallet']=()=>`${topbar('Wallet',1)}<div class="body"><div class="card" style="text-align:center;padding:22px"><div class="mut b">Cash balance</div><div style="font-size:34px;font-weight:800;margin:4px 0 14px">${$$m(S.bal)}</div><div class="row"><button class="btn" data-a="deposit">Deposit</button><button class="btn sec" data-a="go" data-v="cashout">Cash out</button></div></div><div class="li" style="margin-top:12px"><div class="ic">${ic('gift',20)}</div><div class="sp">Bonus cash<div class="sub">Use on packs only</div></div><b>${$$m(S.bonus)}</b></div><h2>Recent activity</h2>${(S.hist.slice(-5).reverse().map(h=>`<div class="li"><div class="sp">${h.n}<div class="sub">${h.t}</div></div><b>-${$$m(h.p)}</b></div>`).join(''))||'<div class="mut">No activity yet.</div>'}</div>`;
V['settings/pull-history']=()=>`${topbar('Pull history',1)}<div class="body">${S.hist.length?S.hist.slice().reverse().map(h=>`<div class="li"><img src="${IMG(h.i)}" style="width:40px;height:50px;object-fit:contain"><div class="sp">${h.n}<div class="sub">${h.t} · ${h.cards} cards</div></div><b>-${$$m(h.p)}</b></div>`).join(''):'<div class="mut" style="text-align:center;padding:50px">No pulls yet.</div>'}</div>`;
V['settings/shipments']=()=>`${topbar('Shipments',1)}<div class="body">${S.ship.length?S.ship.slice().reverse().map(s=>`<div class="li"><div class="ic">${ic('box',20)}</div><div class="sp">${s.n} cards<div class="sub">${s.t} · ${s.st}</div></div></div>`).join(''):'<div style="text-align:center;padding:60px 20px"><img src="'+IMG('images_vaultedchest.webp')+'" style="width:120px;margin:0 auto 10px"><div class="mut">No shipments yet.</div></div>'}</div>`;
const SIMPLE=(t,rows,extra='')=>()=>`${topbar(t,1)}<div class="body">${rows.map(r=>`<div class="li"><div class="ic">${ic(r[0],20)}</div><div class="sp">${r[1]}<div class="sub">${r[2]||''}</div></div>${r[3]||''}</div>`).join('')}${extra}</div>`;
V['settings/addresses']=SIMPLE('Addresses',[['pin','Home','123 Crown Street, Miami, FL 33101']],`<button class="btn sec" data-a="toast" data-v="Address saved (demo)">Add address</button>`);
V['settings/bank-accounts']=SIMPLE('Bank accounts',[['bank','Chase ••4821','Checking']],`<button class="btn sec" data-a="toast" data-v="Bank added (demo)">Add bank account</button>`);
V['settings/payment-methods']=SIMPLE('Payment methods',[['wallet','Visa ••4242','Expires 08/29'],['wallet','Apple Pay','Default']],`<button class="btn sec" data-a="toast" data-v="Card added (demo)">Add payment method</button>`);
V['settings/daily-rewards']=()=>V.rewards();
V['settings/bonus-cash']=SIMPLE('Bonus cash',[['gift','Available bonus cash',$$m(S.bonus)],['star','Deposit match','Deposit $100, get $25 bonus']]);
V['settings/notifications']=()=>`${topbar('Notifications',1)}<div class="body"><div class="li"><span class="sp">Push notifications</span><button class="toggle ${S.notif?'on':''}" data-a="tg" data-v="notif"></button></div><div class="li"><span class="sp">Daily reward reminders</span><button class="toggle on" data-a="tg" data-v="x"></button></div></div>`;
V['settings/preferences']=()=>`${topbar('Preferences',1)}<div class="body"><div class="li"><span class="sp">Sound effects</span><button class="toggle ${S.sound?'on':''}" data-a="tg" data-v="sound"></button></div><div class="li"><span class="sp">Haptics</span><button class="toggle on" data-a="tg" data-v="x"></button></div><div class="li"><span class="sp">Auto-sell commons</span><button class="toggle" data-a="tg" data-v="x"></button></div></div>`;
V['settings/language']=()=>`${topbar('Language',1)}<div class="body">${['English','Español','Français','Deutsch','Português'].map(l=>`<button class="li" style="width:100%;text-align:left" data-a="lang" data-v="${l}"><span class="sp">${l}</span>${S.lang===l?ic('check',20):''}</button>`).join('')}</div>`;
V['settings/deposit-limit']=SIMPLE('Deposit limit',[['shield','Monthly limit',S.limit?$$s(S.limit*100):'No limit set']],`<button class="btn sec" data-a="limit">Set $5,000 limit</button>`);
V['settings/self-exclusion']=SIMPLE('Self-exclusion',[['shield','Take a break','Pause your account for 24h, 7 days or 30 days.']],`<button class="btn sec" data-a="toast" data-v="Demo only: not applied">Request a break</button>`);
V['settings/customer-support']=SIMPLE('Customer support',[['chat','Live chat','Average reply: 2 min'],['help','help@crowncards.com','Email support']],`<button class="btn" data-a="toast" data-v="Support chat is a demo">Start chat</button>`);
V['settings/shipping-policy']=SIMPLE('Shipping policy',[['box','Free over $50','Orders ship in 3-5 business days.'],['shield','Insured','Every shipment is fully insured.']]);
V['settings/larp']=()=>`${topbar('Edit balance',1)}<div class="body"><div class="mut" style="margin:8px 0 14px">Modo simulador: pon el saldo que quieras. Son datos falsos.</div><div class="mut b" style="margin-bottom:6px">Balance ($)</div><input class="in" id="lb" type="number" inputmode="decimal" value="${(S.bal/100).toFixed(2)}"><div class="amt">${[1000,10000,100000,1000000,10000000,1000000000].map(v=>`<button data-a="setbal" data-v="${v}">$${v.toLocaleString('en-US')}</button>`).join('')}</div><button class="btn" data-a="savebal">Save balance</button><button class="btn sec" style="margin-top:10px" data-a="resetall">Reset everything</button></div>`;
// cash out
let CO=0;
V.cashout=()=>`${topbar('Cash out',1)}<div class="body"><div class="card" style="text-align:center"><div class="mut b">Available</div><div style="font-size:30px;font-weight:800">${$$m(S.bal)}</div></div><div class="mut b" style="margin:16px 0 6px">Amount ($)</div><input class="in" id="co" type="number" inputmode="decimal" value="${Math.min(100,S.bal/100)}"><div class="li" style="margin-top:14px"><div class="ic">${ic('bank',20)}</div><div class="sp">Chase ••4821<div class="sub">1-3 business days</div></div></div><button class="btn" data-a="cashdo">Withdraw</button></div>`;
// ship
V.ship=()=>{const sel=S.inv.filter(c=>c.sel);return `${topbar('Ship cards',1)}<div class="body"><div class="mut" style="margin:6px 0 10px">${sel.length} cards selected</div><div class="cgrid">${sel.map(c=>cardEl(c)).join('')}</div><div class="li" style="margin-top:14px"><div class="ic">${ic('pin',20)}</div><div class="sp">Home<div class="sub">123 Crown Street, Miami, FL</div></div></div><div class="li"><span class="sp">Shipping</span><b>${sel.length&&sel.reduce((a,c)=>a+c.v,0)>5000?'Free':'$5.00'}</b></div><button class="btn" data-a="shipdo">Confirm shipment</button></div>`};
// pack detail
V.pack=()=>{const p=PACKS.find(x=>x.id===V.pack.id),q=V.pack.q||1,od=oddsFor(p);
 return `${topbar('',1)}<div class="body"><div class="hero"><img class="pi" src="${IMG(p.i)}"></div><div style="text-align:center"><div class="b" style="font-size:22px">${p.n}</div><div class="mut" style="font-weight:700;margin-top:2px">${$$s(p.p*100)} per pack</div></div>
 <div class="qty"><button data-a="q" data-v="-1">−</button><div class="b" style="font-size:20px;min-width:90px;text-align:center">${q} pack${q>1?'s':''}</div><button data-a="q" data-v="1">+</button></div>
 <button class="btn" data-a="open" data-v="${p.id}"><img src="${IMG('images_coin.webp')}" style="width:22px"> Open for ${$$m(p.p*100*q)}</button>
 <h2>Odds <small>Per card</small></h2><div class="card">${od.map((o,i)=>`<div class="row" style="padding:5px 0"><b class="r${i}" style="width:90px">${RAR[i]}</b><div class="bar sp"><i style="width:${Math.max(3,o)}%;background:var(--r${i})"></i></div><span class="mut b" style="width:50px;text-align:right">${o}%</span></div>`).join('')}</div>
 <h2>Possible pulls</h2><div class="cgrid">${[5,4,3,2,1,0].map(r=>{const l=POOLC.filter(c=>c.r===r);const c=l[(p.p+r*7)%l.length];return `<div class="cc"><img src="${c.img}"><div class="rr r${r}">${c.n}</div></div>`}).join('')}</div></div>`};
// ---------- sheets ----------
function sheet(html){closeSheet();const d=document.createElement('div');d.className='sheetbg';d.id='sheet';d.innerHTML=`<div class="sheet"><div class="grab"></div>${html}</div>`;d.addEventListener('click',e=>{if(e.target===d)closeSheet()});$('#app').appendChild(d)}
const closeSheet=()=>{const s=$('#sheet');if(s)s.remove()};
let DEP=100;
function depositSheet(){sheet(`<h3>Deposit funds</h3><div class="mut" style="text-align:center;margin-bottom:6px">Instant, free (demo)</div><div class="amt">${[25,50,100,250,500,1000].map(v=>`<button class="${DEP===v?'on':''}" data-a="dep" data-v="${v}">$${v}</button>`).join('')}</div><div class="li"><div class="ic">${ic('wallet',20)}</div><div class="sp">Visa ••4242</div></div><button class="btn" data-a="depdo">Deposit $${DEP}</button>`)}
function cardSheet(id){const c=S.inv.find(x=>x.id==id);if(!c)return;sheet(`<img src="${c.img}" style="width:62%;margin:4px auto 14px;border-radius:12px;box-shadow:0 0 40px var(--r${c.r})"><div style="text-align:center"><div class="b" style="font-size:20px">${c.n}</div><div class="r${c.r} b">${RAR[c.r]}</div><div style="font-size:26px;font-weight:800;margin:8px 0 14px">${$$m(c.v)}</div></div><div class="row"><button class="btn sec" data-a="selship" data-v="${c.id}">Ship</button><button class="btn" data-a="sell" data-v="${c.id}">Sell for ${$$s(c.v)}</button></div>`)}
function tiersSheet(){sheet(`<h3>Tier ladder</h3>${TIERS.map((t,i)=>`<div class="li" style="${i===tier()?'border-color:#ffc83d':''}"><img src="${IMG(t[2])}" style="width:44px"><div class="sp">${t[0]}<div class="sub">${$$s(t[1]*100)} spent</div></div>${i<=tier()?ic('check',20):''}</div>`).join('')}`)}
// ---------- navegación ----------
const TABS=[['home','Packs','home'],['inventory','Inventory','inv'],['rewards','Rewards','gift'],['social','Social','users'],['profile','Profile','user']];
let stack=['home'];
function render(){
 const cur=stack[stack.length-1],isTab=TABS.some(t=>t[0]===cur);
 const fn=V[cur]||(()=>topbar('Coming soon',1));
 $('#view').innerHTML=`<div class="scr">${fn()}${isTab?`<div class="tabs">${TABS.map(t=>`<button class="${t[0]===cur?'on':''}" data-a="go" data-v="${t[0]}">${ic(t[2],24)}${t[1]}</button>`).join('')}</div>`:''}</div>`;
}
function go(v){if(TABS.some(t=>t[0]===v))stack=[v];else stack.push(v);closeSheet();render()}
function back(){if(stack.length>1)stack.pop();render()}
function refreshBal(){document.querySelectorAll('#balv').forEach(e=>e.textContent=$$m(S.bal))}
// ---------- apertura de sobres (motor original) ----------
let OP=null;
function openPack(id){
 const p=PACKS.find(x=>x.id===id),q=V.pack.q||1,cost=p.p*100*q;
 if(S.bal<cost){sheet(`<img src="${IMG('images_lostconnection.webp')}" style="width:120px;margin:0 auto"><h3>Insufficient balance</h3><div class="mut" style="text-align:center;margin-bottom:14px">You need ${$$m(cost-S.bal)} more.</div><button class="btn" data-a="deposit">Deposit funds</button>`);return}
 S.bal-=cost;S.spent+=cost;save();refreshBal();snd('buy');
 OP={p,q,cards:[],pulled:0,done:0};for(let i=0;i<q;i++)OP.cards.push(pickCard(p,OP.cards.map(c=>c.img)));
 const o=$('#open');o.style.display='block';o.innerHTML='<button class="x" data-a="closeopen">'+ic('x',20)+'</button><iframe id="ef" src="turbo/index.html" allow="autoplay"></iframe>';
 $('#ef').addEventListener('load',()=>setTimeout(startEngine,250));
}
const engCfg=cards=>({money:{symbol:'$',rate:1,packPriceCents:OP.p.p*100},packPriceCents:OP.p.p*100,revealMode:1,spinMode:0,finishMode:0,grailEffects:true,grailIntensity:.85,maxPacks:10,appMode:'turbo',turboSpin:false,sound:{enabled:S.sound,masterVolume:.85,music:true},layout:{},source:{kind:'host',seed:Math.floor(Math.random()*2e9),opening:cards.map((c,i)=>({id:'c'+(OP.n=(OP.n||0)+1),rarity:c.r,valueCents:c.v,art:{base:new URL(c.img,location.href).href},keep:false,sold:false}))}});
function startEngine(){
 const w=$('#ef')&&$('#ef').contentWindow;if(!w)return;if(!w.__turboWebView)return setTimeout(startEngine,200);
 OP.cur=OP.cards.slice();w.__turboWebView.send({type:'configure',payload:{config:engCfg(OP.cur)}});
 setTimeout(()=>syncBal(),1200);
}
addEventListener('message',e=>{
 if(!OP||typeof e.data!=='string')return;let m;try{m=JSON.parse(e.data)}catch{return}const w=$('#ef')&&$('#ef').contentWindow;
 if(m.type==='reveal'){const c=OP.cur[m.payload.index];if(c){S.inv.push({id:S.nid++,n:c.n,img:c.img,r:c.r,v:c.v});OP.pulled++;save();if(c.r>=3)snd('ach')}}
 if(m.type==='complete'){try{sessTotals(w)}catch(x){}
 S.hist.push({n:OP.p.n,i:OP.p.i,p:OP.p.p*100,t:new Date().toLocaleString(),cards:OP.cur.length});if(S.hist.length>60)S.hist.shift();save()}
 if(m.type==='ui.intent'&&m.payload.kind==='creditOpening'){const pl=m.payload;try{w.__turboWebView.send({type:'ui.approve',payload:{requestId:pl.requestId,epoch:pl.epoch,approval:{kind:'creditOpening',cents:pl.cents,cardIds:pl.cardIds}}})}catch(x){}setTimeout(syncBal,500)}
 if(m.type==='ui.intent'&&['endSession','settingsAutoSell','keepOpening','deposit'].includes(m.payload.kind)){const pl=m.payload;try{w.__turboWebView.send({type:'ui.approve',payload:{requestId:pl.requestId,epoch:pl.epoch,approval:{kind:pl.kind}}})}catch(x){}}
 if(m.type==='ui.intent'&&m.payload.kind==='rip'){
   const price=OP.p.p*100,pl=m.payload,n=Math.max(1,pl.count||1),cost=price*n;
   try{w.__turboWebView.send({type:'ui.reject',payload:{requestId:pl.requestId,epoch:pl.epoch,reason:'next'}})}catch(x){}
   if(S.bal<cost){toast('Insufficient balance');syncBal();return}
   S.bal-=cost;S.spent+=cost;save();refreshBal();snd('buy');
   OP.cur=[];for(let i=0;i<n;i++)OP.cur.push(pickCard(OP.p,OP.cur.map(c=>c.img)));
   setTimeout(()=>{try{w.__turboWebView.send({type:'configure',payload:{config:engCfg(OP.cur)}});syncBal()}catch(x){}},350)}
 if(m.type==='ui.balanceApplied'&&m.payload.cents!==Math.min(S.bal,9e12)){clearTimeout(syncBal.t);syncBal.t=setTimeout(syncBal,500)}
});
function sessTotals(w){const SS=OP.sess=OP.sess||{packs:0,spent:0,wins:0,rev:0,cards:{}};
 OP.cur.forEach(c=>{SS.packs++;SS.spent+=OP.p.p*100;SS.wins+=c.v;SS.rev++;const k=c.r;if(!SS.cards[k])SS.cards[k]={art:new URL(c.img,location.href).href,rarity:c.r,reveals:0,valueCents:0};SS.cards[k].reveals++;if(c.v>SS.cards[k].valueCents){SS.cards[k].valueCents=c.v;SS.cards[k].art=new URL(c.img,location.href).href}});
 w.__turboWebView.send({type:'ui.set',payload:{session:{packsOpened:SS.packs,respins:0,spentCents:SS.spent,winsCents:SS.wins,reveals:SS.rev,sessionWinsCents:SS.wins,cards:Object.values(SS.cards)}}})}
let BSEQ=2;
function syncBal(){try{$('#ef').contentWindow.__turboWebView.send({type:'ui.balance',payload:{balanceCents:Math.min(S.bal,9e12),balanceSeq:++BSEQ}})}catch(e){}}
function closeOpen(){$('#open').style.display='none';$('#open').innerHTML='';OP=null;refreshBal();render()}
// ---------- acciones ----------
const ACTS={};
function act(a,v,el,ev){if(ACTS[a])return ACTS[a](v,el,ev);switch(a){
 case 'go':go(v);break;case 'back':back();break;
 case 'cat':V.home.f=v;render();break;case 'inf':V.inventory.f=+v;render();break;
 case 'pack':V.pack.id=v;V.pack.q=1;go('pack');break;
 case 'q':V.pack.q=Math.max(1,Math.min(10,(V.pack.q||1)+ +v));render();break;
 case 'open':openPack(v);break;case 'closeopen':closeOpen();break;
 case 'deposit':depositSheet();break;case 'dep':DEP=+v;depositSheet();break;
 case 'depdo':S.bal+=DEP*100;save();refreshBal();snd('dep');closeSheet();toast('Deposited $'+DEP);render();break;
 case 'card':cardSheet(el.dataset.id);break;
 case 'sell':{const c=S.inv.find(x=>x.id==v);S.inv=S.inv.filter(x=>x.id!=v);S.bal+=c.v;save();snd('gain');closeSheet();toast('Sold for '+$$m(c.v));render();break}
 case 'sellall':{const t=S.inv.reduce((s,c)=>s+c.v,0);S.inv=[];S.bal+=t;save();snd('gain');toast('Sold all for '+$$m(t));render();break}
 case 'selship':{S.inv.forEach(c=>c.sel=c.id==v);closeSheet();go('ship');break}
 case 'shipdo':{const sel=S.inv.filter(c=>c.sel);S.inv=S.inv.filter(c=>!c.sel);S.ship.push({n:sel.length,t:new Date().toLocaleDateString(),st:'Preparing'});save();snd('ach');toast('Shipment created');stack=['home'];go('settings/shipments');break}
 case 'cashdo':{const x=Math.round(parseFloat($('#co').value||0)*100);if(x<=0||x>S.bal){toast('Invalid amount');break}S.bal-=x;save();snd('gain');toast('Withdrawal requested '+$$m(x));back();break}
 case 'claim':{const d=DAYS[S.streak%7];S.bal+=(d[0]==='coin'?d[1]:25)*100;S.streak++;S.claimed=new Date().toDateString();save();snd('claim');toast('Reward claimed!');render();break}
 case 'spin':{const w=$('#wheel');const k=Math.floor(Math.random()*5);const deg=1800+(360-(k*72+36));w.style.transform=`rotate(${deg}deg)`;S.spun=new Date().toDateString();const amt=WP[k];setTimeout(()=>{S.bal+=amt*100;save();snd('claim');toast('You won $'+amt+'!');render()},4100);break}
 case 'tiers':tiersSheet();break;
 case 'toast':toast(v);break;case 'copy':{try{navigator.clipboard.writeText(S.name.toUpperCase().slice(0,6)+'77')}catch{}toast('Code copied');break}
 case 'savename':S.name=($('#nm').value||'Player').trim()||'Player';save();back();break;
 case 'tg':if(v==='x'){el.classList.toggle('on')}else{S[v]=!S[v];save();el.classList.toggle('on')}break;
 case 'lang':S.lang=v;save();render();break;case 'limit':S.limit=5000;save();render();break;
 case 'faq':{const s=el.querySelector('.sub');s.style.display=s.style.display==='none'?'block':'none';break}
 case 'setbal':$('#lb').value=v;break;
 case 'savebal':{const x=Math.round(parseFloat($('#lb').value||0)*100);S.bal=Math.max(0,x);save();snd('gain');toast('Balance updated');render();break}
 case 'resetall':localStorage.removeItem(KEY);location.reload();break;
}}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;act(el.dataset.a,el.dataset.v,el,e)});
render();
