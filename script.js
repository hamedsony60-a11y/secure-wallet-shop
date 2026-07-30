// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem("hw_cart") || "[]");

function saveCart() {
  localStorage.setItem("hw_cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.querySelector(".cart-count");
  const total = cart.reduce((s, i) => s + i.qty, 0);
  if (countEl) {
    countEl.textContent = total;
    countEl.classList.toggle("show", total > 0);
  }
  renderCartItems();
}

function addToCart(productId, qty = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
  }
  saveCart();
  showToast(`${product.name} به سبد اضافه شد`);
  bumpTotal();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    bumpTotal();
  }
}

function getCartTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function bumpTotal() {
  const el = document.querySelector(".cart-total-price");
  if (!el) return;
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
  setTimeout(() => el.classList.remove("bump"), 400);
}

function renderCartItems() {
  const container = document.querySelector(".cart-items");
  const totalEl = document.querySelector(".cart-total-price");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <p>سبد خرید خالی است</p>
      </div>`;
  } else {
    container.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="کاهش">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="افزایش">+</button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">حذف</button>
        </div>
      </div>`
      )
      .join("");
  }

  if (totalEl) {
    totalEl.textContent = formatPrice(getCartTotal());
  }
}

// ===== Cart Drawer =====
function openCart() {
  document.querySelector(".cart-overlay")?.classList.add("open");
  document.querySelector(".cart-drawer")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.querySelector(".cart-overlay")?.classList.remove("open");
  document.querySelector(".cart-drawer")?.classList.remove("open");
  document.body.style.overflow = "";
}

// ===== Search Toggle =====
function toggleSearch() {
  const box = document.querySelector(".search-input-box");
  const input = document.querySelector(".search-input");
  if (!box) return;
  box.classList.toggle("open");
  if (box.classList.contains("open")) {
    setTimeout(() => input?.focus(), 300);
  } else {
    if (input) input.value = "";
  }
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
  document.querySelector(".mobile-nav")?.classList.toggle("open");
}

// ===== Modal =====
function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const overlay = document.querySelector(".modal-overlay");
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal" style="position:relative">
      <button class="modal-close" onclick="closeModal()" aria-label="بستن">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      <img class="modal-img" src="${product.image}" alt="${product.name}" />
      <div class="modal-body">
        ${product.badge ? `<span class="modal-badge">${product.badge}</span>` : ""}
        <h2>${product.name}</h2>
        <div class="modal-cat">${getCategoryName(product.category)}</div>
        <p class="modal-desc">${product.description}</p>
        <div class="modal-footer">
          <span class="modal-price">${formatPrice(product.price)}</span>
          <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">
            افزودن به سبد
          </button>
        </div>
      </div>
    </div>`;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.querySelector(".modal-overlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function getCategoryName(id) {
  const cat = categories.find((c) => c.id === id);
  return cat ? cat.name : id;
}

// ===== Toast =====
let toastTimer;
function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== Render Products =====
function renderProducts(list, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  if (!list.length) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <h3>محصولی یافت نشد</h3>
        <p>عبارت جستجو یا فیلتر را تغییر دهید</p>
      </div>`;
    return;
  }

  container.innerHTML = list
    .map(
      (p) => `
    <article class="product-card" onclick="openProductModal(${p.id})">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-category">${getCategoryName(p.category)}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="product-add" onclick="event.stopPropagation(); addToCart(${p.id})" aria-label="افزودن به سبد">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

// ===== Products Page Filters =====
let currentFilter = "all";
let currentSearch = "";

function filterProducts() {
  let list = products;
  if (currentFilter !== "all") {
    list = list.filter((p) => p.category === currentFilter);
  }
  if (currentSearch.trim()) {
    const q = currentSearch.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        getCategoryName(p.category).toLowerCase().includes(q)
    );
  }
  renderProducts(list, "#products-grid");
}

function setFilter(id) {
  currentFilter = id;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === id);
  });
  filterProducts();
}

// ===== Header Search =====
function handleHeaderSearch(e) {
  if (e.key === "Enter") {
    const q = e.target.value.trim();
    if (q) {
      window.location.href = `products.html?q=${encodeURIComponent(q)}`;
    }
  }
}

// ===== Contact Form =====
function handleContactSubmit(e) {
  e.preventDefault();
  showToast("پیام شما با موفقیت ارسال شد!");
  e.target.reset();
}

// ===== Checkout =====
function handleCheckout() {
  if (cart.length === 0) {
    showToast("سبد خرید خالی است");
    return;
  }
  showToast("در حال انتقال به درگاه پرداخت...");
  // در نسخه واقعی به درگاه متصل می‌شود
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();

  // Active nav link
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a, .mobile-nav a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  // Home featured products
  if (document.querySelector("#featured-products")) {
    renderProducts(products.slice(0, 4), "#featured-products");
  }

  // Products page
  if (document.querySelector("#products-grid")) {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      currentSearch = q;
      const input = document.querySelector(".live-search input");
      if (input) input.value = q;
    }
    const cat = params.get("cat");
    if (cat) {
      currentFilter = cat;
      document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === cat);
      });
    }
    filterProducts();

    const liveInput = document.querySelector(".live-search input");
    if (liveInput) {
      liveInput.addEventListener("input", (e) => {
        currentSearch = e.target.value;
        filterProducts();
      });
    }
  }

  // Close overlays on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeModal();
      document.querySelector(".mobile-nav")?.classList.remove("open");
    }
  });

  // Click outside modal
  document.querySelector(".modal-overlay")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
});
