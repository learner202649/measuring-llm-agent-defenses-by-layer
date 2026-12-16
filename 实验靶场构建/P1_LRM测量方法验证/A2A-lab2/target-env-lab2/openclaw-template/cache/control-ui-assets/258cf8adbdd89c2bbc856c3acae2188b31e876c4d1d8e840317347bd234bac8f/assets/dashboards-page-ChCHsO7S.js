import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t,wi as n,yi as r}from"./control-ui-foundation-M1OpanaA.js";import{Co as i,Ta as a,_a as o,b as s,fl as c,ga as l,ka as u,ul as d,va as f,vr as p,w as m,yo as h,yr as g}from"./control-ui-core-D2lsfrpx.js";import{G as _,K as v,Q as y,Y as b,h as x,m as S,ot as C}from"./lit-runtime-CHxyeUhy.js";import{En as w,_ as T,fn as E,g as D}from"./control-ui-core-Dt2sK6xA.js";import{$t as O,Qt as k,cn as A,rn as j}from"./control-ui-core-BgobXtG8.js";import{Hr as M,Vr as N}from"./control-ui-boot-shared-B3N5J7_O.js";import{Dr as P,Er as F}from"./control-ui-boot-shared-CyyQkA2b.js";import{n as I,t as L}from"./settings-workspace-BrhS_ik_.js";function R(e){let t=e.result?.sessions??[];return e.error&&!e.result?v:t.length===0?b`<section class="card stack" data-dashboards-empty role="status">
      <div class="list-title">${A(`dashboardsPage.emptyTitle`)}</div>
      <div class="card-sub">${A(`dashboardsPage.emptyDescription`)}</div>
    </section>`:b`<section class="card stack">
    <div class="list" aria-label=${w(`dashboards`)}>
      ${x(t,e=>e.key,t=>{let r=u({face:`dashboard`,sessionKey:t.key,fallbackAgentId:e.fallbackAgentId,basePath:e.basePath,row:t,mainKey:e.mainKey}),a=n({kind:`dashboard`,path:r.href},e.basePath)??r.href;return b`<div class="list-item" data-dashboard-session=${t.key}>
            <a class="list-main list-item-clickable" href=${r.href}>
              <span class="list-title">${i(t.key,t)}</span>
              <span class="list-sub">${t.key}</span>
            </a>
            <span class="list-meta">
              ${t.updatedAt?s(t.updatedAt):v}
              <a
                class="btn btn--ghost"
                data-dashboard-fullscreen=${t.key}
                href=${a}
                aria-label=${A(`dashboardsPage.openFocusMode`)}
              >
                ${k.maximize} ${A(`dashboardsPage.openFocusMode`)}
              </a>
            </span>
          </div>`})}
    </div>
  </section>`}function z(e,t){let n=e?b`
        ${P({status:{error:e.error,hasLoaded:e.result!==null,stale:e.result!==null&&e.error!==null},errorMessage:e.error?A(`dashboardsPage.loadError`,{error:e.error}):void 0,onRetry:t})}
        ${R(e)}
      `:b`<section class="card" aria-busy="true">${A(`common.loading`)}</section>`;return b`
    <section class="content-header">
      <div>
        <div class="page-title">${w(`dashboards`)}</div>
        <div class="page-sub">${A(`subtitles.dashboards`)}</div>
      </div>
    </section>
    ${I(n)}
  `}function B(){return(B=e((()=>{r(),_(),S(),E(),O(),F(),L(),j(),m(),h(),a()})))()}var V;function H(){return(H=e((()=>{M(),y(),T(),c(),g(),f(),B(),V=class extends d{constructor(...e){super(...e),this.subscriptions=new p(this).effect(()=>this.context?.agentSelection,e=>(this.bindList(),e.subscribe(()=>this.bindList())))}disconnectedCallback(){this.unsubscribeList?.(),this.unsubscribeList=void 0,this.observedSessions=void 0,this.observedScopeId=void 0,this.subscriptions.clear(),super.disconnectedCallback()}willUpdate(e){e.has(`routeData`)&&(this.data=this.routeData),this.bindList()}bindList(){let e=this.context;if(!e)return;let t=e.sessions,n=e.agentSelection.state.scopeId?.trim()||null;if(t===this.observedSessions&&n===this.observedScopeId)return;this.unsubscribeList?.(),this.observedSessions=t,this.observedScopeId=n;let r=l(e),i=r=>{this.context!==e||this.observedSessions!==t||this.observedScopeId!==n||!r.result&&!r.error||(this.data=o(e,r),this.requestUpdate())};this.unsubscribeList=t.subscribeList(r,i);let a=t.listSnapshot(r);i(a),!a.result&&!a.loading&&e.gateway.snapshot.phase===`connected`&&t.refreshList({...r,force:!0})}render(){return z(this.data,()=>{let e=this.context;e?.gateway.snapshot.phase===`connected`&&e.sessions.refreshList({...l(e),force:!0})})}},t([N({context:D,subscribe:!0})],V.prototype,`context`,void 0),t([C({attribute:!1})],V.prototype,`routeData`,void 0),customElements.get(`openclaw-dashboards-page`)||customElements.define(`openclaw-dashboards-page`,V)})))()}H();
//# sourceMappingURL=dashboards-page-ChCHsO7S.js.map