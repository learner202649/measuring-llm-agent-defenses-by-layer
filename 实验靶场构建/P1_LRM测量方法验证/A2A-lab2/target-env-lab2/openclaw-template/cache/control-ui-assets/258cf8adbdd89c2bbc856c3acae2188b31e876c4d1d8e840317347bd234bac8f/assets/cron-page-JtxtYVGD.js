import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{$t as t,nn as n,on as r,or as i,rn as a,sn as o}from"./control-ui-foundation-M1OpanaA.js";import{Ea as s,Gs as c,Ks as l,Ta as u,U as d,_ as f,b as p,cc as m,ds as h,fl as ee,fs as g,g as te,ir as ne,ka as re,sc as ie,u as _,ul as ae,us as oe,vr as se,w as ce,y as v,yr as le}from"./control-ui-core-D2lsfrpx.js";import{G as y,I as ue,K as b,Q as de,R as x,Y as S,h as fe,i as pe,it as C,m as me,n as he,ot as ge}from"./lit-runtime-CHxyeUhy.js";import{En as _e,Qt as ve,Tn as ye,Zt as be,_ as xe,fn as Se,g as Ce}from"./control-ui-core-Dt2sK6xA.js";import{$t as we,Qt as Te,Xt as Ee,Zt as w,cn as T,on as De,rn as E,rt as Oe}from"./control-ui-core-BgobXtG8.js";import{Hr as ke,Vr as Ae}from"./control-ui-boot-shared-B3N5J7_O.js";import{$r as je,In as Me,Io as Ne,Pn as Pe,Qr as Fe,Si as Ie,Xr as Le,Yr as Re,Zr as ze,_i as D,_n as Be,ai as Ve,ci as He,di as Ue,ei as We,fi as Ge,ga as Ke,gi as qe,gn as Je,hi as Ye,ii as O,li as Xe,mi as Ze,ni as Qe,oi as k,pi as $e,ri as et,si as tt,ti as nt,ui as rt,va as it,vi as at,xi as ot}from"./control-ui-boot-shared-CyyQkA2b.js";import{Xr as st}from"./control-ui-boot-shared-CFTqIeXB.js";import{T as A}from"./control-ui-boot-shared-B9XsD0a0.js";import{Bt as ct,Et as j,Ft as lt,Ht as ut,It as dt,Lt as ft,Ut as pt,_n as mt,gn as ht,zt as M}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as gt,t as _t}from"./channel-picker-BG15WDJ0.js";import{n as vt,t as yt}from"./select-picker-CqA3Ew83.js";import{v as bt}from"./control-ui-boot-new-BAGqfv4I.js";import{n as xt,t as St}from"./hub-tabs-BLAttFEK.js";import{n as Ct,t as wt}from"./settings-workspace-BrhS_ik_.js";import{n as Tt,t as Et}from"./gateway-page-controller-5V_f4InG.js";import{n as Dt,t as Ot}from"./model-picker-CohrEctW.js";import{n as kt,t as At}from"./cron-jobs-pagination-BsW21zcd.js";import{n as jt,s as Mt}from"./presenter-CJE-Am7-.js";import{n as Nt,t as Pt}from"./agent-scope-control-Rb9G4NJI.js";function Ft(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch{return``}}function It(){try{return Intl.supportedValuesOf?.(`timeZone`)??[]}catch{return[]}}function Lt(e){let t=new Set;return e.map(e=>e.trim()).filter(e=>!e||t.has(e)?!1:(t.add(e),!0))}function Rt(e,t=Ft(),n=It()){return Lt([t,`UTC`,...e.map(e=>e.schedule.kind===`cron`&&typeof e.schedule.tz==`string`?e.schedule.tz:``),...r(n.map(e=>e.trim()).filter(Boolean))])}function zt(){return(zt=e((()=>{t()})))()}function Bt(e){let t=ie(e.runtimeConfig),r=e.cron.cronForm.deliveryChannel.trim()||`last`,i=new Set((e.agentsList?.agents??[]).filter(e=>e.kind===`system`).map(e=>e.id.trim())),a=n([...l(e.agentsList?.agents??[]).map(e=>e.id.trim()),...e.cron.cronJobs.map(e=>typeof e.agentId==`string`&&!i.has(e.agentId.trim())?e.agentId.trim():``)]),o=n([...e.modelSuggestions,...Ue(t),...e.cron.cronJobs.map(e=>{let t=nt(e);return t?.kind===`agentTurn`&&typeof t.model==`string`?t.model.trim():``})]),s=n(e.cron.cronJobs.map(e=>e.delivery?.to)),c=(r===`last`?Object.values(e.channels.channelsSnapshot?.channelAccounts??{}).flat():e.channels.channelsSnapshot?.channelAccounts?.[r]??[]).flatMap(e=>[e.accountId,e.name]).filter(e=>typeof e==`string`).map(e=>e.trim()).filter(Boolean);return{agentSuggestions:a,modelSuggestions:o,timezoneSuggestions:Rt(e.cron.cronJobs),accountTargets:c,deliveryToSuggestions:e.cron.cronForm.deliveryMode===`webhook`?s.filter(e=>/^https?:\/\//i.test(e)):s}}var Vt;function Ht(){return(Ht=e((()=>{t(),c(),m(),et(),zt(),Vt=[`off`,`minimal`,`low`,`medium`,`high`]})))()}function Ut(e){let t=new URLSearchParams(e),n=t.get(`job`)?.trim()||null;return{jobId:n,runId:n&&t.get(`run`)?.trim()||null}}function Wt(e,t){if(t.runId===e)return!0;let n=Gt.exec(e);return n!==null&&n[1]===t.jobId&&t.runAtMs===Number(n[2])}var Gt;function N(){return(N=e((()=>{Gt=/^cron:(.+):(\d+)$/u})))()}function P(e){let t=e.tabs;return t?xt({id:t.id,active:e.value,tabs:e.options.map(e=>({value:e.value,label:e.label,testId:e.testId})),ariaLabel:e.ariaLabel??``,panelId:t.panelId,className:`cron-tabs`,variant:t.variant,onSelect:e.onChange}):ct({value:e.value,options:e.options,ariaLabel:e.ariaLabel,onChange:t=>e.onChange(t)})}function Kt(){return(Kt=e((()=>{St(),j()})))()}function F(e,t,n,r){return{id:e,emoji:t,nameKey:`cron.suggestions.ideas.${e}.name`,taglineKey:`cron.suggestions.ideas.${e}.tagline`,promptKey:`cron.suggestions.ideas.${e}.prompt`,scheduleKey:n,schedule:r}}function qt(e){return{name:T(e.nameKey),payloadText:T(e.promptKey),payloadKind:`agentTurn`,sessionTarget:`isolated`,wakeMode:`now`,deleteAfterRun:!1,enabled:!0,...e.schedule}}var I,L,Jt,Yt,Xt;function Zt(){return(Zt=e((()=>{E(),I={scheduleKind:`cron`,cronExpr:`0 9 * * 1-5`},L={scheduleKind:`cron`,cronExpr:`0 8 * * *`},Jt={scheduleKind:`cron`,cronExpr:`0 9 * * 1`},Yt={scheduleKind:`every`,everyAmount:`1`,everyUnit:`hours`},Xt=[F(`repoPulse`,`🐙`,`cron.suggestions.schedules.weekdayMornings`,I),F(`standupGhostwriter`,`👻`,`cron.suggestions.schedules.weekdayMornings`,I),F(`hackerNewsScout`,`🔭`,`cron.suggestions.schedules.everyMorning`,L),F(`dependencyRadar`,`🛰️`,`cron.suggestions.schedules.weekly`,Jt),F(`watchdog`,`🦉`,`cron.suggestions.schedules.hourly`,Yt),F(`polyglotMinute`,`🗣️`,`cron.suggestions.schedules.everyMorning`,L)]})))()}function R(e,t){return S`
    <div class="cron-condition-activity__metric">
      <dt>${e}</dt>
      <dd>${t}</dd>
    </div>
  `}function Qt(e){let t=p(e.lastCheckedAtMs,{fallback:T(`cron.runs.notChecked`)}),n=p(e.lastFiredAtMs,{fallback:T(`cron.runs.neverFired`)});return S`
    <div class="cron-condition-activity" data-test-id="cron-condition-activity">
      <div class="cron-condition-activity__intro">
        <div class="settings-row__title">
          <span class="cron-condition-activity__icon" aria-hidden="true">${w(`gitBranch`)}</span>
          ${T(`cron.runs.conditionActivity`)}
        </div>
        <div class="settings-row__desc">${T(`cron.runs.conditionActivityHint`)}</div>
      </div>
      <dl class="cron-condition-activity__metrics">
        ${R(T(`cron.runs.checks`),String(e.checkCount))}
        ${R(T(`cron.runs.lastChecked`),t)}
        ${R(T(`cron.runs.lastFired`),n)}
      </dl>
    </div>
  `}function $t(e){if(e.checkCount===0)return T(`cron.runs.emptyConditionUnchecked`);let t=e.checkCount===1?`cron.runs.emptyConditionHintOne`:`cron.runs.emptyConditionHint`;return T(t,{count:String(e.checkCount)})}function en(){return[{value:`ok`,label:T(`cron.runs.runStatusOk`)},{value:`error`,label:T(`cron.runs.runStatusError`)},{value:`skipped`,label:T(`cron.runs.runStatusSkipped`)}]}function tn(){return[{value:`delivered`,label:T(`cron.runs.deliveryDelivered`)},{value:`not-delivered`,label:T(`cron.runs.deliveryNotDelivered`)},{value:`unknown`,label:T(`cron.runs.deliveryUnknown`)},{value:`not-requested`,label:T(`cron.runs.deliveryNotRequested`)}]}function nn(e,t,n){let r=new Set(e);return n?r.add(t):r.delete(t),Array.from(r)}function rn(e,t){return e.length===0?t:e.length<=2?e.join(`, `):`${e[0]} +${e.length-1}`}function an(e){let t=e.options.filter(t=>e.selected.includes(t.value)).map(e=>e.label),n=t.length>2?`${e.summary} (${new Intl.ListFormat(De.getLocale(),{style:`long`,type:`conjunction`}).format(t)})`:e.summary;return S`
    <div class="cron-filter-dropdown" data-filter=${e.id}>
      <wa-dropdown
        class="cron-filter-dropdown__details"
        placement="bottom-start"
        @wa-select=${t=>{let n=t.detail.item.value;if(n===`${B}clear`){e.onClear();return}if(n?.startsWith(z)){t.preventDefault();let r=n.slice(7);e.onToggle(r,!e.selected.includes(r))}}}
      >
        <button
          slot="trigger"
          type="button"
          class="btn btn--sm cron-filter-dropdown__trigger ${e.selected.length>0?`active`:``}"
          title=${e.title}
          aria-label=${`${e.title} ${n}`}
        >
          <span>${e.summary}</span>
          ${w(`chevronDown`)}
        </button>
        ${e.options.map(t=>S`
            <wa-dropdown-item
              class="cron-filter-dropdown__option"
              type="checkbox"
              value=${`${z}${t.value}`}
              .checked=${e.selected.includes(t.value)}
            >
              ${t.label}
            </wa-dropdown-item>
          `)}
        <div class="session-menu__separator" role="separator"></div>
        <wa-dropdown-item value=${`${B}clear`}>
          ${T(`cron.runs.clear`)}
        </wa-dropdown-item>
      </wa-dropdown>
    </div>
  `}function on(e){let t=e.runs.toSorted((t,n)=>e.runsSortDir===`asc`?t.ts-n.ts:n.ts-t.ts),n=e.runsQuery.trim().length>0||e.runsStatuses.length>0||e.runsDeliveryStatuses.length>0,r=en(),i=tn(),a=r.filter(t=>e.runsStatuses.includes(t.value)).map(e=>e.label),o=i.filter(t=>e.runsDeliveryStatuses.includes(t.value)).map(e=>e.label),s=rn(a,T(`cron.runs.allStatuses`)),c=rn(o,T(`cron.runs.allDelivery`)),l=e.runsSortDir===`asc`?T(`cron.runs.oldestFirst`):T(`cron.runs.newestFirst`);return S`
    <div class="cron-runs">
      ${e.conditionActivity?Qt(e.conditionActivity):b}
      <div class="cron-run-filters">
        <div class="cron-search-box cron-run-filter-search">
          <span class="cron-search-box__icon" aria-hidden="true">${w(`search`)}</span>
          <input
            type="search"
            class="settings-input"
            .value=${e.runsQuery}
            aria-label=${T(`cron.runs.searchRuns`)}
            placeholder=${T(`cron.runs.searchPlaceholder`)}
            @input=${t=>e.onRunsFiltersChange({cronRunsQuery:t.target.value})}
          />
        </div>
        ${an({id:`status`,title:T(`cron.runs.status`),summary:s,options:r,selected:e.runsStatuses,onToggle:(t,n)=>{let r=nn(e.runsStatuses,t,n);e.onRunsFiltersChange({cronRunsStatuses:r})},onClear:()=>{e.onRunsFiltersChange({cronRunsStatuses:[]})}})}
        ${an({id:`delivery`,title:T(`cron.runs.delivery`),summary:c,options:i,selected:e.runsDeliveryStatuses,onToggle:(t,n)=>{let r=nn(e.runsDeliveryStatuses,t,n);e.onRunsFiltersChange({cronRunsDeliveryStatuses:r})},onClear:()=>{e.onRunsFiltersChange({cronRunsDeliveryStatuses:[]})}})}
        <div class="cron-filter-dropdown">
          <wa-dropdown
            class="cron-filter-dropdown__details"
            placement="bottom-start"
            @wa-select=${t=>{let n=t.detail.item.value;(n===`asc`||n===`desc`)&&e.onRunsFiltersChange({cronRunsSortDir:n})}}
          >
            <button
              slot="trigger"
              type="button"
              class="btn btn--sm cron-filter-dropdown__trigger cron-run-sort"
              aria-label=${`${T(`cron.jobs.sort`)} ${l}`}
            >
              <span>${l}</span>
              ${w(`chevronDown`)}
            </button>
            <wa-dropdown-item value="desc" aria-current=${String(e.runsSortDir===`desc`)}>
              ${T(`cron.runs.newestFirst`)}
              <span slot="details" aria-hidden="true">
                ${e.runsSortDir===`desc`?w(`check`):b}
              </span>
            </wa-dropdown-item>
            <wa-dropdown-item value="asc" aria-current=${String(e.runsSortDir===`asc`)}>
              ${T(`cron.runs.oldestFirst`)}
              <span slot="details" aria-hidden="true">
                ${e.runsSortDir===`asc`?w(`check`):b}
              </span>
            </wa-dropdown-item>
          </wa-dropdown>
        </div>
      </div>
      ${t.length===0?n?S`<div class="muted cron-runs__empty">${T(`cron.runs.noMatching`)}</div>`:S`
              <div class="cron-empty-state">
                <div class="cron-empty-state__title">
                  ${e.conditionActivity?T(`cron.runs.emptyConditionTitle`):T(`cron.runs.emptyTitle`)}
                </div>
                <div class="cron-empty-state__copy">
                  ${e.conditionActivity?$t(e.conditionActivity):T(`cron.runs.emptyHint`)}
                </div>
              </div>
            `:S`
            <div class="cron-runs__list">
              ${t.map(t=>un(t,e.agentId,e.basePath,e.highlightedRunId,e.onNavigateToChat))}
            </div>
          `}
      ${e.runsHasMore?S`
            <button
              class="btn btn--sm cron-load-more"
              ?disabled=${e.runsLoadingMore}
              @click=${e.onLoadMoreRuns}
            >
              ${e.runsLoadingMore?T(`cron.list.loading`):T(`cron.runs.loadMore`)}
            </button>
          `:b}
    </div>
  `}function sn(e,t=Date.now()){let n=p(e);return T(e>t?`cron.runEntry.next`:`cron.runEntry.due`,{rel:n})}function cn(e){switch(e){case`ok`:return T(`cron.runs.runStatusOk`);case`error`:return T(`cron.runs.runStatusError`);case`skipped`:return T(`cron.runs.runStatusSkipped`);default:return T(`cron.runs.runStatusUnknown`)}}function ln(e){switch(e){case`delivered`:return T(`cron.runs.deliveryDelivered`);case`not-delivered`:return T(`cron.runs.deliveryNotDelivered`);case`not-requested`:return T(`cron.runs.deliveryNotRequested`);default:return T(`cron.runs.deliveryUnknown`)}}function un(e,t,n,r,i){let a=typeof e.sessionKey==`string`&&e.sessionKey.trim().length>0?re({face:`chat`,sessionKey:e.sessionKey,fallbackAgentId:t,basePath:n}).href:null,o=cn(e.status??`unknown`),s=ln(e.deliveryStatus??`not-requested`),c=e.usage,l=c&&typeof c.total_tokens==`number`?`${_(c.total_tokens)} ${T(`usage.metrics.tokens`)}`:c&&typeof c.input_tokens==`number`&&typeof c.output_tokens==`number`?`${_(c.input_tokens)} in / ${_(c.output_tokens)} out`:null,u=e.summary||h(e.error)||T(`cron.runEntry.noSummary`),p=!!e.error&&!!e.summary,m=h(e.deliverySuppressionReason),ee=[s,m?T(`cron.runEntry.deliverySuppression`,{reason:m}):null,e.model,e.provider,l].filter(Boolean),g=!!(r&&Wt(r,e));return S`
    <div class="cron-run-entry ${g?`cron-run-entry--highlighted`:``}">
      <div class="cron-run-entry__header">
        <div class="cron-run-entry__main">
          <div class="cron-run-entry__title">
            ${e.jobName??e.jobId}
            <span class="muted"> · ${o}</span>
          </div>
          <div class="cron-run-entry__facts muted">${ee.join(` · `)}</div>
        </div>
        <div class="cron-run-entry__meta">
          <div>${v(e.ts)}</div>
          ${typeof e.runAtMs==`number`?S`<div class="muted">${T(`cron.runEntry.runAt`)} ${v(e.runAtMs)}</div>`:b}
          <div class="muted">
            ${typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)?te(e.durationMs)??f(e.durationMs,T(`common.na`)):T(`common.na`)}
          </div>
          ${typeof e.nextRunAtMs==`number`?S`<div class="muted">${sn(e.nextRunAtMs)}</div>`:b}
          ${a?S`<div>
                <a
                  class="session-link"
                  href=${a}
                  @click=${t=>{d(t)&&i&&e.sessionKey&&(t.preventDefault(),i(e.sessionKey))}}
                  >${T(`cron.runEntry.openRunChat`)}</a
                >
              </div>`:b}
          ${p?S`<div class="muted">${h(e.error)}</div>`:b}
          ${e.deliveryError?S`<div class="muted">${h(e.deliveryError)}</div>`:b}
        </div>
      </div>
      <div class="cron-run-entry__body chat-text">
        ${pe(Be(u))}
      </div>
    </div>
  `}var z,B;function dn(){return(dn=e((()=>{y(),he(),we(),Oe(),Je(),E(),g(),ce(),u(),N(),z=`option:`,B=`command:`})))()}function fn(e){return[{value:`last`,label:`last`,kind:`neutral`},...o(e.channels.filter(Boolean)).map(t=>({value:t,label:e.channelMeta?.find(e=>e.id===t)?.label||e.channelLabels?.[t]||t}))]}function V(e,t){let n=o(a(t));return n.length===0?b:S`<datalist id=${e}>
        ${n.map(e=>S`<option value=${e}></option> `)}
      </datalist>`}function H(e){return`cron-error-${e}`}function U(e){return`cron-${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}`}function pn(e,t,n){return e===`payloadText`&&t.payloadKind===`systemEvent`?T(`cron.form.mainTimelineMessage`):T(e===`deliveryTo`&&n===`webhook`?`cron.form.webhookUrl`:Kn[e])}function mn(e,t,n){return Object.keys(Kn).flatMap(r=>{let i=e[r];return i?[{key:r,label:pn(r,t,n),message:i,inputId:U(r)}]:[]})}function hn(e){let t=document.getElementById(e);t instanceof HTMLElement&&(typeof t.scrollIntoView==`function`&&t.scrollIntoView({block:`center`,behavior:st()}),t.focus())}function gn(e,t){return e?S`<div id=${x(t)} class="cron-help cron-error">${T(e)}</div>`:b}function _n(e){return S`
    ${e}
    <span class="cron-required-marker" aria-hidden="true">*</span>
    <span class="cron-required-sr">${T(`cron.form.requiredSr`)}</span>
  `}function W(e){let t=e.wide?`cron-control cron-control--wide`:`cron-control`,n=e.error?S`<div class=${t}>
        ${e.control}${gn(e.error,e.errorId)}
      </div>`:S`<div class=${t}>${e.control}</div>`;return S`
    <div class=${e.stacked?`settings-row settings-row--stacked`:`settings-row`}>
      <label class="settings-row__text" for=${x(e.controlId||void 0)}>
        <span class="settings-row__title">
          ${e.required?_n(e.label):e.label}
        </span>
        ${e.help?S`<span class="settings-row__desc">${e.help}</span>`:b}
      </label>
      <div class="settings-row__control">${n}</div>
    </div>
  `}function G(e,t,n){let r=n.errorKey?e.fieldErrors[n.errorKey]:void 0,i=r&&n.errorKey&&n.describeError!==!1?H(n.errorKey):void 0;return S`
    <input
      id=${U(t)}
      class=${n.mono?`settings-input mono`:`settings-input`}
      type=${x(n.type)}
      aria-required=${x(n.required?`true`:void 0)}
      .value=${e.form[t]}
      list=${x(n.list)}
      ?disabled=${n.disabled??!1}
      aria-invalid=${x(n.errorKey?r?`true`:`false`:void 0)}
      aria-describedby=${x(i)}
      placeholder=${x(n.placeholder)}
      @input=${n=>e.onFormChange({[t]:n.currentTarget.value})}
    />
  `}function K(e,t,n){let r=n.errorKey;return W({label:n.label,controlId:U(t),required:n.required,help:n.help,error:r?e.fieldErrors[r]:void 0,errorId:r?H(r):void 0,control:G(e,t,n)})}function q(e,t,n){let r=n.value??e.form[t];return(n.channel?gt:vt)({id:n.standalone?void 0:U(t),label:n.label,value:n.channel?r||`last`:r,options:n.options,disabled:n.disabled,onChange:n=>e.onFormChange({[t]:n})})}function J(e,t,n){return W({label:n.label,controlId:U(t),help:n.help,control:q(e,t,n)})}function Y(e,t,n){return pt({title:n.label,description:n.help,checked:e.form[t],onChange:n=>e.onFormChange({[t]:n})})}function vn(e){let t=e.editingJob?`job`:e.createOpen?`create`:`overview`;return S`
    ${t===`overview`?bn(e):Nn(e,t)}
    ${V(`cron-agent-suggestions`,e.agentSuggestions)}
    ${V(`cron-thinking-suggestions`,e.thinkingSuggestions)}
    ${V(`cron-tz-suggestions`,e.timezoneSuggestions)}
    ${V(`cron-delivery-to-suggestions`,e.deliveryToSuggestions)}
    ${V(`cron-delivery-account-suggestions`,e.accountSuggestions)}
  `}function yn(e){return e.canManage?b:S`<div class="cron-admin-note" role="note">
        <span aria-hidden="true">${w(`lock`)}</span>
        <span>${T(`cron.adminRequired`)}</span>
      </div>`}function bn(e){let t=e.jobsScheduleKindFilter!==`all`||e.jobsLastStatusFilter!==`all`||e.jobsTriggerFilter!==`all`||e.jobsSortBy!==`nextRunAtMs`||e.jobsSortDir!==`asc`,n=t||e.jobsQuery.trim().length>0||e.jobsEnabledFilter!==`all`,r=!e.loading&&e.hasLoaded&&!e.listError&&!e.error&&e.jobsTotal===0&&!n&&e.canManage,i=[S`
      <div class="cron-overview-header">
        ${yn(e)}
        ${e.status&&!e.status.enabled?S`
              <div class="cron-error-banner" data-test-id="cron-scheduler-banner">
                <strong>${T(`cron.list.schedulerOff`)}</strong>
                ${T(`cron.runNotStarted.stopped`)}
              </div>
            `:b}
        ${e.listError?S`<div class="cron-error-banner" role="alert">${e.listError}</div>`:b}
        ${e.error?S`<div class="cron-error-banner" role="alert">${e.error}</div>`:b}
        ${Sn(e,t)}
      </div>
    `,S`
      <div
        id="cron-list-panel"
        class="cron-tab-panel"
        role="tabpanel"
        aria-labelledby=${`cron-list-tab-${e.listTab===`activity`?`activity`:e.jobsEnabledFilter}`}
      >
        ${e.listTab===`activity`?M({},S`<div class="cron-activity">${on(e)}</div>`):[M({},wn(e,n)),r?Mn(e):b]}
      </div>
    `];return S`
    <section class="cron-page" data-panel-mode="overview">
      ${lt(i,{wide:!0})}
    </section>
  `}function xn(e){return P({value:e.listTab===`activity`?`activity`:e.jobsEnabledFilter,options:[...qn.map(e=>({value:e.value,label:T(e.labelKey),testId:`cron-tab-${e.value}`})),{value:`activity`,label:T(`cron.list.activityTab`),testId:`cron-list-tab-activity`}],ariaLabel:T(`cron.list.viewLabel`),tabs:{id:`cron-list`,panelId:`cron-list-panel`},onChange:t=>{if(t===`activity`){e.onListTabChange(`activity`);return}e.onListTabChange(`tasks`),t!==e.jobsEnabledFilter&&e.onJobsFiltersChange({cronJobsEnabledFilter:t})}})}function Sn(e,t){return S`
    <div class="cron-toolbar">
      ${e.listTab===`tasks`?S`
            <div class="cron-toolbar__filters">
              <div class="cron-search-box">
                <span class="cron-search-box__icon" aria-hidden="true">${w(`search`)}</span>
                <input
                  type="search"
                  class="settings-input"
                  .value=${e.jobsQuery}
                  aria-label=${T(`cron.list.searchPlaceholder`)}
                  placeholder=${T(`cron.list.searchPlaceholder`)}
                  @input=${t=>e.onJobsFiltersChange({cronJobsQuery:t.target.value})}
                />
              </div>
              ${Cn(e,t)}
            </div>
          `:b}
      <div class="cron-toolbar__primary">
        ${xn(e)}
        <div class="cron-toolbar__actions">
          <button
            type="button"
            class="btn btn--sm btn--ghost cron-refresh ${e.loading?`cron-refresh--loading`:``}"
            ?disabled=${e.loading}
            title=${e.loading?T(`cron.list.refreshing`):T(`cron.list.refresh`)}
            aria-label=${T(`cron.list.refresh`)}
            @click=${e.onRefresh}
          >
            ${w(`refresh`)}
          </button>
          ${e.canManage?S`
                <button
                  type="button"
                  class="btn primary btn--sm cron-new-task"
                  data-test-id="cron-new-task"
                  @click=${()=>e.onOpenCreate()}
                >
                  ${w(`plus`)} ${T(`cron.list.newTask`)}
                </button>
              `:b}
        </div>
      </div>
    </div>
  `}function X(e,t,n){return S`
    <label class="field">
      <span>${n.label}</span>
      <select
        class="settings-select"
        data-test-id=${x(n.testId)}
        .value=${n.value}
        @change=${n=>e.onJobsFiltersChange({[t]:n.currentTarget.value})}
      >
        ${n.options.map(({value:e,label:t})=>S`<option value=${e} ?selected=${e===n.value}>${t}</option>`)}
      </select>
    </label>
  `}function Cn(e,t){return S`
    <button
      id="cron-jobs-filter-trigger"
      type="button"
      class="btn btn--sm cron-filter-popover__trigger ${t?`active`:``}"
      title=${T(`cron.list.filters`)}
      aria-label=${T(`cron.list.filters`)}
      aria-haspopup="dialog"
      aria-expanded="false"
    >
      ${w(`listFilter`)}
    </button>
    <wa-popover
      class="cron-filter-popover"
      for="cron-jobs-filter-trigger"
      placement="bottom-end"
      without-arrow
      @wa-show=${e=>{e.currentTarget.previousElementSibling?.setAttribute(`aria-expanded`,`true`)}}
      @wa-hide=${e=>{e.currentTarget.previousElementSibling?.setAttribute(`aria-expanded`,`false`)}}
    >
      <div class="cron-filter-popover__panel">
        ${X(e,`cronJobsScheduleKindFilter`,{label:T(`cron.jobs.schedule`),value:e.jobsScheduleKindFilter,testId:`cron-jobs-schedule-filter`,options:Object.entries(Jn).map(([e,t])=>({value:e,label:T(t)}))})}
        ${X(e,`cronJobsLastStatusFilter`,{label:T(`cron.jobs.lastRun`),value:e.jobsLastStatusFilter,testId:`cron-jobs-last-status-filter`,options:[{value:`all`,label:T(`cron.jobs.all`)},{value:`ok`,label:T(`cron.runs.runStatusOk`)},{value:`error`,label:T(`cron.runs.runStatusError`)},{value:`skipped`,label:T(`cron.runs.runStatusSkipped`)},{value:`unknown`,label:T(`cron.runs.runStatusUnknown`)}]})}
        ${X(e,`cronJobsTriggerFilter`,{label:T(`cron.jobs.condition`),value:e.jobsTriggerFilter,testId:`cron-jobs-trigger-filter`,options:[{value:`all`,label:T(`cron.jobs.all`)},{value:`conditional`,label:T(`cron.jobs.conditional`)},{value:`unconditional`,label:T(`cron.jobs.unconditional`)}]})}
        ${X(e,`cronJobsSortBy`,{label:T(`cron.jobs.sort`),value:e.jobsSortBy,options:[{value:`nextRunAtMs`,label:T(`cron.jobs.nextRun`)},{value:`updatedAtMs`,label:T(`cron.jobs.recentlyUpdated`)},{value:`name`,label:T(`cron.jobs.name`)}]})}
        ${X(e,`cronJobsSortDir`,{label:T(`cron.jobs.direction`),value:e.jobsSortDir,options:[{value:`asc`,label:T(`cron.jobs.ascending`)},{value:`desc`,label:T(`cron.jobs.descending`)}]})}
        <button
          class="btn btn--sm"
          data-test-id="cron-jobs-filters-reset"
          ?disabled=${!t}
          @click=${e.onJobsFiltersReset}
        >
          ${T(`cron.jobs.reset`)}
        </button>
      </div>
    </wa-popover>
  `}function wn(e,t){let n=e.loading&&!e.hasLoaded,r=e.loading||e.jobsLoadingMore,i=e.jobs.toSorted((e,t)=>Number(Re(t))-Number(Re(e)));return S`
    <div
      class="cron-table ${e.canManage?``:`cron-table--read-only`}"
      aria-busy=${r?`true`:b}
    >
      <div class="cron-table__head">
        <span>${T(`cron.jobs.name`)}</span>
        <span>${T(`cron.jobs.schedule`)}</span>
        <span>${T(`cron.jobs.nextRun`)}</span>
        <span>${T(`cron.jobs.lastRun`)}</span>
        ${e.canManage?S`<span aria-hidden="true"></span>`:b}
      </div>
      ${i.length===0?n?S`
              <div
                class="cron-empty-state"
                role="status"
                aria-live="polite"
                data-test-id="cron-jobs-loading"
              >
                <div class="cron-empty-state__title">${T(`cron.list.loading`)}</div>
              </div>
            `:e.hasLoaded?S`
                <div class="cron-empty-state">
                  <div class="cron-empty-state__title">
                    ${T(t?`cron.list.noMatching`:`cron.list.emptyTitle`)}
                  </div>
                  ${t?b:S`<div class="cron-empty-state__copy">${T(`cron.list.emptyHint`)}</div>`}
                </div>
              `:b:fe(i,e=>e.id,t=>Tn(t,e))}
      ${kt({jobsShown:e.jobs.length,jobsTotal:e.jobsTotal,hasMore:e.jobsHasMore,loading:e.loading,loadingMore:e.jobsLoadingMore,onLoadMore:e.onLoadMoreJobs})}
    </div>
  `}function Tn(e,t){let n=e.description?.trim(),r=A(e.payload.kind),i=e.state?.nextRunAtMs,a=typeof i==`number`&&Number.isFinite(i),o=Le(e)?S`<span class="cron-table__running">${T(`cron.runs.runStatusRunning`)}</span>`:a?p(i):T(`common.na`);return S`
    <div
      class="cron-table__row ${e.enabled?``:`cron-table__row--paused`}"
      data-test-id=${`cron-row-${e.id}`}
      @click=${()=>t.onSelectJob(e)}
    >
      <button type="button" class="cron-table__name">
        ${En(e)}
        <span class="cron-table__name-copy">
          <span class="cron-table__name-line">
            <span class="cron-table__name-text">${e.name}</span>
            ${e.trigger?Dn():b}
          </span>
          ${n||!e.enabled?S`
                <span class="cron-table__name-meta">
                  ${n?S`
                        <span
                          class="cron-table__description"
                          data-test-id=${`cron-row-description-${e.id}`}
                          title=${`${T(`cron.form.description`)}: ${n}`}
                          >${n}</span
                        >
                      `:b}
                  ${n&&!e.enabled?S`<span class="cron-table__meta-separator" aria-hidden="true">·</span>`:b}
                  ${e.enabled?b:On(e)}
                </span>
              `:b}
        </span>
      </button>
      ${Z(`cron-table__schedule`,T(`cron.jobs.schedule`),jt(e))}
      ${Z(`cron-table__next`,T(`cron.jobs.nextRun`),o)}
      ${Z(`cron-table__last`,T(`cron.jobs.lastRun`),An(e))}
      ${t.canManage?S`
            <span class="cron-table__actions" @click=${e=>e.stopPropagation()}>
              <button
                type="button"
                class="btn btn--sm btn--ghost cron-row-run"
                data-test-id=${`cron-row-run-${e.id}`}
                title=${T(`cron.actions.runNowJob`,{name:e.name})}
                aria-label=${T(`cron.actions.runNowJob`,{name:e.name})}
                ?disabled=${t.busy}
                @click=${()=>t.onRun(e,`force`)}
              >
                ${w(`play`)}
              </button>
              ${r?b:Fn(t,e,{compact:!0,testId:`cron-row-toggle-${e.id}`})}
              ${jn(t,e)}
            </span>
          `:b}
    </div>
  `}function Z(e,t,n){return S`<span class="cron-table__cell ${e}">
    <span class="cron-table__cell-label">${t}</span>
    <span class="cron-table__cell-value">${n}</span>
  </span>`}function En(e){let t=e.state?.autoDisabled,n=Le(e)?{className:`cron-table__state--running`,iconName:`loader`,label:T(`cron.runs.runStatusRunning`)}:t?{className:`cron-table__state--error`,iconName:`lock`,label:kn(e)}:Re(e)?{className:`cron-table__state--error`,iconName:`alertTriangle`,label:T(`cron.runs.runStatusError`)}:e.enabled?{className:`cron-table__state--active`,iconName:null,label:T(`cron.detail.active`)}:{className:`cron-table__state--paused`,iconName:`pause`,label:T(`cron.list.paused`)};return S`<span
    class="cron-table__state ${n.className}"
    role="img"
    aria-label=${n.label}
    title=${n.label}
    >${n.iconName?w(n.iconName):S`<span class="cron-table__state-dot"></span>`}</span
  >`}function Dn(){let e=T(`cron.form.triggerConfigured`);return S`<span class="cron-trigger-icon" role="img" aria-label=${e} title=${e}
    >${w(`gitBranch`)}</span
  >`}function On(e){if(!e.state?.autoDisabled)return S`<span class="muted cron-table__paused-note">${T(`cron.list.paused`)}</span>`;let t=kn(e),n=e.state?.lastError?.trim();return S`<span
    class="cron-table__paused-note cron-table__auto-disabled"
    data-test-id=${`cron-row-auto-disabled-${e.id}`}
    title=${n?h(n):t}
    >${t}</span
  >`}function kn(e){let t=e.state?.autoDisabled;return t?T(t.reason===`schedule-errors`?`cron.list.autoDisabledScheduleErrors`:`cron.list.autoDisabledRunFailures`,{count:String(t.consecutiveErrors)}):T(`cron.list.paused`)}function An(e){let t=ze(e),n=e.state?.lastRunAtMs,r=typeof n==`number`&&Number.isFinite(n)?p(n):null;if(t===`unknown`||!r)return S`<span class="muted">${T(`common.na`)}</span>`;let i=t===`ok`?S`<span class="cron-last-glyph cron-last-glyph--ok">${w(`check`)}</span>`:t===`error`?S`<span class="cron-last-glyph cron-last-glyph--error">${w(`x`)}</span>`:S`<span class="cron-last-glyph">${w(`cornerDownRight`)}</span>`,a=cn(t);return S`
    <span class="cron-table__last-run" role="img" aria-label=${a} title=${a}>
      ${i}
      <span class="cron-table__last-time">${r}</span>
    </span>
  `}function jn(e,t){if(!e.canManage)return b;let n=A(t.payload.kind);return S`
    <wa-dropdown
      class="cron-job-menu"
      placement="bottom-end"
      @wa-select=${r=>{if(e.canManage)switch(r.detail.item.value){case`run-if-due`:e.onRun(t,`due`);break;case`clone`:n||e.onClone(t);break;case`remove`:n||e.onRemove(t);break;case void 0:}}}
    >
      <button
        slot="trigger"
        type="button"
        class="btn btn--sm btn--ghost cron-job-menu__trigger"
        aria-label=${T(`cron.actions.moreJob`,{name:t.name})}
        title=${T(`cron.actions.moreJob`,{name:t.name})}
      >
        ${w(`moreHorizontal`)}
      </button>
      ${Q(e,`run-if-due`,T(`cron.actions.runIfDue`))}
      ${n?b:Q(e,`clone`,T(`cron.actions.clone`))}
      ${n?b:Q(e,`remove`,T(`cron.actions.remove`),{danger:!0})}
    </wa-dropdown>
  `}function Mn(e){return M({title:T(`cron.suggestions.title`)},Xt.map(t=>S`
        <button
          type="button"
          class="settings-row settings-row--nav cron-suggestion"
          data-suggestion=${t.id}
          @click=${()=>e.onOpenCreate(qt(t))}
        >
          <div class="settings-row__text">
            <span class="settings-row__title">
              <span aria-hidden="true">${t.emoji}</span> ${T(t.nameKey)}
            </span>
            <span class="settings-row__desc">${T(t.taglineKey)}</span>
          </div>
          <div class="settings-row__control">
            <span class="settings-row__value">${T(t.scheduleKey)}</span>
            <span class="settings-row__chevron">${Te.chevronRight}</span>
          </div>
        </button>
      `))}function Nn(e,t){let n=t===`job`?e.editingJob??void 0:void 0,r=t===`job`&&!!n,i=t===`job`&&e.detailTab===`history`,a=n?.trigger?{checkCount:n.state?.triggerEvalCount??0,lastCheckedAtMs:n.state?.lastTriggerEvalAtMs,lastFiredAtMs:n.state?.lastTriggerFireAtMs}:void 0,o=[S`
      <div class="cron-back-row">
        <button
          type="button"
          class="cron-back"
          data-test-id="cron-back"
          ?disabled=${e.busy}
          @click=${e.onClosePanel}
        >
          ${w(`arrowLeft`)} ${T(`cron.detail.back`)}
        </button>
      </div>
    `,Pn(e,t,n),yn(e),r?In(e):b,e.error?S`<div class="cron-error-banner">${e.error}</div>`:b,S`
      <div
        id="cron-detail-panel"
        class="cron-tab-panel"
        role=${r?`tabpanel`:b}
        aria-labelledby=${r?`cron-detail-tab-${e.detailTab}`:b}
      >
        ${i?M({title:T(`cron.detail.historyTitle`)},S`<div class="cron-history">
                ${on({...e,conditionActivity:a})}
              </div>`):Ln(e,t)}
      </div>
    `];return S`
    <section class="cron-page cron-page--detail" data-panel-mode=${t}>
      ${lt(o,{wide:!0})}
    </section>
  `}function Pn(e,t,n){let r=t===`job`?n?.name??e.form.name:T(`cron.detail.newTitle`),i=t===`job`?n?.description?.trim():void 0,a=A(n?.payload.kind),o=n?.state?.nextRunAtMs,s=typeof o==`number`&&Number.isFinite(o)?` · ${T(`cron.jobState.next`)} ${p(o)}`:``,c=t===`job`&&n?`${jt(n)}${s}`:T(`cron.detail.newSubtitle`);return S`
    <div class="cron-detail-header">
      <div class="cron-detail-header__copy">
        <div class="cron-detail-title">${r}</div>
        ${i?S`<div class="cron-detail-description" data-test-id="cron-detail-description">
              <span class="cron-detail-description__label">${T(`cron.form.description`)}:</span>
              ${i}
            </div>`:b}
        <div class="cron-detail-meta">
          ${t===`job`&&n&&e.canManage&&!a?Fn(e,n):b}
          <span class="cron-detail-sub">${c}</span>
          ${n?.trigger?Dn():b}
        </div>
      </div>
      <div class="cron-detail-actions">
        ${t===`job`&&n&&e.canManage?S`
              <button
                type="button"
                class="btn btn--sm"
                data-test-id="cron-run-now"
                ?disabled=${e.busy}
                @click=${()=>e.onRun(n,`force`)}
              >
                ${w(`play`)} ${T(`cron.actions.runNow`)}
              </button>
              ${jn(e,n)}
            `:b}
      </div>
    </div>
  `}function Fn(e,t,n){let r=t.enabled?T(`cron.detail.active`):T(`cron.detail.paused`),i=T(t.enabled?`cron.actions.pauseJob`:`cron.actions.resumeJob`,{name:t.name});return S`
    <span
      class="cron-enabled-toggle"
      data-test-id=${n?.testId??`cron-toggle-enabled`}
      title=${n?.compact?i:b}
    >
      ${ut({checked:t.enabled,disabled:e.busy||!e.canManage,ariaLabel:n?.compact?i:r,onChange:n=>{e.canManage&&e.onToggle(t,n)}})}
      ${n?.compact?b:S`<span class="cron-detail-sub">${r}</span>`}
    </span>
  `}function In(e){return P({value:e.detailTab,options:[{value:`settings`,label:T(`cron.detail.settingsTab`),testId:`cron-detail-tab-settings`},{value:`history`,label:T(`cron.detail.historyTitle`),testId:`cron-detail-tab-history`}],ariaLabel:T(`cron.detail.tabsLabel`),tabs:{id:`cron-detail`,panelId:`cron-detail-panel`,variant:`sub`},onChange:e.onDetailTabChange})}function Ln(e,t){let n=e.form.payloadLocked,r=t===`job`&&A(e.editingJob?.payload.kind),i=!n&&e.form.payloadKind===`agentTurn`,a=e.form.sessionTarget!==`main`&&(e.form.payloadKind===`agentTurn`||n),o=e.form.deliveryMode===`announce`&&!a?`none`:e.form.deliveryMode,s=mn(e.fieldErrors,e.form,o),c=e.canManage&&!e.busy&&s.length>0,l=c&&!e.canSubmit?s.length===1?T(`cron.form.fixFields`,{count:String(s.length)}):T(`cron.form.fixFieldsPlural`,{count:String(s.length)}):``;return S`
    <fieldset
      class="cron-editor"
      ?disabled=${e.busy||!e.canManage||r}
      aria-busy=${String(e.busy)}
    >
      ${Rn(e,{payloadLocked:n,isAgentTurn:i})} ${zn(e)}
      ${Vn(e)}
      ${Hn(e,{supportsAnnounce:a,selectedDeliveryMode:o})}
      ${Un(e,{mode:t,isAgentTurn:i,selectedDeliveryMode:o})}
      ${c?S`
            <div class="cron-form-status" role="status" aria-live="polite">
              <div class="cron-form-status__title">${T(`cron.form.cantAddYet`)}</div>
              <div class="cron-help">${T(`cron.form.fillRequired`)}</div>
              <ul class="cron-form-status__list">
                ${s.map(e=>S`
                    <li>
                      <button
                        type="button"
                        class="cron-form-status__link"
                        @click=${()=>hn(e.inputId)}
                      >
                        ${e.label}: ${T(e.message)}
                      </button>
                    </li>
                  `)}
              </ul>
            </div>
          `:b}
      ${e.canManage&&!r?S`
            <div class="cron-editor-actions">
              <button
                class="btn primary"
                data-test-id="cron-submit"
                ?disabled=${e.busy||!e.canSubmit}
                @click=${e.onSubmit}
              >
                ${e.busy?T(`cron.form.saving`):T(t===`job`?`cron.form.saveChanges`:`cron.form.createTask`)}
              </button>
              ${t===`create`?S`
                    <button
                      class="btn"
                      data-test-id="cron-submit-run"
                      ?disabled=${e.busy||!e.canSubmit}
                      @click=${e.onSubmitRunNow}
                    >
                      ${T(`cron.form.createAndRun`)}
                    </button>
                  `:b}
              <button class="btn" ?disabled=${e.busy} @click=${e.onClosePanel}>
                ${T(`cron.form.cancel`)}
              </button>
              ${l?S`<div class="cron-submit-reason" aria-live="polite">
                    ${l}
                  </div>`:b}
            </div>
          `:b}
    </fieldset>
  `}function Q(e,t,n,r){return S`
    <wa-dropdown-item
      class=${r?.danger?`cron-job-menu__item danger`:`cron-job-menu__item`}
      value=${t}
      variant=${r?.danger?`danger`:`default`}
      ?disabled=${e.busy||!e.canManage}
    >
      ${n}
    </wa-dropdown-item>
  `}function Rn(e,t){let n=e.form.payloadKind===`script`?T(`cron.form.script`):e.form.payloadKind===`heartbeat`?`Heartbeat monitor`:e.form.payloadKind===`skillCollectionReview`?`Skill collection review`:T(`cron.form.command`),r=t.payloadLocked?n:e.form.payloadKind===`systemEvent`?T(`cron.form.mainTimelineMessage`):T(`cron.form.assistantTaskPrompt`),i=t.payloadLocked?T(`cron.form.readOnlyPayloadHelp`):e.form.payloadKind===`systemEvent`?T(`cron.form.systemEventHelp`):T(`cron.form.agentTurnHelp`),a=t.payloadLocked?Yn[e.form.payloadKind]:``,s=e.form.payloadKind===`heartbeat`?e.heartbeatScratch:e.form.payloadText,c=W({label:r,controlId:a?``:`cron-payload-text`,required:!0,help:i,stacked:!0,wide:!0,error:e.fieldErrors.payloadText,errorId:H(`payloadText`),control:a?S`
          <pre
            id="cron-payload-text"
            class="code-block cron-payload-code"
            data-test-id="cron-payload-code"
            tabindex="0"
            aria-label=${r}
          ><code class="hljs">${pe(Pe(s,a))}</code></pre>
        `:S`
          <textarea
            id="cron-payload-text"
            class="settings-input"
            rows="6"
            .value=${s}
            ?readonly=${t.payloadLocked}
            aria-required="true"
            placeholder=${T(`cron.form.promptPlaceholder`)}
            aria-invalid=${e.fieldErrors.payloadText?`true`:`false`}
            aria-describedby=${x(e.fieldErrors.payloadText?H(`payloadText`):void 0)}
            @input=${t=>e.onFormChange({payloadText:t.target.value})}
          ></textarea>
        `}),l=T(`cron.form.action`),u=t.payloadLocked?W({label:l,controlId:U(`payloadKind`),control:S`
          <input
            id=${U(`payloadKind`)}
            class="settings-input"
            .value=${n}
            readonly
          />
        `}):J(e,`payloadKind`,{label:l,options:[{value:`systemEvent`,label:T(`cron.form.systemEvent`)},{value:`agentTurn`,label:T(`cron.form.agentTurn`)}]}),d=T(`cron.form.model`),f=e.fieldErrors.payloadModel,p=o(e.modelSuggestions).map(e=>({value:e,label:e,provider:it(e)??void 0})),m=t.isAgentTurn?S`
        ${W({label:d,controlId:``,help:T(`cron.form.modelHelp`),error:f,errorId:H(`payloadModel`),control:Dt({id:`cron-payload-model-picker`,label:d,value:e.form.payloadModel,options:[{value:``,label:T(`quickSettings.model.default`)},...p],custom:{id:U(`payloadModel`),label:T(`cron.form.customModel`),placeholder:T(`cron.form.modelPlaceholder`),invalid:!!f,describedBy:f?H(`payloadModel`):void 0},onChange:t=>e.onFormChange({payloadModel:t})})})}
        ${K(e,`payloadThinking`,{label:T(`cron.form.thinking`),help:T(`cron.form.thinkingHelp`),errorKey:`payloadThinking`,describeError:!1,list:`cron-thinking-suggestions`,placeholder:T(`cron.form.thinkingPlaceholder`)})}
      `:b;return M({},S`${c}${u}${m}`)}function zn(e){let t=e.form.sessionTarget,n=t===`main`||t===`isolated`;return M({title:T(`cron.detail.generalSection`)},S`
      ${K(e,`name`,{label:T(`cron.form.fieldName`),required:!0,errorKey:`name`,placeholder:T(`cron.form.namePlaceholder`)})}
      ${K(e,`agentId`,{label:T(`cron.form.agentId`),help:T(`cron.form.agentHelp`),list:`cron-agent-suggestions`,disabled:e.form.clearAgent,placeholder:T(`cron.form.agentPlaceholder`)})}
      ${J(e,`sessionTarget`,{label:T(`cron.form.runsIn`),help:T(`cron.form.sessionHelp`),options:[{value:`main`,label:T(`cron.form.mainSession`)},{value:`isolated`,label:T(`cron.form.isolatedSession`)},...n?[]:[{value:t,label:t}]]})}
    `)}function Bn(e){if(e.scheduleKind===`every`){let t=e.everyAmount.trim();if(Ie(t,e.everyUnit)===void 0)return null;if(Number(t)===1){let t=e.everyUnit===`seconds`?`cron.form.summaryEverySecondOne`:e.everyUnit===`minutes`?`cron.form.summaryEveryMinuteOne`:e.everyUnit===`hours`?`cron.form.summaryEveryHourOne`:`cron.form.summaryEveryDayOne`;return T(t)}let n=e.everyUnit===`seconds`?`cron.form.summaryEverySeconds`:e.everyUnit===`minutes`?`cron.form.summaryEveryMinutes`:e.everyUnit===`hours`?`cron.form.summaryEveryHours`:`cron.form.summaryEveryDays`;return T(n,{amount:t})}if(e.scheduleKind===`at`){let t=Date.parse(e.scheduleAt);return Number.isFinite(t)?T(`cron.form.summaryOnce`,{at:v(t)}):null}if(e.scheduleKind===`cron`){let t=e.cronExpr.trim();if(!t)return null;let n=e.cronTz.trim();return n?T(`cron.form.summaryCronTz`,{expr:t,tz:n}):T(`cron.form.summaryCron`,{expr:t})}return e.scheduleKind===`on-exit`?T(`cron.form.repeatOnExit`):e.scheduleKind===`stream`?T(`cron.form.repeatStream`):null}function Vn(e){let t=e.form,n=t.scheduleKind===`on-exit`,r=t.scheduleKind===`stream`,i=n?{value:`on-exit`,label:T(`cron.form.repeatOnExit`)}:r?{value:`stream`,label:T(`cron.form.repeatStream`)}:null,a=[...i?[{...i,testId:`cron-schedule-kind-${i.value}`}]:[],{value:`every`,label:T(`cron.form.repeatInterval`),testId:`cron-schedule-kind-every`},{value:`at`,label:T(`cron.form.repeatOnce`),testId:`cron-schedule-kind-at`},{value:`cron`,label:T(`cron.form.cronOption`),testId:`cron-schedule-kind-cron`}],o=Bn(t);return M({title:T(`cron.detail.scheduleSection`)},S`
      ${ft({title:T(`cron.form.repeat`),description:n?T(`cron.form.onExitHelp`):void 0,stacked:!0,control:P({value:t.scheduleKind,options:a,ariaLabel:T(`cron.form.repeat`),onChange:n=>e.onFormChange({scheduleKind:n,...n===`at`&&(t.scheduleKind===`every`||t.scheduleKind===`cron`)?{deleteAfterRun:!0}:n===`every`||n===`cron`?{deleteAfterRun:!1}:{}})})})}
      ${t.scheduleKind===`at`?K(e,`scheduleAt`,{label:T(`cron.form.runAt`),required:!0,errorKey:`scheduleAt`,type:`datetime-local`}):b}
      ${t.scheduleKind===`every`?W({label:T(`cron.form.every`),controlId:`cron-every-amount`,required:!0,error:e.fieldErrors.everyAmount,errorId:H(`everyAmount`),control:S`
              <div class="cron-inline-controls">
                ${G(e,`everyAmount`,{label:T(`cron.form.every`),required:!0,errorKey:`everyAmount`,placeholder:T(`cron.form.everyAmountPlaceholder`)})}
                ${q(e,`everyUnit`,{label:T(`cron.form.unit`),standalone:!0,options:[{value:`seconds`,label:T(`cron.form.seconds`)},{value:`minutes`,label:T(`cron.form.minutes`)},{value:`hours`,label:T(`cron.form.hours`)},{value:`days`,label:T(`cron.form.days`)}]})}
              </div>
            `}):b}
      ${t.scheduleKind===`cron`?S`
            ${K(e,`cronExpr`,{label:T(`cron.form.expression`),required:!0,errorKey:`cronExpr`,mono:!0,placeholder:T(`cron.form.expressionPlaceholder`)})}
            ${K(e,`cronTz`,{label:T(`cron.form.timezoneOptional`),help:T(`cron.form.timezoneHelp`),list:`cron-tz-suggestions`,placeholder:T(`cron.form.timezonePlaceholder`)})}
          `:b}
      ${o?S` <div class="cron-schedule-summary">${w(`clock`)}<span>${o}</span></div> `:b}
    `)}function Hn(e,t){let n=fn(e);return M({title:T(`cron.detail.deliverySection`)},S`
      ${J(e,`deliveryMode`,{label:T(`cron.form.deliveryModeLabel`),help:T(`cron.form.deliveryHelp`),value:t.selectedDeliveryMode,options:[...t.supportsAnnounce?[{value:`announce`,label:T(`cron.form.announceDefault`)}]:[],{value:`webhook`,label:T(`cron.form.webhookPost`)},{value:`none`,label:T(`cron.form.noneInternal`)}]})}
      ${t.selectedDeliveryMode===`announce`?S`
            ${J(e,`deliveryChannel`,{label:T(`cron.form.channel`),help:T(`cron.form.channelHelp`),value:e.form.deliveryChannel||`last`,options:n,channel:!0})}
            ${K(e,`deliveryTo`,{label:T(`cron.form.to`),help:T(`cron.form.toHelp`),list:`cron-delivery-to-suggestions`,placeholder:T(`cron.form.toPlaceholder`)})}
          `:b}
      ${t.selectedDeliveryMode===`webhook`?K(e,`deliveryTo`,{label:T(`cron.form.webhookUrl`),required:!0,help:T(`cron.form.webhookHelp`),errorKey:`deliveryTo`,list:`cron-delivery-to-suggestions`,placeholder:T(`cron.form.webhookPlaceholder`)}):b}
    `)}function Un(e,t){let n=e.form.scheduleKind===`cron`,r=fn(e);return S`
    <section class="settings-section">
      <details class="cron-advanced">
        <summary class="settings-section__heading cron-advanced__summary">
          ${T(`cron.form.advanced`)}
          ${e.form.triggerEnabled?S`<span class="cron-trigger-summary">
                ${w(`gitBranch`)} ${T(`cron.form.triggerConfigured`)}
              </span>`:b}
        </summary>
        <p class="settings-section__desc">${T(`cron.form.advancedHelp`)}</p>
        <div class="settings-group">
          ${Wn(e)}
          ${K(e,`description`,{label:T(`cron.form.description`),placeholder:T(`cron.form.descriptionPlaceholder`)})}
          ${t.mode===`create`?Y(e,`enabled`,{label:T(`cron.form.startEnabled`)}):b}
          ${J(e,`wakeMode`,{label:T(`cron.form.wakeMode`),help:T(`cron.form.wakeModeHelp`),options:[{value:`now`,label:T(`cron.form.now`)},{value:`next-heartbeat`,label:T(`cron.form.nextHeartbeat`)}]})}
          ${t.isAgentTurn?K(e,`timeoutSeconds`,{label:T(`cron.form.timeoutSeconds`),help:T(`cron.form.timeoutHelp`),errorKey:`timeoutSeconds`,placeholder:T(`cron.form.timeoutPlaceholder`)}):b}
          ${e.form.scheduleKind===`at`||e.form.scheduleKind===`on-exit`?Y(e,`deleteAfterRun`,{label:T(`cron.form.deleteAfterRun`),help:T(`cron.form.deleteAfterRunHelp`)}):b}
          ${Y(e,`clearAgent`,{label:T(`cron.form.clearAgentOverride`),help:T(`cron.form.clearAgentHelp`)})}
          ${W({label:T(`cron.form.sessionKey`),controlId:`cron-session-key`,help:T(`cron.form.sessionKeyHelp`),control:S`
              <input
                id="cron-session-key"
                class="settings-input"
                .value=${e.form.sessionKey}
                placeholder="agent:main:main"
                @input=${t=>e.onFormChange({sessionKey:t.target.value})}
              />
            `})}
          ${n?S`
                ${Y(e,`scheduleExact`,{label:T(`cron.form.exactTiming`),help:T(`cron.form.exactTimingHelp`)})}
                ${W({label:T(`cron.form.staggerWindow`),controlId:`cron-stagger-amount`,error:e.fieldErrors.staggerAmount,errorId:H(`staggerAmount`),control:S`
                    <div class="cron-inline-controls">
                      ${G(e,`staggerAmount`,{label:T(`cron.form.staggerWindow`),disabled:e.form.scheduleExact,errorKey:`staggerAmount`,placeholder:T(`cron.form.staggerPlaceholder`)})}
                      ${q(e,`staggerUnit`,{label:T(`cron.form.staggerUnit`),standalone:!0,disabled:e.form.scheduleExact,options:[{value:`seconds`,label:T(`cron.form.seconds`)},{value:`minutes`,label:T(`cron.form.minutes`)}]})}
                    </div>
                  `})}
              `:b}
          ${t.isAgentTurn?S`
                ${W({label:T(`cron.form.accountId`),controlId:`cron-delivery-account-id`,help:T(`cron.form.accountIdHelp`),control:S`
                    <input
                      id="cron-delivery-account-id"
                      class="settings-input"
                      .value=${e.form.deliveryAccountId}
                      list="cron-delivery-account-suggestions"
                      ?disabled=${t.selectedDeliveryMode!==`announce`}
                      placeholder="default"
                      @input=${t=>e.onFormChange({deliveryAccountId:t.target.value})}
                    />
                  `})}
                ${Y(e,`payloadLightContext`,{label:T(`cron.form.lightContext`),help:T(`cron.form.lightContextHelp`)})}
                ${Gn(e,r)}
              `:b}
          ${t.selectedDeliveryMode===`none`?b:Y(e,`deliveryBestEffort`,{label:T(`cron.form.bestEffortDelivery`),help:T(`cron.form.bestEffortHelp`)})}
        </div>
      </details>
    </section>
  `}function Wn(e){let t=e.form.payloadKind===`script`;return!t&&e.status===null?b:e.status?.triggersEnabled!==!0||t?ft({title:T(`cron.form.conditionTrigger`),description:t?T(`cron.errors.triggerScriptPayloadUnsupported`):e.form.triggerEnabled?T(`cron.form.triggerDisabledConfigured`):T(`cron.form.triggerDisabled`),control:e.form.triggerEnabled?S`<button
            type="button"
            class="btn btn--sm"
            @click=${()=>e.onFormChange({triggerEnabled:!1})}
          >
            ${T(`cron.form.clearTrigger`)}
          </button>`:b}):S`
    ${Y(e,`triggerEnabled`,{label:T(`cron.form.conditionTrigger`),help:T(`cron.form.conditionTriggerHelp`)})}
    ${e.form.triggerEnabled?S`
          ${W({label:T(`cron.form.triggerScript`),controlId:`cron-trigger-script`,required:!0,help:T(`cron.form.triggerScriptHelp`),error:e.fieldErrors.triggerScript,errorId:H(`triggerScript`),stacked:!0,wide:!0,control:S`<textarea
              id="cron-trigger-script"
              class="settings-input cron-trigger-script mono"
              rows="8"
              spellcheck="false"
              aria-invalid=${e.fieldErrors.triggerScript?`true`:`false`}
              aria-describedby=${x(e.fieldErrors.triggerScript?H(`triggerScript`):void 0)}
              .value=${e.form.triggerScript}
              @input=${t=>{let n=t.currentTarget;n instanceof HTMLTextAreaElement&&e.onFormChange({triggerScript:n.value})}}
            ></textarea>`})}
          ${Y(e,`triggerOnce`,{label:T(`cron.form.triggerOnce`),help:T(`cron.form.triggerOnceHelp`)})}
        `:b}
  `}function Gn(e,t){return S`
    ${J(e,`failureAlertMode`,{label:T(`cron.form.failureAlerts`),help:T(`cron.form.failureAlertsHelp`),options:[{value:`inherit`,label:T(`cron.form.failureAlertInherit`)},{value:`disabled`,label:T(`cron.form.failureAlertDisabled`)},{value:`custom`,label:T(`cron.form.failureAlertCustom`)}]})}
    ${e.form.failureAlertMode===`custom`?S`
          ${K(e,`failureAlertAfter`,{label:T(`cron.form.failureAlertAfter`),help:T(`cron.form.failureAlertAfterHelp`),errorKey:`failureAlertAfter`,placeholder:`2`})}
          ${K(e,`failureAlertCooldownSeconds`,{label:T(`cron.form.failureAlertCooldown`),help:T(`cron.form.failureAlertCooldownHelp`),errorKey:`failureAlertCooldownSeconds`,placeholder:`3600`})}
          ${J(e,`failureAlertChannel`,{label:T(`cron.form.failureAlertChannel`),value:e.form.failureAlertChannel||`last`,options:t,channel:!0})}
          ${K(e,`failureAlertTo`,{label:T(`cron.form.failureAlertTo`),help:T(`cron.form.failureAlertToHelp`),list:`cron-delivery-to-suggestions`,placeholder:T(`cron.form.failureAlertToPlaceholder`)})}
          ${J(e,`failureAlertDeliveryMode`,{label:T(`cron.form.failureAlertMode`),value:e.form.failureAlertDeliveryMode||`announce`,options:[{value:`announce`,label:T(`cron.form.failureAlertAnnounce`)},{value:`webhook`,label:T(`cron.form.failureAlertWebhook`)}]})}
          ${K(e,`failureAlertAccountId`,{label:T(`cron.form.failureAlertAccountId`),placeholder:T(`cron.form.failureAlertAccountPlaceholder`)})}
        `:b}
  `}var Kn,qn,Jn,Yn;function Xn(){return(Xn=e((()=>{t(),y(),ue(),me(),he(),_t(),At(),we(),Me(),Ot(),Ke(),yt(),Ee(),Oe(),bt(),j(),E(),ot(),g(),ce(),Mt(),Kt(),Zt(),dn(),Kn={name:`cron.form.fieldName`,scheduleAt:`cron.form.runAt`,everyAmount:`cron.form.every`,cronExpr:`cron.form.expression`,staggerAmount:`cron.form.staggerWindow`,triggerScript:`cron.form.triggerScript`,payloadText:`cron.form.assistantTaskPrompt`,payloadModel:`cron.form.model`,payloadThinking:`cron.form.thinking`,timeoutSeconds:`cron.form.timeoutSeconds`,deliveryTo:`cron.form.to`,failureAlertAfter:`cron.form.failureAlertAfter`,failureAlertCooldownSeconds:`cron.form.failureAlertCooldown`},qn=[{value:`all`,labelKey:`cron.tabs.all`},{value:`enabled`,labelKey:`cron.tabs.active`},{value:`disabled`,labelKey:`cron.tabs.paused`}],Jn={all:`cron.jobs.all`,at:`cron.form.at`,every:`cron.form.every`,cron:`cron.form.cronOption`,"on-exit":`cron.form.repeatOnExit`,stream:`cron.form.repeatStream`},Yn={script:`javascript`,command:`bash`,heartbeat:``,skillCollectionReview:``,systemEvent:``,agentTurn:``}})))()}var $,Zn;function Qn(){return(Qn=e((()=>{ke(),y(),de(),Se(),xe(),be(),Pt(),ht(),j(),wt(),E(),ne(),et(),g(),u(),Tt(),ee(),le(),Ht(),N(),Xn(),$=class extends ae{constructor(...e){super(...e),this.routeSearch=``,this.cron=We(),this.agentsList=null,this.cronModelSuggestions=[],this.listTab=`tasks`,this.detailTab=`settings`,this.heartbeatScratch=``,this.pendingRouteData=null,this.routeJobState=null,this.highlightedRunId=null,this.pendingRunScroll=!1,this.modelSuggestionsState=null,this.heartbeatScratchRequest=0,this.gateway=new Et(this,{getGateway:()=>this.context?.gateway,invalidateRequests:e=>this.resetGatewayState(e.snapshot),onSnapshot:e=>{e.initial?this.resetGatewayState(e.snapshot):ve(e.snapshot).canAdmin||this.clearHeartbeatScratch()},ensureInitialData:()=>this.ensureInitialData()}),this.observeAgentScope=Ne(e=>{this.pendingRouteData=null,this.resetGatewayState(this.context.gateway.snapshot),this.cron.cronAgentId=e,this.listTab=`tasks`,this.detailTab=`settings`,this.ensureInitialData(),this.requestUpdate()}),this.subscriptions=new se(this).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t),()=>this.syncAgentsState()).watch(()=>this.context?.channels,(e,t)=>e.subscribe(t)).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t)).effect(()=>this.context?.agentSelection,e=>this.observeAgentScope(e)).effect(()=>this.context?.gateway,e=>e.subscribeEvents(t=>{this.gateway.gateway===e&&this.context.gateway===e&&this.gateway.connected&&this.gateway.client&&t.event===`cron`&&this.refreshCron({tableFilters:!0})})),this.lastPanelKey=null}get canManageCron(){return ve(this.context.gateway.snapshot).canAdmin}disconnectedCallback(){this.subscriptions.clear(),super.disconnectedCallback()}resetGatewayState(e){this.clearHeartbeatScratch();let t=e?.phase===`connected`;this.cron=We({client:e?.client??null,connected:t}),this.cron.cronAgentId=this.context.agentSelection.state.scopeId,this.agentsList=t?this.context.agents.state.agentsList:null,this.cronModelSuggestions=[],this.modelSuggestionsState=null}syncAgentsState(){this.agentsList=this.context.agents.state.agentsList}ensureInitialData(){if(!(!this.cron.connected||!this.cron.client)&&(!this.agentsList&&!this.context.agents.state.agentsLoading&&this.context.agents.ensureList(),!this.cron.cronStatus&&!this.cron.cronLoading?this.refreshCron({tableFilters:!0}):!this.cron.cronRuns.length&&!this.cron.cronRunsLoadingMore&&this.loadRuns(this.cron.cronRunsScope===`all`?null:this.cron.cronRunsJobId),this.modelSuggestionsState!==this.cron)){let e=this.cron;this.modelSuggestionsState=e,this.loadModelSuggestions(e)}}requestCronUpdate(e=this.cron){this.cron===e&&this.requestUpdate()}willUpdate(e){if(e.has(`routeSearch`)){this.cron.cronError=null;let e=Ut(this.routeSearch);this.pendingRouteData=e.jobId?e:null,this.routeJobState=null,this.highlightedRunId=null,this.pendingRunScroll=!1}}updated(){let e=this.cron.cronEditingJob?.id??null,t=`${e?`job`:this.cron.cronCreateOpen?`create`:`overview`}:${e??``}`;if(t!==this.lastPanelKey){this.lastPanelKey=t,this.detailTab=e&&this.highlightedRunId?`history`:`settings`;let n=this.closest(`.content`);n instanceof HTMLElement&&typeof n.scrollTo==`function`&&n.scrollTo({top:0})}let n=this.pendingRouteData,r=this.cron.client;if(n&&r&&this.cron.connected&&this.routeJobState!==this.cron&&(this.routeJobState=this.cron,this.runCronTask(async e=>{let t=()=>this.isConnected&&this.cron===e&&this.pendingRouteData===n;try{let e=await r.request(`cron.get`,{id:n.jobId});t()&&this.selectJob(e,n.runId)}catch(n){t()&&(this.pendingRouteData=null,e.cronError=oe(n))}})),this.pendingRunScroll){let e=this.querySelector(`.cron-run-entry--highlighted`);e&&(e.scrollIntoView?.({block:`nearest`}),this.pendingRunScroll=!1)}}async refreshCron(e){let t=this.cron;if(!t.connected||!t.client)return;let n=t.cronRunsScope===`job`?t.cronRunsJobId:null;this.loadRuns(n),this.context.channels.refresh(!1),await Promise.all([this.runCronTask(e=>tt(e)),this.runCronTask(t=>O(t,{tableFilters:e.tableFilters}))])}loadRuns(e){return this.runCronTask(t=>k(t,e))}async loadModelSuggestions(e){let t={client:e.client,connected:e.connected,cronModelSuggestions:this.cronModelSuggestions};await Ve(t,this.context.agentSelection.state.selectedId),this.isConnected&&this.cron===e&&this.modelSuggestionsState===e&&e.connected&&t.client===e.client&&(this.cronModelSuggestions=t.cronModelSuggestions)}async runCronTask(e){let t=this.cron;try{let n=e(t);return this.requestCronUpdate(t),await n}finally{this.requestCronUpdate(t)}}runCronAdminTask(e){this.canManageCron&&this.runCronTask(e)}patchForm(e){this.canManageCron&&(this.cron.cronForm=Xe({...this.cron.cronForm,...e},e),this.cron.cronFieldErrors=at(this.cron.cronForm),this.requestCronUpdate())}selectJob(e,t=null){this.clearHeartbeatScratch(),this.pendingRouteData=null,this.highlightedRunId=t,this.pendingRunScroll=!!t,t&&(this.detailTab=`history`),this.cron.cronCreateOpen=!1,Ze(this.cron,e),this.requestCronUpdate(),e.payload?.kind===`heartbeat`&&this.loadHeartbeatScratch(this.cron,e.id,this.heartbeatScratchRequest),this.runCronTask(async t=>{D(t,{cronRunsScope:`job`}),t.cronRunsJobId=e.id,await k(t,e.id)})}clearHeartbeatScratch(){this.heartbeatScratchRequest+=1,this.heartbeatScratch=``}async loadHeartbeatScratch(e,t,n){let r=e.client;if(!this.canManageCron||!r||!e.connected)return;let i=this.gateway.capture();if(!i)return;let a=()=>this.cron===e&&this.heartbeatScratchRequest===n&&this.gateway.isCurrent(i)&&this.canManageCron&&e.cronEditingJob?.id===t&&e.cronForm.payloadKind===`heartbeat`;try{let e=await r.request(`cron.scratch.get`,{id:t});a()&&(this.heartbeatScratch=e.scratch?.content??``)}catch(t){a()&&(e.cronError=oe(t),this.requestCronUpdate(e))}}openCreate(e){if(this.canManageCron){if(this.clearHeartbeatScratch(),this.pendingRouteData=null,je(this.cron,this.context.agentSelection.state.selectedId),this.cron.cronCreateOpen=!0,e){this.patchForm(e);return}this.requestCronUpdate()}}cloneJob(e){this.canManageCron&&(this.clearHeartbeatScratch(),this.pendingRouteData=null,$e(this.cron,e),this.cron.cronCreateOpen=!0,this.requestCronUpdate())}async removeJob(e){let t=this.context,n=this.cron,r=this.gateway.capture(),i=this.canManageCron,a=n.cronEditingJob?.id===e.id?n.cronEditingJob:n.cronJobs.find(t=>t.id===e.id&&t.updatedAtMs===e.updatedAtMs);if(!r||!i||!a)return;let o=a.id,s=a.updatedAtMs,c=a.name,l=await mt({title:T(`cron.actions.removeConfirmTitle`,{name:c}),message:T(`cron.actions.removeConfirmMessage`),confirmLabel:T(`cron.actions.remove`),danger:!0}),u=n.cronEditingJob?.id===o?n.cronEditingJob:n.cronJobs.find(e=>e.id===o);!l||this.context!==t||this.cron!==n||!this.gateway.isCurrent(r)||!this.canManageCron||!u||u.updatedAtMs!==s||await this.runCronTask(async e=>{await rt(e,u),e.cronRunsScope===`job`&&e.cronRunsJobId===null&&(D(e,{cronRunsScope:`all`}),await k(e,null))})}closePanel(){this.clearHeartbeatScratch(),this.pendingRouteData=null,je(this.cron,this.context.agentSelection.state.selectedId),this.cron.cronCreateOpen=!1,this.requestCronUpdate(),this.runCronTask(async e=>{D(e,{cronRunsScope:`all`}),e.cronRunsJobId=null,await k(e,null)})}submitForm(e={}){this.runCronAdminTask(async t=>{let n=await Fe(t);n.saved&&(t.cronEditingJob||(e.runNow&&n.jobId&&await Ge(t,n.jobId,`force`),t.cronCreateOpen=!1,t.cronRunsScope===`job`&&(D(t,{cronRunsScope:`all`}),t.cronRunsJobId=null,await k(t,null))))})}render(){let e=this.context.channels.state,t=s(this.context),n=Bt({channels:e,runtimeConfig:this.context.runtimeConfig.state,cron:this.cron,agentsList:this.agentsList,modelSuggestions:this.cronModelSuggestions}),r=this.canManageCron;return S`
      ${dt({title:_e(`cron`),subtitle:ye(`cron`),actions:Nt({agents:this.agentsList?.agents??[],selection:this.context.agentSelection})})}
      ${Ct(vn({basePath:this.context.basePath,agentId:t,loading:this.cron.cronLoading,hasLoaded:this.cron.cronJobsSnapshotRevision!==null,listError:this.cron.cronJobsError,canManage:r,status:this.cron.cronStatus,jobs:this.cron.cronJobs,jobsLoadingMore:this.cron.cronJobsLoadingMore,jobsTotal:this.cron.cronJobsTotal,jobsHasMore:this.cron.cronJobsHasMore,jobsQuery:this.cron.cronJobsQuery,jobsEnabledFilter:this.cron.cronJobsEnabledFilter,jobsScheduleKindFilter:this.cron.cronJobsScheduleKindFilter,jobsLastStatusFilter:this.cron.cronJobsLastStatusFilter,jobsTriggerFilter:this.cron.cronJobsTriggerFilter,jobsSortBy:this.cron.cronJobsSortBy,jobsSortDir:this.cron.cronJobsSortDir,editingJob:this.cron.cronEditingJob,createOpen:this.cron.cronCreateOpen,listTab:this.listTab,detailTab:this.detailTab,error:this.cron.cronError,busy:this.cron.cronBusy,form:this.cron.cronForm,heartbeatScratch:r?this.heartbeatScratch:``,channels:e.channelsSnapshot?.channelMeta?.length?e.channelsSnapshot.channelMeta.map(e=>e.id):e.channelsSnapshot?.channelOrder??[],channelLabels:e.channelsSnapshot?.channelLabels??{},channelMeta:e.channelsSnapshot?.channelMeta??[],runs:this.cron.cronRuns,highlightedRunId:this.highlightedRunId,runsTotal:this.cron.cronRunsTotal,runsHasMore:this.cron.cronRunsHasMore,runsLoadingMore:this.cron.cronRunsLoadingMore,runsStatuses:this.cron.cronRunsStatuses,runsDeliveryStatuses:this.cron.cronRunsDeliveryStatuses,runsQuery:this.cron.cronRunsQuery,runsSortDir:this.cron.cronRunsSortDir,fieldErrors:this.cron.cronFieldErrors,canSubmit:!Qe(this.cron.cronFieldErrors),agentSuggestions:n.agentSuggestions,modelSuggestions:n.modelSuggestions,thinkingSuggestions:Vt,timezoneSuggestions:n.timezoneSuggestions,deliveryToSuggestions:n.deliveryToSuggestions,accountSuggestions:n.accountTargets,onListTabChange:e=>{this.listTab=e},onDetailTabChange:e=>{this.detailTab=e},onFormChange:e=>this.patchForm(e),onRefresh:()=>void this.refreshCron({tableFilters:!0}),onSubmit:()=>this.submitForm(),onSubmitRunNow:()=>this.submitForm({runNow:!0}),onSelectJob:e=>this.selectJob(e),onOpenCreate:e=>this.openCreate(e),onClosePanel:()=>this.closePanel(),onClone:e=>this.cloneJob(e),onToggle:(e,t)=>this.runCronAdminTask(n=>Ye(n,e,t)),onRun:(e,t)=>this.runCronAdminTask(n=>Ge(n,e.id,t??`force`)),onRemove:e=>void this.removeJob(e),onLoadMoreJobs:()=>void this.runCronTask(e=>O(e,{append:!0,tableFilters:!0})),onJobsFiltersChange:e=>void this.runCronTask(async t=>{qe(t,e),await O(t,{append:!1,tableFilters:!0})}),onJobsFiltersReset:()=>void this.runCronTask(async e=>{qe(e,{cronJobsScheduleKindFilter:`all`,cronJobsLastStatusFilter:`all`,cronJobsTriggerFilter:`all`,cronJobsSortBy:`nextRunAtMs`,cronJobsSortDir:`asc`}),await O(e,{append:!1,tableFilters:!0})}),onLoadMoreRuns:()=>void this.runCronTask(e=>He(e)),onRunsFiltersChange:e=>void this.runCronTask(async t=>{D(t,e),await k(t,t.cronRunsScope===`all`?null:t.cronRunsJobId)}),onNavigateToChat:e=>this.context.navigate(`chat`,re({context:this.context,face:`chat`,sessionKey:e}).options)}))}
    `}},i([Ae({context:Ce,subscribe:!0})],$.prototype,`context`,void 0),i([ge({attribute:!1})],$.prototype,`routeSearch`,void 0),i([C()],$.prototype,`cron`,void 0),i([C()],$.prototype,`agentsList`,void 0),i([C()],$.prototype,`cronModelSuggestions`,void 0),i([C()],$.prototype,`listTab`,void 0),i([C()],$.prototype,`detailTab`,void 0),i([C()],$.prototype,`heartbeatScratch`,void 0),Zn={header:!0,render:e=>S`<openclaw-cron-page
    .routeSearch=${typeof e==`string`?e:``}
  ></openclaw-cron-page>`},customElements.get(`openclaw-cron-page`)||customElements.define(`openclaw-cron-page`,$)})))()}Qn();export{Zn as cronPageComponent};
//# sourceMappingURL=cron-page-JtxtYVGD.js.map