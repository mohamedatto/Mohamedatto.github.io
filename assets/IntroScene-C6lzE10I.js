import{i as e,r as t,t as n}from"./vendor-B0CmyMDC.js";import{C as r,D as i,E as a,M as o,N as s,O as c,R as l,S as u,T as d,_ as f,k as p,r as m}from"./index-Db1huEsE.js";var h=e(),g=t();function _(){let e=navigator;return!(e.connection?.saveData||typeof e.deviceMemory==`number`&&e.deviceMemory<4)}function v(e,t,n,r){let i=e.getContext(`2d`);if(!i)return null;let a=Math.min(2,window.devicePixelRatio||1),o=0,s=0,c=()=>{o=e.clientWidth,s=e.clientHeight,e.width=Math.round(o*a),e.height=Math.round(s*a),i.setTransform(a,0,0,a,0,0)};c();let l=o<700?24:56,u=(e,t)=>e+Math.random()*(t-e),d=Array.from({length:l},()=>({x:u(0,o),y:u(0,s),r:u(.6,1.9),vx:u(-.08,.08),vy:u(-.28,-.08),phase:u(0,Math.PI*2)})),f=[],p=0,m=performance.now(),h=!0,g=typeof IntersectionObserver==`function`?new IntersectionObserver(([e])=>h=e.isIntersecting):null;g?.observe(e);let _=e=>{p=requestAnimationFrame(_);let a=Math.min(48,e-m)/16.7;if(m=e,!h||document.hidden)return;let c=t(),l=r(),g=Math.min(1,Math.max(0,(c-5.5)/2))*(c>13.5?Math.max(0,1-(c-13.5)/1.2):1),v=c>12?Math.max(0,1-(c-12)/2.5):1;i.clearRect(0,0,o,s);for(let t of d){l||(t.x+=t.vx*a+Math.sin(e/2400+t.phase)*.06*a,t.y+=t.vy*a*(c>2.5&&c<5.5?.6:1),t.y<-6&&(t.y=s+6,t.x=u(0,o)));let n=.55+.45*Math.sin(e/900+t.phase),r=(c===0?.35:.5)*n*v;i.fillStyle=g>0?`rgba(255, ${Math.round(226-26*g)}, ${Math.round(190-90*g)}, ${r})`:`rgba(190, 214, 255, ${r*.7})`,i.beginPath(),i.arc(t.x,t.y,t.r*(1+g*.4),0,Math.PI*2),i.fill()}let y=c>8.6&&c<12.2&&!l?n():null;y&&f.length<12&&Math.random()<.35*a&&f.push({x:y.right-y.width*.08,y:y.bottom-y.height*.16,r:u(.6,1.6),vx:u(.2,.9),vy:u(-.9,-.3),phase:0,spray:!0,life:1});for(let e=f.length-1;e>=0;e--){let t=f[e];l||(t.x+=t.vx*a,t.y+=t.vy*a,t.vy+=.035*a,t.life-=.02*a),t.life<=0?f.splice(e,1):(i.fillStyle=`rgba(236, 244, 255, ${.55*t.life})`,i.beginPath(),i.arc(t.x,t.y,t.r,0,Math.PI*2),i.fill())}};return p=requestAnimationFrame(_),window.addEventListener(`resize`,c),{stop:()=>{cancelAnimationFrame(p),g?.disconnect(),window.removeEventListener(`resize`,c)}}}var y=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
  <defs>
    <linearGradient id="ma-sky-hori-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#030817"/>
      <stop offset=".28" stop-color="#0a1a3a"/>
      <stop offset=".46" stop-color="#1b3a6b"/>
      <stop offset=".55" stop-color="#5b638c"/>
      <stop offset=".595" stop-color="#d9976a"/>
      <stop offset=".623" stop-color="#ffd99a"/>
    </linearGradient>
    <radialGradient id="ma-sky-hori-glow" cx="1080" cy="560" r="620" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff0c4" stop-opacity=".85"/>
      <stop offset=".18" stop-color="#ffc46e" stop-opacity=".42"/>
      <stop offset=".5" stop-color="#ff8f4f" stop-opacity=".12"/>
      <stop offset="1" stop-color="#ff8f4f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#ma-sky-hori-sky)"/>
  <rect width="1600" height="900" fill="url(#ma-sky-hori-glow)"/>
  <g id="ma-sky-hori-stars" fill="#dfe8ff">
    <circle cx="112" cy="64" r="1.4" opacity=".7"/><circle cx="268" cy="142" r="1" opacity=".5"/>
    <circle cx="402" cy="48" r="1.2" opacity=".6"/><circle cx="530" cy="168" r=".9" opacity=".4"/>
    <circle cx="688" cy="92" r="1.5" opacity=".75"/><circle cx="842" cy="36" r="1" opacity=".5"/>
    <circle cx="980" cy="120" r="1.2" opacity=".55"/><circle cx="1150" cy="58" r="1.6" opacity=".8"/>
    <circle cx="1296" cy="150" r="1" opacity=".45"/><circle cx="1424" cy="84" r="1.3" opacity=".65"/>
    <circle cx="1530" cy="196" r=".9" opacity=".4"/><circle cx="60" cy="230" r="1" opacity=".35"/>
    <circle cx="760" cy="210" r=".8" opacity=".3"/><circle cx="1360" cy="24" r="1" opacity=".5"/>
    <circle cx="210" cy="20" r=".8" opacity=".45"/><circle cx="1010" cy="250" r=".8" opacity=".25"/>
  </g>
