/* Berryboo — animations
   - efek muncul saat scroll (termasuk konten yang dibuat JS, mis. kartu produk / filter)
   - transisi saat pindah halaman
   - progress bar scroll + bayangan header
   Tidak jalan jika perangkat memakai "reduce motion" (class "anim" tidak dipasang). */
(function(){
  const root=document.documentElement;
  if(!root.classList.contains("anim"))return;

  /* ---------- 1. Daftar elemen yang di-reveal ---------- */
  // [selector, arah/efek]
  const TARGETS=[
    [".hero-copy > *",""],
    [".hero-visual",""],
    [".benefits > div",""],
    [".page-hero > *",""],
    [".section-heading",""],
    [".sub-heading",""],
    [".coupon-card",""],
    [".promise-intro > *",""],
    [".promise-card",""],
    [".harvest-copy > *",""],
    [".harvest-video-wrap",""],
    [".product-card",""],
    [".category-card",""],
    [".promo-banner",""],
    [".about-layout > :not(img)",""],
    [".about-band-inner > *",""],
    [".value-card",""],
    [".steps-grid > *",""],
    [".offer-list > *",""],
    [".about-offer-grid > *",""],
    [".how-steps > *",""],
    [".promo-terms > *",""],
    [".article-card",""],
    [".journal-featured",""],
    [".journal-filters",""],
    [".contact-card",""],
    [".cart-section",""],
    [".checkout-form",""],
    [".checkout-summary",""],
    [".bestseller-cta",""],
    [".menu-filter-section",""],
    [".success-page > *",""],
    [".footer-about",""],
    [".footer-column",""]
  ];
  const selector=TARGETS.map(t=>t[0]).join(",");

  /* ---------- 2. Observer ---------- */
  const reduced=!("IntersectionObserver" in window);
  const io=reduced?null:new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>
      a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
    visible.forEach((entry,i)=>{
      const el=entry.target;io.unobserve(el);
      el.style.transitionDelay=Math.min(i,4)*70+"ms";
      requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("is-in")));
      // setelah selesai, lepas class supaya hover/transform asli elemen tidak bentrok
      const done=()=>{el.classList.remove("reveal","is-in");el.style.transitionDelay="";};
      el.addEventListener("transitionend",function h(ev){if(ev.propertyName==="opacity"){el.removeEventListener("transitionend",h);done();}});
      setTimeout(done,2600);
    });
  },{threshold:.08,rootMargin:"0px 0px -4% 0px"});

  function effectFor(el){
    for(const [sel,fx] of TARGETS){if(el.matches(sel))return fx;}
    return "";
  }
  function scan(scope){
    if(reduced)return;
    (scope||document).querySelectorAll(selector).forEach(el=>{
      if(el.dataset.revealed)return;
      el.dataset.revealed="1";
      // jangan animasi ulang isi keranjang yang sering di-render ulang
      if(el.closest("#cart-items,#cart-summary,#checkout-items,#checkout-total"))return;
      const fx=effectFor(el);
      el.classList.add("reveal");if(fx)el.classList.add(fx);
      io.observe(el);
    });
  }
  scan();

  // konten yang dibuat lewat JS (produk, filter shop, journal, dll.)
  let queued=false;
  new MutationObserver(()=>{
    if(queued)return;queued=true;
    requestAnimationFrame(()=>{queued=false;scan();});
  }).observe(document.body,{childList:true,subtree:true});

  /* ---------- 3. Header & progress bar ---------- */
  const header=document.querySelector(".site-header");
  const bar=document.createElement("div");bar.className="scroll-progress";document.body.appendChild(bar);
  let ticking=false;
  function onScroll(){
    const y=window.scrollY||0,max=document.documentElement.scrollHeight-window.innerHeight;
    if(header)header.classList.toggle("scrolled",y>30);
    bar.style.transform="scaleX("+(max>0?Math.min(1,y/max):0)+")";
    ticking=false;
  }
  window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
  window.addEventListener("resize",onScroll);
  onScroll();

  /* ---------- 4. Transisi pindah halaman (fade lembut) ---------- */
  document.addEventListener("click",e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest("a[href]");
    if(!a||a.target==="_blank"||a.hasAttribute("download"))return;
    const href=a.getAttribute("href");
    if(!href||href.startsWith("#")||/^(mailto:|tel:|javascript:)/i.test(href))return;
    let url;try{url=new URL(a.href,location.href);}catch{return;}
    if(url.origin!==location.origin&&url.protocol!=="file:")return;
    if(url.protocol==="file:"&&url.pathname.replace(/[^/]*$/,"")!==location.pathname.replace(/[^/]*$/,""))return;
    if(url.pathname===location.pathname&&url.search===location.search&&url.hash)return; // anchor di halaman yang sama
    e.preventDefault();
    root.classList.add("leaving");
    setTimeout(()=>{location.href=a.href;},360);
  });
  // tombol Back / bfcache: pastikan tirai tertutup tidak "nyangkut"
  window.addEventListener("pageshow",e=>{if(e.persisted)root.classList.remove("leaving");});

  /* ---------- 5. Bag bounce saat Add to Bag ---------- */
  const bag=document.querySelector(".bag-link");
  if(typeof window.addToCart==="function"&&bag){
    const original=window.addToCart;
    window.addToCart=function(){
      const r=original.apply(this,arguments);
      bag.classList.remove("bump");void bag.offsetWidth;bag.classList.add("bump");
      setTimeout(()=>bag.classList.remove("bump"),700);
      return r;
    };
  }
})();
