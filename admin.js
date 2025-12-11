let productsAdmin = JSON.parse(localStorage.getItem("products")) || [];
let ordersAdmin = JSON.parse(localStorage.getItem("orders")) || [];
function renderProducts() {
  const list = document.getElementById("product-list");
  if (!list) return;
  productsAdmin = JSON.parse(localStorage.getItem("products")) || [];
  list.innerHTML = "";
  productsAdmin.forEach((p,i)=>{
    const li=document.createElement("li");
    li.innerHTML = `
      <div>${p.name} - $${p.price}</div>
      <div><button onclick="removeProduct(${i})" class="remove-btn">Delete</button></div>`;
    list.appendChild(li);
  });
}
function addProduct() {
  const name=document.getElementById("p-name").value.trim();
  const price=document.getElementById("p-price").value.trim();
  const img=document.getElementById("p-img").value.trim();
  if (!name||!price){alert("Fill fields");return;}
  productsAdmin.push({name,price:Number(price),img});
  localStorage.setItem("products",JSON.stringify(productsAdmin));
  renderProducts();
  document.getElementById("p-name").value="";
  document.getElementById("p-price").value="";
  document.getElementById("p-img").value="";
}
function removeProduct(i){
  productsAdmin.splice(i,1);
  localStorage.setItem("products",JSON.stringify(productsAdmin));
  renderProducts();
}
function renderAdminOrders(){
  const list=document.getElementById("admin-orders");
  if(!list)return;
  ordersAdmin=JSON.parse(localStorage.getItem("orders"))||[];
  list.innerHTML="";
  ordersAdmin.forEach((o,i)=>{
    const li=document.createElement("li");
    li.innerHTML=`
      <div><strong>User:</strong> ${o.user}<br>
      <strong>Date:</strong> ${o.date}<br>
      <strong>Payment:</strong> ${o.payment}<br>
      <strong>Status:</strong> ${o.status}</div>
      <div><button onclick="approveOrder(${i})">Approve</button></div>`;
    list.appendChild(li);
  });
}
function approveOrder(i){
  const orders=JSON.parse(localStorage.getItem("orders"))||[];
  orders[i].status="Approved";
  localStorage.setItem("orders",JSON.stringify(orders));
  renderAdminOrders();
}
renderProducts();
renderAdminOrders();