/* empty css                      */var e=Object.defineProperty,t=((t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r})({olcekKur:()=>s}),n=[{en:3800,boy:2e3,k:3,u:6},{en:2540,boy:1300,k:2,u:4},{en:1900,boy:940,k:1.5,u:3},{en:1590,boy:800,k:1.25,u:2}];function r(e,t){return n.find(n=>e>=n.en&&t>=n.boy)?.k??1}var i=`./`,a=e=>`url(${i}ui/franuka/${e}.png)`,o=`
:root{--ze-k:1;--ze-u:2px;--ze-p:calc(var(--ze-k)*1px);--ze-yazi:'Jersey 10',ui-monospace,monospace;--ze-metin:'Alegreya Sans',ui-sans-serif,sans-serif;
  --ze-erik:#2e2030;--ze-erik-koyu:#1c1224;--ze-cizgi:#8f4d57;--ze-altin:#ffd36a;--ze-acik:#fff1dc;--ze-soluk:#d8b8a8;--ze-golge:#1a0e08}
${[...n].reverse().map(e=>`@media (min-width:${e.en}px) and (min-height:${e.boy}px){:root{--ze-k:${e.k};--ze-u:${e.u}px}}`).join(`
`)}
.ze-dgm{--b:var(--ze-u);font:400 calc(var(--ze-k)*20px)/1 var(--ze-yazi);letter-spacing:.02em;color:var(--ze-acik);text-shadow:0 var(--b) 0 var(--ze-golge);
  cursor:pointer;min-height:calc(var(--b)*17);padding:0 calc(var(--b)*7);background:none;border:var(--b) solid transparent;border-radius:0;box-shadow:none;box-sizing:border-box;
  border-image:${a(`btn`)} 8 5 fill / calc(var(--b)*8) calc(var(--b)*5) / 0 stretch;image-rendering:pixelated;white-space:nowrap}
.ze-dgm:hover:not(:disabled){filter:brightness(1.12)}
.ze-dgm:active:not(:disabled){border-image-source:${a(`btn-down`)}}
.ze-dgm[aria-pressed=true]{border-image-source:${a(`btn-on`)}}
.ze-dgm.ana{border-image:${a(`btn-pri`)} 8 10 fill / calc(var(--b)*8) calc(var(--b)*10) / 0 stretch;padding:0 calc(var(--b)*12);color:#3d2936;text-shadow:none}
.ze-dgm:disabled{border-image-source:${a(`btn-down`)};color:var(--ze-soluk);opacity:.6;cursor:default;filter:none}
`;function s(){if(typeof document>`u`||document.getElementById(`ze-olcek`))return;let e=document.createElement(`style`);e.id=`ze-olcek`,e.textContent=o,document.head.append(e)}export{r as n,t as r,s as t};