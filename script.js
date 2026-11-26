// BunnyMC Store content. Edit the arrays below to change product names, descriptions and prices.
const DISCORD_INVITE = "https://discord.gg/qUc4F5VMs4";

const ranks = [
  { name: "Bunny", tag: "STARTER RANK", symbol: "♟", description: "A great starting point for players beginning their BunnyMC journey.", price: "Ask on Discord", featured: false },
  { name: "Bunny+", tag: "ENHANCED RANK", symbol: "♛", description: "Step up your experience with the Bunny+ rank package.", price: "Ask on Discord", featured: true },
  { name: "Killer", tag: "ELITE RANK", symbol: "⚔", description: "Explore the Killer rank and its available server perks.", price: "Ask on Discord", featured: false },
  { name: "Mint", tag: "SPECIAL RANK", symbol: "✦", description: "Give your profile a fresh look with the Mint rank.", price: "Ask on Discord", featured: false },
  { name: "Grass", tag: "SPECIAL RANK", symbol: "❖", description: "Discover the Grass rank and its included benefits.", price: "Ask on Discord", featured: false },
  { name: "Media", tag: "CREATOR RANK", symbol: "◈", description: "For eligible creators. Contact staff to learn about requirements.", price: "Ask on Discord", featured: false }
];

const coins = [
  { name: "Coin Pack 1", tag: "COIN PACKAGE", symbol: "◉", amount: "Add coin amount", description: "A coin package for your BunnyMC economy journey.", price: "Ask on Discord", featured: false },
  { name: "Coin Pack 2", tag: "COIN PACKAGE", symbol: "◉", amount: "Add coin amount", description: "Get more coins for trading and the in-game economy.", price: "Ask on Discord", featured: true },
  { name: "Coin Pack 3", tag: "COIN PACKAGE", symbol: "◉", amount: "Add coin amount", description: "A larger package for players looking for more coins.", price: "Ask on Discord", featured: false }
];

function purchaseUrl(product, category) {
  const message = `Hi BunnyMC team! I'd like to enquire about purchasing ${product} (${category}). Please help me create a purchase ticket.`;
  return `${DISCORD_INVITE}?text=${encodeURIComponent(message)}`;
}

function renderProducts(items, targetId, category, isCoins = false) {
  const target = document.getElementById(targetId);
  target.innerHTML = items.map(item => `
    <article class="product-card ${item.featured ? "featured" : ""} ${isCoins ? "coin-card" : ""}">
      <div class="product-art"><span class="product-symbol">${item.symbol}</span></div>
      <div class="product-tag">${item.tag}</div>
      <h3>${item.name}</h3>
      ${isCoins ? `<div class="product-tag">${item.amount}</div>` : ""}
      <p class="product-desc">${item.description}</p>
      <div class="product-price">${item.price}</div>
      <button class="purchase-button" type="button" data-product="${item.name}" data-category="${category}">ENQUIRE ON DISCORD&nbsp; ↗</button>
    </article>`).join("");
}

renderProducts(ranks, "rankGrid", "Rank");
renderProducts(coins, "coinGrid", "Coins", true);

document.addEventListener("click", event => {
  const button = event.target.closest(".purchase-button");
  if (button) {
    const url = purchaseUrl(button.dataset.product, button.dataset.category);
    window.open(url, "_blank", "noopener,noreferrer");
  }
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the current section in the navigation while scrolling.
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));
