import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{G as t,K as n,Y as r}from"./lit-runtime-CHxyeUhy.js";import{ga as i,ya as a}from"./control-ui-boot-shared-CyyQkA2b.js";import{n as o,t as s}from"./select-picker-CqA3Ew83.js";function c(e){let t=`__openclaw_custom_model__`,i=new Set([e.value,...e.options.map(e=>e.value)]);for(;i.has(t);)t+=`_`;let s=e.options.some(t=>t.value===e.value),c=[...e.options.map(e=>({...e,description:e.detail})),...e.custom?[{value:t,label:e.custom.label}]:[]];return r`
    <div class="model-picker">
      ${o({id:e.id,label:e.label,value:e.value,options:c,disabled:e.disabled,title:e.title,placement:e.placement,className:`model-picker__select ${e.className??``}`,onOpen:e.onOpen,renderLeading:e=>e.provider?a(e.provider,{className:`model-picker__provider-icon`}):n,onChange:e.onChange,onChangeTarget:(n,r)=>{let i=r.closest(`.model-picker`)?.querySelector(`.model-picker__custom`);if(n===t&&i){i.hidden=!1,queueMicrotask(()=>i.focus());return}i&&(i.hidden=!0),e.onChange(n)}})}
      ${e.custom?r`<input
            id=${e.custom.id??n}
            class="settings-input model-picker__custom"
            aria-label=${e.custom.label}
            aria-invalid=${e.custom.invalid?`true`:`false`}
            aria-describedby=${e.custom.describedBy??n}
            placeholder=${e.custom.placeholder??``}
            .value=${e.value}
            ?hidden=${s}
            ?disabled=${e.disabled}
            @input=${t=>{e.custom?.commit!==`change`&&e.onChange(t.currentTarget.value)}}
            @change=${t=>{e.custom?.commit===`change`&&e.onChange(t.currentTarget.value)}}
          />`:n}
    </div>
  `}function l(){return(l=e((()=>{t(),i(),s()})))()}export{c as n,l as t};
//# sourceMappingURL=model-picker-CohrEctW.js.map