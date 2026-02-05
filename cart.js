// Initialize cart (Array Data Structure)
let cart = [];

// Add item to cart
function addItem(id, name, price, quantity) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity += quantity;
      return;
    }
  }
  cart.push({ id, name, price, quantity });
}

// Remove item from cart
function removeItem(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      return;
    }
  }
}

// Update item quantity
function updateQuantity(id, newQuantity) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity = newQuantity;
      return;
    }
  }
}

// Show shopping cart
function showCart() {
  for (let i = 0; i < cart.length; i++) {
    console.log(
      cart[i].id + " | " +
      cart[i].name + " | " +
      cart[i].price + " | Qty: " +
      cart[i].quantity
    );
  }
}

// Get total cart value
function getTotalCart() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }
  return total;
}

// Display cart and total
function displayCart() {
  console.log("---- SHOPPING CART ----");
  showCart();
  console.log("Total:", getTotalCart());
}

// Test the logic
addItem(1, "Shoes", 50, 2);
addItem(2, "T-shirt", 20, 1);
addItem(1, "Shoes", 50, 1);

displayCart();

removeItem(2);
updateQuantity(1, 5);

displayCart();
