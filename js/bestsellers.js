/* Berryboo — Best Sellers page: ranked products from BEST_SELLERS (js/products.js) */
document.addEventListener("DOMContentLoaded",()=>{
  const grid=document.getElementById("bestseller-grid");
  if(!grid||typeof PRODUCTS==="undefined"||typeof BEST_SELLERS==="undefined")return;
  const items=BEST_SELLERS.map((id,i)=>{
    const p=PRODUCTS.find(x=>x.id===id);
    return p?{...p,tag:`#${i+1} Best seller`}:null;
  }).filter(Boolean);
  grid.innerHTML=items.map(productCard).join("");
});
