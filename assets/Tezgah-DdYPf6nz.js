/* empty css                      */import{g as e,m as t,p as n,r,t as i}from"./relations-BheLE1Wn.js";import{t as a}from"./en-Cxf_X8LF.js";import{t as o}from"./lang-DEsZgSGP.js";import{d as s,g as c,i as l,m as u,t as d,v as f}from"./battle-DCE0Hqlj.js";import{o as ee,s as p,t as m,u as h}from"./jsxRuntime.module-DQZgU0Ib.js";import{t as te}from"./skins-CiL1t3JF.js";import{i as ne,n as re,r as ie,t as g}from"./itemIcons-Bkjpi5i1.js";import{r as _,t as v}from"./pikselIkon-CKtuUeG8.js";import{a as y,n as b,o as ae,r as oe,t as x}from"./strings-BVpp_Whm.js";function se(e){let t=new Map;for(let n of e)r[n.irk].bolge!==`canavar`&&t.set(n.irk,(t.get(n.irk)??0)+1);let n;for(let[e,r]of t)r>=2&&(!n||r>t.get(n))&&(n=e);let i=S(e).some(e=>e.tur===`dusman`);if(n){let t=r[n].bolge,a=e.flatMap((e,n)=>r[e.irk].bolge===t?[]:[n]);if(a.length<=1)return{tur:`diyar`,irk:n,bolge:t,yabanci:a,...!a.length&&!i?{cizgisiz:!0}:{}}}let a=new Set(e.map(e=>r[e.irk].bolge));return a.size===1&&!i?{tur:`mukemmel`,bolge:[...a][0],yabanci:[]}:{tur:`parali`,yabanci:[]}}function S(e){let t=[];for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let a=i(e[n].irk,e[r].irk);a!==`notr`&&t.push({a:n,b:r,tur:a})}return t}function C(t){let n=0;for(let r of t){for(let[t,i]of Object.entries(r.faces))n+=i.temel*Number(t)*e.YETENEK_DEGER;r.ilahi&&(n+=e.ILAHI_DEGER);for(let e of c(r))n+=u(e)}return Math.round(n)}var w=t=>Math.round(C(t)*e.GECIS_ORANI);function ce(t,n=e.KAHIN_DENEME){let r=0;for(let e=1;e<=n;e++){let n=l({...t,seed:e}).state;for(;!n.outcome;)n=d(n,{t:`pass`}).state;n.outcome===`kazandi`&&r++}return r/n}function le(t){return t<e.KAHIN_ESIK.DUSUK?`dusuk`:t>=e.KAHIN_ESIK.YUKSEK?`yuksek`:`orta`}function ue(e,t,n,r=se(e)){return{goz:t,koken:r,kahramanlar:e.map((e,n)=>{let i=f(e),a={def:i},o=c(e),l=ae.map(e=>{let n=i.faces[e],r={sayi:e,dolu:!!n};return n&&t>=1&&(r.yetenek=n,r.element=n.element),n&&t>=2&&(r.guc=Math.round(s(a,n,e,!1,[])*10)/10),n&&t>=4&&(r.etiket=n.etiket??null),r});return{sira:n,def:e,doluYuz:l.filter(e=>e.dolu).length,yuzler:l,esyaRenk:o.map(e=>({yuva:e.yuva,nadirlik:e.nadirlik,...e.tur?{tur:e.tur}:{}})),...t>=3?{esyalar:o,silah:i.silah??null}:{},...t>=4?{ilahi:!!i.ilahi}:{},...t>=5?{hiz:i.stats.hiz}:{},yabanci:r.yabanci.includes(n)}}),...t>=1?{cizgiler:S(e)}:{},...t>=6&&n?{kahin:le(ce({heroes:[...e],...n}))}:{},...t>=2?{ucret:w(e)}:{}}}var T={kask:[`deribaslik`,`demirmigfer`,`buyuculkulah`],zirh:[`derizirh`,`zincirgomlek`,`levhazirh`],kolye:[`tilsimkolye`,`disgerdanlik`,`kristalmedalyon`],yuzuk1:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`],yuzuk2:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`]},E={kilic:[`demirkilic`],balta:[`genkilic`],yay:[`kisayay`,`uzunyay`],hancer:[`kisahancer`,`egrihancer`],asa:[`dalasa`,`kristalasa`]},D={siradan:`siradan`,nadir:`nadir`,destansi:`epik`,efsanevi:`efsanevi`};function O(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function k(e,t=``){let n=e.yuva===`silah`?E[e.tur??`kilic`]:T[e.yuva],r=O(e.id),i=ne({base:n[r%n.length],rarity:D[e.nadirlik],uid:r>>>3});return i?{url:`${t}${ie}`,x:i.x,y:i.y,boy:re,sayfa:g}:null}var A={altin:[`..ggggg..`,`.gyyyyyg.`,`gywwyyyyg`,`gywyyyyyg`,`gyyyyyyog`,`gyyyyyyog`,`gyyyyyoog`,`.gyyooog.`,`..ggggg..`],kemik:[`.ww......`,`wwwe.....`,`wwwwe....`,`.ewwwe...`,`...ewwe..`,`....ewwwe`,`.....ewww`,`......eww`,`.......e.`],kalp:[`.rr...rr.`,`rhhr.rrrr`,`rhrrrrrrr`,`rrrrrrrrr`,`rrrrrrrdr`,`.rrrrrdd.`,`..rrrdd..`,`...rdd...`,`....d....`],kalpBos:[`.qq...qq.`,`qqqq.qqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`.qqqqqqq.`,`..qqqqq..`,`...qqq...`,`....q....`],kat:[`hhh......`,`sss......`,`ssshhh...`,`ssssss...`,`sssssshhh`,`sssssssss`,`sssssssss`,`ttttttttt`,`.........`],kese:[`..t...t..`,`...ttt...`,`...bbb...`,`..bbbbb..`,`.bbcbbbb.`,`bbcbbbbbb`,`bbbbbbbdb`,`bbbbbbddb`,`.bbbbbbb.`],parca:[`....m....`,`...mlm...`,`..mllpm..`,`..mlppm..`,`.mlpppnm.`,`.mpppnnm.`,`..mppnm..`,`...mnm...`,`....m....`],hamle:[`.zzzzzzz.`,`zxxxxxxxz`,`zxyxxxxxz`,`zxxxxxxxz`,`zxxxyxxxz`,`zxxxxxxxz`,`zxxxxxyxz`,`zxxxxxxxz`,`.zzzzzzz.`],yukselt:[`....v....`,`...vvv...`,`..vvvvv..`,`.vvvvvvv.`,`...vvv...`,`...vvv...`,`...vvv...`,`...vvv...`,`...uuu...`]},j={k:1707528,g:10115604,y:16764746,w:16774848,o:14719530,e:12101260,r:14168638,h:16751242,d:9049634,q:3810352,s:9075342,t:4864592,b:10512442,c:13671002,m:5909114,l:15782143,p:11563232,n:8405168,z:2759728,x:5916264,v:8315018,u:3836490},M={},N=e=>M[e]??=v(A[e]),P=e=>t=>e===`kemik`&&t===`w`?15852486:j[t],F={},I=e=>F[e]??=_(N(e),P(e)),L=`./`;function R({ad:e,kat:t=2,baslik:n,buyuk:r=!1}){let i=11*t*(r?2:1);return m(`img`,{class:`zk-ikon${r?` buyuk`:``}`,src:I(e),width:i,height:i,alt:``,title:n,draggable:!1})}function z({n:e,max:t,kat:n=2}){return m(`span`,{class:`zk-kalpler`,"aria-hidden":`true`,children:Array.from({length:t},(t,r)=>m(R,{ad:r<e?`kalp`:`kalpBos`,kat:n},r))})}function B({e,kat:t=1}){let n=k(e,L),r=(n?.boy??32)*t,i={display:`inline-block`,verticalAlign:`middle`,flex:`none`,width:`${r}px`,height:`${r}px`,imageRendering:`pixelated`};return n?m(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:{...i,backgroundImage:`url(${n.url})`,backgroundRepeat:`no-repeat`,backgroundPosition:`-${n.x*t}px -${n.y*t}px`,backgroundSize:`${n.sayfa.w*t}px ${n.sayfa.h*t}px`}}):m(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:i})}var V=null,H=null;function U(){return H??=fetch(`${L}sprites/manifest.json`).then(e=>e.json()).then(e=>{V=e}).catch(()=>{V={}}),H}function W({gorunum:e,olu:t=!1,kat:n=2,kirp:r=.75}){let[,i]=ee(0);p(()=>{V||U().then(()=>i(e=>e+1))},[]);let a=te[e],o=a&&V?.[a.sheet],s=o?.frameWidth??32,c=o?.frameHeight??32,l=Math.round(s*r)*n,u=Math.round(c*r)*n;if(!o)return m(`span`,{class:`zk-portre`,style:{width:`${l}px`,height:`${u}px`}});let d=Math.max(0,o.rows.findIndex(e=>e.name===`idle`)),f=0*s*n+Math.round((s-s*r)/2)*n,h=d*c*n+Math.round(c-c*r)*n;return m(`span`,{class:`zk-portre${t?` olu`:``}`,style:{width:`${l}px`,height:`${u}px`,backgroundImage:`url(${L}${o.url})`,backgroundPosition:`-${f}px -${h}px`,backgroundSize:`${o.cols*s*n}px auto`}})}function de({o:e}){let t;switch(e.tur){case`esya`:t=m(B,{e:e.esya,kat:2});break;case`boluk`:t=m(h,{children:e.canavarlar.map((t,n)=>m(W,{gorunum:t.gorunum,kat:e.canavarlar.length>3?2:3},n))});break;case`onarim`:t=m(R,{ad:`kalp`,buyuk:!0});break;case`altin`:t=m(R,{ad:`altin`,buyuk:!0});break;case`hamle`:t=m(R,{ad:`hamle`,buyuk:!0});break;case`parca`:t=m(R,{ad:`parca`,buyuk:!0});break;case`yukselt`:t=m(R,{ad:`yukselt`,buyuk:!0})}return m(`div`,{class:`zk-odul-gorsel`,"aria-hidden":`true`,children:t})}var G={siradan:`#d8d0c4`,nadir:`#6fb4ff`,destansi:`#c58cff`,efsanevi:`#ffb347`},fe=`./`,K=e=>`url(${fe}ui/franuka/${e}.png)`,pe=`
.zk{--u:1px;--yazi:#fff1dc;--soluk:#d8b8a8;--altin:#ffd36a;--golge:#1a0e08;position:fixed;inset:0;z-index:80;display:flex;
  align-items:flex-start;justify-content:center;padding:calc(var(--u)*8) calc(var(--u)*6);box-sizing:border-box;overflow:auto;
  background:radial-gradient(ellipse at 50% 35%,#1c1224c0,#07050af0 75%);
  font-family:'Jersey 10',ui-monospace,monospace;font-size:20px;line-height:1.1;color:var(--yazi);letter-spacing:.02em}
@media (min-width:900px) and (min-height:560px){.zk{--u:2px}}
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
.zk-box{max-width:1180px;width:100%;margin:auto 0;border:calc(var(--u)*10) solid transparent;
  border-image:${K(`panel`)} 10 fill / calc(var(--u)*10) / 0 stretch;padding:calc(var(--u)*2) calc(var(--u)*4) calc(var(--u)*4)}
.zk h2{display:table;margin:0 auto calc(var(--u)*5);height:calc(var(--u)*16);line-height:calc(var(--u)*16);padding:0 calc(var(--u)*6);
  border:0 solid transparent;border-width:0 calc(var(--u)*10);border-image:${K(`plaque`)} 0 10 fill / 0 calc(var(--u)*10) / 0 stretch;
  font-size:30px;font-weight:400;color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge);white-space:nowrap}
.zk h3{margin:calc(var(--u)*5) 0 calc(var(--u)*3);font-size:20px;font-weight:400;color:var(--altin);text-shadow:0 var(--u) 0 var(--golge);
  border-bottom:var(--u) solid #8f4d57;padding-bottom:var(--u)}
.zk b{font-weight:400;color:var(--altin)}
.zk-ac{margin:0 0 calc(var(--u)*5);color:var(--soluk);text-align:center}
.zk-ust{display:flex;flex-wrap:wrap;gap:calc(var(--u)*3);align-items:center;justify-content:center;margin-bottom:calc(var(--u)*4)}
.zk-rozet{display:inline-flex;align-items:center;gap:calc(var(--u)*3);min-height:calc(var(--u)*15);padding:0 calc(var(--u)*4);
  border:calc(var(--u)*2) solid transparent;border-image:${K(`thin`)} 4 fill / calc(var(--u)*4) / 0 stretch;color:var(--yazi);white-space:nowrap}
.zk-rozet.kalp{color:#ffb0a8}
.zk-kalpler{display:inline-flex;gap:var(--u)}
.zk-ikon{display:inline-block;vertical-align:middle;flex:none;width:calc(var(--u)*11);height:calc(var(--u)*11)}
.zk-ikon.buyuk{width:calc(var(--u)*22);height:calc(var(--u)*22)}
.zk-ikonlu{display:flex;flex-wrap:wrap;align-items:center;gap:calc(var(--u)*2)}
.zk-fiyat{display:inline-flex;align-items:center;gap:var(--u);color:var(--altin);white-space:nowrap}
.zk-kartlar{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--u)*110),1fr));gap:calc(var(--u)*5)}
.zk-kart{border:calc(var(--u)*2) solid transparent;border-image:${K(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;
  padding:calc(var(--u)*4);display:flex;flex-direction:column;gap:calc(var(--u)*3)}
.zk-kart.sec{border-image-source:${K(`card-on`)}}
.zk-kart.pasif{opacity:.55}
.zk-ad{color:var(--altin)}
.zk-kucuk{font-size:20px;color:var(--soluk)}
.zk-liste{display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.zk-liste > *{flex:none}
.zk-satir{display:flex;gap:calc(var(--u)*3);align-items:center;justify-content:space-between;min-height:calc(var(--u)*17);
  border:calc(var(--u)*2) solid transparent;border-image:${K(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;padding:0 calc(var(--u)*3)}
.zk-satir.sec{border-image-source:${K(`card-on`)}}
.zk-satir{flex-wrap:wrap}
.zk-satir > :first-child{flex:1 1 calc(var(--u)*90);min-width:0}
.zk-satir > button{flex:none}
.zk-kolon{display:grid;grid-template-columns:minmax(220px,1fr) minmax(280px,1.4fr) minmax(240px,1.1fr);gap:calc(var(--u)*6)}
@media (max-width:899px){.zk-kolon{grid-template-columns:1fr}}
.zk-oda{border:calc(var(--u)*2) dashed #8f4d57;background:#2e203080;padding:calc(var(--u)*3);min-height:calc(var(--u)*30);cursor:pointer}
.zk-oda.hedef{border-color:var(--altin);background:#4a3a2080}
.zk-cip{display:inline-flex;align-items:center;gap:var(--u);margin:var(--u);padding:0 calc(var(--u)*3) 0 var(--u);min-height:calc(var(--u)*15);
  border:calc(var(--u)*2) solid transparent;border-image:${K(`thin`)} 4 fill / calc(var(--u)*4) / 0 stretch;cursor:pointer}
.zk-cip.sec{border-image-source:${K(`card-on`)}}
.zk-cip.sampiyon{color:#e0b8ff}
.zk-esya{display:inline-flex;align-items:center;gap:calc(var(--u)*3);min-width:0}
.zk-esya > span{min-width:0}
.zk-esya > span > .zk-kucuk{display:block}
.zk-esya-ikon,.zk-ikon-kutu{display:inline-block;flex:none;background-repeat:no-repeat;outline:var(--u) solid #1a0e08;background-color:#2e2030}
.zk-ikon-kutu{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px}
.zk-esya-ikon[data-nad=nadir]{box-shadow:0 0 0 var(--u) #6fb4ff}
.zk-esya-ikon[data-nad=destansi]{box-shadow:0 0 0 var(--u) #c58cff}
.zk-esya-ikon[data-nad=efsanevi]{box-shadow:0 0 0 var(--u) #ffb347}
.zk-portre{display:inline-block;flex:none;background-repeat:no-repeat}
.zk-portre.olu{filter:grayscale(1) brightness(.7) sepia(.35)}
.zk-cip .zk-portre{margin:calc(var(--u)*-2) 0}
.zk-kart-bas{display:flex;align-items:flex-end;gap:calc(var(--u)*3);border-bottom:var(--u) solid #8f4d57;padding-bottom:calc(var(--u)*2)}
.zk-kart-bas .zk-portre{background-color:#1a0e0840;border-radius:calc(var(--u)*2)}
.zk-kart > button{margin-top:auto}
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
.zk button{font:inherit;font-size:20px;color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge);cursor:pointer;
  min-height:calc(var(--u)*17);padding:0 calc(var(--u)*7);border:var(--u) solid transparent;
  border-image:${K(`btn`)} 8 5 fill / calc(var(--u)*8) calc(var(--u)*5) / 0 stretch;background:none;line-height:1}
.zk button:hover:not(:disabled){filter:brightness(1.12)}
.zk button:active:not(:disabled){border-image-source:${K(`btn-down`)}}
.zk button[aria-pressed=true]{border-image-source:${K(`btn-on`)}}
.zk button.ana{border-image:${K(`btn-pri`)} 8 10 fill / calc(var(--u)*8) calc(var(--u)*10) / 0 stretch;
  padding:0 calc(var(--u)*12);color:#3d2936;text-shadow:none}
.zk button.ana[aria-pressed=true]{border-image-source:${K(`btn-on`)};color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge)}
.zk button:disabled{border-image-source:${K(`btn-down`)};opacity:.6;cursor:default;filter:none}
.zk-alt{display:flex;flex-wrap:wrap;gap:calc(var(--u)*5);align-items:center;justify-content:space-between;margin-top:calc(var(--u)*6)}
.zk-uyari{color:#ff9a8a}
`,me=[`direnc`,`kritSans`,`kritHasar`],q=e=>Object.entries(e).map(([e,t])=>`+${me.includes(e)?`${Math.round(t*100)}%`:Math.round(t*10)/10} ${x.kosu.stat[e]}`).join(`, `),J=e=>{let t=x.kosu;return`${t.nadirlik[e.nadirlik]} ${t.yuva[e.yuva]}${e.tur?` (${t.silahTuru[e.tur]})`:``}`};function Y({e,stat:t=!0}){return m(`span`,{class:`zk-esya`,title:q(e.stat),children:[m(B,{e}),m(`span`,{children:[m(`b`,{style:{color:G[e.nadirlik]},children:J(e)}),t&&m(`span`,{class:`zk-kucuk`,children:[` `,q(e.stat),` · `,u(e)]})]})]})}var X=e=>o===`en`?a.moves[e]??t[e]:t[e],he=e=>o===`en`?a.masterDice[e]??n[e]??e:n[e]??e;function ge({o:e}){let t=x.kosu;return e.tur===`esya`?m(Y,{e:e.esya}):e.tur===`parca`?m(Z,{ikon:`parca`,children:t.parca(y(e.parca.ability),e.parca.sayi)}):m(Z,{ikon:`hamle`,renk:`#9ecbff`,children:t.hamle(X(e.hamle.id),e.sayi)})}function Z({ikon:e,renk:t,children:n}){return m(`span`,{class:`zk-esya`,children:[m(`span`,{class:`zk-ikon-kutu`,children:m(R,{ad:e})}),m(`span`,{style:t?{color:t}:void 0,children:n})]})}function _e({kat:t,kalp:n,altin:r,kemik:i}){let a=x.kosu;return m(`div`,{class:`zk-ust`,"data-testid":`ze-kosu-ust`,children:[m(`span`,{class:`zk-rozet`,children:[m(R,{ad:`kat`}),a.kat(t,e.KOSU_KAT)]}),m(`span`,{class:`zk-rozet kalp`,"data-testid":`ze-kalp`,title:a.kalp(n,e.KALP_CAN),children:[m(z,{n,max:e.KALP_CAN}),a.kalp(n,e.KALP_CAN)]}),m(`span`,{class:`zk-rozet`,"data-testid":`ze-kosu-altin`,children:[m(R,{ad:`altin`}),a.altin(r)]}),m(`span`,{class:`zk-rozet`,children:[m(R,{ad:`kemik`}),a.kemik(i)]})]})}var Q={fiziksel:`#e8d6b8`,ates:`#ff8a4c`,elektrik:`#ffd84a`,zehir:`#8fe06a`},ve=`
.zt{position:fixed;left:0;right:0;top:50%;bottom:var(--zt-alt,44px);z-index:70;display:flex;flex-direction:column;gap:8px;
  padding:10px 14px;box-sizing:border-box;background:linear-gradient(#1a1220f2,#120c18f8);border-top:2px solid #6b4a2a;
  font:14px/1.35 system-ui,sans-serif;color:#fbecd0;overflow:auto}
.zt-ust{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center}
.zt-ust b{color:#ffd36a;font-size:18px}
.zt-rozet{padding:2px 8px;border-radius:10px;background:#2c2036;border:1px solid #4a3a58}
.zt-rozet.kahin{border-color:#9ecbff;color:#9ecbff}
.zt-kartlar{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px}
.zt-kart{background:#231a2b;border:2px solid #3a3446;border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:4px}
.zt-ad{font-weight:800}
.zt-yab{color:#ff9a8a;font-weight:600;font-size:12px;margin-left:4px}
.zt-alt{font-size:12px;color:#dcbf98}
.zt-yuz{display:grid;grid-template-columns:18px 1fr auto;gap:1px 6px;font-size:13px}
.zt-yuz b{color:#ffd36a;text-align:center}
.zt-yuz .bos{color:#7d6f86}
.zt-yuz .guc{color:#9ecbff;font-variant-numeric:tabular-nums}
.zt-cizgi{font-size:13px;color:#dcbf98}
.zt-cizgi .dusman{color:#ff9a8a}
.zt-cizgi .dost{color:#8fe06a}
.zt-son{display:flex;gap:12px;align-items:flex-end}
.zt-son .zt-cizgi{flex:1}
.zt-karar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-end;flex:none}
.zt button{font:700 15px system-ui,sans-serif;padding:8px 16px;border-radius:4px;border:2px solid #120c0a;cursor:pointer;
  background:#3a2d47;color:#fbecd0;min-height:42px}
.zt button.ana{background:#a83a2a;color:#fff2e8}
.zt select{font:inherit;background:#2c2036;color:#fbecd0;border:1px solid #4a3a58;border-radius:4px}
`,$=()=>x.tezgah;function ye({k:e,goz:t}){let n=$();return m(`div`,{class:`zt-kart`,"data-testid":`ze-tezgah-kart-${e.sira}`,children:[m(`div`,{children:[m(`span`,{class:`zt-ad`,children:b(e.def)}),e.yabanci&&m(`span`,{class:`zt-yab`,children:n.yabanci})]}),m(`div`,{class:`zt-alt`,children:[n.dolu(e.doluYuz),e.ilahi?` · ${n.ilahi}`:``]}),m(`div`,{class:`zt-yuz`,children:e.yuzler.map(e=>[m(`b`,{children:e.sayi},`s${e.sayi}`),e.dolu?e.yetenek?m(`span`,{style:{color:Q[e.yetenek.element]},title:n.element[e.yetenek.element],children:[y(e.yetenek),e.etiket?` ${n.etiket[e.etiket].split(` `)[0]}`:``]},`a${e.sayi}`):m(`span`,{children:n.doluGizli},`a${e.sayi}`):m(`span`,{class:`bos`,children:n.bos},`a${e.sayi}`),m(`span`,{class:`guc`,children:e.dolu?e.guc===void 0?t>=1?n.bilinmez:``:e.guc:``},`g${e.sayi}`)])}),m(`div`,{class:`zt-alt`,children:[n.silah,`: `,e.silah===void 0?n.bilinmez:e.silah===null?n.silahsiz:n.silahProfil(e.silah.element?n.element[e.silah.element]:null,e.silah.saf),` · `,n.hiz,`: `,e.hiz??n.bilinmez]}),e.esyaRenk.length>0&&m(`div`,{class:`zt-alt`,"data-testid":`ze-tezgah-esya`,children:e.esyalar?e.esyalar.map(e=>m(`div`,{children:m(Y,{e})},e.id)):e.esyaRenk.map((e,t)=>m(`span`,{style:{color:G[e.nadirlik],marginRight:`6px`},title:x.kosu.kesif,children:J(e)},t))})]})}function be({okuma:e,kat:t,altin:n,onGoz:r,onOldur:i,onGecir:a,ek:o,sonParti:s}){let c=$(),l=e.koken,u=l.bolge?c.bolge[l.bolge]:``,d=l.tur===`parali`?c.koken.parali:l.tur===`mukemmel`?c.koken.mukemmel(u):c.koken.diyar(l.irk?oe(l.irk):u)+(l.cizgisiz?` · ${c.cizgisiz}`:``),f=t=>b(e.kahramanlar[t].def);return m(`div`,{class:`zt`,"data-testid":`ze-tezgah`,children:[m(`style`,{children:ve}),m(`div`,{class:`zt-ust`,children:[m(`b`,{children:c.baslik}),m(`span`,{class:`zt-rozet`,children:c.kat(t)}),m(`span`,{class:`zt-rozet`,"data-testid":`ze-altin`,children:c.altin(n)}),o,m(`span`,{class:`zt-rozet`,children:d}),e.kahin&&m(`span`,{class:`zt-rozet kahin`,"data-testid":`ze-kahin`,children:[c.kahin,`: `,c.kahinDerece[e.kahin]]}),m(`label`,{class:`zt-rozet`,title:c.gozAciklama,children:[c.goz,` `,r?m(`select`,{"data-testid":`ze-goz`,value:e.goz,onChange:e=>r(Number(e.target.value)),children:Array.from({length:7},(e,t)=>m(`option`,{value:t,children:t},t))}):e.goz]})]}),m(`div`,{class:`zt-kartlar`,children:e.kahramanlar.map(t=>m(ye,{k:t,goz:e.goz},t.sira))}),m(`div`,{class:`zt-son`,children:[m(`div`,{class:`zt-cizgi`,"data-testid":`ze-cizgiler`,children:[c.cizgiler,`:`,` `,e.cizgiler===void 0?c.bilinmez:e.cizgiler.length===0?c.cizgiYok:e.cizgiler.map((e,t)=>m(`span`,{class:e.tur,children:[t?` · `:``,f(e.a),` – `,f(e.b),`: `,e.tur===`dost`?c.dost:c.dusman]},t))]}),m(`div`,{class:`zt-karar`,children:[m(`button`,{"data-testid":`ze-gecir`,disabled:s,onClick:a,children:s?x.kosu.sonParti:c.gecir(e.ucret??null)}),m(`button`,{class:`ana`,"data-testid":`ze-oldur`,onClick:i,children:c.oldur})]})]})]})}export{ue as _,_e as a,J as c,B as d,R as f,C as g,S as h,pe as i,X as l,W as m,Y as n,ge as o,de as p,Z as r,he as s,be as t,q as u,w as v};