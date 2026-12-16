import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Yt as t,or as n}from"./control-ui-foundation-M1OpanaA.js";import{b as r,fl as i,fs as a,ul as o,us as s,w as c}from"./control-ui-core-D2lsfrpx.js";import{G as l,K as u,Q as d,Y as f,h as ee,it as p,m as te}from"./lit-runtime-CHxyeUhy.js";import{En as ne,_ as m,fn as h,g}from"./control-ui-core-Dt2sK6xA.js";import{$t as _,Kt as v,Zt as y,cn as b,on as x,rn as S,rt as re}from"./control-ui-core-BgobXtG8.js";import{Hr as ie,Vr as ae}from"./control-ui-boot-shared-B3N5J7_O.js";import{a as oe,n as se,r as ce}from"./gateway-runtime-B3Pn-lFn.js";import{At as C,Dt as le,Et as w,Ft as ue,It as T,Nt as E,_n as D,gn as O,zt as k}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as A,t as j}from"./settings-workspace-BrhS_ik_.js";import{n as M,t as N}from"./gateway-page-controller-5V_f4InG.js";var P;function F(){return(F=e((()=>{t(),P=/^[A-Z][A-Z0-9_]{0,127}$/})))()}function I(e){return L.test(e)}var L;function R(){return(R=e((()=>{L=/_?(API_KEY|TOKEN|PASSWORD|PRIVATE_KEY|SECRET)$/i})))()}function z(e){let t={},n=e.replace(/\r\n?/gu,`
`);B.lastIndex=0;let r;for(;(r=B.exec(n))!==null;){let e=r[1];if(!e)continue;let n=(r[2]??``).trim(),i=n[0];n=n.replace(/^(['"`])([\s\S]*)\1$/gmu,`$2`),i===`"`&&(n=n.replace(/\\n/gu,`
`).replace(/\\r/gu,`\r`)),t[e]=n}return t}var B;function V(){return(V=e((()=>{B=/^\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?$/gmu})))()}function H(e={}){return{client:e.client??null,connected:e.connected??!1,entries:[],loaded:!1,loading:!1,busy:!1,error:null}}async function U(e){return(await e.request(`secrets.store.list`,{})).entries}async function W(e){let t=e.client;if(!t||!e.connected||e.loading)return!1;e.loading=!0,e.error=null;try{let n=await U(t);return e.client===t&&e.connected?(e.entries=n,e.loaded=!0,!0):!1}catch(n){return e.client===t&&(e.error=s(n)),!1}finally{e.client===t&&(e.loading=!1)}}async function G(e,t){let n=e.client;if(!n||!e.connected||e.busy)return null;e.busy=!0,e.error=null;let r=null,i;try{r=await t(n)}catch(e){i=e}try{let t=await U(n);e.client===n&&e.connected&&(e.entries=t,e.loaded=!0)}catch(e){i??=e}finally{e.client===n&&(e.busy=!1,e.error=i?s(i):null)}return i?null:r}function de(e,t){return G(e,e=>e.request(`secrets.store.set`,{name:t.name,value:t.value,kind:t.kind,...t.kind===`secret`?{allowedHosts:t.allowedHosts.split(/[\s,]+/u).map(e=>e.trim()).filter(Boolean)}:{}}))}function fe(e,t){return G(e,e=>e.request(`secrets.store.delete`,{name:t}))}function pe(e,t){let n=z(e),r=Object.keys(n).filter(e=>!P.test(e));return{entries:Object.entries(n).map(([e,n])=>({name:e,value:n,kind:t&&I(e)?`secret`:`env`})),invalidNames:r}}async function me(e,t){let n=e.client;if(!n||!e.connected||e.busy||t.length===0)return null;e.busy=!0,e.error=null;let r=0,i=0,a;try{for(let a of t){let t=await n.request(`secrets.store.set`,a);r+=1,i=Math.max(i,t.warningCount??0);let o=await U(n);e.client===n&&e.connected&&(e.entries=o,e.loaded=!0)}}catch(e){a=Error(b(`secretsStore.partial`,{saved:String(r),total:String(t.length),error:s(e)}))}try{if(a){let t=await U(n);e.client===n&&e.connected&&(e.entries=t,e.loaded=!0)}}catch(e){a??=e}finally{e.client===n&&(e.busy=!1,e.error=a?s(a):null)}return a?null:{saved:r,warningCount:i}}function K(){return(K=e((()=>{F(),R(),V(),S(),a()})))()}function he(e){let t=r(e.updatedAtMs,{fallback:b(`common.unknown`)});return e.updatedBy?b(`secretsStore.by`,{time:t,name:e.updatedBy}):t}function ge(e,t){return!e.canSet&&!e.canDelete?f``:f`
    <wa-dropdown
      class="secrets-store__menu"
      placement="bottom-end"
      @wa-select=${n=>{n.detail.item.value===`edit`&&e.canSet?e.onOpenEdit(t):n.detail.item.value===`delete`&&e.canDelete&&e.onDelete(t)}}
    >
      <button
        slot="trigger"
        type="button"
        class="btn btn--sm btn--ghost secrets-store__menu-trigger"
        aria-label=${`${b(`secretsStore.actions`)}: ${t.name}`}
        title=${b(`secretsStore.actions`)}
        ?disabled=${e.busy}
      >
        ${y(`moreHorizontal`)}
      </button>
      ${e.canSet?f`<wa-dropdown-item value="edit">${b(`secretsStore.edit`)}</wa-dropdown-item>`:u}
      ${e.canDelete?f`<wa-dropdown-item value="delete" variant="danger"
            >${b(`common.delete`)}</wa-dropdown-item
          >`:u}
    </wa-dropdown>
  `}function _e(e){return e.canList?e.loading&&!e.entries.length?E():e.entries.length?f`
    <div class="secrets-store__table-wrap">
      <table class="secrets-store__table">
        <thead>
          <tr>
            <th scope="col">${b(`secretsStore.name`)}</th>
            <th scope="col">${b(`secretsStore.access`)}</th>
            <th scope="col">${b(`secretsStore.value`)}</th>
            <th scope="col">${b(`secretsStore.allowedHosts`)}</th>
            <th scope="col">${b(`secretsStore.updated`)}</th>
            <th scope="col" class="secrets-store__actions-heading">
              <span class="settings-control__sr-label">${b(`secretsStore.actions`)}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          ${ee(e.entries,e=>e.name,t=>f`
              <tr tabindex="0" aria-label=${t.name}>
                <td><code class="secrets-store__name">${t.name}</code></td>
                <td>
                  <span class="secrets-store__mode secrets-store__mode--${t.kind}"
                    >${b(t.kind===`secret`?`secretsStore.protectedSecret`:`secretsStore.agentReadable`)}</span
                  >
                </td>
                <td>
                  <span
                    class="secrets-store__value ${t.kind===`secret`?`secrets-store__value--secret`:``}"
                    title=${t.kind===`env`?t.value:u}
                    >${t.kind===`env`?t.value:Y}</span
                  >
                </td>
                <td>
                  <span class="secrets-store__hosts">
                    ${t.kind===`secret`&&(t.allowedHosts?.length??0)>0?t.allowedHosts?.join(`, `):b(`secretsStore.noAllowedHosts`)}
                  </span>
                </td>
                <td>
                  <time
                    class="secrets-store__updated"
                    datetime=${new Date(t.updatedAtMs).toISOString()}
                    title=${new Intl.DateTimeFormat(x.getLocale(),{dateStyle:`medium`,timeStyle:`short`}).format(new Date(t.updatedAtMs))}
                    >${he(t)}</time
                  >
                </td>
                <td class="secrets-store__actions-cell">${ge(e,t)}</td>
              </tr>
            `)}
        </tbody>
      </table>
    </div>
  `:f`
      <div class="secrets-store__empty">
        ${C(b(`tabs.secrets`))} ${le(J,b(`common.docs`))}
      </div>
    `:C(b(`secretsStore.unavail`))}function ve(e){if(!e.dialogMode)return u;let t=e.dialogMode===`edit`;return f`
    <openclaw-modal-dialog
      label=${b(t?`secretsStore.edit`:`secretsStore.add`)}
      description=${b(`secretsStore.hint`)}
      @modal-cancel=${e.onCloseDialog}
    >
      <form
        class="secrets-store-dialog"
        aria-busy=${e.busy?`true`:`false`}
        @submit=${t=>{t.preventDefault(),e.onSubmitDraft()}}
      >
        <div class="secrets-store-dialog__header">
          <h2>${b(t?`secretsStore.edit`:`secretsStore.add`)}</h2>
        </div>
        <label class="secrets-store-field">
          <span>${b(`secretsStore.name`)}</span>
          <input
            class="settings-input mono"
            name="name"
            autocomplete="off"
            spellcheck="false"
            autofocus
            ?readonly=${t}
            ?disabled=${e.busy}
            .value=${e.draft.name}
            @input=${t=>e.onDraftNameChange(t.currentTarget.value)}
          />
        </label>
        <label class="secrets-store-field">
          <span>${b(`secretsStore.value`)}</span>
          <textarea
            class="settings-input secrets-store-dialog__value"
            name="value"
            autocomplete="off"
            spellcheck="false"
            ?disabled=${e.busy}
            .value=${e.draft.value}
            @input=${t=>e.onDraftValueChange(t.currentTarget.value)}
          ></textarea>
        </label>
        <fieldset class="secrets-store-modes">
          <legend>${b(`secretsStore.accessMode`)}</legend>
          <label
            class="secrets-store-mode ${e.draft.kind===`secret`?`secrets-store-mode--selected`:``}"
          >
            <input
              type="radio"
              name="access-mode"
              value="secret"
              .checked=${e.draft.kind===`secret`}
              ?disabled=${e.busy}
              @change=${()=>e.onDraftKindChange(`secret`)}
            />
            <span>
              <strong>${b(`secretsStore.protectedSecret`)}</strong>
              <small>${b(`secretsStore.protectedSecretHint`)}</small>
            </span>
          </label>
          <label
            class="secrets-store-mode ${e.draft.kind===`env`?`secrets-store-mode--selected secrets-store-mode--risk`:``}"
          >
            <input
              type="radio"
              name="access-mode"
              value="env"
              .checked=${e.draft.kind===`env`}
              ?disabled=${e.busy}
              @change=${()=>e.onDraftKindChange(`env`)}
            />
            <span>
              <strong>${b(`secretsStore.agentReadable`)}</strong>
              <small>${b(`secretsStore.agentReadableHint`)}</small>
            </span>
          </label>
        </fieldset>
        ${e.draft.kind===`secret`?f`
              <label class="secrets-store-field">
                <span>${b(`secretsStore.allowedHosts`)}</span>
                <textarea
                  class="settings-input secrets-store-dialog__hosts mono"
                  name="allowed-hosts"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder=${b(`secretsStore.allowedHostsPlaceholder`)}
                  ?disabled=${e.busy}
                  .value=${e.draft.allowedHosts}
                  @input=${t=>e.onDraftAllowedHostsChange(t.currentTarget.value)}
                ></textarea>
                <small>${b(`secretsStore.allowedHostsHint`)}</small>
              </label>
            `:u}
        ${e.formError?f`<div class="callout danger" role="alert">${e.formError}</div>`:u}
        <div class="secrets-store-dialog__actions">
          <button class="btn primary" type="submit" ?disabled=${e.busy}>
            ${e.busy?b(`common.saving`):b(`common.save`)}
          </button>
          <button class="btn" type="button" ?disabled=${e.busy} @click=${e.onCloseDialog}>
            ${b(`common.cancel`)}
          </button>
        </div>
      </form>
    </openclaw-modal-dialog>
  `}function ye(e){return e.bulkOpen?f`
    <openclaw-modal-dialog label=${b(`secretsStore.bulk`)} @modal-cancel=${e.onCloseBulk}>
      <form
        class="secrets-store-dialog"
        aria-busy=${e.busy?`true`:`false`}
        @submit=${t=>{t.preventDefault(),e.onSubmitBulk()}}
      >
        <div class="secrets-store-dialog__header">
          <h2>${b(`secretsStore.bulk`)}</h2>
        </div>
        <label class="secrets-store-field">
          <span>${b(`secretsStore.value`)}</span>
          <textarea
            class="settings-input secrets-store-dialog__bulk"
            name="bulk-values"
            autocomplete="off"
            spellcheck="false"
            autofocus
            ?disabled=${e.busy}
            .value=${e.bulkRaw}
            @input=${t=>e.onBulkRawChange(t.currentTarget.value)}
          ></textarea>
        </label>
        <div class="secrets-store-bulk__summary" aria-live="polite">
          ${b(e.bulkSecretCount===1?`secretsStore.detectedOne`:`secretsStore.detected`,{count:String(e.bulkSecretCount)})}
        </div>
        <label class="secrets-store-checkbox">
          <input
            type="checkbox"
            .checked=${e.bulkAutoDetect}
            ?disabled=${e.busy}
            @change=${t=>e.onBulkAutoDetectChange(t.currentTarget.checked)}
          />
          <span>
            <strong>${b(`secretsStore.detect`)}</strong>
          </span>
        </label>
        ${e.bulkInvalidNames.length?f`<div class="callout danger" role="alert">
              ${b(`secretsStore.badName`)} ${e.bulkInvalidNames.join(`, `)}
            </div>`:u}
        ${e.formError?f`<div class="callout danger" role="alert">${e.formError}</div>`:u}
        <div class="secrets-store-dialog__actions">
          <button
            class="btn primary"
            type="submit"
            ?disabled=${e.busy||!e.bulkEntryCount||e.bulkInvalidNames.length>0}
          >
            ${e.busy?b(`common.saving`):b(`common.save`)}
          </button>
          <button class="btn" type="button" ?disabled=${e.busy} @click=${e.onCloseBulk}>
            ${b(`common.cancel`)}
          </button>
        </div>
      </form>
    </openclaw-modal-dialog>
  `:u}function q(e){let t=e.canSet?f`
        <button
          class="btn btn--sm"
          type="button"
          ?disabled=${e.busy}
          @click=${e.onOpenBulk}
        >
          ${b(`secretsStore.bulk`)}
        </button>
        <button
          class="btn btn--sm primary"
          type="button"
          ?disabled=${e.busy}
          @click=${e.onOpenAdd}
        >
          ${y(`plus`)} ${b(`secretsStore.add`)}
        </button>
      `:void 0;return f`
    ${ue(f`
        ${e.error?f`<div class="callout danger secrets-store__message" role="alert">
              <span>${e.error}</span>
              ${e.canList?f`<button class="btn btn--sm" type="button" @click=${e.onRefresh}>
                    ${b(`common.retry`)}
                  </button>`:u}
            </div>`:u}
        ${e.notice?f`<div
              class="callout success secrets-store__message"
              role="status"
              aria-live="polite"
            >
              ${e.notice}
            </div>`:u}
        ${k({title:b(`tabs.secrets`),actions:t,count:e.entries.length},_e(e))}
      `,{wide:!0})}
    ${ve(e)} ${ye(e)}
  `}var J,Y;function X(){return(X=e((()=>{l(),te(),_(),v(),w(),re(),S(),c(),J=`https://docs.openclaw.ai/gateway/secrets#shared-secret-store`,Y=`••••••••`})))()}var Z,Q;function $(){return($=e((()=>{ie(),l(),d(),F(),R(),h(),m(),O(),w(),j(),S(),ce(),K(),M(),i(),X(),Z=65536,Q=class extends o{constructor(...e){super(...e),this.store=H(),this.dialogMode=null,this.draft={name:``,value:``,kind:`env`,allowedHosts:``},this.secretKindOverridden=!1,this.bulkOpen=!1,this.bulkRaw=``,this.bulkAutoDetect=!0,this.formError=null,this.notice=null,this.gateway=new N(this,{getGateway:()=>this.context?.gateway,invalidateRequests:e=>this.resetGatewayState(e.snapshot),onSnapshot:e=>{e.initial&&this.resetGatewayState(e.snapshot)},ensureInitialData:()=>this.ensureInitialData()})}resetGatewayState(e){this.store=H({client:e?.client??null,connected:e?.phase===`connected`}),this.dialogMode=null,this.bulkOpen=!1,this.formError=null,this.notice=null}get canList(){return this.canCall(`secrets.store.list`)}get canSet(){return this.canCall(`secrets.store.set`)}get canDelete(){return this.canCall(`secrets.store.delete`)}canCall(e){return oe(this.gateway.snapshot??{},e)===!0&&se(this.gateway.snapshot,e,`operator.admin`)}ensureInitialData(){this.canList&&!this.store.loaded&&!this.store.loading&&this.runStoreTask(e=>W(e))}async runStoreTask(e){let t=this.store;try{let n=e(t);return this.requestUpdate(),await n}finally{this.store===t&&this.requestUpdate()}}refresh(){this.canList&&this.runStoreTask(e=>W(e))}openAdd(){this.canSet&&(this.notice=null,this.formError=null,this.secretKindOverridden=!1,this.draft={name:``,value:``,kind:`env`,allowedHosts:``},this.dialogMode=`add`)}openEdit(e){this.canSet&&(this.notice=null,this.formError=null,this.secretKindOverridden=!0,this.draft={name:e.name,value:e.kind===`env`?e.value:``,kind:e.kind,allowedHosts:e.kind===`secret`?(e.allowedHosts??[]).join(`
`):``},this.dialogMode=`edit`)}closeDialog(){this.store.busy||(this.dialogMode=null,this.formError=null)}patchDraft(e){this.draft={...this.draft,...e},this.formError=null}changeDraftName(e){let t=e.toUpperCase();this.patchDraft({name:t,...this.secretKindOverridden?{}:{kind:I(t)?`secret`:`env`}})}validateValue(e,t){return t===`secret`&&e.length===0?b(`secretsStore.required`):new TextEncoder().encode(e).byteLength>Z?b(`secretsStore.tooLarge`):null}validateDraft(){return P.test(this.draft.name)?this.validateValue(this.draft.value,this.draft.kind):b(`secretsStore.badName`)}submitDraft(){if(!this.canSet||!this.dialogMode)return;let e=this.validateDraft();if(e){this.formError=e;return}let t={...this.draft};this.runStoreTask(async e=>{let n=await de(e,t);if(this.store!==e)return;if(!n){this.formError=e.error;return}this.dialogMode=null,this.formError=null;let r=b(t.kind===`secret`?`secretsStore.savedProtected`:`secretsStore.savedReadable`,{name:t.name});this.notice=n.warningCount?`${r} ${b(`secretsStore.warnings`,{count:String(n.warningCount)})}`:r})}openBulk(){this.canSet&&(this.notice=null,this.formError=null,this.bulkRaw=``,this.bulkAutoDetect=!0,this.bulkOpen=!0)}closeBulk(){this.store.busy||(this.bulkOpen=!1,this.formError=null)}get bulkParsed(){return pe(this.bulkRaw,this.bulkAutoDetect)}submitBulk(){if(!this.canSet||!this.bulkOpen)return;let e=this.bulkParsed;if(e.invalidNames.length>0){this.formError=`${b(`secretsStore.badName`)} ${e.invalidNames.join(`, `)}`;return}if(e.entries.length===0){this.formError=b(`secretsStore.required`);return}for(let t of e.entries){let e=this.validateValue(t.value,t.kind);if(e){this.formError=`${t.name}: ${e}`;return}}this.runStoreTask(async t=>{let n=await me(t,e.entries);if(this.store!==t)return;if(!n){this.formError=t.error;return}this.bulkOpen=!1,this.formError=null;let r=b(`secretsStore.savedMany`,{count:String(n.saved),protected:String(e.entries.filter(e=>e.kind===`secret`).length),readable:String(e.entries.filter(e=>e.kind===`env`).length)});this.notice=n.warningCount?`${r} ${b(`secretsStore.warnings`,{count:String(n.warningCount)})}`:r})}async removeEntry(e){let t=this.context.gateway,n=this.store.client;if(!(!n||!this.canDelete||!await D({title:b(`common.delete`),message:b(`secretsStore.confirmDelete`,{name:e.name}),confirmLabel:b(`common.delete`),danger:!0}))){if(this.notice=null,this.context.gateway!==t||this.store.client!==n||!this.canDelete){this.store.error=b(`secretsStore.deleteFailed`),this.requestUpdate();return}await this.runStoreTask(async t=>{await fe(t,e.name)&&this.store===t&&(this.notice=b(`secretsStore.deleted`,{name:e.name}))})}}render(){let e=this.bulkParsed,t=q({entries:this.store.entries,loading:this.store.loading,busy:this.store.busy,error:this.store.error,notice:this.notice,canList:this.canList,canSet:this.canSet,canDelete:this.canDelete,dialogMode:this.dialogMode,draft:this.draft,formError:this.formError,bulkOpen:this.bulkOpen,bulkRaw:this.bulkRaw,bulkAutoDetect:this.bulkAutoDetect,bulkSecretCount:e.entries.filter(e=>e.kind===`secret`).length,bulkEntryCount:e.entries.length,bulkInvalidNames:e.invalidNames,onRefresh:()=>this.refresh(),onOpenAdd:()=>this.openAdd(),onOpenEdit:e=>this.openEdit(e),onCloseDialog:()=>this.closeDialog(),onDraftNameChange:e=>this.changeDraftName(e),onDraftValueChange:e=>this.patchDraft({value:e}),onDraftAllowedHostsChange:e=>this.patchDraft({allowedHosts:e}),onDraftKindChange:e=>{this.secretKindOverridden=!0,this.patchDraft({kind:e})},onSubmitDraft:()=>this.submitDraft(),onOpenBulk:()=>this.openBulk(),onCloseBulk:()=>this.closeBulk(),onBulkRawChange:e=>{this.bulkRaw=e,this.formError=null},onBulkAutoDetectChange:e=>{this.bulkAutoDetect=e,this.formError=null},onSubmitBulk:()=>this.submitBulk(),onDelete:e=>void this.removeEntry(e)});return f`
      ${T({title:ne(`secrets`),subtitle:b(`secretsStore.hint`)})}
      ${A(t)}
    `}},n([ae({context:g,subscribe:!0})],Q.prototype,`context`,void 0),n([p()],Q.prototype,`store`,void 0),n([p()],Q.prototype,`dialogMode`,void 0),n([p()],Q.prototype,`draft`,void 0),n([p()],Q.prototype,`secretKindOverridden`,void 0),n([p()],Q.prototype,`bulkOpen`,void 0),n([p()],Q.prototype,`bulkRaw`,void 0),n([p()],Q.prototype,`bulkAutoDetect`,void 0),n([p()],Q.prototype,`formError`,void 0),n([p()],Q.prototype,`notice`,void 0),customElements.get(`openclaw-secrets-page`)||customElements.define(`openclaw-secrets-page`,Q)})))()}$();
//# sourceMappingURL=secrets-page-Bnzc2AZg.js.map