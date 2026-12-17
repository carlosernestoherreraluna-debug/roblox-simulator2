// Segunda parte: login, bienvenida, amigos, regalos, fusión, repeticiones, cajas, eventos, envío y retiro en pasos, hojas extra.
const NAMES=['Maya','Dex99','Sofi','Neo','LuckyRip','CardKing','Valen','Kai','Rio','Luna','Axel','Mika','Zoe','Tito','Nova'];
const em=['🎉','🔥','👑','💎','❤️','🎁','😎','🚀'];
const faceOf=n=>`<div class="face" style="margin:0;width:42px;height:42px">${n[0].toUpperCase()}</div>`;
const lineItem=(ic_,t,sub,right='',a='',v='')=>`<div class="li" ${a?`data-a="${a}" data-v="${v}" style="cursor:pointer"`:''}>${ic_}<div class="sp">${t}<div class="sub">${sub||''}</div></div>${right}</div>`;
const sound2=(f)=>{if(!S.sound)return;try{const a=new Audio('snd/'+f);a.volume=.8;a.play().catch(()=>{})}catch{}};

// ---------- login / bienvenida ----------
let LG={step:0,id:''};
V.login=()=>`<div class="scr" style="justify-content:center"><div class="body" style="flex:none;overflow:visible;text-align:center;padding-top:40px"><img src="${IMG('images_crownlogo.webp')}" style="width:96px;margin:0 auto 6px"><img src="${IMG('images_crownwordmark.webp')}" style="height:26px;margin:0 auto 26px">
${LG.step===0?`<div class="b" style="font-size:22px;margin-bottom:6px">Welcome</div><div class="mut" style="margin-bottom:18px">Sign in with your phone or email</div><input class="in" id="lid" placeholder="Phone or email" value="${LG.id}"><button class="btn" style="margin-top:14px" data-a="sendotp">Continue</button><button class="btn sec" style="margin-top:10px" data-a="guest">Continue as guest</button>`
:`<div class="b" style="font-size:22px;margin-bottom:6px">Enter the code</div><div class="mut" style="margin-bottom:18px">We sent a 6-digit code to ${LG.id||'you'} (demo: any code works)</div><input class="in" id="otp" inputmode="numeric" maxlength="6" placeholder="••••••" style="text-align:center;letter-spacing:8px;font-size:22px"><button class="btn" style="margin-top:14px" data-a="verify">Verify</button><button class="btn sec" style="margin-top:10px" data-a="loginback">Back</button>`}</div></div>`;
let WP_={box:null};
const WBOX=[['pokemon','Pokémon','images_welcomepack_boxpokemon.webp'],['sneakers','Sneakers','images_welcomepack_boxsneakers.webp'],['watches','Watches','images_welcomepack_boxwatches.webp'],['bags','Handbags','images_welcomepack_boxhandbags.webp'],['onepiece','One Piece','images_welcomepack_boxonepiece.webp'],['football','Football','images_welcomepack_boxfootball.webp']];
V.welcome=()=>`<div class="scr"><div class="body" style="text-align:center;padding-top:50px"><img src="${IMG('images_welcomepack_pickyourboxtitle.webp')}" style="width:80%;margin:0 auto 10px"><div class="mut" style="margin-bottom:14px">Pick a box to get your free starter pack</div><div class="grid">${WBOX.map(b=>`<button class="pack" data-a="wbox" data-v="${b[0]}"><img class="pi" style="height:110px" src="${IMG(b[2])}"><div class="nm" style="min-height:0">${b[1]}</div></button>`).join('')}</div><button class="btn sec" style="margin-top:16px" data-a="skipwelcome">Skip</button></div></div>`;
ACTS.sendotp=()=>{LG.id=$('#lid').value.trim()||'demo@crown.cards';LG.step=1;render()};
ACTS.loginback=()=>{LG.step=0;render()};
ACTS.verify=()=>{S.logged=true;save();sound2('achievement.m4a');stack=['welcome'];render()};
ACTS.guest=()=>{S.logged=true;save();stack=['welcome'];render()};
ACTS.skipwelcome=()=>{stack=['home'];render()};
ACTS.wbox=(v)=>{S.bonus+=500;S.bal+=500;save();sound2('dailyclaim.mp3');toast('Free $5 added to your wallet!');stack=['home'];render()};

