import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Ni as t}from"./control-ui-foundation-M1OpanaA.js";import{Co as n,Da as r,Ta as i,Tc as a,U as o,bc as s,gc as c,jc as l,ka as u,kc as d,vc as f,yo as p}from"./control-ui-core-D2lsfrpx.js";import{C as ee,G as m,K as h,Y as g,_ as te,b as ne,h as re,m as _,q as v,w as y}from"./lit-runtime-CHxyeUhy.js";import{At as ie,F as ae,I as b,kt as x}from"./control-ui-core-Dt2sK6xA.js";import{$t as S,Qt as C,bt as oe,cn as w,on as T,rn as E,vt as se,yt as D}from"./control-ui-core-BgobXtG8.js";import{Fi as O,Ii as k,Li as A,Pi as j,Vr as M}from"./control-ui-boot-shared-CyyQkA2b.js";import{Ko as N,Wo as P,ds as F,ec as I,ic as L,ls as R,ps as z,rc as B,tc as V}from"./control-ui-boot-shared-CFTqIeXB.js";import{D as H}from"./control-ui-boot-shared-B9XsD0a0.js";import{n as U,r as W,t as G}from"./portaled-hovercard-CgDnlyXl.js";function ce(e){let t=[{agentId:e.sessionsAgentId,result:e.sessionsResult},...Object.entries(e.sessionResultsByAgent).map(([e,t])=>({agentId:e,result:t}))].flatMap(({agentId:e,result:t})=>e?(t?.sessions??[]).map(t=>({row:t,agentId:a(t.key)?.agentId??t.agentId??e})):[]),n=Object.entries(e.childSessionRowsByParent).flatMap(([t,n])=>{let r=a(t)?.agentId??e.sessionsAgentId;return r&&e.loadedChildSessionKeys.has(t)?n.map(e=>({row:e,agentId:a(e.key)?.agentId??e.agentId??r})):[]});return[...t,...n]}function K(e,n,r){let i=a(e)?.agentId??t(n);return`${i}\u0000${c({agentsList:{defaultId:i,mainKey:r.mainKey,scope:r.globalScope?`global`:`agent`}},a(e)||e.toLowerCase()===`global`?e:`agent:${i}:${e}`)}`}function q(e,t){let n=e.filter(e=>e!==void 0);return n.length?t===`first`?Math.min(...n):Math.max(...n):void 0}function J(e,t=`compact`){let n=new Date(e);return g`<time
    datetime=${n.toISOString()}
    title=${n.toLocaleString(T.getLocale())}
    aria-label=${t===`minute-compact`?h:n.toLocaleString(T.getLocale())}
    ><openclaw-elapsed-time
      .startMs=${e}
      .minimumUnit=${t===`minute-compact`?`minute`:`second`}
      .singleUnit=${t===`single-unit`}
    ></openclaw-elapsed-time
  ></time>`}function le(e){return[...new Set((e.entries??[]).map(e=>{let t=e.mode===`webchat`?w(`presence.card.controlUi`):e.mode===`cli`?w(`presence.card.cli`):e.mode===`ui`?w(`presence.card.app`):void 0;return[...new Set([e.deviceFamily,e.platform,t].map(e=>e?.trim()).filter(Boolean))].join(` · `)}).filter(Boolean))].toSorted()}function Y(e,t,i){if(!i&&e.length===0)return h;let a=w(i?`presence.card.recentSessions`:`presence.card.viewingNow`);return g`<section class="person-activity-card__section">
    <h3>${a}</h3>
    ${e.length?g`<div class="person-activity-card__sessions">
          ${re(e.slice(0,3),({row:e,agentId:n})=>K(e.key,n,t),({row:e,agentId:a})=>{let s=n(e.key,e),c=g`<span
                ${i?ne(V):h}
                class="person-activity-card__session-name ${i?`hover-marquee`:`person-activity-card__session-name--multiline`}"
                data-hover-marquee-delay=${i?`250`:h}
                data-hover-marquee-extra-shift=${i?`18`:h}
                >${s}</span
              >`,l=u({face:r(e),sessionKey:e.key,fallbackAgentId:a,basePath:t.routing.basePath,row:e,mainKey:t.mainKey});return g`<a
                class="person-activity-card__session session-row-host"
                href=${l.href}
                @mouseenter=${B}
                @mouseleave=${L}
                @focusin=${B}
                @focusout=${L}
                @click=${n=>{o(n)&&(n.preventDefault(),t.openSession(e,a))}}
                ><span class="person-activity-card__session-icon" aria-hidden="true"
                  >${C.messageSquare}</span
                >
                <span class="person-activity-card__session-copy"
                  >${i?y(s,c):c}
                  ${e.updatedAt==null?h:g`<span class="person-activity-card__session-age"
                        >${J(e.updatedAt,`single-unit`)}</span
                      >`}</span
                >
              </a>`})}
        </div>`:g`<p class="person-activity-card__muted">
          ${w(i?`presence.card.noRecentSessions`:`presence.card.noVisibleSessions`)}
        </p>`}
  </section>`}function ue(e){let{user:t}=e,n=t.entries??[],r=q(n.map(e=>e.onlineSince),`first`),i=q(n.map(e=>e.lastActivityAt),`last`),a=le(t),o=[...new Set(n.flatMap(e=>e.timeZone?.trim()?[e.timeZone.trim()]:[]))].toSorted(),s=new Set(t.watchedSessions.map(t=>K(t,e.watchAgentId,e))),c=new Map;for(let t of ce(e.sessionData)){let n=K(t.row.key,t.agentId,e);c.has(n)||c.set(n,t)}let l=[...c.values()].toSorted((t,n)=>(n.row.updatedAt??0)-(t.row.updatedAt??0)||K(t.row.key,t.agentId,e).localeCompare(K(n.row.key,n.agentId,e))),u=l.filter(({row:t,agentId:n})=>s.has(K(t.key,n,e))),d=l.filter(({row:n,agentId:r})=>!s.has(K(n.key,r,e))&&[n.owner?.actor,n.createdActor].some(e=>F(t,e?.identity))),f=k(t.identity?.id,e.routing);return g`<div class="person-activity-card">
    <header class="person-activity-card__header">
      <openclaw-viewer-avatar
        .user=${t}
        .markAsViewer=${!1}
        variant="footer"
        aria-hidden="true"
      ></openclaw-viewer-avatar>
      <div>
        <h2>${t.name??t.email??w(`presence.card.person`)}</h2>
        <span class="person-activity-card__status"
          ><span aria-hidden="true"></span>${r===void 0?w(`presence.rosterTitle`):g`${w(`presence.card.onlineFor`)} ${J(r,`minute-compact`)}`}</span
        >
      </div>
    </header>
    <dl class="person-activity-card__facts">
      ${a.length||o.length?g`<div>
            <dt>${w(`presence.card.where`)}</dt>
            <dd>
              ${a.map(e=>g`<span>${e}</span>`)}${o.map(e=>g`<small>${w(`presence.card.reportedTimeZone`,{zone:e})}</small>`)}
            </dd>
          </div>`:h}
      <div>
        <dt>${w(`presence.card.lastActivity`)}</dt>
        <dd>
          ${i===void 0?w(`presence.card.notObserved`):g`<span>${J(i)} ${w(`presence.card.ago`)}</span>`}
        </dd>
      </div>
    </dl>
    ${Y(u,e,!1)}${Y(d,e,!0)}
    ${f?g`<footer>
          <a href=${f.href} @click=${f.open}
            >${w(`presence.card.viewActivity`)}<span aria-hidden="true"
              >${C.chevronRight}</span
            ></a
          >
        </footer>`:h}
  </div>`}function X(){return(X=e((()=>{m(),ee(),te(),_(),E(),I(),R(),p(),i(),f(),S(),O(),M(),j()})))()}var Z,Q;function $(){return($=e((()=>{m(),x(),E(),R(),P(),i(),f(),D(),X(),O(),W(),Z=0,Q=class{constructor(e){this.host=e,this.active=null,this.portal=new G(()=>this.close(),100),this.observer=new MutationObserver(()=>this.sync()),this.suppressFocus=!1,this.lastOpenAt=-1/0,this.outsidePointer=e=>{e.target instanceof Node&&!this.active?.row.contains(e.target)&&!this.portal.card?.contains(e.target)&&this.close()},this.outsideFocus=e=>{e.target instanceof Node&&!this.active?.row.contains(e.target)&&!this.portal.card?.contains(e.target)&&this.close()},this.outsideKey=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.portal.card?.contains(document.activeElement)&&this.returnFocus(),this.close())},this.stopLocale=T.subscribe(()=>this.sync())}scope(){return JSON.stringify([this.host.activeRouteId,this.host.sessionKey,this.host.sessionDataContext?.gateway.connectionRevision])}handleEvent(e,t){let n=e.target instanceof Element?e.target.closest(`.sidebar-online__row`):null;if(e.type===`keydown`&&e instanceof KeyboardEvent){if(e.key===`Tab`&&!e.shiftKey&&e.target===this.active?.trigger){let t=this.portal.focusables()[0];t&&(e.preventDefault(),t.focus())}return}if(n&&!(t!==void 0&&e.type!==`click`&&!se(n,e.type===`focusin`?`focus`:`pointer`,!0))){if(e.type===`click`){if(this.active?.row===n&&this.portal.explicitHold){this.close();return}this.activate(n,0),this.portal.explicitHold=!0,this.show()}else if(e.type===`pointerover`&&e instanceof PointerEvent){if(e.pointerType===`touch`||!globalThis.matchMedia?.(`(hover: hover)`).matches||this.portal.explicitHold&&this.active?.row!==n)return;let r=this.portal.card||performance.now()-this.lastOpenAt<300?80:450;this.activate(n,oe(t??performance.now(),r)),this.portal.pointerInside=!0,this.portal.clearClose()}else if(e.type===`pointerout`&&e instanceof PointerEvent&&this.active?.row===n){if(e.relatedTarget instanceof Node&&n.contains(e.relatedTarget))return;this.portal.schedulePointerExit()}else if(e.type===`focusin`&&!this.suppressFocus)this.activate(n,0),this.portal.focusInside=!0,this.portal.clearClose(),this.show();else if(e.type===`focusout`&&e instanceof FocusEvent&&this.active?.row===n){if(e.relatedTarget instanceof Node&&n.contains(e.relatedTarget))return;this.portal.focusInside=!1,this.portal.scheduleClose()}}}activate(e,t){let n=e.querySelector(`[data-online-user-key]`)?.dataset.onlineUserKey,r=e.querySelector(`.sidebar-online__person`);if(!n||!r||!this.host.connected||this.active?.id===n&&this.active.row===e)return;this.close();let i=this.host.sessionDataContext?.gateway;!i||i.snapshot.phase!==`connected`||(this.active={id:n,row:e,trigger:r,scope:this.scope(),gateway:i,client:i.snapshot.client},this.portal.markTrigger(r),this.observer.observe(this.host,{childList:!0,subtree:!0}),document.addEventListener(`pointerdown`,this.outsidePointer,!0),document.addEventListener(`focusin`,this.outsideFocus,!0),document.addEventListener(`keydown`,this.outsideKey,!0),this.portal.scheduleOpen(t,()=>{this.portal.held&&this.show()}))}isCurrent(){let e=this.active,t=this.host.sessionDataContext?.gateway;return!!(e&&this.host.isConnected&&this.host.connected&&t?.snapshot.phase===`connected`&&e.gateway===t&&e.client===t.snapshot.client&&e.scope===this.scope()&&this.host.contains(e.row)&&!this.host.collapsedSessionSections.has(`online`))}sync(){this.isCurrent()?this.portal.card&&this.show():this.close()}show(){let e=this.active,t=this.host.sessionDataContext;if(!e||!t||!this.isCurrent()){this.close();return}let n=this.host.sessionData,i=b({snapshotUser:t.gateway.snapshot.selfUser,presenceEntries:ae(n.presencePayload),presenceInstanceId:n.presenceInstanceId}),a=z(n.presencePayload,i,n.presenceInstanceId).find(t=>H(t)===e.id);if(!a){this.close();return}let o={agentsList:t.agents.state.agentsList,hello:t.gateway.snapshot.hello},c=this.portal.card,f=c??U(`openclaw-person-activity-${++Z}`,`session-progress-hovercard person-activity-hovercard`),p=f.contains(document.activeElement)?document.activeElement:null;if(f.setAttribute(`aria-label`,w(`presence.card.ariaLabel`,{name:a.name??a.email??w(`presence.card.person`)})),v(ue({user:a,sessionData:n,watchAgentId:l(o),mainKey:d(o),globalScope:s(o),routing:A({basePath:this.host.basePath,navigate:(e,t)=>this.host.onNavigate?.(e,t)},()=>this.close()),openSession:(n,i)=>{let a=r(n),s=u({face:a,sessionKey:n.key,row:n,fallbackAgentId:i,basePath:this.host.basePath,mainKey:d(o)});this.close(),N(this.host,{face:a,sessionKey:n.key,commit:()=>this.host.sessionDataContext?.gateway!==e.gateway||t.gateway.snapshot.client!==e.client||t.gateway.snapshot.phase!==`connected`||e.scope!==this.scope()?!1:(this.host.prepareSessionNavigation(n.key,s.options.pathname),this.host.onNavigate?.(a,s.options),ie({selection:t.agentSelection,gateway:t.gateway,sessionKey:n.key,agentId:i}),!0)})}}),f),c){if(p&&!f.contains(document.activeElement)){let e=p instanceof HTMLAnchorElement?this.portal.focusables().find(e=>e instanceof HTMLAnchorElement&&e.href===p.href):void 0;e?e.focus({preventScroll:!0}):this.returnFocus()}this.portal.position();return}this.lastOpenAt=performance.now(),f.addEventListener(`pointerenter`,()=>{this.portal.pointerOverCard=!0,this.portal.clearClose()}),f.addEventListener(`pointerleave`,()=>{this.portal.pointerOverCard=!1,this.portal.scheduleClose()}),f.addEventListener(`focusin`,()=>{this.portal.cardFocusInside=!0,this.portal.clearClose()}),f.addEventListener(`focusout`,e=>{e.relatedTarget instanceof Node&&f.contains(e.relatedTarget)||(this.portal.cardFocusInside=!1,this.portal.scheduleClose())}),f.addEventListener(`keydown`,e=>{let t=this.portal.focusables();e.key===`Tab`&&document.activeElement===(e.shiftKey?t[0]:t.at(-1))&&(e.preventDefault(),this.returnFocus(),this.close())}),this.portal.mount(e.row,f,`horizontal`,!0,()=>v(h,f))}returnFocus(){this.suppressFocus=!0,this.active?.trigger.focus({preventScroll:!0}),this.suppressFocus=!1,this.portal.focusInside=document.activeElement===this.active?.trigger}close(){this.portal.card&&(this.lastOpenAt=performance.now()),this.observer.disconnect(),document.removeEventListener(`pointerdown`,this.outsidePointer,!0),document.removeEventListener(`focusin`,this.outsideFocus,!0),document.removeEventListener(`keydown`,this.outsideKey,!0),this.portal.reset(),this.active?.trigger.setAttribute(`aria-haspopup`,`dialog`),this.active?.trigger.setAttribute(`aria-expanded`,`false`),this.active=null}dismiss(){let e=this.active!==null;return this.close(),e}dispose(){this.close(),this.stopLocale()}}})))()}$();export{Q as SidebarPeopleRuntime};
//# sourceMappingURL=sidebar-people.runtime-DqNM-07i.js.map