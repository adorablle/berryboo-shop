/* Berryboo — Fruit Journal: article list, topic filter, and in-page reader */
const ARTICLES=[
 {id:"berry-favorites",tag:"Fruit Guide",title:"Get to know your berry favorites",image:"assets/products/strawberry.jpg",read:4,
  excerpt:"A simple guide to strawberries, blueberries, raspberries, and blackberries, and how to enjoy each one.",
  cta:["Shop berries","shop.html?category=Berry%20Fruits"],
  body:["Berries are small, but each one has its own personality. Knowing the difference makes it easier to choose the right berry for the moment.","Strawberries are the sweet, juicy crowd-pleaser. Look for bright red fruit with a fresh green top, and enjoy them on their own, sliced over breakfast, or dipped in something creamy.","Blueberries are gently sweet with a soft pop. They are easy to carry, so they make a great snack on the go or a colorful topping for oats and yogurt.","Raspberries bring a little tang along with their sweetness. They are delicate, so handle them gently and eat them soon after they arrive.","Blackberries are rich and deep in flavor, lovely in smoothies, desserts, or simply by the handful.","A good rule for all berries: keep them cool, keep them dry, and wash them only right before eating."]},
 {id:"tropical-sunshine",tag:"Fresh Ideas",title:"Bring a little sunshine with tropical fruits",image:"assets/products/mango.jpg",read:4,
  excerpt:"Mango, pineapple, banana, and papaya: sweet, colorful ways to brighten an ordinary day.",
  cta:["Shop tropical fruits","shop.html?category=Tropical%20Fruits"],
  body:["Tropical fruits are the easiest way to add a bit of sunshine to the table. They are sweet, fragrant, and wonderful when served chilled.","Sweet mango is delicious sliced, blended into a smoothie, or served with sticky rice. Pineapple adds a refreshing, slightly tangy bite that works well in fruit salads.","Bananas are the everyday hero: perfect for breakfast, baking, or a quick snack. Ripe papaya is soft and mellow, and it is lovely with a squeeze of lime.","For a simple tropical plate, combine mango, pineapple, and papaya, then finish with a little lime juice. Serve cold for the most refreshing result."]},
 {id:"fruit-bowl",tag:"Daily Inspiration",title:"Make your own feel-good fruit bowl",image:"assets/products/fruitbox.jpg",read:3,
  excerpt:"Mix colors, textures, and flavors for a lovely snack you will want to share.",
  cta:["Explore fruit bundles","shop.html?category=Fruit%20Bundles"],
  body:["A great fruit bowl is about balance. Think in colors and textures, and the flavors tend to follow.","Start with a juicy base such as apple, orange, or pineapple. Add something soft like banana or mango, then a handful of berries for color and a little tang.","Cut the pieces to a similar size so every spoonful has a bit of everything. A squeeze of citrus keeps the fruit looking fresh and adds brightness.","Serve it in a pretty bowl, share it with someone you like, and you have a small celebration made from fruit."]},
 {id:"keep-fruit-fresh",tag:"Fruit Tips",title:"How to keep your fruit fresh for longer",image:"assets/products/apple.jpg",read:4,
  excerpt:"Simple storage habits that help your fruit stay tasty from the day it arrives.",
  cta:["Shop everyday fruits","shop.html?category=Everyday%20Fruits"],
  body:["Fresh fruit is at its best when you eat it soon, but a few good habits can help it last.","Check your order when it arrives and set aside the ripest pieces to eat first. Berries should go into the refrigerator, ideally in a shallow container lined with a paper towel.","Apples and oranges are happy in a cool spot or the fridge. Bananas, mangoes, and papayas can ripen at room temperature, and you can move them to the fridge once they are ready to slow things down.","Keep fruit away from direct sunlight, avoid stacking heavy pieces on top of soft ones, and wash fruit just before you eat it rather than ahead of time."]},
 {id:"ripe-picks",tag:"Fruit Guide",title:"How to choose ripe mango, pineapple, and papaya",image:"assets/products/pineapple.jpg",read:3,
  excerpt:"Look, smell, and gently press: three easy checks for tropical fruit at its sweetest.",
  cta:["Browse tropical fruits","shop.html?category=Tropical%20Fruits"],
  body:["Ripeness makes a big difference to flavor, and a few simple checks go a long way.","Mango: a ripe mango smells sweet near the stem and gives slightly when pressed gently. Colour varies by type, so rely on smell and feel more than colour alone.","Pineapple: look for fresh green leaves and a sweet fragrance at the base. A pineapple with no scent is often not ready yet.","Papaya: ripe papaya has a warm golden-orange skin and yields softly to a gentle press. If it is still firm and green, leave it at room temperature for a day or two.","When you order from us, tell us on WhatsApp if you prefer fruit to eat today or fruit to ripen for later. We are happy to note it."]},
 {id:"quick-fruit-treats",tag:"Recipes",title:"Three fruity treats in ten minutes",image:"assets/products/banana.jpg",read:3,
  excerpt:"No oven, no stress: quick ideas for turning fresh fruit into something special.",
  cta:["Start shopping","shop.html"],
  body:["Sometimes you just want a little treat, and fruit makes it easy.","Frozen banana bites: slice a ripe banana, freeze for an hour, and enjoy the creamy, naturally sweet pieces straight from the freezer.","Berry yogurt cups: layer plain yogurt with strawberries and blueberries in a glass. Add a drizzle of honey if you like it sweeter.","Tropical fruit skewers: thread mango, pineapple, and papaya onto skewers and chill. They look cheerful and are perfect for sharing.","Fresh fruit needs very little help, so keep things simple and let the flavor shine."]}
];