// ---------- amigos y regalos ----------
const myFriends=()=>S.friends;
V.social=()=>`${topbar('Social')}<div class="body">
<div class="row" style="margin:4px 0 12px"><button class="btn sm" style="flex:1" data-a="go" data-v="friends">${ic('users',18)} Friends (${S.friends.length})</button><button class="btn sm sec" style="flex:1" data-a="go" data-v="addfriend">+ Add friends</button></div>
<button class="card row" style="width:100%;text-align:left" data-a="gift"><img src="${IMG('images_giftbox.webp')}" style="width:54px"><div class="sp"><div class="b" style="font-size:16px">Gift a pack</div><div class="mut" style="font-size:12px">Send a pack to a friend</div></div>${ic('chev',18)}</button>
${S.gifts.filter(g=>g.in&&!g.claimed).map(g=>`<div class="card row" style="margin-top:10px;border-color:#ffc83d">${faceOf(g.from)}<div class="sp"><b>${g.from}</b> sent you a gift ${g.e}<div class="mut" style="font-size:12px">${g.pack}</div></div><button class="btn sm" data-a="claimgift" data-v="${g.id}">Claim</button></div>`).join('')}
<h2>Leaderboard <small>This week</small></h2><div class="card"><div class="pod"><div class="a2"><div class="face">M</div><b>Maya</b><div class="mut" style="font-size:12px">$48.2K</div></div><div class="a1"><div class="face" style="box-shadow:0 0 0 3px var(--gold)">C</div><b>CardKing</b><div class="mut" style="font-size:12px">$91.7K</div></div><div class="a3"><div class="face">N</div><b>Neo</b><div class="mut" style="font-size:12px">$31.4K</div></div></div>
<div class="li" style="border-color:#9a7bff"><b>—</b>${faceOf(S.name)}<div class="sp">${S.name} (you)</div><b>${$$s(S.spent)}</b></div></div>
<h2>Live pulls</h2>${FAKE.map(f=>`<div class="li" data-a="profview" data-v="${f[0]}">${faceOf(f[0])}<div class="sp">${f[0]}<div class="sub">pulled <span class="r${f[2]}">${f[1]}</span></div></div><span class="r${f[2]} b">${RAR[f[2]]}</span></div>`).join('')}</div>`;
V.friends=()=>`${topbar('Friends',1)}<div class="body">${S.reqs.length?`<h2 style="margin-top:4px">Requests</h2>${S.reqs.map(n=>`<div class="li">${faceOf(n)}<div class="sp">${n}</div><button class="btn sm" data-a="accept" data-v="${n}">Accept</button></div>`).join('')}`:''}
<h2 style="margin-top:4px">Your friends <small>${S.friends.length}</small></h2>${S.friends.length?S.friends.map(n=>`<div class="li" data-a="profview" data-v="${n}">${faceOf(n)}<div class="sp">${n}<div class="sub">${Math.random()<.5?'Online':'Last seen today'}</div></div><button class="btn sm" data-a="giftto" data-v="${n}">Gift</button></div>`).join(''):`<div style="text-align:center;padding:34px 10px" class="mut">No friends yet.<br><br><button class="btn sm" style="margin:0 auto" data-a="go" data-v="addfriend">Add friends</button></div>`}</div>`;
V.addfriend=()=>`${topbar('Add friends',1)}<div class="body"><div class="row" style="margin:6px 0 12px"><input class="in" id="fs" placeholder="Search username"><button class="btn sm" data-a="fsearch">Search</button></div><div id="fres"></div><h2>Suggested</h2>${NAMES.filter(n=>!S.friends.includes(n)).slice(0,8).map(n=>`<div class="li">${faceOf(n)}<div class="sp">${n}<div class="sub">${Math.floor(Math.random()*40)+2} mutual packs</div></div><button class="btn sm" data-a="fadd" data-v="${n}">Add</button></div>`).join('')}</div>`;
ACTS.fsearch=()=>{const q=$('#fs').value.trim();if(!q)return;$('#fres').innerHTML=`<div class="li" style="border-color:#9a7bff">${faceOf(q)}<div class="sp">${q}</div><button class="btn sm" data-a="fadd" data-v="${q}">Add</button></div>`};
ACTS.fadd=(v,el)=>{el.disabled=true;el.textContent='Sent';toast('Friend request sent to '+v);setTimeout(()=>{if(!S.friends.includes(v)){S.friends.push(v);save();toast(v+' accepted your request!')}},2500)};
ACTS.accept=(v)=>{S.reqs=S.reqs.filter(x=>x!==v);if(!S.friends.includes(v))S.friends.push(v);save();render()};
// incoming request + gift demo
if(!S.reqs.length&&!S.friends.length){S.reqs=['Maya','Dex99'];save()}
if(!S.gifts.some(g=>g.in)&&S.logged){S.gifts.push({id:'g0',in:1,from:'Sofi',pack:'Pokémon Starter Pack',e:'🎁',claimed:0});save()}
ACTS.claimgift=(v)=>{const g=S.gifts.find(x=>x.id===v);g.claimed=1;const c=pickCard(PACKS[1]);S.inv.push({id:S.nid++,n:c.n,img:c.img,r:c.r,v:c.v});save();sound2('giftcatch.m4a');sheet(`<h3>Gift from ${g.from}</h3><img src="${c.img}" style="width:56%;margin:4px auto 12px;border-radius:12px;box-shadow:0 0 40px var(--r${c.r})"><div style="text-align:center"><div class="b" style="font-size:20px">${c.n}</div><div class="r${c.r} b">${RAR[c.r]} · ${$$s(c.v)}</div></div><button class="btn" style="margin-top:14px" data-a="closesheet">Awesome</button>`);render()};
ACTS.closesheet=()=>closeSheet();
let GF={to:null,pack:'pk5',emo:'🎁'};
ACTS.gift=()=>{GF.to=null;go('giftpack')};
ACTS.giftto=(v)=>{GF.to=v;go('giftpack')};
V.giftpack=()=>`${topbar('Gift a pack',1)}<div class="body"><img src="${IMG('images_giftbox.webp')}" style="width:130px;margin:6px auto 8px"><div class="mut b" style="margin-bottom:6px">To</div><div class="chips">${(S.friends.length?S.friends:NAMES.slice(0,6)).map(n=>`<button class="chip ${GF.to===n?'on':''}" data-a="gto" data-v="${n}">${n}</button>`).join('')}</div><input class="in" id="gu" placeholder="Or type a username" value="${GF.to&&!NAMES.includes(GF.to)&&!S.friends.includes(GF.to)?GF.to:''}" oninput="GF.to=this.value.trim()||null" style="margin-top:6px">
<div class="mut b" style="margin:10px 0 6px">Pack</div><div class="chips">${PACKS.slice(0,8).map(p=>`<button class="chip ${GF.pack===p.id?'on':''}" data-a="gpk" data-v="${p.id}"><img src="${IMG(p.i)}">${p.n.replace(' Pack','')} · ${$$s(p.p*100)}</button>`).join('')}</div>
<div class="mut b" style="margin:10px 0 6px">Reaction</div><div class="chips">${em.map(e=>`<button class="chip ${GF.emo===e?'on':''}" data-a="gem" data-v="${e}" style="font-size:20px">${e}</button>`).join('')}</div>
<input class="in" id="gm" placeholder="Add a message (optional)" style="margin-top:10px"><button class="btn" style="margin-top:14px" data-a="gsend" ${GF.to?'':'disabled'}>Send gift · ${$$m(PACKS.find(p=>p.id===GF.pack).p*100)}</button></div>`;
ACTS.gto=(v)=>{GF.to=v;render()};ACTS.gpk=(v)=>{GF.pack=v;render()};ACTS.gem=(v)=>{GF.emo=v;render()};
ACTS.gsend=()=>{const p=PACKS.find(x=>x.id===GF.pack);if(S.bal<p.p*100){sheet(`<h3>Insufficient balance</h3><button class="btn" data-a="deposit">Deposit funds</button>`);return}S.bal-=p.p*100;S.spent+=p.p*100;S.gifts.push({id:'o'+S.nid++,in:0,to:GF.to,pack:p.n,e:GF.emo});save();sound2('giftportal.m4a');sheet(`<img src="${IMG('images_giftbox.webp')}" style="width:150px;margin:6px auto"><h3>Gift sent!</h3><div class="mut" style="text-align:center;margin-bottom:14px">${GF.to} will get a ${p.n} ${GF.emo}</div><button class="btn" data-a="giftdone">Done</button>`)};
ACTS.giftdone=()=>{closeSheet();stack=['social'];render()};
// perfil de otro jugador
ACTS.profview=(v)=>{const isF=S.friends.includes(v);sheet(`<div style="text-align:center">${'<div class="face" style="width:84px;height:84px;font-size:34px">'+v[0].toUpperCase()+'</div>'}<div class="b" style="font-size:22px">${v}</div><div class="mut">${TIERS[Math.floor(Math.random()*4)][0]} member</div></div><div class="stat" style="margin:14px 0"><div class="card"><b>${Math.floor(Math.random()*900)+30}</b><span>Packs</span></div><div class="card"><b>${Math.floor(Math.random()*400)+20}</b><span>Cards</span></div><div class="card"><b>${$$s(Math.floor(Math.random()*9e6)+2e5)}</b><span>Spent</span></div></div><div class="row">${isF?`<button class="btn" data-a="giftto" data-v="${v}">Gift a pack</button>`:`<button class="btn" data-a="fadd2" data-v="${v}">Add friend</button>`}</div>`)};
ACTS.fadd2=(v)=>{closeSheet();ACTS.fadd(v,{});};

