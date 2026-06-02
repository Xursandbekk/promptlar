"// Dynamic Shopping Cart System JS Logic

// Master Catalog Database
const catalogProducts = [
  { id: 1, name: "Keyboard (Stitch Edition)", price: 120.00, category: "hardware", emoji: "⌨️" },
  { id: 2, name: "Vibecoding Precision Mouse", price: 75.00, category: "hardware", emoji: "🖱️" },
  { id: 3, name: "SWR Caching Engine License", price: 45.00, category: "software", emoji: "🔑" },
  { id: 4, name: "Tailwind CSS Handbook V4", price: 25.00, category: "software", emoji: "📚" },
  { id: 5, name: "Gemini Premium API Credits", price: 90.00, category: "software", emoji: "💳" },
  { id: 6, name: "Claude Code Developer Hoodie", price: 85.00, category: "apparel", emoji: "🧥" }
];

// State Manager
let cart = [];
let appliedCoupon = null; // VIBE30 gives 30% off
let activeCategory = "all";

// Load cart state from LocalStorage
function loadCart() {
  const saved = localStorage.getItem("vibecoding_shopping_cart");
  if (saved) {
    try {
      cart = JSON.parse(saved);
    } catch (e) {
      console.error("Cart loading error:", e);
    }
  }
}

// Save cart state to LocalStorage
function saveCart() {
  localStorage.setItem("vibecoding_shopping_cart", JSON.stringify(cart));
  renderCart();
}

// -------------------------------------------------------------
// Catalog Render & Filters
// -------------------------------------------------------------
function renderCatalog() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  
  grid.innerHTML = "";
  const query = document.getElementById("catalog-search").value.toLowerCase().trim();
  
  const filtered = catalogProducts.filter(prod => {
    const matchesCat = activeCategory === "all" || prod.category === activeCategory;
    const matchesSearch = prod.name.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-warning"
<truncated 5798 bytes>