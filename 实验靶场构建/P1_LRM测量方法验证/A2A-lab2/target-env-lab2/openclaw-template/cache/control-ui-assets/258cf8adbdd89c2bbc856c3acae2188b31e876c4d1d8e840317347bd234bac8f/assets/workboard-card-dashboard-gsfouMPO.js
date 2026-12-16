const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./board-view-C3L-q397.js","./control-ui-core-BgobXtG8.js","./rolldown-runtime-DkW27tQK.js","./control-ui-foundation-M1OpanaA.js","./control-ui-core-D2lsfrpx.js","./lit-runtime-CHxyeUhy.js","./control-ui-core-Dt2sK6xA.js","./gateway-runtime-B3Pn-lFn.js","./control-ui-core-CscVRZ8l.css","./control-ui-boot-chat-B8JMDgTB.js","./control-ui-boot-shared-B3N5J7_O.js","./control-ui-boot-shared-B9XsD0a0.js","./control-ui-boot-shared-CheplijQ.js","./control-ui-boot-shared-gfE6fZcA.js","./markdown-runtime-BKRyYwFu.js","./control-ui-boot-shared-CyyQkA2b.js","./control-ui-boot-shared-CFTqIeXB.js","./control-ui-boot-shared-C4SFp4hW.css","./control-ui-boot-chat-B9DnRnxV.js","./config-runtime-Dk-2vEes.js","./board-view-s2wAqjhD.js","./control-ui-boot-chat-HFkA8dG8.js","./board-view-CHvS_LLC.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Br as t,or as n,zr as r}from"./control-ui-foundation-M1OpanaA.js";import{fl as i,ul as a}from"./control-ui-core-D2lsfrpx.js";import{G as o,K as s,Q as c,Y as l,it as u,ot as d}from"./lit-runtime-CHxyeUhy.js";import{Ft as f,It as p}from"./control-ui-core-Dt2sK6xA.js";import{$t as m,Qt as h,cn as g,rn as _}from"./control-ui-core-BgobXtG8.js";import{An as v,Mn as y,Nn as b,On as x,kn as S}from"./control-ui-boot-chat-B8JMDgTB.js";function C(){return f(`openclaw-board-view`,()=>r(()=>import(`./board-view-C3L-q397.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url))}var w;function T(){return(T=e((()=>{o(),c(),p(),m(),_(),b(),i(),t(),w=class extends a{constructor(...e){super(...e),this.session=null,this.client=null,this.connected=!1,this.canMutate=!1,this.canGrant=!1,this.provider=null,this.expanded=!1,this.activeTabId=``,this.lease=null,this.unsubscribeSnapshot=null,this.expansionInitialized=!1}connectedCallback(){super.connectedCallback(),this.requestUpdate()}updated(){C().catch(()=>void 0),this.synchronizeProvider()}disconnectedCallback(){this.releaseProvider(),super.disconnectedCallback()}synchronizeProvider(){let e=this.session,t=this.client;if(!this.isConnected||!e?.sessionKey.trim()||!t){this.releaseProvider();return}let n=v(e);if(this.lease?.client===t&&this.lease.cacheKey===n){this.lease.update(t,this.connected,{canPinWidgets:!1,canPinMcpApps:!1,canMutate:this.canMutate,canGrant:this.canGrant});return}this.releaseProvider(),this.expansionInitialized=!1,this.activeTabId=``;let r=x(e,t,this.connected,!1,!1,this.canMutate,this.canGrant);this.lease={...r,client:t,cacheKey:n},this.provider=r.provider,this.unsubscribeSnapshot=r.provider.snapshot$.subscribe(()=>{this.reconcileSnapshot(r.provider),this.requestUpdate()}),this.reconcileSnapshot(r.provider),this.requestUpdate()}releaseProvider(){this.unsubscribeSnapshot?.(),this.unsubscribeSnapshot=null,this.lease?.release(),this.lease=null,this.provider=null}reconcileSnapshot(e){let t=e.snapshot$.value,n=t.tabs[0]?.tabId??``;t.tabs.some(e=>e.tabId===this.activeTabId)||(this.activeTabId=n),!this.expansionInitialized&&y(e)&&(this.expansionInitialized=!0,this.expanded=S(t))}render(){let e=this.provider,t=e?.snapshot$.value,n=!!(t&&S(t)),r=e?{appViewGeneration:e.appViewGeneration,applyOps:t=>e.applyOps(t),grant:(t,n)=>e.grant(t,n),selectTab:e=>{this.activeTabId=e},frameLoadFailed:t=>e.refreshWidgetFrame(t),widgetAppView:(t,n)=>e.widgetAppView(t,n),refreshWidgetAppView:(t,n)=>e.refreshWidgetAppView(t,n)}:null;return l`
      <section class="workboard-detail__section workboard-card-dashboard">
        <button
          type="button"
          class="workboard-card-dashboard__toggle"
          aria-expanded=${this.expanded?`true`:`false`}
          @click=${()=>{this.expansionInitialized=!0,this.expanded=!this.expanded}}
        >
          <span class="workboard-card-dashboard__title">
            ${h.kanban}<span>${g(`workboard.dashboardTitle`)}</span>
          </span>
          <span class="workboard-card-dashboard__chevron" aria-hidden="true"
            >${h.arrowDown}</span
          >
        </button>
        <div class="workboard-card-dashboard__body" ?hidden=${!this.expanded}>
          ${n&&e&&t&&r?l`
                <openclaw-board-view
                  .active=${this.expanded}
                  .snapshot=${t}
                  .activeTabId=${this.activeTabId}
                  .widgetFrameUrl=${(t,n)=>e.widgetFrameUrl(t,n)}
                  .callbacks=${r}
                  .sessions=${[]}
                  .canMutate=${this.canMutate}
                  .canGrant=${this.canGrant}
                ></openclaw-board-view>
              `:l`<p class="workboard-card-dashboard__empty">${g(`workboard.dashboardEmpty`)}</p>`}
        </div>
        ${!this.expanded&&this.expansionInitialized&&!n?l`<p class="workboard-card-dashboard__collapsed-empty">
              ${g(`workboard.dashboardEmpty`)}
            </p>`:s}
      </section>
    `}},n([d({attribute:!1})],w.prototype,`session`,void 0),n([d({attribute:!1})],w.prototype,`client`,void 0),n([d({attribute:!1})],w.prototype,`connected`,void 0),n([d({attribute:!1})],w.prototype,`canMutate`,void 0),n([d({attribute:!1})],w.prototype,`canGrant`,void 0),n([u()],w.prototype,`provider`,void 0),n([u()],w.prototype,`expanded`,void 0),n([u()],w.prototype,`activeTabId`,void 0),customElements.get(`openclaw-workboard-card-dashboard`)||customElements.define(`openclaw-workboard-card-dashboard`,w)})))()}T();
//# sourceMappingURL=workboard-card-dashboard-gsfouMPO.js.map