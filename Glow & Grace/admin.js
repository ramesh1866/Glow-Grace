const adminCredentials = { username: "admin", password: "pearl135" };

const adminCategories = [
  "Sarees", "Churidar", "Night Dress", "Footwear", "Watches", "Ornaments",
  "Hand Bags", "Cosmetics", "Toiletries", "Soaps", "Shampoo", "Electronics Items"
];

const starterProducts = [
  { id: "saree-rose", name: "Rose Gold Silk Saree", category: "Sarees", price: 2499, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80", description: "Soft silk finish with rose border." },
  { id: "churidar-lav", name: "Lavender Churidar Set", category: "Churidar", price: 1899, image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=900&q=80", description: "Elegant festive churidar with dupatta." },
  { id: "night-blush", name: "Blush Satin Night Dress", category: "Night Dress", price: 999, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80", description: "Smooth comfort satin nightwear." },
  { id: "heels-pearl", name: "Pearl Strap Heels", category: "Footwear", price: 1499, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80", description: "Dressy heels with pearl detail." }
];

const $ = (selector) => document.querySelector(selector);
const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;
const getProducts = () => JSON.parse(localStorage.getItem("glowProducts") || "null") || starterProducts;
const saveProducts = (products) => localStorage.setItem("glowProducts", JSON.stringify(products));

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function isAdmin() {
  return sessionStorage.getItem("glowAdmin") === "true";
}

function showDashboard() {
  $("#loginPanel").classList.add("hidden");
  $("#dashboard").classList.remove("hidden");
  renderAdminProducts();
}

function protectRoute() {
  if (isAdmin()) showDashboard();
}

function renderCategoryOptions() {
  $("#productCategory").innerHTML = adminCategories.map((category) => (
    `<option value="${category}">${category}</option>`
  )).join("");
}

function resetForm() {
  $("#productForm").reset();
  $("#productId").value = "";
  $("#formTitle").textContent = "Add Product";
}

function renderAdminProducts() {
  const products = getProducts();
  $("#adminProductList").innerHTML = products.map((product) => (
    `<article class="admin-item">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <h3>${product.name}</h3>
        <p>${product.category} · ${money(product.price)}</p>
        <p>${product.description}</p>
      </div>
      <div class="admin-actions">
        <button class="icon-btn" data-edit="${product.id}">Edit</button>
        <button class="icon-btn" data-delete="${product.id}">Delete</button>
      </div>
    </article>`
  )).join("");

  document.querySelectorAll("[data-edit]").forEach((button) => button.onclick = () => editProduct(button.dataset.edit));
  document.querySelectorAll("[data-delete]").forEach((button) => button.onclick = () => deleteProduct(button.dataset.delete));
}

function editProduct(id) {
  const product = getProducts().find((item) => item.id === id);
  if (!product) return;
  $("#formTitle").textContent = "Edit Product";
  $("#productId").value = product.id;
  $("#productName").value = product.name;
  $("#productPrice").value = product.price;
  $("#productCategory").value = product.category;
  $("#productDescription").value = product.description;
  $("#productImageUrl").value = product.image;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteProduct(id) {
  saveProducts(getProducts().filter((product) => product.id !== id));
  renderAdminProducts();
  showToast("Product deleted.");
}

function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function saveProduct(event) {
  event.preventDefault();
  const products = getProducts();
  const existingId = $("#productId").value;
  const fileImage = await readImageAsDataUrl($("#productImage").files[0]);
  const existing = products.find((item) => item.id === existingId);
  const product = {
    id: existingId || `product-${Date.now()}`,
    name: $("#productName").value.trim(),
    price: Number($("#productPrice").value),
    category: $("#productCategory").value,
    description: $("#productDescription").value.trim(),
    image: fileImage || $("#productImageUrl").value.trim() || existing?.image || "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80"
  };

  const nextProducts = existingId
    ? products.map((item) => item.id === existingId ? product : item)
    : [product, ...products];

  saveProducts(nextProducts);
  resetForm();
  renderAdminProducts();
  showToast("Product saved.");
}

function bootAdmin() {
  renderCategoryOptions();
  protectRoute();

  $("#adminLoginForm").onsubmit = (event) => {
    event.preventDefault();
    const ok = $("#adminUser").value === adminCredentials.username && $("#adminPass").value === adminCredentials.password;
    if (!ok) {
      $("#adminLoginStatus").textContent = "Invalid admin credentials.";
      return;
    }
    sessionStorage.setItem("glowAdmin", "true");
    showDashboard();
  };

  $("#productForm").onsubmit = saveProduct;
  $("#resetForm").onclick = resetForm;
}

document.addEventListener("DOMContentLoaded", bootAdmin);
