import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{Qn as n,Yn as r,b as i,fl as a,ul as o,vr as s,w as c,yr as l}from"./control-ui-core-D2lsfrpx.js";import{G as u,K as d,Q as f,Y as p,it as m,ot as h}from"./lit-runtime-CHxyeUhy.js";import{_ as g,g as _}from"./control-ui-core-Dt2sK6xA.js";import{Ht as v,cn as y,rn as b}from"./control-ui-core-BgobXtG8.js";import{Hr as x,Vr as S}from"./control-ui-boot-shared-B3N5J7_O.js";import{a as C,r as w}from"./gateway-runtime-B3Pn-lFn.js";import{i as T,r as E,t as D}from"./custodian-surface-RTwkzy1D.js";import{Et as O,Nt as k}from"./control-ui-boot-chat-B8JMDgTB.js";import"./settings-Cilx5gZ_.js";function A(e){switch(e){case`system-agent`:return y(`custodian.history.sources.systemAgent`);case`doctor`:return y(`custodian.history.sources.doctor`);case`config-rpc`:return y(`custodian.history.sources.settings`);case`external`:return y(`custodian.history.sources.manualEdit`);case`cli`:return y(`custodian.history.sources.cli`);case`plugin-install`:return y(`custodian.history.sources.pluginInstall`);case`unknown`:return y(`custodian.history.sources.unknown`)}return e}function j(e){return p`
    <article class="custodian__change-card ${e.invalid?`is-invalid`:``}">
      <div class="custodian__change-meta">
        <span class="custodian__change-source">${A(e.source)}</span>
        <time datetime=${new Date(e.at).toISOString()}
          >${i(e.at)}</time
        >
      </div>
      <div class="custodian__change-summary">${e.summary}</div>
      ${e.invalid?p`<div class="custodian__change-warning">${y(`custodian.history.invalidEdit`)}</div>`:d}
      ${e.opaqueChange?p`<div class="custodian__change-note">${y(`custodian.history.opaqueChange`)}</div>`:d}
      ${e.changedPaths?.length?p`<details class="custodian__change-paths">
            <summary>
              ${y(`custodian.history.changedPaths`,{count:String(e.changedPaths.length)})}
            </summary>
            <ul>
              ${e.changedPaths.map(e=>p`<li><code>${e}</code></li>`)}
            </ul>
          </details>`:d}
    </article>
  `}function M(e){return p`
    <section class="custodian__history" aria-label=${y(`custodian.history.title`)}>
      <div class="custodian__history-heading">
        <strong>${y(`custodian.history.title`)}</strong>
        <span>${y(`custodian.history.description`)}</span>
      </div>
      ${e.error?p`<div class="custodian__history-error" role="alert">
            <span>${e.error}</span>
            <button class="btn btn--sm" type="button" @click=${()=>e.onLoad(!0)}>
              ${y(`common.retry`)}
            </button>
          </div>`:d}
      ${e.loading&&e.entries.length===0?k({label:y(`custodian.history.loading`)}):p`<div class="custodian__change-list">
            ${e.entries.map(j)}
            ${e.loading?p`<div
                  class="custodian__history-state"
                  role="status"
                  aria-label=${y(`custodian.history.loading`)}
                >
                  <span class="custodian__history-spinner" aria-hidden="true"></span>
                </div>`:e.loaded&&e.entries.length===0&&!e.error?p`<div class="custodian__history-state" role="status">
                    ${y(`custodian.history.empty`)}
                  </div>`:d}
          </div>`}
      ${e.nextCursor?p`<button
            class="btn btn--ghost custodian__history-more"
            type="button"
            ?disabled=${e.loadingMore}
            @click=${()=>e.onLoad(!1)}
          >
            ${e.loadingMore?y(`custodian.history.loadingMore`):y(`custodian.history.loadMore`)}
          </button>`:d}
    </section>
  `}function N(){return(N=e((()=>{u(),O(),b(),c()})))()}var P,F;function I(){return(I=e((()=>{x(),u(),f(),g(),v(),b(),n(),w(),a(),l(),N(),T(),D(),P=50,F=class extends o{constructor(...e){super(...e),this.onboarding=!1,this.newAgentIntent=!1,this.store=E,this.historyAvailable=!1,this.historyOpen=!1,this.historyEntries=[],this.historyNextCursor=null,this.historyLoading=!1,this.historyLoadingMore=!1,this.historyError=null,this.historyLoaded=!1,this.historyClient=null,this.historyRequestEpoch=0,this.subscribedStore=null,this.storeCleanup=null,this.channelsSource=null,this.subscriptions=new s(this).effect(()=>this.context?.channels,e=>{this.channelsSource=e;let t=e.subscribe(()=>{this.ensureOnboardingChannelStatus(),this.requestUpdate()});return this.ensureOnboardingChannelStatus(),()=>{t(),this.channelsSource===e&&(this.channelsSource=null)}})}connectedCallback(){super.connectedCallback(),this.subscribeToStore()}disconnectedCallback(){this.storeCleanup?.(),this.storeCleanup=null,this.subscribedStore=null,this.subscriptions.clear(),super.disconnectedCallback()}async getUpdateComplete(){let e=await super.getUpdateComplete();return await this.querySelector(`openclaw-custodian-surface`)?.updateComplete,e}willUpdate(e){e.has(`store`)&&this.subscribeToStore(),this.synchronizeHistoryClient(),this.ensureOnboardingChannelStatus()}ensureOnboardingChannelStatus(){let e=this.channelsSource;if(!this.onboarding||this.store.channelOnboardingNudgeClosed||!e)return;let t=e.state;!t.connected||t.channelsSnapshot||t.channelsLoading||t.channelsError||e.refresh(!1)}subscribeToStore(){!this.isConnected||this.subscribedStore===this.store||(this.storeCleanup?.(),this.subscribedStore=this.store,this.storeCleanup=this.store.subscribe(()=>this.requestUpdate()),this.store.refreshTranscriptIfIdle())}synchronizeHistoryClient(){let e=this.context.gateway.snapshot,t=e.phase===`connected`?e.client:null,n=t!==null&&C(e,`openclaw.changes.list`)===!0;(t!==this.historyClient||n!==this.historyAvailable)&&(this.historyClient=t,this.historyAvailable=n,this.historyOpen=!1,this.resetHistory())}resetHistory(){this.historyRequestEpoch+=1,this.historyEntries=[],this.historyNextCursor=null,this.historyLoading=!1,this.historyLoadingMore=!1,this.historyError=null,this.historyLoaded=!1}toggleHistory(){this.historyOpen=!this.historyOpen,this.historyOpen&&!this.historyLoading&&!this.historyLoadingMore&&this.loadHistory(!0)}async loadHistory(e){let t=this.historyClient,n=e?void 0:this.historyNextCursor??void 0;if(!t||!this.historyAvailable||this.historyLoading||this.historyLoadingMore||!e&&!n)return;let r=++this.historyRequestEpoch;e?this.historyLoading=!0:this.historyLoadingMore=!0,this.historyError=null;let i=()=>this.isConnected&&this.historyClient===t&&this.historyRequestEpoch===r&&this.historyAvailable;try{let r=await t.request(`openclaw.changes.list`,{limit:P,...n?{beforeCursor:n}:{}});if(!i())return;this.historyEntries=e?r.entries:[...this.historyEntries,...r.entries],this.historyNextCursor=r.nextCursor??null,this.historyLoaded=!0}catch{i()&&(this.historyError=y(`custodian.history.requestFailed`),this.historyLoaded=!0)}finally{i()&&(this.historyLoading=!1,this.historyLoadingMore=!1)}}render(){let e=this.channelsSource?.state,t=e?.channelsSnapshot??null,n=this.onboarding&&!this.store.channelOnboardingNudgeClosed&&e?.connected?e?.channelsError??null:null,i=this.onboarding&&!this.store.channelOnboardingNudgeClosed&&e?.connected&&!e.channelsLoading&&n===null&&t!==null&&t.partial!==!0&&!r(t),a=this.historyOpen&&this.historyAvailable?M({entries:this.historyEntries,error:this.historyError,loaded:this.historyLoaded,loading:this.historyLoading,loadingMore:this.historyLoadingMore,nextCursor:this.historyNextCursor,onLoad:e=>void this.loadHistory(e)}):d;return p`
      <section
        class="custodian custodian--page ${this.store.setupRequired?`custodian--setup-required`:``}"
      >
        <header
          class="custodian__header custodian__column ${this.onboarding?`custodian__header--minimal`:``}"
        >
          ${this.onboarding?d:p`<div class="custodian__identity">
                <div class="custodian__mark" aria-hidden="true">
                  <openclaw-mascot
                    .mood=${this.store.sending?`thinking`:`idle`}
                    .size=${38}
                  ></openclaw-mascot>
                </div>
                <div>
                  <h1>${y(`custodian.title`)}</h1>
                  <p>${y(`custodian.subtitleCaretaker`)}</p>
                </div>
              </div>`}
          <div class="custodian__header-actions">
            ${this.onboarding?p`<openclaw-sidebar-attention></openclaw-sidebar-attention>`:d}
            ${this.historyAvailable?p`<button
                  class="btn btn--ghost custodian__history-toggle"
                  type="button"
                  aria-expanded=${this.historyOpen?`true`:`false`}
                  @click=${()=>this.toggleHistory()}
                >
                  ${y(`custodian.history.button`)}
                </button>`:d}
            ${this.onboarding?p`<button
                  class="btn btn--ghost"
                  type="button"
                  @click=${()=>this.store.exitSetup()}
                >
                  ${y(`custodian.exitSetup`)}
                </button>`:d}
          </div>
        </header>

        <openclaw-custodian-surface
          class="custodian__column"
          .store=${this.store}
          .onboarding=${this.onboarding}
          .newAgentIntent=${this.newAgentIntent}
          .showChannelOnboardingNudge=${i}
          .channelOnboardingError=${n}
          .channelOnboardingRetrying=${e?.channelsLoading??!1}
          .onRetryChannelOnboarding=${()=>void this.channelsSource?.refresh(!1)}
          .historyContent=${a}
        ></openclaw-custodian-surface>
      </section>
    `}},t([S({context:_,subscribe:!0})],F.prototype,`context`,void 0),t([h({attribute:!1})],F.prototype,`onboarding`,void 0),t([h({attribute:!1})],F.prototype,`newAgentIntent`,void 0),t([h({attribute:!1})],F.prototype,`store`,void 0),t([m()],F.prototype,`historyAvailable`,void 0),t([m()],F.prototype,`historyOpen`,void 0),t([m()],F.prototype,`historyEntries`,void 0),t([m()],F.prototype,`historyNextCursor`,void 0),t([m()],F.prototype,`historyLoading`,void 0),t([m()],F.prototype,`historyLoadingMore`,void 0),t([m()],F.prototype,`historyError`,void 0),customElements.get(`openclaw-custodian-page`)||customElements.define(`openclaw-custodian-page`,F)})))()}I();
//# sourceMappingURL=custodian-page-Cvihj4y5.js.map