const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./home-session.runtime-BlE9ADvf.js","./rolldown-runtime-DkW27tQK.js","./control-ui-foundation-M1OpanaA.js","./control-ui-core-D2lsfrpx.js","./lit-runtime-CHxyeUhy.js","./control-ui-core-Dt2sK6xA.js","./control-ui-core-BgobXtG8.js","./gateway-runtime-B3Pn-lFn.js","./control-ui-core-CscVRZ8l.css","./control-ui-boot-shared-B3N5J7_O.js","./control-ui-boot-shared-B9XsD0a0.js","./control-ui-boot-shared-CheplijQ.js","./control-ui-boot-shared-gfE6fZcA.js","./markdown-runtime-BKRyYwFu.js","./control-ui-boot-shared-CFTqIeXB.js","./control-ui-boot-shared-CyyQkA2b.js","./control-ui-boot-shared-C4SFp4hW.css","./control-ui-boot-chat-Wt72k-LZ.js","./control-ui-boot-chat-B9DnRnxV.js","./config-runtime-Dk-2vEes.js","./control-ui-boot-chat-B8JMDgTB.js","./control-ui-boot-chat-BYeye0bt.js","./control-ui-boot-chat-HFkA8dG8.js","./control-ui-boot-chat-C8bmjt2D.js","./control-ui-boot-chat-CU6WdGrJ.css","./control-ui-boot-chat-B2XdNjTa.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Br as t,Ni as n,or as r,wn as i,zr as a}from"./control-ui-foundation-M1OpanaA.js";import{Ac as o,Gs as s,Ks as c,Ta as ee,fl as l,jc as u,ka as d,kc as te,pc as f,pl as p,ul as m,vc as ne}from"./control-ui-core-D2lsfrpx.js";import{G as re,K as h,Q as g,Y as _,it as v,ot as y}from"./lit-runtime-CHxyeUhy.js";import{It as b,Lt as x,Pt as S,_ as C,g as w,ir as T,nr as E}from"./control-ui-core-Dt2sK6xA.js";import{$t as D,Ft as O,H as k,Ht as A,Lt as j,Qt as M,cn as N,d as P,m as F,q as I,rn as L,z as R}from"./control-ui-core-BgobXtG8.js";import{Hr as z,Vr as B}from"./control-ui-boot-shared-B3N5J7_O.js";import{i as V,r as H,t as U}from"./custodian-surface-RTwkzy1D.js";import{Ir as W,Lr as G}from"./control-ui-boot-chat-B8JMDgTB.js";import{C as K,w as q,x as J}from"./control-ui-boot-chat-Wt72k-LZ.js";import{r as Y,t as X}from"./dock-layout-controller-B08tYXnY.js";var Z,Q;function $(){return($=e((()=>{z(),re(),g(),A(),G(),C(),b(),T(),L(),s(),ee(),ne(),l(),K(),V(),Y(),F(),D(),O(),I(),U(),t(),Z={tagName:`openclaw-home-session`,get label(){return N(`assistantPanel.home`)},loadModule:()=>a(()=>import(`./home-session.runtime-BlE9ADvf.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]),import.meta.url)},Q=class extends m{constructor(...e){super(...e),this.custodianAvailable=!1,this.homeAvailable=!1,this.custodianSuppressed=!1,this.pageSessionKey=``,this.pageAgentId=``,this.pageRouteId=`chat`,this.destination=`custodian`,this.homeLoader=new S(this),this.minimizeRequestId=0,this.store=H,this.dockLayout=new X(this,{layout:P,reservationPrefix:`assistant`,isAvailable:()=>this.available}),this.onToggleRequest=e=>this.handleToggleRequest(e),this.handledMinimizeRequestId=0,this.targetScope=``,this.homeDefaults={},this.contextCleanup=null,this.subscribedStore=null,this.storeCleanup=null}connectedCallback(){super.connectedCallback(),this.subscribeToStore(),window.addEventListener(R,this.onToggleRequest),window.addEventListener(k,this.onToggleRequest),this.dockLayout.setSuppressed(this.suppressed),this.refreshCustodianTranscript(this.dockLayout.open)}disconnectedCallback(){window.removeEventListener(R,this.onToggleRequest),window.removeEventListener(k,this.onToggleRequest),this.claimInput(`page`),this.contextCleanup?.(),this.contextCleanup=null,this.storeCleanup?.(),this.storeCleanup=null,this.subscribedStore=null,super.disconnectedCallback()}willUpdate(e){let t=this.dockLayout.open;if(e.has(`context`)&&this.context){this.contextCleanup?.();let e=[q(this.context,()=>this.requestUpdate()),this.context.agentSelection.subscribe(()=>this.requestUpdate()),this.context.sessions.subscribe(()=>this.requestUpdate()),this.context.agents.subscribe(()=>this.requestUpdate()),this.context.gateway.subscribe(()=>this.requestUpdate())];this.contextCleanup=()=>{for(let t of e)t()}}let n=this.context?.gateway.connection.gatewayUrl??``;if(n!==this.targetScope){this.targetScope=n,this.homeDefaults={};let e=null;try{e=i(JSON.parse(p()?.getItem(this.targetStorageKey)??`null`))}catch{}this.destination=e?.destination===`home`?`home`:`custodian`}this.context?.gateway.snapshot.phase===`connected`&&(this.homeDefaults={agentsList:this.context.agents.state.agentsList??this.homeDefaults.agentsList,hello:this.context.gateway.snapshot.hello}),e.has(`store`)&&this.subscribeToStore(),this.dockLayout.setSuppressed(this.suppressed),this.minimizeRequestId>0&&this.minimizeRequestId!==this.handledMinimizeRequestId&&this.custodianAvailable&&(this.handledMinimizeRequestId=this.minimizeRequestId,this.store.hasRealUserTurn()&&this.openDestination(`custodian`)),this.available?this.dockLayout.restoreOpenState():this.dockLayout.hideWithoutPersisting(),this.refreshCustodianTranscript(!t&&this.dockLayout.open),t&&!this.dockLayout.open&&this.claimInput(`page`),this.homeLoader.requestWhileActive(Z,this.dockLayout.open&&this.destination===`home`),this.dockLayout.syncReservation()}get targetStorageKey(){return`openclaw.assistant.panel.target.v1:${this.targetScope}`}persistTarget(){try{p()?.setItem(this.targetStorageKey,JSON.stringify({destination:this.destination}))}catch{}}get homeTarget(){let e=this.homeDefaults,t=c(e.agentsList?.agents??[]),r=u(e),i=this.context?.agentSelection.state.selectedId,a=i?n(i):``,s=t.find(e=>e.id===a)?.id??t.find(e=>e.id===r)?.id??t[0]?.id??r;return{...o(e,f({agentId:s,mainKey:te(e)}),s),agentId:s}}refreshCustodianTranscript(e){e&&this.destination===`custodian`&&this.store.refreshTranscriptIfIdle()}availableFor(e){return e===`home`?this.homeAvailable:this.custodianAvailable}get available(){return this.availableFor(this.destination)}get suppressed(){if(this.destination===`custodian`)return this.custodianSuppressed;if(!this.context||this.pageRouteId!==`chat`)return!1;let e=o(this.homeDefaults,this.pageSessionKey,this.pageAgentId),t=this.homeTarget;return e.sessionKey===t.sessionKey&&n(e.agentId)===t.agentId}claimInput(e){this.context&&W(this.context).claim(e)}openDestination(e){this.destination=e,this.dockLayout.setSuppressed(this.suppressed),this.available&&(this.setOpen(!0),this.suppressed&&(this.dockLayout.hideWithoutPersisting(),this.claimInput(`page`),e===`home`&&this.openHomePage()))}subscribeToStore(){!this.isConnected||this.subscribedStore===this.store||(this.storeCleanup?.(),this.subscribedStore=this.store,this.storeCleanup=this.store.subscribe(()=>this.requestUpdate()))}openHomePage(){if(this.context){let{sessionKey:e,agentId:t}=this.homeTarget,n=d({context:this.context,face:`chat`,sessionKey:e,agentId:t,focusComposer:!0});this.context.navigate(`chat`,n.options)}}setDock(e){this.dockLayout.setDock(e)}setOpen(e){this.persistTarget(),this.dockLayout.setOpen(e),this.claimInput(e?`dock`:`page`),this.refreshCustodianTranscript(e)}toggle(){if(this.available){if(this.suppressed){this.destination===`home`&&this.openHomePage();return}this.setOpen(!this.dockLayout.open)}}handleToggleRequest(e){let t=e.type===`openclaw:home-toggle`?`home`:`custodian`;if(!this.availableFor(t))return;let n=i(e instanceof CustomEvent?e.detail:null),r=n?.dock;(r===`right`||r===`bottom`)&&this.dockLayout.setDock(r,!1),n?.open===!1?this.destination===t&&this.setOpen(!1):this.destination!==t||n?.open===!0?this.openDestination(t):this.toggle()}get assistantPanelOpen(){return this.dockLayout.open}render(){if(!this.available||!this.dockLayout.open)return h;let e=this.dockLayout.dock,t=this.homeTarget,n=this.homeLoader.visibleState,r=this.context?J(this.context,this.pageRouteId,this.pageSessionKey,this.pageAgentId):void 0,i=e===`bottom`?`height:${this.dockLayout.height}px`:`width:${this.dockLayout.width}px`;return _`
      <section
        class="assistant-panel assistant-panel--${e}"
        style=${i}
        aria-label=${N(`assistantPanel.title`)}
        @pointerdown=${()=>this.claimInput(`dock`)}
        @focusin=${()=>this.claimInput(`dock`)}
      >
        ${this.dockLayout.renderResizer(`assistant-panel`,N(`assistantPanel.resize`))}
        <header class="rail-header assistant-panel-header" @mousedown=${E}>
          <div class="assistant-panel-title">
            <openclaw-mascot
              .mood=${this.destination===`custodian`&&this.store.sending?`thinking`:`idle`}
              .size=${16}
            ></openclaw-mascot>
            ${[`home`,`custodian`].map(e=>(e===`home`?this.homeAvailable:this.custodianAvailable)?_`<button
                    type="button"
                    class="assistant-panel-tab"
                    aria-pressed=${this.destination===e}
                    @click=${()=>this.openDestination(e)}
                  >
                    ${N(e===`home`?`assistantPanel.home`:`nav.askOpenClaw`)}
                  </button>`:h)}
          </div>
          <div class="rail-header__actions assistant-panel-actions">
            ${this.destination===`home`?_`<button
                  class="rail-header__action assistant-panel-icon"
                  type="button"
                  aria-label=${N(`assistantPanel.openHome`)}
                  @click=${()=>this.openHomePage()}
                >
                  ${M.maximize}
                </button>`:h}
            <button
              class="rail-header__action assistant-panel-icon"
              type="button"
              aria-label=${N(e===`bottom`?`assistantPanel.dockRight`:`assistantPanel.dockBottom`)}
              @click=${()=>this.setDock(e===`bottom`?`right`:`bottom`)}
            >
              ${e===`bottom`?M.panelRightOpen:M.panelBottomOpen}
            </button>
            <button
              class="rail-header__action assistant-panel-icon"
              type="button"
              aria-label=${N(`assistantPanel.close`)}
              @click=${()=>this.setOpen(!1)}
            >
              ${M.x}
            </button>
          </div>
        </header>
        ${this.destination===`home`?_`${x(Z)?_`<openclaw-home-session
                  .sessionKey=${t.sessionKey}
                  .agentId=${t.agentId}
                  .workContext=${r}
                ></openclaw-home-session>`:n?j(n,()=>this.homeLoader.retry(),()=>this.setOpen(!1)):h}`:_`<openclaw-custodian-surface
              .store=${this.store}
              .onboarding=${this.store.activeVariant===`onboarding`}
              .newAgentIntent=${this.store.activeVariant===`new-agent`}
              compact
            ></openclaw-custodian-surface>`}
      </section>
    `}},r([B({context:w,subscribe:!0}),y({attribute:!1})],Q.prototype,`context`,void 0),r([y({type:Boolean})],Q.prototype,`custodianAvailable`,void 0),r([y({type:Boolean})],Q.prototype,`homeAvailable`,void 0),r([y({type:Boolean})],Q.prototype,`custodianSuppressed`,void 0),r([y()],Q.prototype,`pageSessionKey`,void 0),r([y()],Q.prototype,`pageAgentId`,void 0),r([y()],Q.prototype,`pageRouteId`,void 0),r([v()],Q.prototype,`destination`,void 0),r([y({type:Number})],Q.prototype,`minimizeRequestId`,void 0),r([y({attribute:!1})],Q.prototype,`store`,void 0),customElements.get(`openclaw-assistant-panel`)||customElements.define(`openclaw-assistant-panel`,Q)})))()}$();export{Q as OpenClawAssistantPanel};
//# sourceMappingURL=assistant-panel-CUkf7hol.js.map