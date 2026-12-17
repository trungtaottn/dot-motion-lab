/* Builders that register catalog data (including foundations) run before indexing.
   Only render the other views on first use; the Node export still runs every initializer. */
const viewBuilders={
  components:[buildEffects,plannedBuild], 'app-ui':[appUiBuild], blocks:[blocksBuild],
  ux:[uxInit], templates:[genBuild], guide:[guideBuild], diagrams:[dgBuild],
  motion:[moBuild,moBuild2], video:[vidBuild,akvBuild],
};
const mountedViews=new Set();
function mountView(view){
  if(mountedViews.has(view))return;
  const root=document.getElementById(view);
  if((view==='components'||view==='ux'||view==='templates')&&!document.getElementById('uicss')){
    const css=document.createElement('style');
    css.id='uicss';
    css.textContent=uicCss();
    document.head.appendChild(css);
  }
  if(view==='app-ui')buildStaticPreviews(root);
  for(const render of viewBuilders[view]||[])render();
  if(view==='blocks'||view==='app-ui'){
    if(view==='blocks')buildStaticPreviews(root);
    bizBuild(view);
    root.querySelectorAll('[data-copyblk]').forEach(b=>{
      const x=document.createElement('button');
      x.className='peek';x.dataset.peek='';x.textContent='Xem code';b.after(x);
    });
  }
  navTagCards(view);
  const results=root.querySelector('#uxRes,#tpList,#gdList');
  if(results)new MutationObserver(()=>{
    navTagCards(view);
    if(view===navView())navRefresh(view);
  }).observe(results,{childList:true});
  mountedViews.add(view);
}
function bootPage(init){
  const st=document.createElement('style');st.textContent=FD2CSS+MOCSS2+PLNCSS;document.head.appendChild(st);
  const deferred=new Set(Object.values(viewBuilders).flat());
  init.forEach(n=>{if(!deferred.has(window[n]))window[n]()});
  const catalog=buildCatalog();
  window.REFMISS=resolveRefs(catalog);
  navInit(catalog.counts);
}
