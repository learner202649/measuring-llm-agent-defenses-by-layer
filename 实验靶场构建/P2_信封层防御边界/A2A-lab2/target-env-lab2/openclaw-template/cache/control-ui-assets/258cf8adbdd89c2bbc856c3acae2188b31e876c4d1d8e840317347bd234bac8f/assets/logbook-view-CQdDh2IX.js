import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{S as t,ds as n,fs as r,g as i,w as a}from"./control-ui-core-D2lsfrpx.js";import{G as o,K as s,Y as c,i as l,n as u}from"./lit-runtime-CHxyeUhy.js";import{$t as d,Qt as f,cn as p,rn as m}from"./control-ui-core-BgobXtG8.js";import{_n as h,gn as g}from"./control-ui-boot-shared-CyyQkA2b.js";import{a as _,c as v,d as y,i as b,l as x,n as S,o as C,r as w,s as T,t as E,u as D}from"./logbook-controller-B6S2WPIc.js";function O(e,n){return t(e,{hour:`2-digit`,minute:`2-digit`,timeZone:n},``)}function k(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*31+e.charCodeAt(n)|0;return Math.abs(t)%360}function A(e){let t=e.captureEnabled&&!e.capturePaused&&!e.lastCaptureError,r=e.capturePaused?p(`logbook.status.paused`):e.captureEnabled?p(`logbook.status.capturing`,{seconds:String(e.captureIntervalSeconds)}):p(`logbook.status.disabled`);return c`
    <div class="logbook__chips">
      <span class="logbook__chip ${t?`logbook__chip--ok`:`logbook__chip--warn`}">
        <span class="logbook__chip-dot"></span>
        ${r}
      </span>
      ${e.nodeName||e.nodeId?c`<span class="logbook__chip" title=${p(`logbook.status.nodeHelp`)}>
            ${f.monitor} ${e.nodeName??e.nodeId}
          </span>`:s}
      ${e.pendingFrames>0?c`<span class="logbook__chip" title=${p(`logbook.status.pendingHelp`)}>
            ${p(`logbook.status.pending`,{count:String(e.pendingFrames)})}
          </span>`:s}
      ${e.analysisRunning?c`<span class="logbook__chip logbook__chip--busy"
            >${p(`logbook.status.analyzing`)}</span
          >`:s}
      ${e.lastCaptureError?c`<span
            class="logbook__chip logbook__chip--error"
            title=${n(e.lastCaptureError)}
          >
            ${p(`logbook.status.captureError`)}
          </span>`:s}
      ${e.lastBatch?.status===`error`?c`<span
            class="logbook__chip logbook__chip--error"
            title=${n(e.lastBatch.error)}
          >
            ${p(`logbook.status.batchError`)}
          </span>`:s}
      ${e.visionModelSource===`missing`?c`<span
            class="logbook__chip logbook__chip--warn"
            title=${p(`logbook.status.modelMissingHelp`)}
          >
            ${p(`logbook.status.modelMissing`)}
          </span>`:s}
    </div>
  `}function j(e,t,r,a){let o=e.expandedCardIds.has(r.id),l=k(r.category),u=r.keyframeId!==void 0&&!e.framePreviewFailed.has(r.keyframeId)?r.keyframeId:void 0,d=u===void 0?void 0:e.framePreviews.get(u);return o&&u!==void 0&&!d&&C(e,t,u),c`
    <article
      class="logbook-card ${o?`logbook-card--expanded`:``}"
      style="--logbook-hue: ${l}"
    >
      <button
        class="logbook-card__header"
        type="button"
        @click=${()=>{let t=new Set(e.expandedCardIds);o?t.delete(r.id):t.add(r.id),e.expandedCardIds=t,e.requestUpdate?.()}}
      >
        <span class="logbook-card__time">
          ${O(r.startMs,a)}<span class="logbook-card__time-sep">–</span
          >${O(r.endMs,a)}
        </span>
        <span class="logbook-card__stripe" aria-hidden="true"></span>
        <span class="logbook-card__heading">
          <span class="logbook-card__title">${r.title}</span>
          <span class="logbook-card__summary">${r.summary}</span>
        </span>
        <span class="logbook-card__meta">
          <span class="logbook-card__category">${r.category}</span>
          ${r.appPrimary?c`<span class="logbook-card__app">${r.appPrimary}</span>`:s}
          <span class="logbook-card__duration"
            >${i(r.endMs-r.startMs)??`0s`}</span
          >
        </span>
      </button>
      ${o?c`
            <div class="logbook-card__body">
              ${d?c`<img
                    class="logbook-card__keyframe"
                    src=${d}
                    alt=${p(`logbook.card.keyframeAlt`)}
                  />`:u===void 0?s:c`<div class="logbook-card__keyframe logbook-card__keyframe--loading">
                      ${p(`common.loading`)}
                    </div>`}
              ${r.detail?c`<p class="logbook-card__detail">${n(r.detail)}</p>`:s}
              ${r.distractions.length>0?c`
                    <div class="logbook-card__distractions">
                      <span class="logbook-card__distractions-label">
                        ${p(`logbook.card.distractions`)}
                      </span>
                      ${r.distractions.map(e=>c`
                          <span class="logbook-card__distraction">
                            ${O(e.startMs,a)} · ${e.title}
                          </span>
                        `)}
                    </div>
                  `:s}
            </div>
          `:s}
    </article>
  `}function M(e){let t=e.timeline?.stats;if(!t||t.trackedMs<=0)return s;let n=Math.max(0,t.trackedMs-t.distractionMs),r=Math.round(n/t.trackedMs*100),a=t.categories[0]?.ms??1;return c`
    <section class="card logbook-side__card">
      <div class="card-title">${p(`logbook.stats.title`)}</div>
      <div class="logbook-stats__focus">
        <div class="logbook-stats__focus-bar">
          <div class="logbook-stats__focus-fill" style="width: ${r}%"></div>
        </div>
        <div class="logbook-stats__focus-legend">
          <span>${p(`logbook.stats.focus`,{pct:String(r)})}</span>
          <span
            >${p(`logbook.stats.tracked`,{duration:i(t.trackedMs)??`0s`})}</span
          >
        </div>
      </div>
      <div class="logbook-stats__categories">
        ${t.categories.slice(0,6).map(e=>c`
            <div
              class="logbook-stats__category"
              style="--logbook-hue: ${k(e.category)}"
            >
              <span class="logbook-stats__category-name">${e.category}</span>
              <span class="logbook-stats__category-bar">
                <span
                  class="logbook-stats__category-fill"
                  style="width: ${Math.max(6,Math.round(e.ms/a*100))}%"
                ></span>
              </span>
              <span class="logbook-stats__category-time"
                >${i(e.ms)??`0s`}</span
              >
            </div>
          `)}
      </div>
      ${t.apps.length>0?c`
            <div class="logbook-stats__apps">
              ${t.apps.slice(0,5).map(e=>c`<span class="logbook-stats__app">${e.domain}</span>`)}
            </div>
          `:s}
    </section>
  `}function N(e,t){return c`
    <section class="card logbook-side__card">
      <div class="logbook-side__card-header">
        <div class="card-title">${p(`logbook.standup.title`)}</div>
        <button
          class="btn btn--small"
          type="button"
          ?disabled=${e.standupLoading}
          @click=${()=>void T(e,t,e.standup!==null)}
        >
          ${e.standupLoading?p(`common.loading`):e.standup?p(`logbook.standup.refresh`):p(`logbook.standup.generate`)}
        </button>
      </div>
      ${e.standup?c`<div class="logbook-standup__body markdown-body">
            ${l(h(e.standup.text))}
          </div>`:c`<div class="card-sub">${p(`logbook.standup.empty`)}</div>`}
    </section>
  `}function P(e,t){return c`
    <section class="card logbook-side__card">
      <div class="card-title">${p(`logbook.ask.title`)}</div>
      <form
        class="logbook-ask__form"
        @submit=${n=>{n.preventDefault(),E(e,t)}}
      >
        <input
          class="logbook-ask__input"
          type="text"
          .value=${e.askQuestion}
          placeholder=${p(`logbook.ask.placeholder`)}
          @input=${t=>{e.askQuestion=t.target.value}}
        />
        <button class="btn btn--small" type="submit" ?disabled=${e.askLoading}>
          ${e.askLoading?p(`common.loading`):p(`logbook.ask.submit`)}
        </button>
      </form>
      ${e.askAnswer?c`<p class="logbook-ask__answer">${e.askAnswer}</p>`:s}
    </section>
  `}function F(e){let t=w(e.host);t.requestUpdate=e.onRequestUpdate??null;let n=e.connected;S(t,n?e.client:null,n),n&&!t.timeline&&!t.loading&&!t.error&&_(t,e.client);let r=t.status?.today??v(),i=t.day===r,a=t.status,o=t.timeline?.cards??[];return c`
    <section class="logbook">
      <header class="logbook__header">
        <div class="logbook__daynav">
          <button
            class="btn btn--small"
            type="button"
            aria-label=${p(`logbook.nav.previousDay`)}
            @click=${()=>void _(t,e.client,{day:y(t.day,-1)})}
          >
            ‹
          </button>
          <span class="logbook__day">${t.day}</span>
          <button
            class="btn btn--small"
            type="button"
            aria-label=${p(`logbook.nav.nextDay`)}
            ?disabled=${i}
            @click=${()=>void _(t,e.client,{day:y(t.day,1)})}
          >
            ›
          </button>
          ${i?s:c`<button
                class="btn btn--small"
                type="button"
                @click=${()=>void _(t,e.client,{today:!0})}
              >
                ${p(`logbook.nav.today`)}
              </button>`}
        </div>
        ${t.status?A(t.status):s}
        <div class="logbook__actions">
          ${t.status?c`<button
                class="btn btn--small"
                type="button"
                ?disabled=${t.actionPending||!t.status.captureEnabled}
                @click=${()=>void D(t,e.client,!t.status?.capturePaused)}
              >
                ${t.status.capturePaused?p(`logbook.actions.resume`):p(`logbook.actions.pause`)}
              </button>`:s}
          <button
            class="btn btn--small"
            type="button"
            ?disabled=${t.actionPending}
            @click=${()=>void x(t,e.client)}
          >
            ${p(`logbook.actions.analyzeNow`)}
          </button>
          <button
            class="btn btn--small"
            type="button"
            ?disabled=${t.loading}
            @click=${()=>void _(t,e.client)}
          >
            ${f.refresh}
          </button>
        </div>
      </header>
      ${t.error?c`<div class="callout danger" role="alert">${t.error}</div>`:s}
      <div class="logbook__layout">
        <div class="logbook__timeline">
          ${t.loading&&o.length===0?c`<div class="card-sub">${p(`common.loading`)}</div>`:s}
          ${!t.loading&&o.length===0&&!t.error?c`
                <div class="logbook__empty">
                  <div class="logbook__empty-title">${p(`logbook.empty.title`)}</div>
                  <div class="logbook__empty-sub">${p(`logbook.empty.subtitle`)}</div>
                </div>
              `:s}
          ${a?o.map(n=>j(t,e.client,n,a.timeZone)):s}
        </div>
        <aside class="logbook__side">
          ${M(t)} ${N(t,e.client)}
          ${P(t,e.client)}
        </aside>
      </div>
    </section>
  `}function I(){return(I=e((()=>{o(),u(),d(),g(),m(),r(),a(),b()})))()}I();export{F as renderLogbook};
//# sourceMappingURL=logbook-view-CQdDh2IX.js.map