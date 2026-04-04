const CART_STORAGE_KEY = "localFoodStopCart";
const DELIVERY_FEE = 300;

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Failed to read cart from storage:", error);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function normalizeId(text) {
  return String(text || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parsePrice(text) {
  if (!text) return 0;
  const normalized = String(text).replace(/[^0-9.]/g, "");
  return Number(normalized) || 0;
}

function formatPrice(amount) {
  return "KSh " + Number(amount || 0).toLocaleString("en-US");
}

function getTextDescription(container) {
  const paragraphs = Array.from(container.querySelectorAll("p"));
  return (
    paragraphs
      .find(
        (p) =>
          !/KSh|Per\s+Serving|Per\s+Piece|Per\s+Glass|Reviews?/i.test(
            p.textContent,
          ),
      )
      ?.textContent.trim() ||
    paragraphs[0]?.textContent.trim() ||
    ""
  );
}

function getCartItemFromCard(card) {
  if (!card) return null;

  const nameEl = card.querySelector("h3, h1");
  const name = nameEl?.textContent.trim() || "Untitled item";

  const priceEl =
    card.querySelector(
      "span.text-2xl, p.text-3xl, p.text-2xl, .product-price, .price",
    ) || card.querySelector("span, p");
  const price = parsePrice(priceEl?.textContent);

  const description = getTextDescription(card);
  const image = card.querySelector("img")?.src || "";
  const quantityInput = card.querySelector('input[type="number"]');
  const quantity = quantityInput
    ? Math.max(1, parseInt(quantityInput.value, 10) || 1)
    : 1;

  return {
    id: normalizeId(name),
    name,
    price,
    image,
    description,
    quantity,
  };
}

function addToCart(item) {
  if (!item || !item.id || !item.name || !item.price) return null;

  const cart = getCart();
  const existing = cart.find((entry) => entry.id === item.id);

  if (existing) {
    existing.quantity = Math.max(1, existing.quantity + item.quantity);
  } else {
    cart.push({ ...item, quantity: Math.max(1, item.quantity) });
  }

  saveCart(cart);
  return cart;
}

function removeCartItem(itemId) {
  const cart = getCart().filter((item) => item.id !== itemId);
  saveCart(cart);
  return cart;
}

function updateCartItemQuantity(itemId, quantity) {
  const cart = getCart()
    .map((item) => {
      if (item.id === itemId) {
        item.quantity = Math.max(1, quantity);
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart([]);
  return [];
}

function renderCartItem(item) {
  return `
    <div class="surface-card p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 group card-hover">
      <img src="${item.image || "https://via.placeholder.com/300x300?text=Dish"}" alt="${item.name}" class="w-full sm:w-28 h-28 object-cover rounded-lg flex-shrink-0 border border-accent" />
      <div class="flex-grow text-center sm:text-left">
        <h3 class="text-xl font-heading text-text font-semibold mb-1">${item.name}</h3>
        <p class="text-primary font-medium text-lg">${formatPrice(item.price)}</p>
        <p class="text-sm text-gray-600">${item.description || "Delicious meal added to your cart."}</p>
      </div>
      <div class="flex items-center space-x-2 bg-accent/30 rounded-full px-3 py-1 text-primary-dark">
        <button class="cart-quantity-btn cart-quantity-minus p-1 hover:text-primary" data-action="decrease" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
        <span class="cart-quantity-display font-medium text-lg">${item.quantity}</span>
        <button class="cart-quantity-btn cart-quantity-plus p-1 hover:text-primary" data-action="increase" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
      </div>
      <div class="flex items-center justify-end sm:justify-between w-full sm:w-auto mt-4 sm:mt-0">
        <p class="text-xl font-heading text-text font-semibold mr-4 sm:mr-8">${formatPrice(item.price * item.quantity)}</p>
        <button class="cart-item-remove text-red-600 hover:text-red-800 transition duration-300 p-2 rounded-full hover:bg-red-100 flex items-center justify-center" data-id="${item.id}">
          <i class="fa-solid fa-trash-can text-lg"></i>
        </button>
      </div>
    </div>
  `;
}

function renderCartPage() {
  const list = document.getElementById("cart-items-list");
  const emptyMessage = document.getElementById("empty-cart-message");
  const subtotalEl = document.getElementById("cart-subtotal-amount");
  const deliveryEl = document.getElementById("cart-delivery-amount");
  const totalEl = document.getElementById("cart-total-amount");
  const checkoutButton = document.getElementById("checkout-button");
  const clearButton = document.getElementById("clear-cart");

  if (!list) return;

  const cart = getCart();
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const delivery = cart.length ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  if (cart.length === 0) {
    list.innerHTML = "";
    emptyMessage?.classList.remove("hidden");
    if (checkoutButton) {
      checkoutButton.classList.add("opacity-50");
      checkoutButton.style.pointerEvents = "none";
    }
    if (clearButton) {
      clearButton.classList.add("opacity-50");
      clearButton.style.pointerEvents = "none";
    }
  } else {
    emptyMessage?.classList.add("hidden");
    list.innerHTML = cart.map(renderCartItem).join("");
    if (checkoutButton) {
      checkoutButton.classList.remove("opacity-50");
      checkoutButton.style.pointerEvents = "";
    }
    if (clearButton) {
      clearButton.classList.remove("opacity-50");
      clearButton.style.pointerEvents = "";
    }
  }

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (deliveryEl) deliveryEl.textContent = formatPrice(delivery);
  if (totalEl) totalEl.textContent = formatPrice(total);

  list.querySelectorAll(".cart-quantity-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const current = getCart();
      const item = current.find((entry) => entry.id === id);
      if (!item) return;
      const nextQty =
        action === "increase" ? item.quantity + 1 : item.quantity - 1;
      if (nextQty < 1) {
        removeCartItem(id);
      } else {
        updateCartItemQuantity(id, nextQty);
      }
      renderCartPage();
      updateCartBadge();
      safeRenderCheckoutSummary();
    });
  });

  list.querySelectorAll(".cart-item-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      removeCartItem(id);
      renderCartPage();
      updateCartBadge();
      safeRenderCheckoutSummary();
      window.showToast?.("Item removed from cart.", "success");
    });
  });
}

