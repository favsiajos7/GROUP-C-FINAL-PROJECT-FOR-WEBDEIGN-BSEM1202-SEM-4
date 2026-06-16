/* ===== Lambano Market SL - Shared Logic ===== */

// ---------- PRODUCT CATALOG ----------
const PRODUCTS = [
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

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// ---------- STORAGE HELPERS ----------
//const STORAGE_KEYS = { cart: "lambano_cart", user: "lambano_user", users: "lambano_users" };
// Storage keys
const STORAGE_KEYS = {
  cart: "lambano_cart",
  user: "lambano_user",
  users: "lambano_users",
  orders: "lambano_orders",
  addresses: "lambano_addresses",
  wishlist: "lambano_wishlist"
};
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

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.user) || "null");
}
function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]");
};
function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.user);
  showToast("Signed out successfully");
  setTimeout(() => window.location.href = "index.html", 800);
}

// ---------- ACTIVE NAV LINK ----------
//function highlightActiveNav() {
  //const page = window.location.pathname.split("/").pop() || "index.html";
  //document.querySelectorAll(".nav-link, .nav-link-mobile").forEach(link => {
   // const href = link.getAttribute("href");
   // if (href === page) link.classList.add("active");
 // });
//}

function highlightActiveNav() {
  // Get the current page name (e.g., "about.html")
  const page = window.location.pathname.split("/").pop() || "index.html";
  
  document.querySelectorAll(".nav-link, .nav-link-mobile").forEach(link => {
    const href = link.getAttribute("href");
    if (!href) return; // Skip links without an href

    // Extract just the filename from the href attribute
    const linkPage = href.split("/").pop();
    
    // Compare them using lowercase to avoid case-sensitivity issues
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
function saveOrderFromCart() {
  const cart = getCart();
  if (!cart.length) return;
  const user = getCurrentUser();
  if (!user) return;
  const order = {
    id: Date.now(),
    userEmail: user.email,
    date: new Date().toISOString(),
    items: cart.map(i => {
      const p = PRODUCTS.find(pr => pr.id === i.id);
      return { name: p.name, qty: i.qty, price: p.price, total: p.price * i.qty };
    }),
    total: cartTotalPrice() + 25,
    status: "Confirmed"
  };
  saveOrder(order);
  // Add loyalty points (10 per order)
  let points = JSON.parse(localStorage.getItem("loyaltyPoints") || "{}");
  points[user.email] = (points[user.email] || 0) + 10;
  localStorage.setItem("loyaltyPoints", JSON.stringify(points));
  // Clear cart
  localStorage.removeItem(STORAGE_KEYS.cart);
  updateCartCount();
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
};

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
};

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
  refreshAuthUI();
  highlightActiveNav();
  initRevealAnimations();
  attachImageFallbacks();
  initInteractiveHeader();
  updateCartCount();
});

