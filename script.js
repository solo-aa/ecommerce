// product defaults (if none present)
const defaultProducts = [
  { name: "Phone", price: 300, img: "" },
  { name: "Laptop", price: 700, img: "" },
  { name: "Headphones", price: 100, img: "" }
];

if (!localStorage.getItem("products")) {
  localStorage.setItem("products", JSON.stringify(defaultProducts));
}

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); }
function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = cart.length;
}
function addToCart(name, price) {
  cart.push({ name, price });
  saveCart();
  updateCartCount();
  alert(name + " added to cart");
}
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  displayCart();
  updateCartCount();
}
function loadProducts() {
  const container = document.getElementById("products");
  if (!container) return;
  products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
  container.innerHTML = "";
  products.forEach((p, i) => {
    const img = p.img && p.img.length ? p.img : "https://via.placeholder.com/300x200";
    container.innerHTML += `
      <div class="product">
        <img src="${img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
      </div>
    `;
  });
}
function displayCart() {
  const items = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  if (!items) return;
  items.innerHTML = "";
  let total = 0;
  cart.forEach((c, i) => {
    total += Number(c.price);
    const li = document.createElement("li");
    li.innerHTML = `
      <div>${c.name} - $${c.price}</div>
      <div><button class="remove-btn" onclick="removeFromCart(${i})">Remove</button></div>
    `;
    items.appendChild(li);
  });
  totalPriceEl.textContent = total;
}
function placeOrder() {
  if (!cart.length) { alert("Cart is empty"); return; }
  const paymentEl = document.getElementById("payment");
  const payment = paymentEl ? paymentEl.value : "Unknown";
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const user = localStorage.getItem("loggedInUser") || "admin";
  const order = {
    user,
    cart,
    payment,
    date: new Date().toLocaleString(),
    status: "Pending"
  };
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  cart = [];
  saveCart();
  displayCart();
  updateCartCount();
  alert("Payment successful via " + payment);
  window.location.href = "orders.html";
}
updateCartCount();
loadProducts();
displayCart();