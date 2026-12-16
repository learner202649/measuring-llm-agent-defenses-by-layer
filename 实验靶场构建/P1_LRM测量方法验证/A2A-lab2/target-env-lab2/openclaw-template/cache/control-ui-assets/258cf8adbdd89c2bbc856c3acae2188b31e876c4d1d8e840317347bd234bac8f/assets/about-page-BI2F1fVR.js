import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Pn as t,Yt as n,or as r}from"./control-ui-foundation-M1OpanaA.js";import{Hn as i,b as a,fl as o,ul as s,vr as ee,w as te,yr as ne}from"./control-ui-core-D2lsfrpx.js";import{G as c,K as l,Q as u,Y as d,it as f}from"./lit-runtime-CHxyeUhy.js";import{En as p,_ as m,fn as re,g as ie}from"./control-ui-core-Dt2sK6xA.js";import{$t as ae,Ot as h,Qt as g,Xt as oe,cn as _,jt as v,on as y,rn as b}from"./control-ui-core-BgobXtG8.js";import{Hr as x,Vr as S}from"./control-ui-boot-shared-B3N5J7_O.js";import{Bt as C,D as w,E as T,O as E,S as D,T as O,Vt as k,w as A,zt as j}from"./control-ui-boot-shared-CyyQkA2b.js";import{Et as M,Ft as N,Lt as se,Wt as P,zt as F}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as I,t as L}from"./settings-workspace-BrhS_ik_.js";import{n as R,t as z}from"./brand-icons-TyPdtMpQ.js";function B(e,t){if(!e)return null;let n=new Date(e);return Number.isNaN(n.getTime())?null:new Intl.DateTimeFormat(t,{dateStyle:`medium`,timeZone:`UTC`}).format(n)}function V(e){return _(e===`copying`?`aboutPage.copyingCommit`:e===`copied`?`aboutPage.copiedCommit`:e===`error`?`aboutPage.copyCommitFailed`:`aboutPage.copyCommit`)}function H(e){return e===`copied`?_(`aboutPage.copiedCommit`):e===`error`?_(`aboutPage.copyCommitFailed`):``}function U(){return d`<span class="muted">${_(`aboutPage.unavailable`)}</span>`}function W(e){if(!e)return l;let t=Date.parse(e);if(!Number.isFinite(t))return l;let n=new Intl.DateTimeFormat(y.getLocale(),{dateStyle:`medium`,timeStyle:`short`}).format(new Date(t));return d`
    <time class="about-commit__age" dir="auto" datetime=${e} title=${n}
      >${a(t,{fallback:``})}</time
    >
  `}function G(e){let t=e.buildInfo.commit;if(!t)return U();let n=V(e.copyState);return d`
    <span class="about-commit">
      <code dir="ltr" title=${t}>${t.slice(0,q)}</code>
      ${W(e.buildInfo.commitAt)}
      <openclaw-tooltip .content=${n}>
        <button
          type="button"
          class="about-commit__copy"
          aria-label=${n}
          aria-busy=${e.copyState===`copying`?`true`:l}
          ?disabled=${e.copyState===`copying`}
          @click=${e.onCopyCommit}
        >
          <span aria-hidden="true">${e.copyState===`copied`?g.check:g.copy}</span>
        </button>
      </openclaw-tooltip>
      <span class="sr-only" role="status" aria-live="polite">${H(e.copyState)}</span>
    </span>
  `}function K(e){let n=w.find(e=>e.id===`crimson`)??t(w[0],`about lobster palette`),r=D(n);return d`
    <section class="about-hero">
      <button
        type="button"
        class="about-hero__clawd ${e.clawdWaving?`about-hero__clawd--wave`:``}"
        style=${O(r)}
        aria-label=${_(`aboutPage.waveHello`)}
        @click=${e.onPokeClawd}
      >
        ${T(r)}
      </button>
      <h2 class="about-hero__name">${_(`aboutPage.productName`)}</h2>
      <p class="about-hero__tagline">${_(`aboutPage.tagline`)}</p>
      ${e.buildInfo.version?d`<code class="about-hero__version" dir="ltr">v${e.buildInfo.version}</code>`:l}
      <nav class="about-hero__links" aria-label=${_(`aboutPage.linksLabel`)}>
        ${J.map(e=>d`
            <a
              class="about-hero__link"
              href=${e.href}
              target=${j}
              rel=${C()}
            >
              <span class="about-hero__link-icon" aria-hidden="true">${e.icon}</span>
              <span>${e.label()}</span>
            </a>
          `)}
      </nav>
    </section>
  `}function ce(e){let t=B(e.buildInfo.builtAt,y.getLocale()),n=d`
    <dl
      class="settings-kv about-build-grid"
      role="group"
      aria-label=${_(`aboutPage.artifactDetails`)}
    >
      <dt>${_(`aboutPage.version`)}</dt>
      <dd>
        ${e.buildInfo.version?d`<code dir="ltr" title=${e.buildInfo.version}>${e.buildInfo.version}</code>`:U()}
      </dd>
      <dt>${_(`aboutPage.commit`)}</dt>
      <dd>${G(e)}</dd>
      ${e.buildInfo.branch?d`
            <dt>${_(`aboutPage.branch`)}</dt>
            <dd>
              <code dir="ltr" title=${e.buildInfo.branch}
                >${e.buildInfo.branch}${e.buildInfo.dirty===!0?`*`:``}</code
              >
            </dd>
          `:l}
      <dt>${_(`aboutPage.built`)}</dt>
      <dd>
        ${t&&e.buildInfo.builtAt?d`<time
              dir="auto"
              datetime=${e.buildInfo.builtAt}
              title=${e.buildInfo.builtAt}
              >${t}</time
            >`:U()}
      </dd>
    </dl>
  `;return N([K(e),F({title:_(`aboutPage.artifactTitle`),description:_(`aboutPage.artifactSubtitle`)},n),F({},se({title:_(`aboutPage.gatewayVersion`),description:_(`aboutPage.gatewayVersionHint`),control:e.gatewayVersion?P(d`<code dir="ltr" title=${e.gatewayVersion}>${e.gatewayVersion}</code>`,{mono:!0}):P(_(`aboutPage.unavailable`))})),d`<p class="about-footer">${_(`aboutPage.license`)}</p>`])}var q,J;function Y(){return(Y=e((()=>{n(),c(),ae(),A(),E(),M(),oe(),b(),k(),te(),R(),q=12,J=[{href:`https://openclaw.ai`,icon:g.globe,label:()=>_(`aboutPage.linkWebsite`)},{href:`https://docs.openclaw.ai`,icon:g.book,label:()=>_(`aboutPage.linkDocs`)},{href:`https://github.com/openclaw/openclaw`,icon:z.github,label:()=>_(`aboutPage.linkGitHub`)},{href:`https://discord.gg/clawd`,icon:z.discord,label:()=>_(`aboutPage.linkDiscord`)},{href:`https://x.com/openclaw`,icon:z.x,label:()=>_(`aboutPage.linkX`)},{href:`https://docs.openclaw.ai/releases`,icon:g.scrollText,label:()=>_(`aboutPage.linkChangelog`)}]})))()}var X,Z,Q;function $(){return($=e((()=>{x(),c(),u(),re(),m(),v(),L(),o(),ne(),Y(),X=1800,Z=1400,Q=class extends s{constructor(...e){super(...e),this.copyState=`idle`,this.clawdWaving=!1,this.copyResetTimer=null,this.waveResetTimer=null,this.subscriptions=new ee(this).watch(()=>this.context?.gateway,(e,t)=>e.subscribe(t))}disconnectedCallback(){this.subscriptions.clear(),this.copyResetTimer!==null&&(globalThis.clearTimeout(this.copyResetTimer),this.copyResetTimer=null),this.waveResetTimer!==null&&(globalThis.clearTimeout(this.waveResetTimer),this.waveResetTimer=null),super.disconnectedCallback()}pokeClawd(){this.clawdWaving||(this.clawdWaving=!0,this.waveResetTimer=globalThis.setTimeout(()=>{this.waveResetTimer=null,this.clawdWaving=!1},Z))}async copyCommit(){let e=h.commit;if(!e||this.copyState===`copying`)return;this.copyState=`copying`;let t=await i(e);this.isConnected&&(this.copyState=t?`copied`:`error`,this.copyResetTimer!==null&&globalThis.clearTimeout(this.copyResetTimer),this.copyResetTimer=globalThis.setTimeout(()=>{this.copyResetTimer=null,this.copyState=`idle`},X))}render(){let e=this.context.gateway.snapshot,t=e.phase===`connected`&&e.hello?.server?.version?.trim()||null,n=ce({buildInfo:h,gatewayVersion:t,copyState:this.copyState,onCopyCommit:()=>void this.copyCommit(),clawdWaving:this.clawdWaving,onPokeClawd:()=>this.pokeClawd()});return d`
      <section class="content-header">
        <div>
          <div class="page-title">${p(`about`)}</div>
        </div>
      </section>
      ${I(n)}
    `}},r([S({context:ie,subscribe:!0})],Q.prototype,`context`,void 0),r([f()],Q.prototype,`copyState`,void 0),r([f()],Q.prototype,`clawdWaving`,void 0),customElements.get(`openclaw-about-page`)||customElements.define(`openclaw-about-page`,Q)})))()}$();
//# sourceMappingURL=about-page-BI2F1fVR.js.map