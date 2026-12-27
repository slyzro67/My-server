// Edit the server address and demo products here.
const SERVER_IP = "play.example.com";

const products = [
  {id:"vip", name:"VIP", price:250, icon:"✦", description:"A sample starter rank with optional cosmetic perks.", featured:false},
  {id:"mvp", name:"MVP", price:500, icon:"◆", description:"A sample mid-tier rank for your community.", featured:true},
  {id:"legend", name:"LEGEND", price:900, icon:"★", description:"A sample top-tier rank with extra cosmetic perks.", featured:false}
];

let cart = {};
const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
$("server-ip").textContent = SERVER_IP;

function money(value){ return "NPR " + value.toLocaleString("en-IN"); }

function renderProducts(){
  $("products").innerHTML = products.map(p => `
    <article class="product ${p.featured ? "featured" : ""}">
      <div class="rank-icon">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="product-bottom">
        <span class="price">${money(p.price)}</span>
        <button class="add-button" data-add="${p.id}">ADD TO CART</button>
      </div>
    </article>`).join("");
}
function renderCart(){
  const entries = Object.entries(cart).filter(([,qty]) => qty > 0);
  $("cart-count").textContent = entries.reduce((sum,[,qty])=>sum+qty,0);
  if(!entries.length){ $("cart-items").innerHTML = '<p class="empty">Your cart is empty.</p>'; }
  else {
    $("cart-items").innerHTML = entries.map(([id,qty])=>{
      const p=products.find(item=>item.id===id);
      return `<div class="cart-row"><div><strong>${p.name}</strong><small>${money(p.price)} each</small></div>
      <div class="qty"><button data-change="${id}" data-delta="-1" aria-label="Decrease ${p.name}">−</button><span>${qty}</span><button data-change="${id}" data-delta="1" aria-label="Increase ${p.name}">+</button></div></div>`;
    }).join("");
  }
  const total=entries.reduce((sum,[id,qty])=>sum+products.find(p=>p.id===id).price*qty,0);
  $("cart-total").textContent=money(total);
  $("checkout").disabled=!entries.length;
  $("checkout").style.opacity=entries.length?1:.5;
}
function openCart(){
  $("cart-panel").classList.add("open");
  $("cart-panel").setAttribute("aria-hidden","false");
  $("overlay").hidden=false;
}
function closeCart(){
  $("cart-panel").classList.remove("open");
  $("cart-panel").setAttribute("aria-hidden","true");
  $("overlay").hidden=true;
}
$("products").addEventListener("click",e=>{
  const button=e.target.closest("[data-add]");
  if(!button)return;
  const id=button.dataset.add;
  cart[id]=(cart[id]||0)+1;
  renderCart(); openCart();
});
$("cart-items").addEventListener("click",e=>{
  const button=e.target.closest("[data-change]");
  if(!button)return;
  const id=button.dataset.change;
  cart[id]=(cart[id]||0)+Number(button.dataset.delta);
  if(cart[id]<=0)delete cart[id];
  renderCart();
});
$("cart-open").addEventListener("click",openCart);
$("cart-close").addEventListener("click",closeCart);
$("overlay").addEventListener("click",closeCart);
$("copy-ip").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(SERVER_IP);$("copy-status").textContent="Copied!";}
  catch{$("copy-status").textContent="Copy manually: "+SERVER_IP;}
});
$("checkout").addEventListener("click",()=>{
  const items=Object.entries(cart).map(([id,qty])=>`${products.find(p=>p.id===id).name} × ${qty}`).join(", ");
  $("order-message").textContent=`Demo order: ${items}. This is only a browser-side sample. No payment was taken, no personal details were collected, and no Minecraft rank was delivered.`;
  closeCart(); $("modal-wrap").hidden=false;
  cart={};renderCart();
});
function closeModal(){$("modal-wrap").hidden=true;}
$("modal-close").addEventListener("click",closeModal);
$("modal-done").addEventListener("click",closeModal);
renderProducts();renderCart();
