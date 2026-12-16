import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{An as t,or as n,wn as r}from"./control-ui-foundation-M1OpanaA.js";import{$n as i,$r as a,Jn as o,Qn as s,Zn as c,_ as l,b as u,ds as d,er as f,fl as p,fs as m,ni as h,nr as g,os as _,ul as ee,us as v,vr as te,w as y,yr as ne}from"./control-ui-core-D2lsfrpx.js";import{G as b,K as x,Q as re,Y as S,it as C}from"./lit-runtime-CHxyeUhy.js";import{B as ie,En as ae,H as oe,J as se,Jt as w,Kt as ce,Tn as le,Z as ue,Zt as de,_ as fe,at as pe,fn as me,g as he}from"./control-ui-core-Dt2sK6xA.js";import{$t as ge,Ht as _e,Kt as T,Qt as E,cn as D,on as ve,rn as O}from"./control-ui-core-BgobXtG8.js";import{Hr as ye,Vr as be}from"./control-ui-boot-shared-B3N5J7_O.js";import{Jo as xe,Xr as Se,qo as Ce}from"./control-ui-boot-shared-CFTqIeXB.js";import{At as k,Et as A,Ft as we,Nt as j,Ot as Te,Vt as M,_n as Ee,gn as De,zt as N}from"./control-ui-boot-chat-B8JMDgTB.js";import{i as P,n as Oe,r as F,t as ke}from"./channel-picker-BG15WDJ0.js";import{n as Ae,t as je}from"./select-picker-CqA3Ew83.js";import{n as I,r as Me,t as Ne}from"./wizard-step-controls-Ch4AJair.js";import{n as Pe,t as Fe}from"./settings-workspace-BrhS_ik_.js";import{n as Ie,t as Le}from"./gateway-page-controller-5V_f4InG.js";import{c as Re,l as ze,n as Be,o as Ve,t as He,u as Ue}from"./config-form-BuWq4lhA.js";async function We(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(new DOMException(`Nostr profile request timed out after 30 seconds`,`TimeoutError`)),Ye);try{let r=await fetch(e,{...t,signal:n.signal}),i=null;try{i=await r.json()}catch(e){if(n.signal.aborted)throw n.signal.reason??e}return{data:i,response:r}}finally{clearTimeout(r)}}function Ge(e){if(!Array.isArray(e))return{};let t={};for(let n of e){if(typeof n!=`string`)continue;let[e,...r]=n.split(`:`);if(!e||r.length===0)continue;let i=e.trim(),a=r.join(`:`).trim();i&&a&&(t[i]=d(a))}return t}function Ke(e,t=``){return`/api/channels/nostr/${encodeURIComponent(e)}/profile${t}`}async function qe(e){return await We(Ke(e.accountId),{method:`PUT`,headers:{"Content-Type":`application/json`,...e.headers},body:JSON.stringify(e.values)})}async function Je(e){return await We(Ke(e.accountId,`/import`),{method:`POST`,headers:{"Content-Type":`application/json`,...e.headers},body:JSON.stringify({autoMerge:!0})})}var Ye;function Xe(){return(Xe=e((()=>{m(),Ye=3e4})))()}function Ze(e){let{values:t,original:n}=e;return t.name!==n.name||t.displayName!==n.displayName||t.about!==n.about||t.picture!==n.picture||t.banner!==n.banner||t.website!==n.website||t.nip05!==n.nip05||t.lud16!==n.lud16}function Qe(e){let{state:t,callbacks:n,accountId:r}=e,i=Ze(t),a=(e,r,i={})=>{let{type:a=`text`,placeholder:o,maxLength:s,help:c}=i,l=t.values[e]??``,u=t.fieldErrors[e],d=`nostr-profile-${e}`,f=a===`textarea`?S`
            <textarea
              id="${d}"
              class="settings-input"
              .value=${l}
              placeholder=${o??``}
              maxlength=${s??2e3}
              rows="3"
              @input=${t=>{let r=t.target;n.onFieldChange(e,r.value)}}
              ?disabled=${t.saving}
            ></textarea>
          `:S`
            <input
              id="${d}"
              class="settings-input"
              type=${a}
              .value=${l}
              placeholder=${o??``}
              maxlength=${s??256}
              @input=${t=>{let r=t.target;n.onFieldChange(e,r.value)}}
              ?disabled=${t.saving}
            />
          `;return S`
      <div class="settings-row settings-row--stacked">
        <div class="settings-row__text">
          <label class="settings-row__title" for="${d}">${r}</label>
          ${c?S`<span class="settings-row__desc">${c}</span>`:x}
          ${u?S`<span class="settings-row__desc" style="color: var(--danger);">${u}</span>`:x}
        </div>
        <div class="settings-row__control">${f}</div>
      </div>
    `};return S`
    <div class="settings-row">
      <div class="settings-row__text">
        <span class="settings-row__title">${D(`channels.nostr.editProfile`)}</span>
        <span class="settings-row__desc">${D(`channels.nostr.account`)}: ${r}</span>
      </div>
    </div>

    ${t.error?S`
          <div class="settings-row">
            <div class="settings-row__text">
              <span class="settings-row__title"
                >${M({kind:`danger`,label:D(`channels.lastError`)})}</span
              >
              <span class="settings-row__desc">${t.error}</span>
            </div>
          </div>
        `:x}
    ${t.success?S`
          <div class="settings-row">
            <div class="settings-row__text">
              <span class="settings-row__desc">${t.success}</span>
            </div>
          </div>
        `:x}
    ${(()=>{let e=t.values.picture;return e?S`
      <div class="settings-row">
        <div class="settings-row__text">
          <span class="settings-row__title">${D(`channels.nostr.profilePicturePreview`)}</span>
        </div>
        <div class="settings-row__control">
          <img
            src=${e}
            alt=${D(`channels.nostr.profilePicturePreview`)}
            style="max-width: 80px; max-height: 80px; border-radius: 50%; object-fit: cover;"
            @error=${e=>{let t=e.target;t.style.display=`none`}}
            @load=${e=>{let t=e.target;t.style.display=`block`}}
          />
        </div>
      </div>
    `:x})()}
    ${a(`name`,D(`channels.nostr.username`),{placeholder:D(`channels.nostr.placeholders.username`),maxLength:256,help:D(`channels.nostr.usernameHelp`)})}
    ${a(`displayName`,D(`channels.nostr.displayName`),{placeholder:D(`channels.nostr.placeholders.displayName`),maxLength:256,help:D(`channels.nostr.displayNameHelp`)})}
    ${a(`about`,D(`channels.nostr.bio`),{type:`textarea`,placeholder:D(`channels.nostr.bioPlaceholder`),maxLength:2e3,help:D(`channels.nostr.bioHelp`)})}
    ${a(`picture`,D(`channels.nostr.avatarUrl`),{type:`url`,placeholder:D(`channels.nostr.placeholders.avatarUrl`),help:D(`channels.nostr.avatarHelp`)})}
    ${t.showAdvanced?S`
          <div class="settings-row">
            <div class="settings-row__text">
              <span class="settings-row__title">${D(`channels.nostr.advanced`)}</span>
            </div>
          </div>

          ${a(`banner`,D(`channels.nostr.bannerUrl`),{type:`url`,placeholder:D(`channels.nostr.placeholders.bannerUrl`),help:D(`channels.nostr.bannerHelp`)})}
          ${a(`website`,D(`channels.nostr.website`),{type:`url`,placeholder:D(`channels.nostr.placeholders.website`),help:D(`channels.nostr.websiteHelp`)})}
          ${a(`nip05`,D(`channels.nostr.nip05Identifier`),{placeholder:D(`channels.nostr.placeholders.nip05`),help:D(`channels.nostr.nip05Help`)})}
          ${a(`lud16`,D(`channels.nostr.lightningAddress`),{placeholder:D(`channels.nostr.placeholders.lightningAddress`),help:D(`channels.nostr.lightningHelp`)})}
        `:x}

    <div class="settings-row">
      <div class="settings-row__text">
        ${i?S`<span class="settings-row__desc">${D(`common.unsavedChanges`)}</span>`:x}
      </div>
      <div class="settings-row__control">
        <button
          class="btn primary"
          @click=${n.onSave}
          ?disabled=${t.saving||!i}
        >
          ${t.saving?D(`common.saving`):D(`common.saveAndPublish`)}
        </button>

        <button
          class="btn"
          @click=${n.onImport}
          ?disabled=${t.importing||t.saving}
        >
          ${t.importing?D(`common.importing`):D(`common.importFromRelays`)}
        </button>

        <button class="btn" @click=${n.onToggleAdvanced}>
          ${t.showAdvanced?D(`common.hideAdvanced`):D(`common.showAdvanced`)}
        </button>

        <button class="btn" @click=${n.onCancel} ?disabled=${t.saving}>
          ${D(`common.cancel`)}
        </button>
      </div>
    </div>
  `}function $e(e){let t={name:e?.name??``,displayName:e?.displayName??``,about:e?.about??``,picture:e?.picture??``,banner:e?.banner??``,website:e?.website??``,nip05:e?.nip05??``,lud16:e?.lud16??``};return{values:t,original:{...t},saving:!1,importing:!1,error:null,success:null,fieldErrors:{},showAdvanced:!!(e?.banner||e?.website||e?.nip05||e?.lud16)}}function L(){return(L=e((()=>{b(),A(),O()})))()}function R(e){return`https://docs.openclaw.ai/channels/${encodeURIComponent(e)}`}function et(e,t){let n=e;for(let e of t){if(!n)return null;let t=_(n);if(t===`object`){let t=n.properties??{};if(typeof e==`string`&&t[e]){n=t[e];continue}let r=n.additionalProperties;if(typeof e==`string`&&r&&typeof r==`object`){n=r;continue}return null}if(t===`array`){if(typeof e!=`number`)return null;n=(Array.isArray(n.items)?n.items[0]:n.items)??null;continue}return null}return n}function tt(e,t){return f(e,t)??{}}function nt(e){let t=it.flatMap(t=>t in e?[[t,e[t]]]:[]);return t.length===0?null:S`
    <div>
      ${t.map(([e,t])=>S`
          <div class="settings-row__desc">${e}: ${c(t)}</div>
        `)}
    </div>
  `}function rt(e){let t=Be(e.schema),n=t.schema;if(!n)return S`<div class="settings-row__desc">${D(`channels.config.schemaUnavailable`)}</div>`;let r=et(n,[`channels`,e.channelId]);if(!r)return S`
      <div class="settings-row__desc">${D(`channels.config.channelSchemaUnavailable`)}</div>
    `;let i=tt(e.configValue??{},e.channelId),a=[`channels`,e.channelId],o=new Set(t.unsupportedPaths);return S`
    <div class="config-form">
      ${Ve({schema:r,path:a,hints:e.uiHints,revealAdvanced:e.showAdvanced,onShowAdvanced:()=>e.onShowAdvanced(!0),onHideAdvanced:()=>e.onShowAdvanced(!1),renderTier:t=>Re({schema:t,value:i,path:a,hints:e.uiHints,unsupported:o,disabled:e.disabled,showLabel:!1,onPatch:e.onPatch})})}
    </div>
    ${nt(i)}
  `}function z(e){let{channelId:t,props:n}=e,r=n.configSaving||n.configSchemaLoading;return n.configSchemaLoading?j({label:D(`channels.config.loadingSchema`),rows:2}):S`
    <div class="settings-row settings-row--stacked">
      ${rt({channelId:t,configValue:n.configForm,schema:n.configSchema,uiHints:n.configUiHints,disabled:r,showAdvanced:n.showAdvancedSettings,onShowAdvanced:n.onShowAdvancedSettings,onPatch:n.onConfigPatch})}
      ${n.configError?S`<div class="callout danger" role="alert">${n.configError}</div>`:null}
      <div class="settings-row__control">
        <button
          class="btn primary"
          ?disabled=${r||!n.configFormDirty}
          @click=${()=>n.onConfigSave()}
        >
          ${n.configSaving?D(`common.saving`):D(`common.save`)}
        </button>
        <button class="btn" ?disabled=${r} @click=${()=>n.onConfigReload()}>
          ${D(`common.reload`)}
        </button>
      </div>
    </div>
  `}var it;function B(){return(B=e((()=>{b(),He(),A(),O(),s(),it=[`groupPolicy`,`streamMode`,`dmPolicy`]})))()}function at(e,t){let n=t.snapshot?.channels;return n&&Object.hasOwn(n,e)?r(n[e])??void 0:void 0}function ot(e,t){let n=i(t.snapshot?.channelAccounts,e),r=t.snapshot?.channelDefaultAccountId,a=r&&Object.hasOwn(r,e)?r[e]:void 0;return(a?n.find(e=>e.accountId===a):void 0)??n[0]??null}function V(e,t){let n=at(e,t),r=ot(e,t);return{configured:typeof n?.configured==`boolean`?n.configured:typeof r?.configured==`boolean`?r.configured:null,running:typeof n?.running==`boolean`?n.running:null,connected:typeof n?.connected==`boolean`?n.connected:null,defaultAccount:r,status:n}}function st(e,t){return o(t.snapshot,e)}function ct(e,t){return V(e,t).configured}function H(e){return D(e==null?`common.na`:e?`common.yes`:`common.no`)}function U(e){return e===!0?`ok`:`muted`}function W(e){return S`
    <dl class="settings-kv">
      ${e.map(e=>S`
          <dt>${e.label}</dt>
          <dd>
            ${e.kind===void 0?e.value:M({kind:e.kind,label:e.value})}
          </dd>
        `)}
    </dl>
  `}function G(e){return S`
    <div class="settings-row">
      <div class="settings-row__text">
        <span class="settings-row__title"
          >${M({kind:`danger`,label:D(`channels.lastError`)})}</span
        >
        <span class="settings-row__desc">${v(e)}</span>
      </div>
    </div>
  `}function lt(e){let t=d([e.status??``,e.error??``].filter(Boolean).join(` `));return S`
    <div class="settings-row">
      <div class="settings-row__text">
        <span class="settings-row__title"
          >${M({kind:e.ok?`ok`:`danger`,label:e.ok?D(`common.probeOk`):D(`common.probeFailed`)})}</span
        >
        ${t?S`<span class="settings-row__desc">${t}</span>`:x}
      </div>
    </div>
  `}function K(e){return S`
    <div class="settings-row settings-row--actions">
      <div class="settings-row__control">${e}</div>
    </div>
  `}function ut(e){let t=e.updatedAt?D(`channels.hub.updatedAgo`,{ago:u(e.updatedAt)}):D(`common.na`);return S`<openclaw-tooltip .content=${t}>
    <button
      type="button"
      class="btn btn--xs btn--icon"
      aria-label=${D(`common.refresh`)}
      ?disabled=${e.disabled}
      @click=${e.onRefresh}
    >
      ${E.refresh}
    </button>
  </openclaw-tooltip>`}function dt(e){let t=[e.accountId,...e.facts??[]].join(` · `);return S`
    <div class="settings-row">
      <div class="settings-row__text">
        <span class="settings-row__title">${e.title}</span>
        <span class="settings-row__desc">${t}</span>
        ${e.lastError?S`<span class="settings-row__desc">${d(e.lastError)}</span>`:x}
      </div>
      <div class="settings-row__control">
        ${M(e.status)}
        <span class="settings-row__value"
          >${e.lastInboundAt?u(e.lastInboundAt):D(`common.na`)}</span
        >
      </div>
    </div>
  `}function ft(e){return N({title:e.title,description:e.subtitle,...e.accountCount===void 0?{}:{count:e.accountCount}},S`
      ${W(e.statusRows)}
      ${e.lastError?G(e.lastError):x}
      ${e.secondaryCallout??x} ${e.configSection}
      ${e.extraContent??x}
      ${e.footer?K(e.footer):x}
    `)}function pt(e,t){let n=i(t,e).length;return n>=2?n:void 0}function q(){return(q=e((()=>{b(),ge(),A(),O(),s(),m(),y()})))()}function mt(e){return e?e.length<=20?e:`${e.slice(0,8)}...${e.slice(-8)}`:D(`common.na`)}function ht(e){let{props:t,nostr:n,nostrAccounts:r,accountCount:i,profileFormState:a,profileFormCallbacks:o,onEditProfile:s}=e,c=r[0],l=n?.configured??c?.configured??!1,d=n?.running??c?.running??!1,f=n?.publicKey??c?.publicKey,p=n?.lastStartAt??c?.lastStartAt??null,m=n?.lastError??c?.lastError??null,h=r.length>1,g=a!=null,_=e=>{let t=e.publicKey,n=e.profile;return dt({title:n?.displayName??n?.name??e.name??e.accountId,accountId:e.accountId,facts:[`${D(`common.configured`)}: ${e.configured?D(`common.yes`):D(`common.no`)}`,`${D(`common.publicKey`)}: ${mt(t)}`],status:{kind:U(e.running),label:e.running?D(`common.running`):D(`common.no`)},lastInboundAt:e.lastInboundAt,lastError:e.lastError})},ee=()=>{if(g&&o)return Qe({state:a,callbacks:o,accountId:r[0]?.accountId??`default`});let{name:e,displayName:t,about:i,picture:u,nip05:d}=c?.profile??n?.profile??{},f=e||t||i||u||d;return S`
      <div class="settings-row">
        <div class="settings-row__text">
          <span class="settings-row__title">${D(`channels.nostr.profile`)}</span>
          ${f?x:S`<span class="settings-row__desc"
                >${D(`channels.nostr.noProfile`)} ${D(`channels.nostr.noProfileHint`)}</span
              >`}
        </div>
        ${l?S`
              <div class="settings-row__control">
                <button class="btn btn--sm" @click=${s}>
                  ${D(`channels.nostr.editProfile`)}
                </button>
              </div>
            `:x}
      </div>
      ${f?S`
            <dl class="settings-kv">
              ${u?S`
                    <dt>${D(`channels.nostr.profilePicture`)}</dt>
                    <dd>
                      <img
                        style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;"
                        src=${u}
                        alt=${D(`channels.nostr.profilePicture`)}
                        @error=${e=>{e.target.style.display=`none`}}
                      />
                    </dd>
                  `:x}
              ${e?S`<dt>${D(`channels.nostr.name`)}</dt>
                    <dd>${e}</dd>`:x}
              ${t?S`<dt>${D(`channels.nostr.displayName`)}</dt>
                    <dd>${t}</dd>`:x}
              ${i?S`<dt>${D(`channels.nostr.about`)}</dt>
                    <dd>${i}</dd>`:x}
              ${d?S`<dt>NIP-05</dt>
                    <dd>${d}</dd>`:x}
            </dl>
          `:x}
    `};return N({title:D(`channels.nostr.title`),description:D(`channels.nostr.subtitle`),...i===void 0?{}:{count:i}},S`
      ${h?r.map(e=>_(e)):W([{label:D(`common.configured`),value:D(l?`common.yes`:`common.no`),kind:U(l)},{label:D(`common.running`),value:D(d?`common.yes`:`common.no`),kind:U(d)},{label:D(`common.publicKey`),value:S`<code title="${f??``}"
                >${mt(f)}</code
              >`},{label:D(`common.lastStart`),value:p?u(p):D(`common.na`)}])}
      ${m?G(m):x}
      ${ee()} ${z({channelId:`nostr`,props:t})}
      ${K(S`<button class="btn" @click=${()=>t.onRefresh(!1)}>
          ${D(`common.refresh`)}
        </button>`)}
    `)}function gt(){return(gt=e((()=>{b(),A(),O(),y(),B(),L(),q()})))()}function _t(e){return e.accountLabel||e.accountId}function J(e){return e.accountLabel||e.accountId}function vt(e){let t=Date.parse(e);return Number.isFinite(t)?u(t):e}function yt(e){let t=e.pairingSnapshot?.accounts??[];return e.pairingChannelFilter?t.filter(t=>t.channel===e.pairingChannelFilter):t}function bt(e){return(e.pairingSnapshot?.requests??[]).filter(t=>!(e.pairingChannelFilter&&t.channel!==e.pairingChannelFilter||e.pairingAccountFilter&&t.accountId!==e.pairingAccountFilter))}function xt(e){let t=e.pairingSnapshot?.accounts??[],n=Array.from(new Map(t.map(e=>[e.channel,e.channelLabel])).entries()).toSorted((e,t)=>e[1].localeCompare(t[1])),r=yt(e);return S`
    <div class="channels-pairing-filters">
      <label>
        <span>${D(`channels.pairing.channelFilter`)}</span>
        ${Oe({label:D(`channels.pairing.channelFilter`),value:e.pairingChannelFilter??``,options:[{value:``,label:D(`channels.pairing.allChannels`),kind:`neutral`},...n.map(([e,t])=>({value:e,label:t}))],onChange:t=>e.onPairingFilterChange(t||null,null)})}
      </label>
      <label>
        <span>${D(`channels.pairing.accountFilter`)}</span>
        ${Ae({label:D(`channels.pairing.accountFilter`),value:e.pairingAccountFilter??``,options:[{value:``,label:D(`channels.pairing.allAccounts`)},...r.map(e=>({value:e.accountId,label:_t(e)}))],disabled:!e.pairingChannelFilter,onChange:t=>e.onPairingFilterChange(e.pairingChannelFilter,t||null)})}
      </label>
    </div>
  `}function St(e,t){let n=!!t.pairingBusyRequestId,r=t.pairingBusyRequestId===e.requestId,i=Object.entries(e.metadata??{});return S`
    <div class="settings-row settings-row--stacked channels-pairing-request">
      <div class="channels-pairing-request__main">
        <div class="settings-row__text">
          <span class="settings-row__title">${e.senderId}</span>
          <span class="settings-row__desc">
            ${e.senderLabel} · ${e.channelLabel} · ${J(e)}
            (${e.accountId})
          </span>
          <span class="settings-row__desc">
            ${D(`channels.pairing.requested`,{ago:vt(e.createdAt)})} ·
            ${D(`channels.pairing.expires`,{ago:vt(e.expiresAt)})}
          </span>
        </div>
        <div class="settings-row__control channels-pairing-request__actions">
          <button
            type="button"
            class="btn btn--sm primary"
            ?disabled=${n||!t.canManagePairing}
            aria-label=${D(`channels.pairing.approveAria`,{sender:e.senderId,channel:e.channelLabel,account:J(e)})}
            @click=${()=>t.onPairingApprove(e)}
          >
            ${D(r?`common.loading`:`channels.pairing.approve`)}
          </button>
          <button
            type="button"
            class="btn btn--sm"
            ?disabled=${n||!t.canManagePairing}
            aria-label=${D(`channels.pairing.dismissAria`,{sender:e.senderId,channel:e.channelLabel,account:J(e)})}
            @click=${()=>t.onPairingDismiss(e)}
          >
            ${D(`channels.pairing.dismiss`)}
          </button>
        </div>
      </div>
      ${i.length>0?S`
            <details class="channels-pairing-request__details">
              <summary>${D(`channels.pairing.senderDetails`)}</summary>
              <dl class="settings-kv">
                ${i.map(([e,t])=>S`<dt>${e}</dt>
                      <dd>${t}</dd>`)}
              </dl>
            </details>
          `:x}
    </div>
  `}function Ct(e){let t=e.canManagePairing?e.pairingSnapshot:null,n=t?.accounts??[],r=e.canManagePairing?bt(e):[],i=!!(e.pairingChannelFilter||e.pairingAccountFilter),a=t?.requests.length??0;return S`
    <div id="channels-pairing-requests">
      ${N({title:D(`channels.pairing.title`),description:D(`channels.pairing.subtitle`),...a>0?{count:a}:{},actions:ut({updatedAt:e.canManagePairing?e.pairingLastSuccessAt:null,disabled:e.pairingLoading||!e.canManagePairing,onRefresh:e.onPairingRefresh})},e.canManagePairing?S`
              ${e.pairingError?S`
                    <div class="settings-row channels-pairing-feedback" role="alert">
                      ${M({kind:`danger`,label:e.pairingError})}
                    </div>
                  `:x}
              ${e.pairingNotice?S`
                    <div class="settings-row channels-pairing-feedback" role="status">
                      ${M({kind:`ok`,label:e.pairingNotice})}
                    </div>
                  `:x}
              ${t?xt(e):x}
              ${e.pairingLoading&&!t?j({rows:2}):n.length===0?k(D(`channels.pairing.noAccounts`)):r.length===0?k(D(i?`channels.pairing.noFilteredRequests`:`channels.pairing.noRequests`)):r.map(t=>St(t,e))}
              ${t?S`
                    <div class="channels-pairing-help">
                      ${D(`channels.pairing.limits`,{count:String(t.limits.pendingPerAccount),minutes:String(Math.round(t.limits.ttlMs/6e4))})}
                    </div>
                  `:x}
            `:S`
              <div class="settings-row channels-pairing-feedback">
                ${M({kind:`warn`,label:D(`channels.pairing.missingPermission`)})}
              </div>
            `)}
    </div>
  `}function wt(e,t){if(!t.canManagePairing)return x;let n=(t.pairingSnapshot?.accounts??[]).filter(t=>t.channel===e);if(n.length===0)return x;let r=t.pairingSnapshot?.requests??[];return N({title:D(`channels.pairing.detailTitle`),description:D(`channels.pairing.detailSubtitle`)},n.map(e=>{let n=r.filter(t=>t.channel===e.channel&&t.accountId===e.accountId).length;return S`
        <div class="settings-row">
          <div class="settings-row__text">
            <span class="settings-row__title">${_t(e)}</span>
            <span class="settings-row__desc">${e.accountId}</span>
          </div>
          <div class="settings-row__control">
            ${M({kind:n>0?`warn`:`muted`,label:n>0?D(`channels.pairing.pendingCount`,{count:String(n)}):D(`channels.pairing.noPending`)})}
            <button
              type="button"
              class="btn btn--sm"
              @click=${()=>t.onPairingReviewAccount(e.channel,e.accountId)}
            >
              ${D(`channels.pairing.review`)}
            </button>
          </div>
        </div>
      `}))}function Tt(e){let t=e.pairingPrompt;if(!t||!e.canManagePairing)return x;let n=t.request,r=e.pairingBusyRequestId===n.requestId,i=t.kind===`approve`,a=e.pairingSnapshot?.commandOwnerConfigured===!1,o=D(i?`channels.pairing.approveDialogTitle`:`channels.pairing.dismissDialogTitle`);return S`
    <openclaw-modal-dialog label=${o} @modal-cancel=${e.onPairingPromptCancel}>
      <div class="channels-pairing-dialog">
        <div class="settings-row__title">${o}</div>
        <div class="settings-row__desc">
          ${n.senderId} · ${n.channelLabel} · ${J(n)}
          (${n.accountId})
        </div>
        <div class="callout ${i?`info`:`warn`}">
          ${D(i?`channels.pairing.approveExplanation`:`channels.pairing.dismissExplanation`)}
        </div>
        ${e.pairingError?S`<div class="callout danger" role="alert">${e.pairingError}</div>`:x}
        ${i&&n.notifySupported?S`
              <label class="channels-pairing-dialog__option">
                <input
                  type="checkbox"
                  .checked=${t.notify}
                  @change=${t=>e.onPairingPromptChange({notify:t.currentTarget instanceof HTMLInputElement&&t.currentTarget.checked})}
                />
                <span>${D(`channels.pairing.notifyRequester`)}</span>
              </label>
            `:x}
        ${i&&a&&e.canAdmin?S`
              <label class="channels-pairing-dialog__option">
                <input
                  type="checkbox"
                  .checked=${t.bootstrapCommandOwner}
                  @change=${t=>e.onPairingPromptChange({bootstrapCommandOwner:t.currentTarget instanceof HTMLInputElement&&t.currentTarget.checked})}
                />
                <span>${D(`channels.pairing.makeCommandOwner`)}</span>
              </label>
              <div class="settings-row__desc">${D(`channels.pairing.commandOwnerHelp`)}</div>
            `:x}
        ${i&&a&&!e.canAdmin?S`<div class="callout warn">${D(`channels.pairing.commandOwnerNeedsAdmin`)}</div>`:x}
        <div class="channels-pairing-dialog__actions">
          <button
            type="button"
            class=${i?`btn primary`:`btn danger`}
            ?disabled=${r}
            @click=${e.onPairingPromptConfirm}
          >
            ${D(i?`channels.pairing.approve`:`channels.pairing.dismiss`)}
          </button>
          <button type="button" class="btn" ?disabled=${r} @click=${e.onPairingPromptCancel}>
            ${D(`common.cancel`)}
          </button>
        </div>
      </div>
    </openclaw-modal-dialog>
  `}function Y(){return(Y=e((()=>{b(),ke(),T(),je(),A(),O(),y(),q()})))()}function Et(e){let{props:t,whatsapp:n,accountCount:r}=e,i=ct(`whatsapp`,t),a=n?.linked===!0,o=t.whatsappQrDataUrl!=null,s=n?.self?.e164,c=s?ze(s,ve.getLocale())??s:void 0;return ft({title:D(`channels.whatsapp.title`),subtitle:D(`channels.whatsapp.subtitle`),accountCount:r,statusRows:[{label:D(`common.configured`),value:H(i),kind:U(i)},{label:D(`common.linked`),value:n?.linked?D(`common.yes`):D(`common.no`),kind:U(n?.linked)},...c?[{label:D(`channels.whatsapp.phoneNumber`),value:c}]:[],{label:D(`common.running`),value:n?.running?D(`common.yes`):D(`common.no`),kind:U(n?.running)},{label:D(`common.connected`),value:n?.connected?D(`common.yes`):D(`common.no`),kind:U(n?.connected)},{label:D(`common.lastConnect`),value:n?.lastConnectedAt?u(n.lastConnectedAt):D(`common.na`)},{label:D(`common.lastMessage`),value:n?.lastMessageAt?u(n.lastMessageAt):D(`common.na`)},{label:D(`common.authAge`),value:n?.authAgeMs==null?D(`common.na`):l(n.authAgeMs)}],lastError:n?.lastError,extraContent:S`
      ${t.whatsappMessage?S`
            <div class="settings-row">
              <div class="settings-row__text">
                <span class="settings-row__desc">${t.whatsappMessage}</span>
              </div>
            </div>
          `:x}
      ${t.whatsappQrDataUrl?S`
            <div class="settings-row settings-row--stacked">
              <div class="qr-wrap">
                <img src=${t.whatsappQrDataUrl} alt=${D(`channels.setup.whatsappQrAlt`)} />
              </div>
            </div>
          `:x}
    `,configSection:z({channelId:`whatsapp`,props:t}),footer:S`
      ${a?S`<button
            class="btn"
            ?disabled=${t.whatsappBusy}
            @click=${()=>t.onWhatsAppStart(!0)}
          >
            ${D(`common.relink`)}
          </button>`:S`<button
            class="btn primary"
            ?disabled=${t.whatsappBusy}
            @click=${()=>t.onWhatsAppStart(!1)}
          >
            ${t.whatsappBusy?D(`common.working`):D(`common.showQr`)}
          </button>`}
      ${o?S`<button
            class="btn"
            ?disabled=${t.whatsappBusy}
            @click=${()=>t.onWhatsAppWait()}
          >
            ${D(`common.waitForScan`)}
          </button>`:x}
      <button
        class="btn danger"
        ?disabled=${t.whatsappBusy}
        @click=${()=>t.onWhatsAppLogout()}
      >
        ${D(`common.logout`)}
      </button>
      <button class="btn" @click=${()=>t.onRefresh(!0)}>${D(`common.refresh`)}</button>
    `})}function Dt(){return(Dt=e((()=>{Ue(),b(),O(),y(),B(),q()})))()}function Ot(e){return Object.hasOwn(X,e)}function kt(e,n,a,o){let s=Ot(e)?e:null,c=s?X[s]:null,l=s?a[s]:void 0,d=V(e,n),f=d.configured,p=i(a.channelAccounts,e),m=s===`telegram`?p.length>1:!s&&p.length>0,h=s===`googlechat`?[{label:D(`common.credential`),value:a.googlechat?.credentialSource??D(`common.na`)},{label:D(`common.audience`),value:a.googlechat?.audienceType?`${a.googlechat.audienceType}${a.googlechat.audience?` · ${a.googlechat.audience}`:``}`:D(`common.na`)}]:s===`signal`?[{label:D(`common.baseUrl`),value:a.signal?.baseUrl??D(`common.na`)}]:s===`telegram`?[{label:D(`common.mode`),value:a.telegram?.mode??D(`common.na`)}]:[],g=[{label:D(`common.configured`),value:H(f),kind:U(f)},{label:D(`common.running`),value:s?s===`googlechat`&&!l?D(`common.na`):H(l?.running??!1):H(d.running),kind:U(s?l?.running:d.running)},...s?[...h,...[`lastStartAt`,`lastProbeAt`].map(e=>({label:D(e===`lastStartAt`?`common.lastStart`:`common.lastProbe`),value:l?.[e]?u(l[e]):D(`common.na`)}))]:[{label:D(`common.connected`),value:H(d.connected),kind:U(d.connected)}]],_=t(r(s?l:d.status),`lastError`);return N({title:c?D(`channels.${c}.title`):t(n.snapshot?.channelLabels,e)??e,description:D(c?`channels.${c}.subtitle`:`channels.generic.subtitle`),...o===void 0?{}:{count:o}},S`
      ${m?p.map(e=>{let n=s===`telegram`?t(r(r(e.probe)?.bot),`username`):void 0;return dt({title:n?`@${n}`:e.name||e.accountId,accountId:e.accountId,...s===`telegram`?{facts:[`${D(`common.configured`)}: ${e.configured?D(`common.yes`):D(`common.no`)}`]}:{},status:{kind:U(s===`telegram`?e.running:e.running??e.configured),label:e.running?D(`common.running`):!s&&e.configured?D(`common.configured`):D(`common.no`)},lastInboundAt:e.lastInboundAt,lastError:e.lastError})}):W(g)}
      ${_?G(_):x}
      ${s&&l?.probe?lt(l.probe):x}
      ${z({channelId:e,props:n})}
      ${s?K(S`
            <button
              class="btn"
              ?disabled=${n.loading}
              aria-busy=${String(n.loading)}
              @click=${()=>n.onRefresh(!0)}
            >
              ${D(n.loading?`common.refreshing`:`common.probe`)}
            </button>
          `):x}
    `)}function At(e,t,n){let r=pt(e,n.channelAccounts);switch(e){case`whatsapp`:return Et({props:t,whatsapp:n.whatsapp,accountCount:r});case`nostr`:{let e=i(n.channelAccounts,`nostr`),a=e[0],o=a?.accountId??`default`,s=a?.profile??null,c=t.nostrProfileAccountId===o?t.nostrProfileFormState:null,l=c?{onFieldChange:t.onNostrProfileFieldChange,onSave:t.onNostrProfileSave,onImport:t.onNostrProfileImport,onCancel:t.onNostrProfileCancel,onToggleAdvanced:t.onNostrProfileToggleAdvanced}:null;return ht({props:t,nostr:n.nostr,nostrAccounts:e,accountCount:r,profileFormState:c,profileFormCallbacks:l,onEditProfile:()=>t.onNostrProfileEdit(o,s)})}default:return kt(e,t,n,r)}}function jt(e){let t=At(e.channelId,e.props,e.data);return S`
    <openclaw-modal-dialog label=${e.label} @modal-cancel=${()=>e.onClose()}>
      <div class="channels-detail">
        <div class="channels-detail__header">
          ${P(e.channelId,e.label,`cover`)}
          <div class="channels-detail__header-actions">
            <a
              class="btn btn--sm"
              href=${R(e.channelId)}
              target="_blank"
              rel="noreferrer"
            >
              ${D(`common.docs`)}
            </a>
            <button
              type="button"
              class="btn btn--sm"
              title=${e.props.canAdmin?``:D(`channels.hub.adminRequired`)}
              ?disabled=${!e.props.canAdmin}
              @click=${()=>e.onSetup()}
            >
              ${D(`channels.hub.runSetup`)}
            </button>
            <button
              type="button"
              class="btn channels-detail__close"
              aria-label=${D(`common.close`)}
              @click=${()=>e.onClose()}
            >
              ✕
            </button>
          </div>
        </div>
        <div class="channels-detail__body">
          ${e.props.setupBlockedByDirtyConfig&&e.props.configFormDirty?S`<div class="callout warn">${D(`channels.hub.saveBeforeSetup`)}</div>`:x}
          ${wt(e.channelId,e.props)} ${t}
        </div>
      </div>
    </openclaw-modal-dialog>
  `}var X;function Mt(){return(Mt=e((()=>{b(),F(),A(),O(),T(),s(),y(),B(),gt(),Y(),q(),Dt(),X={discord:`discord`,googlechat:`googleChat`,imessage:`imessage`,signal:`signal`,slack:`slack`,telegram:`telegram`}})))()}function Nt(e){return e.wizard.phase===`step`&&e.wizard.busy}function Pt(e,t){let n=e.message?.trim()??``;if(e.executor===`gateway`)return S`
      ${e.title?S`<div class="channels-wizard__message">${e.title}</div>`:x}
      ${n?S`<div class="channels-wizard__message">${n}</div>`:x}
      <div class="channels-wizard__footer">
        <button type="button" class="btn" @click=${()=>t.onClose()}>
          ${D(`common.cancel`)}
        </button>
        ${I(n||D(`channels.setup.working`))}
      </div>
    `;let r=`channels-wizard__output${n.includes(`{`)||n.includes(`  `)?` channels-wizard__output--code`:``}`;return S`
    ${e.title?S`<div class="channels-wizard__message">${e.title}</div>`:x}
    ${n?S`<div class=${r}>${n}</div>`:x}
    <div class="channels-wizard__footer">
      ${Nt(t)?I(D(`channels.setup.working`)):S`<button type="button" class="btn primary" @click=${()=>t.onAnswer(null)}>
            ${D(`channels.setup.continue`)}
          </button>`}
    </div>
  `}function Ft(e,t){return e.type===`note`||e.type===`progress`||e.type===`action`?Pt(e,t):Me({step:e,value:e.type===`multiselect`?t.multiselectValues:e.type===`text`?t.textValue:e.initialValue,busy:Nt(t),inputId:`channel-wizard-text-input`,presentation:`channels`,channelSelect:t.wizard.phase===`step`&&t.wizard.channel===null,answerLabel:D(`channels.setup.continue`),busyLabel:D(`channels.setup.working`),sensitiveRevealed:t.secretVisible,onValueChange:e.type===`text`?e=>t.onTextInput(typeof e==`string`?e:``):t.onToggleMultiselect,onAnswer:t.onAnswer,onToggleSensitiveVisibility:t.onToggleSecretVisibility})}function It(e){let t=e.whatsappConnected===!0;return S`
    <div class="channels-wizard__message">
      ${D(t?`channels.setup.whatsappLinked`:`channels.setup.whatsappScanTitle`)}
    </div>
    ${e.whatsappMessage?S`<div class="channels-wizard__note">${e.whatsappMessage}</div>`:x}
    ${t?x:S`
          <div class="channels-wizard__qr">
            ${e.whatsappQrDataUrl?S`<img
                  src=${e.whatsappQrDataUrl}
                  alt=${D(`channels.setup.whatsappQrAlt`)}
                />`:e.whatsappBusy?x:S`<div class="channels-wizard__spinner">
                    ${D(`channels.setup.whatsappQrHint`)}
                  </div>`}
          </div>
          <div class="channels-wizard__note">${D(`channels.setup.whatsappScanHelp`)}</div>
        `}
    <div class="channels-wizard__footer">
      ${t?S`
            <button type="button" class="btn primary" @click=${()=>e.onClose()}>
              ${D(`channels.setup.finish`)}
            </button>
          `:S`
            ${e.whatsappBusy?I(D(`channels.setup.whatsappQrLoading`)):S`
                  <button type="button" class="btn" @click=${()=>e.onWhatsAppStart(!0)}>
                    ${e.whatsappQrDataUrl?D(`channels.setup.regenerateQr`):D(`common.showQr`)}
                  </button>
                  ${e.whatsappQrDataUrl?S`
                        <button
                          type="button"
                          class="btn primary"
                          @click=${()=>e.onWhatsAppWait()}
                        >
                          ${D(`common.waitForScan`)}
                        </button>
                      `:x}
                `}
            <button type="button" class="btn" @click=${()=>e.onClose()}>
              ${D(`channels.setup.linkLater`)}
            </button>
          `}
    </div>
  `}function Lt(e,t){if(e.includes(`whatsapp`))return It(t);let n=e.length>0;return S`
    <div class="channels-wizard__message">
      ${D(n?`channels.setup.doneTitle`:`channels.setup.doneNoChangesTitle`)}
    </div>
    <div class="channels-wizard__note">
      ${D(n?`channels.setup.doneBody`:`channels.setup.doneNoChangesBody`)}
    </div>
    <div class="channels-wizard__footer">
      <button type="button" class="btn primary" @click=${()=>t.onClose()}>
        ${D(n?`channels.setup.finish`:`common.close`)}
      </button>
    </div>
  `}function Rt(e){return e?.externalUrl?S`
    <div class="channels-wizard__links">
      <a
        class="channels-wizard__link"
        href=${e.externalUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        ${D(`channels.setup.openLink`)}
      </a>
    </div>
  `:x}function zt(e){let t=e.wizard;if(t.phase===`idle`)return x;let n=t.channel,r=n?e.channelLabel(n):D(`channels.setup.genericTitle`),i=t.phase===`step`?t.step:null,a;return t.phase===`starting`?a=S`<div class="channels-wizard__footer">
      ${I(D(`channels.setup.starting`))}
    </div>`:t.phase===`error`?a=S`
      <div class="channels-wizard__error">${t.message}</div>
      <div class="channels-wizard__footer">
        <button type="button" class="btn" @click=${()=>e.onClose()}>
          ${D(`common.close`)}
        </button>
      </div>
    `:t.phase===`done`?a=Lt(t.channels,e):i&&(a=S`
      ${t.phase===`step`&&t.validationError?S`<div class="channels-wizard__error">${t.validationError}</div>`:x}
      ${Ft(i,e)}
    `),S`
    <openclaw-modal-dialog
      label=${D(`channels.setup.dialogLabel`,{channel:r})}
      @modal-cancel=${()=>e.onClose()}
    >
      <div class="channels-wizard">
        <div class="channels-wizard__header">
          ${n?P(n,r,`tile`):x}
          <div class="channels-wizard__heading">
            <h2>${D(`channels.setup.title`,{channel:r})}</h2>
            <div class="muted channels-wizard__subtitle">
              <span>${D(`channels.setup.subtitle`)}</span>
              ${n?S`<a
                    class="channels-wizard__link"
                    href=${R(n)}
                    target="_blank"
                    rel="noreferrer noopener"
                    >${D(`channels.setup.viewDocs`)}</a
                  >`:x}
            </div>
          </div>
        </div>
        <div class="channels-wizard__body">${Rt(i)} ${a}</div>
      </div>
    </openclaw-modal-dialog>
  `}function Bt(){return(Bt=e((()=>{b(),F(),Ne(),O(),T()})))()}function Vt(e){let t=Ut(e.snapshot),n=t.filter(t=>st(t,e)),r=t.filter(t=>!st(t,e)),i=!!(e.loading&&e.snapshot&&e.lastSuccessAt),a=e.snapshot?.warnings?.filter(e=>e.trim()).map(e=>d(e))??[],o=Ht(e),s=e.selectedChannel;return S`
    ${we(S`
      ${i?S`<div class="callout info">${D(`channels.refreshingStaleSnapshot`)}</div>`:x}
      ${e.snapshot?.partial?S`
            <div class="callout warn">
              ${D(`channels.hub.partialSnapshot`)}
              ${a.length>0?a.slice(0,3).join(`; `):``}
            </div>
          `:x}
      ${e.lastError?S`<div class="callout danger">${e.lastError}</div>`:x}
      ${e.setupBlockedByDirtyConfig&&e.configFormDirty?S`<div class="callout warn">${D(`channels.hub.saveBeforeSetup`)}</div>`:x}
      ${N({title:D(`channels.hub.connectedTitle`),...n.length>0?{count:n.length}:{},actions:ut({updatedAt:e.lastSuccessAt,disabled:e.loading,onRefresh:()=>e.onRefresh(!0)})},n.length===0?S`
              <div class="channels-empty">
                <!-- No configured transports is a true empty state, so Clawd rests here. -->
                <openclaw-mascot mood="sleepy" .size=${80}></openclaw-mascot>
                ${k(D(`channels.hub.noneConnected`))}
              </div>
            `:n.map(t=>Jt(t,e)))}
      ${N({title:D(`channels.hub.addTitle`),description:D(`channels.hub.addSubtitle`)},S`
          ${e.canAdmin?S`${r.map(t=>Yt(t,e))}
              ${Xt(e)}`:S`<div class="callout info" role="note">${D(`channels.hub.adminRequired`)}</div>`}
        `)}
      ${Ct(e)}
    `)}
    ${s?jt({channelId:s,label:Z(e.snapshot,s),props:e,data:o,onClose:()=>e.onCloseDetail(),onSetup:()=>e.onStartSetup(s)}):x}
    ${e.canAdmin?zt({wizard:e.wizard,channelLabel:t=>Z(e.snapshot,t),multiselectValues:e.wizardMultiselect,onToggleMultiselect:e.onWizardToggleMultiselect,textValue:e.wizardTextValue,secretVisible:e.wizardSecretVisible,onTextInput:e.onWizardTextInput,onToggleSecretVisibility:e.onWizardToggleSecretVisibility,onAnswer:e.onWizardAnswer,onClose:e.onWizardClose,whatsappQrDataUrl:e.whatsappQrDataUrl,whatsappMessage:e.whatsappMessage,whatsappConnected:e.whatsappConnected,whatsappBusy:e.whatsappBusy,onWhatsAppStart:e.onWhatsAppStart,onWhatsAppWait:e.onWhatsAppWait}):x}
    ${Tt(e)}
  `}function Ht(e){let t=e.snapshot?.channels;return{whatsapp:t?.whatsapp??void 0,telegram:t?.telegram??void 0,discord:t?.discord??null,googlechat:t?.googlechat??null,slack:t?.slack??null,signal:t?.signal??null,imessage:t?.imessage??null,nostr:t?.nostr??null,channelAccounts:e.snapshot?.channelAccounts??null}}function Ut(e){let t=e?.channelMeta?.length?e.channelMeta.map(e=>e.id):e?.channelOrder??[];return[...new Set([...t,...Zt])]}function Z(e,t){let n=e?.channelLabels;return e?.channelMeta?.find(e=>e.id===t)?.label??(n&&Object.hasOwn(n,t)?n[t]:void 0)??t}function Wt(e,t){let n=e?.channelDetailLabels,r=e?.channelMeta?.find(e=>e.id===t)?.detailLabel??(n&&Object.hasOwn(n,t)?n[t]:null);return r&&r!==Z(e,t)?r:null}function Gt(e,t){let n=V(e,t);return(typeof n.status?.lastError==`string`&&n.status.lastError.trim()?n.status.lastError:i(t.snapshot?.channelAccounts,e).find(e=>e.lastError)?.lastError)?`attention`:n.running===!0||n.connected===!0?`running`:`configured`}function Kt(e){switch(e){case`running`:return M({kind:`ok`,label:D(`channels.hub.stateRunning`)});case`configured`:return M({kind:`muted`,label:D(`channels.hub.stateConfigured`)});case`attention`:return M({kind:`danger`,label:D(`channels.hub.stateAttention`)});default:return e}}function qt(e,t){let n=i(t.snapshot?.channelAccounts,e).reduce((e,t)=>Math.max(e,t.lastInboundAt??0),0);return n?D(`channels.hub.lastMessageAgo`,{ago:u(n)}):null}function Jt(e,t){let n=Z(t.snapshot,e),r=qt(e,t)??Wt(t.snapshot,e)??D(`channels.hub.openDetails`);return S`
    <button
      type="button"
      class="settings-row settings-row--nav channels-item"
      @click=${()=>t.onShowDetail(e)}
    >
      ${P(e,n,`tile`)}
      <div class="settings-row__text">
        <span class="settings-row__title">${n}</span>
        <span class="settings-row__desc">${r}</span>
      </div>
      <div class="settings-row__control">
        ${Kt(Gt(e,t))}
        <span class="settings-row__chevron">${E.chevronRight}</span>
      </div>
    </button>
  `}function Yt(e,t){let n=Z(t.snapshot,e),r=Wt(t.snapshot,e)??D(`channels.hub.guidedSetup`);return S`
    <div class="settings-row channels-item">
      <button
        type="button"
        class="channels-item__detail"
        title=${D(`channels.hub.openDetails`)}
        @click=${()=>t.onShowDetail(e)}
      >
        ${P(e,n,`tile`)}
        <span class="settings-row__text">
          <span class="settings-row__title">${n}</span>
          <span class="settings-row__desc">${r}</span>
        </span>
      </button>
      <div class="settings-row__control">
        <button type="button" class="btn btn--sm" @click=${()=>t.onStartSetup(e)}>
          ${D(`channels.hub.setUp`)}
        </button>
      </div>
    </div>
  `}function Xt(e){return S`
    <button
      type="button"
      class="settings-row settings-row--nav channels-item"
      @click=${()=>e.onStartSetup(null)}
    >
      <span
        class="channels-tile channels-tile--fallback"
        style="--channels-art-a:#64748b;--channels-art-b:#1e293b"
        aria-hidden="true"
      >
        <span>+</span>
      </span>
      <div class="settings-row__text">
        <span class="settings-row__title">${D(`channels.hub.browseAllTitle`)}</span>
        <span class="settings-row__desc">${D(`channels.hub.browseAllSubtitle`)}</span>
      </div>
      <div class="settings-row__control">
        <span class="settings-row__chevron">${E.chevronRight}</span>
      </div>
    </button>
  `}var Zt;function Qt(){return(Qt=e((()=>{b(),F(),ge(),_e(),A(),O(),s(),m(),y(),Mt(),Y(),q(),Bt(),Zt=[`whatsapp`,`telegram`,`discord`,`googlechat`,`slack`,`signal`,`imessage`,`nostr`]})))()}function $t(e,t){let n=e.state.channelsSnapshot,a=t??n?.channelDefaultAccountId.whatsapp??`default`,o=i(n?.channelAccounts,`whatsapp`).find(e=>e.accountId===a);return!o&&t!==void 0?null:{accountId:a,linked:o?.linked??(t===void 0?r(n?.channels.whatsapp)?.linked:void 0)}}async function en(e){let t=$t(e.channels,e.getWizardAccountId());if(!t||!e.isCurrent()||!await Ee({title:D(`channels.whatsapp.logoutConfirmTitle`,{accountId:t.accountId}),message:D(`channels.whatsapp.logoutConfirmMessage`,{accountId:t.accountId}),confirmLabel:D(`common.logout`),danger:!0})||!e.isCurrent())return;let n=$t(e.channels,e.getWizardAccountId());!n||n.accountId!==t.accountId||n.linked!==t.linked||await e.channels.logoutWhatsApp(t.accountId)}function tn(){return(tn=e((()=>{De(),O(),s()})))()}async function nn(e,t,n,r){let i,a=!1,o=e.request(t,n).then(e=>(a&&r?.(e),e));try{return await Promise.race([o,new Promise((e,n)=>{i=setTimeout(()=>{a=!0,n(Error(`wizard request timed out: ${t}`))},an)})])}finally{clearTimeout(i)}}function rn(e,t){!t.sessionId||t.done||e.request(`wizard.cancel`,{sessionId:t.sessionId}).catch(()=>{})}var an,on;function sn(){return(sn=e((()=>{m(),a(),an=12e4,on=class{constructor(e,t,n,r){this.getClient=e,this.onChange=t,this.isKnownChannel=n,this.sessionExpiredMessage=r,this.currentState={phase:`idle`},this.sessionId=null,this.channel=null,this.stepIndex=0,this.generation=0,this.abortController=null}get state(){return this.currentState}async start(e){let t=this.getClient();if(!t)return;let n=++this.generation;this.abortController?.abort(),this.abortController=new AbortController,this.sessionId=null,this.channel=e,this.stepIndex=0,this.setState({phase:`starting`,channel:e});try{let r=await nn(t,`wizard.start`,{flow:`channels`,...e?{channel:e}:{}},e=>rn(t,e));if(this.generation!==n){rn(t,r);return}this.sessionId=r.sessionId??null,this.applyResult(r)}catch(t){if(this.generation!==n)return;this.setState({phase:`error`,channel:e,message:v(t)})}}async answer(e){let t=this.currentState;if(!this.getClient()||!this.sessionId||t.phase!==`step`||t.busy)return;let n=this.generation;t.step.type===`select`&&typeof e==`string`&&this.isKnownChannel(e)&&(this.channel??=e),this.setState({...t,busy:!0,validationError:null}),await this.advance(n,{stepId:t.step.id,value:e})}async advance(e,t){let n=this.getClient(),r=this.sessionId;if(!n||!r||this.generation!==e)return;let i=this.abortController?.signal;if(!(!t&&!i))try{let a={sessionId:r,...t?{answer:t}:{}},o=t?await nn(n,`wizard.next`,a):await n.request(`wizard.next`,a,{timeoutMs:null,...i?{signal:i}:{}});if(this.generation!==e)return;this.applyResult(o)}catch(t){if(this.generation!==e)return;if(h(t)){this.sessionId=null,this.abortController?.abort(),this.abortController=null,this.setState({phase:`error`,channel:this.channel,message:this.sessionExpiredMessage()});return}this.setState({phase:`error`,channel:this.channel,message:v(t)})}}async cancel(){let e=this.getClient(),t=this.sessionId;if(this.generation+=1,this.sessionId=null,this.abortController?.abort(),this.abortController=null,this.channel=null,this.setState({phase:`idle`}),e&&t)try{await e.request(`wizard.cancel`,{sessionId:t})}catch{}}applyResult(e){if(!e.done&&e.step){this.stepIndex+=1;let t=e.step.executor===`gateway`;this.setState({phase:`step`,channel:this.channel,step:e.step,stepIndex:this.stepIndex,busy:t,validationError:e.error?d(e.error):null}),t&&this.advance(this.generation);return}if(e.status===`done`){this.sessionId=null,this.abortController=null;let t=e.channels??[];this.setState({phase:`done`,channel:this.channel??t[0]??null,channels:t,accounts:e.accounts??[]});return}if(e.status===`cancelled`){this.sessionId=null,this.abortController=null,this.channel=null,this.setState({phase:`idle`});return}this.sessionId=null,this.abortController=null,this.setState({phase:`error`,channel:this.channel,message:d(e.error,`Wizard failed.`)})}setState(e){this.currentState=e,this.onChange()}}})))()}var cn;function ln(){return(ln=e((()=>{O(),sn(),cn=class{constructor(e){this.deps=e,this.multiselect=[],this.textValue=``,this.secretVisible=!1,this.blockedByDirtyConfig=!1,this.multiselectStepId=null,this.textStepId=null,this.lastPhase=`idle`,this.controller=new on(()=>e.getContext()?.gateway.snapshot.client??null,()=>this.handleControllerChange(),t=>e.getContext()?.channels.state.channelsSnapshot?.channelMeta?.some(e=>e.id===t)??!1,()=>D(`channels.setup.sessionExpired`))}get state(){return this.controller.state}startSetup(e){if(this.deps.getContext()?.runtimeConfig.state.configFormDirty){this.blockedByDirtyConfig=!0,this.deps.requestUpdate();return}this.blockedByDirtyConfig=!1,this.whatsappAccountId=void 0,this.deps.clearSelection(),this.controller.start(e)}close(){let e=this.controller.state.phase!==`idle`;this.controller.cancel(),e&&this.deps.getContext()?.channels.refresh(!0)}cancelOnDisconnect(){this.controller.cancel()}answer(e){this.controller.answer(e)}toggleMultiselect(e){this.multiselect=this.multiselect.includes(e)?this.multiselect.filter(t=>t!==e):[...this.multiselect,e],this.deps.requestUpdate()}setTextValue(e){this.textValue=e}toggleSecretVisibility(){this.secretVisible=!this.secretVisible,this.deps.requestUpdate()}handleControllerChange(){let e=this.controller.state,t=e.phase===`step`?e.step.id:null;t!==this.multiselectStepId&&(this.multiselectStepId=t,this.multiselect=e.phase===`step`&&Array.isArray(e.step.initialValue)?[...e.step.initialValue]:[]),t!==this.textStepId&&(this.textStepId=t,this.textValue=e.phase===`step`&&e.step.type===`text`&&typeof e.step.initialValue==`string`?e.step.initialValue:``,this.secretVisible=!1),e.phase===`done`&&this.lastPhase!==`done`&&this.handleCompleted(e.accounts),this.lastPhase=e.phase,this.deps.requestUpdate()}async handleCompleted(e){let t=this.deps.getContext();if(!t)return;await t.runtimeConfig.refresh({discardPendingChanges:!0}),await t.channels.refresh(!0);let n=e.find(e=>e.channel===`whatsapp`);n&&(this.whatsappAccountId=n.accountId,await t.channels.startWhatsApp(!1,n.accountId))}}})))()}function un(e,t){return e instanceof DOMException&&e.name===`TimeoutError`?D(`channels.nostr.notices.timeout`):D(`channels.nostr.notices.operationFailed`,{prefix:t,error:v(e)})}var dn,fn,Q;function $(){return($=e((()=>{ye(),b(),re(),me(),fe(),ie(),de(),se(),A(),Fe(),O(),s(),m(),Ie(),p(),xe(),ne(),Xe(),L(),Qt(),tn(),ln(),dn=3e4,fn=`https://docs.openclaw.ai/channels`,Q=class extends ee{constructor(...e){super(...e),this.nostrProfileFormState=null,this.nostrProfileAccountId=null,this.selectedChannel=null,this.pairingChannelFilter=null,this.pairingAccountFilter=null,this.pairingPrompt=null,this.pairingNotice=null,this.showAdvancedSettings=!1,this.wizardHost=new cn({getContext:()=>this.context,requestUpdate:()=>this.requestUpdate(),clearSelection:()=>{this.selectedChannel=null}}),this.schemaLoadStarted=!1,this.gatewayPairingAuthSignature=null,this.gateway=new Le(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>this.clearNostrForm(),onSnapshot:e=>this.handleGatewaySnapshot(e)}),this.pairingPolling=new Ce(this,dn,()=>{let e=this.context?.gateway.snapshot;e?.phase===`connected`&&w(e.hello?.auth??null)&&this.context.channels.refreshPairing()},!1),this.subscriptions=new te(this).effect(()=>this.context?.channels,e=>{let t=this.channelsSource!==void 0&&this.channelsSource!==e;this.channelsSource=e,t&&this.invalidateNostrForm();let n=()=>{this.channelsSource===e&&(this.reconcilePairingFilter(e.state.pairingSnapshot),this.requestUpdate())};return n(),e.subscribe(n)}).effect(()=>this.context?.runtimeConfig,e=>{this.schemaLoadStarted=!1;let t=()=>{this.context.runtimeConfig===e&&(this.requestUpdate(),this.ensureInitialData())};t();let n=e.subscribe(t);return()=>{n(),this.schemaLoadStarted=!1}}).watch(()=>this.context?.theme,(e,t)=>e.subscribe(t),()=>{this.showAdvancedSettings=ue().showAdvancedSettings===!0})}handleGatewaySnapshot(e){let t=e.snapshot,n=w(t.hello?.auth??null),r=g(t),i=!e.initial&&this.gatewayPairingAuthSignature!==r;(e.identityChanged||t.phase!==`connected`)&&this.clearNostrForm(),(e.identityChanged||i||t.phase!==`connected`||!n)&&(this.pairingPrompt=null,this.pairingChannelFilter=null,this.pairingAccountFilter=null,this.pairingNotice=null),this.gatewayPairingAuthSignature=r,this.syncPairingPolling(t),t.phase===`connected`&&t.client?(e.initial||this.ensureInitialData(),!e.initial&&(e.identityChanged||e.connectionChanged||i)&&n&&this.context.channels.refreshPairing()):this.schemaLoadStarted=!1}syncPairingPolling(e){if(e.phase===`connected`&&e.client&&w(e.hello?.auth??null)){this.pairingPolling.start();return}this.pairingPolling.stop()}ensureInitialData(){let e=this.context,t=e.gateway.snapshot,n=t.client;if(t.phase!==`connected`||!n)return;let r=e.channels.state,i=e.runtimeConfig.state;!r.channelsSnapshot&&!r.channelsLoading&&e.channels.refresh(!1),w(t.hello?.auth??null)&&!r.pairingSnapshot&&!r.pairingLoading&&e.channels.refreshPairing(),!i.configSnapshot&&!i.configLoading&&e.runtimeConfig.ensureLoaded(),!i.configSchema&&!i.configSchemaLoading&&!this.schemaLoadStarted&&(this.schemaLoadStarted=!0,e.runtimeConfig.ensureSchemaLoaded())}disconnectedCallback(){this.wizardHost.cancelOnDisconnect(),this.selectedChannel=null,this.channelsSource=void 0,this.gatewayPairingAuthSignature=null,this.pairingPrompt=null,this.pairingChannelFilter=null,this.pairingAccountFilter=null,this.pairingNotice=null,this.pairingPolling.stop(),this.invalidateNostrForm(),this.subscriptions.clear(),this.schemaLoadStarted=!1,super.disconnectedCallback()}setShowAdvancedSettings(e){pe({showAdvancedSettings:e}),this.context.theme.refresh()}async saveChannelConfig(){let e=this.context;e&&await e.runtimeConfig.save()&&await e.channels.refresh(!0)}async reloadChannelConfig(){let e=this.context;e&&(await e.runtimeConfig.refresh({discardPendingChanges:!0}),await e.channels.refresh(!0))}async confirmWhatsAppLogout(){let e=this.context,t=e.channels,n=this.gateway.capture();!n||this.channelsSource!==t||await en({channels:t,getWizardAccountId:()=>this.wizardHost.whatsappAccountId,isCurrent:()=>this.gateway.isCurrent(n)&&this.context===e&&this.channelsSource===t})}resolveNostrAccountId(){let e=this.context?.channels.state.channelsSnapshot?.channelAccounts?.nostr??[];return this.nostrProfileAccountId??e[0]?.accountId??`default`}buildGatewayHttpHeaders(e){let t=oe({hello:e.snapshot.hello,settings:{token:e.connection.token},password:e.connection.password});return t?{Authorization:t}:{}}clearNostrForm(){this.nostrProfileFormState=null,this.nostrProfileAccountId=null}invalidateNostrForm(){this.gateway.invalidate(),this.clearNostrForm()}beginNostrOperation(){let e=this.gateway.gateway,t=this.context.channels,n=this.gateway.capture();return!e||!n||this.channelsSource!==t||this.context.gateway!==e||(this.gateway.invalidate(),n=this.gateway.capture(),!n)?null:{scope:n,gateway:e,channels:t,formAccountId:this.nostrProfileAccountId,accountId:this.resolveNostrAccountId(),headers:this.buildGatewayHttpHeaders(e)}}currentNostrForm(e){let t=this.nostrProfileFormState;return!t||!this.gateway.isCurrent(e.scope)||this.nostrProfileAccountId!==e.formAccountId||this.context.gateway!==e.gateway||this.context.channels!==e.channels||e.gateway.snapshot.client!==e.scope.client?null:t}editNostrProfile(e,t){this.gateway.invalidate(),this.nostrProfileAccountId=e,this.nostrProfileFormState=$e(t??void 0)}cancelNostrProfile(){this.invalidateNostrForm()}changeNostrProfileField(e,t){let n=this.nostrProfileFormState;n&&(this.nostrProfileFormState={...n,values:{...n.values,[e]:t},fieldErrors:{...n.fieldErrors,[e]:``}})}toggleNostrProfileAdvanced(){let e=this.nostrProfileFormState;e&&(this.nostrProfileFormState={...e,showAdvanced:!e.showAdvanced})}async saveNostrProfile(){let e=this.nostrProfileFormState;if(!e||e.saving||e.importing)return;let t=this.beginNostrOperation();if(!t)return;let n={...e,saving:!0,error:null,success:null,fieldErrors:{}};this.nostrProfileFormState=n;try{let{data:n,response:r}=await qe({accountId:t.accountId,headers:t.headers,values:e.values}),i=this.currentNostrForm(t);if(!i)return;if(!r.ok||n?.ok===!1||!n){this.nostrProfileFormState={...i,saving:!1,error:d(n?.error,D(`channels.nostr.notices.updateFailedStatus`,{status:String(r.status)})),success:null,fieldErrors:Ge(n?.details)};return}if(!n.persisted){this.nostrProfileFormState={...i,saving:!1,error:D(`channels.nostr.notices.publishFailed`),success:null};return}this.nostrProfileFormState={...i,saving:!1,error:null,success:D(`channels.nostr.notices.published`),fieldErrors:{},original:{...e.values}},await t.channels.refresh(!0)}catch(e){let n=this.currentNostrForm(t);if(!n)return;this.nostrProfileFormState={...n,saving:!1,error:un(e,D(`channels.nostr.notices.updateFailed`)),success:null}}}async importNostrProfile(){let e=this.nostrProfileFormState;if(!e||e.importing||e.saving)return;let t=this.beginNostrOperation();if(t){this.nostrProfileFormState={...e,importing:!0,error:null,success:null};try{let{data:e,response:n}=await Je({accountId:t.accountId,headers:t.headers}),r=this.currentNostrForm(t);if(!r)return;if(!n.ok||e?.ok===!1||!e){this.nostrProfileFormState={...r,importing:!1,error:d(e?.error,D(`channels.nostr.notices.importFailedStatus`,{status:String(n.status)})),success:null};return}let i=e.merged??e.imported??null,a=i?{...r.values,...i}:r.values;this.nostrProfileFormState={...r,importing:!1,values:a,error:null,success:e.saved?D(`channels.nostr.notices.importedFromRelays`):D(`channels.nostr.notices.imported`),showAdvanced:!!(a.banner||a.website||a.nip05||a.lud16)},e.saved&&await t.channels.refresh(!0)}catch(e){let n=this.currentNostrForm(t);if(!n)return;this.nostrProfileFormState={...n,importing:!1,error:un(e,D(`channels.nostr.notices.importFailed`)),success:null}}}}reconcilePairingFilter(e){if(!e||!this.pairingChannelFilter)return;let t=e.accounts.filter(e=>e.channel===this.pairingChannelFilter);if(t.length===0){this.pairingChannelFilter=null,this.pairingAccountFilter=null;return}this.pairingAccountFilter&&!t.some(e=>e.accountId===this.pairingAccountFilter)&&(this.pairingAccountFilter=null)}setPairingFilter(e,t){this.pairingChannelFilter=e,this.pairingAccountFilter=e?t:null}reviewPairingAccount(e,t){this.selectedChannel=null,this.setPairingFilter(e,t),this.updateComplete.then(()=>{this.renderRoot.querySelector(`#channels-pairing-requests`)?.scrollIntoView({behavior:Se(),block:`start`})})}openPairingPrompt(e,t){this.context.channels.state.pairingBusyRequestId||(this.pairingNotice=null,this.pairingPrompt={kind:e,request:t,notify:!1,bootstrapCommandOwner:!1})}patchPairingPrompt(e){this.pairingPrompt&&={...this.pairingPrompt,...e}}async confirmPairingPrompt(){let e=this.pairingPrompt;if(!e)return;if(e.kind===`dismiss`){await this.context.channels.dismissPairing({channel:e.request.channel,accountId:e.request.accountId,requestId:e.request.requestId})&&this.pairingPrompt===e&&(this.pairingPrompt=null,this.pairingNotice=D(`channels.pairing.dismissedNotice`));return}let t=await this.context.channels.approvePairing({channel:e.request.channel,accountId:e.request.accountId,requestId:e.request.requestId,notify:e.notify,bootstrapCommandOwner:e.bootstrapCommandOwner});!t||this.pairingPrompt!==e||(this.pairingPrompt=null,this.pairingNotice=t.notification===`failed`&&t.commandOwnerBootstrap===`unavailable`?D(`channels.pairing.approvedFollowupsFailedNotice`):t.commandOwnerBootstrap===`unavailable`?D(`channels.pairing.approvedOwnerFailedNotice`):t.notification===`failed`?D(`channels.pairing.approvedNotificationFailedNotice`):t.commandOwnerBootstrap===`configured`?D(`channels.pairing.approvedOwnerNotice`):D(`channels.pairing.approvedNotice`))}render(){let e=this.context,t=e.channels.state,n=e.runtimeConfig.state,r=e.gateway.snapshot.hello?.auth??null,i=w(r),a=ce(r);return S`
      <section class="content-header">
        <div>
          <div class="page-title">${ae(`channels`)}</div>
          <div class="page-subtitle">
            ${le(`channels`)} ${Te(fn)}
          </div>
        </div>
      </section>
      ${Pe(Vt({connected:t.connected,loading:t.channelsLoading,snapshot:t.channelsSnapshot,lastError:t.channelsError,lastSuccessAt:t.channelsLastSuccess,pairingLoading:t.pairingLoading,pairingSnapshot:t.pairingSnapshot,pairingError:t.pairingError,pairingLastSuccessAt:t.pairingLastSuccess,pairingBusyRequestId:t.pairingBusyRequestId,pairingChannelFilter:this.pairingChannelFilter,pairingAccountFilter:this.pairingAccountFilter,pairingPrompt:this.pairingPrompt,pairingNotice:this.pairingNotice,canManagePairing:i,canAdmin:a,whatsappMessage:t.whatsappLoginMessage,whatsappQrDataUrl:t.whatsappLoginQrDataUrl,whatsappConnected:t.whatsappLoginConnected,whatsappBusy:t.whatsappBusy,configSchema:n.configSchema,configSchemaLoading:n.configSchemaLoading,configForm:n.configForm,configUiHints:n.configUiHints,configSaving:n.configSaving,configError:n.lastError,configFormDirty:n.configFormDirty,showAdvancedSettings:this.showAdvancedSettings,nostrProfileFormState:this.nostrProfileFormState,nostrProfileAccountId:this.nostrProfileAccountId,selectedChannel:this.selectedChannel,wizard:this.wizardHost.state,wizardMultiselect:this.wizardHost.multiselect,wizardTextValue:this.wizardHost.textValue,wizardSecretVisible:this.wizardHost.secretVisible,setupBlockedByDirtyConfig:this.wizardHost.blockedByDirtyConfig,onShowDetail:e=>{this.selectedChannel=e},onCloseDetail:()=>{this.selectedChannel=null},onStartSetup:e=>{a&&this.wizardHost.startSetup(e)},onWizardAnswer:e=>this.wizardHost.answer(e),onWizardToggleMultiselect:e=>this.wizardHost.toggleMultiselect(e),onWizardTextInput:e=>this.wizardHost.setTextValue(e),onWizardToggleSecretVisibility:()=>this.wizardHost.toggleSecretVisibility(),onWizardClose:()=>this.wizardHost.close(),onRefresh:t=>void e.channels.refresh(t),onPairingRefresh:()=>void e.channels.refreshPairing(),onPairingFilterChange:(e,t)=>this.setPairingFilter(e,t),onPairingReviewAccount:(e,t)=>this.reviewPairingAccount(e,t),onPairingApprove:e=>this.openPairingPrompt(`approve`,e),onPairingDismiss:e=>this.openPairingPrompt(`dismiss`,e),onPairingPromptChange:e=>this.patchPairingPrompt(e),onPairingPromptCancel:()=>{this.pairingPrompt=null},onPairingPromptConfirm:()=>void this.confirmPairingPrompt(),onWhatsAppStart:t=>void e.channels.startWhatsApp(t,this.wizardHost.whatsappAccountId),onWhatsAppWait:()=>void e.channels.waitWhatsApp(this.wizardHost.whatsappAccountId),onWhatsAppLogout:()=>void this.confirmWhatsAppLogout(),onShowAdvancedSettings:e=>this.setShowAdvancedSettings(e),onConfigPatch:(t,n)=>e.runtimeConfig.patchForm(t,n),onConfigSave:()=>void this.saveChannelConfig(),onConfigReload:()=>void this.reloadChannelConfig(),onNostrProfileEdit:(e,t)=>this.editNostrProfile(e,t),onNostrProfileCancel:()=>this.cancelNostrProfile(),onNostrProfileFieldChange:(e,t)=>this.changeNostrProfileField(e,t),onNostrProfileSave:()=>void this.saveNostrProfile(),onNostrProfileImport:()=>void this.importNostrProfile(),onNostrProfileToggleAdvanced:()=>this.toggleNostrProfileAdvanced()}))}
    `}},n([be({context:he,subscribe:!0})],Q.prototype,`context`,void 0),n([C()],Q.prototype,`nostrProfileFormState`,void 0),n([C()],Q.prototype,`nostrProfileAccountId`,void 0),n([C()],Q.prototype,`selectedChannel`,void 0),n([C()],Q.prototype,`pairingChannelFilter`,void 0),n([C()],Q.prototype,`pairingAccountFilter`,void 0),n([C()],Q.prototype,`pairingPrompt`,void 0),n([C()],Q.prototype,`pairingNotice`,void 0),n([C()],Q.prototype,`showAdvancedSettings`,void 0),customElements.get(`openclaw-channels-page`)||customElements.define(`openclaw-channels-page`,Q)})))()}$();
//# sourceMappingURL=channels-page-Dq_i1XSG.js.map