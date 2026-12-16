import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{Bi as t,En as n,Ii as r,Ni as i,Qt as a,Vi as o,cn as s,kn as c,ln as l,mn as u,or as d,wn as f,xt as p,yt as m,zi as h}from"./control-ui-foundation-M1OpanaA.js";import{Ac as g,Cc as _,Co as v,Tc as y,_c as b,b as x,dl as S,fl as ee,fs as te,il as ne,ja as re,ll as ie,ml as ae,p as oe,pl as se,rl as ce,ro as le,us as ue,vc as de,w as fe,wc as pe,yo as me}from"./control-ui-core-D2lsfrpx.js";import{G as C,H as he,K as w,Q as ge,W as _e,Y as T,_ as ve,b as ye,c as be,i as xe,it as Se,n as Ce,ot as E,q as we,t as Te,u as Ee,ut as De,x as Oe}from"./lit-runtime-CHxyeUhy.js";import{J as ke,Qt as Ae,Zt as je,et as Me,nn as Ne,rn as Pe}from"./control-ui-core-Dt2sK6xA.js";import{$t as D,Kt as Fe,Qt as O,Xt as Ie,cn as k,fn as Le,pn as Re,rn as A}from"./control-ui-core-BgobXtG8.js";import{It as ze,Lt as Be,Tn as Ve,Yt as He,c as Ue,hn as j,wn as We}from"./control-ui-boot-shared-B3N5J7_O.js";import{a as Ge,r as Ke}from"./gateway-runtime-B3Pn-lFn.js";import{$a as qe,Bt as Je,Qa as Ye,Ti as Xe,Ut as Ze,Vt as Qe,Wt as $e,Xa as et,Ya as tt,Zt as nt,_n as rt,_o as it,an as at,ao as ot,cn as st,do as ct,eo as lt,gn as ut,io as dt,lo as ft,nn as pt,oo as mt,ro as ht,sn as gt,to as _t,uo as vt,wi as yt,yo as bt,zt as xt}from"./control-ui-boot-shared-CyyQkA2b.js";import{G as St,H as Ct,J as wt,V as Tt,W as Et,X as Dt,Y as Ot,_t as kt,at as At,bt as jt,c as Mt,ct as Nt,dt as Pt,gt as Ft,l as It,lt as Lt,ot as Rt,q as zt,st as Bt,ut as Vt,vt as Ht,xt as Ut,yt as Wt}from"./control-ui-boot-chat-B9DnRnxV.js";import{Ao as Gt,Jo as Kt,Ro as qt,ko as Jt,qo as Yt,zo as Xt}from"./control-ui-boot-shared-CFTqIeXB.js";function M(e){if(!j(Ft,e))return null;let t=e.id.trim(),n=e.taskId?.trim()||t;return!t||!n?null:{...e,id:t,taskId:n}}function Zt(){return(Zt=e((()=>{He(),Ut()})))()}function Qt(e){let t=en.get(e);return t||(t=new $t,en.set(e,t)),t}var $t,en;function tn(){return(tn=e((()=>{$t=class{constructor(){this.region=`page`,this.listeners=new Set}get current(){return this.region}claim(e){if(this.region!==e){this.region=e;for(let e of this.listeners)e()}}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}},en=new WeakMap})))()}function nn(e){let t=e.replace(/[\\/]+$/,``);return t.split(/[\\/]/).pop()||t}function rn(e){let t=e.session;if(!t)return{root:null,label:null};let n=t.execNode?t.execCwd?.trim()||null:t.spawnedWorkspaceDir?.trim()||t.spawnedCwd?.trim()||e.worktreePath?.trim()||(t.worktree?``:e.agentWorkspace?.trim())||null;return{root:n,label:t.worktree?.repoRoot?nn(t.worktree.repoRoot):n?nn(n):null}}function an(){return(an=e((()=>{})))()}function on(e){let t=0,n=0;for(let r of e)r.kind===`add`?t+=1:r.kind===`del`&&(n+=1);return{added:t,removed:n}}function sn(e){if(!e.trim())return null;let t=[],n=!1;for(let r of e.split(`
`)){if(!r)continue;if(/^\s*\.\.\.\(truncated\)\.\.\.\s*$/.test(r)){n=!0,t.push({kind:`skip`,text:``});continue}if(/^\s*\.\.\.\s*$/.test(r)){t.push({kind:`skip`,text:``});continue}let e=r.match(/^([+\- ])\s*(\d+) ?(.*)$/s);if(!e)return null;let[,i,a,o]=e;if(!i||!a)return null;if(t.push({kind:i===`+`?`add`:i===`-`?`del`:`ctx`,lineNo:Number.parseInt(a,10),text:o??``}),t.length>400){t.push({kind:`skip`,text:``}),n=!0;break}}return t.some(e=>e.kind===`add`||e.kind===`del`)?n?{kind:`truncated`,lines:t}:{kind:`complete`,lines:t,stat:on(t)}:null}function cn(e){let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`);if(t===``)return[];let n=t.split(`
`);return n.length>1&&n[n.length-1]===``&&n.pop(),n}function ln(e,t,n){if(!n&&e.length<=400&&!t)return e;if(!e.some(e=>e.kind===`add`||e.kind===`del`))return n&&!t?[]:t?[{kind:`skip`,text:``}]:[...e.slice(0,400),{kind:`skip`,text:``}];let r=new Uint8Array(e.length);for(let t=0;t<e.length;t++){let n=e[t];if(!n||n.kind!==`add`&&n.kind!==`del`)continue;let i=Math.max(0,t-3),a=Math.min(e.length,t+4);r.fill(1,i,a)}let i=[],a=!1,o=t;for(let t=0;t<e.length;t++){if(r[t]===0){a=!0,o=!0;continue}if(a&&i.at(-1)?.kind!==`skip`&&i.push({kind:`skip`,text:``}),a=!1,i.length>=400){o=!0;break}let n=e[t];n&&i.push(n)}return o&&i.at(-1)?.kind!==`skip`&&i.push({kind:`skip`,text:``}),i}function un(e,t,n){let r=cn(e),i=cn(t),a=r.length>N||i.length>N,o=r.length===i.length&&r.every((e,t)=>e===i[t]),s=a&&!o,c=r.slice(0,N),l=i.slice(0,N),u=c.length,d=l.length,f=Array.from({length:u+1},()=>Array.from({length:d+1},()=>0));for(let e=u-1;e>=0;e--){let t=f[e],n=f[e+1];if(!(!t||!n))for(let r=d-1;r>=0;r--)t[r]=c[e]===l[r]?(n[r+1]??0)+1:Math.max(n[r]??0,t[r+1]??0)}let p=[],m=0,h=0;for(;m<u&&h<d;){let e=c[m],t=l[h];if(e===void 0||t===void 0)break;e===t?(p.push({kind:`ctx`,text:e}),m++,h++):(f[m+1]?.[h]??0)>=(f[m]?.[h+1]??0)?(p.push({kind:`del`,text:e}),m++):(p.push({kind:`add`,text:t}),h++)}for(;m<u;){let e=c[m];e!==void 0&&p.push({kind:`del`,text:e}),m++}for(;h<d;){let e=l[h];e!==void 0&&p.push({kind:`add`,text:e}),h++}let g=ln(p,s,n?.compactUnchanged===!0);return s?{kind:`truncated`,lines:g}:{kind:`complete`,lines:g,stat:on(p)}}function dn(e,t=80){let n=cn(e),r=[];for(let[e,i]of n.slice(0,t).entries())r.push({kind:`add`,lineNo:e+1,text:i});return n.length>t&&r.push({kind:`skip`,text:``}),r}function fn(e){return cn(e).length}function pn(e,t){let n=t?.maxLines??400,r=[],i=t?.truncated===!0||e.some(e=>e.kind===`truncated`),a=i;for(let t of e){if(t.lines.length===0)continue;if(r.length>0){if(r.length>=n){a=!0;break}r.push({kind:`skip`,text:``})}let e=n-r.length;if(t.lines.length>e){r.push(...t.lines.slice(0,e)),a=!0;break}r.push(...t.lines)}return a&&r.at(-1)?.kind!==`skip`&&r.push({kind:`skip`,text:``}),i?{kind:`truncated`,lines:r}:{kind:`complete`,lines:r,stat:e.reduce((e,t)=>({added:e.added+(t.kind===`complete`?t.stat.added:0),removed:e.removed+(t.kind===`complete`?t.stat.removed:0)}),{added:0,removed:0})}}var N;function mn(){return(mn=e((()=>{N=600})))()}function hn(e){if(e===``)return[];let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`);return t.length>1&&t.at(-1)===``&&t.pop(),t}function gn(e,t,n){let r=n.trim(),i={operation:t,sourcePath:r,path:r,lines:[],stat:{added:0,removed:0}};return e.sections.push(i),i}function _n(e,t,n){n.kind===`add`?t.stat.added+=1:n.kind===`del`&&(t.stat.removed+=1),e.storedRows<400?(t.lines.push(n),e.storedRows+=1):e.truncated=!0}function vn(e,t){t.lines.length!==0&&t.lines.at(-1)?.kind!==`skip`&&_n(e,t,{kind:`skip`,text:``})}function yn(e){let t=e.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);return t?{oldLine:Number.parseInt(t[1]??``,10),oldLeft:t[2]===void 0?1:Number.parseInt(t[2],10),newLine:Number.parseInt(t[3]??``,10),newLeft:t[4]===void 0?1:Number.parseInt(t[4],10)}:{}}function bn(e,t,n,r){let i,a;n.startsWith(`+`)?(i=`add`,a=r.newLine,r.newLine!==void 0&&(r.newLine+=1,r.newLeft=Math.max(0,(r.newLeft??0)-1))):n.startsWith(`-`)?(i=`del`,a=r.oldLine,r.oldLine!==void 0&&(r.oldLine+=1,r.oldLeft=Math.max(0,(r.oldLeft??0)-1))):(i=`ctx`,a=r.newLine,r.oldLine!==void 0&&r.newLine!==void 0&&(r.oldLine+=1,r.newLine+=1,r.oldLeft=Math.max(0,(r.oldLeft??0)-1),r.newLeft=Math.max(0,(r.newLeft??0)-1))),_n(e,t,{kind:i,...a===void 0?{}:{lineNo:a},text:n===``?``:n.slice(1)})}function xn(e){return e.oldLeft!==void 0&&e.oldLeft===0&&e.newLeft===0}function Sn(e){return e.operation===`update`&&e.path!==e.sourcePath?`Move ${e.sourcePath} → ${e.path}`:`${e.operation===`add`?`Add`:e.operation===`delete`?`Delete`:`Update`} ${e.path}`}function Cn(e){if(e.sections.length===0)return null;let t=[...new Set(e.sections.map(e=>e.path).filter(Boolean))],n=e.sections.map(({operation:e,path:t,sourcePath:n})=>({operation:e,path:t,...e===`update`&&n!==t?{oldPath:n}:{}})),r=e.sections.reduce((e,t)=>({added:e.added+t.stat.added,removed:e.removed+t.stat.removed}),{added:0,removed:0}),i=[],a=e.truncated,o=e=>{i.length<400?i.push(e):a=!0};for(let[t,r]of e.sections.entries()){e.sections.length>1&&(i.length>0&&i.at(-1)?.kind!==`skip`&&o({kind:`skip`,text:``}),o({kind:`file`,path:r.path,...`oldPath`in n[t]?{oldPath:r.sourcePath}:{},text:Sn(r)}));for(let e of r.lines)o(e)}a&&i.at(-1)?.kind!==`skip`&&i.push({kind:`skip`,text:``});let s=e.sections.length===1?e.sections.at(0):void 0,c=s&&s.operation===`update`&&s.sourcePath!==s.path?{from:s.sourcePath,to:s.path}:void 0;return{paths:t,fileOperations:n,lines:i,stat:r,...c?{move:c}:{}}}function wn(e){let t={sections:[],storedRows:0,truncated:!1},n=null,r=`outside`,i=null;for(let a of hn(e)){let e=r===`update`?a.trimEnd():a.trim(),o=e.match(/^\*\*\* (Update|Add|Delete) File: (.+)$/);if(o){let e=o[1],a=o[2];if(!e||!a)continue;r=e.toLowerCase(),n=gn(t,r,a),i=null;continue}let s=r===`update`?e.match(/^\*\*\* Move to: (.+)$/):null;if(s&&n){n.path=s[1]?.trim()??n.path;continue}if(!(e===`*** Begin Patch`||e===`*** End Patch`||e===`*** End of File`||e.startsWith(`*** Environment ID:`))&&n){if(r===`update`&&a.startsWith(`@@`)){vn(t,n),i=yn(a);continue}r===`add`&&a.startsWith(`+`)?_n(t,n,{kind:`add`,lineNo:n.stat.added+1,text:a.slice(1)}):r===`update`&&(a===``||a.startsWith(`+`)||a.startsWith(`-`)||a.startsWith(` `))&&(bn(t,n,a,i??{}),i&&xn(i)&&(i=null))}}return Cn(t)}function Tn(e){return(e.split(`	`,1)[0]?.trim()??``).replace(/^[ab]\//,``)}function En(e,t,n,r,i){let a=Tn(n.slice(4)),o=Tn(r.slice(4)),s=a===`/dev/null`?`add`:o===`/dev/null`?`delete`:`update`,c=o===`/dev/null`?a:o,l=i&&t?t:gn(e,s,c);return l.operation=s,l.sourcePath=a||l.sourcePath,l.path=c||l.path,l}function Dn(e){let t={sections:[],storedRows:0,truncated:!1},n=hn(e),r=null,i=null,a=!1;for(let e=0;e<n.length;e++){let o=n[e];if(o===void 0)continue;let s=o.match(/^diff --git a\/(.+) b\/(.+)$/);if(s){let e=s[1],n=s[2];if(!e||!n)continue;r=gn(t,`update`,n),r.sourcePath=e,i=null,a=!0;continue}let c=n[e+1];if(!i&&o.startsWith(`--- `)&&c?.startsWith(`+++ `)){r=En(t,r,o,c,a),a=!1,e+=1;continue}if(o.startsWith(`@@`)){r&&vn(t,r),i=yn(o),a=!1;continue}/^index |^new file mode |^deleted file mode |^similarity index /.test(o)||r&&i&&(o.startsWith(`+`)||o.startsWith(`-`)||o.startsWith(` `))&&(bn(t,r,o,i),xn(i)&&(i=null))}return Cn(t)}function On(e){let t=typeof e==`string`?e:f(e)?.type;return t===`add`||t===`delete`?t:`update`}function kn(e){let t=f(e),n=t?.added,r=t?.removed;return typeof n==`number`&&typeof r==`number`&&n>=0&&r>=0?{added:Math.trunc(n),removed:Math.trunc(r)}:null}function An(e,t,n){let r=null;for(let i of hn(n))i.startsWith(`@@`)?(vn(e,t),r=yn(i)):r&&(i.startsWith(`+`)||i.startsWith(`-`)||i.startsWith(` `))&&(bn(e,t,i,r),xn(r)&&(r=null))}function jn(e){let n={sections:[],storedRows:0,truncated:!1};for(let r of e){let e=f(r),i=t(e?.path)?.trim();if(!e||!i)continue;let a=On(e.kind),o=gn(n,a,i),s=t(f(e.kind)?.move_path??f(e.kind)?.movePath);if(s&&(o.path=s.trim()),typeof e.diff==`string`){if(a===`update`)An(n,o,e.diff);else{let t=a===`add`?`add`:`del`;for(let[r,i]of hn(e.diff).entries())_n(n,o,{kind:t,lineNo:r+1,text:i})}}let c=kn(e.stat);c&&(o.stat=c),n.truncated||=e.diffTruncated===!0}return Cn(n)}function Mn(e){let n=f(e);if(!n)return null;if(Array.isArray(n.changes)){let e=jn(n.changes);if(e)return e}let r=t(n.patch)??t(n.input)??t(n.diff);return r?/(?:^|\n)\s*\*\*\* (?:Begin Patch|Update File:|Add File:|Delete File:)/.test(r)?wn(r):Dn(r):null}function Nn(){return(Nn=e((()=>{mn()})))()}function P(e){if(e)return t(e.path)??t(e.file_path)??t(e.filePath)??t(e.file)??t(e.filepath)??t(e.filename)??t(e.notebook_path)}function F(e){let t=e.replace(/\\/g,`/`).replace(/\/+$/,``),n=t.lastIndexOf(`/`);return n<=0?{base:t||e}:{base:t.slice(n+1),dir:t.slice(0,n)}}function Pn(e){let t=[],n=0,r=!1,i=(e,i)=>{if(typeof e==`string`&&typeof i==`string`){let a=e.length+i.length;if(n+a>er){r=!0;return}n+=a,t.push({oldText:e,newText:i})}};if(Array.isArray(e.edits))for(let t=0;t<e.edits.length;t++){if(t>=$n){r=!0;break}let n=e.edits[t],a=f(n);if(a&&(i(a.oldText??a.old_string??a.oldString??a.old_str,a.newText??a.new_string??a.newString??a.new_str),r))break}else i(e.oldText??e.old_string??e.oldString??e.old_str,e.newText??e.new_string??e.newString??e.new_str);return{pairs:t,truncated:r}}function Fn(e){let n=f(e),r=n?t(n.diff):void 0;if(!r)return null;let i=sn(r);return i?{lines:i.lines,...i.kind===`complete`?{stat:i.stat}:{}}:null}function In(e){let t=Fn(e.details);if(t)return t;let n=f(e.args);if(!n)return null;let{pairs:r,truncated:i}=Pn(n);if(r.length===0)return i?{lines:[{kind:`skip`,text:``}]}:null;let a=pn(r.map(e=>un(e.oldText,e.newText)),{truncated:i});return a.lines.length===0?null:{lines:a.lines,...a.kind===`complete`?{stat:a.stat}:{}}}function Ln(e,n){let r=Fn(e.details);if(r)return r;let i=n?t(n.insert_text):void 0;if(!i)return null;let a=un(``,i).lines;return a.length>0?{lines:a}:null}function Rn(e){let t=Mn(e);if(!t)return null;if(t.paths.length>1)return{kind:`edit`,target:`${t.paths.length} files`,fileOperations:t.fileOperations,diff:t.lines,stat:t.stat};if(t.move){let e=F(t.move.from),n=F(t.move.to),r=e.dir===n.dir?e.dir:void 0;return{kind:`edit`,target:r?`${e.base} → ${n.base}`:`${t.move.from} → ${t.move.to}`,targetDetail:r,fileOperations:t.fileOperations,diff:t.lines,stat:t.stat}}let n=t.paths[0]?F(t.paths[0]):null;return{kind:`edit`,target:n?.base,targetDetail:n?.dir,fileOperations:t.fileOperations,diff:t.lines,stat:t.stat}}function I(e){return e.trim().toLowerCase()}function zn(e){let n=t(f(e)?.command)?.trim().toLowerCase();switch(n){case`view`:case`str_replace`:case`create`:case`insert`:case`undo_edit`:return n;default:return}}function Bn(e,t){let n=f(t);if(L.has(I(e)))return Mn(n)?.paths??[];let r=P(n);return r?[r]:[]}function Vn(e,t){if(L.has(I(e)))return Mn(f(t))?.fileOperations}function Hn(e,t){let n=I(e);if(Yn.has(n))switch(zn(t)){case`view`:return`read`;case`str_replace`:case`insert`:case`undo_edit`:return`edit`;case`create`:return`write`;default:return`generic`}if(Kn.has(n))return`command`;if(qn.has(n))return`read`;if(Jn.has(n)||L.has(n))return`edit`;if(Xn.has(n))return`write`;if(Zn.has(n))return`search`;if(Qn.has(n))return`fetch`;let r=f(t);return r&&typeof r.command==`string`&&Object.keys(r).length<=3?`command`:`generic`}function Un(e){let t=f(e.args),n=t??f(e.details),r=I(e.name);if(n){let t=tr.get(n);if(t&&t.details===e.details&&t.name===r)return t.view}let i=Gn(e,t);return n&&tr.set(n,{details:e.details,name:r,view:i}),i}function Wn(e){return e.match(/^\s*(?:\/(?:usr\/)?bin\/)?(?:ba|z|da)?sh\s+-l?c\s+(['"])([\s\S]+)\1\s*$/)?.[2]??e}function Gn(e,n){let r=Hn(e.name,e.args),i=I(e.name),a=Yn.has(i)?zn(e.args):void 0;if(r===`command`){let e=n?t(n.command):void 0;return{kind:r,command:e&&Wn(e)}}if(r===`read`){let e=P(n);if(!e)return{kind:`generic`};let{base:t,dir:i}=F(e);return{kind:r,target:t,targetDetail:i}}if(r===`edit`){if(L.has(i))return Rn(n)??{kind:`generic`};let t=P(n);if(!t)return{kind:`generic`};let{base:o,dir:s}=F(t),c=a===`insert`?Ln(e,n):a===`undo_edit`?Fn(e.details):In(e);return{kind:r,target:o,targetDetail:s,...c?{diff:c.lines,...c.stat?{stat:c.stat}:{}}:{}}}if(r===`write`){let i=P(n);if(!i)return{kind:`generic`};let{base:o,dir:s}=F(i),c=Fn(e.details);if(c)return{kind:r,target:o,targetDetail:s,diff:c.lines,...c.stat?{stat:c.stat}:{}};let l=f(e.details);if(l?.changed===!1)return{kind:r,target:o,targetDetail:s};let u=n?t(a===`create`?n.file_text:n.content):void 0;return u?{kind:r,target:o,targetDetail:s,diff:dn(u),...l&&l.created!==!0?{}:{stat:{added:fn(u),removed:0}}}:{kind:r,target:o,targetDetail:s}}if(r===`search`){let e=n?t(n.pattern)??t(n.query)??t(n.glob):void 0,i=P(n);return!e&&!i?{kind:`generic`}:{kind:r,target:e??i,targetDetail:e?i:void 0}}if(r===`fetch`){let e=n?t(n.url):void 0;return e?{kind:r,target:e}:{kind:`generic`}}return{kind:`generic`}}var Kn,qn,Jn,Yn,Xn,Zn,Qn,L,$n,er,tr;function nr(){return(nr=e((()=>{mn(),Nn(),Kn=new Set([`bash`,`exec`,`shell`,`run_command`,`run_terminal_cmd`]),qn=new Set([`read`,`read_file`,`readfile`,`notebookread`,`notebook_read`]),Jn=new Set([`edit`,`edit_file`,`multiedit`,`multi_edit`,`notebookedit`,`notebook_edit`]),Yn=new Set([`str_replace_editor`,`str_replace_based_edit_tool`]),Xn=new Set([`write`,`write_file`,`create_file`]),Zn=new Set([`grep`,`find`,`glob`,`ls`,`list`,`codebase_search`]),Qn=new Set([`web_fetch`,`webfetch`,`fetch`]),L=new Set([`apply_patch`,`applypatch`,`patch`]),$n=8,er=12e4,tr=new WeakMap})))()}function rr(e){return e?_r[e]??`puzzle`:`puzzle`}function ir(e){return{icon:rr(e?.emoji),title:e?.title,label:e?.label,detailKeys:e?.detailKeys,actions:e?.actions}}function ar(e){if(!e)return e;for(let t of[{re:/^\/Users\/[^/]+(\/|$)/,replacement:`~$1`},{re:/^\/home\/[^/]+(\/|$)/,replacement:`~$1`},{re:/^C:\\Users\\[^\\]+(\\|$)/i,replacement:`~$1`}])if(t.re.test(e))return e.replace(t.re,t.replacement);return e}function or(e){let t=Nt(e.name),n=r(t),i=br[n],a=i?.icon??yr.icon??`puzzle`,o=i?.title??At(t),s=i?.label??o,c=Lt({toolKey:n,args:e.args,meta:e.meta,spec:i,fallbackDetailKeys:yr.detailKeys,detailMode:`first`,toolDetailMode:e.detailMode,detailCoerce:{includeFalsy:!0}}),{verb:l}=c,{detail:u}=c;return u&&=ar(u),{name:t,icon:a,title:o,label:s,verb:l,detail:u}}function sr(e){return Rt(e.detail,{prefixWithWith:!0})}function cr(e){return e===hr||e.startsWith(`${hr}/`)||e===mr||e.startsWith(`${mr}/`)}function lr(e){return e.protocol===`http:`||e.protocol===`https:`}function ur(e,t=!1){try{let n=new URL(e,`http://localhost`);return n.origin===`http://localhost`?cr(n.pathname)?`${n.pathname}${n.search}${n.hash}`:void 0:!t||!lr(n)?void 0:n.toString()}catch{return}}function dr(e){let t=e?.trim();return!!(t&&ur(t,!1))}function fr(e,t,n=!1){let r=e?.trim();if(!r)return;let i=ur(r,n);if(i){if(!t?.trim())return i;try{let e=new URL(t),n=e.pathname.replace(/\/+$/,``);if(!n.startsWith(gr))return i;let r=new URL(i,e.origin);return cr(r.pathname)?(r.protocol=e.protocol,r.username=e.username,r.password=e.password,r.host=e.host,r.pathname=`${n}${r.pathname}`,r.toString()):i}catch{return i}}}function pr(e,t){if(t===`strict`||t===`scripts`&&e===`strict`)return``;if(t===`scripts`)return`allow-scripts`;switch(e){case`strict`:return``;case`trusted`:return`allow-scripts allow-same-origin`;default:return`allow-scripts`}}var mr,hr,gr,_r,vr,yr,br;function xr(){return(xr=e((()=>{Vt(),Bt(),mr=`/__openclaw__/a2ui`,hr=`/__openclaw__/canvas`,gr=`/__openclaw__/cap`,_r={"🧩":`puzzle`,"🛠️":`wrench`,"🧰":`wrench`,"📖":`fileText`,"✍️":`edit`,"📝":`penLine`,"📎":`paperclip`,"🌐":`globe`,"📺":`monitor`,"🧾":`fileText`,"🔐":`settings`,"💻":`monitor`,"🔌":`plug`,"💬":`messageSquare`},vr=Pt,yr=ir(vr.fallback??{emoji:`🧩`}),br=Object.fromEntries(Object.entries(vr.tools??{}).map(([e,t])=>[e,ir(t)]))})))()}function Sr(e,t,n){let r=e.files[t];r.calls+=1;for(let e of n)e.trim()&&r.paths.add(e.trim())}function Cr(e,t){let n=Hn(t.name,t.args),r=Vn(t.name,t.args);if(r)for(let{operation:t,path:n}of r)Sr(e,t===`add`?`write`:t===`delete`?`delete`:`edit`,[n]);else{let r=Bn(t.name,t.args);switch(n){case`command`:e.commands+=1;break;case`read`:Sr(e,`read`,r);break;case`edit`:Sr(e,`edit`,r);break;case`write`:Sr(e,`write`,r);break;case`search`:e.searches+=1;break;case`fetch`:e.fetches+=1;break;default:e.others+=1,e.otherNames.add(or({name:t.name,args:t.args}).label)}}}function R(e,t,n){return k(e===1?t:n,{count:String(e)})}function wr(e,t){return t.size>0?t.size:e}function Tr(e){let t={commands:0,files:{read:{calls:0,paths:new Set},edit:{calls:0,paths:new Set},write:{calls:0,paths:new Set},delete:{calls:0,paths:new Set}},searches:0,fetches:0,otherNames:new Set,others:0};for(let n of e)Cr(t,n);let n=[];t.commands>0&&n.push(R(t.commands,`chat.toolCards.group.commandsOne`,`chat.toolCards.group.commandsMany`));for(let[e,r,i]of[[`read`,`readsOne`,`readsMany`],[`edit`,`editsOne`,`editsMany`],[`write`,`writesOne`,`writesMany`],[`delete`,`deletesOne`,`deletesMany`]]){let{calls:a,paths:o}=t.files[e];a>0&&n.push(R(wr(a,o),`chat.toolCards.group.${r}`,`chat.toolCards.group.${i}`))}if(t.searches>0&&n.push(R(t.searches,`chat.toolCards.group.searchesOne`,`chat.toolCards.group.searchesMany`)),t.fetches>0&&n.push(R(t.fetches,`chat.toolCards.group.fetchesOne`,`chat.toolCards.group.fetchesMany`)),t.others>0){let e=[...t.otherNames].slice(0,2).join(`, `);n.push(t.otherNames.size<=2&&e?k(t.others>t.otherNames.size?`chat.toolCards.group.namedToolRepeated`:`chat.toolCards.group.namedTool`,{names:e,count:String(t.others)}):R(t.others,`chat.toolCards.group.otherOne`,`chat.toolCards.group.otherMany`))}if(n.length===0)return R(e.length,`chat.toolCards.group.emptyOne`,`chat.toolCards.group.emptyMany`);let r=n.join(`, `);return r.charAt(0).toUpperCase()+r.slice(1)}function Er(){return(Er=e((()=>{A(),nr(),xr()})))()}function Dr(e,t,n=()=>!0){return{async request(r,i){if(!n())throw new DOMException(`Browser request scope ended`,`AbortError`);let a=f(i);return await e.request(r,t?{...a,target:t.target,...t.target===`node`?{node:t.node}:{},query:{...f(a?.query),profile:t.profile}}:i)}}}function z(e,t){return e.request(qr,t)}function B(e){return o(e)??``}function Or(e){let t=f(e),n=B(t?.targetId);return n?{id:B(t?.tabId)||n,targetId:n,title:B(t?.title),url:B(t?.url),...t?.urlUnavailableReason===`navigation_blocked`||t?.urlUnavailableReason===`navigation_check_failed`?{urlUnavailableReason:t.urlUnavailableReason}:{}}:null}async function kr(e){let t=f(await z(e,{method:`GET`,path:`/tabs`})),n=Array.isArray(t?.tabs)?t.tabs.flatMap(e=>Or(e)??[]):[];return{running:t?.running===!0,tabs:n}}async function Ar(e){await z(e,{method:`POST`,path:`/start`,body:{}})}async function jr(e,t){return Or(await z(e,{method:`POST`,path:`/tabs/open`,body:{url:t}}))}async function Mr(e,t){await z(e,{method:`POST`,path:`/tabs/focus`,body:{targetId:t}})}async function Nr(e,t){await z(e,{method:`DELETE`,path:`/tabs/${encodeURIComponent(t)}`})}async function Pr(e,t){let n=f(await z(e,{method:`POST`,path:`/navigate`,body:t}));return{targetId:B(n?.targetId)||t.targetId||``,url:B(n?.url)||t.url}}async function Fr(e,t){let n=f(await z(e,{method:`POST`,path:`/screenshot`,body:{targetId:t,type:`png`}})),r=B(n?.path);if(!r)throw Error(k(`browser.errors.screenshotPathMissing`));return{path:r,targetId:B(n?.targetId)||t,url:B(n?.url)}}async function Ir(e,t){await z(e,{method:`POST`,path:`/act`,body:{kind:`clickCoords`,targetId:t.targetId,x:Math.max(0,Math.round(t.x)),y:Math.max(0,Math.round(t.y)),...t.doubleClick?{doubleClick:!0}:{}}})}async function Lr(e,t){await z(e,{method:`POST`,path:`/act`,body:{kind:`press`,targetId:t.targetId,key:t.key}})}async function Rr(e,t){await z(e,{method:`POST`,path:`/act`,body:{kind:`resize`,targetId:t.targetId,width:Math.round(t.width),height:Math.round(t.height)}})}async function zr(e,t){return f(await z(e,{method:`POST`,path:`/act`,body:{kind:`evaluate`,targetId:t.targetId,fn:t.fn}}))?.result??null}function Br(e){return e instanceof Ne&&f(e.details)?.reason===`navigation_blocked`}function Vr(e){if(!(e instanceof Error))return!1;let t=e instanceof Ne?f(e.details):null,n=t?.code;return n===void 0&&t?.unrecognizedCode!==!0?e.message.includes(`evaluateEnabled=false`):n===`ACT_EVALUATE_DISABLED`}async function Hr(e,t){let n=Math.round(t.deltaX),r=Math.round(t.deltaY);await zr(e,{targetId:t.targetId,fn:`() => { window.scrollBy(${n}, ${r}); return true; }`})}async function Ur(e,t){await zr(e,{targetId:t.targetId,fn:`() => { history.go(${t.delta}); return true; }`})}async function Wr(e,t){let n=f(await zr(e,{targetId:t,fn:`() => ({ cssWidth: window.innerWidth, cssHeight: window.innerHeight, title: document.title, url: location.href })`})),r=l(n?.cssWidth),i=l(n?.cssHeight);return!r||!i||r<=0||i<=0?null:{cssWidth:r,cssHeight:i,title:B(n?.title),url:B(n?.url)}}async function Gr(e,t){let n=Math.max(0,Math.round(t.x)),r=Math.max(0,Math.round(t.y)),i=f(await zr(e,{targetId:t.targetId,fn:`() => {
        const el = document.elementFromPoint(${n}, ${r});
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const label = el.getAttribute("aria-label") || el.getAttribute("alt") || el.getAttribute("title") || "";
        const text = (el.textContent || "").replace(/\\s+/g, " ").trim();
        const nameSource = label || text;
        const nameLimit = 120;
        // This serialized page function cannot call imported helpers; back up only when the cap splits a surrogate pair.
        const nameEnd = (nameSource.codePointAt(nameLimit - 1) || 0) > 0xffff ? nameLimit - 1 : nameLimit;
        return {
          tag: el.tagName.toLowerCase(),
          id: el.id || "",
          classes: Array.from(el.classList).slice(0, 6),
          role: el.getAttribute("role") || "",
          name: nameSource.slice(0, nameEnd),
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          focusable: typeof el.tabIndex === "number" && el.tabIndex >= 0,
        };
      }`}));if(!i)return null;let a=f(i.rect);return{tag:B(i.tag),id:B(i.id),classes:Array.isArray(i.classes)?i.classes.filter(e=>typeof e==`string`):[],role:B(i.role),name:B(i.name),rect:{x:l(a?.x)??0,y:l(a?.y)??0,width:l(a?.width)??0,height:l(a?.height)??0},focusable:i.focusable===!0}}async function Kr(e){let t=new Headers({Accept:`image/*`});e.authToken&&t.set(`Authorization`,`Bearer ${e.authToken}`);let n=new AbortController,r=setTimeout(()=>n.abort(new DOMException(k(`browser.errors.screenshotFetchTimedOut`),`TimeoutError`)),Jr),i;try{let r=await fetch(Ze(e.path,e.resourceBasePath),{method:`GET`,headers:t,credentials:`same-origin`,signal:n.signal});if(!r.ok)throw r.body?.cancel().catch(()=>void 0),Error(k(`browser.errors.screenshotFetchFailed`,{status:String(r.status)}));i=await r.blob()}finally{clearTimeout(r)}return await new Promise((e,t)=>{let n=new FileReader;n.addEventListener(`load`,()=>{typeof n.result==`string`?e(n.result):t(Error(k(`browser.errors.screenshotReadFailed`)))}),n.addEventListener(`error`,()=>t(n.error??Error(k(`browser.errors.screenshotReadFailed`)))),n.readAsDataURL(i)})}var qr,Jr;function Yr(){return(Yr=e((()=>{u(),Pe(),$e(),A(),qr=`browser.request`,Jr=3e4})))()}function Xr(e){return e.callId??e.messageId??e.previewRevision}function Zr(e,t){let n=new Map;for(let r of[e,t])for(let e of r)if(c(e))for(let t of nt(e)){let e=Xr(t);if(t.preview?.kind===`browser-tab`&&e&&at(t,!1)===`succeeded`){let r=gt(t.preview);n.delete(r),n.set(r,{tab:t.preview,revision:e})}}return n}function Qr(e){let t=gt(e.tab),n=$r.get(e.client);n||(n={tabs:new Map,images:new Map},$r.set(e.client,n));let{tabs:r,images:i}=n,a=r.get(t);if(a||(a={revisions:new Set},r.set(t,a)),a.revisions.has(e.revision))return a.pending??Promise.resolve(i.get(t));a.revisions.add(e.revision);let o=(a.pending??Promise.resolve()).then(async()=>{try{let n=await Fr(Dr(e.client,e.tab),e.tab.targetId),r=await Kr({resourceBasePath:e.resourceBasePath,authToken:e.authToken,path:n.path});if(i.delete(t),i.set(t,r),i.size>ei){let e=i.keys().next().value;e!==void 0&&i.delete(e)}return r}catch{i.delete(t);return}finally{a.pending===o&&(a.pending=void 0)}});return a.pending=o,o}var $r,ei;function ti(){return(ti=e((()=>{Yr(),st(),pt(),$r=new WeakMap,ei=32})))()}function ni(e,t){e instanceof Dt&&e.updateComplete.then(()=>{let n=e.shadowRoot?.querySelector(`[role="tablist"]`);e.isConnected&&n instanceof HTMLElement&&n.setAttribute(`aria-label`,t)})}function ri(){return(ri=e((()=>{Ot(),wt(),zt()})))()}function ii(e,t){let n=new URL(e||t,t);if(n.protocol===`ws:`?n.protocol=`http:`:n.protocol===`wss:`&&(n.protocol=`https:`),n.protocol!==`http:`&&n.protocol!==`https:`)throw Error(`Gateway URL is invalid`);return n.origin}function ai(e,t,n,r,i,a=`Sandbox host URL is invalid`){if(!Number.isInteger(t)||t<1||t>65535)throw Error(a);let o;try{o=ii(r,i)}catch{throw Error(a)}let s=n?new URL(n):new URL(o);if(n){if(s.origin!==n.replace(/\/$/u,``)||s.username!==``||s.password!==``)throw Error(a)}else s.port=String(t);s.pathname=`/`,s.search=``,s.hash=``;let c=new URL(e,s);if(s.protocol!==`http:`&&s.protocol!==`https:`||s.origin===new URL(i).origin||s.origin===o||c.origin!==s.origin||c.pathname!==`/mcp-app-sandbox`)throw Error(a);return c.href}function oi(){return(oi=e((()=>{})))()}function si(e){if(typeof e!=`string`)return null;let t=e.trim(),n=t.startsWith(`/`)||t.startsWith(`!`);return!t||t.length>hi||n?null:t}function ci(e,t){let n=t-gi,r=(V.get(e)??[]).filter(e=>e>n);if(!V.has(e)&&V.size>=vi){let e=V.keys().next().value;e!==void 0&&V.delete(e)}return r.length>=_i?(V.set(e,r),!1):(r.push(t),V.set(e,r),!0)}function li(e){if(!e.isConnected||!(typeof e.checkVisibility==`function`?e.checkVisibility():e.getClientRects().length>0))return!1;let t=e.ownerDocument.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t===e}function ui(e,t,n,r){let i=si(t);return!i||!li(e)||!ci(n,Date.now())||r&&!r(i)?!1:(e.dispatchEvent(new CustomEvent(pi,{bubbles:!0,composed:!0,detail:{text:i}})),!0)}function di(e,t=!1,n=!1,r=!1){return{openLinks:{},serverTools:{},sandbox:{csp:e??{}},...r?{serverResources:{}}:{},...t?{message:{text:{}}}:{},...n?{updateModelContext:{text:{}}}:{}}}function fi(e,t,n,r,i){return ai(e,t,n,r,i,k(`mcpApp.errors.invalidSandboxUrl`))}var pi,mi,hi,gi,_i,vi,V;function yi(){return(yi=e((()=>{A(),pi=`openclaw-widget-prompt`,mi=`openclaw-mcp-app-view-expired`,hi=4e3,gi=6e4,_i=10,vi=100,V=new Map})))()}var bi;function xi(){return(xi=e((()=>{te(),bi=class{constructor(){this.entries=new Map}clear(){this.entries.clear()}prune(e){let t=new Set(e.filter(e=>e.contentKind===`mcp-app`).map(e=>this.key(e)));for(let e of this.entries.keys())t.has(e)||this.entries.delete(e)}async resolve(e,t,n){let r=this.key(e);n&&this.entries.delete(r);let i=this.entries.get(r);if(i)return await i;let a=t().then(e=>({status:`ready`,...e})).catch(e=>({status:`stale`,error:ue(e)}));this.entries.set(r,a);let o=await a;return this.entries.get(r)===a&&this.entries.set(r,o),o}key(e){return`${e.name}\0${e.revision}\0${e.instanceId??``}\0${e.grantState}`}}})))()}function Si(e){return{sessionKey:e,revision:0,tabs:[],widgets:[]}}function Ci(e){let t=e?.trim()??``;return t?Array.from(t).slice(0,80).join(``):void 0}var H,wi;function Ti(){return(Ti=e((()=>{H=class{constructor(e){this.value=e,this.listeners=new Set}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}set(e){this.value=e;for(let e of this.listeners)e()}},wi=class{constructor(){this.listeners=new Set}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(e){for(let t of this.listeners)t(e)}}})))()}function Ei(e){let t=14695981039346656037n;for(let n of new TextEncoder().encode(e))t^=BigInt(n),t=BigInt.asUintN(64,t*1099511628211n);return t.toString(16).padStart(16,`0`)}function Di(e){let t=`canvas-${e.toLowerCase().replace(/[^a-z0-9._-]/gu,`-`)}`;return t===`canvas-${e}`&&t.length<=64?t:`${t.slice(0,47).replace(/[._-]+$/gu,``)||`canvas-widget`}-${Ei(e)}`}function Oi(e){return`mcp-app-${Ei(e)}`}function ki(){return(ki=e((()=>{})))()}function Ai(e,t=Date.now()){e.viewTicket&&e.viewTicketTtlMs&&U.set(e,t)}function ji(e,t,n=Date.now()){e.viewTicket&&e.viewTicketTtlMs&&U.set(e,U.get(t)??n)}function Mi(e,t=Date.now()){let n=e.viewTicketTtlMs;if(!e.viewTicket||!n)return;let r=U.get(e);return r===void 0?n:Math.max(0,n-(t-r))}var U;function Ni(){return(Ni=e((()=>{U=new WeakMap})))()}function Pi(e,t){return{...e,...t.frameUrl===void 0?{}:{frameUrl:t.frameUrl},...t.viewTicket===void 0?{}:{viewTicket:t.viewTicket},...t.viewTicketTtlMs===void 0?{}:{viewTicketTtlMs:t.viewTicketTtlMs},...t.viewGeneration===void 0?{}:{viewGeneration:t.viewGeneration},...t.sandboxUrl===void 0?{}:{sandboxUrl:t.sandboxUrl},...t.sandboxPort===void 0?{}:{sandboxPort:t.sandboxPort},...t.sandboxOrigin===void 0?{}:{sandboxOrigin:t.sandboxOrigin}}}var Fi;function Ii(){return(Ii=e((()=>{p(),te(),de(),xi(),Ti(),Ni(),Fi=class{constructor(e,t,n=!0,r=!0,i=!1,a=!0,o=!0){this.session=e,this.canPinWidgets=r,this.canPinMcpApps=i,this.canMutate=a,this.canGrant=o,this.loadErrorSignal=new H(null),this.eventStream=new wi,this.retiredClients=new WeakSet,this.clientGeneration=0,this.refreshRequested=!1,this.userRefreshRequested=!1,this.changedWidgets=new Set,this.stateGeneration=0,this.connected=!1,this.appViews=new bi,this.disposed=!1,this.snapshotLoaded=!1,this.snapshotSignal=new H(Si(this.sessionKey)),this.snapshot$=this.snapshotSignal,this.loadError$=this.loadErrorSignal,this.events=this.eventStream,this.client=t,this.connected=n,this.subscribe(t),n&&this.activate()}get sessionKey(){return this.session.sessionKey}attachClient(e,t=!0){if(this.disposed||e!==this.client&&this.retiredClients.has(e))return;let n=t!==this.connected,r=t&&!this.connected;if(this.connected=t,t||this.wakeRetryDelay?.(),e===this.client){n&&(this.clientGeneration+=1,this.stateGeneration+=1,this.appViews.clear(),this.publishAppViewGeneration()),r&&this.activate();return}this.retiredClients.add(this.client),this.unsubscribe?.(),this.client=e,this.clientGeneration+=1,this.stateGeneration+=1,this.changedWidgets.clear(),this.appViews.clear(),this.snapshotLoaded=!1,this.setLoadError(null),this.snapshotSignal.set(Si(this.sessionKey)),this.subscribe(e),t&&this.activate()}activate(){return this.requestRefresh()}get hasLoadedSnapshot(){return this.snapshotLoaded}get appViewGeneration(){return this.clientGeneration}dispose(){this.disposed||(this.disposed=!0,this.connected=!1,this.unsubscribe?.(),this.unsubscribe=void 0,this.clientGeneration+=1,this.stateGeneration+=1,this.refreshRequested=!1,this.userRefreshRequested=!1,this.changedWidgets.clear(),this.appViews.clear(),this.wakeRetryDelay?.())}async applyOps(e){await this.mutate(`board.update`,{...this.session,ops:e})}async grant(e,t){let n=this.snapshotSignal.value.widgets.find(t=>t.name===e);if(!n)throw this.requestRefresh(),Error(`Dashboard widget not found: ${e}`);await this.mutate(`board.widget.grant`,{...this.session,name:e,decision:t,revision:n.revision,...n.instanceId?{instanceId:n.instanceId}:{}})}pinWidget(e){return this.pinBoardWidget(e,e.name??Di(e.docId),{kind:`canvas-doc`,docId:e.docId})}pinMcpApp(e){return this.pinBoardWidget(e,e.name??Oi(e.viewId),{kind:`mcp-app`,viewId:e.viewId})}async pinBoardWidget(e,t,n){let r=Ci(e.title);await this.mutate(`board.widget.put`,{...this.session,name:t,...r?{title:r}:{},content:n,...e.tabId||e.size||e.after?{placement:{...e.tabId?{tabId:e.tabId}:{},...e.size?{size:e.size}:{},...e.after?{after:e.after}:{}}}:{}},t)}widgetFrameUrl(e,t){return this.snapshotSignal.value.widgets.find(n=>n.name===e&&n.revision===t)?.frameUrl??``}refreshWidgetFrame(e){return this.requestRefresh(e,!0)}async widgetAppView(e,t){return await this.resolveWidgetAppView(e,t,!1)}async refreshWidgetAppView(e,t){return await this.resolveWidgetAppView(e,t,!0)}async resolveWidgetAppView(e,t,n){if(this.disposed||!this.connected)return{status:`stale`,error:`Dashboard MCP App view unavailable`};let r=this.snapshotSignal.value.widgets.find(n=>n.name===e&&n.revision===t&&n.contentKind===`mcp-app`);if(!r)return{status:`stale`,error:`Dashboard MCP App widget unavailable`};let i=this.client,a=this.clientGeneration,o=await this.appViews.resolve(r,async()=>await i.request(`board.widget.appView`,{...this.session,name:e,revision:t,...r.instanceId?{instanceId:r.instanceId}:{}}),n);return this.disposed||!this.connected||i!==this.client||a!==this.clientGeneration?{status:`stale`,error:`Dashboard MCP App view unavailable`}:o}subscribe(e){this.unsubscribe=e.addEventListener(t=>{if(!(this.disposed||e!==this.client)){if(t.event===`board.changed`){let e=t.payload;e&&this.matchesSession(e.sessionKey)&&(this.stateGeneration+=1,this.requestRefresh(e.widget));return}if(t.event===`board.command`){let e=t.payload;e?.command&&this.matchesSession(e.sessionKey,e.agentId)&&this.eventStream.emit({sessionKey:this.snapshotSignal.value.sessionKey,command:e.command})}}})}matchesSession(e,t){if(typeof e!=`string`)return!1;let n=g({},this.sessionKey,this.session.agentId);if(t){let r=g({},e,t);return n.sessionKey===r.sessionKey&&n.agentId===r.agentId}if(!this.snapshotLoaded){let t=y(e);return!!(t&&t.agentId===n.agentId&&(pe(e)===n.sessionKey||pe(t.rest)===n.sessionKey))}return pe(e)===pe(this.snapshotSignal.value.sessionKey)}requestRefresh(e,t=!1){return this.disposed?Promise.resolve():(this.refreshRequested=!0,this.userRefreshRequested||=t,e&&this.changedWidgets.add(e),this.wakeRetryDelay?.(),this.refreshLoop??=this.runRefreshLoop().finally(()=>{this.refreshLoop=void 0,this.refreshRequested&&(this.connected||this.userRefreshRequested)&&this.requestRefresh()}),this.refreshLoop)}async runRefreshLoop(){let e={delayMs:1e3};for(;this.refreshRequested;){if(this.disposed){this.refreshRequested=!1;return}if(!this.connected&&!this.userRefreshRequested)return;this.userRefreshRequested=!1;let t=new Set(this.changedWidgets);this.changedWidgets.clear();let n=this.client,r=this.stateGeneration;try{let i=await n.request(`board.get`,this.session);if(this.disposed)return;if(n!==this.client){this.refreshRequested=!0;continue}if(this.userRefreshRequested=!1,r!==this.stateGeneration){this.refreshRequested=!0;for(let e of t)this.changedWidgets.add(e);continue}for(let e of this.changedWidgets)t.add(e);this.changedWidgets.clear(),this.refreshRequested=!1,this.setSnapshot(i,t),e.delayMs=1e3}catch(i){if(this.disposed)return;if(this.refreshRequested=!0,n!==this.client)continue;this.setLoadError(ue(i));for(let e of t)this.changedWidgets.add(e);if(i instanceof m&&i.gatewayCode===`UNAVAILABLE`&&!i.retryable){this.refreshRequested=this.stateGeneration!==r||this.userRefreshRequested;continue}if(!this.connected){if(this.userRefreshRequested)continue;return}let a=e.delayMs;e.delayMs=Math.min(a*2,3e4),await this.waitForRetry(a);continue}}}waitForRetry(e){return new Promise(t=>{let n,r=()=>{n&&(clearTimeout(n),n=void 0,this.wakeRetryDelay===r&&(this.wakeRetryDelay=void 0),t())};n=setTimeout(r,e),this.wakeRetryDelay=r})}async mutate(e,t,n){if(this.disposed)throw Error(`Session dashboard provider is no longer active`);let r=this.client,i=this.clientGeneration,a=++this.stateGeneration;try{let o=await r.request(e,t);!this.disposed&&r===this.client&&i===this.clientGeneration&&a===this.stateGeneration&&(this.stateGeneration+=1,this.setSnapshot(o,n?new Set([n]):new Set,!0))}catch(e){throw!this.disposed&&r===this.client&&i===this.clientGeneration&&a===this.stateGeneration&&this.requestRefresh(),e}}setSnapshot(e,t=new Set,n=!1){let r=Date.now(),i=new Map(this.snapshotSignal.value.widgets.map(e=>[e.name,e])),a=e.widgets.map(e=>{let a=i.get(e.name);if(n&&a&&!t.has(e.name)&&a.revision===e.revision&&a.instanceId===e.instanceId&&e.viewGeneration===void 0){let t=Pi(e,a);return ji(t,a,r),t}if(a&&!t.has(e.name)&&a.revision===e.revision&&a.instanceId===e.instanceId&&a.viewGeneration===e.viewGeneration&&!e.sandboxUrl&&a.frameUrl){let t={...e,frameUrl:a.frameUrl};return Ai(t,r),t}return Ai(e,r),e});this.appViews.prune(a),this.snapshotLoaded=!0,this.snapshotSignal.set({...e,widgets:a}),this.setLoadError(null)}setLoadError(e){this.loadErrorSignal.value!==e&&this.loadErrorSignal.set(e)}publishAppViewGeneration(){let e=this.snapshotSignal.value;e.widgets.some(e=>e.contentKind===`mcp-app`)&&this.snapshotSignal.set({...e,widgets:e.widgets.map(e=>e.contentKind===`mcp-app`?Object.assign({},e):e)})}}})))()}function Li(e){let t=e.tabs.toSorted((e,t)=>e.position-t.position).map((e,t)=>Object.assign({},e,{position:t})),n=new Map(t.map(e=>[e.tabId,e.position])),r=new Map,i=e.widgets.toSorted((e,t)=>(n.get(e.tabId)??2**53-1)-(n.get(t.tabId)??2**53-1)||e.position-t.position).map(e=>{let t=r.get(e.tabId)??0;return r.set(e.tabId,t+1),Object.assign({},e,{position:t})});return{...e,tabs:t,widgets:i}}function Ri(e,t){switch(t.kind){case`tab_create`:return e.tabs.some(e=>e.tabId===t.tabId)?e:{...e,tabs:[...e.tabs,{tabId:t.tabId,title:t.title,position:e.tabs.length,chatDock:t.chatDock??`right`}]};case`tab_update`:{let n=e.tabs.toSorted((e,t)=>e.position-t.position),r=n.findIndex(e=>e.tabId===t.tabId);if(r<0)return e;let[i]=n.splice(r,1),a={...i,...t.title===void 0?{}:{title:t.title},...t.chatDock===void 0?{}:{chatDock:t.chatDock}},o=Math.max(0,Math.min(t.position===void 0?r:Math.trunc(t.position),n.length));return n.splice(o,0,a),{...e,tabs:n.map((e,t)=>Object.assign({},e,{position:t}))}}case`tab_delete`:{let n=e.tabs.filter(e=>e.tabId!==t.tabId);if(n.length===0&&e.widgets.length>0)return e;let r=n[0]?.tabId;return{...e,tabs:n,widgets:e.widgets.map(e=>e.tabId===t.tabId&&r?{...e,tabId:r,position:2**53-1}:e)}}case`tabs_reorder`:{let n=new Set(t.tabIds);return t.tabIds.length!==e.tabs.length||n.size!==e.tabs.length||e.tabs.some(e=>!n.has(e.tabId))?e:{...e,tabs:t.tabIds.flatMap((t,n)=>{let r=e.tabs.find(e=>e.tabId===t);return r?[{...r,position:n}]:[]})}}case`widget_move`:{let n=e.widgets.find(e=>e.name===t.name),r=t.after?e.widgets.find(e=>e.name===t.after):void 0;if(!n||t.after&&(!r||r.name===n.name))return e;let i=t.tabId??n.tabId;if(t.position!==void 0&&t.after!==void 0||!e.tabs.some(e=>e.tabId===i)||r&&r.tabId!==i)return e;let a=e.widgets.filter(e=>e.name!==n.name),o=a.filter(e=>e.tabId===i).toSorted((e,t)=>e.position-t.position),s=r?o.findIndex(e=>e.name===r.name):-1,c=r?s+1:Math.max(0,Math.min(t.position??o.length,o.length));return o.splice(c,0,{...n,tabId:i}),{...e,widgets:e.tabs.flatMap(e=>(e.tabId===i?o:a.filter(t=>t.tabId===e.tabId).toSorted((e,t)=>e.position-t.position)).map((e,t)=>Object.assign({},e,{position:t})))}}case`widget_resize`:return{...e,widgets:e.widgets.map(e=>e.name===t.name?{...e,sizeW:Math.min(12,Math.max(1,Math.trunc(t.sizeW))),sizeH:Math.min(20,Math.max(1,Math.trunc(t.sizeH))),heightMode:t.heightMode??`fixed`}:e)};case`widget_remove`:return{...e,widgets:e.widgets.filter(e=>e.name!==t.name)}}return e}function zi(e){return{sessionKey:e,revision:1,tabs:[{tabId:`main`,title:k(`chat.board.mockOverview`),position:0,chatDock:`right`},{tabId:`research`,title:k(`chat.board.mockResearch`),position:1,chatDock:`bottom`}],widgets:[{name:`session-status`,tabId:`main`,title:k(`chat.board.mockSessionStatus`),contentKind:`html`,sizeW:4,sizeH:3,position:0,grantState:`granted`,revision:1},{name:`recent-findings`,tabId:`main`,title:k(`chat.board.mockRecentFindings`),contentKind:`mcp-app`,sizeW:8,sizeH:6,position:1,grantState:`pending`,revision:1},{name:`source-map`,tabId:`research`,title:k(`chat.board.mockSourceMap`),contentKind:`html`,sizeW:12,sizeH:8,position:0,grantState:`none`,revision:1}]}}function Bi(e){return e.tabs.length>0||e.widgets.length>0}function Vi(){let e=globalThis.location;return new URLSearchParams(e?.search??``).get(`mockBoard`)===`1`?e:null}function Hi(){return Vi()!==null}function Ui(e){return/^agent:[^:]+:[^:]+$/u.test(e)}function Wi(e){let t=g({},_(e.sessionKey),e.agentId);return JSON.stringify([e.agentId??t.agentId,t.sessionKey])}function Gi(e,t=!0){let n=Wi(e),r=_(e.sessionKey),i=Vi();if(i&&Ui(r)){i!==$i&&(Qi.clear(),$i=i);let e=Qi.get(n);return e||(e=new Yi(r),Qi.set(n,e)),e}let a=t?W.get(n)?.provider:void 0;if(a)return a;let o=Zi.get(n);return o||(o=new Ji(r),Zi.set(n,o)),o}function Ki(e,t,n=!0,r=!0,i=!1,a=!0,o=!0){let s=Wi(e),c=Gi(e);if(c instanceof Yi)return{provider:c,update:()=>void 0,release:()=>void 0};let l=W.get(s);if(l)l.provider.attachClient(t,n);else{let r={...e,sessionKey:_(e.sessionKey)};l={provider:new Fi(r,t,n),consumers:0},W.set(s,l)}let u=new Xi(l.provider,{canPinWidgets:r,canPinMcpApps:i,canMutate:a,canGrant:o});l.consumers+=1;let d=!1;return{provider:u,update:(e,t,n)=>{d||W.get(s)?.provider!==l.provider||(u.updateCapabilities(n),l.provider.attachClient(e,t))},release:()=>{if(d)return;d=!0,u.deactivate();let e=W.get(s);!e||e.provider!==l.provider||(--e.consumers,!(e.consumers>0)&&(W.delete(s),e.provider.dispose()))}}}function qi(e){return e instanceof Fi||e instanceof Xi?e.hasLoadedSnapshot:!0}var Ji,Yi,Xi,Zi,Qi,W,$i;function ea(){return(ea=e((()=>{A(),de(),Ii(),Ti(),Ji=class{constructor(e=``){this.sessionKey=e,this.appViewGeneration=0,this.canMutate=!1,this.canGrant=!1,this.canPinWidgets=!1,this.canPinMcpApps=!1,this.loadError$=new H(null),this.events=new wi,this.snapshot$=new H(Si(e))}async applyOps(e){}async grant(e,t){}async pinWidget(e){throw Error(`Session dashboard unavailable`)}async pinMcpApp(e){throw Error(`Session dashboard unavailable`)}widgetFrameUrl(e,t){return``}async refreshWidgetFrame(e){}async widgetAppView(e,t){return{status:`stale`,error:`Session dashboard unavailable`}}async refreshWidgetAppView(e,t){return{status:`stale`,error:`Session dashboard unavailable`}}},Yi=class{constructor(e){this.sessionKey=e,this.appViewGeneration=0,this.canMutate=!0,this.canGrant=!0,this.canPinWidgets=!0,this.canPinMcpApps=!0,this.loadError$=new H(null),this.eventStream=new wi,this.snapshotSignal=new H(zi(e)),this.snapshot$=this.snapshotSignal,this.events=this.eventStream}async applyOps(e){let t=this.snapshotSignal.value;for(let n of e)t=Li(Ri(t,n));this.snapshotSignal.set({...t,revision:t.revision+1})}async grant(e,t){let n=this.snapshotSignal.value,r=n.widgets.slice(),i=r.findIndex(t=>t.name===e),a=r[i];a&&(r[i]={...a,grantState:t}),this.snapshotSignal.set({...n,revision:n.revision+1,widgets:r})}async pinWidget(e){let t=e.name??Di(e.docId);this.pinMockBoardWidget(e,t,`html`)}async pinMcpApp(e){let t=e.name??Oi(e.viewId);this.pinMockBoardWidget(e,t,`mcp-app`)}pinMockBoardWidget(e,t,n){let r=this.snapshotSignal.value,i=Ci(e.title),a=e.tabId??r.tabs[0]?.tabId??`main`,o=r.tabs.length?r.tabs:[{tabId:`main`,title:k(`chat.board.defaultTab`),position:0,chatDock:`right`}],s=r.widgets.find(e=>e.name===t),c=r.widgets.filter(e=>e.name!==t);c.push({name:t,tabId:a,...i?{title:i}:{},contentKind:n,sizeW:s?.sizeW??6,sizeH:s?.sizeH??4,position:s?.position??c.filter(e=>e.tabId===a).length,grantState:`none`,revision:(s?.revision??0)+1,...n===`html`?{frameUrl:`about:blank#board-widget=${encodeURIComponent(t)}`}:{}}),this.snapshotSignal.set(Li({...r,revision:r.revision+1,tabs:o,widgets:c}))}widgetFrameUrl(e,t){return this.snapshotSignal.value.widgets.find(n=>n.name===e&&n.revision===t)?.frameUrl??`about:blank#board-widget=${encodeURIComponent(e)}&revision=${t}`}async refreshWidgetFrame(e){}async widgetAppView(e,t){return{status:`stale`,error:`MCP App mock view unavailable`}}async refreshWidgetAppView(e,t){return await this.widgetAppView(e,t)}emitCommand(e){this.eventStream.emit({sessionKey:this.sessionKey,command:e})}},Xi=class{constructor(e,t){this.transport=e,this.capabilities=t,this.active=!0,this.loadError$=e.loadError$,this.snapshot$=e.snapshot$,this.events=e.events}get sessionKey(){return this.transport.sessionKey}get appViewGeneration(){return this.transport.appViewGeneration}get canPinWidgets(){return this.active&&this.capabilities.canPinWidgets}get canPinMcpApps(){return this.active&&this.capabilities.canPinMcpApps}get canMutate(){return this.active&&this.capabilities.canMutate}get canGrant(){return this.active&&this.capabilities.canGrant}get hasLoadedSnapshot(){return this.transport.hasLoadedSnapshot}updateCapabilities(e){this.active&&(this.capabilities=e)}deactivate(){this.active=!1}async applyOps(e){if(!this.canMutate)throw Error(`Session dashboard mutation unavailable`);await this.transport.applyOps(e)}async grant(e,t){if(!this.canGrant)throw Error(`Session dashboard approval unavailable`);await this.transport.grant(e,t)}async pinWidget(e){if(!this.canMutate||!this.canPinWidgets)throw Error(`Session dashboard widget pinning unavailable`);await this.transport.pinWidget(e)}async pinMcpApp(e){if(!this.canMutate||!this.canPinMcpApps)throw Error(`Session dashboard MCP App pinning unavailable`);await this.transport.pinMcpApp(e)}widgetFrameUrl(e,t){return this.transport.widgetFrameUrl(e,t)}refreshWidgetFrame(e){return this.transport.refreshWidgetFrame(e)}widgetAppView(e,t){return this.transport.widgetAppView(e,t)}refreshWidgetAppView(e,t){return this.transport.refreshWidgetAppView(e,t)}},Zi=new Map,Qi=new Map,W=new Map,$i=null})))()}function ta(e){let t=new CustomEvent(fa,{detail:e,cancelable:!0});return window.dispatchEvent(t),t.defaultPrevented?`accepted`:t.rejection?`rejected`:`unhandled`}function G(e){return Math.min(1,Math.max(0,e))}function na(e){if(e.points.length===0)return null;let t=1,n=1,r=0,i=0;for(let a of e.points)t=Math.min(t,G(a.x)),n=Math.min(n,G(a.y)),r=Math.max(r,G(a.x)),i=Math.max(i,G(a.y));return{x:t,y:n,width:r-t,height:i-n}}function ra(e){return String(Math.round(G(e)*100))}function K(e,t){return a(e.replace(/\s+/g,` `).trim(),t)}function ia(e){let t=K(e,ma);try{let e=new URL(t);return!e.username&&!e.password?t:(e.username=``,e.password=``,a(e.href,ma))}catch{let e=t.replace(/^([a-z][a-z\d+.-]*:\/\/)[^/?#\s]*@/i,`$1`);return a(e,ma)}}function aa(e){try{let t=new URL(e).hostname;if(t)return K(t,ha)}catch{}return a(e,ha)}function oa(e,t=40){return e.replace(/[^\w-]/g,``).slice(0,t)}function sa(e){let t=e.classes.slice(0,3).map(e=>oa(e)).filter(e=>e.length>0).map(e=>`.${e}`).join(``),n=oa(e.tag)||`element`,r=oa(e.id),i=`${n}${r?`#${r}`:``}${t}`,a=K(e.name,pa);return`${i}${a?` "${a}"`:``}${e.role?` (role=${K(e.role,40)})`:``}`}function ca(e){let t=ia(e.url),n=K(e.title,pa),r=aa(t),i=e.strokes.flatMap(e=>na(e)??[]),o=e.element?{descriptor:sa(e.element),width:String(Math.round(e.element.rect.width)),height:String(Math.round(e.element.rect.height)),x:String(Math.round(e.element.rect.x)),y:String(Math.round(e.element.rect.y))}:null,s=[n?k(`browser.annotatePrompt.introTitled`,{url:t,title:n}):k(`browser.annotatePrompt.introUntitled`,{url:t})];return e.browserTab&&s.push(k(`browser.annotatePrompt.browserTarget`,{target:JSON.stringify(e.browserTab)})),i.slice(0,ga).forEach((e,t)=>{s.push(k(`browser.annotatePrompt.region`,{index:String(t+1),x:ra(e.x+e.width/2),y:ra(e.y+e.height/2),width:ra(e.width),height:ra(e.height)}))}),i.length>ga&&s.push(k(`browser.annotatePrompt.moreRegions`,{count:String(i.length-ga)})),o&&s.push(k(`browser.annotatePrompt.elementDetail`,{descriptor:o.descriptor,width:o.width,height:o.height,x:o.x,y:o.y})),s.push(k(`browser.annotatePrompt.outro`)),{modelContext:s.join(`
`),card:{title:n||a(r,pa),displayUrl:r,markedRegionCount:i.length,inspectedElement:o!==null}}}function la(e){return Math.max(4,Math.round(e*.005))}function ua(e,t){e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=_a,e.lineWidth=la(t.width);for(let n of t.strokes)if(n.points.length!==0){if(e.beginPath(),n.points.forEach((n,r)=>{let i=G(n.x)*t.width,a=G(n.y)*t.height;r===0?e.moveTo(i,a):e.lineTo(i,a)}),n.points.length===1){let r=n.points[0];r&&e.lineTo(G(r.x)*t.width+.1,G(r.y)*t.height)}e.stroke()}if(t.highlight){let{x:n,y:r,width:i,height:a}=t.highlight;e.strokeRect(G(n)*t.width,G(r)*t.height,Math.max(2,i*t.width),Math.max(2,a*t.height))}}function da(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);if(!n)throw Error(k(`browser.errors.canvasUnavailable`));return n.drawImage(e.image,0,0,e.width,e.height),ua(n,e),t.toDataURL(`image/png`)}var fa,pa,ma,ha,ga,_a;function va(){return(va=e((()=>{A(),fa=`openclaw:browser-annotation`,pa=80,ma=500,ha=160,ga=8,_a=`#e0442d`})))()}function ya(e){return T`<openclaw-panel-empty-state
    .heading=${e.heading}
    .description=${e.description}
  >
    ${e.icon}${e.action!=null&&e.action!==w?T`<span slot="action">${e.action}</span>`:w}
  </openclaw-panel-empty-state>`}var ba;function xa(){return(xa=e((()=>{C(),ge(),ee(),ba=class extends S{constructor(...e){super(...e),this.heading=``,this.description=``}render(){return T`<div class="empty-state" role="status">
      <div class="empty-state__icon" aria-hidden="true"><slot></slot></div>
      <strong class="empty-state__title">${this.heading}</strong>
      <p class="empty-state__description">${this.description}</p>
      <slot name="action"></slot>
    </div>`}static{this.styles=De`
    :host {
      display: flex;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      flex: 1 1 auto;
    }

    .empty-state {
      display: flex;
      box-sizing: border-box;
      width: 100%;
      min-height: 0;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
      color: var(--muted);
      text-align: center;
      transform: translateY(-10px);
    }

    .empty-state__icon {
      display: inline-flex;
      width: 32px;
      height: 32px;
      align-items: center;
      justify-content: center;
      margin-bottom: 18px;
      color: var(--muted);
    }

    ::slotted(svg) {
      width: 32px;
      height: 32px;
      stroke-width: 1.5px;
    }

    .empty-state__title {
      color: var(--text);
      font-size: calc(16px * var(--control-ui-text-scale, 1));
      font-weight: 500;
      line-height: 1.25;
    }

    .empty-state__description {
      max-width: 320px;
      margin: 8px 0 0;
      color: var(--muted);
      font-size: calc(13px * var(--control-ui-text-scale, 1));
      line-height: 1.45;
    }

    ::slotted([slot="action"]) {
      margin-top: 16px;
    }
  `}},d([E()],ba.prototype,`heading`,void 0),d([E()],ba.prototype,`description`,void 0),customElements.get(`openclaw-panel-empty-state`)||customElements.define(`openclaw-panel-empty-state`,ba)})))()}function Sa(e,t,n=!1,r=!1){return T`
    <openclaw-panel-loading-skeleton
      .variant=${e}
      ?compact=${n}
      ?overlay=${r}
      role="status"
      aria-busy="true"
      aria-label=${t}
    ></openclaw-panel-loading-skeleton>
  `}var q;function Ca(){return(Ca=e((()=>{C(),ge(),ee(),q=class extends S{constructor(...e){super(...e),this.variant=`files`,this.compact=!1,this.overlay=!1}static{this.styles=De`
    :host {
      display: block;
      box-sizing: border-box;
      width: 100%;
      min-height: 100%;
      padding: 14px;
      color: var(--muted);
    }

    :host([compact]) {
      min-height: 0;
      padding: 8px;
    }

    :host([overlay]) {
      position: absolute;
      inset: 0;
      z-index: 2;
      min-height: 0;
      background: color-mix(in srgb, var(--bg, #0e1015) 92%, transparent);
      pointer-events: none;
    }

    :host([compact]) .viewport,
    :host([compact]) .terminal,
    :host([compact]) .discussion-frame {
      min-height: 72px;
    }

    * {
      box-sizing: border-box;
    }

    /* Terminal/desktop/browser hosts use shadow roots, so base.css's .skeleton
       and global reduced-motion gate cannot reach here. Keep this primitive
       declaration-identical to base.css; the unit test guards against drift. */
    .skeleton {
      position: relative;
      overflow: hidden;
      background: var(--skeleton-base, var(--bg-muted));
      border-radius: var(--radius-md);
    }

    .skeleton::after {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent 25%,
        var(--skeleton-highlight, var(--bg-hover)) 50%,
        transparent 75%
      );
      content: "";
      transform: translateX(-100%);
      animation: shimmer var(--skeleton-duration, 1.5s) ease-in-out infinite;
      will-change: transform;
    }

    .line {
      height: 10px;
    }

    .short {
      width: 36%;
    }

    .medium {
      width: 62%;
    }

    .long {
      width: 88%;
    }

    .row,
    .toolbar,
    .bubble,
    .card,
    .summary {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .rows,
    .conversation,
    .code {
      display: grid;
      gap: 12px;
    }

    .toolbar {
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 14px;
    }

    .icon {
      width: 18px;
      height: 18px;
      flex: 0 0 auto;
      border-radius: 5px;
    }

    .copy {
      display: grid;
      flex: 1;
      gap: 6px;
    }

    .meta {
      height: 7px;
      width: 28%;
    }

    .viewport {
      min-height: 220px;
      border-radius: 8px;
    }

    .address {
      height: 28px;
      flex: 1;
      border-radius: 7px;
    }

    .button {
      width: 28px;
      height: 28px;
      flex: 0 0 auto;
    }

    .card {
      min-height: 58px;
      padding: 10px;
      border: 1px solid var(--border);
      border-radius: 8px;
    }

    .summary {
      margin-bottom: 16px;
    }

    .pill {
      width: 64px;
      height: 24px;
      border-radius: 999px;
    }

    .file-heading {
      height: 30px;
      margin-bottom: 14px;
    }

    .code .line {
      height: 9px;
      border-radius: 3px;
    }

    .terminal {
      display: grid;
      gap: 11px;
      padding: 12px;
      min-height: 220px;
      align-content: start;
      border-radius: 8px;
      background: color-mix(in srgb, var(--bg) 76%, transparent);
    }

    .bubble {
      width: 82%;
      min-height: 58px;
      padding: 12px;
      align-items: flex-start;
      border-radius: 12px;
      background: color-mix(in srgb, var(--bg-muted) 76%, transparent);
    }

    .bubble.user {
      width: 58%;
      margin-left: auto;
    }

    .discussion-frame {
      min-height: 280px;
      padding: 18px;
      border: 1px solid var(--border);
      border-radius: 8px;
    }

    @keyframes shimmer {
      from {
        transform: translateX(-100%);
      }
      to {
        transform: translateX(100%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .skeleton::after {
        animation-duration: 0.01ms;
        animation-iteration-count: 1;
      }
    }
  `}line(e=`long`){return T`<div class="skeleton line ${e}"></div>`}rows(e){return Array.from({length:e},(e,t)=>T`
        <div class="row">
          <div class="skeleton icon"></div>
          <div class="copy">
            ${this.line(t%2==0?`long`:`medium`)}
            <div class="skeleton meta"></div>
          </div>
        </div>
      `)}renderContent(){switch(this.variant){case`browser`:return T`
          <div class="toolbar">
            <div class="skeleton button"></div>
            <div class="skeleton button"></div>
            <div class="skeleton address"></div>
          </div>
          <div class="skeleton viewport"></div>
        `;case`chat`:return T`
          <div class="conversation">
            <div class="bubble"><div class="copy">${this.line()}${this.line(`medium`)}</div></div>
            <div class="bubble user"><div class="copy">${this.line(`medium`)}</div></div>
            <div class="bubble"><div class="copy">${this.line()}${this.line(`short`)}</div></div>
          </div>
        `;case`desktop`:return T`
          <div class="toolbar">${this.line(`medium`)}</div>
          <div class="rows">${this.rows(3).map(e=>T`<div class="card">${e}</div>`)}</div>
        `;case`discussion`:return T`
          <div class="discussion-frame">
            <div class="conversation">
              ${this.line(`medium`)} ${this.line()} ${this.line(`long`)} ${this.line(`short`)}
            </div>
          </div>
        `;case`review`:return T`
          <div class="summary">
            <div class="skeleton pill"></div>
            <div class="skeleton pill"></div>
          </div>
          <div class="skeleton file-heading"></div>
          <div class="code">
            ${this.line()} ${this.line(`long`)} ${this.line(`medium`)} ${this.line()}
            ${this.line(`short`)}
          </div>
        `;case`terminal`:return T`
          <div class="toolbar">
            <div class="skeleton pill"></div>
            <div class="skeleton pill"></div>
          </div>
          <div class="terminal">
            ${this.line(`medium`)} ${this.line()} ${this.line(`short`)} ${this.line(`long`)}
          </div>
        `;case`tasks`:return T`
          <div class="toolbar">${this.line(`short`)}</div>
          <div class="rows">${this.rows(4)}</div>
        `;default:return T`
          <div class="toolbar">
            <div class="skeleton address"></div>
            <div class="skeleton button"></div>
          </div>
          <div class="rows">${this.rows(5)}</div>
        `}}render(){return T`${this.renderContent()}`}},d([E({reflect:!0,attribute:`data-panel-skeleton`})],q.prototype,`variant`,void 0),d([E({type:Boolean,reflect:!0})],q.prototype,`compact`,void 0),d([E({type:Boolean,reflect:!0})],q.prototype,`overlay`,void 0),customElements.get(`openclaw-panel-loading-skeleton`)||customElements.define(`openclaw-panel-loading-skeleton`,q)})))()}function wa(e){if(e.signal?.aborted)return Promise.resolve(!1);let t=document.createElement(`div`);return document.body.append(t),new Promise(n=>{let r=!1,i=!1,a=i=>{r||(r=!0,e.signal?.removeEventListener(`abort`,o),we(w,t),t.remove(),n(i))},o=()=>a(!1);e.signal?.addEventListener(`abort`,o,{once:!0});let s=e.title??k(`common.confirm`);we(T`
        <openclaw-modal-dialog
          label=${s}
          description=${e.message}
          @modal-cancel=${()=>a(!1)}
        >
          <div class="exec-approval-card">
            <div class="exec-approval-header">
              <div>
                <div class="exec-approval-title">${s}</div>
                <div class="exec-approval-sub" style="white-space: pre-line">
                  ${e.message}
                </div>
              </div>
            </div>
            ${e.details?T`<div class="exec-approval-command mono">${e.details}</div>`:w}
            ${e.skipPreference?T`<label class="field checkbox exec-approval-skip">
                  <input
                    type="checkbox"
                    @change=${e=>{i=e.target.checked}}
                  />
                  <span>${k(`common.dontAskAgain`)}</span>
                </label>`:w}
            <div class="exec-approval-actions">
              <button
                type="button"
                class="btn ${e.danger?`danger`:`primary`}"
                @click=${()=>{i&&e.skipPreference?.remember(),a(!0)}}
              >
                ${e.confirmLabel??k(`common.confirm`)}
              </button>
              <button type="button" class="btn" autofocus @click=${()=>a(!1)}>
                ${e.cancelLabel??k(`common.cancel`)}
              </button>
            </div>
          </div>
        </openclaw-modal-dialog>
      `,t)})}function Ta(e){return e.skipPreference?.skipped?Promise.resolve(!0):Ea?Promise.resolve(!1):(Ea=!0,wa(e).finally(()=>{Ea=!1}))}var Ea;function Da(){return(Da=e((()=>{C(),A(),Fe(),Ea=!1})))()}var Oa,ka;function Aa(){return(Aa=e((()=>{Re(),Oa={sessionsView:{placementFactService:`Service`,placementFactProfile:`Profile`,placementFactMachine:`Machine`,placementFactState:`State`,placementFactDisk:`Disk`,placementDiskFree:`{free} free`,runsOnDevice:`Runs on device`,runsOnWorker:`Runs on worker`,stopWorker:`Stop worker…`,stopWorkerConfirm:`Stop the worker for "{session}"?`,stopWorkerConfirmAction:`Stop worker`,deviceOffline:`Device offline`,waitingForDevice:`Waiting for device to reconnect; retry after it returns.`,continueOnGatewayMenu:`Continue on Gateway…`,continueOnGatewayAction:`Continue on Gateway`,continueOnGatewayConfirm:`Continue "{session}" on the Gateway? Unsynced device files and in-flight work may be lost. OpenClaw will continue from the last Gateway-synced state and will not replay the interrupted turn.`,stopDeviceWorker:`Stop device worker…`,offlineDeviceStopUnavailable:`Reconnect the device to stop and sync its workspace, or Continue on Gateway.`,stopDeviceWorkerConfirm:`Stop the device worker for "{session}"?`,stopDeviceWorkerConfirmAction:`Stop device worker`,restartSession:`Restart session…`,restartingSession:`Restarting session…`,restartSessionTitle:`Restart session`,restartSessionDescription:`Choose where "{session}" should restart.`,restartSessionWarning:`A new worker starts from the last reconciled worktree. Changes that the previous worker did not upload may be lost.`,restartSessionAction:`Restart session`,stoppingSession:`Stopping session…`,finishingSessionMove:`Finishing session move…`,failedSessionTitle:`Runner failed`,failedSessionRestartPrompt:`Restart this session to continue.`,failedSessionStopPrompt:`Stop the failed worker before restarting this session.`,failedSessionUnavailable:`This session's runner failed and cannot accept messages.`}},ka=Object.assign(()=>{Object.assign(Le.sessionsView,Oa.sessionsView)},{catalog:Oa})})))()}var ja;function Ma(){return(Ma=e((()=>{C(),D(),ja=class{constructor(e,t){this.host=e,this.options=t,this.active=!1,this.errorText=null,this.restoreFocus=!1,this.onFullscreenChange=()=>this.handleFullscreenChange(),e.addController(this)}hostConnected(){document.addEventListener(`fullscreenchange`,this.onFullscreenChange)}hostDisconnected(){document.removeEventListener(`fullscreenchange`,this.onFullscreenChange),this.restoreFocus=!1,this.fullscreenElement()===this.options.section()&&document.exitFullscreen().catch(()=>{})}renderButton(){let e=this.supported(),t=this.active?this.options.exitLabel():e?this.options.enterLabel():this.options.unavailableLabel();return T`<openclaw-tooltip .content=${t}>
      <button
        class=${this.options.buttonClass}
        type="button"
        aria-label=${t}
        aria-pressed=${this.active?`true`:`false`}
        aria-disabled=${e?`false`:`true`}
        @click=${()=>void this.toggle()}
      >
        <span class=${this.options.iconClass} aria-hidden="true">
          ${this.active?O.minimize:O.maximize}
        </span>
      </button>
    </openclaw-tooltip>`}async exit(){if(this.active)try{await document.exitFullscreen()}catch(e){this.setError(this.options.errorMessage(e))}}fullscreenElement(){return(this.host.renderRoot instanceof ShadowRoot?this.host.renderRoot.fullscreenElement:null)??document.fullscreenElement}supported(){return document.fullscreenEnabled&&typeof Element.prototype.requestFullscreen==`function`}handleFullscreenChange(){let e=this.active;this.active=this.fullscreenElement()===this.options.section(),this.options.onChange(),this.host.requestUpdate(),e&&!this.active&&this.restoreFocus&&this.host.updateComplete.then(()=>{this.host.renderRoot.querySelector(this.options.buttonSelector)?.focus(),this.restoreFocus=!1})}async toggle(){if(this.setError(null),this.active){await this.exit();return}let e=this.options.section();if(!e||!this.supported()){this.setError(this.options.unavailableLabel());return}this.restoreFocus=!0;try{await e.requestFullscreen()}catch(e){this.restoreFocus=!1,this.setError(this.options.errorMessage(e))}}setError(e){this.errorText=e,e&&this.options.onError?.(e),this.host.requestUpdate()}}})))()}function Na(e,t){return e>t?k(`execApproval.expiresIn`,{time:oe(e,t,!0)}):k(`execApproval.expired`)}function J(e,t,n){return t?T`<div class="exec-approval-meta-row">
    <span>${e}</span><span>${n?.path?St(t):t}</span>
  </div>`:w}function Pa(e){let t=[...e.commandSpans??[]].filter(t=>Number.isSafeInteger(t.startIndex)&&Number.isSafeInteger(t.endIndex)&&t.startIndex>=0&&t.endIndex>t.startIndex&&t.endIndex<=e.command.length).toSorted((e,t)=>e.startIndex-t.startIndex||t.endIndex-e.endIndex),n=[],r=0;for(let e of t)e.startIndex>=r&&(n.push(e),r=e.endIndex);if(!n.length)return T`<div class="exec-approval-command mono">${e.command}</div>`;let i=[];r=0;for(let t of n)t.startIndex>r&&i.push(e.command.slice(r,t.startIndex)),i.push(T`<mark class="exec-approval-command-span"
        >${e.command.slice(t.startIndex,t.endIndex)}</mark
      >`),r=t.endIndex;return r<e.command.length&&i.push(e.command.slice(r)),T`<div class="exec-approval-command mono">${i}</div>`}function Fa(e){return T`<details class="exec-approval-details">
    <summary>${k(`execApproval.details`)}</summary>
    <div class="exec-approval-meta">${e}</div>
  </details>`}function Ia(e,t){return t?T`<span class="exec-approval-chip mono" data-approval-chip=${e}>${t}</span>`:w}function La(e){switch(e.kind){case`standing-grant`:return e.expiresInDays===void 0?k(`execApproval.scope.standingGrant`,{automation:e.automation}):k(`execApproval.scope.standingGrantDays`,{automation:e.automation,count:String(e.expiresInDays)});case`message-send`:return k(`execApproval.scope.messageSend`,{count:String(e.recipientCount),target:e.target});case`payment`:return k(`execApproval.scope.payment`,{amount:e.amount,currency:e.currency,target:e.target});case`external-post`:return k(`execApproval.scope.externalPost`,{target:e.target})}return e}function Ra(e,t){return T` ${Pa(e)}
    ${e.scope?T`<div class="exec-approval-scope">${La(e.scope)}</div>`:w}
    <div class="exec-approval-meta">
      ${J(k(`execApproval.labels.host`),e.host)}
      ${J(k(`execApproval.labels.cwd`),e.cwd,{path:!0})}
    </div>
    ${Fa(T`
      ${J(k(`execApproval.labels.resolved`),e.resolvedPath,{path:!0})}
      ${J(k(`execApproval.labels.security`),e.security)}
      ${J(k(`execApproval.labels.ask`),e.ask)}
      ${t===`modal`?J(k(`execApproval.labels.session`),e.sessionKey):w}
    `)}`}function za(e,t){return T` ${e.pluginDescription?T`<pre class="exec-approval-command mono">${e.pluginDescription}</pre>`:w}
  ${t===`modal`&&e.request.sessionKey?Fa(T`${J(k(`execApproval.labels.session`),e.request.sessionKey)}`):w}`}function Ba(e){let t=e.replace(/\s+/g,` `).trim();return t.length>64?`${a(t,61)}…`:t}function Va(e,t){return k(e===`allow-once`?`execApproval.allowOnce`:e===`allow-always`?t===`exec`?`execApproval.alwaysAllowHere`:`execApproval.alwaysAllow`:`execApproval.deny`)}function Ha(e){return e===`allow-once`?`btn primary`:e===`deny`?`btn danger`:`btn`}function Ua(e){return e===`allow-once`?`Ctrl/Cmd+Enter`:e===`allow-always`?`Ctrl/Cmd+Shift+Enter`:`Ctrl/Cmd+D`}function Wa(e){return e.request.allowedDecisions?.length?e.request.allowedDecisions:e.kind===`exec`&&e.request.ask===`always`?[`allow-once`,`deny`]:Ja}function Ga(e){return e.kind===`exec`?k(`execApproval.execApprovalNeeded`):e.pluginTitle??k(`execApproval.pluginApprovalNeeded`)}function Ka(e){let t=e.approval,n=Date.now(),r=t.expiresAtMs<=n,i=Ba(t.request.command),a=t.request.sessionKey?.trim(),o=e.sessionTitle??(a?v(a):Ga(t)),s=r||t.expiresAtMs-n<12e4,c=Na(t.expiresAtMs,n),l=k(`execApproval.reviewOnly`),u=!e.canGrant&&e.error===l;return T`<article
    class="sidebar-approval-row sidebar-issues-panel__details--warning"
    data-attention-kind="pendingApproval"
    data-approval-id=${t.id}
  >
    <span class="sidebar-issues-panel__icon sidebar-approval-row__icon" aria-hidden="true"
      >${O.shieldQuestion}</span
    >
    <div class="sidebar-approval-row__content">
      <div class="sidebar-approval-row__header" data-issue-row-focus tabindex="-1">
        <span class="sidebar-issues-panel__entity" title=${o}>${o}</span>
        <openclaw-approval-countdown
          class="sidebar-approval-row__timer ${s?`sidebar-approval-row__timer--urgent`:``}"
          role="timer"
          aria-label=${c}
          title=${c}
          .expiresAtMs=${t.expiresAtMs}
          .compact=${!0}
        ></openclaw-approval-countdown>
      </div>
      <div class="sidebar-approval-row__command mono" title=${t.request.command}>
        <span aria-hidden="true">$ </span>${i}
      </div>
      ${t.request.scope?T`<div class="exec-approval-scope">
            ${La(t.request.scope)}
          </div>`:w}
      <div
        class="sidebar-approval-row__actions"
        role="group"
        aria-label=${k(`approvalPage.actionsLabel`)}
      >
        ${Wa(t).map(n=>{let a=Va(n,t.kind);return T`<button
            type="button"
            class="btn btn--xs ${n===`deny`?`btn--ghost`:``} sidebar-approval-row__action sidebar-approval-row__action--${n}"
            aria-label=${k(`execApproval.decisionRequest`,{decision:a,command:i})}
            ?disabled=${e.busy||!e.canGrant||r}
            @click=${r=>e.onDecision(r,t.id,n)}
          >
            ${a}
          </button>`})}
        ${e.openSessionHref&&e.onOpenSession?T`<a
              class="sidebar-approval-row__open-session"
              href=${e.openSessionHref}
              aria-label=${k(`sessionsView.openSession`)}
              title=${k(`sessionsView.openSession`)}
              @click=${e.onOpenSession}
            >
              ${O.arrowUpRight}
            </a>`:w}
      </div>
      ${e.canGrant?w:T`<div class="sidebar-approval-row__message" role=${u?`alert`:`note`}>
            ${l}
          </div>`}
      ${e.error&&!u?T`<div
            class="sidebar-approval-row__message sidebar-approval-row__message--error"
            role="alert"
          >
            ${e.error}
          </div>`:w}
    </div>
  </article>`}function qa(e){let t=e.approval,n=Wa(t),r=k(`execApproval.reviewOnly`),i=!e.canGrant&&e.error===r,a=t.pluginSeverity?.trim().toLowerCase(),o=t.kind===`exec`||a===`warning`||a===`warn`?`warning`:a===`danger`||a===`critical`||a===`error`?`danger`:`info`,s=t.kind===`plugin`?t.pluginId?.trim():null,c=e.variant===`modal`?t.request.agentId?.trim():null;return T` <div
    class="exec-approval-card exec-approval-card--${e.variant} exec-approval-card--severity-${o}"
    data-approval-id=${t.id}
  >
    <div class="exec-approval-header">
      <div>
        <div class="exec-approval-title">${Ga(t)}</div>
        ${s||c?T`<div class="exec-approval-chips">
              ${Ia(`plugin`,s)} ${Ia(`agent`,c)}
            </div>`:w}
        <openclaw-approval-countdown
          class="exec-approval-sub exec-approval-countdown"
          role="timer"
          .expiresAtMs=${t.expiresAtMs}
        ></openclaw-approval-countdown>
      </div>
      ${(e.queueCount??0)>1?T`<div class="exec-approval-queue">
            ${k(`execApproval.pending`,{count:String(e.queueCount)})}
          </div>`:w}
    </div>
    ${e.variant===`inline`&&t.sourceSessionKey?T`<div class="exec-approval-warning" role="note">
          ${k(`execApproval.requestedBySession`,{session:v(t.sourceSessionKey,e.sourceSession)})}
        </div>`:w}
    ${t.kind===`exec`?Ra(t.request,e.variant):za(t,e.variant)}
    ${t.kind===`exec`&&!n.includes(`allow-always`)?T`<div class="exec-approval-warning">${k(`execApproval.allowAlwaysUnavailable`)}</div>`:w}
    ${e.canGrant?w:T`<div
          class=${i?`exec-approval-error`:`exec-approval-warning`}
          role=${i?`alert`:`note`}
        >
          ${r}
        </div>`}
    ${e.error&&!i?T`<div class="exec-approval-error" role="alert">${e.error}</div>`:w}
    <div class="exec-approval-actions">
      ${n.map(n=>{let r=Va(n,e.approval.kind);return T`<button
          class=${Ha(n)}
          type="button"
          aria-label=${r}
          ?disabled=${e.busy||!e.canGrant}
          title=${e.variant===`modal`&&e.canGrant?`${r} (${Ua(n)})`:r}
          @click=${()=>e.onDecision(t.id,n)}
        >
          <span>${r}</span>
        </button>`})}
    </div>
  </div>`}var Ja,Ya;function Xa(){return(Xa=e((()=>{C(),ge(),A(),fe(),me(),ee(),Kt(),D(),Ja=[`allow-once`,`allow-always`,`deny`],Ya=class extends ie{constructor(...e){super(...e),this.expiresAtMs=0,this.compact=!1,this.polling=new Yt(this,1e3,()=>{this.requestUpdate(),this.compact||this.closest(`openclaw-modal-dialog`)?.setAttribute(`description`,Na(this.expiresAtMs,Date.now()))},!1)}connectedCallback(){super.connectedCallback(),this.polling.start()}render(){let e=Date.now();return T`${this.compact?oe(this.expiresAtMs,e,!0):Na(this.expiresAtMs,e)}`}},d([E({type:Number})],Ya.prototype,`expiresAtMs`,void 0),d([E({type:Boolean})],Ya.prototype,`compact`,void 0),customElements.get(`openclaw-approval-countdown`)||customElements.define(`openclaw-approval-countdown`,Ya)})))()}function Za(e){return typeof e==`string`?Be(e):void 0}function Qa(e,t={}){let r=n(e),i=n(r?.messages),a=n(i?.queue),o=Za(n(a?.byChannel)?.webchat)??Za(a?.mode),s=Za(t.effectiveMode),c=Za(t.sessionMode);if(c)return c;if(t.configNeedsApply)return s;if(!(t.sessionMetadataLoaded===!1&&!s)&&!(!r&&!s))return o??s??`steer`}function $a(e,t){return Me(e)??t}function eo(){return(eo=e((()=>{ze(),Et(),ke()})))()}function to(e){let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`);return t.at(-1)===``&&t.pop(),t}function no(e,t){for(let n of e)if((n.kind===`add`||n.kind===`ctx`)&&n.lineNo!==void 0&&t[n.lineNo-1]!==n.text)return!1;return!0}function ro(e,t,n){return Array.from({length:n},(n,r)=>({kind:`ctx`,lineNo:t+r,text:e[t+r-1]}))}function io(e,t,n,r,i){let a=e.findIndex(e=>e.kind===`skip`&&e.gap===t),o=t.newStart+t.count-1;if(a<0||t.newStart<1||t.count<1||o>n.length||!no(e,n))return null;let s=r===`all`||t.count<=oo?t.count:Math.min(ao,t.count),c=t.count-s,l=ro(n,r===`up`?t.newStart+c:t.newStart,s),u=[];return r===`up`&&c>0&&u.push({kind:`skip`,text:i(c),gap:{...t,count:c}}),u.push(...l),r!==`up`&&c>0&&u.push({kind:`skip`,text:i(c),gap:{oldStart:t.oldStart+s,newStart:t.newStart+s,count:c}}),[...e.slice(0,a),...u,...e.slice(a+1)]}var ao,oo;function so(){return(so=e((()=>{ao=20,oo=25})))()}function co(e,t,n=lo){let r=[],i=!1,a=!1,o=0,s=0,c,l,u=e.replace(/\r\n/g,`
`).split(`
`);u.at(-1)===``&&u.pop();for(let e of u){let u=/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(e);if(u){let e=Number.parseInt(u[1]??``,10),n=Number.parseInt(u[2]??``,10),i=c===void 0?e-1:e-c;i>0&&r.push({kind:`skip`,text:t(i),gap:{oldStart:c??e-i,newStart:l??n-i,count:i}}),o=e,s=n,a=!0;continue}if(!(!a||e.startsWith(`\\`))){if(r.length>=n){i=!0;break}e.startsWith(`+`)?(r.push({kind:`add`,lineNo:s,text:e.slice(1)}),s+=1):e.startsWith(`-`)?(r.push({kind:`del`,lineNo:o,text:e.slice(1)}),o+=1):(r.push({kind:`ctx`,lineNo:s,text:e.slice(1)}),o+=1,s+=1),c=o,l=s}}return{lines:r,truncated:i}}var lo;function uo(){return(uo=e((()=>{lo=600})))()}function fo(e){let t=[];for(let n=0;n<e.length;){let r=e[n];if(!r)break;if(r.kind!==`add`&&r.kind!==`del`){t.push({kind:`span`,line:r}),n+=1;continue}let i=[],a=[];for(;n<e.length;){let t=e[n];if(t?.kind===`del`)i.push(t);else if(t?.kind===`add`)a.push(t);else break;n+=1}let o=Math.max(i.length,a.length);for(let e=0;e<o;e+=1)t.push({kind:`pair`,...i[e]?{left:i[e]}:{},...a[e]?{right:a[e]}:{}})}return t}function po(){return(po=e((()=>{})))()}function mo(e){let t=ae();if(!t)throw Error(`Browser storage is unavailable`);let n=Ye(t,lt(e.settings?.gatewayUrl));return{entries:Object.entries(n.recovery).filter(([,t])=>(t.session.queue??[]).every(t=>ct(e,t))).map(([e,t])=>Object.assign({},t,{id:e})),blocked:n.recoveryBlocked===!0}}function ho(e,t){let n=ae();if(!n||!b(e)||e.selectedChatSessionIncognito||e.connected&&e.client&&!e.client.recoveryScopeReady)return null;let r=lt(e.settings?.gatewayUrl),i=Ye(n,r);qe(i,e);let a=_t(g(e,t.sessionKey,t.agentId)),o=i.sessions[a]??null;return{scope:t,gatewayOwner:r.gatewayOwner,recoveryScope:vt(e),session:JSON.stringify(o),revision:mt(n,r.key,a,o?.draftRevision).latestAttempt}}function go(e,t,n,r=0){let i=ae();if(!i)return`storage-failed`;try{let a=ho(e,n.scope);if(!a||JSON.stringify(a)!==JSON.stringify(n))return`conflict`;let o=lt(e.settings?.gatewayUrl),s=Ye(i,o),{id:c,...l}=t;if(JSON.stringify(s.recovery[c])!==JSON.stringify(l)||!(t.session.queue??[]).every(t=>ct(e,t)))return`conflict`;let u=g(e,n.scope.sessionKey,n.scope.agentId);if(_t(u)!==_t(n.scope))return`conflict`;let d=_t(u),f=s.sessions[d];if(f?.draft||f?.goalMode||f?.queue?.length)return`conflict`;let p=t.session;s.sessions[d]={...p,awaitingDefaults:void 0,draftRevision:ot(Math.max(r,n.revision,p.draftRevision??0)),queue:p.queue?.map(e=>Object.assign({},e,u,{sendState:(e.sendAttempts??0)>0||e.sendState===`unconfirmed`?`unconfirmed`:`failed`,sendError:e.sendError??`Recovered message. Review this destination and retry only if it did not arrive.`}))},delete s.recovery[c],ht(i,o,s);let m=Ye(i,o);return m.recovery[c]||JSON.stringify(m.sessions[d])!==JSON.stringify(bt(s.sessions[d]))?`storage-failed`:(et(),`restored`)}catch{return`storage-failed`}}function _o(){return(_o=e((()=>{de(),ft(),it(),dt(),tt()})))()}function vo(e,t={}){let n=t.wide?`settings-page settings-page--wide`:`settings-page`;return T`<div class=${n}>${e}</div>`}function yo(e,t){return T`<a href=${e} target=${xt} rel=${Je()}
    >${t}</a
  >`}function bo(e){let t=e.icon===`info`?O.info:O.circleQuestionMark;return T`
    <openclaw-tooltip .content=${e.tooltip}>
      <button
        id=${e.id}
        type="button"
        class="settings-section__help-button"
        aria-label=${e.label}
        aria-controls=${e.popoverId}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">${t}</span>
      </button>
    </openclaw-tooltip>
  `}function xo(e){return T`<a
    class="learn-more-link"
    href=${e}
    target=${xt}
    rel=${Je()}
    >${k(`common.learnMore`)}</a
  >`}function So(e){return T`
    <section class="content-header content-header--settings">
      <div>
        <div class="page-title">${e.title}</div>
        ${e.subtitle?T`<div class="page-subtitle">${e.subtitle}</div>`:w}
      </div>
      ${e.actions&&e.actions!==w?T`<div class="page-header-actions">${e.actions}</div>`:w}
    </section>
  `}function Co(e,t){let n=e.description?T`<p class="settings-section__desc">${e.description}</p>`:w,r=e.title||e.description?T`
          <div class="settings-section__copy">
            ${e.title?T`
                  <h2 class="settings-section__heading">
                    ${e.title}${e.count===void 0?w:T` <span class="settings-count">${e.count}</span>`}
                  </h2>
                `:w}
            ${n}
          </div>
        `:w,i=r||e.actions?T`
          <div class="settings-section__header">
            ${r}
            ${e.actions?T`<div class="settings-section__actions">${e.actions}</div>`:w}
          </div>
        `:w,a=e.danger?`settings-group settings-group--danger`:`settings-group`;return T`
    <section class="settings-section">
      ${i}
      <div class=${a}>${t}</div>
    </section>
  `}function wo(e,t={}){let n=t.danger?`settings-group settings-group--danger`:`settings-group`;return T`<div class=${n}>${e}</div>`}function To(e){let t=e.stacked?`settings-row settings-row--stacked`:e.stackedOnNarrow?`settings-row settings-row--stacked-on-narrow`:`settings-row`;return T`
    <div class=${t}>
      <div class="settings-row__text">
        <span class="settings-row__title">${e.title}</span>
        ${e.description?T`<span class="settings-row__desc">${e.description}</span>`:w}
      </div>
      ${e.control!==void 0&&e.control!==w?T`<div class="settings-row__control">${e.control}</div>`:w}
    </div>
  `}function Eo(e){return T`
    <button type="button" class="settings-row settings-row--nav" @click=${e.onClick}>
      <div class="settings-row__text">
        <span class="settings-row__title">${e.title}</span>
        ${e.description?T`<span class="settings-row__desc">${e.description}</span>`:w}
      </div>
      <div class="settings-row__control">
        ${e.control??w}
        <span class="settings-row__chevron">${O.chevronRight}</span>
      </div>
    </button>
  `}function Do(e){return T`
    <wa-switch
      class="settings-toggle"
      size="s"
      .checked=${Ee(e.checked)}
      ?disabled=${e.disabled??!1}
      @change=${t=>{let n=t.currentTarget;e.onChange(n.checked)===!1&&(n.checked=e.checked)}}
    >
      <span class="settings-control__sr-label">${e.ariaLabel}</span>
    </wa-switch>
  `}function Oo(e){let t=t=>{if(!t.composedPath().some(e=>e instanceof HTMLInputElement)||t instanceof KeyboardEvent&&t.key!==`ArrowLeft`&&t.key!==`ArrowRight`)return;let n=t.currentTarget.checked;n!==e.checked&&e.onAct?.(n)};return T`
    <div
      class="settings-row settings-row--toggle"
      @click=${t=>{let n=t.target;if(e.disabled||n instanceof Element&&n.closest(`wa-switch`)!==null)return;let r=!e.checked;e.onAct?.(r),e.onChange(r)}}
    >
      <div class="settings-row__text">
        <span class="settings-row__title">${e.title}</span>
        ${e.description?T`<span class="settings-row__desc">${e.description}</span>`:w}
      </div>
      <div class="settings-row__control">
        <wa-switch
          class="settings-toggle"
          size="s"
          .checked=${Ee(e.checked)}
          ?disabled=${e.disabled??!1}
          @click=${t}
          @keydown=${t}
          @change=${t=>{let n=t.currentTarget;e.onChange(n.checked)===!1&&(n.checked=e.checked)}}
        >
          <span class="settings-control__sr-label">${e.ariaLabel??e.title}</span>
        </wa-switch>
      </div>
    </div>
  `}function ko(e,t){return T`${k(t?`configForm.defaultValue`:`configForm.usingDefault`,{value:e})}`}function Ao(e){return T`
    <wa-radio-group
      class="settings-segmented ${e.className??``}"
      size="s"
      orientation="horizontal"
      .value=${Ee(e.value)}
      ?disabled=${e.disabled??!1}
      @change=${t=>{let n=t.currentTarget.value;if(n!==void 0){let r=t.currentTarget,i=[...r.querySelectorAll(`wa-radio`)].find(e=>e.getAttribute(`value`)===n);e.onChange(n,i??r)}}}
    >
      ${e.ariaLabel?T`<span slot="label" class="settings-control__sr-label">${e.ariaLabel}</span>`:w}
      ${e.options.map(t=>T`
          <wa-radio
            class="settings-segmented__btn ${t.value===e.value?`settings-segmented__btn--active`:``}"
            appearance="button"
            value=${t.value}
            .checked=${Ee(t.value===e.value)}
            title=${t.title??w}
            data-test-id=${t.testId??w}
            @click=${n=>{t.value===e.value&&n.currentTarget instanceof HTMLElement&&e.onReselect?.(t.value,n.currentTarget)}}
          >
            ${t.label}
          </wa-radio>
        `)}
    </wa-radio-group>
  `}function jo(e){let t=e.kind===`muted`?``:` settings-status--${e.kind}`;return T`
    <span class="settings-status${t}">
      ${e.dot===!1?w:T`<span class="settings-status__dot"></span>`}
      ${e.label}
    </span>
  `}function Mo(e,t={}){let n=t.mono?`settings-row__value settings-row__value--mono`:`settings-row__value`;return T`<span class=${n}>${e}</span>`}function No(e){return T`<div class="settings-empty">${e}</div>`}function Po(e={}){let t=Math.max(1,e.rows??3);return T`
    <div
      class="settings-loading-skeleton"
      role="status"
      aria-busy="true"
      aria-label=${e.label??k(`common.loading`)}
    >
      <div class="settings-loading-skeleton__rows" aria-hidden="true">
        ${Array.from({length:t},(e,t)=>T`
            <div class="settings-row settings-loading-skeleton__row">
              <div class="settings-row__text">
                <span class="skeleton settings-loading-skeleton__title"></span>
                <span class="skeleton settings-loading-skeleton__description"></span>
              </div>
              <div class="settings-row__control">
                <span
                  class="skeleton settings-loading-skeleton__control ${t%2==0?`settings-loading-skeleton__control--wide`:``}"
                ></span>
              </div>
            </div>
          `)}
      </div>
    </div>
  `}function Fo(e){return T`
    <span class="settings-secret">
      <input
        class="settings-input"
        type=${e.visible?`text`:`password`}
        aria-label=${e.ariaLabel}
        autocomplete="off"
        spellcheck="false"
        .value=${e.value}
        placeholder=${e.placeholder??``}
        ?disabled=${e.disabled??!1}
        @input=${t=>e.onInput(t.target.value)}
      />
      <openclaw-tooltip .content=${e.visible?e.hideLabel:e.showLabel}>
        <button
          type="button"
          class="settings-secret__toggle"
          aria-label=${e.toggleLabel}
          aria-pressed=${e.visible}
          ?disabled=${e.disabled??!1}
          @click=${e.onToggle}
        >
          ${e.visible?O.eye:O.eyeOff}
        </button>
      </openclaw-tooltip>
    </span>
  `}function Io(){return(Io=e((()=>{Ct(),Tt(),Ue(),C(),be(),A(),Qe(),D(),Ie()})))()}function Lo(e){let t=JSON.parse(e),n=Object.create(null);if(t.avatars&&typeof t.avatars==`object`&&!Array.isArray(t.avatars))for(let[e,r]of Object.entries(t.avatars)){let t=h(e),i=h(r);t&&i&&(n[t]=i)}let r=h(t.avatar),i=h(t.agentId);return r&&i&&!Object.hasOwn(n,i)&&(n[i]=r),{avatars:n,legacyAvatar:i?null:r??null}}function Ro(e,t){if(Object.keys(t).length===0){e?.removeItem(Ho);return}e?.setItem(Ho,JSON.stringify({avatars:t}))}function zo(e){let t=h(e?.agentId);if(!t)return{avatar:null};let n=se();try{let e=n?.getItem(Ho);if(!e)return{avatar:null};let{avatars:r,legacyAvatar:i}=Lo(e);return!Object.hasOwn(r,t)&&i&&(r[t]=i,Ro(n,r)),{avatar:Object.hasOwn(r,t)?r[t]??null:null,agentId:t}}catch{return{avatar:null}}}function Bo(e){e&&Wo.delete(e)}function Vo(e,t){let n=Wo.get(e);n||(n=new Map,Wo.set(e,n));let r=t.trim(),i=n.get(r);if(i?.kind===`result`&&Date.now()-i.cachedAt<Uo)return Promise.resolve(i.result);if(i?.kind===`result`&&n.delete(r),i?.kind===`pending`)return i.pending;let a=e.request(`agent.identity.get`,{agentId:r}).then(e=>{if(!e)return null;let t=ne(e),n=zo({agentId:t.agentId}).avatar;return n?{...t,avatar:n,avatarSource:n,avatarStatus:`data`,avatarReason:null}:t}).then(e=>{let t=n.get(r);return t?.kind===`pending`&&t.pending===a&&n.set(r,{kind:`result`,result:e,cachedAt:Date.now()}),e},e=>{let t=n.get(r);throw t?.kind===`pending`&&t.pending===a&&n.delete(r),e});return n.set(r,{kind:`pending`,pending:a}),a}var Ho,Uo,Wo;function Go(){return(Go=e((()=>{ce(),Ho=`openclaw.control.assistant.v1`,Uo=6e4,Wo=new WeakMap})))()}function Ko(e){return k(os[e])}function qo(e){switch(e.runtime){case`subagent`:return k(`tasksPage.runtime.subagent`);case`cron`:return k(`tasksPage.runtime.cron`);case`acp`:return k(`tasksPage.runtime.acp`);case`cli`:return k(`tasksPage.runtime.cli`);default:return k(`tasksPage.runtime.unknown`)}}function Jo(e){return e.title??e.kind??(e.runtime?qo(e):k(`tasksPage.untitled`))}function Yo(e){return e.status===`queued`||e.status===`running`?e.progressSummary??null:e.status===`failed`||e.status===`timed_out`?e.error??e.terminalSummary??e.progressSummary??null:e.terminalSummary??e.error??e.progressSummary??null}function Xo(e){return e.status===`queued`||e.status===`running`}function Y(e){if(typeof e==`number`)return e;if(typeof e==`string`){let t=Date.parse(e);return Number.isFinite(t)?t:0}return 0}function X(e,t,n){let r=n.prompt??t.prompt;return r&&e.prompt!==r?{...e,prompt:r}:e}function Zo(e,t,n=`detail`){if(!t)return e;let r=Y(e.updatedAt??e.endedAt??e.createdAt),i=Y(t.updatedAt??t.endedAt??t.createdAt);if(i>r)return X(t,e,t);if(i<r)return e;let a=Xo(e);if(a!==Xo(t))return X(a?t:e,e,t);if(!a)return n===`event`?X(t,e,t):e;if(e.status===`running`&&t.status===`queued`)return X(e,e,t);if(e.status===`queued`&&t.status===`running`)return X(t,e,t);let o=e.toolUseCount??0,s=t.toolUseCount??0;return X(o>s?e:s>o||n!==`detail`?t:e,e,t)}function Z(e){return e.toSorted((e,t)=>{let n=Y(t.updatedAt)-Y(e.updatedAt);return n===0?e.id<t.id?-1:+(e.id>t.id):n})}function Qo(e){let t=Z(e);return{active:t.filter(e=>e.status===`queued`||e.status===`running`),recent:t.filter(e=>e.status!==`queued`&&e.status!==`running`).slice(0,50)}}function $o(e){return j(Wt,e)?{tasks:Z(e.tasks.map(M).filter(e=>e!==null)),...e.nextCursor===void 0?{}:{nextCursor:e.nextCursor}}:null}function es(e){return j(Ht,e)?M(e.task):null}function ts(...e){let t=new Map;for(let n of e)for(let e of n){let n=t.get(e.id);t.set(e.id,n?Zo(n,e,`snapshot`):e)}return Z([...t.values()])}function ns(e){if(!j(kt,e))return null;let t=h(e.reason),n=M(e.task);return{found:e.found,cancelled:e.cancelled,...t?{reason:t}:{},...n?{task:n}:{}}}function rs(e){return j(jt,e)?{results:e.results.map(e=>{let t=M(e.task),{task:n,...r}=e;return{...r,...t?{task:t}:{}}})}:null}function is(e){if(!c(e))return null;if(e.action===`restored`)return{action:`restored`};if(e.action===`deleted`){let t=h(e.taskId);return t?{action:`deleted`,taskId:t}:null}if(e.action===`upserted`){let t=M(e.task);return t?{action:`upserted`,task:t}:null}return null}function as(e,t){let n=is(t);if(!n||n.action===`restored`)return{tasks:[...e],refetch:!0};if(n.action===`deleted`)return{tasks:Z(e.filter(e=>e.id!==n.taskId)),refetch:!1};let r=e.find(e=>e.id===n.task.id);return{tasks:Z([r?Zo(r,n.task,`event`):n.task,...e.filter(e=>e.id!==n.task.id)]),refetch:!1}}var os;function ss(){return(ss=e((()=>{He(),Ut(),A(),Zt(),os={queued:`tasksPage.status.queued`,running:`tasksPage.status.running`,completed:`tasksPage.status.completed`,failed:`tasksPage.status.failed`,cancelled:`tasksPage.status.cancelled`,timed_out:`tasksPage.status.timedOut`}})))()}function cs(e){let t=e.replace(/\s+/g,` `).trim();return a(t,ds)}function ls(e){let t=cs(e);return t?`Regarding "${t}": `:null}function us(e){return e.trim().replace(/^\/(?:btw|side)(?::\s*|\s+|$)/i,``).trim()}var ds;function fs(){return(fs=e((()=>{ds=300})))()}function ps(e,t,n){return t===`worktree`?{taskId:e}:{taskId:e,mode:t,...n?{cloudProfileId:n}:{}}}function ms(){return(ms=e((()=>{})))()}function hs(e){return!c(e)||typeof e.step!=`string`||e.status!==`pending`&&e.status!==`in_progress`&&e.status!==`completed`?null:{status:e.status,step:e.step}}function gs(e,t){if(!c(e))throw Error(`Progress card response was invalid`);let n=e.card;if(n===null)return null;if(!c(n))throw Error(`Progress card response was invalid`);let r=n.markdown,i=n.revision,a=s(n.updatedAt),o=n.steps;if(n.sessionKey!==t||r!==void 0&&typeof r!=`string`||o!==void 0&&!Array.isArray(o)||typeof i!=`number`||!Number.isInteger(i)||i<1||a===void 0||!Number.isInteger(a))throw Error(`Progress card response did not match the requested session`);let l=Array.isArray(o)?o.map(hs):void 0;if(l?.some(e=>e===null))throw Error(`Progress card response contained invalid steps`);let u=l?.filter(e=>e!==null);if(r===void 0&&(!u||u.length===0))throw Error(`Progress card response contained no content`);return{sessionKey:t,revision:i,updatedAt:a,...r===void 0?{}:{markdown:r},...u&&u.length>0?{steps:u}:{}}}function _s(e){let t=new Map,n=new Map,r=new Map,i=new Map,a=new Map,o=new Set,s=e.snapshot.client,l=!1,u=null,d=null,f=()=>{for(let e of o)e()},p=()=>new Set(Array.from(t.values()).flatMap(e=>Array.from(e))),m=(e,t)=>{for(n.delete(e),n.set(e,t);n.size>Ss;){let e=p(),t=[...n.keys()].find(t=>!e.has(t));if(t===void 0)break;n.delete(t)}},h=()=>e.snapshot.phase===`connected`&&e.snapshot.client!==null&&Ge(e.snapshot,ys)===!0,g=async t=>{let o=t.trim();if(!o||!h())return null;let s=n.get(o);if(s)return m(o,s),s.card;let l=i.get(o);if(l)return l;let u=e.snapshot.client;if(!u)return null;r.delete(o)&&f();let d=a.get(o)??0,p=u,g=u.request(ys,{sessionKey:o}).then(t=>{let n=gs(t,o);return(a.get(o)??0)!==d||e.snapshot.client!==p?null:(m(o,{card:n,revision:n?.revision??null}),f(),n)}).catch(t=>{if((a.get(o)??0)===d&&e.snapshot.client===p){let e=t instanceof Ne&&c(t.details)&&t.details.code===`SESSION_PARTICIPATION_REQUIRED`;r.set(o,e?`access-denied`:`unavailable`),f()}throw t}).finally(()=>{i.get(o)===g&&i.delete(o)});return i.set(o,g),g},_=()=>{for(let e of p())g(e).catch(()=>void 0)},v=e=>{let t=e.client!==s,o=h(),c=o&&!l;if(l=o,!(!t&&!c)){if(t){s=e.client;for(let e of i.keys())a.set(e,(a.get(e)??0)+1);n.clear(),r.clear(),i.clear(),f()}_()}},y=e=>{if(e.event!==xs||!c(e.payload))return;let t=e.payload.sessionKey,o=e.payload.revision;if(!(typeof t!=`string`||o!==null&&(typeof o!=`number`||!Number.isInteger(o)))&&n.get(t)?.revision!==o){if(o===null){a.set(t,(a.get(t)??0)+1),r.delete(t),m(t,{card:null,revision:null}),f();return}if(a.set(t,(a.get(t)??0)+1),n.delete(t),r.delete(t),p().has(t)){let e=i.get(t);e?e.finally(()=>void g(t).catch(()=>void 0)).catch(()=>void 0):g(t).catch(()=>void 0)}}},b=()=>{u||d||(l=h(),u=e.subscribe(v),d=e.subscribeEvents(y))},x=()=>{t.size>0||o.size>0||(u?.(),d?.(),u=null,d=null,i.clear())},S=(e,n)=>{let r=new Set(n.map(e=>e.trim()).filter(Boolean));if(r.size===0){t.delete(e),x();return}t.set(e,r),b();for(let e of r)g(e).catch(()=>void 0)};return{watch:S,unwatch:e=>S(e,[]),load:g,dismiss:async t=>{let r=e.snapshot.client;if(!r)return!1;let i=gs(await r.request(bs,{sessionKey:t.sessionKey,expectedRevision:t.revision}),t.sessionKey),a=i===null;return a&&n.get(t.sessionKey)?.revision===t.revision?(m(t.sessionKey,{card:null,revision:null}),f()):i&&(m(t.sessionKey,{card:i,revision:i.revision}),f()),a},get:e=>n.get(e)?.card,getError:e=>r.get(e),subscribe:e=>(o.add(e),b(),()=>{o.delete(e),x()})}}function vs(e){let t=Cs.get(e);if(t)return t;let n=_s(e);return Cs.set(e,n),n}var ys,bs,xs,Ss,Cs;function ws(){return(ws=e((()=>{u(),Pe(),Ke(),ys=`progressCard.get`,bs=`progressCard.put`,xs=`progressCard.changed`,Ss=100,Cs=new WeakMap})))()}var Ts;function Es(){return(Es=e((()=>{ws(),Ts=class{constructor(e,t){this.host=e,this.options=t,this.store=null,this.stopUpdates=null,this.sessionKey=``,this.dismiss=e=>this.store?.dismiss(e)??Promise.resolve(!1),e.addController(this)}get card(){return this.store?.get(this.sessionKey)??null}hostUpdate(){this.synchronize()}hostDisconnected(){this.release()}synchronize(){let e=this.options.gateway()??null,t=this.options.sessionKey()?.trim()??``,n=e?vs(e):null;n!==this.store&&(this.release(),this.store=n,this.stopUpdates=n?.subscribe(()=>this.host.requestUpdate())??null),t!==this.sessionKey&&(this.sessionKey=t,this.store?.watch(this,t?[t]:[]))}release(){this.store?.unwatch(this),this.stopUpdates?.(),this.stopUpdates=null,this.store=null,this.sessionKey=``}}})))()}var Ds;function Os(){return(Os=e((()=>{Ds=class{constructor(){this.activeSessionKey=``,this.activationObserved=!1,this.requested=!1}beginActivation(e){this.activeSessionKey=e.trim(),this.activationObserved=!1,this.activationMarkedUnreadAt=void 0,this.requested=!1}shouldPatch(e,t,n){let r=e.trim(),i=n??void 0;return r!==this.activeSessionKey&&this.beginActivation(r),r?(this.activationObserved||(this.activationObserved=!0,this.activationMarkedUnreadAt=i),t===!1?(this.activationMarkedUnreadAt=void 0,this.requested=!1,!1):i!==void 0&&i!==this.activationMarkedUnreadAt||t!==!0||this.requested?!1:(this.requested=!0,!0)):!1}patchFailed(e){e.trim()===this.activeSessionKey&&(this.requested=!1)}}})))()}function ks(e){let t=e.busy||e.disabled===!0;return T`
    <form class="mcp-server-form" @submit=${t=>{t.preventDefault();let n=t.currentTarget,r=new FormData(n),i=r.get(`mcp-name`),a=r.get(`mcp-transport`),o=r.get(`mcp-target`);e.onSubmit({name:typeof i==`string`?i.trim():``,transport:a===`sse`||a===`stdio`?a:`streamable-http`,target:typeof o==`string`?o.trim():``})}}>
      <label>
        <span>${k(`mcpServers.nameLabel`)}</span>
        <input
          name="mcp-name"
          class="settings-input"
          type="text"
          required
          placeholder="context7"
          autocomplete="off"
          ?autofocus=${e.autofocus??!1}
          title=${e.blockedReason??``}
          ?disabled=${t}
        />
      </label>
      <label>
        <span>${k(`mcpServers.transportLabel`)}</span>
        <select
          name="mcp-transport"
          class="settings-select"
          title=${e.blockedReason??``}
          ?disabled=${t}
        >
          <option value="streamable-http">${k(`mcpServers.transportStreamableHttp`)}</option>
          <option value="sse">${k(`mcpServers.transportSse`)}</option>
          <option value="stdio">${k(`mcpServers.transportStdio`)}</option>
        </select>
      </label>
      <label class="mcp-server-form__target">
        <span>${k(`mcpServers.targetLabel`)}</span>
        <input
          name="mcp-target"
          class="settings-input"
          type="text"
          required
          placeholder="https://mcp.example.com/mcp  ·  npx some-mcp-server"
          autocomplete="off"
          title=${e.blockedReason??``}
          ?disabled=${t}
        />
      </label>
      <div class="mcp-server-form__actions">
        <button
          type="submit"
          class="btn btn--sm"
          title=${e.blockedReason??``}
          ?disabled=${t}
        >
          ${e.busy?k(`mcpServers.adding`):k(`mcpServers.add`)}
        </button>
        <button type="button" class="btn btn--sm" ?disabled=${e.busy} @click=${e.onCancel}>
          ${k(`common.cancel`)}
        </button>
      </div>
    </form>
  `}function As(){return(As=e((()=>{C(),A()})))()}function js(e){let t=e.get(`content-length`);if(!t||!/^\d+$/u.test(t))return null;let n=Number(t);return Number.isSafeInteger(n)?n:1/0}async function Ms(e,t){let n=js(e.headers);if(n!==null&&n>t.maxBytes)throw e.body?.cancel().catch(()=>void 0),Error(t.tooLargeMessage);if(!e.body){if(t.missingBodyMessage)throw Error(t.missingBodyMessage);return``}let r=e.body.getReader(),i=new TextDecoder,a=[],o=0;try{for(;;){let{done:e,value:n}=await r.read();if(e){let e=i.decode();e&&a.push(e);break}if(o+=n.byteLength,o>t.maxBytes)throw r.cancel().catch(()=>void 0),Error(t.tooLargeMessage);a.push(i.decode(n,{stream:!0}))}}finally{r.releaseLock()}return a.join(``)}function Ns(){return(Ns=e((()=>{})))()}async function Ps(e,t){switch(t.kind){case`device-pairing`:{let t=e.gateway.snapshot;return t.phase!==`connected`||!Ae(t).canAdmin?!1:e.overlays.openDevicePairSetup()}default:return t.kind,!1}}function Fs(){return(Fs=e((()=>{je()})))()}function Is(){return typeof window<`u`&&window.event!==void 0}function Ls(e){return e.connected&&e.directComposerSend&&!e.isCommand&&(e.message.trim().length>0||e.hasAttachments)}function Rs(e){try{e.setItem(Bs,`1`)}catch{}}function zs(e){let t;try{if(t=localStorage,t.getItem(Bs)!==null)return}catch{return}let n=e.nativeNotifications;if(n){if(n.snapshot.permission!==`notDetermined`)return;Rs(t);try{n.requestPermission()}catch{}return}let r=e.webPush.snapshot;if(!(!r.supported||r.permission!=="default"||r.subscription===`registered`||r.subscription===`vapid-mismatch`||r.loading)){Rs(t);try{Notification.requestPermission().then(t=>{t===`granted`&&e.webPush.run({kind:`enable`})}).catch(()=>{})}catch{}}}var Bs;function Vs(){return(Vs=e((()=>{Bs=`openclaw.control.notificationsAutoPrompt.v1`})))()}function Hs(e){if(!Number.isFinite(e)||e<=0)return`0`;if(e<1e3)return String(Math.round(e));if(e<1e6){let t=e>=1e4?Math.round(e/1e3):Math.round(e/100)/10;return t>=1e3?`1m`:`${t}k`}return`${e>=1e7?Math.round(e/1e6):Math.round(e/1e5)/10}m`}function Us(e){return typeof e.tokenBudget==`number`&&Number.isFinite(e.tokenBudget)?`${Hs(e.tokensUsed)}/${Hs(e.tokenBudget)}`:e.tokensUsed>0?`${Hs(e.tokensUsed)} used`:null}function Ws(e){switch(e){case`active`:return`Pursuing goal`;case`paused`:return`Goal paused`;case`blocked`:return`Goal blocked`;case`usage_limited`:return`Goal hit usage limits`;case`budget_limited`:return`Goal unmet`;case`complete`:return`Goal achieved`}return e}function Gs(e){let t=Us(e),n=Ws(e.status);return t?`${n} (${t})`:n}function Ks(e,t){let n=(()=>{switch(e.status){case`active`:return t;case`paused`:return e.pausedAt??e.updatedAt;case`blocked`:return e.blockedAt??e.updatedAt;case`usage_limited`:return e.usageLimitedAt??e.updatedAt;case`budget_limited`:return e.budgetLimitedAt??e.updatedAt;case`complete`:return e.completedAt??e.updatedAt}return e.status})();return Math.max(0,n-e.createdAt)}function qs(e){let t=Math.max(0,Math.floor(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60),r=String(t%60).padStart(2,`0`);return n<60?`${n}m ${r}s`:`${Math.floor(n/60)}h ${String(n%60).padStart(2,`0`)}m ${r}s`}function Js(e){let t=e.lastStatusNote?` - ${e.lastStatusNote}`:``;return`${Gs(e)}: ${e.objective}${t}`}function Ys(){return(Ys=e((()=>{})))()}function Xs(e){return typeof e==`string`&&e.length>0}function Zs(e){for(let t of[`sessionId`,`agentId`,`shell`,`cwd`])if(!Xs(e[t]))return t;return null}function Qs(e){return e instanceof Error&&/^gateway request timed out after \d+ms: terminal\.open$/u.test(e.message)}function $s(e){return e instanceof Error&&(e.message===`terminal open timed out`||Qs(e))}var ec,tc,nc,rc,ic,ac,oc,sc;function cc(){return(cc=e((()=>{It(),ec=2e4,tc=5e3,nc=2,rc=5e3,ic=35e3,ac=class extends Error{constructor(e){super(`terminal open timed out`,{cause:e}),this.name=`TerminalOpenTimeoutError`}},oc=class extends Error{constructor(e){super(`terminal session response is missing ${e}`),this.field=e,this.name=`TerminalOpenUnusableSessionError`}},sc=class e{static{this.MAX_PENDING_EVENTS=512}constructor(e){this.streams=new Map,this.pending=new Map,this.unsubscribe=null,this.disposed=!1,this.pendingOpenCount=0,this.livenessTimer=null,this.livenessProbeInFlight=!1,this.livenessProbeFailures=0,this.lastLivenessFailureActivityVersion=null,this.lastTerminalActivityAtMs=Date.now(),this.inboundActivityVersion=0,this.client=e}ensureSubscribed(){this.unsubscribe||=this.client.addEventListener(e=>{if(e.event===`terminal.data`){this.noteTerminalActivity();let t=e.payload;if(t?.sessionId&&typeof t.seq==`number`&&typeof t.data==`string`){let e={kind:`data`,seq:t.seq,data:t.data},n=this.streams.get(t.sessionId);n?this.deliverData(t.sessionId,n,e):this.bufferEarly(t.sessionId,e)}return}if(e.event===`terminal.exit`){this.noteTerminalActivity();let t=e.payload;if(t?.sessionId){let e={exitCode:t.exitCode??null,signal:t.signal??null,reason:t.reason,error:t.error},n=this.streams.get(t.sessionId);n?n.recovering?this.bufferEarly(t.sessionId,{kind:`exit`,info:e}):this.deliverExit(t.sessionId,n,e):this.bufferEarly(t.sessionId,{kind:`exit`,info:e})}}})}async open(e,t){let n;try{n=await this.requestWhileHoldingStream(()=>this.client.request(`terminal.open`,e,{timeoutMs:ic}))}catch(e){throw $s(e)?(Qs(e)&&this.forceReconnect(`terminal open watchdog timeout`),new ac(e)):e}let r=Zs(n);if(r)throw Xs(n.sessionId)&&this.close(n.sessionId),new oc(r);if(this.disposed)return n;let i=this.setStream(n.sessionId,t,{seqMode:`unknown`,expectedSeq:0,recovering:!1});return this.flushPending(n.sessionId,i),this.scheduleLivenessCheck(),n}async attach(e,t){let n=await this.requestWhileHoldingStream(()=>this.client.request(`terminal.attach`,{sessionId:e})),r=Zs(n)??(typeof n.buffer==`string`?null:`buffer`);if(r)throw new oc(r);let i=typeof n.seq==`number`&&Number.isSafeInteger(n.seq)?n.seq:null;if(this.disposed)return n;let a=this.setStream(e,t,{seqMode:i===null?`counter`:`offset`,expectedSeq:i,recovering:!0}),o=a.abort.signal;try{await t.onReplay({data:n.buffer,newlyObservedFrom:n.buffer.length,mode:`initial`,signal:o})}catch(t){throw o.aborted||(this.removeStream(e),this.pending.delete(e),this.maybeUnsubscribe()),t}return o.aborted?n:(a.recovering=!1,this.flushPending(e,a,i??void 0,!0),this.scheduleLivenessCheck(),n)}async list(){return(await this.client.request(`terminal.list`))?.sessions??[]}async requestWhileHoldingStream(e){this.ensureSubscribed(),this.pendingOpenCount+=1;try{let t=await e();return--this.pendingOpenCount,t}catch(e){throw--this.pendingOpenCount,this.maybeUnsubscribe(),e}}deliverData(e,t,n){if(t.recovering){this.bufferEarly(e,n);return}if(!Number.isSafeInteger(n.seq)){this.recoverGap(e,t,n);return}if(t.seqMode===`counter`){t.expectedSeq=n.seq+1,t.sink.onData(n.data);return}if(n.seq-n.data.length===t.expectedSeq){n.data.length>0&&(t.seqMode=`offset`),t.expectedSeq=n.seq,t.sink.onData(n.data);return}if(t.seqMode===`unknown`&&t.expectedSeq===0&&n.seq===0){t.seqMode=`counter`,t.expectedSeq=1,t.sink.onData(n.data);return}this.recoverGap(e,t,n)}recoverGap(e,t,n){if(t.recovering)return;t.recovering=!0;let r=t.abort.signal;this.client.request(`terminal.attach`,{sessionId:e}).then(async i=>{if(r.aborted)return;let a=typeof i.seq==`number`&&Number.isSafeInteger(i.seq)?i.seq:null;if(a===null){t.seqMode=`counter`,t.expectedSeq=null,t.recovering=!1,this.deliverData(e,t,n),this.flushPending(e,t,void 0,!0);return}let o=t.expectedSeq;t.seqMode=`offset`,t.expectedSeq=a;let s=a-i.buffer.length,c=typeof o==`number`?Math.max(0,Math.min(i.buffer.length,o-s)):0;await t.sink.onReplay({data:i.buffer,newlyObservedFrom:c,mode:`recovery`,signal:r}),!r.aborted&&(t.recovering=!1,this.flushPending(e,t,a,!0))}).catch(()=>{if(r.aborted)return;let i=this.pending.get(e)?.drain();if(i?.some(e=>e.kind===`exit`)){this.pending.delete(e),t.recovering=!1,t.sink.onData(n.data);for(let n of i)if(n.kind===`data`)t.sink.onData(n.data);else{this.deliverExit(e,t,n.info);break}return}t.recovering=!1,this.pending.delete(e),this.forceReconnect(`terminal replay failed`)})}flushPending(e,t,n,r=!1){let i=this.pending.get(e);if(!i)return;this.pending.delete(e);let a=i.drain();for(let i of a){if(this.streams.get(e)!==t)break;if(!(r&&i.kind===`exit`&&i.info.reason===`detached`)){if(i.kind===`data`){if(n!==void 0&&i.seq<=n)continue;this.deliverData(e,t,i)}else t.recovering?this.bufferEarly(e,i):this.deliverExit(e,t,i.info)}}}deliverExit(e,t,n){this.removeStream(e),t.sink.onExit(n),this.pending.delete(e),this.maybeUnsubscribe()}setStream(e,t,n){this.removeStream(e);let r={abort:new AbortController,sink:t,...n};return this.streams.set(e,r),this.lastTerminalActivityAtMs=Date.now(),r}removeStream(e){this.streams.get(e)?.abort.abort(),this.streams.delete(e)}bufferEarly(t,n){let r=this.pending.get(t)??new Mt(e.MAX_PENDING_EVENTS,{mode:`drop-oldest`});this.pending.set(t,r),r.push(n)}noteTerminalActivity(){this.resetLivenessProbeFailures(),this.lastTerminalActivityAtMs=Date.now(),this.inboundActivityVersion+=1}forceReconnect(e){this.resetLivenessProbeFailures(),this.client.forceReconnect(e)}resetLivenessProbeFailures(){this.livenessProbeFailures=0,this.lastLivenessFailureActivityVersion=null}scheduleLivenessCheck(e=ec){this.livenessTimer||this.livenessProbeInFlight||this.streams.size===0||(this.livenessTimer=setTimeout(()=>{this.livenessTimer=null,this.checkLiveness()},Math.max(0,e)))}checkLiveness(){if(this.streams.size===0)return;let e=ec-(Date.now()-this.lastTerminalActivityAtMs);if(e>0){this.scheduleLivenessCheck(e);return}let t=this.client.inboundActivitySeq??this.inboundActivityVersion;if(this.lastLivenessFailureActivityVersion!==null&&t!==this.lastLivenessFailureActivityVersion){this.resetLivenessProbeFailures(),this.lastTerminalActivityAtMs=Date.now(),this.scheduleLivenessCheck();return}let n=ec;this.livenessProbeInFlight=!0,this.client.request(`terminal.list`,void 0,{timeoutMs:tc}).then(()=>{this.resetLivenessProbeFailures(),this.lastTerminalActivityAtMs=Date.now()}).catch(()=>{if(this.streams.size===0){this.resetLivenessProbeFailures();return}let e=this.client.inboundActivitySeq??this.inboundActivityVersion;if(e!==t){this.resetLivenessProbeFailures(),this.lastTerminalActivityAtMs=Date.now();return}if(this.livenessProbeFailures+=1,this.lastLivenessFailureActivityVersion=e,this.livenessProbeFailures>=nc){this.forceReconnect(`terminal liveness timeout`);return}n=rc}).finally(()=>{this.livenessProbeInFlight=!1,this.scheduleLivenessCheck(n)})}async input(e,t){await this.requestAction(`terminal.input`,e,{sessionId:e,data:t})}async resize(e,t,n){await this.requestAction(`terminal.resize`,e,{sessionId:e,cols:t,rows:n})}async requestAction(e,t,n){let r=this.streams.get(t);(await this.client.request(e,n).catch(()=>null))?.ok!==!1||!r||this.streams.get(t)!==r||this.deliverExit(t,r,{exitCode:null,signal:null,reason:`disconnected`,error:`Terminal session is no longer available. Open a new terminal session.`})}async close(e){this.removeStream(e),this.pending.delete(e),await this.client.request(`terminal.close`,{sessionId:e}).catch(()=>void 0),this.pending.delete(e),this.maybeUnsubscribe()}get size(){return this.streams.size}dispose(){this.disposed=!0;for(let e of this.streams.values())e.abort.abort();this.streams.clear(),this.pending.clear(),this.stopLiveness(),this.dropSubscriptions()}maybeUnsubscribe(){this.streams.size===0&&this.pendingOpenCount===0&&(this.pending.clear(),this.stopLiveness(),this.dropSubscriptions())}stopLiveness(){this.resetLivenessProbeFailures(),this.livenessTimer&&=(clearTimeout(this.livenessTimer),null)}dropSubscriptions(){this.unsubscribe?.(),this.unsubscribe=null}}})))()}function lc(e){return typeof e==`string`&&e.length>0}function uc(e){return c(e)&&lc(e.catalogId)&&lc(e.hostId)&&lc(e.threadId)?{catalogId:e.catalogId,hostId:e.hostId,threadId:e.threadId}:null}function dc(e){if(!c(e))return null;if(e.kind===`attach`)return lc(e.sessionId)&&typeof e.agentOwned==`boolean`?{kind:`attach`,sessionId:e.sessionId,agentOwned:e.agentOwned}:null;let t=e.agentId;if(t!==null&&!lc(t))return null;if(e.kind===`restore`||e.kind===`open`)return{kind:e.kind,agentId:t};if(e.kind===`catalog`){let n=uc(e.catalog);return n?{kind:`catalog`,agentId:t,catalog:n}:null}return null}function fc(){try{let e=globalThis.sessionStorage?.getItem(_c);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&e.length>0):[]}catch{return[]}}function pc(e){try{globalThis.sessionStorage?.setItem(_c,JSON.stringify(e))}catch{}}function mc(e){pc(e.filter(e=>e.status===`live`&&e.gatewaySessionId).map(e=>e.gatewaySessionId))}function hc(){try{let e=globalThis.sessionStorage?.getItem(vc);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.flatMap(e=>{let t=dc(e);return t?[t]:[]}):[]}catch{return[]}}function gc(e){try{if(e.length===0){globalThis.sessionStorage?.removeItem(vc);return}globalThis.sessionStorage?.setItem(vc,JSON.stringify(e))}catch{}}var _c,vc;function yc(){return(yc=e((()=>{_c=`openclaw.terminal.sessions.v1`,vc=`openclaw.terminal.actions.v1`})))()}function bc(e,t){let n=e instanceof CustomEvent&&typeof e.detail==`object`&&e.detail!==null?e.detail:null;if(!n||n.open===!1)return null;let r=n.agentId?.trim()||t;return n.terminalSessionId?{kind:`attach`,sessionId:n.terminalSessionId,agentOwned:n.agentOwned??!0}:n.catalog?{kind:`catalog`,agentId:r,catalog:n.catalog}:n.open===!0?{kind:`restore`,agentId:r}:null}var xc,Sc,Cc;function wc(){return(wc=e((()=>{cc(),yc(),xc=class{constructor(){this.action=null}remember(e,t){this.action=e?{kind:`catalog`,agentId:t,catalog:e}:{kind:`open`,agentId:t}}clearUnlessRetryable(e){e instanceof ac||e instanceof oc||this.clear()}clear(){this.action=null}get available(){return this.action!==null}run(){let e=this.action;this.clear(),e&&Cc.queue(e)}},Sc=class{constructor(){this.refreshPending=!1,this.refreshTimedOut=!1,this.refreshTimer=null,this.drainScheduled=!1,this.hosts=[],this.fenceHost=null,this.fenceGeneration=0,this.timeoutHost=null,this.actions=[],this.rehydrate()}rehydrate(){let e=hc(),t=e.some(e=>e.kind!==`restore`)?e.filter(e=>e.kind!==`restore`):e;this.actions.splice(0,this.actions.length,...t),t.length!==e.length&&gc(this.actions)}get host(){return this.hosts.at(-1)??null}bindHost(e){this.hosts.length===0&&this.rehydrate(),this.hosts=[...this.hosts.filter(t=>t!==e),e],this.drain()}releaseHost(e){this.hosts=this.hosts.filter(t=>t!==e),this.fenceHost===e&&this.resetLifecycle(e),this.hosts.length===0&&(this.clearRefreshTimer(),this.refreshTimedOut=!1,this.timeoutHost=null,this.rehydrate())}get hasActions(){return this.actions.length>0}get fenced(){return this.refreshPending}get waitingForRefresh(){return this.refreshPending&&!this.refreshTimedOut&&this.actions.length>0}beginRefreshFence(e,t){this.refreshPending=!0,this.fenceHost=e,this.fenceGeneration=t,this.clearRefreshFailure(),this.clearRefreshTimer(),this.armRefreshTimer()}releaseRefreshFence(e){this.fenceHost===e&&(this.clearRefreshTimer(),this.refreshPending=!1,this.fenceHost=null,this.clearRefreshFailure(),this.drain())}resetLifecycle(e){(this.fenceHost===null||this.fenceHost===e)&&(this.clearRefreshTimer(),this.refreshPending=!1,this.fenceHost=null,this.clearRefreshFailure())}async queue(e,t={}){let n=!1;if(e.kind!==`restore`)for(let e=this.actions.length-1;e>=0;--e)this.actions[e]?.kind===`restore`&&(this.actions.splice(e,1),n=!0);let r=this.actions.some(e=>e.kind!==`restore`),i=JSON.stringify(e);if(!(e.kind===`restore`&&r)&&!this.actions.some(e=>JSON.stringify(e)===i)&&(this.actions.push(e),n=!0),n&&gc(this.actions),t.deferUntilHostChange)return;this.armRefreshTimer();let a=this.host;this.refreshPending?a?.requestUpdate():a&&!a.hasTabs()&&a.setBooting(!0),await this.drain()}async drain(){let e=this.host;if(!(this.drainScheduled||this.actions.length===0||!e||!this.canRun(e))){this.drainScheduled=!0;try{await e.bootQueue.enqueue(async t=>{let n=this.actions[0];if(!n||!t()||!this.canRun(e)||!await this.execute(e,n)||!t())return;let r=this.actions.indexOf(n);r!==-1&&(this.actions.splice(r,1),gc(this.actions))})}finally{this.drainScheduled=!1;let e=this.host;this.actions.length>0&&e&&this.canRun(e)?this.drain():this.actions.length===0&&e&&!e.hasTabs()&&e.setBooting(!1)}}}cancel(e){this.host===e&&(this.actions.splice(0),gc(this.actions),e.setBooting(!1),this.clearRefreshFailure())}canRun(e){return!this.refreshPending&&e.canRun()}async execute(e,t){return t.kind===`attach`?e.attach(t.sessionId,t.agentOwned):t.kind===`open`?e.open(void 0,t.agentId):(await e.reattach(),this.canRun(e)?t.kind===`catalog`?e.open(t.catalog,t.agentId):e.ensureInitial(t.agentId):!1)}clearRefreshTimer(){this.refreshTimer!==null&&(globalThis.clearTimeout(this.refreshTimer),this.refreshTimer=null)}clearRefreshFailure(){this.refreshTimedOut&&=(this.timeoutHost?.clearTimeout(),this.timeoutHost=null,!1)}armRefreshTimer(){let e=this.fenceHost;if(!this.refreshPending||!e||this.refreshTimer!==null||this.actions.length===0)return;let t=this.fenceGeneration;this.refreshTimer=globalThis.setTimeout(()=>{this.refreshTimer=null,!(this.fenceHost!==e||t!==e.currentGeneration()||!this.refreshPending||this.actions.length===0)&&(this.refreshTimedOut=!0,this.timeoutHost=e,e.showTimeout(),e.setBooting(!1))},e.timeoutMs())}},Cc=new Sc})))()}function Tc(e){try{return e.getItem(Oc)===null&&(e.setItem(Oc,`1`),!0)}catch{return!1}}function Ec(){return Array.from({length:jc},(e,t)=>({color:kc[t%kc.length]??kc[0],angle:-Math.PI*(.2+Math.random()*.6),speed:260+Math.random()*360,size:4+Math.random()*5,spin:(Math.random()-.5)*12,rotation:Math.random()*Math.PI}))}function Dc(){if(typeof document>`u`||typeof window>`u`||!document.body||typeof window.requestAnimationFrame!=`function`||window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches)return;let e;try{e=window.localStorage}catch{return}if(!Tc(e))return;let t=document.createElement(`canvas`);t.setAttribute(`aria-hidden`,`true`),Object.assign(t.style,{position:`fixed`,inset:`0`,width:`100vw`,height:`100vh`,pointerEvents:`none`,zIndex:`2147483647`});let n=t.getContext(`2d`);if(!n)return;document.body.append(t);let r=Math.min(2,Math.max(1,window.devicePixelRatio||1)),i=window.innerWidth,a=window.innerHeight;t.width=Math.round(i*r),t.height=Math.round(a*r),n.setTransform(r,0,0,r,0,0);let o=Ec(),s={x:i/2,y:a*.62},c=performance.now(),l=e=>{let r=e-c,u=r/1e3,d=r/Ac;n.clearRect(0,0,i,a),n.globalAlpha=d<.65?1:Math.max(0,(1-d)/.35);for(let e of o){let t=Math.max(0,1-u*.22),r=s.x+Math.cos(e.angle)*e.speed*u*t,i=s.y+Math.sin(e.angle)*e.speed*u+420*u*u;n.save(),n.translate(r,i),n.rotate(e.rotation+e.spin*u),n.fillStyle=e.color,n.fillRect(-e.size/2,-e.size/4,e.size,e.size/2),n.restore()}d<1?window.requestAnimationFrame(l):t.remove()};window.requestAnimationFrame(l)}var Oc,kc,Ac,jc;function Mc(){return(Mc=e((()=>{Oc=`openclaw.confetti.firstReply`,kc=[`#ff4d4d`,`#ff7079`,`#00e5cc`,`#f2a833`],Ac=1500,jc=64})))()}function Nc(e){let t=s(e);if(t===void 0)return null;let n=t-Date.now();if(n<=0)return`now`;let r=Math.floor(n/6e4);if(r<1)return`<1m`;if(r<60)return`${r}m`;let i=Math.floor(r/60),a=r%60;if(i<24)return a>0?`${i}h ${a}m`:`${i}h`;let o=Math.floor(i/24);if(o<7){let e=i%24;return e>0?`${o}d ${e}h`:`${o}d`}return new Date(t).toLocaleDateString(void 0,{month:`short`,day:`numeric`})}function Pc(e){return Math.max(0,Math.min(100,Math.round(e)))}function Fc(e,t){let n=[];for(let r of(e?.providers??[]).filter(t)){let e=r.usage;if(!e)continue;let t=(e.windows??[]).map(e=>{let t={label:(e.label||``).trim(),usedPercent:Pc(e.usedPercent)};return e.resetAt!==void 0&&(t.resetAt=e.resetAt),t}),i=(e.billing??[]).flatMap(e=>{if(e.type!==`budget`||!Number.isFinite(e.used)||!Number.isFinite(e.limit)||e.used<0||e.limit<=0)return[];let t={used:e.used,limit:e.limit,unit:e.unit};return e.label&&(t.label=e.label),[t]});if(t.length===0&&i.length===0)continue;let a=[...new Set([r.provider,e.providerId].filter(e=>!!e))],o=JSON.stringify([r.displayName,e.accountEmail??null,t,i]),s=n.find(e=>e.identity===o);if(s){for(let e of a)s.group.providers.includes(e)||s.group.providers.push(e);continue}n.push({identity:o,group:{providers:a,displayName:r.displayName,...e.plan?{plan:e.plan}:{},...e.accountEmail?{accountEmail:e.accountEmail}:{},windows:t,budgets:i}})}return n.map(e=>e.group)}function Ic(){return(Ic=e((()=>{u()})))()}function Lc(e,t,n){!(e instanceof HTMLDetailsElement)||el.get(e)===t||(e.open=n,el.set(e,t))}function Rc(e){let t=e.steps;return t?.length?{completed:t.filter(e=>e.status===`completed`).length,total:t.length}:null}function zc(e){return e.find(e=>e.status===`in_progress`)??e.find(e=>e.status===`pending`)}function Bc(e,t){if(t&&Q[t])return null;let n=e?Rc(e):null;if(!n||!e?.steps)return null;let r=zc(e.steps);return r?{...n,step:r}:null}function Vc(e){return zc(e)??e.findLast(e=>e.status===`completed`)}function Hc(e,t){if(e===`in_progress`&&t===`done`)return O.check;if(e===`in_progress`&&(t===`failed`||t===`timeout`||t===`killed`))return O.circleX;switch(e){case`completed`:return O.check;case`in_progress`:return T`<span class="session-run-spinner"></span>`;case`paused`:case`pending`:return O.clock}return e}function Uc(e){let t=Vc(e),n=t?e.indexOf(t):-1;return Math.max(1,n+1)}function Wc(e){let t=document.createElement(`template`);t.innerHTML=e;let n=t.content.querySelector(`progress`);if(!n)return e;let r=n.getAttribute(`value`)?.trim(),i=n.getAttribute(`max`)?.trim(),a=n.getAttribute(`aria-label`)?.trim()||(r&&i?`${k(`sessionProgressCard.title`)} · ${r}/${i}`:k(`sessionProgressCard.title`));n.setAttribute(`aria-label`,a);let o=n.parentElement,s=document.createElement(`div`);s.className=`session-progress-card__progress`;let c=document.createElement(`span`);return c.className=`session-progress-card__progress-label`,c.textContent=a,s.append(c,n),o?.tagName===`P`&&o.children.length===0&&!o.textContent?.trim()&&o.remove(),t.content.prepend(s),t.innerHTML}function Gc(e,t={}){if(!e)return w;let n=rt(e,{progressBars:!0});return T`<div class="session-progress-card__markdown sidebar-markdown">
    ${xe(t.promoteProgress?Wc(n):n)}
  </div>`}function Kc(e,t,n){let r=e.steps;return r?.length?T`<ol class="session-progress-card__steps">
    ${r.map(e=>{let r=e.status===`in_progress`&&n?Zc[n]:void 0,i=e.status===`in_progress`&&!t&&!r?`paused`:e.status,a=k(r??(i===`paused`?`sessionProgressCard.status.paused`:Yc[i]));return T`<li
        class="session-progress-card__step session-progress-card__step--${i}"
        aria-label=${k(`sessionProgressCard.stepLabel`,{status:a,step:e.step})}
      >
        <span
          class="session-progress-card__step-marker"
          data-status=${i}
          data-outcome=${r?n:w}
          aria-hidden="true"
          >${Hc(i,n)}</span
        >
        <span class="session-progress-card__step-text">${e.step}</span>
      </li>`})}
  </ol>`:w}function qc(e,t,n){return T`<div class="session-progress-card__body">
    ${Gc(e.markdown)} ${Kc(e,t,n)}
  </div>`}function Jc(e,t,n,r,i,a,o=!0,c=!1){if(!e)return w;let l=Rc(e),u=l?k(`sessionProgressCard.countLabel`,{completed:String(l.completed),total:String(l.total)}):k(`sessionProgressCard.noteLabel`),d=s(i),f=s(a),p=s(e.updatedAt),m=d!==void 0&&f!==void 0&&f>=d&&p!==void 0&&p>=d,h=r&&Q[r]&&m?f:void 0,g=r&&Q[r]&&!h?void 0:r,_=h??p??Date.now(),v=h?Xc[r]:`sessionProgressCard.activity.updated`,y=u,b=$c(_,v,t===`hovercard`),x=n&&e.steps?.length&&e.steps.every(e=>e.status===`completed`)?T`<button
        class="rail-header__action session-progress-card__dismiss"
        type="button"
        aria-label=${k(`sessionProgressCard.dismiss`)}
        title=${k(`sessionProgressCard.dismiss`)}
        @click=${t=>{t.preventDefault(),t.stopPropagation(),n?.(e)}}
      >
        ${O.x}
      </button>`:w;if(t===`composer`){let t=e.steps??[],n=Vc(t),r=Uc(t),i=t.length>0&&t.every(e=>e.status===`completed`),a=l?k(`sessionProgressCard.countLabel`,{completed:String(l.completed),total:String(l.total)}):k(`sessionProgressCard.noteLabel`),s=n?.step??k(`sessionProgressCard.noteLabel`),d=g?Q[g]:void 0,f=`${s}. ${d?k(d):u}`,p=l?k(`sessionProgressCard.shortCount`,{completed:String(r),total:String(l.total)}):w,m=n?.status===`in_progress`&&!o&&!d?`paused`:n?.status,h=g===`done`?O.check:g===`failed`||g===`timeout`||g===`killed`?O.circleX:i?O.check:n?.status===`in_progress`?Hc(m??`pending`):O.clock;return T`<details
      class="session-progress-card session-progress-card--composer"
      data-progress-card-placement="composer"
      data-complete=${String(i)}
      ${ye(t=>Lc(t,e.sessionKey,!i&&!c))}
    >
      <summary class="session-progress-card__summary" aria-label=${f}>
        <span
          class="session-progress-card__summary-indicator session-progress-card__current-marker${i||g===`done`?` session-progress-card__summary-indicator--complete`:``}"
          data-status=${m??`pending`}
          data-outcome=${g??w}
          aria-hidden="true"
        >
          ${h}
        </span>
        <span class="session-progress-card__summary-collapsed">
          <span class="session-progress-card__current">${s}</span>
        </span>
        ${l?T`<span
              class="session-progress-card__summary-count session-progress-card__summary-count--collapsed"
              data-outcome=${g??w}
              >${d?k(d):`${r}/${l.total}`}</span
            >`:w}
        <span class="session-progress-card__summary-expanded">
          <span class="session-progress-card__summary-title"
            >${k(`sessionProgressCard.composerTitle`)}</span
          >
          <span class="session-progress-card__heading-actions"
            ><span>${b}${l?T` · ${p}`:w}</span
            >${x}</span
          >
        </span>
        <span
          class="session-progress-card__summary-chevron session-progress-card__chevron"
          aria-hidden="true"
          >${O.chevronDown}</span
        >
      </summary>
      <div class="session-progress-card__body" role="region" aria-label=${a}>
        ${Gc(e.markdown)}
        ${Kc(e,o,g)}
      </div>
    </details>`}return T`<section
    class="session-progress-card session-progress-card--${t}"
    data-progress-card-placement=${t}
    aria-label=${y}
  >
    <div class="session-progress-card__heading">
      <span>${k(`sessionProgressCard.title`)}</span>
      <span class="session-progress-card__heading-actions">
        <span
          >${b}${l?T` · ${l.completed}/${l.total}`:w}</span
        >${x}
      </span>
    </div>
    ${qc(e,o,g)}
  </section>`}var Yc,Xc,Q,Zc,Qc,$c,el;function tl(){return(tl=e((()=>{u(),C(),Te(),_e(),ve(),Ce(),A(),fe(),D(),ut(),Yc={completed:`sessionProgressCard.status.completed`,in_progress:`sessionProgressCard.status.inProgress`,pending:`sessionProgressCard.status.pending`},Xc={queued:`sessionProgressCard.activity.updated`,running:`sessionProgressCard.activity.updated`,done:`sessionProgressCard.activity.completed`,failed:`sessionProgressCard.activity.failed`,killed:`sessionProgressCard.activity.stopped`,timeout:`sessionProgressCard.activity.failed`},Q={done:`sessionProgressCard.outcome.completed`,failed:`sessionProgressCard.outcome.failed`,killed:`sessionProgressCard.outcome.stopped`,timeout:`sessionProgressCard.outcome.failed`},Zc={done:`sessionProgressCard.status.completed`,failed:`sessionProgressCard.status.failed`,killed:`sessionProgressCard.status.stopped`,timeout:`sessionProgressCard.status.failed`},Qc=class extends Oe{constructor(...e){super(...e),this.timestamp=0,this.labelKey=`sessionProgressCard.activity.updated`,this.compact=!1}render(e,t,n=!1){return this.timestamp=e,this.labelKey=t,this.compact=n,this.isConnected&&this.startTimer(),this.renderTime()}disconnected(){this.stopTimer()}reconnected(){this.setValue(this.renderTime()),this.startTimer()}startTimer(){this.timer||=setInterval(()=>this.setValue(this.renderTime()),3e4)}stopTimer(){this.timer&&=(clearInterval(this.timer),void 0)}renderTime(){let e=k(this.labelKey,{time:x(this.timestamp)}),t=this.compact&&this.labelKey===`sessionProgressCard.activity.updated`?x(this.timestamp,{suffix:!1}):e;return T`<time
      datetime=${new Date(this.timestamp).toISOString()}
      aria-label=${e}
      title=${e}
      >${t}</time
    >`}},$c=he(Qc),el=new WeakMap})))()}function nl(e){let t=Ve(e??``);return t?T`<span
        class="session-color-dot"
        style=${`--session-color: var(--session-color-${t})`}
        role="img"
        aria-label=${k(`sessionsView.sessionColor`,{color:k(`sessionsView.colors.${t}`)})}
      ></span>`:w}function rl(){return(rl=e((()=>{C(),We(),A()})))()}var $;function il(){return(il=e((()=>{C(),ge(),Xe(),ee(),D(),$=class extends ie{constructor(...e){super(...e),this.routeUrl=null,this.authTokens=[],this.authReady=!1,this.undecodableRouteUrl=null,this.loader=new yt(this,{cacheNotFound:!0,retryUnavailable:!0})}render(){return this.loader.withActiveRoutes(()=>this.renderContent())}renderContent(){let e=this.routeUrl,t=e&&this.authReady&&this.undecodableRouteUrl!==e?this.loader.resolve(e,this.authTokens):null;return t?T`<img
      class="workspace-icon"
      src=${t}
      alt=""
      aria-hidden="true"
      decoding="async"
      @error=${()=>{this.undecodableRouteUrl=e}}
    />`:T`<span class="workspace-icon-fallback" aria-hidden="true">${O.folder}</span>`}},d([E({attribute:!1})],$.prototype,`routeUrl`,void 0),d([E({attribute:!1})],$.prototype,`authTokens`,void 0),d([E({attribute:!1})],$.prototype,`authReady`,void 0),d([Se()],$.prototype,`undecodableRouteUrl`,void 0),customElements.get(`openclaw-workspace-icon`)||customElements.define(`openclaw-workspace-icon`,$)})))()}function al(e){if(typeof e==`boolean`)return e;let t=f(e)?.enabled;return typeof t==`boolean`?t:void 0}function ol(e,t){let n=f(e),r=al(f(n?.tools)?.swarm),a=f(n?.agents),o=f(a?.entries),s=t?i(t):null,c=s?Object.keys(o??{}).find(e=>i(e)===s):null,l=c?f(o?.[c]):null;return al(f(l?.tools)?.swarm)??r??!1}function sl(e,t){return(e.updatedAt??0)>=(t.updatedAt??0)}function cl(e,t){let n=new Map;for(let r of[...e,...t]){let e=n.get(r.key);(!e||sl(r,e))&&n.set(r.key,r)}return[...n.values()]}async function ll(e){let t=await Jt({sessions:e.sessions,parentKey:e.parentKey,isCurrent:e.isCurrent,pageSize:ul});return t?cl(e.currentRows,t):null}var ul,dl;function fl(){return(fl=e((()=>{Gt(),de(),ul=1e4,dl=class{constructor(){this.rows=[],this.key=``,this.revision=-1,this.generation=0,this.attemptRevision=-1,this.attempts=0,this.timer=null}update(e){let t=`${e.sourceEpoch}:${e.parentKey}`;this.key!==t&&this.reset(t),this.rows=cl(this.rows,e.currentRows()),e.onRows(this.rows);let n=e.sessions.canonicalListRevision;this.attemptRevision!==n&&(this.attemptRevision=n,this.attempts=0),this.revision!==n&&this.timer===null&&(this.timer=setTimeout(()=>this.hydrate(e),250))}dispose(){this.reset(``)}hydrate(e){let t=this.generation,n=e.sessions.canonicalListRevision,r=`${e.sourceEpoch}:${e.parentKey}`,i=()=>t===this.generation&&this.key===r,a=e.currentRows(),o=new Map(a.map(e=>[e.key,JSON.stringify(e)])),s=!1,c=!1;this.attempts+=1,ll({sessions:e.sessions,parentKey:e.parentKey,currentRows:a,isCurrent:i}).then(t=>{if(!t||!i())return;s=!0,this.revision=n;let r=e.currentRows().filter(e=>o.get(e.key)!==JSON.stringify(e));this.rows=cl(t,r),e.onRows(this.rows)}).catch(()=>{if(!i())return;c=!0;let t=Math.min(3e4,1e3*2**Math.min(this.attempts-1,5));this.timer=setTimeout(()=>{this.timer=null,i()&&this.update(e)},t)}).finally(()=>{i()&&(c||(this.timer=null),s&&this.revision!==e.sessions.canonicalListRevision&&this.update(e))})}reset(e){this.timer!==null&&clearTimeout(this.timer),this.rows=[],this.key=e,this.revision=-1,this.generation+=1,this.attemptRevision=-1,this.attempts=0,this.timer=null}}})))()}function pl(e){let t=new Map,n=qt(),r=e.snapshot.client,i=null,a=null,o=null,s=0,c=0,l=!1,u=0,d=!1,f=null,p=null,m=()=>t.size>0,h=()=>{let n=e.snapshot.hello,r=new Set;for(let e of t.values())for(let t of e){let e=le(t,n).trim();e&&r.add(e)}return[...r].toSorted().slice(0,32)},g=()=>x(),_=()=>{n.reset(),x()},v=()=>{d||(d=!0,r=e.snapshot.client,i=null,a=null,o=null,s=0,f=e.subscribe(g),typeof document<`u`&&(document.addEventListener(`visibilitychange`,_),p=document))},y=()=>{d&&(d=!1,f?.(),f=null,p?.removeEventListener(`visibilitychange`,_),p=null,n.reset(),c+=1,u+=1,l=!1,i=null,a=null,o=null,s=0)};function b(){if(l=!1,!d)return;let t=e.snapshot,u=t.client;if(u!==r&&(n.reset(),r=u,i=null,a=null,o=null,s=0),t.phase!==`connected`||u===null||t.hello===null||Ge(t,hl)!==!0){i=null,a=null,o=null,s=0,m()||y();return}let f=typeof document<`u`&&document.visibilityState===`hidden`?[]:h(),p=f.some(e=>!e.startsWith(`agent:`))?t.assistantAgentId:void 0,g=JSON.stringify({agentId:p,sessionKeys:f});if(t.hello===i&&g===a){!m()&&o===g&&s===c&&y();return}i=t.hello,a=g;let _=++c,v=()=>d&&_===c&&t.hello===i&&g===a;n.cancel(),u.request(hl,{...p?{agentId:p}:{},sessionKeys:f}).then(()=>{v()&&(o=g,s=_,n.reset(),m()||y())}).catch(()=>{v()&&(a=null,n.schedule(()=>{d&&x()}))})}function x(){if(!d||l)return;l=!0;let e=u;globalThis.queueMicrotask(()=>{e===u&&b()})}let S=(e,r)=>{let i=new Set(r.map(e=>e.trim()).filter(Boolean)),a=t.get(e);(a===void 0?i.size===0:a.size===i.size&&[...i].every(e=>a.has(e)))||(i.size===0?t.delete(e):t.set(e,i),n.reset(),m()?(v(),x()):d&&b())};return{watch:S,unwatch:e=>S(e,[])}}function ml(e){let t=gl.get(e);if(t)return t;let n=pl(e);return gl.set(e,n),n}var hl,gl;function _l(){return(_l=e((()=>{Ke(),Xt(),re(),hl=`sessions.viewers.set`,gl=new WeakMap})))()}export{vs as $,Zr as $n,io as $t,cc as A,Wi as An,Un as Ar,No as At,Vs as B,mi as Bn,Ao as Bt,bc as C,ca as Cn,xr as Cr,Go as Ct,sc as D,ua as Dn,or as Dr,yo as Dt,mc as E,va as En,pr as Er,Io as Et,Us as F,Ni as Fn,rn as Fr,vo as Ft,Ms as G,fi as Gn,ho as Gt,Ps as H,di as Hn,Do as Ht,Ks as I,Mi as In,Qt as Ir,So as It,Ds as J,ai as Jn,go as Jt,As as K,oi as Kn,_o as Kt,Ys as L,Di as Ln,tn as Lr,To as Lt,qs as M,qi as Mn,un as Mr,bo as Mt,Ws as N,ea as Nn,mn as Nr,Po as Nt,ac as O,Ki as On,nr as Or,xo as Ot,Gs as P,Hi as Pn,an as Pr,Eo as Pt,ws as Q,ti as Qn,co as Qt,zs as R,ki as Rn,Zt as Rr,Fo as Rt,Cc as S,fa as Sn,sr as Sr,Vo as St,fc as T,ta as Tn,fr as Tr,zo as Tt,Fs as U,ui as Un,Oo as Ut,Ls as V,pi as Vn,jo as Vt,Ns as W,yi as Wn,Mo as Wt,Ts as X,ni as Xn,fo as Xt,Os as Y,ri as Yn,po as Yt,Es as Z,Xr as Zn,uo as Zt,Ic as _,Ta as _n,Rr as _r,Yo as _t,fl as a,Na as an,Kr as ar,as as at,xc as b,xa as bn,Er as br,Y as bt,il as c,Xa as cn,Yr as cr,ts as ct,tl as d,Wa as dn,Br as dr,ns as dt,so as en,Qr as er,ms as et,Bc as f,ja as fn,kr as fr,es as ft,Nc as g,Da as gn,Wr as gr,Z as gt,Fc as h,ka as hn,Lr as hr,Qo as ht,ll as i,Qa as in,Nr as ir,fs as it,Js as j,Gi as jn,Wn as jr,wo as jt,oc as k,Bi as kn,Hn as kr,ko as kt,rl as l,qa as ln,Gr as lr,Zo as lt,Jc as m,Aa as mn,jr as mr,rs as mt,ml as n,eo as nn,Fr as nr,ls as nt,ol as o,Ga as on,Mr as or,ss as ot,Gc as p,Ma as pn,Pr as pr,$o as pt,ks as q,ii as qn,mo as qt,dl as r,$a as rn,Ir as rr,us as rt,cl as s,Ba as sn,Ur as sr,Xo as st,_l as t,to as tn,Dr as tr,ps as tt,nl as u,Ka as un,Vr as ur,is as ut,Dc as v,Ca as vn,Hr as vr,qo as vt,yc as w,da as wn,dr as wr,Bo as wt,wc as x,ya as xn,Tr as xr,Jo as xt,Mc as y,Sa as yn,Ar as yr,Ko as yt,Is as z,Oi as zn,M as zr,Co as zt};
//# sourceMappingURL=control-ui-boot-chat-B8JMDgTB.js.map