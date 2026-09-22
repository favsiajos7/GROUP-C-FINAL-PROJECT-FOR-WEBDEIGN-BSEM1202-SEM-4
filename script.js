/* ===== Lambano Market SL - Shared Logic ===== */

// ---------- PRODUCT CATALOG ----------
// DEFAULT_PRODUCTS is the built-in starter catalog. PRODUCTS is the live,
// mutable catalog used across the site — it starts as a copy of the
// defaults, then gets overwritten by whatever is saved in localStorage
// (i.e. changes made by an admin via the admin dashboard).
const DEFAULT_PRODUCTS = [
  { id: "p1", name: "Palm Oil", category: "Oils & Fats", price: 219, img: "./image/plamoil.jpeg", desc: "Organic red palm oil directly from local farmers.", popular: true },
  { id: "p2", name: "Cassava Leaves", category: "Leaves", price: 35, img: "./image/cassava l.jpeg", desc: "Fresh cassava leaves from local farms, ready to cook.", popular: true },
  { id: "p3", name: "Groundnuts", category: "Nuts & Seeds", price: 180, img: "./image/peanut.jpeg", desc: "Fresh groundnuts packaged for homes and businesses.", popular: true },
  { id: "p4", name: "Cayenne Pepper (Ground)", category: "Spices", price: 45, img: "./image/pepper.jpg", desc: "Pre-ground hot pepper mix for quick seasoning.", popular: true },
  { id: "p5", name: "Dried Kini Fish", category: "Proteins", price: 250, img: "./image/Kini-Smoked-Fish.jpg", desc: "Smoked and dried fish, ready for soups and stews.", popular: true },
  { id: "p6", name: "Rice (Local, 5kg)", category: "Grains", price: 320, img: "./image/rice.jpeg", desc: "Locally grown rice, cleaned and bagged.", popular: false },
  { id: "p7", name: "Dry Okra", category: "Vegetables", price: 60, img: "./image/okra.png", desc: "Fresh okra harvested And sun dried.", popular: false },
  { id: "p8", name: "Onions (5KG Net Bag)", category: "Vegetables", price: 250, img: "./image/onions.jpeg", desc: "Fresh onions, perfect for everyday cooking.", popular: false },
  { id: "p9", name: "Garri (Processed Cassava)", category: "Grains", price: 170, img: "./image/garri.webp", desc: "Pre-processed garri, ready for quick meals.", popular: false },
  { id: "p10", name: "Ginger (Sun Dry)", category: "Spices", price: 40, img: "./image/ginger.jpg", desc: "Fresh ginger root, washed and ready.", popular: false },
  { id: "p11", name: "Catfish (Smoked)", category: "Proteins", price: 150, img: "./image/catfish.jpeg", desc: "Dried catfish for soups and sauces.", popular: false },
  { id: "p12", name: "Plantain (Bunch)", category: "Vegetables", price: 600, img: "./image/plantained.jpeg", desc: "Ripe plantains, harvested fresh.", popular: false },
  { id: "p13", name: "Tola (sun Dry)", category: "Spices", price: 80, img: "./image/tola.png", desc: "Spices Cidar", popular: false },
  { id: "p14", name: "Hot & Spicy Benny ", category: "Spices", price: 80, img: "./image/benny.jpeg", desc: "Mix with fish, pepper and salt.", popular: false },
  { id: "p15", name: "Fonio (Funday)", category: "Grains", price: 180, img: "./image/fonio.jpeg", desc: " Rich in B vitamins, high resistant starch content", popular: false },
  { id: "p16", name: "Crayfish (Ground)", category: "Proteins", price: 150, img: "./image/crayfish.jpg", desc: "Dried crayfish for soups and sauces.", popular: false },
  { id: "p17", name: "Plantain (Bunch green)", category: "Vegetables", price: 90, img: "./image/plantains.jpg", desc: "Green plantains, harvested fresh.", popular: false },
  { id: "p18", name: "Pumpkin (Seeds)", category: "Nuts & Seeds", price: 150, img: "./image/pumpkin.jpg", desc: "Fresh pumpkin seeds, rich in nutrients.", popular: false },
  { id: "p19", name: "Tumeric (Powder)", category: "Spices", price: 60, img: "./image/tumeric.png", desc: "Tumeric Powder", popular: false },
  { id: "p20", name: "Coconut Oil (Hot Press)", category: "Oils & Fats", price: 280, img: "./image/coconut oil.png", desc: "Cooking oil", popular: false },
  { id: "p21", name: "Multon (Meat Goat)", category: "Proteins", price: 165, img: "./image/meat.jpeg", desc: "fresh meat.", popular: false },
  { id: "p22", name: "Beef (Meat Cow)", category: "Proteins", price: 150, img: "./image/meat.jpeg", desc: "fresh.", popular: false },
  { id: "p23", name: "Pepper (Fresh)", category: "Vegetables", price: 80, img: "./image/pepper.jpeg", desc: "Habanero Pepper, harvested fresh.", popular: false },
  { id: "p24", name: "Hibiscuss Tea (Dry)", category: "Spices", price: 60, img: "./image/hibiscuss.jpeg", desc: " fresh.", popular: false },
  { id: "p25", name: "Cow Foot (Per-cooked)", category: "Proteins", price: 150, img: "./image/cowfoot.jpeg", desc: "Pre-cooked cow foot.", popular: false },
  { id: "p26", name: "Chicken (Local)", category: "Proteins", price: 200, img: "./image/chicken.jpeg", desc: "Dressed contri Fowl.", popular: false },
];

