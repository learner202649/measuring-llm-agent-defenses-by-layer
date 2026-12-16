import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{$t as t,Ii as n,Pn as r,Qt as i,Yt as a,mn as o,or as s,sn as c,vn as l}from"./control-ui-foundation-M1OpanaA.js";import{$r as u,Ha as d,Qr as f,S as p,Ua as m,ei as h,fl as g,fs as _,g as v,h as y,ir as b,u as x,ul as S,us as C,vr as w,w as T,y as E,yr as D}from"./control-ui-core-D2lsfrpx.js";import{G as O,I as k,K as A,Q as j,R as ee,Y as M,Z as N,it as P,ot as F}from"./lit-runtime-CHxyeUhy.js";import{En as I,Tn as L,_ as R,fn as te,g as z}from"./control-ui-core-Dt2sK6xA.js";import{Xt as B,cn as V,rn as H,rt as U}from"./control-ui-core-BgobXtG8.js";import{Hr as ne,Vr as re,_ as ie,g as ae,h as oe,y as se}from"./control-ui-boot-shared-B3N5J7_O.js";import{Cr as ce,Ct as le,Dr as ue,Er as de,Io as fe,Sr as pe,Tr as me,ir as he,rr as ge,wr as _e}from"./control-ui-boot-shared-CyyQkA2b.js";import{Et as ve,Ft as ye,It as be,zt as W}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as xe,t as Se}from"./settings-workspace-BrhS_ik_.js";import{n as Ce,t as we}from"./gateway-page-controller-5V_f4InG.js";import{n as Te,t as Ee}from"./agent-scope-control-Rb9G4NJI.js";import{a as De,i as Oe,o as ke,r as Ae}from"./usage-CDoYcI6B.js";import{a as je,i as Me,n as Ne,o as Pe,r as Fe,s as Ie}from"./usage-CCRuKXns.js";import{n as Le,r as Re,t as ze}from"./request-usage-snapshot-CLQP9YAP.js";function Be(e,t){return[e,t].some(e=>e&&e.status!==`fresh`)}function Ve(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function He(e){return C(e,`request failed`)}function Ue(e,t,n,r,i){if(r&&e.length>0)for(let r of e.slice(-1)){let i=n.indexOf(r),a=n.indexOf(t);if(i!==-1&&a!==-1){let[t,r]=i<a?[i,a]:[a,i];return[...new Set([...e,...n.slice(t,r+1)])]}}return e.includes(t)?e.filter(e=>e!==t):i?[...e,t]:[t]}function We(e,t,n,r){if(r&&e.length>0){let r=n.indexOf(e.at(-1)??``),i=n.indexOf(t);if(r!==-1&&i!==-1){let[t,a]=r<i?[r,i]:[i,r];return[...new Set([...e,...n.slice(t,a+1)])]}}return e.length===1&&e[0]===t?[]:[t]}function Ge(e){let t=e.split(`
`),n=new Map,r=[];for(let e of t){let t=/^\[Tool:\s*([^\]]+)\]/.exec(e.trim())?.[1];if(t){n.set(t,(n.get(t)??0)+1);continue}e.trim().startsWith(`[Tool Result]`)||r.push(e)}let i=Array.from(n.entries()).toSorted((e,t)=>t[1]-e[1]),a=i.reduce((e,[,t])=>e+t,0);return{tools:i,summary:i.length>0?`Tools: ${i.map(([e,t])=>`${e}×${t}`).join(`, `)} (${a} calls)`:``,cleanContent:r.join(`
`).trim()}}var Ke,qe,Je,G,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st;function K(){return(K=e((()=>{_(),Ke=e=>n(e),qe=e=>{let t=e.replace(/[.+^${}()|[\]\\]/g,`\\$&`).replace(/\*/g,`.*`).replace(/\?/g,`.`);return RegExp(`^${t}$`,`i`)},Je=e=>{let t=n(e);if(!t)return null;t.startsWith(`$`)&&(t=t.slice(1));let r=1;if(t.endsWith(`k`)?(r=1e3,t=t.slice(0,-1)):t.endsWith(`m`)&&(r=1e6,t=t.slice(0,-1)),!/^\d+(?:\.\d+)?$/.test(t))return null;let i=Number(t)*r;return!Number.isFinite(i)||!Number.isSafeInteger(Math.round(i))?null:i},G=e=>(e.match(/(?:[^\s"]|"[^"]*")+/g)??[]).map(e=>{let t=e.replace(/^"(.*)"$/u,`$1`),n=t.indexOf(`:`);return n>0?{key:t.slice(0,n),value:t.slice(n+1).replace(/^"(.*)"$/u,`$1`),raw:t}:{value:t,raw:e}}),Ye=e=>[e.label,e.key,e.sessionId].filter(e=>!!e).map(e=>n(e)),Xe=e=>{let t=new Set;e.modelProvider&&t.add(n(e.modelProvider)),e.providerOverride&&t.add(n(e.providerOverride)),e.origin?.provider&&t.add(n(e.origin.provider));for(let r of e.usage?.modelUsage??[])r.provider&&t.add(n(r.provider));return Array.from(t)},Ze=e=>{let t=new Set;e.model&&t.add(n(e.model));for(let r of e.usage?.modelUsage??[])r.model&&t.add(n(r.model));return Array.from(t)},Qe=e=>(e.usage?.toolUsage?.tools??[]).map(e=>n(e.name)),$e={tools:e=>(e.usage?.toolUsage?.totalCalls??0)>0,errors:e=>(e.usage?.messageCounts?.errors??0)>0,context:e=>e.hasContextWeight===!0,usage:e=>!!e.usage,model:e=>Ze(e).length>0,provider:e=>Xe(e).length>0},et=(e,t)=>e>=t,tt=(e,t)=>e<=t,nt={mintokens:[e=>e.usage?.totalTokens??0,et],maxtokens:[e=>e.usage?.totalTokens??0,tt],mincost:[e=>e.usage?.totalCost??0,et],maxcost:[e=>e.usage?.totalCost??0,tt],minmessages:[e=>e.usage?.messageCounts?.total??0,et],maxmessages:[e=>e.usage?.messageCounts?.total??0,tt]},rt=new Set([`agent`,`channel`,`chat`,`provider`,`model`,`tool`,`label`,`key`,`session`,`id`,`has`,...Object.keys(nt)]),it=new Set([`channel`,`provider`,`model`,`tool`]),at=()=>!0,ot=(e,t,r)=>{if(e.key&&!rt.has(t))return r.push(`Unknown filter: ${e.key}`),at;e.key&&e.value===``&&r.push(`Missing value for ${e.key}`);let i=Ke(e.value??``),a=Object.hasOwn(nt,t)?nt[t]:void 0,o=a&&e.value?Je(e.value):null;if(a&&e.value&&o===null&&r.push(`Invalid number for ${e.key}`),t===`has`){let t=Object.hasOwn($e,i)?$e[i]:void 0;return e.value&&!t&&r.push(`Unknown has:${e.value}`),t??at}if(!i)return at;if(!e.key)return e=>Ye(e).some(e=>e.includes(i));switch(t){case`agent`:return e=>n(e.agentId).includes(i);case`channel`:return e=>n(e.channel).includes(i);case`chat`:return e=>n(e.chatType).includes(i);case`provider`:return e=>Xe(e).some(e=>e.includes(i));case`model`:return e=>Ze(e).some(e=>e.includes(i));case`tool`:return e=>Qe(e).some(e=>e.includes(i));case`label`:return e=>n(e.label).includes(i);case`key`:case`session`:case`id`:if(i.includes(`*`)||i.includes(`?`)){let e;return t=>(e??=qe(i),e.test(t.key)||(t.sessionId?e.test(t.sessionId):!1))}return e=>n(e.key).includes(i)||n(e.sessionId).includes(i)}if(!a||o===null)return at;let[s,c]=a;return e=>c(s(e),o)},st=(e,t)=>{let n=G(t);if(n.length===0)return{sessions:e,warnings:[]};let r=[],i=new Map,a=n.map(e=>{let t=Ke(e.key??``),n=ot(e,t,r);if(!it.has(t))return n;let a=i.get(t)??[];return e.value&&a.push(n),i.set(t,a),e=>a.length===0||a.some(t=>t(e))});return{sessions:e.filter(e=>a.every(t=>t(e))),warnings:r}}})))()}function ct(e,t){return h(t)?{clearData:!0,status:me(_e(),f(`usage details`))}:{clearData:!1,status:me(e,He(t))}}function lt(){return(lt=e((()=>{de(),u(),K()})))()}function ut(e,t,n,r){let i=null,a=_e(),o=new ae(e,{autoRun:!1,args:()=>[null,``],task:async([e,t],{signal:r})=>e&&t?{sessionKey:t,data:await n(e,t,r)}:ie,onComplete:e=>{i=e,a=ce()},onError:e=>{let t=ct(a,e);t.clearData&&(i=null),a=t.status}}),s=()=>{o.run([null,``])};return{get data(){return i?.data??null},get status(){return a},get loading(){return o.status===se.PENDING},load(e){let n=t.client;if(!n||!t.connected)return Promise.resolve();let c=r?.(e)!==!1;return(i?.sessionKey!==e||!c)&&(i=null,a=_e()),c?(a=pe(a),o.run([n,e])):(s(),Promise.resolve())},cancel:s,clear(){i=null,a=_e(),s()}}}var dt;function ft(){return(ft=e((()=>{oe(),de(),lt(),dt=class{constructor(e,t,n,r){this.timeSeries=ut(e,t,ke),this.sessionLogs=ut(e,t,async(e,t)=>{let n=await De(e,t);return Array.isArray(n.logs)?n.logs:null}),this.contextWeight=ut(e,t,(e,t,i)=>{let a=n(),o=r().find(e=>e.key===t)?.agentId??a.agentId;return Oe(e,{...a,agentId:o},t,i)},e=>r().some(t=>t.key===e&&t.hasContextWeight))}load(e){this.timeSeries.load(e),this.sessionLogs.load(e),this.contextWeight.load(e)}cancel(){this.timeSeries.cancel(),this.sessionLogs.cancel(),this.contextWeight.cancel()}clear(){this.timeSeries.clear(),this.sessionLogs.clear(),this.contextWeight.clear()}}})))()}function pt({agentId:e,key:t}){return JSON.stringify([e,t])}function mt(e,t,n){return new ae(e,{autoRun:!1,args:()=>[null],task:async([e],{signal:r})=>{if(!e)return ie;let i=t.capture();if(!i)throw Error(V(`common.offline`));let a=`openclaw-usage-${Ve()}.json`,o=new Map;if(e.sessions.some(e=>e.hasContextWeight)){let t=await Ae(i.client,n(),{includeContextWeight:!0,signal:r});if(o=new Map(t.sessions.map(e=>[pt(e),e.contextWeight])),e.sessions.some(e=>e.hasContextWeight&&!o.get(pt(e))))throw Error(V(`usage.export.changed`))}return{connection:i,filename:a,data:{...e,sessions:e.sessions.map(e=>({...e,contextWeight:o.get(pt(e))??null}))}}},onComplete:({connection:e,filename:n,data:r})=>{t.isCurrent(e)&&le(n,JSON.stringify(r,null,2),`application/json;charset=utf-8`)},onError:e=>{m({message:`${V(`usage.export.label`)}: ${He(e)}`})}})}function ht(){return(ht=e((()=>{oe(),H(),d(),K()})))()}function gt(e,t,n){let r=t?.sessions.map(e=>e.agentId).filter(e=>!!e?.trim())??[];return M`
    ${be({title:I(`usage`),subtitle:L(`usage`),actions:Te({agents:e.agents.state.agentsList?.agents??[],additionalAgentIds:r,selection:e.agentSelection})})}
    ${xe(n)}
  `}function _t(){return(_t=e((()=>{O(),te(),Ee(),ve(),Se()})))()}var vt;function yt(){return(yt=e((()=>{vt=[`channel`,`agent`,`provider`,`model`,`messages`,`tools`,`errors`,`duration`]})))()}function bt(){return{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,totalCost:0,inputCost:0,outputCost:0,cacheReadCost:0,cacheWriteCost:0,missingCostEntries:0}}function xt(e,t){if(e.input+=t.input,e.output+=t.output,e.cacheRead+=t.cacheRead,e.cacheWrite+=t.cacheWrite,e.totalTokens+=t.totalTokens,e.totalCost+=t.totalCost,e.inputCost+=t.inputCost,e.outputCost+=t.outputCost,e.cacheReadCost+=t.cacheReadCost,e.cacheWriteCost+=t.cacheWriteCost,e.missingCostEntries+=t.missingCostEntries,t.missingCostByModel){e.missingCostByModel??={};for(let[n,r]of Object.entries(t.missingCostByModel))e.missingCostByModel[n]=(e.missingCostByModel[n]??0)+r}}function St(e,t){return JSON.stringify([e??`unknown`,t??`unknown`])}function Ct(e,t,n){return JSON.stringify([e,t??`unknown`,n??`unknown`])}function wt(){return{count:0,sum:0,min:1/0,max:0,p95Max:0}}function Tt(e,t){e.count+=t.count,e.sum+=t.avgMs*t.count,e.min=Math.min(e.min,t.minMs),e.max=Math.max(e.max,t.maxMs),e.p95Max=Math.max(e.p95Max,t.p95Ms)}function Et(e){return{count:e.count,avgMs:e.count?e.sum/e.count:0,minMs:e.min===1/0?0:e.min,maxMs:e.max,p95Ms:e.p95Max}}function Dt(e,t,n){let r=e.get(t)??{provider:n.provider,model:n.model,count:0,totals:bt()};r.count+=n.count,xt(r.totals,n.totals),e.set(t,r)}function Ot(e,t,n){if(!t)return;let r=e.get(t)??bt();xt(r,n),e.set(t,r)}function kt(e,t){return t.totals.totalCost-e.totals.totalCost||t.totals.totalTokens-e.totals.totalTokens}function At(){let e=bt(),t={total:0,user:0,assistant:0,toolCalls:0,toolResults:0,errors:0},n=new Map,r=new Map,i=new Map,a=new Map,o=new Map,s=new Map,c=new Map,l=new Map,u=wt(),d=0,f=0;function p(e){let t=s.get(e);return t||(t={date:e,tokens:0,cost:0,messages:0,toolCalls:0,errors:0},s.set(e,t)),t}function m({usage:s,agentId:m,channel:h}){if(s){xt(e,s),f=Math.max(f,s.durationMs??0),(s.firstActivity!==void 0||(s.messageCounts?.total??0)>0)&&(d+=1),s.messageCounts&&(t.total+=s.messageCounts.total,t.user+=s.messageCounts.user,t.assistant+=s.messageCounts.assistant,t.toolCalls+=s.messageCounts.toolCalls,t.toolResults+=s.messageCounts.toolResults,t.errors+=s.messageCounts.errors);for(let e of s.toolUsage?.tools??[])n.set(e.name,(n.get(e.name)??0)+e.count);for(let e of s.modelUsage??[])Dt(r,St(e.provider,e.model),e),Dt(i,e.provider??`unknown`,{...e,model:void 0});Ot(a,m,s),Ot(o,h,s),s.latency&&s.latency.count>0&&Tt(u,s.latency);for(let e of s.dailyLatency??[]){let t=c.get(e.date)??wt();Tt(t,e),c.set(e.date,t)}for(let e of s.dailyBreakdown??[]){let t=p(e.date);t.tokens+=e.tokens,t.cost+=e.cost}for(let e of s.dailyMessageCounts??[]){let t=p(e.date);t.messages+=e.total,t.toolCalls+=e.toolCalls,t.errors+=e.errors}for(let e of s.dailyModelUsage??[]){let t=Ct(e.date,e.provider,e.model),n=l.get(t)??{date:e.date,provider:e.provider,model:e.model,tokens:0,cost:0,count:0};n.tokens+=e.tokens,n.cost+=e.cost,n.count+=e.count,l.set(t,n)}}}function h(){let e=Array.from(n,([e,t])=>({name:e,count:t})).toSorted((e,t)=>t.count-e.count);return{sessionCount:d,...f>0?{longestSessionDurationMs:f}:{},messages:t,tools:{totalCalls:e.reduce((e,{count:t})=>e+t,0),uniqueTools:n.size,tools:e},byModel:Array.from(r.values()).toSorted(kt),byProvider:Array.from(i.values()).toSorted(kt),byAgent:Array.from(a,([e,t])=>({agentId:e,totals:t})).toSorted((e,t)=>t.totals.totalCost-e.totals.totalCost),byChannel:Array.from(o,([e,t])=>({channel:e,totals:t})).toSorted((e,t)=>t.totals.totalCost-e.totals.totalCost),latency:u.count>0?Et(u):void 0,dailyLatency:Array.from(c,([e,t])=>({date:e,...Et(t)})).toSorted((e,t)=>e.date.localeCompare(t.date)),modelDaily:Array.from(l.values()).toSorted((e,t)=>e.date.localeCompare(t.date)||t.cost-e.cost),daily:Array.from(s.values()).toSorted((e,t)=>e.date.localeCompare(t.date))}}return{totals:e,add:m,finish:h}}function jt(){return(jt=e((()=>{})))()}function Mt(e){return Math.round(e/en)}function q(e){return x(e,{thousandsSuffix:`K`,trimTrailingZero:!1})}function J(e,t=2){return`$${e.toFixed(t)}`}function Nt(e){return new Date(Date.UTC(1970,0,1,e)).toLocaleTimeString(void 0,{hour:`numeric`,timeZone:`UTC`})}function Pt(e,t,n){let r=e.usage;if(!r)return!1;let i=r.firstActivity??e.updatedAt,a=r.lastActivity??e.updatedAt;if(!i||!a)return!1;let o=Math.min(i,a),s=Math.max(i,a);if(o===s){let e=new Date(o);return n({usage:r,hour:It(e,t),weekday:Lt(e,t),share:1}),!0}let c=(s-o)/6e4,l=o;for(;l<s;){let e=new Date(l),i=Bt(e,t),a=Math.min(i.getTime(),s),o=Math.max((a-l)/6e4,0);n({usage:r,hour:It(e,t),weekday:Lt(e,t),share:o/c}),l=a+1}return!0}function Ft(e,t){let r=Array.from({length:24},()=>0),i=Array.from({length:24},()=>0);for(let n of e){let e=n.usage;if(!e?.messageCounts||e.messageCounts.total===0)continue;let a=e.messageCounts;if(e.utcQuarterHourMessageCounts&&e.utcQuarterHourMessageCounts.length>0){for(let n of e.utcQuarterHourMessageCounts){let e=zt(n.date,n.quarterIndex,t);e&&(r[e.hour]=(r[e.hour]??0)+n.errors,i[e.hour]=(i[e.hour]??0)+n.total)}continue}Pt(n,t,({hour:e,share:t})=>{r[e]=(r[e]??0)+(a.errors??0)*t,i[e]=(i[e]??0)+a.total*t})}return i.map((e,t)=>{let n=r[t]??0;return{hour:t,rate:e>0?n/e:0,errors:n,msgs:e}}).filter(e=>e.msgs>0&&e.errors>0).toSorted((e,t)=>t.rate-e.rate).slice(0,5).map(e=>({label:Nt(e.hour),value:`${(e.rate*100).toFixed(2)}%`,sub:`${Math.round(e.errors)} ${n(V(`usage.overview.errors`))} · ${Math.round(e.msgs)} ${V(`usage.overview.messagesAbbrev`)}`}))}function It(e,t){return t===`utc`?e.getUTCHours():e.getHours()}function Lt(e,t){return t===`utc`?e.getUTCDay():e.getDay()}function Rt(e,t){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!n||!Number.isInteger(t)||t<0||t>95)return null;let[,r,i,a]=n,o=Number(r),s=Number(i),c=Number(a),l=new Date(Date.UTC(o,s-1,c,0,t*15));return Number.isNaN(l.valueOf())||l.getUTCFullYear()!==o||l.getUTCMonth()!==s-1||l.getUTCDate()!==c?null:l}function zt(e,t,n){let r=Rt(e,t);return r?{hour:It(r,n),weekday:Lt(r,n)}:null}function Bt(e,t){let n=new Date(e);return t===`utc`?n.setUTCMinutes(59,59,999):n.setMinutes(59,59,999),n}function Vt(e,t,n){let r=e.usage?.utcQuarterHourTokenUsage;if(!r||r.length===0)return!1;let i=!1;for(let e of r){if(e.totalTokens<=0)continue;let r=zt(e.date,e.quarterIndex,t);r&&(i=!0,n({hour:r.hour,weekday:r.weekday,tokens:e.totalTokens}))}return i}function Ht(e,t,n){let r=e.usage,i=r?.firstActivity??e.updatedAt,a=r?.lastActivity??e.updatedAt;if(!i||!a)return!1;let o=Math.min(i,a),s=Math.max(i,a),c=o;for(;c<=s;){let e=new Date(c),r=It(e,n);if(t.includes(r))return!0;let i=Bt(e,n);c=Math.min(i.getTime(),s)+1}return!1}function Ut(e,t,n){if(t.length===0)return!0;let r=!1;return Vt(e,n,({hour:e})=>{t.includes(e)&&(r=!0)})?r:Ht(e,t,n)}function Wt(e,t){let n=Array.from({length:24},()=>0),r=Array.from({length:7},()=>0),i=0,a=!1;for(let o of e){let e=o.usage;if(!(!e||!e.totalTokens||e.totalTokens<=0)){if(i+=e.totalTokens,Vt(o,t,({hour:e,weekday:t,tokens:i})=>{n[e]=(n[e]??0)+i,r[t]=(r[t]??0)+i})){a=!0;continue}Pt(o,t,({usage:e,hour:t,weekday:i,share:a})=>{n[t]=(n[t]??0)+e.totalTokens*a,r[i]=(r[i]??0)+e.totalTokens*a})&&(a=!0)}}let o=[V(`usage.mosaic.sun`),V(`usage.mosaic.mon`),V(`usage.mosaic.tue`),V(`usage.mosaic.wed`),V(`usage.mosaic.thu`),V(`usage.mosaic.fri`),V(`usage.mosaic.sat`)].map((e,t)=>({label:e,tokens:r[t]??0}));return{hasData:a,totalTokens:i,hourTotals:n,weekdayTotals:o}}function Gt(e,t,r,i){let a=Wt(e,t);if(!a.hasData)return W({title:V(`usage.mosaic.title`),description:V(`usage.mosaic.subtitleEmpty`),actions:M`
          <div class="usage-mosaic-total">
            ${q(0)} ${n(V(`usage.metrics.tokens`))}
          </div>
        `},M`
        <div class="usage-panel usage-mosaic">
          <div class="usage-empty-block usage-empty-block--compact">
            ${V(`usage.mosaic.noTimelineData`)}
          </div>
        </div>
      `);let o=Math.max(...a.hourTotals,1),s=Math.max(...a.weekdayTotals.map(e=>e.tokens),1);return W({title:V(`usage.mosaic.title`),description:V(`usage.mosaic.subtitle`,{zone:V(t===`utc`?`usage.filters.timeZoneUtc`:`usage.filters.timeZoneLocal`)}),actions:M`
        <div class="usage-mosaic-total">
          ${q(a.totalTokens)}
          ${n(V(`usage.metrics.tokens`))}
        </div>
      `},M`
      <div class="usage-panel usage-mosaic">
        <div class="usage-mosaic-grid">
          <div class="usage-mosaic-section">
            <div class="usage-mosaic-section-title">${V(`usage.mosaic.dayOfWeek`)}</div>
            <div class="usage-daypart-grid">
              ${a.weekdayTotals.map(e=>{let t=Math.min(e.tokens/s,1),n=e.tokens>0?`color-mix(in srgb, var(--accent) ${(12+t*60).toFixed(1)}%, transparent)`:`transparent`;return M`
                  <div class="usage-daypart-cell" style="background: ${n};">
                    <div class="usage-daypart-label">${e.label}</div>
                    <div class="usage-daypart-value">${q(e.tokens)}</div>
                  </div>
                `})}
            </div>
          </div>
          <div class="usage-mosaic-section">
            <div class="usage-mosaic-section-title">
              <span>${V(`usage.filters.hours`)}</span>
              <span class="usage-mosaic-sub">0 → 23</span>
            </div>
            <div class="usage-hour-grid">
              ${a.hourTotals.map((e,t)=>{let a=Math.min(e/o,1),s=e>0?`color-mix(in srgb, var(--accent) ${(8+a*70).toFixed(1)}%, transparent)`:`transparent`,c=`${t}:00 · ${q(e)} ${n(V(`usage.metrics.tokens`))}`,l=a>.7?`color-mix(in srgb, var(--accent) 60%, transparent)`:`color-mix(in srgb, var(--accent) 24%, transparent)`,u=r.includes(t);return M`
                  <button
                    type="button"
                    class="usage-hour-cell ${u?`selected`:``}"
                    style="background: ${s}; border-color: ${l};"
                    title="${c}"
                    aria-label=${c}
                    aria-pressed=${u?`true`:`false`}
                    @click=${e=>i(t,e.shiftKey)}
                  ></button>
                `})}
            </div>
            <div class="usage-hour-labels">
              <span>${V(`usage.mosaic.midnight`)}</span>
              <span>${V(`usage.mosaic.fourAm`)}</span>
              <span>${V(`usage.mosaic.eightAm`)}</span>
              <span>${V(`usage.mosaic.noon`)}</span>
              <span>${V(`usage.mosaic.fourPm`)}</span>
              <span>${V(`usage.mosaic.eightPm`)}</span>
            </div>
            <div class="usage-hour-legend">
              <span></span>
              ${V(`usage.mosaic.legend`)}
            </div>
          </div>
        </div>
      </div>
    `)}function Kt(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function qt(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[,n,r,i]=t,a=Number(n),o=Number(r)-1,s=Number(i),c=new Date(a,o,s);return Number.isNaN(c.valueOf())||c.getFullYear()!==a||c.getMonth()!==o||c.getDate()!==s?null:c}function Jt(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let n=Number(t[1]),r=Number(t[2]),i=Number(t[3]),a=Date.UTC(n,r-1,i),o=new Date(a);return o.getUTCFullYear()!==n||o.getUTCMonth()!==r-1||o.getUTCDate()!==i?null:a/tn}function Yt(e){return new Date(e*tn).toISOString().slice(0,10)}function Xt(e){let t=qt(e);return t?t.toLocaleDateString(void 0,{month:`short`,day:`numeric`}):e}function Zt(e){let t=qt(e);return t?t.toLocaleDateString(void 0,{month:`long`,day:`numeric`,year:`numeric`}):e}function Qt(e,t,n){let r=Jt(t),i=Jt(n);if(r===null||i===null||r>i)return null;let a=bt();for(let t of e){let e=Jt(t.date);e!==null&&e>=r&&e<=i&&xt(a,t)}return{days:i-r+1,startDate:t,endDate:n,totals:a}}function $t(e,t,n,r=[1,7,30,90]){let i=Jt(t),a=Jt(n);if(i===null||a===null||i>a)return[];let o=a-i+1;return Array.from(new Set(r.map(e=>Math.max(1,Math.trunc(e))))).filter(e=>e<o).toSorted((e,t)=>e-t).map(t=>Qt(e,Yt(a-t+1),n)).filter(e=>e!==null)}var en,tn,nn,rn;function an(){return(an=e((()=>{O(),jt(),ve(),H(),T(),en=4,tn=864e5,nn=(e,t)=>{if(e.length===0)return t??{messages:{total:0,user:0,assistant:0,toolCalls:0,toolResults:0,errors:0},tools:{totalCalls:0,uniqueTools:0,tools:[]},byModel:[],byProvider:[],byAgent:[],byChannel:[],daily:[]};let n=At();for(let t of e)n.add(t);return n.finish()},rn=(e,t,n)=>{let r=0,i=0;for(let t of e){let e=t.usage?.durationMs??0;e>0&&(r+=e,i+=1)}let a=i?r/i:0,o=t&&r>0?t.totalTokens/(r/6e4):void 0,s=t&&r>0?t.totalCost/(r/6e4):void 0,c=n.messages.total?n.messages.errors/n.messages.total:0,l;for(let e of n.daily){if(e.messages<=0||e.errors<=0)continue;let t={date:e.date,errors:e.errors,messages:e.messages,rate:e.errors/e.messages};(!l||t.rate>l.rate||t.rate===l.rate&&t.errors>l.errors)&&(l=t)}return{durationSumMs:r,durationCount:i,avgDurationMs:a,throughputTokensPerMin:o,throughputCostPerMin:s,errorRate:c,peakErrorDay:l}}})))()}function on(e){return/^[ \t\r\n]*[=+\-@\uFF0B\uFF0D\uFF1D\uFF20]/u.test(e)?`'${e}`:e}function sn(e,t=!0){let n=t?on(e):e;return/[",\r\n]/.test(n)?`"${n.replaceAll(`"`,`""`)}"`:n}function cn(e){return e.map(e=>e==null?``:sn(String(e),typeof e==`string`)).join(`,`)}var ln,un,dn,fn,Y,pn,mn;function hn(){return(hn=e((()=>{o(),t(),K(),ln=e=>{let t=[cn([`key`,`label`,`agentId`,`channel`,`provider`,`model`,`updatedAt`,`durationMs`,`messages`,`errors`,`toolCalls`,`inputTokens`,`outputTokens`,`cacheReadTokens`,`cacheWriteTokens`,`totalTokens`,`totalCost`])];for(let n of e){let e=n.usage;t.push(cn([n.key,n.label??``,n.agentId??``,n.channel??``,n.modelProvider??n.providerOverride??``,n.model??n.modelOverride??``,l(n.updatedAt)??``,e?.durationMs??``,e?.messageCounts?.total??``,e?.messageCounts?.errors??``,e?.messageCounts?.toolCalls??``,e?.input??``,e?.output??``,e?.cacheRead??``,e?.cacheWrite??``,e?.totalTokens??``,e?.totalCost??``]))}return t.join(`
`)},un=e=>{let t=[cn([`date`,`inputTokens`,`outputTokens`,`cacheReadTokens`,`cacheWriteTokens`,`totalTokens`,`inputCost`,`outputCost`,`cacheReadCost`,`cacheWriteCost`,`totalCost`])];for(let n of e)t.push(cn([n.date,n.input,n.output,n.cacheRead,n.cacheWrite,n.totalTokens,n.inputCost??``,n.outputCost??``,n.cacheReadCost??``,n.cacheWriteCost??``,n.totalCost]));return t.join(`
`)},dn=(e,t,r)=>{let i=e.trim();if(!i)return[];let a=G(i).map(e=>e.raw).at(-1)??``,[o,s]=a.includes(`:`)?[a.slice(0,a.indexOf(`:`)),a.slice(a.indexOf(`:`)+1)]:[``,``],l=n(o),u=n(s),d=e=>c(e.filter(e=>!!e)),f=d(t.map(e=>e.agentId)).slice(0,6),p=d(t.map(e=>e.channel)).slice(0,6),m=d([...t.map(e=>e.modelProvider),...t.map(e=>e.providerOverride),...r?.byProvider.map(e=>e.provider)??[]]).slice(0,6),h=d([...t.map(e=>e.model),...r?.byModel.map(e=>e.model)??[]]).slice(0,6),g=d(r?.tools.tools.map(e=>e.name)??[]).slice(0,6);if(!l)return[{label:`agent:`,value:`agent:`},{label:`channel:`,value:`channel:`},{label:`provider:`,value:`provider:`},{label:`model:`,value:`model:`},{label:`tool:`,value:`tool:`},{label:`has:errors`,value:`has:errors`},{label:`has:tools`,value:`has:tools`},{label:`minTokens:`,value:`minTokens:`},{label:`maxCost:`,value:`maxCost:`}];let _=[],v=(e,t)=>{for(let r of t)(!u||n(r).includes(u))&&_.push({label:`${e}:${r}`,value:`${e}:${r}`})};switch(l){case`agent`:v(`agent`,f);break;case`channel`:v(`channel`,p);break;case`provider`:v(`provider`,m);break;case`model`:v(`model`,h);break;case`tool`:v(`tool`,g);break;case`has`:[`errors`,`tools`,`context`,`usage`,`model`,`provider`].forEach(e=>{(!u||e.includes(u))&&_.push({label:`has:${e}`,value:`has:${e}`})})}return _},fn=(e,t)=>{let n=e.trim();if(!n)return`${t} `;let r=G(n).map(e=>e.raw);return r[r.length-1]=t,`${r.join(` `)} `},Y=e=>n(e),pn=(e,t)=>{let n=G(e).map(e=>e.raw).filter(e=>e!==t);return n.length?`${n.join(` `)} `:``},mn=(e,t,n)=>{let r=Y(t),i=new Map(n.map(e=>[Y(e),e])),a=[];for(let t of G(e))(Y(t.key??``)!==r||i.delete(Y(t.value)))&&a.push(t.raw);let o=[...a,...Array.from(i.values(),e=>`${t}:${e}`)];return o.length?`${o.join(` `)} `:``}})))()}function gn(e,t,n){return{key:e,className:e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),labelKey:`usage.breakdown.${e}`,hintKey:t,short:n}}function _n(e,t){return t===0?0:e/t*100}function X(e){let t=Math.abs(e);return J(e,t===0||t>=.01?2:t>=1e-4?4:6)}function vn(e,t,n){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n(t,e.shiftKey))}function yn(e,t,n,r=`chart-toggle small`){return M`
    <div class=${r}>
      ${n.map(({value:n,labelKey:r})=>M`
          <button
            class="btn btn--sm toggle-btn ${e===n?`active`:``}"
            @click=${()=>t(n)}
          >
            ${V(r)}
          </button>
        `)}
    </div>
  `}function bn(e,t,n,r,a,o,s,c){if(!(e.length>0||t.length>0||n.length>0))return A;let l=n.at(0)??``,u=n.length===1?r.find(e=>e.key===l):null,d=u?i(u.label||u.key,20)+((u.label||u.key).length>20?`…`:``):n.length===1?i(l,8)+`…`:V(`usage.filters.sessionsCount`,{count:String(n.length)}),f=u?u.label||u.key:n.length===1?l:n.join(`, `),p=e.length===1?e[0]:V(`usage.filters.daysCount`,{count:String(e.length)}),m=t.length===1?`${t[0]}:00`:V(`usage.filters.hoursCount`,{count:String(t.length)}),h=[{active:e.length>0,labelKey:`usage.filters.days`,value:p,removeKey:`usage.filters.removeDays`,onClear:a},{active:t.length>0,labelKey:`usage.filters.hours`,value:m,removeKey:`usage.filters.removeHours`,onClear:o},{active:n.length>0,labelKey:`usage.filters.session`,value:d,removeKey:`usage.filters.removeSession`,onClear:s,title:f}];return M`
    <div class="active-filters">
      ${h.filter(({active:e})=>e).map(({labelKey:e,value:t,removeKey:n,onClear:r,title:i})=>M`
            <div class="filter-chip" title=${ee(i)}>
              <span class="filter-chip-label">${V(e)}: ${t}</span>
              <openclaw-tooltip .content=${V(`usage.filters.remove`)}>
                <button class="filter-chip-remove" @click=${r} aria-label=${V(n)}>
                  ×
                </button>
              </openclaw-tooltip>
            </div>
          `)}
      ${(e.length>0||t.length>0)&&n.length>0?M`
            <button class="btn btn--sm" @click=${c}>
              ${V(`usage.filters.clearAll`)}
            </button>
          `:A}
    </div>
  `}function xn(e,t,n){let r=Qt(e,t,n);if(!r||e.length===0)return A;let i=$t(e,t,n),a=Kt(new Date),o=(e,t)=>e===1?t===a?V(`usage.presets.today`):Xt(t):V(`usage.costWindows.lastDays`,{count:String(e)}),s=[{label:V(`usage.costWindows.selectedRange`),summary:r,range:!0},...i.map(e=>({label:o(e.days,e.endDate),summary:e,range:!1}))];return M`
    <section class="cost-window-analysis">
      <div class="cost-window-header">
        <div>
          <div class="card-title usage-section-title">${V(`usage.costWindows.title`)}</div>
          <div class="card-sub">
            ${V(`usage.costWindows.subtitle`,{date:Zt(n)})}
          </div>
        </div>
        <div class="cost-window-range-label">
          ${Xt(t)} – ${Xt(n)}
        </div>
      </div>
      <div class="cost-window-grid">
        ${s.map(({label:e,summary:t,range:n})=>{let r=t.totals.totalCost/t.days;return M`
            <div class="cost-window-card ${n?`cost-window-card--range`:``}">
              <div class="cost-window-card__label">${e}</div>
              <div class="cost-window-card__value">
                ${X(t.totals.totalCost)}
              </div>
              <div class="cost-window-card__meta">
                ${q(t.totals.totalTokens)} ${V(`usage.metrics.tokens`)} ·
                ${X(r)} ${V(`usage.costWindows.perDay`)}
              </div>
            </div>
          `})}
      </div>
    </section>
  `}function Sn(e,t,i,a,o,s){if(!e.length)return M`
      <div class="daily-chart-compact">
        <div class="card-title usage-section-title">${V(`usage.daily.title`)}</div>
        <div class="usage-empty-block">${V(`usage.empty.noData`)}</div>
      </div>
    `;let c=i===`tokens`,l=e.map(e=>c?e.totalTokens:e.totalCost),u=Math.max(...l,0),d=u>0?u:c?1:1e-4,f=l.filter(e=>e>0),p=d/(f.length>0?Math.min(...f):d)>50,m=l.map(e=>{if(e<=0)return 0;let t=p?Math.sqrt(e/d):e/d;return Math.max(6,t*200)}),h=e.length>30?12:e.length>20?18:e.length>14?24:32,g=e.length<=14,_=new Set(t);return M`
    <div class="daily-chart-compact">
      <div class="daily-chart-header">
        ${yn(a,o,[{value:`total`,labelKey:`usage.daily.total`},{value:`by-type`,labelKey:`usage.daily.byType`}],`chart-toggle small sessions-toggle`)}
        <div class="card-title">
          ${V(c?`usage.daily.tokensTitle`:`usage.daily.costTitle`)}
          ${p?M`<span
                class="daily-chart-scale-badge"
                title=${V(`usage.daily.compressedScaleHint`)}
                aria-label=${V(`usage.daily.compressedScaleHint`)}
                >√</span
              >`:A}
        </div>
      </div>
      <div class="daily-chart">
        <div class="daily-chart-plot">
          <div class="daily-chart-scale" aria-hidden="true">
            ${(u>0?[u,u/(p?4:2),0]:[0]).map(e=>M`<span
                  >${c?q(e):e===0?J(0):X(e)}</span
                >`)}
          </div>
          <div class="daily-chart-bars" style="--bar-max-width: ${h}px">
            ${e.map((t,i)=>{let o=r(m[i],`daily usage bar height`),l=_.has(t.date),u=Xt(t.date),d=e.length>20?String(Number.parseInt(t.date.slice(8),10)):u,f=e.length>20?`daily-bar-label daily-bar-label--compact`:`daily-bar-label`,p=a===`by-type`?Q.map(({key:e,className:n,labelKey:r})=>({value:c?t[e]:t[`${e}Cost`]??0,className:n,labelKey:r})):[],h=p.map(({value:e,labelKey:t})=>`${V(t)} ${c?q(e):X(e)}`),v=c?q(t.totalTokens):X(t.totalCost),y=Zt(t.date),b=`${q(t.totalTokens)} ${n(V(`usage.metrics.tokens`))}`.trim(),x=X(t.totalCost),S=p.reduce((e,t)=>e+t.value,0)||1;return M`
                <openclaw-tooltip
                  .content=${[y,b,x,...h].join(`
`)}
                >
                  <div
                    class="daily-bar-wrapper ${l?`selected`:``}"
                    role="button"
                    tabindex="0"
                    aria-pressed=${l?`true`:`false`}
                    aria-label=${`${y}: ${b}, ${x}`}
                    @keydown=${e=>vn(e,t.date,s)}
                    @click=${e=>s(t.date,e.shiftKey)}
                  >
                    ${a===`by-type`?M`
                          <div
                            class="daily-bar daily-bar--stacked"
                            style="height: ${o.toFixed(0)}px;"
                          >
                            ${p.map(({className:e,value:t})=>M`
                                <div
                                  class="cost-segment ${e}"
                                  style="height: ${t/S*100}%"
                                ></div>
                              `)}
                          </div>
                        `:M`
                          <div class="daily-bar" style="height: ${o.toFixed(0)}px"></div>
                        `}
                    ${g?M`<div class="daily-bar-total">${v}</div>`:M`<div
                          class="daily-bar-total daily-bar-total--placeholder"
                          aria-hidden="true"
                        ></div>`}
                    <div class="${f}">${d}</div>
                  </div>
                </openclaw-tooltip>
              `})}
          </div>
        </div>
      </div>
    </div>
  `}function Cn(e,t){let n=t===`tokens`,r=n?e.totalTokens||1:e.totalCost||0,i=Q.map(({key:t,className:i,labelKey:a})=>{let o=n?e[t]:e[`${t}Cost`]||0;return{className:i,labelKey:a,percentage:_n(o,r),formatted:n?q(o):X(o)}});return M`
    <div class="cost-breakdown cost-breakdown-compact">
      <div class="cost-breakdown-header">
        ${V(n?`usage.breakdown.tokensByType`:`usage.breakdown.costByType`)}
      </div>
      <div class="cost-breakdown-bar">
        ${i.map(({className:e,labelKey:t,percentage:n,formatted:r})=>M`
            <div
              class="cost-segment ${e}"
              style="width: ${n.toFixed(1)}%"
              title="${V(t)}: ${r}"
            ></div>
          `)}
      </div>
      <div class="cost-breakdown-legend">
        ${i.map(({className:e,labelKey:t,formatted:n})=>M`
            <span class="legend-item"
              ><span class="legend-dot ${e}"></span>${V(t)} ${n}</span
            >
          `)}
      </div>
      <div class="cost-breakdown-total">
        ${V(`usage.breakdown.total`)}:
        ${n?q(e.totalTokens):X(e.totalCost)}
      </div>
    </div>
  `}function wn(e,t,n,r){let i=[`usage-insight-card`,r?.className].filter(Boolean).join(` `),a=[r?.error?`usage-error-list`:`usage-list`,r?.listClassName].filter(Boolean).join(` `);return M`
    <div class=${i}>
      <div class="usage-insight-title">${e}</div>
      ${t.length===0?M`<div class="muted">${n}</div>`:M`
            <div class=${a}>
              ${t.map(e=>r?.error?M`
                      <div class="usage-error-row">
                        <div class="usage-error-date">${e.label}</div>
                        <div class="usage-error-rate">${e.value}</div>
                        ${e.sub?M`<div class="usage-error-sub">${e.sub}</div>`:A}
                      </div>
                    `:M`
                      <div class="usage-list-item">
                        <span>${e.label}</span>
                        <span class="usage-list-value">
                          <span>${e.value}</span>
                          ${e.sub?M`<span class="usage-list-sub">${e.sub}</span>`:A}
                        </span>
                      </div>
                    `)}
            </div>
          `}
    </div>
  `}function Tn(e){let t=e.currentTarget;t instanceof HTMLElement&&t.focus()}function Z(e){let t=`usage-summary-hint-${e.hintId}`,n=[`stat`,`usage-summary-card`,e.className,e.tone?`usage-summary-card--${e.tone}`:``].filter(Boolean).join(` `),r=[`stat-value`,`usage-summary-value`,e.tone??``,e.compactValue?`usage-summary-value--compact`:``].filter(Boolean).join(` `);return M`
    <div class=${n}>
      <div class="usage-summary-title">
        ${e.title}
        <openclaw-tooltip open-on-click>
          <button
            id=${t}
            type="button"
            class="usage-summary-hint"
            aria-label=${e.title}
            @click=${Tn}
          >
            ?
          </button>
          <!-- Shared tooltips dismiss pointer activation so action buttons never
               strand one open. This hint exists only to be read, so it opts in to
               click-to-open; the click handler still normalizes browsers that do
               not focus buttons on pointer activation. -->
          <span slot="content">${e.hint}</span>
        </openclaw-tooltip>
      </div>
      <div class=${r}>${e.value}</div>
      <div class="usage-summary-sub">${e.sub}</div>
    </div>
  `}function En(e,t,r,i,a,o,s,c){if(!e)return A;let l=t.messages.total?Math.round(e.totalTokens/t.messages.total):0,u=t.messages.total?e.totalCost/t.messages.total:0,d=e.input+e.cacheRead+e.cacheWrite,f=d>0?e.cacheRead/d:0,p=d>0?`${(f*100).toFixed(1)}%`:V(`usage.common.emptyValue`),m=r.errorRate*100,h=r.throughputTokensPerMin===void 0?V(`usage.common.emptyValue`):`${q(Math.round(r.throughputTokensPerMin))} ${V(`usage.overview.tokensPerMinute`)}`,g=r.throughputCostPerMin===void 0?V(`usage.common.emptyValue`):`${X(r.throughputCostPerMin)} ${V(`usage.overview.perMinute`)}`,_=r.durationCount>0?v(r.avgDurationMs)??V(`usage.common.emptyValue`):V(`usage.common.emptyValue`),y=t.daily.filter(e=>e.messages>0&&e.errors>0).map(e=>{let t=e.errors/e.messages;return{label:Xt(e.date),value:`${(t*100).toFixed(2)}%`,sub:`${e.errors} ${n(V(`usage.overview.errors`))} · ${e.messages} ${V(`usage.overview.messagesAbbrev`)} · ${q(e.tokens)}`,rate:t}}).toSorted((e,t)=>t.rate-e.rate).slice(0,5).map(({rate:e,...t})=>t),b=t=>a&&e.totalCost>0?V(`usage.overview.costShare`,{percent:(t/e.totalCost*100).toFixed(1)}):null,x=(e,t,n)=>[b(e),q(t),n===void 0?null:`${n} ${V(`usage.overview.messagesAbbrev`)}`].filter(e=>e!==null).join(` · `),S=t.byModel.slice(0,5).map(e=>({label:e.model??V(`usage.common.unknown`),value:X(e.totals.totalCost),sub:x(e.totals.totalCost,e.totals.totalTokens,e.count)})),C=t.byProvider.slice(0,5).map(e=>({label:e.provider??V(`usage.common.unknown`),value:X(e.totals.totalCost),sub:x(e.totals.totalCost,e.totals.totalTokens,e.count)})),w=t.tools.tools.slice(0,6).map(e=>({label:e.name,value:`${e.count}`,sub:V(`usage.overview.calls`)})),T=t.byAgent.slice(0,5).map(e=>({label:e.agentId,value:X(e.totals.totalCost),sub:x(e.totals.totalCost,e.totals.totalTokens)})),E=t.byChannel.slice(0,5).map(e=>({label:e.channel,value:X(e.totals.totalCost),sub:x(e.totals.totalCost,e.totals.totalTokens)})),D=[[`usage.overview.topModels`,S,`usage.overview.noModelData`],[`usage.overview.topProviders`,C,`usage.overview.noProviderData`],[`usage.overview.topTools`,w,`usage.overview.noToolCalls`],[`usage.overview.topAgents`,T,`usage.overview.noAgentData`],[`usage.overview.topChannels`,E,`usage.overview.noChannelData`]];return W({title:V(`usage.overview.title`)},M`
      <section class="usage-panel usage-overview-card">
        <div class="usage-overview-layout">
          <div class="usage-summary-grid">
            ${Z({hintId:`messages`,title:V(`usage.overview.messages`),hint:V(`usage.overview.messagesHint`),value:t.messages.total,sub:`${t.messages.user} ${n(V(`usage.overview.user`))} · ${t.messages.assistant} ${n(V(`usage.overview.assistant`))}`,className:`usage-summary-card--hero`})}
            ${Z({hintId:`throughput`,title:V(`usage.overview.throughput`),hint:V(`usage.overview.throughputHint`),value:h,sub:g,className:`usage-summary-card--hero usage-summary-card--throughput`,compactValue:!0})}
            ${Z({hintId:`tool-calls`,title:V(`usage.overview.toolCalls`),hint:V(`usage.overview.toolCallsHint`),value:t.tools.totalCalls,sub:`${t.tools.uniqueTools} ${V(`usage.overview.toolsUsed`)}`,className:`usage-summary-card--half`})}
            ${Z({hintId:`average-tokens`,title:V(`usage.overview.avgTokens`),hint:V(`usage.overview.avgTokensHint`),value:q(l),sub:V(`usage.overview.acrossMessages`,{count:String(t.messages.total||0)}),className:`usage-summary-card--half`})}
            ${Z({hintId:`cache-hit-rate`,title:V(`usage.overview.cacheHitRate`),hint:V(`usage.overview.cacheHint`),value:p,sub:`${q(e.cacheRead)} ${V(`usage.overview.cached`)} · ${q(d)} ${V(`usage.overview.prompt`)}`,tone:f>.6?`good`:f>.3?`warn`:`bad`,className:`usage-summary-card--medium`})}
            ${Z({hintId:`error-rate`,title:V(`usage.overview.errorRate`),hint:V(`usage.overview.errorHint`),value:`${m.toFixed(2)}%`,sub:`${t.messages.errors} ${n(V(`usage.overview.errors`))} · ${_} ${V(`usage.overview.avgSession`)}`,tone:m>5?`bad`:m>1?`warn`:`good`,className:`usage-summary-card--medium`})}
            ${Z({hintId:`average-cost`,title:V(`usage.overview.avgCost`),hint:V(i?`usage.overview.avgCostHintMissing`:`usage.overview.avgCostHint`),value:X(u),sub:`${X(e.totalCost)} ${n(V(`usage.breakdown.total`))}`,className:`usage-summary-card--compact`})}
            ${Z({hintId:`sessions`,title:V(`usage.overview.sessions`),hint:V(`usage.overview.sessionsHint`),value:s,sub:V(`usage.overview.sessionsInRange`,{count:String(c)}),className:`usage-summary-card--compact`})}
            ${Z({hintId:`errors`,title:V(`usage.overview.errors`),hint:V(`usage.overview.errorsHint`),value:t.messages.errors,sub:`${t.messages.toolResults} ${V(`usage.overview.toolResults`)}`,className:`usage-summary-card--compact`})}
          </div>
          <div class="usage-insights-grid">
            ${D.map(([e,t,n])=>wn(V(e),t,V(n)))}
            ${wn(V(`usage.overview.peakErrorDays`),y,V(`usage.overview.noErrorData`),{error:!0})}
            ${wn(V(`usage.overview.peakErrorHours`),o,V(`usage.overview.noErrorData`),{error:!0,className:`usage-insight-card--wide`,listClassName:`usage-error-list--hours`})}
          </div>
        </div>
      </section>
    `)}function Dn(e,t,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=e=>p.includes(e),_=e=>{let t=e.label||e.key;return t.startsWith(`agent:`)&&t.includes(`?token=`)?t.slice(0,t.indexOf(`?token=`)):t},y=e=>[g(`channel`)&&e.channel&&`channel:${e.channel}`,g(`agent`)&&e.agentId&&`agent:${e.agentId}`,g(`provider`)&&(e.modelProvider||e.providerOverride)&&`provider:${e.modelProvider??e.providerOverride}`,g(`model`)&&e.model&&`model:${e.model}`,g(`messages`)&&e.usage?.messageCounts&&`msgs:${e.usage.messageCounts.total}`,g(`tools`)&&e.usage?.toolUsage&&`tools:${e.usage.toolUsage.totalCalls}`,g(`errors`)&&e.usage?.messageCounts&&`errors:${e.usage.messageCounts.errors}`,g(`duration`)&&e.usage?.durationMs&&`dur:${v(e.usage.durationMs)??`—`}`].filter(e=>typeof e==`string`&&e.length>0),b=new Set(r),x=(e,t)=>{let n=e.usage;return n?b.size>0&&n.dailyBreakdown&&n.dailyBreakdown.length>0?n.dailyBreakdown.reduce((e,n)=>b.has(n.date)?e+(t===`tokens`?n.tokens:n.cost):e,0):t===`tokens`?n.totalTokens??0:n.totalCost??0:0},S=e=>x(e,i?`tokens`:`cost`),C=e=>{switch(a){case`recent`:return e.updatedAt??0;case`messages`:return e.usage?.messageCounts?.total??0;case`errors`:return e.usage?.messageCounts?.errors??0;case`cost`:return x(e,`cost`);case`tokens`:return x(e,`tokens`)}return a},w=[...e].toSorted((e,t)=>{let n=C(t)-C(e);if(n!==0)return n;let r=(t.updatedAt??0)-(e.updatedAt??0);return r===0?_(e).localeCompare(_(t)):r}),T=o===`asc`?w.toReversed():w,E=T.reduce((e,t)=>e+S(t),0),D=T.length?E/T.length:0,O=T.reduce((e,t)=>e+(t.usage?.messageCounts?.errors??0),0),k=(e,t,n)=>{let r=S(e),a=_(e),o=y(e);return M`
      <div
        class="session-bar-row ${t?`selected`:``}"
        @click=${t=>{t.target?.closest(`button`)||l(e.key,t.shiftKey,n)}}
        title="${e.key}"
      >
        <button
          type="button"
          class="session-bar-selection"
          aria-label=${a}
          aria-pressed=${t?`true`:`false`}
          @click=${t=>l(e.key,t.shiftKey,n)}
        >
          <span class="session-bar-label">
            <span class="session-bar-title">${a}</span>
            ${o.length>0?M`<span class="session-bar-meta">${o.join(` · `)}</span>`:A}
          </span>
        </button>
        <div class="session-bar-actions">
          <button
            type="button"
            class="btn btn--sm btn--ghost"
            @click=${t=>{t.stopPropagation(),ge(t,_(e),V(`usage.sessions.copy`))}}
          >
            <span data-copy-label>${V(`usage.sessions.copy`)}</span>
          </button>
          <div class="session-bar-value">
            ${i?q(r):X(r)}
          </div>
        </div>
      </div>
    `},j=new Set(t),ee=T.filter(e=>j.has(e.key)),N=ee.length,P=new Map(T.map(e=>[e.key,e])),F=s.map(e=>P.get(e)).filter(e=>!!e),I=e=>{let t=e.map(e=>e.key);return e.map(e=>k(e,j.has(e.key),t))};return W({title:V(`usage.sessions.title`)},M`
      <div class="usage-panel sessions-card">
        <div class="sessions-card-header">
          <div class="sessions-card-count">
            ${V(`usage.sessions.shown`,{count:String(e.length)})}
            ${m===e.length?``:` · ${V(`usage.sessions.total`,{count:String(m)})}`}
          </div>
        </div>
        <div class="sessions-card-meta">
          <div class="sessions-card-stats">
            <span>
              ${i?q(D):X(D)}
              ${V(`usage.sessions.avg`)}
            </span>
            <span
              >${O} ${n(V(`usage.overview.errors`))}</span
            >
          </div>
          ${yn(c,f,[{value:`all`,labelKey:`usage.sessions.all`},{value:`recent`,labelKey:`usage.sessions.recent`}])}
          <label class="sessions-sort">
            <span>${V(`usage.sessions.sort`)}</span>
            <select
              class="settings-select"
              @change=${e=>u(e.target.value)}
            >
              ${Object.entries({cost:`usage.metrics.cost`,errors:`usage.overview.errors`,messages:`usage.overview.messages`,recent:`usage.sessions.recentShort`,tokens:`usage.metrics.tokens`}).map(([e,t])=>M`<option value=${e} ?selected=${a===e}>
                    ${V(t)}
                  </option>`)}
            </select>
          </label>
          <openclaw-tooltip
            .content=${V(o===`desc`?`usage.sessions.descending`:`usage.sessions.ascending`)}
          >
            <button
              class="btn btn--sm"
              aria-label=${V(o===`desc`?`usage.sessions.descending`:`usage.sessions.ascending`)}
              @click=${()=>d(o===`desc`?`asc`:`desc`)}
            >
              ${o===`desc`?`↓`:`↑`}
            </button>
          </openclaw-tooltip>
          ${N>0?M`
                <button class="btn btn--sm" @click=${h}>
                  ${V(`usage.sessions.clearSelection`)}
                </button>
              `:A}
        </div>
        ${c===`recent`?F.length===0?M` <div class="usage-empty-block">${V(`usage.sessions.noRecent`)}</div> `:M`
                <div class="session-bars session-bars--recent">
                  ${I(F)}
                </div>
              `:e.length===0?M` <div class="usage-empty-block">${V(`usage.sessions.noneInRange`)}</div> `:M`
                <div class="session-bars">
                  ${I(T.slice(0,50))}
                  ${e.length>50?M`
                        <div class="usage-more-sessions">
                          ${V(`usage.sessions.more`,{count:String(e.length-50)})}
                        </div>
                      `:A}
                </div>
              `}
        ${N>1?M`
              <div class="sessions-selected-group">
                <div class="sessions-card-count">
                  ${V(`usage.sessions.selected`,{count:String(N)})}
                </div>
                <div class="session-bars session-bars--selected">
                  ${I(ee)}
                </div>
              </div>
            `:A}
      </div>
    `)}var Q;function On(){return(On=e((()=>{a(),O(),k(),he(),ve(),H(),B(),T(),an(),Q=[gn(`output`,`usage.details.assistantOutputTokens`,`Out`),gn(`input`,`usage.details.userToolInputTokens`,`In`),gn(`cacheWrite`,`usage.details.tokensWrittenToCache`,`CW`),gn(`cacheRead`,`usage.details.tokensReadFromCache`,`CR`)]})))()}function kn(e,t){return t>0?e/t*100:0}function An(e){return e<0xe8d4a51000?e*1e3:e}function jn(e,t,n){let r=Number(e.slice(0,4)),i=Number(e.slice(5,7))-1,a=Number(e.slice(8,10))+n;return t===`utc`?Date.UTC(r,i,a):new Date(r,i,a).getTime()}function Mn(e,t){let n=new Date(e),r=t===`utc`?n.getUTCFullYear():n.getFullYear(),i=(t===`utc`?n.getUTCMonth():n.getMonth())+1,a=t===`utc`?n.getUTCDate():n.getDate();return`${r}-${String(i).padStart(2,`0`)}-${String(a).padStart(2,`0`)}`}function Nn(e,t,n){let r=Math.min(t,n),i=Math.max(t,n);return e.filter(e=>{if(e.timestamp<=0)return!0;let t=An(e.timestamp);return t>=r&&t<=i})}function Pn(e,t,r,i){return ue({status:e,errorMessage:e.error?V(`usage.details.loadFailed`,{detail:n(V(r)),error:e.error}):void 0,onRetry:t,className:`usage-callout usage-detail-error--${i}`})}function Fn(e,t,r){let i=t||e.usage;if(!i)return M` <div class="usage-empty-block">${V(`usage.details.noUsageData`)}</div> `;let a=e=>e?E(e):V(`usage.common.emptyValue`),o=[e.channel&&`channel:${e.channel}`,e.agentId&&`agent:${e.agentId}`,(e.modelProvider||e.providerOverride)&&`provider:${e.modelProvider??e.providerOverride}`,e.model&&`model:${e.model}`].filter(Boolean),s=i.toolUsage?.tools.slice(0,6)??[],c;if(r){c=new Map;for(let e of r){let{tools:t}=Ge(e.content);for(let[e]of t)c.set(e,(c.get(e)||0)+1)}}let l=s.map(e=>({label:e.name,value:`${c?c.get(e.name)??0:e.count}`,sub:V(`usage.overview.calls`)})),u=c?[...c.values()].reduce((e,t)=>e+t,0):i.toolUsage?.totalCalls??0,d=c?c.size:i.toolUsage?.uniqueTools??0,f=i.modelUsage?.slice(0,6).map(e=>({label:e.model??V(`usage.common.unknown`),value:J(e.totals.totalCost),sub:q(e.totals.totalTokens)}))??[],p=[{labelKey:`usage.overview.messages`,value:i.messageCounts?.total??0,meta:M`${i.messageCounts?.user??0}
      ${n(V(`usage.overview.user`))} ·
      ${i.messageCounts?.assistant??0}
      ${n(V(`usage.overview.assistant`))}`},{labelKey:`usage.overview.toolCalls`,value:u,meta:M`${d} ${V(`usage.overview.toolsUsed`)}`},{labelKey:`usage.overview.errors`,value:i.messageCounts?.errors??0,meta:M`${i.messageCounts?.toolResults??0} ${V(`usage.overview.toolResults`)}`},{labelKey:`usage.details.duration`,value:v(i.durationMs)??V(`usage.common.emptyValue`),meta:M`${a(i.firstActivity)} → ${a(i.lastActivity)}`}];return M`
    ${o.length>0?M`<div class="usage-badges">
          ${o.map(e=>M`<span class="settings-row__value">${e}</span>`)}
        </div>`:A}
    <div class="session-summary-grid">
      ${p.map(({labelKey:e,value:t,meta:n})=>M`
          <div class="stat session-summary-card">
            <div class="session-summary-title">${V(e)}</div>
            <div class="stat-value session-summary-value">${t}</div>
            <div class="session-summary-meta">${n}</div>
          </div>
        `)}
    </div>
    <div class="usage-insights-grid usage-insights-grid--tight">
      ${wn(V(`usage.overview.topTools`),l,V(`usage.overview.noToolCalls`))}
      ${wn(V(`usage.details.modelMix`),f,V(`usage.overview.noModelData`))}
    </div>
  `}function In(e,t,n,i){let a=Math.min(n,i),o=Math.max(n,i),s=t.filter(e=>e.timestamp>=a&&e.timestamp<=o);if(s.length===0)return;let c=0,l=0,u=0,d=0,f={output:0,input:0,cacheWrite:0,cacheRead:0};for(let e of s){c+=e.totalTokens||0,l+=e.cost||0;for(let{key:t}of Q)f[t]+=e[t]||0;d+=+(e.output>0),u+=+(e.input>0)}let p=r(s[0],`filtered usage first point`),m=r(s.at(-1),`filtered usage last point`);return{...e,...f,totalTokens:c,totalCost:l,durationMs:m.timestamp-p.timestamp,firstActivity:p.timestamp,lastActivity:m.timestamp,messageCounts:{total:s.length,user:u,assistant:d,toolCalls:0,toolResults:0,errors:0}}}function Ln(e,t,r,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,j,ee,N,P,F){let I=e.label||e.key,L=I.length>50?i(I,50)+`…`:I,R=e.usage,te=d!==null&&f!==null,z=d!==null&&f!==null&&t?.points&&R?In(R,t.points,d,f):void 0,B=z?{totalTokens:z.totalTokens,totalCost:z.totalCost}:{totalTokens:R?.totalTokens??0,totalCost:R?.totalCost??0},H=z?V(`usage.details.filtered`):``;return M`
    <div class="settings-group usage-panel session-detail-panel">
      <div class="session-detail-header">
        <div class="session-detail-header-left">
          <div class="session-detail-title">
            ${L}
            ${H?M`<span class="session-detail-indicator">${H}</span>`:A}
          </div>
        </div>
        <div class="session-detail-stats">
          ${R?M`
                <span
                  ><strong>${q(B.totalTokens)}</strong>
                  ${n(V(`usage.metrics.tokens`))}${H}</span
                >
                <span
                  ><strong>${J(B.totalCost)}</strong
                  >${H}</span
                >
              `:A}
        </div>
        <openclaw-tooltip .content=${V(`usage.details.close`)}>
          <button
            class="btn btn--sm btn--ghost"
            @click=${F}
            aria-label=${V(`usage.details.close`)}
          >
            ×
          </button>
        </openclaw-tooltip>
      </div>
      ${e.scope===`family`&&e.includedSessionIds?.length?M`
            <div class="usage-lineage-note">
              ${V(`usage.scope.familyIncluded`,{count:String(e.includedSessionIds.length)})}
            </div>
          `:A}
      <div class="session-detail-content">
        ${Fn(e,z,d!=null&&f!=null&&v?Nn(v,d,f):void 0)}
        <div class="session-detail-row">
          ${Rn(t,r,a,o,s,c,l,u,m,h,g,_,d,f,p)}
        </div>
        <div class="session-detail-bottom">
          ${Bn(v,y,b,x,S,C,w,T,E,D,O,k,te?d:null,te?f:null)}
          ${zn(j,ee,R,N,P)}
        </div>
      </div>
    </div>
  `}function Rn(e,t,i,a,o,s,c,l,u,d,f,m=`local`,h,g,_){if(t&&!i.hasLoaded)return M`
      <div class="session-timeseries-compact">
        <div class="usage-empty-block">${V(`usage.loading.badge`)}</div>
      </div>
    `;let v=Pn(i,a,`usage.details.usageOverTime`,`timeline`);if(i.error&&!i.hasLoaded)return M`
      <div class="session-timeseries-compact">
        <div class="card-title usage-section-title">${V(`usage.details.usageOverTime`)}</div>
        ${v}
      </div>
    `;if(!e||e.points.length<2)return M`
      <div class="session-timeseries-compact">
        ${v}
        <div class="usage-empty-block">${V(`usage.details.noTimeline`)}</div>
      </div>
    `;let b=e.points;if(u||d||f&&f.length>0){let t=u?jn(u,m,0):0,n=d?jn(d,m,1):1/0,r=f?.length?new Set(f):void 0;b=e.points.filter(e=>e.timestamp<t||e.timestamp>=n?!1:!r||r.has(Mn(e.timestamp,m)))}if(b.length<2)return M`
      <div class="session-timeseries-compact">
        ${v}
        <div class="usage-empty-block">${V(`usage.details.noDataInRange`)}</div>
      </div>
    `;let x=0,S=0;b=b.map(e=>(x+=e.totalTokens,S+=e.cost,{...e,cumulativeTokens:x,cumulativeCost:S}));let C=h!=null&&g!=null,w=C?Math.min(h,g):0,T=C?Math.max(h,g):1/0,E=0,D=b.length;if(C){E=b.findIndex(e=>e.timestamp>=w),E===-1&&(E=b.length);let e=b.findIndex(e=>e.timestamp>T);D=e===-1?b.length:e}let O=C?b.slice(E,D):b,k={output:0,input:0,cacheRead:0,cacheWrite:0};for(let e of O)for(let{key:t}of Q)k[t]+=e[t];let j={top:8,right:4,bottom:14,left:30},ee=400-j.left-j.right,P=100-j.top-j.bottom,F=o===`cumulative`,I=o===`per-turn`&&c===`by-type`,L=m===`utc`?{timeZone:`UTC`}:{},R=Object.values(k).reduce((e,t)=>e+t,0),te=b.map(e=>F?e.cumulativeTokens:I?e.input+e.output+e.cacheRead+e.cacheWrite:e.totalTokens),z=Math.max(...te,1),B=ee/b.length,H=Math.min(Hn,Math.max(1,B*Vn)),U=B-H,ne=j.left+E*(H+U),re=D>=b.length?j.left+(b.length-1)*(H+U)+H:j.left+(D-1)*(H+U)+H;return M`
    <div class="session-timeseries-compact">
      <div class="timeseries-header-row">
        <div class="card-title usage-section-title">${V(`usage.details.usageOverTime`)}</div>
        <div class="timeseries-controls">
          ${C?M`
                <div class="chart-toggle small">
                  <button
                    class="btn btn--sm toggle-btn active"
                    @click=${()=>_?.(null,null)}
                  >
                    ${V(`usage.details.reset`)}
                  </button>
                </div>
              `:A}
          ${yn(o,s,[{value:`per-turn`,labelKey:`usage.details.perTurn`},{value:`cumulative`,labelKey:`usage.details.cumulative`}])}
          ${F?A:yn(c,l,[{value:`total`,labelKey:`usage.daily.total`},{value:`by-type`,labelKey:`usage.daily.byType`}])}
        </div>
      </div>
      ${v}
      <div class="timeseries-chart-wrapper">
        <svg viewBox="0 0 ${400} ${118}" class="timeseries-svg">
          ${[{x1:j.left,y1:j.top,x2:j.left,y2:j.top+P},{x1:j.left,y1:j.top+P,x2:400-j.right,y2:j.top+P}].map(({x1:e,y1:t,x2:n,y2:r})=>N`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="var(--border)" />`)}
          ${[{y:j.top+5,text:q(z)},{y:j.top+P,text:`0`}].map(({y:e,text:t})=>N`<text x="${j.left-4}" y="${e}" text-anchor="end" class="ts-axis-label">${t}</text>`)}
          <!-- X axis labels (first and last) -->
          ${b.length>0?N`
            <text x="${j.left}" y="${j.top+P+10}" text-anchor="start" class="ts-axis-label">${p(r(b[0],`time series first point`).timestamp,{hour:`2-digit`,minute:`2-digit`,...L},``)}</text>
            <text x="${400-j.right}" y="${j.top+P+10}" text-anchor="end" class="ts-axis-label">${p(r(b.at(-1),`time series last point`).timestamp,{hour:`2-digit`,minute:`2-digit`,...L},``)}</text>
          `:A}
          <!-- Bars -->
          ${b.map((e,t)=>{let i=r(te[t],`time series bar total`),a=j.left+t*(H+U),o=i/z*P,s=j.top+P-o,c=[y(e.timestamp,{month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,...L},``),`${q(i)} ${n(V(`usage.metrics.tokens`))}`];I&&c.push(...Q.map(({key:t,short:n})=>`${n} ${q(e[t])}`));let l=c.join(` · `),u=C&&(t<E||t>=D);if(!I)return N`<rect x="${a}" y="${s}" width="${H}" height="${o}" class="ts-bar${u?` dimmed`:``}" rx="1" data-tooltip=${l} aria-label=${l}></rect>`;let d=j.top+P,f=u?` dimmed`:``;return N`
              ${Q.map(({key:t,className:n})=>{let r=e[t];if(r<=0||i<=0)return A;let s=r/i*o;return d-=s,N`<rect x="${a}" y="${d}" width="${H}" height="${s}" class="ts-bar ${n}${f}" rx="1" data-tooltip=${l} aria-label=${l}></rect>`})}
            `})}
          <!-- Selection highlight overlay (always visible between handles) -->
          ${N`
            <rect 
              x="${ne}" 
              y="${j.top}" 
              width="${Math.max(1,re-ne)}" 
              height="${P}" 
              fill="var(--accent)" 
              opacity="${Un}" 
              pointer-events="none"
            />
          `}
          ${[ne,re].map(e=>N`
              <line x1="${e}" y1="${j.top}" x2="${e}" y2="${j.top+P}" stroke="var(--accent)" stroke-width="0.8" opacity="0.7" />
              <rect x="${e-Wn/2}" y="${j.top+P/2-Gn/2}" width="${Wn}" height="${Gn}" rx="1.5" fill="var(--accent)" class="cursor-handle" />
              ${[-.7,Kn].map(t=>N`<line x1="${e+t}" y1="${j.top+P/2-Gn/5}" x2="${e+t}" y2="${j.top+P/2+Gn/5}" stroke="var(--bg)" stroke-width="0.4" pointer-events="none" />`)}
            `)}
        </svg>
        <!-- Handle drag zones (only on handles, not full chart) -->
        ${(()=>{let e=e=>t=>{if(!_)return;t.preventDefault(),t.stopPropagation();let n=t.currentTarget.closest(`.timeseries-chart-wrapper`)?.querySelector(`svg`);if(!n)return;let i=n.getBoundingClientRect(),a=i.width,o=j.left/400*a,s=(400-j.right)/400*a-o,c=e=>{let t=Math.max(0,Math.min(1,(e-i.left-o)/s));return Math.min(Math.floor(t*b.length),b.length-1)},l=e===`left`?ne:re,u=i.left+l/400*a,d=t.clientX-u;document.body.style.cursor=`col-resize`;let f=t=>{let n=t.clientX-d,i=c(n),a=b[i];if(!a)return;let o=e===`left`,s=o?g??r(b.at(-1),`time series right cursor point`).timestamp:h??r(b[0],`time series left cursor point`).timestamp;_(o?Math.min(a.timestamp,s):s,o?s:Math.max(a.timestamp,s))},p=()=>{document.body.style.cursor=``,document.removeEventListener(`mousemove`,f),document.removeEventListener(`mouseup`,p)};document.addEventListener(`mousemove`,f),document.addEventListener(`mouseup`,p)};return M`
            ${[`left`,`right`].map(t=>M`<div
                class="chart-handle-zone chart-handle-${t}"
                style="left: ${((t===`left`?ne:re)/400*100).toFixed(1)}%;"
                @mousedown=${e(t)}
              ></div>`)}
          `})()}
      </div>
      <div class="timeseries-summary">
        ${C?M`
              <span class="timeseries-summary__range">
                ${V(`usage.details.turnRange`,{start:String(E+1),end:String(D),total:String(b.length)})}
              </span>
              ·
              ${p(w,{hour:`2-digit`,minute:`2-digit`,...L},``)}–${p(T,{hour:`2-digit`,minute:`2-digit`,...L},``)}
              · ${q(R)} ·
              ${J(O.reduce((e,t)=>e+(t.cost||0),0))}
            `:M`${b.length} ${V(`usage.overview.messagesAbbrev`)} ·
            ${q(x)} · ${J(S)}`}
      </div>
      ${I?M`
            <div class="timeseries-breakdown">
              <div class="card-title usage-section-title">${V(`usage.breakdown.tokensByType`)}</div>
              <div class="cost-breakdown-bar cost-breakdown-bar--compact">
                ${Q.map(({key:e,className:t})=>M`
                    <div
                      class="cost-segment ${t}"
                      style="width: ${kn(k[e],R).toFixed(1)}%"
                    ></div>
                  `)}
              </div>
              <div class="cost-breakdown-legend">
                ${Q.map(({key:e,className:t,labelKey:n,hintKey:r})=>M`
                    <div class="legend-item" title=${V(r)}>
                      <span class="legend-dot ${t}"></span>${V(n)}
                      ${q(k[e])}
                    </div>
                  `)}
              </div>
              <div class="cost-breakdown-total">
                ${V(`usage.breakdown.total`)}: ${q(R)}
              </div>
            </div>
          `:A}
    </div>
  `}function zn({weight:e,loading:t,status:n},r,i,a,o){let s=Pn(n,r,`usage.details.systemPromptBreakdown`,`context`);if(!e)return M`
      <div class="context-details-panel">
        ${s}
        ${n.error?A:M`<div class="usage-empty-block">
              ${V(t?`usage.loading.badge`:`usage.details.noContextData`)}
            </div>`}
      </div>
    `;let c=[{className:`skills`,labelKey:`usage.details.skills`,tokens:Mt(e.skills.promptChars),entries:e.skills.entries.map(({name:e,blockChars:t})=>({name:e,chars:t}))},{className:`tools`,labelKey:`usage.details.tools`,tokens:Mt(e.tools.listChars+e.tools.schemaChars),entries:e.tools.entries.map(({name:e,summaryChars:t,schemaChars:n})=>({name:e,chars:t+n}))},{className:`files`,labelKey:`usage.details.files`,tokens:Mt(e.injectedWorkspaceFiles.reduce((e,t)=>t.injectionStatus===`native_unverified`?e:e+t.injectedChars,0)),entries:e.injectedWorkspaceFiles.map(({name:e,injectedChars:t})=>({name:e,chars:t}))}].map(({className:e,labelKey:t,tokens:n,entries:r})=>({className:e,labelKey:t,tokens:n,entries:r.toSorted((e,t)=>e.chars===null?t.chars===null?0:1:t.chars===null?-1:t.chars-e.chars)})),l=[{className:`system`,labelKey:`usage.details.system`,tokens:Mt(e.systemPrompt.chars)},...c],u=l.reduce((e,{tokens:t})=>e+t,0),d=i&&i.totalTokens>0?i.input+i.cacheRead:0,f=d>0?`~${Math.min(u/d*100,100).toFixed(0)}% ${V(`usage.details.ofInput`)}`:V(`usage.details.baseContextPerMessage`),p=c.some(({entries:e})=>e.length>4);return M`
    <div class="context-details-panel">
      ${s}
      <div class="context-breakdown-header">
        <div class="card-title usage-section-title">
          ${V(`usage.details.systemPromptBreakdown`)}
        </div>
        ${p?M`<button class="btn btn--sm" @click=${o}>
              ${V(a?`usage.details.collapse`:`usage.details.expandAll`)}
            </button>`:A}
      </div>
      <p class="context-weight-desc">${f}</p>
      <div class="context-stacked-bar">
        ${l.map(({className:e,labelKey:t,tokens:n})=>M`
            <div
              class="context-segment ${e}"
              style="width: ${kn(n,u).toFixed(1)}%"
              title="${V(t)}: ~${q(n)}"
            ></div>
          `)}
      </div>
      <div class="context-legend">
        ${l.map(({className:e,labelKey:t,tokens:n})=>M`
            <span class="legend-item"
              ><span class="legend-dot ${e}"></span>${V(e===`system`?`usage.details.systemShort`:t)}
              ~${q(n)}</span
            >
          `)}
      </div>
      <div class="context-total">
        ${V(`usage.breakdown.total`)}: ~${q(u)}
      </div>
      <div class="context-breakdown-grid">
        ${c.filter(({entries:e})=>e.length>0).map(({labelKey:e,entries:t})=>{let n=a?t:t.slice(0,4),r=t.length-n.length;return M`
              <div class="context-breakdown-card">
                <div class="context-breakdown-title">${V(e)} (${t.length})</div>
                <div class="context-breakdown-list">
                  ${n.map(({name:e,chars:t})=>M`
                      <div class="context-breakdown-item">
                        <span class="mono" title=${e}>${e}</span>
                        <span class="muted"
                          >${t===null?V(`usage.common.unknown`):`~${q(Mt(t))}`}</span
                        >
                      </div>
                    `)}
                </div>
                ${r>0?M`
                      <div class="context-breakdown-more">
                        ${V(`usage.sessions.more`,{count:String(r)})}
                      </div>
                    `:A}
              </div>
            `})}
      </div>
    </div>
  `}function Bn(e,t,r,i,a,o,s,c,l,u,d,f,p,m){if(t&&!r.hasLoaded)return M`
      <div class="session-logs-compact">
        <div class="session-logs-header">${V(`usage.details.conversation`)}</div>
        <div class="usage-empty-block">${V(`usage.loading.badge`)}</div>
      </div>
    `;let h=Pn(r,i,`usage.details.conversation`,`conversation`);if(r.error&&!r.hasLoaded)return M`
      <div class="session-logs-compact">
        <div class="session-logs-header">${V(`usage.details.conversation`)}</div>
        ${h}
      </div>
    `;if(!e||e.length===0)return M`
      <div class="session-logs-compact">
        <div class="session-logs-header">${V(`usage.details.conversation`)}</div>
        ${h}
        <div class="usage-empty-block">${V(`usage.details.noMessages`)}</div>
      </div>
    `;let g=n(s.query),_=e.map(e=>{let t=Ge(e.content);return{log:e,toolInfo:t,cleanContent:t.cleanContent||e.content}}),v=Array.from(new Set(_.flatMap(e=>e.toolInfo.tools.map(([e])=>e)))).toSorted((e,t)=>e.localeCompare(t)),y=p!=null&&m!=null,b=y?Math.min(p,m):0,x=y?Math.max(p,m):1/0,S=_.filter(e=>{if(y&&e.log.timestamp>0){let t=An(e.log.timestamp);if(t<b||t>x)return!1}return(s.roles.length===0||s.roles.includes(e.log.role))&&(!s.hasTools||e.toolInfo.tools.length>0)&&(s.tools.length===0||e.toolInfo.tools.some(([e])=>s.tools.includes(e)))&&(!g||n(e.cleanContent).includes(g))}),C=s.roles.length>0||s.tools.length>0||s.hasTools||g||y?`${S.length} ${V(`usage.details.of`)} ${e.length}${y?` (${V(`usage.details.timelineFiltered`)})`:``}`:`${e.length}`,w=new Set(s.roles),T=new Set(s.tools);return M`
    <div class="session-logs-compact">
      <div class="session-logs-header">
        <span>
          ${V(`usage.details.conversation`)}
          <span class="session-logs-header-count">
            (${C} ${n(V(`usage.overview.messages`))})
          </span>
        </span>
        <button class="btn btn--sm" @click=${o}>
          ${V(a?`usage.details.collapseAll`:`usage.details.expandAll`)}
        </button>
      </div>
      ${h}
      <div class="usage-filters-inline session-log-filters">
        <select
          multiple
          size="4"
          aria-label=${V(`usage.details.filterByRole`)}
          @change=${e=>c(Array.from(e.target.selectedOptions).map(e=>e.value))}
        >
          ${[[`user`,`usage.overview.user`],[`assistant`,`usage.overview.assistant`],[`tool`,`usage.details.tool`],[`toolResult`,`usage.details.toolResult`]].map(([e,t])=>M`<option value=${e} ?selected=${w.has(e)}>
                ${V(t)}
              </option>`)}
        </select>
        <select
          multiple
          size="4"
          aria-label=${V(`usage.details.filterByTool`)}
          @change=${e=>l(Array.from(e.target.selectedOptions).map(e=>e.value))}
        >
          ${v.map(e=>M`<option value=${e} ?selected=${T.has(e)}>${e}</option>`)}
        </select>
        <label class="usage-filters-inline session-log-has-tools">
          <input
            type="checkbox"
            .checked=${s.hasTools}
            @change=${e=>u(e.target.checked)}
          />
          ${V(`usage.details.hasTools`)}
        </label>
        <input
          type="text"
          placeholder=${V(`usage.details.searchConversation`)}
          aria-label=${V(`usage.details.searchConversation`)}
          .value=${s.query}
          @input=${e=>d(e.target.value)}
        />
        <button class="btn btn--sm" @click=${f}>${V(`usage.filters.clear`)}</button>
      </div>
      <div class="session-logs-list">
        ${S.map(e=>{let{log:t,toolInfo:n,cleanContent:r}=e,i=t.role===`user`?`user`:`assistant`,o=t.role===`user`?V(`usage.details.you`):t.role===`assistant`?V(`usage.overview.assistant`):V(`usage.details.tool`);return M`
            <div class="session-log-entry ${i}">
              <div class="session-log-meta">
                <span class="session-log-role">${o}</span>
                <span>${E(t.timestamp)}</span>
                ${t.tokens?M`<span>${q(t.tokens)}</span>`:A}
              </div>
              <div class="session-log-content">${r}</div>
              ${n.tools.length>0?M`
                    <details class="session-log-tools" ?open=${a}>
                      <summary>${n.summary}</summary>
                      <div class="session-log-tools-list">
                        ${n.tools.map(([e,t])=>M`
                            <span class="session-log-tools-pill">${e} × ${t}</span>
                          `)}
                      </div>
                    </details>
                  `:A}
            </div>
          `})}
        ${S.length===0?M`
              <div class="usage-empty-block usage-empty-block--compact">
                ${V(`usage.details.noMessagesMatch`)}
              </div>
            `:A}
      </div>
    </div>
  `}var Vn,Hn,Un,Wn,Gn,Kn;function qn(){return(qn=e((()=>{a(),O(),de(),H(),B(),T(),K(),an(),On(),Vn=.75,Hn=8,Un=.06,Wn=5,Gn=12,Kn=.7})))()}function Jn(e){return new Date(`${e}T12:00:00Z`).getTime()}function Yn(e){return new Date(e).toISOString().slice(0,10)}function Xn(e){let t=e.toSorted((e,t)=>e-t),n=e=>t[Math.min(t.length-1,Math.floor(t.length*e))]??0;return[n(.25),n(.5),n(.75)]}function Zn(e,t){return e<=0?0:e<t[0]?1:e<t[1]?2:e<t[2]?3:4}function Qn(e,t,n,r){let i=Jn(n),a=Math.max(Jn(t),i-363*$n),o=new Map(e.map(e=>[e.date,e.totalTokens])),s=e.filter(e=>{let t=Jn(e.date);return e.totalTokens>0&&t>=a&&t<=i}).map(e=>e.totalTokens),c=s.length>0?Xn(s):[0,0,0],l=a-new Date(a).getUTCDay()*$n,u=new Intl.DateTimeFormat(r,{month:`short`,timeZone:`UTC`}),d=[],f=[],p=-1;for(let e=l;e<=i;e+=7*$n){let t=[];for(let n=0;n<7;n+=1){let r=e+n*$n;if(r<a||r>i){t.push(null);continue}let s=Yn(r),l=o.get(s)??0;t.push({date:s,tokens:l,level:Zn(l,c)})}d.push({days:t});let r=Jn(t.find(e=>e!==null)?.date??n),s=new Date(r).getUTCMonth();f.push(s===p?``:u.format(new Date(r))),p=s}return{weeks:d,monthLabels:f}}var $n;function er(){return(er=e((()=>{$n=864e5})))()}function tr(e){let t=ar+e.weeks.length*ir,n=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),r=new Intl.DateTimeFormat(void 0,{weekday:`short`,timeZone:`UTC`});return M`
    <svg
      class="usage-heatmap__svg"
      viewBox="0 0 ${t} ${116}"
      style="--usage-heatmap-width: ${t}px"
      role="img"
      aria-label=${V(`usage.heatmap.title`)}
    >
      ${e.monthLabels.map((e,t)=>e?N`<text class="usage-heatmap__month" x=${ar+t*ir} y="10">${e}</text>`:A)}
      ${sr.map(({row:e,utcDay:t})=>N`<text class="usage-heatmap__weekday" x=${24} y=${or+e*ir+rr-2}>${r.format(new Date(t))}</text>`)}
      ${e.weeks.map((e,t)=>e.days.map((e,r)=>{if(!e)return A;let i=`${Zt(e.date)} · ${V(`usage.heatmap.cellTokens`,{tokens:n.format(e.tokens)})}`;return N`
            <rect
              class="usage-heatmap__cell usage-heatmap__cell--l${e.level}"
              x=${ar+t*ir}
              y=${or+r*ir}
              width=${rr}
              height=${rr}
              rx="2.5"
              data-tooltip=${i}
              aria-label=${i}
            ></rect>
          `}))}
    </svg>
  `}function nr(e,t,n){if(e.length===0)return A;let r=Qn(e,t,n),i=M`
    <div class="usage-heatmap__legend" aria-hidden="true">
      <span>${V(`usage.heatmap.less`)}</span>
      ${[0,1,2,3,4].map(e=>M`<span class="usage-heatmap__swatch usage-heatmap__cell--l${e}"></span>`)}
      <span>${V(`usage.heatmap.more`)}</span>
    </div>
  `;return W({title:V(`usage.heatmap.title`),description:V(`usage.heatmap.subtitle`),actions:i},M`<div class="usage-panel usage-heatmap">${tr(r)}</div>`)}var rr,ir,ar,or,sr;function cr(){return(cr=e((()=>{O(),ve(),H(),er(),an(),rr=11,ir=14,ar=30,or=18,sr=[{row:1,utcDay:Date.UTC(2024,0,1)},{row:3,utcDay:Date.UTC(2024,0,3)},{row:5,utcDay:Date.UTC(2024,0,5)}]})))()}function lr(e){return M`
    <span class="settings-status settings-status--accent">
      <span class="usage-loading-spinner" aria-hidden="true"></span>
      ${e}
    </span>
  `}function ur(e){return W({title:V(`usage.loading.title`),actions:lr(V(`usage.loading.badge`))},M`
      <div class="usage-panel usage-loading-card">
        <div class="usage-loading-header">
          <div class="usage-loading-controls">
            <div class="usage-date-range usage-date-range--loading">
              <input class="usage-date-input" type="date" .value=${e.startDate} disabled />
              <span class="usage-separator">${V(`usage.filters.to`)}</span>
              <input class="usage-date-input" type="date" .value=${e.endDate} disabled />
            </div>
          </div>
        </div>
        <div class="usage-loading-grid">
          <div class="skeleton usage-skeleton-block usage-skeleton-block--tall"></div>
          <div class="skeleton usage-skeleton-block"></div>
          <div class="skeleton usage-skeleton-block"></div>
        </div>
      </div>
    `)}function dr(e){return M`
    <section class="settings-group usage-panel usage-empty-state">
      <div class="usage-empty-state__title">${V(`usage.empty.title`)}</div>
      <div class="card-sub usage-empty-state__subtitle">${V(`usage.empty.subtitle`)}</div>
      <div class="usage-empty-state__features">
        <span class="usage-empty-state__feature">${V(`usage.empty.featureOverview`)}</span>
        <span class="usage-empty-state__feature">${V(`usage.empty.featureSessions`)}</span>
        <span class="usage-empty-state__feature">${V(`usage.empty.featureTimeline`)}</span>
      </div>
      <div class="usage-empty-state__actions">
        <button class="btn primary" @click=${e}>${V(`common.refresh`)}</button>
      </div>
    </section>
  `}function fr(e,t,n){let r=n?M`<div class="callout warning usage-callout">${V(`usage.providerUsage.stalled`)}</div>`:t?M`<div class="callout warning usage-callout">
          ${V(`usage.providerUsage.unavailable`)}
        </div>`:A;return e.length===0?r:W({title:V(`usage.providerUsage.title`),count:e.length,description:V(`usage.providerUsage.subtitle`)},M`
      ${r}
      <div class="usage-panel provider-usage-section">
        <div class="provider-usage-grid">
          ${e.map(e=>M`
              <article class="provider-usage-card">
                <div class="provider-usage-card__header">
                  <div>
                    <div class="provider-usage-card__name">${e.displayName}</div>
                    <div class="provider-usage-card__id">${e.provider}</div>
                  </div>
                  ${e.plan?M`<span class="provider-usage-plan">${e.plan}</span>`:A}
                </div>
                ${Fe(e)}
              </article>
            `)}
        </div>
      </div>
    `)}function pr(e){let{data:t,filters:n,display:r,detail:i,callbacks:a}=e,o=a.filters,s=a.display,c=a.details;if(t.loading&&!t.totals)return ye(M`<div class="usage-page">${ur(n)}</div>`,{wide:!0});let l=r.chartMode===`tokens`,u=n.query.trim().length>0,d=n.queryDraft.trim().length>0,f=new Set(n.selectedDays),p=new Set(n.selectedSessions),m=[...t.sessions].toSorted((e,t)=>{let n=l?e.usage?.totalTokens??0:e.usage?.totalCost??0;return(l?t.usage?.totalTokens??0:t.usage?.totalCost??0)-n}),h=n.agentId?m.filter(e=>Y(e.agentId??``)===Y(n.agentId??``)):m,g=f.size>0?h.filter(e=>e.usage?.activityDates?.length?e.usage.activityDates.some(e=>f.has(e)):e.updatedAt?f.has(Mn(e.updatedAt,n.timeZone)):!1):h,_=n.selectedHours.length>0?g.filter(e=>Ut(e,n.selectedHours,n.timeZone)):g,v=st(_,n.query),y=v.sessions,b=v.warnings,x=dn(n.queryDraft,h,t.aggregates),S=G(n.queryDraft),C=e=>{let t=Y(e);return S.filter(e=>Y(e.key??``)===t).map(e=>e.value).filter(Boolean)},w=e=>{let t=new Set;for(let n of e)n&&t.add(n);return Array.from(t)},T=w(h.map(e=>e.channel)).slice(0,12),E=w([...h.map(e=>e.modelProvider),...h.map(e=>e.providerOverride),...t.aggregates?.byProvider.map(e=>e.provider)??[]]).slice(0,12),D=w([...h.map(e=>e.model),...t.aggregates?.byModel.map(e=>e.model)??[]]).slice(0,12),O=w(t.aggregates?.tools.tools.map(e=>e.name)??[]).slice(0,12),k=n.selectedSessions.length===1?t.sessions.find(e=>e.key===n.selectedSessions[0])??y.find(e=>e.key===n.selectedSessions[0]):null,j=e=>{let t=bt();for(let n of e)n.usage&&xt(t,n.usage);return t},ee=e=>{let n=bt();for(let r of t.costDaily)e.has(r.date)&&xt(n,r);return n},N,P,F=h.length;if(n.selectedSessions.length>0){let e=y.filter(e=>p.has(e.key));N=j(e),P=e.length}else n.selectedDays.length>0&&n.selectedHours.length===0?(N=ee(f),P=y.length):n.selectedHours.length>0||u?(N=j(y),P=y.length):n.agentId?(N=j(h),P=F):(N=t.totals,P=F);let I=n.selectedSessions.length>0?y.filter(e=>p.has(e.key)):u||n.selectedHours.length>0?y:n.selectedDays.length>0?g:h,L=n.selectedSessions.length>0||u||n.selectedHours.length>0||n.selectedDays.length>0||!!n.agentId,R=L?nn(I):nn([],t.aggregates),te=t.sessionsLimitReached&&!L,z=te?j(I):N,B=te?nn(I):R,H=L?A:xn(t.costDaily,n.startDate,n.endDate),U=n.selectedSessions.length>0?(()=>{let e=y.filter(e=>p.has(e.key)),n=new Set;for(let t of e)for(let e of t.usage?.activityDates??[])n.add(e);return n.size>0?t.costDaily.filter(e=>n.has(e.date)):t.costDaily})():t.costDaily,ne=rn(I,z,B),re=!t.loading&&!t.error&&t.sessions.length===0&&(t.totals?.totalTokens??0)===0,ie=(z?.missingCostEntries??0)>0||(z?z.totalTokens>0&&z.totalCost===0&&z.input+z.output+z.cacheRead+z.cacheWrite>0:!1),ae=[{label:V(`usage.presets.today`),days:1},{label:V(`usage.presets.last7d`),days:7},{label:V(`usage.presets.last30d`),days:30},{label:V(`usage.presets.last90d`),days:90},{label:V(`usage.presets.last1y`),days:365}],oe=e=>{let t=new Date,n=new Date;n.setDate(n.getDate()-(e-1)),o.onStartDateChange(Kt(n)),o.onEndDateChange(Kt(t))},se=()=>{o.onStartDateChange(`1970-01-01`),o.onEndDateChange(Kt(new Date))},ce=(e,t,r)=>{if(r.length===0)return A;let i=C(e),a=new Set(i.map(e=>Y(e))),s=r.length>0&&r.every(e=>a.has(Y(e))),c=i.length;return M`
      <wa-dropdown
        class="usage-filter-select"
        placement="bottom-start"
        @wa-select=${t=>{t.preventDefault();let a=t.detail.item.value;if(a===`command:select-all`){o.onQueryDraftChange(mn(n.queryDraft,e,r));return}if(a===`command:clear`){o.onQueryDraftChange(mn(n.queryDraft,e,[]));return}if(a?.startsWith(`option:`)){let r=decodeURIComponent(a.slice(7));o.onQueryDraftChange(mn(n.queryDraft,e,t.detail.item.checked?[...i,r]:i.filter(e=>Y(e)!==Y(r))))}}}
      >
        <button slot="trigger" type="button" class="usage-filter-trigger">
          <span>${t}</span>
          ${c>0?M`<span class="settings-count">${c}</span>`:M` <span class="settings-count">${V(`usage.filters.all`)}</span> `}
        </button>
        <wa-dropdown-item value="command:select-all" ?disabled=${s}>
          ${V(`usage.filters.selectAll`)}
        </wa-dropdown-item>
        <wa-dropdown-item value="command:clear" ?disabled=${c===0}>
          ${V(`usage.filters.clear`)}
        </wa-dropdown-item>
        <div class="session-menu__separator" role="separator"></div>
        ${r.map(e=>{let t=a.has(Y(e));return M`
            <wa-dropdown-item
              class="usage-filter-option"
              type="checkbox"
              value=${`option:${encodeURIComponent(e)}`}
              .checked=${t}
            >
              ${e}
            </wa-dropdown-item>
          `})}
      </wa-dropdown>
    `},ue=Kt(new Date);return ye(M`
      <div class="usage-page">
        <section class="settings-section">
          <div class="settings-section__header">
            <h2 class="settings-section__heading">${V(`usage.filters.title`)}</h2>
            <div class="settings-section__actions">
              ${t.loading?lr(V(`usage.loading.badge`)):A}
              ${re?M`<span class="usage-query-hint">${V(`usage.empty.hint`)}</span>`:A}
            </div>
          </div>
          <div
            class="settings-group usage-panel usage-header ${r.headerPinned?`pinned`:``}"
          >
            <div class="usage-header-row">
              <div class="usage-header-metrics">
                ${N?M`
                      <span class="usage-metric-badge">
                        <strong>${q(N.totalTokens)}</strong>
                        ${V(`usage.metrics.tokens`)}
                      </span>
                      <span class="usage-metric-badge">
                        <strong>${J(N.totalCost)}</strong>
                        ${V(`usage.metrics.cost`)}
                      </span>
                      <span class="usage-metric-badge">
                        <strong>${P}</strong>
                        ${V(P===1?`usage.metrics.session`:`usage.metrics.sessions`)}
                      </span>
                    `:A}
                <button
                  class="btn btn--sm usage-pin-btn ${r.headerPinned?`active`:``}"
                  @click=${o.onToggleHeaderPinned}
                >
                  ${r.headerPinned?V(`usage.filters.pinned`):V(`usage.filters.pin`)}
                </button>
                <wa-dropdown
                  class="usage-export-menu"
                  placement="bottom-end"
                  @wa-select=${e=>{switch(e.detail.item.value){case`sessions-csv`:le(`openclaw-usage-sessions-${ue}.csv`,ln(y),`text/csv;charset=utf-8`);break;case`daily-csv`:le(`openclaw-usage-daily-${ue}.csv`,un(U),`text/csv;charset=utf-8`);break;case`json`:s.onExportJson({totals:N,sessions:y,daily:U,aggregates:R});break;case void 0:}}}
                >
                  <button
                    slot="trigger"
                    type="button"
                    class="btn btn--sm"
                    aria-busy=${t.exporting}
                  >
                    ${t.exporting?V(`common.loading`):V(`usage.export.label`)} ▾
                  </button>
                  <wa-dropdown-item value="sessions-csv" ?disabled=${y.length===0}>
                    ${V(`usage.export.sessionsCsv`)}
                  </wa-dropdown-item>
                  <wa-dropdown-item value="daily-csv" ?disabled=${U.length===0}>
                    ${V(`usage.export.dailyCsv`)}
                  </wa-dropdown-item>
                  <wa-dropdown-item
                    value="json"
                    ?disabled=${t.exporting||t.loading||y.length===0&&U.length===0}
                  >
                    ${V(`usage.export.json`)}
                  </wa-dropdown-item>
                </wa-dropdown>
              </div>
            </div>

            <div class="usage-header-row">
              <div class="usage-controls">
                ${bn(n.selectedDays,n.selectedHours,n.selectedSessions,t.sessions,o.onClearDays,o.onClearHours,o.onClearSessions,o.onClearFilters)}
                <div class="usage-presets">
                  ${ae.map(e=>M`
                      <button class="btn btn--sm" @click=${()=>oe(e.days)}>
                        ${e.label}
                      </button>
                    `)}
                  <button class="btn btn--sm" @click=${se}>
                    ${V(`usage.presets.all`)}
                  </button>
                </div>
                <div class="usage-date-range">
                  <input
                    class="usage-date-input"
                    type="date"
                    .value=${n.startDate}
                    title=${V(`usage.filters.startDate`)}
                    aria-label=${V(`usage.filters.startDate`)}
                    @change=${e=>o.onStartDateChange(e.target.value)}
                  />
                  <span class="usage-separator">${V(`usage.filters.to`)}</span>
                  <input
                    class="usage-date-input"
                    type="date"
                    .value=${n.endDate}
                    title=${V(`usage.filters.endDate`)}
                    aria-label=${V(`usage.filters.endDate`)}
                    @change=${e=>o.onEndDateChange(e.target.value)}
                  />
                </div>
                <select
                  class="usage-select"
                  title=${V(`usage.filters.timeZone`)}
                  aria-label=${V(`usage.filters.timeZone`)}
                  .value=${n.timeZone}
                  @change=${e=>o.onTimeZoneChange(e.target.value)}
                >
                  <option value="local">${V(`usage.filters.timeZoneLocal`)}</option>
                  <option value="utc">${V(`usage.filters.timeZoneUtc`)}</option>
                </select>
                <div class="chart-toggle">
                  <button
                    class="btn btn--sm toggle-btn ${n.scope===`instance`?`active`:``}"
                    title=${V(`usage.scope.instanceHint`)}
                    @click=${()=>o.onScopeChange(`instance`)}
                  >
                    ${V(`usage.scope.instance`)}
                  </button>
                  <button
                    class="btn btn--sm toggle-btn ${n.scope===`family`?`active`:``}"
                    title=${V(`usage.scope.familyHint`)}
                    @click=${()=>o.onScopeChange(`family`)}
                  >
                    ${V(`usage.scope.family`)}
                  </button>
                </div>
                <div class="chart-toggle">
                  <button
                    class="btn btn--sm toggle-btn ${l?`active`:``}"
                    @click=${()=>s.onChartModeChange(`tokens`)}
                  >
                    ${V(`usage.metrics.tokens`)}
                  </button>
                  <button
                    class="btn btn--sm toggle-btn ${l?``:`active`}"
                    @click=${()=>s.onChartModeChange(`cost`)}
                  >
                    ${V(`usage.metrics.cost`)}
                  </button>
                </div>
                <button
                  class="btn btn--sm primary"
                  @click=${o.onRefresh}
                  ?disabled=${t.loading}
                >
                  ${V(`common.refresh`)}
                </button>
              </div>
            </div>

            <div class="usage-query-section">
              <div class="usage-query-bar">
                <input
                  class="usage-query-input"
                  type="text"
                  .value=${n.queryDraft}
                  placeholder=${V(`usage.query.placeholder`)}
                  @input=${e=>o.onQueryDraftChange(e.target.value)}
                  @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),o.onApplyQuery())}}
                />
                <div class="usage-query-actions">
                  <button
                    class="btn btn--sm"
                    @click=${o.onApplyQuery}
                    ?disabled=${t.loading||!d&&!u}
                  >
                    ${V(`usage.query.apply`)}
                  </button>
                  ${d||u?M`
                        <button class="btn btn--sm" @click=${o.onClearQuery}>
                          ${V(`usage.filters.clear`)}
                        </button>
                      `:A}
                  <span class="usage-query-hint">
                    ${u?V(`usage.query.matching`,{shown:String(y.length),total:String(F)}):V(`usage.query.inRange`,{total:String(F)})}
                  </span>
                </div>
              </div>
              <div class="usage-filter-row">
                ${ce(`channel`,V(`usage.filters.channel`),T)}
                ${ce(`provider`,V(`usage.filters.provider`),E)}
                ${ce(`model`,V(`usage.filters.model`),D)}
                ${ce(`tool`,V(`usage.filters.tool`),O)}
                <span class="usage-query-hint">${V(`usage.query.tip`)}</span>
              </div>
              ${S.length>0?M`
                    <div class="usage-query-chips">
                      ${S.map(e=>{let t=e.raw;return M`
                          <span class="usage-query-chip">
                            ${t}
                            <openclaw-tooltip .content=${V(`usage.filters.remove`)}>
                              <button
                                aria-label=${V(`usage.filters.remove`)}
                                @click=${()=>o.onQueryDraftChange(pn(n.queryDraft,t))}
                              >
                                ×
                              </button>
                            </openclaw-tooltip>
                          </span>
                        `})}
                    </div>
                  `:A}
              ${x.length>0?M`
                    <div class="usage-query-suggestions">
                      ${x.map(e=>M`
                          <button
                            class="usage-query-suggestion"
                            @click=${()=>o.onQueryDraftChange(fn(n.queryDraft,e.value))}
                          >
                            ${e.label}
                          </button>
                        `)}
                    </div>
                  `:A}
              ${b.length>0?M`
                    <div class="callout warning usage-callout usage-callout--tight">
                      ${b.join(` · `)}
                    </div>
                  `:A}
            </div>

            ${t.error?M`<div class="callout danger usage-callout">${t.error}</div>`:A}
            ${t.cacheRefresh===`complete`?A:M`
                  <div
                    class="callout warning usage-callout usage-cache-warning"
                    role="status"
                    aria-live="polite"
                  >
                    ${V(t.cacheRefresh===`exhausted`?`usage.cacheStatus.paused`:`usage.cacheStatus.warning`)}
                  </div>
                `}
            ${t.sessionsLimitReached?M`
                  <div class="callout warning usage-callout">
                    ${V(`usage.sessions.limitReached`)}
                  </div>
                `:A}
          </div>
        </section>

        ${fr(t.providerUsage,t.providerUsageUnavailable,t.providerUsageStalled)}
        ${re?dr(o.onRefresh):M`
              ${En(z,B,ne,ie,n.selectedDays.length===0,Ft(I,n.timeZone),P,F)}
              ${nr(U,n.startDate,n.endDate)}
              ${Gt(I,n.timeZone,n.selectedHours,o.onSelectHour)}

              <div class="usage-grid">
                <div class="usage-grid-column">
                  <div class="settings-group usage-panel usage-left-card">
                    ${H}
                    ${Sn(U,n.selectedDays,r.chartMode,r.dailyChartMode,s.onDailyChartModeChange,o.onSelectDay)}
                    ${N?Cn(N,r.chartMode):A}
                  </div>
                  ${Dn(y,n.selectedSessions,n.selectedDays,l,r.sessionSort,r.sessionSortDir,r.recentSessions,r.sessionsTab,c.onSelectSession,s.onSessionSortChange,s.onSessionSortDirChange,s.onSessionsTabChange,r.visibleColumns,F,o.onClearSessions)}
                </div>
                ${k?M`<div class="usage-grid-column">
                      ${Ln(k,i.timeSeries,i.timeSeriesLoading,i.timeSeriesStatus,c.onRetryTimeSeries,i.timeSeriesMode,c.onTimeSeriesModeChange,i.timeSeriesBreakdownMode,c.onTimeSeriesBreakdownChange,i.timeSeriesCursorStart,i.timeSeriesCursorEnd,c.onTimeSeriesCursorRangeChange,n.startDate,n.endDate,n.selectedDays,n.timeZone,i.sessionLogs,i.sessionLogsLoading,i.sessionLogsStatus,c.onRetrySessionLogs,i.sessionLogsExpanded,c.onToggleSessionLogsExpanded,i.logFilters,c.onLogFilterRolesChange,c.onLogFilterToolsChange,c.onLogFilterHasToolsChange,c.onLogFilterQueryChange,c.onLogFilterClear,i.context,c.onRetryContextWeight,r.contextExpanded,c.onToggleContextExpanded,o.onClearSessions)}
                    </div>`:A}
              </div>
            `}
      </div>
    `,{wide:!0})}function mr(){return(mr=e((()=>{O(),Ne(),ve(),B(),U(),H(),K(),an(),hn(),qn(),cr(),On()})))()}var $;function hr(){return(hr=e((()=>{ne(),oe(),j(),R(),b(),u(),Pe(),Ce(),g(),D(),ft(),ht(),K(),_t(),je(),ze(),yt(),mr(),$=class extends S{constructor(...e){super(...e),this.usageResult=null,this.usageCostSummary=null,this.providerUsageSummary=null,this.providerUsageUnavailable=!1,this.providerUsageIncomplete=!1,this.usageError=null,this.usageStartDate=Ve(),this.usageEndDate=Ve(),this.usageLoadStartDate=this.usageStartDate,this.usageLoadEndDate=this.usageEndDate,this.usageScope=`family`,this.usageAgentId=null,this.usageSelectedSessions=[],this.usageSelectedDays=[],this.usageSelectedHours=[],this.usageChartMode=`tokens`,this.usageDailyChartMode=`by-type`,this.usageTimeSeriesMode=`per-turn`,this.usageTimeSeriesBreakdownMode=`by-type`,this.usageTimeSeriesCursorStart=null,this.usageTimeSeriesCursorEnd=null,this.usageSessionLogsExpanded=!1,this.usageQuery=``,this.usageQueryDraft=``,this.usageSessionSort=`recent`,this.usageSessionSortDir=`desc`,this.usageRecentSessions=[],this.usageTimeZone=`local`,this.usageContextExpanded=!1,this.usageHeaderPinned=!1,this.usageSessionsTab=`all`,this.usageVisibleColumns=[...vt],this.usageLogFilterRoles=[],this.usageLogFilterTools=[],this.usageLogFilterHasTools=!1,this.usageLogFilterQuery=``,this.dateDebounceTimer=null,this.queryDebounceTimer=null,this.usageTaskActiveClient=null,this.connectionEpoch={},this.routeDataInitialized=!1,this.routeDataEnabled=!0,this.refreshPolicy=new Me({isLoading:()=>this.usageLoading,reload:()=>(this.clearDateDebounce(),this.loadUsage()),onIncompleteUsageExhausted:()=>this.requestUpdate()}),this.gateway=new we(this,{getGateway:()=>this.context?.gateway,onIdentityChange:()=>this.resetForClientChange(),invalidateRequests:e=>{e.snapshot.phase!==`connected`&&(this.refreshPolicy.interrupt(),this.usageTaskActiveClient=null,this.usageTask.run(this.usageTaskArgs(null)),this.details.cancel(),this.usageExportTask.run([null]))},onSnapshot:e=>this.handleGatewaySnapshot(e),onPageActivation:()=>this.refreshPolicy.request(`focus`)}),this.observeAgentScope=fe(e=>{this.routeDataInitialized&&this.usageAgentId!==e&&(this.usageAgentId=e,this.clearSelectionsAndDetails(),this.resetProviderUsage(),this.refreshPolicy.request(`manual`)),this.requestUpdate()}),this.usageTask=new ae(this,{autoRun:!1,args:()=>this.usageTaskArgs(),task:async([e,t,n,r,i,a],{signal:o})=>!e||this.routeDataEnabled?ie:(this.refreshPolicy.beginLoad(),{epoch:this.connectionEpoch,snapshot:await Re(e,{startDate:t,endDate:n,agentId:a||void 0,scope:r,timeZone:i},o)}),onComplete:e=>{this.usageTaskActiveClient=null;let t=e.snapshot;if(t.ok){this.usageResult=t.value.result,this.usageCostSummary=t.value.costSummary,this.usageError=null;let e=this.usageSelectedSessions.length===1?this.usageSelectedSessions[0]:void 0;e&&this.details.contextWeight.load(e)}else this.applyUsageError(t.error.cause);this.applyUsageLoadState(Le(t),e.epoch,t.ok?void 0:null),this.refreshPolicy.flushPending()},onError:e=>{this.usageTaskActiveClient=null,this.applyUsageError(e),this.applyUsageLoadState({state:`pending`},this.connectionEpoch,null),this.refreshPolicy.flushPending()}}),this.usageExportTask=mt(this,this.gateway,()=>({startDate:this.usageLoadStartDate,endDate:this.usageLoadEndDate,scope:this.usageScope,timeZone:this.usageTimeZone,agentId:this.usageAgentId??void 0})),this.details=new dt(this,this.gateway,()=>({startDate:this.usageStartDate,endDate:this.usageEndDate,scope:this.usageScope,timeZone:this.usageTimeZone,agentId:this.usageAgentId??void 0}),()=>this.usageResult?.sessions??[]),this.subscriptions=new w(this).effect(()=>this.context?.agentSelection,e=>this.observeAgentScope(e)).watch(()=>this.context?.agents,(e,t)=>e.subscribe(t))}usageTaskArgs(e=this.gateway.connected?this.gateway.client:null){return[e,this.usageLoadStartDate,this.usageLoadEndDate,this.usageScope,this.usageTimeZone,n(this.usageAgentId??``)||null]}willUpdate(e){e.has(`routeData`)&&(this.applyRouteData(),this.ensureInitialData())}disconnectedCallback(){this.subscriptions.clear(),this.clearDateDebounce(),this.clearQueryDebounce(),this.refreshPolicy.dispose(),this.usageTaskActiveClient=null,this.usageTask.run(this.usageTaskArgs(null)),this.details.cancel(),this.usageExportTask.run([null]),super.disconnectedCallback()}applyRouteData(){let e=this.routeData;if(!e||(this.routeDataInitialized=!0,!this.routeDataEnabled))return;if(!this.gateway.isRouteDataCurrent(e)){this.routeDataEnabled=!1;return}let t=this.context.agentSelection.state.scopeId;if(e.query.agentId!==t){this.usageAgentId=t,this.clearSelectionsAndDetails(),this.resetProviderUsage(),this.refreshPolicy.request(`manual`);return}this.usageStartDate=e.query.startDate,this.usageEndDate=e.query.endDate,this.usageLoadStartDate=e.query.startDate,this.usageLoadEndDate=e.query.endDate,this.usageScope=e.query.scope,this.usageTimeZone=e.query.timeZone,this.usageAgentId=e.query.agentId,this.usageResult=e.result,this.usageCostSummary=e.costSummary,this.applyUsageLoadState(e.providerUsage,this.connectionEpoch,e.loadedAtMs),this.usageError=e.error}ensureInitialData(){this.routeDataEnabled||!this.routeDataInitialized||!this.gateway.client||!this.gateway.connected||this.usageLoading||this.loadUsage()}resetForClientChange(){this.clearDateDebounce(),this.usageTaskActiveClient=null,this.usageTask.run(this.usageTaskArgs(null)),this.routeDataInitialized&&(this.routeDataEnabled=!1),this.usageResult=null,this.usageCostSummary=null,this.resetProviderUsage(),this.usageError=null,this.usageAgentId=this.context.agentSelection.state.scopeId,this.clearSelectionsAndDetails()}resetProviderUsage(){this.providerUsageSummary=null,this.providerUsageUnavailable=!1,this.providerUsageIncomplete=!1,this.refreshPolicy.resetPayload()}applyUsageLoadState(e,t,n=Date.now()){if(e.state===`settled`){let t=e.result;this.providerUsageUnavailable=!t.ok,this.providerUsageIncomplete=!t.ok||Ie(t.value),t.ok&&!this.providerUsageIncomplete&&(this.providerUsageSummary=t.value)}let r=this.providerUsageIncomplete||this.usageCacheIncomplete;this.refreshPolicy.setLastLoadedAtMs(e.state===`pending`?null:n,{incomplete:r,connection:t})}get usageCacheIncomplete(){return Be(this.usageResult?.cacheStatus,this.usageCostSummary?.cacheStatus)}get providerUsageStalled(){return this.providerUsageIncomplete&&this.refreshPolicy.incompleteUsageExhausted}applyUsageError(e){let t=h(e);this.usageError=t?f(`usage`):He(e),t&&(this.usageResult=this.usageCostSummary=null)}get usageLoading(){return!this.routeDataInitialized||this.usageTaskActiveClient!==null}loadUsage(){let e=this.gateway.client;return!e||!this.gateway.connected?(this.refreshPolicy.markLoadDeferred(),Promise.resolve()):(this.routeDataEnabled=!1,this.usageLoadStartDate=this.usageStartDate,this.usageLoadEndDate=this.usageEndDate,this.usageError=null,this.usageTaskActiveClient=e,this.usageTask.run())}clearSelections(){this.usageSelectedDays=[],this.usageSelectedHours=[],this.usageSelectedSessions=[]}clearDetails(){this.details.clear(),this.usageTimeSeriesCursorStart=null,this.usageTimeSeriesCursorEnd=null}clearSelectionsAndDetails(){this.usageExportTask.run([null]),this.clearSelections(),this.clearDetails()}clearDateDebounce(){this.dateDebounceTimer!==null&&(window.clearTimeout(this.dateDebounceTimer),this.dateDebounceTimer=null)}scheduleUsageLoad(){this.clearDateDebounce(),this.refreshPolicy.resetPayload(),this.routeDataEnabled=!1,this.dateDebounceTimer=window.setTimeout(()=>{this.dateDebounceTimer=null,this.refreshPolicy.request(`manual`)},400)}handleGatewaySnapshot(e){if(!(!this.gateway.connected||!this.gateway.client)&&(this.context.agents.ensureList(),(e.identityChanged||e.becameConnected)&&(this.connectionEpoch={},this.routeDataInitialized))){this.refreshPolicy.request(`reconnect`);let e=this.usageSelectedSessions.length===1?this.usageSelectedSessions[0]:void 0;e&&!this.details.contextWeight.status.hasLoaded&&this.details.contextWeight.load(e)}}clearQueryDebounce(){this.queryDebounceTimer!==null&&(window.clearTimeout(this.queryDebounceTimer),this.queryDebounceTimer=null)}selectSession(e,t,n){if(this.clearDetails(),this.usageRecentSessions=[e,...this.usageRecentSessions.filter(t=>t!==e)].slice(0,8),this.usageSelectedSessions=We(this.usageSelectedSessions,e,n,t),this.usageSelectedSessions.length===1){let e=this.usageSelectedSessions[0];e&&this.details.load(e)}}render(){let e={data:{loading:this.usageLoading,exporting:this.usageExportTask.status===se.PENDING,error:this.usageError,sessions:this.usageResult?.sessions??[],agents:this.context.agents.state.agentsList?.agents.map(e=>e.id).filter(Boolean)??[],sessionsLimitReached:(this.usageResult?.sessions.length??0)>=1e3,totals:this.usageResult?.totals??null,aggregates:this.usageResult?.aggregates??null,costDaily:this.usageCostSummary?.daily??[],cacheRefresh:this.usageCacheIncomplete?this.refreshPolicy.incompleteUsageExhausted?`exhausted`:`retrying`:`complete`,providerUsage:this.providerUsageSummary?.providers??[],providerUsageStalled:this.providerUsageStalled,providerUsageUnavailable:this.providerUsageUnavailable},filters:{startDate:this.usageStartDate,endDate:this.usageEndDate,scope:this.usageScope,selectedSessions:this.usageSelectedSessions,selectedDays:this.usageSelectedDays,selectedHours:this.usageSelectedHours,agentId:this.usageAgentId,query:this.usageQuery,queryDraft:this.usageQueryDraft,timeZone:this.usageTimeZone},display:{chartMode:this.usageChartMode,dailyChartMode:this.usageDailyChartMode,sessionSort:this.usageSessionSort,sessionSortDir:this.usageSessionSortDir,recentSessions:this.usageRecentSessions,sessionsTab:this.usageSessionsTab,visibleColumns:this.usageVisibleColumns,contextExpanded:this.usageContextExpanded,headerPinned:this.usageHeaderPinned},detail:{context:{weight:this.details.contextWeight.data,loading:this.details.contextWeight.loading,status:this.details.contextWeight.status},timeSeriesMode:this.usageTimeSeriesMode,timeSeriesBreakdownMode:this.usageTimeSeriesBreakdownMode,timeSeries:this.details.timeSeries.data,timeSeriesLoading:this.details.timeSeries.loading,timeSeriesStatus:this.details.timeSeries.status,timeSeriesCursorStart:this.usageTimeSeriesCursorStart,timeSeriesCursorEnd:this.usageTimeSeriesCursorEnd,sessionLogs:this.details.sessionLogs.data,sessionLogsLoading:this.details.sessionLogs.loading,sessionLogsStatus:this.details.sessionLogs.status,sessionLogsExpanded:this.usageSessionLogsExpanded,logFilters:{roles:this.usageLogFilterRoles,tools:this.usageLogFilterTools,hasTools:this.usageLogFilterHasTools,query:this.usageLogFilterQuery}},callbacks:{filters:{onStartDateChange:e=>{this.usageStartDate=e,this.clearSelectionsAndDetails(),this.scheduleUsageLoad()},onEndDateChange:e=>{this.usageEndDate=e,this.clearSelectionsAndDetails(),this.scheduleUsageLoad()},onScopeChange:e=>{this.usageScope=e,this.clearSelectionsAndDetails(),this.refreshPolicy.request(`manual`)},onAgentChange:e=>{this.context.agentSelection.setScope(e)},onRefresh:()=>this.refreshPolicy.request(`manual`),onTimeZoneChange:e=>{this.usageTimeZone=e,this.clearSelectionsAndDetails(),this.refreshPolicy.request(`manual`)},onToggleHeaderPinned:()=>this.usageHeaderPinned=!this.usageHeaderPinned,onSelectHour:(e,t)=>{this.usageSelectedHours=Ue(this.usageSelectedHours,e,Array.from({length:24},(e,t)=>t),t,!0)},onQueryDraftChange:e=>{this.usageQueryDraft=e,this.clearQueryDebounce(),this.queryDebounceTimer=window.setTimeout(()=>{this.usageQuery=this.usageQueryDraft,this.queryDebounceTimer=null},250)},onApplyQuery:()=>{this.clearQueryDebounce(),this.usageQuery=this.usageQueryDraft},onClearQuery:()=>{this.clearQueryDebounce(),this.usageQueryDraft=``,this.usageQuery=``},onSelectDay:(e,t)=>{this.usageSelectedDays=Ue(this.usageSelectedDays,e,(this.usageCostSummary?.daily??[]).map(e=>e.date),t,!1)},onClearDays:()=>this.usageSelectedDays=[],onClearHours:()=>this.usageSelectedHours=[],onClearSessions:()=>{this.usageSelectedSessions=[],this.clearDetails()},onClearFilters:()=>this.clearSelectionsAndDetails()},display:{onExportJson:e=>{this.usageExportTask.run([e])},onChartModeChange:e=>this.usageChartMode=e,onDailyChartModeChange:e=>this.usageDailyChartMode=e,onSessionSortChange:e=>this.usageSessionSort=e,onSessionSortDirChange:e=>this.usageSessionSortDir=e,onSessionsTabChange:e=>this.usageSessionsTab=e,onToggleColumn:e=>{this.usageVisibleColumns=this.usageVisibleColumns.includes(e)?this.usageVisibleColumns.filter(t=>t!==e):[...this.usageVisibleColumns,e]}},details:{onToggleContextExpanded:()=>this.usageContextExpanded=!this.usageContextExpanded,onToggleSessionLogsExpanded:()=>this.usageSessionLogsExpanded=!this.usageSessionLogsExpanded,onLogFilterRolesChange:e=>{this.usageLogFilterRoles=e},onLogFilterToolsChange:e=>{this.usageLogFilterTools=e},onLogFilterHasToolsChange:e=>{this.usageLogFilterHasTools=e},onLogFilterQueryChange:e=>{this.usageLogFilterQuery=e},onLogFilterClear:()=>{this.usageLogFilterRoles=[],this.usageLogFilterTools=[],this.usageLogFilterHasTools=!1,this.usageLogFilterQuery=``},onSelectSession:(e,t,n)=>this.selectSession(e,t,n),onTimeSeriesModeChange:e=>{this.usageTimeSeriesMode=e},onTimeSeriesBreakdownChange:e=>{this.usageTimeSeriesBreakdownMode=e},onTimeSeriesCursorRangeChange:(e,t)=>{this.usageTimeSeriesCursorStart=e,this.usageTimeSeriesCursorEnd=t},onRetryTimeSeries:()=>{let e=this.usageSelectedSessions[0];e&&this.details.timeSeries.load(e)},onRetrySessionLogs:()=>{let e=this.usageSelectedSessions[0];e&&this.details.sessionLogs.load(e)},onRetryContextWeight:()=>{let e=this.usageSelectedSessions[0];e&&this.details.contextWeight.load(e)}}}};return gt(this.context,this.usageResult,pr(e))}},s([re({context:z,subscribe:!0})],$.prototype,`context`,void 0),s([F({attribute:!1})],$.prototype,`routeData`,void 0),s([P()],$.prototype,`usageResult`,void 0),s([P()],$.prototype,`usageCostSummary`,void 0),s([P()],$.prototype,`providerUsageSummary`,void 0),s([P()],$.prototype,`providerUsageUnavailable`,void 0),s([P()],$.prototype,`providerUsageIncomplete`,void 0),s([P()],$.prototype,`usageError`,void 0),s([P()],$.prototype,`usageStartDate`,void 0),s([P()],$.prototype,`usageEndDate`,void 0),s([P()],$.prototype,`usageLoadStartDate`,void 0),s([P()],$.prototype,`usageLoadEndDate`,void 0),s([P()],$.prototype,`usageScope`,void 0),s([P()],$.prototype,`usageAgentId`,void 0),s([P()],$.prototype,`usageSelectedSessions`,void 0),s([P()],$.prototype,`usageSelectedDays`,void 0),s([P()],$.prototype,`usageSelectedHours`,void 0),s([P()],$.prototype,`usageChartMode`,void 0),s([P()],$.prototype,`usageDailyChartMode`,void 0),s([P()],$.prototype,`usageTimeSeriesMode`,void 0),s([P()],$.prototype,`usageTimeSeriesBreakdownMode`,void 0),s([P()],$.prototype,`usageTimeSeriesCursorStart`,void 0),s([P()],$.prototype,`usageTimeSeriesCursorEnd`,void 0),s([P()],$.prototype,`usageSessionLogsExpanded`,void 0),s([P()],$.prototype,`usageQuery`,void 0),s([P()],$.prototype,`usageQueryDraft`,void 0),s([P()],$.prototype,`usageSessionSort`,void 0),s([P()],$.prototype,`usageSessionSortDir`,void 0),s([P()],$.prototype,`usageRecentSessions`,void 0),s([P()],$.prototype,`usageTimeZone`,void 0),s([P()],$.prototype,`usageContextExpanded`,void 0),s([P()],$.prototype,`usageHeaderPinned`,void 0),s([P()],$.prototype,`usageSessionsTab`,void 0),s([P()],$.prototype,`usageVisibleColumns`,void 0),s([P()],$.prototype,`usageLogFilterRoles`,void 0),s([P()],$.prototype,`usageLogFilterTools`,void 0),s([P()],$.prototype,`usageLogFilterHasTools`,void 0),s([P()],$.prototype,`usageLogFilterQuery`,void 0),customElements.get(`openclaw-usage-page`)||customElements.define(`openclaw-usage-page`,$)})))()}hr();
//# sourceMappingURL=usage-page-B0oCSQdW.js.map