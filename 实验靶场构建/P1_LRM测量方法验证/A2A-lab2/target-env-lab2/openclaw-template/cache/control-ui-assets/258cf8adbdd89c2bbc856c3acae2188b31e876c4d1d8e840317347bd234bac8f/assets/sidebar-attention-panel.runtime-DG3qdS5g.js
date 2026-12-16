import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Ta as t,U as n,fc as r,fs as i,ka as a,us as o,vc as s}from"./control-ui-core-D2lsfrpx.js";import{G as c,K as l,Y as u}from"./lit-runtime-CHxyeUhy.js";import{Hn as d,R as f,Xn as p,d as m,nn as h,rn as g,u as _,z as v}from"./control-ui-core-Dt2sK6xA.js";import{$t as y,F as b,I as x,L as S,Qt as C,cn as w,ot as T,rn as E}from"./control-ui-core-BgobXtG8.js";import{n as D,r as O}from"./gateway-runtime-B3Pn-lFn.js";import{cn as k,un as A}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as j,t as M}from"./hub-tabs-BLAttFEK.js";import{t as N}from"./sidebar-update-card-BloQydz5.js";var P;function F(){return(F=e((()=>{g(),i(),f(),P=class{constructor(e,t){this.onChange=t,this.operation=null,this.value={phase:`hidden`},this.current=e,this.sync(e)}get state(){return this.value}sync(e){this.current=e;let t=e.client,n=v(e);if(!t||n.phase!==`available`){this.retireOperation(),this.setState(n);return}this.operation&&this.operation.client!==t&&(this.retireOperation(),this.setState({phase:`available`})),(this.value.phase===`hidden`||this.value.phase===`guidance`)&&this.setState({phase:`available`})}request(){this.start(!1)}retry(){this.start(!0)}cancel(){this.retireOperation(),this.setState(v(this.current))}dispose(){this.retireOperation()}start(e){let t=this.current.client;if(!t||v(this.current).phase!==`available`)return;if(this.operation){if(!e)return;this.retireOperation()}let n={client:t};this.operation=n,this.setState({phase:`requesting`}),t.requestScopeUpgrade({onPending:e=>{this.isCurrent(n)&&this.setState({phase:`pending`,requestId:e})}}).then(e=>{!this.isCurrent(n)||e.status===`approved`||this.setState({phase:`rejected`,requestId:e.requestId,expired:e.status===`expired`})}).catch(e=>{!this.isCurrent(n)||e instanceof Error&&e.name===`AbortError`||this.setState({phase:`error`,message:o(e),retryable:!(e instanceof h)||e.retryable})}).finally(()=>{this.isCurrent(n)&&(this.operation=null)})}isCurrent(e){return this.operation===e&&this.current.client===e.client}retireOperation(){let e=this.operation;this.operation=null,e?.client.cancelScopeUpgrade()}setState(e){JSON.stringify(this.value)!==JSON.stringify(e)&&(this.value=e,this.onChange())}}})))()}function I(e,t){if(!t)return l;let n=w(`attention.dismissItem`,{item:e});return u`<button
    type="button"
    class="sidebar-issues-panel__dismiss"
    aria-label=${n}
    title=${n}
    @click=${e=>{e.preventDefault(),e.stopPropagation(),t()}}
  >
    ${C.x}
  </button>`}function L(e){let t=e.context;if(!t)return l;let i=t.overlays.snapshot,o=e.approval.request.sessionKey?.trim(),s=o?t.sessions.state.result?.sessions.find(e=>r(e.key,o)):void 0,c=o?a({context:t,face:`chat`,sessionKey:o}):null;return A({approval:e.approval,busy:i.approvalBusy,canGrant:i.approvalCanGrant,error:i.approvalErrors.get(e.approval.id)??null,openSessionHref:c?.href,sessionTitle:s?.displayName?.trim()||s?.label?.trim(),onDecision:e.onDecision,onOpenSession:c?r=>{n(r)&&(r.preventDefault(),e.onClosePanel(),t.navigate(`chat`,c.options))}:void 0})}function R(e){let t=e.context;if(!e.visible||!t)return l;let n=t.overlays.snapshot,r=t.gateway.snapshot;return u`<openclaw-sidebar-update-card
    class="sidebar-issues-panel__update"
    data-attention-kind="updateAvailable"
    .compact=${!0}
    .updateAvailable=${n.updateAvailable}
    .updateSchedule=${n.updateSchedule}
    .heldUpdateCampaignId=${n.heldUpdateCampaignId}
    .updateBusy=${n.updateRunning||n.updateReconciliationPending}
    .statusBanner=${n.updateStatusBanner}
    .watchUpdateProgress=${e.watchUpdateProgress}
    .canUpdate=${D(r,`update.run`,`operator.admin`)}
    .canHoldUpdate=${D(r,`update.hold`,`operator.admin`)}
    .onUpdate=${()=>void t.overlays.runUpdate()}
    .refreshRequired=${!1}
    .onHoldUpdate=${()=>t.overlays.holdUpdate()}
    .onReviewUpdate=${e.onNavigate}
    .onDismiss=${e.onDismiss}
  ></openclaw-sidebar-update-card>`}function z(e){switch(e.phase){case`guidance`:return w(`connection.scopeUpgrade.guidance`);case`available`:return w(`connection.scopeUpgrade.limited`);case`requesting`:return w(`connection.scopeUpgrade.requesting`);case`pending`:return w(`connection.scopeUpgrade.pending`);case`rejected`:return w(e.expired?`connection.scopeUpgrade.expired`:`connection.scopeUpgrade.rejected`);case`error`:return w(`connection.scopeUpgrade.error`,{error:e.message})}return e}function B(e){if(e.state.phase===`hidden`)return l;let t=z(e.state),n=w(`connection.scopeUpgrade.inboxState`),r=e.state.phase===`error`?e.state.retryable:e.state.phase===`pending`||e.state.phase===`rejected`;return u`<details
    class="sidebar-issues-panel__details sidebar-issues-panel__details--${e.state.phase===`error`||e.state.phase===`rejected`?`error`:`warning`}"
    data-attention-kind="scopeUpgrade"
  >
    <summary class="sidebar-issues-panel__summary" data-issue-row-focus>
      <span class="sidebar-issues-panel__icon" aria-hidden="true">${C.shieldQuestion}</span>
      <span class="sidebar-issues-panel__content">
        <span class="sidebar-issues-panel__entity">${w(`connection.scopeUpgrade.status`)}</span>
        <span class="sidebar-issues-panel__state" title=${n}>${n}</span>
      </span>
      ${e.onDismiss?I(w(`connection.scopeUpgrade.status`),e.onDismiss):l}
      <span class="sidebar-issues-panel__chevron" aria-hidden="true">${C.chevronRight}</span>
    </summary>
    <div class="sidebar-issues-panel__body" role="status" aria-live="polite">
      <div>${t}</div>
      ${e.state.phase===`available`?u`<div class="sidebar-issues-panel__actions">
            <button
              type="button"
              class="sidebar-issues-panel__action sidebar-issues-panel__action--primary"
              @click=${e.onRequest}
            >
              ${w(`connection.scopeUpgrade.request`)}
            </button>
          </div>`:e.state.phase===`requesting`?u`<div class="sidebar-issues-panel__actions">
              <button
                type="button"
                class="sidebar-issues-panel__action sidebar-issues-panel__action--primary"
                disabled
              >
                ${w(`connection.scopeUpgrade.requestingAction`)}
              </button>
            </div>`:r||e.state.phase===`error`?u`<div class="sidebar-issues-panel__actions">
                ${r?u`<button
                      type="button"
                      class="sidebar-issues-panel__action sidebar-issues-panel__action--primary"
                      @click=${e.onRetry}
                    >
                      ${w(`connection.scopeUpgrade.retry`)}
                    </button>`:l}
                <button
                  type="button"
                  class="sidebar-issues-panel__action"
                  @click=${e.onCancel}
                >
                  ${w(`connection.scopeUpgrade.cancel`)}
                </button>
              </div>`:l}
    </div>
  </details>`}function V(e){return e.meta?u`<span class="sidebar-issues-panel__state-row" title=${e.detail}>
    ${e.meta.context?u`<span class="sidebar-issues-panel__meta-context">${e.meta.context}</span>
          <span aria-hidden="true">·</span>`:l}
    <span class="sidebar-issues-panel__meta-status">${e.meta.status}</span>
    <span aria-hidden="true">·</span>
    <span class="sidebar-issues-panel__meta-time">${e.meta.time}</span>
  </span>`:u`<span class="sidebar-issues-panel__state" title=${e.detail}
      >${e.detail}</span
    >`}function H(e,t){if(e.action.kind!==`navigate`)return l;let r=e.action.routeId;return u`<div
    class="sidebar-issues-panel__details sidebar-issues-panel__details--${e.severity}"
    data-attention-kind=${e.kind}
  >
    <div class="sidebar-issues-panel__summary sidebar-issues-panel__summary--navigation">
      <a
        class="sidebar-issues-panel__navigation-link"
        href=${p(r,t.basePath)}
        data-issue-row-focus
        @click=${e=>{n(e)&&(e.preventDefault(),t.onNavigate(r))}}
      >
        <span class="sidebar-issues-panel__icon" aria-hidden="true">${C[e.icon]}</span>
        <span class="sidebar-issues-panel__content">
          <span class="sidebar-issues-panel__entity" title=${e.label}>${e.label}</span>
          ${V(e)}
        </span>
      </a>
      ${I(e.label,t.onDismiss)}
      <span class="sidebar-issues-panel__chevron" aria-hidden="true">${C.chevronRight}</span>
    </div>
  </div>`}function U(e,t){if(e.action.kind===`navigate`)return H(e,t);let n=(e.action.kind===`askCustodian`?e.action.alert.facts:[]).filter(t=>t!==e.label),r=e.action.kind===`askCustodian`?w(`nav.askOpenClaw`):e.label,i=e.inlineAction;return u`<details
    class="sidebar-issues-panel__details sidebar-issues-panel__details--${e.severity}"
    data-attention-kind=${e.kind}
  >
    <summary class="sidebar-issues-panel__summary" data-issue-row-focus>
      <span
        class="sidebar-issues-panel__icon ${e.kind===`modelAuthExpired`?`sidebar-issues-panel__icon--critical`:``}"
        aria-hidden="true"
        >${C[e.icon]}</span
      >
      <span class="sidebar-issues-panel__content">
        <span class="sidebar-issues-panel__entity" title=${e.label}>${e.label}</span>
        ${V(e)}
      </span>
      ${I(e.label,t.onDismiss)}
      <span class="sidebar-issues-panel__chevron" aria-hidden="true">${C.chevronRight}</span>
    </summary>
    <div class="sidebar-issues-panel__body">
      ${n.length?u`<ul class="sidebar-issues-panel__facts">
            ${n.map(e=>u`<li>${e}</li>`)}
          </ul>`:l}
      <div class="sidebar-issues-panel__actions">
        ${i?u`<button
              type="button"
              class="sidebar-issues-panel__action sidebar-issues-panel__action--primary"
              @click=${()=>t.onNavigate(i.routeId)}
            >
              ${i.label}
            </button>`:l}
        <button
          type="button"
          class="sidebar-issues-panel__action ${i?``:`sidebar-issues-panel__action--primary`}"
          @click=${()=>t.onOpen(e)}
        >
          ${r}
        </button>
      </div>
    </div>
  </details>`}function W(){return(W=e((()=>{c(),d(),E(),O(),t(),s(),k(),y(),N()})))()}function G(e){return w(q[e])}var K,q;function J(){return(J=e((()=>{E(),K=[`all`,`approvals`,`automations`,`system`],q={all:`attention.tabs.all`,approvals:`attention.tabs.approvals`,automations:`attention.tabs.automations`,system:`attention.tabs.system`}})))()}function Y(e){let{anchor:t}=e.panelPosition,n=e.panelPosition.anchor===`top`?e.panelPosition.top:e.panelPosition.bottom,r=`left:${e.panelPosition.left}px;${t}:${n}px;--sidebar-issues-panel-${t}:${n}px`,i=e.entries.filter(t=>x(t,e.selectedTab)),a=i.flatMap(e=>e.dismissal?[e.dismissal]:[]),o=a.length>0,s=S(e.entries);return u`<button
      type="button"
      class="sidebar-issues-panel__backdrop"
      aria-label=${w(`common.close`)}
      @click=${()=>e.onClose(!0)}
    ></button>
    <openclaw-menu-surface>
      <section
        id="sidebar-issues-panel"
        class="sidebar-issues-panel"
        role="dialog"
        aria-modal=${m()?`true`:l}
        aria-labelledby="sidebar-issues-panel-heading"
        style=${r}
        @keydown=${e.onKeydown}
      >
        <div class="sidebar-issues-panel__grabber" aria-hidden="true"></div>
        <header class="sidebar-issues-panel__header">
          <h2 id="sidebar-issues-panel-heading" class="sidebar-issues-panel__heading">
            <span class="sidebar-issues-panel__heading-icon" aria-hidden="true"
              >${C.inbox}</span
            >
            ${w(`attention.issues`)}
          </h2>
          <div class="sidebar-issues-panel__header-actions">
            <button
              type="button"
              class="btn btn--xs btn--ghost sidebar-issues-panel__dismiss-shown"
              style=${o?l:`visibility:hidden`}
              ?disabled=${!o}
              aria-hidden=${o?l:`true`}
              @click=${()=>{for(let t of a)e.onDismiss(t)}}
            >
              ${w(`attention.dismissShown`)}
            </button>
            <button
              type="button"
              class="sidebar-brand__icon sidebar-issues-panel__mobile-close"
              aria-label=${w(`common.close`)}
              @click=${()=>e.onClose(!0)}
            >
              ${C.x}
            </button>
          </div>
        </header>
        ${j({id:`sidebar-issues`,active:e.selectedTab,tabs:K.map(e=>({value:e,label:G(e),count:s[e]>0?s[e]:null})),ariaLabel:w(`attention.tabs.label`),panelId:`sidebar-issues-tabpanel`,className:`sidebar-issues-panel__tabs`,variant:`sub`,onSelect:e.onSelectTab})}
        <div class="sidebar-issues-panel__list-wrap">
          <div
            id="sidebar-issues-tabpanel"
            class="sidebar-issues-panel__list"
            role="tabpanel"
            aria-labelledby=${`sidebar-issues-tab-${e.selectedTab}`}
            tabindex="0"
            @scroll=${e.onScroll}
          >
            ${i.length===0?u`<div class="sidebar-issues-panel__empty">
                  <span class="sidebar-issues-panel__empty-icon" aria-hidden="true"
                    >${C.inbox}</span
                  >
                  <strong>${w(`attention.emptyTitle`)}</strong>
                  <span>${w(`attention.emptyBody`)}</span>
                </div>`:l}
            ${i.map(t=>{let n=t.dismissal,r=n?()=>e.onDismiss(n):void 0;switch(t.type){case`approval`:return L({approval:t.approval,context:e.context,onClosePanel:()=>e.onClose(!1),onDecision:e.onApprovalDecision});case`attention`:return U(t,{basePath:e.context.basePath,onDismiss:r,onNavigate:e.onNavigate,onOpen:e.onOpen});case`scopeUpgrade`:return B({state:t.state,onCancel:()=>e.context.scopeUpgrade.cancel(),onDismiss:r,onRequest:()=>e.context.scopeUpgrade.request(),onRetry:()=>e.context.scopeUpgrade.retry()});case`update`:return R({context:e.context,onDismiss:r,onNavigate:()=>e.onNavigate(`updates`),visible:!0,watchUpdateProgress:e.watchUpdateProgress})}return t})}
          </div>
          <div
            class="sidebar-issues-panel__overflow-cue sidebar-issues-panel__overflow-cue--top"
            ?hidden=${!e.overflowAbove}
            aria-hidden="true"
          ></div>
          <div
            class="sidebar-issues-panel__overflow-cue sidebar-issues-panel__overflow-cue--bottom"
            ?hidden=${!e.overflowBelow}
            aria-hidden="true"
          ></div>
        </div>
      </section>
    </openclaw-menu-surface>`}function X(){return(X=e((()=>{c(),F(),_(),E(),M(),y(),b(),W(),J(),T()})))()}X();export{P as ScopeUpgradeController,Y as renderSidebarAttentionPanel};
//# sourceMappingURL=sidebar-attention-panel.runtime-DG3qdS5g.js.map