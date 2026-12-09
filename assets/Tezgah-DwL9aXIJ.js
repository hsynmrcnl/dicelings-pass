/* empty css                      */import{o as e,s as t,t as n,u as r}from"./jsxRuntime.module-DQZgU0Ib.js";import{t as i}from"./skins-CiL1t3JF.js";import{i as a,n as o,r as s,t as c}from"./itemIcons-Bkjpi5i1.js";import{r as l,t as u}from"./pikselIkon-CKtuUeG8.js";import{g as d,m as f,p,r as m,t as h}from"./relations-fsD3g9Lh.js";import{t as g}from"./en-Cxf_X8LF.js";import{t as _}from"./lang-DEsZgSGP.js";import{d as v,g as y,i as b,m as x,t as S,v as ee}from"./battle-COWOFEre.js";import{a as C,n as w,o as T,r as E,s as D,t as O}from"./strings-QUym8b6v.js";function te(e){let t=new Map;for(let n of e)m[n.irk].bolge!==`canavar`&&t.set(n.irk,(t.get(n.irk)??0)+1);let n;for(let[e,r]of t)r>=2&&(!n||r>t.get(n))&&(n=e);let r=k(e).some(e=>e.tur===`dusman`);if(n){let t=m[n].bolge,i=e.flatMap((e,n)=>m[e.irk].bolge===t?[]:[n]);if(i.length<=1)return{tur:`diyar`,irk:n,bolge:t,yabanci:i,...!i.length&&!r?{cizgisiz:!0}:{}}}let i=new Set(e.map(e=>m[e.irk].bolge));return i.size===1&&!r?{tur:`mukemmel`,bolge:[...i][0],yabanci:[]}:{tur:`parali`,yabanci:[]}}function k(e){let t=[];for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=h(e[n].irk,e[r].irk);i!==`notr`&&t.push({a:n,b:r,tur:i})}return t}function A(e){let t=0;for(let n of e){for(let[e,r]of Object.entries(n.faces))t+=r.temel*Number(e)*d.YETENEK_DEGER;n.ilahi&&(t+=d.ILAHI_DEGER);for(let e of y(n))t+=x(e)}return Math.round(t)}var j=e=>Math.round(A(e)*d.GECIS_ORANI);function ne(e,t=d.KAHIN_DENEME){let n=0;for(let r=1;r<=t;r++){let t=b({...e,seed:r}).state;for(;!t.outcome;)t=S(t,{t:`pass`}).state;t.outcome===`kazandi`&&n++}return n/t}function M(e){return e<d.KAHIN_ESIK.DUSUK?`dusuk`:e>=d.KAHIN_ESIK.YUKSEK?`yuksek`:`orta`}function re(e,t,n,r=te(e)){return{goz:t,koken:r,kahramanlar:e.map((e,n)=>{let i=ee(e),a={def:i},o=y(e),s=D.map(e=>{let n=i.faces[e],r={sayi:e,dolu:!!n};return n&&t>=1&&(r.yetenek=n,r.element=n.element),n&&t>=2&&(r.guc=Math.round(v(a,n,e,!1,[])*10)/10),n&&t>=4&&(r.etiket=n.etiket??null),r});return{sira:n,def:e,doluYuz:s.filter(e=>e.dolu).length,yuzler:s,esyaRenk:o.map(e=>({yuva:e.yuva,nadirlik:e.nadirlik,...e.tur?{tur:e.tur}:{}})),...t>=3?{esyalar:o,silah:i.silah??null}:{},...t>=4?{ilahi:!!i.ilahi}:{},...t>=5?{hiz:i.stats.hiz}:{},yabanci:r.yabanci.includes(n)}}),...t>=1?{cizgiler:k(e)}:{},...t>=6&&n?{kahin:M(ne({heroes:[...e],...n}))}:{},...t>=2?{ucret:j(e)}:{}}}var ie={kask:[`deribaslik`,`demirmigfer`,`buyuculkulah`],zirh:[`derizirh`,`zincirgomlek`,`levhazirh`],kolye:[`tilsimkolye`,`disgerdanlik`,`kristalmedalyon`],yuzuk1:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`],yuzuk2:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`]},N={kilic:[`demirkilic`],balta:[`genkilic`],yay:[`kisayay`,`uzunyay`],hancer:[`kisahancer`,`egrihancer`],asa:[`dalasa`,`kristalasa`]},ae={siradan:`siradan`,nadir:`nadir`,destansi:`epik`,efsanevi:`efsanevi`};function P(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function F(e,t=``){let n=e.yuva===`silah`?N[e.tur??`kilic`]:ie[e.yuva],r=P(e.id),i=a({base:n[r%n.length],rarity:ae[e.nadirlik],uid:r>>>3});return i?{url:`${t}${s}`,x:i.x,y:i.y,boy:o,sayfa:c}:null}var oe={altin:[`..ggggg..`,`.gyyyyyg.`,`gywwyyyyg`,`gywyyyyyg`,`gyyyyyyog`,`gyyyyyyog`,`gyyyyyoog`,`.gyyooog.`,`..ggggg..`],kemik:[`.ww......`,`wwwe.....`,`wwwwe....`,`.ewwwe...`,`...ewwe..`,`....ewwwe`,`.....ewww`,`......eww`,`.......e.`],kalp:[`.rr...rr.`,`rhhr.rrrr`,`rhrrrrrrr`,`rrrrrrrrr`,`rrrrrrrdr`,`.rrrrrdd.`,`..rrrdd..`,`...rdd...`,`....d....`],kalpBos:[`.qq...qq.`,`qqqq.qqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`.qqqqqqq.`,`..qqqqq..`,`...qqq...`,`....q....`],kat:[`hhh......`,`sss......`,`ssshhh...`,`ssssss...`,`sssssshhh`,`sssssssss`,`sssssssss`,`ttttttttt`,`.........`],kese:[`..t...t..`,`...ttt...`,`...bbb...`,`..bbbbb..`,`.bbcbbbb.`,`bbcbbbbbb`,`bbbbbbbdb`,`bbbbbbddb`,`.bbbbbbb.`],parca:[`....m....`,`...mlm...`,`..mllpm..`,`..mlppm..`,`.mlpppnm.`,`.mpppnnm.`,`..mppnm..`,`...mnm...`,`....m....`],hamle:[`.zzzzzzz.`,`zxxxxxxxz`,`zxyxxxxxz`,`zxxxxxxxz`,`zxxxyxxxz`,`zxxxxxxxz`,`zxxxxxyxz`,`zxxxxxxxz`,`.zzzzzzz.`],yukselt:[`....v....`,`...vvv...`,`..vvvvv..`,`.vvvvvvv.`,`...vvv...`,`...vvv...`,`...vvv...`,`...vvv...`,`...uuu...`]},se={k:1707528,g:10115604,y:16764746,w:16774848,o:14719530,e:12101260,r:14168638,h:16751242,d:9049634,q:3810352,s:9075342,t:4864592,b:10512442,c:13671002,m:5909114,l:15782143,p:11563232,n:8405168,z:2759728,x:5916264,v:8315018,u:3836490},ce={},le=e=>ce[e]??=u(oe[e]),ue=e=>t=>e===`kemik`&&t===`w`?15852486:se[t],de={},fe=e=>de[e]??=l(le(e),ue(e)),I=`./`;function L({ad:e,kat:t=2,baslik:r,buyuk:i=!1}){let a=11*t*(i?2:1);return n(`img`,{class:`zk-ikon${i?` buyuk`:``}`,src:fe(e),width:a,height:a,alt:``,title:r,draggable:!1})}function R({n:e,max:t,kat:r=2}){return n(`span`,{class:`zk-kalpler`,"aria-hidden":`true`,children:Array.from({length:t},(t,i)=>n(L,{ad:i<e?`kalp`:`kalpBos`,kat:r},i))})}function z({e,kat:t=1}){let r=F(e,I),i=(r?.boy??32)*t,a={display:`inline-block`,verticalAlign:`middle`,flex:`none`,width:`${i}px`,height:`${i}px`,imageRendering:`pixelated`};return r?n(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:{...a,backgroundImage:`url(${r.url})`,backgroundRepeat:`no-repeat`,backgroundPosition:`-${r.x*t}px -${r.y*t}px`,backgroundSize:`${r.sayfa.w*t}px ${r.sayfa.h*t}px`}}):n(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:a})}var B=null,V=null;function pe(){return V??=fetch(`${I}sprites/manifest.json`).then(e=>e.json()).then(e=>{B=e}).catch(()=>{B={}}),V}function H({gorunum:r,olu:a=!1,kat:o=2,kirp:s=.75}){let[,c]=e(0);t(()=>{B||pe().then(()=>c(e=>e+1))},[]);let l=i[r],u=l&&B?.[l.sheet],d=u?.frameWidth??32,f=u?.frameHeight??32,p=Math.round(d*s)*o,m=Math.round(f*s)*o;if(!u)return n(`span`,{class:`zk-portre`,style:{width:`${p}px`,height:`${m}px`}});let h=Math.max(0,u.rows.findIndex(e=>e.name===`idle`)),g=0*d*o+Math.round((d-d*s)/2)*o,_=h*f*o+Math.round(f-f*s)*o;return n(`span`,{class:`zk-portre${a?` olu`:``}`,style:{width:`${p}px`,height:`${m}px`,backgroundImage:`url(${I}${u.url})`,backgroundPosition:`-${g}px -${_}px`,backgroundSize:`${u.cols*d*o}px auto`}})}function U({o:e}){let t;switch(e.tur){case`esya`:t=n(z,{e:e.esya,kat:2});break;case`boluk`:t=n(r,{children:e.canavarlar.map((t,r)=>n(H,{gorunum:t.gorunum,kat:e.canavarlar.length>3?2:3},r))});break;case`onarim`:t=n(L,{ad:`kalp`,buyuk:!0});break;case`altin`:t=n(L,{ad:`altin`,buyuk:!0});break;case`hamle`:t=n(L,{ad:`hamle`,buyuk:!0});break;case`parca`:t=n(L,{ad:`parca`,buyuk:!0});break;case`yukselt`:t=n(L,{ad:`yukselt`,buyuk:!0})}return n(`div`,{class:`zk-odul-gorsel`,"aria-hidden":`true`,children:t})}var W={siradan:`#d8d0c4`,nadir:`#6fb4ff`,destansi:`#c58cff`,efsanevi:`#ffb347`},me=`./`,G=e=>`url(${me}ui/franuka/${e}.png)`,he=`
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
  border-image:${G(`panel`)} 10 fill / calc(var(--u)*10) / 0 stretch;padding:calc(var(--u)*2) calc(var(--u)*4) calc(var(--u)*4)}
.zk h2{display:table;margin:0 auto calc(var(--u)*5);height:calc(var(--u)*16);line-height:calc(var(--u)*16);padding:0 calc(var(--u)*6);
  border:0 solid transparent;border-width:0 calc(var(--u)*10);border-image:${G(`plaque`)} 0 10 fill / 0 calc(var(--u)*10) / 0 stretch;
  font-size:30px;font-weight:400;color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge);white-space:nowrap}
.zk h3{margin:calc(var(--u)*5) 0 calc(var(--u)*3);font-size:20px;font-weight:400;color:var(--altin);text-shadow:0 var(--u) 0 var(--golge);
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
.zk-kartlar{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--u)*110),1fr));gap:calc(var(--u)*5)}
.zk-kart{border:calc(var(--u)*2) solid transparent;border-image:${G(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;
  padding:calc(var(--u)*4);display:flex;flex-direction:column;gap:calc(var(--u)*3)}
.zk-kart.sec{border-image-source:${G(`card-on`)}}
.zk-kart.pasif{opacity:.55}
.zk-ad{color:var(--altin)}
.zk-kucuk{font-size:20px;color:var(--soluk)}
.zk-liste{display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.zk-liste > *{flex:none}
.zk-satir{display:flex;gap:calc(var(--u)*3);align-items:center;justify-content:space-between;min-height:calc(var(--u)*17);
  border:calc(var(--u)*2) solid transparent;border-image:${G(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;padding:0 calc(var(--u)*3)}
.zk-satir.sec{border-image-source:${G(`card-on`)}}
.zk-satir{flex-wrap:wrap}
.zk-satir > :first-child{flex:1 1 calc(var(--u)*90);min-width:0}
.zk-satir > button{flex:none}
.zk-kolon{display:grid;grid-template-columns:minmax(220px,1fr) minmax(280px,1.4fr) minmax(240px,1.1fr);gap:calc(var(--u)*6)}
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
  border-image:${G(`btn`)} 8 5 fill / calc(var(--u)*8) calc(var(--u)*5) / 0 stretch;background:none;line-height:1}
.zk button:hover:not(:disabled){filter:brightness(1.12)}
.zk button:active:not(:disabled){border-image-source:${G(`btn-down`)}}
.zk button[aria-pressed=true]{border-image-source:${G(`btn-on`)}}
.zk button.ana{border-image:${G(`btn-pri`)} 8 10 fill / calc(var(--u)*8) calc(var(--u)*10) / 0 stretch;
  padding:0 calc(var(--u)*12);color:#3d2936;text-shadow:none}
.zk button.ana[aria-pressed=true]{border-image-source:${G(`btn-on`)};color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge)}
.zk button:disabled{border-image-source:${G(`btn-down`)};opacity:.6;cursor:default;filter:none}
.zk-alt{display:flex;flex-wrap:wrap;gap:calc(var(--u)*5);align-items:center;justify-content:space-between;margin-top:calc(var(--u)*6)}
.zk-uyari{color:#ff9a8a}
`,ge=[`direnc`,`kritSans`,`kritHasar`],K=e=>Object.entries(e).map(([e,t])=>`+${ge.includes(e)?`${Math.round(t*100)}%`:Math.round(t*10)/10} ${O.kosu.stat[e]}`).join(`, `),q=e=>{let t=O.kosu;return`${t.nadirlik[e.nadirlik]} ${t.yuva[e.yuva]}${e.tur?` (${t.silahTuru[e.tur]})`:``}`};function J({e,stat:t=!0}){return n(`span`,{class:`zk-esya`,title:K(e.stat),children:[n(z,{e}),n(`span`,{children:[n(`b`,{style:{color:W[e.nadirlik]},children:q(e)}),t&&n(`span`,{class:`zk-kucuk`,children:[` `,K(e.stat),` · `,x(e)]})]})]})}var Y=e=>_===`en`?g.moves[e]??f[e]:f[e],_e=e=>_===`en`?g.masterDice[e]??p[e]??e:p[e]??e;function ve({o:e}){let t=O.kosu;return e.tur===`esya`?n(J,{e:e.esya}):e.tur===`parca`?n(X,{ikon:`parca`,children:t.parca(T(e.parca.ability),e.parca.sayi)}):n(X,{ikon:`hamle`,renk:`#9ecbff`,children:t.hamle(Y(e.hamle.id),e.sayi)})}function X({ikon:e,renk:t,children:r}){return n(`span`,{class:`zk-esya`,children:[n(`span`,{class:`zk-ikon-kutu`,children:n(L,{ad:e})}),n(`span`,{style:t?{color:t}:void 0,children:r})]})}function ye({kalp:e,kemik:t}){let i=O.kosu;return n(r,{children:[n(`span`,{class:`zt-rozet j kalp`,"data-testid":`ze-kalp`,title:i.kalp(e,d.KALP_CAN),children:[n(R,{n:e,max:d.KALP_CAN}),i.kalp(e,d.KALP_CAN)]}),n(`span`,{class:`zt-rozet j`,children:[n(L,{ad:`kemik`}),i.kemik(t)]})]})}function be({kat:e,kalp:t,altin:r,kemik:i}){let a=O.kosu;return n(`div`,{class:`zk-ust`,"data-testid":`ze-kosu-ust`,children:[n(`span`,{class:`zk-rozet`,children:[n(L,{ad:`kat`}),a.kat(e,d.KOSU_KAT)]}),n(`span`,{class:`zk-rozet kalp`,"data-testid":`ze-kalp`,title:a.kalp(t,d.KALP_CAN),children:[n(R,{n:t,max:d.KALP_CAN}),a.kalp(t,d.KALP_CAN)]}),n(`span`,{class:`zk-rozet`,"data-testid":`ze-kosu-altin`,children:[n(L,{ad:`altin`}),a.altin(r)]}),n(`span`,{class:`zk-rozet`,children:[n(L,{ad:`kemik`}),a.kemik(i)]})]})}var Z={fiziksel:`#e8d6b8`,ates:`#ff8a4c`,elektrik:`#ffd84a`,zehir:`#8fe06a`},xe=`
.zt{--u:2px;position:fixed;left:0;right:0;top:50%;bottom:var(--zt-alt,44px);z-index:70;box-sizing:border-box;
  display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:8px;padding:2px 6px 4px;
  border:calc(var(--u)*10) solid transparent;border-image:url(ui/franuka/panel.png) 10 / calc(var(--u)*10) / 0 stretch;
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
.zt-serit i.g{background:#8a7a6a;color:#1a0e08}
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
/* Alçak ekran (yatay telefon): bölmeler kendi boyunda akar, panelin tamamı kayar. */
@media (max-height:520px){
  .zt{display:block;overflow:auto}
  .zt>*+*{margin-top:6px}
  .zt-govde{grid-template-rows:none;align-items:start}
  .zt-liste,.zt-ayrinti,.zt-cizgi{overflow:visible;max-height:none}
}
@media (max-width:760px){
  .zt-govde{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
  .zt-liste{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(150px,1fr);overflow-x:auto}
  .zt-son{flex-wrap:wrap}
}
`,Q=()=>O.tezgah,Se=null,Ce=()=>Se??=fetch(`sprites/manifest.json`).then(e=>e.ok?e.json():null).catch(()=>null);function $({def:r,k:a}){let[o,s]=e(null);t(()=>{let e=!0;return Ce().then(t=>e&&s(t)),()=>{e=!1}},[]);let c=i[r.gorunum]?.sheet,l=c?o?.[c]:void 0,u=l?Math.max(0,l.frameHeight-20):0,d=(l?.frameWidth??32)*a,f=((l?.frameHeight??32)-u)*a;return n(`span`,{class:`portre`,"aria-hidden":`true`,style:{width:`${d}px`,height:`${f}px`,backgroundImage:l?`url(${l.url})`:`none`,backgroundSize:l?`${l.cols*l.frameWidth*a}px auto`:void 0,backgroundPosition:`0 ${-u*a}px`}})}function we({yuzler:e}){return n(`span`,{class:`zt-serit`,children:e.map(e=>e.dolu&&e.yetenek?n(`i`,{class:`d`,style:{background:Z[e.yetenek.element]},children:e.sayi},e.sayi):e.dolu?n(`i`,{class:`g`,children:`?`},e.sayi):n(`i`,{children:e.sayi},e.sayi))})}function Te({k:e,on:t,sec:r}){let i=Q();return n(`button`,{class:`zt-kisi${t?` on`:``}`,"aria-pressed":t,onClick:r,"data-testid":`ze-tezgah-kart-${e.sira}`,children:[n($,{def:e.def,k:2}),n(`span`,{class:`zt-ad j`,children:[w(e.def),e.yabanci&&n(`span`,{class:`zt-yab`,children:i.yabanci})]}),n(`span`,{class:`zt-alt`,children:[E(e.def.irk),` · `,C(e.def.sinif),` · `,i.hiz,` `,e.hiz??i.bilinmez]}),n(we,{yuzler:e.yuzler})]})}function Ee({k:e,okuma:t}){let r=Q(),i=t.goz,a=t.cizgiler?.filter(t=>t.a===e.sira||t.b===e.sira),o=e=>w(t.kahramanlar[e].def);return n(`div`,{class:`zt-ayrinti`,"data-testid":`ze-tezgah-ayrinti`,children:[n($,{def:e.def,k:3}),n(`h3`,{class:`j`,children:[w(e.def),e.yabanci&&n(`span`,{class:`zt-yab`,children:r.yabanci})]}),n(`div`,{class:`zt-alt`,children:[E(e.def.irk),` · `,C(e.def.sinif),` · `,r.dolu(e.doluYuz),e.ilahi?` · ${r.ilahi}`:``,n(`br`,{}),r.silah,`: `,e.silah===void 0?r.bilinmez:e.silah===null?r.silahsiz:r.silahProfil(e.silah.element?r.element[e.silah.element]:null,e.silah.saf),` · `,r.hiz,`: `,e.hiz??r.bilinmez]}),n(`div`,{class:`zt-yuz`,children:e.yuzler.map(e=>[n(`b`,{children:e.sayi},`s${e.sayi}`),e.dolu?e.yetenek?n(`span`,{style:{color:Z[e.yetenek.element]},title:r.element[e.yetenek.element],children:[T(e.yetenek),e.etiket?` ${r.etiket[e.etiket].split(` `)[0]}`:``]},`a${e.sayi}`):n(`span`,{children:r.doluGizli},`a${e.sayi}`):n(`span`,{class:`bos`,children:r.bos},`a${e.sayi}`),n(`span`,{class:`guc`,children:e.dolu?e.guc===void 0?i>=1?r.bilinmez:``:e.guc:``},`g${e.sayi}`)])}),n(`div`,{class:`zt-kucuk zt-tam`,children:[r.buKahraman(w(e.def)),`:`,` `,a===void 0?r.bilinmez:a.length===0?r.cizgiYok:a.map((t,i)=>n(`span`,{class:t.tur,children:[i?` · `:``,o(t.a===e.sira?t.b:t.a),`: `,t.tur===`dost`?r.dost:r.dusman]},i))]}),e.esyaRenk.length>0&&n(`div`,{class:`zt-kucuk zt-tam`,"data-testid":`ze-tezgah-esya`,children:[r.esyalarBaslik,`:`,` `,e.esyalar?e.esyalar.map(e=>n(`div`,{children:n(J,{e})},e.id)):e.esyaRenk.map((e,t)=>n(`span`,{style:{color:W[e.nadirlik],marginRight:`6px`},title:O.kosu.kesif,children:q(e)},t))]})]})}function De({okuma:t,kat:r,altin:i,onGoz:a,onOldur:o,onGecir:s,ek:c,sonParti:l,secili:u,onSec:d}){let f=Q(),[p,m]=e(0),h=t.kahramanlar.length,g=Math.min(Math.max(0,u??p),Math.max(0,h-1)),_=e=>{m(e),d?.(e)},v=t.koken,y=v.bolge?f.bolge[v.bolge]:``,b=v.tur===`parali`?f.koken.parali:v.tur===`mukemmel`?f.koken.mukemmel(y):f.koken.diyar(v.irk?E(v.irk):y)+(v.cizgisiz?` · ${f.cizgisiz}`:``),x=e=>w(t.kahramanlar[e].def),S=t.kahramanlar[g];return n(`div`,{class:`zt`,"data-testid":`ze-tezgah`,children:[n(`style`,{children:xe}),n(`div`,{class:`zt-ust`,children:[n(`span`,{class:`zt-baslik j`,children:f.baslik}),n(`span`,{class:`zt-rozet j`,children:[n(L,{ad:`kat`}),f.kat(r)]}),n(`span`,{class:`zt-rozet j`,"data-testid":`ze-altin`,children:[n(L,{ad:`altin`}),f.altin(i)]}),c,n(`span`,{class:`zt-rozet j`,children:b}),t.kahin&&n(`span`,{class:`zt-rozet kahin j`,"data-testid":`ze-kahin`,children:[f.kahin,`: `,f.kahinDerece[t.kahin]]}),n(`label`,{class:`zt-rozet j`,title:f.gozAciklama,children:[f.goz,` `,a?n(`select`,{"data-testid":`ze-goz`,value:t.goz,onChange:e=>a(Number(e.target.value)),children:Array.from({length:7},(e,t)=>n(`option`,{value:t,children:t},t))}):t.goz]})]}),n(`div`,{class:`zt-govde`,children:[n(`div`,{class:`zt-liste`,role:`group`,"aria-label":f.masadakiler,title:f.ayrintiIpucu,children:t.kahramanlar.map(e=>n(Te,{k:e,on:e.sira===g,sec:()=>_(e.sira)},e.sira))}),S&&n(Ee,{k:S,okuma:t})]}),n(`div`,{class:`zt-son`,children:[n(`div`,{class:`zt-cizgi`,"data-testid":`ze-cizgiler`,children:[f.cizgiler,`:`,` `,t.cizgiler===void 0?f.bilinmez:t.cizgiler.length===0?f.cizgiYok:t.cizgiler.map((e,t)=>n(`span`,{class:e.tur,children:[t?` · `:``,x(e.a),` – `,x(e.b),`: `,e.tur===`dost`?f.dost:f.dusman]},t))]}),n(`div`,{class:`zt-karar`,children:[n(`button`,{class:`zt-btn j`,"data-testid":`ze-gecir`,disabled:l,onClick:s,children:l?O.kosu.sonParti:f.gecir(t.ucret??null)}),n(`button`,{class:`zt-btn ana j`,"data-testid":`ze-oldur`,onClick:o,children:f.oldur})]})]})]})}export{A as _,be as a,j as b,_e as c,K as d,z as f,k as g,H as h,he as i,q as l,U as m,J as n,ve as o,L as p,X as r,ye as s,De as t,Y as u,M as v,re as y};