// ---------- fusión ----------
let FU=[];
V.fusion=()=>{const by=r=>S.inv.filter(c=>c.r===r);const t=V.fusion.t??0;const l=by(t);const need=5;
 return `${topbar('Fusion',1)}<div class="body"><div class="card" style="text-align:center"><img src="${IMG('images_whatsnewfusion.webp')}" style="width:100%;border-radius:14px"><div class="mut" style="margin-top:10px">Fuse ${need} ${RAR[t]} cards into 1 ${RAR[Math.min(5,t+1)]} card.</div></div>
 <div class="chips" style="margin-top:10px">${[0,1,2,3,4].map(r=>`<button class="chip ${t===r?'on':''}" data-a="fut" data-v="${r}"><span class="r${r}">●</span>${RAR[r]} (${by(r).length})</button>`).join('')}</div>
 <div class="cgrid">${l.map(c=>cardEl(c,FU.includes(c.id)?'sel':'')).join('').replace(/data-a="card"/g,'data-a="fusel"')}</div>
 <button class="btn" style="margin-top:14px" data-a="fuse" ${FU.filter(i=>l.some(c=>c.id===i)).length===need?'':'disabled'}>Fuse ${FU.filter(i=>l.some(c=>c.id===i)).length}/${need}</button></div>`};
