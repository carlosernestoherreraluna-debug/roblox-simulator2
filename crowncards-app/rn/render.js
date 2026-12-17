// Árbol Fabric (JSON) -> DOM. Port de tools/rnhost/tree2html.py
(function(){
function col(v){if(typeof v!=='number')return String(v);v=v>>>0;return 'rgba('+((v>>>16)&255)+','+((v>>>8)&255)+','+(v&255)+','+(((v>>>24)/255).toFixed(3))+')'}
function px(v){return typeof v==='string'?v:v+'px'}
var M={width:'width',height:'height',top:'top',left:'left',right:'right',bottom:'bottom',maxWidth:'max-width',minWidth:'min-width',maxHeight:'max-height',minHeight:'min-height',marginTop:'margin-top',marginBottom:'margin-bottom',marginLeft:'margin-left',marginRight:'margin-right',paddingTop:'padding-top',paddingBottom:'padding-bottom',paddingLeft:'padding-left',paddingRight:'padding-right',gap:'gap',borderRadius:'border-radius',borderWidth:'border-width'};
function css(p){var s='display:flex;box-sizing:border-box;flex-shrink:0;min-width:0;min-height:0;flex-direction:'+(p.flexDirection||'column')+';position:'+(p.position||'relative')+';';
 for(var k in M)if(k in p)s+=M[k]+':'+px(p[k])+';';
 if('inset' in p)s+='inset:'+px(p.inset)+';';
 if('paddingHorizontal' in p)s+='padding-left:'+px(p.paddingHorizontal)+';padding-right:'+px(p.paddingHorizontal)+';';
 if('paddingVertical' in p)s+='padding-top:'+px(p.paddingVertical)+';padding-bottom:'+px(p.paddingVertical)+';';
 if('marginHorizontal' in p)s+='margin-left:'+px(p.marginHorizontal)+';margin-right:'+px(p.marginHorizontal)+';';
 if('marginVertical' in p)s+='margin-top:'+px(p.marginVertical)+';margin-bottom:'+px(p.marginVertical)+';';
 if('padding' in p)s+='padding:'+px(p.padding)+';';
 if('flex' in p)s+=p.flex>0?'flex:'+p.flex+' 1 0%;':'flex:0 1 auto;';
 if('flexShrink' in p)s+='flex-shrink:'+p.flexShrink+';';
 if('flexGrow' in p)s+='flex-grow:'+p.flexGrow+';';
 if('alignItems' in p)s+='align-items:'+p.alignItems+';';
 if('alignSelf' in p)s+='align-self:'+p.alignSelf+';';
 if('justifyContent' in p)s+='justify-content:'+p.justifyContent+';';
 if('backgroundColor' in p)s+='background:'+col(p.backgroundColor)+';';
 if('borderColor' in p)s+='border-color:'+col(p.borderColor)+';';
 if(p.borderWidth)s+='border-style:solid;';
 if('opacity' in p)s+='opacity:'+p.opacity+';';
 if(p.animatedProperties!==undefined){var ea=[];
  if('animateOpacity' in p)s+='opacity:'+p.animateOpacity+';';
  if(p.animateTranslateX||p.animateTranslateY)ea.push('translate('+(p.animateTranslateX||0)+'px,'+(p.animateTranslateY||0)+'px)');
  if(p.animateScaleX!==undefined&&(p.animateScaleX!==1||p.animateScaleY!==1))ea.push('scale('+p.animateScaleX+','+p.animateScaleY+')');
  if(p.animateRotate)ea.push('rotate('+p.animateRotate+'deg)');
  if(ea.length)s+='transform:'+ea.join(' ')+';';
  if(p.animateBackgroundColor)s+='background:'+col(p.animateBackgroundColor)+';';
  if(p.animateBorderRadius)s+='border-radius:'+p.animateBorderRadius+'px;';}
 if(p.overflow==='hidden')s+='overflow:hidden;';
 if(p.transform){var tr=[];p.transform.forEach(function(d){for(var k in d){var v=d[k];tr.push(k+'('+(k.indexOf('translate')==0?px(v):v)+')')}});s+='transform:'+tr.join(' ')+';'}
 if(p.transformOrigin&&p.transformOrigin.length)s+='transform-origin:'+px(p.transformOrigin[0])+' '+px(p.transformOrigin[1])+';';
 if(p.pointerEvents==='none')s+='pointer-events:none;';
 return s}
function tcss(p){var s='';
 if('fontSize' in p)s+='font-size:'+p.fontSize+'px;';
 if('color' in p)s+='color:'+col(p.color)+';';
 if('fontFamily' in p)s+="font-family:'"+p.fontFamily+"',Manrope,system-ui,sans-serif;";
 if('fontWeight' in p)s+='font-weight:'+p.fontWeight+';';
 if('lineHeight' in p)s+='line-height:'+p.lineHeight+'px;';
 if('textAlign' in p)s+='text-align:'+p.textAlign+';';
 return s}
function text(n){var o='';(n.kids||[]).forEach(function(k){o+=k.view==='RCTRawText'?(k.props.text||''):text(k)});return o}
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function r(n){var v=n.view,p=n.props||{};
 if(v==='RCTRawText'||v==='ModalHostView'||v==='TrueSheetView')return '';
 if(v==='RCTText')return '<div data-t="'+n.tag+'" style="'+css(p)+tcss(p)+'white-space:pre-wrap">'+esc(text(n))+'</div>';
 if(v==='ViewManagerAdapter_ExpoImage'){var src=p.source;if(Array.isArray(src))src=src[0];var u=src&&src.uri;if(u&&u.indexOf('file://')===0){var bn=u.split('/').pop();u=(window.__ASSETS||{})[bn]||''}
  var fit=p.contentFit||'cover';var bs=fit==='contain'?'contain':fit==='fill'?'100% 100%':fit==='none'?'auto':'cover';
  return '<div style="'+css(p)+(u?'background:url(\''+u+'\') center/'+bs+' no-repeat;':'background:rgba(255,255,255,.06);')+'"></div>'}
 if(v==='ExpoLinearGradient'){var cs=(p.colors||[]).map(col);var ang=90;if(p.startPoint&&p.endPoint){ang=Math.atan2(p.endPoint[1]-p.startPoint[1],p.endPoint[0]-p.startPoint[0])*180/Math.PI+90}
  var loc=p.locations||[];var st=cs.map(function(c,i){return c+(loc[i]!==undefined?' '+(loc[i]*100)+'%':'')}).join(',');
  return '<div style="'+css(p)+'background:linear-gradient('+ang+'deg,'+st+')">'+(n.kids||[]).map(r).join('')+'</div>'}
 if(v==='SkiaPictureView')return skview(n,p);
 if(v==='NanoIconView'){var cp=(p.codepoints||[]).map(function(c){return String.fromCodePoint(c)}).join('');var c0=(p.colors&&p.colors.length)?col(p.colors[0]):'#fff';return '<div style="'+css(p)+'font-family:ui;font-size:'+(p.fontSize||14)+'px;line-height:1;color:'+c0+';align-items:center;justify-content:center;overflow:hidden">'+cp+'</div>'}
 if(v==='RNSScreen'&&p.activityState===0)return '';
 var inner=(n.kids||[]).map(r).join('');
 return '<div data-t="'+n.tag+'" data-v="'+v+'" style="'+css(p)+'">'+inner+'</div>'}
var CANV={};
function skview(n,p){var nid=n.props.nativeID;return '<div data-skia="'+nid+'" data-w="'+(p.width||0)+'" data-h="'+(p.height||0)+'" style="'+css(p)+'"></div>'}
window.collectLayouts=function(tree,el){var out=[];function visit(n){if(n.props&&n.props.onLayout===true){var d=el.querySelector('[data-t="'+n.tag+'"]');if(d)out.push({tag:n.tag,x:d.offsetLeft,y:d.offsetTop,w:d.offsetWidth,h:d.offsetHeight})}(n.kids||[]).forEach(visit)}(Array.isArray(tree)?tree:[tree]).forEach(visit);return out};
window.renderTree=function(tree,el,onView){var t=Array.isArray(tree)?tree:[tree];el.innerHTML=t.map(r).join('');
 [].forEach.call(el.querySelectorAll('[data-skia]'),function(d){var nid=d.getAttribute('data-skia'),w=+d.getAttribute('data-w'),h=+d.getAttribute('data-h');
  var c=CANV[nid];if(!c){c=document.createElement('canvas');CANV[nid]=c;c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';
   var off=c.transferControlToOffscreen();onView({type:'view',nid:+nid,canvas:off,w:d.offsetWidth||w||402,h:d.offsetHeight||h||874,dpr:Math.min(2,window.devicePixelRatio||1)},[off])}
  d.appendChild(c)})};
})();
