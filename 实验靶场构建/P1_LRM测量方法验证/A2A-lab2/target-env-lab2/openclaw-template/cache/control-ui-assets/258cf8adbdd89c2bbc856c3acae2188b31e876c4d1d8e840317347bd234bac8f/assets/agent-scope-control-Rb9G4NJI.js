import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Ni as t}from"./control-ui-foundation-M1OpanaA.js";import{Gs as n,Ks as r,qs as i,vc as a}from"./control-ui-core-D2lsfrpx.js";import{G as o,K as s,Y as c}from"./lit-runtime-CHxyeUhy.js";import{$t as l,Qt as u,cn as d,rn as f}from"./control-ui-core-BgobXtG8.js";import{h as p}from"./control-ui-boot-new-BAGqfv4I.js";function m(e){let n=e.selectedId??e.selection.state.scopeId??``,a=n?t(n):``,o=e.allowAll!==!1,l=n=>e.agents.some(e=>e.kind===`system`&&t(e.id)===n),f=r(e.agents);if(f.length<=1)return s;let p=new Map(f.map(e=>{let n=t(e.id);return[n,n===e.id?e:{...e,id:n}]}));for(let n of e.additionalAgentIds??[]){if(!n.trim())continue;let e=t(n);!l(e)&&!p.has(e)&&p.set(e,{id:e})}a&&!l(a)&&!p.has(a)&&p.set(a,{id:a});let m=[...p.values()].toSorted((e,t)=>i(e).localeCompare(i(t))),h=l(a)?o?``:m[0]?.id??``:a,g=[...o?[{value:``,label:d(`agentScope.allAgents`),icon:u.users}]:[],...m.map(e=>({value:e.id,label:i(e),agent:e}))];return c`
    <div class="agent-scope-control">
      <openclaw-agent-select
        .options=${g}
        .value=${h}
        .accessibleLabel=${d(`agentScope.label`)}
        .menuLabel=${d(`agentScope.label`)}
        .onSelect=${t=>o?e.selection.setScope(t||null):e.selection.set(t||null)}
      ></openclaw-agent-select>
    </div>
  `}function h(){return(h=e((()=>{o(),f(),n(),a(),p(),l()})))()}export{m as n,h as t};
//# sourceMappingURL=agent-scope-control-Rb9G4NJI.js.map