(function(){
  const grid=document.getElementById("journal-grid");
  if(!grid)return;
  const featured=document.getElementById("journal-featured"),filters=document.getElementById("journal-filters"),
        empty=document.getElementById("journal-empty"),modal=document.getElementById("journal-modal"),
        reader=modal.querySelector(".journal-reader");
  const topics=["All",...new Set(ARTICLES.map(a=>a.tag))];
  let active="All",lastFocus=null;

  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  function card(a){
    return `<article class="article-card journal-card"><button class="journal-card-btn" type="button" data-open="${a.id}" aria-label="Read: ${esc(a.title)}">
      <img src="${a.image}" alt="${esc(a.title)}" loading="lazy">
      <div><p class="eyebrow">${esc(a.tag.toUpperCase())}</p><h3>${esc(a.title)}</h3><p class="muted">${esc(a.excerpt)}</p>
      <span class="journal-more">${a.read} min read · Read article →</span></div></button></article>`;
  }

  function render(){
    filters.innerHTML=topics.map(t=>`<button class="category-tab${t===active?" active":""}" type="button" data-topic="${esc(t)}" aria-pressed="${t===active}">${esc(t)}</button>`).join("");
    const list=ARTICLES.filter(a=>active==="All"||a.tag===active);
    if(active==="All"&&list.length){
      const f=list[0];
      featured.innerHTML=`<article class="journal-featured"><img src="${f.image}" alt="${esc(f.title)}"><div><p class="eyebrow">FEATURED · ${esc(f.tag.toUpperCase())}</p><h2>${esc(f.title)}</h2><p class="muted">${esc(f.excerpt)}</p><p class="journal-meta">${f.read} min read</p><button class="button button-primary" type="button" data-open="${f.id}">Read article →</button></div></article>`;
      grid.innerHTML=list.slice(1).map(card).join("");
    }else{
      featured.innerHTML="";
      grid.innerHTML=list.map(card).join("");
    }
    empty.hidden=list.length!==0;
  }

  function openArticle(id,pushHash=true){
    const a=ARTICLES.find(x=>x.id===id);if(!a)return;
    lastFocus=document.activeElement;
    document.getElementById("reader-img").src=a.image;
    document.getElementById("reader-img").alt=a.title;
    document.getElementById("reader-tag").textContent=a.tag.toUpperCase();
    document.getElementById("reader-title").textContent=a.title;
    document.getElementById("reader-meta").textContent=a.read+" min read · Berryboo Fruit Journal";
    document.getElementById("reader-content").innerHTML=a.body.map(p=>`<p>${esc(p)}</p>`).join("");
    const cta=document.getElementById("reader-cta");cta.textContent=a.cta[0]+" →";cta.href=a.cta[1];
    modal.hidden=false;document.body.classList.add("modal-open");reader.scrollTop=0;reader.focus();
    if(pushHash)history.replaceState(null,"","#"+id);
  }
  function closeArticle(){
    modal.hidden=true;document.body.classList.remove("modal-open");
    history.replaceState(null,"",location.pathname+location.search);
    if(lastFocus&&lastFocus.focus)lastFocus.focus();
  }

  document.addEventListener("click",e=>{
    const open=e.target.closest("[data-open]");if(open){openArticle(open.dataset.open);return;}
    const topic=e.target.closest("[data-topic]");if(topic){active=topic.dataset.topic;render();return;}
    if(e.target.closest("[data-close]"))closeArticle();
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeArticle();});
  window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(id&&ARTICLES.some(a=>a.id===id))openArticle(id,false);else if(!id&&!modal.hidden){modal.hidden=true;document.body.classList.remove("modal-open");}});

  render();
  const id=location.hash.slice(1);if(id)openArticle(id,false);
})();
