/* Berryboo — Jurnal Buah: daftar artikel, filter topik, dan pembaca artikel */
const ARTICLES=[
 {id:"berry-favorites",tag:"Panduan Buah",title:"Kenali berry favoritmu",image:"assets/products/strawberry.jpg",read:6,
  excerpt:"Panduan sederhana tentang strawberry, blueberry, raspberry, dan blackberry, serta cara menikmati masing-masing.",
  cta:["Belanja berry","shop.html?category=Berry%20Fruits"],
  body:["Berry memang kecil, tetapi masing-masing punya karakter sendiri. Dengan mengenalnya, kamu lebih mudah memilih berry yang pas, entah untuk camilan cepat, taburan yang cantik, atau suguhan manis untuk dibagi.",
  "Strawberry adalah si manis yang juicy dan disukai semua orang. Pilih yang merah cerah dengan tangkai hijau segar dan aroma harum. Strawberry yang merah sampai ke pangkal biasanya sudah matang sempurna. Nikmati langsung, iris di atas sarapan, jadikan jus, atau celup ke yogurt atau cokelat leleh.",
  "Blueberry rasanya manis lembut dengan sensasi meletup di mulut. Pilih yang gemuk, biru tua, dan berlapis lapisan keperakan tipis, yang merupakan tanda alami kesegarannya. Blueberry mudah dibawa, jadi cocok untuk camilan di perjalanan atau taburan oat, pancake, dan yogurt.",
  "Raspberry membawa rasa asam segar di samping manisnya. Buahnya rapuh, jadi tangani dengan lembut, jangan ditumpuk terlalu tinggi, dan habiskan tidak lama setelah tiba. Enak dicampur whipped cream, ditabur di atas kue, atau dibekukan sebagai camilan segar di hari yang panas.",
  "Blackberry kaya rasa, dengan perpaduan manis dan asam yang seimbang. Pilih yang mengilap dan sudah hitam penuh, karena semburat merah menandakan buahnya belum cukup matang. Cocok untuk jus, pencuci mulut, atau dimakan begitu saja.",
  "Bingung mau coba yang mana dulu? Mulai dari strawberry kalau suka yang manis dan juicy, blueberry kalau suka yang ringan dan praktis, raspberry kalau suka sedikit asam, dan blackberry kalau suka rasa yang lebih dalam. Semangkuk campuran keempatnya adalah cara cantik untuk membandingkan rasanya.",
  "Aturan umum untuk semua berry: simpan di tempat dingin, jaga tetap kering, dan cuci hanya sebelum dimakan. Simpan di wadah dangkal beralas tisu, buang berry yang sudah lembek sejak awal, dan berry akan tetap segar lebih lama.",
  "Berry juga bisa membuat makanan sederhana terasa istimewa. Tambahkan segenggam ke oat pagi, campur ke salad dengan sedikit madu, atau bekukan dan pakai sebagai es batu di minuman dingin. Buah kecil, bahagia yang besar."]},
 {id:"tropical-sunshine",tag:"Ide Segar",title:"Hadirkan sinar matahari lewat buah tropis",image:"assets/products/mango.jpg",read:6,
  excerpt:"Mangga, nanas, pisang, dan pepaya: cara manis dan berwarna untuk mencerahkan hari biasa.",
  cta:["Belanja buah tropis","shop.html?category=Tropical%20Fruits"],
  body:["Buah tropis adalah cara termudah menambahkan sedikit sinar matahari ke meja makan. Rasanya manis, harum, berwarna cerah, dan paling nikmat saat disajikan dingin, cocok untuk siang yang panas.",
  "Mangga manis enak diiris, dipotong dadu, diblender jadi jus, atau disajikan dengan ketan. Untuk tampilan menarik, sayat kedua sisi buah dari bijinya, gores kotak-kotak, lalu dorong kulitnya ke dalam hingga potongannya mekar seperti bunga. Mangga dingin juga enak jadi taburan yogurt atau es krim.",
  "Nanas memberi sensasi segar dengan sedikit asam yang cocok untuk salad buah, dipanggang di tusuk sate, atau sekadar disajikan potongan juicy. Nanas matang beraroma manis di bagian pangkal. Rasanya juga cocok dipadukan dengan sedikit cabai dan jeruk nipis untuk camilan yang berani.",
  "Pisang adalah pahlawan harian: pas untuk sarapan, bahan kue, atau camilan cepat. Pisang matang dengan bintik cokelat adalah yang paling manis, cocok untuk bolu pisang, pancake, atau banana bites beku. Pisang yang masih agak keras lebih pas diiris di atas sereal.",
  "Pepaya matang lembut dan manis, dan terasa lebih segar dengan perasan jeruk nipis. Rasanya ringan, jadi cocok untuk memulai hari, baik dimakan sendiri maupun dengan sesendok yogurt dan taburan granola.",
  "Untuk piring tropis sederhana, gabungkan mangga, nanas, dan pepaya, lalu beri sedikit perasan jeruk nipis. Tambahkan beberapa daun mint jika ada. Sajikan dingin agar paling menyegarkan, dan bagikan ke teman atau keluarga.",
  "Mau merencanakan dari awal? Buah tropis matang di suhu ruang, jadi beli campuran yang sudah matang dan yang masih agak keras. Habiskan yang paling matang dulu, biarkan sisanya matang dalam sehari dua hari. Setelah matang, simpan di kulkas agar tetap prima.",
  "Bagaimanapun cara menikmatinya, buah tropis mengubah camilan biasa menjadi sesuatu yang ceria. Pilih favoritmu, dinginkan, dan biarkan rasa manisnya bekerja."]},
 {id:"fruit-bowl",tag:"Inspirasi Harian",title:"Bikin mangkuk buah yang bikin senang",image:"assets/products/fruitbox.jpg",read:5,
  excerpt:"Padukan warna, tekstur, dan rasa untuk camilan cantik yang ingin kamu bagi.",
  cta:["Lihat paket buah","shop.html?category=Fruit%20Bundles"],
  body:["Mangkuk buah yang enak itu soal keseimbangan. Pikirkan warna dan tekstur, maka rasanya biasanya ikut serasi. Ini salah satu cara termudah mengubah buah segar menjadi suguhan yang terasa istimewa.",
  "Mulailah dengan dasar yang juicy seperti apel, jeruk, atau nanas. Buah-buahan ini awet bentuknya dan memberi kesegaran sebagai tulang punggung mangkuk. Pilih yang padat dan harum agar mangkuknya tetap renyah lebih lama.",
  "Tambahkan buah lembut seperti pisang, mangga, atau pepaya untuk kontras yang creamy. Lalu beri segenggam berry untuk warna dan rasa asam yang segar. Strawberry, blueberry, dan raspberry tampak cantik di samping buah yang lebih pucat.",
  "Potong dengan ukuran yang mirip agar setiap sendok berisi sedikit dari semuanya. Potongan dadu atau irisan seukuran sekali suap paling pas, dan potongan yang lebih kecil lebih mudah dibagi serta dinikmati anak-anak.",
  "Perasan jeruk menjaga buah tetap tampak segar dan menambah kesegaran rasa. Jeruk nipis atau jeruk manis cocok, dan sedikit madu enak jika kamu suka lebih manis. Untuk tekstur ekstra, tambahkan yogurt, granola, atau kacang cincang sesaat sebelum disajikan.",
  "Jika membuatnya lebih awal, pisahkan buah lunak seperti pisang dan berry dan tambahkan di menit terakhir. Tutup mangkuk dan simpan di kulkas agar semuanya tetap dingin dan renyah.",
  "Sajikan di mangkuk cantik, bagikan dengan seseorang yang kamu sayang, dan jadilah perayaan kecil dari buah. Cocok untuk sarapan, camilan sore, kumpul bersama teman, atau pencuci mulut setelah makan malam."]},
 {id:"keep-fruit-fresh",tag:"Tips Buah",title:"Cara menjaga buah tetap segar lebih lama",image:"assets/products/apple.jpg",read:6,
  excerpt:"Kebiasaan penyimpanan sederhana agar buah tetap enak sejak hari pertama tiba.",
  cta:["Belanja buah harian","shop.html?category=Everyday%20Fruits"],
  body:["Buah segar paling nikmat bila dimakan secepatnya, tetapi beberapa kebiasaan baik bisa membuatnya lebih awet. Dengan sedikit perhatian, buahmu bisa tetap enak dan cerah selama beberapa hari.",
  "Cek pesananmu begitu tiba dan sisihkan buah yang paling matang untuk dimakan lebih dulu. Buah yang terasa agak lunak atau beraroma sangat manis sudah siap, sementara yang lebih keras bisa menunggu sehari dua hari. Mengatur urutan makan membantu agar tidak ada yang terbuang.",
  "Berry sebaiknya masuk kulkas, idealnya di wadah dangkal yang dialasi tisu untuk menyerap kelembapan. Buang berry yang lembek atau rusak segera, karena satu berry busuk bisa menulari yang lain. Simpan tanpa dicuci sampai siap dimakan.",
  "Apel dan jeruk nyaman disimpan di tempat sejuk atau kulkas. Apel paling awet di laci sayur kulkas, terpisah dari buah lain, karena apel melepaskan gas alami bernama etilen yang membuat buah di dekatnya cepat matang. Jeruk lebih awet bila ada sirkulasi udara di sekitarnya.",
  "Pisang, mangga, dan pepaya bisa dimatangkan di suhu ruang, lalu dipindah ke kulkas begitu sudah matang untuk memperlambat proses. Kulit pisang mungkin menggelap di suhu dingin, tetapi daging buahnya tetap baik.",
  "Jauhkan buah dari sinar matahari langsung dan panas, hindari menumpuk buah berat di atas yang lunak, dan cuci buah sesaat sebelum dimakan, bukan jauh-jauh hari. Kelembapan berlebih adalah penyebab tercepat buah menjadi lembek atau berjamur.",
  "Buah yang sudah dipotong sebaiknya disimpan di wadah tertutup di kulkas dan dihabiskan dalam satu dua hari. Sedikit perasan jeruk nipis atau lemon pada irisan apel dan pisang membantu menjaga warnanya.",
  "Jika ada buah yang terlalu matang, jangan dibuang. Blender menjadi jus, haluskan untuk bahan kue, atau bekukan irisannya untuk nanti. Buah yang sangat matang sering justru yang paling manis dan enak untuk olahan."]},
 {id:"ripe-picks",tag:"Panduan Buah",title:"Cara memilih mangga, nanas, dan pepaya yang matang",image:"assets/products/pineapple.jpg",read:5,
  excerpt:"Lihat, cium, dan tekan pelan: tiga cek mudah agar buah tropis terasa paling manis.",
  cta:["Lihat buah tropis","shop.html?category=Tropical%20Fruits"],
  body:["Kematangan sangat memengaruhi rasa, dan beberapa pengecekan sederhana sangat membantu. Gunakan mata, hidung, dan ujung jari, maka kamu akan lebih sering mendapat buah yang manis.",
  "Mangga: mangga matang beraroma manis dan harum dekat tangkainya, serta sedikit lunak saat ditekan pelan. Warna kulit berbeda tiap jenis, jadi andalkan aroma dan tekstur, bukan warna saja. Jika masih sangat keras dan tidak beraroma, simpan di suhu ruang beberapa hari. Jika terlalu lembek atau berbau asam, berarti sudah lewat masa terbaiknya.",
  "Nanas: cari daun yang hijau segar, kulit bersemburat keemasan, dan aroma manis di bagian pangkal. Nanas tanpa aroma sering kali belum siap. Berbeda dengan banyak buah, nanas tidak banyak bertambah manis setelah dipetik, jadi pilih yang sudah harum.",
  "Pepaya: pepaya matang berkulit oranye keemasan dan lunak saat ditekan pelan. Jika masih keras dan hijau, biarkan di suhu ruang sehari dua hari. Begitu sebagian besar kulit oranye dan terasa agak lunak, pepaya siap dinikmati atau dipindah ke kulkas.",
  "Tips cepat untuk ketiganya: hindari buah dengan bercak gelap besar, memar dalam, atau bau fermentasi. Noda kecil di kulit itu normal dan tidak selalu memengaruhi rasa di dalam.",
  "Untuk mempercepat pematangan, taruh buah yang keras di kantong kertas pada suhu ruang dan tambahkan sebuah pisang agar lebih cepat. Untuk memperlambat, simpan buah matang di kulkas.",
  "Saat memesan di Berryboo, beri tahu kami lewat WhatsApp atau Telegram apakah kamu ingin buah yang siap dimakan hari ini atau yang dimatangkan untuk nanti. Kami dengan senang hati mencatat dan memilihkan yang sesuai."]},
 {id:"quick-fruit-treats",tag:"Resep",title:"Tiga camilan buah dalam sepuluh menit",image:"assets/products/banana.jpg",read:5,
  excerpt:"Tanpa oven, tanpa ribet: ide cepat mengubah buah segar menjadi sesuatu yang istimewa.",
  cta:["Mulai belanja","shop.html"],
  body:["Kadang kamu hanya ingin camilan kecil, dan buah membuatnya mudah. Tiga ide ini hampir tanpa memasak dan butuh waktu singkat, jadi kamu bisa menikmati yang manis tanpa repot.",
  "Camilan pisang beku: iris pisang matang menjadi bulat-bulat, tata di piring beralas kertas roti, lalu bekukan satu jam. Nikmati potongan creamy dan manis alami itu langsung dari freezer. Untuk versi spesial, celup ke cokelat leleh sebelum dibekukan dan taburi kacang cincang.",
  "Gelas yogurt berry: susun yogurt plain dengan irisan strawberry dan blueberry di dalam gelas. Tambahkan sedikit madu jika suka lebih manis, dan sesendok granola untuk kriuk. Buat beberapa sekaligus dan simpan di kulkas untuk sarapan atau camilan praktis.",
  "Sate buah tropis: tusuk mangga, nanas, dan pepaya ke tusuk sate lalu dinginkan. Tampilannya ceria dan pas untuk dibagi. Perasan jeruk nipis dan sedikit kelapa parut membuatnya tampak seperti hidangan kafe.",
  "Beberapa tips agar lebih enak: pakai buah yang matang tetapi masih padat, dinginkan semuanya sebelum disajikan, dan potong dengan ukuran sama agar rapi dan nyaman dimakan. Daun mint segar menjadi sentuhan akhir yang cantik.",
  "Buah segar butuh sedikit bantuan, jadi buat sederhana dan biarkan rasanya bersinar. Pilih favoritmu, luangkan sepuluh menit di dapur, dan bagikan hasilnya dengan orang tersayang."]}
];

