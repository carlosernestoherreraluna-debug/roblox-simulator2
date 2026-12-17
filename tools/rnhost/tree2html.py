#!/usr/bin/env python3
"""Árbol Fabric (JSON) -> HTML/CSS. Uso: tree2html.py tree.json out.html"""
import json,sys
t=json.load(open(sys.argv[1]))
def col(v):
    if isinstance(v,(int,float)):
        v=int(v)&0xFFFFFFFF;a=(v>>24)/255;return 'rgba(%d,%d,%d,%.3f)'%((v>>16)&255,(v>>8)&255,v&255,a)
    return str(v)
def px(v):return v if isinstance(v,str) else '%gpx'%v
def css(n):
    p=n['props'];s=['display:flex','flex-direction:'+p.get('flexDirection','column'),'box-sizing:border-box','position:'+p.get('position','relative'),'flex-shrink:0','min-width:0','min-height:0']
    m={'width':'width','height':'height','top':'top','left':'left','right':'right','bottom':'bottom','maxWidth':'max-width','minWidth':'min-width','maxHeight':'max-height','minHeight':'min-height','marginTop':'margin-top','marginBottom':'margin-bottom','marginLeft':'margin-left','marginRight':'margin-right','paddingTop':'padding-top','paddingBottom':'padding-bottom','paddingLeft':'padding-left','paddingRight':'padding-right','gap':'gap','borderRadius':'border-radius','borderWidth':'border-width'}
    for k,c in m.items():
        if k in p:s.append('%s:%s'%(c,px(p[k])))
    if 'inset' in p:s.append('inset:'+px(p['inset']))
    if 'paddingHorizontal' in p:s.append('padding-left:%s;padding-right:%s'%((px(p['paddingHorizontal']),)*2))
    if 'paddingVertical' in p:s.append('padding-top:%s;padding-bottom:%s'%((px(p['paddingVertical']),)*2))
    if 'marginHorizontal' in p:s.append('margin-left:%s;margin-right:%s'%((px(p['marginHorizontal']),)*2))
    if 'marginVertical' in p:s.append('margin-top:%s;margin-bottom:%s'%((px(p['marginVertical']),)*2))
    if 'padding' in p:s.append('padding:'+px(p['padding']))
    if 'flex' in p:s.append('flex:%g 1 0%%'%p['flex'] if p['flex']>0 else 'flex:0 1 auto')
    if p.get('flexShrink')==0 or 'flexShrink' in p:s.append('flex-shrink:%g'%p['flexShrink'])
    if 'flexGrow' in p:s.append('flex-grow:%g'%p['flexGrow'])
    if 'alignItems' in p:s.append('align-items:'+p['alignItems'].replace('flex-','flex-'))
    if 'alignSelf' in p:s.append('align-self:'+p['alignSelf'])
    if 'justifyContent' in p:s.append('justify-content:'+p['justifyContent'])
    if 'backgroundColor' in p:s.append('background:'+col(p['backgroundColor']))
    if 'borderColor' in p:s.append('border-color:'+col(p['borderColor']))
    if p.get('borderWidth'):s.append('border-style:solid')
    if 'opacity' in p:s.append('opacity:%g'%p['opacity'])
    if p.get('overflow')=='hidden':s.append('overflow:hidden')
    if 'transform' in p:
        tr=[]
        for d in p['transform']:
            for k,v in d.items():tr.append('%s(%s)'%({'translateX':'translateX','translateY':'translateY','scale':'scale','scaleX':'scaleX','scaleY':'scaleY','rotate':'rotate'}.get(k,k),(px(v) if k.startswith('translate') else (v if k.startswith('scale') else v))))
        s.append('transform:'+' '.join(tr))
    return ';'.join(s)
def tcss(p):
    s=[]
    if 'fontSize' in p:s.append('font-size:%gpx'%p['fontSize'])
    if 'color' in p:s.append('color:'+col(p['color']))
    if 'fontFamily' in p:s.append("font-family:'%s',sans-serif"%p['fontFamily'])
    if 'fontWeight' in p:s.append('font-weight:'+str(p['fontWeight']))
    if 'lineHeight' in p:s.append('line-height:%gpx'%p['lineHeight'])
    if 'textAlign' in p:s.append('text-align:'+p['textAlign'])
    return ';'.join(s)
def text(n):
    out=''
    for k in n['kids']:
        out+=k['props'].get('text','') if k['view']=='RCTRawText' else text(k)
    return out
def r(n,depth=0):
    v=n['view'];p=n['props']
    if v=='RCTRawText':return ''
    if v=='RCTText':
        return '<div style="%s;%s;white-space:pre-wrap">%s</div>'%(css(n),tcss(p),text(n).replace('<','&lt;'))
    if v=='ViewManagerAdapter_ExpoImage':
        return '<div style="%s;background:#444" data-img="%s"></div>'%(css(n),json.dumps(p.get('source',''))[:80].replace('"',"'"))
    if v=='NanoIconView':
        return '<div style="%s;color:%s" data-cp="%s"></div>'%(css(n),col(p.get('color',0xffffffff)),p.get('codepoints',''))
    if v=='ModalHostView' or v=='TrueSheetView':return ''
    inner=''.join(r(k,depth+1) for k in n['kids'])
    return '<div data-v="%s" style="%s">%s</div>'%(v,css(n),inner)
html='<!doctype html><meta charset=utf-8><style>html,body{margin:0;background:#0b0a1c}#phone{display:flex;flex-direction:column;width:402px;height:874px;position:relative;overflow:hidden;font-family:Manrope,system-ui,sans-serif}</style><div id=phone>'+''.join(r(n) for n in t)+'</div>'
open(sys.argv[2],'w').write(html)
