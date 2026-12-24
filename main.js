(() => {
  const WHATSAPP = "213557255793";
  const DEFAULT_LANG = "fr";
  const getLang = () => localStorage.getItem("dollyskin-language") || DEFAULT_LANG;
  const t = (key) => (window.DOLLY_TRANSLATIONS[getLang()] || window.DOLLY_TRANSLATIONS.fr)[key] || key;
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = value => new Intl.NumberFormat(getLang()==="fr"?"fr-FR":getLang()==="ar"?"ar-DZ":"en-US").format(value) + " DA";
  const langText = value => value?.[getLang()] || value?.fr || "";
  async function loadProducts(){ const r=await fetch("data/products.json"); if(!r.ok) throw new Error("Could not load products.json"); return r.json(); }
  function applyLanguage(lang){
    const safe = ["fr","en","ar"].includes(lang) ? lang : DEFAULT_LANG;
    localStorage.setItem("dollyskin-language",safe);
    document.documentElement.lang=safe; document.documentElement.dir=safe==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n; if(t(key)) el.innerHTML=t(key);});
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
    const select=document.getElementById("languageSelect"); if(select) select.value=safe;
    document.title = document.title.replace(/Accueil|Home|الرئيسية/,"Dolly Skin");
  }
  function productCard(p){
    const badges = `${p.new?`<span class="badge">${t("new")}</span>`:""}${p.popular?`<span class="badge badge-soft">${t("popular")}</span>`:""}`;
    return `<article class="product-card"><a class="product-image" href="product.html?id=${encodeURIComponent(p.id)}"><img loading="lazy" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}"><span class="product-badges">${badges}</span></a><div class="product-info"><p class="product-brand">${escapeHTML(p.brand)}</p><a class="product-name" href="product.html?id=${encodeURIComponent(p.id)}">${escapeHTML(p.name)}</a><div class="product-card-bottom"><strong>${money(p.price)}</strong><a class="quick-view" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${t("details")}">↗</a></div></div></article>`;
  }
  function initHeader(){
    const toggle=document.getElementById("menuToggle"), nav=document.getElementById("mobileNav");
    if(toggle&&nav) toggle.addEventListener("click",()=>nav.classList.toggle("open"));
    const sel=document.getElementById("languageSelect");
    if(sel) sel.addEventListener("change",()=>{applyLanguage(sel.value); if(document.getElementById("allProducts")) initShop(); if(document.getElementById("productDetail")) initProductPage();});
    const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
  }
  async function initHome(){
    const products=await loadProducts();
    const fresh=document.getElementById("newProducts"), popular=document.getElementById("popularProducts");
    if(fresh) fresh.innerHTML=products.filter(p=>p.new).slice(0,4).map(productCard).join("");
    if(popular) popular.innerHTML=products.filter(p=>p.popular).slice(0,4).map(productCard).join("");
  }
  async function initShop(){
    const products=await loadProducts();
    const ids=["searchInput","categoryFilter","originFilter","brandFilter","typeFilter","maxPrice","sortFilter"];
    const els=Object.fromEntries(ids.map(id=>[id,document.getElementById(id)]));
    if(!els.searchInput) return;
    const params=new URLSearchParams(location.search);
    if(params.get("category")) els.categoryFilter.value=params.get("category");
    const brands=[...new Set(products.map(p=>p.brand))].sort();
    els.brandFilter.innerHTML=`<option value="">${t("allBrands")}</option>`+brands.map(b=>`<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`).join("");
    const types=[...new Set(products.map(p=>p.type))];
    const typeNames={sensitive:{fr:"Sensible",en:"Sensitive",ar:"حساسة"},all:{fr:"Tous types",en:"All types",ar:"جميع الأنواع"},dry:{fr:"Sec / sèche",en:"Dry",ar:"جاف"}};
    els.typeFilter.innerHTML=`<option value="">${t("allTypes")}</option>`+types.map(v=>`<option value="${v}">${typeNames[v]?.[getLang()]||v}</option>`).join("");
    const render=()=>{
      let list=products.filter(p=>{
        const q=els.searchInput.value.trim().toLowerCase();
        const matchText=!q||`${p.name} ${p.brand}`.toLowerCase().includes(q);
        return matchText&&(!els.categoryFilter.value||p.category===els.categoryFilter.value)&&(!els.originFilter.value||p.origin===els.originFilter.value)&&(!els.brandFilter.value||p.brand===els.brandFilter.value)&&(!els.typeFilter.value||p.type===els.typeFilter.value)&&(!els.maxPrice.value||p.price<=Number(els.maxPrice.value));
      });
      if(els.sortFilter.value==="price-asc") list.sort((a,b)=>a.price-b.price);
      if(els.sortFilter.value==="price-desc") list.sort((a,b)=>b.price-a.price);
      if(els.sortFilter.value==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
      document.getElementById("allProducts").innerHTML=list.map(productCard).join("");
      document.getElementById("resultCount").textContent=`${list.length} ${t("results")}`;
      document.getElementById("emptyState").hidden=list.length!==0;
    };
    ids.forEach(id=>els[id].addEventListener("input",render));
    els.categoryFilter.addEventListener("change",render); els.originFilter.addEventListener("change",render); els.brandFilter.addEventListener("change",render); els.typeFilter.addEventListener("change",render); els.sortFilter.addEventListener("change",render);
    document.getElementById("clearFilters").addEventListener("click",()=>{ids.forEach(id=>{if(id==="sortFilter")els[id].value="featured";else els[id].value="";});render();});
    render();
  }
  async function initProductPage(){
    const root=document.getElementById("productDetail"); if(!root)return;
    const products=await loadProducts(), p=products.find(x=>x.id===new URLSearchParams(location.search).get("id"));
    if(!p){root.innerHTML=`<div class="not-found"><h1>${t("notFound")}</h1><a class="button button-dark" href="products.html">${t("backToShop")}</a></div>`;return;}
    document.getElementById("crumbProduct").textContent=p.name;
    const typeKey=p.category==="hair"?"hairType":"skinType";
    const typeValue=langText(p[typeKey]);
    const origin=p.origin==="korean"?t("korean"):t("european");
    const msg=`${t("whatsappMessage")}\\n${p.name} (${p.brand})\\n${t("price")}: ${money(p.price)}\\n${t("quantity")}: 1`;
    const wa=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    root.innerHTML=`<div class="detail-image"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}"><span class="demo-pill">${t("demo")}</span></div><div class="detail-copy"><p class="product-brand">${escapeHTML(p.brand)} · ${origin}</p><h1>${escapeHTML(p.name)}</h1><p class="detail-price">${money(p.price)}</p><p class="detail-description">${escapeHTML(langText(p.description))}</p><div class="availability"><span class="${p.available?"dot":"dot dot-off"}"></span>${p.available?t("available"):t("unavailable")}</div><a class="button button-whatsapp ${p.available?"":"disabled"}" href="${p.available?wa:"#"}" ${p.available?'target="_blank" rel="noopener" aria-label="'+t("orderWhatsApp")+'"':'aria-disabled="true"'}>◉ ${t("orderWhatsApp")}</a><p class="demo-caption">${t("demoPrice")}: ${t("demoNotice")}</p><div class="detail-accordions"><section><h2>${t("description")}</h2><p>${escapeHTML(langText(p.description))}</p></section><section><h2>${t("ingredients")}</h2><p>${escapeHTML(langText(p.ingredients))}</p></section><section><h2>${t("usage")}</h2><p>${escapeHTML(langText(p.usage))}</p></section><section><h2>${t(typeKey)}</h2><p>${escapeHTML(typeValue||"—")}</p></section></div><a class="text-link back-link" href="products.html">← ${t("backToShop")}</a></div>`;
  }
  document.addEventListener("DOMContentLoaded",()=>{
    applyLanguage(getLang()); initHeader();
    if(document.getElementById("newProducts")) initHome().catch(console.error);
    if(document.getElementById("allProducts")) initShop().catch(console.error);
    if(document.getElementById("productDetail")) initProductPage().catch(console.error);
  });
})();