let PRODUCTS = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
let CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// ---------- STORAGE HELPERS ----------
const STORAGE_KEYS = {
  cart: "lambano_cart",
  user: "lambano_user",
  users: "lambano_users",
  orders: "lambano_orders",
  addresses: "lambano_addresses",
  wishlist: "lambano_wishlist",
  products: "lambano_products"
};

// Load any admin-saved catalog from localStorage, overwriting the in-memory
// PRODUCTS/CATEGORIES. Runs once, immediately, before any page code below
// this script tag reads PRODUCTS.
(function loadProductCatalog() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.products));
    if (Array.isArray(saved) && saved.length) {
      PRODUCTS = saved;
    } else {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(PRODUCTS));
    }
  } catch (e) { /* fall back to DEFAULT_PRODUCTS already assigned above */ }
  CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
})();

function saveProductCatalog() {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(PRODUCTS));
  CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
}
function addProduct(product) {
  const id = "p" + Date.now();
  PRODUCTS.push({ id, popular: false, ...product });
  saveProductCatalog();
  return id;
}
function updateProduct(id, updates) {
  const idx = PRODUCTS.findIndex(p => p.id === id);
  if (idx === -1) return false;
  PRODUCTS[idx] = { ...PRODUCTS[idx], ...updates, id };
  saveProductCatalog();
  return true;
}
function deleteProduct(id) {
  PRODUCTS = PRODUCTS.filter(p => p.id !== id);
  saveProductCatalog();
}
function resetProductCatalog() {
  PRODUCTS = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveProductCatalog();
}

function getCart() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.cart)) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  updateCartCount();
}
function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.user)) || null; }
  catch (e) { return null; }
}
function getUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.users)) || []; }
  catch (e) { return []; }
}

// ---------- ROLES & PERMISSIONS ----------
// This is a client-side-only role gate (no backend), so it keeps the admin
// UI hidden from regular users but is NOT real security — anyone who edits
// their own localStorage in dev tools could bypass it. Fine for a demo/
// school project; would need a real backend + server-side auth for
// production use with real payments.
const SUPER_ADMIN_EMAIL = "amoatengq5@gmail.com";

function getUserRole(user) {
  if (!user || !user.email) return null;
  if (user.email.toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase()) return "superadmin";
  return user.role || "customer";
}
function isAdmin(user) {
  const role = getUserRole(user);
  return role === "admin" || role === "superadmin";
}
function isSuperAdmin(user) {
  return getUserRole(user) === "superadmin";
}
// Promote/demote a user by email. role must be "customer", "admin", or "superadmin".
// Only meant to be called after checking isSuperAdmin(getCurrentUser()) in the UI.
function setUserRole(email, role) {
  let users = getUsers();
  const idx = users.findIndex(u => u.email === email);
  if (idx === -1) return false;
  users[idx].role = role;
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  const current = getCurrentUser();
  if (current && current.email === email) {
    current.role = role;
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(current));
  }
  return true;
}

// ---------- SITE STATS (for Super Admin dashboard) ----------
function getSiteStats() {
  const orders = getOrders();
  const users = getUsers();
  const totalSales = orders
    .filter(o => o.status === "Confirmed")
    .reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingCount = orders.filter(o => o.status === "Pending Verification").length;
  return {
    totalOrders: orders.length,
    totalSales,
    pendingCount,
    totalUsers: users.length,
    totalProducts: PRODUCTS.length
  };
}

// ---------- CART ACTIONS ----------
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, qty);
  saveCart(cart);
}

function cartTotalCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartTotalPrice() {
  return getCart().reduce((sum, i) => {
    const p = PRODUCTS.find(pr => pr.id === i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}

function updateCartCount() {
  const count = cartTotalCount();
  document.querySelectorAll("#cartCount, #cartCountMobile").forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? "inline-block" : "none";
  });
}

// Populates the header cart-preview dropdown, if the current page has one
function updateCartPreview() {
  const previewDiv = document.getElementById("cartPreviewItems");
  const totalSpan = document.getElementById("previewTotal");
  if (!previewDiv || !totalSpan) return; // page has no preview UI, skip quietly
  const cart = getCart();
  if (!cart.length) {
    previewDiv.innerHTML = '<p class="text-gray-400 text-center py-4">Your cart is empty</p>';
  } else {
    previewDiv.innerHTML = cart.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      if (!p) return "";
      return `<div class="flex items-center justify-between gap-2">
        <span class="truncate">${p.name} x${item.qty}</span>
        <span class="font-semibold whitespace-nowrap">NLe ${p.price * item.qty}</span>
      </div>`;
    }).join("");
  }
  totalSpan.textContent = `NLe ${cartTotalPrice()}`;
}

