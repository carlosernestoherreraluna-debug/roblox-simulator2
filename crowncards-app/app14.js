// Pantalla INVITE (Refer) como la real, en inglés y USD
(()=>{
const css=document.createElement('style');
css.textContent=`
.rf{position:relative;min-height:100%;padding:0 20px 24px;text-align:center;color:#fff;overflow:hidden;background:radial-gradient(120% 40% at 50% 8%,#3a2a9a 0%,rgba(58,42,154,0) 70%),radial-gradient(60% 30% at 100% 35%,rgba(120,40,160,.45),transparent 70%),linear-gradient(#171248,#0d0b26 60%,#0a0a1c)}
.rf .hero{display:block;width:calc(100% + 20px);margin:0 -10px;height:auto}
.rf .hero2{-webkit-mask-image:linear-gradient(#000 78%,transparent);mask-image:linear-gradient(#000 78%,transparent);position:relative;height:236px;margin:0 -20px;background:radial-gradient(60% 40% at 50% 92%,rgba(150,120,255,.45),transparent)}
.rf .hp{position:absolute;left:50%;top:0;width:135px;margin-left:-67px;transform:translate(calc(var(--k)*70px),calc(var(--a)*21px)) scale(calc(1 - var(--a)*.09));filter:brightness(calc(1 - var(--a)*.07));z-index:calc(10 - var(--a)*2);animation:hpf .55s cubic-bezier(.2,.85,.25,1) both;animation-delay:calc(var(--a)*.04s)}
@keyframes hpf{from{transform:translate(0,0) scale(.97);opacity:0}25%{opacity:1}to{opacity:1}}
.rf .hp.c{width:158px;margin-left:-79px;transform:none;animation:none;top:6px}
.rf h1{font-size:30px;line-height:1.16;font-weight:700;margin:6px 0 0;letter-spacing:-.4px}
.rf h1 b{color:#f6c667;font-weight:700}
.rf .sub{font-size:14.5px;line-height:1.35;margin:14px 0 0;color:#cfcdfb;font-weight:500}.rf .sub b{color:#fff}
.rf .pick{font-size:13.5px;color:#a9a7cf;margin:20px 0 10px}
.rf .cats{display:flex;flex-wrap:wrap;justify-content:center;gap:0;padding:0 4px}
.rf .cats img{width:14.28%;aspect-ratio:1;object-fit:contain;padding:6px}
.rf .code{display:flex;align-items:center;margin:20px 0 0;border:1px solid #2a2660;border-radius:18px;padding:12px 10px 12px 18px;background:rgba(15,12,45,.6)}
.rf .code .l{flex:1;text-align:left}.rf .code small{display:block;font-size:10.5px;letter-spacing:2.2px;color:#8d8bb5;font-weight:700}
.rf .code .v{font-size:24px;letter-spacing:6px;font-weight:700;margin-top:2px}
.rf .qr{width:36px;height:36px;border:1.5px solid #6a5be8;border-radius:10px;display:grid;place-items:center;margin-right:12px;font:normal 20px UIF;color:#cfcdfb;background:#241f68}
.rf .cp{border:1.5px solid #5f55d6;border-radius:99px;padding:8px 14px;font-size:15px;color:#e6e4ff;background:#1b1757;white-space:nowrap}
.rf .inv{display:block;width:100%;margin-top:16px;height:54px;border-radius:99px;border:1px solid rgba(255,255,255,.5);font-size:19px;font-weight:600;color:#25185a;background:linear-gradient(90deg,#fbe4a0 0%,#fbd58f 25%,#f2b9d6 55%,#8a8bf6 85%,#b6b6ff 100%);box-shadow:0 4px 18px rgba(130,120,255,.25)}
.rf .promo{margin:16px 0 0;font-size:15px;color:#7f79d8}
`;
document.head.appendChild(css);
const CATS=['pokemon','basketball','football','baseball','one_piece','sneakers','watches','handbags'];
V.refer=()=>`<div class="body" style="padding:0"><div class="rf"><div class="hero2">${[-2,2,-1,1].map(k=>`<img src="web/ui/referral-pack.webp" class="hp" style="--k:${k};--a:${Math.abs(k)}" alt="">`).join('')}<img src="web/ui/referral-pack.webp" class="hp c" style="z-index:12" alt=""></div>
<h1>Invite a friend,<br>get 5 free packs<br>worth up to <b>$1,000.00</b></h1>
<p class="sub">When a friend deposits <b>$20.00</b> in total,<br><b>you both get 5 free packs.</b></p>
<div class="pick">Choose your category to open</div>
<div class="cats">${CATS.map(c=>`<img src="web/cats/${c}.webp" alt="">`).join('')}</div>
<div class="code"><div class="l"><small>YOUR INVITE CODE</small><div class="v">${(S.refcode||'XELLZVDA')}</div></div><div class="qr"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#cfcdfb" stroke-width="1.8"><rect x="2" y="2" width="6" height="6" rx="1.5"/><rect x="12" y="2" width="6" height="6" rx="1.5"/><rect x="2" y="12" width="6" height="6" rx="1.5"/><path d="M12 12h2m4 0v2m-6 4h2m2-2v2" stroke-linecap="round"/></svg></div><button class="cp" data-a="toast" data-v="Invite code copied">Copy</button></div>
<button class="inv" data-a="toast" data-v="Invite link copied">Invite friends</button>
<div class="promo">Have an invite or promo code? &nbsp;›</div></div></div>`;
render();
})();
