import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{Oo as n,ds as r,fl as i,fs as a,ko as o,ul as s,us as c,vr as l,yr as u}from"./control-ui-core-D2lsfrpx.js";import{G as d,K as f,Q as p,Y as m,it as h,ot as g}from"./lit-runtime-CHxyeUhy.js";import{Kt as _,Zt as v}from"./control-ui-core-Dt2sK6xA.js";import{Kt as y,cn as b,rn as x}from"./control-ui-core-BgobXtG8.js";import{_ as S,g as C,h as w,y as T}from"./control-ui-boot-shared-B3N5J7_O.js";function E(e){return c(e,b(`onboarding.memoryImport.unknownError`))}function D(e){return e.items.filter(e=>e.status===`planned`)}function O(e){return e?.providers.filter(e=>e.found&&e.planFingerprint&&D(e).length>0)??[]}function k(){try{return globalThis.sessionStorage?.getItem(j)===`done`}catch{return!1}}function A(){try{globalThis.sessionStorage?.setItem(j,`done`)}catch{}}var j,M;function N(){return(N=e((()=>{w(),d(),p(),v(),x(),a(),o(),i(),u(),y(),j=`openclaw.onboarding.memory-import`,M=class extends s{constructor(...e){super(...e),this.active=!1,this.selectedByProvider={},this.applyingProviderId=null,this.results={},this.done=!1,this.closed=!1,this.subscriptions=new l(this).watch(()=>this.context?.gateway,(e,t)=>e.subscribe(t)).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t)).watch(()=>this.context?.agentSelection,(e,t)=>e.subscribe(t)),this.planTask=new C(this,{args:()=>{let e=this.context?.gateway.snapshot;return[this.active,this.closed,k(),this.isConnected&&e?.phase===`connected`?e.client??null:null,e?_(e.hello?.auth??null):!1,this.currentAgentId()]},task:async([e,t,n,r,i,a],{signal:o})=>{if(!e||t||n||!r||!i||!a||this.applyingProviderId!==null||this.done)return S;let s=await r.request(`migrations.memory.plan`,{agentId:a,overwrite:!1},{signal:o});return s.agentId!==a||O(s).length===0&&s.providers.some(e=>e.error)?S:{client:r,agentId:a,plan:s}},onComplete:({plan:e})=>{let t=O(e);if(t.length===0){e.providers.some(e=>e.error)||(A(),this.closed=!0);return}this.results={},this.done=!1,this.selectedByProvider=Object.fromEntries(t.map(e=>[e.providerId,!0]))}})}disconnectedCallback(){this.planTask.run([!1,!0,!0,null,!1,null]),this.subscriptions.clear(),super.disconnectedCallback()}updated(){if(this.context?.agents.state.agentsList)this.agentsListRequest=void 0;else if(this.context&&this.agentsListRequest!==this.context.agents){let e=this.context.agents;this.agentsListRequest=e,e.ensureList().catch(()=>null).then(()=>{this.context?.agents===e&&!e.state.agentsList&&(this.agentsListRequest=void 0)})}}currentAgentId(){let e=this.context?.agents.state.agentsList;if(!e)return null;let t=this.context?.agentSelection.state.selectedId;return t&&e.agents.some(e=>e.id===t)?t:e.defaultId??e.agents[0]?.id??null}get planBinding(){let e=this.planTask.value,t=this.context?.gateway.snapshot,n=this.currentAgentId();return this.planTask.status!==T.COMPLETE||!e?null:e.client===t?.client&&e.agentId===n?e:null}get plan(){return this.planBinding?.plan??null}toggleProvider(e,t){this.selectedByProvider={...this.selectedByProvider,[e]:t}}async importSelected(){let e=this.context,t=this.planBinding,r=t?.plan,i=t?.client,a=t?.agentId;if(!e||!i||!r||!a||this.applyingProviderId!==null||this.done)return;let o=O(r).filter(e=>this.selectedByProvider[e.providerId]);if(o.length!==0){for(let e of o){if(!this.isConnected||this.closed||this.context?.gateway.snapshot.client!==i||this.currentAgentId()!==a){this.results={...this.results,[e.providerId]:{kind:`error`,message:b(`onboarding.memoryImport.connectionChanged`)}};continue}let t=D(e).map(e=>e.id),r=e.planFingerprint;if(!(!r||t.length===0)){this.applyingProviderId=e.providerId;try{let o=await i.request(`migrations.memory.apply`,{idempotencyKey:n(),agentId:a,providerId:e.providerId,planFingerprint:r,itemIds:t,overwrite:!1});this.results={...this.results,[e.providerId]:{kind:o.summary.errors>0||o.summary.conflicts>0?`partial`:`success`,result:o}}}catch(t){this.results={...this.results,[e.providerId]:{kind:`error`,message:E(t)}}}}}this.applyingProviderId=null,this.done=this.context?.gateway.snapshot.client===i&&this.currentAgentId()===a,this.done||this.planTask.run()}}finish(){A(),this.closed=!0}reviewDetails(){this.finish(),this.context?.navigate(`memory-import`)}handleModalCancel(e){if(this.applyingProviderId!==null){e.preventDefault();return}this.finish()}renderProvider(e){let t=D(e).length,n=e.items.filter(e=>e.status===`conflict`).length,i=this.results[e.providerId],a=this.applyingProviderId===e.providerId;return m`
      <li class="onboarding-memory-import__provider" data-provider-id=${e.providerId}>
        <label>
          <input
            type="checkbox"
            .checked=${this.selectedByProvider[e.providerId]??!1}
            ?disabled=${this.applyingProviderId!==null||this.done}
            @change=${t=>this.toggleProvider(e.providerId,t.currentTarget.checked)}
          />
          <span class="onboarding-memory-import__provider-copy">
            <strong>${e.label}</strong>
            <code title=${e.source??``}
              >${e.source??b(`onboarding.memoryImport.sourceUnavailable`)}</code
            >
            <small>
              ${b(`onboarding.memoryImport.plannedCount`,{count:String(t)})}
              ${n>0?m`<span>
                    ${b(`onboarding.memoryImport.alreadyImported`,{count:String(n)})}
                  </span>`:f}
            </small>
          </span>
        </label>
        <div class="onboarding-memory-import__provider-status" aria-live="polite">
          ${a?b(`onboarding.memoryImport.importingProvider`):i?.kind===`success`?b(`onboarding.memoryImport.providerResult`,{migrated:String(i.result.summary.migrated),skipped:String(i.result.summary.skipped)}):i?.kind===`partial`?m`<span role="alert">
                    ${b(`onboarding.memoryImport.providerIncomplete`,{conflicts:String(i.result.summary.conflicts),errors:String(i.result.summary.errors),migrated:String(i.result.summary.migrated),skipped:String(i.result.summary.skipped)})}
                  </span>`:i?.kind===`error`?m`<span role="alert">
                      ${b(`onboarding.memoryImport.providerError`,{error:r(i.message)})}
                    </span>`:f}
        </div>
      </li>
    `}render(){let e=this.context,t=e?.gateway.snapshot,n=O(this.plan);if(!this.active||this.closed||k()||!e||t?.phase!==`connected`||!t.client||!_(t.hello?.auth??null)||n.length===0)return f;let r=n.filter(e=>this.selectedByProvider[e.providerId]).length,i=Object.values(this.results).filter(e=>e.kind!==`error`),a=i.reduce((e,t)=>e+t.result.summary.migrated,0),o=i.reduce((e,t)=>e+t.result.summary.skipped,0),s=b(`onboarding.memoryImport.title`),c=b(`onboarding.memoryImport.body`);return m`
      <openclaw-modal-dialog
        class="onboarding-memory-import-dialog"
        label=${s}
        description=${c}
        @modal-cancel=${e=>this.handleModalCancel(e)}
      >
        <section class="onboarding-memory-import">
          <header>
            <h2>${this.done?b(`onboarding.memoryImport.doneTitle`):s}</h2>
            <p>
              ${this.done?b(`onboarding.memoryImport.doneBody`,{migrated:String(a),skipped:String(o)}):c}
            </p>
          </header>
          <ul>
            ${n.map(e=>this.renderProvider(e))}
          </ul>
          <footer>
            ${this.done?m`<button
                  class="btn primary"
                  type="button"
                  data-test-id="onboarding-memory-import-continue"
                  @click=${()=>this.finish()}
                >
                  ${b(`common.continue`)}
                </button>`:m`
                  <button
                    class="btn primary"
                    type="button"
                    data-test-id="onboarding-memory-import-import"
                    ?disabled=${r===0||this.applyingProviderId!==null}
                    @click=${()=>void this.importSelected()}
                  >
                    ${this.applyingProviderId?b(`common.importing`):b(`onboarding.memoryImport.import`)}
                  </button>
                  <button
                    class="btn"
                    type="button"
                    data-test-id="onboarding-memory-import-skip"
                    ?disabled=${this.applyingProviderId!==null}
                    @click=${()=>this.finish()}
                  >
                    ${b(`onboarding.memoryImport.skip`)}
                  </button>
                  <button
                    class="btn btn--ghost onboarding-memory-import__review"
                    type="button"
                    ?disabled=${this.applyingProviderId!==null}
                    @click=${()=>this.reviewDetails()}
                  >
                    ${b(`onboarding.memoryImport.reviewDetails`)}
                  </button>
                `}
          </footer>
        </section>
      </openclaw-modal-dialog>
    `}},t([g({attribute:!1})],M.prototype,`context`,void 0),t([g({type:Boolean})],M.prototype,`active`,void 0),t([h()],M.prototype,`selectedByProvider`,void 0),t([h()],M.prototype,`applyingProviderId`,void 0),t([h()],M.prototype,`results`,void 0),t([h()],M.prototype,`done`,void 0),t([h()],M.prototype,`closed`,void 0),customElements.get(`openclaw-onboarding-memory-import`)||customElements.define(`openclaw-onboarding-memory-import`,M)})))()}N();
//# sourceMappingURL=onboarding-memory-import-Dk_ppjEJ.js.map