import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{ai as t,si as n}from"./control-ui-foundation-M1OpanaA.js";import{Yr as r,qr as i}from"./control-ui-core-D2lsfrpx.js";import{G as a,Y as o}from"./lit-runtime-CHxyeUhy.js";import{Hn as s,Xn as c}from"./control-ui-core-Dt2sK6xA.js";import{cn as l,rn as u}from"./control-ui-core-BgobXtG8.js";import{n as d,t as f}from"./workboard-widget-Dqvw6Czm.js";var p,m;function h(){return(h=e((()=>{a(),s(),u(),i(),n(),d(),p=class extends f{render(){if(this.loading&&!this.loaded)return o`<p class="workboard-widget__state">${l(`workboard.widget.loading`)}</p>`;if(this.error)return o`<div class="workboard-widget__state" role="alert">
        <span>${this.error}</span>
        <button class="btn btn--sm" type="button" @click=${()=>this.retryLoad()}>
          ${l(`common.retry`)}
        </button>
      </div>`;let e=this.readStringProp(`boardId`),n=Math.min(10,this.readPositiveIntegerProp(`limit`,5)),i=e?this.cards.filter(t=>r(t)===e):this.cards,a=i.filter(e=>e.status===`ready`||e.status===`running`).toSorted((e,t)=>Number(t.status===`running`)-Number(e.status===`running`)||e.position-t.position||e.title.localeCompare(t.title)).slice(0,n),s=c(`workboard`,this.context?.basePath??``),u=e?`${s}?board=${encodeURIComponent(e)}`:s;return o`
      <section class="workboard-widget-mini" data-test-id="workboard-mini-widget">
        <header>
          <strong>${e??l(`workboard.allBoards`)}</strong>
          <a href=${u}>${l(`workboard.widget.openBoard`)}</a>
        </header>
        <div class="workboard-widget-mini__counts" aria-label=${l(`workboard.widget.statusCounts`)}>
          ${t.map(e=>o`
              <span title=${l(`workboard.status.${e}`)}>
                <b>${i.filter(t=>t.status===e).length}</b>
                ${l(`workboard.status.${e}`)}
              </span>
            `)}
        </div>
        <div class="workboard-widget-mini__cards">
          ${a.length>0?a.map(e=>o`
                  <div class="workboard-widget-mini__card">
                    <span
                      class=${`workboard-widget__status workboard-widget__status--${e.status}`}
                    >
                      ${l(`workboard.status.${e.status}`)}
                    </span>
                    <strong>${e.title}</strong>
                  </div>
                `):o`<p class="workboard-widget__state">${l(`workboard.widget.noActiveCards`)}</p>`}
        </div>
      </section>
    `}},customElements.get(`openclaw-workboard-mini-widget`)||customElements.define(`openclaw-workboard-mini-widget`,p),m=({widget:e,sessionKey:t,active:n,requestUpdate:r})=>o`
  <openclaw-workboard-mini-widget
    .widget=${e}
    .sessionKey=${t}
    .active=${n}
    .hostRequestUpdate=${r}
  ></openclaw-workboard-mini-widget>
`})))()}h();export{m as renderWorkboardMiniWidget};
//# sourceMappingURL=workboard-mini-6MATR5-p.js.map