ACTS.fut=(v)=>{V.fusion.t=+v;FU=[];render()};
ACTS.fusel=(v,el)=>{const id=+el.dataset.id;FU=FU.includes(id)?FU.filter(x=>x!==id):[...FU,id].slice(0,5);render()};
ACTS.fuse=()=>{const t=V.fusion.t??0;const ids=FU.slice(0,5);S.inv=S.inv.filter(c=>!ids.includes(c.id));const L=POOLC.filter(c=>c.r===Math.min(5,t+1));const c=Object.assign({},L[Math.floor(Math.random()*L.length)]);S.inv.push({id:S.nid++,n:c.n,img:c.img,r:c.r,v:c.v});FU=[];save();sound2('achievement.m4a');sheet(`<h3>Fusion complete!</h3><img src="${c.img}" style="width:56%;margin:4px auto 12px;border-radius:12px;box-shadow:0 0 40px var(--r${c.r})"><div style="text-align:center" class="b">${c.n}<div class="r${c.r}">${RAR[c.r]} · ${$$s(c.v)}</div></div><button class="btn" style="margin-top:14px" data-a="closesheet">Nice</button>`);render()};

// ---------- cajas y eventos (home) ----------
const BOXES=[['Mystery Box',250,'images_halloweenevent_mysterygift.webp','Contains 5 random cards. Guaranteed Rare or better.'],['Epic Box',1000,'images_rewardgoldchest.webp','10 cards. Guaranteed Epic or better.'],['Grail Box',5000,'images_vaultedchest.webp','10 cards. Guaranteed Legendary or Grail.']];
V.boxes=()=>`${topbar('Boxes',1)}<div class="body">${BOXES.map((b,i)=>`<div class="card" style="margin-bottom:12px;text-align:center"><img src="${IMG(b[2])}" style="height:150px;margin:0 auto"><div class="b" style="font-size:18px;margin-top:6px">${b[0]}</div><div class="mut" style="font-size:13px;margin:4px 0 10px">${b[3]}</div><button class="btn" data-a="openbox" data-v="${i}">Open · ${$$s(b[1]*100)}</button></div>`).join('')}</div>`;
ACTS.openbox=(v)=>{const b=BOXES[+v],n=v==0?5:10,min=v==0?2:v==1?3:4;if(S.bal<b[1]*100){sheet(`<h3>Insufficient balance</h3><button class="btn" data-a="deposit">Deposit funds</button>`);return}S.bal-=b[1]*100;S.spent+=b[1]*100;const got=[];for(let i=0;i<n;i++){let c;do{c=pickCard(PACKS[v==2?12:v==1?4:0])}while(i===0&&c.r<min);got.push(c);S.inv.push({id:S.nid++,n:c.n,img:c.img,r:c.r,v:c.v})}S.hist.push({n:b[0],i:b[2],p:b[1]*100,t:new Date().toLocaleString(),cards:n});save();refreshBal();sound2('buypack.mp3');sheet(`<h3>${b[0]}</h3><div class="cgrid">${got.map(c=>cardEl(c)).join('').replace(/data-a="card"/g,'')}</div><div class="b" style="text-align:center;margin:12px 0">Total ${$$m(got.reduce((a,c)=>a+c.v,0))}</div><button class="btn" data-a="closesheet">Collect</button>`)};
const EVENTS=[['Christmas Event','images_christmasbanner.webp','images_christmasbanner.webp','Limited holiday packs with boosted odds. Open packs to collect festive cards.',1],['Grail Hunt','images_whatsnew1000xgrailhunt.webp','images_whatsnew1000xgrailhunt.webp','Boosted Grail odds this week.',1],['Giveaway','images_giveawaytitlecash.webp','images_whatsnewgiveaway.webp','Enter to win cash prizes.',1],['Blood Moon (Halloween)','images_halloween_bloodmoontitle.webp','images_whatsnewhalloween.webp','This event has ended.',0],['Dime Packs','images_dime_logo.webp','images_whatsnewdimepacks.webp','Small packs, big hits.',1]];
V.events=()=>`${topbar('Events',1)}<div class="body">${EVENTS.map((e,i)=>`<button class="card" style="width:100%;margin-bottom:12px;text-align:left;padding:0;overflow:hidden" data-a="evinfo" data-v="${i}"><img src="${IMG(e[2])}" style="width:100%;height:150px;object-fit:cover"><div style="padding:12px 14px"><div class="b" style="font-size:17px">${e[0]} <span style="font-size:11px;padding:2px 8px;border-radius:99px;background:${e[4]?'#3ddc84':'#555'};color:#052">${e[4]?'LIVE':'ENDED'}</span></div><div class="mut" style="font-size:13px">${e[3]}</div></div></button>`).join('')}</div>`;
ACTS.evinfo=(v)=>{const e=EVENTS[+v];sheet(`<img src="${IMG(e[2])}" style="width:100%;border-radius:16px;margin-bottom:10px"><h3>${e[0]}</h3><div class="mut" style="text-align:center;margin-bottom:14px">${e[3]}</div><button class="btn" data-a="evgo">Open packs</button>`)};
ACTS.evgo=()=>{closeSheet();go('home')};

