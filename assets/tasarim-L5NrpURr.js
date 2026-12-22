import{_ as e,c as t,g as n,h as r,n as i,r as a,t as o}from"./art-CeFOpA6P.js";import{c as ee,l as s,n as c,o as te,s as ne}from"./die3dView-vtF8BUq6.js";var l=`zar-tasarim-v1`,u=`zar-efekt-v3`,d={parti:`Kahraman zarı`,zindan:`Canavar zarı`,efendi:`Efendi zarı`},f={fiziksel:`Fiziksel`,ates:`Ateş`,elektrik:`Elektrik`,zehir:`Zehir`,bos:`Boş yüz`},re=[{id:`yuvarlak`,ad:`Yuvarlak`},{id:`kare`,ad:`Kare`},{id:`elmas`,ad:`Elmas`},{id:`arti`,ad:`Artı`}],p=[1,2,3,4,5,6],m=e=>JSON.parse(JSON.stringify(e)),h=`
.zt{font:14px/1.45 system-ui,sans-serif;color:#fbecd0;max-width:1200px;margin:0 auto;padding:16px;display:grid;gap:16px}
.zt h1{margin:0;font-size:22px}.zt h2{margin:0 0 8px;font-size:16px;color:#ffd36a}.zt h3{margin:10px 0 6px;font-size:13px;color:#dcbf98;font-weight:600}
.zt .cols{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px}
@media (max-width:900px){.zt .cols{grid-template-columns:minmax(0,1fr)}}
.zt section{background:#2a1a12;border:2px solid #1a0e08;box-shadow:inset 0 0 0 2px #5a3a24;border-radius:6px;padding:12px}
.zt section.fx{box-shadow:inset 0 0 0 2px #6cc8f5}
.zt .tabs{display:flex;gap:6px;flex-wrap:wrap}
.zt button{font:600 13px system-ui,sans-serif;padding:6px 10px;min-height:34px;border-radius:4px;border:2px solid #1a0e08;background:#5a3a24;color:#fbecd0;cursor:pointer}
.zt button[aria-pressed=true]{background:#ffd36a;color:#2a1a12}
.zt label.row{display:grid;grid-template-columns:130px 1fr 44px;align-items:center;gap:8px;margin:4px 0}
.zt input[type=range]{width:100%}
.zt .swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.zt .swatches label{display:flex;align-items:center;gap:8px;background:#1e120b;padding:4px 6px;border-radius:4px}
.zt input[type=color]{width:34px;height:26px;border:0;padding:0;background:none}
.zt .editor{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start}
@media (max-width:560px){.zt .editor{grid-template-columns:minmax(0,1fr)}}
.zt .grid{width:min(384px,86vw);aspect-ratio:1;image-rendering:pixelated;touch-action:none;cursor:crosshair;border:2px solid #1a0e08;background:
  repeating-conic-gradient(#3a2a20 0 25%,#2a1c14 0 50%) 0 0/16px 16px}
.zt .tools{display:grid;gap:6px}
.zt .faces{display:flex;gap:8px;flex-wrap:wrap}
.zt .faces canvas{width:72px;height:72px;image-rendering:pixelated}
.zt .big{display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap}
.zt textarea{width:100%;min-height:90px;font:12px ui-monospace,monospace;background:#1e120b;color:#fbecd0;border:2px solid #1a0e08;border-radius:4px;box-sizing:border-box}
.zt .note{color:#dcbf98;font-size:13px}
.zt .ok{color:#9ef09a}
`,g=({ui:g})=>{if(document.body.style.cssText=`margin:0;background:#1b120c`,!document.getElementById(`zt-style`)){let e=document.createElement(`style`);e.id=`zt-style`,e.textContent=h,document.head.append(e)}let _=m(o),v=m(i);try{let e=localStorage.getItem(l);if(e){let t=JSON.parse(e);t.d?.v===1&&(_={...m(o),...t.d})}let t=localStorage.getItem(u);t&&(v={...v,...JSON.parse(t)})}catch{}let y=`parti`,b=`*`,x=`fiziksel`,S=`kalem`,C=`#ffd36a`;g.innerHTML=`<main class="zt">
    <div><h1>Zar tasarım lab'ı</h1><p class="note">Zarı sen tasarla, ben piksel efektlerini ekleyeyim. Solda senin tasarımın, sağda canlı önizleme ve benim efektlerim (mavi çerçeve). Bitince alttaki <b>Kopyala</b> ile tasarımı bana gönder; oyuna ben işlerim. Değişikliklerin bu tarayıcıda kalır.</p></div>
    <div class="cols">
      <div style="display:grid;gap:16px">
        <section><h2>Senin tasarımın</h2>
          <div class="tabs" id="kinds"></div>
          <h3>Biçim</h3>
          <label class="row">Köşe yuvarlaklığı <input type="range" id="radius" min="0" max="9" step="1"><b id="radiusV"></b></label>
          <label class="row">Nokta boyu <input type="range" id="pipSize" min="1" max="6" step="1"><b id="pipSizeV"></b></label>
          <label class="row">Nokta aralığı <input type="range" id="pipSpread" min="4" max="8" step="1"><b id="pipSpreadV"></b></label>
          <label class="row">Noktaları kaydır ↔ <input type="range" id="pipDx" min="-3" max="3" step="1"><b id="pipDxV"></b></label>
          <label class="row">Noktaları kaydır ↕ <input type="range" id="pipDy" min="-3" max="3" step="1"><b id="pipDyV"></b></label>
          <label class="row"><span>Yüz anahattı</span><input type="checkbox" id="edge"><span></span></label>
          <div class="tabs" id="shapes" style="margin:6px 0"></div>
          <h3>Renkler (<span id="kindAd"></span>)</h3>
          <div class="swatches" id="colors"></div>
          <h3>Nokta renkleri (yeteneğin elementine göre)</h3>
          <div class="swatches" id="pips"></div>
        </section>
        <section><h2>Piksel piksel boya</h2>
          <p class="note" style="margin:0 0 8px">Izgaraya tıkla ya da sürükle. Önce "Bütün yüzler"de gövdeyi boya, sonra istersen tek bir sayıya özel dokun.</p>
          <div class="tabs" id="faceSel" style="margin-bottom:8px"></div>
          <div class="editor"><canvas id="grid" class="grid" width="384" height="384"></canvas>
            <div class="tools">
              <div class="tabs" id="tools"></div>
              <label style="display:flex;align-items:center;gap:8px">Kalem rengi <input type="color" id="pen"></label>
              <div class="tabs" id="pipSel"></div>
              <button id="clearFace">Bu yüzün boyamasını sil</button>
              <button id="clearAll">Bütün boyamayı sil</button>
            </div></div>
        </section>
        <section><h2>Noktaları elle yerleştir</h2>
          <p class="note" style="margin:0 0 8px">Bir yüz seç. Noktayı sürükleyip taşı, boş yere dokunup yeni nokta ekle; "Sil"de dokunduğun nokta kalkar. Elle düzenlenen yüz kendi yerleşimini kullanır (yanında ✎), ötekiler otomatik kalır. Nokta boyu ve biçimi üstteki ayarlardan gelir.</p>
          <div class="tabs" id="layFace" style="margin-bottom:8px"></div>
          <div class="editor"><canvas id="layGrid" class="grid" width="384" height="384"></canvas>
            <div class="tools">
              <div class="tabs" id="layMode"></div>
              <button id="layAuto">Bu yüzü otomatiğe döndür</button>
              <button id="layAllAuto">Bütün yüzleri otomatiğe döndür</button>
              <span class="note" id="layInfo"></span>
            </div></div>
        </section>
      </div>
      <div style="display:grid;gap:16px;align-content:start">
        <section><h2>Önizleme</h2>
          <div class="big" id="big"></div>
          <div class="tabs" style="margin:8px 0"><button id="roll">At</button><button id="spin" aria-pressed="true">Döndür</button></div>
          <h3>Altı yüz (düz, 3 kat)</h3><div class="faces" id="faces"></div>
        </section>
        <section class="fx"><h2>Benim piksel efektlerim</h2>
          <p class="note" style="margin:0 0 6px">Senin tasarımının üstüne eklenen efektler. Kapatıp farkı görebilirsin.</p>
          <label class="row"><span>Kenar parlaması</span><input type="checkbox" id="bevel"><span></span></label>
          <label class="row"><span>Nokta gölgesi</span><input type="checkbox" id="pipShadow"><span></span></label>
          <label class="row">3B anahat <input type="range" id="outline" min="0" max="1.5" step="0.25"><b id="outlineV"></b></label>
          <label class="row">Yan yüz gölgesi <input type="range" id="shade" min="0.2" max="1" step="0.05"><b id="shadeV"></b></label>
          <label class="row">Üst yüz ışığı <input type="range" id="topLight" min="0" max="0.3" step="0.02"><b id="topLightV"></b></label>
        </section>
        <section><h2>Teslim</h2>
          <p class="note" style="margin:0 0 6px">Bu metni kopyalayıp bana gönder. Başka bir tasarımı yüklemek için metni yapıştırıp "Yükle"ye bas.</p>
          <textarea id="json" spellcheck="false"></textarea>
          <div class="tabs" style="margin-top:6px"><button id="copy">Kopyala</button><button id="load">Yükle</button><button id="reset">Varsayılana dön</button><span id="msg" class="note"></span></div>
        </section>
      </div>
    </div></main>`;let w=e=>g.querySelector(`#${e}`),T=()=>{n(_),e(v);try{localStorage.setItem(l,JSON.stringify({d:_})),localStorage.setItem(u,JSON.stringify(v))}catch{}w(`json`).value=JSON.stringify({zarTasarimi:_},null,0),se()},E=(e,t,n,r)=>{let i=w(e);i.innerHTML=``;for(let a of t){let o=document.createElement(`button`);o.textContent=a.ad,o.setAttribute(`aria-pressed`,String(n()===a.id)),o.onclick=()=>{r(a.id),E(e,t,n,r),T()},i.append(o)}},D=(e,t,n,r=e=>String(e))=>{let i=w(e);i.value=String(t()),w(`${e}V`).textContent=r(t()),i.oninput=()=>{n(Number(i.value)),w(`${e}V`).textContent=r(Number(i.value)),T()}},O=()=>{w(`kindAd`).textContent=d[y];let e=_.colors[y],t=(e,t,n,r)=>{let i=document.createElement(`label`);i.innerHTML=`<input type="color"> <span>${t}</span>`;let a=i.querySelector(`input`);a.value=n(),a.oninput=()=>{r(a.value),T()},e.append(i)},n=w(`colors`);n.innerHTML=``,t(n,`Gövde`,()=>e.body,t=>{e.body=t}),t(n,`Anahat`,()=>e.outline,t=>{e.outline=t}),t(n,`Kenar parlaması`,()=>e.hi,t=>{e.hi=t}),t(n,`Kenar gölgesi`,()=>e.lo,t=>{e.lo=t});let r=w(`pips`);r.innerHTML=``;for(let n of Object.keys(f))t(r,f[n],()=>e.pip[n],t=>{e.pip[n]=t})},k=()=>{E(`kinds`,a.map(e=>({id:e,ad:d[e]})),()=>y,e=>{y=e,O()}),E(`shapes`,re,()=>_.pip.shape,e=>{_.pip.shape=e}),E(`faceSel`,[{id:`*`,ad:`Bütün yüzler`},...p.map(e=>({id:e,ad:String(e)}))],()=>b,e=>{b=e}),E(`tools`,[{id:`kalem`,ad:`Kalem`},{id:`silgi`,ad:`Silgi`},{id:`saydam`,ad:`Saydam yap`}],()=>S,e=>{S=e}),E(`pipSel`,Object.keys(f).map(e=>({id:e,ad:f[e]})),()=>x,e=>{x=e}),D(`radius`,()=>_.radius,e=>{_.radius=e}),D(`pipSize`,()=>_.pip.size,e=>{_.pip.size=e}),D(`pipSpread`,()=>_.pip.spread,e=>{_.pip.spread=e}),D(`pipDx`,()=>_.pip.dx??0,e=>{_.pip.dx=e},e=>e>0?`+${e}`:String(e)),D(`pipDy`,()=>_.pip.dy??0,e=>{_.pip.dy=e},e=>e>0?`+${e}`:String(e)),D(`outline`,()=>v.outline,e=>{v.outline=e},e=>e?`${e}`:`yok`),D(`shade`,()=>v.shade,e=>{v.shade=e}),D(`topLight`,()=>v.topLight,e=>{v.topLight=e});let e=w(`edge`);e.checked=!!_.edge,e.onchange=()=>{_.edge=e.checked,T()};for(let e of[`bevel`,`pipShadow`]){let t=w(e);t.checked=v[e],t.onchange=()=>{v[e]=t.checked,T()}}let t=w(`pen`);t.value=C,t.oninput=()=>{C=t.value,S=`kalem`,A()},O(),B()},A=()=>E(`tools`,[{id:`kalem`,ad:`Kalem`},{id:`silgi`,ad:`Silgi`},{id:`saydam`,ad:`Saydam yap`}],()=>S,e=>{S=e}),j=w(`grid`),M=j.getContext(`2d`),ie=()=>b===`*`?5:b,N=e=>{let t=j.getBoundingClientRect(),n=Math.floor((e.clientX-t.left)/t.width*24),r=Math.floor((e.clientY-t.top)/t.height*24);if(n<0||r<0||n>=24||r>=24)return;let i=`${y}:${b}`,a=_.paint[i]??=Array(576).fill(``),o=S===`kalem`?C:S===`saydam`?`-`:``;a[r*24+n]!==o&&(a[r*24+n]=o,a.every(e=>!e)&&delete _.paint[i],T())},P=!1;j.addEventListener(`pointerdown`,e=>{P=!0,j.setPointerCapture(e.pointerId),N(e)}),j.addEventListener(`pointermove`,e=>{P&&N(e)}),j.addEventListener(`pointerup`,()=>{P=!1}),j.addEventListener(`pointercancel`,()=>{P=!1}),w(`clearFace`).onclick=()=>{delete _.paint[`${y}:${b}`],T()},w(`clearAll`).onclick=()=>{_.paint={},T()};let F=6,I=`tasi`,L=w(`layGrid`),R=L.getContext(`2d`),z=()=>Math.max(1,Math.min(6,_.pip.size)),B=()=>{E(`layFace`,p.map(e=>({id:e,ad:`${e}${_.layout?.[e]?` ✎`:``}`})),()=>F,e=>{F=e,B()}),E(`layMode`,[{id:`tasi`,ad:`Taşı / ekle`},{id:`sil`,ad:`Sil`}],()=>I,e=>{I=e})},V=e=>{let t=L.getBoundingClientRect();return[Math.floor((e.clientX-t.left)/t.width*24),Math.floor((e.clientY-t.top)/t.height*24)]},H=()=>(_.layout??={},_.layout[F]??=r(F,{..._,layout:{}},v)),ae=(e,t)=>{let n=z();return(_.layout?.[F]??r(F,_,v)).findIndex(([r,i])=>e>=r-1&&e<r+n+1&&t>=i-1&&t<i+n+1)},U=-1,W=[0,0];L.addEventListener(`pointerdown`,e=>{let[t,n]=V(e),r=ae(t,n);if(I===`sil`){r>=0&&(H().splice(r,1),B(),T());return}let i=H();if(r>=0)U=r,W=[t-i[r][0],n-i[r][1]];else{let e=z();i.push([t-Math.floor(e/2),n-Math.floor(e/2)]),U=i.length-1,W=[Math.floor(e/2),Math.floor(e/2)],B(),T()}L.setPointerCapture(e.pointerId)}),L.addEventListener(`pointermove`,e=>{if(U<0)return;let[t,n]=V(e),r=H(),i=z(),a=Math.max(0,Math.min(24-i,t-W[0])),o=Math.max(0,Math.min(24-i,n-W[1]));(r[U][0]!==a||r[U][1]!==o)&&(r[U]=[a,o],T())});let G=()=>{U=-1};L.addEventListener(`pointerup`,G),L.addEventListener(`pointercancel`,G),w(`layAuto`).onclick=()=>{_.layout&&(delete _.layout[F],Object.keys(_.layout).length||delete _.layout),B(),T()},w(`layAllAuto`).onclick=()=>{delete _.layout,B(),T()};let oe=()=>{let e=t({kind:y,value:F,filled:x!==`bos`,element:x===`bos`?null:x});R.imageSmoothingEnabled=!1,R.clearRect(0,0,384,384),R.drawImage(e,0,0,384,384),R.strokeStyle=`rgba(255,255,255,0.08)`;for(let e=1;e<24;e++)R.beginPath(),R.moveTo(e*16+.5,0),R.lineTo(e*16+.5,384),R.moveTo(0,e*16+.5),R.lineTo(384,e*16+.5),R.stroke();let n=+!!_.edge,i=(n+(v.bevel?23-n:24-n))/2*16,a=(n+(v.bevel?22-n:24-n))/2*16;R.strokeStyle=`rgba(108,200,245,0.55)`,R.beginPath(),R.moveTo(i+.5,0),R.lineTo(i+.5,384),R.moveTo(0,a+.5),R.lineTo(384,a+.5),R.stroke();let o=_.layout?.[F]??r(F,_,v);w(`layInfo`).textContent=`${F}: ${_.layout?.[F]?`elle`:`otomatik`} · ${o.map(([e,t])=>`(${e},${t})`).join(` `)}`};B();let K=e=>({kind:y,value:e,filled:x!==`bos`,element:x===`bos`?null:x}),q=new c(5,e=>K(e));q.setSize(200);let J=a.map(e=>{let t=new c(6,t=>({kind:e,value:t,filled:!0,element:e===`parti`?`ates`:`fiziksel`}));return t.setSize(96),t});w(`big`).append(q.cv,...J.map(e=>e.cv));let Y=!0,X=0,Z=5;w(`spin`).onclick=()=>{Y=!Y,w(`spin`).setAttribute(`aria-pressed`,String(Y))},w(`roll`).onclick=()=>{Z=1+Math.floor(Math.random()*6),Y=!1,w(`spin`).setAttribute(`aria-pressed`,`false`),q.show(Z,`roll`)};function se(){let e=t({kind:y,value:ie(),filled:x!==`bos`,element:x===`bos`?null:x});M.imageSmoothingEnabled=!1,M.clearRect(0,0,384,384),M.drawImage(e,0,0,384,384),M.strokeStyle=`rgba(255,255,255,0.08)`;for(let e=1;e<24;e++)M.beginPath(),M.moveTo(e*16+.5,0),M.lineTo(e*16+.5,384),M.moveTo(0,e*16+.5),M.lineTo(384,e*16+.5),M.stroke();let n=w(`faces`);n.innerHTML=``;for(let e of p){let r=t(K(e));r.title=String(e),n.append(r)}q.setFaces(e=>K(e)),oe()}let Q=performance.now(),$=e=>{let t=Math.min(.05,(e-Q)/1e3);Q=e,Y&&!q.busy&&(X+=t*.6,q.setPose(ee(ne(te([0,1,0],X),s(Z))))),q.frame(t);for(let e of J)e.frame(t);requestAnimationFrame($)};requestAnimationFrame($),w(`copy`).onclick=async()=>{let e=w(`json`);try{await navigator.clipboard.writeText(e.value),w(`msg`).textContent=`Kopyalandı.`}catch{e.select(),document.execCommand?.(`copy`),w(`msg`).textContent=`Metni seçtim, kopyala (Ctrl+C).`}},w(`load`).onclick=()=>{try{let e=JSON.parse(w(`json`).value);if(e.zarTasarimi?.v!==1)throw Error(`tanınmadı`);_={...m(o),...e.zarTasarimi},k(),T(),w(`msg`).textContent=`Yüklendi.`}catch{w(`msg`).textContent=`Bu metin bir zar tasarımı değil.`}},w(`reset`).onclick=()=>{_=m(o),v=m(i),k(),T(),w(`msg`).textContent=`Varsayılana döndü.`},k(),T()};export{g as mount};