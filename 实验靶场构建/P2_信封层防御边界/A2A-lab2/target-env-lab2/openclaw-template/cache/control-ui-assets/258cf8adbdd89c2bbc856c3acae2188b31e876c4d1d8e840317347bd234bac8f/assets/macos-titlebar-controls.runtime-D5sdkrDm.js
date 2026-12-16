import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{fl as n,ll as r}from"./control-ui-core-D2lsfrpx.js";import{G as i,K as a,Q as o,Y as s,ot as c}from"./lit-runtime-CHxyeUhy.js";import{ir as l,nr as u}from"./control-ui-core-Dt2sK6xA.js";import{$t as d,Qt as f,Xt as p,cn as m,rn as h}from"./control-ui-core-BgobXtG8.js";var g;function _(){return(_=e((()=>{i(),o(),l(),h(),n(),d(),p(),g=class extends r{constructor(...e){super(...e),this.navCollapsed=!1,this.historyOnly=!1,this.canGoBack=!1,this.canGoForward=!1}render(){let e=this.navCollapsed?m(`nav.expand`):m(`nav.collapse`);return s`
      <nav class="macos-titlebar-controls" @mousedown=${u}>
        ${this.historyOnly?a:this.renderButton({label:e,icon:this.navCollapsed?f.panelLeftOpen:f.panelLeftClose,ariaExpanded:!this.navCollapsed,onClick:this.onToggleSidebar,className:`macos-titlebar-controls__sidebar-toggle`})}
        ${this.renderButton({label:m(`nav.back`),icon:f.chevronLeft,disabled:!this.canGoBack,onClick:()=>globalThis.history.back(),className:`macos-titlebar-controls__back`})}
        ${this.renderButton({label:m(`nav.forward`),icon:f.chevronRight,disabled:!this.canGoForward,onClick:()=>globalThis.history.forward(),className:`macos-titlebar-controls__forward`})}
        ${this.historyOnly?a:s`
              ${this.renderButton({label:m(`chat.openCommandPalette`),tooltip:m(`chat.commandPaletteTitle`),icon:f.search,onClick:this.onOpenPalette,className:`macos-titlebar-controls__search`})}
              ${this.navCollapsed?this.renderButton({label:m(`chat.runControls.newSession`),tooltip:this.newSessionDisabledReason,icon:f.plus,disabled:!!this.newSessionDisabledReason,onClick:this.onOpenNewSession,className:`macos-titlebar-controls__new-session`}):a}
            `}
      </nav>
    `}renderButton(e){return s`
      <openclaw-tooltip .content=${e.tooltip??e.label}>
        <button
          type="button"
          class="topbar-icon-btn macos-titlebar-controls__button ${e.className}"
          aria-label=${e.label}
          aria-expanded=${e.ariaExpanded===void 0?a:String(e.ariaExpanded)}
          ?disabled=${e.disabled||!e.onClick}
          @click=${e.onClick}
        >
          ${e.icon}
        </button>
      </openclaw-tooltip>
    `}},t([c({attribute:!1})],g.prototype,`navCollapsed`,void 0),t([c({attribute:!1})],g.prototype,`historyOnly`,void 0),t([c({attribute:!1})],g.prototype,`canGoBack`,void 0),t([c({attribute:!1})],g.prototype,`canGoForward`,void 0),t([c({attribute:!1})],g.prototype,`newSessionDisabledReason`,void 0),t([c({attribute:!1})],g.prototype,`onToggleSidebar`,void 0),t([c({attribute:!1})],g.prototype,`onOpenPalette`,void 0),t([c({attribute:!1})],g.prototype,`onOpenNewSession`,void 0),customElements.get(`openclaw-macos-titlebar-controls`)||customElements.define(`openclaw-macos-titlebar-controls`,g)})))()}_();
//# sourceMappingURL=macos-titlebar-controls.runtime-D5sdkrDm.js.map