// ---------- repeticiones ----------
V['settings/replays']=()=>`${topbar('Replays',1)}<div class="body">${S.hist.length?S.hist.slice().reverse().slice(0,20).map((h,i)=>`<div class="li"><img src="${IMG(h.i)}" style="width:40px;height:50px;object-fit:contain"><div class="sp">${h.n}<div class="sub">${h.t}</div></div><button class="btn sm" data-a="replay" data-v="${h.i}">Replay</button></div>`).join(''):'<div class="mut" style="text-align:center;padding:50px">Open a pack to save a replay.</div>'}</div>`;
ACTS.replay=(v)=>{const p=PACKS.find(x=>x.i===v)||PACKS[0];OP={p,q:1,cards:[pickCard(p)],pulled:0,done:0,free:1};const o=$('#open');o.style.display='block';o.innerHTML='<button class="x" data-a="closeopen">'+ic('x',20)+'</button><iframe id="ef" src="turbo/index.html" allow="autoplay"></iframe>';$('#ef').addEventListener('load',()=>setTimeout(startEngine,250))};

// ---------- envío en 3 pasos ----------
let SH={step:0};
V.ship=()=>{const sel=S.inv.filter(c=>c.sel);const tot=sel.reduce((a,c)=>a+c.v,0);const fee=tot>5000?0:500;
 const steps=['Address','Payment','Review'];
 return `${topbar('Ship cards',1)}<div class="body"><div class="row" style="margin:6px 0 14px">${steps.map((s,i)=>`<div class="sp" style="text-align:center;font-size:12px;font-weight:800;color:${i<=SH.step?'#fff':'var(--mut)'}"><div class="bar" style="margin-bottom:6px"><i style="width:${i<=SH.step?100:0}%"></i></div>${s}</div>`).join('')}</div>
 ${SH.step===0?`<div class="li">${ic('pin',20)}<div class="sp">Home<div class="sub">123 Crown Street, Miami, FL 33101</div></div>${ic('check',20)}</div><button class="btn sec" data-a="toast" data-v="Address added (demo)">+ Add address</button>`
 :SH.step===1?`<div class="li">${ic('wallet',20)}<div class="sp">Wallet balance<div class="sub">${$$m(S.bal)}</div></div>${ic('check',20)}</div><div class="li">${ic('wallet',20)}<div class="sp">Visa ••4242</div></div>`
 :`<div class="mut" style="margin-bottom:8px">${sel.length} cards</div><div class="cgrid">${sel.map(c=>cardEl(c)).join('').replace(/data-a="card"/g,'')}</div><div class="li" style="margin-top:12px"><span class="sp">Shipping</span><b>${fee?$$m(fee):'Free'}</b></div>`}
 <button class="btn" style="margin-top:14px" data-a="shipnext" ${sel.length?'':'disabled'}>${SH.step<2?'Continue':'Confirm shipment'}</button></div>`};
