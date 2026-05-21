const phoneNumber = "919600565365";

const categories = [
  "Sarees", "Churidar", "Night Dress", "Footwear", "Watches", "Ornaments",
  "Hand Bags", "Cosmetics", "Toiletries", "Soaps", "Shampoo", "Electronics Items"
];

const categoryImages = {
  Sarees: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
  Churidar: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=900&q=80",
  "Night Dress": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80",
  Footwear: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
  Watches: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  Ornaments: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
  "Hand Bags": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
  Cosmetics: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
  Toiletries: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",
  Soaps: "https://images.unsplash.com/photo-1607006483224-8dd6d8c7ae4d?auto=format&fit=crop&w=900&q=80",
  Shampoo: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
  "Electronics Items": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
};

const defaultProducts = [
  { id: "saree-rose", name: "Rose Gold Silk Saree", category: "Sarees", price: 2499, image: categoryImages.Sarees, description: "Soft silk finish with rose border." },
  { id: "churidar-lav", name: "Lavender Churidar Set", category: "Churidar", price: 1899, image: categoryImages.Churidar, description: "Elegant festive churidar with dupatta." },
  { id: "night-blush", name: "Blush Satin Night Dress", category: "Night Dress", price: 999, image: categoryImages["Night Dress"], description: "Smooth comfort satin nightwear." },
  { id: "heels-pearl", name: "Pearl Strap Heels", category: "Footwear", price: 1499, image: categoryImages.Footwear, description: "Dressy heels with pearl detail." },
  { id: "watch-minimal", name: "Minimal Rose Watch", category: "Watches", price: 2299, image: categoryImages.Watches, description: "Rose gold everyday watch." },
  { id: "ornament-kundan", name: "Kundan Ornament Set", category: "Ornaments", price: 1799, image: categoryImages.Ornaments, description: "Traditional necklace and earring set." },
  { id: "bag-cream", name: "Cream Structured Hand Bag", category: "Hand Bags", price: 1299, image: categoryImages["Hand Bags"], description: "Premium daily handbag." },
  { id: "cosmetic-glow", name: "Glow Beauty Kit", category: "Cosmetics", price: 899, image: categoryImages.Cosmetics, description: "Lip, cheek and eye essentials." },
  { id: "toiletry-soft", name: "Soft Care Toiletries", category: "Toiletries", price: 499, image: categoryImages.Toiletries, description: "Daily care travel-friendly pack." },
  { id: "soap-rose", name: "Rose Cream Soap Pack", category: "Soaps", price: 299, image: categoryImages.Soaps, description: "Gentle fragrant soap collection." },
  { id: "shampoo-herbal", name: "Herbal Shine Shampoo", category: "Shampoo", price: 399, image: categoryImages.Shampoo, description: "Smooth shine hair care." },
  { id: "earbuds-pink", name: "Blush Wireless Earbuds", category: "Electronics Items", price: 1999, image: categoryImages["Electronics Items"], description: "Compact electronics accessory." }
];

const reviews = [
  "Beautiful collection and quick WhatsApp ordering. The saree quality felt premium for the price.",
  "I loved the cosmetics kit and handbag. The site is easy to browse on mobile.",
  "Elegant products, clear categories and friendly service from Glow & Grace."
];

let activeCategory = "All";
let reviewIndex = 0;
let cart = JSON.parse(localStorage.getItem("glowCart") || "[]");

