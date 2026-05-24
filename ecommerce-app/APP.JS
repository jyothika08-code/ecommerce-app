const app = document.getElementById("app");
const cartBox = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalEl = document.getElementById("total");
const search = document.getElementById("search");
const login = document.getElementById("login");

let cart = [];

/* PRODUCTS */
const products = [
{
id:1,
name:"Apple Watch",
price:19999,
img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
},
{
id:2,
name:"Headphones",
price:2999,
img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},
{
id:3,
name:"Shoes",
price:2499,
img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
},
{
id:4,
name:"Smartphone",
price:15999,
img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
}
];

/* ROUTER */
function router(){
const id = location.hash.split("/")[1];

if(location.hash.startsWith("#product")){
showProduct(id);
}
else{
showHome();
}
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);

/* HOME */
function showHome(){

app.innerHTML = `
<div class="grid">
${products.map(p=>`
<div class="card">
<img src="${p.img}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>

<button onclick="location.hash='#product/${p.id}'">View</button>
<button onclick="addToCart(${p.id})">Add</button>
</div>
`).join("")}
</div>
`;
}

/* PRODUCT */
function showProduct(id){

const p = products.find(x=>x.id==id);

app.innerHTML = `
<div class="detail">
<img src="${p.img}">
<h2>${p.name}</h2>
<h3>₹${p.price}</h3>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>
`;
}

/* CART */
function addToCart(id){
const item = products.find(p=>p.id===id);
cart.push(item);
cartCount.innerText = cart.length;
renderCart();
}

function openCart(){
cartBox.classList.add("open");
}

function closeCart(){
cartBox.classList.remove("open");
}

function renderCart(){
cartItems.innerHTML = "";
let total = 0;

cart.forEach(i=>{
total += i.price;
cartItems.innerHTML += `<p>${i.name} - ₹${i.price}</p>`;
});

totalEl.innerText = "Total: ₹" + total;
}

/* CHECKOUT */
function checkout(){
alert("Order Placed 🎉");
cart = [];
cartCount.innerText = 0;
closeCart();
}

/* SEARCH */
search.addEventListener("input",(e)=>{
const value = e.target.value.toLowerCase();

const filtered = products.filter(p=>
p.name.toLowerCase().includes(value)
);

app.innerHTML = `
<div class="grid">
${filtered.map(p=>`
<div class="card">
<img src="${p.img}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addToCart(${p.id})">Add</button>
</div>
`).join("")}
</div>
`;
});

/* LOGIN */
function showLogin(){
login.style.display="flex";
}

function closeLogin(){
login.style.display="none";
}

/* INIT */
showHome();