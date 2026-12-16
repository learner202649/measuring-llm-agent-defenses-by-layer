import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{fl as n,ll as r}from"./control-ui-core-D2lsfrpx.js";import{G as i,K as a,Q as o,Y as s,it as c,ot as l}from"./lit-runtime-CHxyeUhy.js";import{A as u,D as d,E as f,M as p,T as m,i as h,j as g,n as _,w as v}from"./control-ui-core-Dt2sK6xA.js";import{$t as y,Qt as b,Xt as x,cn as S,rn as C}from"./control-ui-core-BgobXtG8.js";import{Jo as w,qo as T}from"./control-ui-boot-shared-CFTqIeXB.js";function E(){return(E=e((()=>{})))()}var D;function O(){return(O=e((()=>{i(),o(),p(),h(),f(),C(),n(),w(),y(),x(),D=class extends r{constructor(...e){super(...e),this.compact=!1,this.updateAvailable=null,this.updateSchedule=null,this.heldUpdateCampaignId=null,this.updateBusy=!1,this.statusBanner=null,this.watchUpdateProgress=void 0,this.canUpdate=!1,this.canHoldUpdate=!1,this.onUpdate=()=>void 0,this.refreshRequired=!1,this.onRefresh=()=>void 0,this.onHoldUpdate=async()=>!1,this.onReviewUpdate=()=>void 0,this.onDismiss=void 0,this.holdingCampaignId=null,this.nativeUpdateAvailable=g(),this.countdownPolling=new T(this,1e3,()=>this.requestUpdate(),!1),this.handleNativeUpdateAvailabilityChanged=()=>{this.nativeUpdateAvailable=g()},this.startUpdate=()=>{let e=this.updateSchedule?.campaign;this.updateBusy||e?.state===`applying`||!this.canUpdate||_({startGatewayUpdate:()=>this.onUpdate(),...this.watchUpdateProgress?{watchUpdateProgress:this.watchUpdateProgress}:{},updateAvailable:this.updateAvailable,updateSchedule:this.updateSchedule,viaNativeApp:g()})},this.holdUpdate=async e=>{this.holdingCampaignId=e,await this.onHoldUpdate(),this.holdingCampaignId=null}}connectedCallback(){super.connectedCallback(),this.nativeUpdateAvailable=g(),window.addEventListener(u,this.handleNativeUpdateAvailabilityChanged)}disconnectedCallback(){window.removeEventListener(u,this.handleNativeUpdateAvailabilityChanged),super.disconnectedCallback()}updated(e){if(super.updated(e),e.has(`updateSchedule`)){let e=this.updateSchedule?.campaign?.state;e===`countdown`||e===`waiting-for-idle`?this.countdownPolling.start():this.countdownPolling.stop()}}renderStatus(){let e=this.statusBanner;return e?s`<div
          class="sidebar-update-card__status sidebar-update-card__status--${e.tone}"
          role="alert"
        >
          ${e.text}
        </div>`:a}hasAvailableUpdate(){let e=this.updateAvailable,t=this.updateSchedule?.target;return e!==null&&e.latestVersion!==e.currentVersion||e?.commitsBehind!==void 0&&e.commitsBehind>0||t?.kind===`git`&&t.commitsBehind>0}compactSummary(){if(this.refreshRequired)return{detail:S(`chat.sidebar.serverUpdatedRefresh`),icon:b.refresh,severity:`warning`,title:S(`chat.sidebar.serverUpdatedTitle`)};let e=this.updateSchedule?.campaign,t=this.updateBusy||e?.state===`applying`,n=this.statusBanner;if(!e&&!t&&!n&&!this.hasAvailableUpdate())return null;let r=m(this.updateSchedule,this.updateAvailable),i=v(this.updateSchedule),a=n&&n.tone!==`info`,o=n?.text.trim()||S(`updates.sidebar.blockedSummary`);return{detail:a?e?.state===`waiting-for-idle`&&r?S(`updates.sidebar.blockedWaiting`,{target:r}):r?`${r} · ${o}`:o:i&&r?S(`updates.sidebar.campaignTarget`,{status:i,target:r}):i??r??n?.text??S(`updates.sidebar.availableSummary`),icon:n?b.alertTriangle:t?b.refresh:b.download,critical:!!a,severity:n?.tone===`danger`?`error`:`warning`,title:S(a?`updates.sidebar.blockedTitle`:t?`updates.sidebar.updating`:`updates.sidebar.availableTitle`)}}renderCompact(){let e=this.compactSummary();return e?s`<details
      class="sidebar-issues-panel__details sidebar-issues-panel__details--${e.severity}"
    >
      <summary class="sidebar-issues-panel__summary" data-issue-row-focus>
        <span
          class="sidebar-issues-panel__icon ${e.critical?`sidebar-issues-panel__icon--critical`:``}"
          aria-hidden="true"
          >${e.icon}</span
        >
        <span class="sidebar-issues-panel__content">
          <span class="sidebar-issues-panel__entity" title=${e.title}>${e.title}</span>
          <span class="sidebar-issues-panel__state" title=${e.detail}>${e.detail}</span>
        </span>
        ${this.onDismiss?s`<button
              type="button"
              class="sidebar-issues-panel__dismiss"
              aria-label=${S(`attention.dismissItem`,{item:e.title})}
              title=${S(`attention.dismissItem`,{item:e.title})}
              @click=${e=>{e.preventDefault(),e.stopPropagation(),this.onDismiss?.()}}
            >
              ${b.x}
            </button>`:a}
        <span class="sidebar-issues-panel__chevron" aria-hidden="true">${b.chevronRight}</span>
      </summary>
      <div class="sidebar-issues-panel__body sidebar-update-issue__body">
        ${this.renderCompactDetails()}
      </div>
    </details>`:a}renderCompactDetails(){let e=this.statusBanner;if(!e)return this.renderCard();let t=this.updateSchedule?.campaign,n=t?.holdUntilMs!==void 0&&t.holdUntilMs>Date.now(),r=!!(t&&t.state!==`applying`&&this.canUpdate&&this.canHoldUpdate&&!this.updateBusy&&!n&&this.heldUpdateCampaignId!==t.id);return s`<div class="sidebar-update-card sidebar-update-card--compact-details">
      <p class="sidebar-update-card__compact-reason" title=${e.text}>
        ${e.text}
      </p>
      <div class="sidebar-update-card__compact-actions">
        <button
          class="sidebar-update-card__review sidebar-update-card__review--primary"
          type="button"
          @click=${this.onReviewUpdate}
        >
          ${S(`updates.reviewUpdate`)}
        </button>
        ${r&&t?s`<button
              class="sidebar-update-card__hold"
              type="button"
              ?disabled=${this.holdingCampaignId===t.id}
              @click=${()=>this.holdUpdate(t.id)}
            >
              ${S(`updates.holdOneHour`)}
            </button>`:a}
      </div>
    </div>`}renderCard(){if(this.refreshRequired)return s`
        <div class="sidebar-update-card" role="status" aria-live="polite">
          ${this.renderStatus()}
          <button class="sidebar-update-card__action" type="button" @click=${this.onRefresh}>
            <span class="sidebar-update-card__icon" aria-hidden="true">${b.refresh}</span>
            <span class="sidebar-update-card__text sidebar-update-card__text--stacked">
              <span class="sidebar-update-card__title"
                >${S(`chat.sidebar.serverUpdatedTitle`)}</span
              >
              <span class="sidebar-update-card__subtitle"
                >${S(`chat.sidebar.serverUpdatedRefresh`)}</span
              >
            </span>
          </button>
        </div>
      `;let e=this.updateAvailable,t=this.updateSchedule?.campaign,n=this.updateBusy||t?.state===`applying`,r=this.statusBanner;if(!t&&!n&&!r&&!this.hasAvailableUpdate())return a;let i=this.nativeUpdateAvailable?S(`chat.sidebar.updateMacAndGateway`):S(`chat.sidebar.updateGateway`),o=e?.channel===`beta`?` (beta)`:``,c=v(this.updateSchedule),l=m(this.updateSchedule,e),u=c?l?S(`updates.sidebar.campaignTarget`,{status:c,target:l}):c:n?S(`updates.sidebar.updating`):l?`${i} · ${l}${o}`:i,f=t?.state===`countdown`||t?.state===`waiting-for-idle`,p=t?.holdUntilMs!==void 0&&t.holdUntilMs>Date.now(),h=!!(t&&t.state!==`applying`&&this.canUpdate&&this.canHoldUpdate&&!n&&!p&&this.heldUpdateCampaignId!==t.id),g=d(e,this.updateSchedule,this.updateBusy),_=s`<button
      class="sidebar-update-card__action ${n?`sidebar-update-card__action--busy`:``}"
      type="button"
      aria-disabled=${this.canUpdate?a:`true`}
      ?disabled=${n}
      @click=${this.startUpdate}
    >
      <span class="sidebar-update-card__icon" aria-hidden="true"
        >${n?b.refresh:b.download}</span
      >
      <span
        class="sidebar-update-card__text"
        role=${f?`timer`:a}
        aria-live=${f?`off`:a}
        >${u}</span
      >
    </button>`;return s`
      <div
        class="sidebar-update-card"
        role=${t?a:`status`}
        aria-live=${t?a:`polite`}
      >
        ${this.renderStatus()}
        ${g?s`<div class="sidebar-update-card__actions">
              ${this.canUpdate?_:s`<openclaw-tooltip open-on-click .content=${S(`updates.adminRequired`)}>
                    ${_}
                  </openclaw-tooltip>`}
              ${h&&t?s`
                    <button
                      class="sidebar-update-card__hold"
                      type="button"
                      ?disabled=${this.holdingCampaignId===t.id}
                      @click=${()=>this.holdUpdate(t.id)}
                    >
                      ${S(`updates.holdOneHour`)}
                    </button>
                  `:a}
            </div>`:a}
        ${r?s`<button
              class="sidebar-update-card__review"
              type="button"
              @click=${this.onReviewUpdate}
            >
              ${S(`updates.reviewUpdate`)}
            </button>`:a}
      </div>
    `}render(){return this.compact?this.renderCompact():this.renderCard()}},t([l({attribute:!1})],D.prototype,`compact`,void 0),t([l({attribute:!1})],D.prototype,`updateAvailable`,void 0),t([l({attribute:!1})],D.prototype,`updateSchedule`,void 0),t([l({attribute:!1})],D.prototype,`heldUpdateCampaignId`,void 0),t([l({attribute:!1})],D.prototype,`updateBusy`,void 0),t([l({attribute:!1})],D.prototype,`statusBanner`,void 0),t([l({attribute:!1})],D.prototype,`watchUpdateProgress`,void 0),t([l({attribute:!1})],D.prototype,`canUpdate`,void 0),t([l({attribute:!1})],D.prototype,`canHoldUpdate`,void 0),t([l({attribute:!1})],D.prototype,`onUpdate`,void 0),t([l({attribute:!1})],D.prototype,`refreshRequired`,void 0),t([l({attribute:!1})],D.prototype,`onRefresh`,void 0),t([l({attribute:!1})],D.prototype,`onHoldUpdate`,void 0),t([l({attribute:!1})],D.prototype,`onReviewUpdate`,void 0),t([l({attribute:!1})],D.prototype,`onDismiss`,void 0),t([c()],D.prototype,`holdingCampaignId`,void 0),t([c()],D.prototype,`nativeUpdateAvailable`,void 0),customElements.get(`openclaw-sidebar-update-card`)||customElements.define(`openclaw-sidebar-update-card`,D)})))()}export{E as n,O as t};
//# sourceMappingURL=sidebar-update-card-BloQydz5.js.map