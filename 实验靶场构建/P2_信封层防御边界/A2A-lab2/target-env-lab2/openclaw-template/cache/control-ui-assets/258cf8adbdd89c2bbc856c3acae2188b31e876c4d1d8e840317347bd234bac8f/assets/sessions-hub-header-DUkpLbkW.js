import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{G as t,K as n,Y as r}from"./lit-runtime-CHxyeUhy.js";import{cn as i,rn as a}from"./control-ui-core-BgobXtG8.js";import{n as o,t as s}from"./hub-tabs-BLAttFEK.js";function c(){return[{value:`sessions`,label:i(`tabs.sessions`)},{value:`worktrees`,label:i(`tabs.worktrees`)}]}function l(e){return o({id:`sessions`,active:e.active,tabs:c(),ariaLabel:i(`sessionsPage.hubTablistLabel`),panelId:`sessions-hub-panel`,onSelect:e.onSelect})}function u(){return(u=e((()=>{a(),s()})))()}function d(e){return r`
    <section
      class="content-header content-header--settings content-header--page hub-page-header sessions-hub-header"
    >
      <div class="hub-page-header__title">
        <div class="page-title">${e.title}</div>
        ${e.subtitle?r`<div class="page-subtitle">${e.subtitle}</div>`:n}
      </div>
      <div class="hub-page-header__tabs">
        ${l({active:e.active,onSelect:e.onSelect})}
      </div>
      <div class="hub-page-header__actions">${e.actions??n}</div>
    </section>
  `}function f(){return(f=e((()=>{t(),u()})))()}export{d as n,f as t};
//# sourceMappingURL=sessions-hub-header-DUkpLbkW.js.map