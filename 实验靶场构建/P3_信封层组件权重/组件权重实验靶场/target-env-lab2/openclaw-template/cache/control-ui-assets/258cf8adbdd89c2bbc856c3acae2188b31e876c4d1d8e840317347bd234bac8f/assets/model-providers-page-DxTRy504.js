import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Ni as t,or as n,wn as r}from"./control-ui-foundation-M1OpanaA.js";import{Ds as i,Gs as a,S as o,ds as s,f as c,fl as l,fs as u,qs as d,u as f,ul as ee,us as p,vc as m,vr as h,w as te,ws as g,yr as ne}from"./control-ui-core-D2lsfrpx.js";import{G as _,K as v,Q as re,Y as y,it as b,ot as ie}from"./lit-runtime-CHxyeUhy.js";import{En as ae,_ as oe,fn as se,g as ce}from"./control-ui-core-Dt2sK6xA.js";import{$t as x,Qt as S,cn as C,rn as w}from"./control-ui-core-BgobXtG8.js";import{$ as T,Hr as le,Q as ue,Vr as de,_ as fe,d as pe,f as me,g as he,h as ge}from"./control-ui-boot-shared-B3N5J7_O.js";import{a as _e,r as ve}from"./gateway-runtime-B3Pn-lFn.js";import{H as ye,U as be,_a as E,ga as xe,ya as Se}from"./control-ui-boot-shared-CyyQkA2b.js";import{$o as Ce,Qo as we,es as Te,ts as Ee}from"./control-ui-boot-shared-CFTqIeXB.js";import{a as De,i as Oe}from"./control-ui-boot-shared-B9XsD0a0.js";import{At as D,Bt as ke,Et as O,Ft as k,It as Ae,Lt as A,Nt as je,Ot as Me,Vt as j,Wt as Ne,jt as M,zt as N}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as Pe,t as Fe}from"./settings-workspace-BrhS_ik_.js";import{n as Ie,t as Le}from"./gateway-page-controller-5V_f4InG.js";import{n as P,t as Re}from"./model-picker-CohrEctW.js";import{n as ze,t as Be}from"./agent-scope-control-Rb9G4NJI.js";import{a as Ve,i as He,n as Ue,r as We,t as Ge}from"./load-CpweEP97.js";import{a as Ke,i as qe,n as Je,r as Ye}from"./usage-CCRuKXns.js";function F(e){return p(e,C(`modelProviders.requestFailed`))}async function Xe(e,t){let{agentEpoch:n,runtimeConfig:r}=e;e.setBusy(!0),e.setMessage(null);try{if(await r.ensureLoaded(),!e.isCurrentClient())return{ok:!1};let i=await r.patch({raw:t.raw,note:t.note,...t.replacePaths?{replacePaths:t.replacePaths}:{}});if(!e.isCurrentClient())return{ok:!1};if(!i)return e.isCurrentAgent()&&e.setMessage({kind:`error`,text:r.state.lastError??C(`modelProviders.configUnavailable`)}),{ok:!1};let a=null;try{await r.refresh(),a=r.state.lastError,!a&&e.isCurrentClient()&&await e.refreshProviders()}catch(e){a=F(e)}return e.isCurrentClient()?(e.isCurrentAgent()&&e.setMessage({kind:`success`,text:t.success,...a?{warning:a}:{}}),{ok:!0,agentEpoch:n,warning:a}):{ok:!1}}catch(t){return e.isCurrentClient()&&e.isCurrentAgent()&&e.setMessage({kind:`error`,text:F(t)}),{ok:!1}}finally{e.isCurrentClient()&&e.isCurrentAgent()&&e.setBusy(!1)}}function I(){return(I=e((()=>{w(),u()})))()}function L(e){return we(e)}function Ze(e){switch(e.status){case`ok`:case`expiring`:case`expired`:case`missing`:return e.status;default:return`api-key`}}function R(e,t){return e.find(e=>t.some(t=>e.ids.has(t)))}function z(e,t,n){let r=R(e,[t]);if(r)return r;let i={ids:new Set([t]),card:{id:t,displayName:n,profiles:[],credentialProviderIds:[],logoutTargets:[],hasConfigApiKey:!1,modelCount:0,availableModelCount:0},hasModelAuth:!1};return e.push(i),i}function Qe(e,t){let n=T(t);n&&!e.some(e=>T(e)===n)&&e.push(t)}function $e(e,t,n){if(n.length===0)return;let r=T(t),i=e.find(e=>T(e.provider)===r);if(!i){e.push({provider:t,profileIds:[...new Set(n)]});return}i.profileIds=[...new Set([...i.profileIds,...n])]}function et(e){let t=[],n=new Map;for(let t of e.authStatus?.providerCapabilities??[]){let e=L(t.provider);e&&n.set(e,n.get(e)===!0||t.apiKeySupported)}for(let n of e.configProviderIds??[]){let e=L(n);e&&(z(t,e,E(e)).card.configKey??=n)}for(let n of e.configApiKeyProviderIds??[]){let e=L(n);if(e){let r=z(t,e,E(e)).card;r.configKey=n,r.hasConfigApiKey=!0,Qe(r.credentialProviderIds,n)}}for(let[n,r]of Object.entries(e.configProviderAuthModes??{})){let e=L(n);e&&(z(t,e,E(e)).card.configAuthMode=r)}let r=[`auth-rejected`,`unavailable`,`ready`];for(let n of e.providerOutcomes??[]){let e=L(n.provider);if(!e)continue;let i=z(t,e,E(e)).card;(!i.catalogStatus||r.indexOf(n.status)<r.indexOf(i.catalogStatus))&&(i.catalogStatus=n.status)}for(let n of e.models??[]){let e=L(n.provider);if(!e)continue;let r=z(t,e,E(e));r.card.modelCount+=1,n.available===!0&&(r.card.availableModelCount+=1)}for(let r of e.authStatus?.providers??[]){let e=L(r.provider);if(!e)continue;let i=r.usage?L(r.usage.providerId):e,a=[...new Set([e,i])],o=R(t,a)??z(t,i,E(i));for(let e of a)o.ids.add(e);o.card.displayName=r.displayName||o.card.displayName,o.card.profiles.push(...r.profiles),(r.apiKey||r.profiles.length>0)&&Qe(o.card.credentialProviderIds,r.provider),$e(o.card.logoutTargets,r.provider,r.profiles.filter(e=>e.logoutSupported===!0).map(e=>e.profileId)),o.card.apiKey??=r.apiKey,o.hasModelAuth||=Te(r)||n.has(e);let s=r.usage;s&&!o.card.usage&&(o.card.usage={provider:s.providerId,displayName:r.displayName,windows:s.windows,...s.summary?{summary:s.summary}:{},...s.plan?{plan:s.plan}:{},...s.billing?.length?{billing:s.billing}:{}})}for(let n of Ee(e.authStatus?.providers??[])){let e=R(t,[L(n.provider)]);e&&(e.card.auth={kind:Ze(n),profileCount:n.profiles.length,...n.expiry?.label?{expiryLabel:n.expiry.label}:{}})}for(let n of e.providerUsage?.providers??[]){let e=L(n.provider);if(!e)continue;let r=R(t,[e])??z(t,e,n.displayName||E(e));r.ids.add(e),r.card.usage=n}for(let n of e.costByProvider??[]){let e=L(n.provider??``);if(!e)continue;let r=R(t,[e])??z(t,e,E(e)),i={totalCost:n.totals.totalCost,totalTokens:n.totals.totalTokens,sessionCount:n.count},a=r.card.localCost;r.card.localCost=a?{totalCost:a.totalCost+i.totalCost,totalTokens:a.totalTokens+i.totalTokens,sessionCount:a.sessionCount+i.sessionCount}:i}return t.filter(t=>t.hasModelAuth||(e.configProviderIds??[]).some(e=>L(e)===t.card.id)||!!t.card.usage||t.card.modelCount>0||!!t.card.catalogStatus||(t.card.localCost?.totalTokens??0)>0).map(e=>{let t=n.get(e.card.id);return Object.assign({},e.card,t===void 0?{}:{apiKeySupported:t})}).toSorted((e,t)=>e.displayName.localeCompare(t.displayName))}function B(e){return e.selectionRef===void 0?e.id.startsWith(`${e.provider}/`)?e.id:`${e.provider}/${e.id}`:e.selectionRef}function tt(e,t){let n=new Set([t.primary,...t.fallbacks,t.utilityModel].filter(e=>typeof e==`string`&&e.length>0)),r=(e??[]).filter(e=>e.available!==!1||n.has(B(e))),i=new Set(r.map(B)),a=e===null?{}:{available:!1};for(let t of n){if(i.has(t))continue;let n=t.indexOf(`/`);if(n<=0||n===t.length-1){let n=t.trim().toLowerCase(),i=(e??[]).find(e=>e.alias?.trim().toLowerCase()===n||e.id.trim()===t.trim());r.push({...i??{provider:``,id:t,name:t,...a},selectionRef:t});continue}r.push({provider:t.slice(0,n),id:t.slice(n+1),name:t,...a})}return r}function nt(e){let t=r(e?.models),n=r(t?.providers),i=r(e?.agents),a=r(i?.defaults),o=a?.model,s=r(o),c=typeof o==`string`?o:typeof s?.primary==`string`?s.primary:``,l=Array.isArray(s?.fallbacks)?s.fallbacks.filter(e=>typeof e==`string`):[];return{providerIds:Object.keys(n??{}),apiKeyProviderIds:Object.entries(n??{}).filter(([,e])=>{let t=r(e);return t?Object.hasOwn(t,`apiKey`)&&t.apiKey!=null:!1}).map(([e])=>e),providerAuthModes:Object.fromEntries(Object.entries(n??{}).flatMap(([e,t])=>{let n=r(t)?.auth;return typeof n==`string`?[[e,n]]:[]})),defaults:{primary:c,fallbacks:l,utilityModel:typeof a?.utilityModel==`string`?a.utilityModel:null}}}function rt(e,t){let n=new Set(Array.from(t,L)),r=new Map;for(let t of e??[]){let e=L(t.provider);t.quickApiKeySetup&&e&&!n.has(e)&&!r.has(e)&&r.set(e,{id:e,displayName:E(e)})}return[...r.values()].toSorted((e,t)=>e.displayName.localeCompare(t.displayName))}function V(){return(V=e((()=>{ue(),xe(),Ce()})))()}function it(e){let t=e?.thinkingDefault,n=e?.fastModeDefault;return{thinkingLevel:typeof t==`string`?t:void 0,thinkingOverridden:e!==null&&Object.hasOwn(e,`thinkingDefault`),fastMode:n===`auto`||typeof n==`boolean`?n:void 0,fastModeOverridden:e!==null&&Object.hasOwn(e,`fastModeDefault`)}}function H(e,t){return{models:{providers:{[e]:{apiKey:t}}}}}function at(e){return{agents:{defaults:{...e.primary?{model:e.fallbacks.length>0?{primary:e.primary,fallbacks:[...e.fallbacks]}:e.primary,utilityModel:e.utilityModel}:{},thinkingDefault:e.thinkingOverridden&&e.thinkingLevel?e.thinkingLevel:null,fastModeDefault:e.fastModeOverridden&&e.fastMode!==void 0?e.fastMode:null}}}}var U;function W(){return(W=e((()=>{U=[`agents.defaults.model.fallbacks`]})))()}function ot(e){return/method (?:not found|not supported)|unknown method/iu.test(F(e))}function st(e,t){if(t.length===1)return t[0];let n=t.some(e=>e.status===`ok`)?`ok`:ct.find(e=>t.some(t=>t.status===e))??`unknown`,r=t.find(e=>e.status===n)?.error;return{provider:e,status:n,...r?{error:r}:{},results:t.flatMap(e=>e.results.map(t=>({...t,label:`${e.provider}: ${t.label}`})))}}var ct;function lt(){return(lt=e((()=>{I(),ct=[`auth`,`billing`,`rate_limit`,`timeout`,`format`,`no_model`,`unknown`]})))()}var G;function ut(){return(ut=e((()=>{ge(),Ue(),G=class{constructor(e,t){this.options=t,this.pending=new Set,this.usageTask=this.createTask(e,`usage`,He,e=>({providerUsage:e}),(e,t)=>this.options.refreshPolicy.markProviderUsage(e,Date.now(),t)),this.costTask=this.createTask(e,`cost`,We,e=>({costByProvider:e}))}get loading(){return this.pending.size>0}get usageLoading(){return this.pending.has(`usage`)}adoptCoreData(e,t){let n=e===this.options.getDataClient()?this.options.getData():null;this.options.setData({...t,providerUsage:n?.providerUsage??t.providerUsage,costByProvider:n?.costByProvider??t.costByProvider}),this.options.setDataClient(e),t.providerUsage!==null&&this.options.refreshPolicy.markProviderUsage(t.providerUsage,t.updatedAt,this.options.getGateway().epoch),e&&!this.loading&&t.providerUsage===null&&t.costByProvider===null&&this.load(e)}invalidate(){this.options.refreshPolicy.interrupt(),this.cancelGeneration()}beginCoreRefresh(e){this.cancelGeneration(),e&&this.options.refreshPolicy.resetPayload()}cancelGeneration(){this.pending.clear();let e=this.options.getGateway().epoch;this.usageTask.run([null,e]),this.costTask.run([null,e])}load(e){return this.loadRequests(e,!0)}loadUsage(){return this.loadRequests(void 0,!1)}async loadRequests(e,t){let n=this.options.getGateway(),r=e??n.client;if(!n.connected||!r){this.options.refreshPolicy.markLoadDeferred();return}this.options.refreshPolicy.beginLoad(),this.pending.add(`usage`);let i=this.usageTask.run([r,n.epoch]);if(!t){await i;return}this.pending.add(`cost`),await Promise.all([i,this.costTask.run([r,n.epoch])])}createTask(e,t,n,r,i){return new he(e,{autoRun:!1,task:([e,t],{signal:r})=>e?n(e,r).then(n=>({client:e,data:n,epoch:t})):fe,onComplete:({client:e,data:n,epoch:a})=>{this.pending.delete(t);let o=this.options.getData();o&&e===this.options.getDataClient()&&this.options.getGateway().isCurrent({client:e,epoch:a})&&(this.options.setData({...o,...r(n)}),i?.(n,a)),this.options.refreshPolicy.flushPending()},onError:()=>{this.pending.delete(t),this.options.refreshPolicy.flushPending()}})}}})))()}function K(e){let t=new Set,n=[];for(let r of e){let e=B(r);t.has(e)||(t.add(e),n.push({value:e,label:r.name||e,...r.provider?{provider:r.provider}:{}}))}return n.toSorted((e,t)=>e.label.localeCompare(t.label))}function q(e){return y`
    <span class="model-providers__label-with-help">
      <span>${e.title}</span>
      <span class="settings-section__docs">
        <openclaw-tooltip open-on-click>
          <button
            id=${e.triggerId}
            type="button"
            class="settings-section__help-button model-providers__help-button"
            aria-label=${e.label}
            @keydown=${e=>{e.key===`Escape`&&e.stopPropagation()}}
          >
            ${S.info}
          </button>
          <div slot="content" class="settings-section__help-panel">${e.body}</div>
        </openclaw-tooltip>
      </span>
    </span>
  `}function dt(e){return y`
    <span class="model-providers__segment-label">
      <span>${e.label}</span>
      <openclaw-tooltip open-on-click .content=${e.help}>
        <button
          type="button"
          class="model-providers__segment-info"
          aria-label=${e.help}
          @click=${e=>e.stopPropagation()}
          @keydown=${e=>{e.key===`Escape`&&e.stopPropagation()}}
        >
          ${S.info}
        </button>
      </openclaw-tooltip>
    </span>
  `}function ft(e){return e===`auto`?`auto`:e===`on`}function pt(e){let t=!e.canMutate||e.models.length===0,n=!e.canMutate,r=!!e.busy.defaults,i=e.mutationBlockedReason??``,a=e.thinkingLevel&&!X.has(e.thinkingLevel)?[...Y,e.thinkingLevel]:Y,o=e.fastMode===void 0?``:Oe(e.fastMode),s=e.selection.fallbacks[0]??``,c=y`
    <div class="model-providers__defaults">
      ${!e.loading&&e.models.length===0?y`<div class="callout warning">${C(`modelProviders.defaults.noModels`)}</div>`:v}
      ${A({title:C(`modelProviders.defaults.primary`),stackedOnNarrow:!0,control:P({label:C(`modelProviders.defaults.primary`),value:e.selection.primary,options:[{value:``,label:C(`modelProviders.defaults.selectModel`),disabled:!!e.selection.primary},...K(e.models)],disabled:t||r,title:i,onChange:e.onPrimaryChange})})}
      ${A({title:q({title:C(`modelProviders.defaults.utility`),label:C(`modelProviders.defaults.utilityHelpLabel`),triggerId:ht,body:y`
            <p>${C(`modelProviders.defaults.utilityHelpPurpose`)}</p>
            <p>${C(`modelProviders.defaults.utilityHelpAutomatic`)}</p>
          `}),stackedOnNarrow:!0,control:P({id:mt,label:C(`modelProviders.defaults.utility`),value:e.selection.utilityModel??J,options:[{value:J,label:C(`quickSettings.model.fastModes.auto`)},{value:``,label:C(`modelProviders.defaults.disabled`)},...K(e.models)],disabled:t||r,title:i,onChange:t=>e.onUtilityChange(t===J?null:t)})})}
      ${A({title:C(`modelProviders.defaults.fallback`),stackedOnNarrow:!0,control:P({label:C(`modelProviders.defaults.fallback`),value:s,options:[{value:``,label:C(`modelProviders.defaults.noFallback`)},...K(e.models.filter(t=>B(t)!==e.selection.primary))],disabled:t||r||!e.selection.primary,title:i,onChange:t=>e.onFallbackChange(t||null)})})}
      ${A({title:q({title:C(`quickSettings.model.thinking`),label:C(`modelProviders.defaults.thinkingHelpLabel`),triggerId:gt,body:y`<p>${C(`modelProviders.defaults.thinkingHelp`)}</p>`}),stackedOnNarrow:!0,control:y`
          ${ke({value:e.thinkingLevel??``,options:[{value:``,label:dt({label:C(`quickSettings.model.default`),help:C(`modelProviders.defaults.thinkingDefaultHelp`)})},...a.map(e=>({value:e,label:X.has(e)?C(`quickSettings.model.thinkingLevels.${e}`):ye(e)}))],disabled:r||n,onChange:(t,n)=>t===``?e.onThinkingReset():e.onThinkingChange(t,n),onReselect:t=>{t===``&&e.thinkingOverridden&&e.onThinkingReset()}})}
        `})}
      ${A({title:q({title:C(`quickSettings.model.fastMode`),label:C(`modelProviders.defaults.fastModeHelpLabel`),triggerId:_t,body:y`<p>${C(`modelProviders.defaults.fastModeHelp`)}</p>`}),stackedOnNarrow:!0,control:y`
          ${ke({value:o,options:[{value:``,label:dt({label:C(`quickSettings.model.default`),help:C(`modelProviders.defaults.fastModeDefaultHelp`)})},{value:`auto`,label:C(`quickSettings.model.fastModes.auto`)},{value:`on`,label:C(`quickSettings.model.fastModes.on`)},{value:`off`,label:C(`quickSettings.model.fastModes.off`)}],disabled:r||n,onChange:t=>{t===``?e.onFastModeReset():t!==o&&e.onFastModeChange(ft(t))},onReselect:t=>{t===``&&e.fastModeOverridden&&e.onFastModeReset()}})}
        `})}
      ${e.canMutate&&e.message?y`<div
            class="callout ${e.message.kind}"
            role=${e.message.kind===`error`?`alert`:`status`}
          >
            ${e.message.text}
          </div>`:v}
      ${e.canMutate&&e.message?.warning?y`<div class="callout warning" role="status">${e.message.warning}</div>`:v}
    </div>
  `;return N({title:C(`modelProviders.defaults.title`),description:C(`modelProviders.defaults.subtitle`)},c)}var J,mt,ht,gt,_t,Y,X;function vt(){return(vt=e((()=>{_(),me(),De(),x(),Re(),O(),w(),be(),V(),J=`__openclaw_automatic_utility__`,mt=`model-providers-utility-model`,ht=`model-providers-utility-help`,gt=`model-providers-thinking-help`,_t=`model-providers-fast-mode-help`,Y=pe.filter(e=>e!==`minimal`),X=new Set(Y)})))()}function yt(e){let t=e.auth;if(!t)return v;let n=C(St[t.kind]),r=t.expiryLabel?C(`modelProviders.expiresIn`,{time:t.expiryLabel}):void 0;return y`
    <span title=${r??n}>
      ${j({kind:Ct[t.kind],label:n})}
    </span>
  `}function bt(e){return e.hasConfigApiKey||!!e.apiKey||e.profiles.length>0}function Z(e){return e.catalogStatus===`ready`&&e.auth?.kind!==`expired`&&e.auth?.kind!==`missing`&&e.auth?.kind!==`expiring`}function xt(e){return e.auth?.kind===`expired`||e.auth?.kind===`missing`||e.auth?.kind===`expiring`?yt(e):e.catalogStatus===`auth-rejected`?j({kind:`danger`,label:C(`modelProviders.status.denied`)}):e.catalogStatus===`unavailable`?j({kind:`warn`,label:C(`common.failed`)}):bt(e)?Z(e)&&e.availableModelCount>0?j({kind:`ok`,label:C(`modelProviders.status.ready`)}):Z(e)?j({kind:`muted`,label:C(`modelProviders.status.ok`)}):j({kind:`muted`,label:C(`modelProviders.status.configured`)}):yt(e)}var St,Ct;function wt(){return(wt=e((()=>{_(),O(),w(),St={ok:`modelProviders.status.ok`,expiring:`modelProviders.status.expiring`,expired:`modelProviders.status.expired`,missing:`modelProviders.status.missing`,"api-key":`modelProviders.status.apiKey`},Ct={ok:`ok`,expiring:`warn`,expired:`danger`,missing:`danger`,"api-key":`muted`}})))()}function Q(e){return!e.canMutate||e.configBusy}function Tt(e){return e?y`
    <div class="callout ${e.kind}" role=${e.kind===`error`?`alert`:`status`}>
      ${e.text}
    </div>
    ${e.warning?y`<div class="callout warning" role="status">${e.warning}</div>`:v}
  `:v}function Et(e){return e.modelCount===0?null:e.availableModelCount<e.modelCount?C(`modelProviders.modelsAvailable`,{available:String(e.availableModelCount),count:String(e.modelCount)}):e.modelCount===1?C(`modelProviders.modelOne`):C(`modelProviders.models`,{count:String(e.modelCount)})}function Dt(e,t){let n=e.localCost;return!n||n.totalTokens===0&&n.totalCost===0?v:y`
    <div class="model-providers__local-cost">
      <div class="provider-usage-billing-row">
        <span>${C(`modelProviders.localCost`,{days:String(t)})}</span>
        <strong>${c(n.totalCost)}</strong>
      </div>
      <div class="model-providers__local-cost-detail">
        ${C(`modelProviders.localCostDetail`,{tokens:f(n.totalTokens),sessions:String(n.sessionCount)})}
      </div>
    </div>
  `}function Ot(e,t){let n=e.profiles.filter(e=>e.type===`oauth`).length,r=e.profiles.filter(e=>e.type===`token`).length,i=e.profiles.filter(e=>e.type===`api_key`).length,a=[];return n>0&&a.push(C(`modelProviders.credentials.oauth`,{count:String(n)})),r>0&&a.push(C(`modelProviders.credentials.tokenProfiles`,{count:String(r)})),e.apiKey?.source===`config`?a.push(C(`modelProviders.credentials.configKey`)):e.apiKey?.source===`env`?a.push(e.apiKey.envVar?C(`modelProviders.credentials.envKeyNamed`,{name:e.apiKey.envVar}):C(`modelProviders.credentials.envKey`)):i>0&&a.push(C(`modelProviders.credentials.profileKey`,{count:String(i)})),y`
    <div class="model-providers__credentials">
      <span>${C(`modelProviders.credentials.label`,{agent:t})}</span>
      <strong
        >${a.length>0?a.join(` · `):C(`modelProviders.credentials.none`)}</strong
      >
    </div>
  `}function kt(e){if(!e)return v;let t=e.status===`ok`&&e.results.some(e=>e.status!==`ok`),n=t?`warning`:e.status===`ok`?`success`:`error`;return y`
    <div class="model-providers__probe model-providers__probe--${n}" role="status">
      <div class="model-providers__probe-summary">
        <strong
          >${C(t?`modelProviders.probe.status.partial`:`modelProviders.probe.status.${e.status}`)}</strong
        >
        ${e.latencyMs===void 0?v:y`<span
              >${C(`modelProviders.probe.latency`,{ms:String(e.latencyMs)})}</span
            >`}
      </div>
      ${e.error?y`<div>${s(e.error)}</div>`:v}
      ${e.results.map(e=>y`
          <div class="model-providers__probe-target">
            <span>${e.label}</span>
            <span>
              ${C(`modelProviders.probe.status.${e.status}`)}${e.latencyMs===void 0?``:` · ${C(`modelProviders.probe.latency`,{ms:String(e.latencyMs)})}`}
            </span>
            ${e.error?y`<small>${s(e.error)}</small>`:v}
          </div>
        `)}
    </div>
  `}function At(e,t){if(t.keyEditorProvider!==e.id)return v;let n=!!t.busy[`key:${e.id}`],r=e.apiKeySupported===!1||!!(e.configAuthMode&&e.configAuthMode!==`api-key`),i=Q(t);return y`
    <div class="model-providers__inline-form">
      <label class="field">
        <span>${C(`modelProviders.apiKey.label`)}</span>
        <input
          type="password"
          autocomplete="off"
          placeholder=${e.apiKey?.source===`config`?C(`modelProviders.apiKey.replacePlaceholder`):C(`modelProviders.apiKey.placeholder`)}
          .value=${t.keyDraft}
          ?disabled=${n||i||r}
          @input=${e=>t.onKeyDraftChange(e.target.value)}
        />
      </label>
      <div class="model-providers__form-actions">
        <button
          class="btn primary btn--sm"
          ?disabled=${n||i||r||!t.keyDraft.trim()}
          @click=${()=>t.onSaveKey(e.id,e.configKey??e.id)}
        >
          ${C(n?`modelProviders.saving`:`common.save`)}
        </button>
        <button class="btn btn--sm" ?disabled=${n} @click=${()=>t.onCloseKeyEditor()}>
          ${C(`common.cancel`)}
        </button>
      </div>
    </div>
  `}function jt(e,t){let n=e.credentialProviderIds.length?e.credentialProviderIds:[e.id],r=e.hasConfigApiKey||!!e.apiKey||e.profiles.length>0,i=e.logoutTargets.length>0,a=!!t.busy[`probe:${e.id}`],o=!!t.busy[`key:${e.id}`],s=!!t.busy[`logout:${e.id}`],c=t.mutationBlockedReason??``,l=!!(e.configAuthMode&&e.configAuthMode!==`api-key`),u=e.apiKeySupported===!1,d=Q(t),f=l?C(`modelProviders.apiKey.authModeBlocked`,{mode:e.configAuthMode??``}):c;return y`
    <div class="model-providers__card-actions">
      ${r?y`
            <button
              class="btn btn--sm"
              ?disabled=${a||!t.canMutate||!t.probeAvailable}
              title=${t.probeAvailable?c:C(`modelProviders.probe.unavailable`)}
              @click=${()=>t.onProbe(e.id,n)}
            >
              ${C(a?`modelProviders.probe.testing`:`modelProviders.probe.test`)}
            </button>
          `:v}
      ${u?v:y`
            <button
              class="btn btn--sm"
              ?disabled=${o||d||l}
              title=${f}
              @click=${()=>t.onOpenKeyEditor(e.id)}
            >
              ${e.hasConfigApiKey?C(`modelProviders.apiKey.replace`):C(`modelProviders.apiKey.set`)}
            </button>
          `}
      ${e.hasConfigApiKey?y`
            <button
              class="btn btn--sm danger"
              ?disabled=${o||d||l}
              title=${f}
              @click=${()=>t.onRemoveKey(e.id,e.configKey??e.id)}
            >
              ${C(`modelProviders.apiKey.remove`)}
            </button>
          `:v}
      ${i?y`
            <button
              class="btn btn--sm"
              ?disabled=${s||d}
              title=${c}
              @click=${()=>t.onRequestLogout(e.id)}
            >
              ${C(`modelProviders.logout.action`)}
            </button>
          `:v}
    </div>
    ${t.pendingLogoutProvider===e.id?y`
          <div class="model-providers__confirm" role="alert">
            <span>${C(`modelProviders.logout.confirm`,{provider:e.displayName})}</span>
            <div class="model-providers__form-actions">
              <button
                class="btn danger btn--sm"
                ?disabled=${s||d}
                @click=${()=>t.onLogout(e.id,e.logoutTargets)}
              >
                ${C(s?`modelProviders.logout.loggingOut`:`modelProviders.logout.action`)}
              </button>
              <button class="btn btn--sm" ?disabled=${s} @click=${t.onCancelLogout}>
                ${C(`common.cancel`)}
              </button>
            </div>
          </div>
        `:v}
  `}function Mt(e,t){let n=Et(e),r=t.messages[`key:${e.id}`]??t.messages[e.id];return y`
    <div
      class="settings-row settings-row--stacked model-providers__row"
      data-provider-id=${e.id}
    >
      <div class="model-providers__head">
        <div class="model-providers__identity">
          ${Se(e.id,{className:`model-providers__icon`})}
          <div class="settings-row__text">
            <span class="settings-row__title">${e.displayName}</span>
            <span class="settings-row__desc"
              >${e.id}${n?y` · ${n}`:v}</span
            >
          </div>
        </div>
        <div class="settings-row__control">
          ${e.usage?.plan?Ne(e.usage.plan):v}
          ${xt(e)}
        </div>
      </div>
      ${Ot(e,t.credentialAgentLabel)}
      <div
        class="model-providers__global-metrics"
        aria-busy=${t.supplementalLoading?`true`:`false`}
      >
        <div class="model-providers__global-metrics-title">${C(`modelProviders.globalUsage`)}</div>
        ${e.usage?Ye(e.usage):y`<div class="model-providers__no-stats">
              ${C(t.supplementalLoading?`common.loading`:`modelProviders.noStats`)}
            </div>`}
        ${Dt(e,t.costDays)}
      </div>
      ${jt(e,t)} ${At(e,t)}
      ${kt(t.probeResults[e.id])} ${Tt(r)}
    </div>
  `}function Nt(e){let t=!!e.busy.add,n=Q(e)||t,r=y`
    ${e.unconfiguredProviders.length===0?D(C(`modelProviders.add.none`)):v}
    ${e.addProviderOpen?y`
          <div class="settings-row settings-row--stacked">
            <div class="model-providers__add-form">
              <label class="field">
                <span>${C(`modelProviders.add.provider`)}</span>
                <select
                  class="settings-select"
                  .value=${e.addProviderId}
                  ?disabled=${n}
                  @change=${t=>e.onAddProviderIdChange(t.target.value)}
                >
                  <option value="">${C(`modelProviders.add.selectProvider`)}</option>
                  ${e.unconfiguredProviders.map(e=>y`<option value=${e.id}>${e.displayName}</option>`)}
                </select>
              </label>
              <label class="field">
                <span>${C(`modelProviders.apiKey.label`)}</span>
                <input
                  type="password"
                  autocomplete="off"
                  placeholder=${C(`modelProviders.apiKey.placeholder`)}
                  .value=${e.addProviderKey}
                  ?disabled=${n}
                  @input=${t=>e.onAddProviderKeyChange(t.target.value)}
                />
              </label>
              <button
                class="btn primary"
                ?disabled=${n||!e.addProviderId||!e.addProviderKey.trim()}
                @click=${e.onAddProvider}
              >
                ${e.busy.add?C(`modelProviders.saving`):C(`modelProviders.add.save`)}
              </button>
            </div>
            ${Tt(e.messages.add)}
          </div>
        `:v}
  `;return N({title:C(`modelProviders.add.title`),description:C(`modelProviders.add.subtitle`),actions:y`
        <button
          class="btn btn--sm"
          ?disabled=${t||!e.addProviderOpen&&(Q(e)||e.unconfiguredProviders.length===0)}
          title=${e.mutationBlockedReason??``}
          @click=${e.onAddProviderToggle}
        >
          ${e.addProviderOpen?C(`common.cancel`):C(`modelProviders.add.action`)}
        </button>
      `},r)}function Pt(e){let t=e.cards.some(Z);return y`
    <div class="model-providers__setup" data-model-readiness="model-required">
      ${N({title:C(`modelProviders.readiness.title`)},A({title:C(`modelProviders.readiness.heading`),description:C(t?`modelProviders.readiness.signedInNoModels`:`modelProviders.readiness.notConfigured`),control:y`
            ${j({kind:`warn`,label:C(t?`modelProviders.readiness.noModels`:`modelProviders.readiness.modelRequired`)})}
            <button class="btn primary" @click=${e.onOpenModelSetup}>
              ${C(t?`modelProviders.readiness.chooseProvider`:`modelSetup.heading`)}
            </button>
          `}))}
    </div>
  `}function Ft(e){return y`
    <div class="settings-row">
      <div class="settings-row__text">
        <span class="settings-row__desc provider-usage-error">${e}</span>
      </div>
    </div>
  `}function It(e){if(!e.connected)return k(M(D(C(`modelProviders.disconnected`))));if(e.loading)return k(y`
      <div id=${g.behavior}>
        ${pt({models:e.configuredModels,selection:e.defaultModels,thinkingLevel:e.thinkingLevel,thinkingOverridden:e.thinkingOverridden,fastMode:e.fastMode,fastModeOverridden:e.fastModeOverridden,loading:!0,canMutate:!Q(e),mutationBlockedReason:e.mutationBlockedReason,busy:e.busy,message:e.messages.defaults,onPrimaryChange:e.onPrimaryChange,onFallbackChange:e.onFallbackChange,onUtilityChange:e.onUtilityChange,onThinkingChange:e.onThinkingChange,onThinkingReset:e.onThinkingReset,onFastModeChange:e.onFastModeChange,onFastModeReset:e.onFastModeReset})}
      </div>
      ${M(je())}
    `);let t=y`
    <div class="model-providers__provider-list">
      ${e.error?M(Ft(e.error)):v}
      ${e.providerUsageFailed?M(Ft(C(`usage.providerUsage.unavailable`))):v}
      ${e.cards.length===0?M(D(y`<strong>${C(`modelProviders.emptyTitle`)}</strong><br />${C(`modelProviders.emptySubtitle`)}`)):e.cards.map(t=>M(Mt(t,e)))}
    </div>
  `,n=!e.configuredModels.some(e=>e.available!==!1);return k(y`
    ${n?Pt(e):v}
    <div id=${g.behavior}>
      ${pt({models:e.configuredModels,selection:e.defaultModels,thinkingLevel:e.thinkingLevel,thinkingOverridden:e.thinkingOverridden,fastMode:e.fastMode,fastModeOverridden:e.fastModeOverridden,canMutate:!Q(e),mutationBlockedReason:e.mutationBlockedReason,busy:e.busy,message:e.messages.defaults,onPrimaryChange:e.onPrimaryChange,onFallbackChange:e.onFallbackChange,onUtilityChange:e.onUtilityChange,onThinkingChange:e.onThinkingChange,onThinkingReset:e.onThinkingReset,onFastModeChange:e.onFastModeChange,onFastModeReset:e.onFastModeReset})}
    </div>
    ${N({title:C(`modelProviders.title`),count:e.cards.length,actions:y`
          ${e.updatedAt?y`<span class="model-providers__updated"
                >${C(`modelProviders.updated`,{time:o(e.updatedAt,{hour:`numeric`,minute:`2-digit`})})}</span
              >`:v}
          <openclaw-tooltip
            .content=${e.refreshing?C(`modelProviders.refreshing`):C(`common.refresh`)}
          >
            <button
              type="button"
              class="btn btn--icon btn--ghost btn--xs model-providers__refresh-button"
              aria-label=${e.refreshing?C(`modelProviders.refreshing`):C(`common.refresh`)}
              ?disabled=${e.refreshing}
              @click=${()=>e.onRefresh()}
            >
              ${S.refresh}
            </button>
          </openclaw-tooltip>
        `},t)}
    ${e.quickAddSupported?Nt(e):v}
    ${e.providerUsageStalled?y`<div class="callout warning" role="status">${C(`usage.providerUsage.stalled`)}</div>`:v}
  `)}function Lt(){return(Lt=e((()=>{_(),x(),xe(),Je(),O(),w(),u(),te(),i(),vt(),wt()})))()}var Rt,$;function zt(){return(zt=e((()=>{le(),ge(),_(),re(),se(),oe(),Be(),x(),O(),Fe(),w(),a(),ve(),m(),Ie(),l(),ne(),Ke(),I(),V(),Ue(),W(),lt(),ut(),Lt(),Rt=`https://docs.openclaw.ai/concepts/model-providers`,$=class extends ee{constructor(...e){super(...e),this.data=null,this.busy={},this.messages={},this.probeResults={},this.probeUnsupported=!1,this.keyEditorProvider=null,this.keyDraft=``,this.pendingLogoutProvider=null,this.addProviderOpen=!1,this.addProviderId=``,this.addProviderKey=``,this.defaultsDraft=null,this.selectedAgentId=``,this.dataClient=null,this.loadClient=null,this.routeDataObserved=!1,this.agentEpoch=0,this.probeEpochs=new Map,this.refreshTask=new he(this,{autoRun:!1,task:([e,t,n],{signal:r})=>!e||!t?fe:Ve(e,{agentId:t,...n?{refresh:!0}:{},signal:r}).then(t=>({client:e,data:t})),onComplete:({client:e,data:t})=>{this.loadClient=null,this.adoptLoadedData(e,t)},onError:()=>{this.loadClient=null}}),this.refreshPolicy=new qe({isLoading:()=>this.loadClient!==null||this.supplemental.usageLoading,reload:()=>this.supplemental.loadUsage(),onIncompleteUsageExhausted:()=>this.requestUpdate()}),this.supplemental=new G(this,{getGateway:()=>this.gateway,getData:()=>this.data,getDataClient:()=>this.dataClient,setData:e=>this.data=e,setDataClient:e=>this.dataClient=e,refreshPolicy:this.refreshPolicy}),this.gateway=new Le(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>this.resetConnectionState(),invalidateRequests:()=>this.invalidateRequests(),ensureInitialData:()=>this.ensureInitialData(),onSnapshot:e=>{e.initial?this.resetConnectionState():e.connectionChanged&&!e.identityChanged&&this.resetConnectionState({preserveVisibleData:!0}),e.becameConnected&&!e.initial&&this.refresh({force:!1})},onPageActivation:()=>this.refreshPolicy.request(`focus`)}),this.subscriptions=new h(this).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t),e=>{!e.state.configSnapshot&&!e.state.configLoading&&e.ensureLoaded().catch(()=>void 0)}).watch(()=>this.context?.overlays,(e,t)=>e.subscribe(t)).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t),()=>this.syncSelectedAgent()).effect(()=>this.context?.agentSelection,e=>e.subscribe(()=>this.syncSelectedAgent()))}disconnectedCallback(){this.subscriptions.clear(),this.refreshPolicy.dispose(),super.disconnectedCallback()}willUpdate(e){if(e.has(`routeData`)&&this.routeData!==void 0){this.routeDataObserved=!0;let e=this.resolveSelectedAgentId();this.setSelectedAgent(e),(this.routeData.agentId??``)===e&&this.gateway.isRouteDataCurrent(this.routeData)?this.adoptLoadedData(this.routeData.client,this.routeData.data):(this.data=null,this.dataClient=null,this.refreshPolicy.resetPayload()),this.ensureInitialData()}}ensureInitialData(){if(!this.context.agents.state.agentsList&&!this.context.agents.state.agentsLoading&&!this.context.agents.state.agentsError&&this.context.agents.ensureList(),!this.routeDataObserved&&this.routeData!==void 0)return;let e=this.gateway.client;!this.gateway.connected||!e||!this.selectedAgentId||this.loadClient!==null||this.data!==null&&this.data.updatedAt!==null&&e===this.dataClient||this.refresh({force:!1})}adoptLoadedData(e,t){this.supplemental.adoptCoreData(e,t)}invalidateRequests(){this.loadClient=null,this.refreshTask.run([null,this.selectedAgentId,!1]),this.supplemental.invalidate()}resetConnectionState(e={}){e.preserveVisibleData||(this.data=null,this.dataClient=null),this.refreshPolicy.resetPayload(),this.resetAgentScopeState(),this.probeEpochs=new Map,this.probeUnsupported=!1,this.defaultsDraft=null}resetAgentScopeState(){this.busy={},this.messages={},this.probeResults={},this.closeKeyEditor(),this.pendingLogoutProvider=null,this.addProviderOpen=!1,this.addProviderId=``,this.addProviderKey=``}isCurrentClient(e,t){return this.gateway.isCurrent({client:e,epoch:t})}resolveSelectedAgentId(){let e=this.context.agentSelection.state.selectedId;return e?t(e):``}setSelectedAgent(e){return e!==this.selectedAgentId&&(this.selectedAgentId=e,this.agentEpoch+=1,this.resetAgentScopeState(),!0)}syncSelectedAgent(){let e=this.resolveSelectedAgentId();this.setSelectedAgent(e)&&(this.invalidateRequests(),this.data=null,this.dataClient=null,this.refreshPolicy.resetPayload(),this.requestUpdate(),this.ensureInitialData())}refresh(e){if(!this.selectedAgentId)return Promise.resolve();let t=this.gateway.client;return!this.gateway.connected||!t?(this.refreshPolicy.markLoadDeferred(),Promise.resolve()):(this.supplemental.beginCoreRefresh(e.force),this.loadClient=t,this.refreshTask.run([t,this.selectedAgentId,e.force]))}mutationBlockedReason(){let e=this.context.gateway.snapshot;return e.phase===`connected`?this.context.runtimeConfig.canPatch===!0?!e.client||!this.selectedAgentId||!this.data?.config?C(`modelProviders.configUnavailable`):null:C(`modelProviders.readOnly.adminRequired`):C(`modelProviders.readOnly.disconnected`)}canMutate(){return this.mutationBlockedReason()===null&&!this.configBusy()}configBusy(){let e=this.context.runtimeConfig.state,t=this.context.overlays.snapshot;return e.configLoading||e.configSaving||e.configApplying||t.updateRunning||t.updateReconciliationPending}setBusy(e,t){let n={...this.busy};t?n[e]=!0:delete n[e],this.busy=n}setMessage(e,t){let n={...this.messages};t?n[e]=t:delete n[e],this.messages=n}clearProbe(e){this.probeEpochs.set(e,(this.probeEpochs.get(e)??0)+1),this.setBusy(`probe:${e}`,!1);let t={...this.probeResults};delete t[e],this.probeResults=t}async patchConfig(e){if(!this.canMutate()||this.busy[e.key])return{ok:!1};let t=this.context.gateway.snapshot.client;if(!t)return{ok:!1};let n=this.gateway.epoch,r=this.agentEpoch;return Xe({runtimeConfig:this.context.runtimeConfig,agentEpoch:r,isCurrentClient:()=>this.isCurrentClient(t,n),isCurrentAgent:()=>this.agentEpoch===r,refreshProviders:()=>this.refresh({force:!0}),setBusy:t=>this.setBusy(e.key,t),setMessage:t=>this.setMessage(e.key,t)},e)}openKeyEditor(e){this.keyEditorProvider=e,this.keyDraft=``,this.setMessage(e,null)}closeKeyEditor(){this.keyEditorProvider=null,this.keyDraft=``}async saveKey(e,t){let n=this.keyDraft.trim();if(!n)return;this.clearProbe(e),this.setMessage(e,null),this.setMessage(`key:${e}`,null);let r=await this.patchConfig({key:`key:${e}`,raw:H(t,n),note:C(`modelProviders.notes.saveKey`,{provider:e}),success:C(`modelProviders.apiKey.saved`)});r.ok&&this.agentEpoch===r.agentEpoch&&(this.setMessage(`key:${e}`,null),this.keyEditorProvider===e&&this.keyDraft.trim()===n&&this.closeKeyEditor(),this.setMessage(e,{kind:`success`,text:C(`modelProviders.apiKey.saved`),...r.warning?{warning:r.warning}:{}}))}async removeKey(e,t){this.clearProbe(e),this.setMessage(e,null),this.setMessage(`key:${e}`,null);let n=await this.patchConfig({key:`key:${e}`,raw:H(t,null),note:C(`modelProviders.notes.removeKey`,{provider:e}),success:C(`modelProviders.apiKey.removed`)});n.ok&&this.agentEpoch===n.agentEpoch&&(this.setMessage(`key:${e}`,null),this.keyEditorProvider===e&&this.closeKeyEditor(),this.setMessage(e,{kind:`success`,text:C(`modelProviders.apiKey.removed`),...n.warning?{warning:n.warning}:{}}))}async probe(e,t){let n=this.context.gateway.snapshot.client,r=`probe:${e}`;if(!n||!this.canMutate()||this.busy[r]||this.probeUnsupported)return;let i=this.gateway.epoch,a=this.selectedAgentId,o=this.agentEpoch,s=(this.probeEpochs.get(e)??0)+1;this.probeEpochs.set(e,s);let c=()=>this.isCurrentClient(n,i)&&this.agentEpoch===o&&this.selectedAgentId===a&&this.probeEpochs.get(e)===s;this.setBusy(r,!0),this.setMessage(e,null);try{let r=[];for(let e of t){if(!c())return;r.push(await n.request(`models.probe`,{provider:e,agentId:a}))}c()&&(this.probeResults={...this.probeResults,[e]:st(e,r)})}catch(t){if(!c())return;ot(t)?(this.probeUnsupported=!0,this.setMessage(e,{kind:`error`,text:C(`modelProviders.probe.unavailable`)})):this.setMessage(e,{kind:`error`,text:F(t)})}finally{c()&&this.setBusy(r,!1)}}async logout(e,t){let n=this.context.gateway.snapshot.client,r=`logout:${e}`;if(!n||!this.canMutate()||this.busy[r])return;let i=this.gateway.epoch,a=this.selectedAgentId,o=this.agentEpoch;this.clearProbe(e),this.setBusy(r,!0),this.setMessage(e,null);try{let r;for(let e of t){if(!this.isCurrentClient(n,i)||this.agentEpoch!==o)return;try{await n.request(`models.authLogout`,{...e,agentId:a})}catch(e){r??=e}}if(!this.isCurrentClient(n,i)||this.agentEpoch!==o||(await this.refresh({force:!0}),!this.isCurrentClient(n,i)||this.agentEpoch!==o))return;if(r){this.setMessage(e,{kind:`error`,text:F(r)});return}this.pendingLogoutProvider=null,this.setMessage(e,{kind:`success`,text:C(`modelProviders.logout.done`)})}catch(t){this.isCurrentClient(n,i)&&this.agentEpoch===o&&this.setMessage(e,{kind:`error`,text:F(t)})}finally{this.isCurrentClient(n,i)&&this.agentEpoch===o&&this.setBusy(r,!1)}}async addProvider(){let e=this.addProviderId,t=this.addProviderKey.trim();if(!e||!t)return;let n=await this.patchConfig({key:`add`,raw:H(e,t),note:C(`modelProviders.notes.addProvider`,{provider:e}),success:C(`modelProviders.add.saved`,{provider:e})});n.ok&&this.agentEpoch===n.agentEpoch&&(this.addProviderId===e&&this.addProviderKey.trim()===t&&(this.addProviderOpen=!!n.warning,n.warning||(this.addProviderId=``),this.addProviderKey=``),this.setMessage(e,{kind:`success`,text:C(`modelProviders.add.saved`,{provider:e}),...n.warning?{warning:n.warning}:{}}))}async saveDefaults(e=this.defaultsDraft){if(!e)return;let t=this.agentEpoch,n=await this.patchConfig({key:`defaults`,raw:at(e),note:C(`modelProviders.notes.defaultModel`),success:C(`modelProviders.defaults.saved`),replacePaths:U});this.agentEpoch===t&&this.defaultsDraft===e&&(!n.ok||!n.warning)&&(this.defaultsDraft=null)}render(){let e=this.context.gateway.snapshot,n=this.context.agents.state,i=n.agentsList?.agents??[],a=n.agentsList?null:n.agentsError,o=i.find(e=>t(e.id)===this.selectedAgentId),s=o?d(o):this.selectedAgentId,c=this.data??Ge,l=nt(c.config),u=this.context.runtimeConfig.state,f=r(u.configForm??u.configSnapshot?.config)??r(c.config)??{},ee=r(r(f.agents)?.defaults),p={...l.defaults,...it(ee)},m=this.defaultsDraft??p,h=e=>{let t={...this.defaultsDraft??p,...e};this.defaultsDraft=t,this.setMessage(`defaults`,null),this.saveDefaults(t)},te=et({...c,providerUsage:c.providerUsage?.ok?c.providerUsage.value:null,configProviderIds:l.providerIds,configApiKeyProviderIds:l.apiKeyProviderIds,configProviderAuthModes:l.providerAuthModes}),g=new Set([...l.providerIds,...c.authStatus?.providers.filter(e=>!!e.apiKey||e.profiles.length>0).map(e=>e.provider)??[]]),ne=_e(e,`models.probe`),_=It({connected:e.phase===`connected`,loading:e.phase===`connected`&&this.data===null&&!a,refreshing:this.loadClient!==null,error:a??c.error??c.catalogError,providerUsageFailed:c.providerUsage?.ok===!1,supplementalLoading:this.supplemental.loading,updatedAt:c.updatedAt,costDays:30,credentialAgentLabel:s,cards:te,configuredModels:tt(c.models,m),defaultModels:m,thinkingLevel:m.thinkingLevel,thinkingOverridden:m.thinkingOverridden,fastMode:m.fastMode,fastModeOverridden:m.fastModeOverridden,configBusy:this.configBusy(),quickAddSupported:c.authStatus?.providerCapabilities!==void 0,unconfiguredProviders:rt(c.authStatus?.providerCapabilities,g),canMutate:this.canMutate(),mutationBlockedReason:this.mutationBlockedReason(),providerUsageStalled:this.refreshPolicy.incompleteUsageExhausted,probeAvailable:!this.probeUnsupported&&ne!==!1,busy:this.busy,messages:this.messages,probeResults:this.probeResults,keyEditorProvider:this.keyEditorProvider,keyDraft:this.keyDraft,pendingLogoutProvider:this.pendingLogoutProvider,addProviderOpen:this.addProviderOpen,addProviderId:this.addProviderId,addProviderKey:this.addProviderKey,onRefresh:()=>void(a?this.context.agents.refreshList():this.refresh({force:!0})),onOpenKeyEditor:e=>this.openKeyEditor(e),onCloseKeyEditor:()=>this.closeKeyEditor(),onKeyDraftChange:e=>this.keyDraft=e,onSaveKey:(e,t)=>void this.saveKey(e,t),onRemoveKey:(e,t)=>void this.removeKey(e,t),onProbe:(e,t)=>void this.probe(e,t),onRequestLogout:e=>this.pendingLogoutProvider=e,onCancelLogout:()=>this.pendingLogoutProvider=null,onLogout:(e,t)=>void this.logout(e,t),onAddProviderToggle:()=>{this.addProviderOpen=!this.addProviderOpen,this.addProviderKey=``,this.setMessage(`add`,null)},onAddProviderIdChange:e=>this.addProviderId=e,onAddProviderKeyChange:e=>this.addProviderKey=e,onAddProvider:()=>void this.addProvider(),onPrimaryChange:e=>{let t=this.defaultsDraft??p;h({primary:e,fallbacks:t.fallbacks.filter(t=>t!==e)})},onFallbackChange:e=>{let t=this.defaultsDraft??p;h({fallbacks:e?[e,...t.fallbacks.slice(1).filter(t=>t!==e)]:[]})},onUtilityChange:e=>h({utilityModel:e}),onThinkingChange:e=>h({thinkingLevel:e,thinkingOverridden:!0}),onThinkingReset:()=>h({thinkingLevel:void 0,thinkingOverridden:!1}),onFastModeChange:e=>h({fastMode:e,fastModeOverridden:!0}),onFastModeReset:()=>h({fastMode:void 0,fastModeOverridden:!1}),onOpenModelSetup:()=>this.context.navigate(`model-setup`)});return y`
      ${Ae({title:ae(`model-providers`),subtitle:y`${C(`modelProviders.subtitle`)}
        ${Me(Rt)}`,actions:y`
          ${ze({agents:i,selection:this.context.agentSelection,allowAll:!1,selectedId:this.selectedAgentId})}
          <button class="btn" @click=${()=>this.context.navigate(`model-setup`)}>
            ${S.settings}<span>${C(`modelProviders.configureModels`)}</span>
          </button>
        `})}
      ${Pe(_)}
    `}},n([de({context:ce,subscribe:!0})],$.prototype,`context`,void 0),n([ie({attribute:!1})],$.prototype,`routeData`,void 0),n([b()],$.prototype,`data`,void 0),n([b()],$.prototype,`busy`,void 0),n([b()],$.prototype,`messages`,void 0),n([b()],$.prototype,`probeResults`,void 0),n([b()],$.prototype,`probeUnsupported`,void 0),n([b()],$.prototype,`keyEditorProvider`,void 0),n([b()],$.prototype,`keyDraft`,void 0),n([b()],$.prototype,`pendingLogoutProvider`,void 0),n([b()],$.prototype,`addProviderOpen`,void 0),n([b()],$.prototype,`addProviderId`,void 0),n([b()],$.prototype,`addProviderKey`,void 0),n([b()],$.prototype,`defaultsDraft`,void 0),n([b()],$.prototype,`selectedAgentId`,void 0),customElements.get(`openclaw-model-providers-page`)||customElements.define(`openclaw-model-providers-page`,$)})))()}zt();
//# sourceMappingURL=model-providers-page-DxTRy504.js.map