import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Bt as t,Kn as n,zt as r}from"./control-ui-foundation-d1y4LnnY.js";import{Do as i,Eo as a,Ga as o,Oo as s,Wa as c,ds as l,k as u,os as d,y as f}from"./control-ui-core-BnCPqFJ7.js";import{K as p,X as m,q as h}from"./lit-runtime-dH9gvwEm.js";import{Gt as g,Wt as _,Yt as v,en as y}from"./control-ui-core-BYMQQWQR.js";import{$n as b,Cr as x,Sr as S,er as C,xr as w}from"./control-ui-boot-shared-CNL2TFQa.js";import{J as T,L as E,Q as D,X as O,Y as k,in as A,rn as j,tt as M}from"./control-ui-boot-chat-Bc_dIlAg.js";function N(e){return JSON.stringify(e??null)}function P(e){let t=n(e)?e:void 0,r=n(t?.gitAuthor)?t.gitAuthor:void 0;return{token:``,name:typeof r?.name==`string`?r.name:``,email:typeof r?.email==`string`?r.email:``}}function F(e){return JSON.stringify(e?.kind===`shared`?{kind:e.kind,agentId:e.agentId}:e)}function I(e,t){return`${e.target.kind===`personal`?`users`:`tools`}.github.authorize.${t}`}function L(e){e.requestId&&e.owner.client.request(I(e.owner,`cancel`),{requestId:e.requestId}).catch(()=>void 0)}function R(){return(R=e((()=>{})))()}var z;function B(){return(B=e((()=>{r(),s(),R(),z=class{constructor(e){this.host=e,this.state={phase:`idle`},this.operation=null}get active(){return this.operation!==null}isCurrent(e){return this.operation===e&&this.host.isCurrent(e.owner)}retire(e){let t=this.operation;this.operation=null,this.state={phase:`idle`},t&&(t.timer!==void 0&&clearTimeout(t.timer),t.controller.abort(),e&&L(t))}restore(e,t){if(this.active||!this.host.isCurrent(e))return;let n={owner:e,controller:new AbortController,requestId:t.requestId,start:t,displayExpiresAtMs:Date.now()+t.expiresInMs};this.operation=n,this.present(n,`code`),this.schedule(n,t.pollAfterMs)}present(e,t,n){e.start&&(this.state={...e.start,displayExpiresAtMs:e.displayExpiresAtMs??Date.now(),phase:t,...e.cancelError?{message:e.cancelError}:{},...n?{slowedDown:!0}:{}},this.host.requestUpdate())}async start(e){let t={owner:e,controller:new AbortController};this.operation=t,this.state={phase:`starting`},this.host.requestUpdate();try{let n=e.target,r=await e.client.request(I(e,`start`),n.kind===`personal`?{}:{scope:n.scope,agentId:n.agentId},{signal:t.controller.signal});if(t.requestId=r.requestId,t.start=r,t.displayExpiresAtMs=Date.now()+r.expiresInMs,!this.isCurrent(t)){L(t);return}if(t.cancelRequested){await this.finishCancellation(t);return}this.present(t,`code`),this.schedule(t,r.pollAfterMs)}catch(e){if(!this.isCurrent(t))return;this.operation=null,this.state={phase:`failed`,message:a(e)},this.host.requestUpdate()}}async cancel(){let e=this.operation;!e||e.cancelRequested||e.cancelInFlight||(e.cancelRequested=!0,e.cancelError=void 0,e.start?this.present(e,`cancelling`):(this.state={phase:`cancelling`},this.host.requestUpdate()),e.requestId&&await this.finishCancellation(e))}async finishCancellation(e){if(!(!e.requestId||e.cancelInFlight||!this.isCurrent(e))){e.cancelInFlight=!0;try{let t=await e.owner.client.request(I(e.owner,`cancel`),{requestId:e.requestId});if(!this.isCurrent(e))return;if(t.cancelled){this.retire(!1),this.host.finish(e.owner,!1),this.host.requestUpdate();return}e.cancelTooLate=!0,this.present(e,`finishing`)}catch(t){if(!this.isCurrent(e))return;e.cancelRequested=!1,e.cancelError=a(t),this.present(e,`cancel_error`)}finally{e.cancelInFlight=!1}e.timer===void 0&&!e.pollInFlight&&this.schedule(e,e.start.pollAfterMs)}}schedule(e,n){!this.isCurrent(e)||!e.start||(e.timer!==void 0&&clearTimeout(e.timer),e.timer=setTimeout(()=>{e.timer=void 0,this.isCurrent(e)&&this.poll(e)},t(n,{minMs:0})))}async requestPoll(e){let t=()=>e.owner.client.request(I(e.owner,`poll`),{requestId:e.requestId},{signal:e.controller.signal});if(e.owner.target.kind===`personal`)return{result:await t(),refreshError:null};if(!this.host.runExternalMutation)throw Error(`Shared GitHub configuration is unavailable.`);let n=await this.host.runExternalMutation(n=>{if(n!==e.owner.client)throw Error(`Connection changed before GitHub authorization was checked.`);return t()},{canDispatch:()=>this.isCurrent(e),dispatchError:`Access changed before GitHub authorization was checked.`,shouldRefresh:e=>e.status===`success`});if(!n.ok)throw Error(n.error);return{result:n.value,refreshError:n.refresh.ok?null:n.refresh.error}}async poll(e){if(!e.requestId||!e.start||!this.isCurrent(e))return;this.present(e,e.cancelTooLate?`finishing`:e.cancelError?`cancel_error`:`pending`),e.pollInFlight=!0,this.host.begin(e.owner);let t=!1;try{let{result:n,refreshError:r}=await this.requestPoll(e);if(!this.isCurrent(e))return;if(n.status===`pending`||n.status===`slow_down`||n.status===`network_error`){let t=e.cancelTooLate?`finishing`:e.cancelError?`cancel_error`:n.status===`network_error`?`network_error`:`pending`;this.present(e,t,n.status===`slow_down`),this.schedule(e,n.retryAfterMs);return}n.status===`success`?(this.host.applySuccess(e.owner,n,r),this.state={phase:`idle`},t=!0):this.state={phase:n.status},this.operation=null}catch(t){this.isCurrent(e)&&(this.operation=null,this.state={phase:`failed`,message:a(t)})}finally{e.pollInFlight=!1,this.host.finish(e.owner,t)}}}})))()}var V;function H(){return(H=e((()=>{j(),v(),d(),s(),o(),B(),R(),V=class{constructor(e){this.host=e,this.status=null,this.personal=null,this.system=null,this.loading=!1,this.busy=!1,this.error=null,this.statusReadable=!1,this.configurable=!1,this.authorizable=!1,this.tokenRevealed=!1,this.patVisible=!1,this.target=null,this.client=null,this.connected=!1,this.clientRevision=-1,this.requestRevision=0,this.displayedIdentityFingerprint=``,this.identityInitialized=!1,this.verificationQueued=!1,this.confirmationPending=!1,this.mutationOwner=null,this.mutationIdentityChanged=!1,this.selectedDraft=P(void 0),this.draftDirty=!1,this.configFingerprint=``,this.dispose=()=>{this.deviceAuthorization.retire(!0),this.requestRevision+=1,this.client=null,this.target=null,this.connected=!1,this.status=null,this.personal=null,this.system=null,this.loading=!1,this.busy=!1,this.mutationOwner=null,this.selectedDraft=P(void 0)},this.deviceAuthorization=new z({...e,isCurrent:e=>this.authorizable&&this.isCurrent(e),begin:e=>this.beginMutation(e),finish:(e,t)=>this.finishMutation(e,t),applySuccess:(e,t,n)=>{if(e.target.kind===`personal`&&`personal`in t)this.personal=t.personal;else if(e.target.kind===`shared`&&`githubStatus`in t)this.applyMutationStatus({...e,target:e.target},t.githubStatus,{...this.selectedDraft,token:``},n);else throw Error(`Gateway returned GitHub authorization for a different target.`)}})}get scope(){return this.target?.kind===`personal`?`personal`:this.target?.scope??`system`}get authorization(){return this.deviceAuthorization.state}get authorizationActive(){return this.deviceAuthorization.active}get connectionReady(){return this.connected&&this.client!==null}get draft(){return this.scope===`personal`?P(void 0):this.selectedDraft}queueVerification(){this.verificationQueued||this.confirmationPending||!this.statusReadable||!this.connectionReady||!this.target||this.authorizationActive||(this.verificationQueued=!0,queueMicrotask(()=>{this.verificationQueued=!1,this.verify()}))}sync(e){let t=this.client!==e.client||this.connected!==e.connected||this.clientRevision!==e.clientRevision,n=F(this.target)!==F(e.target),r=e.target?.kind===`personal`?`personal`:e.target?.scope??`system`,i=this.scope!==r,a=e.target?.kind===`shared`&&e.configurable,o=this.statusReadable!==e.statusReadable||this.configurable!==a||this.authorizable!==e.authorizable,s=t||n||i||o;s&&(this.deviceAuthorization.retire(!0),this.requestRevision+=1,this.mutationOwner=null,this.mutationIdentityChanged=!1),this.client=e.client,this.connected=e.connected,this.clientRevision=e.clientRevision,this.statusReadable=e.statusReadable,this.configurable=a,this.authorizable=e.authorizable,this.target=e.target?{...e.target}:null;let c=e.target?.kind===`shared`?l(e.target.config,e.target.agentId):null,u={system:c?.globalTools?.github,agent:c?.entry?.tools?.github},d=N(r===`personal`?null:{effective:u.agent??u.system,selectedScope:r,selected:u[r]}),f=this.identityInitialized&&this.displayedIdentityFingerprint!==d;this.displayedIdentityFingerprint=d,this.identityInitialized=!0;let p=this.mutationOwner,m=f&&p!==null&&this.busy&&this.isCurrent(p);m?this.mutationIdentityChanged=!0:f&&(this.requestRevision+=1,this.deviceAuthorization.retire(!0)),(s||f&&!m)&&(this.status=null,this.personal=null,this.system=null,this.error=null,this.loading=!1,this.busy=!1,this.tokenRevealed=!1,this.patVisible=!1,this.confirmationPending=!1);let h=r===`personal`?void 0:u[r],g=N(h);(t||n||i)&&(this.selectedDraft=P(h),this.draftDirty=!1,this.configFingerprint=g,t||n)||(!this.draftDirty&&this.configFingerprint!==g&&(this.selectedDraft=P(h),this.configFingerprint=g),f&&!m&&this.queueVerification())}showPatFallback(){this.configurable&&this.scope!==`personal`&&!this.authorizationActive&&(this.patVisible=!0,this.host.requestUpdate())}hidePatFallback(){this.busy||(this.patVisible=!1,this.tokenRevealed=!1,this.host.requestUpdate())}toggleTokenVisibility(){!this.configurable||this.scope===`personal`||(this.tokenRevealed=!this.tokenRevealed,this.host.requestUpdate())}setDraft(e,t){this.scope!==`personal`&&(this.selectedDraft={...this.selectedDraft,[e]:t},this.draftDirty=!0,this.host.requestUpdate())}captureRequest(){if(!this.client||!this.connected||!this.target)return null;let e=this.target;return{client:this.client,target:e.kind===`personal`?{...e}:{kind:`shared`,scope:e.scope,agentId:e.agentId},clientRevision:this.clientRevision,requestRevision:++this.requestRevision}}isCurrent(e){return this.client===e.client&&this.connected&&this.clientRevision===e.clientRevision&&this.requestRevision===e.requestRevision}async startAuthorization(){if(!this.authorizable||this.authorizationActive||this.busy||this.confirmationPending)return;let e=this.captureRequest();e&&(this.loading=!1,this.error=null,this.patVisible=!1,await this.deviceAuthorization.start(e))}cancelAuthorization(){return this.deviceAuthorization.cancel()}beginMutation(e){this.mutationOwner=e,this.mutationIdentityChanged=!1,this.loading=!1,this.busy=!0,this.error=null,this.host.requestUpdate()}finishMutation(e,t){if(this.mutationOwner!==e)return;let n=this.mutationIdentityChanged&&!t;this.mutationOwner=null,this.mutationIdentityChanged=!1,this.isCurrent(e)&&(this.busy=!1,this.host.requestUpdate(),n&&this.queueVerification())}async runMutation(e,t){this.beginMutation(e);let n=!1;try{n=await t()}catch(t){this.isCurrent(e)&&(this.error=a(t))}finally{this.finishMutation(e,n)}return n}acceptSharedStatus(e,t){if(t.agentId!==e.target.agentId||t.selectedScope!==e.target.scope||t.selected.scope!==e.target.scope)throw Error(`Gateway returned GitHub identity status for a different target.`);this.status=t,e.target.scope===`system`&&(this.system=t.selected.identity)}applyMutationStatus(e,t,n,r){this.isCurrent(e)&&(this.acceptSharedStatus(e,t),this.selectedDraft=n,this.draftDirty=!1,this.tokenRevealed=!1,this.patVisible=!1,this.error=r?`GitHub identity was updated, but its configuration refresh failed: ${r}`:null)}async verify(){if(!this.statusReadable||this.loading||this.busy||this.confirmationPending||this.authorizationActive)return;let e=this.captureRequest();if(e){this.loading=!0,this.error=null,this.host.requestUpdate();try{if(e.target.kind===`personal`){let t=await e.client.request(`users.github.status`,{});if(!this.isCurrent(e))return;this.personal=t.personal,this.system=t.system,t.personal.pending&&this.authorizable&&this.deviceAuthorization.restore(e,t.personal.pending)}else{let t=await e.client.request(`tools.github.status`,{agentId:e.target.agentId,selectedScope:e.target.scope});this.isCurrent(e)&&this.acceptSharedStatus({...e,target:e.target},t)}}catch(t){this.isCurrent(e)&&(this.error=a(t))}finally{this.isCurrent(e)&&(this.loading=!1,this.host.requestUpdate())}}}async disconnect(){if(this.target?.kind!==`personal`||!this.authorizable||this.busy||this.authorizationActive)return;let e=this.captureRequest();e&&await this.runMutation(e,async()=>(await e.client.request(`users.github.disconnect`,{}),this.isCurrent(e)?(this.personal=null,!0):!1))&&this.isCurrent(e)&&await this.verify()}async configure(){if(this.target?.kind!==`shared`||!this.configurable||this.busy||this.authorizationActive||this.confirmationPending)return;let e={...this.draft};if(!e.token.trim()){this.error=y(`agentTools.githubPasteToken`),this.host.requestUpdate();return}let t=this.captureRequest(),n=this.host.runExternalMutation;if(!t||t.target.kind!==`shared`||!n)return;let r={...t,target:t.target},i=e.name.trim(),a=e.email.trim();await this.runMutation(r,async()=>{let t=`github-setup-${c().replaceAll(`-`,``).toLowerCase()}`,o=!1;try{if(await r.client.request(`secrets.store.set`,{name:t,value:e.token,kind:`secret`,allowedHosts:[]}),o=!0,!this.isCurrent(r))return!1;let s=await this.runConfigureMutation(r,n,{scope:r.target.scope,agentId:r.target.agentId,mode:`managed`,secretName:t,...i||a?{gitAuthor:{...i?{name:i}:{},...a?{email:a}:{}}}:{}});if(!s.ok)throw Error(s.error);return o=!1,this.applyMutationStatus(r,s.value,{...e,token:``},s.refresh.ok?null:s.refresh.error),!0}finally{o&&await r.client.request(`secrets.store.delete`,{name:t}).catch(()=>void 0)}})}async inherit(){if(this.target?.kind!==`shared`||!this.configurable||this.busy||this.authorizationActive||this.confirmationPending)return;let e=this.captureRequest(),t=this.host.runExternalMutation;if(!e||e.target.kind!==`shared`||!t)return;let n={...e,target:e.target},r=n.target.scope;this.confirmationPending=!0;let i=!1;try{i=await A({title:y(r===`agent`?`agentTools.githubUseSystemConfirmTitle`:`agentTools.githubUseNativeConfirmTitle`),message:y(r===`agent`?`agentTools.githubUseSystemConfirmMessage`:`agentTools.githubUseNativeConfirmMessage`),confirmLabel:y(r===`agent`?`agentTools.githubUseSystemNewRuns`:`agentTools.githubUseNativeNewRuns`)})}finally{this.isCurrent(n)&&(this.confirmationPending=!1)}!i||!this.isCurrent(n)||!this.configurable||this.busy||this.authorizationActive||await this.runMutation(n,async()=>{let e=await this.runConfigureMutation(n,t,{scope:r,agentId:n.target.agentId,mode:`inherit`});if(!e.ok)throw Error(e.error);return this.isCurrent(n)?(this.applyMutationStatus(n,e.value,{token:``,name:``,email:``},e.refresh.ok?null:e.refresh.error),!0):!1})}runConfigureMutation(e,t,n){return t(t=>{if(t!==e.client)throw Error(`Connection changed before the GitHub identity update started.`);return t.request(`tools.github.configure`,n)},{canDispatch:()=>this.isCurrent(e)&&this.configurable,dispatchError:`Access changed before the GitHub identity update started.`})}}})))()}function U(e){let t=e?Y[e.credentialState]:null;return D({kind:t?.kind??`muted`,label:y(t?t.label:`githubConnections.notLoaded`)})}function W(e){if(!e)return h;let t=[e.gitAuthor.name,e.gitAuthor.email].filter(Boolean).join(` · `);return m`<details class="settings-row settings-row--stacked">
    <summary class="settings-row__title">${y(`githubConnections.details`)}</summary>
    <div class="settings-subrows">
      ${T({title:y(`agentTools.githubEffectiveAuthor`),control:M(t||y(`agentTools.githubAuthorUnset`))})}
      ${T({title:y(`agentTools.githubEffectiveCredential`),control:M(y(X[e.credentialKind]))})}
      ${e.credentialKind===`managed-oauth`?m`
              ${T({title:y(`agentTools.githubEffectiveAccessExpiry`),control:M(e.accessExpiresAtMs?f(e.accessExpiresAtMs):y(`common.na`))})}
              ${T({title:y(`agentTools.githubEffectiveRefresh`),control:M(y(Z[e.refreshState]))})}
              ${T({title:y(`agentTools.githubEffectiveScopes`),control:M(e.oauthScopes.join(`, `)||y(`common.none`))})}
            `:h}
    </div>
  </details>`}function G(e){let t=e.authorization;if(!e.connectionReady)return T({title:y(`agentTools.githubConnection`),control:D({kind:`muted`,label:y(`agentTools.githubDisconnected`)})});if(!e.statusReadable)return T({title:D({kind:`danger`,label:y(`agentTools.githubAccessRequired`)}),description:y(`agentTools.githubReadRequired`)});if(!e.authorizable)return T({title:D({kind:`warn`,label:y(`agentTools.githubAccessRequired`)}),description:y(`agentTools.githubAdminRequired`)});if(t.phase===`starting`||t.phase===`cancelling`&&!(`userCode`in t))return T({title:y(`agentTools.githubAuthorization`),control:m`
        ${D({kind:`accent`,label:t.phase===`cancelling`?y(`agentTools.githubCancelling`):y(`agentTools.githubStarting`)})}
        ${t.phase===`starting`?m`<button
                class="btn btn--sm"
                @click=${()=>void e.cancelAuthorization()}
              >
                ${y(`common.cancel`)}
              </button>`:h}
      `});if(`userCode`in t){let n=y(`agentTools.githubCopyCode`),r=y(t.phase===`pending`&&t.slowedDown?`agentTools.githubSlowDown`:Q[t.phase]);return m`
      ${T({title:y(`agentTools.githubAuthorization`),description:t.phase===`cancel_error`?t.message?`${y(`agentTools.githubCancelFailedHint`)} ${t.message}`:y(`agentTools.githubCancelFailedHint`):y(`agentTools.githubAuthorizationHint`),control:D({kind:t.phase===`network_error`||t.phase===`cancel_error`?`warn`:`accent`,label:r})})}
      ${T({title:y(`agentTools.githubDeviceCode`),description:y(`agentTools.githubDeviceCodeHint`),control:m`
          <code class="settings-row__value settings-row__value--mono github-device-code"
            >${t.userCode}</code
          >
          <button
            type="button"
            class="btn btn--sm"
            @click=${e=>void b(e,t.userCode,n)}
          >
            ${_.copy}
            <span data-copy-label>${n}</span>
          </button>
        `})}
      ${T({title:y(`agentTools.githubExpires`),control:M(f(t.displayExpiresAtMs,{dateStyle:`medium`,timeStyle:`short`}))})}
      <div class="settings-row settings-row--actions">
        <div class="settings-row__control">
          <a
            class="btn primary"
            href=${t.verificationUri}
            target=${w}
            rel=${S()}
          >
            ${y(`agentTools.githubOpen`)}
          </a>
          ${t.phase===`cancelling`||t.phase===`finishing`?h:m`<button
                  type="button"
                  class="btn"
                  @click=${()=>void e.cancelAuthorization()}
                >
                  ${t.phase===`cancel_error`?y(`agentTools.githubRetryCancel`):y(`common.cancel`)}
                </button>`}
        </div>
      </div>
    `}if(e.patVisible)return h;let n=m`<button
    class="btn primary"
    @click=${()=>void e.startAuthorization()}
  >
    ${y(`githubConnections.continue`)}
  </button>`,r=e.scope===`personal`?h:m`<button class="btn" @click=${()=>e.showPatFallback()}>
          ${y(`agentTools.githubUsePat`)}
        </button>`;if(t.phase===`access_denied`||t.phase===`expired`||t.phase===`incorrect_device_code`||t.phase===`failed`){let e=t.phase===`expired`?y(`agentTools.githubExpired`):t.phase===`access_denied`?y(`agentTools.githubDenied`):t.phase===`incorrect_device_code`?y(`agentTools.githubIncorrectCode`):t.message??y(`agentTools.githubAuthorizationFailed`);return T({title:D({kind:`danger`,label:y(`agentTools.githubAuthorizationFailed`)}),description:i(e),control:m`${n}${r}`})}return m`
    ${T({title:y(`agentTools.githubAuthorization`),description:y(`agentTools.githubConnectHint`),control:n})}
    ${e.scope===`personal`?h:T({title:y(`agentTools.githubPatFallback`),description:y(`agentTools.githubPatFallbackHint`),control:r})}
  `}function K(e,t){return e?T({title:y(`agentTools.githubErrorTitle`),description:m`<span role="alert">${i(e)}</span>`,control:t}):h}function q(e){let t=e.draft,n=e.busy||!e.configurable||e.authorizationActive,r=(r,i)=>T({title:i,control:m` <input
        class="settings-input"
        aria-label=${i}
        autocomplete="off"
        .value=${t[r]}
        ?disabled=${n}
        @input=${t=>{t.currentTarget instanceof HTMLInputElement&&e.setDraft(r,t.currentTarget.value)}}
      />`});return m`
    ${G(e)}
    ${e.patVisible?m`
            <div class="settings-subrows">
              ${T({title:y(`agentTools.githubToken`),description:y(`agentTools.githubTokenDesc`),control:k({ariaLabel:y(`agentTools.githubToken`),value:t.token,visible:e.tokenRevealed,disabled:n,showLabel:y(`configForm.revealValue`),hideLabel:y(`configForm.hideValue`),toggleLabel:y(`agentTools.githubTokenToggle`),onInput:t=>e.setDraft(`token`,t),onToggle:()=>e.toggleTokenVisibility()})})}
              ${r(`name`,y(`agentTools.githubAuthorName`))}
              ${r(`email`,y(`agentTools.githubAuthorEmail`))}
              <div class="settings-row settings-row--actions">
                <div class="settings-row__control">
                  <button
                    class="btn"
                    ?disabled=${e.busy}
                    @click=${()=>e.hidePatFallback()}
                  >
                    ${y(`common.cancel`)}
                  </button>
                  <button
                    class="btn primary"
                    ?disabled=${n}
                    @click=${()=>void e.configure()}
                  >
                    ${e.busy?y(`common.saving`):y(`agentTools.githubConfigure`)}
                  </button>
                </div>
              </div>
            </div>
          `:h}
  `}function J(e,t){let n=e.status?.effective??null;return O({title:y(`githubConnections.agentTitle`),actions:e.statusReadable?m`<button
            class="btn btn--sm"
            ?disabled=${e.loading||e.busy||e.authorizationActive}
            @click=${()=>void e.verify()}
          >
            ${y(`agentTools.githubVerify`)}
          </button>`:void 0},m`
      ${T({title:n?.account?`@${n.account.login}`:y(`agentTools.githubNoAccount`),description:n?.source===`agent-override`?y(`githubConnections.agentOverride`):y(`githubConnections.system`),control:m`${U(n)}<button
            class="btn btn--sm"
            @click=${t}
          >
            ${y(`githubConnections.manageCommon`)}
          </button>`})}
      ${K(e.error)}
      ${e.configurable?m`<details class="settings-row settings-row--stacked">
              <summary class="settings-row__title">
                ${y(`githubConnections.advancedOverride`)}
              </summary>
              <div class="settings-subrows">
                ${T({title:y(`githubConnections.agentOverride`),description:e.status?.selected.configured?y(`agentTools.githubConfiguredHere`):y(`agentTools.githubInheritedHere`)})}
                ${q(e)}
                ${e.status?.selected.configured?T({title:y(`agentTools.githubUseSystemNewRuns`),description:y(`agentTools.githubAgentMutationHint`),control:m`<button
                          class="btn"
                          ?disabled=${e.busy||e.authorizationActive}
                          @click=${()=>void e.inherit()}
                        >
                          ${y(`agentTools.githubUseSystemNewRuns`)}
                        </button>`}):h}
              </div>
            </details>`:h}
      ${W(n)}
    `)}var Y,X,Z,Q;function $(){return($=e((()=>{p(),C(),g(),E(),v(),x(),s(),u(),Y={available:{kind:`ok`,label:`agentTools.githubStateVerified`},unverified:{kind:`warn`,label:`agentTools.githubStateUnverified`},rate_limited:{kind:`warn`,label:`agentTools.githubStateRateLimited`},unavailable:{kind:`danger`,label:`agentTools.githubStateUnavailable`},configured_unavailable:{kind:`danger`,label:`agentTools.githubStateConfiguredUnavailable`}},X={native:`agentTools.githubKindNative`,"managed-pat":`agentTools.githubKindPat`,"managed-oauth":`agentTools.githubKindOAuth`},Z={available:`agentTools.githubRefreshAvailable`,expired:`agentTools.githubRefreshExpired`,unavailable:`agentTools.githubRefreshUnavailable`,refreshing:`agentTools.githubRefreshRefreshing`,failed:`agentTools.githubRefreshFailed`,not_applicable:`common.na`},Q={code:`agentTools.githubCodeReady`,pending:`agentTools.githubWaiting`,cancelling:`agentTools.githubCancelling`,finishing:`agentTools.githubFinishing`,cancel_error:`agentTools.githubCancelFailed`,network_error:`agentTools.githubNetworkRetry`}})))()}export{U as a,H as c,W as i,K as n,J as o,q as r,V as s,$ as t};
//# sourceMappingURL=github-identity-view-JCyvr1oP.js.map