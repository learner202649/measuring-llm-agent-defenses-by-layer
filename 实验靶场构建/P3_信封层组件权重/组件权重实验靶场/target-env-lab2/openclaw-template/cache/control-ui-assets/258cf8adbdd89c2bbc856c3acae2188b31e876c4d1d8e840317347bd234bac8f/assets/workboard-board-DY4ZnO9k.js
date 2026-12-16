import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Jr as t,qr as n}from"./control-ui-core-D2lsfrpx.js";import{G as r,Y as i}from"./lit-runtime-CHxyeUhy.js";import{Hn as a,Xn as o}from"./control-ui-core-Dt2sK6xA.js";import{cn as s,rn as c}from"./control-ui-core-BgobXtG8.js";import{n as l,t as u}from"./view-card-BLmPFmQ3.js";import{n as d,t as f}from"./workboard-widget-Dqvw6Czm.js";var p,m;function h(){return(h=e((()=>{r(),a(),c(),u(),n(),d(),p=class extends f{render(){if(this.loading&&!this.loaded)return i`<p class="workboard-widget__state">${s(`workboard.widget.loading`)}</p>`;if(this.error)return i`<div class="workboard-widget__state" role="alert">
        <span>${this.error}</span>
        <button class="btn btn--sm" type="button" @click=${()=>this.retryLoad()}>
          ${s(`common.retry`)}
        </button>
      </div>`;let e=this.readStringProp(`boardId`),n=e??`__all__`,r=this.cards.filter(e=>t(e,n)),a=new Map;for(let e of this.statuses)a.set(e,[]);for(let e of r)a.get(e.status)?.push(e);let c=this.workboardClient,u={host:this.workboardStateHost,client:c,connected:c!==null,canWrite:this.canMutate,pluginEnabled:!0,agentsList:null,sessions:[],onOpenSession:()=>void 0,onRequestUpdate:()=>this.syncFromHost()},d=o(`workboard`,this.context?.basePath??``),f=e?`${d}?board=${encodeURIComponent(e)}`:d;return i`
      <section class="workboard-widget-board" data-test-id="workboard-board-widget">
        <header class="workboard-widget-board__header">
          <strong>${e??s(`workboard.allBoards`)}</strong>
          <span>${s(`workboard.widget.cardCount`,{count:String(r.length)})}</span>
          <a href=${f}>${s(`workboard.widget.openBoard`)}</a>
        </header>
        <div class="workboard-board workboard-board--compact workboard-widget-board__columns">
          ${this.statuses.map(e=>l(u,e,a.get(e)??[],{surface:`widget`}))}
        </div>
      </section>
    `}},customElements.get(`openclaw-workboard-board-widget`)||customElements.define(`openclaw-workboard-board-widget`,p),m=({widget:e,sessionKey:t,active:n,canMutate:r,requestUpdate:a})=>i`
  <openclaw-workboard-board-widget
    .widget=${e}
    .sessionKey=${t}
    .active=${n}
    .canMutate=${r}
    .hostRequestUpdate=${a}
  ></openclaw-workboard-board-widget>
`})))()}h();export{m as renderWorkboardBoardWidget};
//# sourceMappingURL=workboard-board-DY4ZnO9k.js.map