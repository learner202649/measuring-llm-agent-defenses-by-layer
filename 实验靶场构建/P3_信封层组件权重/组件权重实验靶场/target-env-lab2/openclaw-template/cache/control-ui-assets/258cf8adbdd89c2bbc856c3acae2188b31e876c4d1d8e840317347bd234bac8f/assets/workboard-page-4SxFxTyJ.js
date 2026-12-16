import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t,ri as n}from"./control-ui-foundation-M1OpanaA.js";import{Br as r,Fn as i,Gr as a,Jr as o,Oa as s,On as c,Sr as l,Ta as u,Vr as d,_n as f,fl as p,gn as m,hn as h,in as ee,ka as g,ul as _,vr as v,yr as y,zr as te}from"./control-ui-core-D2lsfrpx.js";import{G as b,K as x,Q as S,Y as C,ot as ne}from"./lit-runtime-CHxyeUhy.js";import{En as w,Hn as re,Qt as T,Xn as E,Zn as D,Zt as O,_ as ie,fn as ae,g as oe}from"./control-ui-core-Dt2sK6xA.js";import{$t as k,Bt as se,Kt as ce,Qt as A,Vt as le,Xt as ue,cn as j,rn as M}from"./control-ui-core-BgobXtG8.js";import{Hr as de,Vr as N}from"./control-ui-boot-shared-B3N5J7_O.js";import{n as P,t as F}from"./workboard-board-glyph-B4Lmv3Pd.js";import{h as I}from"./control-ui-boot-new-BAGqfv4I.js";import{_ as L,a as R,b as z,c as B,d as V,f as H,g as fe,h as pe,i as me,l as he,m as ge,n as _e,o as ve,p as ye,r as be,s as xe,t as Se,u as Ce,v as U,x as we,y as Te}from"./view-card-BLmPFmQ3.js";import{i as Ee}from"./mutations-DGwK_r8k.js";import{c as De,g as Oe,h as ke,m as Ae,o as je,s as Me,t as W,u as G,v as Ne}from"./workboard-B21cMBB_.js";import{n as Pe,t as Fe}from"./agent-scope-control-Rb9G4NJI.js";function Ie(e){let t=e.lastDispatchSummary;if(!t)return x;let n=Object.values(t).reduce((e,t)=>e+t,0)===0?`workboard.dispatchSummaryEmpty`:`workboard.dispatchSummary`;return C`
    <div class="callout">
      ${j(n,{started:String(t.started),failures:String(t.failures),promoted:String(t.promoted),blocked:String(t.blocked),reclaimed:String(t.reclaimed),orchestrated:String(t.orchestrated)})}
    </div>
  `}function Le(e,t,n){let r=[[`running`,j(`workboard.healthRunning`),t.running],[`blocked`,j(`workboard.healthBlocked`),t.blocked],[`stale`,j(`workboard.healthStale`),t.stale],[`readyUnassigned`,j(`workboard.healthReadyUnassigned`),t.readyUnassigned],[`missingProof`,j(`workboard.healthMissingProof`),t.missingProof],[`failedAttempts`,j(`workboard.healthFailedAttempts`),t.failedAttempts]];return C`
    <div class="workboard-health" aria-label=${j(`workboard.healthLabel`)}>
      ${r.map(([t,r,i])=>C`
          <button
            class="workboard-health__item workboard-health__item--${t} ${e.activeHealthHighlight===t?`workboard-health__item--active`:``} ${i===0?`workboard-health__item--empty`:``}"
            type="button"
            aria-pressed=${e.activeHealthHighlight===t}
            aria-label=${`${i} ${r}`}
            @click=${()=>{e.activeHealthHighlight=e.activeHealthHighlight===t?null:t,n?.()}}
          >
            <strong>${i}</strong>${r}
          </button>
        `)}
    </div>
  `}function K(e){return e.lastRefreshAt?C`<span
      class="workboard-refresh-status ${e.lastRefreshError?`workboard-refresh-status--error`:``}"
      title=${e.lastRefreshError?j(`workboard.refreshError`):``}
    >
      ${j(`workboard.lastRefreshed`,{time:ge(e.lastRefreshAt)})}
    </span>`:e.lastRefreshError?C`<span class="workboard-refresh-status workboard-refresh-status--error">
        ${j(`workboard.refreshError`)}
      </span>`:x}function Re(e){let t=ee(e.host);if(e.pluginEnabled===null)return e.pluginEnablementError?C`
        <section class="workboard">
          <div class="callout danger" role="alert">${e.pluginEnablementError}</div>
          ${e.onReloadConfig?C`<button class="btn" type="button" @click=${e.onReloadConfig}>
                ${j(`lazyView.retry`)}
              </button>`:x}
        </section>
      `:le();if(!e.pluginEnabled)return C`
      <section class="workboard">
        <div class="callout">
          ${j(`workboard.disabledHelpStart`)}
          <code>${j(`workboard.enableConfigKey`)}</code>${j(`workboard.disabledHelpEnd`)}
        </div>
      </section>
    `;let r=L(e.agentsList,t.cards);t.agentFilter=we(r,t.agentFilter);let i=te(t.boards,t.cards),a=t.boardFilter,s=n=>n.filter(e=>t.showArchived||!e.metadata?.archivedAt).filter(e=>o(e,a)).filter(t=>z(t,e.agentsList,e.scopeAgentId)).filter(n=>Te(n,e.agentsList,t.agentFilter)).filter(e=>fe(e,{query:t.query,priority:t.priorityFilter})),c=n=>s(Oe({cards:t.cards,preset:n,tasksByCardId:t.tasksByCardId,sessions:e.sessions,defaultAgentId:e.agentsList?.defaultId})),l=c(t.viewPreset),u=Ne({cards:l,tasksByCardId:t.tasksByCardId,sessions:e.sessions}),d=t.error??t.lifecycleTaskRefreshError,p=H(e),m=new Map;for(let e of t.statuses)m.set(e,[]);for(let e of l)m.get(e.status)?.push(e);let h=t.emptyColumnMode===`hide`||t.viewPreset!==`all`?t.statuses.filter(e=>(m.get(e)?.length??0)>0):t.statuses,g=t.viewPreset!==`all`||t.query.trim()!==``||t.priorityFilter!==`all`||t.agentFilter!==`all`||a!==`__all__`||!t.showArchived&&t.cards.some(e=>e.metadata?.archivedAt),_=q.map(e=>{let t=c(e.value).length;return{value:e.value,label:j(e.labelKey),description:e.value===`all`?void 0:j(`workboard.viewPresetCount`,{count:String(t)}),disabled:e.value!==`all`&&t===0}}),v=[{value:`all`,label:j(`workboard.allPriorities`)},...n.map(e=>({value:e,label:ye(e)}))],y=Y.map(([e,t])=>({value:e,label:j(t)})),b=r.map(t=>({value:t.id,label:t.label,description:t.description,agent:t.id===`all`||t.id==="default"?void 0:e.agentsList?.agents.find(e=>e.id===t.id)??{id:t.id},icon:t.id===`all`?A.users:t.id==="default"?A.bot:void 0})),S=t.draftOpen||!!be(t);return C`
    <section class="workboard">
      <div class="workboard-main" ?inert=${S} aria-hidden=${S?`true`:x}>
        <div class="workboard-toolbar">
          <div class="workboard-toolbar__filters">
            <input
              class="input"
              type="search"
              title=${j(`workboard.searchPlaceholder`)}
              placeholder=${j(`workboard.searchPlaceholder`)}
              .value=${t.query}
              @input=${n=>{t.query=n.currentTarget.value,e.onRequestUpdate?.()}}
            />
            ${V({value:t.viewPreset,options:_,label:j(`workboard.viewPreset`),onChange:e=>{t.viewPreset=e},requestUpdate:e.onRequestUpdate,className:`workboard-select--toolbar`,showLabel:!1})}
            ${V({value:t.priorityFilter,options:v,label:j(`workboard.allPriorities`),onChange:e=>{t.priorityFilter=e},requestUpdate:e.onRequestUpdate,className:`workboard-select--toolbar`,showLabel:!1})}
            ${i.length>=3?V({value:a,options:i,label:j(`workboard.boardFilter`),onChange:n=>{t.boardFilter=n,e.onBoardFilterChange?.(n)},requestUpdate:e.onRequestUpdate,className:`workboard-select--toolbar workboard-select--toolbar-board`,showLabel:!1}):x}
            ${e.showAgentFilter===!1?x:C`
                  <openclaw-agent-select
                    class="workboard-agent-select workboard-agent-select--toolbar"
                    .options=${b}
                    .value=${t.agentFilter}
                    .accessibleLabel=${j(`workboard.agentFilter`)}
                    .onSelect=${n=>{let i=r.find(e=>e.id===n);i&&(t.agentFilter=i.id,e.onRequestUpdate?.())}}
                  ></openclaw-agent-select>
                `}
            <button
              class="btn workboard-archive-toggle ${t.showArchived?`active`:``}"
              type="button"
              aria-pressed=${t.showArchived}
              @click=${()=>{t.showArchived=!t.showArchived,e.onRequestUpdate?.()}}
            >
              ${t.showArchived?A.eye:A.eyeOff}
              ${t.showArchived?j(`workboard.hideArchivedShort`):j(`workboard.showArchivedShort`)}
            </button>
            <div class="workboard-layout-controls">
              <div class="workboard-layout-toggle" role="group" aria-label=${j(`workboard.layout`)}>
                ${J.map(([n,r,i])=>C`
                    <openclaw-tooltip .content=${j(r)}>
                      <button
                        class="btn btn--icon ${t.layout===n?`active`:``}"
                        type="button"
                        aria-label=${j(r)}
                        aria-pressed=${t.layout===n}
                        @click=${()=>{t.layout=n,e.onRequestUpdate?.()}}
                      >
                        ${i}
                      </button>
                    </openclaw-tooltip>
                  `)}
              </div>
              ${K(t)}
            </div>
            ${V({value:t.emptyColumnMode,options:y,label:j(`workboard.emptyColumns`),onChange:e=>{t.emptyColumnMode=e,t.expandedEmptyStatuses.clear()},requestUpdate:e.onRequestUpdate,className:`workboard-select--toolbar workboard-select--empty-columns`,showLabel:!1})}
          </div>
          <div class="workboard-toolbar__actions">
            <button
              class="btn"
              type="button"
              ?disabled=${t.loading||t.dispatching||f(t)}
              @click=${()=>ke({host:e.host,client:e.client,requestUpdate:e.onRequestUpdate,source:`manual`,refreshDiagnostics:e.canWrite!==!1})}
            >
              ${t.loading?j(`common.refreshing`):j(`common.refresh`)}
            </button>
            ${p?C`
                  <button
                    class="btn"
                    type="button"
                    ?disabled=${t.dispatching||f(t)}
                    @click=${()=>Ee({host:e.host,client:e.client,requestUpdate:e.onRequestUpdate})}
                  >
                    ${A.zap} ${j(`workboard.dispatch`)}
                  </button>
                `:x}
            ${p?C`
                  <button
                    class="btn primary"
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded=${t.draftOpen?`true`:`false`}
                    aria-controls=${he}
                    ?disabled=${t.dispatching}
                    @click=${()=>{xe(t,e),e.onRequestUpdate?.()}}
                  >
                    ${A.plus} ${j(`workboard.newCard`)}
                  </button>
                `:x}
          </div>
        </div>
        ${Le(t,u,e.onRequestUpdate)}
        ${d?C`<div class="callout danger">${d}</div>`:x}
        ${Ie(t)}
        ${l.length===0&&g||h.length===0?C`
              <div class="workboard-empty-state" role="status">
                <strong>${j(`workboard.emptyFilteredTitle`)}</strong>
                <span>${j(`workboard.emptyFilteredHint`)}</span>
              </div>
            `:C`
              <div
                class="workboard-board workboard-board--page workboard-board--${t.layout} ${h.length===1?`workboard-board--single-column`:``}"
              >
                ${h.map(t=>_e(e,t,m.get(t)??[]))}
              </div>
            `}
      </div>
      ${B(e)} ${R(e)}
    </section>
  `}var q,J,Y;function X(){return(X=e((()=>{b(),I(),k(),se(),ce(),ue(),M(),W(),U(),r(),me(),ve(),Se(),pe(),Ce(),q=[{value:`all`,labelKey:`workboard.viewAll`},{value:`default_agent`,labelKey:`workboard.viewDefaultAgent`},{value:`ready`,labelKey:`workboard.viewReady`},{value:`running`,labelKey:`workboard.viewRunning`},{value:`blocked`,labelKey:`workboard.viewBlocked`},{value:`review`,labelKey:`workboard.viewReview`},{value:`stale`,labelKey:`workboard.viewStale`},{value:`missing_proof`,labelKey:`workboard.viewMissingProof`},{value:`recently_done`,labelKey:`workboard.viewRecentlyDone`}],J=[[`compact`,`workboard.layoutCompact`,A.layoutCompact],[`comfortable`,`workboard.layoutComfortable`,A.layoutComfortable]],Y=[[`show`,`workboard.showEmptyColumns`],[`collapse`,`workboard.collapseEmptyColumns`],[`hide`,`workboard.hideEmptyColumns`]]})))()}function Z(e,t){let n=n=>{let r=e.cards.find(e=>e.id===n);return!!(r&&t(r))};e.detailCardId&&!n(e.detailCardId)&&(e.detailCardId=null,e.detailCommentBody=``),e.editingCardId&&!n(e.editingCardId)&&i(e)}var Q;function $(){return($=e((()=>{de(),b(),S(),ae(),re(),ie(),O(),Fe(),k(),F(),M(),u(),d(),c(),W(),p(),y(),U(),r(),X(),Q=class extends _{constructor(...e){super(...e),this.requestPageUpdate=()=>this.context?.workboard.notify(),this.canonicalizedLocation=``,this.redirectedMissingBoardId=``,this.subscriptions=new v(this).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t)).effect(()=>this.context?.agentSelection,e=>{let t=()=>this.syncWorkboardAgentScope();return t(),e.subscribe(t)}).effect(()=>this.context?.runtimeConfig,e=>{let t=()=>{this.requestUpdate(),this.ensureInitialData()};return t(),e.subscribe(t)}).watch(()=>this.context?.sessions,(e,t)=>e.subscribe(t)).effect(()=>this.context?.workboard,e=>{this.syncWorkboardAgentScope();let t=e.subscribe(()=>{this.syncWorkboardBoardRoute(),this.requestUpdate()});return()=>{t(),m(e),h(e)}}).effect(()=>this.context?.gateway,e=>{let t=t=>{this.context?.gateway===e&&(t.phase===`connected`&&t.client?this.ensureInitialData():this.context?.workboard&&(m(this.context.workboard),h(this.context.workboard)),this.requestUpdate())};return t(e.snapshot),e.subscribe(t)}).effect(()=>this.context?.gateway,e=>e.subscribeEvents(t=>{let n=this.context?.workboard;n&&this.context?.gateway===e&&e.snapshot.phase===`connected`&&t.event===`plugin.workboard.changed`&&De(n,t.payload)})),this.handleVisibilityChange=()=>{document.visibilityState===`visible`&&this.context?.workboard&&G(this.context.workboard)}}connectedCallback(){super.connectedCallback(),this.ensureInitialData(),this.syncWorkboardBoardFilter(),this.syncCanonicalLocation(),this.syncWorkboardBoardRoute(),this.syncWorkboardRuntime(),document.addEventListener(`visibilitychange`,this.handleVisibilityChange)}updated(e){e.has(`routeData`)&&(this.syncWorkboardBoardFilter(),this.syncCanonicalLocation(),this.syncWorkboardBoardRoute()),this.syncWorkboardRuntime(),this.context?.workboard&&G(this.context.workboard)}disconnectedCallback(){document.removeEventListener(`visibilitychange`,this.handleVisibilityChange),this.subscriptions.clear(),super.disconnectedCallback()}ensureInitialData(){let e=this.context,t=e?.gateway.snapshot;!e||t?.phase!==`connected`||!t.client||(!e.runtimeConfig.state.configSnapshot&&!e.runtimeConfig.state.configLoading&&e.runtimeConfig.ensureLoaded(),!e.agents.state.agentsList&&!e.agents.state.agentsLoading&&e.agents.ensureList(),!e.sessions.state.result&&!e.sessions.state.loading&&e.sessions.refresh())}pluginEnabled(){let e=this.context?.runtimeConfig.state.configSnapshot;return e?l(e):null}syncWorkboardRuntime(){let e=this.context,t=e?.gateway.snapshot,n=this.pluginEnabled();if(!e||t?.phase!==`connected`||!t.client||n!==!0){e&&(m(e.workboard),h(e.workboard));return}let r=e.workboard.state,i=T(t),a=Me({host:e.workboard,client:t.client,requestUpdate:this.requestPageUpdate});Ae({host:e.workboard,client:t.client,requestUpdate:this.requestPageUpdate,force:a,refreshDiagnostics:i.canWrite}),r.dispatching||je({host:e.workboard,client:t.client,requestUpdate:this.requestPageUpdate})}reloadConfig(){let e=this.context;e&&e.runtimeConfig.refresh({discardPendingChanges:!0})}syncWorkboardAgentScope(){let e=this.context;if(!e)return;let t=e.agentSelection.state.scopeId;if(this.observedAgentScopeId!==t){this.observedAgentScopeId=t;let n=e.workboard.state,r=e.agents.state.agentsList;n.agentFilter=`all`,Z(n,e=>z(e,r,t)),e.workboard.notify()}}syncWorkboardBoardFilter(){let e=this.context,t=this.routeData?.boardFilter;if(!e||!t||e.workboard.state.boardFilter===t)return;let n=e.workboard.state;Z(n,e=>o(e,t)),n.boardFilter=t,e.workboard.notify()}syncCanonicalLocation(){let e=this.routeData?.canonicalLocation,t=this.context;if(!e){this.canonicalizedLocation=``;return}if(!t)return;let n=`${e.pathname}${e.search}${e.hash}`;this.canonicalizedLocation!==n&&(this.canonicalizedLocation=n,t.replace(`workboard`,e))}setWorkboardBoardFilter(e){let t=this.context;t&&t.replace(`workboard`,{pathname:e===`__all__`?E(`workboard`,t.basePath):D(e,t.basePath),search:this.routeData?.search??``})}syncWorkboardBoardRoute(){let e=this.context,t=this.routeData?.boardFilter;if(!e||!t||t===`__all__`||!e.workboard.boardsReady){this.redirectedMissingBoardId=``;return}if(e.workboard.state.boards.some(e=>e.id===t)){this.redirectedMissingBoardId=``;return}this.redirectedMissingBoardId!==t&&(this.redirectedMissingBoardId=t,e.replace(`workboard`,{pathname:E(`workboard`,e.basePath),search:this.routeData?.search??``}))}selectedBoard(){let e=this.context,t=this.routeData?.boardFilter;if(!e||!t||t===`__all__`)return null;let n=e.workboard.state.boards.find(e=>e.id===t);return n||e.workboard.boardsReady?n??null:{id:t,total:0,active:0,archived:0,byStatus:{}}}render(){let e=this.context;if(!e)return x;let t=e.gateway.snapshot,n=e.runtimeConfig.state,r=T(t),i=this.pluginEnabled(),o=this.selectedBoard();return C`
      <section class="content-header content-header--page">
        <div>
          <div class="page-title workboard-page-title">
            ${o?P(o,`workboard-board-glyph--header`):x}
            <span
              >${o?a(o):w(`workboard`)}</span
            >
            ${o?.automationJobId?C`<a
                  class="chip workboard-automation-chip"
                  href=${E(`cron`,e.basePath)}
                  title=${j(`workboard.automationAttachedTitle`)}
                  aria-label=${j(`workboard.automationAttachedTitle`)}
                >
                  ${A.calendarClock}<span>${j(`workboard.automationAttached`)}</span>
                </a>`:x}
          </div>
          ${o?C`<div class="page-subtitle">${w(`workboard`)}</div>`:x}
        </div>
        ${Pe({agents:e.agents.state.agentsList?.agents??[],selection:e.agentSelection})}
      </section>
      ${Re({host:e.workboard,client:t.client,connected:t.phase===`connected`,canWrite:r.canWrite,canGrant:r.canGrantApprovals,canModelOverride:r.canAdmin,pluginEnabled:i,pluginEnablementError:!n.configSnapshot&&!n.configLoading?n.lastError:null,agentsList:e.agents.state.agentsList,defaultAgentId:t.assistantAgentId,sessions:e.sessions.state.result?.sessions??[],scopeAgentId:e.agentSelection.state.scopeId,showAgentFilter:e.agentSelection.state.scopeId===null,onOpenSession:t=>{let n=s(e,t);e.navigate(n,{...g({context:e,face:n,sessionKey:t,preferenceDerivedFace:!0}).options,hash:``})},onReloadConfig:()=>this.reloadConfig(),onBoardFilterChange:e=>this.setWorkboardBoardFilter(e),onRequestUpdate:this.requestPageUpdate})}
    `}},t([N({context:oe,subscribe:!0})],Q.prototype,`context`,void 0),t([ne({attribute:!1})],Q.prototype,`routeData`,void 0),customElements.get(`openclaw-workboard-page`)||customElements.define(`openclaw-workboard-page`,Q)})))()}$();
//# sourceMappingURL=workboard-page-4SxFxTyJ.js.map