import json,sys,re
for l in open(sys.argv[1]):
    if l.startswith('TREE '): t=json.loads(l[5:]);break
def show(n,d=0):
    p=n['props']
    txt=p.get('text')
    s='  '*d+n['view']+(' "'+txt+'"' if txt else '')
    ex={k:v for k,v in p.items() if k in('accessibilityLabel','source','width','height','backgroundColor')}
    print(s, json.dumps(ex)[:120] if ex else '')
    for k in n['kids']: show(k,d+1)
for n in t: show(n)
