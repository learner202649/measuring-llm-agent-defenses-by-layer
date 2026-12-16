import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{G as t,K as n,Y as r}from"./lit-runtime-CHxyeUhy.js";import{cn as i,rn as a}from"./control-ui-core-BgobXtG8.js";function o(e){return r`
    <div class="cron-table__footer">
      <span class="muted">
        ${i(`cron.list.shownOf`,{shown:String(e.jobsShown),total:String(Math.max(e.jobsTotal,e.jobsShown))})}
      </span>
      ${e.hasMore?r`
            <button
              class="btn btn--sm cron-load-more"
              ?disabled=${e.loading||e.loadingMore}
              @click=${e.onLoadMore}
            >
              ${e.loadingMore?i(`cron.list.loading`):i(`cron.list.loadMore`)}
            </button>
          `:n}
    </div>
  `}function s(){return(s=e((()=>{t(),a()})))()}export{o as n,s as t};
//# sourceMappingURL=cron-jobs-pagination-BsW21zcd.js.map