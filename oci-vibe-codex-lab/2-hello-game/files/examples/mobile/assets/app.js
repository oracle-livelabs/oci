"use strict";

const menu = [
  { id: "burrata", name: "Garden burrata", category: "Starters", price: 1150, description: "Creamy burrata, heirloom tomatoes, basil & a drizzle of extra virgin olive oil.", icon: "🥗", background: "#e8eddd", tag: "HOUSE FAVORITE" },
  { id: "bread", name: "Warm sourdough", category: "Starters", price: 650, description: "Freshly baked sourdough with whipped herb butter & flaky sea salt.", icon: "🍞", background: "#f1e5d2" },
  { id: "pasta", name: "Lemon ricotta pasta", category: "Mains", price: 1850, description: "Silky ribbons of pasta, whipped ricotta, lemon zest & fresh garden peas.", icon: "🍝", background: "#f0e9d8", tag: "CHEF’S PICK" },
  { id: "salmon", name: "Herb-roasted salmon", category: "Mains", price: 2400, description: "Roasted salmon, buttery baby potatoes & a bright lemon-herb dressing.", icon: "🐟", background: "#e5e9e3" },
  { id: "pizza", name: "Wood-fired margherita", category: "Mains", price: 1650, description: "San Marzano tomatoes, fresh mozzarella & basil on a crisp, charred crust.", icon: "🍕", background: "#f3e2d5" },
  { id: "bowl", name: "Harvest grain bowl", category: "Mains", price: 1500, description: "Warm grains, roasted seasonal vegetables, avocado & lemon-tahini dressing.", icon: "🥑", background: "#e8ecdb", tag: "PLANT-BASED" },
  { id: "cake", name: "Olive oil cake", category: "Desserts", price: 800, description: "A tender slice of citrus olive oil cake with seasonal berries.", icon: "🍰", background: "#f0e4db" },
  { id: "gelato", name: "Vanilla bean gelato", category: "Desserts", price: 650, description: "Two scoops of velvety vanilla gelato, finished with a crisp almond wafer.", icon: "🍨", background: "#ece6dc" },
  { id: "lemonade", name: "Basil lemonade", category: "Drinks", price: 500, description: "Fresh-squeezed lemons, garden basil & a splash of sparkling water.", icon: "🍋", background: "#eeefda" },
  { id: "coffee", name: "Cold brew coffee", category: "Drinks", price: 450, description: "Slow-steeped house coffee over ice. Smooth, rich & wonderfully refreshing.", icon: "☕", background: "#e9dfd4" }
];

const cart = new Map();
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatPrice = (cents) => currency.format(cents / 100);
const element = (id) => document.getElementById(id);
let activeCategory = "All";
let activeView = "menu";

function orderLines() {
  return Array.from(cart, ([id, quantity]) => ({ ...menu.find((item) => item.id === id), quantity }));
}

function orderTotal(lines = orderLines()) {
  return lines.reduce((total, item) => total + item.price * item.quantity, 0);
}

function itemCount(lines = orderLines()) {
  return lines.reduce((count, item) => count + item.quantity, 0);
}

function countLabel(count) {
  return `${count} ${count === 1 ? "item" : "items"}`;
}

function announce(message) {
  element("announcements").textContent = message;
}