// ---------- TOAST ----------
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ---------- MOBILE MENU ----------
function openMenu() {
  const menu = document.getElementById("mobileMenu");
  if (menu) menu.classList.add("open");
}
function closeMenu() {
  const menu = document.getElementById("mobileMenu");
  if (menu) menu.classList.remove("open");
}

// ---------- NAV AUTH STATE ----------
function refreshAuthUI() {
  const user = getCurrentUser();
  document.querySelectorAll(".auth-link").forEach(el => {
    if (user) {
      el.textContent = `Hi, ${user.name.split(" ")[0]}`;
      el.href = "account.html";
    } else {
      el.textContent = "Sign In";
      el.href = "signin.html";
    }
  });
  document.querySelectorAll(".auth-link-mobile").forEach(el => {
    if (user) {
      el.textContent = `Hi, ${user.name.split(" ")[0]}`;
      el.href = "account.html";
    } else {
      el.textContent = "Sign In";
      el.href = "signin.html";
    }
  });
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.user);
  showToast("Signed out successfully");
  setTimeout(() => window.location.href = "index.html", 800);
}

// ---------- ACTIVE NAV LINK ----------
function highlightActiveNav() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link, .nav-link-mobile").forEach(link => {
    const href = link.getAttribute("href");
    if (!href) return;
    const linkPage = href.split("/").pop();
    if (linkPage.toLowerCase() === page.toLowerCase()) {
      link.classList.add("active");
    }
  });
}

// ========== ORDER FUNCTIONS ==========
function getOrders() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.orders) || "[]");
}
function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}
function addLoyaltyPoints(email, points = 10) {
  let all = JSON.parse(localStorage.getItem("loyaltyPoints") || "{}");
  all[email] = (all[email] || 0) + points;
  localStorage.setItem("loyaltyPoints", JSON.stringify(all));
}

// ========== ADDRESS FUNCTIONS ==========
function getAddresses() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.addresses) || "[]");
}
function saveAddress(address) {
  const addresses = getAddresses();
  addresses.push(address);
  localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
}
function removeAddress(addressId) {
  let addresses = getAddresses();
  addresses = addresses.filter(a => a.id !== addressId);
  localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
}

// ========== WISHLIST FUNCTIONS ==========
function getWishlist() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.wishlist) || "[]");
}
function addToWishlist(productId) {
  const user = getCurrentUser();
  if (!user) {
    showToast("Please sign in to save items");
    return;
  }
  let wishlist = getWishlist();
  if (wishlist.some(w => w.userEmail === user.email && w.productId === productId)) {
    showToast("Already in wishlist");
    return;
  }
  wishlist.push({ userEmail: user.email, productId: productId });
  localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  showToast("Saved to wishlist");
}
function removeFromWishlist(productId) {
  const user = getCurrentUser();
  if (!user) return;
  let wishlist = getWishlist();
  wishlist = wishlist.filter(w => !(w.userEmail === user.email && w.productId === productId));
  localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  showToast("Removed from wishlist");
}

// ---------- SCROLL REVEAL ----------
function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(el => observer.observe(el));
}

// ========== INTERACTIVE HEADER INIT ==========
function initInteractiveHeader() {
  const user = getCurrentUser();
  const greetingSpan = document.getElementById("userGreeting");
  const mobileAuth = document.getElementById("mobileAuthLink");
  const signinDropdown = document.getElementById("signinDropdownLink");
  const logoutBtn = document.getElementById("logoutDropdownBtn");

  if (user) {
    if (greetingSpan) greetingSpan.innerText = `Hi, ${user.name.split(" ")[0]}`;
    if (mobileAuth) { mobileAuth.innerText = `Hi, ${user.name.split(" ")[0]}`; mobileAuth.href = "account.html"; }
    if (signinDropdown) signinDropdown.classList.add("hidden");
    if (logoutBtn) logoutBtn.classList.remove("hidden");
  } else {
    if (greetingSpan) greetingSpan.innerText = "Sign In";
    if (mobileAuth) { mobileAuth.innerText = "Sign In"; mobileAuth.href = "signin.html"; }
    if (signinDropdown) signinDropdown.classList.remove("hidden");
    if (logoutBtn) logoutBtn.classList.add("hidden");
  }
  if (logoutBtn) logoutBtn.onclick = () => logoutUser();
}

// ---------- IMAGE FALLBACK ----------
function attachImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach(img => {
    img.addEventListener("error", function () {
      const label = this.dataset.fallback || "Image";
      const div = document.createElement("div");
      div.className = "img-fallback w-full h-full";
      div.style.minHeight = this.style.minHeight || "12rem";
      div.textContent = label;
      this.replaceWith(div);
    }, { once: true });
  });
}

// ---------- INIT ON EVERY PAGE ----------
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateCartPreview();
  refreshAuthUI();
  highlightActiveNav();
  initRevealAnimations();
  attachImageFallbacks();
  initInteractiveHeader();
});