const CART_KEY = "berryboo_cart";
const money = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
const moneyShort = value => `${Math.round(value/1000)}K`;
const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } };
const saveCart = cart => { localStorage.setItem(CART_KEY,JSON.stringify(cart)); updateCartCount(); };
function updateCartCount(){const count=getCart().reduce((sum,item)=>sum+item.qty,0);document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count);}
function addToCart(id){const cart=getCart(),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart(cart);showToast("Ditambahkan ke tas ♡");}
function showToast(message){let toast=document.querySelector(".toast");if(!toast){toast=document.createElement("div");toast.className="toast";document.body.appendChild(toast);}toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800);}
const salePct=p=>p.oldPrice&&p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0;
const saleBadge=p=>salePct(p)?`<span class="sale-badge">−${salePct(p)}%</span>`:"";
const stockHTML=id=>{const st=typeof stockOf==="function"?stockOf(id):"ready";return st==="out"?'<span class="stock-note stock-out">Stok habis</span>':st==="low"?'<span class="stock-note stock-low">Stok terbatas</span>':'<span class="stock-note stock-ready">Stok tersedia</span>';};
const addBtn=p=>(typeof stockOf==="function"&&stockOf(p.id)==="out")?`<button class="add-button" type="button" disabled aria-label="${p.name} habis">×</button>`:`<button class="add-button" type="button" aria-label="Tambah ${p.name} ke tas" onclick="addToCart('${p.id}')">+</button>`;
const priceHTML=p=>salePct(p)?`<span class="price-wrap"><strong class="product-price-short">${moneyShort(p.price)}</strong><s class="product-old-price">${moneyShort(p.oldPrice)}</s></span>`:`<strong class="product-price-short">${moneyShort(p.price)}</strong>`;
const PROMO_KEY="berryboo_promo";
const getPromoCode=()=>{try{return localStorage.getItem(PROMO_KEY)||"";}catch{return "";}};
function calcTotals(rows){const subtotal=rows.reduce((s,x)=>s+x.product.price*x.qty,0);let code=getPromoCode().toUpperCase(),promo=PROMO_CODES[code],discount=0;if(promo&&subtotal>=promo.min){discount=promo.type==="percent"?Math.round(subtotal*promo.value/100):Math.min(promo.value,subtotal);}else{promo=null;code="";}return{subtotal,discount,total:subtotal-discount,code,promo,freeDelivery:subtotal>=FREE_DELIVERY_MIN,remaining:Math.max(0,FREE_DELIVERY_MIN-subtotal)};}
function applyPromo(e){e.preventDefault();const input=document.getElementById("promo-input"),msg=document.getElementById("promo-msg"),code=(input.value||"").trim().toUpperCase();if(!code)return;const promo=PROMO_CODES[code],sub=calcTotals(cartRows()).subtotal;msg.className="promo-msg error";if(!promo){msg.textContent="Kode tidak valid. Periksa kembali penulisannya.";return;}if(sub<promo.min){msg.textContent=`Tambah belanja ${money(promo.min-sub)} lagi untuk memakai ${code} (minimal ${money(promo.min)}).`;return;}try{localStorage.setItem(PROMO_KEY,code);}catch{}renderCart();showToast(`Kode ${code} berhasil dipakai ♡`);}
function removePromo(){try{localStorage.removeItem(PROMO_KEY);}catch{}renderCart();}
function copyCode(code){const done=()=>showToast(`Kode ${code} disalin ♡`);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(done,done);}else{const t=document.createElement("textarea");t.value=code;document.body.appendChild(t);t.select();try{document.execCommand("copy");}catch{}t.remove();done();}}
function productCard(p){return `<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag||""}</span>${saleBadge(p)}${addBtn(p)}</div><div class="product-info"><small>${catLabel(p.category).toUpperCase()}</small><div class="product-title-row"><h3>${p.name}</h3>${priceHTML(p)}</div><p>${p.description}</p><div class="product-meta"><span class="product-size">${p.size}</span>${stockHTML(p.id)}</div></div></article>`;}
function renderProducts(target,items){const el=document.getElementById(target);if(el)el.innerHTML=items.map(productCard).join("")||'<p class="muted">Produk tidak ditemukan. Coba kata kunci lain.</p>';}
function initShop(){
  const grid=document.getElementById("all-products");if(!grid)return;
  const tabs=document.getElementById("category-tabs");
  const countLabel=document.getElementById("menu-count");
  const noProducts=document.getElementById("no-products");
  const search=document.getElementById("product-search");
  if(!tabs||!countLabel||!noProducts||!search)return;
  const categories=["All",...new Set(PRODUCTS.map(p=>p.category))];
  const categoryCounts=category=>category==="All"?PRODUCTS.length:PRODUCTS.filter(p=>p.category===category).length;
  let activeCategory="All";const params=new URLSearchParams(location.search),requestedCategory=params.get("category");
  if(requestedCategory&&categories.includes(requestedCategory))activeCategory=requestedCategory;
  function renderTabs(){tabs.innerHTML=categories.map(category=>{const active=category===activeCategory;return `<button class="category-tab${active?" active":""}" type="button" data-category="${category}" aria-pressed="${active}"><span>${category==="All"?"Semua":catLabel(category)}</span><span class="tab-count">(${categoryCounts(category)})</span></button>`;}).join("");}
  function renderMenu(){
    const query=search.value.trim().toLowerCase();
    const filtered=PRODUCTS.filter(product=>(activeCategory==="All"||product.category===activeCategory)&&(product.name.toLowerCase().includes(query)||catLabel(product.category).toLowerCase().includes(query)||product.category.toLowerCase().includes(query)||product.description.toLowerCase().includes(query)));
    grid.innerHTML=filtered.map(product=>`<article class="product-card menu-product-card"><div class="product-image menu-product-image"><img src="${product.image}" alt="Foto ${product.name}" loading="lazy"><span class="menu-product-category">${catLabel(product.category)}</span>${saleBadge(product)}${addBtn(product)}</div><div class="product-info menu-product-info"><small>${catLabel(product.category).toUpperCase()}</small><div class="product-title-row"><h3>${product.name}</h3>${priceHTML(product)}</div><p>${product.description}</p><div class="product-meta"><span class="product-size">${product.size}</span>${stockHTML(product.id)}</div></div></article>`).join("");
    noProducts.hidden=filtered.length!==0;
    countLabel.textContent=query
      ? `Menampilkan ${filtered.length} buah yang cocok`
      : `Menampilkan ${filtered.length} dari ${categoryCounts(activeCategory)} ${activeCategory==="All"?"produk":catLabel(activeCategory).toLowerCase()}`;
  }
  tabs.addEventListener("click",event=>{const button=event.target.closest("[data-category]");if(!button)return;activeCategory=button.dataset.category;renderTabs();renderMenu();});
  search.addEventListener("input",renderMenu);renderTabs();renderMenu();
}
function cartRows(){return getCart().map(item=>({...item,product:PRODUCTS.find(p=>p.id===item.id)})).filter(x=>x.product);}
function renderCart(){const target=document.getElementById("cart-items");if(!target)return;const rows=cartRows();if(!rows.length){target.innerHTML='<div class="empty-state"><span>♡</span><h2>Tas kamu masih kosong, yuk isi dengan buah segar.</h2><a class="button button-primary" href="shop.html">Lihat buah →</a></div>';document.getElementById("cart-summary").innerHTML="";return;}
target.innerHTML=rows.map(({product:p,qty})=>`<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div class="cart-product"><b>${p.name}</b><small>${p.size} · ${money(p.price)}</small></div><div class="quantity"><button onclick="changeQty('${p.id}',-1)">−</button><span>${qty}</span><button onclick="changeQty('${p.id}',1)">+</button></div><b class="line-total">${money(p.price*qty)}</b><button class="remove-button" onclick="removeItem('${p.id}')" aria-label="Hapus ${p.name}">×</button></div>`).join("");
const t=calcTotals(rows);const pct=Math.min(100,Math.round(t.subtotal/FREE_DELIVERY_MIN*100));
const promoBox=t.code?`<section class="promo-applied"><span>✓ <b>${t.code}</b> terpakai · ${t.promo.label}</span><button type="button" onclick="removePromo()">Hapus</button></section>`:`<form class="promo-form" onsubmit="applyPromo(event)"><input id="promo-input" type="text" placeholder="Kode promo" autocomplete="off" aria-label="Kode promo"><button class="button button-primary" type="submit">Pakai</button></form><p id="promo-msg" class="promo-msg" role="status"></p><a class="promo-link" href="promo.html">Lihat promo yang tersedia →</a>`;
document.getElementById("cart-summary").innerHTML=`<section class="delivery-progress"><p>${t.freeDelivery?"Kamu mendapat <b>gratis ongkir</b> ♡":`Tambah <b>${money(t.remaining)}</b> lagi untuk <b>gratis ongkir</b>`}</p><div class="progress-bar"><span style="width:${pct}%"></span></div></section><div><span>Subtotal</span><b>${money(t.subtotal)}</b></div>${t.discount?`<div class="summary-discount"><span>Promo ${t.code}</span><b>−${money(t.discount)}</b></div>`:""}<div><span>Ongkir</span><span>${t.freeDelivery?"Gratis · dikonfirmasi via WhatsApp":"Dikonfirmasi via WhatsApp"}</span></div><div class="summary-total"><b>Perkiraan total</b><strong>${money(t.total)}</strong></div>${promoBox}<a class="button button-primary full-button" href="checkout.html">Lanjut ke pembayaran →</a>`;}
function changeQty(id,delta){const cart=getCart(),item=cart.find(x=>x.id===id);if(item)item.qty+=delta;saveCart(cart.filter(x=>x.qty>0));renderCart();}
function removeItem(id){saveCart(getCart().filter(x=>x.id!==id));renderCart();}
function renderPembayaran(){const target=document.getElementById("checkout-items");if(!target)return;const rows=cartRows();if(!rows.length){target.innerHTML='<p class="muted">Tas kamu kosong. <a href="shop.html">Belanja buah</a>.</p>';document.querySelector("#checkout-form button[type=submit]").disabled=true;return;}target.innerHTML=rows.map(x=>`<div class="checkout-item"><span>${x.product.name} × ${x.qty}</span><b>${money(x.product.price*x.qty)}</b></div>`).join("");const t=calcTotals(rows);document.getElementById("checkout-total").innerHTML=`${t.discount?`<div class="checkout-item"><span>Promo ${t.code}</span><b>−${money(t.discount)}</b></div>`:""}<div class="summary-total"><b>Total</b><strong>${money(t.total)}</strong></div>${t.freeDelivery?'<p class="tiny muted">Gratis ongkir aktif ♡ (dikonfirmasi via WhatsApp)</p>':""}`;}

