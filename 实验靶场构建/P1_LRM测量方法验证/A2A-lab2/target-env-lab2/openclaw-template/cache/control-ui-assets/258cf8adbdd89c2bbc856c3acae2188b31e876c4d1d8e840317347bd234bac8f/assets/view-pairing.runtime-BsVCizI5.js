import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{p as t,w as n}from"./control-ui-core-D2lsfrpx.js";import{G as r,K as i,Y as a}from"./lit-runtime-CHxyeUhy.js";import{$t as o,Kt as s,Qt as c,cn as l,rn as u}from"./control-ui-core-BgobXtG8.js";import{Bt as d,Vt as f,ir as p,or as m,rr as h,zt as g}from"./control-ui-boot-shared-CyyQkA2b.js";function _(e){return l(e===`limited`?`devices.pairing.limitedAccess`:e===`node`?`devices.pairing.nodeAccessSummary`:`devices.pairing.fullAccessSummary`)}function v(e){if(!e.open)return i;let n=e.lifecycle,r=l(`devices.pairing.title`),o=n.phase===`success`?l(`devices.pairing.pairedTitle`):n.phase===`delivery-uncertain`?l(`devices.pairing.deliveryUncertainTitle`):n.phase===`expired`?l(`devices.pairing.expiredTitle`):l(`devices.pairing.subtitle`),s=l(`devices.pairing.copySetupCode`),u=n.phase===`waiting`?n.setup:null,f=u?.gatewayUrls??(u?[u.gatewayUrl]:[]),p=n.access===`node`,v=p?b:y,S=u?`openclaw node run --pair "oc-pair://${u.setupCode}"`:``,C=!!(u&&u.expiresAtMs<=e.nowMs),w=n.phase!==`success`&&n.phase!==`delivery-uncertain`&&n.phase!==`reconciling`&&(n.phase!==`error`||n.source!==`status`),T=n.phase===`selection`||n.phase===`error`&&n.source===`create`;return a`
    <openclaw-modal-dialog label=${r} description=${o} @modal-cancel=${e.onClose}>
      <section class="device-pair-setup">
        <header class="device-pair-setup__header">
          <div class="device-pair-setup__phone" aria-hidden="true">
            ${p?c.server:c.smartphone}
          </div>
          <div>
            <h2>${r}</h2>
            <p>${o}</p>
            ${n.phase!==`success`&&!p?a`<p class="device-pair-setup__get-apps">
                  ${l(`devices.pairing.noApp`)}
                  <button type="button" @click=${e.onGetApps}>
                    ${l(`devices.pairing.getApps`)}
                  </button>
                </p>`:i}
          </div>
          <button
            class="btn btn--icon btn--ghost device-pair-setup__close"
            type="button"
            aria-label=${l(`common.dismiss`)}
            @click=${e.onClose}
          >
            ${c.x}
          </button>
        </header>

        <div class="device-pair-setup__body">
          ${w?a`<fieldset class="device-pair-setup__access" ?disabled=${!T}>
                <legend>${l(`devices.pairing.accessTitle`)}</legend>
                ${x.map(([t,r,i])=>a`<label>
                    <input
                      type="radio"
                      name="device-pair-access"
                      .checked=${n.access===t}
                      @change=${()=>e.onAccessChange(t)}
                    />
                    <span>
                      <strong>${l(r)}</strong>
                      <small>${l(i)}</small>
                    </span>
                  </label>`)}
              </fieldset>`:i}
          ${n.phase===`selection`?a`
                <button class="btn primary" type="button" @click=${e.onRefresh}>
                  ${p?c.server:c.smartphone}
                  ${l(`devices.pairing.generateCode`)}
                </button>
              `:i}
          ${n.phase===`loading`?a`
                <div class="device-pair-setup__loading" role="status" aria-live="polite">
                  <span class="device-pair-setup__spinner" aria-hidden="true"></span>
                  <span>${l(`devices.pairing.generating`)}</span>
                </div>
              `:i}
          ${n.phase===`reconciling`?a`
                <div class="device-pair-setup__loading" role="status" aria-live="polite">
                  <span class="device-pair-setup__spinner" aria-hidden="true"></span>
                  <span>${l(`common.loading`)}</span>
                </div>
              `:i}
          ${n.phase===`error`?a`
                <div class="callout danger device-pair-setup__error" role="alert">
                  <strong
                    >${l(n.source===`status`?`devices.pairing.statusFailed`:`devices.pairing.failed`)}</strong
                  >
                  <span>${n.message}</span>
                </div>
                <button class="btn primary" type="button" @click=${e.onRefresh}>
                  ${c.refresh} ${l(`common.reload`)}
                </button>
              `:i}
          ${u?a`
                ${p?a`<div class="device-pair-setup__command">
                      ${C?i:a`<div class="login-gate__command">
                            <code>${S}</code>
                            ${m(S,l(`connection.help.copyCommand`))}
                          </div>`}
                      <p class="device-pair-setup__waiting" role="timer" aria-live="off">
                        ${C?l(`devices.pairing.nodeExpired`):l(`devices.pairing.nodeExpiresIn`,{time:t(u.expiresAtMs,e.nowMs)})}
                      </p>
                    </div>`:a`<div class="device-pair-setup__qr-frame">
                      ${u.qrDataUrl?a`<img
                            class="device-pair-setup__qr"
                            src=${u.qrDataUrl}
                            alt=${l(`devices.pairing.qrAlt`)}
                            width="360"
                            height="360"
                            draggable="false"
                          />`:a`<div class="device-pair-setup__qr-unavailable">
                            ${l(`devices.pairing.qrUnavailable`)}
                          </div>`}
                    </div>`}

                <div class="device-pair-setup__meta">
                  <span class="settings-status settings-status--accent">
                    <span class="settings-status__dot"></span>
                    ${u.auth}
                  </span>
                  <div class="device-pair-setup__gateways">
                    ${f.map(e=>a`
                        <span class="device-pair-setup__gateway" title=${e}
                          >${e}</span
                        >
                      `)}
                  </div>
                </div>

                ${u.accessDowngraded?a`
                      <div class="callout warn device-pair-setup__access-warning" role="status">
                        <strong>${l(`devices.pairing.transportLimitedTitle`)}</strong>
                        <span>${l(`devices.pairing.transportLimitedHint`)}</span>
                      </div>
                    `:i}

                <div class="device-pair-setup__actions">
                  ${p?i:a`<button
                        class="btn primary"
                        type="button"
                        @click=${e=>void h(e,u.setupCode,s)}
                      >
                        ${c.copy} <span data-copy-label>${s}</span>
                      </button>`}
                  <button class="btn" type="button" @click=${e.onRefresh}>
                    ${c.refresh} ${l(`devices.pairing.newCode`)}
                  </button>
                </div>

                <details class="device-pair-setup__fallback">
                  <summary>${l(`devices.pairing.showSetupCode`)}</summary>
                  <code>${u.setupCode}</code>
                </details>

                ${e.pendingCount>0?a`
                      <div class="callout warn device-pair-setup__pending">
                        <span>
                          ${l(`devices.pairing.pending`,{count:String(e.pendingCount)})}
                        </span>
                        <button class="btn btn--sm" @click=${e.onManageDevices}>
                          ${l(`devices.pairing.review`)}
                        </button>
                      </div>
                    `:a`<p class="device-pair-setup__waiting">
                      ${l(p?`devices.pairing.nodeWaiting`:`devices.pairing.waiting`)}
                    </p>`}
              `:i}
          ${n.phase===`success`?a`<div class="device-pair-setup__state" role="status" aria-live="polite">
                <div
                  class="device-pair-setup__state-icon device-pair-setup__state-icon--success"
                  aria-hidden="true"
                >
                  ${c.badgeCheck}
                </div>
                <h3>${n.deviceName??l(`devices.pairing.pairedTitle`)}</h3>
                <p>
                  ${n.deviceName?a`${l(`devices.pairing.pairedTitle`)} <span aria-hidden="true">·</span> `:i}${_(n.access)}
                </p>
                <button class="btn primary" type="button" @click=${e.onClose}>
                  ${l(`devices.pairing.done`)}
                </button>
              </div>`:i}
          ${n.phase===`delivery-uncertain`?a`<div class="device-pair-setup__state" role="alert">
                <div class="device-pair-setup__state-icon" aria-hidden="true">
                  ${c.alertTriangle}
                </div>
                <h3>${l(`devices.pairing.deliveryUncertainTitle`)}</h3>
                <p>${l(`devices.pairing.deliveryUncertainHint`)}</p>
                <div class="device-pair-setup__actions">
                  <button class="btn primary" type="button" @click=${e.onRefresh}>
                    ${c.refresh} ${l(`devices.pairing.generateNewCode`)}
                  </button>
                </div>
              </div>`:i}
          ${n.phase===`expired`?a`<div class="device-pair-setup__state" role="status" aria-live="polite">
                <div class="device-pair-setup__state-icon" aria-hidden="true">${c.refresh}</div>
                <h3>${l(`devices.pairing.expiredTitle`)}</h3>
                <button class="btn primary" type="button" @click=${e.onRefresh}>
                  ${c.refresh} ${l(`devices.pairing.generateNewCode`)}
                </button>
              </div>`:i}
        </div>

        <footer class="device-pair-setup__footer">
          <a
            href=${v}
            target=${g}
            rel=${d()}
            aria-label=${l(`devices.pairing.helpNewTab`)}
          >
            <span>${l(`devices.pairing.help`)}</span>
            <span class="device-pair-setup__external-icon" aria-hidden="true"
              >${c.externalLink}</span
            >
          </a>
          <button class="btn btn--ghost" type="button" @click=${e.onManageDevices}>
            ${l(`devices.pairing.manageDevices`)}
          </button>
        </footer>
      </section>
    </openclaw-modal-dialog>
  `}var y,b,x;function S(){return(S=e((()=>{r(),p(),o(),s(),u(),f(),n(),y=`https://docs.openclaw.ai/channels/pairing#pair-from-the-control-ui-recommended`,b=`https://docs.openclaw.ai/gateway/pairing#one-paste-node-pairing`,x=[[`full`,`devices.pairing.fullAccess`,`devices.pairing.fullAccessHint`],[`limited`,`devices.pairing.limitedAccess`,`devices.pairing.limitedAccessHint`],[`node`,`devices.pairing.nodeAccess`,`devices.pairing.nodeAccessHint`]]})))()}S();export{v as renderDevicePairSetup};
//# sourceMappingURL=view-pairing.runtime-BsVCizI5.js.map