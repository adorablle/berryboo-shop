const CART_KEY = "berryboo_cart";
const money = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
const moneyShort = value => `${Math.round(value/1000)}K`;
const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } };
const saveCart = cart => { localStorage.setItem(CART_KEY,JSON.stringify(cart)); updateCartCount(); };
function updateCartCount(){const count=getCart().reduce((sum,item)=>sum+item.qty,0);document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count);}
function addToCart(id){const cart=getCart(),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart(cart);showToast("Added to your bag ♡");}
function showToast(message){let toast=document.querySelector(".toast");if(!toast){toast=document.createElement("div");toast.className="toast";document.body.appendChild(toast);}toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800);}
const salePct=p=>p.oldPrice&&p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0;
const saleBadge=p=>salePct(p)?`<span class="sale-badge">−${salePct(p)}%</span>`:"";
const priceHTML=p=>salePct(p)?`<span class="price-wrap"><strong class="product-price-short">${moneyShort(p.price)}</strong><s class="product-old-price">${moneyShort(p.oldPrice)}</s></span>`:`<strong class="product-price-short">${moneyShort(p.price)}</strong>`;
const PROMO_KEY="berryboo_promo";
const getPromoCode=()=>{try{return localStorage.getItem(PROMO_KEY)||"";}catch{return "";}};
function calcTotals(rows){const subtotal=rows.reduce((s,x)=>s+x.product.price*x.qty,0);let code=getPromoCode().toUpperCase(),promo=PROMO_CODES[code],discount=0;if(promo&&subtotal>=promo.min){discount=promo.type==="percent"?Math.round(subtotal*promo.value/100):Math.min(promo.value,subtotal);}else{promo=null;code="";}return{subtotal,discount,total:subtotal-discount,code,promo,freeDelivery:subtotal>=FREE_DELIVERY_MIN,remaining:Math.max(0,FREE_DELIVERY_MIN-subtotal)};}
function applyPromo(e){e.preventDefault();const input=document.getElementById("promo-input"),msg=document.getElementById("promo-msg"),code=(input.value||"").trim().toUpperCase();if(!code)return;const promo=PROMO_CODES[code],sub=calcTotals(cartRows()).subtotal;msg.className="promo-msg error";if(!promo){msg.textContent="That code isn't valid. Please check the spelling.";return;}if(sub<promo.min){msg.textContent=`Add ${money(promo.min-sub)} more to use ${code} (minimum ${money(promo.min)}).`;return;}try{localStorage.setItem(PROMO_KEY,code);}catch{}renderCart();showToast(`Code ${code} applied ♡`);}
function removePromo(){try{localStorage.removeItem(PROMO_KEY);}catch{}renderCart();}
function copyCode(code){const done=()=>showToast(`Code ${code} copied ♡`);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(done,done);}else{const t=document.createElement("textarea");t.value=code;document.body.appendChild(t);t.select();try{document.execCommand("copy");}catch{}t.remove();done();}}
function productCard(p){return `<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag||""}</span>${saleBadge(p)}<button class="add-button" aria-label="Add ${p.name} to bag" onclick="addToCart('${p.id}')">+</button></div><div class="product-info"><small>${p.category.toUpperCase()}</small><div class="product-title-row"><h3>${p.name}</h3>${priceHTML(p)}</div><p>${p.description}</p><span class="product-size">${p.size}</span></div></article>`;}
function renderProducts(target,items){const el=document.getElementById(target);if(el)el.innerHTML=items.map(productCard).join("")||'<p class="muted">No products found. Try another search.</p>';}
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
  function renderTabs(){tabs.innerHTML=categories.map(category=>{const active=category===activeCategory;return `<button class="category-tab${active?" active":""}" type="button" data-category="${category}" aria-pressed="${active}"><span>${category}</span><span class="tab-count">(${categoryCounts(category)})</span></button>`;}).join("");}
  function renderMenu(){
    const query=search.value.trim().toLowerCase();
    const filtered=PRODUCTS.filter(product=>(activeCategory==="All"||product.category===activeCategory)&&(product.name.toLowerCase().includes(query)||product.category.toLowerCase().includes(query)||product.description.toLowerCase().includes(query)));
    grid.innerHTML=filtered.map(product=>`<article class="product-card menu-product-card"><div class="product-image menu-product-image"><img src="${product.image}" alt="${product.name} fresh fruit product photo" loading="lazy"><span class="menu-product-category">${product.category}</span>${saleBadge(product)}<button class="add-button" type="button" aria-label="Add ${product.name} to bag" onclick="addToCart('${product.id}')">+</button></div><div class="product-info menu-product-info"><small>${product.category.toUpperCase()}</small><div class="product-title-row"><h3>${product.name}</h3>${priceHTML(product)}</div><p>${product.description}</p><span class="product-size">${product.size}</span></div></article>`).join("");
    noProducts.hidden=filtered.length!==0;
    countLabel.textContent=query
      ? `Showing ${filtered.length} matching fruit${filtered.length===1?"":"s"}`
      : `Showing ${filtered.length} of ${categoryCounts(activeCategory)} ${activeCategory==="All"?"menu items":activeCategory.toLowerCase()}`;
  }
  tabs.addEventListener("click",event=>{const button=event.target.closest("[data-category]");if(!button)return;activeCategory=button.dataset.category;renderTabs();renderMenu();});
  search.addEventListener("input",renderMenu);renderTabs();renderMenu();
}
function cartRows(){return getCart().map(item=>({...item,product:PRODUCTS.find(p=>p.id===item.id)})).filter(x=>x.product);}
function renderCart(){const target=document.getElementById("cart-items");if(!target)return;const rows=cartRows();if(!rows.length){target.innerHTML='<div class="empty-state"><span>♡</span><h2>Your bag is waiting for something fresh.</h2><a class="button button-primary" href="shop.html">Explore fruits →</a></div>';document.getElementById("cart-summary").innerHTML="";return;}
target.innerHTML=rows.map(({product:p,qty})=>`<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div class="cart-product"><b>${p.name}</b><small>${p.size} · ${money(p.price)}</small></div><div class="quantity"><button onclick="changeQty('${p.id}',-1)">−</button><span>${qty}</span><button onclick="changeQty('${p.id}',1)">+</button></div><b class="line-total">${money(p.price*qty)}</b><button class="remove-button" onclick="removeItem('${p.id}')" aria-label="Remove ${p.name}">×</button></div>`).join("");
const t=calcTotals(rows);const pct=Math.min(100,Math.round(t.subtotal/FREE_DELIVERY_MIN*100));
const promoBox=t.code?`<section class="promo-applied"><span>✓ <b>${t.code}</b> applied · ${t.promo.label}</span><button type="button" onclick="removePromo()">Remove</button></section>`:`<form class="promo-form" onsubmit="applyPromo(event)"><input id="promo-input" type="text" placeholder="Promo code" autocomplete="off" aria-label="Promo code"><button class="button button-primary" type="submit">Apply</button></form><p id="promo-msg" class="promo-msg" role="status"></p><a class="promo-link" href="promo.html">See available promos →</a>`;
document.getElementById("cart-summary").innerHTML=`<section class="delivery-progress"><p>${t.freeDelivery?"You've unlocked <b>free delivery</b> ♡":`Add <b>${money(t.remaining)}</b> more for <b>free delivery</b>`}</p><div class="progress-bar"><span style="width:${pct}%"></span></div></section><div><span>Subtotal</span><b>${money(t.subtotal)}</b></div>${t.discount?`<div class="summary-discount"><span>Promo ${t.code}</span><b>−${money(t.discount)}</b></div>`:""}<div><span>Delivery</span><span>${t.freeDelivery?"Free · confirmed via WhatsApp":"Confirmed via WhatsApp"}</span></div><div class="summary-total"><b>Estimated total</b><strong>${money(t.total)}</strong></div>${promoBox}<a class="button button-primary full-button" href="checkout.html">Continue to checkout →</a>`;}
function changeQty(id,delta){const cart=getCart(),item=cart.find(x=>x.id===id);if(item)item.qty+=delta;saveCart(cart.filter(x=>x.qty>0));renderCart();}
function removeItem(id){saveCart(getCart().filter(x=>x.id!==id));renderCart();}
function renderCheckout(){const target=document.getElementById("checkout-items");if(!target)return;const rows=cartRows();if(!rows.length){target.innerHTML='<p class="muted">Your bag is empty. <a href="shop.html">Shop fruits</a>.</p>';document.querySelector("#checkout-form button[type=submit]").disabled=true;return;}target.innerHTML=rows.map(x=>`<div class="checkout-item"><span>${x.product.name} × ${x.qty}</span><b>${money(x.product.price*x.qty)}</b></div>`).join("");const t=calcTotals(rows);document.getElementById("checkout-total").innerHTML=`${t.discount?`<div class="checkout-item"><span>Promo ${t.code}</span><b>−${money(t.discount)}</b></div>`:""}<div class="summary-total"><b>Total</b><strong>${money(t.total)}</strong></div>${t.freeDelivery?'<p class="tiny muted">Free delivery unlocked ♡ (confirmed via WhatsApp)</p>':""}`;}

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
  const out=[ctr("BERRYBOO"),ctr("Fresh Fruit Market"),ctr("Sukoharjo, Central Java"),dbl,
    row("Order No.",r.no),row("Date",r.date.split(" · ")[0]),row("Time",(r.date.split(" · ")[1]||"")),line,
    "Customer: "+r.customer.name,"WhatsApp: "+r.customer.phone,"Address: "+r.customer.address,line];
  r.items.forEach((it,i)=>{out.push(`${i+1}. ${it.name} (${it.size})`);out.push(row(`   ${it.qty} x ${money(it.price)}`,money(it.price*it.qty)));});
  out.push(line,row("Subtotal",money(r.subtotal)));
  if(r.discount)out.push(row(`Promo ${r.code}`,"-"+money(r.discount)));
  out.push(row("Delivery",r.freeDelivery?"FREE":"via WhatsApp"),dbl,row("TOTAL",money(r.total)),dbl,
    "Payment: "+r.payment);
  if(r.notes)out.push("Notes: "+r.notes);
  out.push("Status: Waiting for confirmation","",ctr("Thank you for shopping!"),ctr("Fresh picks, happy days <3"));
  return out.join("\n");
}
function receiptMessage(r){
  return `Hello Berryboo! ♡\nI would like to place an order. Here is my purchase receipt:\n\n\`\`\`\n${receiptText(r)}\n\`\`\`\n\nPlease confirm product availability, delivery fee, and payment details. Thank you!`;
}
function renderReceipt(){
  const box=document.getElementById("receipt");if(!box)return;
  let r=null;try{r=JSON.parse(localStorage.getItem(RECEIPT_KEY));}catch{}
  if(!r||!r.items){box.hidden=true;return;}
  const esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  box.hidden=false;
  box.innerHTML=`<div class="receipt-paper"><div class="receipt-head"><img src="assets/logo/berryboo-logo.svg" alt="Berryboo" width="180"><p>Fresh Fruit Market · Sukoharjo, Central Java</p><h2>Purchase Receipt</h2></div>
  <dl class="receipt-meta"><div><dt>Order No.</dt><dd>${esc(r.no)}</dd></div><div><dt>Date</dt><dd>${esc(r.date)}</dd></div><div><dt>Customer</dt><dd>${esc(r.customer.name)}</dd></div><div><dt>WhatsApp</dt><dd>${esc(r.customer.phone)}</dd></div><div class="wide"><dt>Address</dt><dd>${esc(r.customer.address)}</dd></div></dl>
  <div class="receipt-items">${r.items.map(it=>`<div class="receipt-item"><span><b>${esc(it.name)}</b><small>${esc(it.size)} · ${it.qty} × ${money(it.price)}</small></span><b>${money(it.price*it.qty)}</b></div>`).join("")}</div>
  <div class="receipt-sum"><div><span>Subtotal</span><span>${money(r.subtotal)}</span></div>${r.discount?`<div><span>Promo ${esc(r.code)}</span><span>−${money(r.discount)}</span></div>`:""}<div><span>Delivery</span><span>${r.freeDelivery?"Free":"Confirmed via WhatsApp"}</span></div><div class="receipt-total"><b>Total</b><strong>${money(r.total)}</strong></div></div>
  <p class="receipt-pay"><b>Payment:</b> ${esc(r.payment)}${r.notes?`<br><b>Notes:</b> ${esc(r.notes)}`:""}</p>
  <p class="receipt-status">Status: waiting for Berryboo's confirmation ♡</p><p class="receipt-thanks">Thank you for shopping with Berryboo!</p></div>
  <div class="receipt-actions"><button type="button" class="button button-primary" onclick="window.print()">Print / Save as PDF</button><button type="button" class="button button-ghost" id="receipt-resend">Send receipt to WhatsApp again</button></div>`;
  document.getElementById("receipt-resend").addEventListener("click",()=>window.open(`https://wa.me/6281230894442?text=${encodeURIComponent(receiptMessage(r))}`,"_blank","noopener"));
}
function initCheckout(){const form=document.getElementById("checkout-form");if(!form)return;renderCheckout();form.addEventListener("submit",e=>{e.preventDefault();const rows=cartRows();if(!rows.length){showToast("Your shopping bag is empty.");return;}const data=Object.fromEntries(new FormData(form).entries());const t=calcTotals(rows),receipt=buildReceipt(rows,t,data),message=receiptMessage(receipt);
const phone="6281230894442";const url=`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;localStorage.setItem("berryboo_last_order",JSON.stringify({data,total:t.total,items:rows}));localStorage.setItem(RECEIPT_KEY,JSON.stringify(receipt));window.open(url,"_blank","noopener");try{localStorage.removeItem(CART_KEY);localStorage.removeItem(PROMO_KEY);}catch{}updateCartCount();window.location.href="success.html";});}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();const home=document.getElementById("home-products");if(home)renderProducts("home-products",PRODUCTS.slice(0,3));initShop();renderCart();initCheckout();renderReceipt();const hs=document.getElementById("home-sale");if(hs)renderProducts("home-sale",PRODUCTS.filter(p=>salePct(p)>0).slice(0,4));const sg=document.getElementById("sale-grid");if(sg)renderProducts("sale-grid",PRODUCTS.filter(p=>salePct(p)>0));document.addEventListener("click",e=>{const b=e.target.closest("[data-copy]");if(b)copyCode(b.dataset.copy);});const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");if(toggle&&nav)toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open);});});