/* ===== Struk pembelian (receipt) ===== */
const RECEIPT_KEY="berryboo_last_receipt";
const clean=t=>String(t).replace(/\u00a0/g," ");
function makeOrderNo(d){const p=n=>String(n).padStart(2,"0");return `BB-${String(d.getFullYear()).slice(2)}${p(d.getMonth()+1)}${p(d.getDate())}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;}
function receiptDate(d){return new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Jakarta"}).format(d).replace(/\./g,":").replace(","," ·")+" WIB";}
function buildReceipt(rows,t,data){
  const now=new Date();
  return {no:makeOrderNo(now),date:receiptDate(now),customer:{name:data.name,phone:data.phone,address:data.address},payment:data.payment,notes:data.notes||"",
    items:rows.map(x=>({name:x.product.name,size:x.product.size,qty:x.qty,price:x.product.price})),
    subtotal:t.subtotal,discount:t.discount,code:t.code,freeDelivery:t.freeDelivery,total:t.total};
}
function receiptText(r){
  const W=32,line="-".repeat(W),dbl="=".repeat(W);
  const row=(l,v)=>{l=clean(l);v=clean(v);return l+" ".repeat(Math.max(1,W-l.length-v.length))+v;};
  const ctr=t=>" ".repeat(Math.max(0,Math.floor((W-t.length)/2)))+t;
  const out=[ctr("BERRYBOO"),ctr("Toko Buah Segar"),ctr("Sukoharjo, Jawa Tengah"),dbl,
    row("No. Pesanan",r.no),row("Tanggal",r.date.split(" · ")[0]),row("Jam",(r.date.split(" · ")[1]||"")),line,
    "Nama: "+r.customer.name,"WhatsApp: "+r.customer.phone,"Alamat: "+r.customer.address,line];
  r.items.forEach((it,i)=>{out.push(`${i+1}. ${it.name} (${it.size})`);out.push(row(`   ${it.qty} x ${money(it.price)}`,money(it.price*it.qty)));});
  out.push(line,row("Subtotal",money(r.subtotal)));
  if(r.discount)out.push(row(`Promo ${r.code}`,"-"+money(r.discount)));
  out.push(row("Ongkir",r.freeDelivery?"GRATIS":"via WhatsApp"),dbl,row("TOTAL",money(r.total)),dbl,
    "Pembayaran: "+r.payment);
  if(r.notes)out.push("Catatan: "+r.notes);
  out.push("Status: Menunggu konfirmasi","",ctr("Terima kasih sudah belanja!"),ctr("Pilihan segar, hari bahagia <3"));
  return out.join("\n");
}
function receiptMessage(r){
  return `Halo Berryboo! ♡\nSaya ingin memesan. Berikut struk pembelian saya:\n\n\`\`\`\n${receiptText(r)}\n\`\`\`\n\nMohon konfirmasi ketersediaan produk, ongkos kirim, dan detail pembayaran. Terima kasih!`;
}
const escHTML=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function receiptPaperHTML(r){
  const esc=escHTML;
  return `<div class="receipt-paper"><div class="receipt-head"><img src="assets/logo/berryboo-logo.svg" alt="Berryboo" width="180"><p>Toko Buah Segar · Sukoharjo, Jawa Tengah</p><h2>Struk Pembelian</h2></div>
  <dl class="receipt-meta"><div><dt>No. Pesanan</dt><dd>${esc(r.no)}</dd></div><div><dt>Tanggal</dt><dd>${esc(r.date)}</dd></div><div><dt>Nama</dt><dd>${esc(r.customer.name)}</dd></div><div><dt>WhatsApp</dt><dd>${esc(r.customer.phone)}</dd></div><div class="wide"><dt>Alamat</dt><dd>${esc(r.customer.address)}</dd></div></dl>
  <div class="receipt-items">${r.items.map(it=>`<div class="receipt-item"><span><b>${esc(it.name)}</b><small>${esc(it.size)} · ${it.qty} × ${money(it.price)}</small></span><b>${money(it.price*it.qty)}</b></div>`).join("")}</div>
  <div class="receipt-sum"><div><span>Subtotal</span><span>${money(r.subtotal)}</span></div>${r.discount?`<div><span>Promo ${esc(r.code)}</span><span>−${money(r.discount)}</span></div>`:""}<div><span>Ongkir</span><span>${r.freeDelivery?"Gratis":"Dikonfirmasi via WhatsApp"}</span></div><div class="receipt-total"><b>Total</b><strong>${money(r.total)}</strong></div></div>
  <p class="receipt-pay"><b>Pembayaran:</b> ${esc(r.payment)}${r.notes?`<br><b>Catatan:</b> ${esc(r.notes)}`:""}</p>
  <p class="receipt-status">Status: menunggu konfirmasi Berryboo ♡</p><p class="receipt-thanks">Terima kasih sudah berbelanja di Berryboo!</p></div>`;
}
const waUrl=r=>`https://wa.me/6281230894442?text=${encodeURIComponent(receiptMessage(r))}`;
function renderReceipt(){
  const box=document.getElementById("receipt");if(!box)return;
  let r=null;try{r=JSON.parse(localStorage.getItem(RECEIPT_KEY));}catch{}
  if(!r||!r.items){box.hidden=true;return;}
  box.hidden=false;
  box.innerHTML=`${receiptPaperHTML(r)}
  <div class="receipt-actions"><button type="button" class="button button-primary" onclick="window.print()">Cetak / Simpan PDF</button><button type="button" class="button button-ghost" id="receipt-resend">Kirim ulang struk ke WhatsApp</button></div>`;
  document.getElementById("receipt-resend").addEventListener("click",()=>window.open(waUrl(r),"_blank","noopener"));
}