function attachAddToCartButtons() {
  document
    .querySelectorAll("a.btn-primary, button.btn-primary")
    .forEach((element) => {
      const label = element.textContent.trim().toLowerCase();
      if (!label.includes("add to cart")) return;

      element.addEventListener("click", (event) => {
        event.preventDefault();

        const card =
          element.closest(".product-card") ||
          element.closest("main") ||
          element.closest("section") ||
          document.body;
        const item = getCartItemFromCard(card);

        if (!item || !item.id || !item.price) {
          window.showToast?.("Unable to add this item to your cart.", "error");
          return;
        }

        addToCart(item);
        window.showToast?.(`${item.name} added to cart.`, "success");
        renderCartPage();
        updateCartBadge();
        safeRenderCheckoutSummary();
      });
    });
}

function injectCartBadgeStyles() {
  if (document.getElementById("cart-badge-styles")) return;
  const style = document.createElement("style");
  style.id = "cart-badge-styles";
  style.textContent = `
    .cart-count-badge {
      position: absolute;
      top: -0.35rem;
      right: -0.35rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.2rem;
      height: 1.2rem;
      padding: 0 0.35rem;
      border-radius: 9999px;
      background: #dc2626;
      color: white;
      font-size: 0.75rem;
      font-weight: 700;
      line-height: 1;
      box-shadow: 0 0 0 2px #fff;
      pointer-events: none;
      z-index: 10;
    }
  `;
  document.head.appendChild(style);
}

function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const links = Array.from(document.querySelectorAll('a[href*="cart.html"]'));

  if (!links.length) return;
  injectCartBadgeStyles();

  links.forEach((link) => {
    if (getComputedStyle(link).position === "static") {
      link.style.position = "relative";
    }

    let badge = link.querySelector(".cart-count-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "cart-count-badge";
      link.appendChild(badge);
    }

    if (count === 0) {
      badge.style.display = "none";
    } else {
      badge.textContent = count;
      badge.style.display = "inline-flex";
    }
  });
}

function safeRenderCheckoutSummary() {
  if (typeof renderCheckoutSummary === "function") {
    renderCheckoutSummary();
  }
}

function setupClearCartButton() {
  const clearButton = document.getElementById("clear-cart");
  if (!clearButton) return;
  clearButton.addEventListener("click", () => {
    clearCart();
    renderCartPage();
    updateCartBadge();
    safeRenderCheckoutSummary();
    window.showToast?.("Cart cleared.", "success");
  });
}

function renderCheckoutSummary() {
  const container = document.getElementById("checkout-order-items");
  const emptyMessage = document.getElementById("checkout-empty-cart");
  const subtotalEl = document.getElementById("checkout-subtotal-amount");
  const deliveryEl = document.getElementById("checkout-delivery-amount");
  const totalEl = document.getElementById("checkout-total-amount");

  if (!container || !subtotalEl || !deliveryEl || !totalEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = "";
    emptyMessage?.classList.remove("hidden");
  } else {
    emptyMessage?.classList.add("hidden");
    container.innerHTML = cart
      .map(
        (item) => `
          <div class="flex items-center justify-between border-b pb-4">
            <div class="flex items-center space-x-3">
              <img src="${item.image || "https://via.placeholder.com/100"}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md">
              <div>
                <h4 class="font-medium text-[#14532D]">${item.name} <span class="text-sm text-gray-600">x${item.quantity}</span></h4>
                <p class="text-sm text-gray-600">${formatPrice(item.price)} each</p>
              </div>
            </div>
            <span class="font-semibold text-[#14532D]">${formatPrice(item.price * item.quantity)}</span>
          </div>
        `,
      )
      .join("");
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const delivery = cart.length ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  subtotalEl.textContent = formatPrice(subtotal);
  deliveryEl.textContent = formatPrice(delivery);
  totalEl.textContent = formatPrice(total);
}

window.addEventListener("DOMContentLoaded", () => {
  attachAddToCartButtons();
  renderCartPage();
  safeRenderCheckoutSummary();
  updateCartBadge();
  setupClearCartButton();
});
