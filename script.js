// Sample products data
const products = [
  { id: 1, name: "Wireless Headphones", price: 499, image: "https://m.media-amazon.com/images/I/31n8zJ5mBDL._SR290,290_AC_.jpg" },
  { id: 3, name: "Bluetooth Speaker", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2T6dB4rvIyXpqJpAvXwsMGKkHz-WEOaVong&s" },
  { id: 4, name: "USB Cable", price: 99, image: "https://m.media-amazon.com/images/I/61kONYDgWpL.jpg" },
  { id: 5, name: "Gaming Mouse", price: 699, image: "https://m.media-amazon.com/images/I/71vm32j2InL._AC_UF1000,1000_QL80_.jpg" },
  { id: 6, name: "Gaming Monitor", price: 5999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCmWW35MyZmSDDOXLOJfYSW04hVl015TTnsQ&s" },
  { id: 7, name: "Caps", price: 299, image: "https://quapri.in/wp-content/uploads/2024/04/SportsCapRed.webp" },
  { id: 8, name: "EarBuds", price: 599, image: "https://ptron.in/cdn/shop/files/B0CNZD2DMS.MAIN.jpg?v=1709619012" },
  { id: 9, name: "Watch", price: 999, image: "https://media.beaverbrooks.co.uk/i/beaverbrooks/bulova-collections-marine-star-0425?fmt=jpg&fmt.jpeg.interlaced=true&img404=default-404" },
  { id: 10, name: "Shirts", price: 799, image: "https://cottonfolk.in/cdn/shop/files/Cloud_Coal_Collection.jpg?v=1746078017&width=2048" },
  { id: 11, name: "DSLR", price: 8999, image: "https://cdn.mos.cms.futurecdn.net/uwHcpwnff6LW6AdGCnd9K9.jpg" },
  { id: 12, name: "Water Bottle", price: 399, image: "https://modernquests.com/cdn/shop/files/EllipseWaterBottle500ml-NordicSage6.jpg?v=1745235925" },
  { id: 13, name: "Pen Box", price: 199, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW4dWvNb3o3PRR3gW-OU782i6QxxOmovAlxA&s" },
  { id: 14, name: "Pants", price: 799, image: "https://m.media-amazon.com/images/I/9171bjdCZIL._AC_UY1100_.jpg" },
  { id: 15, name: "Laptop-Bags", price: 699, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuT9wt79de469_AMbATdbuDXA4A0mgPrfTuw&s" },
  { id: 16, name: "KeyBoard", price: 5999, image: "https://images-cdn.ubuy.co.in/63400c68afe02d2b0c7aeb85-mechanical-gaming-keyboard-87-keys-small.jpg" },

];

let cart = [];
let cartCount = 0;

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
  displayProducts(products);
});

// Display products
function displayProducts(productList) {
  const container = document.getElementById('products');
  container.innerHTML = '';
  productList.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>$${product.price}</p>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
      container.appendChild(card);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  cartCount++;
  document.getElementById('cart-count').textContent = cartCount;
  updateCartDisplay();
}

// Toggle cart modal
function toggleCart() {
  const modal = document.getElementById('cart-modal');
  modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

// Update cart display
function updateCartDisplay() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  cart.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - $${item.price}`;
      cartItems.appendChild(li);
  });
}

// Search products
function searchProducts() {
  const query = document.getElementById('search').value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  displayProducts(filtered);
}