#!/usr/bin/env python3
"""Genera api.js: respuestas falsas de la API tRPC (capturas reales + usuario falso editable)."""
import json,glob,re,os,sys
H=os.path.dirname(os.path.abspath(__file__))
SC=os.environ.get('CAPDIR','/tmp/claude-0/s/834708970792/scratchpad')
api={}
for f in sorted(glob.glob(SC+'/api_*.json')):
    m=re.match(r'api_(.+)_(\d+)\.json',os.path.basename(f))
    try:d=json.load(open(f))
    except Exception:continue
    if not isinstance(d,list):continue
    for p,r in zip(m.group(1).split(','),d):
        try:api[p]=r['result']['data']['json']
        except Exception:pass
RD='/home/user/roblox-simulator2/crowncards-app/realdata/'
try:api['packs.list']=json.load(open(RD+'packs.list.json'))['result']['data']['json']
except Exception as e:print('packs.list',e)
user=json.load(open(H+'/fake_user.json'))
api.update(user)
open(H+'/api.js','w').write('globalThis.__API='+json.dumps(api)+';\n')
print(len(api),'procedures')
