import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{ds as t,fs as n}from"./control-ui-core-D2lsfrpx.js";import{G as r,K as i,Y as a}from"./lit-runtime-CHxyeUhy.js";import{$t as o,Qt as s,Xt as c,cn as l,rn as u}from"./control-ui-core-BgobXtG8.js";import{ir as d,rr as f}from"./control-ui-boot-shared-CyyQkA2b.js";import{n as p,t as m}from"./channel-picker-BG15WDJ0.js";import{n as h,t as g}from"./select-picker-CqA3Ew83.js";function _(e){return`*`.repeat(Array.from(b.segment(e)).length)}function v(e){let t=e.closest(`[data-sensitive-input]`)?.querySelector(`[data-sensitive-mask-text]`);t&&(t.textContent=_(e.value),t.style.transform=`translateX(${-e.scrollLeft}px)`)}function y(e){let t=e.revealed?e.hideLabel:e.revealLabel,n=e.className?`oc-sensitive-input ${e.className}`:`oc-sensitive-input`,r=t=>{let n=t.currentTarget;v(n),e.onInput(n.value)},o=e=>{v(e.currentTarget)};return a`
    <span
      class=${n}
      data-sensitive-input
      data-sensitive-mask-ready="true"
      data-revealed=${String(e.revealed)}
    >
      <span
        class="oc-sensitive-mask"
        aria-hidden="true"
        data-sensitive-mask
        ?hidden=${e.revealed}
      >
        <span
          data-sensitive-mask-text
          .textContent=${e.revealed?``:_(e.value)}
        ></span>
      </span>
      <input
        id=${e.id}
        class=${e.inputClassName??i}
        name=${e.name??i}
        type=${e.revealed?`text`:`password`}
        autocomplete="off"
        spellcheck="false"
        placeholder=${e.placeholder??``}
        .value=${e.value}
        ?disabled=${e.disabled}
        data-sensitive-value
        @input=${r}
        @change=${o}
        @focus=${o}
        @scroll=${o}
      />
      <openclaw-tooltip .content=${t}>
        <button
          type="button"
          class="oc-sensitive-toggle"
          aria-label=${t}
          aria-controls=${e.id}
          aria-pressed=${String(e.revealed)}
          data-sensitive-icon=${e.revealed?`eye-off`:`eye`}
          ?disabled=${e.disabled}
          @click=${e.onToggle}
        >
          ${e.revealed?s.eyeOff:s.eye}
        </button>
      </openclaw-tooltip>
    </span>
  `}var b;function x(){return(x=e((()=>{r(),o(),c(),b=new Intl.Segmenter(void 0,{granularity:`grapheme`})})))()}function S(e,t=l(`modelSetup.wizard.continue`)){return a`
    <button type="button" class="btn primary" disabled aria-busy="true" aria-label=${t}>
      <span class="btn__label">${t}</span>
      <span class="btn__spinner" aria-hidden="true"></span>
      <span class="sr-only" role="status" aria-live="polite">${e}</span>
    </button>
  `}function C(e,t){return`${e.presentation===`channels`?`channels-wizard`:`wizard-step`}__${t}`}function w(e){return e.step.message?a`<div class=${C(e,`message`)}>
        ${t(e.step.message)}
      </div>`:i}function T(e,t,n){return t===`channels`?a`
      <span class="channels-wizard__option-label">
        ${n===void 0?i:n?`☑ `:`☐ `}${e.label}
      </span>
      ${e.hint?a`<span class="channels-wizard__option-hint">${e.hint}</span>`:i}
    `:a`
    <span>
      <strong>${e.label}</strong>
      ${e.hint?a`<small>${e.hint}</small>`:i}
    </span>
  `}function E(e){let n=e.deviceCode;if(!n)return i;let r=l(`modelSetup.wizard.copy`);return a`
    <div class="wizard-step__device-code">
      ${n.message?a`<div class="muted">${t(n.message)}</div>`:i}
      <code>${n.code}</code>
      <button
        type="button"
        class="btn btn--sm"
        @click=${e=>void f(e,n.code,r)}
      >
        <span data-copy-label>${r}</span>
      </button>
      ${n.expiresInMinutes?a`<div class="muted">
            ${l(`modelSetup.wizard.expires`,{count:String(n.expiresInMinutes)})}
          </div>`:i}
    </div>
  `}function D(e,t,n,r=e.busy){let i=e.answerLabel??t;if(e.presentation===`channels`&&e.busy)return a`<div class="channels-wizard__footer">
      ${S(e.busyLabel??i)}
    </div>`;let o=a`
    <button
      type=${n?`button`:`submit`}
      class="btn primary"
      ?disabled=${r}
      @click=${n}
    >
      ${i}
    </button>
  `;return e.presentation===`channels`?a`<div class="channels-wizard__footer">${o}</div>`:e.leadingAction?a`<div class="wizard-step__actions wizard-step__actions--split">
        ${e.leadingAction}${o}
      </div>`:o}function O(e,t,n){let r=n.some(e=>Object.is(e,t.value));return e.presentation===`channels`?a`<button
      type="button"
      class="channels-wizard__option"
      aria-pressed=${r?`true`:`false`}
      ?disabled=${e.busy}
      @click=${()=>e.onValueChange(t.value)}
    >
      ${T(t,e.presentation,r)}
    </button>`:a`<label class="wizard-step__option">
    <input
      type=${e.step.type===`select`?`radio`:`checkbox`}
      name=${e.step.type===`select`?`${e.inputId}-option`:i}
      .checked=${r}
      ?disabled=${e.busy}
      @change=${r=>{let i=e.step.type===`select`?t.value:r.currentTarget.checked?[...n,t.value]:n.filter(e=>!Object.is(e,t.value));e.onValueChange(i)}}
    />
    ${T(t)}
  </label>`}function k(e){let t=e.step;return a`
    ${w(e)}
    ${t.externalUrl?a`<a
          class="btn btn--sm wizard-step__external-link"
          href=${t.externalUrl}
          target="_blank"
          rel="noreferrer"
        >
          ${l(`modelSetup.wizard.openSignIn`)}
        </a>`:i}
    ${E(t)}
    ${D(e,l(`modelSetup.wizard.continue`),()=>e.onAnswer(void 0))}
  `}function A(e){return a`
    <div class="wizard-step__progress" role="status" aria-live="polite">
      <span class="wizard-step__spinner" aria-hidden="true"></span>
      ${w(e)}
    </div>
    ${e.leadingAction?a`<div class="wizard-step__actions wizard-step__actions--split">
          ${e.leadingAction}
        </div>`:i}
  `}function j(e){let n=e.step,r=typeof e.value==`string`?e.value:``,o=n.sensitive&&e.onToggleSensitiveVisibility?y({id:e.inputId,name:`wizard-text`,value:r,revealed:e.sensitiveRevealed===!0,revealLabel:l(`configForm.revealValue`),hideLabel:l(`configForm.hideValue`),inputClassName:`input`,placeholder:n.placeholder,disabled:e.busy,onInput:e.onValueChange,onToggle:e.onToggleSensitiveVisibility}):a`<input
          id=${e.inputId}
          class="input"
          name="wizard-text"
          type=${n.sensitive?`password`:`text`}
          autocomplete=${n.sensitive?`off`:`on`}
          placeholder=${n.placeholder??``}
          .value=${r}
          ?disabled=${e.busy}
          @input=${t=>e.presentation!==`channels`&&e.onValueChange(t.currentTarget.value)}
        />`;return a`
    <form
      class="wizard-step__form"
      @submit=${t=>{t.preventDefault();let n=t.currentTarget.elements.namedItem(`wizard-text`);e.onAnswer(e.presentation===`channels`?n?.value??``:r)}}
    >
      ${n.message?a`<div class=${C(e,`message`)}>
            <label for=${e.inputId}>${t(n.message)}</label>
          </div>`:i}
      ${o} ${D(e,l(`modelSetup.wizard.submit`))}
    </form>
  `}function M(e){let t=e.step.options??[],n=e.step.type===`multiselect`,r=n?Array.isArray(e.value)?e.value:[]:[e.value];if(e.presentation===`channels`&&!n){let n=t.findIndex(t=>Object.is(t.value,e.value)),r=e.channelSelect&&t.every(e=>typeof e.value==`string`),o=r?p:h;return a`
      ${w(e)}
      ${o({label:e.step.message??``,value:n<0?null:String(r?t[n]?.value:n),options:t.map((e,t)=>({value:String(r?e.value:t),label:e.label,description:e.hint,kind:r?`channel`:`neutral`})),disabled:e.busy,onChange:n=>e.onAnswer(r?n:t[Number(n)]?.value)})}
      ${e.busy?D(e,l(`modelSetup.wizard.continue`),void 0,!0):i}
    `}let o=n?e.presentation===`channels`?[...r]:r:e.value;return a`
    ${w(e)}
    <div class=${C(e,`options`)} role=${n?i:`radiogroup`}>
      ${t.map(t=>O(e,t,r))}
    </div>
    ${D(e,l(`modelSetup.wizard.continue`),()=>e.onAnswer(o),e.busy||!n&&e.value===void 0)}
  `}function N(e){let t=C(e,e.presentation===`channels`?`footer`:`actions`);return a`
    ${w(e)}
    <div
      class=${e.presentation!==`channels`&&e.leadingAction?`${t} wizard-step__actions--split`:t}
    >
      ${e.presentation===`channels`?i:e.leadingAction??i}
      ${e.presentation===`channels`&&e.busy?S(e.busyLabel??l(`common.loading`)):[!1,!0].map(t=>a`<button
              type="button"
              class=${t?`btn primary`:`btn`}
              ?disabled=${e.busy}
              @click=${()=>e.onAnswer(t)}
            >
              ${t?e.confirmAffirmativeLabel??l(`common.yes`):l(`common.no`)}
            </button>`)}
    </div>
  `}function P(e){switch(e.step.type){case`text`:return j(e);case`select`:case`multiselect`:return M(e);case`confirm`:return N(e);case`progress`:return e.step.executor===`gateway`?A(e):k(e);case`note`:case`action`:return k(e)}return i}function F(){return(F=e((()=>{r(),u(),n(),m(),d(),g(),x()})))()}export{S as n,P as r,F as t};
//# sourceMappingURL=wizard-step-controls-Ch4AJair.js.map