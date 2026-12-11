/* empty css                      */import{n as e,o as t,s as n,t as r,u as i}from"./jsxRuntime.module-DQZgU0Ib.js";import{t as a}from"./lang-BApLNMi2.js";import{d as o,f as s,g as c,h as l,o as u,u as d}from"./metinler-CnVmF3bI.js";import{t as f}from"./skins-BFlVH3AI.js";import{i as p,n as m,r as h,t as g}from"./itemIcons-Bkjpi5i1.js";import{r as _,t as v}from"./pikselIkon-CKtuUeG8.js";import{g as y,m as b,p as x,r as S,t as C}from"./relations-CzaPr5C9.js";import{t as w}from"./en-Drej3pXj.js";import{d as T,g as E,i as ee,m as D,t as O,v as k}from"./battle-C182jYxH.js";import{a as A,n as j,o as te,r as M,s as ne,t as N}from"./strings-BF_Mrxiq.js";function re(e){let t=new Map;for(let n of e)S[n.irk].bolge!==`canavar`&&t.set(n.irk,(t.get(n.irk)??0)+1);let n;for(let[e,r]of t)r>=2&&(!n||r>t.get(n))&&(n=e);let r=P(e).some(e=>e.tur===`dusman`);if(n){let t=S[n].bolge,i=e.flatMap((e,n)=>S[e.irk].bolge===t?[]:[n]);if(i.length<=1)return{tur:`diyar`,irk:n,bolge:t,yabanci:i,...!i.length&&!r?{cizgisiz:!0}:{}}}let i=new Set(e.map(e=>S[e.irk].bolge));return i.size===1&&!r?{tur:`mukemmel`,bolge:[...i][0],yabanci:[]}:{tur:`parali`,yabanci:[]}}function P(e){let t=[];for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=C(e[n].irk,e[r].irk);i!==`notr`&&t.push({a:n,b:r,tur:i})}return t}function F(e){let t=0;for(let n of e){for(let[e,r]of Object.entries(n.faces))t+=r.temel*Number(e)*y.YETENEK_DEGER;n.ilahi&&(t+=y.ILAHI_DEGER);for(let e of E(n))t+=D(e)}return Math.round(t)}var I=e=>Math.round(F(e)*y.GECIS_ORANI);function ie(e,t=y.KAHIN_DENEME){let n=0;for(let r=1;r<=t;r++){let t=ee({...e,seed:r}).state;for(;!t.outcome;)t=O(t,{t:`pass`}).state;t.outcome===`kazandi`&&n++}return n/t}function L(e){return e<y.KAHIN_ESIK.DUSUK?`dusuk`:e>=y.KAHIN_ESIK.YUKSEK?`yuksek`:`orta`}function ae(e,t,n,r=re(e)){return{goz:t,koken:r,kahramanlar:e.map((e,n)=>{let i=k(e),a={def:i},o=E(e),s=ne.map(e=>{let n=i.faces[e],r={sayi:e,dolu:!!n};return n&&t>=1&&(r.yetenek=n,r.element=n.element),n&&t>=2&&(r.guc=Math.round(T(a,n,e,!1,[])*10)/10),n&&t>=4&&(r.etiket=n.etiket??null),r});return{sira:n,def:e,doluYuz:s.filter(e=>e.dolu).length,yuzler:s,esyaRenk:o.map(e=>({yuva:e.yuva,nadirlik:e.nadirlik,...e.tur?{tur:e.tur}:{}})),...t>=3?{esyalar:o,silah:i.silah??null}:{},...t>=4?{ilahi:!!i.ilahi}:{},...t>=5?{hiz:i.stats.hiz}:{},yabanci:r.yabanci.includes(n)}}),...t>=1?{cizgiler:P(e)}:{},...t>=6&&n?{kahin:L(ie({heroes:[...e],...n}))}:{},...t>=2?{ucret:I(e)}:{}}}var oe={kask:[`deribaslik`,`demirmigfer`,`buyuculkulah`],zirh:[`derizirh`,`zincirgomlek`,`levhazirh`],kolye:[`tilsimkolye`,`disgerdanlik`,`kristalmedalyon`],yuzuk1:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`],yuzuk2:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`]},se={kilic:[`demirkilic`],balta:[`genkilic`],yay:[`kisayay`,`uzunyay`],hancer:[`kisahancer`,`egrihancer`],asa:[`dalasa`,`kristalasa`]},ce={siradan:`siradan`,nadir:`nadir`,destansi:`epik`,efsanevi:`efsanevi`};function le(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function ue(e,t=``){let n=e.yuva===`silah`?se[e.tur??`kilic`]:oe[e.yuva],r=le(e.id),i=p({base:n[r%n.length],rarity:ce[e.nadirlik],uid:r>>>3});return i?{url:`${t}${h}`,x:i.x,y:i.y,boy:m,sayfa:g}:null}var de={altin:[`..ggggg..`,`.gyyyyyg.`,`gywwyyyyg`,`gywyyyyyg`,`gyyyyyyog`,`gyyyyyyog`,`gyyyyyoog`,`.gyyooog.`,`..ggggg..`],kemik:[`.ww......`,`wwwe.....`,`wwwwe....`,`.ewwwe...`,`...ewwe..`,`....ewwwe`,`.....ewww`,`......eww`,`.......e.`],kalp:[`.rr...rr.`,`rhhr.rrrr`,`rhrrrrrrr`,`rrrrrrrrr`,`rrrrrrrdr`,`.rrrrrdd.`,`..rrrdd..`,`...rdd...`,`....d....`],kalpBos:[`.qq...qq.`,`qqqq.qqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`.qqqqqqq.`,`..qqqqq..`,`...qqq...`,`....q....`],kat:[`hhh......`,`sss......`,`ssshhh...`,`ssssss...`,`sssssshhh`,`sssssssss`,`sssssssss`,`ttttttttt`,`.........`],kese:[`..t...t..`,`...ttt...`,`...bbb...`,`..bbbbb..`,`.bbcbbbb.`,`bbcbbbbbb`,`bbbbbbbdb`,`bbbbbbddb`,`.bbbbbbb.`],parca:[`....m....`,`...mlm...`,`..mllpm..`,`..mlppm..`,`.mlpppnm.`,`.mpppnnm.`,`..mppnm..`,`...mnm...`,`....m....`],hamle:[`.zzzzzzz.`,`zxxxxxxxz`,`zxyxxxxxz`,`zxxxxxxxz`,`zxxxyxxxz`,`zxxxxxxxz`,`zxxxxxyxz`,`zxxxxxxxz`,`.zzzzzzz.`],yukselt:[`....v....`,`...vvv...`,`..vvvvv..`,`.vvvvvvv.`,`...vvv...`,`...vvv...`,`...vvv...`,`...vvv...`,`...uuu...`]},fe={k:1707528,g:10115604,y:16764746,w:16774848,o:14719530,e:12101260,r:14168638,h:16751242,d:9049634,q:3810352,s:9075342,t:4864592,b:10512442,c:13671002,m:5909114,l:15782143,p:11563232,n:8405168,z:2759728,x:5916264,v:8315018,u:3836490},pe={},me=e=>pe[e]??=v(de[e]),he=e=>t=>e===`kemik`&&t===`w`?15852486:fe[t],ge={},_e=e=>ge[e]??=_(me(e),he(e)),R=`./`,z=e=>e===0?`0`:`calc(var(--k,1)*${e}px)`;function B({ad:e,kat:t=2,baslik:n,buyuk:i=!1}){let a=11*t*(i?2:1);return r(`img`,{class:`zk-ikon${i?` buyuk`:``}`,src:_e(e),width:a,height:a,alt:``,title:n,draggable:!1})}function V({n:e,max:t,kat:n=2}){return r(`span`,{class:`zk-kalpler`,"aria-hidden":`true`,children:Array.from({length:t},(t,i)=>r(B,{ad:i<e?`kalp`:`kalpBos`,kat:n},i))})}function H({e,kat:t=1}){let n=ue(e,R),i=(n?.boy??32)*t,a={display:`inline-block`,verticalAlign:`middle`,flex:`none`,width:z(i),height:z(i),imageRendering:`pixelated`};return n?r(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:{...a,backgroundImage:`url(${n.url})`,backgroundRepeat:`no-repeat`,backgroundPosition:`${z(-n.x*t)} ${z(-n.y*t)}`,backgroundSize:`${z(n.sayfa.w*t)} ${z(n.sayfa.h*t)}`}}):r(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:a})}var U=null,ve=null;function ye(){return ve??=fetch(`${R}sprites/manifest.json`).then(e=>e.json()).then(e=>{U=e}).catch(()=>{U={}}),ve}var W=new Map,be=new Map;function xe(e,t,n,r=4,i=16){let a=t,o=n,s=-1,c=-1;for(let l=0;l<n;l++)for(let n=0;n<t;n++)e[(l*t+n)*r+(r-1)]<=i||(n<a&&(a=n),n>s&&(s=n),l<o&&(o=l),l>c&&(c=l));return s<0?null:{x:a,y:o,w:s-a+1,h:c-o+1}}function Se(e,t,n,r){let i=`${e.url}#${t},${n}`;if(W.has(i))return W.get(i);let a=be.get(i);a||(a=new Promise(r=>{let a=new Image;a.onload=()=>{try{let r=document.createElement(`canvas`);r.width=e.frameWidth,r.height=e.frameHeight;let o=r.getContext(`2d`,{willReadFrequently:!0});o.drawImage(a,t*e.frameWidth,n*e.frameHeight,e.frameWidth,e.frameHeight,0,0,e.frameWidth,e.frameHeight),W.set(i,xe(o.getImageData(0,0,r.width,r.height).data,r.width,r.height))}catch{W.set(i,null)}r()},a.onerror=()=>{W.set(i,null),r()},a.src=`${R}${e.url}`}),be.set(i,a)),a.then(r)}function Ce({gorunum:e,olu:i=!1,kat:a=2,kirp:o=.75,dar:s=!1}){let[,c]=t(0);n(()=>{U||ye().then(()=>c(e=>e+1))},[]);let l=f[e],u=l&&U?.[l.sheet],d=u?.frameWidth??32,p=u?.frameHeight??32,m=u?Math.max(0,u.rows.findIndex(e=>e.name===`idle`)):0,h=(u&&s?Se(u,0,m,()=>c(e=>e+1)):null)??{x:Math.round((d-d*o)/2),y:Math.round(p-p*o),w:Math.round(d*o),h:Math.round(p*o)};return u?r(`span`,{class:`zk-portre${i?` olu`:``}${s?` dar`:``}`,style:{width:z(h.w*a),height:z(h.h*a),backgroundImage:`url(${R}${u.url})`,backgroundPosition:`${z(-(0*d+h.x)*a)} ${z(-(m*p+h.y)*a)}`,backgroundSize:`${z(u.cols*d*a)} auto`}}):r(`span`,{class:`zk-portre`,style:{width:z(h.w*a),height:z(h.h*a)}})}function we({o:e}){let t;switch(e.tur){case`esya`:t=r(H,{e:e.esya,kat:2});break;case`boluk`:t=r(i,{children:e.canavarlar.map((t,n)=>r(Ce,{gorunum:t.gorunum,kat:e.canavarlar.length>3?2:3,dar:!0},n))});break;case`onarim`:t=r(B,{ad:`kalp`,buyuk:!0});break;case`altin`:t=r(B,{ad:`altin`,buyuk:!0});break;case`hamle`:t=r(B,{ad:`hamle`,buyuk:!0});break;case`parca`:t=r(B,{ad:`parca`,buyuk:!0});break;case`yukselt`:t=r(B,{ad:`yukselt`,buyuk:!0})}return r(`div`,{class:`zk-odul-gorsel`,"aria-hidden":`true`,children:t})}var Te={siradan:`#d8d0c4`,nadir:`#6fb4ff`,destansi:`#c58cff`,efsanevi:`#ffb347`},Ee=`./`,G=e=>`url(${Ee}ui/franuka/${e}.png)`,De=`
.zk{--u:1px;--ub:2px;--k:1;--f:20px;--fb:30px;--yazi:#fff1dc;--soluk:#d8b8a8;--altin:#ffd36a;--golge:#1a0e08;position:fixed;inset:0;z-index:80;display:flex;
  align-items:flex-start;justify-content:center;padding:calc(var(--u)*8) calc(var(--u)*6);box-sizing:border-box;overflow:auto;
  background:radial-gradient(ellipse at 50% 35%,#1c1224c0,#07050af0 75%);
  font-family:'Jersey 10',ui-monospace,monospace;font-size:var(--f);line-height:1.1;color:var(--yazi);letter-spacing:.02em}
@media (min-width:900px) and (min-height:560px){.zk{--u:2px}}
@media (min-width:1900px) and (min-height:1000px){.zk{--u:3px;--ub:3px;--k:1.5;--f:30px;--fb:40px}}
@media (min-width:2540px) and (min-height:1400px){.zk{--u:4px;--ub:4px;--k:2;--f:40px;--fb:60px}}
@media (min-width:900px){
  .zk-box{display:flex;flex-direction:column;max-height:calc(100vh - var(--u)*16)}
  .zk-box > *{flex:none}
  .zk-box > .zk-liste,.zk-box > .zk-kolon,.zk-box > .zk-kartlar{flex:0 1 auto;min-height:0;overflow:auto}
  .zk-box > .zk-kolon{grid-template-rows:minmax(0,1fr)}
  .zk-kolon > div{min-height:0;overflow:auto;padding-right:var(--u)}
}
.zk,.zk *{scrollbar-width:thin;scrollbar-color:#8f4d57 #2e203080}
.zk *{box-sizing:border-box}
.zk img,.zk .zk-portre,.zk .zk-esya-ikon{image-rendering:pixelated}
.zk-box{max-width:calc(var(--k)*1180px);width:100%;margin:auto 0;border:calc(var(--u)*10) solid transparent;
  border-image:${G(`panel`)} 10 fill / calc(var(--u)*10) / 0 stretch;padding:calc(var(--u)*2) calc(var(--u)*4) calc(var(--u)*4)}
.zk h2{display:table;margin:0 auto calc(var(--u)*5);height:calc(var(--ub)*16);line-height:calc(var(--ub)*16);padding:0 calc(var(--ub)*6);
  border:0 solid transparent;border-width:0 calc(var(--ub)*10);border-image:${G(`plaque`)} 0 10 fill / 0 calc(var(--ub)*10) / 0 stretch;
  font-size:var(--fb);font-weight:400;color:var(--yazi);text-shadow:0 var(--ub) 0 var(--golge);white-space:nowrap}
.zk h3{margin:calc(var(--u)*5) 0 calc(var(--u)*3);font-size:var(--f);font-weight:400;color:var(--altin);text-shadow:0 var(--u) 0 var(--golge);
  border-bottom:var(--u) solid #8f4d57;padding-bottom:var(--u)}
.zk b{font-weight:400;color:var(--altin)}
.zk-ac{margin:0 0 calc(var(--u)*5);color:var(--soluk);text-align:center}
.zk-ust{display:flex;flex-wrap:wrap;gap:calc(var(--u)*3);align-items:center;justify-content:center;margin-bottom:calc(var(--u)*4)}
.zk-rozet{display:inline-flex;align-items:center;gap:calc(var(--u)*3);min-height:calc(var(--u)*15);padding:0 calc(var(--u)*4);
  border:calc(var(--u)*2) solid transparent;border-image:${G(`thin`)} 4 fill / calc(var(--u)*4) / 0 stretch;color:var(--yazi);white-space:nowrap}
.zk-rozet.kalp{color:#ffb0a8}
.zk-kalpler{display:inline-flex;gap:var(--u)}
.zk-ikon{display:inline-block;vertical-align:middle;flex:none;width:calc(var(--u)*11);height:calc(var(--u)*11)}
.zk-ikon.buyuk{width:calc(var(--u)*22);height:calc(var(--u)*22)}
.zk-ikonlu{display:flex;flex-wrap:wrap;align-items:center;gap:calc(var(--u)*2)}
.zk-fiyat{display:inline-flex;align-items:center;gap:var(--u);color:var(--altin);white-space:nowrap}
.zk-kartlar{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,calc(var(--k)*220px)),1fr));gap:calc(var(--u)*5)}
.zk-kart{border:calc(var(--u)*2) solid transparent;border-image:${G(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;
  padding:calc(var(--u)*4);display:flex;flex-direction:column;gap:calc(var(--u)*3)}
.zk-kart.sec{border-image-source:${G(`card-on`)}}
.zk-kart.pasif{opacity:.55}
.zk-ad{color:var(--altin)}
.zk-kucuk{font-size:var(--f);color:var(--soluk)}
.zk-liste{display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.zk .zk-oz{display:block;font-size:calc(var(--f)*.9);line-height:1.05;color:var(--soluk)}
.zk-parca{cursor:help}
.zk-liste > *{flex:none}
.zk-satir{display:flex;gap:calc(var(--u)*3);align-items:center;justify-content:space-between;min-height:calc(var(--u)*17);
  border:calc(var(--u)*2) solid transparent;border-image:${G(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;padding:0 calc(var(--u)*3)}
.zk-satir.sec{border-image-source:${G(`card-on`)}}
.zk-satir{flex-wrap:wrap}
.zk-satir > :first-child{flex:1 1 calc(var(--u)*90);min-width:0}
.zk-satir > button{flex:none}
.zk-kolon{display:grid;grid-template-columns:minmax(calc(var(--k)*220px),1fr) minmax(calc(var(--k)*280px),1.4fr) minmax(calc(var(--k)*240px),1.1fr);gap:calc(var(--u)*6)}
@media (max-width:899px){.zk-kolon{grid-template-columns:1fr}}
.zk-oda{border:calc(var(--u)*2) dashed #8f4d57;background:#2e203080;padding:calc(var(--u)*3);min-height:calc(var(--u)*30);cursor:pointer}
.zk-oda.hedef{border-color:var(--altin);background:#4a3a2080}
.zk-cip{display:inline-flex;align-items:center;gap:var(--u);margin:var(--u);padding:0 calc(var(--u)*3) 0 var(--u);min-height:calc(var(--u)*15);
  border:calc(var(--u)*2) solid transparent;border-image:${G(`thin`)} 4 fill / calc(var(--u)*4) / 0 stretch;cursor:pointer}
.zk-cip.sec{border-image-source:${G(`card-on`)}}
.zk-cip.sampiyon{color:#e0b8ff}
.zk-esya{display:inline-flex;align-items:center;gap:calc(var(--u)*3);min-width:0}
.zk-esya > span{min-width:0}
.zk-esya > span > .zk-kucuk{display:block}
.zk-esya-ikon,.zk-ikon-kutu{display:inline-block;flex:none;background-repeat:no-repeat;outline:var(--u) solid #1a0e08;background-color:#2e2030}
.zk-ikon-kutu{display:inline-flex;align-items:center;justify-content:center;width:calc(var(--k)*32px);height:calc(var(--k)*32px)}
.zk-esya-ikon[data-nad=nadir]{box-shadow:0 0 0 var(--u) #6fb4ff}
.zk-esya-ikon[data-nad=destansi]{box-shadow:0 0 0 var(--u) #c58cff}
.zk-esya-ikon[data-nad=efsanevi]{box-shadow:0 0 0 var(--u) #ffb347}
.zk-portre{display:inline-block;flex:none;background-repeat:no-repeat}
.zk-portre.olu{filter:grayscale(1) brightness(.7) sepia(.35)}
.zk-cip .zk-portre{margin:calc(var(--u)*-2) 0}
.zk-cip .zk-portre.dar{margin:var(--u) var(--u) var(--u) 0;align-self:flex-end}
/* Dar masaüstü penceresi (1024×600): Pazar ve oda sütunları genişler (satır metni dört satıra bölünmez, çipler ikişer
   sığar); sağ sütun daralır, düğmelerin iç boşluğu kısalır ki üç düğme tek sırada kalsın. */
@media (min-width:900px) and (max-width:1150px){.zk-kolon{grid-template-columns:minmax(220px,1.3fr) minmax(280px,1.3fr) minmax(250px,.9fr);gap:calc(var(--u)*4)}
  .zk-cip{padding-right:calc(var(--u)*2)}
  .zk-kolon .zk-satir > button{padding:0 calc(var(--u)*5)}}
.zk-oda{display:flex;flex-wrap:wrap;align-items:stretch;align-content:flex-start}
.zk-oda > .zk-kucuk{flex:0 0 100%}
.zk-satir .zk-ikonlu .zk-portre.dar{align-self:flex-end}
[data-testid=ze-pazar] .zk-satir{flex-wrap:nowrap}
[data-testid=ze-pazar] .zk-satir > :first-child{flex-basis:0}
[data-testid=ze-pazar] .zk-satir .zk-ikonlu > span:last-child{flex:1 1 0;min-width:0}
.zk-kart-bas{display:flex;align-items:flex-end;gap:calc(var(--u)*3);border-bottom:var(--u) solid #8f4d57;padding-bottom:calc(var(--u)*2)}
.zk-kart-bas .zk-portre{background-color:#1a0e0840;border-radius:calc(var(--u)*2)}
.zk-kart > button{margin-top:auto;position:sticky;bottom:0;z-index:1}
.zk-kartlar > .zk-kart > button{background-color:#2e2030;box-shadow:0 calc(var(--u)*-4) calc(var(--u)*3) calc(var(--u)*-1) #2e2030e0}
.zk-odul-gorsel{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:var(--u);min-height:calc(var(--u)*30)}
.zk-odul-gorsel + .zk-esya > .zk-esya-ikon{display:none !important}
.zk-kart .zk-liste .zk-esya > span > .zk-kucuk{display:inline}
[data-testid=ze-envanter] .zk-satir{justify-content:flex-end;padding-top:var(--u);padding-bottom:var(--u)}
[data-testid=ze-envanter] .zk-satir > :first-child{flex-basis:100%}
.zk-satir .zk-ikonlu{flex-wrap:nowrap}
.zk-odul .zk-kart{align-items:center;text-align:center}
.zk-sp{flex-direction:column;align-items:stretch;cursor:pointer;padding:calc(var(--u)*2) calc(var(--u)*3)}
.zk-sp > :first-child{flex:none;display:flex;align-items:flex-end;gap:calc(var(--u)*3)}
.zk-ikonlar{display:flex;flex-wrap:wrap;gap:calc(var(--u)*2);padding:var(--u) 0}
.zk-dal .zk-liste{gap:calc(var(--u)*5)}
.zk-dal .zk-satir{position:relative;padding-top:calc(var(--u)*2);padding-bottom:calc(var(--u)*2)}
.zk-dal .zk-satir > :first-child{flex-basis:auto}
.zk-dal .zk-satir > :first-child .zk-kucuk{display:block}
.zk-dal .zk-satir + .zk-satir::before{content:'';position:absolute;left:calc(var(--u)*10);top:calc(var(--u)*-8);height:calc(var(--u)*8);
  border-left:calc(var(--u)*2) solid #8f4d57}
.zk-dal .zk-satir.sec + .zk-satir::before{border-color:var(--altin)}
.zk button{font:inherit;font-size:var(--f);color:var(--yazi);text-shadow:0 var(--ub) 0 var(--golge);cursor:pointer;
  min-height:calc(var(--ub)*17);padding:0 calc(var(--ub)*7);border:var(--ub) solid transparent;
  border-image:${G(`btn`)} 8 5 fill / calc(var(--ub)*8) calc(var(--ub)*5) / 0 stretch;background:none;line-height:1}
.zk button:hover:not(:disabled){filter:brightness(1.12)}
.zk button:active:not(:disabled){border-image-source:${G(`btn-down`)}}
.zk button[aria-pressed=true]{border-image-source:${G(`btn-on`)}}
.zk button.ana{border-image:${G(`btn-pri`)} 8 10 fill / calc(var(--ub)*8) calc(var(--ub)*10) / 0 stretch;
  padding:0 calc(var(--ub)*12);color:#3d2936;text-shadow:none}
.zk button.ana[aria-pressed=true]{border-image-source:${G(`btn-on`)};color:var(--yazi);text-shadow:0 var(--ub) 0 var(--golge)}
.zk button:disabled{border-image-source:${G(`btn-down`)};opacity:.6;cursor:default;filter:none}
.zk-alt{display:flex;flex-wrap:wrap;gap:calc(var(--u)*5);align-items:center;justify-content:space-between;margin-top:calc(var(--u)*6)}
.zk-uyari{color:#ff9a8a}
/* Küçük ekran (telefon; --u 1 px): dokunma hedefleri parmak boyunda, sayfa kayar ve alttaki asıl düğmeler görünür kalır,
   üst şerit sağ üstteki kapatma düğmesine yer bırakır. Masaüstü bu kurallara girmez. */
@media (max-width:899px),(max-height:559px){
  .zk button{min-height:40px}
  .zk-cip{min-height:40px}
  .zk-ust{padding:0 calc(36px - var(--u)*4)}
  .zk-kart > button{position:static}
  .zk-kartlar > .zk-kart > button{box-shadow:none}
  .zk-box > .zk-alt:last-child{position:sticky;bottom:calc(var(--u)*-8);z-index:2;margin:calc(var(--u)*6) calc(var(--u)*-4) calc(var(--u)*-4);
    padding:calc(var(--u)*5) calc(var(--u)*4);background:#52333f;box-shadow:0 -6px 6px -4px #1a0e08c0}
}
`,Oe=[`direnc`,`kritSans`,`kritHasar`],K=e=>Object.entries(e).map(([e,t])=>`+${Oe.includes(e)?`${Math.round(t*100)}%`:Math.round(t*10)/10} ${N.kosu.stat[e]}`).join(`, `),q=`\xA0`,ke=e=>e.split(`, `).map(e=>e.replace(/ /g,q)).join(`, `),J=e=>{let t=N.kosu;return`${t.nadirlik[e.nadirlik]} ${t.yuva[e.yuva]}${e.tur?` (${t.silahTuru[e.tur]})`:``}`};function Y({e,stat:t=!0}){return r(`span`,{class:`zk-esya`,title:K(e.stat),children:[r(H,{e}),r(`span`,{children:[r(`b`,{style:{color:Te[e.nadirlik]},children:J(e)}),t&&r(`span`,{class:`zk-kucuk`,children:[` `,ke(K(e.stat)),q,`·`,q,D(e)]})]})]})}var Ae=e=>a===`en`?w.moves[e]??b[e]:b[e],je=e=>a===`en`?w.masterDice[e]??x[e]??e:x[e]??e;function Me({ability:e,sayi:t}){return r(`span`,{class:`zk-parca`,title:l(e,a).join(`
`),children:[N.kosu.parca(te(e),t),r(`span`,{class:`zk-oz`,children:c(e,a)})]})}function Ne({o:e}){let t=N.kosu;return e.tur===`esya`?r(Y,{e:e.esya}):e.tur===`parca`?r(X,{ikon:`parca`,children:r(Me,{ability:e.parca.ability,sayi:e.parca.sayi})}):r(X,{ikon:`hamle`,renk:`#9ecbff`,children:t.hamle(Ae(e.hamle.id),e.sayi)})}function X({ikon:e,renk:t,children:n}){return r(`span`,{class:`zk-esya`,children:[r(`span`,{class:`zk-ikon-kutu`,children:r(B,{ad:e})}),r(`span`,{style:t?{color:t}:void 0,children:n})]})}function Pe({kalp:e,kemik:t}){let n=N.kosu;return r(i,{children:[r(`span`,{class:`zt-rozet j kalp`,"data-testid":`ze-kalp`,title:n.kalp(e,y.KALP_CAN),children:[r(V,{n:e,max:y.KALP_CAN}),n.kalp(e,y.KALP_CAN)]}),r(`span`,{class:`zt-rozet j`,children:[r(B,{ad:`kemik`}),n.kemik(t)]})]})}function Fe({kat:e,kalp:t,altin:n,kemik:i}){let a=N.kosu;return r(`div`,{class:`zk-ust`,"data-testid":`ze-kosu-ust`,children:[r(`span`,{class:`zk-rozet`,children:[r(B,{ad:`kat`}),a.kat(e,y.KOSU_KAT)]}),r(`span`,{class:`zk-rozet kalp`,"data-testid":`ze-kalp`,title:a.kalp(t,y.KALP_CAN),children:[r(V,{n:t,max:y.KALP_CAN}),a.kalp(t,y.KALP_CAN)]}),r(`span`,{class:`zk-rozet`,"data-testid":`ze-kosu-altin`,children:[r(B,{ad:`altin`}),a.altin(n)]}),r(`span`,{class:`zk-rozet`,children:[r(B,{ad:`kemik`}),a.kemik(i)]})]})}var Ie={ust:0,alt:.5},Le={ust:0,alt:1},Re=`(orientation:portrait) and (max-width:600px)`,ze={ust:0,alt:.36},Be=16,Z=e=>Math.round(e);function Ve(e,t,n=Ie,r=4){let i=Math.max(1,t*(n.alt-n.ust)),a=t>e,o=Ue(r),s=Math.max(1,Math.min(i/112,e/(a?Math.max(196,o+32):400))),c=Z(e/s),l=Z(i/s),u=a?Math.max(400,c):c,d=Z(t/s),f=-Z(t*n.ust/s)||0,p=Math.max(0,l-112),m=p+56,h=Math.max(2,Math.min(3,Math.floor((u*.22-32)/32))),g=32+h*32,_=Math.max(8,Math.round(u*.04)),v={x0:_,x1:_+g,ust:m+14,alt:m+34},y=Math.round(Math.max(v.x1+24+o/2,u*.47)),b={x0:y-o/2,x1:y+o/2,ust:m+20,alt:m+42},x=Math.round(u*.92),S=Math.round(Math.max(b.x1+40,Math.min(u*.74,x-64))),C={x0:S-16,x1:S+16,ust:m-29,alt:m+4},w={x,y:m+1,w:22,h:24},T=[{x:Math.round((v.x1+b.x0)/2),y:m+4},{x:Math.round((b.x1+C.x0)/2),y:m+4}],E={x:y,y:m+1},ee=[{x:b.x0+16,y:p+11},{x:b.x1-16,y:p+11}],D={x:Math.round(b.x1+30),y:m+48},O=b.x0-Be,k=D.x+14,A=k-O<=c?(O+k)/2:y;return{k:s,scrollY:f,w:u,h:l,gorunurW:c,scrollX:Math.max(0,Math.min(u-c,Math.round(A-c/2))),tamH:d,zemin:m,bar:v,masa:b,raf:C,kapi:w,mesaleler:T,ocak:E,barDilim:h,sancaklar:ee,imp:{defter:{x:v.x0+32+14,y:v.ust+3},cikis:{x:v.x1+12,y:v.ust+3},servis:{x:b.x0-12,y:b.alt-4}},iskelet:{a:{x:C.x0+10,y:m+10},b:{x:C.x1-6,y:m+10}},kapak:D,slime:{y:m+52,x0:v.x0+20,x1:Math.min(u-30,x)},hayalet:{x0:v.x1,x1:u-20,ust:p+26,alt:m+2},yarasa:{x0:10,x1:u-10,ust:Math.max(4,p-40),alt:p+28}}}var He=e=>e<=4?e:Math.max(4,e-2),Ue=e=>Math.max(104,He(Math.max(1,e))*24+36);function We(e,t){let n=[];if(t<=0)return n;let r=e.masa,i=(r.x0+r.x1)/2,a=He(t);for(let e=0;e<a;e++){let t=Math.round(i+(e-(a-1)/2)*24);n.push({x:t,y:r.ust+3,yon:t<=i?1:-1,arka:!0})}let o=t-a;return o>=1&&n.push({x:r.x0-6,y:r.ust+14,yon:1,arka:!1}),o>=2&&n.push({x:r.x1+6,y:r.ust+14,yon:-1,arka:!1}),n}function Ge(e,t){let n={x:e.kapi.x,y:e.zemin+8};return t.arka?[n,{x:e.masa.x1+14,y:t.y},{x:t.x,y:t.y}]:[n,{x:t.x,y:t.y}]}var Ke={fiziksel:`#e8d6b8`,ates:`#ff8a4c`,elektrik:`#ffd84a`,zehir:`#8fe06a`},qe=`
.zt{--u:2px;position:fixed;left:0;right:0;top:50%;bottom:var(--zt-alt,44px);z-index:70;box-sizing:border-box;
  display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:8px;padding:2px 6px 4px;
  border:calc(var(--cu,var(--u))*10) solid transparent;border-image:url(ui/franuka/panel.png) 10 / calc(var(--cu,var(--u))*10) / 0 stretch;
  background:url(ui/wood-dark.png) 0 0 / calc(var(--u)*128) calc(var(--u)*80) repeat padding-box,#2a1a12;image-rendering:pixelated;
  font:14px/1.35 system-ui,sans-serif;color:#fbecd0}
.zt *{box-sizing:border-box;min-width:0}
.zt .j{font-family:'Jersey 10',ui-monospace,monospace;letter-spacing:.02em}
.zt-ust{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}
.zt-baslik{height:calc(var(--u)*16);line-height:calc(var(--u)*16);padding:0 4px;border-style:solid;border-color:transparent;
  border-width:0 calc(var(--u)*10);border-image:url(ui/franuka/plaque.png) 0 10 fill / 0 calc(var(--u)*10) / 0 stretch;
  font-size:24px;color:#fff1dc;text-shadow:0 2px 0 #1a0e08;white-space:nowrap}
.zt-rozet{border:calc(var(--u)*4) solid transparent;border-image:url(ui/franuka/thin.png) 4 fill / calc(var(--u)*4) / 0 stretch;
  padding:0 4px;font-size:18px;line-height:1.1;white-space:nowrap;color:#fbecd0}
.zt-rozet.kahin{color:#9ecbff}
.zt-rozet{display:inline-flex;align-items:center;gap:4px}
.zt-rozet.kalp{color:#ffb0a8}
.zt-rozet img{image-rendering:pixelated;flex:none}
.zt-rozet .zk-kalpler{display:inline-flex;gap:1px}
.zt-rozet select{font:inherit;font-size:16px;background:#2e2030;color:#ffd36a;border:1px solid #6b4a58;border-radius:0}
.zt-govde{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px;min-height:0}
.zt-liste{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:min-content;gap:6px;overflow:auto;padding-right:2px}
.zt-kisi{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 8px;align-items:center;text-align:left;cursor:pointer;
  border:calc(var(--u)*4) solid transparent;border-image:url(ui/franuka/card.png) 4 fill / calc(var(--u)*4) / 0 stretch;
  background:none;color:inherit;padding:2px 4px;font:inherit}
.zt-kisi:hover{filter:brightness(1.15)}
.zt-kisi.on{border-image-source:url(ui/franuka/card-on.png)}
.zt-kisi:focus-visible{outline:2px solid #ffd36a;outline-offset:1px}
.zt-kisi .portre{grid-row:span 3}
.zt-ad{font-size:20px;line-height:1;color:#fff1dc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zt-yab{color:#ff9a8a;font-size:15px;margin-left:4px}
.zt-alt{font-size:12px;color:#dcbf98}
.zt-serit{display:flex;gap:2px}
.zt-serit i{font-style:normal;width:16px;height:16px;display:grid;place-items:center;font:14px/1 'Jersey 10',monospace;
  background:#1a1018;border:1px solid #4a3a48;color:#7d6f86}
.zt-serit i.d{color:#1a0e08;border-color:#1a0e08}
.zt-serit i.g{background:repeating-linear-gradient(135deg,#4a3644 0 2px,#3a2a36 2px 4px);color:#e08a80;border-color:#6a3a40}
/* Mühür: Göz'ün henüz göstermediği bilgi (kural 3: gizlenmez, bilinmez); hangi Göz'de açılacağı üstünde yazar. */
.zt-muhur{display:inline-flex;align-items:center;gap:3px;height:16px;padding:0 5px 0 2px;vertical-align:-3px;white-space:nowrap;
  background:repeating-linear-gradient(135deg,#3a2a36 0 3px,#2e2030 3px 6px);border:1px solid #5a4050;color:#d8a8a8;
  font:14px/1 'Jersey 10',ui-monospace,monospace;cursor:help}
.zt-muhur::before{content:'';flex:none;width:10px;height:10px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%,#ef6a58,#9a2620 60%,#5a0e0c);box-shadow:0 0 0 1px #3a0a08}
.zt-muhur.kucuk{padding:0 3px 0 2px}
/* Göz yükselince yeni açılan bilgi kısa bir altın parıltıyla belirir. */
.zt .yeni{animation:zt-acil 1s ease-out}
@keyframes zt-acil{0%{background:#ffd36a55;box-shadow:0 0 0 2px #ffd36a;filter:brightness(1.6)}100%{background:transparent;box-shadow:0 0 0 0 transparent}}
@media (prefers-reduced-motion:reduce){.zt .yeni{animation:none}}
.portre{display:block;image-rendering:pixelated;background-repeat:no-repeat}
.zt-ayrinti{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1.15fr);grid-auto-rows:min-content;gap:4px 12px;overflow:auto;padding:4px 8px;
  border:calc(var(--u)*4) solid transparent;border-image:url(ui/franuka/thin.png) 4 fill / calc(var(--u)*4) / 0 stretch}
.zt-ayrinti .portre{grid-row:span 2;align-self:center}
.zt-ayrinti .zt-yuz{grid-column:3;grid-row:1 / span 4;align-self:start}
.zt-ayrinti h3{margin:0;font-size:30px;line-height:1;color:#ffd36a;font-weight:400}
.zt-tam{grid-column:1 / 3}
@media (max-width:760px){.zt-ayrinti{grid-template-columns:auto minmax(0,1fr)}.zt-ayrinti .zt-yuz{grid-column:1 / -1;grid-row:auto}.zt-tam{grid-column:1 / -1}}
.zt-yuz{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:1px 8px;font-size:13px}
.zt-yuz b{font:18px/1 'Jersey 10',monospace;color:#ffd36a;text-align:center}
.zt-yuz .bos{color:#7d6f86}
.zt-yuz .guc{color:#9ecbff;font-variant-numeric:tabular-nums}
/* İçerik'in metinleri (2026-12-11): yüzün altında ne yaptığının özeti, rol etiketleri, üstüne gelince açıklama. */
.zt-oz{display:block;font-size:11px;line-height:1.15;color:#b9a184;cursor:help}
.zt-roller{display:flex;flex-wrap:wrap;gap:2px 4px}
.zt-kisi .zt-roller{grid-column:1 / -1}
.zt-rol{font-size:11px;line-height:1.2;padding:0 5px;border:1px solid #6b4a58;background:#2e2030;color:#f0d9b8;white-space:nowrap}
.zt-ipucu{cursor:help;text-decoration:underline dotted #8a7460;text-underline-offset:2px}
@media (max-height:520px),(max-width:600px){.zt-kisi .zt-roller{display:none}}
.zt-kucuk{font-size:13px;color:#dcbf98}
.zt-kucuk .dusman,.zt-cizgi .dusman{color:#ff9a8a}
.zt-kucuk .dost,.zt-cizgi .dost{color:#8fe06a}
.zt-son{display:flex;gap:12px;align-items:center}
.zt-cizgi{flex:1;font-size:12px;color:#dcbf98;max-height:3.2em;overflow:auto}
.zt-karar{display:flex;gap:8px;flex:none}
.zt-btn{height:calc(var(--u)*17);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:none;
  border-style:solid;border-color:transparent;border-width:calc(var(--u)*8) calc(var(--u)*5);padding:0 6px;
  border-image:url(ui/franuka/btn.png) 8 5 fill / calc(var(--u)*8) calc(var(--u)*5) / 0 stretch;
  font:22px/0 'Jersey 10',monospace;color:#fff1dc;text-shadow:0 2px 0 #1a0e08;white-space:nowrap}
.zt-btn:hover:not(:disabled){border-image-source:url(ui/franuka/btn-on.png)}
.zt-btn:active:not(:disabled){border-image-source:url(ui/franuka/btn-down.png)}
.zt-btn.ana{border-width:calc(var(--u)*8) calc(var(--u)*10);border-image:url(ui/franuka/btn-pri.png) 8 10 fill / calc(var(--u)*8) calc(var(--u)*10) / 0 stretch;color:#3d2936;text-shadow:none}
.zt-btn:disabled{opacity:.5;cursor:default}
.zt-btn:focus-visible{outline:2px solid #ffd36a;outline-offset:2px}
.zt-parti{display:none}
@media (max-width:760px){
  .zt-govde{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
  .zt-liste{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(150px,1fr);overflow-x:auto}
  .zt-son{flex-wrap:wrap}
}
/* Telefon (iki yön ortak): ince çerçeveler, tek kalp + sayı, dar portre, parmak boyu düğme; partinin çizgi özeti
   ayrıntının içinde (alt satır düğmelere kalır). */
@media (max-height:520px) and (orientation:landscape),(orientation:portrait) and (max-width:600px){
  .zt{--cu:1px;gap:4px 8px;padding:0 2px 2px}
  .zt-baslik{display:none}
  .zt-ust{gap:3px 4px}
  .zt-rozet{border-width:4px;border-image-width:4px;font-size:16px;padding:0 3px}
  .zt-rozet .zk-kalpler img:nth-child(n+2){display:none}
  .zt-kisi{border-width:4px;border-image-width:4px;min-height:44px}
  .zt-kisi .portre{margin:0 -14px}
  .zt-kisi .zt-alt{display:none}
  .zt-ad{font-size:18px}
  .zt-serit i{width:14px;height:14px;font-size:13px}
  .zt-ayrinti{border-width:4px;border-image-width:4px;gap:3px 10px;padding:2px 6px}
  .zt-ayrinti .portre{margin:0 -20px}
  .zt-ayrinti h3{font-size:24px}
  .zt-cizgi{display:none}
  .zt-parti{display:block}
  .zt-btn{height:40px;font-size:20px}
}
/* Yatay telefon (alçak ekran): rozetler tek satır, düğmeler sağda alt alta ve hep görünür; liste ile ayrıntı yan yana,
   her biri kendi içinde kayar. Ayrıntıda yüz sütunu (yetenek özetleriyle) soldan uzundur: fazlası esnek üçüncü satıra
   gider, portre ile bilgi yukarıda bitişik kalır. */
@media (max-height:520px) and (orientation:landscape){
  .zt{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);grid-template-areas:"ust ust" "govde karar"}
  .zt-ust{grid-area:ust}
  .zt-govde{grid-area:govde;grid-template-columns:minmax(150px,min(300px,46%)) minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
  .zt-liste{grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:repeat(auto-fill,minmax(143px,1fr));overflow-x:hidden}
  .zt-serit{gap:1px}
  .zt-serit i{width:13px;height:13px;font-size:12px}
  .zt-ayrinti{grid-template-columns:auto minmax(0,1fr) minmax(0,2fr);grid-template-rows:auto auto 1fr}
  .zt-ayrinti .portre{grid-row:auto}
  .zt-ayrinti h3{font-size:20px}
  .zt-ayrinti>.zt-alt{grid-column:1 / 3}
  .zt-ayrinti .zt-yuz{grid-column:3;grid-row:1 / span 3;font-size:13px}
  .zt-tam{grid-column:1 / -1}
  .zt-son{display:contents}
  .zt-karar{grid-area:karar;flex-direction:column;justify-content:center}
}
/* Dik telefon: panel yukarıdan başlar (yerlesim.ts DIK_BANT); kartlar iki sütun, ayrıntı kalan yeri alır, düğmeler tam en. */
@media ${Re}{
  .zt{top:${ze.alt*100}%}
  .zt-liste{grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:repeat(2,minmax(0,1fr));overflow-x:hidden;max-height:138px}
  .zt-son{display:block}
  .zt-karar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
}
`,Q=()=>N.tezgah,Je=null,Ye=()=>Je??=fetch(`sprites/manifest.json`).then(e=>e.ok?e.json():null).catch(()=>null);function Xe({def:e,k:i}){let[a,o]=t(null);n(()=>{let e=!0;return Ye().then(t=>e&&o(t)),()=>{e=!1}},[]);let s=f[e.gorunum]?.sheet,c=s?a?.[s]:void 0,l=c?Math.max(0,c.frameHeight-20):0,u=(c?.frameWidth??32)*i,d=((c?.frameHeight??32)-l)*i;return r(`span`,{class:`portre`,"aria-hidden":`true`,style:{width:`${u}px`,height:`${d}px`,backgroundImage:c?`url(${c.url})`:`none`,backgroundSize:c?`${c.cols*c.frameWidth*i}px auto`:void 0,backgroundPosition:`0 ${-l*i}px`}})}function $({n:e,kucuk:t}){let n=Q();return r(`span`,{class:`zt-muhur${t?` kucuk`:``}`,title:n.muhurIpucu(e),"aria-label":n.muhurIpucu(e),children:t?e:n.muhur(e)})}function Ze({yuzler:e}){return r(`span`,{class:`zt-serit`,children:e.map(e=>e.dolu&&e.yetenek?r(`i`,{class:`d`,style:{background:Ke[e.yetenek.element]},children:e.sayi},e.sayi):e.dolu?r(`i`,{class:`g`,title:Q().muhurIpucu(1),children:`?`},e.sayi):r(`i`,{children:e.sayi},e.sayi))})}function Qe({k:e,acilan:t}){if(!e.yuzler.every(e=>!e.dolu||e.yetenek))return null;let n=o(e.def);return n.length?r(`span`,{class:`zt-roller ${t(1)}`,"data-testid":`ze-tezgah-roller`,children:n.map(e=>r(`span`,{class:`zt-rol`,children:u[a][e]},e))}):null}function $e({def:e}){return r(i,{children:[r(`span`,{class:`zt-ipucu`,title:d(e.irk,a),children:M(e.irk)}),` · `,r(`span`,{class:`zt-ipucu`,title:s(e.sinif,a),children:A(e.sinif)})]})}function et({k:e,on:t,sec:n,acilan:i}){let a=Q();return r(`button`,{class:`zt-kisi${t?` on`:``}`,"aria-pressed":t,onClick:n,"data-testid":`ze-tezgah-kart-${e.sira}`,children:[r(Xe,{def:e.def,k:2}),r(`span`,{class:`zt-ad j`,children:[j(e.def),e.yabanci&&r(`span`,{class:`zt-yab`,children:a.yabanci})]}),r(`span`,{class:`zt-alt`,children:[M(e.def.irk),` · `,A(e.def.sinif),` · `,a.hiz,` `,e.hiz===void 0?r($,{n:5,kucuk:!0}):r(`span`,{class:i(5),children:e.hiz})]}),r(`span`,{class:i(1),children:r(Ze,{yuzler:e.yuzler})}),r(Qe,{k:e,acilan:i})]})}var tt=e=>({...e.yetenek,etiket:e.etiket??void 0});function nt({okuma:e}){let t=Q(),n=t=>j(e.kahramanlar[t].def);return r(i,{children:[t.cizgiler,`:`,` `,e.cizgiler===void 0?r($,{n:1}):e.cizgiler.length===0?t.cizgiYok:e.cizgiler.map((e,i)=>r(`span`,{class:e.tur,children:[i?` · `:``,n(e.a),` – `,n(e.b),`: `,e.tur===`dost`?t.dost:t.dusman]},i))]})}function rt({k:e,okuma:t,acilan:n}){let i=Q(),o=t.cizgiler?.filter(t=>t.a===e.sira||t.b===e.sira),s=e=>j(t.kahramanlar[e].def);return r(`div`,{class:`zt-ayrinti`,"data-testid":`ze-tezgah-ayrinti`,children:[r(Xe,{def:e.def,k:3}),r(`h3`,{class:`j`,children:[j(e.def),e.yabanci&&r(`span`,{class:`zt-yab`,children:i.yabanci})]}),r(`div`,{class:`zt-alt`,children:[r($e,{def:e.def}),` · `,i.dolu(e.doluYuz),e.ilahi?` · ${i.ilahi}`:``,r(`br`,{}),i.silah,`: `,e.silah===void 0?r($,{n:3}):r(`span`,{class:n(3),children:e.silah===null?i.silahsiz:i.silahProfil(e.silah.element?i.element[e.silah.element]:null,e.silah.saf)}),` · `,i.hiz,`: `,e.hiz===void 0?r($,{n:5}):r(`span`,{class:n(5),children:e.hiz}),r(Qe,{k:e,acilan:n})]}),r(`div`,{class:`zt-yuz`,children:e.yuzler.map(e=>[r(`b`,{children:e.sayi},`s${e.sayi}`),e.dolu?e.yetenek?r(`span`,{class:n(1),title:l(tt(e),a).join(`
`),children:[r(`span`,{style:{color:Ke[e.yetenek.element]},children:[te(e.yetenek),e.etiket?r(`span`,{class:n(4),children:` ${i.etiket[e.etiket].split(` `)[0]}`}):``]}),r(`span`,{class:`zt-oz`,children:c({...e.yetenek,etiket:void 0},a)})]},`a${e.sayi}`):r(`span`,{children:r($,{n:1})},`a${e.sayi}`):r(`span`,{class:`bos`,children:i.bos},`a${e.sayi}`),r(`span`,{class:`guc`,children:e.dolu?e.guc===void 0?r($,{n:2,kucuk:!0}):r(`span`,{class:n(2),children:e.guc}):``},`g${e.sayi}`)])}),r(`div`,{class:`zt-kucuk zt-tam`,children:[i.buKahraman(j(e.def)),`:`,` `,o===void 0?r($,{n:1}):o.length===0?i.cizgiYok:o.map((t,n)=>r(`span`,{class:t.tur,children:[n?` · `:``,s(t.a===e.sira?t.b:t.a),`: `,t.tur===`dost`?i.dost:i.dusman]},n))]}),e.esyaRenk.length>0&&r(`div`,{class:`zt-kucuk zt-tam`,"data-testid":`ze-tezgah-esya`,children:[i.esyalarBaslik,`:`,` `,e.esyalar?e.esyalar.map(e=>r(`div`,{class:n(3),children:r(Y,{e})},e.id)):e.esyaRenk.map((e,t)=>r(`span`,{style:{color:Te[e.nadirlik],marginRight:`6px`},title:N.kosu.kesif,children:J(e)},t))]}),r(`div`,{class:`zt-kucuk zt-tam zt-parti`,children:r(nt,{okuma:t})})]})}function it({okuma:i,kat:a,altin:o,onGoz:s,onOldur:c,onGecir:l,ek:u,sonParti:d,secili:f,onSec:p}){let m=Q(),[h,g]=t(0),_=i.kahramanlar.length,v=Math.min(Math.max(0,f??h),Math.max(0,_-1)),y=e=>{g(e),p?.(e)},b=i.koken,x=b.bolge?m.bolge[b.bolge]:``,S=b.tur===`parali`?m.koken.parali:b.tur===`mukemmel`?m.koken.mukemmel(x):m.koken.diyar(b.irk?M(b.irk):x)+(b.cizgisiz?` · ${m.cizgisiz}`:``),C=i.kahramanlar[v],w=e(i.goz),T=w.current;n(()=>{w.current=i.goz},[i.goz]);let E=e=>T<e&&e<=i.goz?`yeni`:``;return r(`div`,{class:`zt`,"data-testid":`ze-tezgah`,children:[r(`style`,{children:qe}),r(`div`,{class:`zt-ust`,children:[r(`span`,{class:`zt-baslik j`,children:m.baslik}),r(`span`,{class:`zt-rozet j`,children:[r(B,{ad:`kat`}),m.kat(a)]}),r(`span`,{class:`zt-rozet j`,"data-testid":`ze-altin`,children:[r(B,{ad:`altin`}),m.altin(o)]}),u,r(`span`,{class:`zt-rozet j`,children:S}),i.kahin&&r(`span`,{class:`zt-rozet kahin j`,"data-testid":`ze-kahin`,children:[m.kahin,`: `,m.kahinDerece[i.kahin]]}),r(`label`,{class:`zt-rozet j`,title:m.gozAciklama,children:[m.goz,` `,s?r(`select`,{"data-testid":`ze-goz`,value:i.goz,onChange:e=>s(Number(e.target.value)),children:Array.from({length:7},(e,t)=>r(`option`,{value:t,children:t},t))}):i.goz]})]}),r(`div`,{class:`zt-govde`,children:[r(`div`,{class:`zt-liste`,role:`group`,"aria-label":m.masadakiler,title:m.ayrintiIpucu,children:i.kahramanlar.map(e=>r(et,{k:e,on:e.sira===v,sec:()=>y(e.sira),acilan:E},e.sira))}),C&&r(rt,{k:C,okuma:i,acilan:E})]}),r(`div`,{class:`zt-son`,children:[r(`div`,{class:`zt-cizgi`,"data-testid":`ze-cizgiler`,children:r(nt,{okuma:i})}),r(`div`,{class:`zt-karar`,children:[r(`button`,{class:`zt-btn j`,"data-testid":`ze-gecir`,disabled:d,onClick:l,children:d?N.kosu.sonParti:m.gecir(i.ucret??null)}),r(`button`,{class:`zt-btn ana j`,"data-testid":`ze-oldur`,onClick:c,children:m.oldur})]})]})]})}export{Ce as C,ae as D,L as E,I as O,we as S,F as T,J as _,Ie as a,H as b,Ve as c,De as d,Fe as f,je as g,Pe as h,Le as i,Y as l,Me as m,ze as n,Ge as o,Ne as p,Re as r,We as s,it as t,X as u,Ae as v,P as w,B as x,K as y};