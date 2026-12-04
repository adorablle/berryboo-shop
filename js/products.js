// Berryboo product catalog. Prices are examples for this learning project.
const PRODUCTS = [
 {id:"strawberry",name:"Strawberry",category:"Berry Fruits",size:"250 g",price:38000,tag:"Best seller",image:"assets/products/strawberry.jpg",description:"Sweet, juicy, and lovely in every bite."},
 {id:"blueberry",name:"Blueberry",category:"Berry Fruits",size:"125 g",price:52000,oldPrice:65000,tag:"Fresh pick",image:"assets/products/blueberry.jpg",description:"Tiny berries packed with fresh flavor."},
 {id:"raspberry",name:"Raspberry",category:"Berry Fruits",size:"125 g",price:59000,tag:"",image:"assets/products/raspberry.jpg",description:"A sweet taste with a little tang."},
 {id:"blackberry",name:"Blackberry",category:"Berry Fruits",size:"125 g",price:55000,tag:"",image:"assets/products/blackberry.jpg",description:"Rich, juicy berries for your snack time."},
 {id:"mango",name:"Sweet Mango",category:"Tropical Fruits",size:"500 g",price:28000,oldPrice:35000,tag:"Sweet pick",image:"assets/products/mango.jpg",description:"Golden, fragrant, and naturally sweet."},
 {id:"pineapple",name:"Golden Pineapple",category:"Tropical Fruits",size:"1 pc",price:24000,tag:"",image:"assets/products/pineapple.jpg",description:"A tropical favorite with a refreshing taste."},
 {id:"banana",name:"Sweet Banana",category:"Tropical Fruits",size:"500 g",price:18000,oldPrice:20000,tag:"",image:"assets/products/banana.jpg",description:"A simple, naturally sweet everyday fruit."},
 {id:"papaya",name:"Ripe Papaya",category:"Tropical Fruits",size:"1 pc",price:22000,tag:"",image:"assets/products/papaya.jpg",description:"Soft, mellow, and refreshing."},
 {id:"apple",name:"Red Apple",category:"Everyday Fruits",size:"500 g",price:32000,tag:"",image:"assets/products/apple.jpg",description:"Crisp and juicy for everyday goodness."},
 {id:"orange",name:"Sweet Orange",category:"Everyday Fruits",size:"500 g",price:26000,tag:"",image:"assets/products/orange.jpg",description:"Bright citrus flavor in every slice."},
 {id:"grapes",name:"Seedless Grapes",category:"Everyday Fruits",size:"500 g",price:45000,tag:"",image:"assets/products/grapes.jpg",description:"Sweet little bites, easy to enjoy."},
 {id:"pear",name:"Fresh Pear",category:"Everyday Fruits",size:"500 g",price:35000,tag:"",image:"assets/products/pear.jpg",description:"Delicate sweetness with a crisp bite."},
 {id:"watermelon",name:"Mini Watermelon",category:"Melons & More",size:"1 pc",price:30000,oldPrice:36000,tag:"",image:"assets/products/watermelon.jpg",description:"Cool, juicy, and perfect for sunny days."},
 {id:"avocado",name:"Creamy Avocado",category:"Melons & More",size:"500 g",price:36000,tag:"",image:"assets/products/avocado.jpg",description:"Creamy texture for toast and smoothies."},
 {id:"fruitbox",name:"Berryboo Signature Box",category:"Fruit Bundles",size:"1 box",price:95000,tag:"Best seller",image:"assets/products/fruitbox.jpg",description:"A colorful mix of seasonal fruit favorites."},
 {id:"berry-bundle",name:"Berry Lovers Bundle",category:"Fruit Bundles",size:"1 box",price:125000,oldPrice:150000,tag:"Berry pick",image:"assets/products/strawberry.jpg",description:"A lovely mix inspired by strawberries and sweet berries."},
 {id:"tropical-bundle",name:"Tropical Sunshine Box",category:"Fruit Bundles",size:"1 box",price:89000,oldPrice:110000,tag:"Tropical mix",image:"assets/products/mango.jpg",description:"A sunny combination of mango and tropical favorites."},
 {id:"daily-bundle",name:"Everyday Fruit Pack",category:"Fruit Bundles",size:"1 box",price:78000,tag:"Daily fresh",image:"assets/products/apple.jpg",description:"Easy everyday fruit picks for a fresh start."}
];
// Best sellers page: product ids in ranking order (#1 first). Edit this list to match your real sales.
const BEST_SELLERS = ["strawberry","fruitbox","blueberry","mango","apple","orange"];

// ---- Promos ----
// Sale items: a product with `oldPrice` is shown as on sale (price = sale price, oldPrice = struck-through price).
// Free delivery: orders with a product subtotal at or above this amount (Rupiah).
const FREE_DELIVERY_MIN = 160000;
// Promo codes customers can type in the bag. type: "percent" or "fixed"; min = minimum product subtotal.
const PROMO_CODES = {
  BERRY10:    {type:"percent", value:10,    min:50000,  label:"10% off"},
  FIRSTFRUIT: {type:"fixed",   value:15000, min:100000, label:"Rp15.000 off"}
};
