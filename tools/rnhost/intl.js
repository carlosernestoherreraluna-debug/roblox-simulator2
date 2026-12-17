// ---- Intl mínimo (en-US) ----
(function(){
if(typeof Intl!=='undefined')return;
function grp(s){return s.replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function NF(loc,o){o=o||{};this.o=o;this.loc=(Array.isArray(loc)?loc[0]:loc)||'en-US'}
NF.prototype.format=function(n){var o=this.o;n=Number(n);if(isNaN(n))return 'NaN';if(!isFinite(n))return (n<0?'-':'')+'∞';
 var neg=n<0||(1/n<0&&n===0&&false);var a=Math.abs(n);var st=o.style||'decimal';
 if(st==='percent')a=a*100;
 var minF=o.minimumFractionDigits,maxF=o.maximumFractionDigits;
 var dm=st==='currency'?2:(st==='percent'?0:0),dM=st==='currency'?2:(st==='percent'?0:3);
 if(minF==null&&maxF==null){minF=dm;maxF=dM}else if(minF==null){minF=Math.min(dm,maxF)}else if(maxF==null){maxF=Math.max(dM,minF)}
 var suf='';
 if(o.notation==='compact'){var u=[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']];for(var i=0;i<u.length;i++){if(a>=u[i][0]){a=a/u[i][0];suf=u[i][1];break}}if(o.maximumFractionDigits==null){maxF=a<100&&suf?1:0;minF=0}}
 var f=a.toFixed(Math.min(20,maxF));if(f.indexOf('.')>=0){var parts=f.split('.');var fr=parts[1];while(fr.length>minF&&fr.charAt(fr.length-1)==='0')fr=fr.slice(0,-1);f=parts[0]+(fr?'.'+fr:'')}
 var ip=f.split('.')[0],fp=f.split('.')[1];if(o.useGrouping!==false)ip=grp(ip);
 var body=ip+(fp?'.'+fp:'')+suf;
 if(st==='currency'){var c=o.currency||'USD';var sym={USD:'$',MXN:'MX$',EUR:'€',GBP:'£',JPY:'¥'}[c]||c+' ';body=sym+body}
 if(st==='percent')body=body+'%';
 if(st==='unit')body=body+' '+(o.unit||'');
 return (neg&&Number(f.replace(/,/g,''))!==0?'-':'')+body};
NF.prototype.formatToParts=function(n){return [{type:'literal',value:this.format(n)}]};
NF.prototype.resolvedOptions=function(){return Object.assign({locale:this.loc,numberingSystem:'latn',style:'decimal',minimumIntegerDigits:1,minimumFractionDigits:0,maximumFractionDigits:3,useGrouping:'auto',notation:'standard',signDisplay:'auto',roundingMode:'halfExpand'},this.o)};
NF.supportedLocalesOf=function(l){return [].concat(l||[])};
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function DF(loc,o){this.o=o||{};this.loc=(Array.isArray(loc)?loc[0]:loc)||'en-US'}
DF.prototype.format=function(d){d=d==null?new Date():new Date(d);var o=this.o,out=[];var tz=o.timeZone;
 var mo=d.getMonth(),da=d.getDate(),y=d.getFullYear(),h=d.getHours(),mi=d.getMinutes(),s=d.getSeconds();
 function p2(x){return (x<10?'0':'')+x}
 var ds=o.dateStyle,ts=o.timeStyle;var hasDate=o.year||o.month||o.day||o.weekday||ds,hasTime=o.hour||o.minute||o.second||ts;
 if(!hasDate&&!hasTime){return (mo+1)+'/'+da+'/'+y}
 var date='',time='';
 if(hasDate){var m=o.month,mm=ds==='long'||ds==='full'||m==='long'?MON[mo]:(ds==='medium'||m==='short'?MON[mo].slice(0,3):(m==='2-digit'?p2(mo+1):(mo+1)));
  var isText=(m==='long'||m==='short'||ds==='long'||ds==='full'||ds==='medium');
  var yy=o.year==='2-digit'?p2(y%100):y;
  if(isText){date=mm+(o.day||ds?' '+da:'')+((o.year||ds)?', '+yy:'');if(o.weekday||ds==='full')date=(o.weekday==='short'?DAY[d.getDay()].slice(0,3):DAY[d.getDay()])+', '+date}
  else{var a=[];if(o.month||ds)a.push(mm);if(o.day||ds)a.push(o.day==='2-digit'?p2(da):da);if(o.year||ds)a.push(yy);date=a.join('/');if(o.weekday)date=DAY[d.getDay()].slice(0,3)+', '+date}}
 if(hasTime){var h12=o.hour12!==false&&o.hourCycle!=='h23';var hh=h12?((h%12)||12):h;time=(o.hour==='2-digit'||!h12?p2(hh):hh)+':'+p2(mi);if(o.second||ts==='medium'||ts==='long')time+=':'+p2(s);if(h12)time+=' '+(h<12?'AM':'PM')}
 return date&&time?date+', '+time:(date||time)};
DF.prototype.formatToParts=function(d){return [{type:'literal',value:this.format(d)}]};
DF.prototype.resolvedOptions=function(){return {locale:this.loc,calendar:'gregory',numberingSystem:'latn',timeZone:this.o.timeZone||'America/Mexico_City'}};
DF.supportedLocalesOf=NF.supportedLocalesOf;
function PR(l,o){this.o=o||{}}PR.prototype.select=function(n){if(this.o.type==='ordinal'){var a=n%10,b=n%100;return a==1&&b!=11?'one':a==2&&b!=12?'two':a==3&&b!=13?'few':'other'}return n===1?'one':'other'};PR.prototype.resolvedOptions=function(){return {locale:'en-US'}};PR.supportedLocalesOf=NF.supportedLocalesOf;
function CO(l,o){this.o=o||{}}CO.prototype.compare=function(a,b){a=String(a);b=String(b);if(this.o.numeric){var na=parseFloat(a),nb=parseFloat(b);if(!isNaN(na)&&!isNaN(nb)&&na!==nb)return na<nb?-1:1}if(this.o.sensitivity==='base'||this.o.sensitivity==='accent'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};CO.prototype.resolvedOptions=function(){return {locale:'en-US'}};CO.supportedLocalesOf=NF.supportedLocalesOf;
function LF(l,o){this.o=o||{}}LF.prototype.format=function(a){a=[].slice.call(a);var w=this.o.type==='disjunction'?'or':'and';if(a.length<2)return a.join('');if(a.length===2)return a[0]+' '+w+' '+a[1];return a.slice(0,-1).join(', ')+', '+w+' '+a[a.length-1]};
function RTF(l,o){this.o=o||{}}RTF.prototype.format=function(v,u){u=String(u).replace(/s$/,'');var n=Math.abs(v);var t=n+' '+u+(n===1?'':'s');return v<0?t+' ago':'in '+t};
function DN(l,o){}DN.prototype.of=function(c){return c};
function Seg(){}Seg.prototype.segment=function(s){return Array.from(String(s)).map(function(c,i){return {segment:c,index:i,input:s}})};
globalThis.Intl={NumberFormat:NF,DateTimeFormat:DF,PluralRules:PR,Collator:CO,ListFormat:LF,RelativeTimeFormat:RTF,DisplayNames:DN,Segmenter:Seg,Locale:function(t){this.baseName=t;this.language=String(t).split('-')[0];this.toString=function(){return t}},getCanonicalLocales:function(l){return [].concat(l||[])},supportedValuesOf:function(){return []}};
})();
