import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{fl as n,ul as r}from"./control-ui-core-D2lsfrpx.js";import{G as i,Q as a,Y as o,ot as s}from"./lit-runtime-CHxyeUhy.js";import{_ as c,g as l}from"./control-ui-core-Dt2sK6xA.js";import{cn as u,rn as d}from"./control-ui-core-BgobXtG8.js";import{Hr as f,Vr as p}from"./control-ui-boot-shared-B3N5J7_O.js";import{$ as m,Q as h,d as g,m as _}from"./control-ui-boot-chat-B8JMDgTB.js";function v(e){let t=e?.props?.sessionKey;return typeof t==`string`&&t.trim()?t.trim():void 0}var y,b;function x(){return(x=e((()=>{f(),i(),a(),c(),g(),d(),n(),h(),y=class extends r{constructor(...e){super(...e),this.sessionKey=``,this.active=!0,this.targetSessionKey=``,this.retryLoad=()=>{!this.store||!this.targetSessionKey||this.store.load(this.targetSessionKey).catch(()=>void 0)}}connectedCallback(){super.connectedCallback(),this.syncStore()}willUpdate(){this.syncStore()}disconnectedCallback(){this.releaseStore(),super.disconnectedCallback()}render(){let e=this.store?.getError(this.targetSessionKey);if(e)return o`<div
        class="board-widget__plugin-loading"
        data-test-id="session-progress-error"
        role="alert"
      >
        <span
          >${u(e===`access-denied`?`sessionProgressCard.widgetAccessDenied`:`sessionProgressCard.widgetUnavailable`)}</span
        >
        ${e===`unavailable`?o`<button class="btn btn--sm" type="button" @click=${this.retryLoad}>
              ${u(`common.retry`)}
            </button>`:null}
      </div>`;let t=this.store?.get(this.targetSessionKey);if(t===void 0)return o`<p class="board-widget__plugin-loading">
        ${u(`sessionProgressCard.widgetLoading`)}
      </p>`;if(t===null)return o`<p class="board-widget__plugin-loading">
        ${u(`sessionProgressCard.widgetEmpty`)}
      </p>`;let n=this.context?.sessions?.state.result?.sessions.find(e=>e.key===this.targetSessionKey);return _(t,`board`,void 0,n?.status,n?.startedAt,n?.endedAt)}syncStore(){let e=v(this.widget)??this.sessionKey.trim(),t=this.active&&this.context?m(this.context.gateway):void 0;(t!==this.store||e!==this.targetSessionKey)&&(this.releaseStore(),this.store=t,this.targetSessionKey=e,t&&e&&(t.watch(this,[e]),this.unsubscribe=t.subscribe(()=>this.requestUpdate()),this.unsubscribeSessions=this.context?.sessions?.subscribe(()=>this.requestUpdate())))}releaseStore(){this.store?.unwatch(this),this.unsubscribe?.(),this.unsubscribeSessions?.(),this.store=void 0,this.unsubscribe=void 0,this.unsubscribeSessions=void 0}},t([p({context:l,subscribe:!0})],y.prototype,`context`,void 0),t([s({attribute:!1})],y.prototype,`widget`,void 0),t([s({attribute:!1})],y.prototype,`sessionKey`,void 0),t([s({attribute:!1})],y.prototype,`active`,void 0),customElements.get(`openclaw-session-progress-widget`)||customElements.define(`openclaw-session-progress-widget`,y),b=({widget:e,sessionKey:t,active:n})=>o`
  <openclaw-session-progress-widget
    .widget=${e}
    .sessionKey=${t}
    .active=${n}
  ></openclaw-session-progress-widget>
`})))()}x();export{b as renderSessionProgressWidget};
//# sourceMappingURL=session-progress-GxW5BbHZ.js.map