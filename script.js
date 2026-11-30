const products=[
{id:1,name:"Essential Oversized Tee",aud:"Unisex",cat:"T-shirts",price:899,old:1199,tag:"BESTSELLER",art:"tee",bg:"#211f1b",glow:"#927b59"},
{id:2,name:"Heavyweight Hoodie",aud:"Men",cat:"Hoodies",price:2199,old:null,tag:"NEW DROP",art:"hoodie",bg:"#22211e",glow:"#a69a83"},
{id:3,name:"Relaxed Linen Shirt",aud:"Men",cat:"Shirts",price:1699,old:1999,tag:"-15%",art:"shirt",bg:"#25221c",glow:"#b09b7c"},
{id:4,name:"Straight Fit Denim",aud:"Women",cat:"Jeans",price:1999,old:null,tag:"",art:"jeans",bg:"#1b2027",glow:"#66758a"},
{id:5,name:"Everyday Bomber",aud:"Unisex",cat:"Jackets",price:3299,old:3799,tag:"LIMITED",art:"jacket",bg:"#211e19",glow:"#9d805a"},
{id:6,name:"Studio Midi Skirt",aud:"Women",cat:"Bottoms",price:1799,old:null,tag:"NEW",art:"skirt",bg:"#211e1a",glow:"#a18c70"},
{id:7,name:"After Hours Dress",aud:"Women",cat:"Dresses",price:2499,old:null,tag:"",art:"dress",bg:"#211f1d",glow:"#98836e"},
{id:8,name:"NOIR Everyday Cap",aud:"Accessories",cat:"Accessories",price:699,old:899,tag:"",art:"cap",bg:"#201e19",glow:"#a18b65"}
];
const money=n=>"₹"+n.toLocaleString("en-IN");let filter="All",cart=JSON.parse(localStorage.getItem("noir-fashion-cart")||"[]"),wish=[];
const $=id=>document.getElementById(id);
function draw(){let q=$("search").value.toLowerCase().trim();let list=products.filter(p=>(filter==="All"||p.aud===filter||p.cat===filter)&&(p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q)||p.aud.toLowerCase().includes(q)));$("products").innerHTML=list.map(p=>`<article class="card"><div class="photo" style="--bg-card:${p.bg};--glow:${p.glow}">${p.tag?`<span class="tag">${p.tag}</span>`:""}<button class="wish ${wish.includes(p.id)?"on":""}" data-wish="${p.id}" aria-label="Add to wishlist">♡</button><div class="garment ${p.art}"></div><button class="add" data-add="${p.id}">ADD TO BAG +</button></div><div class="details"><div class="detail-row"><span class="name">${p.name}</span><span class="price">${money(p.price)}${p.old?`<span class="old">${money(p.old)}</span>`:""}</span></div><div class="sub">${p.aud.toUpperCase()} · ${p.cat.toUpperCase()} · S / M / L / XL</div></div></article>`).join("");$("empty").hidden=list.length>0}
function save(){localStorage.setItem("noir-fashion-cart",JSON.stringify(cart));drawCart()}
function add(id){let x=cart.find(i=>i.id===id);if(x)x.qty++;else cart.push({id,qty:1});save();toast("Added to your bag.")}
function drawCart(){let n=cart.reduce((a,x)=>a+x.qty,0);$("count").textContent=n;$("bagCount").textContent=`(${n})`;$("subtotal").textContent=money(cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0));$("cartLines").innerHTML=cart.length?cart.map(x=>{let p=products.find(p=>p.id===x.id);return `<div class="cart-item"><div class="cart-preview"><div class="garment ${p.art}"></div></div><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty"><button data-qty="${p.id}" data-d="-1">−</button>${x.qty}<button data-qty="${p.id}" data-d="1">+</button></div></div><button class="remove" data-remove="${p.id}">REMOVE</button></div>`}).join(""):'<div class="cart-empty">Your bag is empty.<br>Find something you love.</div>'}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2100)}
function open(){ $("drawer").classList.add("open");$("shade").classList.add("show")}
function close(){ $("drawer").classList.remove("open");$("shade").classList.remove("show")}
$("filters").addEventListener("click",e=>{let b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));draw()});
document.querySelectorAll("[data-nav]").forEach(a=>a.addEventListener("click",()=>{filter=a.dataset.nav;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));draw()}));
$("products").addEventListener("click",e=>{let a=e.target.closest("[data-add]"),w=e.target.closest("[data-wish]");if(a)add(+a.dataset.add);if(w){let id=+w.dataset.wish;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];draw()}});
$("search").addEventListener("input",draw);$("searchJump").onclick=()=>$("search").focus();$("openCart").onclick=open;$("closeCart").onclick=close;$("shade").onclick=close;
$("cartLines").addEventListener("click",e=>{let q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){let x=cart.find(i=>i.id===+q.dataset.qty);x.qty+=+q.dataset.d;if(x.qty<1)cart=cart.filter(i=>i!==x);save()}if(r){cart=cart.filter(i=>i.id!==+r.dataset.remove);save()}});
$("checkout").onclick=()=>toast("Demo checkout only — payments are not connected.");
$("newsletter").onsubmit=e=>{e.preventDefault();$("newsMsg").textContent="Thanks for joining NOIR. (Demo form — no email sent.)";e.target.reset()};
$("menu").onclick=()=>toast("Explore the collection using the filters below.");
draw();drawCart();
