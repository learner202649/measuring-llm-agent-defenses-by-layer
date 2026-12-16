import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{$ as t,Z as n}from"./control-ui-foundation-M1OpanaA.js";import{fs as r,us as i}from"./control-ui-core-D2lsfrpx.js";import{G as a,K as o,Y as s,_ as c,b as l,q as u}from"./lit-runtime-CHxyeUhy.js";import{$t as d,Kt as f,Qt as p,cn as m,it as h,rn as g,rt as _}from"./control-ui-core-BgobXtG8.js";import{$t as v,rn as y}from"./control-ui-boot-shared-CFTqIeXB.js";import{S as b,b as x,v as S,w as C,x as w}from"./control-ui-boot-new-BAGqfv4I.js";function T(e){if(E)return Promise.resolve();E=!0;let n=document.createElement(`div`);return document.body.append(n),new Promise(r=>{let a=e.defaults.cwd,c=!1,d=`checking`,f=0,g=!1,_=null,v=!1,x=!1,S=null,T=null,D=``,O=0,k=()=>{O+=1,f+=1,u(o,n),n.remove(),E=!1,r()},A=async t=>{if(t.preventDefault(),!(g||d===`checking`||d===`unavailable`)){g=!0,_=null,V();try{_=await e.submit({cwd:a.trim(),worktree:d===`git`&&c})}catch(e){_=i(e)}if(!_){k();return}g=!1,V()}},j=()=>{let e=n.querySelector(`wa-popover.session-group-defaults__folder-popover`);e&&(e.open=!1)},M=()=>{O+=1,v=!1,x=!1,S=null,T=null,D=``,V()},N=e=>{a=e.trim(),M(),j(),P(!1)},P=async t=>{let n=++f;d=`checking`,c=!1,_=null,V();try{let r=await e.inspectRepository(a.trim()||void 0);if(n!==f)return;d=r,c=r===`git`&&t&&e.defaults.worktree}catch{if(n!==f)return;d=`unavailable`,c=!1}V()},F=e=>{c=e,_=null,V()},I=e=>{let t=e.detail.item.getAttribute(`value`);(t===`local`||t===`worktree`)&&F(t===`worktree`)},L=e=>{if(!(e.currentTarget instanceof HTMLElement))return;let t=Array.from(e.currentTarget.querySelectorAll(`wa-dropdown-item[data-environment-mode]`)),n=t.find(e=>e.hasAttribute(`data-selected`))??t[0];if(n){for(let e of t)e.active=e===n;n.focus({preventScroll:!0})}},R=e=>{if(!(e.currentTarget instanceof HTMLElement))return;let t=e.currentTarget;e.key!==`Escape`||!t.open||(e.preventDefault(),e.stopPropagation(),t.open=!1,t.querySelector(`#session-group-defaults-mode-trigger`)?.focus({preventScroll:!0}))},z=async n=>{let r=++O,a=n?.trim()||void 0;x=!0,S=null,T=null,D=a??``,V();try{let t=await e.listDirectory(a);if(r!==O)return;T=t,t.path&&D===(a??``)&&(D=t.path)}catch(e){if(r!==O)return;S=t(e)?.missingScope?m(`newSession.browseRequiresAdmin`):i(e,m(`newSession.browserLoadFailed`))}finally{r===O&&(x=!1,V())}},B=()=>{v=!0,z(a||void 0)};function V(){let t=a.trim(),r=t?b(t):m(`sessionsView.groupDefaultsCwdPlaceholder`),i=C(D.trim())?D.trim():null,f=d===`checking`?`checking`:d===`git`?`git`:`local`,E=[{value:`local`,label:m(`sessionsView.groupDefaultsLocal`),description:m(`newSession.runsDirectlyNote`),icon:p.monitor},{value:`worktree`,label:m(`sessionsView.groupDefaultsWorktree`),description:m(`sessionsView.groupDefaultsWorktreeHint`),icon:p.gitBranch}],O=E[+!!c];u(s`
          <openclaw-modal-dialog
            label=${m(`sessionsView.groupDefaultsTitle`,{group:e.group})}
            @modal-cancel=${e=>{if(g){e.preventDefault();return}k()}}
          >
            <form class="exec-approval-card session-group-defaults" @submit=${A}>
              <div class="exec-approval-header">
                <div>
                  <div class="exec-approval-title">
                    ${m(`sessionsView.groupDefaultsTitle`,{group:e.group})}
                  </div>
                  <div class="exec-approval-sub">${m(`sessionsView.groupDefaultsDescription`)}</div>
                </div>
              </div>
              <div class="session-group-defaults__fields">
                <div class="field">
                  <span>${m(`sessionsView.groupDefaultsCwd`)}</span>
                  <button
                    id="session-group-defaults-folder-trigger"
                    type="button"
                    class="new-session-page__trigger session-group-defaults__folder"
                    aria-label="${m(`sessionsView.groupDefaultsCwd`)}: ${r}"
                    aria-haspopup="dialog"
                    ?disabled=${g}
                  >
                    <span class="new-session-page__target-icon" aria-hidden="true"
                      >${p.folder}</span
                    >
                    <span class="session-group-defaults__folder-copy">
                      <strong>${r}</strong>
                      <small title=${t||o}
                        >${t||m(`sessionsView.groupDefaultsCwdHint`)}</small
                      >
                    </span>
                    <span class="new-session-page__trigger-chevron" aria-hidden="true"
                      >${p.chevronDown}</span
                    >
                  </button>
                  <wa-popover
                    class="new-session-page__select new-session-page__project-popover new-session-page__picker-popover session-group-defaults__folder-popover"
                    for="session-group-defaults-folder-trigger"
                    placement="bottom-start"
                    without-arrow
                    @wa-hide=${M}
                  >
                    ${v?w({listing:T,label:m(`newSession.gateway`),loading:x,error:S,pathDraft:D,usablePath:i,registerProjectPath:null,registeringProject:!1,onPathDraftChange:e=>{D=e,V()},onNavigate:e=>void z(e),onBack:M,onRegisterProject:()=>void 0,onClose:M,onApplyFolder:N}):s`
                          <div class="new-session-page__picker-root">
                            ${y({value:`agent-workspace`,label:m(`sessionsView.groupDefaultsCwdPlaceholder`),icon:p.folder,checked:!t,onSelect:()=>N(``)},g)}
                            <button
                              type="button"
                              class="session-menu__item"
                              data-value="browse"
                              aria-pressed="false"
                              ?disabled=${g}
                              @click=${B}
                            >
                              <span class="session-menu__check" aria-hidden="true"></span>
                              <span class="session-menu__text">${m(`newSession.browse`)}</span>
                              <span class="new-session-page__menu-chevron" aria-hidden="true"
                                >${p.chevronRight}</span
                              >
                            </button>
                          </div>
                        `}
                  </wa-popover>
                </div>
                <div class="field">
                  <span>${m(`sessionsView.groupDefaultsMode`)}</span>
                  <div
                    class="session-group-defaults__environment"
                    data-session-group-environment=${f}
                    aria-live="polite"
                  >
                    ${d===`git`?s`
                          <wa-dropdown
                            class="session-group-defaults__mode-dropdown"
                            placement="bottom-start"
                            aria-label=${m(`sessionsView.groupDefaultsMode`)}
                            @wa-select=${I}
                            @wa-after-show=${L}
                            @keydown=${R}
                          >
                            <button
                              id="session-group-defaults-mode-trigger"
                              slot="trigger"
                              type="button"
                              class="session-group-defaults__resolved-mode session-group-defaults__mode-trigger"
                              data-value=${O.value}
                              aria-label=${`${m(`sessionsView.groupDefaultsMode`)}: ${O.label}`}
                              ?disabled=${g}
                            >
                              <span class="new-session-page__target-icon" aria-hidden="true"
                                >${O.icon}</span
                              >
                              <span class="session-group-defaults__resolved-copy">
                                <strong>${O.label}</strong>
                                <small>${O.description}</small>
                              </span>
                              <span class="new-session-page__trigger-chevron" aria-hidden="true"
                                >${p.chevronDown}</span
                              >
                            </button>
                            ${E.map(e=>{let t=e===O;return s`
                                <wa-dropdown-item
                                  class="session-group-defaults__mode-option"
                                  data-environment-mode=${e.value}
                                  ?data-selected=${t}
                                  aria-label=${`${e.label}, ${e.description}`}
                                  value=${e.value}
                                  type="checkbox"
                                  .checked=${t}
                                  ?disabled=${g}
                                  ${l(e=>h(e,t))}
                                >
                                  <span
                                    slot="icon"
                                    class="new-session-page__target-icon session-group-defaults__mode-option-icon"
                                    aria-hidden="true"
                                    >${e.icon}</span
                                  >
                                  <span class="session-group-defaults__resolved-copy">
                                    <strong>${e.label}</strong>
                                    <small>${e.description}</small>
                                  </span>
                                </wa-dropdown-item>
                              `})}
                          </wa-dropdown>
                        `:s`
                          <div
                            class="session-group-defaults__resolved-mode"
                            role=${d===`checking`?`status`:o}
                          >
                            <span class="new-session-page__target-icon" aria-hidden="true"
                              >${d===`checking`?p.gitBranch:p.monitor}</span
                            >
                            <span class="session-group-defaults__resolved-copy">
                              <strong
                                >${m(d===`checking`?`newSession.checkingGit`:`sessionsView.groupDefaultsLocal`)}</strong
                              >
                              ${d===`checking`?o:s`<small
                                    >${m(d===`unavailable`?`newSession.gitCheckUnavailable`:`newSession.runsDirectlyNote`)}</small
                                  >`}
                            </span>
                          </div>
                        `}
                  </div>
                </div>
              </div>
              ${_?s`<div class="exec-approval-error" role="alert">${_}</div>`:o}
              <div class="exec-approval-actions">
                <button
                  type="submit"
                  class="btn primary"
                  ?disabled=${g||d===`checking`||d===`unavailable`}
                >
                  ${m(`common.save`)}
                </button>
                ${d===`unavailable`?s`
                      <button
                        type="button"
                        class="btn"
                        ?disabled=${g}
                        @click=${()=>void P(a.trim()===e.defaults.cwd.trim())}
                      >
                        ${m(`common.retry`)}
                      </button>
                    `:o}
                <button type="button" class="btn" ?disabled=${g} @click=${k}>
                  ${m(`common.cancel`)}
                </button>
              </div>
            </form>
          </openclaw-modal-dialog>
        `,n)}P(!0)})}var E;function D(){return(D=e((()=>{n(),a(),c(),g(),r(),v(),x(),d(),f(),_(),S(),E=!1})))()}D();export{T as showSessionGroupDefaultsDialog};
//# sourceMappingURL=session-group-defaults-dialog-B3liuYUR.js.map