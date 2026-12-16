import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Ii as t,It as n,Mt as r,or as i}from"./control-ui-foundation-M1OpanaA.js";import{dt as a,fl as o,ft as s,ll as c,lt as l,mt as u,pt as d}from"./control-ui-core-D2lsfrpx.js";import{G as f,K as p,Q as m,Y as h,ot as g}from"./lit-runtime-CHxyeUhy.js";import{An as _,Hn as v,Kn as y,On as b}from"./control-ui-core-Dt2sK6xA.js";import{$t as x,Qt as S,cn as C,rn as w}from"./control-ui-core-BgobXtG8.js";import{Bt as T,I as E,L as D,Vt as O,zt as k}from"./control-ui-boot-shared-CyyQkA2b.js";function A(e){let t=e.docsHref??`https://docs.openclaw.ai/web/dashboard`,n=a(e.rawError);return{kind:e.kind,title:C(e.titleKey,e.stepParams),summary:e.summaryKey?C(e.summaryKey,e.stepParams):n,refreshAction:e.refreshAction,steps:e.stepKeys.map(t=>typeof t==`string`?{text:C(t,e.stepParams),commands:[]}:{text:C(t.key,e.stepParams),commands:t.commands}),docsHref:t,rawError:n}}function j(e){if(e.connected||!e.lastError)return null;let n=e.lastError,i=e.lastErrorCode??null,a=t(n);if(i===r.AUTHENTICATED_PROFILE_UNAVAILABLE)return A({kind:`profile-unavailable`,rawError:n,titleKey:`login.failure.profileUnavailable.title`,stepKeys:[`login.failure.profileUnavailable.stepRetry`,`login.failure.profileUnavailable.stepAdmin`],docsHref:`https://docs.openclaw.ai/concepts/user-model#gateway-profile-and-github-credit`});if(i===r.AUTH_VERIFIED_USER_REQUIRED)return A({kind:`verified-user-required`,rawError:n,titleKey:`login.failure.verifiedUserRequired.title`,summaryKey:`login.failure.verifiedUserRequired.summary`,stepKeys:[`login.failure.verifiedUserRequired.stepIdentity`,`login.failure.verifiedUserRequired.stepSharedSecret`],docsHref:`https://docs.openclaw.ai/gateway/operator-scopes`});if(i===r.CONTROL_UI_BUILD_MISMATCH)return A({kind:`build-mismatch`,rawError:n,titleKey:`chat.sidebar.serverUpdatedTitle`,summaryKey:`chat.sidebar.serverUpdatedRefresh`,refreshAction:{label:C(`login.failure.protocol.refresh`)},stepKeys:[],docsHref:`https://docs.openclaw.ai/web/control-ui`});let o=d(!1,n,i);if(o){let e=o.requestId?`openclaw devices approve ${o.requestId}`:null;return A({kind:`pairing-required`,rawError:n,docsHref:`https://docs.openclaw.ai/web/control-ui#device-pairing-first-connection`,titleKey:o.kind===`scope-upgrade-pending`?`login.failure.pairing.scopeTitle`:o.kind===`role-upgrade-pending`?`login.failure.pairing.roleTitle`:o.kind===`metadata-upgrade-pending`?`login.failure.pairing.metadataTitle`:`login.failure.pairing.title`,summaryKey:o.kind===`pairing-required`?`login.failure.pairing.summary`:`login.failure.pairing.upgradeSummary`,stepKeys:[{key:`login.failure.pairing.stepDashboard`,commands:[`openclaw dashboard`]},{key:`login.failure.pairing.stepList`,commands:[`openclaw devices list`]},e?{key:`login.failure.pairing.stepApproveId`,commands:[e]}:`login.failure.pairing.stepApprove`,`login.failure.pairing.stepReconnect`],stepParams:{requestId:o.requestId??``}})}if(i===r.AUTH_RATE_LIMITED||a.includes(`too many failed authentication attempts`)||a.includes(`rate limit`))return A({kind:`auth-rate-limited`,rawError:n,titleKey:`login.failure.rateLimited.title`,summaryKey:`login.failure.rateLimited.summary`,stepKeys:[`login.failure.rateLimited.stepStop`,`login.failure.rateLimited.stepWait`,`login.failure.rateLimited.stepCheckClients`]});if(u(!1,n,i))return A({kind:`insecure-context`,rawError:n,docsHref:`https://docs.openclaw.ai/web/control-ui#insecure-http`,titleKey:`login.failure.insecure.title`,summaryKey:`login.failure.insecure.summary`,stepKeys:[`login.failure.insecure.stepHttps`,`login.failure.insecure.stepAvoidDisable`]});if(i===r.CONTROL_UI_ORIGIN_NOT_ALLOWED||a.includes(`origin not allowed`))return A({kind:`origin-not-allowed`,rawError:n,docsHref:`https://docs.openclaw.ai/web/control-ui#debuggingtesting-dev-server--remote-gateway`,titleKey:`login.failure.origin.title`,summaryKey:`login.failure.origin.summary`,stepKeys:[`login.failure.origin.stepAllowedOrigins`,`login.failure.origin.stepFullOrigin`,`login.failure.origin.stepRestart`]});if(a.includes(`protocol mismatch`))return A({kind:`protocol-mismatch`,rawError:n,docsHref:`https://docs.openclaw.ai/web/control-ui#debuggingtesting-dev-server--remote-gateway`,titleKey:`login.failure.protocol.title`,summaryKey:`login.failure.protocol.summary`,refreshAction:{label:C(`login.failure.protocol.refresh`)},stepKeys:[{key:`login.failure.protocol.stepDashboard`,commands:[`openclaw dashboard`]},{key:`login.failure.protocol.stepDevUi`,commands:[`pnpm ui:dev`]},`login.failure.protocol.stepRestart`]});let c=s(e);return A(c===`trusted-proxy`?{kind:`trusted-proxy`,rawError:n,titleKey:`login.failure.trustedProxy.title`,summaryKey:`login.failure.trustedProxy.summary`,stepKeys:[`login.failure.trustedProxy.stepSignIn`,`login.failure.trustedProxy.stepHeaders`,`login.failure.trustedProxy.stepNoToken`],docsHref:`https://docs.openclaw.ai/gateway/trusted-proxy-auth`}:c===`required`?{kind:`auth-required`,rawError:n,titleKey:`login.failure.authRequired.title`,summaryKey:`login.failure.authRequired.summary`,stepKeys:[{key:`login.failure.authRequired.stepPaste`,commands:[`openclaw gateway auth-token --show`]},{key:`login.failure.authRequired.stepGenerate`,commands:[`openclaw doctor --generate-gateway-token`]},`login.failure.authRequired.stepConnect`]}:c===`failed`?{kind:`auth-failed`,rawError:n,titleKey:`login.failure.authFailed.title`,summaryKey:`login.failure.authFailed.summary`,stepKeys:[{key:`login.failure.authFailed.stepDashboard`,commands:[`openclaw dashboard --no-open`,`openclaw gateway auth-token --show`]},`login.failure.authFailed.stepReplace`,`login.failure.authFailed.stepMode`]}:{kind:`network`,rawError:n,titleKey:`login.failure.network.title`,summaryKey:`login.failure.network.summary`,stepKeys:[{key:`login.failure.network.stepGateway`,commands:[`openclaw status`,`openclaw gateway run`]},`login.failure.network.stepUrl`,{key:`login.failure.network.stepDashboard`,commands:[`openclaw dashboard --no-open`]}]})}function M(){window.location.reload()}function N({text:e,commands:t}){let n=new Set(t),r=[...n].map(t=>[t,e.indexOf(t)]).toSorted(([e,t],[n,r])=>t-r||n.length-e.length),i=[],a=0;for(let[t,o]of r)o<a||(i.push(e.slice(a,o),D(t)),n.delete(t),a=o+t.length);i.push(e.slice(a));for(let e of n)i.push(` `,D(e));return i}function P(e){return h`
    <div
      class="callout danger login-gate__failure"
      role="alert"
      aria-live="polite"
      data-kind=${e.kind}
    >
      <div class="login-gate__failure-title">${e.title}</div>
      <div class="login-gate__failure-summary">${e.summary}</div>
      ${e.refreshAction?h`
            <button
              type="button"
              class="btn primary login-gate__failure-refresh"
              @click=${M}
            >
              ${e.refreshAction.label}
            </button>
          `:p}
      <ol class="login-gate__failure-steps">
        ${e.steps.map(e=>h`<li>${N(e)}</li>`)}
      </ol>
      <details class="login-gate__failure-detail">
        <summary>${C(`login.failure.rawError`)}</summary>
        <div class="login-gate__failure-raw mono">${e.rawError}</div>
      </details>
      <a
        class="session-link login-gate__failure-docs"
        href=${e.docsHref}
        target=${k}
        rel=${T()}
        >${C(`common.learnMore`)}</a
      >
    </div>
  `}function F(e){let t=y(e.resourceBasePath),n=b(`favicon.svg`,t),r=j(e);return h`
    <div class="login-gate">
      <div class="login-gate__card">
        <div class="login-gate__header">
          <img class="login-gate__logo" src=${n} alt="OpenClaw" />
          <div class="login-gate__title">OpenClaw</div>
          <div class="login-gate__sub">${C(`login.subtitle`)}</div>
        </div>
        <div class="login-gate__form">
          <label class="field">
            <span>${C(`connection.access.wsUrl`)}</span>
            <input
              inputmode="url"
              autocapitalize="none"
              autocorrect="off"
              autocomplete="off"
              spellcheck="false"
              enterkeyhint="go"
              .value=${e.gatewayUrl}
              @input=${t=>{e.onGatewayUrlChange(t.target.value)}}
              @keydown=${t=>{t.key===`Enter`&&e.onConnect()}}
              placeholder="ws://127.0.0.1:18789"
            />
          </label>
          <label class="field">
            <span>${C(`connection.access.token`)}</span>
            <span class="settings-secret">
              <input
                type=${e.showGatewayToken?`text`:`password`}
                autocomplete="off"
                spellcheck="false"
                enterkeyhint="go"
                .value=${e.token}
                @input=${t=>{e.onTokenChange(t.target.value)}}
                placeholder="OPENCLAW_GATEWAY_TOKEN (${C(`login.passwordPlaceholder`)})"
                @keydown=${t=>{t.key===`Enter`&&e.onConnect()}}
              />
              <openclaw-tooltip
                .content=${e.showGatewayToken?C(`login.hideToken`):C(`login.showToken`)}
              >
                <button
                  type="button"
                  class="settings-secret__toggle"
                  aria-label=${C(`login.toggleTokenVisibility`)}
                  aria-pressed=${e.showGatewayToken}
                  @click=${e.onToggleGatewayToken}
                >
                  ${e.showGatewayToken?S.eye:S.eyeOff}
                </button>
              </openclaw-tooltip>
            </span>
          </label>
          <label class="field">
            <span>${C(`connection.access.password`)}</span>
            <span class="settings-secret">
              <input
                type=${e.showGatewayPassword?`text`:`password`}
                autocomplete="off"
                spellcheck="false"
                enterkeyhint="go"
                .value=${e.password}
                @input=${t=>{e.onPasswordChange(t.target.value)}}
                placeholder="${C(`login.passwordPlaceholder`)}"
                @keydown=${t=>{t.key===`Enter`&&e.onConnect()}}
              />
              <openclaw-tooltip
                .content=${e.showGatewayPassword?C(`login.hidePassword`):C(`login.showPassword`)}
              >
                <button
                  type="button"
                  class="settings-secret__toggle"
                  aria-label=${C(`login.togglePasswordVisibility`)}
                  aria-pressed=${e.showGatewayPassword}
                  @click=${e.onToggleGatewayPassword}
                >
                  ${e.showGatewayPassword?S.eye:S.eyeOff}
                </button>
              </openclaw-tooltip>
            </span>
          </label>
          <button class="btn primary login-gate__connect" @click=${e.onConnect}>
            ${C(`common.connect`)}
          </button>
        </div>
        ${r?P(r):``}
        <details class="login-gate__help">
          <summary class="login-gate__help-title">${C(`connection.help.title`)}</summary>
          <ol class="login-gate__steps">
            <li>${C(`connection.help.step1`)}${D(`openclaw gateway run`)}</li>
            <li>${C(`connection.help.step2`)} ${D(`openclaw dashboard`)}</li>
            <li>${C(`connection.help.step3`)}</li>
          </ol>
          <div class="login-gate__docs">
            <a
              class="session-link"
              href="https://docs.openclaw.ai/web/dashboard"
              target="_blank"
              rel="noreferrer"
              >${C(`connection.help.docsLink`)}</a
            >
          </div>
        </details>
      </div>
    </div>
  `}var I;function L(){return(L=e((()=>{f(),m(),n(),v(),_(),w(),l(),O(),o(),E(),x(),I=class extends c{render(){return this.props?F(this.props):p}},i([g({attribute:!1})],I.prototype,`props`,void 0),customElements.get(`openclaw-login-gate`)||customElements.define(`openclaw-login-gate`,I)})))()}L();
//# sourceMappingURL=login-gate-CRqrotTh.js.map