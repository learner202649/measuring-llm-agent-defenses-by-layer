import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{G as t,Y as n}from"./lit-runtime-CHxyeUhy.js";import{cn as r,rn as i}from"./control-ui-core-BgobXtG8.js";import{Mr as a,Nr as o}from"./control-ui-boot-chat-B8JMDgTB.js";function s(e){return n`
    <div class="sw-diff__row sw-diff__row--${e.kind}">
      <span class="sw-diff__sign" aria-hidden="true">${u[e.kind]}</span>
      <span class="sw-diff__text">${e.kind===`skip`?``:e.text}</span>
    </div>
  `}function c(e,t){let i=a(e,t,{compactUnchanged:!0});return i.kind===`complete`&&i.lines.length===0?n`<p class="sw-muted">${r(`skillWorkshop.diff.unchanged`)}</p>`:n`
    <div class="sw-diff">
      ${i.kind===`complete`?n`<p class="sw-diff__stat">
            <span class="sw-diff__stat-add">+${i.stat.added}</span>
            <span class="sw-diff__stat-del">-${i.stat.removed}</span>
          </p>`:n`<p class="sw-muted sw-diff__notice">${r(`skillWorkshop.diff.truncated`)}</p>`}
      <div class="sw-diff__rows">${i.lines.map(s)}</div>
    </div>
  `}function l(e,t){return n`
    <section class="sw-section sw-applied-history">
      <h3 class="sw-section__label">${r(`skillWorkshop.applied.history`)}</h3>
      <div class="sw-applied-history__list">
        ${t.revisions.map(({proposal:t,operation:i,version:a})=>{let o=t.key===e.selectedKey;return n`
            <button
              class="sw-applied-history__item ${o?`is-selected`:``}"
              aria-current=${o?`true`:`false`}
              @click=${()=>e.onSelect(t.key)}
            >
              <span class="sw-applied-history__operation">
                ${r(`skillWorkshop.applied.${i}`)}
              </span>
              <span class="sw-applied-history__age">${t.ageLabel}</span>
              <span class="sw-applied-history__version">
                ${r(`skillWorkshop.applied.version`,{version:String(a)})}
              </span>
            </button>
          `})}
      </div>
    </section>
  `}var u;function d(){return(d=e((()=>{t(),i(),o(),u={add:`+`,del:`-`,ctx:` `,file:` `,skip:`⋯`}})))()}d();export{l as renderAppliedHistory,c as renderAppliedRevisionDiff};
//# sourceMappingURL=applied-history.runtime-D9kCl2jf.js.map