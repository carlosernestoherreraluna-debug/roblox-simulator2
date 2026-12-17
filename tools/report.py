import mod,re,glob
src=''.join(open(f).read() for f in glob.glob('/home/user/roblox-simulator2/crowncards-app/app*.js'))
syn={'text-content-default':'text-white','text-content-on-dark-muted':'text-[#b3b3b3]','bg-brand-purple/12':'bg-brand-purple/10'}
def norm(c):
    c=c.replace('text-content-default/','text-white/').replace('bg-content-default/','bg-white/')
    return syn.get(c,c)
A={
'home':['packs.categoriesTitle','packs.allTitle'],
'inventory':['inventory.listView','vault.totalMarketValue','inventory.vaulted','inventory.emptyTitle','vault.reviewSelection'],
'rewards':['dailyRewards.currentStreak','dailyRewards.dayShort','rewards.offersTitle'],
'spin':['dailySpin.freeDailySpin'],
'social-lb':['social.leaderboard.yourPosition'],
'social-friends':['social.friends.nudge','social.friends.allFriends'],
'chat':['social.chat.placeholder','social.chat.online','social.chat.emptyTitle'],
'profile':['profile.topCards'],'tier':['tier.yourTier'],
'refer':['refer.yourCode','refer.whatYouEarn'],
'wallet':['wallet.availableBalance','wallet.recentTitle'],
'settings':['settingsMenu.rows.supportTitle'],
'giveaway':['giveaway.yourEntries'],'chase':['chaseEvent.chanceLabel'],
'halloween':['halloweenEvent.badges.title'],'limited':['limitedEvent.rulesTitle'],
'pack-odds':['odds.title','volatility.normal'],
'fusion':['fusion.screen.intro'],'gift':['giftPack.timeToClaim'],
'login':['auth.title'],'deposit':['deposit.addFunds'],'insufficient':['insufficientBalance.title'],
'lock-cards':['lockCards.title'],'pack-settings':['packSettings.title'],'card-settings':['cardSettings.title'],
}
import sys
for name,keys in A.items():
    cl=set();ok=False
    for k in keys:
        n=None
        for i,l in enumerate(mod.L):
            if "'"+k+"'" in l: n=i+1;break
        if n is None: continue
        ok=True
        a,b,o=mod.dump(n)
        for t,v in o:
            if t=='C': cl|=set(norm(x) for x in v.split())
    if not ok: print(name,'-- sin ancla'); continue
    miss=sorted(c for c in cl if c not in src)
    print(f"{name}: {len(cl)-len(miss)}/{len(cl)}  faltan: {' '.join(miss[:14])}")