</svg>
`,b=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
  <defs>
    <radialGradient id="ma-sun-rays-ray" cx="1080" cy="560" r="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff4d6" stop-opacity=".2"/>
      <stop offset=".35" stop-color="#ffd38a" stop-opacity=".08"/>
      <stop offset="1" stop-color="#ffd38a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ma-sun-rays-disc" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fffaf0"/>
      <stop offset=".7" stop-color="#fff0c8"/>
      <stop offset="1" stop-color="#ffd690"/>
    </radialGradient>
    <radialGradient id="ma-sun-rays-halo" cx="1080" cy="560" r="150" gradientUnits="userSpaceOnUse">
      <stop offset=".25" stop-color="#fff6dc" stop-opacity=".9"/>
      <stop offset="1" stop-color="#ffc977" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="ma-sun-rays-rays" fill="url(#ma-sun-rays-ray)">
    <path d="M1080 560 L-40 40 L120 -40 Z"/>
    <path d="M1080 560 L420 -60 L560 -60 Z"/>
    <path d="M1080 560 L820 -60 L900 -60 Z"/>
    <path d="M1080 560 L1160 -60 L1290 -60 Z"/>
    <path d="M1080 560 L1560 -60 L1660 -20 Z"/>
    <path d="M1080 560 L1660 260 L1660 360 Z"/>
    <path d="M1080 560 L-60 330 L-60 400 Z"/>
  </g>
  <circle id="ma-sun-rays-halo" cx="1080" cy="560" r="150" fill="url(#ma-sun-rays-halo)"/>
  <circle id="ma-sun-rays-sun" cx="1080" cy="560" r="44" fill="url(#ma-sun-rays-disc)"/>
</svg>
`,x=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
  <defs>
    <linearGradient id="ma-sea-far-sea" x1="0" y1="560" x2="0" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#8a7a9a"/>
      <stop offset=".05" stop-color="#3a4f80"/>
      <stop offset=".4" stop-color="#16325f"/>
      <stop offset="1" stop-color="#07142e"/>
    </linearGradient>
    <linearGradient id="ma-sea-far-path" x1="0" y1="560" x2="0" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff2cc" stop-opacity=".95"/>
      <stop offset=".5" stop-color="#ffc874" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ffb35e" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect y="560" width="1600" height="340" fill="url(#ma-sea-far-sea)"/>
  <rect y="559" width="1600" height="2" fill="#ffe3a8" opacity=".55"/>
  <g id="ma-sea-far-sun-path" fill="url(#ma-sea-far-path)">
    <rect x="1040" y="566" width="80" height="3" rx="1.5"/><rect x="1016" y="576" width="128" height="3" rx="1.5"/>
    <rect x="1050" y="587" width="66" height="3" rx="1.5"/><rect x="1000" y="600" width="98" height="3" rx="1.5"/>
    <rect x="1108" y="604" width="70" height="3" rx="1.5"/><rect x="1030" y="618" width="120" height="4" rx="2"/>
    <rect x="980" y="636" width="86" height="4" rx="2"/><rect x="1090" y="642" width="110" height="4" rx="2"/>
    <rect x="1010" y="662" width="140" height="4" rx="2"/><rect x="950" y="688" width="104" height="5" rx="2.5"/>
    <rect x="1080" y="694" width="150" height="5" rx="2.5"/><rect x="990" y="724" width="170" height="5" rx="2.5"/>
    <rect x="920" y="760" width="120" height="6" rx="3"/><rect x="1070" y="768" width="190" height="6" rx="3"/>
    <rect x="960" y="806" width="210" height="6" rx="3"/><rect x="900" y="850" width="160" height="7" rx="3.5"/>
    <rect x="1100" y="858" width="200" height="7" rx="3.5"/>
  </g>
  <g id="ma-sea-far-far-swells" fill="none" stroke="#9fb6dc" stroke-linecap="round" opacity=".22" stroke-width="2">
    <path d="M60 600 q40 -6 80 0"/><path d="M300 588 q30 -4 60 0"/><path d="M520 612 q50 -7 100 0"/>
    <path d="M760 594 q36 -5 72 0"/><path d="M1330 602 q44 -6 88 0"/><path d="M1480 620 q36 -5 72 0"/>
    <path d="M180 650 q60 -8 120 0"/><path d="M640 676 q70 -9 140 0"/><path d="M1380 668 q60 -8 120 0"/>
  </g>
</svg>
`,S=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 280">
  <defs>
    <linearGradient id="ma-ship-wayf-sail" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0d1a3a"/><stop offset=".8" stop-color="#1c2b55"/><stop offset="1" stop-color="#3a3f6a"/>
    </linearGradient>
    <radialGradient id="ma-ship-wayf-lamp" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff3cf"/><stop offset=".35" stop-color="#ffc86b" stop-opacity=".8"/><stop offset="1" stop-color="#ff9b4a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="ma-ship-wayf-wake" fill="none" stroke="#cfe0ff" stroke-linecap="round" opacity=".35">
    <path d="M30 236 q-40 4 -70 -2" stroke-width="2"/><path d="M60 242 q-50 8 -90 4" stroke-width="1.5"/>
  </g>
  <path id="ma-ship-wayf-mainsail" fill="url(#ma-ship-wayf-sail)" d="M158 34 C222 78 246 146 228 200 L160 200 Z"/>
  <path id="ma-ship-wayf-mainsail-rim" fill="none" stroke="#ffcf86" stroke-width="2.2" stroke-linecap="round" d="M158 34 C222 78 246 146 228 200"/>
  <path id="ma-ship-wayf-jib" fill="url(#ma-ship-wayf-sail)" d="M150 58 C118 104 88 152 70 200 L150 200 Z"/>
  <path id="ma-ship-wayf-jib-rim" fill="none" stroke="#ffcf86" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" d="M150 58 C118 104 88 152 70 200"/>
  <rect id="ma-ship-wayf-mast" x="152.5" y="24" width="5" height="186" rx="2" fill="#070f24"/>
  <path id="ma-ship-wayf-pennant" fill="#f2b84b" d="M157 24 C174 26 188 30 200 28 C188 34 174 34 157 36 Z"/>
  <path id="ma-ship-wayf-boom" fill="#070f24" d="M150 199 H234 V204 H150 Z"/>
  <path id="ma-ship-wayf-hull" fill="#060d20" d="M14 206 H300 C292 222 276 236 250 242 C190 252 110 252 58 244 C38 240 24 226 14 206 Z"/>
  <path id="ma-ship-wayf-hull-rim" fill="none" stroke="#ffcf86" stroke-width="2" stroke-linecap="round" d="M300 206 C292 222 276 236 250 242"/>
  <path id="ma-ship-wayf-deckline" fill="none" stroke="#4f9cd0" stroke-opacity=".5" stroke-width="1.5" d="M30 216 H286"/>
  <g id="ma-ship-wayf-lantern">
    <circle cx="30" cy="192" r="22" fill="url(#ma-ship-wayf-lamp)"/>
    <rect x="27" y="186" width="6" height="10" rx="1.5" fill="#ffe2a0"/>
    <rect x="29" y="178" width="2" height="8" fill="#070f24"/>
  </g>
</svg>
`,C=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMax slice">
  <defs>
    <linearGradient id="ma-headla-cliff" x1="0" y1="420" x2="0" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0c1836"/><stop offset="1" stop-color="#030816"/>
    </linearGradient>
  </defs>
  <path id="ma-headla-cliff" fill="url(#ma-headla-cliff)" d="M0 470 C40 462 90 452 140 450 C190 448 230 456 268 470 C300 482 318 506 330 540 C344 580 352 640 380 700 C404 750 446 800 520 900 H0 Z"/>
  <path id="ma-headla-cliff-rim" fill="none" stroke="#ffcf86" stroke-width="2.5" stroke-linecap="round" stroke-opacity=".9" d="M140 450 C190 448 230 456 268 470 C300 482 318 506 330 540 C344 580 352 640 380 700"/>
  <path id="ma-headla-grass" fill="#0c2a36" d="M20 466 C60 456 110 448 150 448 C200 448 236 456 262 468 C220 462 180 460 140 462 C100 464 60 468 20 472 Z"/>
  <g id="ma-headla-cliff-ledges" fill="none" stroke="#1d3361" stroke-width="2" stroke-linecap="round" opacity=".8">
    <path d="M60 560 q80 -10 150 8"/><path d="M30 660 q120 -14 240 10"/><path d="M90 770 q140 -12 260 14"/>
  </g>
  <g id="ma-headla-banner-anchor"><circle cx="196" cy="452" r="3" fill="#ffcf86"/></g>
</svg>
`,w=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 440">
  <defs>
    <linearGradient id="ma-banner-dawn-cloth" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0e2150"/><stop offset=".6" stop-color="#132b63"/><stop offset="1" stop-color="#0a1838"/>
    </linearGradient>
    <linearGradient id="ma-banner-dawn-light" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe3a6" stop-opacity=".75"/><stop offset=".45" stop-color="#ffb969" stop-opacity=".18"/><stop offset="1" stop-color="#ffb969" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ma-banner-dawn-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe3a0"/><stop offset="1" stop-color="#e0a23e"/>
    </linearGradient>
    <clipPath id="ma-banner-dawn-clothClip"><path d="M40 40 C100 30 160 52 230 40 C226 150 236 260 230 360 L182 330 L134 372 L86 332 L40 366 C46 260 34 150 40 40 Z"/></clipPath>
  </defs>
  <rect id="ma-banner-dawn-pole" x="31" y="14" width="7" height="420" rx="3" fill="#081128"/>
  <circle id="ma-banner-dawn-finial" cx="34.5" cy="12" r="7" fill="url(#ma-banner-dawn-gold)"/>
  <path id="ma-banner-dawn-banner-cloth" fill="url(#ma-banner-dawn-cloth)" d="M40 40 C100 30 160 52 230 40 C226 150 236 260 230 360 L182 330 L134 372 L86 332 L40 366 C46 260 34 150 40 40 Z"/>
  <g clip-path="url(#ma-banner-dawn-clothClip)">
    <path id="ma-banner-dawn-banner-folds" fill="#050d24" opacity=".35" d="M96 36 C104 140 90 250 100 380 L120 380 C110 250 124 140 116 36 Z M170 40 C178 150 166 250 172 380 L186 380 C180 250 192 150 184 40 Z"/>
    <rect id="ma-banner-dawn-banner-light" x="0" y="0" width="260" height="440" fill="url(#ma-banner-dawn-light)"/>
  </g>
  <path id="ma-banner-dawn-banner-edge" fill="none" stroke="url(#ma-banner-dawn-gold)" stroke-width="2" stroke-linejoin="round" d="M40 40 C100 30 160 52 230 40 C226 150 236 260 230 360 L182 330 L134 372 L86 332 L40 366 C46 260 34 150 40 40 Z"/>
  <g id="ma-banner-dawn-banner-emblem" transform="translate(135 182)">
    <circle r="62" fill="none" stroke="url(#ma-banner-dawn-gold)" stroke-width="2" opacity=".85"/>
    <circle r="54" fill="none" stroke="#ffe3a0" stroke-width="1" stroke-dasharray="2 7" opacity=".6"/>
    <path fill="url(#ma-banner-dawn-gold)" d="M0 -78 L9 -9 L0 0 L-9 -9 Z"/>
    <path fill="#c88a2c" d="M0 -78 L0 0 L-9 -9 Z"/>
    <path fill="url(#ma-banner-dawn-gold)" d="M46 -46 L6 -6 L0 0 Z" opacity=".8"/>
    <path fill="url(#ma-banner-dawn-gold)" d="M-46 -46 L-6 -6 L0 0 Z" opacity=".8"/>
    <path fill="url(#ma-banner-dawn-gold)" d="M70 0 L8 -6 L0 0 Z"/>
    <path fill="url(#ma-banner-dawn-gold)" d="M-70 0 L-8 -6 L0 0 Z"/>
    <path fill="none" stroke="url(#ma-banner-dawn-gold)" stroke-width="3" stroke-linecap="round" d="M-70 0 H70"/>
    <path fill="none" stroke="#ffe3a0" stroke-width="1.6" stroke-linecap="round" opacity=".7" d="M-44 16 H44 M-28 28 H28 M-12 40 H12"/>
  </g>
</svg>
`,T=n(),E=(0,h.forwardRef)(function({state:e},t){let n=m;return(0,T.jsxs)(`div`,{className:`scene`,"data-state":e,"aria-hidden":`true`,children:[(0,T.jsxs)(`div`,{ref:t,className:`scene__camera`,children:[(0,T.jsx)(`div`,{className:`scene__layer scene__sky`,dangerouslySetInnerHTML:{__html:y}}),(0,T.jsx)(`div`,{className:`scene__layer scene__sun`,dangerouslySetInnerHTML:{__html:b}}),(0,T.jsx)(`img`,{className:`scene__layer scene__clouds-far`,src:n.cloudsFar,alt:``,decoding:`async`}),(0,T.jsx)(`div`,{className:`scene__layer scene__sea-far`,dangerouslySetInnerHTML:{__html:x}}),(0,T.jsx)(`div`,{className:`scene__ship`,dangerouslySetInnerHTML:{__html:S}}),(0,T.jsx)(`img`,{className:`scene__layer scene__sea-near`,src:n.seaNear,alt:``,decoding:`async`}),(0,T.jsx)(`div`,{className:`scene__layer scene__headland`,dangerouslySetInnerHTML:{__html:C}}),(0,T.jsx)(`div`,{className:`scene__banner-glow`}),(0,T.jsx)(`div`,{className:`scene__banner`,dangerouslySetInnerHTML:{__html:w}}),(0,T.jsx)(`img`,{className:`scene__layer scene__clouds-near`,src:n.cloudsNear,alt:``,decoding:`async`}),(0,T.jsx)(`div`,{className:`scene__night`})]}),(0,T.jsx)(`div`,{className:`scene__glow`})]})}),D=15e3,O={out:`cubic-bezier(.16, 1, .3, 1)`,inOut:`cubic-bezier(.65, 0, .35, 1)`,in:`cubic-bezier(.5, 0, .75, 0)`,swell:`cubic-bezier(.37, 0, .63, 1)`,linear:`linear`};function k(e){let t=[],n=e[0];n[0]>0&&t.push({...n[1],offset:0});for(let[n,r,i]of e)t.push({...r,offset:Math.min(1,n/D),easing:i??O.inOut});let r=e[e.length-1];return r[0]<15e3&&t.push({...r[1],offset:1}),t}var A=[{ms:0,x:820,y:470,z:1.12,ease:`out`},{ms:2500,x:800,y:465,z:1.05},{ms:3900,x:430,y:420,z:1.34,ease:`swell`},{ms:5500,x:460,y:430,z:1.36},{ms:7400,x:700,y:470,z:1.12,ease:`swell`},{ms:8500,x:720,y:470,z:1.12},{ms:10100,x:930,y:500,z:1.16,ease:`swell`},{ms:11500,x:980,y:500,z:1.18,ease:`in`},{ms:14e3,x:1080,y:525,z:1.95,ease:`out`},{ms:D,x:1080,y:525,z:2.05}],j=[{ms:0,x:960,y:480,z:1.06,ease:`out`},{ms:2500,x:950,y:470,z:1},{ms:3900,x:250,y:420,z:1,ease:`swell`},{ms:5500,x:260,y:420,z:1.04},{ms:7400,x:330,y:430,z:1.06,ease:`swell`},{ms:8500,x:330,y:430,z:1.06},{ms:10100,x:930,y:500,z:1,ease:`swell`},{ms:11500,x:980,y:500,z:1,ease:`in`},{ms:14e3,x:1080,y:530,z:1.7,ease:`out`},{ms:D,x:1080,y:530,z:1.8}],M={wide:A[0],tall:j[0]},N={wide:{ms:0,x:760,y:470,z:1.04},tall:{ms:0,x:900,y:480,z:1}};function P(e,t){let n=e.parentElement.getBoundingClientRect(),r=e.offsetWidth,i=e.offsetHeight,a=r/1600,o=t.z,s=n.width/2-o*t.x*a,c=n.height/2-o*t.y*a;return s=Math.min(0,Math.max(n.width-o*r,s)),c=Math.min(0,Math.max(n.height-o*i,c)),`translate3d(${s.toFixed(1)}px, ${c.toFixed(1)}px, 0) scale(${o})`}var F=e=>{let t=e.getBoundingClientRect();return t.height>t.width*1.05},I=(e,t)=>e.querySelector(t);function L(e){let t=[],n=(e,n,r={})=>{e&&t.push(e.animate(k(n),{duration:D,fill:`both`,...r}))};t.push(e.root.animate([{"--intro-clock":`0`},{"--intro-clock":`1`}],{duration:D,fill:`forwards`}));let r=F(e.root),i=r?j:A;n(e.camera,i.map(t=>[t.ms,{transform:P(e.camera,t)},O[t.ease??`inOut`]]));let a=e.root.clientWidth,o=e.root.clientHeight,s=r?Math.round(o*.06):Math.max(0,Math.round((o-a/2.39)/2));for(let t of e.bars)t.style.height=`${s}px`,n(t,[[0,{transform:`scaleY(0)`},O.inOut],[800,{transform:`scaleY(1)`}],[12e3,{transform:`scaleY(1)`},O.inOut],[12800,{transform:`scaleY(0)`}]]);n(e.gate,[[0,{opacity:1,transform:`none`},O.in],[600,{opacity:0,transform:`translateY(-16px)`}]]);let c=e.root;n(I(c,`.scene__night`),[[0,{opacity:1}],[5500,{opacity:1},O.out],[7600,{opacity:.32},O.inOut],[9200,{opacity:0}]]),n(I(c,`#ma-sun-rays-sun`),[[5500,{transform:`translateY(64px)`},O.out],[7600,{transform:`translateY(0)`}]]),n(I(c,`#ma-sun-rays-halo`),[[5500,{opacity:.25,transform:`translateY(40px)`},O.out],[7600,{opacity:1,transform:`translateY(0)`}]]),n(I(c,`#ma-sun-rays-rays`),[[5800,{opacity:0,transform:`rotate(-1.5deg)`},O.out],[7900,{opacity:1,transform:`rotate(0deg)`},O.linear],[D,{opacity:1,transform:`rotate(1.2deg)`}]]),n(I(c,`#ma-sky-hori-glow`),[[0,{opacity:.35}],[5500,{opacity:.35},O.out],[8e3,{opacity:1}]]),n(I(c,`#ma-sea-far-sun-path`),[[0,{opacity:0}],[6e3,{opacity:0},O.out],[8200,{opacity:1}],[9400,{opacity:.7},O.swell],[10600,{opacity:1},O.swell],[11800,{opacity:.75}]]);let l=I(c,`#ma-headla-cliff-rim`);if(l&&typeof l.getTotalLength==`function`){let e=Math.ceil(l.getTotalLength());l.style.strokeDasharray=`${e}`,n(l,[[6e3,{strokeDashoffset:`${e}`},O.out],[6900,{strokeDashoffset:`0`}]])}n(I(c,`#ma-banner-dawn-banner-light`),[[6400,{transform:`translateX(260px)`},O.out],[7300,{transform:`translateX(0)`}]]),n(I(c,`#ma-banner-dawn-banner-emblem`),[[0,{opacity:.35}],[6400,{opacity:.35},O.out],[8400,{opacity:1}]]),n(I(c,`.scene__banner svg`),[[6800,{transform:`skewY(0deg)`},O.swell],[7200,{transform:`skewY(-3deg)`},O.swell],[7600,{transform:`skewY(1.4deg)`},O.swell],[8e3,{transform:`skewY(-1.2deg)`},O.swell],[8400,{transform:`skewY(0deg)`}]]),n(I(c,`.scene__banner-glow`),[[6600,{opacity:0},O.out],[8400,{opacity:1},O.swell],[11500,{opacity:.7}]]),n(I(c,`#ma-ship-wayf-lantern`),[[0,{opacity:.25,transform:`scale(.6)`}],[8600,{opacity:.25,transform:`scale(.6)`},O.out],[9400,{opacity:1,transform:`scale(1)`}]]),n(I(c,`#ma-ship-wayf-mainsail-rim`),[[0,{opacity:.2}],[7600,{opacity:.2},O.out],[9200,{opacity:1}]]),n(I(c,`.scene__ship`),[[0,{transform:`translate(0, 0)`}],[8500,{transform:`translate(-8%, 0)`},`cubic-bezier(.4, 0, .6, 1)`],[14e3,{transform:`translate(52%, -2%)`}]]),n(I(c,`.scene__clouds-far`),[[0,{transform:`translateX(0)`},O.linear],[D,{transform:`translateX(-1.2%)`}]]),n(I(c,`.scene__clouds-near`),[[0,{transform:`translate(0, 0) scale(1.04)`},O.inOut],[D,{transform:`translate(-3%, -2%) scale(1.12)`}]]);let u=(e,t,r)=>n(e,[[t,{opacity:0,transform:`translateY(24px)`,filter:`blur(6px)`},O.out],[t+800,{opacity:1,transform:`translateY(0)`,filter:`blur(0)`}],[r,{opacity:1,transform:`translateY(0)`,filter:`blur(0)`},O.in],[r+400,{opacity:0,transform:`translateY(-12px)`,filter:`blur(4px)`}]]);u(I(c,`[data-beat="1"]`),2700,5100),u(I(c,`[data-beat="2"]`),6400,8300),c.querySelectorAll(`[data-phrase]`).forEach((e,t)=>u(e,9e3+t*600,11300)),n(I(c,`.scene__glow`),[[0,{opacity:0}],[11500,{opacity:0},O.inOut],[13200,{opacity:.85}]]);let d=[[12300,{opacity:0,transform:`none`,letterSpacing:`.18em`,filter:`blur(8px)`,color:`#eef4ff`},O.out],[13300,{opacity:1,transform:`none`,letterSpacing:`-.02em`,filter:`blur(0)`,color:`#eef4ff`}],[14100,{opacity:1,transform:`none`,letterSpacing:`-.02em`,filter:`blur(0)`,color:`#eef4ff`},O.inOut]],f=e.name.getBoundingClientRect(),p=e.brand?.getBoundingClientRect();if(p&&p.width>0&&f.width>0){let e=p.height/f.height,t=p.left-f.left,n=p.top-f.top;d.push([D,{opacity:1,transform:`translate(${t}px, ${n}px) scale(${e})`,letterSpacing:`-.005em`,filter:`blur(0)`,color:`#eef4ff`}])}else d.push([D,{opacity:0,transform:`translateY(-24px)`,letterSpacing:`-.02em`,filter:`blur(0)`,color:`#eef4ff`}]);n(e.name,d);for(let e of t)e.pause();return t}var R=e=>e?Number(e.currentTime??0):0,z=null,B=()=>p(()=>import(`./soundscape-DQjcA9JO.js`).then(e=>z=e),[]),V=()=>typeof window<`u`&&!!(window.AudioContext||window.webkitAudioContext),H=o.greeting.split(` `);function U({still:e,onDone:t}){let[n,p]=(0,h.useState)(`gate`),[m,y]=(0,h.useState)(!1),[b,x]=(0,h.useState)(!1),S=(0,h.useRef)(null),C=(0,h.useRef)(null),w=(0,h.useRef)(null),D=(0,h.useRef)(null),O=(0,h.useRef)(null),k=(0,h.useRef)(null),A=(0,h.useRef)(null),j=(0,h.useRef)(null),I=(0,h.useRef)(null),U=(0,h.useRef)([]),W=(0,h.useRef)(null),G=(0,h.useRef)(null),K=(0,h.useRef)(!1),q=(0,h.useRef)(!1),J=(0,h.useId)(),Y=(0,h.useId)(),X=V();(0,h.useLayoutEffect)(()=>{let e=document.getElementById(`root`);return e?.setAttribute(`inert`,``),document.documentElement.classList.add(`scroll-locked`),()=>{e?.removeAttribute(`inert`),document.documentElement.classList.remove(`scroll-locked`)}},[]),(0,h.useLayoutEffect)(()=>{if(n!==`gate`)return;let t=()=>{let t=C.current,n=S.current;if(!t||!n)return;let r=e?N:M;t.style.transform=P(t,F(n)?r.tall:r.wide)};return t(),window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[n,e]),(0,h.useEffect)(()=>{j.current?.focus({preventScroll:!0})},[]),(0,h.useEffect)(()=>{if(e||!A.current||!_())return;let t=()=>U.current[0];return G.current=v(A.current,()=>R(t())/1e3,()=>S.current?.querySelector(`.scene__ship`)?.getBoundingClientRect()??null,()=>K.current),()=>G.current?.stop()},[e]);let Z=(0,h.useCallback)(n=>{if(q.current)return;q.current=!0,p(`leaving`),W.current?.close(n===`skipped`?.4:1.2);let r=S.current,i=e||n===`skipped`,a=()=>t(n);if(!r||typeof r.animate!=`function`||e)return a();let o=r.animate([{opacity:1},{opacity:0}],{duration:i?600:1e3,easing:`cubic-bezier(.65, 0, .35, 1)`,fill:`forwards`});n===`skipped`&&C.current?.animate([{translate:`0 0`},{translate:`0 -30%`}],{duration:600,easing:`cubic-bezier(.5, 0, .75, 0)`,fill:`forwards`}),o.onfinish=a,o.oncancel=a},[t,e]),Q=(0,h.useCallback)(e=>{!W.current&&z&&(W.current=z.createSoundscape(),W.current&&e!==null&&W.current.score(e))},[]),$=()=>{if(e)return Z(`done`);(b||c())&&(z?Q(null):B().then(()=>Q(R(U.current[0]))),x(!0)),p(`playing`)};(0,h.useLayoutEffect)(()=>{if(n!==`playing`||!S.current||!C.current||!D.current)return;if(typeof S.current.animate!=`function`)return Z(`done`);let e=L({root:S.current,camera:C.current,gate:w.current,bars:[O.current,k.current],name:D.current,brand:document.querySelector(`[data-brand-name]`)});return U.current=e,e.forEach(e=>e.play()),W.current?.score(0),e[0].onfinish=()=>Z(`done`),I.current?.focus({preventScroll:!0}),()=>e.forEach(e=>e.cancel())},[n,Z]);let ee=()=>{let e=!m;y(e),K.current=e,U.current.forEach(t=>e?t.pause():t.play()),e?W.current?.pause():W.current?.resume()},te=()=>{let e=!b;if(x(e),i(e),!e)return W.current?.setOn(!1);if(W.current)return W.current.setOn(!0);let t=n===`playing`?R(U.current[0]):null;z?Q(t):B().then(()=>Q(n===`playing`?R(U.current[0]):null))};(0,h.useEffect)(()=>{let e=S.current,t=e=>{e.key===`Escape`?(e.preventDefault(),Z(`skipped`)):[`PageDown`,`ArrowDown`,`End`].includes(e.key)&&!(e.target instanceof HTMLButtonElement&&e.key===` `)&&Z(`skipped`)},n=null,r=e=>Math.abs(e.deltaY)>4&&Z(`skipped`),i=e=>n=e.touches[0]?.clientY??null,a=e=>{let t=e.touches[0]?.clientY;n!==null&&t!==void 0&&Math.abs(t-n)>24&&Z(`skipped`)};return document.addEventListener(`keydown`,t),e?.addEventListener(`wheel`,r,{passive:!0}),e?.addEventListener(`touchstart`,i,{passive:!0}),e?.addEventListener(`touchmove`,a,{passive:!0}),()=>{document.removeEventListener(`keydown`,t),e?.removeEventListener(`wheel`,r),e?.removeEventListener(`touchstart`,i),e?.removeEventListener(`touchmove`,a)}},[Z]),(0,h.useEffect)(()=>()=>W.current?.close(.2),[]);let ne=X?(0,T.jsxs)(`button`,{type:`button`,className:`intro__ctrl`,"data-on":b?``:void 0,"aria-label":b?`Sound on: turn sound off`:`Sound off: turn sound on`,"aria-describedby":n===`gate`?Y:void 0,onClick:te,onPointerEnter:()=>void B(),onFocus:()=>void B(),children:[b?(0,T.jsx)(a,{}):(0,T.jsx)(d,{}),(0,T.jsx)(`span`,{"aria-hidden":`true`,children:b?`Sound on`:`Sound off`})]}):null;return(0,g.createPortal)((0,T.jsxs)(`div`,{ref:S,className:`intro`,"data-phase":n,"data-still":e?``:void 0,"data-paused":m?``:void 0,role:`dialog`,"aria-modal":`true`,"aria-labelledby":J,children:[(0,T.jsx)(E,{ref:C,state:e?`dawn`:`night`}),!e&&(0,T.jsx)(`canvas`,{ref:A,className:`intro__particles`,"aria-hidden":`true`}),(0,T.jsx)(`div`,{ref:O,className:`intro__bar intro__bar--top`,"aria-hidden":`true`}),(0,T.jsx)(`div`,{ref:k,className:`intro__bar intro__bar--bottom`,"aria-hidden":`true`}),(0,T.jsxs)(`div`,{ref:w,className:`intro__gate`,inert:n!==`gate`||void 0,children:[(0,T.jsxs)(`p`,{className:`intro__label t-label`,children:[`Prologue · Columbus, OH`,(0,T.jsx)(`span`,{className:`coords`,children:` · 39.96°N 83.00°W`})]}),(0,T.jsx)(`p`,{id:J,className:`intro__title t-title`,children:H.map((e,t)=>(0,T.jsxs)(`span`,{className:`intro__word`,style:{"--i":t},children:[e,t<H.length-1?` `:``]},t))}),(0,T.jsx)(`p`,{className:`intro__tagline`,children:o.tagline.map((e,t)=>(0,T.jsxs)(`span`,{style:{"--i":t},children:[e,` `]},e))}),(0,T.jsxs)(`div`,{className:`intro__choices`,children:[(0,T.jsx)(`button`,{ref:j,type:`button`,className:`btn btn--big intro__skip`,onClick:()=>Z(`skipped`),children:o.skip}),(0,T.jsxs)(`button`,{type:`button`,className:`btn btn--gold btn--big intro__enter`,onClick:$,children:[o.enter,(0,T.jsx)(f,{className:`icon arrow`})]})]}),e&&(0,T.jsx)(`p`,{className:`intro__note`,children:o.stillNote})]}),(0,T.jsxs)(`div`,{className:`intro__story`,"aria-hidden":n!==`playing`,children:[(0,T.jsx)(`p`,{className:`intro__beat t-h1`,"data-beat":`1`,children:o.beats[0]}),(0,T.jsx)(`p`,{className:`intro__beat intro__beat--right t-h1`,"data-beat":`2`,children:o.beats[1]}),(0,T.jsx)(`p`,{className:`intro__phrases`,children:o.tagline.map(e=>(0,T.jsxs)(`span`,{"data-phrase":!0,children:[e.replace(/\.$/,``),(0,T.jsx)(`span`,{className:`intro__dot`,children:`.`}),` `]},e))}),(0,T.jsx)(`p`,{ref:D,className:`intro__name`,children:s.name})]}),(0,T.jsxs)(`div`,{className:`intro__corner intro__corner--right`,children:[n!==`gate`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`button`,{ref:I,type:`button`,className:`intro__ctrl`,onClick:()=>Z(`skipped`),children:o.skip}),(0,T.jsxs)(`button`,{type:`button`,className:`intro__ctrl`,onClick:ee,"aria-label":m?`Play the intro`:`Pause the intro`,children:[m?(0,T.jsx)(r,{}):(0,T.jsx)(u,{}),(0,T.jsx)(`span`,{"aria-hidden":`true`,children:m?`Play`:`Pause`})]})]}),!e&&ne,n===`gate`&&!e&&(0,T.jsx)(`p`,{id:Y,className:`intro__sound-note`,children:X?o.soundNote:o.audioUnavailable})]}),n===`gate`&&(0,T.jsx)(`div`,{className:`intro__corner intro__corner--left`,children:(0,T.jsx)(l,{to:`/portfolio`,className:`intro__ctrl`,onClick:()=>Z(`skipped`),children:`Quick View`})})]}),document.body)}export{U as IntroScene};