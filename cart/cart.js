// Shopping Cart Management System
class ShoppingCart {
  constructor() {
    this.items = this.loadCart()
    this.updateCartUI()
  }

  // Load cart from localStorage
  loadCart() {
    const saved = localStorage.getItem("kurajCart")
    return saved ? JSON.parse(saved) : []
  }

  // Save cart to localStorage
  saveCart() {
    localStorage.setItem("kurajCart", JSON.stringify(this.items))
    this.updateCartUI()
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  // Add item to cart
  addItem(product) {
    const existingItem = this.items.find((item) => item.id === product.id && item.size === product.size)

    if (existingItem) {
      existingItem.quantity += product.quantity
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        size: product.size,
        quantity: product.quantity,
      })
    }

    this.saveCart()
    this.showNotification(`${product.name} added to cart!`, "success")
    this.openCartSidebar()
  }

  // Remove item from cart
  removeItem(index) {
    this.items.splice(index, 1)
    this.saveCart()
    this.renderCartItems()
  }

  // Update item quantity
  updateQuantity(index, quantity) {
    if (quantity <= 0) {
      this.removeItem(index)
    } else {
      this.items[index].quantity = quantity
      this.saveCart()
      this.renderCartItems()
    }
  }

  // Get cart total
  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  // Get cart count
  getCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0)
  }

  // Update cart UI elements
  updateCartUI() {
    const count = this.getCount()
    const badge = document.getElementById("cartCount")
    if (badge) {
      badge.textContent = count
      badge.style.display = count > 0 ? "flex" : "none"
    }
    this.renderCartItems()
  }

  // Render cart items in sidebar
  renderCartItems() {
    const cartItemsContainer = document.getElementById("cartItems")
    const cartEmpty = document.getElementById("cartEmpty")
    const cartContent = document.getElementById("cartContent")
    const cartTotal = document.getElementById("cartTotal")

    if (!cartItemsContainer) return

    if (this.items.length === 0) {
      if (cartEmpty) cartEmpty.style.display = "flex"
      if (cartContent) cartContent.style.display = "none"
      return
    }

    if (cartEmpty) cartEmpty.style.display = "none"
    if (cartContent) cartContent.style.display = "flex"

    cartItemsContainer.innerHTML = this.items
      .map(
        (item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p class="cart-item-size">Size: ${item.size}</p>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        </div>
        <div class="cart-item-actions">
          <div class="cart-quantity">
            <button onclick="cart.updateQuantity(${index}, ${item.quantity - 1})">-</button>
            <span>${item.quantity}</span>
            <button onclick="cart.updateQuantity(${index}, ${item.quantity + 1})">+</button>
          </div>
          <button class="cart-remove" onclick="cart.removeItem(${index})">Remove</button>
        </div>
      </div>
    `,
      )
      .join("")

    if (cartTotal) {
      cartTotal.textContent = `$${this.getTotal().toFixed(2)}`
    }
  }

  // Open cart sidebar
  openCartSidebar() {
    const sidebar = document.getElementById("cartSidebar")
    const overlay = document.getElementById("cartOverlay")
    if (sidebar) sidebar.classList.add("active")
    if (overlay) overlay.classList.add("active")
    document.body.style.overflow = "hidden"
  }

  // Close cart sidebar
  closeCartSidebar() {
    const sidebar = document.getElementById("cartSidebar")
    const overlay = document.getElementById("cartOverlay")
    if (sidebar) sidebar.classList.remove("active")
    if (overlay) overlay.classList.remove("active")
    document.body.style.overflow = ""
  }

  // Show notification
  showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `cart-notification cart-notification-${type}`
    notification.textContent = message

    document.body.appendChild(notification)

    setTimeout(() => notification.classList.add("show"), 10)
    setTimeout(() => {
      notification.classList.remove("show")
      setTimeout(() => notification.remove(), 300)
    }, 3000)
  }

  // Clear cart
  clearCart() {
    this.items = []
    this.saveCart()
  }
}

// Initialize cart
const cart = new ShoppingCart()

// Cart sidebar toggle functions
function toggleCart() {
  const sidebar = document.getElementById("cartSidebar")
  if (sidebar && sidebar.classList.contains("active")) {
    cart.closeCartSidebar()
  } else {
    cart.openCartSidebar()
  }
}

function closeCart() {
  cart.closeCartSidebar()
}

// Checkout function
function proceedToCheckout() {
  if (cart.items.length === 0) {
    cart.showNotification("Your cart is empty", "error")
    return
  }
  window.location.href = "cart.html"
}
