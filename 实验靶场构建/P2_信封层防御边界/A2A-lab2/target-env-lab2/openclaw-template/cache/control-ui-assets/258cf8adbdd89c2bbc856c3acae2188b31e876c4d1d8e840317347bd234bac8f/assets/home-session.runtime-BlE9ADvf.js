import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Qt as t,or as n}from"./control-ui-foundation-M1OpanaA.js";import{fl as r,ul as i}from"./control-ui-core-D2lsfrpx.js";import{C as a,G as o,K as s,Q as c,Y as l,it as u,ot as d,w as f}from"./lit-runtime-CHxyeUhy.js";import{_ as p,g as m}from"./control-ui-core-Dt2sK6xA.js";import{$t as h,Qt as g,cn as _,rn as v}from"./control-ui-core-BgobXtG8.js";import{Hr as y,Vr as b}from"./control-ui-boot-shared-B3N5J7_O.js";import"./control-ui-boot-shared-CFTqIeXB.js";import{C as x,S,r as C}from"./control-ui-boot-chat-Wt72k-LZ.js";import{n as w}from"./control-ui-boot-chat-C8bmjt2D.js";var T;function E(){return(E=e((()=>{y(),o(),c(),a(),p(),v(),r(),x(),C(),w(),h(),T=class extends i{constructor(...e){super(...e),this.sessionKey=``,this.agentId=``,this.workContext={page:`chat`},this.includeContext=!0,this.selection=``,this.selectionAvailable=!1,this.selectionScope=``,this.updateSelectionAvailability=()=>{let e=window.getSelection();this.selectionAvailable=!!(e&&!e.isCollapsed&&e.anchorNode&&!this.contains(e.anchorNode))},this.attachSelection=e=>{e.preventDefault();let n=window.getSelection();!n||n.isCollapsed||n.anchorNode&&this.contains(n.anchorNode)||(this.selection=t(n.toString(),640),this.includeContext=!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener(`selectionchange`,this.updateSelectionAvailability),this.updateSelectionAvailability()}disconnectedCallback(){document.removeEventListener(`selectionchange`,this.updateSelectionAvailability),super.disconnectedCallback()}willUpdate(){let e=this.workContext,t=JSON.stringify([this.context.gateway.connection.gatewayUrl,e.page,e.sessionKey,e.sessionId,e.agentId,e.file]);this.selectionScope&&this.selectionScope!==t&&(this.selection=``),this.selectionScope=t}render(){let e={...this.workContext,selection:this.selection||void 0},t=S(e),n=JSON.stringify([this.context.gateway.connection.gatewayUrl,this.agentId,this.sessionKey]);return l`
      <div class="assistant-panel-context">
        ${this.includeContext?l`
              <details>
                <summary>
                  ${_(`assistantPanel.context`,{context:e.title||e.page})}
                </summary>
                <pre>${t}</pre>
              </details>
              <button
                type="button"
                class="rail-header__action"
                aria-label=${_(`assistantPanel.removeContext`)}
                @click=${()=>{this.includeContext=!1}}
              >
                ${g.x}
              </button>
            `:l`<button
              type="button"
              class="btn btn--sm"
              @click=${()=>{this.includeContext=!0}}
            >
              ${_(`assistantPanel.includeContext`)}
            </button>`}
        <button
          type="button"
          class="rail-header__action"
          aria-label=${_(`assistantPanel.attachSelection`)}
          ?disabled=${!this.selectionAvailable}
          title=${_(`assistantPanel.attachSelection`)}
          @mousedown=${this.attachSelection}
          @click=${e=>{e.detail===0&&this.attachSelection(e)}}
        >
          ${g.messageSquare}
        </button>
        ${this.selection?l`<button
              type="button"
              class="btn btn--sm"
              aria-label=${_(`assistantPanel.removeSelection`)}
              @click=${()=>{this.selection=``}}
            >
              ${_(`assistantPanel.selection`)} ${g.x}
            </button>`:s}
      </div>
      ${f(n,l`<openclaw-chat-pane
          .paneId=${`home-dock:${n}`}
          .presentationId=${`home-dock:${n}`}
          .sessionKey=${this.sessionKey}
          .agentId=${this.agentId}
          .inputRegion=${`dock`}
          .active=${!0}
          .compact=${!0}
          .narrow=${!0}
          .workContext=${this.includeContext?t:void 0}
        ></openclaw-chat-pane>`)}
    `}},n([b({context:m,subscribe:!0})],T.prototype,`context`,void 0),n([d({attribute:!1})],T.prototype,`sessionKey`,void 0),n([d({attribute:!1})],T.prototype,`agentId`,void 0),n([d({attribute:!1})],T.prototype,`workContext`,void 0),n([u()],T.prototype,`includeContext`,void 0),n([u()],T.prototype,`selection`,void 0),n([u()],T.prototype,`selectionAvailable`,void 0),customElements.define(`openclaw-home-session`,T)})))()}E();export{T as OpenClawHomeSession};
//# sourceMappingURL=home-session.runtime-BlE9ADvf.js.map