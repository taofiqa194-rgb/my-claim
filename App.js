const WA="2349076930244";
const DEFAULTS=[
 {id:1,name:"Oversized Street Tee",cat:"Fashion",price:18500,old:25000,rating:4.9,desc:"Heavyweight cotton oversized tee. Relaxed fit, premium print, made for everyday wear.",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80",gallery:[]},
 {id:2,name:"Wireless Noise-Cancelling Headphones",cat:"Electronics",price:68500,old:85000,rating:4.8,desc:"40-hour battery, deep bass, Bluetooth 5.3 and crystal-clear calls.",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80",gallery:[]},
 {id:3,name:"Vitamin C Glow Serum",cat:"Beauty",price:22400,old:28000,rating:4.9,desc:"Brightening serum with Vitamin C + Hyaluronic Acid for a healthy glow.",img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&q=80",gallery:[]},
 {id:4,name:"Slim Fit Denim Jacket",cat:"Fashion",price:34900,old:45000,rating:4.7,desc:"Classic denim jacket with a modern slim fit. Pairs with everything.",img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80",gallery:[]},
 {id:5,name:"Smart Watch Series X",cat:"Electronics",price:92000,old:120000,rating:4.8,desc:"AMOLED display, heart-rate + sleep tracking, 10-day battery.",img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&q=80",gallery:[]},
 {id:6,name:"Luxury Matte Lipstick Set",cat:"Beauty",price:15800,old:21000,rating:4.8,desc:"6 long-wear matte shades. Smooth, smudge-proof and comfortable.",img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=900&q=80",gallery:[]},
 {id:7,name:"Chunky Knit Sweater",cat:"Fashion",price:27900,old:36000,rating:4.7,desc:"Soft chunky knit for cooler days. Warm, stylish and easy to layer.",img:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=900&q=80",gallery:[]},
 {id:8,name:"Portable Bluetooth Speaker",cat:"Electronics",price:34500,old:43000,rating:4.8,desc:"Big sound, 20-hour playtime, waterproof — perfect for home and outdoors.",img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&q=80",gallery:[]},
];
let products=JSON.parse(localStorage.getItem("claim_products")||"null")||DEFAULTS;
let cart=JSON.parse(localStorage.getItem("claim_cart")||"[]");
let wishlist=JSON.parse(localStorage.getItem("claim_wish")||"[]");
let cat="All", pendingMain="", pendingGallery=[], editingId=null;
const naira=n=>"₦"+Number(n).toLocaleString("en-NG");
function save(){localStorage.setItem("claim_products",JSON.stringify(products));localStorage.setItem("claim_cart",JSON.stringify(cart));localStorage.setItem("claim_wish",JSON.stringify(wishlist));}
function toggleMenu(){document.getElementById("mobileMenu").classList.toggle("hidden")}
function setCat(btn){cat=btn.dataset.cat;document.querySelectorAll(".cat").forEach(b=>b.classList.toggle("active",b.dataset.cat===cat));render();window.scrollTo({top:document.getElementById("shop").offsetTop-80,behavior:"smooth"})}
function scrollToShop(){document.getElementById("shop").scrollIntoView({behavior:"smooth"})}
function render(){
 let q=(document.getElementById("searchInput")?.value||"").toLowerCase();
 let list=products.filter(p=>(cat==="All"||p.cat===cat)&&(p.name+" "+p.cat).toLowerCase().includes(q));
 let sort=document.getElementById("sort").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price); if(sort==="high")list.sort((a,b)=>b.price-a.price); if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
 document.getElementById("resultCount").textContent=list.length+" products";
 document.getElementById("grid").innerHTML=list.map(p=>`
 <article class="card"><img src="${p.img}" onclick="openProduct(${p.id})" alt="${p.name}">
 <div class="card-body"><small>${p.cat} • ★ ${p.rating}</small><b>${p.name}</b><div><span class="price">${naira(p.price)}</span> ${p.old?`<span class="old">${naira(p.old)}</span>`:""}</div>
 <div class="card-actions"><button onclick="toggleWish(${p.id})">${wishlist.includes(p.id)?"♥ Saved":"♡ Save"}</button><button onclick="addToCart(${p.id})">Add to Cart</button></div></div></article>`).join("")||"<p>No products found. Try another search.</p>";
 document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
 document.getElementById("wishCount").textContent=wishlist.length;
}
function openProduct(id){let p=products.find(x=>x.id===id);let imgs=[p.img,...(p.gallery||[])];
 document.getElementById("productDetail").innerHTML=`<div class="detail"><div><img id="mainDetailImg" src="${p.img}"><div class="gallery">${imgs.map((g,i)=>`<img src="${g}" class="${i===0?"active":""}" onclick="document.getElementById('mainDetailImg').src=this.src">`).join("")}</div></div>
 <div><small>${p.cat}</small><h2>${p.name}</h2><p>★ ${p.rating} • In stock</p><p style="font-size:26px;font-weight:900">${naira(p.price)} ${p.old?`<span class="old">${naira(p.old)}</span>`:""}</p><p>${p.desc}</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn-dark" onclick="addToCart(${p.id});closeModal();openDrawer('cart')">Add to Cart</button>
 <a class="btn-light" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent("Hello CLAIM, I want to order: "+p.name+" — "+naira(p.price))}">Order on WhatsApp</a></div></div></div>`;
 document.getElementById("productModal").classList.remove("hidden");}
function closeModal(){document.getElementById("productModal").classList.add("hidden")}
function addToCart(id){let f=cart.find(i=>i.id===id);f?f.qty++:cart.push({id,qty:1});save();render();openDrawer("cart")}
function toggleWish(id){wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();render()}
function openDrawer(type){document.getElementById("drawer").classList.remove("hidden");document.getElementById("drawerTitle").textContent=type==="cart"?"Your Cart":"Your Wishlist";
 let body=document.getElementById("drawerBody"),foot=document.getElementById("drawerFoot");
 if(type==="cart"){
  if(!cart.length){body.innerHTML="<p>Your cart is empty.</p>";foot.innerHTML="";return}
  let total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);
  body.innerHTML=cart.map(i=>{let p=products.find(x=>x.id===i.id);return `<div class="line"><img src="${p.img}"><b>${p.name}<br><small>${naira(p.price)}</small></b><div class="qty"><button onclick="changeQty(${i.id},-1)">−</button>${i.qty}<button onclick="changeQty(${i.id},1)">+</button></div></div>`}).join("");
  let msg="Hello CLAIM, I want to order:%0A"+cart.map(i=>{let p=products.find(x=>x.id===i.id);return p.name+" x "+i.qty+" = "+naira(p.price*i.qty)}).join("%0A")+"%0A Total: "+naira(total);
  foot.innerHTML=`<b>Total: ${naira(total)}</b><a class="wa-check" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${msg}">Checkout on WhatsApp →</a><button onclick="cart=[];save();render();openDrawer('cart')">Clear Cart</button>`;
 } else {
  body.innerHTML=wishlist.length?wishlist.map(id=>{let p=products.find(x=>x.id===id);return `<div class="line"><img src="${p.img}"><b>${p.name}<br>${naira(p.price)}</b><button onclick="addToCart(${id})">Add</button></div>`}).join(""):"<p>No saved items yet.</p>";foot.innerHTML="";
 }
}
function closeDrawer(){document.getElementById("drawer").classList.add("hidden")}
function changeQty(id,d){let f=cart.find(i=>i.id===id);f.qty+=d;if(f.qty<=0)cart=cart.filter(i=>i.id!==id);save();render();openDrawer("cart")}
// ADMIN
function isAdminPath(){return location.pathname.endsWith("/admin")||location.pathname.endsWith("/admin/")||location.search.includes("admin")||location.hash==="#/admin"}
function checkPass(){if(document.getElementById("passcode").value==="042008"){document.getElementById("adminLogin").classList.add("hidden");document.getElementById("adminDash").classList.remove("hidden");renderAdmin()}else{document.getElementById("passError").textContent="Wrong passcode. Try again."}}
function exitAdmin(){history.pushState({},"","/");document.getElementById("adminView").classList.add("hidden");document.getElementById("storeView").classList.remove("hidden")}
function readImage(e,kind){[...e.target.files].forEach(f=>{let r=new FileReader();r.onload=()=>{if(kind==="main"){pendingMain=r.result;let im=document.getElementById("mainPreview");im.src=r.result;im.classList.remove("hidden")}else{pendingGallery.push(r.result);let d=document.createElement("img");d.src=r.result;document.getElementById("galleryPreview").appendChild(d)}};r.readAsDataURL(f)})}
function saveProduct(e){e.preventDefault();let name=document.getElementById("pName").value;let price=+document.getElementById("pPrice").value;
 if(editingId){let p=products.find(x=>x.id===editingId);Object.assign(p,{name,cat:document.getElementById("pCat").value,price,old:+document.getElementById("pOld").value||null,desc:document.getElementById("pDesc").value||p.desc,img:pendingMain||p.img,gallery:[...(p.gallery||[]),...pendingGallery]})}
 else{products.unshift({id:Date.now(),name,cat:document.getElementById("pCat").value,price,old:+document.getElementById("pOld").value||null,desc:document.getElementById("pDesc").value||"New CLAIM product.",rating:4.8,img:pendingMain||"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80",gallery:pendingGallery})}
 save();resetForm();render();renderAdmin();alert("Product saved ✓")}
function resetForm(){editingId=null;pendingMain="";pendingGallery=[];document.querySelector("form").reset();document.getElementById("mainPreview").classList.add("hidden");document.getElementById("galleryPreview").innerHTML=""}
function renderAdmin(){document.getElementById("adminList").innerHTML=products.map(p=>`<div class="admin-row"><img src="${p.img}"><b>${p.name}<br><small>${naira(p.price)} • ${p.gallery?.length||0} gallery images</small></b><button onclick="editProduct(${p.id})">Edit</button><button onclick="deleteProduct(${p.id})">Delete</button></div>`).join("")}
function editProduct(id){let p=products.find(x=>x.id===id);editingId=id;document.getElementById("pName").value=p.name;document.getElementById("pCat").value=p.cat;document.getElementById("pPrice").value=p.price;document.getElementById("pOld").value=p.old||"";document.getElementById("pDesc").value=p.desc;window.scrollTo({top:0,behavior:"smooth"})}
function deleteProduct(id){if(confirm("Delete this product?")){products=products.filter(x=>x.id!==id);save();render();renderAdmin()}}
if(isAdminPath()){document.getElementById("storeView").classList.add("hidden");document.getElementById("adminView").classList.remove("hidden")}
render();
