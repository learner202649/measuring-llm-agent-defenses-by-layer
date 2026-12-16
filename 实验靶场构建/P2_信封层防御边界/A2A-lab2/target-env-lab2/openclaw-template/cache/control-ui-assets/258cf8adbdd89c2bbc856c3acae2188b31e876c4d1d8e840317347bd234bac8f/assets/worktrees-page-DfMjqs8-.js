import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{Oa as n,Ta as r,U as i,b as a,fl as o,fs as s,ka as c,ul as l,us as u,w as d,xo as f,yo as p}from"./control-ui-core-D2lsfrpx.js";import{G as m,K as h,Q as g,Y as _,it as v}from"./lit-runtime-CHxyeUhy.js";import{En as y,Qt as b,Tn as x,Zt as S,_ as C,fn as w,g as T}from"./control-ui-core-Dt2sK6xA.js";import{cn as E,rn as D}from"./control-ui-core-BgobXtG8.js";import{Hr as O,Vr as k,_ as A,g as j,h as M,y as N}from"./control-ui-boot-shared-B3N5J7_O.js";import{At as P,Et as F,Ft as I,Lt as L,Ot as R,Vt as z,_n as B,gn as V,zt as H}from"./control-ui-boot-chat-B8JMDgTB.js";import{a as U}from"./control-ui-boot-new-BAGqfv4I.js";import{n as W,t as G}from"./settings-workspace-BrhS_ik_.js";import{n as K,t as q}from"./gateway-page-controller-5V_f4InG.js";import{n as J,t as Y}from"./sessions-hub-header-DUkpLbkW.js";var X,Z;function Q(){return(Q=e((()=>{O(),M(),m(),g(),w(),C(),S(),V(),Y(),F(),G(),D(),s(),d(),p(),r(),K(),o(),X=`https://docs.openclaw.ai/concepts/managed-worktrees`,Z=class extends l{constructor(...e){super(...e),this.records=[],this.error=null,this.busyId=null,this.createOpen=!1,this.createRepoRoot=``,this.createName=``,this.createBaseRef=``,this.createBranches=[],this.creating=!1,this.gcLoading=!1,this.listClient=null,this.gateway=new q(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>{this.records=[],this.error=null},invalidateRequests:e=>{(e.snapshot.phase!==`connected`||!e.snapshot.client)&&(this.listClient=null,this.listTask.run([null])),this.branchesTask.run([null,``]),this.invalidateOperations()},ensureInitialData:()=>void this.load(),onSnapshot:e=>{b(e.snapshot).canAdmin||(this.createOpen=!1)}}),this.listTask=new j(this,{autoRun:!1,args:()=>[this.gateway.connected?this.gateway.client:null],task:([e],{signal:t})=>e?e.request(`worktrees.list`,{},{signal:t}):A,onComplete:e=>{this.records=e.worktrees.toSorted((e,t)=>t.lastActiveAt-e.lastActiveAt)},onError:e=>{this.error=u(e)}}),this.branchesTask=new j(this,{autoRun:!1,args:()=>[this.gateway.connected?this.gateway.client:null,this.createRepoRoot.trim()],task:([e,t],{signal:n})=>e&&t?e.request(`worktrees.branches`,{repoRoot:t},{signal:n}):A,onComplete:e=>{this.createBranches=e.branches.map(e=>e.name),this.createBaseRef||=e.defaultBranch??e.headBranch??``},onError:()=>{this.createBranches=[]}})}disconnectedCallback(){this.listClient=null,this.listTask.run([null]),this.branchesTask.run([null,``]),super.disconnectedCallback()}invalidateOperations(){this.busyId=null,this.creating=!1,this.gcLoading=!1}get operationPending(){return this.loading||this.busyId!==null||this.creating}get loading(){return this.gcLoading||this.listTask.status===N.PENDING}get canAdmin(){return b(this.context.gateway.snapshot).canAdmin}get canWrite(){return b(this.context.gateway.snapshot).canWrite}async load(e={}){let t=this.gateway.client;!t||!this.gateway.connected||this.busyId!==null||this.creating||this.gcLoading||this.listTask.status===N.PENDING&&this.listClient===t||(this.listClient=t,e.preserveError||(this.error=null),await this.listTask.run([t]))}async removeWorktree(e){let t=this.gateway.capture();if(!(!t||!this.canAdmin||this.operationPending)&&!(!await B({message:E(`worktrees.confirmDelete`,{name:e.name}),confirmLabel:E(`common.delete`),danger:!0})||!this.gateway.isCurrent(t)||!this.canAdmin||this.operationPending)){this.busyId=e.id,this.error=null;try{let n=await t.client.request(`worktrees.remove`,{id:e.id});if(!this.gateway.isCurrent(t)||n.removed)return;let r=n.snapshotError??``,i=await B({message:E(`worktrees.confirmForceDelete`,{error:r}),confirmLabel:E(`common.delete`),danger:!0});if(!this.gateway.isCurrent(t)||!this.canAdmin)return;if(!i){this.error=r||null;return}try{let n=await t.client.request(`worktrees.remove`,{id:e.id,force:!0});this.gateway.isCurrent(t)&&(this.error=n.snapshotError??null)}catch(e){this.gateway.isCurrent(t)&&(this.error=u(e))}}catch(e){this.gateway.isCurrent(t)&&(this.error=u(e))}finally{this.gateway.isCurrent(t)&&(this.busyId=null,await this.load({preserveError:!0}))}}}async restore(e){let t=this.gateway.capture();if(!(!t||!this.canAdmin||this.operationPending)){this.busyId=e.id,this.error=null;try{await t.client.request(`worktrees.restore`,{id:e.id})}catch(e){this.gateway.isCurrent(t)&&(this.error=u(e))}finally{this.gateway.isCurrent(t)&&(this.busyId=null,await this.load({preserveError:!0}))}}}async gc(){let e=this.gateway.capture();if(!(!e||!this.canAdmin||this.operationPending)){this.gcLoading=!0,this.error=null;try{await e.client.request(`worktrees.gc`,{})}catch(t){this.gateway.isCurrent(e)&&(this.error=u(t))}finally{this.gateway.isCurrent(e)&&(this.gcLoading=!1,await this.load({preserveError:!0}))}}}toggleCreate(){if(!(!this.canAdmin||this.creating)&&(this.createOpen=!this.createOpen,this.createOpen&&!this.createRepoRoot)){let e=this.context.agents.state.agentsList,t=e?.agents.find(t=>t.id===e.defaultId);this.createRepoRoot=t?.workspace??``,this.loadCreateBranches()}}loadCreateBranches(){let e=this.gateway.connected?this.gateway.client:null,t=this.createRepoRoot.trim();if(!e||!t||!this.canWrite){this.createBranches=[],this.branchesTask.run([null,``]);return}this.branchesTask.run([e,t])}async createWorktree(){let e=this.gateway.capture(),t=this.createRepoRoot.trim();if(!(!e||!this.canAdmin||!t||this.operationPending)){this.creating=!0,this.error=null;try{await U(e.client,{repoRoot:t,name:this.createName,baseRef:this.createBaseRef}),this.gateway.isCurrent(e)&&(this.createOpen=!1,this.createName=``)}catch(t){this.gateway.isCurrent(e)&&(this.error=u(t))}finally{this.gateway.isCurrent(e)&&(this.creating=!1,await this.load({preserveError:!0}))}}}renderOwner(e){if(e.ownerKind===`session`&&e.ownerId){let t=n(this.context,e.ownerId),r=c({context:this.context,face:t,sessionKey:e.ownerId,preferenceDerivedFace:!0});return _`<a
        href=${r.href}
        title=${e.ownerId}
        @click=${e=>{i(e)&&(e.preventDefault(),this.context.navigate(t,r.options))}}
        >${E(`worktrees.ownerSession`)}</a
      >`}return e.ownerKind===`workboard`?_`<span title=${e.ownerId??``}>${E(`worktrees.ownerWorkboard`)}</span>`:_`<span>${E(`worktrees.ownerManual`)}</span>`}renderCreateRows(){return this.createOpen?_`
      ${L({title:E(`worktrees.repo`),control:_`
          <input
            class="settings-input"
            type="text"
            aria-label=${E(`worktrees.repo`)}
            ?disabled=${this.creating}
            .value=${this.createRepoRoot}
            @change=${e=>{this.createRepoRoot=e.target.value,this.createBaseRef=``,this.loadCreateBranches()}}
          />
        `})}
      ${L({title:E(`worktrees.name`),control:_`
          <input
            class="settings-input"
            type="text"
            aria-label=${E(`worktrees.name`)}
            ?disabled=${this.creating}
            placeholder=${E(`newSession.worktreeNamePlaceholder`)}
            .value=${this.createName}
            @input=${e=>{this.createName=e.target.value}}
          />
        `})}
      ${L({title:E(`newSession.baseBranch`),control:_`
          <input
            class="settings-input"
            type="text"
            aria-label=${E(`newSession.baseBranch`)}
            ?disabled=${this.creating}
            list="worktrees-create-branches"
            .value=${this.createBaseRef}
            @input=${e=>{this.createBaseRef=e.target.value}}
          />
          <datalist id="worktrees-create-branches">
            ${this.createBranches.map(e=>_`<option value=${e}></option>`)}
          </datalist>
        `})}
      ${L({title:E(`worktrees.newWorktree`),control:_`
          <button
            class="btn btn--sm"
            ?disabled=${this.operationPending||!this.createRepoRoot.trim()}
            @click=${()=>void this.createWorktree()}
          >
            ${this.creating?E(`common.loading`):E(`common.create`)}
          </button>
        `})}
    `:h}renderRecordRow(e){return L({title:e.name,description:_`
        <span title=${e.repoRoot}>${f(e.repoRoot)}</span> · ${e.branch} ·
        ${this.renderOwner(e)} · ${a(e.lastActiveAt)}
      `,control:_`
        ${e.removedAt?z({kind:`muted`,label:E(`worktrees.restorable`)}):z({kind:`ok`,label:E(`common.active`)})}
        <button
          class=${e.removedAt?`btn btn--sm`:`btn btn--sm danger`}
          title=${this.canAdmin?``:E(`worktrees.adminRequired`)}
          ?disabled=${!this.canAdmin||this.operationPending}
          @click=${()=>void(e.removedAt?this.restore(e):this.removeWorktree(e))}
        >
          ${e.removedAt?E(`worktrees.restore`):E(`common.delete`)}
        </button>
      `})}render(){let e=_`
      <button
        class="btn"
        title=${this.canAdmin?``:E(`worktrees.adminRequired`)}
        ?disabled=${!this.canAdmin||this.creating}
        @click=${()=>this.toggleCreate()}
      >
        ${E(`worktrees.newWorktree`)}
      </button>
      <button
        class="btn"
        title=${this.canAdmin?``:E(`worktrees.adminRequired`)}
        ?disabled=${!this.canAdmin||this.operationPending}
        @click=${()=>void this.gc()}
      >
        ${this.loading?E(`common.loading`):E(`worktrees.cleanNow`)}
      </button>
    `,t=_`
      ${this.renderCreateRows()}
      ${this.records.length===0?P(E(`worktrees.empty`)):this.records.map(e=>this.renderRecordRow(e))}
    `,n=I(_`
        ${this.canAdmin?h:_`<div class="callout info" role="note">${E(`worktrees.adminRequired`)}</div>`}
        ${this.error?_`<div class="callout danger" role="alert">${this.error}</div>`:h}
        ${H({title:E(`worktrees.title`),description:E(`worktrees.subtitle`),actions:e},t)}
      `,{wide:!0});return _`
      ${J({active:`worktrees`,title:y(`sessions`),subtitle:_`${x(`worktrees`)} ${R(X)}`,onSelect:e=>{e!==`worktrees`&&this.context?.navigate(e)}})}
      ${W(n,{id:`sessions-hub-panel`})}
    `}},t([k({context:T,subscribe:!0})],Z.prototype,`context`,void 0),t([v()],Z.prototype,`records`,void 0),t([v()],Z.prototype,`error`,void 0),t([v()],Z.prototype,`busyId`,void 0),t([v()],Z.prototype,`createOpen`,void 0),t([v()],Z.prototype,`createRepoRoot`,void 0),t([v()],Z.prototype,`createName`,void 0),t([v()],Z.prototype,`createBaseRef`,void 0),t([v()],Z.prototype,`createBranches`,void 0),t([v()],Z.prototype,`creating`,void 0),t([v()],Z.prototype,`gcLoading`,void 0),customElements.get(`openclaw-worktrees-page`)||customElements.define(`openclaw-worktrees-page`,Z)})))()}Q();
//# sourceMappingURL=worktrees-page-DfMjqs8-.js.map