(() => {
  const seeds = [
    {id:"genesis-01",name:"El Umbral",family:"Génesis",rarity:"Origen",subtitle:"El primer gesto antes de toda forma.",description:"Una presencia primordial que representa el instante en que una posibilidad comienza a existir. Esta pieza es una exploración artística provisional para probar la experiencia de Génesis; no es nombre ni arte oficial aprobado.",depth:"Origen",edition:"01 / 33",kind:"genesis",featured:0,tag:"CONCEPTO",status:"CONCEPTO VISUAL"},
    {id:"tierra-01",name:"Cimiento Silencioso",family:"Tierra",rarity:"Velo",subtitle:"La calma que sostiene lo que todavía no existe.",description:"Una forma mineral nacida de la quietud. Cimiento Silencioso representa la fuerza discreta de aquello que permanece, sostiene y permite que algo nuevo encuentre su lugar.",depth:"Velo",edition:"01 / 33",kind:"earth",featured:1,tag:"MODELO 3D",status:"MODELO DE REFERENCIA"},
    {id:"agua-01",name:"Memoria de Marea",family:"Agua",rarity:"Eco",subtitle:"Todo lo que fluye deja una forma.",description:"Pieza conceptual de la familia Agua. La materia conserva huellas, cambia de estado y vuelve a encontrarse.",depth:"Eco",edition:"01 / 33",kind:"water",featured:2,tag:"MOCKUP",status:"ARTE CONCEPTUAL"},
    {id:"aire-01",name:"Aliento Suspendido",family:"Aire",rarity:"Patrón",subtitle:"La forma invisible de lo que conecta.",description:"Pieza conceptual de la familia Aire. Un espacio entre fuerzas, una estructura que solo se revela cuando algo se mueve.",depth:"Patrón",edition:"01 / 33",kind:"air",featured:3,tag:"MOCKUP",status:"ARTE CONCEPTUAL"},
    {id:"fuego-01",name:"Pulso Latente",family:"Fuego",rarity:"Puerta",subtitle:"La transformación empieza en silencio.",description:"Pieza conceptual de la familia Fuego. Una energía contenida, una materia que guarda la posibilidad del cambio.",depth:"Puerta",edition:"01 / 33",kind:"fire",featured:4,tag:"MOCKUP",status:"ARTE CONCEPTUAL"},
    {id:"eter-01",name:"Resonancia Primera",family:"Éter",rarity:"Origen",subtitle:"Lo que une sin ocupar espacio.",description:"Pieza conceptual de la familia Éter. Una presencia sutil que enlaza las formas sin pertenecer del todo a ninguna.",depth:"Origen",edition:"01 / 33",kind:"ether",featured:5,tag:"MOCKUP",status:"ARTE CONCEPTUAL"},
    {id:"tierra-02",name:"Raíz de Horizonte",family:"Tierra",rarity:"Eco",subtitle:"Una dirección que nace desde adentro.",description:"Mockup de catálogo para probar navegación, búsqueda y ficha de detalle. Nombre, arte y disponibilidad pendientes de canon.",depth:"Eco",edition:"02 / 33",kind:"earth",featured:6,tag:"MOCKUP",status:"ARTE CONCEPTUAL"},
    {id:"genesis-02",name:"La Primera Quietud",family:"Génesis",rarity:"Origen",subtitle:"Antes de nombrar, escuchar.",description:"Segundo concepto de exploración para validar la familia Génesis. No representa una Semilla oficial ni una decisión de nomenclatura.",depth:"Origen",edition:"02 / 33",kind:"genesis",featured:7,tag:"CONCEPTO",status:"CONCEPTO VISUAL"}
  ];
  const $ = (s,root=document) => root.querySelector(s);
  const $$ = (s,root=document) => [...root.querySelectorAll(s)];
  const grid=$("#productGrid"), search=$("#searchInput"), pills=$("#filterPills"), detail=$("#detailBackdrop");
  let view="market", family="all", rarity="all", selected=null, toastTimer;
  const readSet=(key)=>{try{return new Set(JSON.parse(localStorage.getItem(key)||"[]"))}catch{return new Set()}};
  let owned=readSet("sod-demo-owned"), favorites=readSet("sod-demo-favorites");
  const persist=()=>{localStorage.setItem("sod-demo-owned",JSON.stringify([...owned]));localStorage.setItem("sod-demo-favorites",JSON.stringify([...favorites]));};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function art(seed){return seed.kind==="earth"&&seed.id==="tierra-01"?'<img src="./assets/cimiento-poster.webp" alt="" loading="lazy">':`<div class="art-abstract ${seed.kind}"></div>`;}
  function render(){
    let list=seeds.filter(s=>(view!=="treasures"||owned.has(s.id))&&(family==="all"||s.family===family)&&(rarity==="all"||s.rarity===rarity));
    const q=search.value.trim().toLocaleLowerCase("es");
    if(q)list=list.filter(s=>[s.name,s.family,s.rarity,s.subtitle].join(" ").toLocaleLowerCase("es").includes(q));
    const sort=$("#sortSelect").value;
    if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"es"));
    if(sort==="family")list.sort((a,b)=>a.family.localeCompare(b.family,"es"));
    if(sort==="featured")list.sort((a,b)=>a.featured-b.featured);
    $("#catalogTitle").innerHTML=view==="treasures"?'Mis Tesoros <span>· colección demo</span>':'Semillas <span>· '+list.length+'</span>';
    $("#resultCount").textContent="· "+list.length;
    $("#treasureCount").textContent=owned.size;
    grid.innerHTML=list.map(s=>`<article class="product-card" data-id="${s.id}" tabindex="0" role="button" aria-label="Ver ${esc(s.name)}">
      <div class="card-art">${art(s)}<span class="card-badge">${esc(s.tag)}</span><button class="card-heart ${favorites.has(s.id)?"saved":""}" data-fav="${s.id}" aria-label="Guardar favorito">${favorites.has(s.id)?"♥":"♡"}</button><span class="card-visual-index">SØD · ${s.family.toUpperCase()}</span></div>
      <div class="card-content"><div class="card-meta"><span><i class="rarity-dot"></i>${s.rarity.toUpperCase()}</span><span>${owned.has(s.id)?"EN TESOROS":"EXPLORAR"}</span></div><h3>${esc(s.name)}</h3><p>${esc(s.subtitle)}</p><div class="card-bottom"><span class="card-family">${s.family} · ${s.edition}</span><span class="card-open">↗</span></div></div></article>`).join("");
    $("#emptyState").classList.toggle("hidden",list.length>0);
    grid.classList.toggle("hidden",list.length===0);
    $$(".rail-link[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  }
  function notify(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2500);}
  function openDetail(id){selected=seeds.find(s=>s.id===id);if(!selected)return;
    $("#detailFamily").textContent="FAMILIA · "+selected.family.toUpperCase();
    $("#detailRarity").textContent=selected.rarity.toUpperCase();$("#detailName").textContent=selected.name;
    $("#detailSubtitle").textContent=selected.subtitle;$("#detailDescription").textContent=selected.description;
    $("#detailSpecFamily").textContent=selected.family;$("#detailDepth").textContent=selected.depth;$("#detailEdition").textContent=selected.edition;
    $("#detailStatus").textContent=selected.status;$("#detailOwner").textContent=owned.has(id)?"GUARDADA EN MOCKUP":"NO VERIFICADA";
    $("#acquireBtn").innerHTML=owned.has(id)?'Quitar de Tesoros <span>↗</span>':'Incorporar a Tesoros <span>↗</span>';
    $("#favoriteBtn").textContent=favorites.has(id)?"♥":"♡";
    $("#genesisRender").classList.toggle("hidden",selected.kind!=="genesis");
    $("#viewerWrap").classList.toggle("hidden",selected.id!=="tierra-01");
    $("#detailVisual").style.background=selected.kind==="genesis"?"radial-gradient(ellipse at 50% 47%,rgba(139,127,94,.2),transparent 53%),linear-gradient(145deg,#252720,#0b1113)":"";
    detail.classList.add("open");detail.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#closeDetail").focus();
  }
  function closeDetail(){detail.classList.remove("open");detail.setAttribute("aria-hidden","true");document.body.style.overflow="";}
  grid.addEventListener("click",e=>{const fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();const id=fav.dataset.fav;favorites.has(id)?favorites.delete(id):favorites.add(id);persist();render();return;}const card=e.target.closest("[data-id]");if(card)openDetail(card.dataset.id);});
  grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-id]")){e.preventDefault();openDetail(e.target.dataset.id);}});
  $("#closeDetail").addEventListener("click",closeDetail);detail.addEventListener("click",e=>{if(e.target===detail)closeDetail();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&detail.classList.contains("open"))closeDetail();});
  $("#acquireBtn").addEventListener("click",()=>{if(!selected)return;owned.has(selected.id)?owned.delete(selected.id):owned.add(selected.id);persist();$("#detailOwner").textContent=owned.has(selected.id)?"GUARDADA EN MOCKUP":"NO VERIFICADA";$("#acquireBtn").innerHTML=owned.has(selected.id)?'Quitar de Tesoros <span>↗</span>':'Incorporar a Tesoros <span>↗</span>';$("#treasureCount").textContent=owned.size;notify(owned.has(selected.id)?"Semilla agregada a Tesoros (demo).":"Semilla quitada de Tesoros (demo).");render();});
  $("#favoriteBtn").addEventListener("click",()=>{if(!selected)return;favorites.has(selected.id)?favorites.delete(selected.id):favorites.add(selected.id);persist();$("#favoriteBtn").textContent=favorites.has(selected.id)?"♥":"♡";render();});
  $$(".rail-link[data-view]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.view;family="all";rarity="all";search.value="";$$(".pill").forEach(p=>p.classList.toggle("selected",p.dataset.rarity==="all"));render();}));
  $$("[data-filter-family]").forEach(b=>b.addEventListener("click",()=>{view="market";family=b.dataset.filterFamily;render();$("#catalog").scrollIntoView({behavior:"smooth"});}));
  pills.addEventListener("click",e=>{const p=e.target.closest("[data-rarity]");if(!p)return;rarity=p.dataset.rarity;$$(".pill").forEach(x=>x.classList.toggle("selected",x===p));render();});
  search.addEventListener("input",render);$("#sortSelect").addEventListener("change",render);
  $("#clearFilters").addEventListener("click",()=>{family="all";rarity="all";search.value="";$$(".pill").forEach(p=>p.classList.toggle("selected",p.dataset.rarity==="all"));render();});
  $("#exploreBtn").addEventListener("click",()=>$("#catalog").scrollIntoView({behavior:"smooth"}));
  $("#searchToggle").addEventListener("click",()=>{search.focus();$("#catalog").scrollIntoView({behavior:"smooth"});});
  $("#filterToggle").addEventListener("click",()=>pills.classList.toggle("expanded"));
  $("#profileBtn").addEventListener("click",()=>notify("Perfil de explorador · datos de demostración."));
  const featuredSeed=$("#featuredSeed");
  featuredSeed.addEventListener("click",()=>openDetail("tierra-01"));
  featuredSeed.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openDetail("tierra-01");}});
  render();
})();