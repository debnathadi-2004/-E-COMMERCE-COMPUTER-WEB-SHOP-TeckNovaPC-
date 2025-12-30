// ===============================
// UI / NAVIGATION
// ===============================
const navLinks = document.querySelectorAll("nav ul li a");
navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

// ===============================
// PRODUCT DATA
// ===============================
const products = [
  { id: 1, name: "Asus TUF Gaming A15", category: "laptops", price: 1599, image: "assets/images/products/Asus TUF Gaming A15.png" },
  { id: 2, name: "HP Envy x360 15", category: "laptops", price: 1299, image: "assets/images/products/HP Envy x360 15 02.png" },
  { id: 5, name: "Intel Core i9 Gaming Tower", category: "desktops", price: 2099, image: "assets/images/products/Intel Core i9 Gaming Tower.png" },
  { id: 9, name: "AMD Ryzen 7 7800X3D", category: "components", price: 399, image: "assets/images/products/AMD Ryzen 7 7800X3D.png" },
  // ... rest of your 20 products
];

// ===============================
// PRODUCT RENDERING
// ===============================
function renderProducts(category = "all") {
  const container = document.querySelector(".product-grid");
  if (!container) return;

  container.innerHTML = "";
  const filtered = category === "all" ? products : products.filter(p => p.category === category);

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">৳${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

// ===============================
// CART LOGIC (LocalStorage)
// ===============================
function addToCart(id) {
  const item = products.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.find(i => i.id === id)) {
    alert(`${item.name} is already in your cart!`);
    return;
  }

  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${item.name} added to cart!`);
}

function renderCart() {
  const container = document.querySelector(".cart-items");
  if (!container) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p class='empty-cart'>Your cart is empty.</p>";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>৳${item.price}</p>
      <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
    `;
    container.appendChild(row);
  });

  const totalDiv = document.createElement("div");
  totalDiv.className = "cart-total";
  totalDiv.innerHTML = `
    <h3>Total: ৳${total.toFixed(2)}</h3>
    <button class="checkout-btn" onclick="handleCheckout()">Checkout</button>
  `;
  container.appendChild(totalDiv);
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
});