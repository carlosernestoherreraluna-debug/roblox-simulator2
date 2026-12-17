import re,sys,bisect
L=open('hd/dec.js',errors='replace').read().split('\n')
import os,pickle
if os.path.exists('modidx.pkl'): starts=pickle.load(open('modidx.pkl','rb'))
else:
    starts=[i for i,l in enumerate(L) if re.match(r"\s+r\d+ = r\d+\.__d;",l)]
    pickle.dump(starts,open('modidx.pkl','wb'))
def bounds(n):
    i=bisect.bisect_right(starts,n-1)
    a=starts[i-1] if i else 0
    b=starts[i] if i<len(starts) else len(L)
    return a,b
pat=re.compile(r"'className': '([^']*)'|'([a-zA-Z]+\.[a-zA-Z]+(?:\.[a-zA-Z]+)*)'|'(variant|weight|size|color|source|name|from|to|fontSize|height|width|borderRadius|backgroundColor)': ('[^']*'|[0-9.]+)")
def dump(n):
    a,b=bounds(n);out=[]
    for i in range(a,b):
        for m in pat.finditer(L[i]):
            if m.group(1) is not None: out.append(('C',m.group(1)))
            elif m.group(2): out.append(('T',m.group(2)))
            else: out.append(('P',m.group(3)+'='+m.group(4)))
    return a,b,out
if __name__=='__main__':
    n=int(sys.argv[1]);a,b,o=dump(n)
    print('module lines',a,b)
    prev=None
    for t,v in o:
        if v==prev: continue
        prev=v
        print(t,v)
