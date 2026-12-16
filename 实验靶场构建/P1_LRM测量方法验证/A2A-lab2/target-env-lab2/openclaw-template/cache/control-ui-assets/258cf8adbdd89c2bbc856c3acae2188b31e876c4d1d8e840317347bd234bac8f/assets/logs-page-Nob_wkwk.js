import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Ii as t,Ri as n,kn as r,or as i}from"./control-ui-foundation-M1OpanaA.js";import{$r as a,Qr as o,S as s,ei as c,fl as ee,fs as l,ul as te,us as u,w as d}from"./control-ui-core-D2lsfrpx.js";import{G as f,K as p,Q as ne,Y as m,it as h}from"./lit-runtime-CHxyeUhy.js";import{En as g,_,fn as v,g as y}from"./control-ui-core-Dt2sK6xA.js";import{Bt as re,Vt as ie,cn as b,rn as ae}from"./control-ui-core-BgobXtG8.js";import{Hr as oe,Vr as se,_ as ce,g as le,h as x,y as S}from"./control-ui-boot-shared-B3N5J7_O.js";import{Cr as C,Ct as w,Dr as T,Er as E,Sr as D,Tr as O,wr as k}from"./control-ui-boot-shared-CyyQkA2b.js";import{et as A,tt as j}from"./control-ui-boot-chat-B9DnRnxV.js";import{Jo as M,qo as N}from"./control-ui-boot-shared-CFTqIeXB.js";import{At as P,Et as F,Ht as I,Lt as L,Vt as R}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as z,t as ue}from"./settings-workspace-BrhS_ik_.js";import{n as B,t as V}from"./stream-auto-follow-controller-DQpG-yCd.js";import{n as H,t as U}from"./gateway-page-controller-5V_f4InG.js";function de(e){let t=[];for(let n of Object.keys(e)){if(!/^\d+$/.test(n))continue;let r=e[n];typeof r==`string`?t.push(r):r!=null&&t.push(JSON.stringify(r))}return t.join(` `)}function W(e){if(typeof e!=`string`||!e.trimStart().startsWith(`{`))return{};try{let t=JSON.parse(e);return{subsystem:typeof t.subsystem==`string`?t.subsystem:void 0,module:typeof t.module==`string`?t.module:void 0,plugin:typeof t.plugin==`string`?t.plugin:void 0}}catch{return{}}}function fe(e,t){let n=W(t?.name),r=W(e[0]);return{subsystem:n.subsystem??r.subsystem,module:n.module??r.module,plugin:n.plugin??r.plugin}}function pe(e){try{let t=JSON.parse(e);if(!r(t))return null;let i=r(t._meta)?t._meta:void 0,a=fe(t,i),o=typeof i?.logLevelName==`string`?i.logLevelName:void 0;return{time:typeof t.time==`string`?t.time:typeof i?.date==`string`?i.date:void 0,level:n(o),subsystem:a.subsystem,module:a.module,plugin:a.plugin,message:typeof t.message==`string`?t.message:de(t),raw:e}}catch{return null}}function G(){return(G=e((()=>{})))()}function me(e){if(typeof e!=`string`)return null;let n=t(e);return q.has(n)?n:null}function he(e){let t=pe(e);if(!t)return{raw:e,message:j(e)};let n=t.subsystem??t.module;return{raw:t.raw,time:t.time??null,level:me(t.level),subsystem:n?j(n):null,message:j(t.message)}}var K,q;function J(){return(J=e((()=>{A(),G(),K={trace:!0,debug:!0,info:!0,warn:!0,error:!0,fatal:!0},q=new Set([`trace`,`debug`,`info`,`warn`,`error`,`fatal`])})))()}function ge(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?e:s(t.getTime(),void 0,e)}function _e(e,n){return!n||t([e.message,e.subsystem,e.raw].filter(Boolean).join(` `)).includes(n)}function ve(e){let n=t(e.filterText),r=Y.some(t=>!e.levelFilters[t]),i=e.entries.filter(t=>t.level&&!e.levelFilters[t.level]?!1:_e(t,n)),a=n||r?`filtered`:`visible`,o=b(`gatewayLogs.exportLabels.${a}`),s=e.status.hasLoaded?i.length===0?P(b(`gatewayLogs.empty`)):i.map(e=>m`
            <div class="log-row">
              <div class="log-time mono">${ge(e.time)}</div>
              <div class="log-level ${e.level??``}">${e.level??``}</div>
              <div class="log-subsystem mono">${e.subsystem??``}</div>
              <div class="log-message mono">${e.message??e.raw}</div>
            </div>
          `):e.loading?ie():p;return m`
    <div class="settings-section__header">
      <h2 class="settings-section__heading">${b(`gatewayLogs.title`)}</h2>
      <div class="settings-section__actions">
        <button class="btn" ?disabled=${e.refreshDisabled} @click=${e.onRefresh}>
          ${e.loading?b(`common.loading`):b(`common.refresh`)}
        </button>
        <button
          class="btn"
          ?disabled=${i.length===0}
          @click=${()=>e.onExport(i.map(e=>e.raw),a)}
        >
          ${b(`gatewayLogs.exportButton`,{label:o})}
        </button>
      </div>
    </div>
    <p class="settings-section__desc">${b(`gatewayLogs.subtitle`)}</p>
    ${T({status:e.status,onRetry:e.onRefresh,retryDisabled:e.refreshDisabled,className:`logs-refresh-status`})}
    <div class="settings-group logs-card">
      ${L({title:b(`gatewayLogs.filter`),description:e.file?b(`gatewayLogs.file`,{file:e.file}):void 0,control:m`
          <input
            class="settings-input"
            aria-label=${b(`gatewayLogs.filter`)}
            .value=${e.filterText}
            @input=${t=>e.onFilterTextChange(t.target.value)}
            placeholder=${b(`gatewayLogs.searchPlaceholder`)}
          />
        `})}
      <div class="settings-row">
        <div class="chip-row">
          ${Y.map(t=>m`
              <label class="chip log-chip ${t}">
                <input
                  type="checkbox"
                  .checked=${e.levelFilters[t]}
                  @change=${n=>e.onLevelToggle(t,n.target.checked)}
                />
                <span>${t}</span>
              </label>
            `)}
        </div>
        <div class="settings-row__control">
          ${I({checked:e.autoFollow,ariaLabel:b(`gatewayLogs.autoFollow`),onChange:t=>e.onToggleAutoFollow(t)})}
          <span class="settings-row__value">${b(`gatewayLogs.autoFollow`)}</span>
        </div>
      </div>
      ${e.truncated?m`
            <div class="settings-row">
              ${R({kind:`warn`,label:b(`gatewayLogs.truncated`)})}
            </div>
          `:p}
      <div class="log-stream" @scroll=${e.onScroll}>${s}</div>
    </div>
  `}var Y;function X(){return(X=e((()=>{f(),re(),E(),F(),ae(),d(),Y=[`trace`,`debug`,`info`,`warn`,`error`,`fatal`]})))()}var Z,Q;function $(){return($=e((()=>{oe(),x(),f(),ne(),v(),_(),E(),ue(),l(),a(),H(),ee(),M(),B(),J(),X(),Z=2e3,Q=class extends te{constructor(...e){super(...e),this.logsStatus=k(),this.logsFile=null,this.logsEntries=[],this.logsFilterText=``,this.logsLevelFilters={...K},this.logsAutoFollow=!0,this.logsTruncated=!1,this.logsCursor=null,this.logsLimit=500,this.logsMaxBytes=25e4,this.polling=new N(this,Z,()=>{this.loadLogs({quiet:!0})},!1),this.contentScrollFrame=null,this.logsTaskQuiet=!1,this.logsTask=new le(this,{autoRun:!1,args:()=>this.logsTaskArgs(),task:async([e,t,n,r,i,a],{signal:o})=>{if(!e||!t)return ce;try{let e=e=>t.request(`logs.tail`,{cursor:e,limit:this.logsLimit,maxBytes:this.logsMaxBytes},{signal:o}),s=await e(i?void 0:n??void 0),c=!i&&r!==null&&s.file!==void 0&&s.file!==r;return c&&(s=await e()),{ok:!0,payload:s,cursor:n,reset:i||c,quiet:a}}catch(e){return{ok:!1,error:e,quiet:a}}},onComplete:e=>{if(!e.ok){c(e.error)?(this.logsEntries=[],this.logsStatus=O(k(),o(`logs`))):this.logsStatus=O(this.logsStatus,u(e.error));return}let t=(Array.isArray(e.payload.lines)?e.payload.lines.filter(e=>typeof e==`string`):[]).map(he),n=e.reset||e.payload.reset||e.cursor==null;this.logsEntries=n?t:[...this.logsEntries,...t].slice(-2e3),this.logsCursor=typeof e.payload.cursor==`number`?e.payload.cursor:this.logsCursor,this.logsFile=typeof e.payload.file==`string`?e.payload.file:this.logsFile,this.logsTruncated=!!e.payload.truncated,this.logsStatus=C()}}),this.gateway=new U(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>{this.logsStatus=k(),this.logsFile=null,this.logsEntries=[],this.logsTruncated=!1,this.logsCursor=null,this.streamFollow.atBottom=!0},invalidateRequests:()=>{this.logsTaskQuiet=!1,this.logsTask.run([null,null,null,null,!1,!1])},onSnapshot:e=>{if(this.syncPolling(),e.becameConnected&&this.logsFile!==null){this.loadLogs({reset:!0,quiet:!0});return}this.ensureInitialLogs()}}),this.streamFollow=new V(this,{selector:`.log-stream`,isEnabled:()=>this.logsAutoFollow,captureCurrent:()=>{let e=this.gateway.gateway,t=this.gateway.epoch;return()=>this.isConnected&&this.gateway.connected&&e!==null&&this.gateway.gateway===e&&this.context.gateway===e&&this.gateway.epoch===t}})}logsTaskArgs(e){return[this.gateway.connected?this.gateway.gateway:null,this.gateway.connected?this.gateway.client:null,e?.reset?null:this.logsCursor,this.logsFile,e?.reset===!0,e?.quiet===!0]}firstUpdated(){this.resetContentScroll(),this.contentScrollFrame=requestAnimationFrame(()=>{this.contentScrollFrame=null,this.resetContentScroll()})}updated(e){let t=this.logsAutoFollow&&e.has(`logsAutoFollow`);(t||this.logsAutoFollow&&this.streamFollow.atBottom&&e.has(`logsEntries`))&&this.streamFollow.schedule(t)}disconnectedCallback(){this.logsTaskQuiet=!1,this.logsTask.run([null,null,null,null,!1,!1]),this.contentScrollFrame!==null&&(cancelAnimationFrame(this.contentScrollFrame),this.contentScrollFrame=null),super.disconnectedCallback()}resetContentScroll(){let e=this.closest(`.content`);e&&(e.scrollTop=0,e.scrollLeft=0)}syncPolling(){if(!this.gateway.connected||!this.gateway.client){this.polling.stop();return}this.polling.start()}ensureInitialLogs(){!this.gateway.connected||!this.gateway.client||this.logsEntries.length>0||this.loadLogs({reset:!0}).then(e=>{e&&this.streamFollow.schedule(!0)})}async loadLogs(e){let t=e?.quiet===!0,n=this.gateway.gateway;return!n||!this.gateway.client||!this.gateway.connected||this.context.gateway!==n||this.logsTask.status===S.PENDING&&e?.reset!==!0?!1:(this.logsTaskQuiet=t,this.logsStatus=D(this.logsStatus,{clearError:!t}),await this.logsTask.run(this.logsTaskArgs(e)),this.logsTask.status===S.COMPLETE)}render(){let e=ve({loading:this.logsTask.status===S.PENDING&&!this.logsTaskQuiet,refreshDisabled:!this.gateway.connected||this.logsTask.status===S.PENDING,status:this.logsStatus,file:this.logsFile,entries:this.logsEntries,filterText:this.logsFilterText,levelFilters:this.logsLevelFilters,autoFollow:this.logsAutoFollow,truncated:this.logsTruncated,onFilterTextChange:e=>this.logsFilterText=e,onLevelToggle:(e,t)=>{this.logsLevelFilters={...this.logsLevelFilters,[e]:t}},onToggleAutoFollow:e=>this.logsAutoFollow=e,onRefresh:()=>void this.loadLogs({reset:!0}).then(e=>{e&&this.streamFollow.schedule(!0)}),onExport:(e,t)=>{let n=new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`);w(`openclaw-logs-${t}-${n}.log`,`${e.join(`
`)}\n`)},onScroll:e=>this.streamFollow.handleScroll(e)});return m`
      <section class="content-header">
        <div>
          <div class="page-title">${g(`logs`)}</div>
        </div>
      </section>
      ${z(e,{fillHeight:!0})}
    `}},i([se({context:y,subscribe:!0})],Q.prototype,`context`,void 0),i([h()],Q.prototype,`logsStatus`,void 0),i([h()],Q.prototype,`logsFile`,void 0),i([h()],Q.prototype,`logsEntries`,void 0),i([h()],Q.prototype,`logsFilterText`,void 0),i([h()],Q.prototype,`logsLevelFilters`,void 0),i([h()],Q.prototype,`logsAutoFollow`,void 0),i([h()],Q.prototype,`logsTruncated`,void 0),customElements.get(`openclaw-logs-page`)||customElements.define(`openclaw-logs-page`,Q)})))()}$();
//# sourceMappingURL=logs-page-Nob_wkwk.js.map