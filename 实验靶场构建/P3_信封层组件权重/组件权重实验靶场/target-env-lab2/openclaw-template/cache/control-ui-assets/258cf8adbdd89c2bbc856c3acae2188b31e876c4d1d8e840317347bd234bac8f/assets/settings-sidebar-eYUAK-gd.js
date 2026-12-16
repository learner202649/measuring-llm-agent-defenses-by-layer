import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Gi as t,Ii as n,or as r}from"./control-ui-foundation-M1OpanaA.js";import{U as i,dt as a,lt as o,ns as s,os as c}from"./control-ui-core-D2lsfrpx.js";import{G as l,K as u,Q as d,Y as f,it as p,ot as m}from"./lit-runtime-CHxyeUhy.js";import{Cn as h,Dn as ee,En as g,Hn as _,Jn as te,Sn as ne,Tn as re,Xn as v,_n as ie,dn as y,fn as b,gn as x,ln as ae,xn as S,yn as C}from"./control-ui-core-Dt2sK6xA.js";import{$t as w,Qt as T,cn as E,rn as D}from"./control-ui-core-BgobXtG8.js";import{da as oe,fa as O,pa as k,y as A}from"./control-ui-boot-shared-CyyQkA2b.js";import{n as j,t as M}from"./en-settings-C-mW2XI3.js";import{a as N,c as P,g as F,h as I,i as L,n as R,t as z}from"./config-form.tiers-HGvxd1kZ.js";import{_ as B,h as V,i as H,r as U,s as W,u as se}from"./setup-schema-HTXdTepD.js";import{a as G,i as K}from"./settings-targets-BR_04g6J.js";function ce(e){let t=E(e.labelKey);return{routeId:e.routeId,...e.search===void 0?{}:{search:e.search},hash:e.hash,label:t,searchText:[t,...e.searchKeys.map(e=>E(e)),e.aliases??``].join(` `)}}function le(e,t){let n=J[e],r=t.properties;if(!n||!r)return t;let i=new Set(n());return{...t,properties:Object.fromEntries(Object.entries(r).filter(([e])=>i.has(e)))}}function ue(e){if(!e.query.trim())return[];let t=P(e.query),n=t.tags.length===0&&t.text?q.filter(t=>(e.identityAvailable||!t.requiresIdentity)&&x(t.routeId,e.canAdmin!==!1)).map(ce).filter(e=>h(e.searchText,t.text)):[],r=e.schema&&typeof e.schema==`object`&&!Array.isArray(e.schema)?e.schema:null;if(!r||c(r)!==`object`||!r.properties)return n;let i=e.value??{};for(let[t,a]of Object.entries(r.properties)){let r=V(t);if(!x(r,e.canAdmin!==!1))continue;let o=t===`wizard`?H(a):le(r,a),s=I[t],c=R({schema:o,path:[t],hints:e.uiHints}),l=n=>!!(n&&N({key:t,schema:n,value:i[t],hints:e.uiHints,query:e.query,label:s?.label,description:s?.description,textMatcher:h})),u=l(c.common),d=l(c.advanced);if(!u&&!d)continue;let f=encodeURIComponent(t),p={search:``,hash:`#config-section-${f}`};n.push(r===`memory`?{routeId:r,label:s?.label??o.title??t,pathname:te(`settings`,e.basePath),hash:p.hash}:{routeId:r,label:s?.label??o.title??t,search:`?section=${f}${d||t===`wizard`?`&advanced=1`:``}`,hash:p.hash})}return n}var q,J;function Y(){return(Y=e((()=>{b(),_(),F(),L(),z(),D(),M(),s(),B(),W(),G(),U(),j(),q=Object.values(K),J={memory:se,updates:()=>[`channel`,`checkOnStart`,`auto`]}})))()}var X,Z;function Q(){return(Q=e((()=>{l(),d(),D(),w(),X=2e3,Z=class extends t{constructor(...e){super(...e),this.savedVisible=!1}createRenderRoot(){return this}willUpdate(){let e=this.props?.status;this.previousStatus===`saving`&&e===`saved`?(this.clearSavedTimer(),this.savedVisible=!0,this.savedTimer=globalThis.setTimeout(()=>{this.savedTimer=void 0,this.savedVisible=!1},X)):e!==`saved`&&(this.clearSavedTimer(),this.savedVisible=!1),this.previousStatus=e}disconnectedCallback(){this.clearSavedTimer(),super.disconnectedCallback()}clearSavedTimer(){globalThis.clearTimeout(this.savedTimer),this.savedTimer=void 0}renderClaw(e){return f`<span class="settings-save-indicator__claw ${e}" aria-hidden="true"
      >${T.claw}</span
    >`}render(){let e=this.props;if(!e)return u;let t,n=``,r=``,i=``;if(e.applying)t=f` <span class="settings-save-indicator__spinner" aria-hidden="true"
          >${T.loader}</span
        >
        <span>${E(`configView.applying`)}</span>`;else if(e.status===`saving`)t=f` ${this.renderClaw(`settings-save-indicator__claw--saving`)}
        <span>${E(`configView.autoSaveSaving`)}</span>`;else if(e.status===`error`)i=e.lastError?.trim()??``,r=i?`${E(`configView.autoSaveFailed`)}: ${i}`:``,n=` settings-save-indicator--danger`,t=f` <span>${E(`configView.autoSaveFailed`)}</span>
        <button
          class="btn btn--xs settings-save-indicator__action"
          type="button"
          @click=${e.onRetry}
        >
          ${E(`configView.retry`)}
        </button>`;else if(e.status===`paused`)t=f` <span>${E(`configView.autoSavePaused`)}</span>
        <button
          class="btn btn--xs settings-save-indicator__action"
          type="button"
          @click=${e.onRetry}
        >
          ${E(`configView.saveNow`)}
        </button>`;else if(e.status===`conflict`)n=` settings-save-indicator--danger`,t=f` <span>${E(`configView.autoSaveConflict`)}</span>
        <button
          class="btn btn--xs settings-save-indicator__action"
          type="button"
          @click=${e.onReload}
        >
          ${E(`common.reload`)}
        </button>`;else if(this.savedVisible)n=` settings-save-indicator--saved`,t=f` ${this.renderClaw(`settings-save-indicator__claw--saved`)}
        <span class="settings-save-indicator__check" aria-hidden="true">${T.check}</span>
        <span>${E(`configView.autoSaveSaved`)}</span>`;else if(e.needsApply)t=f` <button
        class="btn btn--xs settings-save-indicator__apply"
        type="button"
        ?disabled=${e.applyDisabled}
        @click=${e.onApply}
      >
        ${E(`configView.applyChanges`)}
      </button>`;else return u;return f`<div
      class="settings-save-indicator${n}"
      role="status"
      aria-live="polite"
      aria-label=${r||u}
      title=${i||u}
    >
      ${t}
    </div>`}},r([m({attribute:!1})],Z.prototype,`props`,void 0),r([p()],Z.prototype,`savedVisible`,void 0),customElements.get(`openclaw-settings-save-indicator`)||customElements.define(`openclaw-settings-save-indicator`,Z)})))()}function de(e,t){if(t.pathname)return!1;let r=n(t.label);return[S(e),g(e)].some(e=>n(e)===r)}function fe(e,t,r){let i=ee(r),a=t.filter(e=>x(e.routeId,r)),o=n(e);if(!o)return i.map(e=>({labelKey:e.labelKey,items:e.routes.map(e=>({routeId:e,blocks:[]}))}));let s=i.flatMap(e=>e.routes),c=[...new Set([...s,...ae.filter(e=>x(e,r)),...a.map(e=>e.routeId)])],l=c.filter(e=>[S(e),g(e),re(e)].some(e=>h(e,o))),u=new Set(l),d=i.flatMap(e=>e.labelKey&&h(E(e.labelKey),o)?e.routes.filter(e=>!u.has(e)&&(u.add(e),!0)):[]),f=new Map,p=new Set;for(let e of a){let t=`${e.routeId}\u0000${e.pathname??``}\u0000${e.search??``}\u0000${e.hash}`;if(p.has(t))continue;p.add(t);let n=f.get(e.routeId)??[];n.push(e),f.set(e.routeId,n)}let m=[...l,...d];return[...m.length>0?[{labelKey:null,items:m.map(e=>({routeId:e,blocks:(f.get(e)??[]).filter(t=>!de(e,t))}))}]:[],...c.filter(e=>!u.has(e)&&f.has(e)).map(e=>({labelKey:null,items:[{routeId:e,blocks:f.get(e)??[]}]}))]}function pe(e,t,n){let r=ne(e.activeRouteId)===t;return f`
    <a
      href=${v(t,e.basePath)}
      class="settings-sidebar__item ${r?`settings-sidebar__item--active`:``}"
      aria-current=${r?`page`:u}
      @focus=${n=>C(e.preloadTimers,t,n,e.onPreload,r)}
      @blur=${t=>y(e.preloadTimers,t)}
      @pointerenter=${n=>C(e.preloadTimers,t,n,e.onPreload,r)}
      @pointerleave=${t=>y(e.preloadTimers,t)}
      @touchstart=${n=>C(e.preloadTimers,t,n,e.onPreload,r,!0)}
      @click=${n=>{i(n)&&(n.preventDefault(),e.onNavigate(t))}}
    >
      <span class="settings-sidebar__item-icon" aria-hidden="true"
        >${T[ie(t)]}</span
      >
      <span class="settings-sidebar__item-label"
        >${n??S(t)}</span
      >
    </a>
  `}function me(e,t){let n=(t.pathname??v(t.routeId,e.basePath))+(t.search??``)+t.hash,r=e.activeRouteId===t.routeId&&(t.pathname===void 0||e.activePathname===t.pathname)&&e.activeHash===t.hash&&(t.search===void 0||e.activeSearch===t.search);return f`
    <a
      href=${n}
      class="settings-sidebar__subitem ${r?`settings-sidebar__subitem--active`:``}"
      aria-current=${r?`location`:u}
      @click=${n=>{i(n)&&(n.preventDefault(),e.onNavigate(t.routeId,{...t.pathname?{pathname:t.pathname}:{},...t.search?{search:t.search}:{},hash:t.hash}))}}
    >
      <span class="settings-sidebar__subitem-label">${t.label}</span>
    </a>
  `}function he(e){e.closest(`.settings-sidebar`)?.querySelector(`.settings-sidebar__search`)?.classList.toggle(`settings-sidebar__search--scrolled`,e.scrollTop>0)}function ge(e){let t=k(e),n=E(`connection.reconnecting`),r=e.searchBlockMatches??(e.searchParams?ue(e.searchParams):[]),i=fe(e.searchQuery,r,e.canAdmin!==!1);return f`
    <aside class="settings-sidebar">
      <header class="settings-sidebar__header">
        <button type="button" class="settings-sidebar__back" @click=${()=>e.onExit()}>
          <span class="settings-sidebar__back-icon" aria-hidden="true">${T.arrowLeft}</span>
          ${E(`nav.exitSettings`)}
          <kbd class="settings-sidebar__esc" aria-hidden="true">esc</kbd>
        </button>
        <h1 class="settings-sidebar__title">${E(`nav.settings`)}</h1>
      </header>
      <div class="settings-sidebar__search" role="search">
        <span class="settings-sidebar__search-icon" aria-hidden="true">${T.search}</span>
        <input
          class="settings-sidebar__search-input"
          type="search"
          autocomplete="off"
          spellcheck="false"
          aria-label=${E(`nav.settingsSearchLabel`)}
          placeholder=${E(`nav.settingsSearchPlaceholder`)}
          .value=${e.searchQuery}
          @input=${t=>e.onSearchQueryChange(t.currentTarget.value)}
          @keydown=${t=>{if(t.key===`Escape`){if(t.preventDefault(),e.searchQuery){e.onSearchQueryChange(``);return}e.onExit()}}}
        />
        ${e.searchQuery?f`
              <button
                type="button"
                class="settings-sidebar__search-clear"
                aria-label=${E(`nav.settingsSearchClear`)}
                @click=${t=>{let n=t.currentTarget.parentElement?.querySelector(`input`);e.onSearchQueryChange(``),n?.focus()}}
              >
                ${T.x}
              </button>
            `:u}
      </div>
      <nav
        class="settings-sidebar__nav"
        aria-label=${E(`common.settingsSections`)}
        @scroll=${e=>he(e.currentTarget)}
      >
        ${i.length===0?f`<p class="settings-sidebar__empty" role="status">
              ${E(`nav.settingsSearchNoResults`)}
            </p>`:i.map(t=>f`
                <div class="settings-sidebar__group">
                  ${t.labelKey?f`<div class="settings-sidebar__group-label">${E(t.labelKey)}</div>`:u}
                  ${t.items.map(t=>f`
                      ${pe(e,t.routeId)}
                      ${t.blocks.map(t=>me(e,t))}
                    `)}
                </div>
              `)}
      </nav>
      <footer class="settings-sidebar__footer">
        ${t?O({kind:t,queuedOutboxCount:e.queuedOutboxCount??0,title:e.lastError?a(e.lastError):n,onRetry:e.onRetryConnect}):f`<openclaw-settings-save-indicator
              .props=${e.saveIndicator}
            ></openclaw-settings-save-indicator>`}
        <openclaw-sidebar-build-chip
          .basePath=${e.basePath}
          .gatewayVersion=${e.gatewayVersion||null}
          .variant=${`settings`}
          .onNavigate=${()=>e.onNavigate(`about`)}
        ></openclaw-sidebar-build-chip>
      </footer>
    </aside>
  `}function $(){return($=e((()=>{l(),b(),_(),D(),o(),Y(),w(),oe(),Q(),A()})))()}$();export{ge as renderSettingsSidebar};
//# sourceMappingURL=settings-sidebar-eYUAK-gd.js.map