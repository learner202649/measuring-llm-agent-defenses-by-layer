import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{Hn as n,fl as r,ul as i}from"./control-ui-core-D2lsfrpx.js";import{G as a,K as o,Q as s,Y as c,it as l}from"./lit-runtime-CHxyeUhy.js";import{En as u,fn as d}from"./control-ui-core-Dt2sK6xA.js";import{$t as f,Qt as p,cn as m,on as h,rn as g}from"./control-ui-core-BgobXtG8.js";import{A as _,D as v,E as y,F as b,O as x,P as S,S as C,T as w,j as T,k as E,w as D}from"./control-ui-boot-shared-CyyQkA2b.js";import{n as O,t as k}from"./settings-workspace-BrhS_ik_.js";function A(e){return new Date(e).toLocaleDateString(h.getLocale())}function j(e,t={}){let n=v.filter(t=>e.has(t.id)).length,r=n===v.length,i=m(`quickSettings.appearance.lobsterdexSeen`,{seen:String(n),total:String(v.length)});return c`
    <section class="lobsterdex-page">
      <header
        class="lobsterdex-page__header ${r?`lobsterdex-page__header--complete`:``}"
      >
        <div>
          <h2>${m(`tabs.lobsterdex`)}</h2>
          <p>${m(`subtitles.lobsterdex`)}</p>
        </div>
        <span class="lobsterdex-page__count">${i}</span>
      </header>
      ${t.copyFeedback?.status===`error`?c`<div class="callout danger" role="alert">${m(`common.copyFailed`)}</div>`:o}
      <div class="lobsterdex-page__grid" aria-label=${i}>
        ${v.map(n=>{let r=C(n),i=e.get(n.id),a=i!==void 0,s=a?i.name??T(n.id):`?`,l=E[n.id],u=a&&i.firstSeenAt!==null?m(`quickSettings.appearance.lobsterdexCardFirstVisited`,{date:A(i.firstSeenAt)}):null,d=i?.shinySeenAt==null?null:m(`quickSettings.appearance.lobsterdexCardShinySeen`,{date:A(i.shinySeenAt)});return c`
            <article
              id="lobsterdex-${n.id}"
              class="lobsterdex-page__card ${a?``:`lobsterdex-page__card--unseen`}"
            >
              <button
                type="button"
                class="lobsterdex-page__copy-link"
                aria-label=${m(`quickSettings.appearance.lobsterdexCardCopyLink`)}
                @click=${()=>t.onCopyLink?.(n.id)}
              >
                <span aria-hidden="true"
                  >${t.copyFeedback?.status===`copied`&&t.copyFeedback.paletteId===n.id?p.check:p.link}</span
                >
              </button>
              <div
                class="lobsterdex-page__sprite lobster-pet lobster-pet--palette-${n.id} ${a?``:`lobsterdex__mini--unseen`}"
                style=${w(r)}
              >
                ${y(r,{standalone:!0})}
                ${i?.shinySeenAt==null?o:c`<span
                      class="lobsterdex__mini-star lobsterdex-page__star"
                      aria-hidden="true"
                      >✦</span
                    >`}
              </div>
              <h3>${s}</h3>
              <p class="lobsterdex-page__lore">${a?l.flavor:l.hint}</p>
              <div class="lobsterdex-page__dates">
                ${u?c`<p class="lobsterdex-page__date"><time>${u}</time></p>`:o}
                ${d?c`<p class="lobsterdex-page__date"><time>${d}</time></p>`:o}
              </div>
            </article>
          `})}
      </div>
    </section>
  `}function M(){return(M=e((()=>{a(),f(),D(),_(),x(),g()})))()}var N;function P(){return(P=e((()=>{a(),s(),d(),b(),x(),k(),r(),M(),N=class extends i{constructor(...e){super(...e),this.copyFeedback=null,this.copyAttempt=0,this.copyResetTimer=null,this.copyLink=async e=>{let t=++this.copyAttempt;this.copyFeedback=null,this.copyResetTimer!==null&&(window.clearTimeout(this.copyResetTimer),this.copyResetTimer=null);let r=`${location.origin}${location.pathname}#lobsterdex-${e}`,i=await n(r,()=>this.isConnected&&t===this.copyAttempt);!this.isConnected||t!==this.copyAttempt||(this.copyFeedback={paletteId:e,status:i?`copied`:`error`},this.copyResetTimer=window.setTimeout(()=>{this.copyFeedback=null,this.copyResetTimer=null},1500))}}disconnectedCallback(){this.copyAttempt+=1,this.copyFeedback=null,this.copyResetTimer!==null&&(window.clearTimeout(this.copyResetTimer),this.copyResetTimer=null),super.disconnectedCallback()}firstUpdated(){if(!location.hash.startsWith(`#lobsterdex-`))return;let e=v.find(e=>e.id===location.hash.slice(12));if(!e)return;let t=this.querySelector(`#lobsterdex-${e.id}`);if(!t)return;let n=e=>{e.target===t&&e.animationName===`lobsterdex-card-highlight`&&(t.classList.remove(`lobsterdex-page__card--highlight`),t.removeEventListener(`animationend`,n))};t.addEventListener(`animationend`,n),t.classList.add(`lobsterdex-page__card--highlight`),requestAnimationFrame(()=>{requestAnimationFrame(()=>t.scrollIntoView({block:`center`}))})}render(){return c`
      <section class="content-header">
        <div class="page-title">${u(`lobsterdex`)}</div>
      </section>
      ${O(j(S(),{copyFeedback:this.copyFeedback,onCopyLink:e=>void this.copyLink(e)}))}
    `}},t([l()],N.prototype,`copyFeedback`,void 0),customElements.get(`openclaw-lobsterdex-page`)||customElements.define(`openclaw-lobsterdex-page`,N)})))()}P();
//# sourceMappingURL=lobsterdex-page-D2YCFZDM.js.map