import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{S as n,fl as r,fs as i,ul as a,us as o,vr as s,w as ee,yr as c}from"./control-ui-core-D2lsfrpx.js";import{G as l,K as u,Q as d,Y as f,i as p,it as m,n as h}from"./lit-runtime-CHxyeUhy.js";import{En as g,_ as te,fn as _,g as v}from"./control-ui-core-Dt2sK6xA.js";import{cn as y,rn as ne}from"./control-ui-core-BgobXtG8.js";import{Hr as re,Vr as ie,_ as b,g as x,h as S,y as C}from"./control-ui-boot-shared-B3N5J7_O.js";import{Fn as w,In as T}from"./control-ui-boot-shared-CyyQkA2b.js";import{Jo as E,i as D,n as O,qo as k,r as A}from"./control-ui-boot-shared-CFTqIeXB.js";import{At as j,Et as M,Ft as N,Lt as P,Vt as F,zt as I}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as L,t as R}from"./settings-workspace-BrhS_ik_.js";import{n as z,t as B}from"./gateway-page-controller-5V_f4InG.js";import{i as V,s as H}from"./presenter-CJE-Am7-.js";import{a as U,n as W,t as G}from"./lane-table-ChzU28l6.js";function K(e,t){return P({title:e,stacked:!0,control:f`<pre class="code-block">
${p(w(JSON.stringify(t??{},null,2)))}</pre>`})}function q(e){let t=(e.status&&typeof e.status==`object`?e.status.securityAudit:null)?.summary??null;if(!t)return u;let n=t.critical??0,r=t.warn??0,i=t.info??0,a=n>0?`danger`:r>0?`warn`:`ok`,o=n>0?y(`debug.security.critical`,{count:String(n)}):r>0?y(`debug.security.warnings`,{count:String(r)}):y(`debug.security.noCriticalIssues`),s=i>0?` · ${y(`debug.security.info`,{count:String(i)})}`:``;return P({title:y(`debug.security.audit`),description:f`
      ${y(`debug.security.runPrefix`)}
      <span class="mono">openclaw security audit --deep</span>
      ${y(`debug.security.runSuffix`)}
    `,control:F({kind:a,label:`${o}${s}`})})}function J(e){return e?f`
    <div class="settings-row" role="alert">
      <div class="settings-row__text">
        <span class="settings-row__title">
          ${F({kind:`danger`,label:y(`common.failed`)})}
        </span>
        <span class="settings-row__desc">${e}</span>
      </div>
    </div>
  `:u}function Y(e){return P({title:e.event,description:n(e.ts,void 0,``),stacked:!0,control:f`<pre class="code-block">
${p(w(V(e.payload)))}</pre>`})}function ae(e){let t=I({title:y(`debug.snapshotsTitle`),description:y(`debug.snapshotsSubtitle`),actions:f`
        <button class="btn" ?disabled=${e.loading} @click=${e.onRefresh}>
          ${e.loading?y(`common.refreshing`):y(`common.refresh`)}
        </button>
      `},f`
      ${J(e.diagnosticsError)} ${q(e)}
      ${K(y(`debug.status`),e.status)}
      ${K(y(`debug.health`),e.health)}
      ${K(y(`debug.lastHeartbeat`),e.heartbeat)}
    `),n=I({title:y(`debug.lanes.title`),description:y(`debug.lanes.subtitle`),actions:f`
        <button class="btn" @click=${e.onOpenOverlay}>
          ${y(`debug.overlay.openWithShortcut`,{shortcut:O})}
        </button>
      `},f`
      <div class="data-table-container command-lanes-table-wrap">
        <table class="data-table command-lanes-table">
          <thead>
            <tr>
              <th>${y(`debug.lanes.lane`)}</th>
              <th>${y(`debug.lanes.active`)}</th>
              <th>${y(`debug.lanes.queued`)}</th>
              <th>${y(`debug.lanes.group`)}</th>
              <th>${y(`debug.lanes.blocked`)}</th>
            </tr>
          </thead>
          <tbody>
            ${W({lanes:e.lanes,dynamic:e.dynamic})}
          </tbody>
        </table>
      </div>
    `),r=I({title:y(`debug.manualRpcTitle`),description:y(`debug.manualRpcSubtitle`)},f`
      ${P({title:y(`debug.method`),control:f`
          <select
            class="settings-select"
            aria-label=${y(`debug.method`)}
            .value=${e.callMethod}
            @change=${t=>e.onCallMethodChange(t.target.value)}
          >
            ${e.callMethod?u:f` <option value="" disabled>${y(`debug.selectMethod`)}</option> `}
            ${e.methods.map(e=>f`<option value=${e}>${e}</option>`)}
          </select>
        `})}
      ${P({title:y(`debug.paramsJson`),stacked:!0,control:f`
          <textarea
            class="settings-input"
            aria-label=${y(`debug.paramsJson`)}
            .value=${e.callParams}
            @input=${t=>e.onCallParamsChange(t.target.value)}
            rows="6"
          ></textarea>
        `})}
      ${P({title:y(`common.call`),control:f`
          <button class="btn primary" @click=${e.onCall}>${y(`common.call`)}</button>
        `})}
      ${e.callError?f`
            <div class="settings-row settings-row--stacked">
              ${F({kind:`danger`,label:y(`debug.callFailed`)})}
              <pre class="code-block">${e.callError}</pre>
            </div>
          `:u}
      ${e.callResult?f`
            <div class="settings-row settings-row--stacked">
              ${F({kind:`ok`,label:y(`common.ok`)})}
              <pre class="code-block">${p(w(e.callResult))}</pre>
            </div>
          `:u}
    `),i=I({title:y(`debug.modelsTitle`),description:y(`debug.modelsSubtitle`)},f`
      <div class="settings-row settings-row--stacked">
        <pre class="code-block">
${p(w(JSON.stringify(e.models??[],null,2)))}</pre>
      </div>
    `),a=I({title:y(`debug.eventLogTitle`),description:y(`debug.eventLogSubtitle`)},e.eventLog.length===0?j(y(`debug.noEvents`)):e.eventLog.map(e=>Y(e)));return N(f`${t} ${n} ${r} ${i} ${a}`,{wide:!0})}function X(){return(X=e((()=>{l(),h(),T(),M(),ne(),ee(),H(),A(),G()})))()}var Z,Q;function $(){return($=e((()=>{re(),S(),l(),d(),_(),te(),R(),i(),z(),r(),E(),c(),A(),X(),Z=3e3,Q=class extends a{constructor(...e){super(...e),this.debugStatus=null,this.debugHealth=null,this.debugModels=[],this.debugHeartbeat=null,this.debugLanes=[],this.debugDynamic=null,this.debugCallMethod=``,this.debugCallParams=`{}`,this.debugCallResult=null,this.debugCallError=null,this.debugDiagnosticsError=null,this.eventLog=[],this.polling=new k(this,Z,()=>{this.loadDiagnostics()},!1),this.callEpoch=0,this.diagnosticsTaskActiveClient=null,this.diagnosticsAgentId=null,this.diagnosticsTask=new x(this,{autoRun:!1,args:()=>[this.gateway.connected?this.gateway.client:null,this.context?.agentSelection.state.selectedId??null],task:([e,t],{signal:n})=>e?U(e,t,n):b,onComplete:e=>{this.diagnosticsTaskActiveClient=null,this.debugDiagnosticsError=null,this.debugStatus=e.status,this.debugHealth=e.health,this.debugModels=e.models,this.debugHeartbeat=e.heartbeat,this.debugLanes=e.lanes,this.debugDynamic=e.dynamic},onError:e=>{this.diagnosticsTaskActiveClient=null,this.debugDiagnosticsError=o(e)}}),this.gateway=new B(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>{this.debugStatus=null,this.debugHealth=null,this.debugModels=[],this.debugHeartbeat=null,this.debugLanes=[],this.debugDynamic=null,this.debugCallResult=null,this.debugCallError=null,this.debugDiagnosticsError=null},invalidateRequests:()=>{this.diagnosticsTask.run([null,null]),this.diagnosticsTaskActiveClient=null,this.callEpoch+=1},onSnapshot:()=>{this.syncPolling(),this.ensureInitialDebug()}}),this.subscriptions=new s(this).watch(()=>this.context?.gateway,(e,t)=>e.subscribeEventLog(t),e=>{this.eventLog=e.eventLog}).watch(()=>this.context?.agentSelection,(e,t)=>e.subscribe(t),e=>{let t=e.state.selectedId;t!==this.diagnosticsAgentId&&(this.diagnosticsAgentId=t,this.debugModels=[],this.diagnosticsTask.run([null,null]),this.diagnosticsTaskActiveClient=null,this.loadDiagnostics())})}disconnectedCallback(){this.subscriptions.clear(),this.diagnosticsTask.run([null,null]),this.diagnosticsTaskActiveClient=null,this.diagnosticsAgentId=null,this.callEpoch+=1,super.disconnectedCallback()}syncPolling(){if(!this.gateway.connected||!this.gateway.client){this.polling.stop();return}this.polling.start()}ensureInitialDebug(){!this.gateway.connected||!this.gateway.client||this.debugStatus||this.diagnosticsTaskActiveClient||this.loadDiagnostics()}loadDiagnostics(){let e=this.gateway.connected?this.gateway.client:null;return!e||this.diagnosticsTaskActiveClient?Promise.resolve():(this.diagnosticsTaskActiveClient=e,this.diagnosticsTask.run([e,this.context.agentSelection.state.selectedId]))}async callDebugMethod(){let e=this.gateway.connected?this.gateway.client:null;if(!e)return;this.debugCallError=null,this.debugCallResult=null;let t=this.gateway.gateway,n=++this.callEpoch,r=()=>this.gateway.connected&&this.gateway.client===e&&this.gateway.gateway===t&&this.context.gateway===t&&this.callEpoch===n;try{let t=this.debugCallParams.trim()?JSON.parse(this.debugCallParams):{},n=await e.request(this.debugCallMethod.trim(),t);r()&&(this.debugCallResult=JSON.stringify(n,null,2))}catch(e){r()&&(this.debugCallError=o(e))}}render(){let e=ae({loading:this.diagnosticsTask.status===C.PENDING,status:this.debugStatus,health:this.debugHealth,models:this.debugModels,heartbeat:this.debugHeartbeat,lanes:this.debugLanes,dynamic:this.debugDynamic,diagnosticsError:this.debugDiagnosticsError,eventLog:this.eventLog,methods:(this.context.gateway.snapshot.hello?.features?.methods??[]).toSorted(),callMethod:this.debugCallMethod,callParams:this.debugCallParams,callResult:this.debugCallResult,callError:this.debugCallError,onCallMethodChange:e=>this.debugCallMethod=e,onCallParamsChange:e=>this.debugCallParams=e,onRefresh:()=>void this.loadDiagnostics(),onOpenOverlay:D,onCall:()=>void this.callDebugMethod()});return f`
      <section class="content-header">
        <div>
          <div class="page-title">${g(`debug`)}</div>
        </div>
      </section>
      ${L(e)}
    `}},t([ie({context:v,subscribe:!0})],Q.prototype,`context`,void 0),t([m()],Q.prototype,`debugStatus`,void 0),t([m()],Q.prototype,`debugHealth`,void 0),t([m()],Q.prototype,`debugModels`,void 0),t([m()],Q.prototype,`debugHeartbeat`,void 0),t([m()],Q.prototype,`debugLanes`,void 0),t([m()],Q.prototype,`debugDynamic`,void 0),t([m()],Q.prototype,`debugCallMethod`,void 0),t([m()],Q.prototype,`debugCallParams`,void 0),t([m()],Q.prototype,`debugCallResult`,void 0),t([m()],Q.prototype,`debugCallError`,void 0),t([m()],Q.prototype,`debugDiagnosticsError`,void 0),t([m()],Q.prototype,`eventLog`,void 0),customElements.get(`openclaw-debug-page`)||customElements.define(`openclaw-debug-page`,Q)})))()}$();
//# sourceMappingURL=debug-page-C-92E7Ga.js.map