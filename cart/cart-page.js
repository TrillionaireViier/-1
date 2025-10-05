function loadCartFromStorage() {
  const saved = localStorage.getItem("kurajCart")
  return saved ? JSON.parse(saved) : []
}

function saveCartToStorage(items) {
  localStorage.setItem("kurajCart", JSON.stringify(items))
  // Dispatch event to sync with cart.js
  window.dispatchEvent(new CustomEvent("cartUpdated"))
}

// Render cart items on the cart page
function renderCartPage() {
  const cartItems = loadCartFromStorage()
  const cartPageEmpty = document.getElementById("cartPageEmpty")
  const cartPageContent = document.getElementById("cartPageContent")
  const cartPageItemsList = document.getElementById("cartPageItemsList")
  const cartPageItemCount = document.getElementById("cartPageItemCount")

  if (!cartItems || cartItems.length === 0) {
    cartPageEmpty.style.display = "flex"
    cartPageContent.style.display = "none"
    return
  }

  cartPageEmpty.style.display = "none"
  cartPageContent.style.display = "grid"

  // Update item count
  cartPageItemCount.textContent = cartItems.length

  // Render cart items
  cartPageItemsList.innerHTML = cartItems
    .map(
      (item, index) => `
    <div class="cart-page-item">
      <div class="cart-page-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-page-item-details">
        <h4>${item.name}</h4>
        <p class="item-size">Size: ${item.size}</p>
        <div class="item-pricing">
          <span class="item-original-price">$${item.originalPrice.toFixed(2)}</span>
          <span class="item-our-price">$${item.price.toFixed(2)}</span>
          <span class="item-savings">Save $${(item.originalPrice - item.price).toFixed(2)}</span>
        </div>
      </div>
      <div class="cart-page-item-quantity">
        <label>Quantity:</label>
        <div class="quantity-controls">
          <button onclick="updateCartPageQuantity(${index}, ${item.quantity - 1})">-</button>
          <input type="number" value="${item.quantity}" min="1" max="10" onchange="updateCartPageQuantity(${index}, this.value)">
          <button onclick="updateCartPageQuantity(${index}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <div class="cart-page-item-total">
        <p class="item-total-label">Total:</p>
        <p class="item-total-price">$${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div class="cart-page-item-remove">
        <button onclick="removeCartPageItem(${index})" title="Remove item">×</button>
      </div>
    </div>
  `,
    )
    .join("")

  // Update summary
  updateCartSummary()
}

// Update quantity from cart page
function updateCartPageQuantity(index, newQuantity) {
  const qty = Number.parseInt(newQuantity)
  if (qty > 0 && qty <= 10) {
    const cartItems = loadCartFromStorage()
    cartItems[index].quantity = qty
    saveCartToStorage(cartItems)
    renderCartPage()
  }
}

// Remove item from cart page
function removeCartPageItem(index) {
  const cartItems = loadCartFromStorage()
  cartItems.splice(index, 1)
  saveCartToStorage(cartItems)
  renderCartPage()
}

// Update cart summary
function updateCartSummary() {
  const cartItems = loadCartFromStorage()
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08 // 8% tax estimate
  const total = subtotal + tax

  // Calculate total savings
  const totalSavings = cartItems.reduce((sum, item) => {
    return sum + (item.originalPrice - item.price) * item.quantity
  }, 0)

  document.getElementById("summarySubtotal").textContent = `$${subtotal.toFixed(2)}`
  document.getElementById("summaryTax").textContent = `$${tax.toFixed(2)}`
  document.getElementById("summaryTotal").textContent = `$${total.toFixed(2)}`
  document.getElementById("summarySavings").textContent = `$${totalSavings.toFixed(2)}`
}

// Handle checkout
function handleCheckout() {
  const cartItems = loadCartFromStorage()
  if (!cartItems || cartItems.length === 0) {
    alert("Your cart is empty!")
    return
  }

  alert("Thank you for your order! This is a demo - in production, this would redirect to payment processing.")

  // Clear cart
  saveCartToStorage([])
  renderCartPage()
}

window.addEventListener("cartUpdated", () => {
  renderCartPage()
})

// Initialize cart page
document.addEventListener("DOMContentLoaded", () => {
  renderCartPage()
})