const $ = (selector) => document.querySelector(selector);
const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;
const getProducts = () => JSON.parse(localStorage.getItem("glowProducts") || "null") || defaultProducts;
const saveCart = () => localStorage.setItem("glowCart", JSON.stringify(cart));

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function route() {
  const hash = location.hash.replace("#", "") || "home";
  document.querySelectorAll(".page").forEach((page) => page.classList.toggle("active", page.id === hash));
  if (hash === "cart") renderCart();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCategories() {
  const list = $("#categoryList");
  list.innerHTML = ["All", ...categories].map((category) => (
    `<button class="${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
  )).join("");

  $("#featuredCategories").innerHTML = categories.slice(0, 10).map((category) => (
    `<article class="category-card" data-category="${category}" style="background-image:url('${categoryImages[category]}')"><h3>${category.replace(" Items", "")}</h3></article>`
  )).join("");

  document.querySelectorAll("[data-category]").forEach((el) => {
    el.addEventListener("click", () => {
      activeCategory = el.dataset.category;
      location.hash = "home";
      renderCategories();
      renderProducts();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderProducts() {
  const term = ($("#searchInput")?.value || "").toLowerCase().trim();
  const sort = $("#sortSelect")?.value || "featured";
  let products = getProducts().filter((product) => {
    const inCategory = activeCategory === "All" || product.category === activeCategory;
    const inSearch = [product.name, product.category, product.description].join(" ").toLowerCase().includes(term);
    return inCategory && inSearch;
  });

  if (sort === "low") products.sort((a, b) => a.price - b.price);
  if (sort === "high") products.sort((a, b) => b.price - a.price);

  $("#productResultCount").textContent = `${products.length} products`;
  $("#productGrid").innerHTML = products.map((product) => (
    `<article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <div class="product-body">
        <div class="product-meta">
          <div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
          </div>
          <span class="price">${money(product.price)}</span>
        </div>
        <div class="card-actions">
          <button class="primary-btn" data-add="${product.id}">Add to Cart</button>
          <button class="wish" aria-label="Add ${product.name} to wishlist">♡</button>
        </div>
      </div>
    </article>`
  )).join("") || `<p>No products found. Try another category or search.</p>`;

  document.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addToCart(button.dataset.add)));
}

function addToCart(productId) {
  if (cart.some((item) => item.id === productId)) {
    showToast("Item already added to cart.");
    return;
  }
  const product = getProducts().find((item) => item.id === productId);
  if (!product) return;
  cart.push({ ...product, quantity: 1 });
  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart.`);
}

function updateCartCount() {
  $("#cartCount").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  const wrap = $("#cartItems");
  if (!cart.length) {
    wrap.innerHTML = `<div class="cart-row"><p>Your cart is empty. Add something lovely from the collection.</p></div>`;
    $("#cartTotal").textContent = money(0);
    $("#orderForm").classList.add("hidden");
    return;
  }
  wrap.innerHTML = cart.map((item) => (
    `<article class="cart-row">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${money(item.price)}</p>
      </div>
      <div class="qty">
        <button data-dec="${item.id}" aria-label="Decrease quantity">-</button>
        <strong>${item.quantity}</strong>
        <button data-inc="${item.id}" aria-label="Increase quantity">+</button>
      </div>
      <button class="remove" data-remove="${item.id}">Remove</button>
    </article>`
  )).join("");

  document.querySelectorAll("[data-inc]").forEach((btn) => btn.onclick = () => changeQty(btn.dataset.inc, 1));
  document.querySelectorAll("[data-dec]").forEach((btn) => btn.onclick = () => changeQty(btn.dataset.dec, -1));
  document.querySelectorAll("[data-remove]").forEach((btn) => btn.onclick = () => removeCart(btn.dataset.remove));
  $("#cartTotal").textContent = money(cartTotal());
  buildOrderPreview();
}

function changeQty(id, delta) {
  cart = cart.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item);
  saveCart();
  updateCartCount();
  renderCart();
}

function removeCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function buildOrderPreview() {
  const lines = cart.map((item) => `${item.name} x ${item.quantity} - ${money(item.price * item.quantity)}`);
  $("#orderPreview").value = `Ordered Items:\n${lines.join("\n")}\n\nTotal Amount: ${money(cartTotal())}`;
}

function initReviewSlider() {
  const render = () => $("#reviewText").textContent = reviews[reviewIndex];
  $("#prevReview").onclick = () => { reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length; render(); };
  $("#nextReview").onclick = () => { reviewIndex = (reviewIndex + 1) % reviews.length; render(); };
  setInterval(() => { reviewIndex = (reviewIndex + 1) % reviews.length; render(); }, 4500);
  render();
}

function initForms() {
  $("#checkoutBtn").onclick = () => {
    if (!cart.length) return showToast("Your cart is empty.");
    $("#orderForm").classList.remove("hidden");
    buildOrderPreview();
    $("#orderForm").scrollIntoView({ behavior: "smooth" });
  };

  $("#orderForm").onsubmit = (event) => {
    event.preventDefault();
    const message = [
      "Glow & Grace Order",
      `Customer Name: ${$("#customerName").value}`,
      `Mobile Number: ${$("#customerMobile").value}`,
      `Address: ${$("#customerAddress").value}`,
      "",
      $("#orderPreview").value
    ].join("\n");
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  $("#loginForm").onsubmit = (event) => {
    event.preventDefault();
    localStorage.setItem("glowUser", JSON.stringify({
      name: $("#loginName").value,
      email: $("#loginEmail").value
    }));
    $("#loginStatus").textContent = "Login successful. You can browse products, add items to cart and place orders.";
  };

  $("#contactForm").onsubmit = (event) => {
    event.preventDefault();
    showToast("Thank you. Glow & Grace will contact you soon.");
    event.target.reset();
  };
}

function boot() {
  setTimeout(() => $("#loader").classList.add("hidden"), 700);
  renderCategories();
  renderProducts();
  updateCartCount();
  initReviewSlider();
  initForms();
  route();

  $("#searchInput").addEventListener("input", renderProducts);
  $("#sortSelect").addEventListener("change", renderProducts);
  $("#menuToggle").addEventListener("click", () => $("#topNav").classList.toggle("open"));
  $("#categoryToggle").addEventListener("click", () => $("#categoryList").classList.toggle("hidden"));
  window.addEventListener("hashchange", route);
}

document.addEventListener("DOMContentLoaded", boot);
