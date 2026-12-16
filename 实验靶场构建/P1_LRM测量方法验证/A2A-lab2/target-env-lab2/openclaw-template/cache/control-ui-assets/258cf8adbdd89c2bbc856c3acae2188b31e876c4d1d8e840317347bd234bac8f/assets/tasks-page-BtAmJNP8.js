import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{Da as n,Ea as r,Hn as i,Oa as a,Ta as o,Tc as s,U as c,b as ee,ds as l,fl as u,fs as d,ir as te,ka as f,kc as ne,ul as re,us as p,vc as m,vr as h,w as g,wa as _,y as v,yr as ie}from"./control-ui-core-D2lsfrpx.js";import{G as y,K as b,Q as ae,Y as x,h as oe,it as S,m as se}from"./lit-runtime-CHxyeUhy.js";import{En as ce,Tn as le,Xt as ue,Yt as de,Zt as C,_ as w,fn as T,g as E}from"./control-ui-core-Dt2sK6xA.js";import{cn as D,rn as O}from"./control-ui-core-BgobXtG8.js";import{Hr as k,Vr as A,_ as j,g as M,h as N,y as P}from"./control-ui-boot-shared-B3N5J7_O.js";import{Io as F}from"./control-ui-boot-shared-CyyQkA2b.js";import{At as I,Et as L,Ft as R,It as z,Vt as B,_t as V,at as H,bt as fe,ct as U,dt as pe,ft as me,ht as he,mt as ge,ot as W,pt as G,ut as K,vt as _e,xt as ve,yt as ye,zt as be}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as xe,t as Se}from"./settings-workspace-BrhS_ik_.js";import{n as Ce,t as we}from"./gateway-page-controller-5V_f4InG.js";import{n as Te,t as Ee}from"./agent-scope-control-Rb9G4NJI.js";function q(e,t){let r=e.childSessionKey??e.sessionKey;if(!r)return b;let i=t.sessionRow(r),a=f({face:n(i),sessionKey:r,fallbackAgentId:t.agentId,basePath:t.basePath,mainKey:t.mainKey,row:i,preferenceDerivedFace:!0}).href;return x`<a
    class="session-link"
    href=${a}
    @click=${e=>{c(e)&&(e.preventDefault(),t.onNavigateToChat(r))}}
    >${D(`tasksPage.openSession`)}</a
  >`}function De(e,t){let n=e.status===`queued`||e.status===`running`,r=fe(e.updatedAt??e.createdAt),i=V(e),a=ve(e),o=t.cancellingTaskIds.has(e.id),s=e.terminalOutcome===`blocked`,c=s&&e.deliveryStatus===`failed`,l=s&&e.deliveryStatus===`dismissed`,u=n&&t.canCancel||s&&t.canCopy||c&&t.canCancel;return x`
    <div class="settings-row task-row" data-task-id=${e.id}>
      <div class="settings-row__text task-row__content">
        <div class="settings-row__title">${a}</div>
        <div class="task-row__facts">
          <span data-task-status
            >${B({kind:Oe(e.status),label:ye(e.status)})}</span
          >
          <span>${_e(e)}</span>
          ${e.agentId?x`<span>${D(`tasksPage.agent`,{agent:e.agentId})}</span>`:b}
        </div>
        ${i?x`<div class="settings-row__desc">${i}</div>`:b}
        ${s?x`<div class="task-row__warning">
              <span
                >${D(l?`tasksPage.deliveryDismissed`:`tasksPage.deliveryBlocked`)}</span
              >
              ${c?x`<span class="muted">${D(`tasksPage.duplicateRisk`)}</span>`:b}
            </div>`:b}
      </div>
      <div class="settings-row__control task-row__control">
        <div class="task-row__links">
          ${r>0?x`<span title=${v(r)}>${ee(r)}</span>`:x`<span>${D(`common.na`)}</span>`}
          ${q(e,t)}
        </div>
        ${u?x`<div class="task-row__actions">
              ${n&&t.canCancel?x`<button
                    class="btn btn--sm"
                    type="button"
                    aria-label=${D(`tasksPage.cancelTask`,{title:a})}
                    ?disabled=${o||!t.connected}
                    @click=${()=>t.onCancel(e.taskId)}
                  >
                    ${D(o?`tasksPage.cancelling`:`common.cancel`)}
                  </button>`:b}
              ${s&&t.canCopy?x`<button
                    class="btn btn--sm"
                    type="button"
                    ?disabled=${o||!t.connected}
                    @click=${()=>t.onCopyResult(e.taskId)}
                  >
                    ${D(`tasksPage.copyResult`)}
                  </button>`:b}
              ${c&&t.canCancel?x`
                    <button
                      class="btn btn--sm"
                      type="button"
                      ?disabled=${o||!t.connected}
                      @click=${()=>t.onRetry(e.taskId)}
                    >
                      ${D(`tasksPage.retryDelivery`)}
                    </button>
                    <button
                      class="btn btn--sm"
                      type="button"
                      ?disabled=${o||!t.connected}
                      @click=${()=>t.onDismiss(e.taskId)}
                    >
                      ${D(`tasksPage.dismissDelivery`)}
                    </button>
                  `:b}
            </div>`:b}
      </div>
    </div>
  `}function Oe(e){switch(e){case`completed`:return`ok`;case`failed`:case`timed_out`:return`danger`;case`queued`:case`running`:return`warn`;case`cancelled`:return`muted`}return e}function J(e,...t){return e.filter(e=>t.includes(e.status)).length}function ke(e,t){let n=e===`active`?[[J(t,`running`),D(`tasksPage.status.running`)],[J(t,`queued`),D(`tasksPage.status.queued`)]]:[[J(t,`completed`),D(`tasksPage.status.completed`)],[J(t,`failed`,`timed_out`),D(`tasksPage.status.failed`)]];return x`<span class="task-heading-facts">
    ${n.map(([e,t],n)=>x`
        ${n>0?x`<span aria-hidden="true">·</span>`:b}
        <span><strong>${e}</strong> ${t}</span>
      `)}
  </span>`}function Y(e,t,n,r,i){let a=n.length===0?I(r):oe(n,e=>e.id,e=>De(e,i));return x`<div data-task-section=${e}>
    ${be({title:x`${t}${ke(e,n)}`},a)}
  </div>`}function Ae(e){let{active:t,recent:n}=he(e.tasks);return R(x`<div class="tasks-page-list">
      ${e.connected?b:x`<div class="callout warn">${D(`tasksPage.disconnected`)}</div>`}
      ${e.error?x`<div class="callout danger" role="alert">${e.error}</div>`:b}
      ${e.copyResultError?x`<div class="callout danger" role="alert">${e.copyResultError}</div>`:b}
      ${e.loading&&e.tasks.length===0?I(D(`tasksPage.loading`)):b}
      ${!e.loading&&e.tasks.length===0?I(D(`tasksPage.empty`)):b}
      ${Y(`active`,D(`tasksPage.active`),t,D(`tasksPage.emptyActive`),e)}
      ${Y(`recent`,D(`tasksPage.recent`),n,D(`tasksPage.emptyRecent`),e)}
    </div>`,{wide:!0})}function X(){return(X=e((()=>{y(),se(),L(),O(),g(),o(),W()})))()}function Z(e,t){return t?e.agentId?.trim()?e.agentId.trim().toLowerCase()===t:[e.sessionKey,e.childSessionKey,e.ownerKey].some(e=>s(e)?.agentId===t):!0}async function je(e){let t=[],n,r=new Set;for(;;){let i=await e.client.request(`tasks.list`,{status:[`queued`,`running`],limit:500,...e.agentId?{agentId:e.agentId}:{},...n===void 0?{}:{cursor:n}},{signal:e.signal}),a=G(i);if(!a)throw Error(D(`tasksPage.invalidResponse`));if(t=U(t,a.tasks),a.nextCursor===void 0)return t;if(!a.nextCursor||r.has(a.nextCursor))throw Error(D(`tasksPage.invalidResponse`));r.add(a.nextCursor),n=a.nextCursor}}var Q;function $(){return($=e((()=>{k(),N(),y(),ae(),T(),w(),C(),Ee(),L(),Se(),O(),te(),d(),o(),m(),W(),Ce(),u(),ie(),X(),Q=class extends re{constructor(...e){super(...e),this.tasks=[],this.error=null,this.copyResultError=null,this.cancellingTaskIds=new Set,this.taskRefreshEvents=null,this.copyResultAttempt=0,this.gateway=new we(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>{this.tasks=[],this.error=null,this.copyResultError=null},invalidateRequests:()=>this.cancelGatewayWork(),onSnapshot:()=>{this.gateway.connected&&this.context.agents.ensureList()},ensureInitialData:()=>void this.refreshTasks()}),this.observeAgentScope=F(()=>{this.gateway.invalidate(),this.cancelGatewayWork(),this.tasks=[],this.gateway.connected&&this.refreshTasks(),this.requestUpdate()}),this.listTask=new M(this,{autoRun:!1,args:()=>[this.gateway.connected?this.gateway.gateway:null,this.gateway.connected?this.gateway.client:null,this.context?.agentSelection.state.scopeId??null],task:async([e,t,n],{signal:r})=>{if(!e||!t)return j;let i={gateway:e,client:t,scopeId:n,events:[]};this.taskRefreshEvents=i;let a=n??void 0,[o,s]=await Promise.all([je({client:t,agentId:a,signal:r}),t.request(`tasks.list`,{status:[`completed`,`failed`,`timed_out`,`cancelled`],limit:200,...a?{agentId:a}:{}},{signal:r})]),c=G(s);if(!c)throw Error(D(`tasksPage.invalidResponse`));return{active:o,recent:c.tasks,buffer:i}},onComplete:({active:e,recent:t,buffer:n})=>{let r=U(e,t);for(let e of n.events)r=H(r,e).tasks;this.tasks=r,this.taskRefreshEvents===n&&(this.taskRefreshEvents=null)},onError:e=>{this.taskRefreshEvents=null,this.error=p(e,D(`tasksPage.loadFailed`))}}),this.subscriptions=new h(this).effect(()=>this.context?.gateway,e=>e.subscribeEvents(t=>{if(this.gateway.gateway!==e||this.context.gateway!==e||!this.gateway.connected||t.event!==`task`)return;let n=H(this.tasks,t.payload);if(n.refetch){this.refreshTasks();return}let r=this.context.agentSelection.state.scopeId,i=K(t.payload);(i?.action===`deleted`||i?.action===`upserted`&&Z(i.task,r))&&this.bufferTaskRefreshEvent(i),this.tasks=n.tasks.filter(e=>Z(e,r))})).effect(()=>this.context?.agentSelection,e=>this.observeAgentScope(e)).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t))}bufferTaskRefreshEvent(e){let t=this.taskRefreshEvents;e&&e.action!==`restored`&&t&&t.gateway===this.gateway.gateway&&t.client===this.gateway.client&&t.scopeId===this.context.agentSelection.state.scopeId&&t.events.push(e)}disconnectedCallback(){this.copyResultAttempt+=1,this.copyResultError=null,this.subscriptions.clear(),super.disconnectedCallback()}cancelGatewayWork(){this.copyResultAttempt+=1,this.copyResultError=null,this.taskRefreshEvents=null,this.listTask.run([null,null,null]),this.cancellingTaskIds=new Set}refreshTasks(){let e=this.gateway.gateway,t=this.gateway.client;if(!e||this.context.gateway!==e||!this.gateway.connected||!t)return Promise.resolve();let n=this.context.agentSelection.state.scopeId;return this.error=null,this.copyResultError=null,this.listTask.run([e,t,n])}async cancelTask(e){let t=this.gateway.capture(),n=this.gateway.gateway;if(!(!t||!n||this.context.gateway!==n||this.cancellingTaskIds.has(e))){this.cancellingTaskIds=new Set([...this.cancellingTaskIds,e]),this.error=null;try{let n=await t.client.request(`tasks.cancel`,{taskId:e});if(!this.gateway.isCurrent(t))return;let r=pe(n);if(r?.task){let e=K({action:`upserted`,task:r.task});this.bufferTaskRefreshEvent(e),this.tasks=H(this.tasks,{action:`upserted`,task:r.task}).tasks}r?.cancelled||(this.error=l(r?.reason,D(`tasksPage.cancelFailed`)))}catch(e){this.gateway.isCurrent(t)&&(this.error=p(e,D(`tasksPage.cancelFailed`)))}finally{if(this.gateway.isCurrent(t)){let t=new Set(this.cancellingTaskIds);t.delete(e),this.cancellingTaskIds=t}}}}async recoverTask(e,t){let n=this.gateway.capture(),r=this.gateway.gateway;if(!(!n||!r||this.context.gateway!==r||this.cancellingTaskIds.has(e))){this.cancellingTaskIds=new Set([...this.cancellingTaskIds,e]),this.error=null;try{let r=t===`retry`?await n.client.request(`tasks.retry`,{taskIds:[e]}):await n.client.request(`tasks.dismiss`,{taskIds:[e]});if(!this.gateway.isCurrent(n))return;let i=ge(r)?.results[0];if(!i?.ok){this.error=l(i?.reason,D(`tasksPage.recoveryFailed`));return}if(i.task){let e=K({action:`upserted`,task:i.task});this.bufferTaskRefreshEvent(e),this.tasks=H(this.tasks,e).tasks}}catch(e){this.gateway.isCurrent(n)&&(this.error=p(e,D(`tasksPage.recoveryFailed`)))}finally{if(this.gateway.isCurrent(n)){let t=new Set(this.cancellingTaskIds);t.delete(e),this.cancellingTaskIds=t}}}}async copyTaskResult(e){let t=++this.copyResultAttempt,n=this.gateway.capture(),r=this.gateway.gateway;if(!(!n||!r||this.context.gateway!==r))try{let r=me(await n.client.request(`tasks.get`,{taskId:e}));if(!this.gateway.isCurrent(n)||t!==this.copyResultAttempt)return;let a=r?.result??r?.progressSummary;if(!a){this.copyResultError=D(`tasksPage.recoveryFailed`);return}let o=await i(a,()=>this.gateway.isCurrent(n)&&t===this.copyResultAttempt);this.gateway.isCurrent(n)&&t===this.copyResultAttempt&&(this.copyResultError=o?null:D(`common.copyFailed`))}catch(e){this.gateway.isCurrent(n)&&t===this.copyResultAttempt&&(this.copyResultError=p(e,D(`tasksPage.recoveryFailed`)))}}render(){let e=r(this.context);return x`
      ${z({title:ce(`tasks`),subtitle:le(`tasks`),actions:x`
          ${Te({agents:this.context.agents.state.agentsList?.agents??[],selection:this.context.agentSelection})}
          <button
            class="btn"
            type="button"
            ?disabled=${!this.gateway.connected||this.listTask.status===P.PENDING}
            @click=${()=>void this.refreshTasks()}
          >
            ${this.listTask.status===P.PENDING?D(`common.refreshing`):D(`common.refresh`)}
          </button>
        `})}
      ${xe(Ae({basePath:this.context.basePath,agentId:e,mainKey:ne({agentsList:this.context.agents.state.agentsList,hello:this.context.gateway.snapshot.hello}),connected:this.gateway.connected,canCopy:de(this.context.gateway.snapshot.hello?.auth??null),canCancel:ue(this.context.gateway.snapshot.hello?.auth??null),loading:this.listTask.status===P.PENDING,error:this.error,copyResultError:this.copyResultError,tasks:this.tasks,cancellingTaskIds:this.cancellingTaskIds,sessionRow:e=>_(this.context,e),onCancel:e=>void this.cancelTask(e),onRetry:e=>void this.recoverTask(e,`retry`),onDismiss:e=>void this.recoverTask(e,`dismiss`),onCopyResult:e=>void this.copyTaskResult(e),onNavigateToChat:e=>{let t=a(this.context,e);this.context.navigate(t,f({context:this.context,face:t,sessionKey:e,preferenceDerivedFace:!0}).options)}}))}
    `}},t([A({context:E,subscribe:!0})],Q.prototype,`context`,void 0),t([S()],Q.prototype,`tasks`,void 0),t([S()],Q.prototype,`error`,void 0),t([S()],Q.prototype,`copyResultError`,void 0),t([S()],Q.prototype,`cancellingTaskIds`,void 0),customElements.get(`openclaw-tasks-page`)||customElements.define(`openclaw-tasks-page`,Q)})))()}$();
//# sourceMappingURL=tasks-page-BtAmJNP8.js.map