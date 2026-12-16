import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{kn as t,or as n,zi as r}from"./control-ui-foundation-M1OpanaA.js";import{cc as i,fl as a,fs as o,lc as s,ul as c,us as l,vr as u,yr as d}from"./control-ui-core-D2lsfrpx.js";import{G as f,K as p,Q as ee,Y as m,it as h}from"./lit-runtime-CHxyeUhy.js";import{En as g,_,fn as te,g as ne}from"./control-ui-core-Dt2sK6xA.js";import{cn as v,rn as re}from"./control-ui-core-BgobXtG8.js";import{Hr as y,Vr as b}from"./control-ui-boot-shared-B3N5J7_O.js";import{n as x,r as S}from"./gateway-runtime-B3Pn-lFn.js";import{At as C,Dt as w,Et as T,Ft as ie,It as ae,Lt as E,Ot as oe,Ut as D,Vt as O,Wt as k,_n as A,gn as j,zt as M}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as N,t as P}from"./settings-workspace-BrhS_ik_.js";import{n as F,t as I}from"./gateway-page-controller-5V_f4InG.js";function L(e){let n=t(e.cloudWorkers)?e.cloudWorkers:null;return t(n?.profiles)?n.profiles:{}}function R(e){return t(e.settings)?e.settings:{}}function z(e,t){return r(e[t])??``}function B(e){return e?Object.entries(L(e)).flatMap(([e,n])=>{if(!t(n))return[];let i=R(n);return[{id:e,providerId:r(n.provider)??``,install:n.install===`npm`?`npm`:`bundle`,backend:z(i,`provider`),machineClass:z(i,`class`),ttl:z(i,`ttl`),idleTimeout:z(i,`idleTimeout`),setup:z(i,`setup`),desktop:i.desktop===!0,binary:z(i,`binary`)}]}).toSorted((e,t)=>e.id.localeCompare(t.id)):[]}function V(e){return{id:e?.id??``,backend:e?.backend??``,machineClass:e?.machineClass??``,ttl:e?.ttl||`8h`,idleTimeout:e?.idleTimeout||`45m`,setup:e?.setup??``,desktop:e?.desktop??!1,binary:e?.binary??``}}function H(e,t,n){let r=e.id.trim();if(!K.test(r)||r!==e.id)return`profileId`;if(!n&&Object.hasOwn(t,r))return`profileExists`;if(n&&!Object.hasOwn(t,n))return`profileMissing`;if(!e.backend.trim())return`backend`;let i=e.machineClass.trim();if(!i||i.length>128)return`machineClass`;if(!q.test(e.ttl.trim()))return`ttl`;if(!q.test(e.idleTimeout.trim()))return`idleTimeout`;let a=e.binary.trim();return a&&!a.startsWith(`/`)&&!J.test(a)?`binary`:null}function U(e,n,i){let a=L(e),o=H(n,a,i);if(o)return{error:o};let s=i??n.id,c=t(a[s])?a[s]:{},l=R(c);if(i&&(r(c.provider)!==`crabbox`||!z(l,`class`)))return{error:`profileMissing`};let u={...l,provider:n.backend.trim(),class:n.machineClass.trim(),ttl:n.ttl.trim(),idleTimeout:n.idleTimeout.trim(),setup:n.setup.trim()||null,...n.setup.trim()||!Array.isArray(l.setupEnv)||l.setupEnv.length===0?{}:{setupEnv:null},desktop:n.desktop?!0:null,binary:n.binary.trim()||null},d={...c,provider:r(c.provider)??`crabbox`,install:c.install===`npm`?`npm`:`bundle`,settings:u};return{patch:{cloudWorkers:{profiles:{...a,[s]:d}}}}}function W(e,n){let r=L(e);if(!Object.hasOwn(r,n))return{error:`profileMissing`};let i=t(e.cloudWorkers)?e.cloudWorkers:null,a=t(i?.projectProfiles)?i.projectProfiles:{},o=Object.fromEntries(Object.entries(a).filter(([,e])=>e===n).map(([e])=>[e,null]));return{patch:{cloudWorkers:{profiles:{...r,[n]:null},...Object.keys(o).length>0?{projectProfiles:o}:{}}}}}function G(e,t,n){return n?t.has(e)?`advertised`:`restart-required`:`loading`}var K,q,J;function Y(){return(Y=e((()=>{K=/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/u,q=/^(?=.*[1-9])\+?(?:(?:\d+(?:\.\d*)?|\.\d+)(?:ns|us|µs|μs|ms|s|m|h))+$/u,J=/^[A-Za-z]:[\\/]/u})))()}function X(e){let t=e.currentTarget;return t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement?t.value:``}var Z,Q;function $(){return($=e((()=>{y(),f(),ee(),te(),_(),j(),T(),P(),re(),i(),o(),S(),F(),a(),d(),Y(),Z=`https://docs.openclaw.ai/gateway/cloud-workers`,Q=class extends c{constructor(...e){super(...e),this.advertisedProfileIds=new Set,this.catalogLoaded=!1,this.catalogLoading=!1,this.catalogError=null,this.editor=null,this.draft=V(),this.formError=null,this.notice=null,this.busyProfileId=null,this.gateway=new I(this,{getGateway:()=>this.context?.gateway,invalidateRequests:()=>this.resetGatewayState(),onSnapshot:e=>{e.initial&&this.resetGatewayState()},ensureInitialData:()=>void this.loadCatalog()}),this.subscriptions=new u(this).effect(()=>this.context?.runtimeConfig,e=>(e.ensureLoaded(),e.subscribe(()=>this.requestUpdate())))}disconnectedCallback(){this.subscriptions.clear(),super.disconnectedCallback()}resetGatewayState(){this.busyProfileId=null,this.advertisedProfileIds=new Set,this.catalogLoaded=!1,this.catalogLoading=!1,this.catalogError=null}async loadCatalog(){if(this.catalogLoading||this.catalogLoaded)return;let e=this.gateway.capture();if(!e||!x(this.gateway.snapshot,`environments.list`,`operator.admin`)){this.catalogLoaded=!0;return}this.catalogLoading=!0,this.catalogError=null;try{let t=await e.client.request(`environments.list`,{});if(!this.gateway.isCurrent(e))return;this.advertisedProfileIds=new Set((t.profiles??[]).map(e=>e.id)),this.catalogLoaded=!0}catch(t){this.gateway.isCurrent(e)&&(this.catalogError=l(t),this.catalogLoaded=!0)}finally{this.gateway.isCurrent(e)&&(this.catalogLoading=!1)}}editableConfig(){return s(this.context?.runtimeConfig.state.configSnapshot)}profiles(){return B(this.editableConfig())}hasManageAccess(){return x(this.gateway.snapshot,`config.patch`,`operator.admin`)}canManage(){let e=this.context?.runtimeConfig.state;return!!(this.hasManageAccess()&&e?.configSnapshot?.hash&&!e.configLoading&&!e.configSaving&&this.busyProfileId===null)}openAdd(){this.canManage()&&(this.editor={kind:`add`},this.draft=V(),this.formError=null,this.notice=null)}openEdit(e){if(this.canManage()){if(e.providerId!==`crabbox`||!e.machineClass){this.context.navigate(`advanced`,{search:`?section=cloudWorkers`});return}this.editor={kind:`edit`,profileId:e.id},this.draft=V(e),this.formError=null,this.notice=null}}closeEditor(){this.busyProfileId===null&&(this.editor=null,this.formError=null)}patchDraft(e){this.draft={...this.draft,...e},this.formError=null}errorText(e){return v(`cloudWorkersPage.errors.${e}`)}async saveProfile(e){let t=this.gateway.capture(),n=this.context.runtimeConfig,r=this.editor?.kind===`edit`?this.editor.profileId:null,i=this.editableConfig();if(!t||!this.editor||!i||!this.canManage())return;let a=H(e,Object.fromEntries(this.profiles().map(e=>[e.id,!0])),r);if(a){this.formError=this.errorText(a);return}let o=r??e.id;this.busyProfileId=o,this.formError=null,this.notice=null;let s=()=>this.gateway.isCurrent(t)&&this.context.runtimeConfig===n;try{let t=await n.patchFromSnapshot(t=>{let n=U(t,e,r);return`error`in n?{error:this.errorText(n.error)}:{options:{raw:n.patch,note:`cloud workers: ${r?`update`:`add`} ${o}`,canDispatch:s}}});if(!s())return;if(!t){this.formError=n.state.lastError??v(`cloudWorkersPage.errors.saveFailed`);return}this.editor=null,this.notice=v(`labsPage.restartRequired`)}catch(e){s()&&(this.formError=l(e))}finally{s()&&(this.busyProfileId=null)}}async deleteProfile(e){let t=this.context.gateway,n=t.snapshot.client,r=t.connection.gatewayUrl,i=this.context.runtimeConfig;if(!this.canManage()||!await A({title:v(`cloudWorkersPage.deleteTitle`),message:v(`cloudWorkersPage.deleteConfirm`,{profile:e.id}),confirmLabel:v(`common.delete`),danger:!0}))return;let a=this.gateway.capture();if(!a||a.client!==n||this.context.gateway!==t||t.connection.gatewayUrl!==r||this.context.runtimeConfig!==i||!this.canManage()){this.formError=v(`cloudWorkersPage.errors.deleteFailed`);return}this.busyProfileId=e.id,this.formError=null,this.notice=null;let o=()=>this.gateway.isCurrent(a)&&this.context.runtimeConfig===i;try{let t=await i.patchFromSnapshot(t=>{let n=W(t,e.id);return`error`in n?{error:this.errorText(n.error)}:{options:{raw:n.patch,note:`cloud workers: delete ${e.id}`,canDispatch:o}}});if(!o())return;if(!t){this.formError=i.state.lastError??v(`cloudWorkersPage.errors.deleteFailed`);return}this.editor?.kind===`edit`&&this.editor.profileId===e.id&&(this.editor=null),this.notice=v(`labsPage.restartRequired`)}catch(e){o()&&(this.formError=l(e))}finally{o()&&(this.busyProfileId=null)}}profileDescription(e){return e.providerId===`crabbox`?[v(`cloudWorkersPage.backendFact`,{backend:e.backend||v(`common.unknown`)}),v(`cloudWorkersPage.classFact`,{value:e.machineClass||v(`common.unknown`)}),v(`cloudWorkersPage.ttlFact`,{value:e.ttl||v(`common.unknown`)}),v(`cloudWorkersPage.idleFact`,{value:e.idleTimeout||v(`common.unknown`)}),v(`cloudWorkersPage.desktopFact`,{value:e.desktop?v(`common.enabled`):v(`common.disabled`)})].join(` · `):v(`cloudWorkersPage.providerFact`,{provider:e.providerId||v(`common.unknown`)})}renderProfile(e){let t=G(e.id,this.advertisedProfileIds,this.catalogLoaded),n=O(t===`advertised`?{kind:`ok`,label:v(`cloudWorkersPage.advertised`)}:t===`restart-required`?{kind:`warn`,label:v(`cloudWorkersPage.restartRequired`)}:{kind:`muted`,label:v(`common.loading`)}),r=this.canManage();return E({title:m`<code>${e.id}</code>`,description:this.profileDescription(e),control:m`
        ${n}
        <button
          class="btn btn--sm"
          type="button"
          ?disabled=${!r}
          @click=${()=>this.openEdit(e)}
        >
          ${v(`cloudWorkersPage.editAction`)}
        </button>
        <button
          class="btn btn--sm danger"
          type="button"
          ?disabled=${!r}
          @click=${()=>void this.deleteProfile(e)}
        >
          ${v(`common.delete`)}
        </button>
      `})}renderEditor(){if(!this.editor)return p;let e=this.busyProfileId!==null,t=this.canManage(),n=this.editor.kind===`edit`;return M({title:v(n?`cloudWorkersPage.editProfile`:`cloudWorkersPage.addProfile`)},[E({title:v(`cloudWorkersPage.fields.profileId`),description:v(`cloudWorkersPage.fields.profileIdHelp`),control:n?k(this.draft.id,{mono:!0}):m`<input
                class="settings-input mono"
                aria-label=${v(`cloudWorkersPage.fields.profileId`)}
                autocomplete="off"
                spellcheck="false"
                .value=${this.draft.id}
                ?disabled=${e}
                @input=${e=>this.patchDraft({id:X(e)})}
              />`}),E({title:v(`cloudWorkersPage.fields.backend`),description:m`${v(`cloudWorkersPage.fields.backendHelp`)}
          ${w(Z,v(`cloudWorkersPage.providerList`))}`,control:m`<input
            class="settings-input mono"
            aria-label=${v(`cloudWorkersPage.fields.backend`)}
            placeholder=${v(`cloudWorkersPage.fields.backendPlaceholder`)}
            autocomplete="off"
            spellcheck="false"
            .value=${this.draft.backend}
            ?disabled=${e}
            @input=${e=>this.patchDraft({backend:X(e)})}
          />`}),E({title:v(`cloudWorkersPage.fields.machineClass`),description:v(`cloudWorkersPage.fields.machineClassHelp`),control:m`<input
            class="settings-input mono"
            aria-label=${v(`cloudWorkersPage.fields.machineClass`)}
            autocomplete="off"
            spellcheck="false"
            .value=${this.draft.machineClass}
            ?disabled=${e}
            @input=${e=>this.patchDraft({machineClass:X(e)})}
          />`}),E({title:v(`cloudWorkersPage.fields.ttl`),description:v(`cloudWorkersPage.fields.ttlHelp`),control:m`<input
            class="settings-input mono"
            aria-label=${v(`cloudWorkersPage.fields.ttl`)}
            placeholder=${v(`cloudWorkersPage.fields.ttlPlaceholder`)}
            autocomplete="off"
            spellcheck="false"
            .value=${this.draft.ttl}
            ?disabled=${e}
            @input=${e=>this.patchDraft({ttl:X(e)})}
          />`}),E({title:v(`cloudWorkersPage.fields.idleTimeout`),description:v(`cloudWorkersPage.fields.idleTimeoutHelp`),control:m`<input
            class="settings-input mono"
            aria-label=${v(`cloudWorkersPage.fields.idleTimeout`)}
            placeholder=${v(`cloudWorkersPage.fields.idleTimeoutPlaceholder`)}
            autocomplete="off"
            spellcheck="false"
            .value=${this.draft.idleTimeout}
            ?disabled=${e}
            @input=${e=>this.patchDraft({idleTimeout:X(e)})}
          />`}),E({title:v(`cloudWorkersPage.fields.setup`),description:v(`cloudWorkersPage.fields.setupHelp`),stacked:!0,control:m`<textarea
            class="settings-input mono"
            aria-label=${v(`cloudWorkersPage.fields.setup`)}
            placeholder=${v(`cloudWorkersPage.fields.setupPlaceholder`)}
            autocomplete="off"
            spellcheck="false"
            .value=${this.draft.setup}
            ?disabled=${e}
            @input=${e=>this.patchDraft({setup:X(e)})}
          ></textarea>`}),D({title:v(`cloudWorkersPage.fields.desktop`),description:v(`cloudWorkersPage.fields.desktopHelp`),checked:this.draft.desktop,disabled:e,onChange:e=>this.patchDraft({desktop:e})}),E({title:v(`cloudWorkersPage.fields.binary`),description:v(`cloudWorkersPage.fields.binaryHelp`),control:m`<input
            class="settings-input mono"
            aria-label=${v(`cloudWorkersPage.fields.binary`)}
            placeholder=${v(`cloudWorkersPage.fields.binaryPlaceholder`)}
            autocomplete="off"
            spellcheck="false"
            .value=${this.draft.binary}
            ?disabled=${e}
            @input=${e=>this.patchDraft({binary:X(e)})}
          />`}),...this.formError?[E({title:v(`cloudWorkersPage.errors.title`),description:m`<span role="alert">${this.formError}</span>`})]:[],E({title:v(`cloudWorkersPage.fields.actions`),description:v(`cloudWorkersPage.fields.actionsHelp`),control:m`
            <button
              class="btn primary"
              type="button"
              ?disabled=${!t}
              @click=${()=>void this.saveProfile(this.draft)}
            >
              ${v(e?`common.saving`:`common.save`)}
            </button>
            <button class="btn" type="button" ?disabled=${e} @click=${()=>this.closeEditor()}>
              ${v(`common.cancel`)}
            </button>
          `})])}render(){let e=this.profiles(),t=this.canManage()?m`<button class="btn btn--sm primary" type="button" @click=${()=>this.openAdd()}>
          ${v(`cloudWorkersPage.addProfile`)}
        </button>`:void 0,n=e.length?e.map(e=>this.renderProfile(e)):C(v(`cloudWorkersPage.empty`)),r=ie(m`
      ${this.hasManageAccess()?p:m`<div class="callout warning" role="note">
            ${v(`cloudWorkersPage.adminRequired`)}
          </div>`}
      ${this.catalogError?m`<div class="callout warning" role="status">
            ${v(`cloudWorkersPage.catalogFailed`,{error:this.catalogError})}
          </div>`:p}
      ${this.formError&&!this.editor?m`<div class="callout warning" role="alert">${this.formError}</div>`:p}
      ${this.notice?m`<div class="callout warning" role="status">${this.notice}</div>`:p}
      ${M({title:v(`cloudWorkersPage.sectionTitle`),description:v(`cloudWorkersPage.sectionDescription`),actions:t,count:e.length},n)}
      ${this.renderEditor()}
    `);return m`
      ${ae({title:g(`cloud-workers`),subtitle:m`${v(`cloudWorkersPage.intro`)} ${oe(Z)}`})}
      ${N(r)}
    `}},n([b({context:ne,subscribe:!0})],Q.prototype,`context`,void 0),n([h()],Q.prototype,`advertisedProfileIds`,void 0),n([h()],Q.prototype,`catalogLoaded`,void 0),n([h()],Q.prototype,`catalogLoading`,void 0),n([h()],Q.prototype,`catalogError`,void 0),n([h()],Q.prototype,`editor`,void 0),n([h()],Q.prototype,`draft`,void 0),n([h()],Q.prototype,`formError`,void 0),n([h()],Q.prototype,`notice`,void 0),n([h()],Q.prototype,`busyProfileId`,void 0),customElements.get(`openclaw-cloud-workers-page`)||customElements.define(`openclaw-cloud-workers-page`,Q)})))()}$();
//# sourceMappingURL=cloud-workers-page-DVAJqCk4.js.map