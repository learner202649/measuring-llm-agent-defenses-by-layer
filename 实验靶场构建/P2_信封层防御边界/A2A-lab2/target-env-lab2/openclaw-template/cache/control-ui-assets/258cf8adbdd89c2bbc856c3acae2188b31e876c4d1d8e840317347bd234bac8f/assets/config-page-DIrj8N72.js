import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{En as t,Li as n,Qt as r,hn as i,kn as a,mn as o,or as s,wn as c,zi as l}from"./control-ui-foundation-M1OpanaA.js";import{$r as u,Bi as d,Bs as f,Cr as p,Cs as m,Ds as h,Es as g,Gi as _,Gn as ee,Gs as te,Hi as v,Kn as y,Ks as ne,Tr as re,U as ie,Wi as ae,Wn as oe,b as se,cc as b,ds as ce,ei as x,es as S,fl as C,fs as w,h as le,lc as ue,os as de,qn as fe,qs as pe,rs as me,sc as T,ts as he,ul as E,us as D,vr as ge,w as _e,x as ve,yr as O}from"./control-ui-core-D2lsfrpx.js";import{E as ye,G as k,K as A,O as be,Q as xe,Y as j,i as Se,it as M,n as Ce,ot as N}from"./lit-runtime-CHxyeUhy.js";import{$ as we,Ct as Te,Dt as Ee,E as De,En as Oe,G as ke,Hn as Ae,J as je,Jn as Me,K as Ne,Kt as Pe,Q as Fe,Qt as Ie,St as Le,T as Re,Tn as ze,W as Be,Xn as Ve,Xt as He,Z as Ue,Zt as We,_ as Ge,_t as Ke,a as qe,at as Je,b as Ye,bt as Xe,c as Ze,dt as Qe,fn as $e,ft as et,g as tt,gt as nt,ht as rt,i as it,it as at,l as ot,mt as st,n as ct,nt as lt,o as ut,pt as dt,q as P,s as ft,tt as pt,vt as mt,w as ht,wt as gt,x as _t,xt as vt,yt}from"./control-ui-core-Dt2sK6xA.js";import{$t as bt,Ot as xt,Qt as F,Xt as St,cn as I,dn as Ct,jt as wt,ln as Tt,on as Et,rn as L}from"./control-ui-core-BgobXtG8.js";import{Hr as Dt,Vr as Ot,_ as kt,g as At,h as jt,y as Mt}from"./control-ui-boot-shared-B3N5J7_O.js";import{a as Nt,n as Pt,r as Ft}from"./gateway-runtime-B3Pn-lFn.js";import{A as It,C as Lt,Ca as Rt,D as zt,E as Bt,F as Vt,Fn as Ht,In as Ut,N as Wt,O as Gt,P as Kt,S as qt,Sa as Jt,T as Yt,_t as Xt,br as Zt,ft as Qt,ga as $t,gt as en,ht as tn,j as nn,k as rn,mt as an,pt as on,va as sn,vt as cn,w as ln,wa as un,xa as dn,xr as fn,yt as pn}from"./control-ui-boot-shared-CyyQkA2b.js";import{Dt as mn,Et as hn,Jo as gn,Tt as _n,Xr as vn,kt as yn,qo as bn,wt as xn}from"./control-ui-boot-shared-CFTqIeXB.js";import{n as Sn,t as Cn}from"./en-settings-C-mW2XI3.js";import{At as wn,Bt as Tn,Dt as En,Et as R,Ft as Dn,G as On,It as kn,K as An,Lt as z,Nt as jn,Ot as Mn,Pt as Nn,Ut as B,Vt as V,Wt as H,in as Pn,jt as Fn,kt as U,nn as In,q as Ln,zt as W}from"./control-ui-boot-chat-B8JMDgTB.js";import{o as Rn,s as zn}from"./control-ui-boot-chat-Wt72k-LZ.js";import{i as Bn,n as Vn,t as Hn}from"./select-picker-CqA3Ew83.js";import{h as Un}from"./control-ui-boot-new-BAGqfv4I.js";import{_ as Wn,a as Gn,c as Kn,d as qn,f as Jn,g as Yn,l as Xn,m as Zn,n as Qn,o as $n,p as G,r as er,s as tr,t as nr}from"./setup-schema-HTXdTepD.js";import{a as rr,t as ir}from"./settings-targets-BR_04g6J.js";import{n as ar,t as or}from"./hub-tabs-BLAttFEK.js";import{n as sr,t as cr}from"./settings-workspace-BrhS_ik_.js";import{i as lr,n as ur,r as dr,t as fr}from"./memory-panel-hMn42OiZ.js";import{n as pr,t as mr}from"./model-picker-CohrEctW.js";import{a as hr,c as gr,d as _r,f as vr,h as yr,m as br,n as xr,p as Sr,s as Cr,t as wr}from"./config-form-BuWq4lhA.js";import{n as Tr,r as Er,t as Dr}from"./system-info-BvxtS24G.js";function Or(e){return B({title:I(`browserLinkPreferences.openInControlUi`),checked:e.enabled,onChange:e.onChange})}function kr(){return(kr=e((()=>{R(),L()})))()}var Ar,jr;function Mr(){return(Mr=e((()=>{w(),Ar={url:``,busy:!1,message:null,expanded:!1,focusToken:0},jr=class{constructor(e){this.publish=e,this.requestRevision=0,this.activationIntent={revision:0,theme:null},this.gatewayScope=``,this.serverSelectionRevision=0,this.state=Ar}get snapshot(){return this.state}connect(e,t){this.gatewayScope=e,this.serverSelectionRevision=this.selectionForScope(e,t)?.revision??0}synchronizeScope(e,t){this.gatewayScope&&e!==this.gatewayScope&&this.retireImport(),this.connect(e,t)}adoptSettings(e,t,n){let r=this.selectionForScope(this.gatewayScope,n),i=this.serverSelectionRevision!==(r?.revision??0);return this.serverSelectionRevision=r?.revision??0,t.customTheme?.importedAt===e.customTheme?.importedAt?(i&&this.recordActivation(r?.theme??null),t.theme!==e.theme&&this.recordActivation(t.theme),t):(this.retireImport(),t)}recordActivation(e){this.activationIntent={revision:this.activationIntent.revision+1,theme:e}}open(){this.update({expanded:!0,focusToken:this.state.focusToken+1})}setUrl(e){e!==this.state.url&&this.retireImport(),this.update({url:e,...this.state.message?.kind===`error`?{message:null}:{}})}retireForConfigMutation(e){this.state.busy&&(this.retireImport(),this.update({message:{kind:`error`,text:e}}))}async import(e){let t=this.blockedReason(e.config);if(t){this.update({expanded:!0,message:{kind:`error`,text:e.messages.blocked(t)}});return}let n=this.beginImport(),r=this.state.url;this.update({expanded:!0,busy:!0,message:null});try{let t=await e.load(r);if(!this.ownsImport(n))return;e.apply(t,!e.hasCustomTheme&&this.mayActivate(n)),this.update({url:``,message:{kind:`success`,text:e.messages.imported(t.label)}})}catch(e){if(!this.ownsImport(n))return;this.update({message:{kind:`error`,text:D(e)}})}finally{this.ownsImport(n)&&this.update({busy:!1})}}clear(e){this.retireImport(),e.apply(),this.update({expanded:!0,message:{kind:`success`,text:e.message}})}retireImport(){this.requestRevision+=1,this.state.busy&&this.update({busy:!1})}beginImport(){return this.requestRevision+=1,{requestRevision:this.requestRevision,activationRevision:this.activationIntent.revision}}ownsImport(e){return e.requestRevision===this.requestRevision}mayActivate(e){return e.activationRevision===this.activationIntent.revision||this.activationIntent.theme===`custom`}blockedReason(e){return e.connected&&(e.configLoading||!e.configSnapshot)?`loading`:e.configFormDirty||e.configSaving||e.configApplying||e.configAutoSaveStatus===`saving`?`unsaved`:null}update(e){this.state={...this.state,...e},this.publish(this.state)}selectionForScope(e,t){return t?.scope===e?t:null}}})))()}function Nr(e){let t=e.split(`/`).filter(Boolean),n=t.at(-1);return n&&(t.length===2&&t[0]===`themes`||t.length===3&&t[0]===`r`&&t[1]===`themes`)?(gt(n),n):null}function Pr(e){let t=l(e);if(!t)throw Error(`Paste a tweakcn theme link to import.`);let n=t.replace(/[.,;:]+$/,``);return mt.test(n)?`https://tweakcn.com/themes/${n}`:n.startsWith(`/themes/`)||n.startsWith(`/r/themes/`)?`https://tweakcn.com${n}`:/^(?:www\.)?tweakcn\.com\//i.test(n)?`https://${n}`:n.match(/https?:\/\/(?:www\.)?tweakcn\.com\/[^\s<>"')]+/i)?.[0]?.replace(/[.,;:]+$/,``)??n}function Fr(e){let t=Nr(e.pathname);if(t)return t;let n=e.searchParams.get(`theme`)??e.searchParams.get(`themeId`)??e.searchParams.get(`id`);if(n)return gt(n),n;throw Error(`Unsupported tweakcn link. Expected a theme share URL.`)}function Ir(e,t){let n=Le(e,t),r=n.toLowerCase();if(Yr.has(r)||Zr.test(n)||Xr.test(n))return n;throw Error(`Unsupported tweakcn token: ${t}`)}function Lr(e,t){return t===`font-sans`||t===`font-mono`?Te(e,t):Ir(e,t)}function K(e,t,n,r){let i=l(e[n]);if(i)return Lr(i,n);let a=l(t?.[n]);if(a)return Lr(a,n);if(r!=null)return n===`font-sans`||n===`font-mono`?Te(r,n):Le(r,n);throw Error(`tweakcn theme is missing required token: ${n}`)}function Rr(e,t,n){let r=e===`light`,i=r?`black`:`white`,a=K(t,n,`background`),o=K(t,n,`foreground`),s=K(t,n,`card`),c=K(t,n,`card-foreground`),l=K(t,n,`popover`),u=K(t,n,`popover-foreground`),d=K(t,n,`primary`),f=K(t,n,`primary-foreground`),p=K(t,n,`secondary`),m=K(t,n,`secondary-foreground`),h=K(t,n,`muted`),g=K(t,n,`muted-foreground`),_=K(t,n,`accent`),ee=K(t,n,`accent-foreground`),te=K(t,n,`destructive`),v=K(t,n,`destructive-foreground`),y=K(t,n,`border`),ne=K(t,n,`input`),re=K(t,n,`ring`),ie=K(t,n,`font-sans`,qr),ae=K(t,n,`font-mono`,Jr);return vt([[`bg`,a],[`bg-accent`,`color-mix(in srgb, var(--bg) 88%, var(--card) 12%)`],[`bg-elevated`,s],[`bg-hover`,`color-mix(in srgb, var(--muted) 68%, var(--bg) 32%)`],[`bg-muted`,h],[`bg-content`,`color-mix(in srgb, var(--bg) 92%, var(--card) 8%)`],[`card`,s],[`card-foreground`,c],[`card-highlight`,`color-mix(in srgb, var(--text) ${r?`3`:`5`}%, transparent)`],[`popover`,l],[`popover-foreground`,u],[`panel`,a],[`panel-strong`,s],[`panel-hover`,`color-mix(in srgb, var(--card) 76%, var(--muted) 24%)`],[`chrome`,`color-mix(in srgb, var(--bg) 96%, transparent)`],[`chrome-strong`,`color-mix(in srgb, var(--bg) 98%, transparent)`],[`text`,o],[`text-strong`,o],[`chat-text`,o],[`muted`,g],[`muted-strong`,`color-mix(in srgb, var(--muted) 84%, var(--text) 16%)`],[`muted-foreground`,g],[`border`,y],[`border-strong`,`color-mix(in srgb, var(--border) 72%, var(--text) 28%)`],[`border-hover`,`color-mix(in srgb, var(--border) 55%, var(--text) 45%)`],[`input`,ne],[`ring`,re],[`accent`,_],[`accent-hover`,`color-mix(in srgb, var(--accent) 82%, ${i} 18%)`],[`accent-muted`,_],[`accent-subtle`,`color-mix(in srgb, var(--accent) ${r?`10`:`16`}%, transparent)`],[`accent-foreground`,ee],[`accent-glow`,`color-mix(in srgb, var(--accent) ${r?`18`:`30`}%, transparent)`],[`primary`,d],[`primary-foreground`,f],[`secondary`,p],[`secondary-foreground`,m],[`accent-2`,d],[`accent-2-muted`,`color-mix(in srgb, var(--accent-2) 72%, transparent)`],[`accent-2-subtle`,`color-mix(in srgb, var(--accent-2) ${r?`8`:`12`}%, transparent)`],[`destructive`,te],[`destructive-foreground`,v],[`danger`,te],[`danger-muted`,`color-mix(in srgb, var(--danger) 75%, transparent)`],[`danger-subtle`,`color-mix(in srgb, var(--danger) ${r?`8`:`12`}%, transparent)`],[`focus`,`color-mix(in srgb, var(--ring) ${r?`14`:`22`}%, transparent)`],[`focus-ring`,`0 0 0 2px var(--bg), 0 0 0 3px color-mix(in srgb, var(--ring) ${r?`70`:`80`}%, transparent)`],[`focus-glow`,`0 0 0 2px var(--bg), 0 0 0 3px var(--ring), 0 0 16px var(--accent-glow)`],[`font-body`,ie],[`font-display`,ie],[`mono`,ae],[`grid-line`,`color-mix(in srgb, var(--text) ${r?`4`:`3`}%, transparent)`]])}function zr(e){let t=Pr(e),n;try{n=new URL(t)}catch{throw Error(`Paste a full tweakcn URL.`)}if(!Wr.has(n.hostname))throw Error(`Only tweakcn.com theme links are supported.`);let r=Fr(n);return{themeId:r,sourceUrl:`https://tweakcn.com/themes/${r}`,fetchUrl:`https://tweakcn.com/r/themes/${r}`}}function Br(e,t){let n=c(e),r=c(n?.cssVars),i=c(r?.light),a=c(r?.dark),o=r?.theme===void 0?void 0:c(r.theme);if(!n||!r||!i||!a||o===null)throw Error(`tweakcn returned an invalid theme payload.`);return{sourceUrl:t.sourceUrl,themeId:t.themeId,label:yt(l(n.name)),importedAt:new Date().toISOString(),light:Rr(`light`,i,o),dark:Rr(`dark`,a,o)}}function Vr(e){if(!e)return;let t;try{t=new URL(e)}catch{throw Error(`Unexpected tweakcn import response URL.`)}if(t.protocol!==`https:`||!Wr.has(t.hostname))throw Error(`Unexpected redirect during tweakcn import.`)}async function Hr(e){let t=await On(e,{maxBytes:Gr,tooLargeMessage:`tweakcn theme payload is too large.`,missingBodyMessage:`tweakcn returned an unreadable theme payload.`});try{return JSON.parse(t)}catch{throw Error(`tweakcn returned invalid JSON.`)}}async function Ur(e,t=fetch){let n=zr(e),r=new AbortController,i=setTimeout(()=>r.abort(),Kr);try{let e=await t(n.fetchUrl,{headers:{accept:`application/json`},redirect:`error`,signal:r.signal});if(Vr(e.url),!e.ok)throw Error(`tweakcn import failed (${e.status}).`);return Br(await Hr(e),n)}catch(e){throw r.signal.aborted?Error(`tweakcn import timed out.`,{cause:e}):e}finally{clearTimeout(i)}}var Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr;function Qr(){return(Qr=e((()=>{Xe(),Wr=new Set([`tweakcn.com`,`www.tweakcn.com`]),Gr=2e5,Kr=1e4,qr=`"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,Jr=`"JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, monospace`,Yr=new Set([`black`,`white`,`transparent`,`currentcolor`]),Xr=/^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([a-z0-9+\-.,/%\s]+\)$/i,Zr=/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i})))()}function $r(e){return/^[A-Za-z0-9._:/-]+$/.test(e)?e:`'${e.replaceAll(`'`,`'\\''`)}'`}function ei(e){switch(e){case`verify-off`:return I(`mcpPage.tlsVerifyOff`);case`mtls`:return I(`mcpPage.mtls`);default:return null}}var q;function ti(){return(ti=e((()=>{Dt(),k(),xe(),Ge(),We(),L(),b(),en(),w(),C(),O(),bt(),An(),R(),q=class extends E{constructor(...e){super(...e),this.pluginsHref=``,this.docsUrl=`https://docs.openclaw.ai/tools/mcp`,this.rows=null,this.busy=!1,this.message=null,this.formOpen=!1,this.subscriptions=new ge(this).effect(()=>this.context?.runtimeConfig,e=>(this.syncRows(),e.ensureLoaded().then(()=>this.syncRows()).catch(e=>{this.message={kind:`error`,text:D(e)}}),e.subscribe(()=>this.syncRows()))).effect(()=>this.context?.gateway,e=>e.subscribe(()=>this.requestUpdate()))}disconnectedCallback(){this.subscriptions.clear(),super.disconnectedCallback()}syncRows(){let e=this.context?.runtimeConfig.state.configSnapshot;this.rows=pn(ue(e))}mutationBlockedReason(){let e=this.context?.gateway;return e?.snapshot.phase===`connected`?Pe(e.snapshot.hello?.auth??null)?null:I(`mcpServers.adminRequired`):I(`mcpServers.connectRequired`)}canMutate(){return this.context!==void 0&&this.mutationBlockedReason()===null}async mutate(e){if(!this.context||!this.canMutate()||this.busy)return!1;this.busy=!0,this.message=null;let t=await cn(this.context.runtimeConfig,e);return this.busy=!1,t.ok?(this.syncRows(),this.message={kind:`success`,text:e.successText},!0):(this.message={kind:`error`,text:t.error},!1)}async addServer(e){let t=e.name.trim();if(!Qt.test(t)){this.message={kind:`error`,text:I(`mcpServers.nameInvalid`)};return}let n=Xt(e.target,e.transport);if(!n){this.message={kind:`error`,text:I(`mcpServers.targetInvalid`)};return}await this.mutate({buildPatch:e=>on(e,t,n),note:`mcp settings: add server ${t}`,successText:I(`mcpServers.addedSuccess`,{name:t})})&&(this.formOpen=!1)}async toggleServer(e,t){await this.mutate({buildPatch:n=>tn(n,e,t),note:`mcp settings: ${t?`enable`:`disable`} server ${e}`,successText:I(t?`mcpServers.enabledSuccess`:`mcpServers.disabledSuccess`,{name:e})})}async removeServer(e){await this.mutate({buildPatch:t=>an(t,e),note:`mcp settings: remove server ${e}`,successText:I(`mcpServers.removedSuccess`,{name:e})})}renderRow(e){let t=`openclaw mcp ${e.auth===`oauth`?`login`:`probe`} ${$r(e.name)}`,n=[e.transport,e.auth,e.toolFilter?I(`mcpPage.toolFilter`):null,e.parallel?I(`mcpPage.parallel`):null,ei(e.tls)].filter(e=>!!e),r=this.mutationBlockedReason(),i=this.busy||!this.canMutate();return j`
      <div class="settings-row mcp-server-row" data-mcp-name=${e.name}>
        <div class="settings-row__text">
          <span class="settings-row__title">${e.name}</span>
          <span class="settings-row__desc mcp-server-row__launch">
            ${e.target||I(`mcpServers.missingTransport`)}
          </span>
          <span class="settings-row__desc">${n.join(` · `)}</span>
        </div>
        <div class="settings-row__control">
          ${V({kind:e.enabled?`ok`:`muted`,label:e.enabled?I(`common.enabled`):I(`common.disabled`)})}
          <code>${t}</code>
          <button
            type="button"
            class="btn btn--sm"
            title=${r??``}
            ?disabled=${i}
            @click=${()=>void this.toggleServer(e.name,!e.enabled)}
          >
            ${this.busy?I(`mcpServers.working`):e.enabled?I(`mcpServers.disable`):I(`mcpServers.enable`)}
          </button>
          <button
            type="button"
            class="btn btn--sm btn--icon mcp-server-remove"
            aria-label=${I(`mcpServers.removeNamed`,{name:e.name})}
            title=${r??I(`mcpServers.removeNamed`,{name:e.name})}
            ?disabled=${i}
            @click=${()=>void this.removeServer(e.name)}
          >
            ${F.trash}
          </button>
        </div>
      </div>
    `}render(){let e=this.mutationBlockedReason(),t=this.rows,n=t?t.length===0?wn(j`
            ${I(`mcpPage.noServers`)} ${En(this.docsUrl,I(`mcpPage.setUpFirstServer`))}
          `):t.map(e=>this.renderRow(e)):jn({rows:2});return j`
      <div class="mcp-server-list">
        ${W({title:I(`mcpPage.configuredServers`),description:j`
              ${I(`mcpPage.runtimeHint`)} ${Mn(this.pluginsHref)}
            `,actions:j`
              <button
                type="button"
                class="btn btn--sm"
                title=${e??``}
                ?disabled=${this.busy||!this.canMutate()}
                @click=${()=>{this.formOpen=!this.formOpen,this.formOpen&&(this.message=null)}}
              >
                <span aria-hidden="true">${F.plus}</span>
                ${I(`mcpServers.add`)}
              </button>
            `},j`
            ${this.formOpen?Ln({busy:this.busy,disabled:!this.canMutate(),blockedReason:e,onSubmit:e=>void this.addServer(e),onCancel:()=>{this.formOpen=!1}}):A}
            ${this.message?j`<div
                  class="mcp-server-message mcp-server-message--${this.message.kind}"
                  role=${this.message.kind===`error`?`alert`:`status`}
                >
                  ${this.message.text}
                </div>`:A}
            ${n}
          `)}
      </div>
    `}},s([Ot({context:tt,subscribe:!0})],q.prototype,`context`,void 0),s([N()],q.prototype,`pluginsHref`,void 0),s([N()],q.prototype,`docsUrl`,void 0),s([M()],q.prototype,`rows`,void 0),s([M()],q.prototype,`busy`,void 0),s([M()],q.prototype,`message`,void 0),s([M()],q.prototype,`formOpen`,void 0),customElements.get(`openclaw-mcp-servers-card`)||customElements.define(`openclaw-mcp-servers-card`,q)})))()}function ni(e){let t=pn(e.configObject)??[],n=t.filter(e=>e.enabled).length,r=t.filter(e=>e.auth===`oauth`).length,i=t.filter(e=>e.toolFilter).length;return j`
    <section class="mcp-page">
      <div class="settings-page">
        <section class="settings-section mcp-page__summary">
          <div class="settings-section__header">
            <h2 class="settings-section__heading">${I(`mcpPage.servers`)}</h2>
          </div>
          <div class="settings-group">
            ${z({title:I(`mcpPage.servers`),control:H(t.length)})}
            ${z({title:I(`common.enabled`),control:H(n)})}
            ${z({title:I(`mcpPage.oauth`),control:H(r)})}
            ${z({title:I(`mcpPage.filtered`),control:H(i)})}
          </div>
        </section>

        <section class="settings-section">
          <div class="settings-section__header">
            <h2 class="settings-section__heading">${I(`mcpPage.operatorCommands`)}</h2>
          </div>
          <p class="settings-section__desc">${I(`mcpPage.operatorCommandsHint`)}</p>
          <div class="settings-group">
            <div class="settings-row settings-row--stacked">
              <div class="mcp-command-card__grid">
                <code>openclaw mcp status --verbose</code>
                <code>openclaw mcp doctor --probe</code>
                <code>openclaw mcp login &lt;name&gt;</code>
                <code>openclaw mcp reload</code>
              </div>
            </div>
          </div>
        </section>

        <openclaw-mcp-servers-card
          .pluginsHref=${e.pluginsHref}
          .docsUrl=${ri}
        ></openclaw-mcp-servers-card>
      </div>

      ${e.editor}
    </section>
  `}var ri;function ii(){return(ii=e((()=>{k(),ti(),R(),L(),en(),ri=`https://docs.openclaw.ai/tools/mcp`})))()}var ai;function oi(){return(oi=e((()=>{k(),xe(),C(),fr(),ai=class extends E{constructor(...e){super(...e),this.agentId=null}render(){return j`
      ${this.agentId?j`<openclaw-agent-memory-panel .agentId=${this.agentId}></openclaw-agent-memory-panel>`:A}
    `}},s([N()],ai.prototype,`agentId`,void 0),customElements.get(`openclaw-memory-dreaming`)||customElements.define(`openclaw-memory-dreaming`,ai)})))()}function si(e,t){return`${t}:${e.path}:${e.startLine}:${e.endLine}`}function ci(e){let t=e.path.replaceAll(`\\`,`/`),n=!t.startsWith(`/`)&&!t.startsWith(`sessions/`)&&!/^[a-zA-Z]:\//.test(t)&&t.split(`/`).every(e=>e&&e!==`.`&&e!==`..`),r=t===`MEMORY.md`||t.startsWith(`memory/`);return e.source===`memory`&&n&&r}function li(e,t){let n=e.split(/\r?\n/),r=Math.max(0,t.startLine-1),i=Math.min(n.length,t.endLine),a=n.slice(0,r),o=n.slice(r,i),s=n.slice(i);return j`<pre class="memory-memories__file" tabindex="0"><span
      >${a.join(`
`)}${a.length?`
`:``}</span
    ><mark data-memory-match="true">${o.join(`
`)}</mark
    ><span>${s.length?`\n${s.join(`
`)}`:``}</span></pre>`}var J;function ui(){return(ui=e((()=>{k(),xe(),L(),w(),C(),J=class extends E{constructor(...e){super(...e),this.client=null,this.connected=!1,this.methodAdvertised=!0,this.agentId=null,this.query=``,this.searchState={kind:`idle`},this.openResultKey=null,this.details=new Map,this.searchRequest=null,this.detailRequests=new Map}updated(e){(e.has(`agentId`)||e.has(`client`)||e.has(`connected`)||e.has(`methodAdvertised`))&&this.resetSearch()}resetSearch(){this.searchRequest=null,this.detailRequests.clear(),this.query=``,this.searchState={kind:`idle`},this.openResultKey=null,this.details=new Map}async search(e){let t=e.trim(),n=this.connected?this.client:null,r=this.agentId;if(!t||!n||!r||!this.methodAdvertised)return;let i={client:n,agentId:r,query:t};this.searchRequest=i,this.query=t,this.searchState={kind:`loading`,query:t},this.openResultKey=null,this.details=new Map,this.detailRequests.clear();try{let e=await n.request(`memory.search`,{query:t,agentId:r});if(this.searchRequest!==i||this.agentId!==r||this.client!==n)return;this.searchState={kind:`ready`,query:t,...e}}catch(e){if(this.searchRequest!==i||this.agentId!==r||this.client!==n)return;this.searchState={kind:`error`,query:t,message:D(e)}}}toggleResult(e,t){let n=si(e,t);if(this.openResultKey===n){this.openResultKey=null;return}this.openResultKey=n,this.details.has(n)||this.loadDetail(n,e)}async loadDetail(e,t){let n=this.connected?this.client:null,r=this.agentId;if(!n||!r)return;let i={client:n,agentId:r,path:t.path};this.detailRequests.set(e,i),this.details=new Map(this.details).set(e,{kind:`loading`});try{let a=await n.request(`agents.workspace.get`,{agentId:r,path:t.path});if(this.detailRequests.get(e)!==i||this.agentId!==r)return;let o=a.file.encoding===`utf8`?{kind:`ready`,content:a.file.content}:{kind:`error`,message:I(`memoryPage.memories.fileUnsupported`)};this.details=new Map(this.details).set(e,o)}catch(t){if(this.detailRequests.get(e)!==i||this.agentId!==r)return;this.details=new Map(this.details).set(e,{kind:`error`,message:D(t)})}finally{this.detailRequests.get(e)===i&&this.detailRequests.delete(e)}}renderDetail(e,t,n){if(this.openResultKey!==e)return A;let r=this.details.get(e);return j`<div id=${t} class="memory-memories__detail">
      ${!r||r.kind===`loading`?j`<p role="status">${I(`memoryPage.memories.fileLoading`)}</p>`:r.kind===`error`?j`<p class="memory-memories__detail-error" role="alert">
              ${I(`memoryPage.memories.fileError`,{message:r.message})}
            </p>`:li(r.content,n)}
    </div>`}renderResults(e){let t=e.searchMode===`hybrid`?I(`memoryPage.memories.hybridSearch`):I(`memoryPage.memories.keywordSearch`);return j`
      <div class="memory-memories__results-heading">
        <span>${I(`memoryPage.memories.results`,{count:String(e.results.length)})}</span>
        <span class="memory-memories__mode">${t}</span>
      </div>
      ${e.results.length===0?j`<p class="memory-memories__state">
            ${I(`memoryPage.memories.empty`,{query:e.query})}
          </p>`:j`<div class="settings-group memory-memories__results">
            ${e.results.map((e,t)=>{let n=si(e,t),r=this.openResultKey===n,i=ci(e),a=`memory-detail-${t}`,o=j`
                <span class="settings-row__text">
                  <span class="settings-row__title">${e.snippet}</span>
                  <span class="settings-row__desc memory-memories__path"
                    >${e.path} ·
                    ${I(`memoryPage.memories.lineRange`,{start:String(e.startLine),end:String(e.endLine)})}</span
                  >
                </span>
                <span class="settings-row__control memory-memories__meta">
                  <span class="memory-memories__source"
                    >${I(e.source===`sessions`?`memoryPage.memories.sourceSessions`:`memoryPage.memories.sourceMemory`)}</span
                  >
                  <span
                    >${I(`memoryPage.memories.score`,{score:e.score.toFixed(2)})}</span
                  >
                </span>
              `;return j`<article class="memory-memories__result">
                ${i?j`<button
                      type="button"
                      class="settings-row settings-row--nav"
                      aria-expanded=${String(r)}
                      aria-controls=${a}
                      @click=${()=>this.toggleResult(e,t)}
                    >
                      ${o}
                    </button>`:j`<div class="settings-row">${o}</div>`}
                ${i?this.renderDetail(n,a,e):A}
              </article>`})}
          </div>`}
    `}renderSearchState(){switch(this.searchState.kind){case`loading`:return j`<p class="memory-memories__state" role="status">
          ${I(`memoryPage.memories.searching`)}
        </p>`;case`error`:{let e=this.searchState;return j`<div class="memory-memories__state" role="alert">
          <p>${I(`memoryPage.memories.error`,{message:e.message})}</p>
          <button class="btn btn--sm" @click=${()=>void this.search(e.query)}>
            ${I(`memoryPage.memories.retry`)}
          </button>
        </div>`}case`ready`:return this.renderResults(this.searchState);default:return j`<p class="memory-memories__state">${I(`memoryPage.memories.idle`)}</p>`}}render(){return j`<div class="settings-page memory-memories">
      ${this.methodAdvertised?j`<form
              class="memory-memories__search"
              role="search"
              @submit=${e=>{e.preventDefault(),this.search(this.query)}}
            >
              <label class="settings-control__sr-label" for="memory-search-input"
                >${I(`memoryPage.memories.searchLabel`)}</label
              >
              <input
                id="memory-search-input"
                type="search"
                class="settings-input"
                .value=${this.query}
                placeholder=${I(`memoryPage.memories.searchPlaceholder`)}
                @input=${e=>{this.query=e.currentTarget.value}}
              />
              <button
                class="btn btn--sm primary"
                type="submit"
                ?disabled=${!this.connected||!this.agentId||!this.query.trim()||this.searchState.kind===`loading`}
              >
                ${I(`memoryPage.memories.searchButton`)}
              </button>
            </form>
            ${this.renderSearchState()}`:j`<p class="memory-memories__unavailable">
            ${I(`memoryPage.memories.gatewayUpdateRequired`)}
          </p>`}
    </div>`}},s([N({attribute:!1})],J.prototype,`client`,void 0),s([N({type:Boolean})],J.prototype,`connected`,void 0),s([N({type:Boolean})],J.prototype,`methodAdvertised`,void 0),s([N()],J.prototype,`agentId`,void 0),s([M()],J.prototype,`query`,void 0),s([M()],J.prototype,`searchState`,void 0),s([M()],J.prototype,`openResultKey`,void 0),s([M()],J.prototype,`details`,void 0),customElements.get(`openclaw-memory-memories`)||customElements.define(`openclaw-memory-memories`,J)})))()}function di(e,t){return[`plugins`,`entries`,e,`config`,`dreaming`,...t]}function fi(e){let t=c(e?.agents),n=c(t?.defaults)?.userTimezone;return typeof n==`string`&&n.trim()?n.trim():null}function pi(){return(pi=e((()=>{})))()}function mi(e,t){let n=e;for(let[e,r]of t.entries()){if(!n)return;let i=n[r];if(e===t.length-1)return i;n=c(i)}}function hi(e,t){let n=e;for(let[e,r]of t.entries()){if(!n||!Object.hasOwn(n,r))return!1;if(e===t.length-1)return!0;n=c(n[r])}return!1}function gi(e){return Ei.find(t=>t===e)??Di}function _i(e){let t=mi(e,[`execution`,`defaults`,`model`]);return typeof t==`string`&&t.trim()?t.trim():I(`memoryPage.dreaming.model.default`)}function vi(e,t){let n=Number(e);return!Number.isFinite(n)||n<t.min||t.integer&&!Number.isInteger(n)||t.max!==void 0&&n>t.max?null:n}function yi(e,t){let n=mi(e.dreaming,t.path),r=hi(e.dreaming,t.path),i=t.kind===`toggle`?t.fallback?I(`common.enabled`):I(`common.disabled`):t.kind===`number`?String(t.defaultValue):t.path[0]===`timezone`?e.timezoneDefault??I(`memoryPage.dreaming.timezone.default`):t.path[0]===`model`?_i(e.dreaming):t.defaultValue?t.defaultValue:t.defaultLabelKey?I(t.defaultLabelKey):``,a=U(i,r);if(t.kind===`toggle`)return B({title:I(t.labelKey),description:j`${I(t.helpKey)} ${a}`,checked:typeof n==`boolean`?n:t.fallback,disabled:e.disabled,onChange:n=>e.onPatch(t.path,n)});let o=t.kind===`number`?typeof n==`number`?String(n):``:typeof n==`string`?n:``,s=t.kind===`number`?t.bounds:null;if(t.kind===`text`&&t.path[0]===`model`){let n=sn(i);return z({title:I(t.labelKey),description:j`${I(t.helpKey)} ${a}`,control:pr({label:I(t.labelKey),value:o,options:[{value:``,label:i,...n?{provider:n}:{}}],disabled:e.disabled,custom:{label:I(`cron.form.customModel`),placeholder:t.placeholderKey?I(t.placeholderKey):``,commit:`change`},onChange:n=>e.onPatch(t.path,n.trim()||void 0)})})}return z({title:I(t.labelKey),description:j`${I(t.helpKey)} ${a}`,control:j`
      <input
        class="settings-input"
        type=${t.kind===`number`?`number`:`text`}
        min=${s?String(s.min):A}
        max=${s?.max===void 0?A:String(s.max)}
        step=${s?s.integer?`1`:`any`:A}
        spellcheck="false"
        aria-label=${I(t.labelKey)}
        ?disabled=${e.disabled}
        .value=${o}
        placeholder=${i}
        @change=${n=>{let r=n.currentTarget,i=r.value.trim();if(!i){e.onPatch(t.path,void 0);return}if(s){let n=vi(i,s);if(n===null){r.value=o;return}e.onPatch(t.path,n);return}e.onPatch(t.path,i)}}
      />
    `})}function bi(e){let t=gi(mi(e.dreaming,[`storage`,`mode`])),n=U(I(`memoryPage.dreaming.storage.modes.separate`),hi(e.dreaming,[`storage`,`mode`]));return j`
    ${W({title:I(`memoryPage.dreaming.schedule.title`),description:I(`memoryPage.dreaming.schedule.description`)},wi.map(t=>yi(e,t)))}
    ${W({title:I(`memoryPage.dreaming.storage.title`),description:I(`memoryPage.dreaming.storage.description`)},j`
        ${z({title:I(`memoryPage.dreaming.storage.modeLabel`),description:j`
            ${I(`memoryPage.dreaming.storage.modeHelp`)} ${n}
          `,stacked:!0,control:Tn({value:t,options:Ei.map(e=>({value:e,label:I(`memoryPage.dreaming.storage.modes.${e}`)})),ariaLabel:I(`memoryPage.dreaming.storage.modeLabel`),disabled:e.disabled,onChange:t=>e.onPatch([`storage`,`mode`],t)})})}
        ${yi(e,{kind:`toggle`,path:[`storage`,`separateReports`],labelKey:`memoryPage.dreaming.storage.separateReportsLabel`,helpKey:`memoryPage.dreaming.storage.separateReportsHelp`,fallback:!1})}
      `)}
    ${Ti.map(t=>W({title:I(t.titleKey),description:I(t.descriptionKey)},t.fields.map(t=>yi(e,t))))}
  `}function xi(e){return W({title:I(`memoryPage.dreaming.unsupported.title`)},z({title:I(`memoryPage.dreaming.unsupported.rowTitle`),description:I(`memoryPage.dreaming.unsupported.description`,{plugin:e})}))}var Y,Si,Ci,wi,Ti,Ei,Di;function Oi(){return(Oi=e((()=>{k(),mr(),$t(),R(),L(),Y={integer:!0,min:0},Si={integer:!0,min:1},Ci={integer:!1,min:0,max:1},wi=[{kind:`text`,path:[`frequency`],labelKey:`memoryPage.dreaming.frequency.label`,helpKey:`memoryPage.dreaming.frequency.help`,placeholderKey:`memoryPage.dreaming.frequency.placeholder`,defaultValue:`0 3 * * *`},{kind:`text`,path:[`timezone`],labelKey:`memoryPage.dreaming.timezone.label`,helpKey:`memoryPage.dreaming.timezone.help`,placeholderKey:`memoryPage.dreaming.timezone.placeholder`},{kind:`text`,path:[`model`],labelKey:`memoryPage.dreaming.model.label`,helpKey:`memoryPage.dreaming.model.help`,placeholderKey:`memoryPage.dreaming.model.placeholder`,defaultLabelKey:`memoryPage.dreaming.model.default`},{kind:`toggle`,path:[`verboseLogging`],labelKey:`memoryPage.dreaming.verboseLogging.label`,helpKey:`memoryPage.dreaming.verboseLogging.help`,fallback:!1}],Ti=[{titleKey:`memoryPage.dreaming.phases.light.title`,descriptionKey:`memoryPage.dreaming.phases.light.description`,fields:[{kind:`toggle`,path:[`phases`,`light`,`enabled`],labelKey:`memoryPage.dreaming.phaseFields.enabled`,helpKey:`memoryPage.dreaming.phaseFields.enabledHelp`,fallback:!0},{kind:`number`,path:[`phases`,`light`,`lookbackDays`],labelKey:`memoryPage.dreaming.phaseFields.lookbackDays`,helpKey:`memoryPage.dreaming.phaseFields.lookbackDaysHelp`,bounds:Y,defaultValue:2},{kind:`number`,path:[`phases`,`light`,`limit`],labelKey:`memoryPage.dreaming.phaseFields.limit`,helpKey:`memoryPage.dreaming.phaseFields.limitHelp`,bounds:Y,defaultValue:100},{kind:`number`,path:[`phases`,`light`,`dedupeSimilarity`],labelKey:`memoryPage.dreaming.phaseFields.dedupeSimilarity`,helpKey:`memoryPage.dreaming.phaseFields.dedupeSimilarityHelp`,bounds:Ci,defaultValue:.9}]},{titleKey:`memoryPage.dreaming.phases.deep.title`,descriptionKey:`memoryPage.dreaming.phases.deep.description`,fields:[{kind:`toggle`,path:[`phases`,`deep`,`enabled`],labelKey:`memoryPage.dreaming.phaseFields.enabled`,helpKey:`memoryPage.dreaming.phaseFields.enabledHelp`,fallback:!0},{kind:`number`,path:[`phases`,`deep`,`limit`],labelKey:`memoryPage.dreaming.phaseFields.limit`,helpKey:`memoryPage.dreaming.phaseFields.limitHelp`,bounds:Y,defaultValue:10},{kind:`number`,path:[`phases`,`deep`,`minScore`],labelKey:`memoryPage.dreaming.phaseFields.minScore`,helpKey:`memoryPage.dreaming.phaseFields.minScoreHelp`,bounds:Ci,defaultValue:.75},{kind:`number`,path:[`phases`,`deep`,`minRecallCount`],labelKey:`memoryPage.dreaming.phaseFields.minRecallCount`,helpKey:`memoryPage.dreaming.phaseFields.minRecallCountHelp`,bounds:Y,defaultValue:3},{kind:`number`,path:[`phases`,`deep`,`minUniqueQueries`],labelKey:`memoryPage.dreaming.phaseFields.minUniqueQueries`,helpKey:`memoryPage.dreaming.phaseFields.minUniqueQueriesHelp`,bounds:Y,defaultValue:3},{kind:`number`,path:[`phases`,`deep`,`recencyHalfLifeDays`],labelKey:`memoryPage.dreaming.phaseFields.recencyHalfLifeDays`,helpKey:`memoryPage.dreaming.phaseFields.recencyHalfLifeDaysHelp`,bounds:Y,defaultValue:14},{kind:`number`,path:[`phases`,`deep`,`maxAgeDays`],labelKey:`memoryPage.dreaming.phaseFields.maxAgeDays`,helpKey:`memoryPage.dreaming.phaseFields.maxAgeDaysHelp`,bounds:Si,defaultValue:30},{kind:`number`,path:[`phases`,`deep`,`maxPromotedSnippetTokens`],labelKey:`memoryPage.dreaming.phaseFields.maxPromotedSnippetTokens`,helpKey:`memoryPage.dreaming.phaseFields.maxPromotedSnippetTokensHelp`,bounds:Si,defaultValue:160}]},{titleKey:`memoryPage.dreaming.phases.rem.title`,descriptionKey:`memoryPage.dreaming.phases.rem.description`,fields:[{kind:`toggle`,path:[`phases`,`rem`,`enabled`],labelKey:`memoryPage.dreaming.phaseFields.enabled`,helpKey:`memoryPage.dreaming.phaseFields.enabledHelp`,fallback:!0},{kind:`number`,path:[`phases`,`rem`,`lookbackDays`],labelKey:`memoryPage.dreaming.phaseFields.lookbackDays`,helpKey:`memoryPage.dreaming.phaseFields.lookbackDaysHelp`,bounds:Y,defaultValue:7},{kind:`number`,path:[`phases`,`rem`,`limit`],labelKey:`memoryPage.dreaming.phaseFields.limit`,helpKey:`memoryPage.dreaming.phaseFields.limitHelp`,bounds:Y,defaultValue:10},{kind:`number`,path:[`phases`,`rem`,`minPatternStrength`],labelKey:`memoryPage.dreaming.phaseFields.minPatternStrength`,helpKey:`memoryPage.dreaming.phaseFields.minPatternStrengthHelp`,bounds:Ci,defaultValue:.75}]}],Ei=[`inline`,`separate`,`both`],Di=`separate`})))()}function ki(e){return!e.embedding.ok&&e.embedding.checked!==!1}function Ai(e){return e.provider===`none`?I(`memoryPage.overview.hero.keywordSearch`):I(`memoryPage.overview.hero.hybridSearch`)}function ji(e){let t=G(e.engineSelection),n=e.engineSelection.kind===`off`||e.engineDisabled,r=e.status.kind===`ready`?e.status.payload:null,i=e.status.kind===`error`||r!==null&&ki(r),a=Lt(fn(e.agentId??`memory`)),o=n?I(`memoryPage.overview.hero.hibernating`):e.status.kind===`loading`||e.status.kind===`idle`?I(`memoryPage.overview.hero.waking`):I(i?`memoryPage.overview.hero.needsAttention`:`memoryPage.overview.hero.awake`),s=n?I(e.engineDisabled?`memoryPage.overview.hero.disabledDescription`:`memoryPage.overview.hero.offDescription`):e.status.kind===`error`?e.status.message:r?ki(r)?r.embedding.error??I(`memoryPage.overview.health.unavailable`):I(`memoryPage.overview.hero.activeDescription`,{engine:t??I(`common.unknown`),mode:Ai(r)}):I(`memoryPage.overview.hero.loadingDescription`),c=n?{sleeping:!0}:i?{grumpy:!0,standalone:!0}:r?{reading:!0,standalone:!0}:{standalone:!0};return j`
    <section class="memory-overview__hero ${n?`memory-overview__hero--sleeping`:``}">
      <div class="memory-overview__lobster" style=${Yt(a)}>
        ${Bt(a,c)}
      </div>
      <div class="memory-overview__hero-copy">
        <h2>${o}</h2>
        <p class=${i?`memory-overview__hero-error`:``}>${s}</p>
        <div class="memory-overview__hero-actions">
          ${n?j`<button class="btn btn--sm" @click=${()=>e.onNavigate(`settings`)}>
                ${I(`memoryPage.overview.hero.openSettings`)}
              </button>`:j`<button class="btn btn--sm" @click=${e.onRefresh}>
                ${e.status.kind===`error`?I(`memoryPage.overview.hero.retry`):I(`memoryPage.overview.hero.refresh`)}
              </button>`}
        </div>
      </div>
    </section>
  `}function Mi(e,t,n){return[e.cron||I(`common.na`),t,n&&e.nextRunAtMs?I(`memoryPage.overview.schedule.nextRun`,{time:se(e.nextRunAtMs)}):null,e.lastRunAtMs?I(`memoryPage.overview.schedule.lastRun`,{time:se(e.lastRunAtMs)}):null].filter(e=>!!e).join(` · `)}function Ni(e){let t=[[`light`,e.phases.light],[`rem`,e.phases.rem],[`deep`,e.phases.deep]];return W({title:I(`memoryPage.overview.schedule.title`)},j`
      ${t.map(([t,n])=>z({title:I(`memoryPage.dreaming.phases.${t}.title`),description:j`
            ${I(`memoryPage.overview.schedule.${t}Description`)}<br />
            ${Mi(n,e.timezone,e.enabled&&n.enabled&&n.managedCronPresent)}
          `,control:V({kind:e.enabled&&n.enabled&&n.managedCronPresent?`ok`:`muted`,label:!e.enabled||!n.enabled?I(`common.disabled`):n.managedCronPresent?I(`common.enabled`):I(`memoryPage.overview.schedule.notScheduled`)})}))}
      ${z({title:I(`memoryPage.overview.schedule.learnMore`),control:j`<a
          class="memory-page__link"
          href="https://docs.openclaw.ai/concepts/dreaming"
          target="_blank"
          rel="noreferrer noopener"
          >${I(`memoryPage.overview.schedule.openDocs`)}</a
        >`})}
    `)}function Pi(e){let t=[[`promotedToday`,e.promotedToday],[`promotedTotal`,e.promotedTotal],[`shortTermCount`,e.shortTermCount],[`phaseHitCount`,e.phaseSignalCount],[`lightPhaseHitCount`,e.lightPhaseHitCount],[`remPhaseHitCount`,e.remPhaseHitCount]];return W({title:I(`memoryPage.overview.activity.title`)},t.map(([e,t])=>z({title:I(`memoryPage.overview.activity.${e}`),control:H(t)})))}function Fi(e,t){let n=e.embedding.checked===!1,r=e.embedding.ok?`ok`:n?`muted`:`danger`,i=t.probingEmbeddings?I(`memoryPage.overview.health.checking`):e.embedding.ok?I(`memoryPage.overview.health.healthy`):I(n?`memoryPage.overview.health.notChecked`:`memoryPage.overview.health.unavailable`);return W({title:I(`memoryPage.overview.health.title`)},j`
      ${z({title:I(`memoryPage.overview.health.provider`),control:H(e.provider??I(`common.unknown`),{mono:!0})})}
      ${z({title:I(`memoryPage.overview.health.embeddings`),description:e.embedding.ok?A:n?I(`memoryPage.overview.health.notCheckedDescription`):e.embedding.error,control:j`
          ${V({kind:r,label:i})}
          ${n?j`<button
                type="button"
                class="btn btn--sm"
                ?disabled=${t.probingEmbeddings}
                @click=${t.onProbeEmbeddings}
              >
                ${t.probingEmbeddings?I(`memoryPage.overview.health.testing`):I(`memoryPage.overview.health.test`)}
              </button>`:A}
        `})}
      ${e.embeddingRuntime?z({title:I(`memoryPage.overview.health.runtime`),description:e.embeddingRuntime.loadError,control:H([e.embeddingRuntime.engine,e.embeddingRuntime.backend,e.embeddingRuntime.buildInfo,e.embeddingRuntime.model?.id,e.embeddingRuntime.endpoints?Object.entries(e.embeddingRuntime.endpoints).map(([e,t])=>`${e}=${t}`).join(` `):void 0].filter(Boolean).join(` · `))}):A}
    `)}function Ii(e){return e.status.kind===`ready`?j`
    ${e.status.payload.dreaming?Ni(e.status.payload.dreaming):A}
    ${e.status.payload.dreaming?Pi(e.status.payload.dreaming):A}
    ${Fi(e.status.payload,e)}
  `:A}function Li(e){return W({title:I(`memoryPage.overview.shortcuts.title`)},j`
      ${Nn({title:I(`memoryPage.overview.shortcuts.memories`),onClick:()=>e.onNavigate(`memories`)})}
      ${Nn({title:I(`memoryPage.overview.shortcuts.diary`),onClick:()=>e.onNavigate(`dreams`)})}
      ${Nn({title:I(`memoryPage.overview.shortcuts.settings`),onClick:()=>e.onNavigate(`settings`)})}
    `)}function Ri(e){let t=e.engineSelection.kind!==`off`&&!e.engineDisabled;return j`
    <div class="settings-page memory-overview">
      ${ji(e)} ${t?Ii(e):A} ${Li(e)}
    </div>
  `}function zi(){return(zi=e((()=>{k(),Zt(),ln(),R(),L(),_e(),tr()})))()}function Bi(e,t){if(e.kind!==`ready`)return[];let n=e.plugins.filter(e=>e.installed&&e.kind?.includes(`memory`)===!0).map(e=>({id:e.id,label:e.id===Gn?I(`memoryPage.engine.openClawMemory`):e.name,available:!0})).toSorted((e,t)=>{let n=e.id===Gn;return n===(t.id===Gn)?e.label.localeCompare(t.label):n?-1:1}),r=G(t);if(r&&!n.some(e=>e.id===r)){let e={id:r,label:r===Gn?I(`memoryPage.engine.openClawMemory`):r,available:!1};r===Gn?n.unshift(e):n.push(e)}return n}function Vi(e,t){return e.kind===`ready`?!t?.installed||t.state===`not-installed`||t.state===`error`?`unknown`:t.enabled?`enabled`:`disabled`:e.kind===`loading`?`loading`:`unknown`}function Hi(e,t){return e.kind===`ready`&&t?e.plugins.find(e=>e.id===t):void 0}function Ui(e,t){return Zi.map(n=>{let r=Hi(e,n.id);return{id:n.id,label:I(n.labelKey),description:r?.description??n.id,state:Vi(e,r),busy:t.busy.has(n.id),error:t.errors.get(n.id)??null,notice:[t.notices.get(n.id)?.message,t.refreshWarnings.get(n.id)].filter(Boolean).join(` `)||null}})}function Wi(e){switch(e.kind){case`auto`:return`memoryPage.engine.autoHint`;case`off`:return`memoryPage.engine.offHint`;default:return`memoryPage.engine.explicitHint`}}function Gi(e){let t=G(e.engineSelection),n=e.engineOptions.find(e=>e.id===Gn)?.label??I(`memoryPage.engine.openClawMemory`),r=U(n,e.engineSelection.kind!==`auto`);if(e.engineOptions.length===0)return W({title:I(`memoryPage.engine.title`),description:I(`memoryPage.engine.description`)},z({title:I(`memoryPage.engine.rowTitle`),description:j`
          ${I(`memoryPage.engine.catalogUnavailable`)} ${I(Wi(e.engineSelection))}
          ${r}
        `,control:H(t??I(`memoryPage.engine.off`),{mono:!0})}));let i=[...e.engineOptions.map(e=>({value:e.id,label:e.available?e.label:`${e.label} (${I(`memoryPage.engine.unavailable`)})`})),{value:ea,label:I(`memoryPage.engine.off`)}];return W({title:I(`memoryPage.engine.title`),description:I(`memoryPage.engine.description`)},j`
      ${z({title:I(`memoryPage.engine.rowTitle`),description:j`${I(Wi(e.engineSelection))} ${r}`,stacked:!0,control:Tn({value:t??ea,options:i,disabled:e.engineBusy,ariaLabel:I(`memoryPage.engine.rowTitle`),onChange:t=>e.onEngineChange(t||null)})})}
      ${Ki(e,t)}
      ${e.engineOutcome===null?A:z({title:I(e.engineOutcome.kind===`error`?`memoryPage.engine.changeFailed`:`pluginsPage.needsAttention`),description:e.engineOutcome.message,control:V({kind:e.engineOutcome.kind===`error`?`danger`:`warn`,label:I(e.engineOutcome.kind===`error`?`common.failed`:`pluginsPage.needsAttention`)})})}
    `)}function Ki(e,t){return t===null||e.engineState!==`disabled`?A:z({title:I(`memoryPage.engine.disabledTitle`),description:I(`memoryPage.engine.disabledHint`),control:j`
      <button
        class="btn btn--sm"
        ?disabled=${e.engineBusy}
        @click=${()=>e.onEngineChange(t)}
      >
        ${I(`memoryPage.engine.enable`)}
      </button>
    `})}function qi(e){switch(e){case`enabled`:return V({kind:`ok`,label:I(`common.enabled`)});case`disabled`:return V({kind:`muted`,label:I(`common.disabled`)});case`loading`:return V({kind:`muted`,label:I(`common.loading`)});default:return V({kind:`muted`,label:I(`memoryPage.addons.stateUnknown`)})}}function Ji(e){return W({title:I(`memoryPage.addons.title`),description:I(`memoryPage.addons.description`)},j`
      ${e.addons.map(t=>j`
          ${e.canToggleAddons&&(t.state===`enabled`||t.state===`disabled`)?B({title:t.label,ariaLabel:I(`memoryPage.addons.toggleAriaLabel`,{plugin:t.label}),description:t.description,checked:t.state===`enabled`,disabled:t.busy,onChange:n=>e.onAddonChange(t.id,n)}):z({title:t.label,description:t.description,control:qi(t.state)})}
          ${t.error===null?A:z({title:I(`memoryPage.addons.changeFailed`,{plugin:t.label}),description:t.error,control:V({kind:`danger`,label:I(`common.failed`)})})}
          ${t.notice===null?A:z({title:I(`pluginsPage.needsAttention`),description:t.notice,control:V({kind:`warn`,label:I(`pluginsPage.needsAttention`)})})}
        `)}
      ${z({title:I(`memoryPage.addons.manage`),control:j`<a class="memory-page__link" href=${e.pluginsHref}
          >${I(`memoryPage.addons.manageLink`)}</a
        >`})}
    `)}function Yi(e){return j`
    <div class="settings-page">
      ${Gi(e)} ${Ji(e)}
      <p class="settings-page__intro">${I(`memoryPage.search.intro`)}</p>
    </div>
    ${e.editor}
    <div class="settings-page">
      ${e.dreamingSettings}
      ${W({title:I(`memoryPage.import.title`),description:I(`memoryPage.import.description`)},z({title:I(`tabs.memoryImport`),description:I(`subtitles.memoryImport`),control:e.canImportMemory?j`<a class="memory-page__link" href=${e.memoryImportHref}
                >${I(`memoryPage.import.link`)}</a
              >`:H(I(`memoryImport.adminRequired`))}))}
    </div>
  `}function Xi(e){return j`
    <section class="memory-page">
      <section class="content-header content-header--settings content-header--page hub-page-header">
        <div class="hub-page-header__title">
          <div class="page-title">${I(`tabs.memory`)}</div>
          <div class="page-subtitle">
            ${I(`memoryPage.intro`)} ${Mn($i)}
          </div>
        </div>
        <div class="hub-page-header__tabs">
          ${ar({id:`memory`,active:e.activeTab,tabs:[{value:`overview`,label:I(`memoryPage.tabs.overview`)},{value:`memories`,label:I(`memoryPage.tabs.memories`)},{value:`dreams`,label:I(`memoryPage.tabs.dreams`)},{value:`settings`,label:I(`memoryPage.tabs.settings`)}],ariaLabel:I(`memoryPage.tablistLabel`),panelId:Qi,onSelect:t=>e.onTabChange(t)})}
        </div>
        <div class="hub-page-header__actions">
          ${e.activeTab===`settings`||e.agents.length<=1?A:j`
                <div class="agent-scope-control">
                  <span class="agent-scope-control__label"
                    >${I(`memoryPage.dreaming.agentScope.rowTitle`)}</span
                  >
                  <openclaw-agent-select
                    .options=${e.agents}
                    .value=${e.agentId??``}
                    .accessibleLabel=${I(`memoryPage.dreaming.agentScope.rowTitle`)}
                    .onSelect=${t=>e.onAgentChange(t||null)}
                  ></openclaw-agent-select>
                </div>
              `}
        </div>
      </section>
      <div id=${Qi} class="memory-page__panel" role="tabpanel">
        ${e.activeTab===`overview`?e.overview:e.activeTab===`memories`?e.memories:e.activeTab===`dreams`?e.dreams:Yi(e)}
      </div>
    </section>
  `}var Zi,Qi,$i,ea;function ta(){return(ta=e((()=>{k(),Un(),or(),R(),L(),tr(),Zi=[{id:`active-memory`,labelKey:`memoryPage.addons.activeMemory.title`},{id:`memory-wiki`,labelKey:`memoryPage.addons.memoryWiki.title`}],Qi=`memory-settings-panel`,$i=`https://docs.openclaw.ai/concepts/memory`,ea=``})))()}function na(e){return j`
    <openclaw-memory-settings
      .configObject=${e.configObject}
      .mutationDisabled=${e.mutationDisabled}
      .pluginsHref=${e.pluginsHref}
      .memoryImportHref=${e.memoryImportHref}
      .routeData=${e.routeData}
      .buildEditor=${e.buildEditor}
    ></openclaw-memory-settings>
  `}var ra,ia,aa,X;function oa(){return(oa=e((()=>{Dt(),k(),xe(),Ae(),Ge(),We(),R(),L(),te(),b(),w(),Ft(),d(),C(),O(),ur(),oi(),ui(),pi(),Oi(),zi(),tr(),ta(),ra=`none`,ia=[`plugins`,`slots`,`memory`],aa=`https://docs.openclaw.ai/concepts/dreaming`,X=class extends E{constructor(...e){super(...e),this.configObject={},this.mutationDisabled=!1,this.pluginsHref=``,this.memoryImportHref=``,this.routeData=null,this.buildEditor=()=>j``,this.catalog={kind:`unavailable`},this.engineBusy=!1,this.engineOutcome=null,this.addonBusy=new Set,this.addonErrors=new Map,this.addonNotices=new Map,this.addonRefreshWarnings=new Map,this.selectedAgentId=null,this.overviewStatus={kind:`idle`},this.probingEmbeddings=!1,this.support=`unknown`,this.connection=null,this.catalogRequest=0,this.overviewRequest=null,this.supportPluginId=null,this.supportProbe=null,this.addonNoticeOperations=new Map,this.normalizedLocation=``,this.subscriptions=new ge(this).watch(()=>this.context?.gateway,(e,t)=>e.subscribe(t),e=>this.syncGateway(e.snapshot.client,e.snapshot.phase===`connected`)).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t),e=>this.syncSupport(e)).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t),e=>{!e.state.agentsList&&!e.state.agentsLoading&&e.ensureList().catch(()=>void 0),this.loadOverviewStatus()})}disconnectedCallback(){this.subscriptions.clear(),this.connection=null,this.overviewRequest=null,this.probingEmbeddings=!1,this.catalog={kind:`unavailable`},this.supportPluginId=null,this.supportProbe=null,this.addonNoticeOperations.clear(),super.disconnectedCallback()}connectedCallback(){super.connectedCallback(),this.syncCanonicalLocation()}updated(e){if(e.has(`routeData`)&&(this.activeTab(e.get(`routeData`)??null)!==this.activeTab()&&(this.overviewRequest=null,this.probingEmbeddings=!1,this.loadOverviewStatus()),this.syncCanonicalLocation()),e.has(`configObject`)){let t=e.get(`configObject`),n=t?G(Jn(t)):null,r=G(Jn(this.configObject));t&&n!==r&&(this.overviewRequest=null,this.probingEmbeddings=!1,this.loadOverviewStatus())}}activeTab(e=this.routeData){return Xn(e??{},this.context?.basePath??``)??`overview`}syncCanonicalLocation(){let e=this.context,t=this.routeData;if(!e||!t)return;let n=$n(t,e.basePath);if(!n){this.normalizedLocation=``;return}let r=`${t.pathname}${t.search}${t.hash}`;this.normalizedLocation!==r&&(this.normalizedLocation=r,e.replace(`memory`,n))}syncGateway(e,t){if(this.connection?.client===e&&this.connection.connected===t)return;let n={client:e,connected:t};if(this.connection=n,this.engineBusy=!1,this.engineOutcome=null,this.addonBusy=new Set,this.addonRefreshWarnings=new Map,this.overviewRequest=null,this.probingEmbeddings=!1,!e||!t){this.catalog={kind:`unavailable`},this.activeTab()===`overview`&&(this.overviewStatus={kind:`error`,message:I(`memoryPage.overview.hero.gatewayOffline`)});return}this.catalog={kind:`loading`},this.loadCatalog(e,n),this.reconcileAddonNotices(e,n),this.loadOverviewStatus()}async readProcessInstanceId(e){if(!Nt(this.context.gateway.snapshot,`system.info`))return null;try{return(await e.request(`system.info`,{})).processInstanceId??null}catch{return null}}async reconcileAddonNotices(e,t){if(this.addonNotices.size===0)return;let n=await this.readProcessInstanceId(e);if(!n||!this.isConnected||this.connection!==t)return;let r=new Map;for(let[e,t]of this.addonNotices)t.processInstanceId===null?r.set(e,{...t,processInstanceId:n}):t.processInstanceId===n&&r.set(e,t);(r.size!==this.addonNotices.size||[...r].some(([e,t])=>this.addonNotices.get(e)!==t))&&(this.addonNotices=r)}async loadCatalog(e,t){let n=++this.catalogRequest;try{let r=await v(e);this.applyCatalog(t,n,{kind:`ready`,plugins:r.plugins,mutationAllowed:r.mutationAllowed})}catch{this.applyCatalog(t,n,{kind:`unavailable`})}}applyCatalog(e,t,n){!this.isConnected||this.connection!==e||this.catalogRequest!==t||(this.catalog=n)}resolveAgentId(){let e=this.context.agents.state.agentsList,t=ne(e?.agents??[]);return this.selectedAgentId&&t.some(e=>e.id===this.selectedAgentId)?this.selectedAgentId:e?.defaultId??t[0]?.id??null}agentOptions(){return ne(this.context.agents.state.agentsList?.agents??[]).map(e=>({value:e.id,label:pe(e),agent:e}))}selectAgent(e){this.selectedAgentId!==e&&(this.selectedAgentId=e,this.overviewRequest=null,this.probingEmbeddings=!1,this.loadOverviewStatus())}async loadOverviewStatus(e={}){if(this.activeTab()!==`overview`)return;if(Jn(this.configObject).kind===`off`){this.overviewRequest=null,this.overviewStatus={kind:`idle`},this.probingEmbeddings=!1;return}let t=this.connection,n=t?.connected?t.client:null,r=this.resolveAgentId();if(!t||!n){this.overviewStatus={kind:`error`,message:I(`memoryPage.overview.hero.gatewayOffline`)},this.probingEmbeddings=!1;return}if(!r||!e.force&&this.overviewRequest?.connection===t&&this.overviewRequest.agentId===r)return;let i=e.probeEmbeddings===!0,a={connection:t,agentId:r,probeEmbeddings:i};this.overviewRequest=a,this.probingEmbeddings=i,i||(this.overviewStatus={kind:`loading`});try{let e=await n.request(`doctor.memory.status`,{agentId:r,...i?{probe:!0}:{}});if(!this.isConnected||this.overviewRequest!==a)return;this.overviewStatus={kind:`ready`,payload:e}}catch(e){if(!this.isConnected||this.overviewRequest!==a)return;this.overviewStatus={kind:`error`,message:D(e)}}finally{this.overviewRequest===a&&(this.probingEmbeddings=!1)}}engineState(e){let t=G(e);return t===null?`unknown`:Vi(this.catalog,Hi(this.catalog,t))}applyPluginRefreshOutcome(e,t,n){if(this.connection!==e)return;if(!t){this.addonRefreshWarnings=new Map,this.engineOutcome?.kind===`warning`&&(this.engineOutcome=null);return}let r=I(`pluginsPage.configRefreshFailed`,{error:t});n?this.addonRefreshWarnings=new Map(this.addonRefreshWarnings).set(n,r):this.engineOutcome={kind:`warning`,message:r}}async changeAddon(e,t){if(this.addonBusy.has(e)||this.mutationDisabled||this.catalog.kind!==`ready`||!this.catalog.mutationAllowed||!Ie(this.context.gateway.snapshot).canAdmin)return;let n=Hi(this.catalog,e),r=Vi(this.catalog,n),i=this.connection,a=i?.connected?i.client:null;if(!i||!a||r!==`enabled`&&r!==`disabled`)return;let o={};this.addonNoticeOperations.set(e,o),this.addonBusy=new Set(this.addonBusy).add(e);let s=new Map(this.addonErrors);s.delete(e),this.addonErrors=s;let c=new Map(this.addonRefreshWarnings);c.delete(e),this.addonRefreshWarnings=c;try{let n=await ae(this.context.runtimeConfig,a,async n=>{let r=this.readProcessInstanceId(n);return{result:await _(n,e,t),processInstanceId:r}}),{result:r,processInstanceId:s}=n.value,c=t?`pluginsPage.enabledRestart`:`pluginsPage.disabledRestart`,l=`warnings`in r?r.warnings??[]:[],u=[r.restartRequired?I(c,{name:r.plugin.name}):null,...l].filter(Boolean).join(` `);if(this.addonNoticeOperations.get(e)===o){this.applyPluginRefreshOutcome(i,n.refreshError,e);let t=u?await s:null;if(this.addonNoticeOperations.get(e)===o){let n=new Map(this.addonNotices);if(u?n.set(e,{message:u,processInstanceId:t}):n.delete(e),this.addonNotices=n,u){let e=this.connection;e?.connected&&e.client&&this.reconcileAddonNotices(e.client,e)}}}let d=this.connection;d?.connected&&d.client&&await this.loadCatalog(d.client,d)}catch(t){this.connection===i&&(this.addonErrors=new Map(this.addonErrors).set(e,D(t)))}finally{if(this.addonNoticeOperations.get(e)===o&&this.addonNoticeOperations.delete(e),this.connection===i){let t=new Set(this.addonBusy);t.delete(e),this.addonBusy=t}}}async changeEngine(e,t){if(this.engineBusy||this.mutationDisabled||this.catalog.kind===`ready`&&!this.catalog.mutationAllowed||e===G(t)&&(e===null||this.engineState(t)===`enabled`))return;if(this.engineOutcome=null,!e){this.context.runtimeConfig.patchForm(ia,ra);return}let n=this.connection,r=n?.connected?n.client:null;if(!(!n||!r)){this.engineBusy=!0;try{let t=await ae(this.context.runtimeConfig,r,t=>_(t,e,!0));this.applyPluginRefreshOutcome(n,t.refreshError);let i=this.connection;i?.connected&&i.client&&await this.loadCatalog(i.client,i)}catch(e){this.connection===n&&(this.engineOutcome={kind:`error`,message:D(e)})}finally{this.connection===n&&(this.engineBusy=!1)}}}configObjectFromController(){return T(this.context.runtimeConfig.state)}dreamingPluginId(){return dr(this.configObjectFromController()).pluginId}dreamingConfig(){let e=c(this.configObjectFromController()?.plugins),t=c(c(e?.entries)?.[this.dreamingPluginId()]);return c(c(t?.config)?.dreaming)}syncSupport(e){let t=dr(T(e.state)).pluginId;t!==this.supportPluginId&&(this.supportPluginId=t,this.support=`unknown`);let n=e.state.connected;if(this.supportProbe&&(this.supportProbe.pluginId!==t||!n)&&(this.supportProbe=null),this.support!==`unknown`||this.supportProbe||!n)return;let r={pluginId:t};this.supportProbe=r,lr(e,t).then(e=>{this.supportProbe===r&&(this.supportProbe=null,this.isConnected&&(this.support=e))})}patchDreaming(e,t){if(this.mutationDisabled)return;let n=di(this.dreamingPluginId(),e);if(t===void 0){this.context.runtimeConfig.removeFormValue(n);return}this.context.runtimeConfig.patchForm(n,t)}renderDreamingControls(){let e=this.dreamingPluginId();return j`
      <p class="settings-page__intro">
        ${I(`memoryPage.dreaming.intro`,{plugin:e})}
        ${Mn(aa)}
      </p>
      ${this.support===`unsupported`?xi(e):bi({dreaming:this.dreamingConfig(),timezoneDefault:fi(this.configObjectFromController()),disabled:this.mutationDisabled,onPatch:(e,t)=>this.patchDreaming(e,t)})}
    `}navigateTab(e){this.context.navigate(`memory`,{pathname:Me(e,this.context.basePath)})}render(){let e=Jn(this.configObject),t=this.mutationDisabled||this.catalog.kind===`ready`&&!this.catalog.mutationAllowed,n=this.activeTab(),r=this.resolveAgentId();return Xi({activeTab:n,onTabChange:e=>this.navigateTab(e),engineOptions:Bi(this.catalog,e),engineSelection:e,engineState:this.engineState(e),engineBusy:this.engineBusy||t,engineOutcome:this.engineOutcome,onEngineChange:t=>void this.changeEngine(t,e),addons:Ui(this.catalog,{busy:this.addonBusy,errors:this.addonErrors,notices:this.addonNotices,refreshWarnings:this.addonRefreshWarnings}),canToggleAddons:this.catalog.kind===`ready`&&this.catalog.mutationAllowed&&!this.mutationDisabled&&Ie(this.context.gateway.snapshot).canAdmin,onAddonChange:(e,t)=>void this.changeAddon(e,t),pluginsHref:this.pluginsHref,memoryImportHref:this.memoryImportHref,canImportMemory:Ie(this.context.gateway.snapshot).canAdmin,agentId:r,agents:this.agentOptions(),onAgentChange:e=>this.selectAgent(e),overview:Ri({agentId:r,engineSelection:e,engineDisabled:this.engineState(e)===`disabled`,status:this.overviewStatus,probingEmbeddings:this.probingEmbeddings,onRefresh:()=>void this.loadOverviewStatus({force:!0}),onProbeEmbeddings:()=>void this.loadOverviewStatus({force:!0,probeEmbeddings:!0}),onNavigate:e=>this.navigateTab(e)}),memories:j`
        <openclaw-memory-memories
          .client=${this.context.gateway.snapshot.client}
          .connected=${this.context.gateway.snapshot.phase===`connected`}
          .methodAdvertised=${Nt(this.context.gateway.snapshot,`memory.search`)===!0}
          .agentId=${r}
        ></openclaw-memory-memories>
      `,dreams:j` <openclaw-memory-dreaming .agentId=${r}></openclaw-memory-dreaming> `,editor:n===`settings`?this.buildEditor(Kn(`settings`)):j``,dreamingSettings:n===`settings`?this.renderDreamingControls():j``})}},s([Ot({context:tt,subscribe:!0})],X.prototype,`context`,void 0),s([N({attribute:!1})],X.prototype,`configObject`,void 0),s([N({type:Boolean})],X.prototype,`mutationDisabled`,void 0),s([N()],X.prototype,`pluginsHref`,void 0),s([N()],X.prototype,`memoryImportHref`,void 0),s([N({attribute:!1})],X.prototype,`routeData`,void 0),s([N({attribute:!1})],X.prototype,`buildEditor`,void 0),s([M()],X.prototype,`catalog`,void 0),s([M()],X.prototype,`engineBusy`,void 0),s([M()],X.prototype,`engineOutcome`,void 0),s([M()],X.prototype,`addonBusy`,void 0),s([M()],X.prototype,`addonErrors`,void 0),s([M()],X.prototype,`addonNotices`,void 0),s([M()],X.prototype,`addonRefreshWarnings`,void 0),s([M()],X.prototype,`selectedAgentId`,void 0),s([M()],X.prototype,`overviewStatus`,void 0),s([M()],X.prototype,`probingEmbeddings`,void 0),s([M()],X.prototype,`support`,void 0),customElements.get(`openclaw-memory-settings`)||customElements.define(`openclaw-memory-settings`,X)})))()}function sa(e){let{gatewayAuth:t,execPolicy:n,browserEnabled:r,browserEnabledOverridden:i,toolProfile:a,toolProfileOverridden:o}=e.security,s=a.trim()||`full`,c=f.map(e=>({value:e.id,label:I(e.labelKey)}));return c.some(e=>e.value===s)||c.push({value:s,label:s}),W({title:I(`quickSettings.security.title`)},[z({title:I(`quickSettings.security.gatewayAuth`),control:V({kind:t===`none`?`warn`:t===`unknown`?`muted`:`ok`,label:t})}),z({title:I(`quickSettings.security.execPolicy`),control:H(n)}),B({title:I(`quickSettings.security.browserEnabled`),description:U(I(`common.enabled`),i),checked:r,disabled:e.configBusy,onChange:t=>e.onBrowserEnabledToggle?.(t)}),z({title:I(`quickSettings.security.toolProfile`),description:U(I(`agents.toolCatalog.profiles.full`),o),stacked:!0,control:Tn({value:s,options:c,disabled:e.configBusy,onChange:t=>e.onToolProfileChange?.(t)})}),z({title:I(`devices.pairing.title`),control:j`
        <button
          class="btn"
          title=${e.canPairDevice?``:I(`devices.pairing.adminRequired`)}
          ?disabled=${!e.canPairDevice}
          @click=${e.onPairMobile}
        >
          ${F.smartphone} ${I(`devices.pairing.button`)}
        </button>
      `})])}function ca(e){return j`
    <section class="security-page">
      <div class="settings-page">${sa(e)}</div>
      ${e.editor}
    </section>
  `}function la(){return(la=e((()=>{k(),bt(),R(),L(),te()})))()}function ua(e){return{gateway:{controlUi:{sessionObserver:e?null:!1}}}}function da(e){return{agents:{defaults:{utilityModel:e.kind===`auto`?null:e.kind===`disabled`?``:e.model}}}}function fa(e){return!e||e.status===`unavailable`?I(`configView.sessionObserver.modelUnavailable`):e.status===`disabled`?I(`configView.sessionObserver.modelDisabled`):I(e.status===`auto`?`configView.sessionObserver.modelAuto`:`configView.sessionObserver.modelConfigured`,{model:e.model})}function pa(e){let t=new Set;return e.filter(e=>e.available!==!1).map(e=>({value:e.id.startsWith(`${e.provider}/`)?e.id:`${e.provider}/${e.id}`,label:e.name||e.id,provider:e.provider})).filter(e=>!t.has(e.value)&&(t.add(e.value),!0)).toSorted((e,t)=>e.label.localeCompare(t.label))}function ma(e){let t=e.utilityModel===void 0?ha:e.utilityModel,n=pa(e.models),r=n.some(e=>e.value===t),i=sn(t);return j`
    <div class="settings-group">
      ${B({title:I(`configView.sessionObserver.toggle`),description:I(`configView.sessionObserver.toggleHint`),checked:e.enabled,disabled:e.disabled,onChange:e.onEnabledChange})}
      ${z({title:I(`configView.sessionObserver.resolvedModel`),description:fa(e.resolvedUtilityModel)})}
      ${z({title:I(`configView.sessionObserver.modelPicker`),description:e.modelsUnavailable?I(`configView.sessionObserver.modelCatalogUnavailable`):I(`configView.sessionObserver.modelPickerHint`),control:pr({label:I(`configView.sessionObserver.modelPicker`),value:t,options:[{value:ha,label:I(`configView.sessionObserver.auto`)},{value:``,label:I(`configView.sessionObserver.disabled`)},...t!==ha&&t!==``&&!r?[{value:t,label:t,disabled:e.modelsUnavailable,...i?{provider:i}:{}}]:[],...n.map(({value:t,label:n,provider:r})=>({value:t,label:n,provider:r,disabled:e.modelsUnavailable}))],disabled:e.disabled,onChange:t=>e.onUtilityModelChange(t===ha?{kind:`auto`}:t===``?{kind:`disabled`}:{kind:`model`,model:t})})})}
    </div>
  `}var ha;function ga(){return(ga=e((()=>{k(),mr(),$t(),R(),L(),Cn(),Sn(),ha=`__openclaw_observer_auto__`})))()}function _a(e){let r=t(t(e.talk)?.realtime),i=t(r?.providers)??{},a={};for(let[e,r]of Object.entries(i)){let i=t(r);i&&(a[e]={model:n(i.model),speakerVoice:n(i.speakerVoice)??n(i.voice)})}return{provider:n(r?.provider),model:n(r?.model),speakerVoice:n(r?.speakerVoice)??n(r?.speakerVoiceId),transport:n(r?.transport),consultRouting:n(r?.consultRouting)?.toLowerCase()??null,providerEntries:a}}function va(e){let t=e?.trim().toLowerCase();return t===`gpt-live`||t?.startsWith(`gpt-live-`)===!0}function ya(e,t){return e!==void 0&&e.length>0&&!e.includes(t)}function ba(){return(ba=e((()=>{})))()}function Z(e){return z({title:e.title,description:e.description,control:j`
      <select
        class="settings-select"
        ?data-settings-send-shortcut=${e.setting===`send-shortcut`}
        ?data-settings-follow-up-mode=${e.setting===`follow-up-mode`}
        ?data-settings-catalog-open-target=${e.setting===`catalog-open-target`}
        aria-label=${e.title}
        ?disabled=${e.disabled??!1}
        .value=${e.value}
        @change=${t=>e.onChange(t.currentTarget.value)}
      >
        ${e.options.map(t=>j`
            <option value=${t.value} ?selected=${e.value===t.value}>
              ${t.label}
            </option>
          `)}
      </select>
    `})}function xa(){return(xa=e((()=>{k(),R()})))()}function Sa(e,t){if(t)return e.find(e=>e.id===t||e.aliases.includes(t))}function Ca(e,t){if(e.kind===`ready`)return t.provider?Sa(e.providers,t.provider):Sa(e.providers,e.activeProvider)}function wa(e,t){let n=[e.provider,t?.id,...t?.aliases??[]],r=[];for(let t of n)t&&t in e.providerEntries&&!r.includes(t)&&r.push(t);return r}function Ta(e,t){let n=e.model,r=e.speakerVoice;for(let i of wa(e,t)){let t=e.providerEntries[i];n??=t?.model??null,r??=t?.speakerVoice??null}return{model:n,speakerVoice:r}}function Ea(e){let t=e.catalog;return t.kind===`loading`?z({title:I(`talkPage.status.title`),control:V({kind:`muted`,label:I(`common.loading`)})}):t.kind===`unavailable`?z({title:I(`talkPage.status.title`),description:I(`talkPage.status.unavailableHint`),control:V({kind:`muted`,label:I(`talkPage.status.unavailable`)})}):z({title:I(`talkPage.status.title`),description:t.activeProvider?I(`talkPage.status.activeProvider`,{provider:t.activeProvider}):I(`talkPage.status.noProvider`),control:t.ready?V({kind:`ok`,label:I(`talkPage.status.ready`)}):V({kind:`warn`,label:I(`talkPage.status.notReady`)})})}function Da(e){if(e.catalog.kind!==`ready`||e.catalog.providers.length===0)return z({title:I(`talkPage.provider.title`),description:I(`talkPage.provider.description`),control:H(e.selection.provider??I(`talkPage.provider.auto`),{mono:!0})});let t=Sa(e.catalog.providers,e.selection.provider),n=e.selection.provider&&!t?e.selection.provider:null;return z({title:I(`talkPage.provider.title`),description:I(`talkPage.provider.description`),stacked:!0,control:Tn({value:t?.id??n??Ma,options:[...e.catalog.providers.map(e=>({value:e.id,label:e.label})),...n?[{value:n,label:n}]:[],{value:Ma,label:I(`talkPage.provider.auto`)}],disabled:e.configBusy,ariaLabel:I(`talkPage.provider.title`),onChange:t=>e.onProviderChange(t||null)})})}function Oa(e){let t=Ca(e.catalog,e.selection),{model:n}=Ta(e.selection,t);if(!t)return z({title:I(`talkPage.model.title`),description:I(`talkPage.model.description`),control:H(n??I(`talkPage.model.default`),{mono:!0})});let r=t.models.length?t.models:t.defaultModel?[t.defaultModel]:[],i=[{value:Ma,label:t.defaultModel?I(`talkPage.model.defaultNamed`,{model:t.defaultModel}):I(`talkPage.model.default`)},...r.map(e=>({value:e,label:e})),...n&&!r.includes(n)?[{value:n,label:n}]:[]];return z({title:I(`talkPage.model.title`),description:I(`talkPage.model.description`),control:pr({label:I(`talkPage.model.title`),value:n??Ma,options:i.map(({value:e,label:n})=>({value:e,label:n,provider:t.id})),disabled:e.configBusy,onChange:t=>e.onModelChange(t||null)})})}function ka(e){let t=Ca(e.catalog,e.selection),{model:n,speakerVoice:r}=Ta(e.selection,t),i=t?.voicesByModel?.[n??t.defaultModel??``]??t?.voices??[];if(i.length===0)return z({title:I(`talkPage.voice.title`),description:I(`talkPage.voice.description`),control:H(r??I(`talkPage.voice.default`),{mono:!0})});let a=[{value:Ma,label:I(`talkPage.voice.default`)},...i.map(e=>({value:e,label:e})),...r&&!i.includes(r)?[{value:r,label:r}]:[]];return Z({title:I(`talkPage.voice.title`),description:I(`talkPage.voice.description`),value:r??Ma,options:a,disabled:e.configBusy,onChange:t=>e.onVoiceChange(t||null)})}function Aa(e){let t=Ca(e.catalog,e.selection),{model:n}=Ta(e.selection,t);return t?.id!==`openai`||!va(n)?A:z({title:I(`talkPage.gptLive.title`),description:I(`talkPage.gptLive.hint`),control:t.configured?V({kind:`ok`,label:I(`talkPage.gptLive.ready`)}):V({kind:`warn`,label:I(`talkPage.status.notReady`)})})}function ja(e){return j`
    <section class="talk-page">
      <div class="settings-page">
        ${W({title:I(`talkPage.voiceSection.title`),description:I(`talkPage.voiceSection.description`)},j`
            ${Ea(e)} ${Da(e)} ${Oa(e)}
            ${ka(e)} ${Aa(e)}
          `)}
      </div>
      ${e.editor}
    </section>
  `}var Ma;function Na(){return(Na=e((()=>{k(),mr(),R(),L(),xa(),ba(),Ma=``})))()}function Pa(e){return{id:e.id,label:e.label,configured:e.configured,aliases:e.aliases??[],models:e.models??[],voices:e.voices??[],voicesByModel:e.voicesByModel,transports:e.transports??[],defaultModel:e.defaultModel??null}}function Fa(e,t){return va(e)&&t===`provider-websocket`}function Ia(e){return j`
    <openclaw-talk-settings
      .configObject=${e.configObject}
      .mutationDisabled=${e.mutationDisabled}
      .buildEditor=${e.buildEditor}
    ></openclaw-talk-settings>
  `}var La,Ra;function za(){return(za=e((()=>{Dt(),k(),xe(),Ge(),C(),O(),ba(),Na(),La=new Set([`webrtc`,`provider-websocket`]),Ra=class extends E{constructor(...e){super(...e),this.configObject={},this.mutationDisabled=!1,this.buildEditor=()=>j``,this.catalog={kind:`unavailable`},this.connection=null,this.catalogRequestId=0,this.subscriptions=new ge(this).watch(()=>this.context?.gateway,(e,t)=>e.subscribe(t),e=>this.syncCatalog(e.snapshot.client,e.snapshot.phase===`connected`)).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t),e=>this.refreshCatalogOnConfigChange(e.state)),this.refreshOnFocus=()=>{let e=this.connection;e?.client&&e.connected&&this.loadCatalog(e.client,e)}}connectedCallback(){super.connectedCallback(),window.addEventListener(`focus`,this.refreshOnFocus)}disconnectedCallback(){window.removeEventListener(`focus`,this.refreshOnFocus),this.subscriptions.clear(),this.connection=null,this.catalog={kind:`unavailable`},super.disconnectedCallback()}syncCatalog(e,t){if(this.connection?.client===e&&this.connection.connected===t)return;let n={client:e,connected:t};if(this.connection=n,!e||!t){this.catalog={kind:`unavailable`};return}this.catalog={kind:`loading`},this.loadCatalog(e,n)}async loadCatalog(e,t){let n=++this.catalogRequestId;try{let r=await e.request(`talk.catalog`,{});this.applyCatalog(t,n,{kind:`ready`,ready:r.realtime.ready===!0,activeProvider:r.realtime.activeProvider??null,providers:r.realtime.providers.map(Pa)})}catch{this.applyCatalog(t,n,{kind:`unavailable`})}}applyCatalog(e,t,n){!this.isConnected||this.connection!==e||this.catalogRequestId!==t||(this.catalog=n)}refreshCatalogOnConfigChange(e){let t=e.configSnapshot?.hash??null;if(this.lastCatalogConfigHash===void 0){this.lastCatalogConfigHash=t;return}if(t===null||t===this.lastCatalogConfigHash)return;this.lastCatalogConfigHash=t;let n=this.connection;n?.client&&n.connected&&this.loadCatalog(n.client,n)}changeModel(e){if(this.mutationDisabled)return;let t=this.context.runtimeConfig;if(e!==null){t.patchForm([`talk`,`realtime`,`model`],e);let n=this.liveSelection(),r=n.transport,i=Ca(this.catalog,n),a=r!==null&&(Fa(e,r)||ya(i?.transports,r));va(e)&&a?t.removeFormValue([`talk`,`realtime`,`transport`]):i?.id===`openai`&&va(e)&&r===`gateway-relay`&&n.consultRouting===`force-agent-consult`&&t.removeFormValue([`talk`,`realtime`,`consultRouting`]);return}t.removeFormValue([`talk`,`realtime`,`model`]);for(let e of this.selectedProviderConfigKeys())t.removeFormValue([`talk`,`realtime`,`providers`,e,`model`])}changeVoice(e){if(this.mutationDisabled)return;let t=this.context.runtimeConfig;if(e!==null){t.patchForm([`talk`,`realtime`,`speakerVoice`],e);return}t.removeFormValue([`talk`,`realtime`,`speakerVoice`]),t.removeFormValue([`talk`,`realtime`,`speakerVoiceId`]);for(let e of this.selectedProviderConfigKeys())t.removeFormValue([`talk`,`realtime`,`providers`,e,`speakerVoice`]),t.removeFormValue([`talk`,`realtime`,`providers`,e,`voice`])}selectedProviderConfigKeys(){let e=this.liveSelection();return wa(e,Ca(this.catalog,e))}liveSelection(){let e=this.context.runtimeConfig.state.configForm;return _a(e&&typeof e==`object`?e:this.configObject)}changeProvider(e){if(this.mutationDisabled)return;let t=this.context.runtimeConfig,n=this.liveSelection();for(let e of[`model`,`speakerVoice`,`speakerVoiceId`])t.removeFormValue([`talk`,`realtime`,e]);if(e===null){t.removeFormValue([`talk`,`realtime`,`provider`]);return}let r=n.transport,i=this.catalog.kind===`ready`?this.catalog.providers.find(t=>t.id===e):void 0,a=Ta({...n,provider:e,model:null,speakerVoice:null},i).model??i?.defaultModel,o=r!==null&&(Fa(a??null,r)||ya(i?.transports,r));o&&t.removeFormValue([`talk`,`realtime`,`transport`]),t.patchForm([`talk`,`realtime`,`provider`],e);let s=i!==void 0&&i.transports.length>0&&!i.transports.some(e=>La.has(e)),c=o?null:r;s&&r!==`gateway-relay`&&(t.patchForm([`talk`,`realtime`,`transport`],`gateway-relay`),c=`gateway-relay`),i?.id===`openai`&&va(a??null)&&c===`gateway-relay`&&n.consultRouting===`force-agent-consult`&&t.removeFormValue([`talk`,`realtime`,`consultRouting`])}render(){let e=this.context.runtimeConfig.state;return ja({selection:_a(this.configObject),catalog:this.catalog,configBusy:this.mutationDisabled||e.configLoading||e.configSaving||e.configApplying,onProviderChange:e=>this.changeProvider(e),onModelChange:e=>this.changeModel(e),onVoiceChange:e=>this.changeVoice(e),editor:this.buildEditor()})}},s([Ot({context:tt,subscribe:!0})],Ra.prototype,`context`,void 0),s([N({attribute:!1})],Ra.prototype,`configObject`,void 0),s([N({type:Boolean})],Ra.prototype,`mutationDisabled`,void 0),s([N({attribute:!1})],Ra.prototype,`buildEditor`,void 0),s([M()],Ra.prototype,`catalog`,void 0),customElements.get(`openclaw-talk-settings`)||customElements.define(`openclaw-talk-settings`,Ra)})))()}function Ba(e,t){return e?`v${e}`:t?t.slice(0,12):I(`common.unknown`)}function Va(e){let t=e.recordedAttempt;if(!t&&!e.statusBanner)return A;let n=e.canUpdate&&!e.updateBusy;return W({title:I(`updates.page.latestAttempt`)},[t?z({title:I(`updates.page.attemptedAt`),control:Wa(t.timestampMs,e.nowMs)}):A,t?z({title:I(`updates.page.beforeUpdate`),control:H(Ba(t.beforeVersion,t.beforeSha),{mono:!0})}):A,t?z({title:I(`updates.page.afterAttempt`),control:H(Ba(t.afterVersion,t.afterSha),{mono:!0})}):A,t?.installKind?z({title:I(`updates.page.attemptInstallKind`),control:H(t.installKind)}):A,t?z({title:I(`updates.page.attemptReason`),control:H(j`<code>${t.reason}</code>`,{mono:!0})}):A,t?.failure?z({title:I(`updates.page.failedStep`),stacked:!0,control:j`<details class="updates-attempt-details">
            <summary>${I(`updates.page.viewDetails`)}</summary>
            <div><code>${t.failure.step}</code></div>
            <pre>${t.failure.detail}</pre>
          </details>`}):A,z({title:I(`updates.page.recoveryActions`),control:j`<div class="updates-status-control">
        <button
          class="btn btn--sm"
          type="button"
          title=${e.canCheckStatus?``:I(`updates.adminRequired`)}
          ?disabled=${!e.canCheckStatus||e.updateBusy}
          @click=${()=>void e.onCheckStatus()}
        >
          ${I(`updates.page.checkStatus`)}
        </button>
        <button
          class="btn btn--sm primary"
          type="button"
          title=${n?``:I(`updates.adminRequired`)}
          ?disabled=${!n}
          @click=${e.onUpdateNow}
        >
          ${I(`updates.page.retryUpdate`)}
        </button>
      </div>`}),z({title:I(`updates.page.cliFallback`),description:I(`updates.triage.hostHint`),stacked:!0,control:j`<details class="updates-attempt-details">
        <summary>${I(`updates.page.showCliFallback`)}</summary>
        <pre><code>openclaw triage</code></pre>
      </details>`})])}function Ha(e,t){let n=c(e.update),r=c(n?.auto),i=n?.channel,a=i===`extended-stable`;return{channel:i===`stable`||i===`beta`||i===`dev`||a?i:t?.channel===`beta`||t?.channel===`dev`?t.channel:`stable`,autoEnabled:typeof r?.enabled==`boolean`?r.enabled:t?.autoEnabled??!1,extendedStableAuthored:a}}function Ua(e){return i(e)??null}function Wa(e,t=Date.now()){let n=ve(Math.max(0,t-e));return H(j`<time datetime=${new Date(e).toISOString()} title=${n}
      >${le(e,{dateStyle:`medium`,timeStyle:`short`})}
      <span class="muted">· ${n}</span></time
    >`)}function Ga(e){let t=e.schedule?.install?.kind,n=e.schedule?.install?.git,r=Ua(e.controlUiBuiltAt),i=n?.commitAtMs??Ua(e.controlUiCommitAt);return W({title:I(`updates.page.buildTitle`)},[z({title:I(`updates.page.gatewayVersion`),control:H(e.gatewayVersion?j`<code dir="ltr" title=${e.gatewayVersion}>${e.gatewayVersion}</code>`:I(`common.na`),{mono:!0})}),z({title:I(`updates.page.controlUiCommit`),control:H(e.controlUiCommit?j`<code dir="ltr" title=${e.controlUiCommit}
              >${e.controlUiCommit.slice(0,12)}</code
            >`:I(`common.na`),{mono:!0})}),r===null?A:z({title:I(`updates.page.builtAt`),control:Wa(r,e.nowMs)}),t===`git`?z({title:I(`updates.page.installedAt`),control:n?.installedAtMs===void 0?H(I(`updates.page.installedAtUnknown`)):Wa(n.installedAtMs,e.nowMs)}):A,i===null?A:z({title:I(`updates.page.lastCommitAt`),control:Wa(i,e.nowMs)}),t?z({title:I(`updates.page.installKind`),control:H(I(`updates.installKind.${t}`))}):A])}function Ka(e){let t=e.schedule?.campaign,n=ht(e.schedule,e.nowMs),r=Re(e.schedule,e.updateAvailable),i=`muted`,a;if(n)i=t?.state===`waiting-for-idle`?`warn`:`accent`,a=n;else if(e.statusBanner)i=e.statusBanner.tone===`danger`?`danger`:e.statusBanner.tone===`warn`?`warn`:`accent`,a=e.statusBanner.text;else if(e.schedule?.install?.kind===`git`){let t=e.schedule.install.git;if(!t)a=I(`updates.page.statusUnavailable`);else if(t.status===`current`)i=`ok`,a=I(`updates.page.upToDate`);else if(t.status===`behind`){i=`accent`;let e=I(t.commitsBehind===1?`updates.target.commitBehind`:`updates.target.commitsBehind`,{count:String(t.commitsBehind)});a=I(`updates.page.available`,{target:e})}else t.status===`ahead`?a=I(t.commitsAhead===1?`updates.page.gitCommitAhead`:`updates.page.gitCommitsAhead`,{count:String(t.commitsAhead)}):t.status===`diverged`?(i=`warn`,a=I(`updates.page.gitDiverged`,{ahead:String(t.commitsAhead),behind:String(t.commitsBehind)})):(i=`warn`,a=t.reason===`fetch-failed`?I(`updates.page.gitFetchFailed`):t.reason===`no-upstream`?I(`updates.page.gitNoUpstream`):I(`updates.page.gitComparisonFailed`))}else r?(i=`accent`,a=I(`updates.page.available`,{target:r})):e.schedule?.install?.kind===`package`?(i=`ok`,a=I(`updates.page.upToDate`)):a=I(`updates.page.statusUnavailable`);let o=t?.state===`waiting-for-idle`||t?.state===`countdown`;return j`<span role=${o?`timer`:A} aria-live=${o?`off`:A}
    >${V({kind:i,label:a,dot:!1})}</span
  >`}function qa(e){let t=e.updateAvailable,n=e.schedule?.target?.kind===`git`||!!t?.currentSha,r=e.schedule?.install?.git;if(r&&r.status!==`behind`&&r.status!==`diverged`)return[];let i=r?.status===`behind`||r?.status===`diverged`?r.commitsBehind:void 0,a=i===void 0||i===t?.commitsBehind;return n&&a?t?.commits??[]:[]}function Ja(e){let t=qa(e);return t.length===0?A:z({title:I(`updates.page.commits`),stacked:!0,control:j`
      <div class="updates-commit-list" role="list" aria-label=${I(`updates.page.commits`)}>
        ${t.map(e=>j`
            <div class="updates-commit-list__row" role="listitem">
              <code title=${e.sha}>${e.sha}</code>
              <span>${e.subject}</span>
            </div>
          `)}
      </div>
    `})}function Ya(e){let t=Ha(e.configObject,e.schedule),n=[{value:`stable`,label:I(`updates.channel.stable`)},{value:`beta`,label:I(`updates.channel.beta`)},{value:`dev`,label:I(`updates.channel.dev`)}];t.extendedStableAuthored&&n.push({value:`extended-stable`,label:I(`updates.channel.extendedStable`)});let r=t.channel!==`extended-stable`,i=c(e.configObject.update)?.checkOnStart===!1,a=t.channel===`dev`&&e.schedule?.install?.kind===`package`,o=e.schedule?.campaign,s=o?.holdUntilMs!==void 0&&o.holdUntilMs>(e.nowMs??Date.now()),l=!!(o&&o.state!==`applying`&&e.canUpdate&&e.canHoldUpdate&&!s&&e.heldUpdateCampaignId!==o.id),u=[z({title:I(`updates.page.channel`),description:I(`updates.page.channelDescription`),stacked:!0,control:Tn({value:t.channel,options:n,ariaLabel:I(`updates.page.channel`),disabled:e.configBusy,onChange:e.onChannelChange})}),B({title:I(`updates.page.checkForUpdates`),description:I(`updates.page.checkForUpdatesDescription`),checked:!i,disabled:e.configBusy,onChange:e.onUpdateChecksChange}),B({title:I(`updates.page.automaticUpdates`),description:I(r?a?`updates.page.devPackageAutomaticHint`:i?`updates.page.checksDisabledAutomaticHint`:`updates.page.automaticUpdatesDescription`:`updates.page.extendedStableAutomaticHint`),checked:r&&t.autoEnabled,disabled:e.configBusy||i||!r||a,onChange:e.onAutomaticUpdatesChange})],d=e.canAdmin?``:I(`updates.adminRequired`);return j`
    <div id="config-section-update">
      ${Dn([e.canAdmin?A:j`<div class="callout warning" role="note">${I(`updates.adminRequired`)}</div>`,Ga(e),Va(e),W({title:I(`updates.page.policyTitle`)},u),W({title:I(`updates.page.statusTitle`)},[z({title:I(`updates.page.scheduleStatus`),control:j`
              <div class="updates-status-control">
                ${Ka(e)}
                ${l?j`
                      <button
                        type="button"
                        class="btn btn--sm"
                        ?disabled=${e.updateBusy}
                        @click=${()=>void e.onHoldUpdate()}
                      >
                        ${I(`updates.holdOneHour`)}
                      </button>
                    `:A}
              </div>
            `}),Ja(e),z({title:I(`updates.page.updateNow`),description:I(`updates.page.updateNowDescription`),control:j`
              <button
                type="button"
                class="btn primary"
                title=${d}
                ?disabled=${e.updateBusy||!e.canUpdate}
                @click=${e.onUpdateNow}
              >
                ${F.download}
                ${e.updateBusy?I(`chat.updating`):I(`updates.page.updateNow`)}
              </button>
            `})]),j`<p class="settings-page__hint">
          <a href="https://docs.openclaw.ai/install/update-troubleshooting" target="_blank"
            >${I(`updates.page.troubleshoot`)}</a
          >
        </p>`])}
    </div>
  `}function Xa(){return(Xa=e((()=>{o(),k(),De(),bt(),R(),L(),Cn(),_e(),Sn()})))()}function Za(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Qa(e,t){let n=/^(\d{2}):(\d{2})$/u.exec(e);return n?Number(n[1])*60+Number(n[2]):t}function $a(e){return e.currentTarget}function eo(e){return e===`identified`||e===`detailed`?e:`private`}function to(){return[{value:`private`,label:I(`configView.notifications.private`)},{value:`identified`,label:I(`configView.notifications.namesOnly`)},{value:`detailed`,label:I(`configView.notifications.detailed`)}]}function no(e){return[{value:`inherit`,label:e},{value:`on`,label:I(`configForm.enumOn`)},{value:`off`,label:I(`configForm.enumOff`)}]}function ro(e,t){return j`
    ${z({title:I(`configView.notifications.quietHoursWindow`),control:j`
        <input
          type="time"
          class="settings-input"
          aria-label=${I(`configView.notifications.quietHoursStart`)}
          .value=${Za(e.startMinute)}
          @change=${n=>t({...e,startMinute:Qa($a(n).value,e.startMinute)})}
        />
        <span class="settings-row__value" aria-hidden="true">–</span>
        <input
          type="time"
          class="settings-input"
          aria-label=${I(`configView.notifications.quietHoursEnd`)}
          .value=${Za(e.endMinute)}
          @change=${n=>t({...e,endMinute:Qa($a(n).value,e.endMinute)})}
        />
      `})}
    ${z({title:I(`configView.notifications.timeZone`),control:j`<input
        type="text"
        class="settings-input"
        aria-label=${I(`configView.notifications.timeZone`)}
        .value=${e.timeZone}
        @change=${n=>t({...e,timeZone:$a(n).value})}
      />`})}
  `}function io(e,t){return z({title:I(`configView.notifications.onlyAgents`),control:j`<input
      type="text"
      class="settings-input"
      aria-label=${I(`configView.notifications.onlyAgents`)}
      .value=${e.join(`, `)}
      @change=${e=>t($a(e).value.split(`,`).map(e=>e.trim()).filter(Boolean))}
    />`})}function ao(e,t){let n=n=>t({...e,...n});return j`
    <section class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`configView.notifications.accountDefaults`)}</h2>
      </div>
      <div class="settings-group">
        ${lo.map(([t,r])=>B({title:r(),checked:e.categories[t],onChange:r=>n({categories:{...e.categories,[t]:r}})}))}
        ${Z({title:I(`configView.notifications.lockScreenDetail`),description:I(`configView.notifications.lockScreenDetailHint`),value:e.detailLevel,options:to(),onChange:e=>n({detailLevel:eo(e)})})}
        ${B({title:I(`configView.notifications.quietHours`),checked:e.quietHours.enabled,onChange:t=>n({quietHours:{...e.quietHours,enabled:t}})})}
        ${e.quietHours.enabled?ro(e.quietHours,e=>n({quietHours:e})):A}
        ${io(e.agentIds,e=>n({agentIds:e}))}
      </div>
    </section>
  `}function oo(e,t){let n=n=>t({...e,...n}),r=e.quietHours;return j`
    <section class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`configView.notifications.installedApp`)}</h2>
      </div>
      <div class="settings-group">
        ${B({title:I(`configView.notifications.deliverDevice`),checked:e.enabled,onChange:e=>n({enabled:e})})}
        ${z({title:I(`configView.notifications.notificationLabel`),control:j`<input
            type="text"
            class="settings-input"
            aria-label=${I(`configView.notifications.notificationLabel`)}
            maxlength="80"
            .value=${e.label}
            @change=${e=>n({label:$a(e).value})}
          />`})}
        ${Z({title:I(`configView.notifications.lockScreenDetail`),value:e.detailLevel??`inherit`,options:[{value:`inherit`,label:I(`configView.notifications.inheritDetail`)},...to()],onChange:e=>n({detailLevel:e===`inherit`?void 0:eo(e)})})}
        ${Z({title:I(`configView.notifications.quietHours`),value:r===void 0?`inherit`:r.enabled?`on`:`off`,options:no(I(`configView.notifications.inheritQuietHours`)),onChange:e=>n({quietHours:e===`inherit`?void 0:{enabled:e===`on`,startMinute:r?.startMinute??1320,endMinute:r?.endMinute??420,timeZone:r?.timeZone??`UTC`}})})}
        ${r?.enabled?ro(r,e=>n({quietHours:e})):A}
        ${Z({title:I(`configView.notifications.onlyAgents`),value:e.agentIds===void 0?`inherit`:`override`,options:[{value:`inherit`,label:I(`configView.notifications.inherit`)},{value:`override`,label:I(`configView.notifications.overrideAgents`)}],onChange:e=>n({agentIds:e===`inherit`?void 0:[]})})}
        ${e.agentIds===void 0?A:io(e.agentIds,e=>n({agentIds:e}))}
        ${lo.map(([t,r])=>Z({title:r(),value:e.categories?.[t]===void 0?`inherit`:e.categories[t]?`on`:`off`,options:no(I(`configView.notifications.inherit`)),onChange:r=>{let i={...e.categories};r===`inherit`?delete i[t]:i[t]=r===`on`,n({categories:i})}}))}
      </div>
    </section>
  `}function so(e){switch(e){case`granted`:return{kind:`ok`,label:I(`configView.notifications.granted`)};case`denied`:return{kind:`danger`,label:I(`configView.notifications.denied`)};case`notDetermined`:return{kind:`accent`,label:I(`configView.notifications.notRequested`)};default:return{kind:`muted`,label:I(`configView.notifications.checking`)}}}function co(e){let t=e.nativeNotifications;if(t){let n=so(t.permission),r=t.test?.state===`pending`,i=t.permission===`notDetermined`?j`
            <button
              class="btn primary"
              @click=${()=>e.onNativeNotificationsRequestPermission?.()}
            >
              ${I(`configView.notifications.enable`)}
            </button>
          `:t.permission===`denied`?j`
              <button class="btn" @click=${()=>e.onNativeNotificationsRequestPermission?.()}>
                ${I(`configView.notifications.openSystemSettings`)}
              </button>
            `:t.permission===`granted`?j`
                <button
                  class="btn primary"
                  ?disabled=${r}
                  @click=${()=>e.onNativeNotificationsSendTest?.()}
                >
                  ${r?F.loader:F.send}
                  ${I(r?`configView.notifications.sendingTest`:`configView.notifications.sendTest`)}
                </button>
              `:A;return j`
      <div class="settings-page">
        <section class="settings-section" id=${ir.notifications}>
          <div class="settings-section__header">
            <h2 class="settings-section__heading">${I(`configView.notifications.nativeTitle`)}</h2>
            <div class="settings-section__actions">${V(n)}</div>
          </div>
          <div class="settings-group">
            ${z({title:I(`configView.notifications.permission`),control:H(n.label)})}
            ${i===A?A:j`
                  <div class="settings-row">
                    <div class="settings-row__control">${i}</div>
                  </div>
                `}
            ${t.permission===`denied`?z({title:I(`configView.notifications.blocked`),description:I(`configView.notifications.nativeBlockedHint`),control:V({kind:`danger`,label:I(`configView.notifications.denied`)})}):A}
            ${t.test?z({title:I(`configView.notifications.testOutcome`),description:t.test.state===`error`?t.test.message:void 0,control:V(t.test.state===`pending`?{kind:`accent`,label:I(`configView.notifications.sendingTest`)}:t.test.state===`sent`?{kind:`ok`,label:I(`configView.notifications.testQueued`)}:{kind:`danger`,label:I(`configView.notifications.testFailed`)})}):A}
          </div>
        </section>
      </div>
    `}let n=e.webPush;if(!n)return j`
      <div class="settings-page">
        <section class="settings-section" id=${ir.notifications}>
          <div class="settings-section__header">
            <h2 class="settings-section__heading">${I(`configView.notifications.title`)}</h2>
            <div class="settings-section__actions">
              ${V({kind:`muted`,label:I(`configView.notifications.unavailable`)})}
            </div>
          </div>
          <div class="settings-group">
            <div class="settings-row">
              <div class="settings-row__text">
                <span class="settings-row__desc">
                  ${I(`configView.notifications.unavailableHint`)}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;let r=n.permission===`granted`?I(`configView.notifications.granted`):n.permission===`denied`?I(`configView.notifications.denied`):n.permission==="default"?I(`configView.notifications.notRequested`):I(`configView.notifications.unsupported`),i=n.subscription===`registered`,a=i||n.subscription===`vapid-mismatch`,o=i?I(`configView.notifications.subscribed`):n.subscription===`unknown`?I(`configView.notifications.checking`):I(`configView.notifications.notSubscribed`),s=n.supported?n.permission===`denied`?I(`configView.notifications.blocked`):i?I(`configView.notifications.subscribed`):n.subscription===`vapid-mismatch`?I(`configView.notifications.unavailable`):n.subscription===`unknown`?I(`configView.notifications.checking`):I(`configView.notifications.ready`):I(`configView.notifications.unsupported`),c=n.supported?n.permission===`denied`||n.subscription===`vapid-mismatch`?`danger`:i?`ok`:`accent`:`muted`,l=n.supported&&n.permission!==`denied`?a?j`
            <button
              class="btn"
              ?disabled=${n.loading||!e.connected}
              @click=${()=>e.onWebPushUnsubscribe?.()}
            >
              ${F.x} ${I(`configView.notifications.unsubscribe`)}
            </button>
            ${i?j`<button
                  class="btn primary"
                  ?disabled=${n.loading||!e.connected}
                  @click=${()=>e.onWebPushTest?.()}
                >
                  ${F.send} ${I(`configView.notifications.sendTest`)}
                </button>`:A}
          `:j`
            <button
              class="btn primary"
              ?disabled=${n.loading||!e.connected}
              @click=${()=>e.onWebPushSubscribe?.()}
            >
              ${n.loading?F.loader:A}
              ${n.loading?I(`configView.notifications.subscribing`):I(`configView.notifications.enable`)}
            </button>
          `:A;return j`
    <div class="settings-page">
      <section class="settings-section" id=${ir.notifications}>
        <div class="settings-section__header">
          <h2 class="settings-section__heading">${I(`configView.notifications.title`)}</h2>
          <div class="settings-section__actions">
            ${V({kind:c,label:s})}
          </div>
        </div>
        ${n.permission===`install-required`?j`<p class="settings-section__desc">
              ${I(`configView.notifications.iosInstallRequired`)}
            </p>`:A}
        <div class="settings-group">
          ${z({title:I(`configView.notifications.browserSupport`),control:H(n.supported?I(`configView.notifications.available`):I(`configView.notifications.notSupported`))})}
          ${z({title:I(`configView.notifications.permission`),control:H(r)})}
          ${z({title:I(`configView.notifications.status`),control:V({kind:i?`ok`:`muted`,label:o})})}
          ${l===A?A:j`
                <div class="settings-row">
                  <div class="settings-row__control">${l}</div>
                </div>
              `}
          ${n.permission===`denied`?z({title:I(`configView.notifications.blocked`),description:I(`configView.notifications.blockedHint`),control:V({kind:`danger`,label:I(`configView.notifications.denied`)})}):A}
          ${n.error?j`
                <div class="settings-row">
                  <div class="settings-row__text">
                    <span class="cfg-field__error">${ce(n.error)}</span>
                  </div>
                </div>
              `:A}
        </div>
      </section>
      ${i&&n.preferences?j`<div class="settings-page" ?inert=${n.loading}>
            ${n.preferences.durableIdentity?ao(n.preferences.user,t=>e.onWebPushSetUserPreferences?.(t)):A}
            ${oo(n.preferences.device,t=>e.onWebPushSetDevicePreferences?.(t))}
          </div>`:A}
    </div>
  `}var lo;function uo(){return(uo=e((()=>{k(),bt(),R(),L(),Cn(),w(),xa(),rr(),Sn(),lo=[[`approvalRequested`,()=>I(`configView.notifications.approvalRequested`)],[`agentFinished`,()=>I(`configView.notifications.agentFinished`)],[`agentQuestion`,()=>I(`configView.notifications.agentQuestion`)],[`scheduledTaskFailed`,()=>I(`configView.notifications.scheduledTaskFailed`)],[`backgroundTaskFailed`,()=>I(`configView.notifications.backgroundTaskFailed`)]]})))()}function fo(e,t,n){let r=a(t.formValue?.wizard)?t.formValue.wizard:{};return Dn(j`
    <details
      class="settings-section config-advanced-disclosure"
      id="config-section-wizard"
      ?open=${t.forceAdvancedSection===`wizard`}
    >
      <summary class="settings-section__heading config-advanced-disclosure__summary">
        ${I(`configForm.sections.wizard.label`)}
      </summary>
      <p class="settings-section__desc">${I(`configForm.sections.wizard.description`)}</p>
      ${Fn(Object.entries(nr).map(([i,a])=>{let o=e.properties?.[i];return o?gr({schema:{...o,default:a},value:r[i],path:[`wizard`,i],hints:t.uiHints,unsupported:new Set,disabled:n,onPatch:t.onFormPatch,onRemove:t.onFormRemove}):A}))}
      ${Fn(Qn.flatMap(n=>{let i=r[n];if(typeof i!=`string`||!i)return[];let a=S([`wizard`,n],t.uiHints);return[z({title:a?.label??e.properties?.[n]?.title??he(n),description:i})]}))}
    </details>
  `)}function po(){return(po=e((()=>{k(),Cr(),vr(),R(),L(),er()})))()}function mo(e){let t=e.replace(/-([a-zA-Z])/g,(e,t)=>t.toUpperCase());return I(`languages.${t}`)}function ho(e,t,n){let r=e??`system`,i=`${I(`common.system`)} (${mo(t)})`;return j`
    <wa-select
      class="settings-select"
      .value=${r}
      @change=${e=>{let t=e.currentTarget.value;n(t===`system`?void 0:t)}}
    >
      <span slot="label" class="settings-control__sr-label">${I(`quickSettings.language`)}</span>
      <wa-option value="system" .label=${i} .selected=${r===`system`}>
        ${i}
      </wa-option>
      ${Tt.map(e=>{let t=mo(e);return j`
          <wa-option value=${e} .label=${t} .selected=${e===r}>
            ${t}
          </wa-option>
        `})}
    </wa-select>
  `}function go(){return(go=e((()=>{k(),Bn(),L()})))()}function _o(e){return I(e===`profile`?`configView.profileSyncedHint`:e===`device-local`?`quickSettings.personal.browserOnly`:e===`pending`?`configView.syncPendingHint`:`configView.syncedHint`)}function vo(e){let t=U(e.localeResetValue?mo(e.localeResetValue):I(`common.system`),e.localeOverridden),n=_o(e.localeProvenance);return j`
    <section id=${m.language} class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`quickSettings.language`)}</h2>
      </div>
      <div class="settings-group">
        ${z({title:I(`quickSettings.language`),description:j`${t} ${n}`,control:ho(e.localeOverride,e.systemLocale,e.onLocaleChange)})}
      </div>
    </section>
  `}function yo(e){let t=e.state;if(!t||!e.onSelect)return A;let n=t.selectedDeviceId.trim(),r=t.devices.some(e=>e.deviceId===n),i=[{label:e.systemDefaultLabel,value:``},...t.devices.map(e=>({label:e.label,value:e.deviceId})),...n&&!r?[{label:e.fallbackLabel(t.devices.length+1),value:n}]:[]],a=!1,o=()=>{a||!t.permissionRequired||(a=!0,e.onRefresh?.())},s=e=>{e.button===0&&o()},c=e=>{[`Enter`,` `,`ArrowDown`,`ArrowUp`,`F4`].includes(e.key)&&o()},l=t.error?j`<span role="alert">${t.error}</span>`:!t.loading&&t.devices.length===0?e.emptyLabel:void 0;return z({title:e.title,description:j`${l?j`${l}<br />`:A}${I(`quickSettings.personal.browserOnly`)}`,control:j`
      <select
        class="settings-select settings-select--media-device"
        data-settings-microphone=${e.dataAttribute===`microphone`?``:A}
        data-settings-camera=${e.dataAttribute===`camera`?``:A}
        aria-label=${e.title}
        .value=${n}
        @pointerdown=${s}
        @keydown=${c}
        @change=${t=>e.onSelect?.(t.currentTarget.value)}
      >
        ${i.map(e=>j`
            <option value=${e.value} ?selected=${e.value===n}>
              ${e.label}
            </option>
          `)}
      </select>
    `})}function bo(e){return yo({state:e.microphone,title:I(`chat.composer.microphoneInput`),systemDefaultLabel:I(`chat.composer.systemDefaultMicrophone`),emptyLabel:I(`chat.composer.noMicrophones`),fallbackLabel:e=>I(`chat.composer.microphoneFallback`,{number:String(e)}),dataAttribute:`microphone`,onRefresh:e.onMicrophoneRefresh,onSelect:e.onMicrophoneSelect})}function xo(e){return yo({state:e.camera,title:I(`chat.composer.cameraInput`),systemDefaultLabel:I(`chat.composer.systemDefaultCamera`),emptyLabel:I(`chat.composer.noCameras`),fallbackLabel:e=>I(`chat.composer.cameraFallback`,{number:String(e)}),dataAttribute:`camera`,onRefresh:e.onCameraRefresh,onSelect:e.onCameraSelect})}function So(e,t){let n=e.chatFollowUpMode??`server`,r=e.serverQueueMode??I(`chat.followUpModeLoading`),i=e.chatFollowUpMode?I(`chat.followUpModeOverriding`,{mode:r}):I(`chat.followUpModeUsingServer`,{mode:r}),a=U(P.chatMessageMaxWidth,e.chatMessageMaxWidth!==void 0),o=U(e.chatSendShortcutResetValue===`modifier-enter`?I(`chat.sendShortcutModifierEnter`):I(`chat.sendShortcutEnter`),e.chatSendShortcutOverridden),s=_o(e.chatSendShortcutProvenance),c=_o(e.chatFollowUpModeProvenance),l=U(I(`chat.catalogOpenTargetViewer`),e.catalogOpenTarget!==P.catalogOpenTarget),u=U(I(`common.enabled`),(e.composerHoldToRecord??P.composerHoldToRecord)!==P.composerHoldToRecord),d=U(I(`common.disabled`),e.chatCollapseTaskProgress!==P.chatCollapseTaskProgress);return j`
    <section id=${m.chat} class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`configView.chatPrefs.title`)}</h2>
      </div>
      <div class="settings-group">
        ${z({title:I(`configView.chatPrefs.messageWidth`),description:j`${I(`configView.chatPrefs.messageWidthHint`)}<br />
            ${a} ${I(`quickSettings.personal.browserOnly`)}`,control:t})}
        ${B({title:I(`configView.chatPrefs.collapseTaskProgress`),description:j`${I(`configView.chatPrefs.collapseTaskProgressHint`)}<br />
            ${d} ${I(`quickSettings.personal.browserOnly`)}`,checked:e.chatCollapseTaskProgress,onChange:e.setChatCollapseTaskProgress})}
        ${Z({title:I(`chat.sendShortcut`),value:e.chatSendShortcut,setting:`send-shortcut`,description:j`${o} ${s}`,options:[{value:`enter`,label:I(`chat.sendShortcutEnter`)},{value:`modifier-enter`,label:I(`chat.sendShortcutModifierEnter`)}],onChange:t=>e.setChatSendShortcut(lt(t))})}
        ${z({title:I(`chat.followUpMode`),description:j`${i} ${c}`,control:j`
            <select
              class="settings-select"
              data-settings-follow-up-mode
              aria-label=${I(`chat.followUpMode`)}
              .value=${n}
              @change=${t=>{let n=t.currentTarget.value;e.setChatFollowUpMode(n===`server`?void 0:we(n))}}
            >
              <option value="server" ?selected=${n===`server`}>
                ${I(`chat.followUpModeServer`,{mode:r})}
              </option>
              <option value="steer" ?selected=${n===`steer`}>
                ${I(`chat.followUpModeSteer`)}
              </option>
              <option value="queue" ?selected=${n===`queue`}>
                ${I(`chat.followUpModeQueue`)}
              </option>
            </select>
            ${e.chatFollowUpModeOverridden?j`<button
                  type="button"
                  class="btn btn--sm"
                  @click=${e.resetChatFollowUpMode}
                >
                  ${I(`chat.followUpModeReset`)}
                </button>`:A}
          `})}
        ${Z({title:I(`chat.catalogOpenTarget`),value:e.catalogOpenTarget,setting:`catalog-open-target`,description:j`${l}
          ${I(`quickSettings.personal.browserOnly`)}`,options:[{value:`viewer`,label:I(`chat.catalogOpenTargetViewer`)},{value:`terminal`,label:I(`chat.catalogOpenTargetTerminal`)}],onChange:t=>e.setCatalogOpenTarget(Fe(t))})}
        ${bo(e)} ${xo(e)}
        ${e.setComposerHoldToRecord?B({title:I(`chat.composer.holdToRecordSetting`),description:j`${I(`chat.composer.holdToRecordSettingDescription`)}<br />
                ${u} ${I(`quickSettings.personal.browserOnly`)}`,checked:e.composerHoldToRecord??P.composerHoldToRecord,onChange:e.setComposerHoldToRecord}):A}
      </div>
    </section>
  `}function Co(e){if(!e.setLobsterPetVisits||!e.setLobsterPetSounds)return A;let t=e.lobsterPetVisits??P.lobsterPetVisits,n=e.lobsterPetSounds??P.lobsterPetSounds,r=U(I(`common.enabled`),t!==P.lobsterPetVisits),i=U(I(`common.disabled`),n!==P.lobsterPetSounds),a=Kt(),o=zt.filter(e=>a.has(e.id)).length;return j`
    <section class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`quickSettings.appearance.lobsterdex`)}</h2>
      </div>
      <div class="settings-group">
        ${B({title:I(`quickSettings.appearance.lobsterVisits`),description:t?j`${I(`quickSettings.appearance.lobsterVisitsOn`)}<br />
                ${r} ${I(`quickSettings.personal.browserOnly`)}`:j`${I(`quickSettings.appearance.lobsterVisitsOff`)}<br />
                ${r} ${I(`quickSettings.personal.browserOnly`)}`,checked:t,onChange:t=>e.setLobsterPetVisits?.(t)})}
        ${B({title:I(`quickSettings.appearance.lobsterSounds`),description:n?j`${I(`quickSettings.appearance.lobsterSoundsOn`)}<br />
                ${i} ${I(`quickSettings.personal.browserOnly`)}`:j`${I(`quickSettings.appearance.lobsterSoundsOff`)}<br />
                ${i} ${I(`quickSettings.personal.browserOnly`)}`,checked:n,onChange:t=>e.setLobsterPetSounds?.(t),onAct:e=>{e&&Wt()}})}
        ${z({title:I(`quickSettings.appearance.lobsterdex`),description:I(`quickSettings.appearance.lobsterdexSeen`,{seen:String(o),total:String(zt.length)}),stacked:!0,control:j`
            <div class="lobsterdex__gallery">
              <div class="lobsterdex">
                ${zt.map(e=>{let t=qt(e),n=a.get(e.id),r=n!==void 0,i=n?.shinySeenAt!=null,o=r?n.name??nn(e.id):`?`,s=i?`${o} ✦`:o,c=rn[e.id],l=r?c.flavor:c.hint,u=r&&n.firstSeenAt!==null?I(`quickSettings.appearance.lobsterdexFirstVisited`,{name:o,date:new Date(n.firstSeenAt).toLocaleDateString()}):null,d=[s,l,u].filter(e=>e!==null).join(`
`);return j`
                    <openclaw-tooltip>
                      <span
                        class="lobsterdex__mini lobster-pet--palette-${e.id} ${r?``:`lobsterdex__mini--unseen`}"
                        style=${Yt(t)}
                        tabindex="0"
                        role="img"
                        aria-label=${d}
                      >
                        ${Bt(t,{standalone:!0})}
                        ${i?j`<span class="lobsterdex__mini-star" aria-hidden="true">✦</span>`:A}
                      </span>
                      <span slot="content" class="lobsterdex__tooltip">
                        <strong>${s}</strong>
                        <span>${l}</span>
                        ${u?j`<span>${u}</span>`:A}
                      </span>
                    </openclaw-tooltip>
                  `})}
              </div>
              ${e.lobsterdexHref?j`<a
                    class="btn btn--sm lobsterdex__open"
                    href=${e.lobsterdexHref}
                    @click=${t=>{ie(t)&&(t.preventDefault(),e.onOpenLobsterdex?.())}}
                    >${I(`quickSettings.appearance.lobsterdexOpen`)}</a
                  >`:A}
            </div>
          `})}
      </div>
    </section>
  `}function wo(e){let t=[...e.hiddenSessionCatalogIds].toSorted(),n=U(I(`common.enabled`),e.sidebarLiveActivity!==P.sidebarLiveActivity),r=e.setSessionDeleteConfirm,i=e.sessionDeleteConfirm??P.sessionDeleteConfirm,a=U(I(`common.enabled`),i!==P.sessionDeleteConfirm);return j`
    <section id=${m.sidebar} class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`configView.sidebarPrefs.title`)}</h2>
      </div>
      <p class="settings-section__desc">${I(`configView.sidebarPrefs.hint`)}</p>
      <div class="settings-group">
        ${B({title:I(`configView.sidebarPrefs.liveActivity`),description:j`${I(`configView.sidebarPrefs.liveActivityHint`)}<br />
            ${n} ${I(`quickSettings.personal.browserOnly`)}`,checked:e.sidebarLiveActivity,onChange:e.setSidebarLiveActivity})}
        ${r?B({title:I(`configView.sidebarPrefs.deleteConfirm`),description:j`${I(`configView.sidebarPrefs.deleteConfirmHint`)}<br />
                ${a} ${I(`quickSettings.personal.browserOnly`)}`,checked:i,onChange:r}):A}
      </div>
      ${t.length>0?j`
            <div class="settings-section__header settings-section__header--subsection">
              <h3 class="settings-section__heading">${I(`chat.sidebar.hiddenSessionSections`)}</h3>
            </div>
            <div class="settings-group">
              ${t.map(t=>z({title:e.hiddenSessionCatalogLabels.get(t)??t,description:I(`quickSettings.personal.browserOnly`),control:j`<button
                    type="button"
                    class="btn btn--sm"
                    @click=${()=>e.setSessionCatalogHidden(t,!1)}
                  >
                    ${I(`chat.sidebar.showSessionSection`)}
                  </button>`}))}
            </div>
          `:A}
      <div class="settings-section__header settings-section__header--subsection">
        <h3 class="settings-section__heading">${I(`configView.sessionObserver.title`)}</h3>
      </div>
      <p class="settings-section__desc">${I(`configView.sessionObserver.hint`)}</p>
      ${ma({enabled:e.sessionObserverEnabled!==!1,utilityModel:e.sessionObserverUtilityModel,resolvedUtilityModel:e.sessionObserverResolvedModel,models:e.sessionObserverModels??[],modelsUnavailable:e.sessionObserverModelsUnavailable===!0,disabled:e.sessionObserverDisabled===!0,onEnabledChange:t=>e.setSessionObserverEnabled?.(t),onUtilityModelChange:t=>e.setSessionObserverUtilityModel?.(t)})}
    </section>
  `}function To(){return(To=e((()=>{k(),je(),Vt(),ln(),It(),Gt(),St(),R(),L(),go(),h(),ga(),xa()})))()}function Eo(e,t){return e===`custom`&&t!==`custom`?j`<span class="settings-theme-card__icon" aria-hidden="true"
      >${F.download}</span
    >`:j`
    <span class="settings-theme-card__palette" aria-hidden="true">
      <span class="settings-theme-card__chip settings-theme-card__chip--accent"></span>
      <span class="settings-theme-card__chip settings-theme-card__chip--accent-2"></span>
      <span class="settings-theme-card__chip settings-theme-card__chip--bg"></span>
    </span>
  `}function Do(e){return e.hasCustomTheme&&e.customThemeLabel?e.customThemeLabel:I(`configView.appearance.importedTheme`)}function Oo(){(typeof requestAnimationFrame==`function`?requestAnimationFrame:e=>window.setTimeout(()=>e(0),0))(()=>{let e=globalThis.document?.querySelector(`[data-custom-theme-import-input]`);e&&(typeof e.scrollIntoView==`function`&&e.scrollIntoView({block:`center`,behavior:vn()}),e.focus(),e.select())})}function ko(e,t){let n=Object.entries(et).map(([e,t])=>({value:e,label:e===`system`?I(`configView.appearance.fonts.system`):t.label,description:I(`configView.appearance.fontNotes.${e}`),labelStyle:`font-family: ${t.stack}`}));return j`
    <section class="settings-section">
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${I(`configView.appearance.typography`)}</h2>
      </div>
      <div class="settings-group">
        ${[`ui`,`chat`].map(r=>{let i=r===`ui`,a=I(`configView.appearance.fonts.${r}`),o=Qe[e.theme][r];return z({title:a,description:_o(i?e.fontUiProvenance:e.fontChatProvenance),stackedOnNarrow:!0,control:Vn({id:`settings-font-${r}`,label:a,value:(i?e.fontUi:e.fontChat)??`theme`,options:[{value:`theme`,label:I(`configView.appearance.fonts.themeDefault`),description:I(`configView.appearance.fonts.themeFace`,{theme:t,face:et[o].label}),labelStyle:`font-family: ${et[o].stack}`},...n],onOpen:st,onChange:t=>(i?e.setFontUi:e.setFontChat)(rt(t))})})})}
        <div class="settings-row settings-row--stacked">
          <div class="settings-typography-preview">
            <div class="settings-typography-preview__caption">
              ${I(`configView.appearance.fonts.previewCaption`)}
            </div>
            <p class="settings-typography-preview__prose">
              ${I(`configView.appearance.fonts.previewProse`)}
            </p>
            <code class="settings-typography-preview__code"
              >${I(`configView.appearance.fonts.previewCode`)}</code
            >
          </div>
        </div>
      </div>
    </section>
  `}function Ao(e,t){let n=e.viewState,r=e.hasCustomTheme||e.customThemeImportExpanded===!0;r&&e.customThemeImportFocusToken!=null&&e.customThemeImportFocusToken!==n.lastCustomThemeImportFocusToken&&(n.lastCustomThemeImportFocusToken=e.customThemeImportFocusToken,Oo());let i=Do(e),a=[...Mo.map(e=>({id:e.id,label:I(e.labelKey),description:I(e.descriptionKey)})),{id:`custom`,label:e.hasCustomTheme?i:I(`configView.appearance.import`),description:e.hasCustomTheme?I(`configView.appearance.importedFrom`,{name:i}):I(`configView.appearance.importHint`)}],o=a.find(t=>t.id===e.themeResetValue)?.label??I(`configView.themes.claw.label`),s=e.themeModeResetValue===`light`?I(`common.light`):e.themeModeResetValue===`dark`?I(`common.dark`):I(`common.system`),c=_o(e.themeProvenance),l=_o(e.themeModeProvenance),u=_o(e.accentProvenance),d=!!(e.accent&&!No.some(t=>t.hex===e.accent)),f=No.find(t=>t.hex===e.accent),p=e.accent==null?I(`configView.appearance.usingInheritedAccent`):I(`configView.appearance.usingAccent`,{value:I(f?f.labelKey:`configView.appearance.customAccent`)});return j`
    <div class="settings-page">
      ${vo(e)}
      <section id=${m.theme} class="settings-section">
        <div class="settings-section__header">
          <h2 class="settings-section__heading">${I(`configView.appearance.theme`)}</h2>
        </div>
        <p class="settings-section__desc">
          ${I(`configView.appearance.chooseTheme`)}
          ${U(o,e.themeOverridden)}
          ${c}
        </p>
        <div class="settings-group">
          <div class="settings-row settings-row--stacked">
            <div class="settings-theme-grid">
              ${a.map(t=>j`
                  <button
                    class="settings-theme-card settings-theme-card--${t.id} ${t.id===e.theme?`settings-theme-card--active`:``}"
                    aria-pressed=${t.id===`custom`&&!e.hasCustomTheme?A:String(t.id===e.theme)}
                    title=${t.description}
                    @click=${n=>{if(t.id===`custom`&&!e.hasCustomTheme){e.onOpenCustomThemeImport?.();return}if(t.id!==e.theme||t.id===e.themeResetValue&&e.themeOverridden){let r={element:n.currentTarget??void 0};e.setTheme(t.id,r)}}}
                  >
                    ${Eo(t.id,e.theme)}
                    <span class="settings-theme-card__label">${t.label}</span>
                  </button>
                `)}
            </div>
          </div>
          ${z({title:I(`common.colorMode`),description:j`${U(s,e.themeModeOverridden)}
            ${l}`,stackedOnNarrow:!0,control:Tn({value:e.themeMode,options:[{value:`system`,label:I(`common.system`)},{value:`light`,label:I(`common.light`)},{value:`dark`,label:I(`common.dark`)}],ariaLabel:I(`common.colorMode`),onChange:(t,n)=>e.setThemeMode(t,{element:n}),onReselect:(t,n)=>{e.themeModeOverridden&&t===e.themeModeResetValue&&e.setThemeMode(t,{element:n})}})})}
          <div class="settings-row settings-row--stacked">
            ${r?j`
                  <div class="settings-theme-import">
                    <div class="settings-theme-import__copy">
                      <div class="settings-theme-import__title">
                        ${I(`configView.appearance.importFromTweakcn`)}
                      </div>
                      <p class="settings-theme-import__hint">
                        ${I(`configView.appearance.tweakcnInstructions`)}
                      </p>
                    </div>
                    <a
                      class="settings-theme-import__external"
                      href="https://tweakcn.com/editor/theme"
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      ${I(`configView.appearance.browseTweakcn`)} ${F.externalLink}
                    </a>
                    <label class="settings-theme-import__field">
                      <span class="settings-theme-import__label"
                        >${I(`configView.appearance.themeLink`)}</span
                      >
                      ${t.customThemeImport}
                    </label>
                    <div class="settings-theme-import__actions">
                      <button
                        class="btn btn--sm primary"
                        ?disabled=${e.customThemeImportBusy||e.customThemeImportUrl.trim().length===0}
                        @click=${e.onImportCustomTheme}
                      >
                        ${e.customThemeImportBusy?I(`common.importing`):e.hasCustomTheme?I(`configView.appearance.replace`,{name:i}):I(`configView.appearance.importTheme`)}
                      </button>
                      ${e.hasCustomTheme?j`<button
                            class="btn btn--sm danger"
                            @click=${e.onClearCustomTheme}
                          >
                            ${I(`configView.appearance.clear`,{name:i})}
                          </button>`:A}
                    </div>
                    ${e.hasCustomTheme?j`<div class="settings-theme-import__meta">
                          <span class="settings-theme-import__meta-label"
                            >${I(`configView.appearance.loaded`)}</span
                          >
                          <span class="settings-theme-import__meta-value"
                            >${i} · ${e.customThemeSourceUrl??`tweakcn`}</span
                          >
                        </div>`:A}
                    ${e.customThemeImportMessage?j`<div
                          class="settings-theme-import__message settings-theme-import__message--${e.customThemeImportMessage.kind}"
                          role=${e.customThemeImportMessage.kind===`error`?`alert`:`status`}
                        >
                          ${e.customThemeImportMessage.text}
                        </div>`:A}
                  </div>
                `:j`<p class="settings-theme-import__inline-hint">
                  ${I(`configView.appearance.inlineHintBefore`)}
                  <strong>${I(`configView.appearance.import`)}</strong>
                  ${I(`configView.appearance.inlineHintAfter`)}
                </p>`}
          </div>
        </div>
      </section>

      <section id=${m.accent} class="settings-section">
        <div class="settings-section__header">
          <h2 class="settings-section__heading">${I(`configView.appearance.accent`)}</h2>
        </div>
        <p class="settings-section__desc">${I(`configView.appearance.accentHint`)}</p>
        <div class="settings-group">
          <div class="settings-row settings-row--stacked">
            <div class="settings-accent-swatches">
              ${No.map(t=>{let n=t.hex===e.accent,r=I(t.labelKey),i=t.hex?``:` settings-accent-theme--${e.theme}`;return j`
                  <button
                    type="button"
                    class="settings-accent-swatch${i} ${n?`settings-accent-swatch--active`:``}"
                    style=${be({"--settings-accent-swatch":t.hex??`var(--theme-chip-accent, var(--accent))`})}
                    data-accent-preset=${t.id}
                    aria-label=${r}
                    aria-pressed=${String(n)}
                    title=${r}
                    @click=${()=>e.setAccent(t.hex)}
                  >
                    ${n?j`<span class="settings-accent-swatch__check" aria-hidden="true"
                          >${F.check}</span
                        >`:A}
                  </button>
                `})}
              <span
                class="settings-accent-swatch settings-accent-swatch--custom ${d?`settings-accent-swatch--active`:``}"
                style=${be({"--settings-accent-swatch":e.accent??No[1].hex,"--settings-accent-swatch-ink":Ee(e.accent??No[1].hex)})}
              >
                <input
                  type="color"
                  class="settings-accent-swatch__input"
                  data-accent-custom
                  aria-label=${I(`configView.appearance.customAccent`)}
                  aria-describedby="settings-accent-status"
                  title=${I(`configView.appearance.customAccent`)}
                  .value=${e.accent??No[1].hex}
                  @input=${t=>e.setAccent(t.currentTarget.value)}
                />
                <span class="settings-accent-swatch__picker" aria-hidden="true"
                  >${F.pipette}</span
                >
              </span>
            </div>
          </div>
        </div>
        <p id="settings-accent-status" class="settings-section__desc settings-accent-status">
          <span class="settings-accent-status__selection">${p}</span>
          <span class="settings-accent-status__scope">${u}</span>
        </p>
      </section>

      ${ko(e,a.find(t=>t.id===e.theme).label)}

      <section id=${m.textSize} class="settings-section">
        <div class="settings-section__header">
          <h2 class="settings-section__heading">${I(`configView.appearance.textSize`)}</h2>
        </div>
        <p class="settings-section__desc">
          ${U(`${P.textScale}%`,e.textScaleOverridden)}
          ${I(`quickSettings.personal.browserOnly`)}
        </p>
        <div class="settings-group">
          <div class="settings-row settings-row--stacked">
            <div class="settings-text-scale">
              <div class="settings-text-scale__options">
                ${Ne.map(t=>j`
                    <button
                      type="button"
                      class="settings-text-scale__btn ${t===e.textScale?`active`:``}"
                      aria-pressed=${String(t===e.textScale)}
                      @click=${()=>e.setTextScale(t)}
                    >
                      <span class="settings-text-scale__sample">${I(jo[t])}</span>
                      <span class="settings-text-scale__label">${t}%</span>
                    </button>
                  `)}
              </div>
            </div>
          </div>
        </div>
      </section>

      ${wo(e)} ${Co(e)}
      ${So(e,t.chatMessageWidth)}

      <section id=${m.connection} class="settings-section">
        <div class="settings-section__header">
          <h2 class="settings-section__heading">${I(`configView.connection.title`)}</h2>
        </div>
        <div class="settings-group">
          ${z({title:I(`configView.connection.gateway`),control:H(e.gatewayUrl||`-`,{mono:!0})})}
          ${z({title:I(`configView.connection.status`),control:V({kind:e.connected?`ok`:`muted`,label:e.connected?I(`common.connected`):I(`common.offline`)})})}
          ${e.assistantName?z({title:I(`configView.connection.assistant`),control:H(e.assistantName)}):A}
        </div>
      </section>
    </div>
  `}var jo,Mo,No;function Po(){return(Po=e((()=>{k(),ye(),je(),dt(),bt(),Hn(),R(),L(),h(),To(),jo={90:`configView.textSizes.small`,100:`configView.textSizes.default`,110:`configView.textSizes.large`,125:`configView.textSizes.xl`,140:`configView.textSizes.xxl`},Mo=[{id:`claw`,labelKey:`configView.themes.claw.label`,descriptionKey:`configView.themes.claw.description`},{id:`knot`,labelKey:`configView.themes.knot.label`,descriptionKey:`configView.themes.knot.description`},{id:`dash`,labelKey:`configView.themes.dash.label`,descriptionKey:`configView.themes.dash.description`},{id:`absolutely`,labelKey:`configView.themes.absolutely.label`,descriptionKey:`configView.themes.absolutely.description`},{id:`tide`,labelKey:`configView.themes.tide.label`,descriptionKey:`configView.themes.tide.description`},{id:`beacon`,labelKey:`configView.themes.beacon.label`,descriptionKey:`configView.themes.beacon.description`},{id:`phosphor`,labelKey:`configView.themes.phosphor.label`,descriptionKey:`configView.themes.phosphor.description`},{id:`crt`,labelKey:`configView.themes.crt.label`,descriptionKey:`configView.themes.crt.description`},{id:`manuscript`,labelKey:`configView.themes.manuscript.label`,descriptionKey:`configView.themes.manuscript.description`},{id:`rose`,labelKey:`configView.themes.rose.label`,descriptionKey:`configView.themes.rose.description`},{id:`miami`,labelKey:`configView.themes.miami.label`,descriptionKey:`configView.themes.miami.description`}],No=[{id:`default`,hex:void 0,labelKey:`configView.appearance.accents.default`},{id:`claw`,hex:`#ff5c5c`,labelKey:`configView.appearance.accents.claw`},{id:`coral`,hex:`#ff8066`,labelKey:`configView.appearance.accents.coral`},{id:`amber`,hex:`#f5b942`,labelKey:`configView.appearance.accents.amber`},{id:`mint`,hex:`#52c99a`,labelKey:`configView.appearance.accents.mint`},{id:`teal`,hex:`#35b9b0`,labelKey:`configView.appearance.accents.teal`},{id:`blue`,hex:`#5b9cf6`,labelKey:`configView.appearance.accents.blue`},{id:`violet`,hex:`#a78bfa`,labelKey:`configView.appearance.accents.violet`},{id:`pink`,hex:`#f472b6`,labelKey:`configView.appearance.accents.pink`},{id:`slate`,hex:`#8795a8`,labelKey:`configView.appearance.accents.slate`}]})))()}function Fo(e){return e.length>0?e.join(`.`):I(`configView.root`)}function Io(e,t){if(!e||!t)return[];let n=[],r=0;function i(e,t,r){n.length<Go&&n.push({path:e,from:t,to:r})}function a(e,t,n){if(e.length!==t.length||e.length>Ko)return!0;for(let r=0;r<e.length;r+=1)if(s(e[r],t[r],n+1))return!0;return!1}function o(e,t,n){let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!0;for(let i of r)if(!Object.hasOwn(t,i)||s(e[i],t[i],n+1))return!0;return!1}function s(e,t,n){return r+=1,r>Wo||n>Uo?!0:e===t?!1:typeof e==typeof t?typeof e!=`object`||!e||t===null?e!==t:Array.isArray(e)||Array.isArray(t)?Array.isArray(e)&&Array.isArray(t)?a(e,t,n+1):!0:o(e,t,n+1):!0}function c(e,t,o,s){if(r+=1,r>Wo||s>Uo||n.length>=Go||e===t)return;if(typeof e!=typeof t){i(o,e,t);return}if(typeof e!=`object`||!e||t===null){e!==t&&i(o,e,t);return}if(Array.isArray(e)||Array.isArray(t)){(Array.isArray(e)&&Array.isArray(t)&&a(e,t,s+1)||!Array.isArray(e)||!Array.isArray(t))&&i(o,e,t);return}let l=e,u=t,d=new Set([...Object.keys(l),...Object.keys(u)]);for(let e of d)c(l[e],u[e],[...o,e],s+1)}return c(e,t,[],0),n}function Lo(e,t,n){if(e.rawDiffCache?.original===t&&e.rawDiffCache.current===n)return e.rawDiffCache.diff;if(t.length>qo||n.length>qo)return e.rawDiffCache={original:t,current:n,diff:[]},e.rawDiffCache.diff;try{let r=y(t),i=y(n);if(!r||!i||typeof r!=`object`||typeof i!=`object`||Array.isArray(r)||Array.isArray(i))return e.rawDiffCache={original:t,current:n,diff:[]},[];let a=Io(r,i);return e.rawDiffCache={original:t,current:n,diff:a},a}catch{return ee()&&(e.rawDiffCache={original:t,current:n,diff:[]}),[]}}function Ro(e,t=40){if(Array.isArray(e))return I(e.length===1?`configView.itemCount`:`configView.itemCountPlural`,{count:String(e.length)});let n;try{n=JSON.stringify(e)??String(e)}catch{n=String(e)}return n.length<=t?n:r(n,t-3)+`...`}function zo(e,t){let n=e.split(`.`);return n.length===t.length&&n.every((e,n)=>e===`*`||e===t[n])}function Bo(e,t){return Object.entries(t).some(([t,n])=>!!n.sensitive&&zo(t,e))}function Vo(e,t){for(let n=1;n<=e.length;n+=1){let r=e.slice(0,n),i=Fo(r);if((S(r,t)?.sensitive??!1)||Bo(r,t)||yr(i))return!0}return!1}function Ho(e,t,n,r){let i=_r(t,e,n)>0;return!r&&t!=null&&(Vo(e,n)||i)?Sr():Ro(t)}var Uo,Wo,Go,Ko,qo;function Jo(){return(Jo=e((()=>{br(),vr(),L(),oe(),Uo=64,Wo=2e4,Go=1e3,Ko=2e3,qo=2e5})))()}function Yo(e){return Xo.has(e)}var Xo;function Zo(){return(Zo=e((()=>{Xo=new Set([`defaults`,`modelByChannel`])})))()}function Qo(e,t){let n=Object.entries(e.properties??{}),r=n.filter(([e])=>!Yo(e)).map(([e,n])=>({key:e,label:S([`channels`,e],t)?.label??n.title??he(e),keys:[e]})).toSorted((e,t)=>e.label.localeCompare(t.label)||e.key.localeCompare(t.key)),i=n.filter(([e])=>Yo(e)).map(([e])=>e);return[...r,...i.length>0?[{key:null,label:I(`configView.categories.other`),keys:i}]:[]]}function $o(e){return es[e]??F.file}var es,ts,ns;function rs(){return(rs=e((()=>{Zo(),vr(),bt(),L(),es={all:F.layoutGrid,env:F.settings,update:F.download,agents:F.bot,auth:F.lock,channels:F.messageSquare,messages:F.mail,commands:F.terminal,hooks:F.link,skills:F.star,tools:F.wrench,gateway:F.globe,wizard:F.wandSparkles,meta:F.penLine,logging:F.fileText,browser:F.chrome,ui:F.panelsTopLeft,models:F.box,bindings:F.server,broadcast:F.radio,tts:F.music,session:F.users,cron:F.clock,discovery:F.search,talk:F.mic,plugins:F.asterisk,diagnostics:F.activity,cli:F.terminal,secrets:F.key,acp:F.users,mcp:F.server,__appearance__:F.sun,__notifications__:F.bell},ts=[{id:`core`,sections:[`env`,`auth`,`update`,`meta`,`logging`,`diagnostics`,`cli`,`secrets`,`wizard`]},{id:`ai`,sections:[`agents`,`models`,`skills`,`tools`,`memory`,`session`]},{id:`communication`,sections:[`channels`,`messages`,`broadcast`,`__notifications__`,`talk`,`tts`]},{id:`security`,sections:[`security`,`approvals`]},{id:`automation`,sections:[`commands`,`hooks`,`bindings`,`cron`,`plugins`]},{id:`infrastructure`,sections:[`gateway`,`browser`,`nodeHost`,`discovery`,`acp`,`mcp`]},{id:`appearance`,sections:[`__appearance__`,`ui`]}],ns=new Set(ts.flatMap(e=>e.sections))})))()}function is(e,t){if(!e||de(e)!==`object`||!e.properties)return e;let n=t.include,r=t.exclude,i={};for(let t of Object.keys(e.properties)){if(n&&n.size>0&&!n.has(t)||r&&r.size>0&&r.has(t))continue;let a=e.properties[t];a&&(i[t]=a)}return{...e,properties:i}}function as(e){return a(e)?e:null}function os(e){return e?.length?e.join(``):``}function ss(e,t,n,r,i,a){let o=os(n),s=os(r),c=e.schemaAnalysisCache;if(c&&c.schema===t&&c.includeKey===o&&c.excludeKey===s)return c.analysis;let l=is(t,{include:i,exclude:a}),u=xr(l);return e.schemaAnalysisCache={schema:t,includeKey:o,excludeKey:s,analysis:u},u}function cs(e,t){if(!e||t===`<root>`)return!1;let n=t.split(`.`),r=(e,t)=>{if(t===n.length)return e!==void 0;if(typeof e!=`object`||!e)return!1;let i=n[t];return i===`*`?Object.values(e).some(e=>r(e,t+1)):!i||!Object.hasOwn(e,i)?!1:r(e[i],t+1)};return r(e,0)}function ls(e){let t=`__OPENCLAW_CONFIG_PATHS__`,n=e.length===1?`configView.formUnsafeCount`:`configView.formUnsafeCountPlural`,[r,i=``]=I(n,{count:String(e.length),paths:t}).split(t);return j`
    <span class="config-content-callout__text">
      ${r}${e.slice(0,3).map((e,t)=>j`${t>0?`, `:``}<code>${e}</code>`)}${i}${e.length>3?j` ${I(`configView.formUnsafeMore`,{count:String(e.length-3)})}`:A}
    </span>
  `}function us(){return(us=e((()=>{k(),vr(),wr(),L()})))()}function ds(){return{rawRevealed:!1,rawDiffOpen:!1,envRevealed:!1,validityDismissed:!1,revealedSensitivePaths:new Set,lastCustomThemeImportFocusToken:null,lastConfigContextKey:null,lastFormModeForScroll:null}}function fs(e){e.rawRevealed=!1,e.rawDiffOpen=!1,e.envRevealed=!1,e.validityDismissed=!1,e.revealedSensitivePaths.clear(),e.lastCustomThemeImportFocusToken=null,e.rawDiffCache=void 0}function ps(e){let t=e.includeSections?.join(``)??``,n=e.excludeSections?.join(``)??``;return[e.configPath??``,e.gatewayUrl,e.navRootLabel??``,t,n].join(``)}function ms(e,t){let n=me(t);return n?e.revealedSensitivePaths.has(n):!1}function hs(e,t){let n=me(t);n&&(e.revealedSensitivePaths.has(n)?e.revealedSensitivePaths.delete(n):e.revealedSensitivePaths.add(n))}function gs(){return(gs=e((()=>{vr()})))()}function _s(e){return Ao(e,{chatMessageWidth:j`
      <input
        class="settings-input"
        data-settings-chat-message-width
        type="text"
        spellcheck="false"
        placeholder="48rem"
        .value=${e.chatMessageMaxWidth??``}
        @change=${t=>{let n=t.currentTarget,r=pt(n.value);if(n.value.trim()&&!r){n.setCustomValidity(I(`configView.chatPrefs.messageWidthInvalid`)),n.reportValidity();return}n.setCustomValidity(``),n.value=r??``,e.setChatMessageMaxWidth(r)}}
      />
    `,customThemeImport:j`
      <input
        class="settings-theme-import__input"
        data-custom-theme-import-input
        type="text"
        spellcheck="false"
        placeholder="https://tweakcn.com/editor/theme?theme=... or amethyst-haze"
        .value=${e.customThemeImportUrl}
        @input=${t=>e.onCustomThemeImportUrlChange(t.currentTarget.value)}
      />
    `})}function vs(e){let t=e.viewState,n=e.showModeToggle??!1,r=e.showRootTab??!0,i=e.valid==null?`unknown`:e.valid?`valid`:`invalid`,a=e.includeVirtualSections??!0,o=e.includeSections?.length?new Set(e.includeSections):null,s=e.excludeSections?.length?new Set(e.excludeSections):null,c=ss(t,as(e.schema),e.includeSections,e.excludeSections,o,s),l=c.unsupportedPaths.filter(t=>t!==`<root>`&&(!e.activeSection||t===e.activeSection||t.startsWith(`${e.activeSection}.`))&&cs(e.formValue,t)),u=l.length>0,d=e.forceShowAdvanced===!0||e.showAdvancedSettings,f=e.rawAvailable??!0,p=!!e.rawDraftPending&&f,m=n&&f?e.formMode:`form`,h=p?`raw`:m,g=e.onViewStateChange,_=e=>{queueMicrotask(()=>{let t=[(e instanceof Element?e:null)?.closest(`.config-lead`)?.parentElement?.querySelector(`.config-content`)??globalThis.document?.querySelector(`.config-content`),globalThis.document?.querySelector(`.shell--settings .content`)];for(let e of t)e&&(typeof e.scrollTo==`function`?e.scrollTo({top:0,left:0,behavior:`auto`}):(e.scrollTop=0,e.scrollLeft=0))})};t.lastFormModeForScroll!==null&&t.lastFormModeForScroll!==h&&_(null),t.lastFormModeForScroll=h;let te=ps(e);t.lastConfigContextKey!==te&&(fs(t),t.lastConfigContextKey=te);let v=t.envRevealed,y=c.schema?.properties??{},ne=new Set([`__appearance__`,`__notifications__`]),re=e=>a&&ne.has(e)&&(e===`__appearance__`||o?.has(e)===!0),ie=e=>I(`configView.sections.${e===`__appearance__`?`theme`:e===`__notifications__`?`notifications`:e}`),ae=ts.map(e=>({id:e.id,label:I(`configView.categories.${e.id}`),sections:e.sections.filter(e=>(re(e)||e in y)&&(!o||o.has(e))&&(!s||!s.has(e))).map(e=>({key:e,label:ie(e)}))})).filter(e=>e.sections.length>0),oe=Object.keys(y).filter(e=>!ns.has(e)).map(e=>({key:e,label:e.charAt(0).toUpperCase()+e.slice(1)})),se=oe.length>0?{id:`other`,label:I(`configView.categories.other`),sections:oe}:null,b=e.activeSection===`channels`?y.channels:void 0,ce=b?Qo(b,e.uiHints):[],x=ce.find(t=>t.key===e.activeSubsection)??ce[0],S=b&&x?{...c.schema,properties:{...y,channels:{...b,properties:Object.fromEntries(Object.entries(b.properties??{}).filter(([e])=>x.keys.includes(e))),required:b.required?.filter(e=>x.keys.includes(e)),additionalProperties:!1}}}:c.schema,C=S?.properties?.wizard,w=C&&(!e.activeSection||e.activeSection===`wizard`),le=C?{...S,properties:Object.fromEntries(Object.entries(S.properties??{}).filter(([e])=>e!==`wizard`))}:S,ue=[...r?[{key:null,label:e.navRootLabel??I(`nav.settings`)}]:[],...[...ae,...se?[se]:[]].flatMap(e=>e.sections.map(e=>({key:e.key,label:e.label})))],de=e.settingsLayout??`tabs`,pe=[...ae,...se?[se]:[]];function me(){return j`
      <div class="config-accordion-nav">
        ${pe.map(t=>{let n=t.sections.some(t=>t.key===e.activeSection),r=`config-accordion-panel-${t.id}`;return j`
            <div class="config-accordion-group">
              <button
                class="config-accordion-group__header ${n?`config-accordion-group__header--active`:``}"
                aria-expanded=${n?`true`:`false`}
                aria-controls=${r}
                @click=${r=>{let i=t.sections[0]?.key??null;e.onSectionChange(n?null:i),_(r.currentTarget)}}
              >
                <span class="config-accordion-group__icon">
                  ${$o(t.sections[0]?.key??`default`)}
                </span>
                <span>${t.label}</span>
                <svg
                  class="config-accordion-group__chevron ${n?`config-accordion-group__chevron--open`:``}"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  width="14"
                  height="14"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div id=${r} class="config-accordion-group__items" ?hidden=${!n}>
                ${t.sections.map(t=>j`<button
                    class="config-accordion-group__item ${e.activeSection===t.key?`config-accordion-group__item--active`:``}"
                    @click=${n=>{e.onSectionChange(t.key),_(n.currentTarget)}}
                  >
                    <span class="config-accordion-group__item-icon">
                      ${$o(t.key)}
                    </span>
                    ${t.label}
                  </button>`)}
              </div>
            </div>
          `})}
      </div>
    `}let T=h===`raw`&&e.raw!==e.originalRaw;(!T||h!==`raw`)&&t.rawDiffOpen&&(t.rawDiffOpen=!1),(!T||h!==`raw`||!t.rawDiffOpen)&&(t.rawDiffCache=void 0);let he=h===`raw`&&T&&t.rawDiffOpen?Lo(t,e.originalRaw,e.raw):[];h===`raw`&&T&&t.rawDiffOpen&&!ee()&&fe().then(()=>g()).catch(()=>void 0);let E=e.loading||e.saving||e.applying||e.updating,D=e.mutationAllowed!==!1,ge=e.connected&&D&&!E&&T,_e=a&&h===`form`&&e.activeSection===null&&!!o?.has(`__appearance__`),ve=T&&h===`raw`?j`<details
          class="config-diff"
          ?open=${t.rawDiffOpen}
          @toggle=${e=>{let n=e.target;t.rawDiffOpen!==n.open&&(t.rawDiffOpen=n.open,n.open||(t.rawDiffCache=void 0),g())}}
        >
          <summary class="config-diff__summary">
            <span>${I(`configView.viewPendingChangesRaw`)}</span>
            <svg
              class="config-diff__chevron"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </summary>
          <div class="config-diff__content">
            ${he.length>0?he.map(n=>j`<div class="config-diff__item">
                    <div class="config-diff__path">${Fo(n.path)}</div>
                    <div class="config-diff__values">
                      <span class="config-diff__from"
                        >${Ho(n.path,n.from,e.uiHints,t.rawRevealed)}</span
                      >
                      <span class="config-diff__arrow">→</span>
                      <span class="config-diff__to"
                        >${Ho(n.path,n.to,e.uiHints,t.rawRevealed)}</span
                      >
                    </div>
                  </div>`):j`<div class="config-diff__item">${I(`configView.rawDiffUnavailable`)}</div>`}
          </div>
        </details>`:A,O=de!==`accordion`&&ue.length>1,ye=O?ar({id:`config-sections`,active:e.activeSection??`root`,tabs:ue.map(e=>({value:e.key??`root`,label:e.label})),ariaLabel:I(`common.settingsSections`),panelId:`config-section-panel`,onSelect:t=>e.onSectionChange(t===`root`?null:t),onActivate:_}):A,k=n||O,be=i===`invalid`&&!t.validityDismissed,xe=k||de===`accordion`||be||!!x,M=j`<div class="config-lead">
    ${k?j`<div class="config-toolbar">
          ${n?j`<div class="config-mode-toggle">
                <button
                  class="config-mode-toggle__btn ${h===`form`?`active`:``}"
                  ?disabled=${e.schemaLoading||!e.schema||p}
                  title=${p?I(`configView.rawDraftPendingFormTitle`):u?I(`configView.formUnsafeTitle`):``}
                  @click=${()=>e.onFormModeChange(`form`)}
                >
                  ${I(`configView.form`)}
                </button>
                <button
                  class="config-mode-toggle__btn ${h===`raw`?`active`:``}"
                  ?disabled=${!f}
                  title=${I(f?`configView.rawTitle`:`configView.rawUnavailableTitle`)}
                  @click=${()=>e.onFormModeChange(`raw`)}
                >
                  ${I(`configView.raw`)}
                </button>
              </div>`:A}
          ${ye}
        </div>`:A}
    ${de===`accordion`?me():A}
    ${x&&h===`form`?j`<div class="config-toolbar">
          <label class="field">
            <span>${I(`configView.channelSettings`)}</span>
            <select
              class="settings-select"
              .value=${x.key??``}
              @change=${t=>{let n=t.currentTarget;e.onSubsectionChange(n.value||null),_(t.currentTarget)}}
            >
              ${ce.map(e=>j`<option value=${e.key??``} ?selected=${e.key===x.key}>
                    ${e.label}
                  </option>`)}
            </select>
          </label>
        </div>`:A}
    ${be?j`<div class="config-validity-warning">
          <svg
            class="config-validity-warning__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="16"
            height="16"
          >
            <path
              d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
            ></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <span class="config-validity-warning__text">${I(`configView.invalidConfig`)}</span>
          <button
            class="btn btn--sm"
            @click=${()=>{t.validityDismissed=!0,g()}}
          >
            ${I(`configView.dismissWarning`)}
          </button>
        </div>`:A}
  </div>`;return j`
    ${xe?M:A}
    <div
      id="config-section-panel"
      class="config-content"
      role=${O?`tabpanel`:`region`}
      aria-labelledby=${O?`config-sections-tab-${e.activeSection??`root`}`:A}
      aria-label=${O?A:I(`common.settingsSections`)}
    >
      ${e.activeSection===`__appearance__`?a?_s(e):A:e.activeSection===`__notifications__`?a?co(e):A:h===`form`?j`
                ${u&&n&&f?j`<div class="config-content-callout">
                      <div class="callout info">
                        ${ls(l)}
                        <button
                          type="button"
                          class="btn btn--sm"
                          @click=${()=>e.onFormModeChange(`raw`)}
                        >
                          ${I(`configView.openRawEditor`)}
                        </button>
                      </div>
                    </div>`:A}
                ${_e?_s(e):A}
                ${e.schemaLoading?j`<div class="config-loading">
                      <div class="config-loading__spinner"></div>
                      <span>${I(`configView.loadingSchema`)}</span>
                    </div>`:hr({schema:le,uiHints:e.uiHints,value:e.formValue,embedded:e.embeddedEditor===!0||!!w,rawAvailable:f,disabled:E||!e.formValue||!D,unsupportedPaths:c.unsupportedPaths,onPatch:e.onFormPatch,onRemove:e.onFormRemove,activeSection:e.activeSection,activeSubsection:null,showAdvanced:d,forceAdvancedSection:e.forceAdvancedSection,onShowAdvanced:()=>e.setShowAdvancedSettings(!0),onHideAdvanced:e.forceShowAdvanced?void 0:()=>e.setShowAdvancedSettings(!1),sectionActions:e.activeSection===`env`?j`<button
                              class="btn btn--sm ${v?`active`:``}"
                              aria-pressed=${v?`true`:`false`}
                              title=${I(v?`configView.hideEnvValues`:`configView.revealEnvValues`)}
                              @click=${()=>{t.envRevealed=!t.envRevealed,g()}}
                            >
                              ${v?F.eyeOff:F.eye}
                              ${I(`configView.peek`)}
                            </button>`:void 0,showSectionDocs:e.showSectionDocs,sectionPrelude:e.sectionPrelude,revealSensitive:e.activeSection===`env`&&v,isSensitivePathRevealed:e=>ms(t,e),onToggleSensitivePath:e=>{hs(t,e),g()}})}
                ${w&&!e.schemaLoading?fo(C,e,E||!e.formValue||!D):A}
              `:(()=>{let n=_r(e.formValue,[],e.uiHints),r=n>0&&!t.rawRevealed;return j`<div class="settings-page">
                  ${ve}
                  <!-- Raw editor: one group surface owning file-level operations. -->
                  <div class="settings-group">
                    <div class="settings-row settings-row--stacked">
                      <div class="config-raw-actions">
                        ${e.onOpenFile&&e.openFileAllowed!==!1?j`<button class="btn btn--sm" @click=${e.onOpenFile}>
                              ${F.fileText} ${I(`configView.open`)}
                            </button>`:A}
                        <button
                          class="btn btn--sm"
                          ?disabled=${E||!T}
                          @click=${e.onRawDiscard}
                        >
                          ${I(`configView.rawDiscard`)}
                        </button>
                        <button
                          class="btn btn--sm primary"
                          ?disabled=${!ge}
                          aria-busy=${e.saving?`true`:`false`}
                          @click=${e.onSave}
                        >
                          ${e.saving?j`<span class="config-action-spinner" aria-hidden="true"
                                  >${F.loader}</span
                                >${I(`common.saving`)}`:I(`common.save`)}
                        </button>
                      </div>
                      <div class="field config-raw-field">
                        <span style="display:flex;align-items:center;gap:8px;">
                          ${I(`configView.rawConfig`)}
                          ${n>0?j`<span class="settings-count"
                                  >${I(n===1?`configView.secretCount`:`configView.secretCountPlural`,{count:String(n)})}
                                  ${I(r?`configView.redacted`:`configView.visible`)}</span
                                >
                                <openclaw-tooltip
                                  .content=${I(r?`configView.revealSensitive`:`configView.hideSensitive`)}
                                >
                                  <button
                                    class="btn btn--icon config-raw-toggle ${r?``:`active`}"
                                    aria-label=${I(`configView.toggleRawRedaction`)}
                                    aria-pressed=${!r}
                                    @click=${()=>{t.rawRevealed=!t.rawRevealed,g()}}
                                  >
                                    ${r?F.eyeOff:F.eye}
                                  </button>
                                </openclaw-tooltip>`:A}
                        </span>
                        ${r?j`<div class="callout info" style="margin-top: 12px">
                              ${I(n===1?`configView.sensitiveHidden`:`configView.sensitiveHiddenPlural`,{count:String(n)})}
                            </div>`:j`<textarea
                              placeholder=${I(`configView.rawConfig`)}
                              .value=${e.raw}
                              ?disabled=${E||!D}
                              @input=${t=>{e.onRawChange(t.target.value)}}
                            ></textarea>`}
                      </div>
                    </div>
                  </div>
                </div>`})()}
      ${e.issues.length>0?j`<div class="config-content-callout">
            <div class="callout danger">
              <pre class="code-block">
${Se(Ht(JSON.stringify(e.issues,null,2)))}</pre>
            </div>
          </div>`:A}
    </div>
  `}function ys(){return(ys=e((()=>{k(),Ce(),je(),vr(),wr(),or(),St(),bt(),Ut(),L(),Cn(),oe(),uo(),po(),Po(),Jo(),rs(),us(),gs(),Sn(),fe().catch(()=>void 0)})))()}function Q(e){switch(e){case`communications`:return{activeSection:`messages`,activeSubsection:null};case`appearance`:return{activeSection:`__appearance__`,activeSubsection:null};case`notifications`:return{activeSection:`__notifications__`,activeSubsection:null};case`security`:return{activeSection:`security`,activeSubsection:null};case`automation`:return{activeSection:`commands`,activeSubsection:null};case`mcp`:return{activeSection:`mcp`,activeSubsection:null};case`memory`:return{activeSection:`memory`,activeSubsection:null};case`talk`:return{activeSection:`talk`,activeSubsection:null};case`infrastructure`:return{activeSection:`gateway`,activeSubsection:null};case`updates`:return{activeSection:`update`,activeSubsection:null};case`ai-agents`:return{activeSection:`agents`,activeSubsection:null};case`advanced`:return{activeSection:null,activeSubsection:null}}throw Error(`Unknown config page`)}function bs(e,t,n){let r=Yn(e)??null;return e===`advanced`&&t&&Zn.has(t)?{activeSection:null,activeSubsection:null}:r&&(!t||!r.includes(t))?Q(e):{activeSection:t,activeSubsection:n}}function xs(e,t){let n=new URLSearchParams(t).get(`section`);return n?bs(e,n,null):Q(e)}function Ss(e){return Oe(e)}function Cs(e){switch(e){case`appearance`:return j`${I(`configView.appearance.intro`)}
      ${Mn(`https://docs.openclaw.ai/web/control-ui`)}`;case`mcp`:return j`${I(`mcpPage.intro`)} ${Mn(`https://docs.openclaw.ai/tools/mcp`)}`;case`security`:return j`${I(`quickSettings.security.intro`)}
      ${Mn(`https://docs.openclaw.ai/gateway/security`)}`;case`talk`:return j`${I(`talkPage.intro`)}
      ${Mn(`https://docs.openclaw.ai/nodes/talk`)}`;case`updates`:return I(`updates.page.intro`);default:return ze(e)}}function ws(e){let t=c(e?.configForm)??c(e);if(!t)return{gatewayAuth:`unknown`,execPolicy:`unknown`,browserEnabled:!0,browserEnabledOverridden:!1,toolProfile:`full`,toolProfileOverridden:!1};let n=c(t.gateway),r=c(n?.auth),i=c(t.tools),a=c(i?.exec)??{},o=c(t.browser),s=`unknown`;r&&(s=(typeof r.mode==`string`?r.mode.trim():``)||(r.password?`password`:r.token?`token`:r.trustedProxy?`trusted-proxy`:`none`));let l=i?.profile,u=a.security;return{gatewayAuth:s,execPolicy:typeof u==`string`&&u.trim()?u.trim():`allowlist`,browserEnabled:o?.enabled!==!1,browserEnabledOverridden:o!==null&&Object.hasOwn(o,`enabled`),toolProfile:typeof l==`string`&&l.trim()?l.trim():`full`,toolProfileOverridden:i!==null&&Object.hasOwn(i,`profile`)}}function Ts(e){typeof document>`u`||document.documentElement.style.setProperty(`--control-ui-text-scale`,(at(e)/100).toFixed(2))}var Es,Ds,Os,$;function ks(){return(ks=e((()=>{Dt(),jt(),k(),xe(),$e(),Ae(),Ge(),We(),Ye(),Ze(),qe(),je(),Be(),nt(),it(),wt(),Jt(),R(),cr(),L(),Cn(),In(),w(),u(),Ft(),p(),C(),gn(),O(),hn(),Rn(),Dr(),kr(),Wn(),Mr(),Qr(),ii(),oa(),tr(),h(),la(),ga(),za(),Xa(),ys(),Sn(),Es={"communications:__notifications__":{routeId:`notifications`,keepSection:!1},"communications:channels":{routeId:`channels`,keepSection:!1},"communications:broadcast":{routeId:`advanced`,keepSection:!0},"communications:talk":{routeId:`talk`,keepSection:!0},"appearance:wizard":{routeId:`advanced`,keepSection:!0},"automation:approvals":{routeId:`security`,keepSection:!0},"ai-agents:memory":{routeId:`memory`,keepSection:!0},"ai-agents:models":{routeId:`model-providers`,keepSection:!1}},Ds=1e4,Os=new Map,$=class extends E{constructor(...e){super(...e),this.pageId=`advanced`,this.routeData=null,this.settings=Ue(),this.hiddenSessionCatalogIds=Rt(),this.systemInfo=null,this.systemInfoUnavailable=!1,this.sessionObserverModels=[],this.sessionObserverModelsUnavailable=!1,this.mediaDeviceWatch=null,this.microphoneDevices=[],this.microphonePermissionRequired=!0,this.microphoneLoading=!1,this.microphoneError=null,this.microphoneLoaded=!1,this.microphoneRefreshRequestsPermission=!1,this.microphonePermissionRefreshPending=!1,this.cameraDevices=[],this.cameraPermissionRequired=!0,this.cameraLoading=!1,this.cameraError=null,this.cameraLoaded=!1,this.cameraRefreshRequestsPermission=!1,this.cameraPermissionRefreshPending=!1,this.cameraSelectionRequest=0,this.formModes={communications:`form`,appearance:`form`,notifications:`form`,security:`form`,automation:`form`,mcp:`form`,memory:`form`,talk:`form`,infrastructure:`form`,updates:`form`,"ai-agents":`form`,advanced:`form`},this.selections={communications:Q(`communications`),appearance:Q(`appearance`),notifications:Q(`notifications`),security:Q(`security`),automation:Q(`automation`),mcp:Q(`mcp`),memory:Q(`memory`),talk:Q(`talk`),infrastructure:Q(`infrastructure`),updates:Q(`updates`),"ai-agents":Q(`ai-agents`),advanced:Q(`advanced`)},this.customThemeImport=Ar,this.customThemeImportOwner=new jr(e=>{this.customThemeImport=e}),this.configViewState=ds(),this.runtimeConfigSource=null,this.systemInfoGatewaySource=null,this.systemInfoClient=null,this.updateStatusClient=null,this.sessionObserverModelsClient=null,this.sessionObserverModelsAgentId=null,this.sessionObserverModelsRequest=null,this.systemInfoPolling=new bn(this,Ds,()=>{this.systemInfoTask.status!==Mt.PENDING&&this.systemInfoTask.run()},!1),this.updateCountdownPolling=new bn(this,1e3,()=>this.requestUpdate(),!1),this.systemInfoTask=new At(this,{autoRun:!1,args:()=>[this.systemInfoGatewaySource,this.systemInfoRequestClient()],task:([e,t],{signal:n})=>e&&t?t.request(`system.info`,{},{signal:n}):kt,onComplete:e=>{this.systemInfo=e;let t=this.systemInfoRequestClient();t&&this.ensureSessionObserverModels(t,this.context.agentSelection.state.selectedId)},onError:e=>{(x(e)||Tr(e))&&(this.systemInfo=null,this.systemInfoUnavailable=!0,this.systemInfoPolling.stop())}}),this.hiddenSessionCatalogLabelsTask=new At(this,{args:()=>{let e=this.context?.gateway.snapshot,t=[...this.hiddenSessionCatalogIds].toSorted();return[this.pageId===`appearance`&&t.length>0&&Pt(e,`sessions.catalog.list`,`operator.read`)?e?.client:null,this.context?.agentSelection.state.selectedId??null,t.join(`\0`)]},task:async([e,t],{signal:n})=>{if(!e)return Os;try{let r=await e.request(`sessions.catalog.list`,{...t?{agentId:t}:{},limitPerHost:1},{signal:n});return new Map(r.catalogs.map(e=>[e.id,e.label]))}catch{return Os}}}),this.pendingRouteTargetId=null,this.subscriptions=new ge(this).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t),e=>this.synchronizeRuntimeConfig(e)).watch(()=>this.context?.overlays,(e,t)=>e.subscribe(t)).watch(()=>this.context?.config,(e,t)=>e.subscribe(t)).watch(()=>this.context?.gateway,(e,t)=>e.subscribe(t),e=>this.synchronizeSystemInfoGateway(e)).watch(()=>this.context?.agentSelection,(e,t)=>e.subscribe(t),e=>this.synchronizeSessionObserverAgent(e.state.selectedId)).watch(()=>this.context?.nativeNotifications??void 0,(e,t)=>e.subscribe(t)).watch(()=>this.context?.webPush,(e,t)=>e.subscribe(t)).watch(()=>this.context?.theme,(e,t)=>e.subscribe(t),()=>{this.settings=this.customThemeImportOwner.adoptSettings(this.settings,Ue(),this.context.theme.serverSelection)}),this.hiddenSessionCatalogsChanged=()=>{this.hiddenSessionCatalogIds=Rt()},this.watchUpdateProgress=e=>{let t=()=>{let t=this.context.overlays.snapshot.updateStatusBanner;e({busy:this.isUpdateBusy(),connected:this.context.gateway.snapshot.phase===`connected`,failure:t&&t.tone!==`info`?t.text:null})},n=this.context.overlays.subscribe(t),r=this.context.gateway.subscribe(t);return t(),()=>{n(),r()}}}connectedCallback(){super.connectedCallback(),this.hiddenSessionCatalogsChanged(),window.addEventListener(dn,this.hiddenSessionCatalogsChanged),this.customThemeImportOwner.connect(this.context.gateway.connection.gatewayUrl,this.context.theme.serverSelection),this.settings=Ue(),this.mediaDeviceWatch=mn(()=>{this.refreshMicrophones(!1),this.refreshCameras(!1)}),this.syncRouteData()}disconnectedCallback(){window.removeEventListener(dn,this.hiddenSessionCatalogsChanged),this.customThemeImportOwner.retireImport(),this.mediaDeviceWatch?.(),this.mediaDeviceWatch=null,this.systemInfoPolling.stop(),this.updateCountdownPolling.stop(),this.invalidateSystemInfoRequest(),this.runtimeConfigSource=null,this.resetConfigViewState(),this.systemInfoGatewaySource=null,this.systemInfoClient=null,this.updateStatusClient=null,this.subscriptions.clear(),super.disconnectedCallback()}willUpdate(e){e.get(`pageId`)===`appearance`&&this.pageId!==`appearance`&&this.customThemeImportOwner.retireImport(),(e.has(`pageId`)||e.has(`routeData`))&&this.syncRouteData()}updated(e){e.has(`pageId`)&&e.get(`pageId`)!==void 0&&this.invalidateSystemInfoRequest(),this.syncSystemInfoPolling(),this.syncUpdateStatusRefresh(),this.syncUpdateCountdownPolling(),this.scrollToPendingRouteTarget(),this.pageId===`appearance`&&!this.microphoneLoaded&&(this.microphoneLoaded=!0,this.refreshMicrophones(!1)),this.pageId===`appearance`&&!this.cameraLoaded&&(this.cameraLoaded=!0,this.refreshCameras(!1))}async refreshMicrophones(e){if(this.microphoneLoading){e&&!this.microphoneRefreshRequestsPermission&&(this.microphonePermissionRefreshPending=!0);return}this.microphoneLoading=!0,this.microphoneRefreshRequestsPermission=e,this.microphoneError=null;try{let t=await _n(e);this.microphoneDevices=t.devices,this.microphonePermissionRequired=t.permissionRequired,this.microphoneError=t.issue?yn(t.issue,`audioinput`):null}catch(e){this.microphoneError=D(e)}finally{this.microphoneLoading=!1,this.microphoneRefreshRequestsPermission=!1}this.microphonePermissionRefreshPending&&(this.microphonePermissionRefreshPending=!1,await this.refreshMicrophones(!0))}async refreshCameras(e){if(this.cameraLoading){e&&!this.cameraRefreshRequestsPermission&&(this.cameraPermissionRefreshPending=!0);return}this.cameraLoading=!0,this.cameraRefreshRequestsPermission=e,this.cameraError=null;try{let t=await xn(e);this.cameraDevices=t.devices,this.cameraPermissionRequired=t.permissionRequired,this.cameraError=t.issue?yn(t.issue,`videoinput`):null}catch(e){this.cameraError=D(e)}finally{this.cameraLoading=!1,this.cameraRefreshRequestsPermission=!1}this.cameraPermissionRefreshPending&&(this.cameraPermissionRefreshPending=!1,await this.refreshCameras(!0))}syncRouteData(){let e=this.routeData?this.routeData.section:new URLSearchParams(globalThis.location?.search??``).get(`section`);if(e){let t=Es[`${this.pageId}:${e}`];if(t){this.context?.navigate(t.routeId,{search:t.keepSection?`?section=${encodeURIComponent(e)}`:``,hash:globalThis.location?.hash??``});return}}let t=this.routeData?bs(this.pageId,this.routeData.section,null):xs(this.pageId,globalThis.location?.search??``);this.selections={...this.selections,[this.pageId]:t};let n=this.routeData?.targetBlockId??g(globalThis.location?.hash??``);this.pendingRouteTargetId=n}scrollToPendingRouteTarget(){let e=this.pendingRouteTargetId;if(!e)return;let t=[...this.renderRoot.querySelectorAll(`[id]`)].find(t=>t.id===e);t&&(t.scrollIntoView?.({behavior:vn(),block:`start`}),this.pendingRouteTargetId=null)}isSystemInfoVisible(){return this.pageId===`appearance`}syncUpdateCountdownPolling(){let e=this.context?.overlays.snapshot.updateSchedule?.campaign;if(this.pageId===`updates`&&(e?.state===`countdown`||e?.state===`waiting-for-idle`)){this.updateCountdownPolling.start();return}this.updateCountdownPolling.stop()}syncUpdateStatusRefresh(){let e=this.context.gateway.snapshot,t=this.pageId===`updates`&&e.phase===`connected`&&Pt(e,`update.status`,`operator.admin`)?e.client:null;t!==this.updateStatusClient&&(this.updateStatusClient=t,t&&this.context.overlays.refreshUpdateStatus())}synchronizeRuntimeConfig(e){e!==this.runtimeConfigSource&&(this.runtimeConfigSource&&this.customThemeImportOwner.retireImport(),this.runtimeConfigSource=e,this.resetConfigViewState());let t=e.state;if(!t.configSnapshot&&!t.configLoading){e.ensureLoaded().then(()=>this.runtimeConfigSource===e&&this.pageId!==`updates`?e.ensureSchemaLoaded():void 0).catch(()=>void 0);return}this.pageId!==`updates`&&!t.configSchema&&!t.configSchemaLoading&&e.ensureSchemaLoaded().catch(()=>void 0)}synchronizeSystemInfoGateway(e){this.customThemeImportOwner.synchronizeScope(e.connection.gatewayUrl,this.context.theme.serverSelection),e!==this.systemInfoGatewaySource&&(this.systemInfoPolling.stop(),this.invalidateSystemInfoRequest(),this.systemInfoGatewaySource=e,this.resetConfigViewState(),this.systemInfoClient=null,this.updateStatusClient=null,this.systemInfo=null,this.systemInfoUnavailable=!1,this.resetSessionObserverModels()),this.handleSystemInfoGatewaySnapshot(e.snapshot),this.syncUpdateStatusRefresh()}resetConfigViewState(){this.configViewState=ds()}handleSystemInfoGatewaySnapshot(e){let t=e.client!==this.systemInfoClient,n=Er(e.hello);this.systemInfoClient=e.client,t?(this.invalidateSystemInfoRequest(),this.systemInfo=null,this.systemInfoUnavailable=!1,this.resetSessionObserverModels()):e.phase!==`connected`&&(this.invalidateSystemInfoRequest(),this.systemInfo=null),e.phase===`connected`&&e.hello&&(this.systemInfoUnavailable=!n,n||(this.invalidateSystemInfoRequest(),this.systemInfo=null)),this.syncSystemInfoPolling(t)}syncSystemInfoPolling(e=!1){let t=this.context.gateway.snapshot;if(!(this.isConnected&&this.isSystemInfoVisible()&&!this.systemInfoUnavailable&&t.phase===`connected`&&Er(t.hello)&&t.client!=null)){this.systemInfoPolling.stop();return}(this.systemInfoPolling.start()||e)&&this.systemInfoTask.run()}invalidateSystemInfoRequest(){this.systemInfoTask.run([null,null])}systemInfoRequestClient(){let e=this.systemInfoGatewaySource,t=e?.snapshot;return!e||!t||!this.isConnected||!this.isSystemInfoVisible()||this.context.gateway!==e||t.phase!==`connected`||!Er(t.hello)||this.systemInfoUnavailable?null:t.client}synchronizeSessionObserverAgent(e){if(this.sessionObserverModelsAgentId===e&&(e!==null||this.sessionObserverModelsUnavailable))return;this.resetSessionObserverModels(!e);let t=this.systemInfoRequestClient();this.systemInfo&&t&&this.ensureSessionObserverModels(t,e)}ensureSessionObserverModels(e,t){if(!t)return this.resetSessionObserverModels(!0),Promise.resolve();if(this.sessionObserverModelsClient===e&&this.sessionObserverModelsAgentId===t)return Promise.resolve();let n=this.sessionObserverModelsRequest;if(n?.client===e&&n.agentId===t)return n.promise;let r=this.systemInfoGatewaySource,i=()=>this.isConnected&&this.systemInfoGatewaySource===r&&this.context.gateway.snapshot.client===e&&this.context.agentSelection.state.selectedId===t,a=re(e,{agentId:t,preparedOnly:!0}).then(({models:n})=>{i()&&(this.sessionObserverModels=n,this.sessionObserverModelsClient=e,this.sessionObserverModelsAgentId=t,this.sessionObserverModelsUnavailable=!1)}).catch(()=>{i()&&this.resetSessionObserverModels(!0)}).finally(()=>{this.sessionObserverModelsRequest?.promise===a&&(this.sessionObserverModelsRequest=null)});return this.sessionObserverModelsRequest={client:e,agentId:t,promise:a},a}resetSessionObserverModels(e=!1){this.sessionObserverModels=[],this.sessionObserverModelsClient=null,this.sessionObserverModelsAgentId=null,this.sessionObserverModelsUnavailable=e}setFormMode(e){this.formModes={...this.formModes,[this.pageId]:e}}setActiveSection(e){this.selections={...this.selections,[this.pageId]:{activeSection:e,activeSubsection:null}}}setActiveSubsection(e){this.selections={...this.selections,[this.pageId]:{...this.selections[this.pageId],activeSubsection:e}}}applySettings(e){this.settings=Je(e),Ts(this.settings.textScale),this.context.theme.refresh()}setLocale(e){if(e===void 0){this.resetLocale();return}this.settings=Je({locale:e}),Et.setLocale(e)}currentSyncedPref(e){return ft(this.context.runtimeConfig.state.configSnapshot?.config,e,this.context.gateway.connection.gatewayUrl,this.settings,ot(e)?{canSync:this.serverUiPrefsCanSync(e),profileId:this.context.gateway.snapshot?.selfUser?.id}:{canSync:this.serverUiPrefsCanSync()})}setFont(e,t){let n=this.currentSyncedPref(e);n.overridden&&t===n.resetValue?this.resetSyncedAppearancePref(e):this.applySettings({[e]:t})}serverUiPrefsCanSync(e){let t=this.context.runtimeConfig;if(!t.state.connected)return null;let n=this.context.gateway.snapshot;return(e===`fontUi`||e===`fontChat`)&&!n?.selfUser?!1:e&&n?.selfUser?He(n.hello?.auth??null):t.canPatch!==!1}resetLocale(){this.settings=ut(`locale`,this.currentSyncedPref(`locale`),this.context.gateway.connection.gatewayUrl),Ct(this.settings.locale)?Et.setLocale(this.settings.locale):Et.useSystemLocale()}resetSyncedAppearancePref(e){this.settings=ut(e,this.currentSyncedPref(e),this.context.gateway.connection.gatewayUrl),this.context.theme.refresh()}setTheme(e,t){let n=this.currentSyncedPref(`theme`),r=n.overridden&&e===n.resetValue;this.customThemeImportOwner.recordActivation(r?null:e);let i=Ke(this.settings.theme,this.settings.themeMode);ke({currentTheme:i,nextTheme:Ke(e,this.settings.themeMode),context:t,applyTheme:()=>r?this.resetSyncedAppearancePref(`theme`):this.applySettings({theme:e})})}setThemeMode(e,t){let n=this.currentSyncedPref(`themeMode`),r=n.overridden&&e===n.resetValue,i=Ke(this.settings.theme,this.settings.themeMode);ke({currentTheme:i,nextTheme:Ke(this.settings.theme,e),context:t,applyTheme:()=>r?this.resetSyncedAppearancePref(`themeMode`):this.applySettings({themeMode:e})})}setSetting(e,t){this.applySettings({[e]:t})}selectMicrophone(e){this.applySettings({realtimeTalkInputDeviceId:e.trim()||void 0})}async selectCamera(e){let t=++this.cameraSelectionRequest,n=e.trim()||void 0;this.cameraError=null;try{if(await zn(n),t!==this.cameraSelectionRequest)return;this.applySettings({realtimeTalkVideoDeviceId:n})}catch(e){t===this.cameraSelectionRequest&&(this.cameraError=D(e))}}async importCustomTheme(){await this.customThemeImportOwner.import({config:this.context.runtimeConfig.state,hasCustomTheme:!!this.settings.customTheme,load:Ur,apply:(e,t)=>this.applySettings({customTheme:e,theme:t?`custom`:this.settings.theme}),messages:{blocked:e=>I(e===`loading`?`common.loading`:`common.unsavedChanges`),imported:e=>I(`configPage.themeImported`,{name:e})}})}clearCustomTheme(){this.customThemeImportOwner.clear({apply:()=>this.applySettings({theme:this.settings.theme===`custom`?`claw`:this.settings.theme,customTheme:void 0}),message:I(`configPage.themeRemoved`)})}includeSections(){return Yn(this.pageId)}isUpdateBusy(){let e=this.context.overlays.snapshot;return e.updateRunning||e.updateStatusRefreshing||e.updateReconciliationPending}isCuratedConfigMutationDisabled(){let e=this.context.runtimeConfig.state;return!e.connected||e.configLoading||e.configSaving||e.configApplying||this.isUpdateBusy()||!this.context.runtimeConfig.canSet||!Pe(this.context.gateway.snapshot.hello?.auth??null)}renderAdvancedConfig(e){let t=this.context.runtimeConfig,n=t.state;if(this.pageId===`updates`){let n=this.context.gateway.snapshot,r=this.context.overlays.snapshot,i=Pe(n.hello?.auth??null);return Ya({configObject:e,gatewayVersion:this.context.config.current.serverVersion??n.hello?.server?.version??null,controlUiCommit:xt.commit,controlUiCommitAt:xt.commitAt,controlUiBuiltAt:xt.builtAt,schedule:r.updateSchedule,heldUpdateCampaignId:r.heldUpdateCampaignId,updateAvailable:r.updateAvailable,statusBanner:r.updateStatusBanner,recordedAttempt:r.recordedUpdateAttempt,configBusy:this.isCuratedConfigMutationDisabled(),canAdmin:i,canUpdate:Pt(n,`update.run`,`operator.admin`),canCheckStatus:Pt(n,`update.status`,`operator.admin`),canHoldUpdate:Pt(n,`update.hold`,`operator.admin`),updateBusy:this.isUpdateBusy(),onChannelChange:e=>t.patchForm([`update`,`channel`],e),onUpdateChecksChange:e=>t.patchForm([`update`,`checkOnStart`],e),onAutomaticUpdatesChange:e=>t.patchForm([`update`,`auto`,`enabled`],e),onUpdateNow:()=>void ct({startGatewayUpdate:()=>void this.context.overlays.runUpdate(),watchUpdateProgress:this.watchUpdateProgress,updateAvailable:r.updateAvailable,updateSchedule:r.updateSchedule,viaNativeApp:!1}),onHoldUpdate:()=>this.context.overlays.holdUpdate(),onCheckStatus:()=>this.context.overlays.refreshUpdateStatus()})}let r=this.includeSections(),i=this.pageId===`advanced`?[...Zn]:void 0,a=bs(this.pageId,this.selections[this.pageId].activeSection,this.selections[this.pageId].activeSubsection),o=this.pageId===`mcp`?`mcp`:a.activeSection,s=_t(this.context.gateway.snapshot),l=this.pageId===`mcp`?null:a.activeSubsection,u=c(e.gateway),d=c(u?.controlUi),f=c(c(e.agents)?.defaults),p=this.currentSyncedPref(`theme`),m=this.currentSyncedPref(`themeMode`),h=this.currentSyncedPref(`accent`),g=this.currentSyncedPref(`locale`),_=this.currentSyncedPref(`chatSendShortcut`),ee=this.currentSyncedPref(`chatFollowUpMode`),te=!n.connected||n.configSaving||n.configApplying||this.isUpdateBusy()||!Pe(this.context.gateway.snapshot.hello?.auth??null),v={raw:n.configRaw,originalRaw:n.configRawOriginal,valid:n.configValid,issues:n.configIssues,loading:n.configLoading,saving:n.configSaving,applying:n.configApplying,updating:this.isUpdateBusy(),connected:n.connected,mutationAllowed:t.canSet,openFileAllowed:t.canOpenFile,schema:n.configSchema,schemaLoading:n.configSchemaLoading,uiHints:n.configUiHints,formMode:this.formModes[this.pageId],rawDraftPending:n.configFormMode===`raw`&&n.configFormDirty,viewState:this.configViewState,rawAvailable:!!(n.configSnapshot?.config||n.configForm||n.configRaw),showModeToggle:this.pageId===`advanced`,formValue:n.configForm,originalValue:n.configFormOriginal,activeSection:o,activeSubsection:l,onRawChange:e=>{this.customThemeImportOwner.retireForConfigMutation(I(`common.unsavedChanges`)),t.setRaw(e)},onFormModeChange:e=>this.setFormMode(e),onViewStateChange:()=>this.requestUpdate(),onFormPatch:(e,n)=>{this.customThemeImportOwner.retireForConfigMutation(I(`common.unsavedChanges`)),t.patchForm(e,n)},onFormRemove:e=>{this.customThemeImportOwner.retireForConfigMutation(I(`common.unsavedChanges`)),t.removeFormValue(e)},onSectionChange:e=>this.setActiveSection(e),onSubsectionChange:e=>this.setActiveSubsection(e),onSave:()=>void t.save(),onRawDiscard:()=>void t.discardDraft(),onOpenFile:()=>void t.openFile(),version:this.context.config.current.serverVersion??this.context.gateway.snapshot.hello?.server?.version??``,theme:this.settings.theme,themeOverridden:p.overridden,themeProvenance:p.provenance,themeResetValue:p.resetValue??P.theme,themeMode:this.settings.themeMode,themeModeOverridden:m.overridden,themeModeProvenance:m.provenance,themeModeResetValue:m.resetValue??P.themeMode,accent:this.settings.accent,accentOverridden:h.overridden,accentProvenance:h.provenance,fontUi:this.settings.fontUi,fontChat:this.settings.fontChat,fontUiProvenance:this.currentSyncedPref(`fontUi`).provenance,fontChatProvenance:this.currentSyncedPref(`fontChat`).provenance,setFontUi:e=>this.setFont(`fontUi`,e),setFontChat:e=>this.setFont(`fontChat`,e),systemLocale:Et.getSystemLocale(),localeOverride:Ct(g.value)?g.value:void 0,localeOverridden:g.overridden,localeProvenance:g.provenance,localeResetValue:Ct(g.resetValue)?g.resetValue:void 0,onLocaleChange:e=>this.setLocale(e),setTheme:(e,t)=>this.setTheme(e,t),setThemeMode:(e,t)=>this.setThemeMode(e,t),setAccent:e=>e===void 0?this.resetSyncedAppearancePref(`accent`):this.applySettings({accent:e}),hasCustomTheme:!!this.settings.customTheme,customThemeLabel:this.settings.customTheme?.label??null,customThemeSourceUrl:this.settings.customTheme?.sourceUrl??null,customThemeImportUrl:this.customThemeImport.url,customThemeImportBusy:this.customThemeImport.busy,customThemeImportMessage:this.customThemeImport.message,customThemeImportExpanded:this.customThemeImport.expanded,customThemeImportFocusToken:this.customThemeImport.focusToken,onCustomThemeImportUrlChange:e=>this.customThemeImportOwner.setUrl(e),onImportCustomTheme:()=>void this.importCustomTheme(),onClearCustomTheme:()=>this.clearCustomTheme(),onOpenCustomThemeImport:()=>this.customThemeImportOwner.open(),textScale:this.settings.textScale??P.textScale,textScaleOverridden:this.settings.textScale!==void 0,setTextScale:e=>this.setSetting(`textScale`,e===P.textScale?void 0:at(e)),sidebarLiveActivity:this.settings.sidebarLiveActivity??P.sidebarLiveActivity,setSidebarLiveActivity:e=>this.setSetting(`sidebarLiveActivity`,e),hiddenSessionCatalogIds:this.hiddenSessionCatalogIds,hiddenSessionCatalogLabels:this.hiddenSessionCatalogLabelsTask.status===Mt.COMPLETE?this.hiddenSessionCatalogLabelsTask.value??Os:Os,setSessionCatalogHidden:un,chatMessageMaxWidth:this.settings.chatMessageMaxWidth,setChatMessageMaxWidth:e=>this.setSetting(`chatMessageMaxWidth`,e),chatCollapseTaskProgress:this.settings.chatCollapseTaskProgress===!0,setChatCollapseTaskProgress:e=>this.setSetting(`chatCollapseTaskProgress`,e),showAdvancedSettings:this.settings.showAdvancedSettings===!0,setShowAdvancedSettings:e=>this.setSetting(`showAdvancedSettings`,e),forceShowAdvanced:this.pageId===`advanced`,forceAdvancedSection:this.routeData?.advanced?this.routeData.section:null,sessionObserverEnabled:d?.sessionObserver!==!1,sessionObserverUtilityModel:typeof f?.utilityModel==`string`?f.utilityModel:void 0,sessionObserverResolvedModel:this.systemInfo?.defaultAgentUtilityModel,sessionObserverModels:this.sessionObserverModels,sessionObserverModelsUnavailable:this.sessionObserverModelsUnavailable,sessionObserverDisabled:te,setSessionObserverEnabled:e=>{t.patch({raw:ua(e),note:I(`configView.sessionObserver.toggleNote`)})},setSessionObserverUtilityModel:e=>{t.patch({raw:da(e),note:I(`configView.sessionObserver.modelNote`)}).then(e=>{e&&this.systemInfoTask.run()})},lobsterPetVisits:this.settings.lobsterPetVisits??P.lobsterPetVisits,setLobsterPetVisits:e=>this.applySettings({lobsterPetVisits:e}),sessionDeleteConfirm:this.settings.sessionDeleteConfirm??P.sessionDeleteConfirm,setSessionDeleteConfirm:e=>this.applySettings({sessionDeleteConfirm:e}),lobsterPetSounds:this.settings.lobsterPetSounds??P.lobsterPetSounds,setLobsterPetSounds:e=>this.applySettings({lobsterPetSounds:e}),lobsterdexHref:Ve(`lobsterdex`,this.context.basePath),onOpenLobsterdex:()=>this.context.navigate(`lobsterdex`),chatSendShortcut:lt(this.settings.chatSendShortcut),chatSendShortcutOverridden:_.overridden,chatSendShortcutProvenance:_.provenance,chatSendShortcutResetValue:_.resetValue??P.chatSendShortcut,setChatSendShortcut:e=>this.setSetting(`chatSendShortcut`,e),chatFollowUpMode:this.settings.chatFollowUpMode,chatFollowUpModeOverridden:ee.overridden,chatFollowUpModeProvenance:ee.provenance,serverQueueMode:n.configSnapshot?Pn(n.configSnapshot.runtimeConfig,{configNeedsApply:n.configNeedsApply}):void 0,setChatFollowUpMode:e=>this.setSetting(`chatFollowUpMode`,e),resetChatFollowUpMode:()=>this.resetSyncedAppearancePref(`chatFollowUpMode`),catalogOpenTarget:Fe(this.settings.catalogOpenTarget),setCatalogOpenTarget:e=>this.setSetting(`catalogOpenTarget`,e),microphone:{devices:this.microphoneDevices,permissionRequired:this.microphonePermissionRequired,selectedDeviceId:this.settings.realtimeTalkInputDeviceId??``,loading:this.microphoneLoading,error:this.microphoneError},composerHoldToRecord:this.settings.composerHoldToRecord!==!1,setComposerHoldToRecord:e=>this.setSetting(`composerHoldToRecord`,e),onMicrophoneRefresh:()=>void this.refreshMicrophones(!0),onMicrophoneSelect:e=>this.selectMicrophone(e),camera:{devices:this.cameraDevices,permissionRequired:this.cameraPermissionRequired,selectedDeviceId:this.settings.realtimeTalkVideoDeviceId??``,loading:this.cameraLoading,error:this.cameraError},onCameraRefresh:()=>void this.refreshCameras(!0),onCameraSelect:e=>void this.selectCamera(e),gatewayUrl:this.context.gateway.connection.gatewayUrl,assistantName:this.context.config.current.assistantIdentity.name,configPath:n.configSnapshot?.path??null,navRootLabel:this.pageId===`advanced`?void 0:Ss(this.pageId),showSectionDocs:this.pageId!==`communications`,sectionPrelude:o===`browser`&&s?Or({enabled:this.settings.openLinksInControlUiBrowser===!0,onChange:e=>this.setSetting(`openLinksInControlUiBrowser`,e)}):void 0,showRootTab:!r?.length,includeSections:r?[...r]:void 0,excludeSections:i,includeVirtualSections:this.pageId===`appearance`||this.pageId===`notifications`,settingsLayout:this.pageId===`advanced`?`accordion`:void 0,nativeNotifications:this.context.nativeNotifications?.snapshot,onNativeNotificationsRequestPermission:()=>this.context.nativeNotifications?.requestPermission(),onNativeNotificationsSendTest:()=>this.context.nativeNotifications?.sendTest(),webPush:this.context.webPush.snapshot,onWebPushSubscribe:()=>void this.context.webPush.run({kind:`enable`}),onWebPushUnsubscribe:()=>void this.context.webPush.run({kind:`disable`}),onWebPushTest:()=>void this.context.webPush.run({kind:`test`}),onWebPushSetUserPreferences:e=>void this.context.webPush.run({kind:`set`,scope:`user`,preferences:e}),onWebPushSetDevicePreferences:e=>void this.context.webPush.run({kind:`set`,scope:`device`,preferences:e})};if(this.pageId===`mcp`)return ni({configObject:e,pluginsHref:Ve(`plugins`,this.context.basePath),editor:vs({...v,activeSection:`mcp`,activeSubsection:null,showModeToggle:!1,embeddedEditor:!0,navRootLabel:`MCP`})});if(this.pageId===`memory`)return na({configObject:e,mutationDisabled:this.isCuratedConfigMutationDisabled(),pluginsHref:Ve(`plugins`,this.context.basePath),memoryImportHref:Ve(`memory-import`,this.context.basePath),routeData:this.routeData,buildEditor:e=>vs({...v,schema:qn(v.schema,e),activeSection:`memory`,activeSubsection:null,showModeToggle:!1,embeddedEditor:!0,navRootLabel:I(`tabs.memory`)})});if(this.pageId===`talk`)return Ia({configObject:e,mutationDisabled:this.isCuratedConfigMutationDisabled(),buildEditor:()=>vs({...v,activeSection:`talk`,activeSubsection:null,showModeToggle:!1,embeddedEditor:!0,navRootLabel:I(`tabs.talk`)})});if(this.pageId===`security`){let n=t.state,r=this.isCuratedConfigMutationDisabled();return ca({security:ws(e),configBusy:r,canPairDevice:n.connected&&Pe(this.context.gateway.snapshot.hello?.auth??null),onPairMobile:()=>void this.context.overlays.openDevicePairSetup(),onBrowserEnabledToggle:e=>{if(e){t.removeFormValue([`browser`,`enabled`]);return}t.patchForm([`browser`,`enabled`],!1)},onToolProfileChange:e=>{if(e===`full`){t.removeFormValue([`tools`,`profile`]);return}t.patchForm([`tools`,`profile`],e)},editor:vs({...v,embeddedEditor:!0})})}return vs(v)}render(){let e=this.context.runtimeConfig.state,t=c(e.configForm??e.configSnapshot?.config)??{},n=this.renderAdvancedConfig(t);return j`
      ${this.pageId===`memory`?A:j`
            ${kn({title:Ss(this.pageId),subtitle:Cs(this.pageId)})}
          `}
      ${sr(n)}
    `}},s([Ot({context:tt,subscribe:!0})],$.prototype,`context`,void 0),s([N({attribute:`page-id`})],$.prototype,`pageId`,void 0),s([N({attribute:!1})],$.prototype,`routeData`,void 0),s([M()],$.prototype,`settings`,void 0),s([M()],$.prototype,`hiddenSessionCatalogIds`,void 0),s([M()],$.prototype,`systemInfo`,void 0),s([M()],$.prototype,`systemInfoUnavailable`,void 0),s([M()],$.prototype,`sessionObserverModels`,void 0),s([M()],$.prototype,`sessionObserverModelsUnavailable`,void 0),s([M()],$.prototype,`microphoneDevices`,void 0),s([M()],$.prototype,`microphonePermissionRequired`,void 0),s([M()],$.prototype,`microphoneLoading`,void 0),s([M()],$.prototype,`microphoneError`,void 0),s([M()],$.prototype,`cameraDevices`,void 0),s([M()],$.prototype,`cameraPermissionRequired`,void 0),s([M()],$.prototype,`cameraLoading`,void 0),s([M()],$.prototype,`cameraError`,void 0),s([M()],$.prototype,`formModes`,void 0),s([M()],$.prototype,`selections`,void 0),s([M()],$.prototype,`customThemeImport`,void 0),customElements.get(`openclaw-config-page`)||customElements.define(`openclaw-config-page`,$)})))()}ks();
//# sourceMappingURL=config-page-DIrj8N72.js.map