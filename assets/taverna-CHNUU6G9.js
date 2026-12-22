import{f as e,l as t}from"./jsxRuntime.module-DQZgU0Ib.js";import{E as n}from"./lang-fGi0YUTM.js";import{i as r}from"./races-DLmdj4Vw.js";import{o as i,r as a}from"./relations-CVHHCPSs.js";import{A as o,I as s,O as c,a as l,i as u,n as d,r as f,t as p}from"./taverna-KhK8wvwL.js";import{t as m}from"./strings-CtvbUDe4.js";var h=`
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
`,g=e=>_(e);async function _({game:g,ui:_},v={}){let y=m.taverna,b=Object.keys(p),x={...p},S=document.createElement(`style`);S.textContent=h,document.head.append(S);let C=0,w=()=>{},T=await d(g,{onSec:e=>{C=e,w()},ozellik:x}),E=1,D=0,O=v.deneme?n(`panel`)===`1`:n(`panel`)!==`0`,k=n(`goz`),A=k===null?NaN:Number(k),j=Number.isInteger(A)&&A>=0&&A<=6?A:r.BASLANGIC_GOZ,M=e=>a[(e-1)%a.length],N=n(`sarraf`)!==`0`,P=new Map,F=e=>(P.has(e)||P.set(e,o(4100+e,(e-1)%r.KOSU_KAT+1)),P.get(e)),I=e=>N?F(e).heroes:M(e).heroes,L=v.deneme?`karisik`:`karsilasma`,R=e=>e===`karsilasma`?M(E).monsters:e===`karisik`?[`slimeMonster`,`ghost`,`skeleton`,`zombie`,`lion`,`eagle`].map(e=>i.find(t=>t.gorunum===e)).filter(Boolean):i.filter(t=>t.irk===e),z=()=>T.hizmetkarlar(R(L)),B=document.createElement(`div`),V=document.createElement(`div`),H=document.createElement(`div`),U=!0,W=!1;_.append(B,V,H),B.style.setProperty(`--zt-alt`,`0px`);let G=()=>{E++,C=0,T.parti(I(E)).then(()=>{L===`karsilasma`&&z()}),w()},K=l(T,B),q=!1,J=e=>{q||(q=!0,e===`gecir`&&(D+=10),T.ayril(e).then(()=>{q=!1,G()}))};w=()=>{let n=M(E),i=I(E);T.vurgula(O?C:null);let a=s(i,j,n,N?F(E).koken:void 0,void 0,c({kat:(E-1)%r.KOSU_KAT+1,heroes:i}));if(T.cizgiler(a.cizgiler??null),T.koken(a.koken),T.kahin(a.kahin??null),T.kat(E),t(O?e(f,{okuma:a,kat:E,altin:D,secili:C,onSec:e=>{C=e,w()},onGoz:e=>{j=e,w()},onOldur:()=>J(`oldur`),onGecir:()=>J(`gecir`)}):null,B),t(e(`div`,null,e(`button`,{class:`tvl-ac`,"aria-label":`Lab`,"aria-expanded":W,onClick:()=>{W=!W,w()}},`☰`),e(`div`,{class:`tvl${W?``:` kapali`}`},e(`label`,null,e(`input`,{type:`checkbox`,checked:O,onChange:()=>{O=!O,T.setBant(O?null:u),w()}}),y.panel),e(`label`,null,e(`input`,{type:`checkbox`,id:`tvl-sarraf`,checked:N,onChange:()=>{N=!N,C=0,T.parti(I(E)),w()}}),y.sarraf),e(`button`,{onClick:G},y.sonraki),e(`button`,{onClick:()=>void T.temizle()},y.kaldir),e(`button`,{onClick:()=>T.serefe()},y.serefe),e(`label`,null,y.kadro,e(`select`,{value:L,onChange:e=>{L=e.target.value,z(),w()}},Object.keys(y.kadroSecenek).map(t=>e(`option`,{value:t},y.kadroSecenek[t])))),e(`small`,null,y.not))),V),O?K():T.alan(null),v.deneme){let n=y.deneme,r=e=>{for(let t of b)x[t]=e;T.ozellikler(x),w()};t(e(`details`,{class:`tvo`,open:U,onToggle:e=>{U=e.target.open}},e(`summary`,null,`${n.baslik} (${b.filter(e=>x[e]).length}/${b.length})`),e(`div`,{class:`ic`},e(`div`,{class:`ust`},e(`p`,null,n.aciklama),e(`button`,{onClick:()=>r(!0)},n.hepsi),e(`button`,{onClick:()=>r(!1)},n.hicbiri)),e(`div`,{class:`liste`},b.map(t=>e(`label`,{key:t},e(`input`,{type:`checkbox`,id:`tvo-${t}`,checked:x[t],onChange:()=>{x[t]=!x[t],T.ozellikler({[t]:x[t]}),w()}}),e(`span`,null,n[t]),e(`small`,null,n[`${t}Not`])))))),H)}},O||T.setBant(u),w(),window.__taverna=T,z(),T.parti(I(E))}export{_ as kurTavernaLab,g as mount};