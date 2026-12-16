import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{$t as t,G as n,in as r,it as i,kn as a,l as o,ln as s,mn as c,nt as l,or as u,tt as d,zi as f}from"./control-ui-foundation-M1OpanaA.js";import{$r as p,Ao as ee,Fo as m,Go as te,Ho as ne,Jo as re,Ko as ie,Lo as h,No as ae,Po as g,Ro as _,Uo as oe,Vo as se,Wo as ce,Zo as le,b as v,cc as ue,ei as de,fl as fe,jo as pe,l as y,qo as me,sc as he,ul as ge,v as b,vr as _e,w as x,x as ve,yr as ye,zo as S}from"./control-ui-core-D2lsfrpx.js";import{G as C,K as w,Q as be,Y as T,it as E,ot as xe,q as D}from"./lit-runtime-CHxyeUhy.js";import{En as Se,F as O,Jt as Ce,Kt as we,Tn as Te,Zt as Ee,_ as De,fn as Oe,g as ke}from"./control-ui-core-Dt2sK6xA.js";import{$t as k,Kt as Ae,Qt as A,cn as j,rn as M}from"./control-ui-core-BgobXtG8.js";import{Hr as je,Vr as Me,_ as Ne,g as Pe,h as Fe}from"./control-ui-boot-shared-B3N5J7_O.js";import{ir as Ie,or as Le}from"./control-ui-boot-shared-CyyQkA2b.js";import{Jo as Re,qo as ze}from"./control-ui-boot-shared-CFTqIeXB.js";import{At as N,Et as P,Ft as Be,Ht as Ve,Lt as F,Nt as He,Ot as Ue,Vt as I,Wt as L,_n as We,gn as Ge,zt as R}from"./control-ui-boot-chat-B8JMDgTB.js";import{c as Ke,h as qe,m as z,p as Je,s as Ye}from"./control-ui-boot-new-BAGqfv4I.js";import{n as Xe,t as Ze}from"./settings-workspace-BrhS_ik_.js";import{n as Qe,t as $e}from"./gateway-page-controller-5V_f4InG.js";function B(e){let t=document.createElement(`div`);return document.body.append(t),new Promise(n=>{let r=!1,i=()=>{D(w,t),t.remove(),n()},a=t=>{if(!e.secret){i();return}t.preventDefault(),!r&&(r=!0,s())},o=e.secret?`btn primary`:`btn secret-reveal__dismiss`,s=()=>{D(T`
          <openclaw-modal-dialog
            label=${e.title}
            description=${e.message}
            @modal-cancel=${a}
          >
            <div class="exec-approval-card">
              <div class="secret-reveal__header">
                ${e.status===`success`?T`<span class="secret-reveal__status" aria-hidden="true"
                      >${A.check}</span
                    >`:w}
                <div class="exec-approval-title">${e.title}</div>
              </div>
              <div class="secret-reveal__body"><p>${e.message}</p></div>
              ${e.callout?T`<div class="callout info secret-reveal__callout">${e.callout}</div>`:w}
              ${e.secret?T`
                    <div class="secret-reveal__value">
                      <code class="secret-reveal__code">${e.secret}</code>
                      ${Le(e.secret,j(`common.copy`))}
                    </div>
                  `:w}
              ${r?T`<p class="secret-reveal__hint" role="status">${e.dismissHint}</p>`:w}
              ${e.note?T`<p class="secret-reveal__note">${e.note}</p>`:w}
              <div class="exec-approval-actions">
                <button type="button" class=${o} autofocus @click=${i}>
                  ${e.acknowledgeLabel}
                </button>
              </div>
            </div>
          </openclaw-modal-dialog>
        `,t)};s()})}function V(){return(V=e((()=>{C(),M(),Ie(),k(),Ae()})))()}function H(e){let t=a(e?.agents)?e.agents:null,n=a(t?.entries)?t.entries:{},r=[];for(let[e,t]of Object.entries(n)){if(!a(t))continue;let n=f(t.name),i=t.default===!0;r.push({id:e,name:n,isDefault:i,record:t})}return r}function U(e,t){let n=[];for(let r of e){let e=Array.isArray(r.commands)?r.commands:[],i=new Set(e.map(String));if(!t.every(e=>i.has(e)))continue;let a=f(r.nodeId)??``;if(!a)continue;let o=f(r.displayName)??a;n.push({id:a,label:o===a?a:`${o} · ${a}`})}return n.sort((e,t)=>e.label.localeCompare(t.label)),n}function et(e){let t=e.platform?.trim().toLowerCase()??``,n=e.clientId?.trim().toLowerCase()??``,r=e.clientMode?.trim().toLowerCase()??``;return nt.test(t)||n===d.WATCHOS_APP?tt:rt.test(t)?G:it.test(t)||at.has(n)?A.smartphone:ot.has(n)||r===l.WEBCHAT?A.globe:st.has(r)||ct.has(n)?A.terminal:A.monitor}function W(e){return T`
    <div class="device-entry__tile" aria-hidden="true">
      <span class="device-entry__tile-icon">${e}</span>
    </div>
  `}var G,tt,nt,rt,it,at,ot,st,ct;function K(){return(K=e((()=>{C(),i(),k(),G=T`
  <svg viewBox="0 0 24 24">
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
`,tt=T`
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="6" />
    <polyline points="12 10 12 12 13 13" />
    <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
    <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
  </svg>
`,nt=/\bwatchos\b/,rt=/\b(ipados|ipad)\b/,it=/\b(ios|android|iphone)\b/,at=new Set([d.IOS_APP,d.ANDROID_APP]),ot=new Set([d.CONTROL_UI,d.WEBCHAT_UI,d.WEBCHAT]),st=new Set([l.CLI,l.BACKEND,l.PROBE,l.TEST]),ct=new Set([d.CLI,d.TUI])})))()}function lt(e){return e===`allowlist`||e===`full`||e===`deny`?e:`deny`}function ut(e){return e===`always`||e===`off`||e===`on-miss`?e:`on-miss`}function dt(e,t,n){let r=e?.defaults??{},i=n?e?.agents?.[`*`]??{}:{};return{security:lt(i.security??r.security??t?.security),ask:ut(i.ask??r.ask??t?.ask),askFallback:lt(i.askFallback??r.askFallback??t?.askFallback??`deny`),autoAllowSkills:i.autoAllowSkills??r.autoAllowSkills??t?.autoAllowSkills??!1}}function ft(e){return H(e).map(e=>({id:e.id,name:e.name,isDefault:e.isDefault}))}function pt(e,t){let n=ft(e),r=Object.keys(t?.agents??{}),i=new Map;n.forEach(e=>i.set(e.id,e)),r.forEach(e=>{i.has(e)||i.set(e,{id:e})});let a=Array.from(i.values());return a.length===0&&a.push({id:`main`,isDefault:!0}),a.sort((e,t)=>{if(e.isDefault&&!t.isDefault)return-1;if(!e.isDefault&&t.isDefault)return 1;let n=e.name?.trim()?e.name:e.id,r=t.name?.trim()?t.name:t.id;return n.localeCompare(r)}),a}function mt(e,t){return e===J?J:e&&t.some(t=>t.id===e)?e:J}function ht(e){let t=e.execApprovalsSnapshot,n=m(t)?t:null,r=t&&!m(t)?t:null,i=n?null:e.execApprovalsForm??r?.file??null,a=!!(i||n),o=pt(e.configForm,i),s=Ct(e.nodes),c=e.execApprovalsTarget,l=c===`node`&&e.execApprovalsTargetNodeId?e.execApprovalsTargetNodeId:null;c===`node`&&l&&!s.some(e=>e.id===l)&&(l=null);let u=mt(e.execApprovalsSelectedAgent,o),d=dt(i,r?.resolvedDefaults,u!==J),f=u===J?null:(i?.agents??{})[u]??null,p=Array.isArray(f?.allowlist)?f.allowlist??[]:[];return{ready:a,disabled:!e.canAdmin||e.execApprovalsSaving||e.execApprovalsLoading,dirty:e.execApprovalsDirty,loading:e.execApprovalsLoading,saving:e.execApprovalsSaving,form:i,nativePolicy:n,defaults:d,selectedScope:u,selectedAgent:f,agents:o,allowlist:p,target:c,targetNodeId:l,targetNodes:s,onSelectScope:e.onExecApprovalsSelectAgent,onSelectTarget:e.onExecApprovalsTargetChange,onPatch:e.onExecApprovalsPatch,onRemove:e.onExecApprovalsRemove,onLoad:e.onLoadExecApprovals,onSave:e.onSaveExecApprovals,canAdmin:e.canAdmin}}function gt(e){let t=e.ready,n=e.target!==`node`||!!e.targetNodeId,r=T`
    <button
      class="btn"
      ?disabled=${e.disabled||!e.dirty||!n||!!e.nativePolicy}
      @click=${e.onSave}
    >
      ${e.saving?j(`common.saving`):j(`common.save`)}
    </button>
  `,i=T`
    ${e.canAdmin?T`
          ${vt(e)}
          ${t?e.nativePolicy?_t(e.nativePolicy):T`${yt(e)} ${bt(e)}`:F({title:j(`devices.execApprovals.loadHint`),control:T`
                  <button
                    class="btn"
                    ?disabled=${e.loading||!n}
                    @click=${e.onLoad}
                  >
                    ${e.loading?j(`common.loading`):j(`common.loadApprovals`)}
                  </button>
                `})}
        `:F({title:j(`devices.readOnly.adminRequired`)})}
  `;return T`
    ${R({title:j(`devices.execApprovals.title`),description:T`
          ${j(`devices.execApprovals.subtitlePrefix`)}
          <span class="mono">exec host=gateway/node</span>.
        `,actions:r},i)}
    ${e.canAdmin&&t&&!e.nativePolicy&&e.selectedScope!==J?xt(e):w}
  `}function _t(e){let t=e.enabled&&Array.isArray(e.rules)?e.rules:[],n=e.enabled?e.defaultAction:e.message??`unavailable`;return T`
    ${F({title:j(`devices.execApprovals.hostNativePolicy`),description:j(`devices.execApprovals.hostNativeHint`),control:L(j(`devices.execApprovals.native`))})}
    ${F({title:j(`devices.execApprovals.defaultAction`),description:n,control:L(j(t.length===1?`devices.execApprovals.rule`:`devices.execApprovals.rules`,{count:String(t.length)}))})}
    ${t.map(e=>F({title:e.pattern,description:T`
          ${e.action} · ${e.shells?.join(`, `)||j(`devices.execApprovals.allShells`)} ·
          ${e.enabled===!1?j(`devices.execApprovals.off`):j(`devices.execApprovals.on`)}
          ${e.description?T`<br />${y(e.description,120)}`:w}
        `}))}
  `}function vt(e){let t=e.targetNodes.length>0,n=e.targetNodeId??``;return T`
    ${F({title:j(`devices.execApprovals.target`),description:j(`devices.execApprovals.targetHint`),control:T`
        <select
          class="settings-select"
          aria-label=${j(`devices.execApprovals.host`)}
          ?disabled=${e.disabled}
          @change=${t=>{if(t.target.value===`node`){let t=e.targetNodes[0]?.id??null;e.onSelectTarget(`node`,n||t)}else e.onSelectTarget(`gateway`,null)}}
        >
          <option value="gateway" ?selected=${e.target===`gateway`}>
            ${j(`devices.execApprovals.gateway`)}
          </option>
          <option value="node" ?selected=${e.target===`node`}>
            ${j(`devices.execApprovals.node`)}
          </option>
        </select>
      `})}
    ${e.target===`node`?F({title:j(`devices.execApprovals.node`),description:t?void 0:j(`devices.execApprovals.noNodes`),control:T`
            <select
              class="settings-select"
              aria-label=${j(`devices.execApprovals.node`)}
              ?disabled=${e.disabled||!t}
              @change=${t=>{let n=t.target.value.trim();e.onSelectTarget(`node`,n||null)}}
            >
              <option value="" ?selected=${n===``}>
                ${j(`devices.execApprovals.selectNode`)}
              </option>
              ${e.targetNodes.map(e=>T`<option value=${e.id} ?selected=${n===e.id}>
                    ${e.label}
                  </option>`)}
            </select>
          `}):w}
  `}function yt(e){let t=[{value:J,label:j(`devices.execApprovals.defaults`),icon:A.settings},...e.agents.map(e=>({value:e.id,label:e.name?.trim()?`${e.name} (${e.id})`:e.id,agent:{id:e.id,...e.name?{name:e.name}:{}},badge:e.isDefault?j(`agents.default`):void 0}))];return F({title:j(`devices.execApprovals.scope`),stacked:!0,control:T`
      <openclaw-agent-select
        class="agent-select--settings"
        .options=${t}
        .value=${e.selectedScope}
        .accessibleLabel=${j(`devices.execApprovals.scope`)}
        .disabled=${e.disabled}
        .onSelect=${e.onSelectScope}
      ></openclaw-agent-select>
    `})}function q(e,t){return T`
    <select
      class="settings-select"
      aria-label=${t.ariaLabel}
      ?disabled=${e.disabled}
      @change=${n=>{let r=n.target.value;!t.isDefaults&&r===`__default__`?e.onRemove([...t.basePath,t.key]):e.onPatch([...t.basePath,t.key],r)}}
    >
      ${t.isDefaults?w:T`<option value="__default__" ?selected=${t.currentValue===`__default__`}>
            ${j(`devices.execApprovals.useDefaultValue`,{value:t.defaultValue})}
          </option>`}
      ${t.values.map(e=>T`<option value=${e.value} ?selected=${t.currentValue===e.value}>
            ${j(e.labelKey)}
          </option>`)}
    </select>
  `}function bt(e){let t=e.selectedScope===J,n=e.defaults,r=e.selectedAgent??{},i=t?[`defaults`]:[`agents`,e.selectedScope],a=typeof r.security==`string`?r.security:void 0,o=typeof r.ask==`string`?r.ask:void 0,s=typeof r.askFallback==`string`?r.askFallback:void 0,c=t?n.security:a??`__default__`,l=t?n.ask:o??`__default__`,u=t?n.askFallback:s??`__default__`,d=typeof r.autoAllowSkills==`boolean`?r.autoAllowSkills:void 0,f=d??n.autoAllowSkills,p=d==null;return T`
    ${F({title:j(`devices.execApprovals.security`),description:t?j(`devices.execApprovals.defaultSecurity`):j(`devices.execApprovals.defaultValue`,{value:n.security}),control:q(e,{key:`security`,ariaLabel:j(`devices.execApprovals.mode`),values:Y,currentValue:c,defaultValue:n.security,isDefaults:t,basePath:i})})}
    ${F({title:j(`devices.execApprovals.ask`),description:t?j(`devices.execApprovals.defaultPrompt`):j(`devices.execApprovals.defaultValue`,{value:n.ask}),control:q(e,{key:`ask`,ariaLabel:j(`devices.execApprovals.mode`),values:wt,currentValue:l,defaultValue:n.ask,isDefaults:t,basePath:i})})}
    ${F({title:j(`devices.execApprovals.askFallback`),description:t?j(`devices.execApprovals.promptUnavailable`):j(`devices.execApprovals.defaultValue`,{value:n.askFallback}),control:q(e,{key:`askFallback`,ariaLabel:j(`devices.execApprovals.fallback`),values:Y,currentValue:u,defaultValue:n.askFallback,isDefaults:t,basePath:i})})}
    ${F({title:j(`devices.execApprovals.autoAllowSkills`),description:t?j(`devices.execApprovals.autoAllowSkillsHint`):p?j(`devices.execApprovals.usingDefault`,{value:n.autoAllowSkills?j(`devices.execApprovals.on`):j(`devices.execApprovals.off`)}):j(`devices.execApprovals.override`,{value:j(f?`devices.execApprovals.on`:`devices.execApprovals.off`)}),control:T`
        ${!t&&!p?T`<button
              class="btn btn--sm"
              ?disabled=${e.disabled}
              @click=${()=>e.onRemove([...i,`autoAllowSkills`])}
            >
              ${j(`devices.execApprovals.useDefault`)}
            </button>`:w}
        ${Ve({checked:f,disabled:e.disabled,ariaLabel:j(`devices.execApprovals.autoAllowSkills`),onChange:t=>e.onPatch([...i,`autoAllowSkills`],t)})}
      `})}
  `}function xt(e){let t=[`agents`,e.selectedScope,`allowlist`],n=e.allowlist;return R({title:j(`devices.execApprovals.allowlist`),description:j(`devices.execApprovals.allowlistHint`),actions:T`
        <button
          class="btn btn--sm"
          ?disabled=${e.disabled}
          @click=${()=>{let r=[...n,{pattern:``}];e.onPatch(t,r)}}
        >
          ${j(`devices.execApprovals.addPattern`)}
        </button>
      `},n.length===0?N(j(`devices.execApprovals.emptyAllowlist`)):n.map((t,n)=>St(e,t,n)))}function St(e,t,n){let r=t.lastUsedAt?v(t.lastUsedAt):j(`common.never`),i=t.lastUsedCommand?y(t.lastUsedCommand,120):null,a=t.lastResolvedPath?y(t.lastResolvedPath,120):null;return F({title:t.pattern?.trim()?t.pattern:j(`devices.execApprovals.newPattern`),description:T`
      ${j(`devices.execApprovals.lastUsed`,{time:r})}
      ${i?T`<br /><span class="mono">${i}</span>`:w}
      ${a?T`<br /><span class="mono">${a}</span>`:w}
    `,control:T`
      <input
        class="settings-input"
        type="text"
        aria-label=${j(`devices.execApprovals.pattern`)}
        .value=${t.pattern??``}
        ?disabled=${e.disabled}
        @input=${t=>{let r=t.target;e.onPatch([`agents`,e.selectedScope,`allowlist`,n,`pattern`],r.value)}}
      />
      <button
        class="btn btn--sm danger"
        ?disabled=${e.disabled}
        @click=${()=>{if(e.allowlist.length<=1){e.onRemove([`agents`,e.selectedScope,`allowlist`]);return}e.onRemove([`agents`,e.selectedScope,`allowlist`,n])}}
      >
        ${j(`devices.execApprovals.remove`)}
      </button>
    `})}function Ct(e){return U(e,[`system.execApprovals.get`,`system.execApprovals.set`])}var J,Y,wt;function Tt(){return(Tt=e((()=>{C(),qe(),k(),P(),M(),x(),g(),K(),J=`__defaults__`,Y=[{value:`deny`,labelKey:`devices.execApprovals.options.deny`},{value:`allowlist`,labelKey:`devices.execApprovals.options.allowlist`},{value:`full`,labelKey:`devices.execApprovals.options.full`}],wt=[{value:`off`,labelKey:`devices.execApprovals.options.off`},{value:`on-miss`,labelKey:`devices.execApprovals.options.onMiss`},{value:`always`,labelKey:`devices.execApprovals.options.always`}]})))()}function X(e){return Array.isArray(e)?e.map(e=>f(e)).filter(e=>e!==void 0):[]}function Et(e){if(!a(e))return;let t=Object.keys(e),n=e.total,r=e.available;return t.length===2&&t.includes(`total`)&&t.includes(`available`)&&typeof n==`number`&&typeof r==`number`&&Number.isSafeInteger(n)&&Number.isSafeInteger(r)&&n>=1&&n<=1024&&r>=0&&r<=n?{total:n,available:r}:void 0}function Dt(e){if(!a(e))return;let t=e;if(t.status===`missing`&&Object.keys(t).length===1)return{status:`missing`};let n=f(t.version);return t.status===`installed`&&n&&Object.keys(t).length===2?{status:`installed`,version:n}:void 0}function Ot(e){let t=f(e.nodeId);if(!t)return null;let n=f(e.approvalState);return{nodeId:t,displayName:f(e.displayName),platform:f(e.platform),version:f(e.version),coreVersion:f(e.coreVersion),uiVersion:f(e.uiVersion),modelIdentifier:f(e.modelIdentifier),clientId:f(e.clientId),clientMode:f(e.clientMode),remoteIp:f(e.remoteIp),caps:X(e.caps),commands:X(e.commands),approvalState:n&&Vt.has(n)?n:void 0,pendingRequestId:f(e.pendingRequestId),workerSlots:Et(e.workerSlots),workerBundle:Dt(e.workerBundle),connected:e.connected===!0,paired:e.paired===!0,connectedAtMs:s(e.connectedAtMs),lastSeenAtMs:s(e.lastSeenAtMs),approvedAtMs:s(e.approvedAtMs)}}function kt(e){let t=new Set;for(let n of[...e.roles??[],e.role]){let e=f(n);e&&t.add(e)}return[...t]}function At(...e){let t;for(let n of e)n!==void 0&&(t===void 0||n>t)&&(t=n);return t}function jt(e,t,n,r){let i=t?kt(t):[];n?.paired&&!i.includes(`node`)&&i.push(`node`);let a=f(t?.operatorLabel),o=f(t?.displayName)??f(n?.displayName),c=f(t?.clientId)??n?.clientId;return{id:e,name:a??o??c??e,displayName:o,clientId:c,clientMode:f(t?.clientMode)??n?.clientMode,platform:f(r?.platform)??f(t?.platform)??n?.platform,version:f(r?.version)??n?.version,modelIdentifier:f(r?.modelIdentifier)??n?.modelIdentifier,remoteIp:f(t?.remoteIp)??n?.remoteIp,roles:i,scopes:X(t?.scopes),connected:n?.connected===!0||t?.connected===!0,autoApproved:t?.approvedVia===`silent`||t?.approvedVia===`trusted-cidr`||t?.approvedVia===`ssh-verified`,lastSeenAtMs:At(t?.lastSeenAtMs,n?.lastSeenAtMs,n?.connectedAtMs,s(r?.ts)),approvedAtMs:At(t?.approvedAtMs,n?.approvedAtMs),presence:r,device:t,node:n}}function Mt(e){let t=e.displayName?.trim().toLowerCase();if(t)return`name:${t}`;let n=e.clientId?.trim().toLowerCase(),r=e.clientMode?.trim().toLowerCase();return n||r?`client:${n??``}:${r??``}`:`id:${e.id}`}function Nt(e){return e.lastSeenAtMs??e.approvedAtMs??0}function Pt(e,t){if(e.connected!==t.connected)return e.connected?-1:1;let n=Nt(t)-Nt(e);return n===0?e.id.localeCompare(t.id):n}function Ft(e,t){let n=Pt(e.primary,t.primary);return n===0?e.name.localeCompare(t.name):n}function It(e){let t=new Map;for(let n of e.nodes){let e=Ot(n);e&&t.set(e.nodeId,e)}let n=new Map;for(let t of e.presence??[])for(let e of[t.deviceId,t.instanceId]){let r=f(e)?.toLowerCase();r&&n.set(r,t)}let r=[],i=new Set;for(let a of e.paired){let e=f(a.deviceId);!e||i.has(e)||(i.add(e),r.push(jt(e,a,t.get(e),n.get(e.toLowerCase()))))}for(let[e,a]of t)i.has(e)||r.push(jt(e,void 0,a,n.get(e.toLowerCase())));let a=new Map;for(let e of r){let t=Mt(e),n=a.get(t);n?n.push(e):a.set(t,[e])}let o=[];for(let[e,t]of a){let n=t.toSorted(Pt),r=n[0];r&&o.push({key:e,name:r.name,primary:r,duplicates:n.slice(1)})}return o.toSorted(Ft)}function Lt(e){return e.flatMap(e=>e.duplicates.filter(e=>!e.connected&&(e.autoApproved||e.device!==void 0&&e.device.approvedVia===void 0)))}function Rt(e){return e.find(e=>f(e.mode)?.toLowerCase()===`gateway`)}function zt(e,t){let n=new Set;for(let e of t)for(let t of[e.primary,...e.duplicates])n.add(t.id.toLowerCase());return e.filter(e=>{if(f(e.mode)?.toLowerCase()===`gateway`||f(e.reason)?.toLowerCase()===`disconnect`)return!1;let t=[e.deviceId,e.instanceId].map(e=>f(e)?.toLowerCase()).filter(e=>e!==void 0);return t.length===0&&!f(e.host)&&!f(e.mode)?!1:!t.some(e=>n.has(e))})}function Bt(e){let t=e.roles.includes(`node`),n=e.roles.filter(e=>e!==`node`);return{removeNode:t||e.node?.paired===!0,removeDevice:!!e.device&&(n.length>0||e.roles.length===0)}}var Vt;function Ht(){return(Ht=e((()=>{c(),Vt=new Set([`approved`,`pending-approval`,`pending-reapproval`,`unapproved`])})))()}function Z(...e){let t=new Set;for(let n of e)for(let e of r(n))t.add(e);return[...t].toSorted()}function Ut(e,t){let n=new Set(e);return t.every(e=>n.has(e))}function Wt(e){return{roles:Z(e.roles,e.role),scopes:n(e.scopes)}}function Gt(e){let t=Z(e.roles,e.role),r=Array.isArray(e.tokens)?e.tokens:e.tokens?Object.values(e.tokens):void 0;return{roles:r===void 0?t:Z(r.filter(e=>!e.revokedAtMs).flatMap(e=>e.role??[])).filter(e=>t.includes(e)),scopes:n(e.scopes)}}function Kt(e,t){let n=Wt(e),r=t?Gt(t):null;return r?Ut(r.roles,n.roles)?Ut(r.scopes,n.scopes)?{kind:`re-approval`,requested:n,approved:r}:{kind:`scope-upgrade`,requested:n,approved:r}:{kind:`role-upgrade`,requested:n,approved:r}:{kind:`new-pairing`,requested:n,approved:null}}function qt(){return(qt=e((()=>{t()})))()}function Jt(e,t,n){let r=new Map(t.map(e=>[f(e.deviceId),e]).filter(e=>!!e[0]));return e.map(e=>Qt(e,n,Yt(r,e)))}function Yt(e,t){let n=f(t.deviceId);if(!n)return;let r=e.get(n);if(!r)return;let i=f(t.publicKey),a=f(r.publicKey);if(!(i&&a&&i!==a))return r}function Xt(e){return e?j(`devices.inventory.rolesAndScopes`,{roles:b(e.roles),scopes:b(e.scopes)}):j(`devices.inventory.none`)}function Zt(e){switch(e){case`scope-upgrade`:return j(`devices.inventory.scopeUpgrade`);case`role-upgrade`:return j(`devices.inventory.roleUpgrade`);case`re-approval`:return j(`devices.inventory.reapproval`);case`new-pairing`:return j(`devices.inventory.newPairing`)}throw Error(`unsupported pending approval kind`)}function Qt(e,t,n){let r=f(e.displayName)||e.deviceId,i=typeof e.ts==`number`?v(e.ts):j(`common.na`),a=Kt(e,n),o=e.isRepair?` · ${j(`devices.inventory.repair`)}`:``,s=e.remoteIp?` · ${e.remoteIp}`:``;return T`
    <div class="settings-row device-entry">
      ${W(A.monitorSmartphone)}
      <div class="settings-row__text">
        <span class="settings-row__title">${r}</span>
        <span class="settings-row__desc">${e.deviceId}${s}</span>
        <span class="settings-row__desc">
          ${j(`devices.inventory.requestedAt`,{note:Zt(a.kind),time:i})}${o}
        </span>
        <span class="settings-row__desc">
          ${j(`devices.inventory.requestedAccess`,{access:Xt(a.requested)})}
        </span>
        ${a.approved?T`
              <span class="settings-row__desc">
                ${j(`devices.inventory.approvedAccess`,{access:Xt(a.approved)})}
              </span>
            `:w}
      </div>
      <div class="settings-row__control">
        <button
          class="btn btn--sm"
          ?disabled=${!t.canManagePairing}
          @click=${()=>t.onDeviceApprove(e.requestId)}
        >
          ${j(`devices.inventory.approve`)}
        </button>
        <button
          class="btn btn--sm"
          ?disabled=${!t.canManagePairing}
          @click=${()=>t.onDeviceReject(e.requestId)}
        >
          ${j(`devices.inventory.reject`)}
        </button>
      </div>
    </div>
  `}function $t(){return($t=e((()=>{C(),qt(),k(),M(),x(),K()})))()}function en(e){let t=Bt(e);return{id:e.id,name:e.name,...t}}function tn(e,t,n){if(n&&e.length===0)return``;let r=e.filter(e=>e.primary.connected).length,i=[j(`devices.inventory.summaryConnected`,{connected:String(r),total:String(e.length)})];return t>0&&i.push(j(`devices.inventory.summaryPending`,{count:String(t)})),i.join(` · `)}function nn(e){let t=e.devicesList??{pending:[],paired:[]},n=Array.isArray(t.pending)?t.pending:[],r=Array.isArray(t.paired)?t.paired:[],i=It({paired:r,nodes:e.nodes,presence:e.presence}),a=Rt(e.presence),o=zt(e.presence,i),s=Lt(i),c=e.loading||e.devicesLoading,l=T`
    ${s.length>0?T`
          <button
            class="btn btn--sm danger"
            title=${e.canManagePairing?``:j(`devices.readOnly.pairingRequired`)}
            ?disabled=${!e.canManagePairing}
            @click=${()=>e.onInventoryCleanup(s.map(en))}
          >
            ${A.trash} ${j(`devices.inventory.cleanupStale`,{count:String(s.length)})}
          </button>
        `:w}
    <button
      class="btn"
      title=${e.canPairDevice?``:j(`devices.pairing.adminRequired`)}
      ?disabled=${!e.canPairDevice}
      @click=${e.onDevicePairSetupOpen}
    >
      ${A.plus} ${j(`devices.pairing.button`)}
    </button>
  `,u=i.length===0&&!a,d=T`
    ${a?mn({kind:`gateway`,entry:a}):w}
    ${c&&i.length===0?He():u?N(j(`devices.inventory.empty`)):i.map(t=>rn(t,e))}
  `;return T`
    ${e.devicesError?T`<div class="callout danger">${e.devicesError}</div>`:w}
    ${e.lastError?T`<div class="callout danger">${e.lastError}</div>`:w}
    ${n.length>0?R({title:j(`devices.inventory.pendingApproval`),count:n.length},Jt(n,r,e)):w}
    ${R({title:j(`devices.inventory.title`),description:tn(i,n.length,c),actions:l},d)}
    ${o.length>0?R({title:j(`devices.inventory.connectedWithoutPairing`)},o.map(e=>mn({kind:`unpaired`,entry:e}))):w}
  `}function rn(e,t){return e.duplicates.length===0?Q(e.primary,t):T`
    ${Q(e.primary,t)}
    <details class="device-group__dups">
      <summary>
        ${j(e.duplicates.length===1?`devices.inventory.olderPairing`:`devices.inventory.olderPairings`,{count:String(e.duplicates.length),name:e.name})}
      </summary>
      ${e.duplicates.map(e=>Q(e,t))}
    </details>
  `}function an(e){let t=f(e)?.toLowerCase();return t===`win32`||t===`windows`||t?.startsWith(`windows `)===!0}function on(e){let t=e.node;return t?.paired?t.approvalState===void 0||t.approvalState===`approved`:!1}function sn(e){let t=f(e.node?.coreVersion);if(t)return t;if(f(e.node?.uiVersion))return;let n=f(e.node?.platform)?.toLowerCase();return n===`darwin`||n===`linux`||n===`win32`||n===`windows`?f(e.node?.version):void 0}function cn(e,t){let n=[],r=on(e),i=sn(e),a=f(t);if(r&&i&&a&&i!==a){let e=j(`devices.inventory.versionDriftTitle`,{nodeVersion:i,gatewayVersion:a});n.push(T`<span title=${e}>
        ${I({kind:`warn`,label:j(`devices.inventory.versionDrift`)})}
      </span>`)}e.node?.workerBundle?.status===`missing`&&n.push(T`<span title=${j(`devices.inventory.workerMissingTitle`)}>
        ${I({kind:`warn`,label:j(`devices.inventory.workerMissing`)})}
      </span>`),r&&e.node?.connected===!1&&an(e.platform)&&n.push(T`<span title=${j(`devices.inventory.manualWakeTitle`)}>
        ${I({kind:`warn`,label:j(`devices.inventory.manualWake`)})}
      </span>`);let o=e.node?.approvalState;return(o===`pending-approval`||o===`pending-reapproval`)&&n.push(I({kind:`warn`,label:j(`devices.inventory.approvalNeeded`)})),n}function ln(e){return j(`devices.inventory.inputAgo`,{time:ve(e*1e3,{suffix:!1})})}function un(e){let t=[];e.platform&&t.push(z(e.platform)),e.modelIdentifier&&t.push(e.modelIdentifier),e.version&&t.push(e.version),e.node?.workerBundle?.status===`installed`&&t.push(j(`devices.inventory.workerVersion`,{version:e.node.workerBundle.version})),e.connected&&e.presence?.lastInputSeconds!=null?t.push(ln(e.presence.lastInputSeconds)):!e.connected&&e.lastSeenAtMs?t.push(j(`devices.inventory.seen`,{time:v(e.lastSeenAtMs)})):!e.connected&&e.approvedAtMs&&t.push(j(`devices.inventory.approved`,{time:v(e.approvedAtMs)}));for(let n of e.roles)t.push(n);return e.autoApproved&&t.push(j(`devices.inventory.autoPaired`)),t.join(` · `)}function dn(e,t){if(t.length===0)return w;let n=t.slice(0,gn),r=t.length-n.length,i=r>0?` +${r}`:``;return T`<div class="muted">${e}: ${b(n)}${i}</div>`}function fn(e,t){let n=e.device?.tokens??[],r=e.node?.caps??[],i=e.node?.commands??[],a=e.scopes;return T`
    <details class="device-entry__details">
      <summary>${j(`devices.inventory.details`)}</summary>
      <div class="muted">${j(`devices.inventory.deviceId`,{id:e.id})}</div>
      ${e.remoteIp?T`<div class="muted">${j(`devices.inventory.remoteIp`,{ip:e.remoteIp})}</div>`:w}
      ${a.length>0?T`<div class="muted">
            ${j(`devices.inventory.scopes`,{scopes:b(a)})}
          </div>`:w}
      ${n.length>0?T`
            <div class="muted">${j(`devices.inventory.tokens`)}</div>
            ${n.map(n=>hn({id:e.id,name:e.name},n,t))}
          `:w}
      ${dn(j(`devices.inventory.capabilities`),r)}
      ${dn(j(`devices.inventory.commands`),i)}
    </details>
  `}function Q(e,t){let n=Ke({workerSlots:e.node?.workerSlots,capabilities:e.node?.caps,commands:e.node?.commands,unavailable:e.node?.connected!==!0||!on(e)}),r=e.node?.approvalState===`pending-approval`||e.node?.approvalState===`pending-reapproval`?e.node.pendingRequestId:void 0,i=e.node?.connected??e.connected?w:I({kind:`muted`,label:j(`devices.inventory.offline`)});return T`
    <div class="settings-row device-entry" title=${n?.title??w}>
      ${W(et(e))}
      <div class="settings-row__text">
        <span class="settings-row__title">${e.name}</span>
        <span class="settings-row__desc">${un(e)}</span>
        ${fn(e,t)}
      </div>
      <div class="settings-row__control">
        ${n?.meter??w} ${i}
        ${cn(e,t.gatewayVersion)}
        ${r?T`
              <button
                class="btn btn--sm"
                ?disabled=${!t.canManagePairing}
                @click=${()=>t.onNodeApprove(r)}
              >
                ${j(`devices.inventory.approve`)}
              </button>
              <button
                class="btn btn--sm"
                ?disabled=${!t.canManagePairing}
                @click=${()=>t.onNodeReject(r)}
              >
                ${j(`devices.inventory.reject`)}
              </button>
            `:w}
        <button
          class="btn btn--sm danger"
          aria-label=${j(`devices.inventory.removeName`,{name:e.name})}
          title=${j(`devices.inventory.remove`)}
          ?disabled=${!t.canManagePairing}
          @click=${()=>t.onInventoryRemove(en(e))}
        >
          ${A.x}
        </button>
      </div>
    </div>
  `}function pn(e){let t=[];return e.platform&&t.push(z(e.platform)),e.modelIdentifier&&t.push(e.modelIdentifier),e.version&&t.push(e.version),e.lastInputSeconds!=null&&t.push(ln(e.lastInputSeconds)),t}function mn(e){let{entry:t}=e,n=e.kind===`gateway`,r=pn(t);!n&&Array.isArray(t.roles)&&r.push(...t.roles.filter(Boolean));let i=n?A.server:et({clientMode:t.mode??void 0,platform:t.platform??void 0}),a=n?t.host??j(`devices.execApprovals.gateway`):t.host??t.mode??j(`devices.inventory.unknownClient`);return T`
    <div class="settings-row device-entry">
      ${W(i)}
      <div class="settings-row__text">
        <span class="settings-row__title">${a}</span>
        ${r.length>0?T`<span class="settings-row__desc">${r.join(` · `)}</span>`:w}
      </div>
      <div class="settings-row__control">
        ${I(n?{kind:`accent`,label:j(`devices.inventory.gateway`)}:{kind:`muted`,label:j(`devices.inventory.unpaired`)})}
      </div>
    </div>
  `}function hn(e,t,n){let r=t.revokedAtMs?j(`devices.inventory.revoked`):j(`devices.inventory.active`),i=j(`devices.inventory.scopes`,{scopes:b(t.scopes)}),a=v(t.rotatedAtMs??t.createdAtMs??t.lastUsedAtMs??null);return T`
    <div class="device-entry__token">
      <span class="muted">${t.role} · ${r} · ${i} · ${a}</span>
      <span class="device-entry__token-actions">
        <button
          class="btn btn--sm"
          ?disabled=${!n.canManagePairing}
          @click=${()=>n.onDeviceRotate(e,t.role,t.scopes)}
        >
          ${j(`devices.inventory.rotate`)}
        </button>
        ${t.revokedAtMs?w:T`
              <button
                class="btn btn--sm danger"
                ?disabled=${!n.canManagePairing}
                @click=${()=>n.onDeviceRevoke(e.id,t.role)}
              >
                ${j(`devices.inventory.revoke`)}
              </button>
            `}
      </span>
    </div>
  `}var gn;function _n(){return(_n=e((()=>{C(),k(),P(),Ye(),M(),x(),Ht(),Je(),$t(),K(),gn=16})))()}function vn(e){let t=yn(e),n=ht(e);return Be(T`
      ${!e.canManagePairing||!e.canAdmin?T`<div class="callout info" role="note">
            ${j(!e.canManagePairing&&!e.canAdmin?`devices.readOnly.pairingAndAdminRequired`:e.canManagePairing?`devices.readOnly.adminRequired`:`devices.readOnly.pairingRequired`)}
          </div>`:w}
      ${nn(e)} ${gt(n)}
      ${bn(t)}
    `,{wide:!0})}function yn(e){let t=e.configForm,n=Cn(e.nodes),{defaultBinding:r,agents:i}=wn(t);return{ready:!!t,disabled:!e.canAdmin||e.configSaving||e.configFormMode===`raw`,configDirty:e.configDirty,configLoading:e.configLoading,configSaving:e.configSaving,defaultBinding:r,agents:i,nodes:n,onBindDefault:e.onBindDefault,onBindAgent:e.onBindAgent,onSave:e.onSaveBindings,onLoadConfig:e.onLoadConfig,formMode:e.configFormMode,canAdmin:e.canAdmin}}function bn(e){let t=e.nodes.length>0,n=T`
    <button class="btn" ?disabled=${e.disabled||!e.configDirty} @click=${e.onSave}>
      ${e.configSaving?j(`common.saving`):j(`common.save`)}
    </button>
  `,r=T`
    ${e.canAdmin?w:F({title:j(`devices.readOnly.adminRequired`)})}
    ${e.formMode===`raw`?F({title:j(`devices.binding.formModeHint`)}):w}
    ${e.ready?T`
          ${F({title:j(`devices.binding.defaultBinding`),description:t?j(`devices.binding.defaultBindingHint`):T`${j(`devices.binding.defaultBindingHint`)} ${j(`devices.binding.noNodes`)}`,control:Sn(null,e)})}
          ${e.agents.length===0?F({title:j(`devices.binding.noAgents`)}):e.agents.map(t=>xn(t,e))}
        `:F({title:j(`devices.binding.loadConfigHint`),control:T`
            <button class="btn" ?disabled=${e.configLoading} @click=${e.onLoadConfig}>
              ${e.configLoading?j(`common.loading`):j(`common.loadConfig`)}
            </button>
          `})}
  `;return R({title:j(`devices.binding.execNodeBinding`),description:j(`devices.binding.execNodeBindingSubtitle`),actions:n},r)}function xn(e,t){let n=e.binding??`__default__`,r=e.name?.trim()?`${e.name} (${e.id})`:e.id;return F({title:r,description:T`
      ${e.isDefault?j(`devices.binding.defaultAgent`):j(`devices.binding.agent`)} ·
      ${n===`__default__`?j(`devices.binding.usesDefault`,{node:t.defaultBinding??j(`devices.binding.any`)}):j(`devices.binding.override`,{node:e.binding??``})}
    `,control:Sn(e,t)})}function Sn(e,t){let n=e===null,r=n?``:`__default__`,i=n?t.defaultBinding??``:e.binding??`__default__`;return T`
    <select
      class="settings-select"
      aria-label=${j(n?`devices.binding.node`:`devices.binding.binding`)}
      ?disabled=${t.disabled||t.nodes.length===0}
      @change=${n=>{let r=n.target.value.trim();e===null?t.onBindDefault(r||null):t.onBindAgent(e.id,r===`__default__`?null:r)}}
    >
      <option value=${r} ?selected=${i===r}>
        ${j(n?`devices.binding.anyNode`:`devices.binding.useDefault`)}
      </option>
      ${t.nodes.map(e=>T`<option value=${e.id} ?selected=${i===e.id}>${e.label}</option>`)}
    </select>
  `}function Cn(e){return U(e,[`system.run`])}function wn(e){let t={id:`main`,name:void 0,isDefault:!0,binding:null};if(!e||typeof e!=`object`)return{defaultBinding:null,agents:[t]};let n=(e.tools??{}).exec??{},r=typeof n.node==`string`&&n.node.trim()?n.node.trim():null,i=H(e).map(e=>{let t=(e.record.tools??{}).exec??{},n=typeof t.node==`string`&&t.node.trim()?t.node.trim():null;return{id:e.id,name:e.name,isDefault:e.isDefault,binding:n}});return i.length===0?{defaultBinding:r,agents:[t]}:{defaultBinding:r,agents:i}}function Tn(){return(Tn=e((()=>{C(),P(),M(),Tt(),_n(),K()})))()}function En(e){let t=new Map;for(let n of e){let e=(n.deviceId??n.instanceId)?.trim().toLowerCase();if(!e||n.mode?.trim().toLowerCase()===`gateway`)continue;let r=n.roles?.includes(`node`)?`${e}:node`:e;t.set(r,n.reason?.trim().toLowerCase()===`disconnect`?`offline`:`connected`)}return JSON.stringify([...t].toSorted(([e],[t])=>e.localeCompare(t)))}var Dn,On,$;function kn(){return(kn=e((()=>{je(),Fe(),C(),be(),o(),Oe(),De(),Ee(),Ge(),V(),P(),Ze(),M(),ue(),p(),g(),Qe(),fe(),Re(),ye(),Tn(),Dn=`https://docs.openclaw.ai/nodes`,On=3e4,$=class extends ge{constructor(...e){super(...e),this.presence=[],this.pageState=ae(),this.canPairDevice=!1,this.canManagePairing=!1,this.canAdmin=!1,this.execApprovalsTarget=`gateway`,this.execApprovalsTargetNodeId=null,this.pendingConfirmation=null,this.routeDataInitialized=!1,this.gateway=new $e(this,{getGateway:()=>this.context?.gateway,onIdentityChange:e=>this.resetServerState(e.snapshot),invalidateRequests:e=>{this.pageState.requestGeneration=this.gateway.epoch,!e.identityChanged&&e.snapshot.phase!==`connected`&&this.resetServerState(e.snapshot),this.presenceTask.run([null,null])},onSnapshot:e=>this.handleGatewaySnapshot(e),ensureInitialData:()=>this.ensureInitialData()}),this.presenceTask=new Pe(this,{autoRun:!1,args:()=>[this.gateway.connected?this.gateway.gateway:null,this.gateway.connected?this.gateway.client:null],task:([e,t],{signal:n})=>e&&t?t.request(`system-presence`,{},{signal:n}):Ne,onComplete:e=>{Array.isArray(e)&&(this.presence=e)},onError:e=>{de(e)&&(this.presence=[])}}),this.polling=new ze(this,On,()=>{this.runPageTask(e=>S(e,{quiet:!0})),this.canManagePairing&&this.runPageTask(e=>h(e,{quiet:!0}))},!1),this.subscriptions=new _e(this).watch(()=>this.context?.runtimeConfig,(e,t)=>e.subscribe(t)).effect(()=>this.context?.gateway,e=>e.subscribeEvents(t=>{if(this.gateway.gateway!==e||this.context.gateway!==e)return;let n=t.event===`presence`?O(t.payload):null;if(n){let e=En(n)!==En(this.presence);this.presenceTask.run([null,null]),this.presence=n,e&&(this.canManagePairing&&this.runPageTask(e=>h(e,{quiet:!0})),this.runPageTask(e=>S(e,{quiet:!0})))}(t.event===`device.pair.changed`||t.event===`device.pair.requested`||t.event===`device.pair.resolved`)&&this.canManagePairing&&this.runPageTask(e=>h(e,{quiet:!0})),(t.event===`node.pair.requested`||t.event===`node.pair.resolved`||t.event===`node.runnerInventory.changed`)&&this.runPageTask(e=>S(e,{quiet:!0}))}))}willUpdate(e){e.has(`routeData`)&&this.applyRouteData()}updated(e){e.has(`routeData`)&&this.ensureInitialData()}disconnectedCallback(){this.cancelPendingConfirmation(),this.subscriptions.clear(),this.presenceTask.run([null,null]),this.presence=[],this.canPairDevice=!1,this.canManagePairing=!1,this.canAdmin=!1,super.disconnectedCallback()}get requestGeneration(){return this.pageState.requestGeneration}handleGatewaySnapshot(e){let t=e.snapshot;if(this.pageState.client=t.client,this.pageState.connected=t.phase===`connected`,this.pageState.requestGeneration=this.gateway.epoch,this.syncGatewayState(t),this.routeDataInitialized&&t.phase===`connected`&&t.client&&(e.identityChanged||e.connectionChanged)){let e=O(t.hello?.snapshot);this.presence=e??[],this.loadPresence()}this.syncPolling()}syncGatewayState(e){let t=e.phase===`connected`,n=e.hello?.auth??null;this.canAdmin=t&&we(n),this.canManagePairing=t&&(!n||Ce(n)),this.canPairDevice=this.canAdmin}applyRouteData(){let e=this.routeData;if(!e)return;this.routeDataInitialized=!0;let t=this.context.gateway.snapshot;if(!this.gateway.isRouteDataCurrent(e)){this.resetServerState(t),this.presence=O(t.hello?.snapshot)??[],this.loadPresence(),this.ensureInitialData();return}this.pageState={...e.devices,client:t.client,connected:t.phase===`connected`,requestGeneration:this.gateway.epoch};let n=O(t.hello?.snapshot);n&&(this.presence=n),this.loadPresence()}resetServerState(e){this.cancelPendingConfirmation(),this.pageState.requestGeneration+=1;let t=ae({client:e.client,connected:e.phase===`connected`});t.requestGeneration=this.gateway.epoch,this.pageState=t,this.presenceTask.run([null,null]),this.presence=[]}async runPageTask(e){let t=this.pageState;try{let n=e(t);return this.pageState===t&&this.requestUpdate(),await n}finally{this.pageState===t&&this.requestUpdate()}}ensureInitialData(){let e=this.pageState;if(!e.connected||!e.client||!this.routeDataInitialized)return;!e.nodes.length&&!e.nodesLoading&&this.runPageTask(e=>S(e)),this.canManagePairing&&!e.devicesList&&!e.devicesLoading&&this.runPageTask(e=>h(e));let t=this.context.runtimeConfig.state;!t.configSnapshot&&!t.configLoading&&this.context.runtimeConfig.refresh(),this.canAdmin&&!e.execApprovalsSnapshot&&!e.execApprovalsLoading&&this.runPageTask(e=>_(e,this.resolveExecApprovalsTarget()))}syncPolling(){if(this.gateway.connected&&this.gateway.client){this.polling.start();return}this.polling.stop()}loadPresence(){let e=this.gateway.gateway,t=this.gateway.client;return!e||!this.gateway.connected||!t?Promise.resolve():this.presenceTask.run([e,t])}cancelPendingConfirmation(){this.pendingConfirmation?.abort(),this.pendingConfirmation=null}async confirmDestructiveAction(e,t){if(this.pendingConfirmation)return;let n=new AbortController;this.pendingConfirmation=n;let r=this.requestGeneration,i=this.gateway.client,a=await We({...e,danger:!0,signal:n.signal});this.pendingConfirmation===n&&(this.pendingConfirmation=null),!(!a||n.signal.aborted||r!==this.requestGeneration||i!==this.gateway.client||!this.gateway.connected||!this.canManagePairing)&&await this.runPageTask(t)}confirmInventoryRemoval(e){if(!this.canManagePairing)return Promise.resolve();if(e.kind===`entry`){let t=e.entry;return this.confirmDestructiveAction({title:j(`devices.inventory.removePromptTitle`,{name:t.name}),message:j(`devices.inventory.removePromptBody`),details:j(`devices.inventory.deviceId`,{id:t.id}),confirmLabel:j(`devices.inventory.remove`)},e=>ce(e,t))}let t=e.entries;return this.confirmDestructiveAction({title:j(t.length===1?`devices.inventory.removeStalePromptTitleOne`:`devices.inventory.removeStalePromptTitle`,{count:String(t.length)}),message:j(`devices.inventory.removeStalePromptBody`),confirmLabel:j(`devices.inventory.remove`)},e=>te(e,t))}confirmPairingReject(e,t){return this.canManagePairing?this.confirmDestructiveAction({title:j(e===`device`?`devices.inventory.rejectDevicePromptTitle`:`devices.inventory.rejectNodePromptTitle`),message:j(`devices.inventory.rejectPromptBody`),confirmLabel:j(`devices.inventory.reject`)},n=>e===`device`?se(n,t):ne(n,t)):Promise.resolve()}confirmTokenRevoke(e,t){return this.canManagePairing?this.confirmDestructiveAction({title:j(`devices.inventory.revokePromptTitle`,{role:t}),message:j(`devices.inventory.revokePromptBody`),details:j(`devices.inventory.deviceId`,{id:e}),confirmLabel:j(`devices.inventory.revoke`)},n=>ie(n,{deviceId:e,gatewayUrl:this.context.gateway.connection.gatewayUrl,role:t})):Promise.resolve()}async reportRotationOutcome(e,t,n){if(!this.canManagePairing)return;let r=await this.runPageTask(r=>me(r,{deviceId:e.id,gatewayUrl:this.context.gateway.connection.gatewayUrl,role:t,scopes:n}));r&&await(r.delivery===`in-band`?B({title:j(`devices.inventory.rotatePromptTitle`,{role:t}),message:j(`devices.inventory.rotatePromptBody`),secret:r.token,acknowledgeLabel:j(`devices.inventory.rotateAcknowledge`),dismissHint:j(`devices.inventory.rotateDismissHint`)}):B({title:j(`devices.inventory.rotateWithheldTitle`,{device:e.name}),status:`success`,message:j(`devices.inventory.rotateWithheldNext`),callout:j(`devices.inventory.rotateWithheldException`),acknowledgeLabel:j(`common.close`),note:j(`devices.inventory.rotateWithheldNote`)}))}resolveExecApprovalsTarget(){return this.execApprovalsTarget===`node`&&this.execApprovalsTargetNodeId?{kind:`node`,nodeId:this.execApprovalsTargetNodeId}:{kind:`gateway`}}render(){let e=this.pageState,t=this.context.runtimeConfig.state,n=this.context.gateway.snapshot,r=n.phase===`connected`&&n.hello?.server?.version?.trim()||null;return T`
      <section class="content-header">
        <div>
          <div class="page-title">${Se(`devices`)}</div>
          <div class="page-subtitle">
            ${Te(`devices`)} ${Ue(Dn)}
          </div>
        </div>
      </section>
      ${Xe(vn({loading:e.nodesLoading,nodes:e.nodes,presence:this.presence,gatewayVersion:r,lastError:e.lastError,devicesLoading:e.devicesLoading,devicesError:e.devicesError,devicesList:e.devicesList,canPairDevice:this.canPairDevice,canManagePairing:this.canManagePairing,canAdmin:this.canAdmin,configForm:he(t),configLoading:t.configLoading,configSaving:t.configSaving,configDirty:t.configFormDirty,configFormMode:t.configFormMode,execApprovalsLoading:e.execApprovalsLoading,execApprovalsSaving:e.execApprovalsSaving,execApprovalsDirty:e.execApprovalsDirty,execApprovalsSnapshot:e.execApprovalsSnapshot,execApprovalsForm:e.execApprovalsForm,execApprovalsSelectedAgent:e.execApprovalsSelectedAgent,execApprovalsTarget:this.execApprovalsTarget,execApprovalsTargetNodeId:this.execApprovalsTargetNodeId,onDevicePairSetupOpen:()=>{this.canAdmin&&this.context.overlays.openDevicePairSetup()},onDeviceApprove:e=>{this.canManagePairing&&this.runPageTask(t=>ee(t,e))},onDeviceReject:e=>void this.confirmPairingReject(`device`,e),onNodeApprove:e=>{this.canManagePairing&&this.runPageTask(t=>pe(t,e))},onNodeReject:e=>void this.confirmPairingReject(`node`,e),onInventoryRemove:e=>void this.confirmInventoryRemoval({kind:`entry`,entry:e}),onInventoryCleanup:e=>{e.length>0&&this.confirmInventoryRemoval({kind:`stale`,entries:e})},onDeviceRotate:(e,t,n)=>void this.reportRotationOutcome(e,t,n),onDeviceRevoke:(e,t)=>void this.confirmTokenRevoke(e,t),onLoadConfig:()=>void this.context.runtimeConfig.refresh({discardPendingChanges:!0}),onLoadExecApprovals:()=>this.canAdmin?void this.runPageTask(e=>_(e,this.resolveExecApprovalsTarget())):void 0,onBindDefault:e=>{this.canAdmin&&(e?this.context.runtimeConfig.patchForm([`tools`,`exec`,`node`],e):this.context.runtimeConfig.removeFormValue([`tools`,`exec`,`node`]))},onBindAgent:(e,t)=>{if(!this.canAdmin)return;let n=this.context.runtimeConfig.agentEntry(e,{ensure:!!t});if(!n)return;let r=[...n.path,`tools`,`exec`,`node`];t?this.context.runtimeConfig.patchForm(r,t):this.context.runtimeConfig.removeFormValue(r)},onSaveBindings:()=>{this.canAdmin&&this.context.runtimeConfig.save()},onExecApprovalsTargetChange:(t,n)=>{this.execApprovalsTarget=t,this.execApprovalsTargetNodeId=n,e.execApprovalsSnapshot=null,e.execApprovalsForm=null,e.execApprovalsDirty=!1,e.execApprovalsSelectedAgent=null,this.requestUpdate()},onExecApprovalsSelectAgent:t=>{e.execApprovalsSelectedAgent=t,this.requestUpdate()},onExecApprovalsPatch:(e,t)=>this.canAdmin?void this.runPageTask(n=>le(n,e,t)):void 0,onExecApprovalsRemove:e=>this.canAdmin?void this.runPageTask(t=>oe(t,e)):void 0,onSaveExecApprovals:()=>this.canAdmin?void this.runPageTask(e=>re(e,this.resolveExecApprovalsTarget())):void 0}))}
    `}},u([Me({context:ke,subscribe:!0})],$.prototype,`context`,void 0),u([xe({attribute:!1})],$.prototype,`routeData`,void 0),u([E()],$.prototype,`presence`,void 0),u([E()],$.prototype,`pageState`,void 0),u([E()],$.prototype,`canPairDevice`,void 0),u([E()],$.prototype,`canManagePairing`,void 0),u([E()],$.prototype,`canAdmin`,void 0),u([E()],$.prototype,`execApprovalsTarget`,void 0),u([E()],$.prototype,`execApprovalsTargetNodeId`,void 0),customElements.get(`openclaw-devices-page`)||customElements.define(`openclaw-devices-page`,$)})))()}kn();
//# sourceMappingURL=devices-page-C5nbzk46.js.map