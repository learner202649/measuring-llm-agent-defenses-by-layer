import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{fl as n,fs as r,ul as i,us as a,vr as o,yr as s}from"./control-ui-core-D2lsfrpx.js";import{G as c,K as l,Q as u,Y as d,it as f}from"./lit-runtime-CHxyeUhy.js";import{En as p,O as m,Qt as h,Zt as g,_,fn as v,g as y,k as b}from"./control-ui-core-Dt2sK6xA.js";import{cn as x,on as S,rn as C}from"./control-ui-core-BgobXtG8.js";import{Hr as w,Vr as T}from"./control-ui-boot-shared-B3N5J7_O.js";import{r as E,t as D}from"./approval-result-validators-3MzsJN-D.js";import{Et as O,Ft as k,It as A,Nt as j,Ot as M,jt as N}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as P,t as F}from"./settings-workspace-BrhS_ik_.js";function I(e,t){if(e.revokedAtMs!==null)return x(`standingGrants.stateRevoked`);if(e.expiresAtMs!==null&&e.expiresAtMs<=t)return x(`standingGrants.stateExpired`);if(e.expiresAtMs!==null){let n=Math.max(1,Math.ceil((e.expiresAtMs-t)/864e5));return x(`standingGrants.stateExpiresIn`,{count:String(n)})}return x(`standingGrants.stateUntilRevoked`)}function L(e,t){return e.revokedAtMs===null&&(e.expiresAtMs===null||e.expiresAtMs>t)}function R(e){return new Intl.DateTimeFormat(S.getLocale(),{dateStyle:`medium`,timeStyle:`short`}).format(new Date(e))}function z(e){switch(e){case`exec`:return x(`approvalHistory.kinds.exec`);case`plugin`:return x(`approvalHistory.kinds.plugin`);case`system-agent`:return x(`approvalHistory.kinds.systemAgent`)}return e}function B(e){switch(e){case`allowed`:return x(`approvalHistory.statuses.allowed`);case`denied`:return x(`approvalHistory.statuses.denied`);case`expired`:return x(`approvalHistory.statuses.expired`);case`cancelled`:return x(`approvalHistory.statuses.cancelled`)}return e}function V(e){switch(e){case`allow-once`:return x(`approvalHistory.decisions.allowOnce`);case`allow-always`:return x(`approvalHistory.decisions.allowAlways`);case`deny`:return x(`approvalHistory.decisions.deny`);case void 0:return x(`approvalHistory.notApplicable`)}return e}function H(e){switch(e){case`user`:return x(`approvalHistory.reasons.user`);case`timeout`:return x(`approvalHistory.reasons.timeout`);case`malformed-verdict`:return x(`approvalHistory.reasons.malformedVerdict`);case`no-route`:return x(`approvalHistory.reasons.noRoute`);case`run-aborted`:return x(`approvalHistory.reasons.runAborted`);case`gateway-restart`:return x(`approvalHistory.reasons.gatewayRestart`);case`storage-corrupt`:return x(`approvalHistory.reasons.storageCorrupt`)}return e}function U(e){let t=e.presentation;return(t.kind===`exec`?t.commandText:t.title)||x(`approvalHistory.unknown`)}function W(e){let t=[e.source?.agentId,e.source?.sessionKey].filter(e=>!!e);return t.length>0?t.join(` · `):x(`approvalHistory.unknown`)}function G(e){return e.resolver?e.resolver.id?`${e.resolver.kind} · ${e.resolver.id}`:e.resolver.kind:x(`approvalHistory.unknown`)}var K,q,J,Y;function X(){return(X=e((()=>{w(),c(),u(),D(),v(),_(),m(),g(),O(),F(),C(),r(),n(),s(),K=50,q=`operator.approvals`,J=`https://docs.openclaw.ai/tools/exec-approvals`,Y=class extends i{constructor(...e){super(...e),this.items=[],this.grants=[],this.grantsError=null,this.revokingGrantId=null,this.nextCursor=null,this.loading=!1,this.loadingMore=!1,this.error=null,this.connected=!1,this.approvalsAccess=!0,this.client=null,this.gatewaySource=null,this.requestGeneration=0,this.hasLoaded=!1,this.historyRefreshPending=!1,this.subscriptions=new o(this).effect(()=>this.context?.gateway,e=>{this.gatewaySource!==e&&this.resetHistory(!0),this.gatewaySource=e,this.applyGatewaySnapshot(e.snapshot);let t=e.subscribe(t=>{this.gatewaySource===e&&this.context.gateway===e&&this.applyGatewaySnapshot(t)}),n=e.subscribeEvents(t=>{this.gatewaySource!==e||this.context.gateway!==e||!this.approvalsAccess||!h(e.snapshot).canReviewApprovals||!b(t.event,t.payload)||(this.historyRefreshPending=!0,!this.loading&&!this.loadingMore&&this.loadPage(!0))});return()=>{t(),n()}})}disconnectedCallback(){this.subscriptions.clear(),this.resetHistory(!1),this.gatewaySource=null,super.disconnectedCallback()}resetHistory(e){this.requestGeneration+=1,this.loading=!1,this.loadingMore=!1,this.historyRefreshPending=!1,e&&(this.hasLoaded=!1,this.items=[],this.nextCursor=null,this.error=null)}applyGatewaySnapshot(e){let t=e.client!==this.client,n=e.phase===`connected`!==this.connected,r=h(e).canReviewApprovals,i=r!==this.approvalsAccess;this.connected=e.phase===`connected`,this.approvalsAccess=r,t||i?(this.client=e.client,this.resetHistory(!0)):n&&(this.resetHistory(!1),e.phase===`connected`&&(this.hasLoaded=!1)),e.phase===`connected`&&e.client&&this.approvalsAccess&&!this.hasLoaded&&!this.loading&&this.loadPage(!0)}async loadPage(e){let t=this.client,n=this.gatewaySource;if(!t||!n||!this.connected||!this.approvalsAccess||!h(n.snapshot).canReviewApprovals||this.loading||this.loadingMore)return;let r=this.requestGeneration,i=e?void 0:this.nextCursor??void 0;if(!e&&!i)return;e?(this.historyRefreshPending=!1,this.loading=!0):this.loadingMore=!0,this.error=null;let o=()=>this.isConnected&&this.connected&&this.approvalsAccess&&this.gatewaySource===n&&this.context.gateway===n&&n.snapshot.phase===`connected`&&h(n.snapshot).canReviewApprovals&&this.client===t&&this.requestGeneration===r;try{let n=await t.request(`approval.history`,{...i?{cursor:i}:{},limit:K});if(!E(n))throw Error(x(`approvalHistory.invalidResponse`));if(!o())return;this.items=e?n.items:[...this.items,...n.items],this.nextCursor=n.nextCursor??null,this.hasLoaded=!0,e&&this.loadGrants(t,o)}catch(e){o()&&(this.error=a(e),this.hasLoaded=!0)}finally{o()&&(this.loading=!1,this.loadingMore=!1,this.historyRefreshPending&&this.loadPage(!0))}}async loadGrants(e,t){try{let n=await e.request(`exec.approval.grants.list`,{});if(!t())return;this.grants=Array.isArray(n.grants)?n.grants:[],this.grantsError=null}catch(e){t()&&(this.grantsError=a(e))}}async revokeGrant(e){let t=this.client;if(!(!t||this.revokingGrantId!==null)){this.revokingGrantId=e;try{await t.request(`exec.approval.grants.revoke`,{grantId:e});let n=Date.now();this.grants=this.grants.map(t=>t.grantId===e?{...t,revokedAtMs:n}:t),this.grantsError=null}catch(e){this.grantsError=a(e)}finally{this.revokingGrantId=null}}}renderGrants(){let e=Date.now();return d`
      <h2 class="settings-section-title">${x(`standingGrants.title`)}</h2>
      <p class="settings-section-subtitle">${x(`standingGrants.description`)}</p>
      ${this.grantsError?d`<div class="callout danger">${this.grantsError}</div>`:l}
      <div class="data-table-container">
        <table class="data-table standing-grants-table">
          <thead>
            <tr>
              <th>${x(`standingGrants.columns.automation`)}</th>
              <th>${x(`standingGrants.columns.command`)}</th>
              <th>${x(`standingGrants.columns.uses`)}</th>
              <th>${x(`standingGrants.columns.state`)}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${this.grants.length===0?d`
                  <tr>
                    <td colspan="5" class="data-table-empty-cell">
                      <div class="data-table-empty-state" role="status" aria-live="polite">
                        ${x(`standingGrants.empty`)}
                      </div>
                    </td>
                  </tr>
                `:this.grants.map(t=>d`
                    <tr>
                      <td>${t.cronJobName??t.cronJobId}</td>
                      <td class="mono">${t.command}</td>
                      <td>${t.useCount}</td>
                      <td>${I(t,e)}</td>
                      <td>
                        ${L(t,e)?d`
                              <button
                                class="btn btn--sm"
                                ?disabled=${this.revokingGrantId!==null}
                                @click=${()=>void this.revokeGrant(t.grantId)}
                              >
                                ${this.revokingGrantId===t.grantId?x(`standingGrants.revoking`):x(`standingGrants.revoke`)}
                              </button>
                            `:l}
                      </td>
                    </tr>
                  `)}
          </tbody>
        </table>
      </div>
    `}renderTable(){return this.loading&&this.items.length===0?N(j({label:x(`approvalHistory.loading`)})):d`
      <div class="data-table-container">
        <table class="data-table approval-history-table">
          <thead>
            <tr>
              <th>${x(`approvalHistory.columns.resolved`)}</th>
              <th>${x(`approvalHistory.columns.kind`)}</th>
              <th>${x(`approvalHistory.columns.request`)}</th>
              <th>${x(`approvalHistory.columns.decision`)}</th>
              <th>${x(`approvalHistory.columns.reason`)}</th>
              <th>${x(`approvalHistory.columns.source`)}</th>
              <th>${x(`approvalHistory.columns.resolver`)}</th>
            </tr>
          </thead>
          <tbody>
            ${this.items.length===0?d`
                  <tr>
                    <td colspan="7" class="data-table-empty-cell">
                      <div class="data-table-empty-state" role="status" aria-live="polite">
                        ${this.error||!this.hasLoaded?x(`approvalHistory.unknown`):x(`approvalHistory.empty`)}
                      </div>
                    </td>
                  </tr>
                `:this.items.map(e=>d`
                    <tr>
                      <td>${R(e.resolvedAtMs)}</td>
                      <td>${z(e.presentation.kind)}</td>
                      <td class="mono">${U(e)}</td>
                      <td>
                        ${B(e.status)} ·
                        ${V(`decision`in e?e.decision:void 0)}
                      </td>
                      <td>${H(e.reason)}</td>
                      <td class="mono">${W(e)}</td>
                      <td class="mono">${G(e)}</td>
                    </tr>
                  `)}
          </tbody>
        </table>
      </div>
      <div class="data-table-pagination">
        <div class="data-table-pagination__info">${x(`approvalHistory.retention`)}</div>
        <div class="data-table-pagination__controls">
          ${this.nextCursor?d`
                <button ?disabled=${this.loadingMore} @click=${()=>void this.loadPage(!1)}>
                  ${this.loadingMore?x(`approvalHistory.loadingMore`):x(`approvalHistory.loadMore`)}
                </button>
              `:l}
        </div>
      </div>
    `}render(){let e=k(d`
        ${this.connected?l:d`<div class="callout warn">${x(`approvalHistory.offline`)}</div>`}
        ${this.connected&&!this.approvalsAccess?d`
              <div class="callout warn" role="status">
                ${x(`common.disabled`)} · <code>${q}</code>
              </div>
            `:l}
        ${this.approvalsAccess&&this.error?d`
              <div class="callout danger">
                ${this.error}
                <button class="btn btn--sm" @click=${()=>void this.loadPage(!0)}>
                  ${x(`common.retry`)}
                </button>
              </div>
            `:l}
        ${this.approvalsAccess?this.renderGrants():l}
        ${this.approvalsAccess?d`<h2 class="settings-section-title">${x(`standingGrants.historyTitle`)}</h2>`:l}
        ${this.approvalsAccess?this.renderTable():l}
      `,{wide:!0});return d`
      ${A({title:p(`approvals`),subtitle:d`${x(`approvalHistory.description`)}
        ${M(J)}`})}
      ${P(e)}
    `}},t([T({context:y,subscribe:!0})],Y.prototype,`context`,void 0),t([f()],Y.prototype,`items`,void 0),t([f()],Y.prototype,`grants`,void 0),t([f()],Y.prototype,`grantsError`,void 0),t([f()],Y.prototype,`revokingGrantId`,void 0),t([f()],Y.prototype,`nextCursor`,void 0),t([f()],Y.prototype,`loading`,void 0),t([f()],Y.prototype,`loadingMore`,void 0),t([f()],Y.prototype,`error`,void 0),t([f()],Y.prototype,`connected`,void 0),t([f()],Y.prototype,`approvalsAccess`,void 0),customElements.get(`openclaw-approvals-page`)||customElements.define(`openclaw-approvals-page`,Y)})))()}X();
//# sourceMappingURL=approvals-page-CxCApFY5.js.map