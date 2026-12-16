import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{J as t}from"./control-ui-core-BnCPqFJ7.js";import{K as n,X as r}from"./lit-runtime-dH9gvwEm.js";import{Yn as i,nr as a}from"./control-ui-core-CeSicYN4.js";import{Yt as o,en as s}from"./control-ui-core-BYMQQWQR.js";function c(e,n,i){if(e?.plugins?.errors.some(e=>e.pluginId===n&&e.code===`custom-plugin-ui-disabled`))return r`<div class="card-title">${s(`pluginUi.customPluginsDisabled`)}</div>
    <p class="card-sub">${s(`pluginUi.customPluginsEnableHint`)}</p>
    <a
      class="btn btn--sm"
      href=${a(`labs`,e.basePath)}
      @click=${n=>{t(n)&&(n.preventDefault(),i?.(),e.navigate(`labs`))}}
      >${s(`pluginUi.openLabs`)}</a
    >`}function l(){return(l=e((()=>{n(),i(),o()})))()}export{c as n,l as t};
//# sourceMappingURL=control-ui-disabled-CER500_q.js.map