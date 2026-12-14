// Katalog produk Berryboo. Harga dalam Rupiah.
const PRODUCTS = [
 {id:"strawberry",name:"Strawberry",category:"Berry Fruits",size:"250 g",price:38000,tag:"Terlaris",image:"assets/products/strawberry.jpg",description:"Manis, segar, dan juicy. Enak dimakan langsung, untuk sarapan, atau dibuat jus."},
 {id:"blueberry",name:"Blueberry",category:"Berry Fruits",size:"125 g",price:52000,oldPrice:65000,tag:"Pilihan segar",image:"assets/products/blueberry.jpg",description:"Praktis dibawa ke mana saja. Cocok untuk taburan oat, yogurt, dan pancake."},
 {id:"raspberry",name:"Raspberry",category:"Berry Fruits",size:"125 g",price:59000,tag:"",image:"assets/products/raspberry.jpg",description:"Manis dengan sedikit rasa asam yang segar. Pas untuk pencuci mulut dan hiasan kue."},
 {id:"blackberry",name:"Blackberry",category:"Berry Fruits",size:"125 g",price:55000,tag:"",image:"assets/products/blackberry.jpg",description:"Rasa kaya dan juicy, enak untuk jus, pencuci mulut, atau camilan."},
 {id:"mango",name:"Mangga Manis",category:"Tropical Fruits",size:"500 g",price:28000,oldPrice:35000,tag:"Pilihan manis",image:"assets/products/mango.jpg",description:"Harum dan manis alami. Nikmat dipotong dingin atau dijadikan jus."},
 {id:"pineapple",name:"Nanas Madu",category:"Tropical Fruits",size:"1 buah",price:24000,tag:"",image:"assets/products/pineapple.jpg",description:"Segar dan sedikit asam, cocok untuk salad buah, rujak, atau jus."},
 {id:"banana",name:"Pisang Manis",category:"Tropical Fruits",size:"500 g",price:18000,oldPrice:20000,tag:"",image:"assets/products/banana.jpg",description:"Camilan harian yang mengenyangkan. Cocok untuk sarapan dan bahan kue."},
 {id:"papaya",name:"Pepaya Matang",category:"Tropical Fruits",size:"1 buah",price:22000,tag:"",image:"assets/products/papaya.jpg",description:"Lembut dan manis, enak disantap dingin dengan perasan jeruk nipis."},
 {id:"apple",name:"Apel Merah",category:"Everyday Fruits",size:"500 g",price:32000,tag:"",image:"assets/products/apple.jpg",description:"Renyah dan juicy, praktis untuk bekal sekolah, kantor, dan camilan sehat."},
 {id:"orange",name:"Jeruk Manis",category:"Everyday Fruits",size:"500 g",price:26000,tag:"",image:"assets/products/orange.jpg",description:"Segar dan kaya vitamin C. Enak dimakan langsung atau diperas jadi jus."},
 {id:"grapes",name:"Anggur Tanpa Biji",category:"Everyday Fruits",size:"500 g",price:45000,tag:"",image:"assets/products/grapes.jpg",description:"Manis dan mudah dinikmati tanpa repot membuang biji."},
 {id:"pear",name:"Pir Segar",category:"Everyday Fruits",size:"500 g",price:35000,tag:"",image:"assets/products/pear.jpg",description:"Manis lembut dengan gigitan renyah, enak dingin dari kulkas."},
 {id:"watermelon",name:"Semangka Mini",category:"Melons & More",size:"1 buah",price:30000,oldPrice:36000,tag:"",image:"assets/products/watermelon.jpg",description:"Ukuran pas untuk berdua atau keluarga kecil. Segar saat disajikan dingin."},
 {id:"avocado",name:"Alpukat Mentega",category:"Melons & More",size:"500 g",price:36000,tag:"",image:"assets/products/avocado.jpg",description:"Tekstur lembut dan creamy, cocok untuk jus, roti panggang, dan salad."},
 {id:"fruitbox",name:"Paket Signature Berryboo",category:"Fruit Bundles",size:"1 kotak",price:95000,tag:"Terlaris",image:"assets/products/fruitbox.jpg",description:"Campuran buah pilihan yang cantik. Cocok untuk dinikmati bersama atau jadi hadiah."},
 {id:"berry-bundle",name:"Paket Pecinta Berry",category:"Fruit Bundles",size:"1 kotak",price:125000,oldPrice:150000,tag:"Pilihan berry",image:"assets/products/strawberry.jpg",description:"Paket aneka berry untuk pencinta rasa manis dan segar. Hemat dibanding beli satuan."},
 {id:"tropical-bundle",name:"Paket Tropis Ceria",category:"Fruit Bundles",size:"1 kotak",price:89000,oldPrice:110000,tag:"Mix tropis",image:"assets/products/mango.jpg",description:"Paket mangga dan buah tropis favorit. Segar untuk cuaca panas."},
 {id:"daily-bundle",name:"Paket Buah Harian",category:"Fruit Bundles",size:"1 kotak",price:78000,tag:"Segar harian",image:"assets/products/apple.jpg",description:"Paket buah harian yang praktis untuk stok sarapan dan camilan keluarga."}
];

// Nama kategori yang tampil di website (kunci tetap bahasa Inggris agar link filter tidak rusak)
const CATEGORY_LABEL = {"Berry Fruits":"Buah Berry","Tropical Fruits":"Buah Tropis","Everyday Fruits":"Buah Harian","Melons & More":"Melon & Lainnya","Fruit Bundles":"Paket Buah"};
const catLabel = c => CATEGORY_LABEL[c] || c;

// Status stok. Ubah sesuai kondisi sebenarnya: "ready" (tersedia), "low" (stok terbatas), "out" (habis).
// Produk yang tidak ditulis di sini dianggap "ready".
const STOCK = {
  // "raspberry":"low",
  // "blueberry":"out"
};
const stockOf = id => STOCK[id] || "ready";

// Ulasan pelanggan. Isi HANYA dengan ulasan asli (minta izin pelanggan sebelum menampilkan nama).
// Selama daftar ini kosong, website menampilkan ajakan "ceritakan pengalamanmu" dan bukan ulasan.
// Format satu ulasan:
//   {name:"Nama pelanggan",city:"Kota",text:"Isi ulasan dari pelanggan."},
const TESTIMONIALS = [
];
// Best sellers page: product ids in ranking order (#1 first). Edit this list to match your real sales.
const BEST_SELLERS = ["strawberry","fruitbox","blueberry","mango","apple","orange"];

// ---- Promos ----
// Sale items: a product with `oldPrice` is shown as on sale (price = sale price, oldPrice = struck-through price).
// Free delivery: orders with a product subtotal at or above this amount (Rupiah).
const FREE_DELIVERY_MIN = 160000;
// Promo codes customers can type in the bag. type: "percent" or "fixed"; min = minimum product subtotal.
const PROMO_CODES = {
  BERRY10:    {type:"percent", value:10,    min:50000,  label:"Diskon 10%"},
  FIRSTFRUIT: {type:"fixed",   value:15000, min:100000, label:"Potongan Rp 15.000"}
};
