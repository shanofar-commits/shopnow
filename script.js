
function addToCart(productName, price) {
  alert(
    "Product: " + productName + "\n" +
    "Price: ₹" + price
  );
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));

  document.getElementById("modal-text").innerText =
    productName + " added to cart (₹" + price + ")";

  document.getElementById("cartModal").style.display = "flex";

  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function closeModal() {
  document.getElementById("cartModal").style.display = "none";
}
