import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{fl as n,ll as r}from"./control-ui-core-D2lsfrpx.js";import{G as i,K as a,Q as o,Y as s,it as c,ot as l}from"./lit-runtime-CHxyeUhy.js";import{Ti as u,wi as d}from"./control-ui-boot-shared-CyyQkA2b.js";var f;function p(){return(p=e((()=>{i(),o(),u(),n(),f=class extends r{constructor(...e){super(...e),this.routeUrl=null,this.authTokens=[],this.authReady=!1,this.fallback=a,this.undecodableRouteUrl=null,this.loader=new d(this,{cacheNotFound:!0})}render(){return this.loader.withActiveRoutes(()=>this.renderContent())}renderContent(){let e=this.routeUrl,t=e&&this.authReady&&this.undecodableRouteUrl!==e?this.loader.resolve(e,this.authTokens):null;return t?s`<img
      class="channel-avatar"
      src=${t}
      alt=""
      aria-hidden="true"
      decoding="async"
      @error=${()=>{this.undecodableRouteUrl=e}}
    />`:this.fallback}},t([l({attribute:!1})],f.prototype,`routeUrl`,void 0),t([l({attribute:!1})],f.prototype,`authTokens`,void 0),t([l({attribute:!1})],f.prototype,`authReady`,void 0),t([l({attribute:!1})],f.prototype,`fallback`,void 0),t([c()],f.prototype,`undecodableRouteUrl`,void 0),customElements.get(`openclaw-channel-avatar`)||customElements.define(`openclaw-channel-avatar`,f)})))()}p();
//# sourceMappingURL=channel-avatar-Calkg54N.js.map