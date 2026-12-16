const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./input-dialog-VGvUxL4N.js","./rolldown-runtime-DkW27tQK.js","./control-ui-core-D2lsfrpx.js","./control-ui-foundation-M1OpanaA.js","./lit-runtime-CHxyeUhy.js","./control-ui-core-Dt2sK6xA.js","./control-ui-core-BgobXtG8.js","./gateway-runtime-B3Pn-lFn.js","./control-ui-core-CscVRZ8l.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Br as t,Ii as n,_n as r,mn as i,or as a,zi as o,zr as s}from"./control-ui-foundation-M1OpanaA.js";import{Da as c,Di as l,Ea as u,Ec as d,Gs as f,Ha as p,Oa as m,On as h,Qa as g,Ra as _,Sr as v,Ta as y,Tc as b,Ti as x,U as S,Ua as C,Va as w,X as ee,Xa as T,Z as te,Zs as E,b as D,bo as O,co as k,ds as ne,fc as re,fl as ie,fs as ae,g as oe,hc as se,ir as ce,ja as le,ka as A,kc as j,kn as ue,mc as de,pc as fe,pl as pe,u as me,ul as he,us as M,vc as N,vr as ge,w as _e,y as ve,yo as ye,yr as be,za as xe}from"./control-ui-core-D2lsfrpx.js";import{G as Se,K as P,Q as Ce,Y as F,it as I,ot as we}from"./lit-runtime-CHxyeUhy.js";import{At as Te,En as Ee,Tn as De,Xt as Oe,Zt as ke,_ as Ae,fn as je,g as Me,kt as Ne}from"./control-ui-core-Dt2sK6xA.js";import{$t as Pe,Qt as L,Xt as Fe,cn as R,rn as Ie,rt as Le}from"./control-ui-core-BgobXtG8.js";import{Hr as Re,Vr as ze,_ as Be,g as Ve,h as He,y as Ue}from"./control-ui-boot-shared-B3N5J7_O.js";import{a as z,r as We}from"./gateway-runtime-B3Pn-lFn.js";import{B as Ge,Br as Ke,Ei as qe,Et as Je,G as B,H as Ye,Io as Xe,Tt as Ze,U as Qe,Xi as $e,Zi as et,cr as tt,lr as nt,zr as rt}from"./control-ui-boot-shared-CyyQkA2b.js";import{Bs as it,Fo as at,In as ot,Io as st,Ls as ct,Mo as lt,Ms as ut,Po as dt,Ps as ft,Rn as pt,Vt as mt,aa as ht,jo as gt,ks as _t,oa as vt,zn as yt,zs as V}from"./control-ui-boot-shared-CFTqIeXB.js";import{Bt as bt,Et as xt,Ft as St,Ot as Ct,P as wt,Vt as H,_n as U,gn as Tt,j as Et,zt as Dt}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as Ot,t as kt}from"./transcript-search-CDIIrth1.js";import{l as At,u as jt,v as Mt}from"./control-ui-boot-new-BAGqfv4I.js";import{n as Nt,r as Pt}from"./worktree-preservation-Bs8W-hva.js";import{n as Ft,t as It}from"./cloud-worker-stop.runtime-C9dFBGhu.js";import{d as Lt,t as Rt}from"./workboard-B21cMBB_.js";import{n as zt,t as Bt}from"./settings-workspace-BrhS_ik_.js";import{n as Vt,t as Ht}from"./gateway-page-controller-5V_f4InG.js";import{o as Ut,s as Wt}from"./presenter-CJE-Am7-.js";import{n as Gt,t as Kt}from"./agent-scope-control-Rb9G4NJI.js";import{n as qt,t as Jt}from"./sessions-hub-header-DUkpLbkW.js";function Yt(e){return[...new Set((e?.sessions??[]).map(e=>b(e.key)?.agentId).filter(e=>!!e))]}function Xt(e,t){return Object.fromEntries(Yt(e).map(e=>[e,t(e)]).filter(e=>!!e[1]))}function Zt(){return(Zt=e((()=>{N()})))()}function Qt(e,t){let n=(e?.sessions??[]).map(e=>e.category?.trim()).filter(e=>!!e);return[...new Set([...t,...n.toSorted((e,t)=>e.localeCompare(t))])]}async function $t(e){if(!e.sessions||e.knownCategories.includes(e.name))return`completed`;try{return await e.sessions.groupsPut([...e.sessions.state.groups??[],e.name])===`completed`&&e.isCurrent()?`completed`:`stale`}catch(t){return e.isCurrent()?(e.onError(M(t)),`failed`):`stale`}}function en(){return(en=e((()=>{ae()})))()}function tn(){return ct(pe()?.getItem(W))}function nn(e){try{pe()?.setItem(W,e)}catch{}}var W;function rn(){return(rn=e((()=>{ft(),W=`openclaw:sessions:group-by`})))()}function G(e,t){return Object.hasOwn(e,t)?e[t]??null:null}function an(e,t){let n=mt(e,t),r=Ge(e.thinkingDefault??(n?t?.thinkingDefault:void 0)),i=e.thinkingLevels?.length?e.thinkingLevels:n&&t?.thinkingLevels?.length?t.thinkingLevels:(e.thinkingOptions?.length?e.thinkingOptions:n&&t?.thinkingOptions?.length?t.thinkingOptions:Ln).map(e=>({id:B(e),label:e}));return[{value:``,label:r},...i.map(e=>({value:B(e.id),label:Ye(e.id,e.label)}))]}function K(e,t){return!t||e.some(e=>e.value===t)?[...e]:[...e,{value:t,label:Ye(t)}]}function q(e,t=!1){return e.map(e=>({value:e,label:R(e===``?`sessionsView.inherit`:t&&e===`off`?`sessionsView.offExplicit`:`sessionsView.${e}`)}))}function on(e){return R(Hn[e]??`sessionsView.statusUnknown`)}function sn(e){let t=T(e),n=e.hasActiveRun===!1&&(!e.status||e.status===`running`),r=e.status===`queued`?R(`sessionsView.statusQueued`):t?R(`sessionsView.statusLive`):n?R(`sessionsView.statusIdle`):e.status?on(e.status):R(`sessionsView.statusUnknown`),i=e.status===`queued`?`warn`:t||e.status===`done`?`ok`:n||!e.status?`muted`:`danger`,a=`${R(`sessionsView.status`)}: ${r}`;return F`
    <openclaw-tooltip .content=${a}>
      ${H({kind:i,label:r})}
    </openclaw-tooltip>
  `}function J(e){return O(e.key)?`cron`:e.kind}function cn(e){let t=J(e);return F`
    <span class="session-avatar session-avatar--${t}" aria-hidden="true">
      ${Un[t]??L.circle}
      ${T(e)?F`<span class="session-avatar__status"></span>`:P}
    </span>
  `}function ln(e){let t=e.totalTokens;if(typeof t!=`number`||!Number.isFinite(t))return F`<span class="muted">${R(`common.na`)}</span>`;let n=e.totalTokensFresh!==!1,r=`${n?``:`~`}${me(t)}`,i=typeof e.contextTokens==`number`&&e.contextTokens>0?e.contextTokens:null;if(!i)return F`<span class="session-tokens__value">${r}</span>`;let a=Math.min(100,Math.round(t/i*100)),o=n?a>=Gn?`danger`:a>=Wn?`warn`:`ok`:`stale`,s=R(n?`sessionsView.contextUsage`:`sessionsView.contextUsageApprox`,{percent:String(a),used:t.toLocaleString(),context:i.toLocaleString()});return F`
    <openclaw-tooltip .content=${s}>
      <div class="session-tokens">
        <span class="session-tokens__value"
          >${r} / ${me(i)}</span
        >
        ${jt({mode:`continuous`,percent:a,tone:o,label:s})}
      </div>
    </openclaw-tooltip>
  `}function un(e,t,n){let r=e.filter(e=>e.unread===!0&&e.archived!==!0).length,i=e.filter(e=>e.archived===!0).length,a=[[String(t),R(`sessionsView.statusLive`),t>0],[String(r),R(`sessionsView.unread`),r>0]];return n!==`active`&&a.push([String(i),R(`sessionsView.archived`),!1]),F`
    <span class="sessions-heading-facts">
      ${a.map(([e,t,n],r)=>F`
          ${r>0?F`<span class="sessions-heading-fact__separator" aria-hidden="true">·</span>`:P}
          <span
            class=${n?`sessions-heading-fact sessions-heading-fact--active`:`sessions-heading-fact`}
          >
            <strong>${e}</strong> ${t}
          </span>
        `)}
    </span>
  `}function dn(e,t){let n=t.find(t=>t.key===e.sessionKey);return o(n?.label)??o(n?.displayName)??e.sessionKey}function fn(e,t){let n=e.transcriptSearchQuery.trim().length>0,r=e.transcriptSearch,i=r.status===`results`?r.results:[],a=r.status===`loading`;return F`
    <section
      class="sessions-transcript-search"
      aria-label=${R(`sessionsView.transcriptSearchTitle`)}
    >
      <form
        class="sessions-transcript-search__form"
        role="search"
        aria-label=${R(`sessionsView.transcriptSearchTitle`)}
        @submit=${t=>{t.preventDefault(),e.transcriptSearchAvailable&&n&&!a&&e.onTranscriptSearch()}}
      >
        <div class="data-table-search sessions-transcript-search__input">
          <input
            type="search"
            maxlength="4096"
            aria-label=${R(`sessionsView.transcriptSearchInputLabel`)}
            placeholder=${R(`sessionsView.transcriptSearchPlaceholder`)}
            .value=${e.transcriptSearchQuery}
            ?disabled=${!e.transcriptSearchAvailable}
            @input=${t=>e.onTranscriptSearchChange(t.target.value)}
          />
        </div>
        <button
          class="btn primary"
          type="submit"
          ?disabled=${!e.transcriptSearchAvailable||!n||a}
        >
          ${R(a?`sessionsView.transcriptSearchSearching`:`sessionsView.transcriptSearchAction`)}
        </button>
        ${n?F`
              <button class="btn" type="button" @click=${e.onClearTranscriptSearch}>
                ${R(`sessionsView.transcriptSearchClear`)}
              </button>
            `:P}
      </form>
      ${e.transcriptSearchAvailable?P:F`
            <div class="muted" role="status">${R(`sessionsView.transcriptSearchUnavailable`)}</div>
          `}
      <div
        class="sessions-transcript-search__status"
        aria-live="polite"
        aria-busy=${a?`true`:`false`}
      >
        ${a?F`<span class="muted">${R(`sessionsView.transcriptSearchSearching`)}</span>`:P}
        ${r.status===`error`?F`
              <div
                class="sessions-transcript-search__notice sessions-transcript-search__notice--danger"
              >
                <span>${R(`sessionsView.transcriptSearchError`)}: ${r.message}</span>
                <button class="btn btn--sm" type="button" @click=${e.onTranscriptSearch}>
                  ${R(`sessionsView.transcriptSearchRetry`)}
                </button>
              </div>
            `:P}
        ${r.status===`results`&&r.indexing?F`
              <div class="sessions-transcript-search__notice">
                <span>${R(`sessionsView.transcriptSearchIndexing`)}</span>
                <button
                  class="btn btn--sm"
                  type="button"
                  ?disabled=${a}
                  @click=${e.onTranscriptSearch}
                >
                  ${R(`sessionsView.transcriptSearchRetry`)}
                </button>
              </div>
            `:P}
        ${r.status===`results`&&i.length===0&&!r.indexing?F`
              <div class="sessions-transcript-search__empty" role="status">
                ${R(`sessionsView.transcriptSearchEmpty`)}
              </div>
            `:P}
        ${i.length>0?F`
              <div class="sessions-transcript-search__results">
                <div class="sessions-transcript-search__summary">
                  <strong
                    >${R(`sessionsView.transcriptSearchMatches`,{count:String(i.length)})}</strong
                  >
                  ${r.status===`results`&&r.truncated?F`<span class="muted"
                        >${R(`sessionsView.transcriptSearchTruncated`)}</span
                      >`:P}
                </div>
                <div class="sessions-transcript-search__list">
                  ${i.map(n=>{let r=n.timestamp>0?D(n.timestamp):R(`common.na`),i=n.timestamp>0?ve(n.timestamp):r;return F`
                      <button
                        class="sessions-transcript-search__result"
                        type="button"
                        @click=${()=>e.onNavigateToChat?.(n.sessionKey)}
                      >
                        <span class="sessions-transcript-search__result-header">
                          <strong>${dn(n,t)}</strong>
                          <span class="muted" title=${i}>
                            ${R(`sessionsView.${n.role}`)} · ${r}
                          </span>
                        </span>
                        <span class="sessions-transcript-search__snippet">${n.snippet}</span>
                        <span class="sessions-transcript-search__key">${n.sessionKey}</span>
                      </button>
                    `})}
                </div>
              </div>
            `:P}
      </div>
    </section>
  `}function pn(e){return Array.from({length:Kn},(t,n)=>F`
      <tr class="session-skeleton-row" aria-hidden="true">
        ${Array.from({length:e},(e,t)=>t===0?F`<td class="data-table-checkbox-col"></td>`:F`<td>
                <span
                  class="session-skeleton ${t===1?`session-skeleton--key`:``}"
                  style=${`animation-delay: ${n*120}ms`}
                ></span>
              </td>`)}
      </tr>
    `)}function mn(e,t,r){let i=n(t);return i?e.filter(e=>{if([e.key,e.label,e.category,e.kind,e.displayName,E(e.agentRuntime),e.status,e.goal?`${e.goal.objective} ${e.goal.status} ${wt(e.goal)} ${e.goal.lastStatusNote??``}`:``,T(e)?`live running`:e.hasActiveRun===!1?`idle`:``].some(e=>n(e).includes(i)))return!0;let t=d(e.key);return(t?n(G(r,t.agentId)?.name):``).includes(i)}):e}function hn(e,t,n){let r=n===`asc`?1:-1;return[...e].toSorted((e,n)=>{let i=(n.pinnedAt??0)-(e.pinnedAt??0);return i===0?(t===`key`||t===`kind`?(e[t]??``).localeCompare(n[t]??``):t===`updated`?(e.updatedAt??0)-(n.updatedAt??0):(e.totalTokens??e.inputTokens??e.outputTokens??0)-(n.totalTokens??n.inputTokens??n.outputTokens??0))*r:i})}function gn(e,t,n){let r=t*n;return e.slice(r,r+n)}function _n(e){return n(e.searchQuery).length>0||r(e.activeMinutes)!==void 0||!e.includeGlobal}function vn(e){let t=qn[e];return t?R(t):e}function yn(e){return R(e===1?`sessionsView.checkpoint`:`sessionsView.checkpoints`,{count:String(e)})}function bn(e){return typeof e.tokensBefore==`number`&&typeof e.tokensAfter==`number`&&Number.isFinite(e.tokensBefore)&&Number.isFinite(e.tokensAfter)?R(`sessionsView.tokenRange`,{before:e.tokensBefore.toLocaleString(),after:e.tokensAfter.toLocaleString()}):typeof e.tokensBefore==`number`&&Number.isFinite(e.tokensBefore)?R(`sessionsView.tokensBefore`,{count:e.tokensBefore.toLocaleString()}):R(`sessionsView.tokenDeltaUnavailable`)}function xn(e){return typeof e!=`number`||!Number.isFinite(e)||e<0?null:oe(e)??`0ms`}function Sn(e){if(!e)return P;let t=e.status===`active`?`accent`:e.status===`complete`?`ok`:e.status===`blocked`||e.status===`budget_limited`||e.status===`usage_limited`?`warn`:`muted`,n=Et(e);return F`
    <openclaw-tooltip .content=${n}>
      <span tabindex="0" aria-label=${n}>
        ${H({kind:t,label:wt(e)})}
      </span>
    </openclaw-tooltip>
  `}function Cn(e){let{row:t,updated:n,checkpointCount:r}=e,i=[{label:R(`sessionsView.key`),value:t.key},{label:R(`sessionsView.kind`),value:t.kind},{label:R(`sessionsView.updated`),value:n},{label:R(`sessionsView.tokens`),value:Ut(t)},{label:R(`sessionsView.compaction`),value:yn(r)}],a=(e,t)=>{let n=o(t);n&&i.push({label:e,value:n})};a(R(`sessionsView.group`),t.category),a(R(`sessionsView.status`),t.status),t.goal&&i.push({label:R(`sessionsView.goal`),value:Et(t.goal)}),a(R(`sessionsView.goalNote`),t.goal?.lastStatusNote),a(R(`sessionsView.model`),t.model),a(R(`sessionsView.provider`),t.modelProvider),a(R(`sessionsView.runtime`),E(t.agentRuntime)),a(R(`sessionsView.runDuration`),xn(t.runtimeMs)),a(R(`sessionsView.surface`),t.surface),a(R(`sessionsView.subject`),t.subject),a(R(`sessionsView.room`),t.room),a(R(`sessionsView.space`),t.space),a(R(`sessionsView.sessionId`),t.sessionId);for(let[e,n]of[[R(`sessionsView.activeRun`),t.hasActiveRun],[R(`sessionsView.archived`),t.archived],[R(`sessionsView.pinned`),t.pinned]])typeof n==`boolean`&&i.push({label:e,value:R(n?`common.yes`:`common.no`)});return i}function Y(e){return e.groupBy===`category`?8:7}function wn(e){return R(Jn[e]??Jn.none)}function Tn(e,t){let{id:n}=e;if(t.groupBy===`date`)return R({today:`sessionsView.dateToday`,yesterday:`sessionsView.dateYesterday`,week:`sessionsView.dateThisWeek`,older:`sessionsView.dateOlder`}[n]??`sessionsView.dateNoActivity`);if(n===``)return R(`sessionsView.ungrouped`);if(t.groupBy===`agent`){let e=G(t.agentIdentityById,n),r=o(e?.name);if(r){let t=o(e?.emoji);return t?`${t} ${r}`:r}}return t.groupBy===`person`&&e.rows[0]?.owner?.actor.label?.trim()||n}function X(e,t){e.currentTarget?.classList.toggle(`session-drop-target--active`,t)}function En(e,t){if(e.groupBy!==`category`||e.groupWriteDisabledReason)return{dragover:P,dragleave:P,drop:P};let n=e=>e.dataTransfer?.types.includes(V)===!0;return{dragover:e=>{n(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),X(e,!0))},dragleave:e=>X(e,!1),drop:r=>{if(!n(r))return;r.preventDefault(),X(r,!1);let i=r.dataTransfer?.getData(V);i&&e.onAssignCategory(i,t)}}}function Dn(e,t){let n=Tn(e,t),r=e.rows.length===1?R(`sessionsView.groupRowCountOne`,{count:`1`}):R(`sessionsView.groupRowCount`,{count:String(e.rows.length)}),i=En(t,e.id===``?null:e.id);return F`
    <tr
      class="session-group-row"
      @dragover=${i.dragover}
      @dragleave=${i.dragleave}
      @drop=${i.drop}
    >
      <td colspan=${Y(t)}>
        <div class="session-group-row__header">
          <span class="session-group-row__icon" aria-hidden="true">${L.folder}</span>
          <span class="session-group-row__label">${n}</span>
          <span class="session-group-row__count">${r}</span>
        </div>
      </td>
    </tr>
  `}function On(e,t){let n=o(e.category)??``,r=[...t.knownCategories];return n&&!r.includes(n)&&r.push(n),F`
    <td>
      <select
        ?disabled=${t.loading||!!t.groupWriteDisabledReason}
        title=${t.groupWriteDisabledReason??P}
        aria-label=${R(`sessionsView.moveToGroup`)}
        class="session-group-select"
        @change=${r=>{if(t.groupWriteDisabledReason)return;let i=r.target;if(i.value===Q){i.value=n,t.onRequestNewCategory(e.key);return}t.onAssignCategory(e.key,i.value||null)}}
      >
        <option value="" ?selected=${!n}>${R(`sessionsView.ungrouped`)}</option>
        ${r.map(e=>F`<option value=${e} ?selected=${n===e}>${e}</option>`)}
        <option value=${Q}>${R(`sessionsView.newGroup`)}</option>
      </select>
    </td>
  `}function kn(e){return e instanceof Element&&!!e.closest(`a, button, input, label, select, textarea`)}function An(e){let t=[`session-filter-check`,`session-filter-toggle`,e.extraClass??``,e.checked?`session-filter-check--active`:``].filter(Boolean).join(` `);return F`
    <openclaw-tooltip .content=${e.title}>
      <label class=${t}>
        <input
          name=${e.name}
          class="session-filter-check__input"
          type="checkbox"
          .checked=${e.checked}
          @change=${t=>e.onChange(t.target.checked)}
        />
        <span class="session-filter-check__mark" aria-hidden="true">${L.check}</span>
        <span class="session-filter-check__label">${e.label}</span>
      </label>
    </openclaw-tooltip>
  `}function Z(e){return F`
    <label class="session-override-field">
      <span class="session-override-field__label">${e.label}</span>
      <select
        class="settings-select"
        ?disabled=${e.disabled}
        title=${e.disabledReason??P}
        @change=${t=>e.onChange(t.target.value)}
      >
        ${e.options.map(t=>F`<option value=${t.value} ?selected=${e.current===t.value}>
              ${t.label}
            </option>`)}
      </select>
    </label>
  `}function jn(e){let t=e.result?.sessions??[],n=mn(t,e.searchQuery,e.agentIdentityById),r=hn(n,e.sortColumn,e.sortDir),i=r.length,a=Math.max(1,Math.ceil(i/e.pageSize)),o=Math.min(e.page,a-1),s=e.groupBy===`none`?null:ut({rows:r,mode:e.groupBy,knownCategories:e.knownCategories}),c=gn(s?s.flatMap(e=>e.rows):r,o,e.pageSize),l=t.length===0?_n(e):n.length===0,u=t.filter(e=>T(e)).length,d=t.filter(e=>e.archived===!0).length,f=e.statusFilter===`archived`?R(`sessionsView.noArchivedSessions`):e.statusFilter===`active`?R(`sessionsView.noActiveSessions`):R(`sessionsView.noSessions`),p=(t,n,r=``)=>{let i=e.sortColumn===t,a=i&&e.sortDir===`asc`?`desc`:`asc`;return F`
      <th
        class=${r}
        data-sortable
        data-sort-dir=${i?e.sortDir:``}
        aria-sort=${i?e.sortDir===`asc`?`ascending`:`descending`:P}
        @click=${()=>e.onSortChange(t,i?a:`desc`)}
      >
        <button class="data-table-sort-button" type="button">
          ${n}
          <span class="data-table-sort-icon" aria-hidden="true">${L.arrowUpDown}</span>
        </button>
      </th>
    `},m=F`
    ${R(`sessionsView.title`)}
    ${e.result?F`
          <openclaw-tooltip .content=${R(`sessionsView.store`,{path:e.result.path})}>
            <span class="settings-count">${t.length}</span>
          </openclaw-tooltip>
        `:P}
    ${e.result?un(t,u,e.statusFilter):P}
  `,h=F`
    ${e.statusFilter===`archived`?F`
          <button
            class="btn danger"
            ?disabled=${e.loading||d===0||!!e.deleteArchivedDisabledReason}
            title=${e.deleteArchivedDisabledReason??P}
            @click=${e.onDeleteAllArchived}
          >
            ${L.trash} ${R(`sessionsView.deleteAllArchived`)}
          </button>
        `:P}
    <button class="btn" ?disabled=${e.loading} @click=${e.onRefresh}>
      ${e.loading?R(`common.loading`):R(`common.refresh`)}
    </button>
  `,g=[e.error?F`<div class="sessions-error" role="alert">${e.error}</div>`:P,Dt({title:R(`sessionsView.transcriptSearchTitle`)},fn(e,t)),Dt({title:m,actions:h},Pn(e,{paginated:c,groups:s,emptyBecauseFiltered:l,emptyMessage:f,totalRows:i,totalPages:a,page:o,sortHeader:p}))];return St(g,{wide:!0})}function Mn(e,t){e.currentTarget instanceof Element&&e.currentTarget.previousElementSibling?.setAttribute(`aria-expanded`,String(t))}function Nn(e){let t=[[`activeMinutes`,`minutes`,R(`sessionsView.active`),R(`sessionsView.activeTooltip`,{count:e.activeMinutes.trim()}),R(`sessionsView.minutesPlaceholder`),e.statusFilter!==`active`],[`limit`,`limit`,R(`sessionsView.limit`),R(`sessionsView.limitTooltip`),P,!1]],n=[[`includeGlobal`,R(`sessionsView.global`),R(`sessionsView.globalTooltip`)],[`includeUnknown`,R(`sessionsView.unknown`),R(`sessionsView.unknownTooltip`)]],{activeMinutes:r,limit:i,includeGlobal:a,includeUnknown:o}=e,s=(t,n)=>e.onFiltersChange({activeMinutes:r,limit:i,includeGlobal:a,includeUnknown:o,[t]:n}),c=r.trim()!==``||i.trim()!==`50`||!a||o||e.groupBy!==`none`;return F`
    <button
      id="sessions-filter-popover-trigger"
      type="button"
      class="btn btn--sm sessions-filter-popover__trigger ${c?`active`:``}"
      title=${R(`sessionsView.filters`)}
      aria-label=${R(`sessionsView.filters`)}
      aria-haspopup="dialog"
      aria-expanded="false"
    >
      ${L.listFilter}
    </button>
    <wa-popover
      class="sessions-filter-popover"
      for="sessions-filter-popover-trigger"
      placement="bottom-end"
      without-arrow
      @wa-show=${e=>Mn(e,!0)}
      @wa-hide=${e=>Mn(e,!1)}
    >
      <div class="sessions-filter-popover__panel">
        <div class="sessions-filter-popover__fields">
          ${t.map(([t,n,r,i,a,o])=>F`
              <openclaw-tooltip .content=${i}>
                <label class="session-filter-field">
                  <span class="session-filter-label">${r}</span>
                  <input
                    class="session-filter-input session-filter-input--${n}"
                    placeholder=${a}
                    .value=${e[t]}
                    ?disabled=${o}
                    @input=${e=>s(t,e.target.value)}
                  />
                </label>
              </openclaw-tooltip>
            `)}
        </div>
        <div
          class="session-filter-toggle-group"
          role="group"
          aria-label=${R(`sessionsView.sourceFilters`)}
        >
          ${n.map(([t,n,r])=>An({name:t,checked:e[t],label:n,title:r,onChange:e=>s(t,e)}))}
        </div>
        <label class="session-groupby">
          <span class="session-groupby__label">${R(`sessionsView.groupBy`)}</span>
          <select
            class="session-groupby__select"
            @change=${t=>e.onGroupByChange(t.target.value)}
          >
            ${_t.filter(t=>t!==`person`||e.personGroupingAvailable).map(t=>F`
                <option value=${t} ?selected=${e.groupBy===t}>
                  ${wn(t)}
                </option>
              `)}
          </select>
        </label>
        ${e.groupBy===`category`?F`
              <button
                class="btn btn--sm"
                ?disabled=${!!e.groupWriteDisabledReason}
                title=${e.groupWriteDisabledReason??P}
                @click=${()=>e.onRequestNewCategory()}
              >
                ${L.plus} ${R(`sessionsView.newGroup`)}
              </button>
            `:P}
      </div>
    </wa-popover>
  `}function Pn(e,t){let{paginated:n,groups:r,emptyBecauseFiltered:i,emptyMessage:a,totalRows:o,totalPages:s,page:c}=t,l=t.sortHeader,u=i?R(`sessionsView.noSessionsMatchFilters`):a,d=r?new Set(n.map(e=>e.key)):null;return F`
    <div
      class="sessions-toolbar sessions-filter-bar"
      aria-label=${R(`sessionsView.filterControls`)}
    >
      <div class="data-table-search sessions-toolbar__search">
        ${L.search}
        <input
          type="text"
          placeholder=${R(`sessionsView.searchPlaceholder`)}
          .value=${e.searchQuery}
          @input=${t=>e.onSearchChange(t.target.value)}
        />
      </div>
      ${bt({value:e.statusFilter,ariaLabel:R(`sessionsView.sessionState`),className:`sessions-view-segment`,options:[{value:`active`,label:R(`common.active`)},{value:`archived`,label:R(`sessionsView.archived`),title:R(`sessionsView.archivedOnlyTooltip`)},{value:`all`,label:R(`sessionsView.all`)}],onChange:t=>e.onStatusFilterChange(t)})}
      ${Nn(e)}
    </div>

    ${e.selectedKeys.size>0?F`
          <div class="data-table-bulk-bar">
            <span>${R(`sessionsView.selected`,{count:String(e.selectedKeys.size)})}</span>
            <button class="btn btn--sm" @click=${e.onDeselectAll}>
              ${R(`common.unselect`)}
            </button>
            <button
              class="btn btn--sm danger"
              ?disabled=${e.loading||!!e.deleteSelectedDisabledReason}
              title=${e.deleteSelectedDisabledReason??P}
              @click=${e.onDeleteSelected}
            >
              ${L.trash} ${R(`sessionsView.deleteSelected`)}
            </button>
          </div>
        `:P}

    <div class="data-table-container">
      <table class="data-table sessions-table">
        <thead>
          <tr>
            <th class="data-table-checkbox-col">
              ${n.length>0?F`<input
                    type="checkbox"
                    .checked=${n.length>0&&n.every(t=>e.selectedKeys.has(t.key))}
                    .indeterminate=${n.some(t=>e.selectedKeys.has(t.key))&&!n.every(t=>e.selectedKeys.has(t.key))}
                    @change=${()=>{n.every(t=>e.selectedKeys.has(t.key))?e.onDeselectPage(n.map(e=>e.key)):e.onSelectPage(n.map(e=>e.key))}}
                    aria-label=${R(`sessionsView.selectAllOnPage`)}
                  />`:P}
            </th>
            ${l(`key`,R(`sessionsView.key`),`data-table-key-col`)}
            ${e.groupBy===`category`?F`<th>${R(`sessionsView.group`)}</th>`:P}
            ${l(`kind`,R(`sessionsView.kind`))}
            <th class="session-status-col">${R(`sessionsView.status`)}</th>
            ${l(`updated`,R(`sessionsView.updated`))}
            ${l(`tokens`,R(`sessionsView.tokens`))}
            <th class="session-actions-col">
              <span class="sr-only">${R(`sessionsView.actions`)}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          ${e.loading&&!e.result?pn(Y(e)):n.length===0?F`
                  <tr>
                    <td colspan=${Y(e)} class="data-table-empty-cell">
                      <div class="data-table-empty-state" role="status" aria-live="polite">
                        <div class="data-table-empty-state__message">
                          ${i?L.search:L.messageSquare}
                          <span>${u}</span>
                        </div>
                        ${i?F`
                              <button class="btn btn--sm" @click=${e.onClearFilters}>
                                ${R(`sessionsView.showAll`)}
                              </button>
                            `:P}
                      </div>
                    </td>
                  </tr>
                `:r?r.flatMap(t=>{let n=t.rows.filter(e=>d?.has(e.key));if(n.length===0&&t.rows.length>0)return[];let r=n.flatMap(t=>Fn(t,e));return r.unshift(Dn(t,e)),r}):n.flatMap(t=>Fn(t,e))}
        </tbody>
      </table>
    </div>

    ${o>0?F`
          <div class="data-table-pagination">
            <div class="data-table-pagination__info">
              ${R(`sessionsView.pagination`,{start:String(c*e.pageSize+1),end:String(Math.min((c+1)*e.pageSize,o)),total:String(o)})}
            </div>
            <div class="data-table-pagination__controls">
              <select
                class="data-table-pagination__size"
                aria-label=${R(`sessionsView.pageSize`)}
                .value=${String(e.pageSize)}
                @change=${t=>e.onPageSizeChange(Number(t.target.value))}
              >
                ${Vn.map(t=>F`<option value=${t} ?selected=${t===e.pageSize}>
                      ${R(`sessionsView.rowsPerPage`,{count:String(t)})}
                    </option>`)}
              </select>
              <button ?disabled=${c<=0} @click=${()=>e.onPageChange(c-1)}>
                ${R(`common.previous`)}
              </button>
              <button
                ?disabled=${c>=s-1}
                @click=${()=>e.onPageChange(c+1)}
              >
                ${R(`common.next`)}
              </button>
            </div>
          </div>
        `:P}
  `}function Fn(e,t){let n=e.updatedAt?D(e.updatedAt):R(`common.na`),r=e.latestCompactionCheckpoint,i=e.compactionCheckpointCount??0,a=Math.max(i,+!!r),s=i>0||!!r,l=t.expandedSessionKey===e.key,u=`session-details-${encodeURIComponent(e.key)}`,f=o(e.displayName)??null,p=o(e.label)??``,m=!!(f&&f!==e.key&&f!==p),h=d(e.key),g=h?G(t.agentIdentityById,h.agentId):null,_=o(g?.emoji)??``,v=o(g?.name)??``,y=v&&h?`${_?`${_} `:``}${v} (${h.channel})`:null,b=y??e.key,x=e.kind!==`global`,C=x?A({face:c(e),sessionKey:e.key,fallbackAgentId:t.agentId,basePath:t.basePath,row:e,mainKey:t.mainKey,preferenceDerivedFace:!0}).href:null,w=`session-kind session-kind--${J(e)}`,T=[`session-data-row`,`session-data-row--expandable`,t.statusFilter===`all`&&e.archived===!0?`session-data-row--archived`:``,l?`session-data-row--expanded`:``,t.sessionMenu?.key===e.key?`session-data-row--menu-open`:``].filter(Boolean).join(` `),te=R(l?`sessionsView.hideSessionDetails`:`sessionsView.showSessionDetails`,{count:b}),E=t.groupBy===`category`,O=En(t,o(e.category)??null),k=n=>ee(n,n instanceof KeyboardEvent?n.currentTarget.querySelector(`button[aria-haspopup="menu"]`):null,(n,r,i)=>t.onOpenSessionMenu(e,{x:r,y:i},n));return[F`<tr
      class=${T}
      tabindex="0"
      aria-expanded=${String(l)}
      aria-controls=${u}
      draggable=${E?`true`:P}
      aria-description=${E?R(`sessionsView.dragSessionHint`):P}
      @dragstart=${E?t=>{t.dataTransfer?.setData(V,e.key),t.dataTransfer&&(t.dataTransfer.effectAllowed=`move`)}:P}
      @dragover=${O.dragover}
      @dragleave=${O.dragleave}
      @drop=${O.drop}
      @contextmenu=${k}
      @click=${n=>{kn(n.target)||t.onToggleDetails(e.key)}}
      @keydown=${n=>{k(n),!n.defaultPrevented&&(kn(n.target)||(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),t.onToggleDetails(e.key)))}}
    >
      <td class="data-table-checkbox-col">
        <input
          type="checkbox"
          .checked=${t.selectedKeys.has(e.key)}
          @change=${()=>t.onToggleSelect(e.key)}
          aria-label=${`${R(`sessionsView.selectSession`)}: ${e.key}`}
        />
      </td>
      <td class="data-table-key-col">
        <openclaw-tooltip .content=${b}>
          <div class=${y?`session-key-cell`:`mono session-key-cell`}>
            ${cn(e)}
            <div class="session-key-cell__text">
              <span class="session-key-cell__primary">
                ${e.unread===!0?F`<span
                      class="session-unread-dot"
                      role="img"
                      aria-label=${R(`sessionsView.unread`)}
                    ></span>`:P}
                ${x?F`<a
                      href=${C}
                      class="session-link"
                      @click=${n=>{S(n)&&t.onNavigateToChat&&(n.preventDefault(),t.onNavigateToChat(e.key))}}
                      >${y??e.key}</a
                    >`:F`<span>${y??e.key}</span>`}
                ${p?F`<span class="session-label-chip" title=${p}
                      >${p}</span
                    >`:P}
              </span>
              ${m?F`<span class="muted session-key-display-name">${f}</span>`:P}
            </div>
          </div>
        </openclaw-tooltip>
      </td>
      ${E?On(e,t):P}
      <td>
        <span class=${w}>${J(e)}</span>
      </td>
      <td class="session-status-col">
        <div class="session-status-stack">
          ${sn(e)} ${Sn(e.goal)}
          ${t.statusFilter===`all`&&e.archived===!0?H({kind:`muted`,label:R(`sessionsView.archived`)}):P}
        </div>
      </td>
      <td>${n}</td>
      <td class="session-token-cell">${ln(e)}</td>
      <td class="session-actions-cell">
        <div class="session-actions">
          <button
            class="session-details-toggle"
            type="button"
            aria-expanded=${String(l)}
            aria-controls=${u}
            aria-label=${te}
            @click=${n=>{n.stopPropagation(),t.onToggleDetails(e.key)}}
          >
            ${a>0?F`<span class="settings-count session-compaction-count"
                  >${a}</span
                >`:P}
            ${L.chevronDown}
          </button>
          <button
            class="icon-btn"
            type="button"
            title=${R(`chat.sidebar.openSessionMenu`)}
            aria-label=${R(`chat.sidebar.openSessionMenu`)}
            aria-haspopup="menu"
            aria-expanded=${String(t.sessionMenu?.key===e.key)}
            @click=${n=>{n.stopPropagation();let r=n.currentTarget,i=r.getBoundingClientRect();t.onOpenSessionMenu(e,{x:i.right,y:i.bottom+4},r)}}
          >
            ${L.moreHorizontal}
          </button>
        </div>
      </td>
    </tr>`,...l?[In({row:e,props:t,detailsId:u,friendlyKeyLabel:y,displayName:f,showDisplayName:m,kindClass:w,updated:n,visibleCheckpointCount:a,hasCheckpoints:s})]:[]]}function In(e){let{row:t,props:n,detailsId:r,friendlyKeyLabel:i,displayName:a,showDisplayName:s,kindClass:c,updated:l,visibleCheckpointCount:u,hasCheckpoints:d}=e,f=t.thinkingLevel??``,p=f?B(f):``,m=K(an(t,n.result?.defaults),p),h=t.fastMode===`auto`?`auto`:t.fastMode===!0?`on`:t.fastMode===!1?`off`:``,g=K(q(zn),h),_=t.verboseLevel??``,v=K(q(Rn,!0),_),y=t.reasoningLevel??``,b=K(q(Bn),y),x=n.checkpointItemsByKey[t.key]??[],S=n.checkpointErrorByKey[t.key],C=yn(u),w=Cn({row:t,updated:l,checkpointCount:u});return F`<tr id=${r} class="session-details-row">
    <td colspan=${Y(n)}>
      <div class="session-details-panel">
        <div class="session-details-panel__hero">
          <div>
            <div class="session-details-panel__eyebrow">${R(`sessionsView.sessionDetails`)}</div>
            <div class="session-details-panel__title">${i??t.key}</div>
            ${s?F`<div class="muted session-details-panel__subtitle">${a}</div>`:P}
          </div>
          <div class="session-details-panel__badges">
            ${sn(t)} ${Sn(t.goal)}
            <span class=${c}>${J(t)}</span>
          </div>
        </div>

        <div class="session-details-section">
          <div class="session-details-panel__eyebrow">${R(`sessionsView.overrides`)}</div>
          <div class="session-overrides-grid">
            <label class="session-override-field">
              <span class="session-override-field__label">${R(`sessionsView.label`)}</span>
              <input
                class="settings-input"
                .value=${t.label??``}
                ?disabled=${n.loading||!!n.patchWriteDisabledReason}
                title=${n.patchWriteDisabledReason??P}
                placeholder=${R(`sessionsView.optionalPlaceholder`)}
                @change=${e=>{let r=o(e.target.value)??null;n.onPatch(t.key,{label:r})}}
              />
            </label>
            ${Z({label:R(`sessionsView.thinking`),disabled:n.loading||!!n.patchAdminDisabledReason,disabledReason:n.patchAdminDisabledReason,options:m,current:p,onChange:e=>n.onPatch(t.key,{thinkingLevel:e||null})})}
            ${Z({label:R(`sessionsView.fast`),disabled:n.loading||!!n.patchAdminDisabledReason,disabledReason:n.patchAdminDisabledReason,options:g,current:h,onChange:e=>n.onPatch(t.key,{fastMode:e===``?null:e===`auto`?`auto`:e===`on`})})}
            ${Z({label:R(`sessionsView.verbose`),disabled:n.loading||!!n.patchAdminDisabledReason,disabledReason:n.patchAdminDisabledReason,options:v,current:_,onChange:e=>n.onPatch(t.key,{verboseLevel:e||null})})}
            ${Z({label:R(`sessionsView.reasoning`),disabled:n.loading||!!n.patchAdminDisabledReason,disabledReason:n.patchAdminDisabledReason,options:b,current:y,onChange:e=>n.onPatch(t.key,{reasoningLevel:e||null})})}
          </div>
        </div>

        <div class="session-details-grid">
          ${w.map(e=>F`
              <div class="session-detail-stat">
                <div class="session-detail-stat__label">${e.label}</div>
                <openclaw-tooltip .content=${e.value}>
                  <div class="session-detail-stat__value">${e.value}</div>
                </openclaw-tooltip>
              </div>
            `)}
        </div>

        <div class="session-details-section">
          <div class="session-details-section__header">
            <div>
              <div class="session-details-panel__eyebrow">
                ${R(`sessionsView.compactionHistory`)}
              </div>
              <div class="session-details-section__title">${C}</div>
            </div>
          </div>
          ${n.checkpointLoadingKey===t.key?F`<div class="muted session-details-empty">
                ${R(`sessionsView.loadingCheckpoints`)}
              </div>`:S?F`<div class="callout danger" role="alert">${S}</div>`:!d||x.length===0?F`<div class="muted session-details-empty">
                    ${R(`sessionsView.noCheckpoints`)}
                  </div>`:F`
                    <div class="session-checkpoint-list">
                      ${x.map(e=>F`
                          <div class="session-checkpoint-card">
                            <div class="session-checkpoint-card__header">
                              <strong>
                                ${vn(e.reason)} ·
                                ${D(e.createdAt)}
                              </strong>
                              <span class="muted session-checkpoint-card__delta">
                                ${bn(e)}
                              </span>
                            </div>
                            ${e.summary?F`<div class="session-checkpoint-card__summary">
                                  ${e.summary}
                                </div>`:F`<div class="muted">${R(`sessionsView.noSummary`)}</div>`}
                            <div class="session-checkpoint-card__actions">
                              <button
                                class="btn btn--sm"
                                ?disabled=${n.checkpointBusyKey===e.checkpointId||!!n.checkpointBranchDisabledReason}
                                title=${n.checkpointBranchDisabledReason??P}
                                @click=${()=>n.onBranchFromCheckpoint(t.key,e.checkpointId)}
                              >
                                ${R(`sessionsView.branchFromCheckpoint`)}
                              </button>
                              <button
                                class="btn btn--sm"
                                ?disabled=${n.checkpointBusyKey===e.checkpointId||!!n.checkpointRestoreDisabledReason}
                                title=${n.checkpointRestoreDisabledReason??P}
                                @click=${()=>n.onRestoreCheckpoint(t.key,e.checkpointId)}
                              >
                                ${R(`sessionsView.restoreCheckpoint`)}
                              </button>
                            </div>
                          </div>
                        `)}
                    </div>
                  `}
        </div>
      </div>
    </td>
  </tr>`}var Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Q,Jn;function Yn(){return(Yn=e((()=>{i(),Se(),At(),Pe(),Fe(),Le(),Mt(),xt(),Ie(),f(),Qe(),_e(),te(),Wt(),ye(),it(),ft(),y(),N(),w(),Ln=[`off`,`minimal`,`low`,`medium`,`high`],Rn=[``,`off`,`on`,`full`],zn=[``,`auto`,`on`,`off`],Bn=[``,`off`,`on`,`stream`],Vn=[10,25,50,100],Hn={queued:`sessionsView.statusQueued`,running:`sessionsView.statusRunning`,done:`sessionsView.statusDone`,failed:`sessionsView.statusFailed`,killed:`sessionsView.statusKilled`,timeout:`sessionsView.statusTimeout`},Un={cron:L.clock,direct:L.messageSquare,group:L.users,global:L.globe,unknown:L.circle},Wn=65,Gn=85,Kn=4,qn={manual:`sessionsView.manual`,"auto-threshold":`sessionsView.autoThreshold`,"overflow-retry":`sessionsView.overflowRetry`,"timeout-retry":`sessionsView.timeoutRetry`},Q=`__new-group__`,Jn={none:`sessionsView.groupByNone`,category:`sessionsView.groupByCategory`,person:`sessionsView.groupByPerson`,channel:`sessionsView.groupByChannel`,kind:`sessionsView.groupByKind`,agent:`sessionsView.groupByAgent`,date:`sessionsView.groupByDate`}})))()}var Xn,$;function Zn(){return(Zn=e((()=>{Re(),He(),i(),Se(),Ce(),je(),Ne(),Ae(),ke(),Kt(),It(),rt(),Tt(),Ze(),nt(),qe(),Jt(),xt(),Bt(),Ie(),ce(),$e(),ae(),We(),ht(),_(),dt(),le(),lt(),y(),N(),pt(),kt(),Pt(),p(),h(),Rt(),Vt(),ie(),be(),Zt(),en(),rn(),x(),Yn(),t(),Xn=`https://docs.openclaw.ai/concepts/session`,$=class extends he{constructor(...e){super(...e),this.result=null,this.loading=!1,this.error=null,this.activeMinutes=``,this.limit=`50`,this.includeGlobal=!0,this.includeUnknown=!1,this.statusFilter=`active`,this.searchQuery=``,this.transcriptSearchQuery=``,this.submittedTranscriptSearchQuery=``,this.transcriptSearch={status:`idle`},this.sortColumn=`updated`,this.sortDir=`desc`,this.groupBy=tn(),this.page=0,this.pageSize=25,this.selectedKeys=new Set,this.sessionMenu=null,this.sessionMenuWork=null,this.expandedSessionKey=null,this.deepLinkSessionKey=null,this.checkpointItemsByKey={},this.checkpointTaskKey=null,this.checkpointBusyKey=null,this.checkpointErrorByKey={},this.pageEpoch=0,this.routeDataEnabled=!0,this.sessionMutationPending=!1,this.sessionMenuTrigger=null,this.sessionMenuWorkVersion=0,this.observeAgentScope=Xe(()=>{this.resetTranscriptSearchState(this.transcriptSearchQuery),this.deepLinkSessionKey||(this.page=0,this.selectedKeys=new Set,this.routeDataEnabled=!1,this.bindSessionList()),this.requestUpdate()}),this.subscriptions=new ge(this).watch(()=>this.context?.agentIdentity,(e,t)=>e.subscribe(t)).effect(()=>this.context?.agentSelection,e=>this.observeAgentScope(e)).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t)).watch(()=>this.context?.workboard,(e,t)=>e.subscribe(t)),this.gatewayLifecycle=new Ht(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>{let e=this.listBinding?.sessions.listSnapshot(this.listBinding.query).result;this.resetProviderState(),this.appliedListResult=e},invalidateRequests:()=>this.invalidatePageWork()}),this.transcriptSearchTask=new Ve(this,{args:()=>this.transcriptSearchArgs(),task:async([e,t,n,r,i])=>{if(!e||!t||!n||!i)return null;let a=await Ot({client:e,query:t,listSessions:n.sessions.list,listOptions:this.sessionListOptions(n),resolveAgentId:e=>b(e)?.agentId??this.sessionAgentId(e,n)});return{results:a.results,indexing:a.indexing===!0,truncated:a.truncated===!0}},onComplete:e=>{this.transcriptSearch=e?{status:`results`,...e}:{status:`idle`}},onError:e=>{this.transcriptSearch={status:`error`,message:M(e)}}}),this.checkpointTask=new Ve(this,{autoRun:!1,args:()=>[null,``],task:async([e,t])=>!e||!t?Be:{sessionKey:t,checkpoints:await e.sessions.listCheckpoints(t,{agentId:this.sessionAgentId(t,e.context)})},onComplete:({sessionKey:e,checkpoints:t})=>{this.checkpointItemsByKey={...this.checkpointItemsByKey,[e]:t}},onError:e=>{let t=this.checkpointTaskKey;t&&(this.checkpointErrorByKey={...this.checkpointErrorByKey,[t]:M(e)})}}),this.dialogLifecycle=null}transcriptSearchArgs(){let e=this.context,t=e?.gateway.snapshot;return[t?.phase===`connected`?t.client??null:null,this.submittedTranscriptSearchQuery,e??null,e?.agentSelection.state.scopeId??null,t?z(t,`sessions.search`)===!0:!1]}willUpdate(e){let t=this.context?.sessions;t&&this.listBinding&&this.listBinding.sessions!==t&&(this.unsubscribeList?.(),this.unsubscribeList=void 0,this.listBinding=void 0,this.invalidatePageWork(),this.resetProviderState()),(e.has(`routeData`)||e.has(`context`))&&this.applyRouteData(),this.bindSessionList()}disconnectedCallback(){this.unsubscribeList?.(),this.unsubscribeList=void 0,this.listBinding=void 0,this.subscriptions.clear(),this.invalidatePageWork(),this.dialogLifecycle?.abort(),super.disconnectedCallback()}invalidatePageWork(){this.pageEpoch+=1,this.submittedTranscriptSearchQuery=``,this.transcriptSearch={status:`idle`},this.transcriptSearchTask.run(this.transcriptSearchArgs()),this.resetCheckpointTask(),this.loading=!1,this.checkpointBusyKey=null,this.sessionMutationPending=!1,this.closeSessionMenu()}resetProviderState(){this.result=null,this.error=null,this.loading=!1,this.resetTranscriptSearchState(``),this.selectedKeys=new Set,this.expandedSessionKey=null,this.deepLinkSessionKey=null,this.checkpointItemsByKey={},this.checkpointTaskKey=null,this.checkpointBusyKey=null,this.checkpointErrorByKey={},this.appliedListResult=void 0}captureRequestScope(){let e=this.context;if(!this.isConnected||!e)return null;let t=e.gateway,n=this.gatewayLifecycle.gateway===t?this.gatewayLifecycle.client:null;return!this.gatewayLifecycle.connected||!n?null:{epoch:this.pageEpoch,context:e,gateway:t,sessions:e.sessions,workboard:e.workboard,client:n}}isRequestScopeCurrent(e){let t=this.context,n=t?.gateway;return this.isConnected&&this.pageEpoch===e.epoch&&t===e.context&&n===e.gateway&&t.sessions===e.sessions&&t.workboard===e.workboard&&n.snapshot.phase===`connected`&&n.snapshot.client===e.client}mutationDisabledReason(e){let t=xe(this.context?.gateway.snapshot,e);return t.allowed?void 0:t.reason}requireMutationAccess(e,t){let n=xe(e.gateway.snapshot,t);return n.allowed?!0:(this.error=n.reason,!1)}selectedDeleteDisabledReason(){let e=new Map(this.result?.sessions.map(e=>[e.key,e])??[]);for(let t of this.selectedKeys){let n=e.get(t),r=this.mutationDisabledReason({method:`sessions.delete`,params:{key:t,...n?.archived===!0?{archivedOnly:!0}:{}}});if(r)return r}}applyRouteData(){let e=this.routeData,t=this.context;if(!(!e||!t)&&(e!==this.appliedRouteData&&(this.appliedRouteData=e,this.routeDataEnabled=!0),this.routeDataEnabled)){if(this.statusFilter=e.statusFilter,e.expandedSessionKey?(this.activeMinutes=``,this.limit=`50`,this.includeGlobal=!0,this.includeUnknown=!0,this.searchQuery=``,this.page=0,this.selectedKeys=new Set):(this.activeMinutes=``,this.limit=`50`,this.includeGlobal=!0,this.includeUnknown=!1),this.expandedSessionKey=e.expandedSessionKey,this.deepLinkSessionKey=e.expandedSessionKey,!this.gatewayLifecycle.isRouteDataCurrent(e)||e.sessions!==t.sessions){this.routeDataEnabled=!1,this.refreshSessionList(),e.expandedSessionKey&&this.loadCheckpoint(e.expandedSessionKey);return}this.result=e.result?g(e.result,{archivedFilter:e.statusFilter}):null,this.appliedListResult=e.result,this.error=e.error,this.loading=e.loading,this.ensureAgentIdentities(this.result),e.expandedSessionKey&&this.loadCheckpoint(e.expandedSessionKey)}}sessionAgentId(e,t=this.context){if(!t)return;let{agentId:n}=k({assistantAgentId:t.agentSelection.state.selectedId,hello:t.gateway.snapshot.hello},e);return n}sessionPathAgentId(e,t){return this.sessionAgentId(e,t)??u(t)}sessionListOptions(e){return l(e,{activeMinutes:r(this.activeMinutes),limit:r(this.limit)??50,includeGlobal:this.includeGlobal,includeUnknown:this.includeUnknown,statusFilter:this.statusFilter,deepLinkSessionKey:this.deepLinkSessionKey})}bindSessionList(e=!0){let t=this.context;if(!t)return;let n=t.sessions,r=this.sessionListOptions(t),i=JSON.stringify(r),a=this.listBinding;if(a?.sessions===n&&a.key===i)return a;this.unsubscribeList?.(),this.resetTranscriptSearchState(this.transcriptSearchQuery);let o={sessions:n,query:r,key:i};this.listBinding=o,this.appliedListResult=void 0;let s=e=>{this.applyListSnapshot(o,e)};this.unsubscribeList=n.subscribeList(r,s);let c=n.listSnapshot(r);return s(c),e&&!c.result&&!c.loading&&t.gateway.snapshot.phase===`connected`&&n.refreshList({...r,force:!0}),o}applyListSnapshot(e,t){if(this.listBinding!==e||this.context?.sessions!==e.sessions)return;this.loading=t.loading,this.error=t.error;let n=t.result;if(!n||n===this.appliedListResult)return;let r=this.result;this.appliedListResult=n,this.result=g(n,{archivedFilter:this.statusFilter}),this.ensureAgentIdentities(this.result);let i=this.reconcileCheckpointCache(r,this.result);i&&this.loadCheckpoint(i)}async refreshSessionList(e=this.captureRequestScope()){if(!e)return;this.routeDataEnabled=!1;let t=this.bindSessionList(!1);!t||t.sessions!==e.sessions||!this.isRequestScopeCurrent(e)||(await t.sessions.refreshList({...t.query,force:!0}),this.isRequestScopeCurrent(e)&&this.listBinding===t&&this.applyListSnapshot(t,t.sessions.listSnapshot(t.query)))}adoptCurrentListSnapshot(){let e=this.listBinding;e&&this.applyListSnapshot(e,e.sessions.listSnapshot(e.query))}resetTranscriptSearchState(e){this.transcriptSearchQuery=e,this.submittedTranscriptSearchQuery=``,this.transcriptSearch={status:`idle`},this.transcriptSearchTask.run(this.transcriptSearchArgs())}updateTranscriptSearchQuery(e){e!==this.transcriptSearchQuery&&this.resetTranscriptSearchState(e)}clearTranscriptSearch(){this.resetTranscriptSearchState(``)}async runTranscriptSearch(){let e=this.transcriptSearchQuery.trim();if(!e){this.clearTranscriptSearch();return}let t=this.captureRequestScope();!t||z(t.gateway.snapshot,`sessions.search`)!==!0||(this.transcriptSearchQuery=e,this.submittedTranscriptSearchQuery=e,this.transcriptSearch={status:`loading`},await this.transcriptSearchTask.run(this.transcriptSearchArgs()))}ensureAgentIdentities(e){let t=this.context;if(!t||!e)return;let n=Yt(e).filter(e=>!t.agentIdentity.get(e));n.length!==0&&t.agentIdentity.ensure(n)}reconcileCheckpointCache(e,t){let n=new Map((t?.sessions??[]).map(e=>[e.key,e])),r=new Map((e?.sessions??[]).map(e=>[e.key,e])),i={...this.checkpointItemsByKey},a={...this.checkpointErrorByKey},o=null;for(let e of Object.keys(i)){let t=n.get(e),s=r.get(e);(!t||!s||s.compactionCheckpointCount!==t.compactionCheckpointCount||s.latestCompactionCheckpoint?.checkpointId!==t.latestCompactionCheckpoint?.checkpointId)&&(delete i[e],delete a[e],this.expandedSessionKey===e&&(o=e))}return this.checkpointItemsByKey=i,this.checkpointErrorByKey=a,o}updateFilters(e){this.activeMinutes=e.activeMinutes,this.limit=e.limit,this.includeGlobal=e.includeGlobal,this.includeUnknown=e.includeUnknown,this.page=0,this.selectedKeys=new Set,this.deepLinkSessionKey=null,this.refreshSessionList()}updateStatusFilter(e){let t=this.context;e===this.statusFilter||!t||(this.statusFilter=e,this.page=0,this.selectedKeys=new Set,this.deepLinkSessionKey=null,this.loading=!0,this.error=null,t.navigate(`sessions`,e===`active`?void 0:{search:`?status=${e}`}))}async deleteSelected(){let e=[...this.selectedKeys];if(e.length===0||this.loading||this.sessionMutationPending)return;let t=this.captureRequestScope();if(!t)return;let n=new Map(this.result?.sessions.map(e=>[e.key,e])??[]),r=e.map(e=>n.get(e)??{key:e}),i=R(e.length===1?`sessionsView.deleteSelectedConfirmOne`:`sessionsView.deleteSelectedConfirm`,{count:String(e.length)});!await U({message:i,confirmLabel:R(`common.delete`),danger:!0})||!this.isRequestScopeCurrent(t)||await this.deleteSessions(r)}async deleteSessions(e,t={}){if(e.length===0||this.loading||this.sessionMutationPending)return;let n=this.captureRequestScope();if(!n)return;let r=e.map(e=>({key:e.key,agentId:this.sessionAgentId(e.key,n.context),...t,...e.sessionId?{expectedSessionId:e.sessionId}:{},...e.archived===!0?{archivedOnly:!0}:{}}));for(let e of r)if(!this.requireMutationAccess(n,{method:`sessions.delete`,params:e}))return;this.sessionMutationPending=!0;let i=null;try{let e=await n.sessions.deleteMany(r);if(!this.isRequestScopeCurrent(n))return;if(e.preservedWorktrees.length>0&&window.alert(Nt(e.preservedWorktrees)),e.deleted.length>0){let t=new Set(e.deleted),r=new Set(this.selectedKeys);for(let t of e.deleted)r.delete(t);this.selectedKeys=r,this.expandedSessionKey&&t.has(this.expandedSessionKey)&&(this.expandedSessionKey=null),this.deepLinkSessionKey&&t.has(this.deepLinkSessionKey)&&(this.deepLinkSessionKey=null);let i=e.deleted.find(e=>re(e,n.gateway.snapshot.sessionKey));if(i){let e=b(i)?.agentId??n.context.agentSelection.state.selectedId??`main`;Te({selection:n.context.agentSelection,gateway:n.gateway,agentId:e,sessionKey:fe({agentId:e,mainKey:j({agentsList:n.context.agents.state.agentsList,hello:n.gateway.snapshot.hello})})})}}await this.refreshSessionList(n),e.errors.length>0&&(i=ne(e.errors.join(`; `)))}catch(e){this.isRequestScopeCurrent(n)&&(i=M(e))}finally{this.isRequestScopeCurrent(n)&&(this.sessionMutationPending=!1,this.adoptCurrentListSnapshot(),i&&(this.error=i))}}async deleteAllArchived(){let e=this.captureRequestScope();if(!e||this.loading||this.sessionMutationPending)return;let t;try{let{search:n,agentId:r,...i}=this.sessionListOptions(e.context),a=e.context.agentSelection.state.scopeId?.trim(),o={...i,...a?{agentId:a}:{}},s=await gt({list:t=>e.sessions.list({...o,limit:1e3,offset:t}),isCurrent:()=>this.isRequestScopeCurrent(e),missingResultError:e.sessions.state.error??`archived session enumeration returned no result`,stalledPaginationError:`archived session enumeration did not advance`,incompletePaginationError:`archived session enumeration was incomplete`});if(!s)return;t=s}catch(t){this.isRequestScopeCurrent(e)&&(this.error=M(t));return}let n=t.filter(e=>e.archived===!0);n.length!==0&&(!await U({message:R(`sessionsView.deleteAllArchivedConfirm`,{count:String(n.length)}),confirmLabel:R(`common.delete`),danger:!0})||!this.isRequestScopeCurrent(e)||await this.deleteSessions(n,{deleteTranscript:!0}))}async deleteSessionFromMenu(e){let t=o(e.label)??e.key,n=this.captureRequestScope();!n||!await U({message:R(`sessionsView.deleteSessionConfirm`,{session:t}),confirmLabel:R(`common.delete`),danger:!0})||!this.isRequestScopeCurrent(n)||await this.deleteSessions([e])}async stopCloudWorker(e){let t=o(e.label)??e.key,n=Ke(e.placement);if(!n||n.blocksActiveRun&&e.hasActiveRun===!0)return;let r=this.captureRequestScope();if(!r||!await U({message:R(`sessionsView.stopCloudWorkerConfirm`,{session:t}),confirmLabel:R(`sessionsView.stopCloudWorkerConfirmAction`),danger:!0})||!this.isRequestScopeCurrent(r)||!this.requireMutationAccess(r,n))return;this.sessionMutationPending=!0;let i=null;try{let t=b(e.key)?.agentId;await Ft(r.client,{key:e.key,...t?{agentId:t}:{}},r.context.placementStartup),this.isRequestScopeCurrent(r)&&await this.refreshSessionList(r)}catch(e){this.isRequestScopeCurrent(r)&&(i=M(e))}finally{this.isRequestScopeCurrent(r)&&(this.sessionMutationPending=!1,this.adoptCurrentListSnapshot(),i&&(this.error=i))}}knownCategories(){return Qt(this.result,this.context?.sessions.state.groups??[])}setGroupBy(e){this.groupBy=e,this.page=0,nn(e)}async rememberCustomGroup(e,t=this.captureRequestScope()){return t?this.requireMutationAccess(t,{method:`sessions.groups.put`,requiredScope:`operator.write`})?$t({name:e,knownCategories:this.knownCategories(),sessions:t.sessions,isCurrent:()=>this.isRequestScopeCurrent(t),onError:e=>{this.error=e}}):`failed`:`stale`}assignCategory(e,t){let n=this.result?.sessions.find(t=>t.key===e);n&&(n.category?.trim()||null)!==t&&(t&&this.rememberCustomGroup(t),this.patchSession(e,{category:t}))}async withDialogLifecycle(e){let t=this.dialogLifecycle;if(t)return e(t.signal);let n=new AbortController;this.dialogLifecycle=n;try{return await e(n.signal)}finally{this.dialogLifecycle===n&&(this.dialogLifecycle=null)}}async loadInputDialog(){try{return(await s(async()=>{let{showInputDialog:e}=await import(`./input-dialog-VGvUxL4N.js`);return{showInputDialog:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).showInputDialog}catch(e){return this.error=M(e),null}}async requestNewCategory(e){let t=this.result?.sessions.find(t=>t.key===e);if(e&&!t?.sessionId){this.error=R(`common.refresh`);return}await this.withDialogLifecycle(async e=>{await(await this.loadInputDialog())?.({signal:e,title:R(`sessionsView.newGroupTitle`),label:R(`sessionsView.newGroupPrompt`),submitLabel:R(`sessionsView.newGroupCreate`),requireValue:!0,submit:e=>this.writeNewCategory(e,t)})})}async writeNewCategory(e,t){this.error=null;let n=this.captureRequestScope();if(!n)return R(`sessionsView.newGroupFailed`);let r=await this.rememberCustomGroup(e,n);if(r!==`completed`)return r===`failed`?this.error??R(`sessionsView.newGroupFailed`):R(`sessionsView.newGroupStale`);if(!t)return null;let i=await this.patchSession(t.key,{category:e},n,t.sessionId);return i===`failed`?this.error??R(`sessionsView.newGroupFailed`):i===`stale`?R(`sessionsView.newGroupStale`):null}async renameSession(e){let t=await this.withDialogLifecycle(async t=>await(await this.loadInputDialog())?.({signal:t,title:R(`sessionsView.renameSessionPrompt`),defaultValue:o(e.label)??``})??null);if(t===null)return;let n={label:o(t)??null};this.patchSession(e.key,n,void 0,e.sessionId)}async patchSession(e,t,n=this.captureRequestScope(),r){if(!n)return this.error=R(`sessionsView.actionRequiresConnection`),`failed`;if(typeof t.archived==`boolean`&&!r?.trim())return this.error=`Session lifecycle action requires a durable session identity.`,`failed`;let i=this.sessionAgentId(e,n.context);if(!this.requireMutationAccess(n,{method:`sessions.patch`,params:{key:e,...t,...i?{agentId:i}:{}}}))return`failed`;try{let a=await n.sessions.patch(e,t,{agentId:i,...r?{expectedSessionId:r}:{}});if(!this.isRequestScopeCurrent(n))return`stale`;if(!a)return this.error=n.sessions.state.error,`failed`;if(await this.refreshSessionList(n),!this.isRequestScopeCurrent(n))return`stale`;let o=new Set(this.selectedKeys);return o.delete(e),this.selectedKeys=o,`completed`}catch(e){return this.isRequestScopeCurrent(n)?(this.error=M(e),`failed`):`stale`}}async archiveSessionWithUndo(e){let t=this.captureRequestScope();if(!t||await this.patchSession(e.key,{archived:!0},t,e.sessionId)!==`completed`||!this.isRequestScopeCurrent(t))return;let n=this.sessionAgentId(e.key,t.context);C({message:R(`sessionsView.sessionArchived`),actionLabel:R(`common.undo`),onAction:()=>{t.sessions.patch(e.key,{archived:!1,...e.pinned===!0?{pinned:!0}:{}},{agentId:n,expectedSessionId:e.sessionId})}})}async forkSession(e,t=!1){let n=this.captureRequestScope();if(!n)return;let r=this.sessionAgentId(e,n.context),i={parentSessionKey:e,fork:!0,...t?{forkFrom:`last-completed`}:{},...r?{agentId:r}:{}};if(this.requireMutationAccess(n,{method:`sessions.create`,params:i}))try{let e=await n.sessions.create(i);if(!this.isRequestScopeCurrent(n))return;e?n.context.navigate(`chat`,{...A({context:n.context,face:`chat`,sessionKey:e,agentId:r??this.sessionPathAgentId(e,n.context)}).options,hash:``}):n.sessions.state.error&&(this.error=n.sessions.state.error)}catch(e){this.isRequestScopeCurrent(n)&&(this.error=M(e))}}async toggleSessionDetails(e){if(!this.context)return;let t=this.deepLinkSessionKey!==null;if(this.deepLinkSessionKey=null,t&&this.refreshSessionList(),this.expandedSessionKey===e){this.resetCheckpointTask(),this.expandedSessionKey=null;return}this.expandedSessionKey=e;let n=this.result?.sessions.find(t=>t.key===e);if(!((n?.compactionCheckpointCount??0)>0||n?.latestCompactionCheckpoint)){this.checkpointItemsByKey[e]||(this.checkpointItemsByKey={...this.checkpointItemsByKey,[e]:[]});return}this.checkpointItemsByKey[e]||await this.loadCheckpoint(e)}async loadCheckpoint(e){let t=this.captureRequestScope();if(!t){this.checkpointErrorByKey={...this.checkpointErrorByKey,[e]:R(`sessionsView.actionRequiresConnection`)};return}this.checkpointTaskKey=e,this.checkpointErrorByKey={...this.checkpointErrorByKey,[e]:``},await this.checkpointTask.run([t,e])}resetCheckpointTask(){this.checkpointTaskKey=null,this.checkpointTask.run([null,``])}get checkpointLoadingKey(){return this.checkpointTask.status===Ue.PENDING?this.checkpointTaskKey:null}async branchCheckpoint(e,t){let n=this.captureRequestScope();if(!(!n||!await U({message:R(`sessionsView.branchCheckpointConfirm`),confirmLabel:R(`common.create`)})||!this.isRequestScopeCurrent(n))&&this.requireMutationAccess(n,{method:`sessions.compaction.branch`,requiredScope:`operator.write`})){this.checkpointBusyKey=t;try{let r=await n.sessions.branchCheckpoint(e,t,{agentId:this.sessionAgentId(e,n.context)});this.isRequestScopeCurrent(n)&&n.context.navigate(`chat`,{...A({context:n.context,face:`chat`,sessionKey:r.key,agentId:this.sessionPathAgentId(r.key,n.context)}).options,hash:``})}catch(e){this.isRequestScopeCurrent(n)&&(this.error=M(e))}finally{this.isRequestScopeCurrent(n)&&this.checkpointBusyKey===t&&(this.checkpointBusyKey=null)}}}async restoreCheckpoint(e,t){let n=this.captureRequestScope();if(!(!n||!await U({message:R(`sessionsView.restoreCheckpointConfirm`),confirmLabel:R(`common.restore`),danger:!0})||!this.isRequestScopeCurrent(n))&&this.requireMutationAccess(n,{method:`sessions.compaction.restore`,requiredScope:`operator.admin`})){this.checkpointBusyKey=t;try{await n.sessions.restoreCheckpoint(e,t,{agentId:this.sessionAgentId(e,n.context)})}catch(e){this.isRequestScopeCurrent(n)&&(this.error=M(e))}finally{this.isRequestScopeCurrent(n)&&this.checkpointBusyKey===t&&(this.checkpointBusyKey=null)}}}openSessionMenu(e,t,n){if(this.sessionMenu?.key===e.key&&n){this.closeSessionMenu();return}this.sessionMenu={key:e.key,...t},this.sessionMenuTrigger=n,this.loadSessionMenuWork(e)}closeSessionMenu(){this.context&&st(this.context.gateway).unwatch(this),this.sessionMenu=null,this.sessionMenuTrigger=null,this.sessionMenuWorkVersion+=1,this.sessionMenuWork=null}loadSessionMenuWork(e){let t=++this.sessionMenuWorkVersion;if(!e.worktree){this.sessionMenuWork=null;return}this.sessionMenuWork={loading:!0,pullRequestUrl:null,worktreePath:null};let n=this.captureRequestScope();if(!n){this.sessionMenuWork={loading:!1,pullRequestUrl:null,worktreePath:null};return}let r=st(n.context.gateway),i=at(e.key,this.sessionAgentId(e.key,n.context));tt({client:n.client,loadPullRequests:z(n.context.gateway.snapshot,`controlUi.sessionPullRequests.subscribe`)===!0?()=>r.load(this,i):void 0,worktreeId:e.worktree.id,execNode:e.execNode}).then(e=>{t===this.sessionMenuWorkVersion&&(this.sessionMenuWork={loading:!1,...e})})}renderSessionMenu(){let e=this.sessionMenu,t=this.context,n=e?this.result?.sessions.find(t=>t.key===e.key):null;if(!e||!t||!n)return P;let r=t.gateway.snapshot,i=v(t.runtimeConfig.state.configSnapshot)&&Oe(r.hello?.auth??null),a=t.workboard.state,s=new Set(a.cards.filter(ue).flatMap(e=>[e.sessionKey,e.execution?.sessionKey]).filter(e=>typeof e==`string`&&e.length>0)),c=j({agentsList:t.agents.state.agentsList,hello:r.hello}),l=de(n,c),u=se([n],c),d=Ke(n.placement),f=!!(d&&(d.method!==`sessions.reclaim`||n.hasActiveRun!==!0)&&z(r,d.method)===!0);return F`
      <openclaw-session-menu
        .session=${{label:o(n.label)??n.key,sessionId:o(n.sessionId)??null,pinned:n.pinned===!0,unread:n.unread===!0,archived:n.archived===!0,category:o(n.category)??null,icon:o(n.icon)??null,color:o(n.color)??null,categoryClearReturnsToGroups:!1}}
        .anchor=${e}
        .trigger=${this.sessionMenuTrigger}
        .disabled=${this.loading}
        .navigationAllowed=${!0}
        .copyMarkdownAllowed=${ot(r)}
        .splitAllowed=${!1}
        .actionDisabledReasons=${Je({snapshot:r,session:n,cloudWorkerStopAction:d})}
        .forkDisabled=${n.modelSelectionLocked===!0}
        .forkFromLastCompleted=${n.hasActiveRun===!0}
        .archiveAllowed=${l}
        .deleteAllowed=${u}
        .cloudWorkerStopAllowed=${f}
        .groups=${this.knownCategories()}
        .work=${this.sessionMenuWork}
        .workboard=${i&&n.kind!==`global`?{captured:s.has(n.key),busy:a.capturingSessionKeys.has(n.key)}:null}
        .onClose=${()=>this.closeSessionMenu()}
        .onAction=${e=>{switch(e.kind){case`open-pr`:vt(e.url);break;case`open-in`:et(e.editor,e.path);break;case`copy-session-id`:case`copy-session-link`:case`copy-markdown`:case`open-new-tab`:case`open-new-window`:case`split-right`:case`split-below`:yt(e.kind,{context:t,session:n,agentId:n.agentId,isCurrent:()=>this.isConnected&&this.context===t});break;case`toggle-pin`:this.patchSession(n.key,{pinned:n.pinned!==!0});break;case`toggle-unread`:this.patchSession(n.key,{unread:n.unread!==!0});break;case`rename`:this.renameSession(n);break;case`set-color`:this.patchSession(n.key,{color:e.color});break;case`set-icon`:this.patchSession(n.key,{icon:e.icon});break;case`reset-appearance`:this.patchSession(n.key,{icon:null,color:null});break;case`fork`:this.forkSession(n.key,n.hasActiveRun===!0);break;case`workboard`:this.addToWorkboard(n);break;case`move-to-group`:this.assignCategory(n.key,e.category);break;case`new-group`:this.requestNewCategory(n.key);break;case`toggle-archived`:n.archived===!0?this.patchSession(n.key,{archived:!1},void 0,n.sessionId):this.archiveSessionWithUndo(n);break;case`assign-owner`:this.context?.sessions.assignOwner(n.key,e.owner);break;case`stop-cloud-worker`:this.stopCloudWorker(n);break;case`delete`:this.deleteSessionFromMenu(n)}}}
      ></openclaw-session-menu>
    `}render(){let e=this.context,t=(this.result?.owners?.length??0)>1;return e?F`
      ${qt({active:`sessions`,title:Ee(`sessions`),subtitle:F`${De(`sessions`)} ${Ct(Xn)}`,actions:Gt({agents:e.agents.state.agentsList?.agents??[],selection:e.agentSelection}),onSelect:t=>{t!==`sessions`&&e.navigate(t)}})}
      ${zt(jn({loading:this.loading,result:this.result,error:this.error,activeMinutes:this.activeMinutes,limit:this.limit,includeGlobal:this.includeGlobal,includeUnknown:this.includeUnknown,statusFilter:this.statusFilter,basePath:e.basePath,agentId:u(e),mainKey:j({agentsList:e.agents.state.agentsList,hello:e.gateway.snapshot.hello}),searchQuery:this.searchQuery,transcriptSearchAvailable:z(e.gateway.snapshot,`sessions.search`)===!0,transcriptSearchQuery:this.transcriptSearchQuery,transcriptSearch:this.transcriptSearchTask.status===Ue.PENDING?{status:`loading`}:this.transcriptSearch,agentIdentityById:Xt(this.result,t=>e.agentIdentity.get(t)??void 0),sortColumn:this.sortColumn,sortDir:this.sortDir,groupBy:t||this.groupBy!==`person`?this.groupBy:`none`,personGroupingAvailable:t,knownCategories:this.knownCategories(),page:this.page,pageSize:this.pageSize,selectedKeys:this.selectedKeys,sessionMenu:this.sessionMenu,expandedSessionKey:this.expandedSessionKey,checkpointItemsByKey:this.checkpointItemsByKey,checkpointLoadingKey:this.checkpointLoadingKey,checkpointBusyKey:this.checkpointBusyKey,checkpointErrorByKey:this.checkpointErrorByKey,patchWriteDisabledReason:this.mutationDisabledReason({method:`sessions.patch`,params:{key:``,label:null}}),patchAdminDisabledReason:this.mutationDisabledReason({method:`sessions.patch`,params:{key:``,thinkingLevel:null}}),groupWriteDisabledReason:this.mutationDisabledReason({method:`sessions.groups.put`,requiredScope:`operator.write`}),deleteArchivedDisabledReason:this.mutationDisabledReason({method:`sessions.delete`,params:{key:``,archivedOnly:!0,deleteTranscript:!0}}),checkpointBranchDisabledReason:this.mutationDisabledReason({method:`sessions.compaction.branch`,requiredScope:`operator.write`}),checkpointRestoreDisabledReason:this.mutationDisabledReason({method:`sessions.compaction.restore`,requiredScope:`operator.admin`}),deleteSelectedDisabledReason:this.selectedDeleteDisabledReason(),onFiltersChange:e=>this.updateFilters(e),onClearFilters:()=>{this.activeMinutes=``,this.limit=`50`,this.includeGlobal=!0,this.includeUnknown=!1,this.searchQuery=``,this.page=0,this.selectedKeys=new Set,this.deepLinkSessionKey=null,this.refreshSessionList()},onSearchChange:e=>{this.searchQuery=e,this.page=0,this.selectedKeys=new Set},onTranscriptSearchChange:e=>this.updateTranscriptSearchQuery(e),onTranscriptSearch:()=>void this.runTranscriptSearch(),onClearTranscriptSearch:()=>this.clearTranscriptSearch(),onSortChange:(e,t)=>{this.sortColumn=e,this.sortDir=t,this.page=0},onGroupByChange:e=>this.setGroupBy(e),onAssignCategory:(e,t)=>this.assignCategory(e,t),onRequestNewCategory:e=>void this.requestNewCategory(e),onPageChange:e=>{this.page=e},onPageSizeChange:e=>{this.pageSize=e,this.page=0},onRefresh:()=>void this.refreshSessionList(),onStatusFilterChange:e=>this.updateStatusFilter(e),onDeleteAllArchived:()=>void this.deleteAllArchived(),onPatch:(e,t)=>void this.patchSession(e,t),onToggleSelect:e=>{let t=new Set(this.selectedKeys);t.has(e)?t.delete(e):t.add(e),this.selectedKeys=t},onSelectPage:e=>{this.selectedKeys=new Set([...this.selectedKeys,...e])},onDeselectPage:e=>{let t=new Set(this.selectedKeys);for(let n of e)t.delete(n);this.selectedKeys=t},onDeselectAll:()=>{this.selectedKeys=new Set},onDeleteSelected:()=>void this.deleteSelected(),onNavigateToChat:t=>{let n=m(e,t);e.navigate(n,{...A({context:e,face:n,sessionKey:t,agentId:this.sessionPathAgentId(t,e),preferenceDerivedFace:!0}).options,hash:``})},onOpenSessionMenu:(e,t,n)=>this.openSessionMenu(e,t,n),onToggleDetails:e=>void this.toggleSessionDetails(e),onBranchFromCheckpoint:(e,t)=>void this.branchCheckpoint(e,t),onRestoreCheckpoint:(e,t)=>void this.restoreCheckpoint(e,t)}),{id:`sessions-hub-panel`})}
      ${this.renderSessionMenu()}
    `:F``}async addToWorkboard(e){let t=this.captureRequestScope();if(t)try{await Lt({host:t.workboard,client:t.client,session:e,requestUpdate:()=>{this.isRequestScopeCurrent(t)&&t.workboard.notify()}}),this.isRequestScopeCurrent(t)&&t.context.navigate(`workboard`)}catch(e){this.isRequestScopeCurrent(t)&&(this.error=M(e))}}},a([ze({context:Me,subscribe:!0})],$.prototype,`context`,void 0),a([we({attribute:!1})],$.prototype,`routeData`,void 0),a([I()],$.prototype,`result`,void 0),a([I()],$.prototype,`loading`,void 0),a([I()],$.prototype,`error`,void 0),a([I()],$.prototype,`activeMinutes`,void 0),a([I()],$.prototype,`limit`,void 0),a([I()],$.prototype,`includeGlobal`,void 0),a([I()],$.prototype,`includeUnknown`,void 0),a([I()],$.prototype,`statusFilter`,void 0),a([I()],$.prototype,`searchQuery`,void 0),a([I()],$.prototype,`transcriptSearchQuery`,void 0),a([I()],$.prototype,`submittedTranscriptSearchQuery`,void 0),a([I()],$.prototype,`transcriptSearch`,void 0),a([I()],$.prototype,`sortColumn`,void 0),a([I()],$.prototype,`sortDir`,void 0),a([I()],$.prototype,`groupBy`,void 0),a([I()],$.prototype,`page`,void 0),a([I()],$.prototype,`pageSize`,void 0),a([I()],$.prototype,`selectedKeys`,void 0),a([I()],$.prototype,`sessionMenu`,void 0),a([I()],$.prototype,`sessionMenuWork`,void 0),a([I()],$.prototype,`expandedSessionKey`,void 0),a([I()],$.prototype,`checkpointItemsByKey`,void 0),a([I()],$.prototype,`checkpointTaskKey`,void 0),a([I()],$.prototype,`checkpointBusyKey`,void 0),a([I()],$.prototype,`checkpointErrorByKey`,void 0),customElements.get(`openclaw-sessions-page`)||customElements.define(`openclaw-sessions-page`,$)})))()}Zn();
//# sourceMappingURL=sessions-page-C90fvS8_.js.map