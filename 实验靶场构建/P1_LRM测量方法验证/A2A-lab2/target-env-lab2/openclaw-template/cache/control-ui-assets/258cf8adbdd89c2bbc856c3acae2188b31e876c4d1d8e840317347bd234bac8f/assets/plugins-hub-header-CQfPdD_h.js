import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{G as t,Y as n}from"./lit-runtime-CHxyeUhy.js";import{En as r,Tn as i,fn as a}from"./control-ui-core-Dt2sK6xA.js";import{cn as o,rn as s}from"./control-ui-core-BgobXtG8.js";import{Et as c,Ot as l}from"./control-ui-boot-chat-B8JMDgTB.js";import{n as u,t as d}from"./hub-tabs-BLAttFEK.js";function f(){return(f=e((()=>{})))()}function p(){return[{value:`installed`,label:o(`pluginsPage.installedTab`)},{value:`discover`,label:o(`pluginsPage.discoverTab`)},{value:`skills`,label:o(`tabs.skills`)},{value:`workshop`,label:o(`pluginsPage.workshopTab`)}]}function m(e){return u({id:`plugins`,active:e.active,tabs:p(),ariaLabel:o(`pluginsPage.hubTablistLabel`),panelId:h,className:`plugins-tabs`,onSelect:e.onSelect})}var h;function g(){return(g=e((()=>{d(),s(),h=`plugins-hub-panel`})))()}function _(e){return n`
    <section
      class="content-header content-header--settings content-header--page hub-page-header plugins-hub-header"
    >
      <div class="hub-page-header__title">
        <h1 class="page-title">${r(`plugins`)}</h1>
        <div class="page-subtitle">
          ${i(`plugins`)} ${l(v)}
        </div>
      </div>
      <div class="hub-page-header__tabs">
        ${m({active:e.active,onSelect:e.onSelect})}
      </div>
    </section>
  `}var v;function y(){return(y=e((()=>{t(),a(),c(),g(),v=`https://docs.openclaw.ai/plugins/manage-plugins`})))()}export{f as a,g as i,_ as n,h as r,y as t};
//# sourceMappingURL=plugins-hub-header-CQfPdD_h.js.map