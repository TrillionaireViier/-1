// Product page functionality

// Change main product image when thumbnail is clicked
function changeImage(thumbnail) {
  const mainImage = document.getElementById("mainProductImage")
  mainImage.src = thumbnail.src

  // Update active thumbnail
  document.querySelectorAll(".thumbnail").forEach((thumb) => {
    thumb.classList.remove("active")
  })
  thumbnail.classList.add("active")
}

// Quantity controls
function increaseQty() {
  const qtyInput = document.getElementById("quantity")
  const currentQty = Number.parseInt(qtyInput.value)
  if (currentQty < 10) {
    qtyInput.value = currentQty + 1
  }
}

function decreaseQty() {
  const qtyInput = document.getElementById("quantity")
  const currentQty = Number.parseInt(qtyInput.value)
  if (currentQty > 1) {
    qtyInput.value = currentQty - 1
  }
}

// Size selection
document.querySelectorAll(".size-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"))
    this.classList.add("active")
  })
})

function addToCart() {
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")

  const productData = window.getProductById(productId)

  if (!productData) {
    console.error("[v0] Product not found:", productId)
    return
  }

  const quantity = Number.parseInt(document.getElementById("quantity").value)
  const sizeBtn = document.querySelector(".size-btn.active")
  const size = sizeBtn ? sizeBtn.textContent : productData.sizes[0]
  const mainImage = document.getElementById("mainProductImage").src

  // Create product object with correct ID from database
  const product = {
    id: productData.id, // Use product ID from database
    name: productData.name,
    price: productData.ourPrice,
    originalPrice: productData.originalPrice,
    image: mainImage,
    size: size,
    quantity: quantity,
  }

  // Add to cart using the cart system
  if (window.cart) {
    window.cart.addItem(product)
  }
}

function buyNow() {
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")

  const productData = window.getProductById(productId)

  if (!productData) {
    console.error("[v0] Product not found:", productId)
    return
  }

  const quantity = Number.parseInt(document.getElementById("quantity").value)
  const sizeBtn = document.querySelector(".size-btn.active")
  const size = sizeBtn ? sizeBtn.textContent : productData.sizes[0]
  const mainImage = document.getElementById("mainProductImage").src

  // Create product object with correct ID from database
  const product = {
    id: productData.id, // Use product ID from database
    name: productData.name,
    price: productData.ourPrice,
    originalPrice: productData.originalPrice,
    image: mainImage,
    size: size,
    quantity: quantity,
  }

  // Add to cart
  if (window.cart) {
    window.cart.addItem(product)

    // Redirect to checkout after a brief delay
    setTimeout(() => {
      window.location.href = "cart.html"
    }, 500)
  }
}

// Load product data from URL parameters (for dynamic products)
function loadProductData() {
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")

  if (productId && window.loadProductDetails) {
    window.loadProductDetails(productId)
  }
}

// Initialize product page
document.addEventListener("DOMContentLoaded", () => {
  loadProductData()
})