function renderMenu() {
  const visibleItems = menu.filter((item) => activeCategory === "All" || item.category === activeCategory);
  element("menu-items").innerHTML = visibleItems.map((item) => `
    <article class="menu-card">
      <div class="dish-art" style="--dish-background: ${item.background}">
        <span aria-hidden="true">${item.icon}</span>
        ${item.tag ? `<small class="dish-tag">${item.tag}</small>` : ""}
      </div>
      <div class="dish-body">
        <p class="dish-category">${item.category}</p>
        <h3>${item.name}</h3>
        <p class="dish-description">${item.description}</p>
        <div class="dish-bottom"><span class="dish-price">${formatPrice(item.price)}</span><button class="add-button" data-add="${item.id}" aria-label="Add ${item.name} to order">+ Add</button></div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const lines = orderLines();
  const count = itemCount(lines);
  const total = formatPrice(orderTotal(lines));
  element("cart-count").textContent = count;
  element("cart-total").textContent = total;
  element("mobile-total").textContent = total;
  element("mobile-count").textContent = countLabel(count);
  element("review-button").disabled = count === 0;
  element("mobile-summary").hidden = count === 0 || activeView !== "menu";
  element("cart-items").innerHTML = lines.length ? lines.map((item) => `
    <div class="cart-item">
      <div class="cart-item-heading"><strong>${item.name}</strong><span>${formatPrice(item.price * item.quantity)}</span></div>
      <p class="unit-price">${formatPrice(item.price)} each</p>
      <div class="cart-item-controls">
        <div class="quantity-control" role="group" aria-label="Quantity for ${item.name}">
          <button data-action="decrease" data-id="${item.id}" aria-label="Decrease ${item.name} quantity">−</button>
          <span aria-label="${item.quantity} in order">${item.quantity}</span>
          <button data-action="increase" data-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
        </div>
        <button class="remove-button" data-action="remove" data-id="${item.id}" aria-label="Remove ${item.name} from order">Remove</button>
      </div>
    </div>
  `).join("") : '<div class="empty-cart"><span aria-hidden="true">♧</span><strong>A fresh start.</strong>Add something delicious from the menu.</div>';
}

function renderReceipt(target, lines) {
  element(`${target}-items`).innerHTML = lines.map((item) => `
    <div class="receipt-item"><div>${item.quantity} × ${item.name}<small>${formatPrice(item.price)} each</small></div><strong>${formatPrice(item.price * item.quantity)}</strong></div>
  `).join("");
  element(`${target}-total`).textContent = formatPrice(orderTotal(lines));
}

function showView(view) {
  activeView = view;
  for (const name of ["menu", "review", "confirmation"]) {
    element(`${name}-view`).hidden = name !== view;
  }
  element("mobile-summary").hidden = view !== "menu" || cart.size === 0;
  element(`${view}-heading`).focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

const categories = ["All", ...new Set(menu.map((item) => item.category))];
element("categories").innerHTML = categories.map((category) => `<button class="category" data-category="${category}" aria-pressed="${category === activeCategory}">${category}</button>`).join("");

element("categories").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  for (const categoryButton of element("categories").querySelectorAll("button")) {
    categoryButton.setAttribute("aria-pressed", String(categoryButton === button));
  }
  renderMenu();
  announce(`Showing ${activeCategory === "All" ? "all menu items" : activeCategory.toLowerCase()}.`);
});

element("menu-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const item = menu.find((entry) => entry.id === button.dataset.add);
  if (!item) return;
  cart.set(item.id, (cart.get(item.id) || 0) + 1);
  renderCart();
  announce(`${item.name} added. ${countLabel(itemCount())} in your order. Total ${formatPrice(orderTotal())}.`);
});

element("cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { id, action } = button.dataset;
  const item = menu.find((entry) => entry.id === id);
  if (!item || !cart.has(id)) return;
  const quantity = action === "remove" ? 0 : cart.get(id) + (action === "increase" ? 1 : -1);
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, quantity);
  renderCart();
  const nextControl = element("cart-items").querySelector(`[data-id="${id}"][data-action="${action}"]`)
    || element("cart-items").querySelector("button")
    || element("menu-items").querySelector("button");
  nextControl?.focus({ preventScroll: true });
  announce(`${item.name} ${quantity <= 0 ? "removed" : `quantity: ${quantity}`}. Total ${formatPrice(orderTotal())}.`);
});

element("review-button").addEventListener("click", () => {
  if (!cart.size) return;
  const lines = orderLines();
  renderReceipt("review", lines);
  element("review-count").textContent = countLabel(itemCount(lines));
  showView("review");
});

element("back-button").addEventListener("click", () => showView("menu"));

element("confirm-button").addEventListener("click", () => {
  if (activeView !== "review" || !cart.size) return;
  renderReceipt("confirmation", orderLines());
  element("order-reference").textContent = `OE-${Date.now().toString(36).toUpperCase()}`;
  cart.clear();
  showView("confirmation");
  renderCart();
  announce("Simulated order confirmed. No real order was placed and no payment was taken.");
});

element("new-order-button").addEventListener("click", () => {
  activeCategory = "All";
  for (const button of element("categories").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.category === "All"));
  }
  renderMenu();
  renderCart();
  showView("menu");
  announce("Start a new order. Your cart is empty.");
});

element("mobile-cart-button").addEventListener("click", () => {
  element("cart").scrollIntoView({ behavior: "instant", block: "start" });
  element("review-button").focus({ preventScroll: true });
});

renderMenu();
renderCart();