ACTS.shipnext=()=>{const sel=S.inv.filter(c=>c.sel);if(SH.step<2){SH.step++;render();return}const tot=sel.reduce((a,c)=>a+c.v,0);const fee=tot>5000?0:500;if(S.bal<fee){toast('Insufficient balance');return}S.bal-=fee;S.inv=S.inv.filter(c=>!c.sel);S.ship.push({n:sel.length,t:new Date().toLocaleDateString(),st:'Preparing'});SH.step=0;save();sound2('achievement.m4a');toast('Shipment created');stack=['home'];go('settings/shipments')};
const _selship=ACTS.selship;ACTS.selship=(v)=>{SH.step=0;S.inv.forEach(c=>c.sel=c.id==v);closeSheet();go('ship')};
// seleccionar varias para enviar desde inventario
V.inventory=((old)=>()=>{let h=old();return h.replace('<button class="btn sm" data-a="sellall"','<button class="btn sm sec" data-a="go" data-v="fusion" style="margin-right:6px">Fusion</button><button class="btn sm" data-a="sellall"')})(V.inventory);

// ---------- retiro en pasos ----------
let CO2={step:0,amt:0};
V.cashout=()=>`${topbar('Cash out',1)}<div class="body">${CO2.step===0?`<div class="card" style="text-align:center"><div class="mut b">Available</div><div style="font-size:30px;font-weight:800">${$$m(S.bal)}</div></div><div class="mut b" style="margin:16px 0 6px">Amount ($)</div><input class="in" id="co" type="number" inputmode="decimal" value="${Math.min(100,S.bal/100)}"><button class="btn" style="margin-top:14px" data-a="co1">Continue</button>`
:CO2.step===1?`<div class="card" style="text-align:center"><div class="mut b">Withdrawing</div><div style="font-size:30px;font-weight:800">${$$m(CO2.amt)}</div></div><h2>Withdraw to</h2><div class="li" data-a="co2">${ic('bank',20)}<div class="sp">Chase ••4821<div class="sub">1-3 business days · Free</div></div>${ic('chev',18)}</div><div class="li" data-a="co2">${ic('wallet',20)}<div class="sp">PayPal<div class="sub">Instant · 1% fee</div></div>${ic('chev',18)}</div>`
:`<div style="text-align:center;padding-top:30px"><img src="${IMG('images_money.webp')}" style="width:140px;margin:0 auto"><div class="b" style="font-size:22px;margin-top:10px">Withdrawal requested</div><div class="mut" style="margin:6px 0 18px">${$$m(CO2.amt)} is on the way.</div><button class="btn" data-a="co3">Done</button></div>`}</div>`;
ACTS.co1=()=>{const x=Math.round(parseFloat($('#co').value||0)*100);if(x<=0||x>S.bal){toast('Invalid amount');return}CO2={step:1,amt:x};render()};
ACTS.co2=()=>{S.bal-=CO2.amt;save();CO2.step=2;sound2('balancegain.m4a');render()};
ACTS.co3=()=>{CO2={step:0,amt:0};stack=['wallet'].length?['home']:['home'];go('settings/wallet')};