/* ===== Pratinjau struk SEBELUM konfirmasi ke WhatsApp ===== */
function showReceiptPreview(receipt){
  const old=document.querySelector(".receipt-modal");if(old)old.remove();
  const modal=document.createElement("div");
  modal.className="receipt-modal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-label","Pratinjau struk pembelian");
  modal.innerHTML=`<div class="receipt-modal-backdrop" data-close></div>
  <div class="receipt-modal-body" tabindex="-1">
    <p class="receipt-modal-title">Cek struk kamu dulu ♡</p>
    <div class="receipt-printer"><span class="receipt-slot"></span>
      <div class="receipt-feed">${receiptPaperHTML(receipt)}</div>
    </div>
    <div class="receipt-modal-actions">
      <button type="button" class="button button-primary" id="receipt-confirm">Konfirmasi &amp; kirim ke WhatsApp <span>→</span></button>
      <button type="button" class="button button-ghost" data-close>← Ubah pesanan</button>
    </div>
    <p class="tiny muted receipt-modal-note">Pesanan belum terkirim. WhatsApp baru terbuka setelah kamu konfirmasi, dan kamu masih perlu menekan Kirim di sana.</p>
  </div>`;
  document.body.appendChild(modal);
  document.body.classList.add("modal-open");
  modal.querySelectorAll(".receipt-item").forEach((el,i)=>el.style.setProperty("--i",Math.min(i,8)));
  const body=modal.querySelector(".receipt-modal-body");
  requestAnimationFrame(()=>requestAnimationFrame(()=>{modal.classList.add("is-open");body.focus({preventScroll:true});}));
  const close=()=>{document.removeEventListener("keydown",onKey);modal.classList.remove("is-open");modal.classList.add("closing");setTimeout(()=>{modal.remove();document.body.classList.remove("modal-open");},350);};
  const onKey=e=>{if(e.key==="Escape")close();};
  document.addEventListener("keydown",onKey);
  modal.addEventListener("click",e=>{if(e.target.closest("[data-close]"))close();});
  const confirmBtn=modal.querySelector("#receipt-confirm");
  confirmBtn.addEventListener("click",()=>{
    if(confirmBtn.disabled)return;confirmBtn.disabled=true;
    try{localStorage.setItem("berryboo_last_order",JSON.stringify({data:{name:receipt.customer.name,phone:receipt.customer.phone,address:receipt.customer.address,notes:receipt.notes,payment:receipt.payment},total:receipt.total}));localStorage.setItem(RECEIPT_KEY,JSON.stringify(receipt));}catch{}
    window.open(waUrl(receipt),"_blank","noopener");
    try{localStorage.removeItem(CART_KEY);localStorage.removeItem(PROMO_KEY);}catch{}
    updateCartCount();
    modal.classList.remove("is-open");modal.classList.add("closing");
    setTimeout(()=>{window.location.href="success.html";},380);
  });
}
function initPembayaran(){const form=document.getElementById("checkout-form");if(!form)return;renderPembayaran();form.addEventListener("submit",e=>{e.preventDefault();const rows=cartRows();if(!rows.length){showToast("Tas belanja kamu kosong.");return;}const data=Object.fromEntries(new FormData(form).entries());const t=calcTotals(rows),receipt=buildReceipt(rows,t,data);showReceiptPreview(receipt);});}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();const home=document.getElementById("home-products");if(home)renderProducts("home-products",PRODUCTS.slice(0,3));initShop();renderCart();initPembayaran();renderReceipt();const hs=document.getElementById("home-sale");if(hs)renderProducts("home-sale",PRODUCTS.filter(p=>salePct(p)>0).slice(0,4));const sg=document.getElementById("sale-grid");if(sg)renderProducts("sale-grid",PRODUCTS.filter(p=>salePct(p)>0));document.addEventListener("click",e=>{const b=e.target.closest("[data-copy]");if(b)copyCode(b.dataset.copy);});const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");if(toggle&&nav)toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open);});});
function renderTestimonials(){
  const el=document.getElementById("testimonials");if(!el||typeof TESTIMONIALS==="undefined")return;
  if(!TESTIMONIALS.length){
    const set=(id,html)=>{const n=document.getElementById(id);if(n)n.innerHTML=html;};
    set("testi-eyebrow","ULASAN PELANGGAN");set("testi-title","Ceritakan <em>pengalamanmu</em>");
    set("testi-sub","Sudah pernah memesan di Berryboo? Kirim ulasanmu lewat WhatsApp, dan ulasan terbaik akan tampil di sini.");
    el.className="testimonial-invite";
    el.innerHTML='<div class="testimonial-invite-card"><span class="round-icon">♡</span><div><b>Bagikan ceritamu</b><p>Bagaimana buah dan layanan kami? Ceritamu membantu pembeli lain memilih.</p></div><a class="button button-primary" href="https://wa.me/6281230894442?text=Halo%20Berryboo%2C%20saya%20ingin%20memberi%20ulasan%20tentang%20pesanan%20saya." target="_blank" rel="noopener">Kirim ulasan →</a></div>';
    return;
  }
  el.innerHTML=TESTIMONIALS.map(t=>`<figure class="testimonial-card"><div class="stars" aria-label="Bintang 5 dari 5">★★★★★</div><blockquote>${escHTML(t.text)}</blockquote><figcaption><span class="avatar">${escHTML(t.name.trim().charAt(0).toUpperCase())}</span><span><b>${escHTML(t.name)}</b><small>${escHTML(t.city)}</small></span></figcaption></figure>`).join("");
}
document.addEventListener("DOMContentLoaded",renderTestimonials);
