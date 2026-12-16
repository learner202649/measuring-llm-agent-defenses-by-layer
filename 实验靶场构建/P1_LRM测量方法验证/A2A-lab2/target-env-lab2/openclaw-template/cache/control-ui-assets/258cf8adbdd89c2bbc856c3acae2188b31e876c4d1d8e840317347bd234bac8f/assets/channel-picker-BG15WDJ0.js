import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{G as t,K as n,Y as r}from"./lit-runtime-CHxyeUhy.js";import{a as i,c as a,i as o,s}from"./presentation-DL3b9u0T.js";import{n as c,t as l}from"./select-picker-CqA3Ew83.js";function u(){return(u=e((()=>{})))()}function d(e,t,n){let o=n===`picker`?`tile`:n,c=i(e),[l,u]=c?[``,``]:s(e),d=`${n===`picker`?`--channels-art-size:24px;`:``}${c?``:`--channels-art-a:${l};--channels-art-b:${u}`}`;return r`<span
    class=${`channels-${o}${c?``:` channels-${o}--fallback`}`}
    style=${d}
    aria-hidden="true"
  >
    ${c?r`<img src=${c} alt="" loading="lazy" decoding="async" />`:r`<span>${a(t)}</span>`}
  </span>`}function f(){return(f=e((()=>{t(),o()})))()}function p(e){return c({...e,className:`channel-picker`,renderLeading:e=>e.kind===`neutral`?n:d(e.value,e.label,`picker`)})}function m(){return(m=e((()=>{t(),f(),l()})))()}export{u as a,d as i,p as n,f as r,m as t};
//# sourceMappingURL=channel-picker-BG15WDJ0.js.map