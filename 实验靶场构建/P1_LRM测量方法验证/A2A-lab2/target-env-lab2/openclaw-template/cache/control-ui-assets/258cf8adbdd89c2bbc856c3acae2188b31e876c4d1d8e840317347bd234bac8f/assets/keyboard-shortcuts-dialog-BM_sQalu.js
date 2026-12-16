import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{or as t}from"./control-ui-foundation-M1OpanaA.js";import{K as n,dl as r,fl as i}from"./control-ui-core-D2lsfrpx.js";import{G as a,K as o,Q as s,Y as c,it as l,ot as u,ut as d}from"./lit-runtime-CHxyeUhy.js";import{Kt as f,cn as p,rn as m}from"./control-ui-core-BgobXtG8.js";import{Bi as h,zi as g}from"./control-ui-boot-shared-CFTqIeXB.js";var _;function v(){return(v=e((()=>{a(),s(),m(),g(),i(),f(),_=class extends r{constructor(...e){super(...e),this.sendShortcut=`enter`,this.open=!1}static{this.styles=d`
    :host {
      display: contents;
      --openclaw-modal-width: 560px;
    }

    .dialog {
      display: flex;
      max-height: min(720px, calc(100dvh - 64px));
      flex-direction: column;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: var(--card);
      color: var(--text);
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 22px 16px;
      border-bottom: 1px solid var(--border);
    }

    h2 {
      margin: 0;
      color: var(--text-strong);
      font-size: 16px;
      font-weight: 600;
    }

    .close {
      display: grid;
      width: 28px;
      height: 28px;
      place-items: center;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--muted);
      font-size: 20px;
    }

    .close:hover {
      background: var(--bg-hover);
      color: var(--text);
    }

    .body {
      overflow: auto;
      padding: 8px 22px 18px;
    }

    section + section {
      margin-top: 12px;
      border-top: 1px solid var(--border);
    }

    h3 {
      margin: 18px 0 8px;
      color: var(--muted);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .shortcut-row {
      display: flex;
      min-height: 34px;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      font-size: 13px;
    }

    .combos {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .combo {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    kbd {
      min-width: 22px;
      padding: 3px 6px;
      border: 1px solid var(--border-strong);
      border-radius: 5px;
      background: var(--bg-muted);
      color: var(--text);
      font: inherit;
      font-size: 12px;
      text-align: center;
    }
  `}get isOpen(){return this.open}toggle(){this.open=!this.open}render(){if(!this.open)return o;let e=()=>{this.open=!1};return c`
      <openclaw-modal-dialog label=${p(`shortcutsOverlay.title`)} @modal-cancel=${e}>
        <div class="dialog">
          <header class="header">
            <h2>${p(`shortcutsOverlay.title`)}</h2>
            <button class="close" type="button" aria-label=${p(`common.close`)} @click=${e}>
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div class="body">
            ${h(this.sendShortcut).map(e=>c`
                <section>
                  <h3>${p(e.label)}</h3>
                  ${e.entries.map(e=>c`
                      <div class="shortcut-row">
                        <span>${p(e.label)}</span>
                        <span class="combos">
                          ${e.combos.map(e=>c`
                              <span class="combo">
                                ${n(e).map(e=>c`<kbd>${e}</kbd>`)}
                              </span>
                            `)}
                        </span>
                      </div>
                    `)}
                </section>
              `)}
          </div>
        </div>
      </openclaw-modal-dialog>
    `}},t([u({attribute:!1})],_.prototype,`sendShortcut`,void 0),t([l()],_.prototype,`open`,void 0),customElements.get(`openclaw-keyboard-shortcuts-dialog`)||customElements.define(`openclaw-keyboard-shortcuts-dialog`,_)})))()}v();
//# sourceMappingURL=keyboard-shortcuts-dialog-BM_sQalu.js.map