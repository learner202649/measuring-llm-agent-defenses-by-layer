import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{$i as t,Bi as n,Bn as r,Ji as i,Qi as a,R as o,Un as s,Vn as c,qn as l,wr as u,z as d}from"./control-ui-foundation-d1y4LnnY.js";import{Ao as f,As as p,Bi as m,Bn as ee,E as te,Fa as ne,Hi as re,J as ie,Ji as ae,Ki as oe,O as se,Sc as ce,T as le,Vi as ue,Vs as de,Wi as fe,Xs as pe,b as me,bc as he,cr as ge,dt as _e,ft as ve,j as ye,k as h,ko as be,lr as xe,pt as Se,qi as Ce,ut as we,w as Te,ya as Ee,yc as De,za as Oe,zn as ke}from"./control-ui-core-BnCPqFJ7.js";import{$ as Ae,K as g,X as _,at as v,q as y,st as je}from"./lit-runtime-dH9gvwEm.js";import{F as Me,Gn as b,J as Ne,Kn as x,Rn as Pe,Yn as S,Z as Fe,_ as Ie,_n as Le,cn as Re,g as ze,jn as Be,nr as C,sn as Ve}from"./control-ui-core-CeSicYN4.js";import{Gt as w,Wt as T,Yt as E,an as He,en as D,in as Ue}from"./control-ui-core-BYMQQWQR.js";import{a as We,n as Ge,r as Ke}from"./gateway-runtime-DhIa1fVQ.js";import{zi as qe}from"./control-ui-boot-shared-CNL2TFQa.js";import{$ as Je,L as Ye,Q as Xe}from"./control-ui-boot-chat-Bc_dIlAg.js";import{As as Ze,Ms as O,Ps as Qe,ks as $e}from"./control-ui-boot-shared-CjCW-XR-.js";import{A as et,j as tt}from"./control-ui-boot-shared-DM4RtLhU.js";import{n as nt,t as rt}from"./stream-auto-follow-controller-DQpG-yCd.js";import{_ as it}from"./control-ui-boot-new-CEb1JGbU.js";import{n as at,t as ot}from"./hub-tabs-BD7SyQJB.js";import{n as st,t as ct}from"./settings-workspace-oLpg-AL0.js";function lt(e){return e===`24h`||e===`7d`||e===`30d`||e===`all`}function k(e){return e?.trim()||void 0}function ut(e,t){let n=new URLSearchParams(e),r=n.get(`time`);return{personId:t??k(n.get(`person`))??null,query:n.get(`q`)?.trim()??``,time:lt(r)?r:j}}function dt(e,t=``,n){let r=new URLSearchParams;e.time!==j&&r.set(`time`,e.time),e.query&&r.set(`q`,e.query);let i=r.toString(),a=i?`?${i}`:``;return{pathname:e.personId?x(e.personId,t,n).pathname:C(`activity`,t),search:a}}function ft(e,t,n,r){let i=new URLSearchParams(e.search),a=b(e.pathname,r),o=(a??i.get(`person`))?.replaceAll(`-`,``),s=o&&/^[0-9a-f]{8,32}$/.test(o)&&t.replaceAll(`-`,``).startsWith(o)?o.length:32,c=a&&!n?e.pathname:x(t,r,n,s).pathname;i.delete(Pe);let l=i.toString(),u=l?`?${l}`:``;return c===e.pathname&&u===e.search?null:{pathname:c,search:u,hash:e.hash}}function A(e){return e.lastActivityAt??e.updatedAt??e.createdAt??0}function pt(e,t){return A(t)-A(e)||(e.key<t.key?-1:+(e.key>t.key))}function mt(e){let t=e.owner?.actor??e.createdActor,n=k(e.agentId),{resourceBasePath:r}=ve();return{id:k(t?.id)??n??`system`,name:k(t?.label)??n,avatarUrl:t?k(t.avatarUrl):n?et(`agentAvatar`,r,n):void 0,watchedSessions:[]}}function ht(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function gt(e){let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime()}function _t(e){let t=e?.sessions??[],n=(e?.people??[]).map(e=>({id:e.identity.id,name:e.label,avatarUrl:e.avatarUrl,watchedSessions:[],count:e.sessionCount})),r=new Map;for(let e of t){let t=A(e),n=t>0?ht(t):`unknown`,i=r.get(n);i?i.push(e):r.set(n,[e])}return{days:[...r.entries()].map(([e,t])=>({key:e,timestamp:e===`unknown`?null:gt(A(t[0])),sessions:t})),matchedCount:e?.totalCount??t.length,people:n,sessions:t,timeCount:e?.peopleSessionCount??t.length}}function vt(e,t){let n=new Set(e.watchedSessions);return t.filter(e=>n.has(e.key)).toSorted(pt)}var yt,j;function M(){return(M=e((()=>{tt(),S(),_e(),yt=[`24h`,`7d`,`30d`,`all`],j=`7d`})))()}function bt(e,t){let n=`?view=run&${e.kind}=${encodeURIComponent(e.id)}`;return t&&(n+=`&receipt=${encodeURIComponent(t.id)}`,t.decisionCursor&&(n+=`&decision=${encodeURIComponent(t.decisionCursor)}`)),n}function N(e,t,n){return`${C(`activity`,t)}${bt(e,n)}`}function xt(e,t){return N({kind:`run`,id:e},t)}function St(e,t){let n=new URLSearchParams(e);if(n.get(`view`)===`live`)return{mode:`live`,selector:null};if(n.get(`view`)!==`run`)return{mode:`sessions`,filters:ut(e,t),selector:null};let r=n.get(`execution`),i=n.get(`receipt`)?.trim()||null,a=i&&n.get(`decision`)?.trim()||null;if(r?.trim())return{mode:`run`,selector:{kind:`execution`,id:r},selectorId:i,decisionCursor:a};let o=n.get(`run`);return{mode:`run`,selector:o?.trim()?{kind:`run`,id:o}:null,selectorId:i,decisionCursor:a}}function Ct(e,t){return new Map(e.map(e=>[e.selectorId,t]))}function wt(e,t){if(e.identity.state!==`present`||t.identity.state!==`present`||e.run.executionId!==t.run.executionId||e.identity.context.contextId!==t.identity.context.contextId)return null;let n=new Map(e.decisionDisplays.map(e=>[e.selectorId,e]));for(let e of t.decisionDisplays)n.set(e.selectorId,e);return{...t,decisionDisplays:[...n.values()]}}function Tt(e){let t=e.identity;return t.state===`present`?`present`:t.state===`ambiguous`?`ambiguous`:t.reasonCode===`run_not_found`||t.reasonCode===`execution_not_found`?`not-found`:t.reasonCode===`identity_context_corrupt`?`corrupt`:t.state===`unsupported`&&t.remediation.some(e=>e.code===`run_again_after_expiry`)?`expired`:t.state}function P(){return(P=e((()=>{S(),M()})))()}var F,I;function L(){return(L=e((()=>{He(),F={activity:{title:`Activity`,visibleCount:`{visible} of {total}`,search:`Search`,searchPlaceholder:`Filter by activity, summary, run, session`,filters:`Filters`,toolFilter:`Tool`,allTools:`All tools`,statusFilters:`Status filters`,autoFollow:`Auto-follow`,expandAll:`Expand all`,collapseAll:`Collapse all`,clear:`Clear`,empty:`No activity yet.`,emptyFiltered:`No activity matches these filters.`,argumentHiddenOne:`1 argument hidden`,argumentsHidden:`{count} arguments hidden`,streamLabel:`Agent activity entries`,toolCallId:`Tool call`,runId:`Run`,session:`Session`,outputTruncated:`Preview redacted and truncated.`,noOutputPreview:`No output preview.`,answerCandidate:{title:`Answer candidate`,itemId:`Item`,candidate:`Candidate answer`,superseded:`Superseded answer`,selected:`Selected answer`},status:{running:`Running`,done:`Done`,error:`Error`},runInspector:{activityView:`Activity view`,liveMode:`Live activity`,mode:`Run inspector`,intro:`Durable Gateway-backed identity evidence for one run. Reloading this page queries the Gateway again.`,bestEffortWarning:`Best-effort audit warning: this view is for operational diagnostics, not a lossless compliance record. Absence of evidence does not prove that an action or run did not occur.`,evidenceStateLabel:`Evidence state: {state}`,evidenceState:{present:`Present`,absent:`Absent`,unknown:`Unknown`,unsupported:`Unsupported`},coverageStatusLabel:`Inspection coverage: {state}`,coverage:{enforced:{label:`Enforced`,description:`A decision receipt proves identity-aware evaluation; it does not by itself mean the action was allowed.`},attributionOnly:{label:`Attribution only`,description:`Identity facts were recorded, but no identity-aware policy or grant evaluation is proven.`},unattributed:{label:`Unattributed`,description:`The supported path was observed without a usable invoker principal.`},unknown:{label:`Unknown`,description:`Expected evidence is missing, corrupt, expired unexpectedly, or unreadable.`},unsupported:{label:`Unsupported`,description:`This path has no Phase 0 identity evidence contract.`}},facts:{trustDomain:`Trust domain`,ingress:`Ingress`,invoker:`Invoker`,representedSubject:`Represented subject`,sponsor:`Sponsor`,agentPrincipal:`Agent principal`,agentDefinition:`Agent definition`,runtimeInstance:`Runtime instance`,applicableGrants:`Applicable grants`,applicableGrant:`Applicable grant {index}`,assuranceEvidence:`Assurance evidence`,assuranceEvidenceItem:`Assurance evidence {index}`,lineage:`Lineage`},values:{label:`Label`,kind:`Kind`,operation:`Operation`,principalReference:`Principal reference`,domainReference:`Domain reference`,owningBoundary:`Owning boundary`,sourceReference:`Source reference`,relationshipReference:`Relationship reference`,definitionReference:`Definition reference`,revisionReference:`Revision reference`,runtimeReference:`Runtime reference`,grantReference:`Grant reference`,strength:`Strength`,evidenceReference:`Evidence reference`,depth:`Depth`,parentRunReference:`Parent run reference`,parentExecutionReference:`Parent execution reference`,parentContextReference:`Parent context reference`,delegationReference:`Delegation reference`},reasons:{absent:`No {label} was recorded at the owning boundary.`,unknown:`The {label} was expected, but its evidence is unavailable or unreadable.`,unsupported:`This execution path does not provide {label} evidence.`,invokerAbsent:`The supported ingress boundary recorded no usable invoker principal.`,noGrants:`No applicable grants were recorded for this run.`,noAssurance:`No assurance evidence was recorded for this run.`,noLineage:`No parent or subagent lineage was recorded for this run.`},identityHeading:`Identity and authority`,missingEvidenceHeading:`Missing evidence`,noMissingEvidence:`No missing evidence was reported for this projection.`,nextStepsHeading:`Next steps`,decisions:{heading:`Decision receipts`,none:`No decision receipts were returned for this bounded page.`,returned:`Showing {count} retained decision receipts.`,listLabel:`Decision receipt list`,inspectLabel:`{summary}. Outcome: {outcome}. Evidence classification: {classification}.`,detailHeading:`Receipt detail`,requestedHeading:`What was requested`,outcomeHeading:`What happened`,outcomeLabel:`Outcome`,classificationLabel:`Evidence classification`,reasonLabel:`Recorded reason`,occurredAtLabel:`Recorded at`,ownerHeading:`Display provenance`,durableOwnerLabel:`Verified producer`,boundaryLabel:`Decision boundary`,ownerNote:`The Gateway exposes explanations only from a verified owning call path. Receipt-controlled explanations and next steps are hidden; the Control UI does not infer trust from receipt metadata.`,evidenceHeading:`Evidence limits`,contextFieldsLabel:`Context fields used`,noContextFields:`No context fields were recorded as used.`,policyCountLabel:`Policy references used`,grantCountLabel:`Grant references used`,notFoundTitle:`Receipt not found on this page`,notFoundDescription:`The selected receipt is not present in this retained page. Return to the first page or use a current receipt link.`,readOnly:`Decision receipts are read-only. This view cannot approve, edit, or repeat an action.`,more:`Additional decision receipts are available.`,loadMore:`Load more receipts`,loadingMore:`Loading receipts…`,loadMoreError:`More receipts could not be loaded. The receipts already shown remain unchanged.`,bounded:`Decision inspection is bounded to at most 50 records per request.`,outcomes:{allowed:`Allowed`,denied:`Denied`,notApplicable:`Not applicable`,unknown:`Unknown`}},diagnosticReason:`Diagnostic reason:`,diagnostic:{notFound:{title:`Run not found`,description:`No retained run or identity record matched this reference. Missing best-effort evidence does not prove that the run never occurred.`},expired:{title:`Identity evidence expired`,description:`The Gateway found the run, but its identity context is outside the 30-day retention window.`},corrupt:{title:`Identity evidence is corrupt`,description:`The Gateway found evidence for this run but could not validate the stored identity context.`},ambiguous:{title:`Multiple executions match this run`,description:`A run reference can correlate more than one execution. The inspector will not guess which execution you meant.`},unsupported:{title:`Identity evidence unsupported`,description:`The run is known, but this execution path did not retain a supported identity context.`},unknown:{title:`Identity evidence unknown`,description:`The path promises evidence, but the expected record is missing, unreadable, or otherwise unavailable.`}},candidates:{listLabel:`Matching executions`,recorded:`Recorded {date}`,executionReference:`Inspect execution`,more:`More matching executions exist beyond this bounded page.`,loadMore:`Load more executions`,loadingMore:`Loading executions…`,loadMoreError:`More executions could not be loaded. Try again.`},panels:{empty:{title:`No run selected`,description:`Open a link shaped like /activity?view=run&run=<run-id> to inspect durable identity evidence.`},waiting:{title:`Waiting for the Gateway`,description:`The durable projection will load when this browser reconnects.`},loading:{title:`Loading run inspection`,description:`Reading the Gateway's retained identity projection…`},disconnected:{title:`Gateway disconnected`,description:`Run identity is durable on the Gateway, but it cannot be read while this browser is disconnected.`},unauthorized:{title:`Operator read access required`,description:`This connection does not have operator.read, so retained run identity cannot be loaded.`},unsupported:{title:`Run inspection unsupported`,description:`This Gateway does not offer audit.run.inspect. Upgrade the Gateway, enable execution identity collection, and record a new run.`},error:{title:`Run inspection failed`,description:`The Gateway could not return this diagnostic projection. No identity facts were inferred from Live activity.`}},restart:`Restart inspection`,retry:`Retry inspection`}}},I=Object.assign(()=>{Ue.activity=F.activity},{catalog:F})})))()}function R(e){return e===`attribution-only`?`attributionOnly`:e}function z(e){return D(`activity.runInspector.coverage.${R(e)}.label`)}function B(e,t=!1,n){let r=_`<bdi
    class=${t?`run-inspector__ref mono`:`run-inspector__ref`}
    dir="ltr"
    >${e}</bdi
  >`;return n?_`<a href=${n}>${r}</a>`:r}function Et(e,t,n){return n===6?_`<h6 id=${t}>${e}</h6>`:_`<h3 id=${t}>${e}</h3>`}function V(e,t={}){let n=t.headingId??`run-inspector-missing-heading`;return _`
    <section class="run-inspector__section" aria-labelledby=${n}>
      ${Et(D(`activity.runInspector.missingEvidenceHeading`),n,t.headingLevel??3)}
      ${e.length===0?_`<p>${D(`activity.runInspector.noMissingEvidence`)}</p>`:_`<ul class="run-inspector__code-list">
              ${e.map(e=>_`<li>${B(e,!0)}</li>`)}
            </ul>`}
    </section>
  `}function Dt(e,t={}){if(e.length===0)return y;let n=t.headingId??`run-inspector-remediation-heading`;return _`
    <section class="run-inspector__section" aria-labelledby=${n}>
      ${Et(D(`activity.runInspector.nextStepsHeading`),n,t.headingLevel??3)}
      <ul class="run-inspector__remediation-list">
        ${e.map(e=>_`<li>
            <span>${e.text}</span> ${B(e.code,!0)}
          </li>`)}
      </ul>
    </section>
  `}function Ot(e,t,n,r){return N(e,r,{id:t,decisionCursor:n})}function H(e){return D(`activity.runInspector.decisions.outcomes.${e===`not-applicable`?`notApplicable`:e}`)}function kt(e,t){return e.length===0?_`<p class="run-inspector__reason">${t}</p>`:_`<ul class="run-inspector__code-list">
        ${e.map(e=>_`<li>${B(e,!0)}</li>`)}
      </ul>`}function At(e){let t=e.enforcement.coverageState;return _`
    <article class="run-inspector__receipt-detail" aria-labelledby="run-inspector-receipt-detail">
      <h4 id="run-inspector-receipt-detail">
        ${D(`activity.runInspector.decisions.detailHeading`)}
      </h4>
      <section aria-labelledby="run-inspector-receipt-requested">
        <h5 id="run-inspector-receipt-requested">
          ${D(`activity.runInspector.decisions.requestedHeading`)}
        </h5>
        ${e.action.summary?_`<p>${e.action.summary}</p>`:y}
        <dl class="run-inspector__values">
          <div>
            <dt>${D(`activity.runInspector.values.kind`)}</dt>
            <dd>${B(e.action.family)}</dd>
          </div>
          <div>
            <dt>${D(`activity.runInspector.values.operation`)}</dt>
            <dd>${B(e.action.operation)}</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="run-inspector-receipt-outcome">
        <h5 id="run-inspector-receipt-outcome">
          ${D(`activity.runInspector.decisions.outcomeHeading`)}
        </h5>
        <div class="run-inspector__receipt-badges">
          <span
            class="run-inspector__receipt-badge run-inspector__receipt-badge--${e.decision.outcome}"
            aria-label=${`${D(`activity.runInspector.decisions.outcomeLabel`)}: ${H(e.decision.outcome)}`}
          >
            ${H(e.decision.outcome)}
          </span>
          <span
            class="run-inspector__receipt-badge run-inspector__receipt-badge--${t}"
            aria-label=${`${D(`activity.runInspector.decisions.classificationLabel`)}: ${z(t)}`}
          >
            ${z(t)}
          </span>
        </div>
        <p class="run-inspector__reason">
          ${D(`activity.runInspector.coverage.${R(t)}.description`)}
        </p>
        <dl class="run-inspector__values">
          <div>
            <dt>${D(`activity.runInspector.decisions.reasonLabel`)}</dt>
            <dd>${B(e.decision.reasonCode,!0)}</dd>
          </div>
          <div>
            <dt>${D(`activity.runInspector.decisions.occurredAtLabel`)}</dt>
            <dd>${new Date(e.occurredAt).toLocaleString()}</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="run-inspector-receipt-owner">
        <h5 id="run-inspector-receipt-owner">
          ${D(`activity.runInspector.decisions.ownerHeading`)}
        </h5>
        ${e.provenance.state===`verified`?_`<dl class="run-inspector__values">
                  <div>
                    <dt>${D(`activity.runInspector.decisions.durableOwnerLabel`)}</dt>
                    <dd>${B(e.provenance.producer)}</dd>
                  </div>
                </dl>
                <p class="run-inspector__reason">
                  ${D(`activity.runInspector.decisions.ownerNote`)}
                </p>`:_`<p class="run-inspector__reason">
                ${D(`activity.runInspector.decisions.ownerNote`)}
              </p>`}
      </section>
      <section aria-labelledby="run-inspector-receipt-evidence">
        <h5 id="run-inspector-receipt-evidence">
          ${D(`activity.runInspector.decisions.evidenceHeading`)}
        </h5>
        <dl class="run-inspector__values">
          <div>
            <dt>${D(`activity.runInspector.decisions.policyCountLabel`)}</dt>
            <dd>${e.enforcement.policyCount}</dd>
          </div>
          <div>
            <dt>${D(`activity.runInspector.decisions.grantCountLabel`)}</dt>
            <dd>${e.enforcement.grantCount}</dd>
          </div>
        </dl>
        <h6>${D(`activity.runInspector.decisions.contextFieldsLabel`)}</h6>
        ${kt(e.enforcement.contextFieldsUsed,D(`activity.runInspector.decisions.noContextFields`))}
        ${V(e.missingEvidence,{headingId:`run-inspector-receipt-missing-heading`,headingLevel:6})}
      </section>
      ${Dt(e.remediation,{headingId:`run-inspector-receipt-remediation-heading`,headingLevel:6})}
    </article>
  `}function jt(e,t,n,r,i){let a=e.result,o=n?a.decisionDisplays.find(e=>e.selectorId===n):a.decisionDisplays[0];return _`
    <section class="run-inspector__section" aria-labelledby="run-inspector-decisions-heading">
      <h3 id="run-inspector-decisions-heading">${D(`activity.runInspector.decisions.heading`)}</h3>
      ${a.decisionDisplays.length===0?_`<p>${D(`activity.runInspector.decisions.none`)}</p>`:_`<p>
              ${D(`activity.runInspector.decisions.returned`,{count:String(a.decisionDisplays.length)})}
            </p>`}
      <div class="run-inspector__warning" role="note">
        ${D(`activity.runInspector.decisions.readOnly`)}
      </div>
      ${a.decisionDisplays.length>0&&t?_`<ol
              class="run-inspector__receipt-list"
              aria-label=${D(`activity.runInspector.decisions.listLabel`)}
            >
              ${a.decisionDisplays.map(n=>{let i=o?.selectorId===n.selectorId;return _`<li>
                  <a
                    href=${Ot(t,n.selectorId,e.receiptPageCursors.get(n.selectorId),r)}
                    aria-current=${i?`true`:y}
                    aria-label=${D(`activity.runInspector.decisions.inspectLabel`,{summary:n.action.summary??`${n.action.family} · ${n.action.operation}`,outcome:H(n.decision.outcome),classification:z(n.enforcement.coverageState)})}
                  >
                    <span
                      >${n.action.summary??`${n.action.family} · ${n.action.operation}`}</span
                    >
                    <span class="run-inspector__receipt-badges" aria-hidden="true">
                      <span
                        class="run-inspector__receipt-badge run-inspector__receipt-badge--${n.decision.outcome}"
                        >${H(n.decision.outcome)}</span
                      >
                      <span
                        class="run-inspector__receipt-badge run-inspector__receipt-badge--${n.enforcement.coverageState}"
                        >${z(n.enforcement.coverageState)}</span
                      >
                    </span>
                  </a>
                </li>`})}
            </ol>`:y}
      ${a.nextDecisionCursor?_`<div class="run-inspector__pagination">
              <span>${D(`activity.runInspector.decisions.more`)}</span>
              <button
                type="button"
                class="btn"
                ?disabled=${e.decisionPageStatus===`loading`}
                @click=${i}
              >
                ${e.decisionPageStatus===`loading`?D(`activity.runInspector.decisions.loadingMore`):D(`activity.runInspector.decisions.loadMore`)}
              </button>
              ${e.decisionPageStatus===`error`?_`<span role="alert">
                      ${D(`activity.runInspector.decisions.loadMoreError`)}
                    </span>`:y}
            </div>`:_`<div class="run-inspector__pagination" role="note">
              ${D(`activity.runInspector.decisions.bounded`)}
            </div>`}
      ${n&&!o?_`<div class="run-inspector__result-state" role="status">
              <h4>${D(`activity.runInspector.decisions.notFoundTitle`)}</h4>
              <p>${D(`activity.runInspector.decisions.notFoundDescription`)}</p>
              ${t?_`<a href=${N(t,r)}>
                      ${D(`activity.runInspector.decisions.heading`)}
                    </a>`:y}
            </div>`:o?At(o):y}
    </section>
  `}function Mt(){return(Mt=e((()=>{g(),E(),P()})))()}function Nt(e){return D(`activity.runInspector.evidenceState.${e}`)}function Pt(e,t){switch(t){case`absent`:return D(`activity.runInspector.reasons.absent`,{label:e.toLowerCase()});case`unknown`:return D(`activity.runInspector.reasons.unknown`,{label:e.toLowerCase()});case`unsupported`:return D(`activity.runInspector.reasons.unsupported`,{label:e.toLowerCase()});case`present`:return}return t}function U(e){return e?[...e.displayLabel?[{label:D(`activity.runInspector.values.label`),value:e.displayLabel}]:[],{label:D(`activity.runInspector.values.kind`),value:e.kind},{label:D(`activity.runInspector.values.principalReference`),value:e.principalRef,mono:!0},{label:D(`activity.runInspector.values.domainReference`),value:e.domainRef,mono:!0}]:[]}function Ft(e){let t=e.values??[],n=e.reason??Pt(e.label,e.state);return _`
    <div class="run-inspector__fact" data-state=${e.state}>
      <dt>
        <span>${e.label}</span>
        <span
          class="run-inspector__state run-inspector__state--${e.state}"
          aria-label=${D(`activity.runInspector.evidenceStateLabel`,{state:Nt(e.state)})}
        >
          ${Nt(e.state)}
        </span>
      </dt>
      <dd>
        ${t.length>0?_`<dl class="run-inspector__values">
                ${t.map(e=>_`
                    <div>
                      <dt>${e.label}</dt>
                      <dd>${B(e.value,e.mono,e.href)}</dd>
                    </div>
                  `)}
              </dl>`:y}
        ${n?_`<p class="run-inspector__reason">${n}</p>`:y}
      </dd>
    </div>
  `}function It(e,t){let n=e.representedSubject,r=e.sponsor,i=e.lineage;return[{label:D(`activity.runInspector.facts.trustDomain`),state:e.trustDomain.state,values:[{label:D(`activity.runInspector.values.kind`),value:e.trustDomain.kind},{label:D(`activity.runInspector.values.domainReference`),value:e.trustDomain.domainRef,mono:!0}]},{label:D(`activity.runInspector.facts.ingress`),state:e.ingress.state,values:[{label:D(`activity.runInspector.values.kind`),value:e.ingress.kind},{label:D(`activity.runInspector.values.owningBoundary`),value:e.ingress.boundary,mono:!0},...e.ingress.sourceRef?[{label:D(`activity.runInspector.values.sourceReference`),value:e.ingress.sourceRef,mono:!0}]:[]]},{label:D(`activity.runInspector.facts.invoker`),state:e.invoker.state,values:U(e.invoker.principal),reason:e.invoker.state===`absent`?D(`activity.runInspector.reasons.invokerAbsent`):void 0},{label:D(`activity.runInspector.facts.representedSubject`),state:n?.state??`absent`,values:U(n?.principal)},{label:D(`activity.runInspector.facts.sponsor`),state:r?.state??`absent`,values:[...U(r?.principal),...r?.relationshipRef?[{label:D(`activity.runInspector.values.relationshipReference`),value:r.relationshipRef,mono:!0}]:[]]},{label:D(`activity.runInspector.facts.agentDefinition`),state:e.agentDefinition.state,values:[{label:D(`activity.runInspector.values.definitionReference`),value:e.agentDefinition.definitionRef,mono:!0},...e.agentDefinition.revisionRef?[{label:D(`activity.runInspector.values.revisionReference`),value:e.agentDefinition.revisionRef,mono:!0}]:[]]},{label:D(`activity.runInspector.facts.agentPrincipal`),state:`present`,values:U(e.agentPrincipal)},{label:D(`activity.runInspector.facts.runtimeInstance`),state:e.runtimeInstance.state,values:[{label:D(`activity.runInspector.values.kind`),value:e.runtimeInstance.kind},{label:D(`activity.runInspector.values.runtimeReference`),value:e.runtimeInstance.runtimeRef,mono:!0}]},...e.applicableGrants.length===0?[{label:D(`activity.runInspector.facts.applicableGrants`),state:`absent`,reason:D(`activity.runInspector.reasons.noGrants`)}]:e.applicableGrants.map((e,t)=>({label:D(`activity.runInspector.facts.applicableGrant`,{index:String(t+1)}),state:e.state,values:[{label:D(`activity.runInspector.values.grantReference`),value:e.grantRef,mono:!0}]})),...e.assurance.length===0?[{label:D(`activity.runInspector.facts.assuranceEvidence`),state:`absent`,reason:D(`activity.runInspector.reasons.noAssurance`)}]:e.assurance.map((e,t)=>({label:D(`activity.runInspector.facts.assuranceEvidenceItem`,{index:String(t+1)}),state:`present`,values:[{label:D(`activity.runInspector.values.kind`),value:e.kind},{label:D(`activity.runInspector.values.strength`),value:e.strength},{label:D(`activity.runInspector.values.evidenceReference`),value:e.evidenceRef,mono:!0}]})),{label:D(`activity.runInspector.facts.lineage`),state:i?`present`:`absent`,values:i?[{label:D(`activity.runInspector.values.depth`),value:i.depth},...i.parentRunId?[{label:D(`activity.runInspector.values.parentRunReference`),value:i.parentRunId,mono:!0,href:N({kind:`run`,id:i.parentRunId},t)}]:[],...i.parentExecutionId?[{label:D(`activity.runInspector.values.parentExecutionReference`),value:i.parentExecutionId,mono:!0}]:[],...i.parentContextId?[{label:D(`activity.runInspector.values.parentContextReference`),value:i.parentContextId,mono:!0}]:[],...i.delegationRef?[{label:D(`activity.runInspector.values.delegationReference`),value:i.delegationRef,mono:!0}]:[],...U(i.parentAgentPrincipal)]:[],reason:i?void 0:D(`activity.runInspector.reasons.noLineage`)}]}function Lt(e){let t=Tt(e);switch(t){case`not-found`:return{title:D(`activity.runInspector.diagnostic.notFound.title`),description:D(`activity.runInspector.diagnostic.notFound.description`)};case`expired`:return{title:D(`activity.runInspector.diagnostic.expired.title`),description:D(`activity.runInspector.diagnostic.expired.description`)};case`corrupt`:return{title:D(`activity.runInspector.diagnostic.corrupt.title`),description:D(`activity.runInspector.diagnostic.corrupt.description`)};case`ambiguous`:return{title:D(`activity.runInspector.diagnostic.ambiguous.title`),description:D(`activity.runInspector.diagnostic.ambiguous.description`)};case`unsupported`:return{title:D(`activity.runInspector.diagnostic.unsupported.title`),description:D(`activity.runInspector.diagnostic.unsupported.description`)};case`unknown`:return{title:D(`activity.runInspector.diagnostic.unknown.title`),description:D(`activity.runInspector.diagnostic.unknown.description`)};case`present`:return null}return t}function Rt(e,t,n,r){let i=Lt(e);if(!i||e.identity.state===`present`)return y;let a=e.identity;return _`
    <div class="run-inspector__result-state" role="status" aria-label=${i.title}>
      <h3>${i.title}</h3>
      <p>${i.description}</p>
      <p>
        ${D(`activity.runInspector.diagnosticReason`)}
        ${B(a.reasonCode,!0)}
      </p>
    </div>
    ${a.state===`ambiguous`?_`
            <ol
              class="run-inspector__candidate-list"
              aria-label=${D(`activity.runInspector.candidates.listLabel`)}
            >
              ${a.candidates.map(e=>_`
                  <li>
                    <span
                      >${D(`activity.runInspector.candidates.recorded`,{date:new Date(e.createdAt).toLocaleString()})}</span
                    >
                    <a
                      href=${N({kind:`execution`,id:e.executionId},t)}
                    >
                      ${D(`activity.runInspector.candidates.executionReference`)}
                      ${B(e.executionId,!0)}
                    </a>
                  </li>
                `)}
            </ol>
            ${e.nextExecutionCursor?_`<div class="run-inspector__pagination">
                    <span>${D(`activity.runInspector.candidates.more`)}</span>
                    <button
                      type="button"
                      class="btn"
                      ?disabled=${n===`loading`}
                      @click=${r}
                    >
                      ${D(n===`loading`?`activity.runInspector.candidates.loadingMore`:`activity.runInspector.candidates.loadMore`)}
                    </button>
                    ${n===`error`?_`<span role="alert">
                            ${D(`activity.runInspector.candidates.loadMoreError`)}
                          </span>`:y}
                  </div>`:y}
          `:y}
    ${V(a.missingEvidence)}
    ${Dt(a.remediation)}
  `}function zt(e,t,n,r,i,a){let o=e.result,s=z(o.coverage.state);return _`
    <div
      class="run-inspector__coverage run-inspector__coverage--${o.coverage.state}"
      role="status"
      aria-label=${D(`activity.runInspector.coverageStatusLabel`,{state:s})}
    >
      <strong>${s}</strong>
      <span>
        ${D(`activity.runInspector.coverage.${R(o.coverage.state)}.description`)}
      </span>
    </div>
    ${o.identity.state===`present`?_`
            <section
              class="run-inspector__section"
              aria-labelledby="run-inspector-identity-heading"
            >
              <h3 id="run-inspector-identity-heading">
                ${D(`activity.runInspector.identityHeading`)}
              </h3>
              <dl class="run-inspector__facts">
                ${It(o.identity.context,t).map(Ft)}
              </dl>
            </section>
            ${V(o.coverage.missingEvidence)}
            ${jt(e,n,r,t,i)}
          `:Rt(o,t,e.executionPageStatus,a)}
  `}function W(e,t,n={}){return _`
    <div class="run-inspector__panel" role=${n.role??`status`}>
      <h3>${e}</h3>
      <p>${t}</p>
      ${n.action?_`<button type="button" class="btn" @click=${n.action.onClick}>
              ${n.action.label}
            </button>`:y}
    </div>
  `}function Bt(e){let t=e.state,n;switch(t.status){case`empty`:n=W(D(`activity.runInspector.panels.empty.title`),D(`activity.runInspector.panels.empty.description`));break;case`loading`:n=W(t.waitingForGateway?D(`activity.runInspector.panels.waiting.title`):D(`activity.runInspector.panels.loading.title`),t.waitingForGateway?D(`activity.runInspector.panels.waiting.description`):D(`activity.runInspector.panels.loading.description`));break;case`disconnected`:n=W(D(`activity.runInspector.panels.disconnected.title`),D(`activity.runInspector.panels.disconnected.description`));break;case`unauthorized`:n=W(D(`activity.runInspector.panels.unauthorized.title`),D(`activity.runInspector.panels.unauthorized.description`),{role:`alert`});break;case`unsupported`:n=W(D(`activity.runInspector.panels.unsupported.title`),D(`activity.runInspector.panels.unsupported.description`));break;case`error`:n=W(D(`activity.runInspector.panels.error.title`),D(`activity.runInspector.panels.error.description`),{action:t.recovery===`restart`?{label:D(`activity.runInspector.restart`),onClick:e.onRestart}:{label:D(`activity.runInspector.retry`),onClick:e.onRetry},role:`alert`});break;case`ready`:n=zt(t,e.basePath,e.selector,e.selectorId,e.onLoadMoreDecisions,e.onLoadMoreExecutions)}return _`
    <section
      id="activity-run-panel"
      class="run-inspector"
      aria-label=${D(`activity.runInspector.mode`)}
    >
      <div class="settings-section__header">
        <div>
          <h2 class="settings-section__heading">${D(`activity.runInspector.mode`)}</h2>
          <p class="run-inspector__intro">${D(`activity.runInspector.intro`)}</p>
        </div>
      </div>
      <div class="run-inspector__warning" role="note">
        ${D(`activity.runInspector.bestEffortWarning`)}
      </div>
      ${n}
    </section>
  `}function Vt(){return(Vt=e((()=>{g(),E(),L(),Mt(),P(),I()})))()}var Ht;function Ut(){return(Ut=e((()=>{S(),ae(),M(),Ht=class{constructor(e){this.host=e,this.loading=!1,this.client=null,this.refreshPending=!1,this.filters=null,this.normalizedLocation=``,this.observesPageLifecycle=typeof document<`u`&&typeof globalThis.addEventListener==`function`,this.pageActive=!this.observesPageLifecycle||document.visibilityState!==`hidden`,this.eventRefresh=Ce({active:this.pageActive,refresh:async()=>this.load(this.client,this.filters,!0)}),this.handlePageLifecycle=e=>{let t=e.type===`pagehide`;this.pageActive=!t&&document.visibilityState!==`hidden`,this.eventRefresh.setActive(this.pageActive,t||this.pending!==void 0),this.pageActive||(this.refreshPending=!1)},e.addController(this)}hostConnected(){this.updatePageLifecycleListeners(!0),this.observesPageLifecycle&&this.handlePageLifecycle(new Event(`pageshow`))}hostDisconnected(){this.updatePageLifecycleListeners(!1),this.resetQuery()}resetQuery(){this.eventRefresh.reset(),this.pending?.abort(),this.pending=void 0,this.client=null,this.queryKey=void 0,this.result=void 0,this.refreshPending=!1,this.filters=null,this.normalizedLocation=``}personLabel(e,t){return this.result?.people?.find(t=>t.identity.id===e)?.label??t.find(t=>t.identity?.id===e)?.name}canonicalLocation(e,t,n){if(!this.filters?.personId||!this.result?.involvingProfileId||this.loading)return null;let r=this.result.involvingProfileId,i=ft(e,r,this.personLabel(r,n),t);if(!i)return this.normalizedLocation=``,null;let a=`${e.pathname}${e.search}${e.hash}`;return this.normalizedLocation===a?null:(this.normalizedLocation=a,i)}locationForFilters(e,t,n,r){let i=dt(e,n,e.personId?this.personLabel(e.personId,r):void 0),a=this.result?.involvingProfileId??this.filters?.personId;return e.personId&&e.personId===a&&(i.pathname=b(t.pathname,n)?t.pathname:x(e.personId,n,this.personLabel(e.personId,r),32).pathname),i}updatePageLifecycleListeners(e){if(!this.observesPageLifecycle)return;let t=e?`addEventListener`:`removeEventListener`;document[t](`visibilitychange`,this.handlePageLifecycle),globalThis[t](`pagehide`,this.handlePageLifecycle),globalThis[t](`pageshow`,this.handlePageLifecycle)}invalidate(){this.client&&this.filters&&this.eventRefresh.schedule()}load(e,t,n=!1){if(!e||!t){this.resetQuery(),this.loading=!1,this.host.requestUpdate();return}let r={archived:`all`,includeGlobal:!0,includeUnknown:!0,includePeople:!0,includeDerivedTitles:!0,limit:100,...t.personId?{involvingProfileId:t.personId}:{},...t.query?{search:t.query}:{},...t.time===`all`?{}:{activeMinutes:t.time===`24h`?1440:t.time===`7d`?10080:43200}},i=JSON.stringify(r),a=this.client===e&&this.queryKey===i;if(a&&this.pending){this.refreshPending||=n;return}if(!n&&a)return;this.pending?.abort(),this.eventRefresh.absorb();let o=new AbortController;this.pending=o,this.client=e,this.queryKey=i,this.filters=t,this.loading=!0,this.error=void 0,a||(this.result=void 0),this.refreshPending=!1,this.host.requestUpdate(),e.request(`sessions.list`,r,{signal:o.signal}).then(e=>{this.pending===o&&(this.result=e)}).catch(e=>{this.pending===o&&!o.signal.aborted&&(this.error=e instanceof Error?e.message:String(e))}).finally(()=>{this.pending===o&&(this.pending=void 0,this.loading=!1,this.host.requestUpdate(),this.refreshPending&&this.load(e,t,!0))})}}})))()}function Wt(e){let t=s(e);if(t?.found!==!0)return{status:`absent`};let n=e=>e?.trim()?e:void 0,r=s(t.attribution),i=n(l(r,`text`)),a=n(l(r,`url`)),o=n(l(t,`city`)),c=n(l(t,`region`)),u=n(l(t,`country`)),d={...o?{city:o}:{},...c?{region:c}:{},...u?{country:u}:{},...i&&a?{attribution:{text:i,url:a}}:{}};return Object.keys(d).length>0?{status:`located`,location:d}:{status:`absent`}}async function Gt(e){let{origin:t}=ve();try{let n=await we(`${t??``}/plugins/geolocation/lookup?ip=${encodeURIComponent(e)}`,qt);return n.ok?Wt(await n.json()):{status:`unavailable`}}catch{return{status:`unavailable`}}}function Kt(e){let t=G.get(e);if(t)return t;let n=Gt(e).then(t=>(t.status===`unavailable`&&G.get(e)===n&&G.delete(e),t));if(G.size>=Jt){let e=G.keys().next();e.done||G.delete(e.value)}return G.set(e,n),n}var qt,Jt,G;function Yt(){return(Yt=e((()=>{_e(),qt=15e3,Jt=256,G=new Map,Se(()=>G.clear())})))()}var Xt,K;function Zt(){return(Zt=e((()=>{g(),Ae(),Yt(),ce(),w(),Xt=[5e3,15e3,45e3],K=class extends De{constructor(...e){super(...e),this.location=null,this.retryAttempt=0}disconnectedCallback(){super.disconnectedCallback(),this.clearRetry()}willUpdate(){let e=this.ip?.trim();!e||e===this.requestedIp||(this.clearRetry(),this.requestedIp=e,this.retryAttempt=0,this.location=null,this.resolve(e))}clearRetry(){this.retryTimer!==void 0&&(clearTimeout(this.retryTimer),this.retryTimer=void 0)}resolve(e){Kt(e).then(t=>{if(this.requestedIp!==e)return;if(t.status===`located`){this.location=t.location;return}if(t.status===`absent`)return;let n=Xt[this.retryAttempt];n!==void 0&&(this.retryAttempt+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=void 0,this.requestedIp===e&&this.isConnected&&this.resolve(e)},n))})}render(){let e=[this.location?.city,this.location?.region??this.location?.country].filter(Boolean).join(`, `);if(!e)return y;let t=this.location?.attribution;return _`<span class="activity-feed__device-location"
      >${e}${t?_`<a
              class="activity-feed__device-attribution"
              href=${t.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label=${t.text}
              title=${t.text}
              >${T.info}</a
            >`:y}</span
    >`}},u([je({attribute:!1})],K.prototype,`ip`,void 0),u([v()],K.prototype,`location`,void 0),globalThis.customElements&&(customElements.get(`openclaw-ip-location`)||customElements.define(`openclaw-ip-location`,K))})))()}function q(e){return!e.name&&!e.email&&O(e)===e.id}function Qt(e){return q(e)&&e.id.length>8?`${e.id.slice(0,8)}…`:O(e)}function J(e,t=!1){return q(e)?_`<span
      class="viewer-avatar viewer-avatar--overflow activity-feed__unknown-avatar"
      aria-hidden="true"
      >${T.users}</span
    >`:_`<span class="activity-feed__person-avatar">
    <openclaw-viewer-avatar
      .identity=${{type:`profile`,id:e.id}}
      .user=${e}
      .markAsViewer=${!1}
      variant="footer"
    ></openclaw-viewer-avatar>
    ${t&&(e.entries?.length??0)>0?_`<span
            class="activity-feed__presence-dot"
            aria-label=${D(`activityFeed.online`)}
          ></span>`:y}
  </span>`}function $t(e,t,n){e.currentTarget instanceof Element&&e.currentTarget.closest(`wa-popover`)?.removeAttribute(`open`),t.onFiltersChange({...t.filters,personId:n})}function en(e,t){e.currentTarget instanceof Element&&e.currentTarget.parentElement?.querySelector(`.activity-feed__people-trigger`)?.setAttribute(`aria-expanded`,String(t))}function tn(e,t){return _`<button
    type="button"
    class="session-menu__item activity-feed__people-row"
    data-activity-person=${e.id}
    aria-pressed=${String(t.filters.personId===e.id)}
    @click=${n=>$t(n,t,e.id)}
  >
    ${J(e,!0)}
    <span class="activity-feed__people-copy">
      <span class="activity-feed__people-name">${Qt(e)}</span>
    </span>
    <span class="activity-feed__people-count">${e.count}</span>
  </button>`}function nn(e,t,n,r){let i=t.slice(0,3),a=t.length-i.length,o=t.filter(e=>!q(e)),s=t.filter(q);return _`<div class="activity-feed__people-control">
    <button
      id="activity-feed-people-trigger"
      type="button"
      class="btn btn--sm activity-feed__people-trigger"
      aria-label=${D(`activityFeed.peopleButtonLabel`)}
      aria-haspopup="dialog"
      aria-expanded="false"
    >
      ${n?_`${J(n)}<span class="activity-feed__selected-person"
                >${Qt(n)}</span
              >`:_`<span class="activity-feed__facepile" aria-hidden="true">
              ${i.length>0?i.map(e=>J(e)):_`<span
                      class="viewer-avatar viewer-avatar--overflow activity-feed__unknown-avatar"
                      >${T.users}</span
                    >`}
              ${a>0?_`<span class="viewer-avatar viewer-avatar--overflow">+${a}</span>`:y}
            </span>`}
    </button>
    ${n?_`<button
            type="button"
            class="btn btn--sm activity-feed__people-clear"
            aria-label=${D(`activityFeed.clearPersonFilter`)}
            @click=${()=>e.onFiltersChange({...e.filters,personId:null})}
          >
            ×
          </button>`:y}
    <wa-popover
      class="activity-feed__people-popover"
      for="activity-feed-people-trigger"
      placement="bottom-end"
      without-arrow
      @wa-show=${e=>en(e,!0)}
      @wa-hide=${e=>en(e,!1)}
    >
      <div class="activity-feed__people-panel" aria-label=${D(`activityFeed.peopleButtonLabel`)}>
        <button
          type="button"
          class="session-menu__item activity-feed__people-row"
          data-activity-person=""
          aria-pressed=${String(e.filters.personId===null)}
          @click=${t=>$t(t,e,null)}
        >
          <span
            class="viewer-avatar viewer-avatar--overflow activity-feed__unknown-avatar"
            aria-hidden="true"
            >${T.users}</span
          >
          <span class="activity-feed__people-copy">
            <span class="activity-feed__people-name">${D(`activityFeed.everyone`)}</span>
          </span>
          <span class="activity-feed__people-count">${r}</span>
        </button>
        ${o.map(t=>tn(t,e))}
        ${s.length>0?_`<div class="session-menu__separator" role="separator"></div>
                <div class="activity-feed__people-group-label">
                  ${D(`activityFeed.unresolvedIdentities`)}
                </div>
                <div data-activity-unresolved>
                  ${s.map(t=>tn(t,e))}
                </div>`:y}
      </div>
    </wa-popover>
  </div>`}function rn(e,t=Date.now()){if(e===null)return D(`activityFeed.unknownDate`);let n=new Date(t),r=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),i=new Date(r);return i.setDate(i.getDate()-1),e===r?D(`activityFeed.today`):e===i.getTime()?D(`activityFeed.yesterday`):new Intl.DateTimeFormat(void 0,{day:`numeric`,month:`long`,year:`numeric`}).format(e)}function Y(e,t){let n=re(t),r=fe({face:n,sessionKey:t.key,fallbackAgentId:ue(e),basePath:e.basePath,row:t,mainKey:de({agentsList:e.agents.state.agentsList,hello:e.gateway.snapshot.hello})}),i=mt(t),a=O(i),o=A(t),s=t.observerDigest?.runId,c=t.hasActiveRun===!0&&s&&t.activeRunIds?.includes(s)?s:void 0,l=c?t.observerDigest?.headline.trim():``,u=t.channel?D(`activityFeed.channelLabel`,{value:t.channel}):t.agentId?D(`activityFeed.agentLabel`,{value:t.agentId}):null,d=t.createdVia===`cron`?D(`activityFeed.automation`):null;return _`<div class="activity-feed__session-row">
    <a
      class="activity-feed__session"
      data-activity-session=${t.key}
      href=${r.href}
      @click=${t=>{ie(t)&&(t.preventDefault(),e.navigate(n,r.options))}}
    >
      <span class="activity-feed__session-avatar">
        ${t.hasActiveRun===!0?_`<span
                class="activity-feed__presence-dot activity-feed__run-dot"
                aria-hidden="true"
              ></span>`:y}
        <openclaw-viewer-avatar
          .identity=${t.owner?.actor.identity??t.createdActor?.identity}
          .user=${i}
          .markAsViewer=${!1}
          variant="footer"
        ></openclaw-viewer-avatar>
      </span>
      <span class="activity-feed__session-main">
        <span class="activity-feed__session-title">${Oe(t.key,t)}</span>
        <span class="activity-feed__session-meta">
          ${l?_`<span
                  class="activity-feed__session-headline"
                  data-health=${t.observerDigest?.health??y}
                  >${l}</span
                >`:_`<span>${a}</span>`}${d?_`<span class="activity-feed__session-source" data-activity-created-via="cron"
                  >· ${d}${u?` ·`:``}</span
                >`:y}${u?_`<span class="activity-feed__session-scope">${u}</span>`:y}
        </span>
      </span>
      <span class="activity-feed__session-time">
        ${l?_`<span class="activity-feed__session-owner">${a}</span>`:y}
        ${o>0?_`<span>${Te(o,{fallback:``})}</span>`:y}
      </span>
    </a>
    ${c?_`<a
            class="activity-feed__inspect-run"
            href=${xt(c,e.basePath)}
            >${D(`activityFeed.inspectRun`)}</a
          >`:y}
  </div>`}function an(e,t){if(e.filters.query||e.filters.personId)return t.sessions.map(t=>Y(e.context,t));let n=t.sessions.filter(e=>e.hasAutomation===!0);if(n.length<2)return t.sessions.map(t=>Y(e.context,t));let r=e.expandedAutomationDays.has(t.key);return _`
    ${t.sessions.filter(e=>e.hasAutomation!==!0).map(t=>Y(e.context,t))}
    <button
      type="button"
      class="activity-feed__session activity-feed__automation-group"
      data-activity-automation-group=${t.key}
      aria-expanded=${String(r)}
      @click=${()=>e.onAutomationDayToggle(t.key)}
    >
      <span class="activity-feed__automation-group-icon" aria-hidden="true">${T.clock}</span>
      <span>${D(`activityFeed.automationGroup`,{count:String(n.length)})}</span>
      <span class="activity-feed__automation-group-chevron" aria-hidden="true"
        >${T.chevronRight}</span
      >
    </button>
    ${r?n.map(t=>Y(e.context,t)):y}
  `}function on(e,t,n){let r=(t.entries?.length??0)>0,i=r&&Ze(t),a=D(r?i?`activityFeed.idle`:`activityFeed.online`:`activityFeed.offline`),o=t.entries??[],s=vt(t,n);return _`
    <section class="activity-feed__identity" data-activity-identity=${t.id}>
      <div class="activity-feed__identity-main">
        <openclaw-viewer-avatar
          .identity=${{type:`profile`,id:t.id}}
          .user=${t}
          .markAsViewer=${!1}
          variant="profile"
        ></openclaw-viewer-avatar>
        <div class="activity-feed__identity-copy">
          <h2>${O(t)}</h2>
          ${t.email?_`<p>${t.email}</p>`:y}
        </div>
        ${Xe({kind:r?i?`warn`:`ok`:`muted`,label:a})}
      </div>
      ${o.length>0?_`<div class="activity-feed__devices">
              ${o.map(e=>{let t=[e.deviceFamily,e.platform,e.ip,e.timeZone].filter(Boolean).join(` · `);return _`<div class="activity-feed__device">
                  <span class="activity-feed__device-name"
                    >${e.host??D(`activityFeed.unknownDevice`)}</span
                  >
                  ${t?_`<span>${t}</span>`:y}
                  ${e.ip?_`<openclaw-ip-location .ip=${e.ip}></openclaw-ip-location>`:y}
                  ${e.lastInputSeconds===void 0?y:_`<span
                          >${D(`activityFeed.lastInput`,{time:le(e.lastInputSeconds*1e3,{suffix:!1})})}</span
                        >`}
                </div>`})}
            </div>`:y}
      <div class="activity-feed__viewing">
        <h3>${D(`activityFeed.viewingNow`)}</h3>
        ${s.length>0?_`<div class="activity-feed__viewing-list">
                ${s.map(t=>Y(e,t))}
              </div>`:_`<p class="activity-feed__empty-note">${D(`activityFeed.notViewing`)}</p>`}
      </div>
    </section>
  `}function sn(e){let t=_t(e.result),n=new Map(e.presenceViewers.flatMap(e=>e.identity?[[e.identity.id,e]]:[])),r=e.filters.personId?n.get(e.filters.personId)??t.people.find(t=>t.id===e.filters.personId)??null:null,i=t.people.map(e=>{let t=n.get(e.id);return t?{...e,...t,count:e.count}:e}),a=e.filters.personId?i.find(t=>t.id===e.filters.personId)??r:null;return _`
    <div class="activity-feed">
      <div class="activity-feed__toolbar">
        <label class="data-table-search activity-feed__search">
          ${T.search}
          <input
            type="search"
            .value=${e.filters.query}
            placeholder=${D(`activityFeed.searchPlaceholder`)}
            @input=${t=>{t.currentTarget instanceof HTMLInputElement&&e.onFiltersChange({...e.filters,query:t.currentTarget.value})}}
          />
        </label>
        <div
          class="settings-segmented activity-feed__time-filter"
          role="group"
          aria-label=${D(`activityFeed.time`)}
        >
          ${yt.map(t=>_`<button
              type="button"
              class="settings-segmented__btn ${e.filters.time===t?`settings-segmented__btn--active`:``}"
              data-compact-label=${t===`all`?D(X[t]):t}
              aria-label=${D(X[t])}
              aria-pressed=${String(e.filters.time===t)}
              @click=${()=>e.onFiltersChange({...e.filters,time:t})}
            >
              ${D(X[t])}
            </button>`)}
        </div>
        ${nn(e,i,a,t.timeCount)}
      </div>
      <div class="activity-feed__main">
        ${e.loading?_`<p role="status">${D(`common.loading`)}</p>`:y}
        ${e.error?_`<p role="alert">
                ${e.error}
                <button class="btn" @click=${e.onRetry}>${D(`common.retry`)}</button>
              </p>`:y}
        ${e.result?.peopleIncomplete?_`<p role="status">${D(`activityFeed.partialHistory`)}</p>`:y}
        ${e.result&&e.filters.personId?r?on(e.context,r,t.sessions):_`<section class="activity-feed__not-found" role="status">
                  <h2>${D(`activityFeed.notFoundTitle`)}</h2>
                  <p>${D(`activityFeed.notFoundDescription`)}</p>
                </section>`:y}
        ${e.result&&(!e.filters.personId||r)?_`
                <div class="activity-feed__summary">
                  <h2>${D(`activityFeed.sessions`)}</h2>
                  <span
                    >${D(`activityFeed.showing`,{shown:String(t.sessions.length),total:String(t.matchedCount)})}</span
                  >
                </div>
                ${t.days.length>0?t.days.map(t=>_`<section class="activity-feed__day">
                          <h3>${rn(t.timestamp)}</h3>
                          <div class="activity-feed__sessions">
                            ${an(e,t)}
                          </div>
                        </section>`):_`<section class="activity-feed__empty" role="status">
                        ${D(`activityFeed.noSessions`)}
                      </section>`}
              `:y}
      </div>
    </div>
  `}var X;function cn(){return(cn=e((()=>{g(),w(),Zt(),qe(),it(),Ye(),E(),h(),$e(),ne(),m(),p(),P(),M(),X={"24h":`activityFeed.time24h`,"7d":`activityFeed.time7d`,"30d":`activityFeed.time30d`,all:`activityFeed.timeAll`}})))()}function ln(e,n=Date.now()){let i=r(e),a=t(i?.runId),o=r(i?.data),s=i?.stream===`tool`,c=i?.stream===`item`&&t(o?.kind)===`answer_candidate`;if(!i||!s&&!c||!a||!o)return null;let l=t(i.sessionKey),u=t(i.agentId);return{stream:s?`tool`:`item`,runId:a,ts:typeof i.ts==`number`?i.ts:n,receivedAt:n,...l?{sessionKey:l}:{},...u?{agentId:u}:{},data:o}}function un(e){if(typeof e==`string`)return e;if(typeof e==`number`||typeof e==`boolean`)return String(e);let t=r(e);if(!t)return null;if(typeof t.text==`string`)return t.text;let n=t.content;if(!Array.isArray(n))return null;let i=n.map(e=>{let t=r(e);return t?.type===`text`&&typeof t.text==`string`?t.text:null}).filter(e=>!!e);return i.length>0?i.join(`
`):null}function dn(e){let t=un(e);if(t!==null)return t;if(e==null)return null;try{return JSON.stringify(e,null,2)}catch{return se(e)}}function fn(e){let t=dn(e);if(!t)return{truncated:!1};let n=f(t),r=ye(n,xn);return{text:Array.from(r.text).join(``),truncated:r.truncated}}function pn(e){if(e==null)return 0;if(Array.isArray(e))return e.length;let t=r(e);return t?Object.keys(t).length:1}function mn(e){return e?.isError===!0||e?.is_error===!0}function hn(e){if(t(e.phase)!==`result`)return`running`;let n=r(e.result);if(mn(e)||mn(n))return`error`;let i=t(e.status)??t(n?.status);if(i&&/error|fail|failed|failure/i.test(i))return`error`;let a=Number(n?.exitCode??e.exitCode);return Number.isFinite(a)&&a!==0?`error`:`done`}function gn(e){return Sn[e]}function _n(e,t,n){let r=`${n} argument${n===1?``:`s`} hidden`;return`${e} ${gn(t)}; ${r}`}function vn(e,n){let r=n.data??{};if(n.stream===`item`)return bn(e,n);let i=t(r.toolCallId);if(!i)return e;let a=t(r.name)??`tool`,o=`${n.runId}:${i}`,s=n.receivedAt,c=typeof n.ts==`number`?n.ts:s,l=hn(r),u=fn(r.phase===`update`?r.partialResult:r.phase===`result`?r.result:null),d=e.find(e=>e.id===o),f=r.args===void 0?d?.hiddenArgumentCount??0:pn(r.args),p=u.text??d?.outputPreview,m={id:o,toolCallId:i,runId:n.runId,...n.sessionKey?{sessionKey:n.sessionKey}:{},toolName:a,entryKind:`tool`,status:l,startedAt:d?.startedAt??c,updatedAt:s,durationMs:Math.max(0,s-(d?.startedAt??c)),outputTruncated:u.truncated||d?.outputTruncated===!0,summary:_n(a,l,f),hiddenArgumentCount:f,...p?{outputPreview:p}:{}};return(d?e.map(e=>e.id===o?m:e):[...e,m]).slice(-100)}function yn(e){return e===`candidate`||e===`superseded`||e===`selected`?e:null}function bn(e,n){let r=t(n.data.itemId),i=yn(n.data.status);if(!r||!i)return e;let a=`${n.runId}:answer_candidate:${r}`,o=e.find(e=>e.id===a),s=n.receivedAt,c=o?.startedAt??n.ts,l=fn(n.data.progressText),u={id:a,toolCallId:r,itemId:r,runId:n.runId,...n.sessionKey?{sessionKey:n.sessionKey}:{},toolName:`answer_candidate`,entryKind:`answer_candidate`,candidateStatus:i,status:i===`candidate`?`running`:`done`,startedAt:c,updatedAt:s,durationMs:Math.max(0,s-c),outputTruncated:l.truncated||o?.outputTruncated===!0,summary:`answer_candidate.${i}`,hiddenArgumentCount:0,...l.text?{outputPreview:l.text}:{}};return(o?e.map(e=>e.id===a?u:e):[...e,u]).slice(-100)}var xn,Sn;function Cn(){return(Cn=e((()=>{be(),h(),xn=2e3,Sn={running:`running`,done:`completed`,error:`failed`}})))()}function wn(e){return te(e,{hour:`numeric`,minute:`2-digit`,second:`2-digit`},``)}function Tn(e){return!Number.isFinite(e)||e<0?D(`common.na`):me(e)??`0ms`}function En(e){return D(`activity.status.${e}`)}function Dn(e){return e===1?D(`activity.argumentHiddenOne`):D(`activity.argumentsHidden`,{count:String(e)})}function On(e){return e.entryKind===`answer_candidate`?D(`activity.answerCandidate.${e.candidateStatus??`candidate`}`):Dn(e.hiddenArgumentCount)}function kn(e){return e.entryKind===`answer_candidate`?D(`activity.answerCandidate.title`):e.toolName}function An(e,t){return!t||a([e.toolName,kn(e),e.candidateStatus,e.status,e.summary,On(e),e.outputPreview,e.runId,e.toolCallId,e.sessionKey].filter(Boolean).join(` `)).includes(t)}function jn(e){return i(e.map(e=>e.toolName))}function Mn(e){let t=a(e.filterText);return e.entries.filter(n=>!e.statusFilters[n.status]||e.toolFilter&&n.toolName!==e.toolFilter?!1:An(n,t))}function Nn(e,t){return _`
    <label class="activity-status-filter">
      <input
        type="checkbox"
        .checked=${e.statusFilters[t]}
        @change=${n=>e.onStatusToggle(t,n.target.checked)}
      />
      <span>${En(t)}</span>
    </label>
  `}function Pn(e,t){e.currentTarget instanceof Element&&e.currentTarget.previousElementSibling?.setAttribute(`aria-expanded`,String(t))}function Fn(e,t){let n=!!e.toolFilter;return _`
    <button
      id="activity-live-filter-trigger"
      type="button"
      class="btn btn--sm activity-live-filter-trigger ${n?`active`:``}"
      title=${D(`activity.filters`)}
      aria-label=${D(`activity.filters`)}
      aria-haspopup="dialog"
      aria-expanded="false"
    >
      ${T.listFilter}
    </button>
    <wa-popover
      class="activity-live-filter-popover"
      for="activity-live-filter-trigger"
      placement="bottom-end"
      without-arrow
      @wa-show=${e=>Pn(e,!0)}
      @wa-hide=${e=>Pn(e,!1)}
    >
      <div class="activity-live-filter-popover__panel">
        <label class="field">
          <span>${D(`activity.toolFilter`)}</span>
          <select
            class="settings-select"
            aria-label=${D(`activity.toolFilter`)}
            .value=${e.toolFilter}
            @change=${t=>{t.currentTarget instanceof HTMLSelectElement&&e.onToolFilterChange(t.currentTarget.value)}}
          >
            <option value="">${D(`activity.allTools`)}</option>
            ${t.map(e=>_`<option value=${e}>${e}</option>`)}
          </select>
        </label>
      </div>
    </wa-popover>
  `}function In(e,t){return _`
    <div class="activity-live-toolbar">
      <div class="activity-feed__search activity-live-search">
        <span aria-hidden="true">${T.search}</span>
        <input
          class="settings-input"
          type="search"
          aria-label=${D(`activity.search`)}
          .value=${e.filterText}
          placeholder=${D(`activity.searchPlaceholder`)}
          @input=${t=>{t.currentTarget instanceof HTMLInputElement&&e.onFilterTextChange(t.currentTarget.value)}}
        />
      </div>
      <span role="group" aria-label=${D(`activity.statusFilters`)} class="activity-status-filters">
        ${Bn.map(t=>Nn(e,t))}
      </span>
      <span class="activity-live-autofollow">
        <span>${D(`activity.autoFollow`)}</span>
        ${Je({checked:e.autoFollow,ariaLabel:D(`activity.autoFollow`),onChange:t=>e.onToggleAutoFollow(t)})}
      </span>
      ${Fn(e,t)}
    </div>
  `}function Ln(e){return Vn[e]}function Rn(e,t){let n=e.expandedIds.has(t.id);return _`
    <details
      class="activity-entry activity-entry--${t.status}"
      role="listitem"
      .open=${n}
      @toggle=${n=>e.onEntryToggle(t.id,n.currentTarget.open)}
    >
      <summary class="activity-entry__summary">
        <span class="activity-entry__chevron" aria-hidden="true">${T.chevronRight}</span>
        <span class="activity-entry__main">
          <span class="activity-entry__title">
            ${Xe({kind:Ln(t.status),label:En(t.status)})}
            <span class="activity-entry__tool mono">${kn(t)}</span>
          </span>
          <span class="activity-entry__text">${On(t)}</span>
        </span>
        <span class="activity-entry__meta">
          <span>${wn(t.updatedAt)}</span>
          <span>${Tn(t.durationMs)}</span>
        </span>
      </summary>
      <div class="activity-entry__body">
        <div class="activity-entry__facts">
          ${t.entryKind===`answer_candidate`?_`<span class="mono"
                  >${D(`activity.answerCandidate.itemId`)}: ${t.itemId}</span
                >`:_`
                  <span>${Dn(t.hiddenArgumentCount)}</span>
                  <span class="mono">${D(`activity.toolCallId`)}: ${t.toolCallId}</span>
                `}
          <a
            class="activity-entry__run-link mono"
            href=${xt(t.runId,e.basePath)}
            >${D(`activity.runId`)}: ${t.runId}</a
          >
          ${t.sessionKey?_`<span class="mono">${D(`activity.session`)}: ${t.sessionKey}</span>`:y}
        </div>
        ${t.outputPreview?_`
                <pre class="activity-entry__preview">${t.outputPreview}</pre>
                ${t.outputTruncated?_`<div class="activity-entry__note">${D(`activity.outputTruncated`)}</div>`:y}
              `:_`<div class="activity-entry__note">${D(`activity.noOutputPreview`)}</div>`}
      </div>
    </details>
  `}function zn(e){let t=jn(e.entries),n=Mn(e),r=e.filterText.trim()||e.toolFilter||Bn.some(t=>!e.statusFilters[t]);return _`
    <section class="activity-page" aria-label=${D(`activity.title`)}>
      <div class="settings-section__header">
        <h2 class="settings-section__heading">${D(`activity.title`)}</h2>
        <div class="settings-section__actions">
          <span class="activity-count" aria-live="polite">
            ${D(`activity.visibleCount`,{visible:String(n.length),total:String(e.entries.length)})}
          </span>
          <button
            type="button"
            class="btn btn--sm"
            ?disabled=${n.length===0}
            @click=${e.onExpandAll}
          >
            ${D(`activity.expandAll`)}
          </button>
          <button
            type="button"
            class="btn btn--sm"
            ?disabled=${e.expandedIds.size===0}
            @click=${e.onCollapseAll}
          >
            ${D(`activity.collapseAll`)}
          </button>
          <button
            type="button"
            class="btn btn--sm danger"
            ?disabled=${e.entries.length===0}
            @click=${e.onClear}
          >
            ${D(`activity.clear`)}
          </button>
        </div>
      </div>
      <div class="settings-group activity-group">
        ${In(e,t)}
        <div
          class="activity-stream"
          role="list"
          aria-label=${D(`activity.streamLabel`)}
          @scroll=${e.onScroll}
        >
          ${n.length===0?_`
                  <div class="activity-empty">
                    ${e.entries.length===0||!r?D(`activity.empty`):D(`activity.emptyFiltered`)}
                  </div>
                `:n.map(t=>Rn(e,t))}
        </div>
      </div>
    </section>
  `}var Bn,Vn;function Hn(){return(Hn=e((()=>{n(),g(),w(),Ye(),E(),L(),h(),P(),I(),Bn=[`running`,`done`,`error`],Vn={running:`warn`,done:`ok`,error:`danger`}})))()}function Un(e){return e?`${e.kind}:${e.id}`:null}function Z(e){return e.mode!==`run`||!e.selector?null:`${Un(e.selector)}:${e.decisionCursor??``}`}function Wn(e){let t=c(e);return(t?.gatewayCode===`INVALID_REQUEST`||t?.code===`INVALID_REQUEST`)&&t.retryable!==!0}var Q,$,Gn;function Kn(){return(Kn=e((()=>{d(),g(),Ae(),Re(),Le(),S(),Ie(),Ne(),ot(),w(),ct(),E(),ge(),Ke(),$e(),oe(),p(),ce(),nt(),ee(),P(),Vt(),Ut(),cn(),Cn(),Hn(),$=class extends he{constructor(...e){super(...e),this.routeLocation={pathname:`/activity`,search:``,hash:``},this.routeData={mode:`sessions`,filters:{personId:null,query:``,time:`7d`},selector:null},this.entries=[],this.filterText=``,this.statusFilters={running:!0,done:!0,error:!0},this.toolFilter=``,this.expandedIds=new Set,this.expandedAutomationDays=new Set,this.autoFollow=!0,this.runInspector={status:`empty`},this.sessionKey=``,this.sessionActivity=new Ht(this),this.inspectorAbort=null,this.inspectorClient=null,this.inspectorEpoch=0,this.inspectorSelectorKey=null,this.presenceClient=null,this.streamFollow=new rt(this,{selector:`.activity-stream`,isEnabled:()=>this.autoFollow}),this.subscriptions=new ke(this).effect(()=>this.context?.gateway,e=>{this.applyGatewaySnapshot(e,e.snapshot,!0);let t=e.subscribeEvents(t=>{this.applyGatewayEvent(e,t,Date.now())}),n=e.subscribe(t=>this.applyGatewaySnapshot(e,t,!1));return()=>{n(),t()}})}willUpdate(e){e.has(`routeLocation`)&&(this.routeData=St(this.routeLocation.search,b(this.routeLocation.pathname,this.context?.basePath)))}updated(e){e.has(`routeLocation`)&&(this.bindInspectorRoute(),this.syncSessionActivity());let t=this.sessionActivity.canonicalLocation(this.routeLocation,this.context.basePath,Qe(this.presencePayload).users);t&&this.context.replace(`activity`,t);let n=this.autoFollow&&e.has(`autoFollow`);(n||this.autoFollow&&this.streamFollow.atBottom&&e.has(`entries`))&&this.streamFollow.schedule(n)}disconnectedCallback(){this.subscriptions.clear(),this.cancelInspectorRequest(),super.disconnectedCallback()}applyGatewaySnapshot(e,t,n){let r=this.sessionKey;if(this.sessionKey=Ee(Fe().sessionKey,t.hello),(n||this.sessionKey!==r)&&this.rebuildEntries(e,t),n||t.client!==this.presenceClient){this.presenceClient=t.client;let e=t.phase===`connected`?Me(t.hello?.snapshot):void 0;this.presencePayload=e?{presence:e}:void 0}else t.phase!==`connected`&&this.presencePayload&&(this.presencePayload=void 0);this.syncRunInspector(e,t,n),this.syncSessionActivity()}syncSessionActivity(e=!1){let t=this.context?.gateway.snapshot;this.sessionActivity.load(t?.phase===`connected`?t.client:null,this.routeData.mode===`sessions`?this.routeData.filters:null,e)}bindInspectorRoute(){let e=this.routeData,t=e?.mode===`run`?e.selector:null,n=Z(e);(n!==this.inspectorSelectorKey||e?.mode!==`run`)&&(this.inspectorSelectorKey=n,this.cancelInspectorRequest(),this.inspectorClient=null,this.runInspector=t?{status:`loading`,waitingForGateway:!0}:{status:`empty`},e?.mode===`run`&&this.syncRunInspector(this.context.gateway,this.context.gateway.snapshot,!0))}cancelInspectorRequest(){this.inspectorEpoch+=1,this.inspectorAbort?.abort(),this.inspectorAbort=null}syncRunInspector(e,t,n=!1){let r=this.routeData;if(r?.mode!==`run`)return;let i=r.selector;if(!i){this.runInspector={status:`empty`};return}if(this.inspectorSelectorKey=Z(r),t.phase!==`connected`||!t.client){this.cancelInspectorRequest(),this.inspectorClient=null,this.runInspector={status:`disconnected`};return}if(We(t,`audit.run.inspect`)===!1){this.cancelInspectorRequest(),this.inspectorClient=t.client,this.runInspector={status:`unsupported`};return}if(!Ge(t,`audit.run.inspect`,`operator.read`)){this.cancelInspectorRequest(),this.inspectorClient=t.client,this.runInspector={status:`unauthorized`};return}!n&&this.inspectorClient===t.client&&(this.runInspector.status===`loading`||this.runInspector.status===`ready`)||this.loadRunInspector(e,t.client,i)}isUnknownInspectMethod(e){return e instanceof Ve&&e.gatewayCode===`INVALID_REQUEST`&&(e.message===`unknown method: audit.run.inspect`||e.message===`missing scope: operator.admin`)}async loadRunInspector(e,t,n,r){this.cancelInspectorRequest();let i=this.inspectorEpoch,a=new AbortController;this.inspectorAbort=a,this.inspectorClient=t,this.runInspector=r?{...r,executionPageStatus:`loading`}:{status:`loading`,waitingForGateway:!1};let o=Z(this.routeData),s=()=>this.inspectorEpoch===i&&this.context.gateway===e&&e.snapshot.client===t&&e.snapshot.phase===`connected`&&this.routeData?.mode===`run`&&Z(this.routeData)===o,c=this.routeData.mode===`run`?this.routeData.decisionCursor:null;try{let e=n.kind===`run`?{runId:n.id,decisionLimit:50,executionLimit:50,...c?{decisionCursor:c}:{},...r?.result.nextExecutionCursor?{executionCursor:r.result.nextExecutionCursor}:{}}:{executionId:n.id,decisionLimit:50,...c?{decisionCursor:c}:{}},i=await t.request(`audit.run.inspect`,e,{signal:a.signal});if(s()){if(r?.result.identity.state===`ambiguous`&&i.identity.state===`ambiguous`){let e=new Map(r.result.identity.candidates.map(e=>[e.executionId,e]));for(let t of i.identity.candidates)e.set(t.executionId,t);this.runInspector={status:`ready`,result:{...i,identity:{...i.identity,candidates:[...e.values()]}},receiptPageCursors:r.receiptPageCursors}}else this.runInspector={status:`ready`,result:i,receiptPageCursors:Ct(i.decisionDisplays,c??void 0)}}}catch(e){if(!s()||a.signal.aborted)return;this.runInspector=xe(e)?{status:`unauthorized`}:this.isUnknownInspectMethod(e)?{status:`unsupported`}:r?{...r,executionPageStatus:`error`}:{status:`error`,recovery:c&&Wn(e)?`restart`:`retry`}}finally{this.inspectorAbort===a&&(this.inspectorAbort=null)}}loadMoreExecutions(){let e=this.routeData,t=this.context.gateway.snapshot,n=this.runInspector;e?.mode!==`run`||e.selector?.kind!==`run`||t.phase!==`connected`||!t.client||n.status!==`ready`||n.executionPageStatus===`loading`||n.result.identity.state!==`ambiguous`||!n.result.nextExecutionCursor||this.loadRunInspector(this.context.gateway,t.client,e.selector,n)}loadMoreDecisions(){let e=this.routeData,t=this.context.gateway,n=t.snapshot,r=this.runInspector;if(e.mode!==`run`||!e.selector||n.phase!==`connected`||!n.client||r.status!==`ready`||r.decisionPageStatus===`loading`||r.result.identity.state!==`present`||!r.result.nextDecisionCursor)return;let i=r.result.nextDecisionCursor,a=e.selector,o=n.client,s=Z(e);this.cancelInspectorRequest();let c=this.inspectorEpoch,l=new AbortController;this.inspectorAbort=l,this.runInspector={...r,decisionPageStatus:`loading`};let u=()=>this.inspectorEpoch===c&&this.context.gateway===t&&t.snapshot.client===o&&t.snapshot.phase===`connected`&&Z(this.routeData)===s,d=a.kind===`run`?{runId:a.id,decisionCursor:i,decisionLimit:50,executionLimit:50}:{executionId:a.id,decisionCursor:i,decisionLimit:50};o.request(`audit.run.inspect`,d,{signal:l.signal}).then(e=>{if(!u())return;let t=wt(r.result,e);if(!t){this.runInspector={...r,decisionPageStatus:`error`};return}let n=new Map(r.receiptPageCursors);for(let t of e.decisionDisplays)n.set(t.selectorId,i);this.runInspector={status:`ready`,result:t,receiptPageCursors:n}}).catch(e=>{!u()||l.signal.aborted||(this.runInspector=xe(e)?{status:`unauthorized`}:this.isUnknownInspectMethod(e)?{status:`unsupported`}:{...r,decisionPageStatus:`error`})}).finally(()=>{this.inspectorAbort===l&&(this.inspectorAbort=null)})}restartRunInspector(){let e=this.routeData;e.mode!==`run`||!e.selector||this.context.navigate(`activity`,{search:bt(e.selector)})}selectMode(e){this.context.navigate(`activity`,{search:e===`live`?`?view=live`:``})}rebuildEntries(e,t){let n=[],r=e.eventLog,i=Q?r.indexOf(Q):-1,a=i<0?r:r.slice(0,i);for(let e of a.toReversed())n=this.reduceGatewayEvent(n,t,e.event,e.payload,e.ts);(n.length>0||this.entries.length>0)&&(this.entries=n),this.expandedIds.size>0&&(this.expandedIds=new Set),this.streamFollow.atBottom=!0}applyGatewayEvent(e,t,n){if(this.context.gateway!==e)return;if(t.event===`sessions.changed`&&this.sessionActivity.invalidate(),t.event===`presence`){let e=Me(t.payload);this.presencePayload=e?{presence:e}:void 0;return}let r=this.reduceGatewayEvent(this.entries,e.snapshot,t.event,t.payload,n);r!==this.entries&&(this.entries=r)}reduceGatewayEvent(e,t,n,r,i){if(n!==`agent`&&n!==`session.tool`)return e;let a=ln(r,i);return!a||!pe({sessionKey:this.sessionKey,assistantAgentId:t.assistantAgentId,hello:t.hello},a.sessionKey,a.agentId)?e:vn(e,a)}clearEntries(){Q=this.context.gateway.eventLog[0],this.entries=[],this.expandedIds=new Set,this.streamFollow.atBottom=!0}renderMode(){let e=this.routeData;if(e.mode===`sessions`){let t=Qe(this.presencePayload).users;return sn({context:this.context,expandedAutomationDays:this.expandedAutomationDays,filters:{...e.filters,personId:this.sessionActivity.result?.involvingProfileId??e.filters.personId},presenceViewers:t,result:this.sessionActivity.result,loading:this.sessionActivity.loading,error:this.sessionActivity.error,onRetry:()=>this.syncSessionActivity(!0),onAutomationDayToggle:e=>{let t=new Set(this.expandedAutomationDays);t.has(e)?t.delete(e):t.add(e),this.expandedAutomationDays=t},onFiltersChange:e=>this.context.navigate(`activity`,this.sessionActivity.locationForFilters(e,this.routeLocation,this.context.basePath,t))})}return e.mode===`run`?_`<a
          class="activity-run-inspector-back"
          href=${C(`activity`,this.context.basePath)}
          >${T.arrowLeft}${D(`activityFeed.backToSessions`)}</a
        >
        ${Bt({basePath:this.context.basePath,state:this.runInspector,onLoadMoreExecutions:()=>this.loadMoreExecutions(),onLoadMoreDecisions:()=>this.loadMoreDecisions(),selectorId:e.selectorId,selector:e.selector,onRestart:()=>this.restartRunInspector(),onRetry:()=>this.syncRunInspector(this.context.gateway,this.context.gateway.snapshot,!0)})}`:_`<div id="activity-live-panel">
      ${zn({basePath:this.context.basePath,entries:this.entries,filterText:this.filterText,statusFilters:this.statusFilters,toolFilter:this.toolFilter,expandedIds:this.expandedIds,autoFollow:this.autoFollow,onFilterTextChange:e=>this.filterText=e,onToolFilterChange:e=>this.toolFilter=e,onStatusToggle:(e,t)=>{this.statusFilters={...this.statusFilters,[e]:t}},onToggleAutoFollow:e=>this.autoFollow=e,onClear:()=>this.clearEntries(),onExpandAll:()=>{this.expandedIds=new Set(this.entries.map(e=>e.id))},onCollapseAll:()=>{this.expandedIds=new Set},onEntryToggle:(e,t)=>{let n=new Set(this.expandedIds);t?n.add(e):n.delete(e),this.expandedIds=n},onScroll:e=>this.streamFollow.handleScroll(e)})}
    </div>`}render(){let e=this.routeData.mode,t=_`
      ${e===`run`?y:at({id:`activity-mode`,active:e,tabs:[{value:`sessions`,label:D(`activityFeed.sessionsMode`)},{value:`live`,label:D(`activity.runInspector.liveMode`)}],ariaLabel:D(`activity.runInspector.activityView`),panelId:`activity-mode-panel`,className:`activity-mode-tabs`,variant:`sub`,onSelect:e=>this.selectMode(e)})}
      <div
        id="activity-mode-panel"
        role=${e===`run`?y:`tabpanel`}
        aria-labelledby=${e===`run`?y:`activity-mode-tab-${e}`}
      >
        ${this.renderMode()}
      </div>
    `;return _`
      <section class="content-header">
        <div>
          <div class="page-title">${Be(`activity`)}</div>
          ${e===`live`?y:_`<div class="page-sub">${D(`subtitles.activity`)}</div>`}
        </div>
      </section>
      ${st(t,{fillHeight:!0})}
    `}},u([o({context:ze,subscribe:!0})],$.prototype,`context`,void 0),u([je({attribute:!1})],$.prototype,`routeLocation`,void 0),u([v()],$.prototype,`entries`,void 0),u([v()],$.prototype,`filterText`,void 0),u([v()],$.prototype,`statusFilters`,void 0),u([v()],$.prototype,`toolFilter`,void 0),u([v()],$.prototype,`expandedIds`,void 0),u([v()],$.prototype,`expandedAutomationDays`,void 0),u([v()],$.prototype,`autoFollow`,void 0),u([v()],$.prototype,`runInspector`,void 0),u([v()],$.prototype,`presencePayload`,void 0),Gn={header:!0,render:(e={pathname:`/activity`,search:``,hash:``})=>_`<openclaw-activity-page .routeLocation=${e}></openclaw-activity-page>`},customElements.get(`openclaw-activity-page`)||customElements.define(`openclaw-activity-page`,$)})))()}Kn();export{Gn as activityPageComponent};
//# sourceMappingURL=activity-page-BuIU2yyx.js.map