const searchInput = document.getElementById("search");
const productsContainer = document.getElementById("products");

let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allProducts = [];

function updateCartCounter() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const counterEl = document.getElementById("cart-count");
  if (counterEl) counterEl.textContent = count;
}

updateCartCounter();


async function loadProducts() {
  if (!productsContainer) return;
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();
  allProducts = products;
  showProducts(products);
}

function showProducts(arr) {
  productsContainer.innerHTML = "";
  arr.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="shekil"><img src="${item.image}"></div>
      <div class="text">
        <h2>${item.title.slice(0, 25)}...</h2>
        <span>${item.description.slice(0, 100)}...</span>
        <p>Price: $${item.price}</p>
      </div>
      <div class="card-buttons">
        <button class="fav-btn">❤️ Favourite</button>
        <button class="cart-btn">🛒 Basket</button>
      </div>
    `;
    card.querySelector(".fav-btn").onclick = () => addToFavourites(item);
    card.querySelector(".cart-btn").onclick = () => addToCart(item);
    productsContainer.appendChild(card);
  });
}

function addToFavourites(product) {
  if (!favourites.some(p => p.id === product.id)) {
    favourites.push(product);
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }
}

function addToCart(product) {
  const existing = cart.find(p => p.id === product.id);
  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCounter();
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const text = searchInput.value.toLowerCase();
    const filtered = allProducts.filter(p => p.title.toLowerCase().includes(text));
    showProducts(filtered);
  });
}

loadProducts();
