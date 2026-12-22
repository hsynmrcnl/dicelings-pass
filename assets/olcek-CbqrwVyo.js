import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";/* empty css                      */var t=e({olcekKur:()=>c}),n=[{en:3800,boy:2e3,k:2.4,u:4,s:6,i:2},{en:2540,boy:1300,k:1.6,u:3,s:4,i:1.5},{en:1900,boy:940,k:1.2,u:2,s:3,i:1},{en:1590,boy:800,k:1.1,u:2,s:2,i:1}];function r(e,t){return n.find(n=>e>=n.en&&t>=n.boy)?.k??1}function i(e,t){return n.find(n=>e>=n.en&&t>=n.boy)?.s??2}var a=(e,t=`var(--ze-u)`)=>`0 calc(${t}*-1) 0 0 ${e},0 ${t} 0 0 ${e},calc(${t}*-1) 0 0 0 ${e},${t} 0 0 0 ${e}`,o=e=>`
${e}{font:400 var(--ze-y3)/1 var(--ze-yazi);letter-spacing:.02em;color:var(--ze-acik);text-shadow:none;cursor:pointer;box-sizing:border-box;
  min-height:calc(var(--ze-p)*30);padding:0 calc(var(--ze-p)*14);margin:0;border:0;border-radius:0;background:#432f45;box-shadow:${a(`#432f45`)};white-space:nowrap}
${e}:hover:not(:disabled){background:#573d57;box-shadow:${a(`#573d57`)}}
${e}:active:not(:disabled){background:#35243a;box-shadow:${a(`#35243a`)}}
${e}[aria-pressed=true]{background:#432f45;box-shadow:${a(`var(--ze-altin)`)};color:var(--ze-altin)}
${e}:focus-visible{outline:var(--ze-u) solid var(--ze-altin);outline-offset:calc(var(--ze-u)*2)}
${e}.ana:not(:disabled){color:#38231c;background:linear-gradient(180deg,#ffdc84 0 var(--ze-u),#f1b949 var(--ze-u) calc(100% - var(--ze-u)),#d1923a 0);box-shadow:${a(`#f1b949`)},0 calc(var(--ze-u)*2) 0 0 #8a4f2c}
${e}.ana:hover:not(:disabled){filter:brightness(1.08);box-shadow:${a(`#f1b949`)},0 calc(var(--ze-u)*2) 0 0 #8a4f2c}
${e}.ana:active:not(:disabled){transform:translateY(var(--ze-u));box-shadow:${a(`#f1b949`)}}
${e}.ufak{min-height:calc(var(--ze-p)*24);padding:0 calc(var(--ze-p)*9);font-size:calc(var(--ze-p)*16)}
${e}:disabled{background:#33253a;box-shadow:${a(`#33253a`)};color:#a08c98;cursor:default;filter:none}
`,s=`
:root{--ze-k:1;--ze-u:2px;--ze-s:2px;--ze-i:1;--ze-p:calc(var(--ze-k)*1px);--ze-yazi:'Jersey 10',ui-monospace,monospace;--ze-metin:'Alegreya Sans',ui-sans-serif,sans-serif;
  --ze-y1:calc(var(--ze-k)*13px);--ze-y2:calc(var(--ze-k)*15px);--ze-y3:calc(var(--ze-k)*18px);--ze-y4:calc(var(--ze-k)*26px);
  --ze-yuzey:#1f1524;--ze-yuzey2:#2c1f31;--ze-zemin:linear-gradient(#1f1524,#1f1524);--ze-zemin2:linear-gradient(#2c1f31,#2c1f31);--ze-hat:#46334a;
  --ze-erik:#2c1f31;--ze-erik-koyu:#1a1120;--ze-cizgi:#5d4358;--ze-altin:#ffd36a;--ze-acik:#fff1dc;--ze-soluk:#c9b0a8;--ze-golge:#120a14}
${[...n].reverse().map(e=>`@media (min-width:${e.en}px) and (min-height:${e.boy}px){:root{--ze-k:${e.k};--ze-u:${e.u}px;--ze-s:${e.s}px;--ze-i:${e.i}}}`).join(`
`)}
${o(`.ze-dgm`)}`;function c(){if(typeof document>`u`||document.getElementById(`ze-olcek`))return;let e=document.createElement(`style`);e.id=`ze-olcek`,e.textContent=s,document.head.append(e)}export{t as a,r as i,a as n,i as o,c as r,o as t};