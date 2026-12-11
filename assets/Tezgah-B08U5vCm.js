/* empty css                      */import{n as e,o as t,s as n,t as r,u as i}from"./jsxRuntime.module-DQZgU0Ib.js";import{t as a}from"./skins-CiL1t3JF.js";import{i as o,n as s,r as c,t as l}from"./itemIcons-Bkjpi5i1.js";import{r as u,t as d}from"./pikselIkon-CKtuUeG8.js";import{g as f,m as p,p as m,r as h,t as g}from"./relations-fsD3g9Lh.js";import{t as _}from"./en-Cxf_X8LF.js";import{t as v}from"./lang-CzRM21Cb.js";import{d as y,g as b,i as x,m as S,t as C,v as w}from"./battle-COWOFEre.js";import{a as T,n as E,o as D,r as O,s as k,t as A}from"./strings-VpRcmCew.js";function ee(e){let t=new Map;for(let n of e)h[n.irk].bolge!==`canavar`&&t.set(n.irk,(t.get(n.irk)??0)+1);let n;for(let[e,r]of t)r>=2&&(!n||r>t.get(n))&&(n=e);let r=j(e).some(e=>e.tur===`dusman`);if(n){let t=h[n].bolge,i=e.flatMap((e,n)=>h[e.irk].bolge===t?[]:[n]);if(i.length<=1)return{tur:`diyar`,irk:n,bolge:t,yabanci:i,...!i.length&&!r?{cizgisiz:!0}:{}}}let i=new Set(e.map(e=>h[e.irk].bolge));return i.size===1&&!r?{tur:`mukemmel`,bolge:[...i][0],yabanci:[]}:{tur:`parali`,yabanci:[]}}function j(e){let t=[];for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=g(e[n].irk,e[r].irk);i!==`notr`&&t.push({a:n,b:r,tur:i})}return t}function M(e){let t=0;for(let n of e){for(let[e,r]of Object.entries(n.faces))t+=r.temel*Number(e)*f.YETENEK_DEGER;n.ilahi&&(t+=f.ILAHI_DEGER);for(let e of b(n))t+=S(e)}return Math.round(t)}var N=e=>Math.round(M(e)*f.GECIS_ORANI);function te(e,t=f.KAHIN_DENEME){let n=0;for(let r=1;r<=t;r++){let t=x({...e,seed:r}).state;for(;!t.outcome;)t=C(t,{t:`pass`}).state;t.outcome===`kazandi`&&n++}return n/t}function P(e){return e<f.KAHIN_ESIK.DUSUK?`dusuk`:e>=f.KAHIN_ESIK.YUKSEK?`yuksek`:`orta`}function ne(e,t,n,r=ee(e)){return{goz:t,koken:r,kahramanlar:e.map((e,n)=>{let i=w(e),a={def:i},o=b(e),s=k.map(e=>{let n=i.faces[e],r={sayi:e,dolu:!!n};return n&&t>=1&&(r.yetenek=n,r.element=n.element),n&&t>=2&&(r.guc=Math.round(y(a,n,e,!1,[])*10)/10),n&&t>=4&&(r.etiket=n.etiket??null),r});return{sira:n,def:e,doluYuz:s.filter(e=>e.dolu).length,yuzler:s,esyaRenk:o.map(e=>({yuva:e.yuva,nadirlik:e.nadirlik,...e.tur?{tur:e.tur}:{}})),...t>=3?{esyalar:o,silah:i.silah??null}:{},...t>=4?{ilahi:!!i.ilahi}:{},...t>=5?{hiz:i.stats.hiz}:{},yabanci:r.yabanci.includes(n)}}),...t>=1?{cizgiler:j(e)}:{},...t>=6&&n?{kahin:P(te({heroes:[...e],...n}))}:{},...t>=2?{ucret:N(e)}:{}}}var re={kask:[`deribaslik`,`demirmigfer`,`buyuculkulah`],zirh:[`derizirh`,`zincirgomlek`,`levhazirh`],kolye:[`tilsimkolye`,`disgerdanlik`,`kristalmedalyon`],yuzuk1:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`],yuzuk2:[`bakiryuzuk`,`gumusmuhur`,`kemikhalka`]},ie={kilic:[`demirkilic`],balta:[`genkilic`],yay:[`kisayay`,`uzunyay`],hancer:[`kisahancer`,`egrihancer`],asa:[`dalasa`,`kristalasa`]},ae={siradan:`siradan`,nadir:`nadir`,destansi:`epik`,efsanevi:`efsanevi`};function oe(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function se(e,t=``){let n=e.yuva===`silah`?ie[e.tur??`kilic`]:re[e.yuva],r=oe(e.id),i=o({base:n[r%n.length],rarity:ae[e.nadirlik],uid:r>>>3});return i?{url:`${t}${c}`,x:i.x,y:i.y,boy:s,sayfa:l}:null}var ce={altin:[`..ggggg..`,`.gyyyyyg.`,`gywwyyyyg`,`gywyyyyyg`,`gyyyyyyog`,`gyyyyyyog`,`gyyyyyoog`,`.gyyooog.`,`..ggggg..`],kemik:[`.ww......`,`wwwe.....`,`wwwwe....`,`.ewwwe...`,`...ewwe..`,`....ewwwe`,`.....ewww`,`......eww`,`.......e.`],kalp:[`.rr...rr.`,`rhhr.rrrr`,`rhrrrrrrr`,`rrrrrrrrr`,`rrrrrrrdr`,`.rrrrrdd.`,`..rrrdd..`,`...rdd...`,`....d....`],kalpBos:[`.qq...qq.`,`qqqq.qqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`qqqqqqqqq`,`.qqqqqqq.`,`..qqqqq..`,`...qqq...`,`....q....`],kat:[`hhh......`,`sss......`,`ssshhh...`,`ssssss...`,`sssssshhh`,`sssssssss`,`sssssssss`,`ttttttttt`,`.........`],kese:[`..t...t..`,`...ttt...`,`...bbb...`,`..bbbbb..`,`.bbcbbbb.`,`bbcbbbbbb`,`bbbbbbbdb`,`bbbbbbddb`,`.bbbbbbb.`],parca:[`....m....`,`...mlm...`,`..mllpm..`,`..mlppm..`,`.mlpppnm.`,`.mpppnnm.`,`..mppnm..`,`...mnm...`,`....m....`],hamle:[`.zzzzzzz.`,`zxxxxxxxz`,`zxyxxxxxz`,`zxxxxxxxz`,`zxxxyxxxz`,`zxxxxxxxz`,`zxxxxxyxz`,`zxxxxxxxz`,`.zzzzzzz.`],yukselt:[`....v....`,`...vvv...`,`..vvvvv..`,`.vvvvvvv.`,`...vvv...`,`...vvv...`,`...vvv...`,`...vvv...`,`...uuu...`]},le={k:1707528,g:10115604,y:16764746,w:16774848,o:14719530,e:12101260,r:14168638,h:16751242,d:9049634,q:3810352,s:9075342,t:4864592,b:10512442,c:13671002,m:5909114,l:15782143,p:11563232,n:8405168,z:2759728,x:5916264,v:8315018,u:3836490},ue={},de=e=>ue[e]??=d(ce[e]),fe=e=>t=>e===`kemik`&&t===`w`?15852486:le[t],pe={},me=e=>pe[e]??=u(de(e),fe(e)),F=`./`;function I({ad:e,kat:t=2,baslik:n,buyuk:i=!1}){let a=11*t*(i?2:1);return r(`img`,{class:`zk-ikon${i?` buyuk`:``}`,src:me(e),width:a,height:a,alt:``,title:n,draggable:!1})}function L({n:e,max:t,kat:n=2}){return r(`span`,{class:`zk-kalpler`,"aria-hidden":`true`,children:Array.from({length:t},(t,i)=>r(I,{ad:i<e?`kalp`:`kalpBos`,kat:n},i))})}function R({e,kat:t=1}){let n=se(e,F),i=(n?.boy??32)*t,a={display:`inline-block`,verticalAlign:`middle`,flex:`none`,width:`${i}px`,height:`${i}px`,imageRendering:`pixelated`};return n?r(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:{...a,backgroundImage:`url(${n.url})`,backgroundRepeat:`no-repeat`,backgroundPosition:`-${n.x*t}px -${n.y*t}px`,backgroundSize:`${n.sayfa.w*t}px ${n.sayfa.h*t}px`}}):r(`span`,{class:`zk-esya-ikon`,"data-nad":e.nadirlik,style:a})}var z=null,B=null;function he(){return B??=fetch(`${F}sprites/manifest.json`).then(e=>e.json()).then(e=>{z=e}).catch(()=>{z={}}),B}function V({gorunum:e,olu:i=!1,kat:o=2,kirp:s=.75}){let[,c]=t(0);n(()=>{z||he().then(()=>c(e=>e+1))},[]);let l=a[e],u=l&&z?.[l.sheet],d=u?.frameWidth??32,f=u?.frameHeight??32,p=Math.round(d*s)*o,m=Math.round(f*s)*o;if(!u)return r(`span`,{class:`zk-portre`,style:{width:`${p}px`,height:`${m}px`}});let h=Math.max(0,u.rows.findIndex(e=>e.name===`idle`)),g=0*d*o+Math.round((d-d*s)/2)*o,_=h*f*o+Math.round(f-f*s)*o;return r(`span`,{class:`zk-portre${i?` olu`:``}`,style:{width:`${p}px`,height:`${m}px`,backgroundImage:`url(${F}${u.url})`,backgroundPosition:`-${g}px -${_}px`,backgroundSize:`${u.cols*d*o}px auto`}})}function ge({o:e}){let t;switch(e.tur){case`esya`:t=r(R,{e:e.esya,kat:2});break;case`boluk`:t=r(i,{children:e.canavarlar.map((t,n)=>r(V,{gorunum:t.gorunum,kat:e.canavarlar.length>3?2:3},n))});break;case`onarim`:t=r(I,{ad:`kalp`,buyuk:!0});break;case`altin`:t=r(I,{ad:`altin`,buyuk:!0});break;case`hamle`:t=r(I,{ad:`hamle`,buyuk:!0});break;case`parca`:t=r(I,{ad:`parca`,buyuk:!0});break;case`yukselt`:t=r(I,{ad:`yukselt`,buyuk:!0})}return r(`div`,{class:`zk-odul-gorsel`,"aria-hidden":`true`,children:t})}var H={siradan:`#d8d0c4`,nadir:`#6fb4ff`,destansi:`#c58cff`,efsanevi:`#ffb347`},_e=`./`,U=e=>`url(${_e}ui/franuka/${e}.png)`,ve=`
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
  border-image:${U(`panel`)} 10 fill / calc(var(--u)*10) / 0 stretch;padding:calc(var(--u)*2) calc(var(--u)*4) calc(var(--u)*4)}
.zk h2{display:table;margin:0 auto calc(var(--u)*5);height:calc(var(--u)*16);line-height:calc(var(--u)*16);padding:0 calc(var(--u)*6);
  border:0 solid transparent;border-width:0 calc(var(--u)*10);border-image:${U(`plaque`)} 0 10 fill / 0 calc(var(--u)*10) / 0 stretch;
  font-size:30px;font-weight:400;color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge);white-space:nowrap}
.zk h3{margin:calc(var(--u)*5) 0 calc(var(--u)*3);font-size:20px;font-weight:400;color:var(--altin);text-shadow:0 var(--u) 0 var(--golge);
  border-bottom:var(--u) solid #8f4d57;padding-bottom:var(--u)}
.zk b{font-weight:400;color:var(--altin)}
.zk-ac{margin:0 0 calc(var(--u)*5);color:var(--soluk);text-align:center}
.zk-ust{display:flex;flex-wrap:wrap;gap:calc(var(--u)*3);align-items:center;justify-content:center;margin-bottom:calc(var(--u)*4)}
.zk-rozet{display:inline-flex;align-items:center;gap:calc(var(--u)*3);min-height:calc(var(--u)*15);padding:0 calc(var(--u)*4);
  border:calc(var(--u)*2) solid transparent;border-image:${U(`thin`)} 4 fill / calc(var(--u)*4) / 0 stretch;color:var(--yazi);white-space:nowrap}
.zk-rozet.kalp{color:#ffb0a8}
.zk-kalpler{display:inline-flex;gap:var(--u)}
.zk-ikon{display:inline-block;vertical-align:middle;flex:none;width:calc(var(--u)*11);height:calc(var(--u)*11)}
.zk-ikon.buyuk{width:calc(var(--u)*22);height:calc(var(--u)*22)}
.zk-ikonlu{display:flex;flex-wrap:wrap;align-items:center;gap:calc(var(--u)*2)}
.zk-fiyat{display:inline-flex;align-items:center;gap:var(--u);color:var(--altin);white-space:nowrap}
.zk-kartlar{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--u)*110),1fr));gap:calc(var(--u)*5)}
.zk-kart{border:calc(var(--u)*2) solid transparent;border-image:${U(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;
  padding:calc(var(--u)*4);display:flex;flex-direction:column;gap:calc(var(--u)*3)}
.zk-kart.sec{border-image-source:${U(`card-on`)}}
.zk-kart.pasif{opacity:.55}
.zk-ad{color:var(--altin)}
.zk-kucuk{font-size:20px;color:var(--soluk)}
.zk-liste{display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.zk-liste > *{flex:none}
.zk-satir{display:flex;gap:calc(var(--u)*3);align-items:center;justify-content:space-between;min-height:calc(var(--u)*17);
  border:calc(var(--u)*2) solid transparent;border-image:${U(`card`)} 4 fill / calc(var(--u)*4) / 0 stretch;padding:0 calc(var(--u)*3)}
.zk-satir.sec{border-image-source:${U(`card-on`)}}
.zk-satir{flex-wrap:wrap}
.zk-satir > :first-child{flex:1 1 calc(var(--u)*90);min-width:0}
.zk-satir > button{flex:none}
.zk-kolon{display:grid;grid-template-columns:minmax(220px,1fr) minmax(280px,1.4fr) minmax(240px,1.1fr);gap:calc(var(--u)*6)}
@media (max-width:899px){.zk-kolon{grid-template-columns:1fr}}
.zk-oda{border:calc(var(--u)*2) dashed #8f4d57;background:#2e203080;padding:calc(var(--u)*3);min-height:calc(var(--u)*30);cursor:pointer}
.zk-oda.hedef{border-color:var(--altin);background:#4a3a2080}
.zk-cip{display:inline-flex;align-items:center;gap:var(--u);margin:var(--u);padding:0 calc(var(--u)*3) 0 var(--u);min-height:calc(var(--u)*15);
  border:calc(var(--u)*2) solid transparent;border-image:${U(`thin`)} 4 fill / calc(var(--u)*4) / 0 stretch;cursor:pointer}
.zk-cip.sec{border-image-source:${U(`card-on`)}}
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
  border-image:${U(`btn`)} 8 5 fill / calc(var(--u)*8) calc(var(--u)*5) / 0 stretch;background:none;line-height:1}
.zk button:hover:not(:disabled){filter:brightness(1.12)}
.zk button:active:not(:disabled){border-image-source:${U(`btn-down`)}}
.zk button[aria-pressed=true]{border-image-source:${U(`btn-on`)}}
.zk button.ana{border-image:${U(`btn-pri`)} 8 10 fill / calc(var(--u)*8) calc(var(--u)*10) / 0 stretch;
  padding:0 calc(var(--u)*12);color:#3d2936;text-shadow:none}
.zk button.ana[aria-pressed=true]{border-image-source:${U(`btn-on`)};color:var(--yazi);text-shadow:0 var(--u) 0 var(--golge)}
.zk button:disabled{border-image-source:${U(`btn-down`)};opacity:.6;cursor:default;filter:none}
.zk-alt{display:flex;flex-wrap:wrap;gap:calc(var(--u)*5);align-items:center;justify-content:space-between;margin-top:calc(var(--u)*6)}
.zk-uyari{color:#ff9a8a}
`,ye=[`direnc`,`kritSans`,`kritHasar`],W=e=>Object.entries(e).map(([e,t])=>`+${ye.includes(e)?`${Math.round(t*100)}%`:Math.round(t*10)/10} ${A.kosu.stat[e]}`).join(`, `),G=e=>{let t=A.kosu;return`${t.nadirlik[e.nadirlik]} ${t.yuva[e.yuva]}${e.tur?` (${t.silahTuru[e.tur]})`:``}`};function K({e,stat:t=!0}){return r(`span`,{class:`zk-esya`,title:W(e.stat),children:[r(R,{e}),r(`span`,{children:[r(`b`,{style:{color:H[e.nadirlik]},children:G(e)}),t&&r(`span`,{class:`zk-kucuk`,children:[` `,W(e.stat),` · `,S(e)]})]})]})}var q=e=>v===`en`?_.moves[e]??p[e]:p[e],be=e=>v===`en`?_.masterDice[e]??m[e]??e:m[e]??e;function xe({o:e}){let t=A.kosu;return e.tur===`esya`?r(K,{e:e.esya}):e.tur===`parca`?r(J,{ikon:`parca`,children:t.parca(D(e.parca.ability),e.parca.sayi)}):r(J,{ikon:`hamle`,renk:`#9ecbff`,children:t.hamle(q(e.hamle.id),e.sayi)})}function J({ikon:e,renk:t,children:n}){return r(`span`,{class:`zk-esya`,children:[r(`span`,{class:`zk-ikon-kutu`,children:r(I,{ad:e})}),r(`span`,{style:t?{color:t}:void 0,children:n})]})}function Se({kalp:e,kemik:t}){let n=A.kosu;return r(i,{children:[r(`span`,{class:`zt-rozet j kalp`,"data-testid":`ze-kalp`,title:n.kalp(e,f.KALP_CAN),children:[r(L,{n:e,max:f.KALP_CAN}),n.kalp(e,f.KALP_CAN)]}),r(`span`,{class:`zt-rozet j`,children:[r(I,{ad:`kemik`}),n.kemik(t)]})]})}function Ce({kat:e,kalp:t,altin:n,kemik:i}){let a=A.kosu;return r(`div`,{class:`zk-ust`,"data-testid":`ze-kosu-ust`,children:[r(`span`,{class:`zk-rozet`,children:[r(I,{ad:`kat`}),a.kat(e,f.KOSU_KAT)]}),r(`span`,{class:`zk-rozet kalp`,"data-testid":`ze-kalp`,title:a.kalp(t,f.KALP_CAN),children:[r(L,{n:t,max:f.KALP_CAN}),a.kalp(t,f.KALP_CAN)]}),r(`span`,{class:`zk-rozet`,"data-testid":`ze-kosu-altin`,children:[r(I,{ad:`altin`}),a.altin(n)]}),r(`span`,{class:`zk-rozet`,children:[r(I,{ad:`kemik`}),a.kemik(i)]})]})}var Y={fiziksel:`#e8d6b8`,ates:`#ff8a4c`,elektrik:`#ffd84a`,zehir:`#8fe06a`},we=`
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
`,X=()=>A.tezgah,Te=null,Z=()=>Te??=fetch(`sprites/manifest.json`).then(e=>e.ok?e.json():null).catch(()=>null);function Q({def:e,k:i}){let[o,s]=t(null);n(()=>{let e=!0;return Z().then(t=>e&&s(t)),()=>{e=!1}},[]);let c=a[e.gorunum]?.sheet,l=c?o?.[c]:void 0,u=l?Math.max(0,l.frameHeight-20):0,d=(l?.frameWidth??32)*i,f=((l?.frameHeight??32)-u)*i;return r(`span`,{class:`portre`,"aria-hidden":`true`,style:{width:`${d}px`,height:`${f}px`,backgroundImage:l?`url(${l.url})`:`none`,backgroundSize:l?`${l.cols*l.frameWidth*i}px auto`:void 0,backgroundPosition:`0 ${-u*i}px`}})}function $({n:e,kucuk:t}){let n=X();return r(`span`,{class:`zt-muhur${t?` kucuk`:``}`,title:n.muhurIpucu(e),"aria-label":n.muhurIpucu(e),children:t?e:n.muhur(e)})}function Ee({yuzler:e}){return r(`span`,{class:`zt-serit`,children:e.map(e=>e.dolu&&e.yetenek?r(`i`,{class:`d`,style:{background:Y[e.yetenek.element]},children:e.sayi},e.sayi):e.dolu?r(`i`,{class:`g`,title:X().muhurIpucu(1),children:`?`},e.sayi):r(`i`,{children:e.sayi},e.sayi))})}function De({k:e,on:t,sec:n,acilan:i}){let a=X();return r(`button`,{class:`zt-kisi${t?` on`:``}`,"aria-pressed":t,onClick:n,"data-testid":`ze-tezgah-kart-${e.sira}`,children:[r(Q,{def:e.def,k:2}),r(`span`,{class:`zt-ad j`,children:[E(e.def),e.yabanci&&r(`span`,{class:`zt-yab`,children:a.yabanci})]}),r(`span`,{class:`zt-alt`,children:[O(e.def.irk),` · `,T(e.def.sinif),` · `,a.hiz,` `,e.hiz===void 0?r($,{n:5,kucuk:!0}):r(`span`,{class:i(5),children:e.hiz})]}),r(`span`,{class:i(1),children:r(Ee,{yuzler:e.yuzler})})]})}function Oe({k:e,okuma:t,acilan:n}){let i=X(),a=t.cizgiler?.filter(t=>t.a===e.sira||t.b===e.sira),o=e=>E(t.kahramanlar[e].def);return r(`div`,{class:`zt-ayrinti`,"data-testid":`ze-tezgah-ayrinti`,children:[r(Q,{def:e.def,k:3}),r(`h3`,{class:`j`,children:[E(e.def),e.yabanci&&r(`span`,{class:`zt-yab`,children:i.yabanci})]}),r(`div`,{class:`zt-alt`,children:[O(e.def.irk),` · `,T(e.def.sinif),` · `,i.dolu(e.doluYuz),e.ilahi?` · ${i.ilahi}`:``,r(`br`,{}),i.silah,`: `,e.silah===void 0?r($,{n:3}):r(`span`,{class:n(3),children:e.silah===null?i.silahsiz:i.silahProfil(e.silah.element?i.element[e.silah.element]:null,e.silah.saf)}),` · `,i.hiz,`: `,e.hiz===void 0?r($,{n:5}):r(`span`,{class:n(5),children:e.hiz})]}),r(`div`,{class:`zt-yuz`,children:e.yuzler.map(e=>[r(`b`,{children:e.sayi},`s${e.sayi}`),e.dolu?e.yetenek?r(`span`,{class:n(1),style:{color:Y[e.yetenek.element]},title:i.element[e.yetenek.element],children:[D(e.yetenek),e.etiket?r(`span`,{class:n(4),children:` ${i.etiket[e.etiket].split(` `)[0]}`}):``]},`a${e.sayi}`):r(`span`,{children:r($,{n:1})},`a${e.sayi}`):r(`span`,{class:`bos`,children:i.bos},`a${e.sayi}`),r(`span`,{class:`guc`,children:e.dolu?e.guc===void 0?r($,{n:2,kucuk:!0}):r(`span`,{class:n(2),children:e.guc}):``},`g${e.sayi}`)])}),r(`div`,{class:`zt-kucuk zt-tam`,children:[i.buKahraman(E(e.def)),`:`,` `,a===void 0?r($,{n:1}):a.length===0?i.cizgiYok:a.map((t,n)=>r(`span`,{class:t.tur,children:[n?` · `:``,o(t.a===e.sira?t.b:t.a),`: `,t.tur===`dost`?i.dost:i.dusman]},n))]}),e.esyaRenk.length>0&&r(`div`,{class:`zt-kucuk zt-tam`,"data-testid":`ze-tezgah-esya`,children:[i.esyalarBaslik,`:`,` `,e.esyalar?e.esyalar.map(e=>r(`div`,{class:n(3),children:r(K,{e})},e.id)):e.esyaRenk.map((e,t)=>r(`span`,{style:{color:H[e.nadirlik],marginRight:`6px`},title:A.kosu.kesif,children:G(e)},t))]})]})}function ke({okuma:i,kat:a,altin:o,onGoz:s,onOldur:c,onGecir:l,ek:u,sonParti:d,secili:f,onSec:p}){let m=X(),[h,g]=t(0),_=i.kahramanlar.length,v=Math.min(Math.max(0,f??h),Math.max(0,_-1)),y=e=>{g(e),p?.(e)},b=i.koken,x=b.bolge?m.bolge[b.bolge]:``,S=b.tur===`parali`?m.koken.parali:b.tur===`mukemmel`?m.koken.mukemmel(x):m.koken.diyar(b.irk?O(b.irk):x)+(b.cizgisiz?` · ${m.cizgisiz}`:``),C=e=>E(i.kahramanlar[e].def),w=i.kahramanlar[v],T=e(i.goz),D=T.current;n(()=>{T.current=i.goz},[i.goz]);let k=e=>D<e&&e<=i.goz?`yeni`:``;return r(`div`,{class:`zt`,"data-testid":`ze-tezgah`,children:[r(`style`,{children:we}),r(`div`,{class:`zt-ust`,children:[r(`span`,{class:`zt-baslik j`,children:m.baslik}),r(`span`,{class:`zt-rozet j`,children:[r(I,{ad:`kat`}),m.kat(a)]}),r(`span`,{class:`zt-rozet j`,"data-testid":`ze-altin`,children:[r(I,{ad:`altin`}),m.altin(o)]}),u,r(`span`,{class:`zt-rozet j`,children:S}),i.kahin&&r(`span`,{class:`zt-rozet kahin j`,"data-testid":`ze-kahin`,children:[m.kahin,`: `,m.kahinDerece[i.kahin]]}),r(`label`,{class:`zt-rozet j`,title:m.gozAciklama,children:[m.goz,` `,s?r(`select`,{"data-testid":`ze-goz`,value:i.goz,onChange:e=>s(Number(e.target.value)),children:Array.from({length:7},(e,t)=>r(`option`,{value:t,children:t},t))}):i.goz]})]}),r(`div`,{class:`zt-govde`,children:[r(`div`,{class:`zt-liste`,role:`group`,"aria-label":m.masadakiler,title:m.ayrintiIpucu,children:i.kahramanlar.map(e=>r(De,{k:e,on:e.sira===v,sec:()=>y(e.sira),acilan:k},e.sira))}),w&&r(Oe,{k:w,okuma:i,acilan:k})]}),r(`div`,{class:`zt-son`,children:[r(`div`,{class:`zt-cizgi`,"data-testid":`ze-cizgiler`,children:[m.cizgiler,`:`,` `,i.cizgiler===void 0?r($,{n:1}):i.cizgiler.length===0?m.cizgiYok:i.cizgiler.map((e,t)=>r(`span`,{class:e.tur,children:[t?` · `:``,C(e.a),` – `,C(e.b),`: `,e.tur===`dost`?m.dost:m.dusman]},t))]}),r(`div`,{class:`zt-karar`,children:[r(`button`,{class:`zt-btn j`,"data-testid":`ze-gecir`,disabled:d,onClick:l,children:d?A.kosu.sonParti:m.gecir(i.ucret??null)}),r(`button`,{class:`zt-btn ana j`,"data-testid":`ze-oldur`,onClick:c,children:m.oldur})]})]})]})}export{M as _,Ce as a,N as b,be as c,W as d,R as f,j as g,V as h,ve as i,G as l,ge as m,K as n,xe as o,I as p,J as r,Se as s,ke as t,q as u,P as v,ne as y};