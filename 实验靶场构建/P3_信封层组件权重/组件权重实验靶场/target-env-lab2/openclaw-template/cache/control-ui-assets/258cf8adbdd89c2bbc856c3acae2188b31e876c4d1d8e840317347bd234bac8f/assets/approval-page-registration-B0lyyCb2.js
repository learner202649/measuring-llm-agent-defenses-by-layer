import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{kn as t,or as n}from"./control-ui-foundation-M1OpanaA.js";import{fl as r,ul as i}from"./control-ui-core-D2lsfrpx.js";import{G as a,K as o,Q as s,Y as c,it as l,ot as u}from"./lit-runtime-CHxyeUhy.js";import{An as d,On as f,Qt as p,Zt as m,_ as h,g,nn as _,rn as v}from"./control-ui-core-Dt2sK6xA.js";import{cn as y,on as b,rn as x}from"./control-ui-core-BgobXtG8.js";import{Hr as S,Vr as C}from"./control-ui-boot-shared-B3N5J7_O.js";import{i as w,n as T,t as E}from"./approval-result-validators-3MzsJN-D.js";import"./approval-Dpr9VMH2.js";function D(e){return e instanceof _?(t(e.details)?e.details.reason:void 0)===`APPROVAL_NOT_FOUND`||e.gatewayCode===`APPROVAL_NOT_FOUND`||e.gatewayCode===`INVALID_REQUEST`:!1}function O(e){return new Intl.DateTimeFormat(b.getLocale(),{dateStyle:`medium`,timeStyle:`short`}).format(new Date(e))}function k(e){switch(e){case`allow-once`:return y(`execApproval.allowOnce`);case`allow-always`:return y(`execApproval.alwaysAllow`);case`deny`:return y(`execApproval.deny`)}return e}function A(e,t){return e.applied?t===`deny`?e.approval.status===`denied`:e.approval.status===`allowed`&&e.approval.decision===t:!0}function j(e,t){return t?c`<div class="approval-page__meta-row">
        <dt>${e}</dt>
        <dd title=${t}><bdi dir="ltr">${t}</bdi></dd>
      </div>`:o}function M(e,t){let n=t?.trim();return n?c`<span class="approval-page__chip mono" data-approval-chip=${e}>${n}</span>`:o}function N(e){return e.kind===`exec`?c`
      ${e.warningText?c`<div class="approval-page__warning" role="note">${e.warningText}</div>`:o}
      ${e.commandPreview?c`
            <div class="approval-page__preview-label">${y(`approvalPage.summaryLabel`)}</div>
            <div class="approval-page__summary mono" dir="ltr">${e.commandPreview}</div>
          `:o}
      <div class="approval-page__preview-label">${y(`approvalPage.commandLabel`)}</div>
      <pre class="approval-page__preview mono" dir="ltr">${e.commandText}</pre>
      <dl class="approval-page__meta">
        ${j(y(`execApproval.labels.host`),e.host)}
        ${j(y(`approvalPage.nodeLabel`),e.nodeId)}
      </dl>
    `:c`
    <div class="approval-page__preview-label">${y(`approvalPage.requestLabel`)}</div>
    <div class=${`approval-page__preview approval-page__preview--prose`}>${e.description}</div>
    ${e.kind===`plugin`&&e.detail?c`<pre class="approval-page__preview mono" dir="ltr">${e.detail}</pre>`:o}
  `}function P(e,t){if(t===`elsewhere`&&(e.status===`allowed`||e.status===`denied`))return y(`approvalPage.resolvedElsewhere`);if(t===`here`&&e.status===`allowed`)return y(`approvalPage.approvedHere`);if(t===`here`&&e.status===`denied`)return y(`approvalPage.deniedHere`);let n=e.status;switch(n){case`allowed`:return y(`approvalPage.approved`);case`denied`:return y(`approvalPage.denied`);case`expired`:return y(`approvalPage.expired`);case`cancelled`:return y(`approvalPage.cancelled`);case`pending`:return y(`approvalPage.pending`)}return n}function F(e,t){if(t===`elsewhere`&&(e.status===`allowed`||e.status===`denied`))return y(`approvalPage.resolvedElsewhereDescription`);let n=e.status;switch(n){case`allowed`:return e.decision===`allow-always`?y(`approvalPage.allowedAlwaysDescription`):y(`approvalPage.allowedOnceDescription`);case`denied`:return y(`approvalPage.deniedDescription`);case`expired`:return y(`approvalPage.expiredDescription`);case`cancelled`:return y(`approvalPage.cancelledDescription`);case`pending`:return y(`approvalPage.pendingDescription`)}return n}var I,L,R,z;function B(){return(B=e((()=>{S(),a(),s(),E(),v(),h(),m(),d(),x(),r(),I=2e3,L=250,R=`operator.approvals`,z=class extends i{constructor(...e){super(...e),this.approvalId=``,this.approval=null,this.connected=!1,this.approvalsAccess=!0,this.approvalGrantAccess=!1,this.loading=!0,this.resolving=!1,this.resolvingDecision=null,this.requestError=null,this.resolutionOrigin=`observed`,this.client=null,this.operationGeneration=0,this.handleVisibilityChange=()=>{if(document.visibilityState!==`visible`){this.clearPollTimer();return}this.approval?.status===`pending`&&this.hasGatewayConnection&&this.hasApprovalAccess&&!this.resolving&&this.loadApproval({background:!0})}}connectedCallback(){this.replaceChildren(),super.connectedCallback(),document.addEventListener(`visibilitychange`,this.handleVisibilityChange),this.previousDocumentTitle=document.title,this.bindApprovalId(!0),this.stopGateway=this.context.gateway.subscribe(e=>this.applyGatewaySnapshot(e)),this.applyGatewaySnapshot(this.context.gateway.snapshot)}disconnectedCallback(){document.removeEventListener(`visibilitychange`,this.handleVisibilityChange),this.stopGateway?.(),this.stopGateway=void 0,this.invalidateOperations(),this.clearPollTimer(),this.client=null,this.connected=!1,this.previousDocumentTitle!==void 0&&(!this.activeDocumentTitle||document.title===this.activeDocumentTitle)&&(document.title=this.previousDocumentTitle),this.previousDocumentTitle=void 0,this.activeDocumentTitle=void 0,super.disconnectedCallback()}updated(e){e.has(`approvalId`)&&this.bindApprovalId(),this.updateDocumentTitle()}bindApprovalId(e=!1){!e&&this.boundApprovalId===this.approvalId||(this.boundApprovalId=this.approvalId,this.invalidateOperations(),this.clearPollTimer(),this.approval=null,this.loading=!!this.approvalId,this.resolving=!1,this.resolvingDecision=null,this.requestError=this.approvalId?null:`unavailable`,this.resolutionOrigin=`observed`,this.approvalId&&this.connected&&this.client&&this.hasApprovalAccess&&this.loadApproval())}applyGatewaySnapshot(e){let t=e.client!==this.client,n=e.phase===`connected`!==this.connected,r=e.phase===`connected`&&!this.connected,i=p(e),a=i.canReviewApprovals,o=a!==this.approvalsAccess,s=i.canGrantApprovals!==this.approvalGrantAccess;if(this.client=e.client,this.connected=e.phase===`connected`,this.approvalsAccess=a,this.approvalGrantAccess=i.canGrantApprovals,(t||n||o||s)&&(this.invalidateOperations(),this.clearPollTimer(),this.resolving=!1,this.resolvingDecision=null),this.approvalsAccess||(this.approval=null),e.phase!==`connected`||!e.client){this.approvalId&&(this.loading=!1,this.requestError=!this.approval||this.approval.status===`pending`?`connection`:null);return}if(!this.approvalsAccess){this.approval=null,this.loading=!1,this.requestError=null;return}if(!this.approvalId){this.loading=!1,this.requestError=`unavailable`;return}if(t||r||o||!this.approval){this.loadApproval();return}this.schedulePoll()}invalidateOperations(){this.operationGeneration+=1}isCurrentOperation(e){return this.hasGatewayConnection&&this.hasApprovalAccess&&this.client===e.client&&this.approvalId===e.id&&this.operationGeneration===e.generation}get hasGatewayConnection(){return this.connected&&!!this.client}get hasApprovalAccess(){return this.approvalsAccess&&p(this.context.gateway.snapshot).canReviewApprovals}get hasApprovalGrantAccess(){return this.approvalGrantAccess&&p(this.context.gateway.snapshot).canGrantApprovals}async loadApproval(e={}){let t=this.client,n=this.approvalId;if(!t||!this.connected||!n||!this.hasApprovalAccess)return;let r=++this.operationGeneration,i=this.approval?.status,a=!1;this.clearPollTimer(),e.background||(this.loading=!0);try{let e=await t.request(`approval.get`,{id:n});if(!this.isCurrentOperation({client:t,generation:r,id:n}))return;if(!T(e)||e.approval.id!==n){this.approval=null,this.requestError=`unavailable`;return}this.requestError=null,this.approval=e.approval,e.approval.status===`pending`?this.resolutionOrigin=`observed`:i===`pending`&&this.resolutionOrigin===`observed`&&(this.resolutionOrigin=`elsewhere`,a=!0)}catch(e){if(!this.isCurrentOperation({client:t,generation:r,id:n}))return;D(e)?(this.approval=null,this.requestError=`unavailable`):this.requestError=`connection`}finally{this.isCurrentOperation({client:t,generation:r,id:n})&&(this.loading=!1,this.schedulePoll())}a&&this.isCurrentOperation({client:t,generation:r,id:n})&&await this.focusTerminalState()}async resolveApproval(e){let t=this.approval,n=this.client,r=this.approvalId;if(!n||!this.connected||!this.hasApprovalGrantAccess||!r||t?.status!==`pending`||!Array.prototype.includes.call(t.presentation.allowedDecisions,e)||this.resolving)return;let i=t.presentation.kind,a=++this.operationGeneration,o=()=>this.isCurrentOperation({client:n,generation:a,id:r})&&this.hasApprovalGrantAccess,s=!1,c=!1;this.clearPollTimer(),this.resolving=!0,this.resolvingDecision=e,this.requestError=null;try{let t=await n.request(`approval.resolve`,{id:r,kind:i,decision:e});if(!o())return;!w(t)||t.approval.id!==r||t.approval.presentation.kind!==i||!A(t,e)?(this.requestError=`connection`,c=!0):(this.approval=t.approval,this.resolutionOrigin=t.applied?`here`:`elsewhere`,s=!0)}catch(e){if(!o())return;this.requestError=D(e)?`unavailable`:`connection`}finally{o()&&(this.resolving=!1,this.resolvingDecision=null,this.schedulePoll())}if(c&&o()){await this.loadApproval({background:!0});return}s&&o()&&await this.focusTerminalState()}async focusTerminalState(){if(await this.updateComplete,this.approval?.status===`pending`)return;let e=this.querySelector(`#approval-page-title`);e?.focus({preventScroll:!0}),typeof e?.scrollIntoView==`function`&&e.scrollIntoView({behavior:`auto`,block:`center`,inline:`nearest`})}clearPollTimer(){this.pollTimer!==void 0&&(globalThis.clearTimeout(this.pollTimer),this.pollTimer=void 0)}schedulePoll(){this.clearPollTimer();let e=this.approval;if(!this.hasGatewayConnection||!this.hasApprovalAccess||this.resolving||this.requestError===`unavailable`||e?.status!==`pending`||document.visibilityState!==`visible`)return;let t=e.expiresAtMs-Date.now(),n=Math.max(L,Math.min(I,t+L));this.pollTimer=globalThis.setTimeout(()=>{this.pollTimer=void 0,this.loadApproval({background:!0})},n)}renderHeader(){return c`
      <header class="approval-page__brand">
        <img
          class="approval-page__logo"
          src=${f(`apple-touch-icon.png`,this.context.resourceBasePath)}
          alt=""
        />
        <div>
          <div class="approval-page__eyebrow">${y(`approvalPage.eyebrow`)}</div>
          <div class="approval-page__brand-name">${y(`approvalPage.brandName`)}</div>
        </div>
      </header>
    `}renderLoading(){return c`
      <div class="approval-page__state approval-page__state--loading" role="status">
        <div class="approval-page__spinner" aria-hidden="true"></div>
        <h1 id="approval-page-title">${y(`approvalPage.loadingTitle`)}</h1>
        <p>${y(`approvalPage.loadingDescription`)}</p>
      </div>
    `}renderUnavailable(){return c`
      <div class="approval-page__state approval-page__state--unavailable" role="alert">
        <div class="approval-page__state-mark" aria-hidden="true">!</div>
        <h1 id="approval-page-title">${y(`approvalPage.unavailableTitle`)}</h1>
        <p>${y(`approvalPage.unavailableDescription`)}</p>
      </div>
    `}renderMissingScope(){return c`
      <div class="approval-page__state approval-page__state--unavailable" role="alert">
        <div class="approval-page__state-mark" aria-hidden="true">!</div>
        <h1 id="approval-page-title">${y(`common.disabled`)}</h1>
        <p><code>${R}</code></p>
      </div>
    `}renderConnectionState(){return c`
      <div class="approval-page__state approval-page__state--connection" role="alert">
        <div class="approval-page__state-mark" aria-hidden="true">!</div>
        <h1 id="approval-page-title">${y(`approvalPage.connectionErrorTitle`)}</h1>
        <p>${y(`approvalPage.connectionErrorDescription`)}</p>
        <button
          type="button"
          class="btn"
          ?disabled=${!this.hasGatewayConnection||!this.hasApprovalAccess||this.loading}
          @click=${()=>void this.loadApproval()}
        >
          ${y(`approvalPage.retry`)}
        </button>
      </div>
    `}renderConnectionError(){return c`
      <div class="approval-page__callout" role="alert">
        <div>
          <strong>${y(`approvalPage.connectionErrorTitle`)}</strong>
          <span>${y(`approvalPage.connectionErrorDescription`)}</span>
        </div>
        <button
          type="button"
          class="btn btn--sm"
          ?disabled=${!this.hasGatewayConnection||!this.hasApprovalAccess||this.loading}
          @click=${()=>void this.loadApproval()}
        >
          ${y(`approvalPage.retry`)}
        </button>
      </div>
    `}renderApproval(e){let t=e.status===`pending`,n=e.presentation,r=this.hasApprovalGrantAccess,i=t?n.kind===`plugin`?n.title:y(`approvalPage.execTitle`):P(e,this.resolutionOrigin),a=t?y(r?`approvalPage.pendingDescription`:`execApproval.reviewOnly`):F(e,this.resolutionOrigin);return c`
      <div class="approval-page__status" aria-live="polite" aria-atomic="true">
        <span
          class="approval-page__status-dot approval-page__status-dot--${e.status}"
          aria-hidden="true"
        ></span>
        ${t?y(`approvalPage.pending`):P(e,this.resolutionOrigin)}
      </div>
      <div class="approval-page__heading">
        <h1 id="approval-page-title" tabindex=${t?o:-1}>${i}</h1>
        <div class="approval-page__chips">
          ${n.kind===`plugin`?c`${M(`plugin`,n.pluginId)}
              ${M(`tool`,n.toolName)}`:o}
          ${M(`agent`,n.agentId)}
        </div>
        <p>${a}</p>
      </div>
      ${N(n)}
      <div class="approval-page__timing">
        <span>${y(t?`approvalPage.expiresLabel`:`approvalPage.resolvedLabel`)}</span>
        <time
          datetime=${new Date(t?e.expiresAtMs:e.resolvedAtMs).toISOString()}
        >
          ${O(t?e.expiresAtMs:e.resolvedAtMs)}
        </time>
      </div>
      ${this.requestError===`connection`?this.renderConnectionError():o}
      ${t?c`
            <div
              class="approval-page__actions"
              role="group"
              aria-label=${y(`approvalPage.actionsLabel`)}
            >
              ${n.allowedDecisions.map(e=>c`
                  <button
                    type="button"
                    class="btn approval-page__action approval-page__action--${e}"
                    data-decision=${e}
                    ?disabled=${this.resolving||!this.hasGatewayConnection||!r||this.requestError!==null}
                    @click=${()=>void this.resolveApproval(e)}
                  >
                    ${this.resolvingDecision===e?y(`approvalPage.resolvingDecision`,{decision:k(e)}):k(e)}
                  </button>
                `)}
            </div>
          `:c`
            <div class="approval-page__terminal" role="status">
              ${y(`approvalPage.safeToClose`)}
            </div>
          `}
    `}render(){let e=this.connected&&!this.approvalsAccess,t=this.requestError===`unavailable`,n=this.requestError===`connection`&&!this.approval,r=e?`missing-scope`:t?`unavailable`:n?`connection-error`:this.approval?.status??`loading`,i=this.approval?.presentation,a=i?.kind===`plugin`?i.severity?.trim().toLowerCase():null,o=i?.kind===`exec`||a===`warning`||a===`warn`?`warning`:a===`danger`||a===`critical`||a===`error`?`danger`:`info`;return c`
      <main class="approval-page" data-state=${r}>
        <div class="approval-page__backdrop" aria-hidden="true"></div>
        <section
          class="approval-page__card approval-page__card--severity-${o}"
          aria-labelledby="approval-page-title"
          aria-busy=${this.loading||this.resolving?`true`:`false`}
        >
          ${this.renderHeader()}
          <div class="approval-page__content">
            ${e?this.renderMissingScope():this.loading&&!this.approval?this.renderLoading():n?this.renderConnectionState():t||!this.approval?this.renderUnavailable():this.renderApproval(this.approval)}
          </div>
        </section>
        <a class="approval-page__back-link" href=${`${this.context.basePath}/chat`}>
          ${y(`approvalPage.openControlUi`)}
        </a>
      </main>
    `}updateDocumentTitle(){let e=`${this.connected&&!this.approvalsAccess?y(`common.disabled`):this.requestError===`unavailable`?y(`approvalPage.unavailableTitle`):this.requestError===`connection`&&!this.approval?y(`approvalPage.connectionErrorTitle`):this.approval?this.approval.status===`pending`?this.approval.presentation.kind===`plugin`?this.approval.presentation.title:y(`approvalPage.execTitle`):P(this.approval,this.resolutionOrigin):y(`approvalPage.loadingTitle`)} — ${y(`approvalPage.brandName`)}`;document.title=e,this.activeDocumentTitle=e}},n([C({context:g,subscribe:!1})],z.prototype,`context`,void 0),n([u({attribute:`approval-id`})],z.prototype,`approvalId`,void 0),n([l()],z.prototype,`approval`,void 0),n([l()],z.prototype,`connected`,void 0),n([l()],z.prototype,`approvalsAccess`,void 0),n([l()],z.prototype,`approvalGrantAccess`,void 0),n([l()],z.prototype,`loading`,void 0),n([l()],z.prototype,`resolving`,void 0),n([l()],z.prototype,`resolvingDecision`,void 0),n([l()],z.prototype,`requestError`,void 0),n([l()],z.prototype,`resolutionOrigin`,void 0)})))()}function V(){return(V=e((()=>{B(),customElements.get(`openclaw-approval-page`)||customElements.define(`openclaw-approval-page`,z)})))()}V();
//# sourceMappingURL=approval-page-registration-B0lyyCb2.js.map