(function(){
  const grid=document.getElementById("journal-grid");
  if(!grid)return;
  const featured=document.getElementById("journal-featured"),filters=document.getElementById("journal-filters"),
        empty=document.getElementById("journal-empty"),modal=document.getElementById("journal-modal"),
        reader=modal.querySelector(".journal-reader");
  const topics=["Semua",...new Set(ARTICLES.map(a=>a.tag))];
  let active="Semua",lastFocus=null;

  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  function card(a){
    return `<article class="article-card journal-card"><button class="journal-card-btn" type="button" data-open="${a.id}" aria-label="Baca: ${esc(a.title)}">
      <img src="${a.image}" alt="${esc(a.title)}" loading="lazy">
      <div><p class="eyebrow">${esc(a.tag.toUpperCase())}</p><h3>${esc(a.title)}</h3><p class="muted">${esc(a.excerpt)}</p>
      <span class="journal-more">${a.read} menit baca · Baca artikel →</span></div></button></article>`;
  }

  function render(){
    filters.innerHTML=topics.map(t=>`<button class="category-tab${t===active?" active":""}" type="button" data-topic="${esc(t)}" aria-pressed="${t===active}">${esc(t)}</button>`).join("");
    const list=ARTICLES.filter(a=>active==="Semua"||a.tag===active);
    if(active==="Semua"&&list.length){
      const f=list[0];
      featured.innerHTML=`<article class="journal-featured"><img src="${f.image}" alt="${esc(f.title)}"><div><p class="eyebrow">UNGGULAN · ${esc(f.tag.toUpperCase())}</p><h2>${esc(f.title)}</h2><p class="muted">${esc(f.excerpt)}</p><p class="journal-meta">${f.read} menit baca</p><button class="button button-primary" type="button" data-open="${f.id}">Baca artikel →</button></div></article>`;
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
    document.getElementById("reader-meta").textContent=a.read+" menit baca · Jurnal Buah Berryboo";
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
