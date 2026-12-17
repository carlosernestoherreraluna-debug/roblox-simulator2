import re,sys,json,copy
ALL=[]
sys.path.insert(0,'..');sys.path.insert(0,'.')
L=open('hd/dec.js',errors='replace').read().split('\n')
class N:  # JSX node
    def __init__(s,comp,props): s.comp=comp;s.props=props;s.kids=[]
def lit(sv):
    sv=sv.strip().rstrip(';')
    if sv in('null','undefined'): return None
    if sv=='true':return True
    if sv=='false':return False
    if re.fullmatch(r"-?[0-9.]+",sv): return float(sv) if '.' in sv else int(sv)
    m=re.fullmatch(r"'((?:[^'\\]|\\.)*)'",sv)
    if m: return m.group(1)
    return ('?',sv)
def parse_obj(s):
    # {'a': 1, 'b': null, ...}  top-level split on commas not in quotes/brackets
    s=s.strip()[1:-1];items=[];cur='';q=False;d=0;esc=False
    for ch in s:
        if esc: cur+=ch;esc=False;continue
        if ch=='\\': cur+=ch;esc=True;continue
        if ch=="'": q=not q
        if not q:
            if ch in '[{(':d+=1
            if ch in ']})':d-=1
            if ch==',' and d==0: items.append(cur);cur='';continue
        cur+=ch
    if cur.strip(): items.append(cur)
    out=[]
    for it in items:
        m=re.match(r"\s*'((?:[^'\\]|\\.)*)':\s*(.*)$",it,re.S)
        if m: out.append([m.group(1),lit(m.group(2))])
    return out
def run(a,b,show=True):
    R={};cur_t=None
    out=[]
    def val(r): return R.get(r,('reg',r))
    for i in range(a,b):
        l=L[i].strip()
        m=re.match(r"(r\d+) = function\(.*\{ // Original name: (\w+)",l)
        if m: out.append(('FUNC',m.group(2)));continue
        m=re.match(r"(r\d+) = (\{.*\});$",l)
        if m:
            R[m.group(1)]=['obj',parse_obj(m.group(2))] ;continue
        m=re.match(r"(r\d+) = new Array\((\d+)\);",l)
        if m: R[m.group(1)]=['arr',[None]*int(m.group(2))];continue
        m=re.match(r"(r\d+) = (-?[0-9.]+);",l)
        if m: R[m.group(1)]=('num',lit(m.group(2)));continue
        m=re.match(r"(r\d+) = ('(?:[^'\\]|\\.)*');",l)
        if m: R[m.group(1)]=('str',lit(m.group(2)));continue
        m=re.match(r"(r\d+)\[(r?\d+)\] = (r\d+);",l)
        if m:
            t=R.get(m.group(1));k=m.group(2)
            if k.startswith('r'):
                kv=R.get(k);k=kv[1] if kv and kv[0]=='num' else None
            else:k=int(k)
            v=val(m.group(3))
            if t and k is not None:
                if t[0]=='obj' and k<len(t[1]): t[1][k][1]=v
                elif t[0]=='arr' and k<len(t[1]): t[1][k]=v
            continue
        m=re.match(r"(r\d+) = (r\d+)\.(jsxs?|Fragment);",l)
        if m: R[m.group(1)]=('fn',m.group(3));continue
        m=re.match(r"(r\d+) = (r\d+)\.(\w+);",l)
        if m:
            b0=R.get(m.group(2))
            if m.group(3)=='t': R[m.group(1)]=('tfn',);continue
            R[m.group(1)]=('prop',m.group(3));continue
        m=re.match(r"(r\d+) = (r\d+)\.bind\(r\d+\)\((.*)\);",l)
        if m:
            f=R.get(m.group(2));args=[x.strip() for x in m.group(3).split(',')]
            if f and f[0]=='fn':
                comp=val(args[0]);pr=val(args[1]) if len(args)>1 else ['obj',[]]
                pr=copy.deepcopy(pr)
                nd=('node',comp,pr,len(ALL));ALL.append(nd)
                R[m.group(1)]=nd
            elif f and f[0]=='tfn':
                a0=val(args[0]);R[m.group(1)]=('T',a0[1] if a0[0]=='str' else '?')
            continue
    return R,out
def render(v,ind=0,depth=0):
    sp='  '*ind
    if v is None: return sp+'∅'
    if isinstance(v,tuple):
        if v[0]=='node':
            comp=v[1];name=comp[1] if comp[0]=='prop' else (comp[1] if comp[0]=='str' else str(comp))
            props=v[2][1] if v[2][0]=='obj' else []
            ps=[];kids=None
            for k,val in props:
                if k=='children': kids=val;continue
                if isinstance(val,tuple) and val[0] in('node','T'): ps.append(f"{k}=<{val[0]}>")
                elif val is None: ps.append(f"{k}=…")
                else:
                    s=val if not isinstance(val,tuple) else str(val[1] if len(val)>1 else val)
                    ps.append(f"{k}={s!r}" if not isinstance(val,(int,float)) else f"{k}={val}")
            s=sp+f"<{name} "+' '.join(ps)+'>'
            if kids is not None and depth<30:
                s+='\n'+render(kids,ind+1,depth+1)
            return s
        if v[0]=='T': return sp+f"{{t:{v[1]}}}"
        return sp+str(v)
    if isinstance(v,list):
        if v and v[0]=='arr': return '\n'.join(render(x,ind,depth) for x in v[1] if x is not None)
        if v and v[0]=='obj': return sp+str(v)
    return sp+str(v)
if __name__=='__main__':
    a,b=int(sys.argv[1]),int(sys.argv[2])
    R,out=run(a,b)
    # find nodes that are never children: roots. simply print last 'node' with className flex-1...
    # print all top-level nodes (nodes not referenced inside others)
    used=set()
    def mark(v):
        if isinstance(v,tuple) and v and v[0]=='node':
            used.add(v[3]);
            for k,x in (v[2][1] if v[2][0]=='obj' else []): mark(x)
        elif isinstance(v,list):
            for x in v[1] if v and v[0]=='arr' else (v[1] if v and v[0]=='obj' else []):
                mark(x[1] if isinstance(x,list) and len(x)==2 and isinstance(x[0],str) and v[0]=='obj' else x)
    for n in ALL: mark_children=None
    for n in ALL:
        for k,x in (n[2][1] if n[2][0]=='obj' else []):
            if k=='children': mark(x)
    for n in ALL:
        if n[3] not in used: print('== ROOT');print(render(n))
