import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{di as t,fi as n,or as r}from"./control-ui-foundation-M1OpanaA.js";import{$c as i,Qc as a,Xc as o,cc as s,fl as c,fs as l,sc as u,ul as d,us as ee}from"./control-ui-core-D2lsfrpx.js";import{G as f,K as p,Q as m,Y as h,it as g}from"./lit-runtime-CHxyeUhy.js";import{B as te,En as ne,I as re,Kt as ie,Tn as ae,V as oe,Xt as se,Yt as ce,Zt as _,_ as v,fn as le,g as y}from"./control-ui-core-Dt2sK6xA.js";import{$t as ue,Qt as de,cn as b,rn as x}from"./control-ui-core-BgobXtG8.js";import{Dn as S,Hr as C,On as fe,Vr as w,kn as pe}from"./control-ui-boot-shared-B3N5J7_O.js";import{Bt as me,Pi as he,Ti as ge,Vt as _e,wi as ve,zt as ye}from"./control-ui-boot-shared-CyyQkA2b.js";import{N as be,j as xe}from"./control-ui-boot-shared-B9XsD0a0.js";import{At as T,Bt as Se,Et as E,Ft as D,Lt as O,Nt as Ce,Ot as we,Pt as k,Ut as Te,Vt as A,Wt as j,jt as M,zt as N}from"./control-ui-boot-chat-B8JMDgTB.js";import{a as P,r as F}from"./settings-targets-BR_04g6J.js";import{n as Ee,t as De}from"./settings-workspace-BrhS_ik_.js";import{a as Oe,c as ke,i as Ae,n as je,r as Me,s as I,t as Ne}from"./github-identity-view-CiZ4RZRS.js";function Pe(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<=0||t<=0)throw new U(`invalid-image`);let n=Math.min(e,t),r=Math.min(1,z/n);return{sourceEdge:n,sourceX:Math.max(0,Math.round((e-n)/2)),sourceY:Math.max(0,Math.round((t-n)/2)),edge:Math.max(1,Math.round(n*r))}}async function L(e){let t=URL.createObjectURL(e);try{let e=new Image;return e.decoding=`async`,e.src=t,await e.decode(),e}catch{throw new U(`invalid-image`)}finally{URL.revokeObjectURL(t)}}function R(e,t,n){return new Promise(r=>{e.toBlob(r,t,n)})}function Fe(e){let t=[];for(let n=0;n<e.length;n+=32768)t.push(String.fromCharCode(...e.subarray(n,n+32768)));return btoa(t.join(``))}async function Ie(e,t){if(e.size>B)throw new U(`too-large`);let n=new Uint8Array(await e.arrayBuffer()),r=Fe(n);if(r.length>V)throw new U(`too-large`);return{mime:t,avatarBase64:r,byteLength:n.byteLength}}async function Le(e){if(![`image/png`,`image/jpeg`,`image/webp`].includes(e.type))throw new U(`invalid-image`);if(e.size>H)throw new U(`source-too-large`);let t=await L(e),n=Pe(t.naturalWidth,t.naturalHeight),r=document.createElement(`canvas`);r.width=n.edge,r.height=n.edge;let i=r.getContext(`2d`);if(!i)throw new U(`invalid-image`);i.drawImage(t,n.sourceX,n.sourceY,n.sourceEdge,n.sourceEdge,0,0,n.edge,n.edge);let a=e.type===`image/webp`?`image/webp`:`image/png`,o=await R(r,a,a===`image/webp`?.9:void 0);if((!o||o.type!==a||o.size>B)&&(a=`image/webp`,o=await R(r,a,.82)),!o||o.type!==a)throw new U(`invalid-image`);return Ie(o,a)}var z,B,V,H,U;function W(){return(W=e((()=>{z=512,B=524288,V=7e5,H=10485760,U=class extends Error{constructor(e){super(e),this.code=e,this.name=`ProfileAvatarError`}}})))()}var G;function K(){return(K=e((()=>{C(),f(),m(),v(),_(),E(),x(),s(),c(),P(),ke(),Ne(),G=class extends d{constructor(...e){super(...e),this.purpose=`personal`,this.setupOpen=!1,this.snapshot=null,this.revision=0,this.canRead=!1,this.canAdmin=!1,this.profileId=null,this.subscriptions=[],this.personal=new I({requestUpdate:()=>this.requestUpdate()}),this.system=new I({requestUpdate:()=>this.requestUpdate(),runExternalMutation:(e,t)=>this.context.runtimeConfig.runExternalMutation(e,t)})}connectedCallback(){super.connectedCallback(),this.subscriptions=[this.context.gateway.subscribe(e=>this.applySnapshot(e)),this.context.agents.subscribe(()=>this.syncControllers()),this.context.runtimeConfig.subscribe(()=>this.syncControllers())],this.applySnapshot(this.context.gateway.snapshot)}disconnectedCallback(){for(let e of this.subscriptions)e();this.subscriptions=[],this.personal.dispose(),this.system.dispose(),this.snapshot=null,this.revision+=1,super.disconnectedCallback()}applySnapshot(e){let t=this.snapshot,n=!t||t.client!==e.client||t.phase!==e.phase||t.hello!==e.hello||this.profileId!==(e.selfUser?.id??null);this.snapshot=e,this.profileId=e.phase===`connected`?e.selfUser?.id??null:null,this.canRead=e.phase===`connected`&&!!e.hello?.auth&&ce(e.hello?.auth??null),this.canAdmin=this.canRead&&ie(e.hello?.auth??null),n&&(this.revision+=1,this.setupOpen=!1,this.purpose=this.profileId?`personal`:`system`),this.syncControllers(),this.canAdmin&&this.context.runtimeConfig.ensureLoaded()}syncControllers(){let e=this.snapshot;if(!e)return;let t={client:e.client,connected:e.phase===`connected`,clientRevision:this.revision};this.personal.sync({...t,target:this.profileId?{kind:`personal`,profileId:this.profileId}:null,statusReadable:this.canRead&&this.profileId!==null,authorizable:this.canRead&&this.profileId!==null,configurable:!1});let n=this.context.agents.state.agentsList?.defaultId;this.system.sync({...t,target:n?{kind:`shared`,scope:`system`,agentId:n,config:u(this.context.runtimeConfig.state)}:null,statusReadable:this.canAdmin,authorizable:this.canAdmin,configurable:this.canAdmin}),this.personal.statusReadable&&!this.personal.personal&&!this.personal.loading&&!this.personal.error&&this.personal.verify(),n&&this.canAdmin&&!this.system.status&&!this.system.loading&&!this.system.error&&this.system.verify(),this.requestUpdate()}get locked(){return this.personal.loading||this.system.loading||this.personal.authorizationActive||this.system.authorizationActive||this.personal.busy||this.system.busy}openSetup(e){this.locked||(e===`personal`?!this.profileId||!this.canRead:!this.canAdmin)||(this.purpose=e,this.setupOpen=!0)}render(){let e=this.personal.personal,t=this.system.status?.selected.identity??this.personal.system,n=this.purpose===`personal`?this.personal:this.system,r=this.setupOpen||this.personal.authorizationActive||this.system.authorizationActive,i=e?.state===`connected`,a=e?.state===`unavailable`||e?.refreshState===`expired`||e?.refreshState===`failed`,o=this.profileId?b(a?`githubConnections.reconnectRequired`:i?`githubConnections.connected`:e?`githubConnections.disconnected`:`githubConnections.notLoaded`):b(`githubConnections.signInRequired`);return h`<div id=${F.githubConnections}>
      ${N({title:b(`githubConnections.title`),description:b(`githubConnections.description`),actions:this.canRead&&(this.profileId||this.canAdmin)?h`<button
                    class="btn btn--sm"
                    ?disabled=${this.locked||!this.profileId&&!this.system.status}
                    @click=${()=>this.openSetup(this.profileId?`personal`:`system`)}
                  >
                    ${b(`agentTools.githubConnect`)}
                  </button>
                  <button
                    class="btn btn--sm"
                    ?disabled=${this.locked}
                    @click=${()=>{this.personal.verify(),this.system.verify()}}
                  >
                    ${b(`agentTools.githubVerify`)}
                  </button>`:void 0},h`
          <div data-github-connection="personal">
            ${O({title:b(`githubConnections.mine`),description:this.profileId?h`${e?.account?`@${e.account.login} · `:``}${b(`githubConnections.personalDescription`)}`:b(`githubConnections.unboundDescription`),control:h`${A({kind:a?`warn`:i?`ok`:`muted`,label:o})}
              ${this.profileId&&this.canRead?h`<button
                    class="btn btn--sm"
                    ?disabled=${this.locked}
                    @click=${()=>this.openSetup(`personal`)}
                  >
                    ${b(i?`githubConnections.changeMine`:`githubConnections.connectMine`)}
                  </button>`:p}`})}
          </div>
          <div data-github-connection="system">
            ${O({title:b(`githubConnections.system`),description:h`${t?.account?`@${t.account.login} · `:``}${b(`githubConnections.systemDescription`)}`,control:h`${Oe(t)}${this.canAdmin?h`<button
                    class="btn btn--sm"
                    ?disabled=${this.locked||!this.system.status}
                    @click=${()=>this.openSetup(`system`)}
                  >
                    ${b(`githubConnections.changeSystem`)}
                  </button>`:j(b(`githubConnections.adminManaged`))}`})}
          </div>
          ${je(this.personal.error??this.system.error,h`<button
              class="btn btn--sm"
              ?disabled=${this.locked}
              @click=${()=>{this.personal.verify(),this.system.verify()}}
            >
              ${b(`common.retry`)}
            </button>`)}
          ${r?h`<div class="settings-subrows" data-github-setup>
                ${O({title:b(`githubConnections.purpose`),control:this.profileId&&this.canAdmin&&this.system.status?Se({value:this.purpose,options:[{value:`personal`,label:b(`githubConnections.forMe`)},{value:`system`,label:b(`githubConnections.forSystem`)}],disabled:this.locked,ariaLabel:b(`githubConnections.purpose`),onChange:e=>this.openSetup(e)}):j(this.purpose===`personal`?b(`githubConnections.forMe`):b(`githubConnections.forSystem`))})}
                ${Me(n)}
                ${this.locked?p:O({title:b(`githubConnections.purposeHint`),control:h`<button
                        class="btn btn--sm"
                        @click=${()=>{this.setupOpen=!1,n.hidePatFallback()}}
                      >
                        ${b(`common.close`)}
                      </button>`})}
              </div>`:p}
          <details class="settings-row settings-row--stacked">
            <summary class="settings-row__title">${b(`githubConnections.usage`)}</summary>
            <div class="settings-row__desc">${b(`githubConnections.usageDescription`)}</div>
            ${Ae(t)}
          </details>
          ${this.canAdmin&&this.system.status?.selected.configured?O({title:b(`agentTools.githubUseNativeNewRuns`),description:b(`agentTools.githubSystemMutationHint`),control:h`<button
                  class="btn btn--sm"
                  ?disabled=${this.locked}
                  @click=${()=>void this.system.inherit()}
                >
                  ${b(`agentTools.githubUseNativeNewRuns`)}
                </button>`}):p}
        `)}
      ${this.profileId&&this.canRead&&e&&e.state!==`disconnected`?N({danger:!0},O({title:b(`githubConnections.disconnectMine`),description:b(`githubConnections.disconnectDescription`),control:h`<button
                class="btn btn--sm"
                ?disabled=${this.locked}
                @click=${()=>void this.personal.disconnect()}
              >
                ${b(`githubConnections.disconnectMine`)}
              </button>`})):p}
    </div>`}},r([w({context:y,subscribe:!1})],G.prototype,`context`,void 0),r([g()],G.prototype,`purpose`,void 0),r([g()],G.prototype,`setupOpen`,void 0),customElements.get(`openclaw-github-connections`)||customElements.define(`openclaw-github-connections`,G)})))()}function Re(e,t){return{id:e.id,name:e.displayName??void 0,email:e.emails[0],avatarUrl:t??void 0,watchedSessions:[]}}function ze(e){let t=e.profile.displayName??``,n=e.displayName.trim()!==t,r=e.profile.emails.join(`, `),i=e.profile.githubIdentity;return h`<div id=${F.identity}>
    ${N({title:b(`profilePage.identity.title`),description:b(`profilePage.identity.description`)},h`
        ${O({title:b(`profilePage.identity.avatar`),description:b(`profilePage.identity.avatarDescription`),control:h`
            <span class="identity-avatar-control">
              <openclaw-viewer-avatar
                .user=${Re(e.profile,e.avatarUrl)}
                variant="profile"
              ></openclaw-viewer-avatar>
              <button
                type="button"
                class="btn btn--sm"
                ?disabled=${e.busy!==null}
                @click=${e=>{let t=e.currentTarget,n=t instanceof HTMLButtonElement?t.nextElementSibling:null;n instanceof HTMLInputElement&&n.click()}}
              >
                ${e.busy===`avatar`?b(`profilePage.identity.processingAvatar`):b(`profilePage.identity.chooseAvatar`)}
              </button>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                ?disabled=${e.busy!==null}
                @change=${t=>{let n=t.currentTarget,r=n.files?.[0];n.value=``,r&&e.onAvatarSelect(r)}}
              />
            </span>
          `})}
        ${O({title:b(`profilePage.identity.displayName`),description:b(`profilePage.identity.displayNameDescription`),control:h`
            <form
              class="identity-name-control"
              @submit=${t=>{t.preventDefault(),e.onSaveDisplayName()}}
            >
              <input
                class="settings-input"
                type="text"
                maxlength="256"
                aria-label=${b(`profilePage.identity.displayName`)}
                .value=${e.displayName}
                ?disabled=${e.busy!==null}
                @input=${t=>e.onDisplayNameInput(t.currentTarget.value)}
              />
              <button
                type="submit"
                class="btn btn--sm"
                ?disabled=${e.busy!==null||!n}
              >
                ${e.busy===`display-name`?b(`common.saving`):b(`common.save`)}
              </button>
            </form>
          `})}
        ${O({title:b(`profilePage.identity.linkedEmails`),description:b(`profilePage.identity.linkedEmailsDescription`),control:r?j(r):p})}
        ${O({title:b(`profilePage.identity.githubAccount`),description:b(i?`profilePage.identity.githubAccountDescription`:`profilePage.identity.githubUnavailableDescription`),control:i?h`
                <a
                  class="settings-account"
                  href=${i.profileUrl}
                  target=${ye}
                  rel=${me()}
                >
                  <img class="settings-account__avatar" src=${i.avatarUrl} alt="" />
                  <span class="settings-row__value settings-row__value--mono"
                    >@${i.login}</span
                  >
                </a>
                ${A({kind:`ok`,label:b(`profilePage.identity.githubVerified`)})}
              `:A({kind:`muted`,label:b(`profilePage.identity.githubUnavailable`)})})}
        ${Te({title:b(`profilePage.identity.gitCoauthor`),description:b(i?`profilePage.identity.gitCoauthorDescription`:`profilePage.identity.gitCoauthorUnavailable`),checked:!!(i&&e.gitCoauthorEnabled),disabled:e.busy!==null||!i,onChange:e.onGitCoauthorChange})}
        ${e.error?h`<div class="settings-row identity-error" role="alert">
              <span class="settings-row__desc">${e.error}</span>
            </div>`:p}
      `)}
  </div>`}function q(){return(q=e((()=>{f(),E(),x(),he(),_e(),P()})))()}function J(e,t,r,i=``,a){let o=a??globalThis.location?.href;if(!o)return null;try{let a=new URL(o),s=new URL(e,a);if(s.protocol===`ws:`?s.protocol=`http:`:s.protocol===`wss:`&&(s.protocol=`https:`),![`http:`,`https:`].includes(s.protocol))return null;s.username=``,s.password=``;let c=s.origin===a.origin?n(i):``;return new URL(xe(t,r,c),s.origin).href}catch{return null}}function Y(){return(Y=e((()=>{t(),be()})))()}function X(e){return ee(e,b(`profilePage.identity.profileUnavailable`))}var Z,Q;function $(){return($=e((()=>{C(),f(),m(),fe(),le(),v(),te(),_(),ue(),E(),De(),x(),ge(),o(),l(),c(),P(),W(),K(),q(),Y(),Z=`https://docs.openclaw.ai/concepts/user-model`,Q=class extends d{constructor(...e){super(...e),this.selfUser=null,this.ownProfile=null,this.displayName=``,this.gitCoauthorEnabled=!0,this.identityLoading=!1,this.identityBusy=null,this.identityError=null,this.failedHeroAvatarUrl=null,this.client=null,this.connected=!1,this.canWrite=!1,this.heroAvatarAuthCandidates=[],this.heroAvatarAuthReady=!1,this.heroAvatarLoader=new ve(this),this.identityRequestId=0,this.subscriptions=[]}connectedCallback(){super.connectedCallback(),this.subscriptions=[this.context.gateway.subscribe(e=>this.applyGatewaySnapshot(e)),this.context.agents.subscribe(()=>this.requestUpdate()),this.context.agentIdentity.subscribe(()=>this.requestUpdate())],this.applyGatewaySnapshot(this.context.gateway.snapshot)}disconnectedCallback(){for(let e of this.subscriptions)e();this.subscriptions=[],this.identityRequestId+=1,this.heroAvatarAuthCandidates=[],this.heroAvatarAuthReady=!1,this.client=null,this.connected=!1,this.canWrite=!1,super.disconnectedCallback()}applyGatewaySnapshot(e){let t=oe({hello:e.hello,settings:{token:this.context.gateway.connection.token},password:this.context.gateway.connection.password});t.join(`\0`)!==this.heroAvatarAuthCandidates.join(`\0`)&&(this.heroAvatarAuthCandidates=t),this.heroAvatarAuthReady=!!(e.hello||this.context.gateway.connection.token.trim()||this.context.gateway.connection.password.trim());let n=e.client!==this.client,r=e.phase===`connected`,i=r&&se(e.hello?.auth??null),a=i!==this.canWrite,o=r!==this.connected,s=r?re({snapshotUser:e.selfUser}):null,c=s?.id!==this.selfUser?.id,l=n||o||c||a;this.client=e.client,this.connected=r,this.canWrite=i,this.selfUser=s,this.requestUpdate(),l&&(this.identityRequestId+=1,this.ownProfile=null,this.displayName=``,this.gitCoauthorEnabled=!0,this.identityLoading=!1,this.identityBusy=null,this.identityError=null),!(!r||!e.client)&&(s&&i&&l&&this.loadIdentity(),this.context.agents.ensureList().then(e=>{e&&this.context.agentIdentity.ensure([e.defaultId])}))}async loadIdentity(){let e=this.client;if(!e||!this.connected||!this.canWrite||this.identityLoading)return;let t=++this.identityRequestId,n=this.ownProfile,r=this.displayName,i=n!==null&&r.trim()!==(n.displayName??``);this.identityLoading=!0,this.identityError=null;try{let n=await e.request(`users.self`,{});if(t!==this.identityRequestId)return;let a=n?.profile;if(!a)return;if(this.ownProfile=a,this.displayName=i?r:a.displayName??``,this.gitCoauthorEnabled=!0,a.githubIdentity){let n=await e.request(`users.prefs.get`,{keys:[S]});if(t!==this.identityRequestId)return;this.gitCoauthorEnabled=n.status===`ok`&&pe(n.entries[`git.coauthor.enabled`])}}catch(e){t===this.identityRequestId&&(this.identityError=X(e))}finally{t===this.identityRequestId&&(this.identityLoading=!1)}}applyOwnProfile(e){this.ownProfile=e,this.displayName=e.displayName??``}async saveDisplayName(){let e=this.client,t=this.ownProfile;if(!e||!t||!this.canWrite||this.identityBusy||this.identityLoading)return;this.identityBusy=`display-name`,this.identityError=null;let n=this.identityRequestId,r=!1;try{let i=this.displayName.trim()||null,a=await e.request(`users.setDisplayName`,{profileId:t.id,displayName:i});if(e!==this.client||n!==this.identityRequestId)return;this.applyOwnProfile(a.profile),this.context.gateway.updateSelfUser?.({name:a.profile.displayName??void 0}),r=!0}catch(t){e===this.client&&n===this.identityRequestId&&(this.identityError=X(t))}finally{n===this.identityRequestId&&this.identityBusy===`display-name`&&(this.identityBusy=null)}r&&e===this.client&&n===this.identityRequestId&&this.loadIdentity()}async saveAvatar(e){let t=this.client,n=this.ownProfile;if(!t||!n||!this.canWrite||this.identityBusy||this.identityLoading)return;this.identityBusy=`avatar`,this.identityError=null;let r=this.identityRequestId,i=this.displayName,a=i.trim()!==(n.displayName??``),o=this.selfUser?.id===n.id?this.selfUser.avatarUrl:void 0,s=!1;try{let c=await Le(e);if(t!==this.client||r!==this.identityRequestId)return;let l=await t.request(`users.setAvatar`,{profileId:n.id,mime:c.mime,avatarBase64:c.avatarBase64});if(t!==this.client||r!==this.identityRequestId)return;this.ownProfile=l.profile,this.displayName=a?i:l.profile.displayName??``;let u=J(this.context.gateway.connection.gatewayUrl,l.profile.id,l.avatarRevision,this.context.resourceBasePath),d=this.selfUser?.id===l.profile.id&&this.selfUser.avatarUrl!==o;u&&!d&&this.context.gateway.updateSelfUser?.({avatarUrl:u}),s=!0}catch(e){t===this.client&&r===this.identityRequestId&&(this.identityError=e instanceof U?b(e.code===`too-large`?`profilePage.identity.avatarErrors.tooLarge`:e.code===`source-too-large`?`profilePage.identity.avatarErrors.sourceTooLarge`:`profilePage.identity.avatarErrors.invalid`):X(e))}finally{r===this.identityRequestId&&this.identityBusy===`avatar`&&(this.identityBusy=null)}s&&t===this.client&&r===this.identityRequestId&&this.loadIdentity()}async saveGitCoauthorPreference(e){let t=this.client,n=this.ownProfile;if(!t||!n?.githubIdentity||!this.canWrite||this.identityBusy||this.identityLoading)return;this.identityBusy=`git-coauthor`,this.identityError=null;let r=this.identityRequestId;try{let n=await t.request(`users.prefs.set`,{entries:{[S]:e}});if(t!==this.client||r!==this.identityRequestId)return;if(n.status!==`ok`)throw Error(b(`profilePage.identity.profileUnavailable`));this.gitCoauthorEnabled=e}catch(e){t===this.client&&r===this.identityRequestId&&(this.identityError=X(e))}finally{r===this.identityRequestId&&this.identityBusy===`git-coauthor`&&(this.identityBusy=null)}}renderIdentity(){if(!this.selfUser)return p;if(!this.canWrite)return h`<div id=${F.identity}>
        ${N({title:b(`profilePage.identity.title`)},T(b(`profilePage.identity.writeRequired`)))}
      </div>`;if(!this.ownProfile){let e=this.identityError?this.identityError:h`<div class="profile-identity-empty">
            <span>${b(`profilePage.identity.notSet`)}</span>
            <button type="button" class="btn btn--sm" @click=${()=>void this.loadIdentity()}>
              ${b(`profilePage.identity.setIdentity`)}
            </button>
          </div>`;return h`<div id=${F.identity}>
        ${N({title:b(`profilePage.identity.title`)},this.identityLoading?Ce({label:b(`profilePage.identity.loading`),rows:2}):T(e))}
      </div>`}let e=this.selfUser?.id===this.ownProfile.id&&this.selfUser.avatarUrl?this.selfUser.avatarUrl:J(this.context.gateway.connection.gatewayUrl,this.ownProfile.id,this.ownProfile.updatedAt,this.context.resourceBasePath);return ze({profile:this.ownProfile,avatarUrl:e,displayName:this.displayName,gitCoauthorEnabled:this.gitCoauthorEnabled,busy:this.identityLoading?`loading`:this.identityBusy,error:this.identityError,onDisplayNameInput:e=>{this.displayName=e},onSaveDisplayName:()=>void this.saveDisplayName(),onAvatarSelect:e=>void this.saveAvatar(e),onGitCoauthorChange:e=>void this.saveGitCoauthorPreference(e)})}refreshManually(){this.selfUser&&this.canWrite&&!this.identityBusy&&!this.identityLoading&&this.loadIdentity()}featuredAgent(){let e=this.context.agents.state.agentsList,t=e?.defaultId??`main`,n=e?.agents.find(e=>e.id===t)??{id:t},r=this.context.agentIdentity.get(t),o=a(n,r),s=i(r?.avatar)??i(n.identity?.emoji)??i(n.identity?.avatar);return{agentId:t,name:r?.name?.trim()||n.identity?.name?.trim()||n.name?.trim()||t,avatarUrl:o,textAvatar:s}}renderAvatar(e,t,n){let r=e?.startsWith(`/`)?this.heroAvatarAuthReady?this.heroAvatarLoader.resolve(e,this.heroAvatarAuthCandidates):null:e;return e&&e!==this.failedHeroAvatarUrl&&r?h`<img
          class="profile-hero__avatar-image"
          src=${r}
          alt=${n}
          @error=${()=>{this.failedHeroAvatarUrl=e}}
        />`:t?h`<span class="profile-hero__avatar-text">${t}</span>`:h`<span class="profile-hero__avatar-mascot" aria-hidden="true"
      >${de.lobster}</span
    >`}renderHero(){let{agentId:e,name:t,avatarUrl:n,textAvatar:r}=this.featuredAgent();return M(h`
      <section class="profile-hero">
        <div class="profile-hero__avatar">${this.renderAvatar(n,r,t)}</div>
        <div class="profile-hero__name">${t}</div>
        <div class="profile-hero__handle">
          <span>@${e}</span>
          <span class="profile-hero__badge">OpenClaw</span>
        </div>
      </section>
    `)}renderBody(){return!this.connected||!this.client?D(M(T(b(`profilePage.offline`)))):D(h`
      ${this.renderHero()} ${this.renderIdentity()}
      <openclaw-github-connections></openclaw-github-connections>
      ${M(k({title:b(`profilePage.usageStatistics`),description:b(`profilePage.usageStatisticsDescription`),onClick:()=>this.context.navigate(`usage`)}))}
    `)}render(){return this.heroAvatarLoader.withActiveRoutes(()=>this.renderContent())}renderContent(){return h`
      <section class="content-header">
        <div>
          <div class="page-title">${ne(`profile`)}</div>
          <div class="page-subtitle">
            ${ae(`profile`)} ${we(Z)}
          </div>
        </div>
        ${this.selfUser?h`<button
              class="btn profile-refresh"
              ?disabled=${this.identityLoading||this.identityBusy!==null}
              @click=${()=>this.refreshManually()}
            >
              ${this.identityLoading?b(`common.refreshing`):b(`common.refresh`)}
            </button>`:p}
      </section>
      ${Ee(this.renderBody())}
    `}},r([w({context:y,subscribe:!1})],Q.prototype,`context`,void 0),r([g()],Q.prototype,`selfUser`,void 0),r([g()],Q.prototype,`ownProfile`,void 0),r([g()],Q.prototype,`displayName`,void 0),r([g()],Q.prototype,`gitCoauthorEnabled`,void 0),r([g()],Q.prototype,`identityLoading`,void 0),r([g()],Q.prototype,`identityBusy`,void 0),r([g()],Q.prototype,`identityError`,void 0),r([g()],Q.prototype,`failedHeroAvatarUrl`,void 0),customElements.get(`openclaw-profile-page`)||customElements.define(`openclaw-profile-page`,Q)})))()}$();
//# sourceMappingURL=profile-page-CqqGNagn.js.map