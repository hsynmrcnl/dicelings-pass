import{f as e,l as t}from"./jsxRuntime.module-DQZgU0Ib.js";import{C as n}from"./lang-BApLNMi2.js";import{i as r}from"./races-MCRXDTTZ.js";import{o as i,r as a}from"./relations-bo7Qzvlc.js";import{n as o}from"./parti-RBdsAdxb.js";import{i as s,n as c,r as l,t as u,w as d}from"./taverna-Dlu57WDh.js";import{t as f}from"./strings-DqTDsYse.js";var p=`
.tvl{position:fixed;left:8px;top:8px;z-index:80;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100% - 16px)}
.tvl select{font:inherit;background:#2c2036;color:#fbecd0;border:1px solid #4a3a58}
.tvl button,.tvl label{font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:4px;border:1px solid #4a3a58;
  background:#1a1220d8;color:#fbecd0;cursor:pointer;min-height:32px;box-sizing:border-box;display:flex;gap:6px;align-items:center}
.tvl small{font:12px system-ui,sans-serif;color:#dcbf98;background:#1a1220b0;padding:4px 8px;border-radius:4px}
.tvo{position:fixed;left:8px;right:8px;top:52px;z-index:80;max-height:calc(100% - 60px);overflow:auto;
  font:13px/1.35 system-ui,sans-serif;color:#fbecd0;background:#1a1220e8;border:1px solid #6b4a58;border-radius:6px}
.tvo summary{cursor:pointer;padding:8px 10px;font-weight:700;color:#ffd36a;min-height:20px}
.tvo .ic{padding:0 10px 8px}
.tvo .liste{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:0 14px}
.tvo:not([open]){right:auto}
.tvo p{margin:0 0 6px;color:#dcbf98;font-size:12px}
.tvo label{display:grid;grid-template-columns:auto 1fr;gap:0 8px;align-items:start;padding:4px 0;cursor:pointer;min-height:32px}
.tvo label small{grid-column:2;color:#b8a488;font-size:12px}
.tvo input{width:16px;height:16px;margin:2px 0 0;accent-color:#ffd36a}
.tvo .ust{display:flex;gap:6px 12px;flex-wrap:wrap;align-items:center;margin-bottom:4px}
.tvo .ust p{margin:0;flex:1 1 260px}
.tvo button{font:600 12px system-ui,sans-serif;padding:6px 8px;border-radius:4px;border:1px solid #4a3a58;background:#2c2036;color:#fbecd0;cursor:pointer;min-height:32px}
.tvo button:hover,.tvl button:hover{border-color:#ffd36a}
/* Telefon: Tezgâh'ın rozetleri ekranın üstünde durur (ui/Tezgah.tsx); lab düğmeleri onları kapatmasın diye sol üstteki
   ☰ düğmesinin arkasına toplanır (koşudaki lab listesi düğmesiyle aynı yer, 36 px). */
.tvl-ac{display:none}
@media (max-width:600px),(max-height:520px){
  .tvl-ac{display:flex;align-items:center;justify-content:center;position:fixed;left:8px;top:8px;z-index:82;width:36px;height:36px;padding:0;
    font:20px/1 system-ui,sans-serif;border-radius:4px;border:1px solid #4a3a58;background:#1a1220e8;color:#fbecd0;cursor:pointer}
  .tvl{left:4px;top:48px;z-index:81;gap:4px;max-width:calc(100% - 8px);padding:6px;background:#1a1220f2;border:1px solid #4a3a58;border-radius:6px;flex-direction:column;align-items:stretch}
  .tvl.kapali{display:none}
  .tvl small{display:none}
}
`,m=e=>h(e);async function h({game:m,ui:h},g={}){let _=f.taverna,v=Object.keys(u),y={...u},b=document.createElement(`style`);b.textContent=p,document.head.append(b);let x=0,S=()=>{},C=await c(m,{onSec:e=>{x=e,S()},ozellik:y}),w=1,T=0,E=g.deneme?n(`panel`)===`1`:n(`panel`)!==`0`,D=n(`goz`),O=D===null?NaN:Number(D),k=Number.isInteger(O)&&O>=0&&O<=6?O:r.BASLANGIC_GOZ,A=e=>a[(e-1)%a.length],j=n(`sarraf`)!==`0`,M=new Map,N=e=>(M.has(e)||M.set(e,o(4100+e,(e-1)%r.KOSU_KAT+1)),M.get(e)),P=e=>j?N(e).heroes:A(e).heroes,F=g.deneme?`karisik`:`karsilasma`,I=e=>e===`karsilasma`?A(w).monsters:e===`karisik`?[`slimeMonster`,`ghost`,`skeleton`,`zombie`,`lion`,`eagle`].map(e=>i.find(t=>t.gorunum===e)).filter(Boolean):i.filter(t=>t.irk===e),L=()=>C.hizmetkarlar(I(F)),R=document.createElement(`div`),z=document.createElement(`div`),B=document.createElement(`div`),V=!0,H=!1;h.append(R,z,B),R.style.setProperty(`--zt-alt`,`0px`);let U=()=>{w++,x=0,C.parti(P(w)).then(()=>{F===`karsilasma`&&L()}),S()},W=!1,G=e=>{W||(W=!0,e===`gecir`&&(T+=10),C.ayril(e).then(()=>{W=!1,U()}))};S=()=>{let n=A(w),r=P(w);C.vurgula(E?x:null);let i=d(r,k,n,j?N(w).koken:void 0);if(C.cizgiler(i.cizgiler??null),C.koken(i.koken),C.kahin(i.kahin??null),C.kat(w),t(E?e(l,{okuma:i,kat:w,altin:T,secili:x,onSec:e=>{x=e,S()},onGoz:e=>{k=e,S()},onOldur:()=>G(`oldur`),onGecir:()=>G(`gecir`)}):null,R),t(e(`div`,null,e(`button`,{class:`tvl-ac`,"aria-label":`Lab`,"aria-expanded":H,onClick:()=>{H=!H,S()}},`☰`),e(`div`,{class:`tvl${H?``:` kapali`}`},e(`label`,null,e(`input`,{type:`checkbox`,checked:E,onChange:()=>{E=!E,C.setBant(E?null:s),S()}}),_.panel),e(`label`,null,e(`input`,{type:`checkbox`,id:`tvl-sarraf`,checked:j,onChange:()=>{j=!j,x=0,C.parti(P(w)),S()}}),_.sarraf),e(`button`,{onClick:U},_.sonraki),e(`button`,{onClick:()=>void C.temizle()},_.kaldir),e(`button`,{onClick:()=>C.serefe()},_.serefe),e(`label`,null,_.kadro,e(`select`,{value:F,onChange:e=>{F=e.target.value,L(),S()}},Object.keys(_.kadroSecenek).map(t=>e(`option`,{value:t},_.kadroSecenek[t])))),e(`small`,null,_.not))),z),g.deneme){let n=_.deneme,r=e=>{for(let t of v)y[t]=e;C.ozellikler(y),S()};t(e(`details`,{class:`tvo`,open:V,onToggle:e=>{V=e.target.open}},e(`summary`,null,`${n.baslik} (${v.filter(e=>y[e]).length}/${v.length})`),e(`div`,{class:`ic`},e(`div`,{class:`ust`},e(`p`,null,n.aciklama),e(`button`,{onClick:()=>r(!0)},n.hepsi),e(`button`,{onClick:()=>r(!1)},n.hicbiri)),e(`div`,{class:`liste`},v.map(t=>e(`label`,{key:t},e(`input`,{type:`checkbox`,id:`tvo-${t}`,checked:y[t],onChange:()=>{y[t]=!y[t],C.ozellikler({[t]:y[t]}),S()}}),e(`span`,null,n[t]),e(`small`,null,n[`${t}Not`])))))),B)}},E||C.setBant(s),S(),window.__taverna=C,L(),C.parti(P(w))}export{h as kurTavernaLab,m as mount};