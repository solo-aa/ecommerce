const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
const currentUser = localStorage.getItem("loggedInUser");
const ordersEl = document.getElementById("orders");
if (ordersEl) {
  ordersEl.innerHTML="";
  if (localStorage.getItem("admin")) {
    allOrders.forEach(o=>{
      const li=document.createElement("li");
      li.innerHTML=`
        <div><strong>User:</strong> ${o.user}</div>
        <div><strong>Date:</strong> ${o.date}</div>
        <div><strong>Payment:</strong> ${o.payment}</div>
        <div><strong>Status:</strong> ${o.status}</div>`;
      ordersEl.appendChild(li);
    });
  } else {
    allOrders.filter(o=>o.user===currentUser).forEach(o=>{
      const li=document.createElement("li");
      li.innerHTML=`
        <div><strong>Date:</strong> ${o.date}</div>
        <div><strong>Payment:</strong> ${o.payment}</div>
        <div><strong>Status:</strong> ${o.status}</div>`;
      ordersEl.appendChild(li);
    });
    if (!allOrders.some(o=>o.user===currentUser)) {
      ordersEl.innerHTML="<p>No orders found.</p>";
    }
  }
}