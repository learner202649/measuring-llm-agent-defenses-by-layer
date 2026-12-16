import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{$r as n,Gs as r,Ws as i,_ as a,b as o,ei as s,fl as c,ul as l,vr as u,w as d,yr as f}from"./control-ui-core-D2lsfrpx.js";import{G as p,K as m,Q as ee,Y as h,it as g}from"./lit-runtime-CHxyeUhy.js";import{En as _,J as te,Tn as ne,Y as v,Z as y,_ as b,fn as x,g as S,ot as C}from"./control-ui-core-Dt2sK6xA.js";import{cn as w,rn as T}from"./control-ui-core-BgobXtG8.js";import{Hr as re,Vr as ie}from"./control-ui-boot-shared-B3N5J7_O.js";import{Jo as ae,qo as oe}from"./control-ui-boot-shared-CFTqIeXB.js";import{Et as E,Ft as D,Lt as O,Ot as k,Rt as A,Vt as j,Wt as M,zt as N}from"./control-ui-boot-chat-B8JMDgTB.js";import{a as P,n as F}from"./settings-targets-BR_04g6J.js";import{n as I,t as L}from"./settings-workspace-BrhS_ik_.js";import{n as R,r as z,t as B}from"./system-info-BvxtS24G.js";function V(e){return e>=.92?`critical`:e>=.75?`warn`:`ok`}function H(e,t){let n=Math.min(Math.max(t,0),1),r=Math.round(n*100);return h`
    <div
      class="config-host__meter"
      role="meter"
      aria-label=${w(`quickSettings.system.usage`,{label:e})}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${r}
    >
      <div
        class="config-host__meter-fill config-host__meter-fill--${V(n)}"
        style="--config-host-meter-fill: ${r}%"
      ></div>
    </div>
  `}function U(e){return h`
    <div class="config-host__stat" title=${e.title??``}>
      <div class="config-host__stat-label">${e.label}</div>
      <div class="config-host__stat-value">
        ${e.value}${e.unit?h` <span class="config-host__stat-unit">${e.unit}</span>`:m}
      </div>
      ${e.usedFraction==null?m:H(e.label,e.usedFraction)}
      ${e.detail?h`<div class="config-host__stat-detail">${e.detail}</div>`:m}
    </div>
  `}function W(e,t){if(!(e==null||t==null||e<=0))return(e-t)/e}function G(e){return`${Math.round(Math.min(Math.max(e,0),1)*100)}%`}function K(e){let t=e.loadAverage?.[0],n=e.loadAverage?w(`quickSettings.system.loadAverage`,{values:e.loadAverage.map(e=>e.toFixed(1)).join(` · `)}):void 0,r=[e.cpuModel,n].filter(Boolean).join(` · `)||void 0,a=w(e.cpuCount===1?`quickSettings.system.core`:`quickSettings.system.cores`,{count:String(e.cpuCount)}),o=t==null?{label:w(`quickSettings.system.cpu`),value:a,detail:e.cpuModel,title:r}:{label:w(`quickSettings.system.cpu`),value:t.toFixed(1),unit:w(`quickSettings.system.load`),detail:a,usedFraction:e.cpuCount>0?t/e.cpuCount:void 0,title:r},s=W(e.memoryTotalBytes,e.memoryFreeBytes),c=[o,{label:w(`quickSettings.system.memory`),value:s==null?`—`:G(s),unit:s==null?void 0:w(`quickSettings.system.used`),detail:w(`quickSettings.system.freeOf`,{free:i(e.memoryFreeBytes),total:i(e.memoryTotalBytes)}),usedFraction:s}],l=W(e.diskTotalBytes,e.diskAvailableBytes);return l!=null&&c.push({label:w(`quickSettings.system.disk`),value:G(l),unit:w(`quickSettings.system.used`),detail:w(`quickSettings.system.freeOf`,{free:i(e.diskAvailableBytes),total:i(e.diskTotalBytes)}),usedFraction:l,title:e.diskPath}),c}function se(){return[{label:w(`quickSettings.system.cpu`),value:`—`},{label:w(`quickSettings.system.memory`),value:`—`},{label:w(`quickSettings.system.disk`),value:`—`}]}function ce(e){if(e.systemInfoUnavailable)return m;let t=e.systemInfo,n=t&&t.hostname!==t.machineName?t.hostname:void 0,r=t?.lanAddress?`${t.lanAddress}${t.port==null?``:`:${t.port}`}`:void 0,i=t?K(t):se(),o={title:w(`quickSettings.system.gatewayHost`),actions:t?j({kind:`ok`,label:w(`quickSettings.system.up`,{duration:a(t.uptimeMs)})}):void 0};return h`
    <div id=${F.host}>
      ${N(o,h`
          <div class="config-host">
            <div class="config-host__identity">
              <div class="config-host__name" title=${n??``}>
                ${t?.machineName??`—`}
              </div>
              <div class="config-host__meta">
                ${t?`${t.osLabel} · ${t.arch}`:`—`}
              </div>
              <div class="config-host__meta">
                ${t?w(`quickSettings.system.runtime`,{version:t.nodeVersion,pid:String(t.pid)}):`—`}
              </div>
              ${r?h`<code class="config-host__address">${r}</code>`:m}
            </div>
            <div class="config-host__stats">${i.map(U)}</div>
          </div>
        `)}
    </div>
  `}function q(){return(q=e((()=>{p(),E(),T(),r(),d(),P()})))()}function J(e){let{label:t,...n}=e;return O({title:t,control:A({...n,ariaLabel:t})})}function le(e){let t=e.hello?.snapshot,n=e.hello?.policy?.tickIntervalMs,r=n?`${(n/1e3).toFixed(n%1e3==0?0:1)}s`:w(`common.na`),i=t?.authMode===`trusted-proxy`,a=h`
    ${O({title:w(`connection.access.wsUrl`),control:h`
        <input
          class="settings-input"
          aria-label=${w(`connection.access.wsUrl`)}
          .value=${e.settings.gatewayUrl}
          @input=${t=>{let n=t.target.value;e.onConnectionChange({gatewayUrl:n})}}
          placeholder="ws://100.x.y.z:18789"
        />
      `})}
    ${i?``:h`
          ${J({label:w(`connection.access.token`),value:e.settings.token,placeholder:`OPENCLAW_GATEWAY_TOKEN`,visible:e.showGatewayToken,showLabel:w(`connection.access.showToken`),hideLabel:w(`connection.access.hideToken`),toggleLabel:w(`connection.access.toggleTokenVisibility`),onInput:t=>e.onConnectionChange({token:t}),onToggle:e.onToggleGatewayTokenVisibility})}
          ${J({label:w(`connection.access.password`),value:e.password,placeholder:w(`connection.access.passwordPlaceholder`),visible:e.showGatewayPassword,showLabel:w(`connection.access.showPassword`),hideLabel:w(`connection.access.hidePassword`),toggleLabel:w(`connection.access.togglePasswordVisibility`),onInput:e.onPasswordChange,onToggle:e.onToggleGatewayPasswordVisibility})}
        `}
    ${O({title:w(`connection.access.sessionKey`),control:h`
        <input
          class="settings-input"
          aria-label=${w(`connection.access.sessionKey`)}
          .value=${e.settings.sessionKey}
          @input=${t=>e.onSessionKeyChange(t.target.value)}
        />
      `})}
    <div class="settings-row">
      <div class="settings-row__text">
        <span class="settings-row__desc"
          >${w(i?`connection.access.trustedProxy`:`connection.access.connectHint`)}</span
        >
      </div>
      <div class="settings-row__control">
        <button class="btn" @click=${()=>e.onConnect()}>${w(`common.connect`)}</button>
        <button class="btn" @click=${()=>e.onRefresh()}>${w(`common.refresh`)}</button>
      </div>
    </div>
  `,s=h`
    ${O({title:w(`connection.snapshot.status`),control:j({kind:e.connected?`ok`:`warn`,label:e.connected?w(`common.ok`):w(`common.offline`)})})}
    ${O({title:w(`connection.snapshot.tickInterval`),control:M(r)})}
    ${O({title:w(`connection.snapshot.lastChannelsRefresh`),control:M(e.lastChannelsRefresh?o(e.lastChannelsRefresh):w(`common.na`))})}
    ${e.lastError?O({title:j({kind:`danger`,label:w(`connection.snapshot.lastError`)}),description:e.lastError}):``}
  `;return D([N({title:w(`connection.access.title`),description:w(`connection.access.subtitle`)},a),ce(e),N({title:w(`connection.snapshot.title`),description:w(`connection.snapshot.subtitle`)},s)])}function Y(){return(Y=e((()=>{p(),E(),T(),d(),q()})))()}var X,Z,Q;function $(){return($=e((()=>{re(),p(),ee(),x(),b(),te(),E(),L(),n(),c(),ae(),f(),B(),Y(),X=1e4,Z=`https://docs.openclaw.ai/gateway/remote`,Q=class extends l{constructor(...e){super(...e),this.settings=y(),this.password=``,this.gatewayTokenVisible=!1,this.gatewayPasswordVisible=!1,this.systemInfo=null,this.systemInfoUnavailable=!1,this.sessionKeyDirty=!1,this.gatewayClient=null,this.systemInfoGatewaySource=null,this.systemInfoClient=null,this.systemInfoLoading=!1,this.systemInfoRequestId=0,this.systemInfoPolling=new oe(this,X,()=>{this.loadSystemInfo()},!1),this.subscriptions=new u(this).effect(()=>this.context?.gateway,e=>(this.resetDraft(e),this.synchronizeSystemInfoGateway(e),e.subscribe(t=>{t.client===this.gatewayClient?t.phase!==`connected`&&this.resetSensitiveUi():this.resetDraft(e),this.handleSystemInfoGatewaySnapshot(t),this.requestUpdate()}))).watch(()=>this.context?.channels,(e,t)=>e.subscribe(t))}disconnectedCallback(){this.systemInfoPolling.stop(),this.invalidateSystemInfoRequest(),this.systemInfoGatewaySource=null,this.systemInfoClient=null,this.subscriptions.clear(),this.resetSensitiveUi(),super.disconnectedCallback()}resetSensitiveUi(){this.gatewayTokenVisible=!1,this.gatewayPasswordVisible=!1}synchronizeSystemInfoGateway(e){e!==this.systemInfoGatewaySource&&(this.systemInfoPolling.stop(),this.invalidateSystemInfoRequest(),this.systemInfoGatewaySource=e,this.systemInfoClient=null,this.systemInfo=null,this.systemInfoUnavailable=!1),this.handleSystemInfoGatewaySnapshot(e.snapshot)}handleSystemInfoGatewaySnapshot(e){let t=e.client!==this.systemInfoClient,n=z(e.hello);this.systemInfoClient=e.client,t?(this.invalidateSystemInfoRequest(),this.systemInfo=null,this.systemInfoUnavailable=!1):e.phase!==`connected`&&(this.invalidateSystemInfoRequest(),this.systemInfo=null),e.phase===`connected`&&e.hello&&(this.systemInfoUnavailable=!n,n||(this.invalidateSystemInfoRequest(),this.systemInfo=null)),this.syncSystemInfoPolling()}syncSystemInfoPolling(){let e=this.context.gateway.snapshot;if(!(this.isConnected&&!this.systemInfoUnavailable&&e.phase===`connected`&&z(e.hello)&&e.client!=null)){this.systemInfoPolling.stop();return}this.systemInfoPolling.start()&&this.loadSystemInfo()}invalidateSystemInfoRequest(){this.systemInfoRequestId+=1,this.systemInfoLoading=!1}isCurrentSystemInfoRequest(e,t,n){let r=n.snapshot;return this.isConnected&&e===this.systemInfoRequestId&&this.systemInfoGatewaySource===n&&this.context.gateway===n&&r.phase===`connected`&&r.client===t}async loadSystemInfo(){let e=this.systemInfoGatewaySource;if(!e||e!==this.context.gateway)return;let t=e.snapshot,n=t.client;if(t.phase!==`connected`||!n||this.systemInfoUnavailable||this.systemInfoLoading)return;let r=++this.systemInfoRequestId;this.systemInfoLoading=!0;try{let t=await n.request(`system.info`,{});if(!this.isCurrentSystemInfoRequest(r,n,e))return;this.systemInfo=t}catch(t){if(!this.isCurrentSystemInfoRequest(r,n,e))return;(s(t)||R(t))&&(this.systemInfo=null,this.systemInfoUnavailable=!0,this.systemInfoPolling.stop())}finally{this.isCurrentSystemInfoRequest(r,n,e)&&(this.systemInfoLoading=!1)}}resetDraft(e){let t=e.snapshot.sessionKey,{gatewayUrl:n,token:r,password:i}=e.connection;this.gatewayClient=e.snapshot.client,this.settings={...y(),gatewayUrl:n,token:r,sessionKey:t,lastActiveSessionKey:t},this.password=i,this.sessionKeyDirty=!1,this.resetSensitiveUi()}connect(){let e=this.sessionKeyDirty?{sessionKey:this.settings.sessionKey,lastActiveSessionKey:this.settings.sessionKey}:v(this.settings.gatewayUrl);this.settings={...this.settings,...e},this.sessionKeyDirty=!1,this.context.gateway.connect({gatewayUrl:this.settings.gatewayUrl,token:this.settings.token,password:this.password,sessionKey:e.sessionKey})}updateConnection(e){if(e.gatewayUrl!==void 0){let t=C(this.settings.gatewayUrl,e.gatewayUrl,{token:this.settings.token,password:this.password});this.password=t.password,this.settings={...this.settings,...e,token:t.token};return}this.settings={...this.settings,...e}}render(){let e=this.context.gateway.snapshot,t=le({connected:e.phase===`connected`,hello:e.hello,settings:this.settings,password:this.password,lastError:e.lastError,lastChannelsRefresh:this.context.channels.state.channelsLastSuccess,systemInfo:this.systemInfo,systemInfoUnavailable:this.systemInfoUnavailable,showGatewayToken:this.gatewayTokenVisible,showGatewayPassword:this.gatewayPasswordVisible,onConnectionChange:e=>this.updateConnection(e),onPasswordChange:e=>this.password=e,onSessionKeyChange:e=>{this.sessionKeyDirty=!0,this.settings={...this.settings,sessionKey:e,lastActiveSessionKey:e}},onToggleGatewayTokenVisibility:()=>{this.gatewayTokenVisible=!this.gatewayTokenVisible},onToggleGatewayPasswordVisibility:()=>{this.gatewayPasswordVisible=!this.gatewayPasswordVisible},onConnect:()=>this.connect(),onRefresh:()=>void this.context.channels.refresh(!1)});return h`
      <section class="content-header">
        <div>
          <div class="page-title">${_(`connection`)}</div>
          <div class="page-subtitle">
            ${ne(`connection`)} ${k(Z)}
          </div>
        </div>
      </section>
      ${I(t)}
    `}},t([ie({context:S,subscribe:!0})],Q.prototype,`context`,void 0),t([g()],Q.prototype,`settings`,void 0),t([g()],Q.prototype,`password`,void 0),t([g()],Q.prototype,`gatewayTokenVisible`,void 0),t([g()],Q.prototype,`gatewayPasswordVisible`,void 0),t([g()],Q.prototype,`systemInfo`,void 0),t([g()],Q.prototype,`systemInfoUnavailable`,void 0),customElements.get(`openclaw-connection-page`)||customElements.define(`openclaw-connection-page`,Q)})))()}$();
//# sourceMappingURL=connection-page-CTsrarys.js.map