// ---------- hojas extra ----------
const EXTRA={
 'settings/refer-friends':()=>V.refer(),
 'settings/support-chat':()=>`${topbar('Support chat',1)}<div class="body"><div class="li" style="border-radius:16px 16px 16px 4px;max-width:80%">Hi! How can we help you today?</div><div class="li" style="margin-left:auto;max-width:80%;background:rgba(120,90,255,.3)">I have a question about shipping</div><div class="li" style="max-width:80%">Sure! Shipping is free over $50 and takes 3-5 business days.</div><div class="row" style="margin-top:16px"><input class="in" placeholder="Type a message"><button class="btn sm" data-a="toast" data-v="Demo chat">Send</button></div></div>`,
 'settings/content-html':()=>`${topbar('Terms',1)}<div class="body"><div class="mut" style="line-height:1.6">This is a simulator. No real money, cards or shipments are involved. All data is fictional and stored only in your browser.</div></div>`,
 'settings/reveal-animation-debug':()=>`${topbar('Reveal animation',1)}<div class="body"><button class="btn" data-a="replay" data-v="images_mysterypack.webp">Play test reveal</button></div>`,
 'settings/replays-classic':()=>V['settings/replays'](),
 'settings/pr-preview':()=>V.settings(),
 'settings/recurring-offers-preview':()=>V.events(),
 'settings/reward-claim-debug':()=>V.rewards(),
 'settings/self-exclusion-confirm':()=>V['settings/self-exclusion'](),
 box_content:()=>V.boxes(),'box-content':()=>V.boxes(),'card-claim':()=>V.inventory(),'case-reveal-lab':()=>V.boxes(),'pack-reveal-test':()=>V.home(),
 'ship-review':()=>V.ship(),'ship-address':()=>V.ship(),'ship-payment':()=>V.ship(),
 'cash-out':()=>V.cashout(),'cash-out-amount':()=>V.cashout(),'cash-out-withdrawal':()=>V.cashout(),
 'edit-profile':()=>V.editprofile(),'pack-detail':()=>V.pack(),
};
Object.assign(V,EXTRA);
// menú de ajustes ampliado y atajos en inicio
MENU.splice(3,0,['users','Friends','friends'],['gift','Gift a pack','giftpack'],['star','Fusion','fusion'],['clock','Replays','settings/replays'],['box','Boxes','boxes'],['bolt','Events','events']);
V.home=((old)=>()=>old().replace('<h2>Packs <small>','<div class="grid" style="grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px">'+[['gift','Gift','giftpack'],['users','Friends','friends'],['box','Boxes','boxes'],['bolt','Events','events']].map(x=>`<button class="day" style="aspect-ratio:auto;padding:10px 4px" data-a="go" data-v="${x[2]}">${ic(x[0],22)}${x[1]}</button>`).join('')+'</div><h2>Packs <small>'))(V.home);
// primer arranque
if(!S.logged){stack=['login']}
render();
