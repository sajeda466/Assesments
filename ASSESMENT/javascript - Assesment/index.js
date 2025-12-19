const products = [
  { id: 1, name: "Common Projects Bball High", price: 549, image: "https://via.placeholder.com/100" },
  { id: 2, name: "Maison Margiela Sneakers", price: 870, image: "https://via.placeholder.com/100" },
  { id: 3, name: "Our Legacy Brushed Scarf", price: 349, image: "https://via.placeholder.com/100" }
];

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  let cart = getCart();
  let item = cart.find(p => p.id === id);

  if (item) {
    item.qty += 1;
  } else {
    let product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  alert("Product added to cart");
}

function displayCart() {
  const cartItems = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");

  if (!cartItems) return; 

  let cart = getCart();
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}">
        <p>${item.name}</p>
        <p>Qty: ${item.qty}</p>
        <p>$${item.price}</p>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  });

  totalEl.innerText = "Total: $" + total;
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  displayCart();
}

displayCart();
