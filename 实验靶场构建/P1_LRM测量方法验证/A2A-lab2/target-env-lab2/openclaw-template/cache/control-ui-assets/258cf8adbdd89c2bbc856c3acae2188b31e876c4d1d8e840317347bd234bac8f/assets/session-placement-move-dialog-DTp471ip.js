import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{fs as t,us as n}from"./control-ui-core-D2lsfrpx.js";import{G as r,K as i,Y as a,q as o}from"./lit-runtime-CHxyeUhy.js";import{$t as s,Kt as c,Qt as l,cn as u,rn as d}from"./control-ui-core-BgobXtG8.js";import{$t as f,en as p,rn as m,tn as h}from"./control-ui-boot-shared-CFTqIeXB.js";import{_ as g,g as _}from"./control-ui-boot-new-BAGqfv4I.js";function v(e){if(!e)return``;switch(e.kind){case`gateway`:return`gateway`;case`profile`:return`profile:${e.profileId}`;case`device`:return`device:${e.deviceId}`}throw Error(`Unknown session placement move target`)}function y(e){if(b)return Promise.resolve(null);b=!0;let t=document.createElement(`div`);return document.body.append(t),new Promise(r=>{let s=!0,c=null,d={profiles:[],devices:[]},f=e.mode===`move`?{kind:`gateway`}:null,g=new _,y=e=>{o(i,t),t.remove(),b=!1,r(e)},x=e=>{f=e,C()},S=e=>{if(e.preventDefault(),!f)return;if(f.kind!==`profile`){y(f);return}let t=g.resolve(f.profileId);y({...f,...t?{machineClass:t}:{}})};function C(){let n=v(f),r=e.mode===`restart`;o(a`
          <openclaw-modal-dialog
            label=${u(r?`sessionsView.restartSessionTitle`:`sessionsView.moveSessionTitle`)}
            @modal-cancel=${()=>y(null)}
          >
            <form class="exec-approval-card" @submit=${S}>
              <div class="exec-approval-header">
                <div class="exec-approval-title">
                  ${u(r?`sessionsView.restartSessionTitle`:`sessionsView.moveSessionTitle`)}
                </div>
                <div class="muted">
                  ${u(r?`sessionsView.restartSessionDescription`:`sessionsView.moveSessionDescription`,{session:e.sessionLabel})}
                </div>
              </div>
              ${r?a`<div class="exec-approval-error" role="alert">
                    ${u(`sessionsView.restartSessionWarning`)}
                  </div>`:e.activeRun?a`<div class="exec-approval-error" role="alert">
                      ${u(`sessionsView.moveSessionActiveRunWarning`)}
                    </div>`:a`<div class="callout">
                      ${u(`sessionsView.moveSessionNoReplayWarning`)}
                    </div>`}
              ${s?a`<div class="muted">${u(`common.loading`)}</div>`:c?a`<div class="exec-approval-error" role="alert">${c}</div>`:a`
                      <div class="new-session-page__picker-root">
                        ${r?i:m({value:`gateway`,label:u(`newSession.gateway`),icon:l.monitor,checked:n===`gateway`,onSelect:()=>x({kind:`gateway`})},!1)}
                        ${d.devices.length>0?a`
                              <div class="new-session-page__menu-title">
                                ${u(`newSession.yourDevices`)}
                              </div>
                              ${d.devices.map(t=>{let r=e.deviceDisabledReason??t.disabledReason;return m({value:`device:${t.deviceId}`,label:t.label,sub:t.subtitle,icon:l.monitor,facts:e.deviceDisabledReason?[e.deviceDisabledReason]:t.facts,checked:n===`device:${t.deviceId}`,disabled:!!e.deviceDisabledReason||!t.selectable,title:r,onSelect:()=>x({kind:`device`,deviceId:t.deviceId})},!1)})}
                            `:i}
                        ${d.profiles.length>0?a`
                              <div class="new-session-page__menu-title">
                                ${u(`newSession.cloud`)}
                              </div>
                              ${d.profiles.map(t=>{let n=f?.kind===`profile`&&f.profileId===t.id,r=t.machines??[],o=g.resolve(t.id)||r.find(e=>e.default===!0)?.id||``;return a`
                                  ${h({profiles:[t],selectedId:n?t.id:``,submitting:!1,icon:l.server,profileDisabledReason:e.profileDisabledReason,onSelect:e=>x({kind:`profile`,profileId:e})})}
                                  ${n&&r.length>0?a`
                                        <div class="new-session-page__menu-title">
                                          ${u(`newSession.machine`)}
                                        </div>
                                        ${p({machines:r,selectedId:o,submitting:!1,onSelect:e=>g.select(t.id,e,d.profiles,!1,C)})}
                                      `:i}
                                `})}
                            `:i}
                      </div>
                    `}
              <div class="exec-approval-actions">
                <button
                  type="submit"
                  class="btn primary"
                  ?disabled=${s||!!c||!f}
                >
                  ${u(r?`sessionsView.restartSessionAction`:`sessionsView.moveSessionAction`)}
                </button>
                <button type="button" class="btn" @click=${()=>y(null)}>
                  ${u(`common.cancel`)}
                </button>
              </div>
            </form>
          </openclaw-modal-dialog>
        `,t)}C(),e.loadCatalog().then(e=>{d=e}).catch(e=>{c=n(e,u(`sessionsView.moveSessionCatalogFailed`))}).finally(()=>{s=!1,C()})})}var b;function x(){return(x=e((()=>{r(),d(),t(),f(),g(),s(),c(),b=!1})))()}x();export{y as showSessionPlacementTargetDialog};
//# sourceMappingURL=session-placement-move-dialog-DTp471ip.js.map