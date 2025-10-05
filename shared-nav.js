// Shared Navigation Bar - Consistent across all pages
document.addEventListener("DOMContentLoaded", () => {
  const navHTML = `
    <header class="header">
        <nav class="navbar">
            <div class="nav-container">
                <div class="nav-logo">
                    <a href="/" class="brand-text">KURAJ FASHION</a>
                </div>
                <ul class="nav-menu">
                    <li class="nav-item">
                        <a href="/" class="nav-link">Home</a>
                    </li>
                    <li class="nav-item">
                        <a href="for-him" class="nav-link">For Him</a>
                    </li>
                    <li class="nav-item">
                        <a href="for-her" class="nav-link">For Her</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a href="#collections" class="nav-link">Collections</a>
                        <ul class="dropdown-menu">
                            <li><a href="/#collections">Timepieces</a></li>
                            <li><a href="/#collections">Jewelry</a></li>
                            <li><a href="/#collections">Handbags</a></li>
                            <li><a href="/#collections">Accessories</a></li>
                            <li><a href="/#collections">Clothing</a></li>
                            <li><a href="/#collections">Home Décor</a></li>
                            <li><a href="/#collections">Gifts</a></li>
                            <li><a href="/#collections">Limited Drops</a></li>
                        </ul>
                    </li>
                    <li class="nav-item dropdown">
                        <a href="#" class="nav-link">Membership</a>
                        <ul class="dropdown-menu">
                            <li><a href="/#vip">Join the Club</a></li>
                            <li><a href="/#vip">VIP Benefits</a></li>
                            <li><a href="/#earn">Referral Program</a></li>
                            <li><a href="/#contact">Member Support</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a href="/#contact" class="nav-link">Contact</a>
                    </li>
                </ul>
                <div class="nav-actions">
                    <div class="cart-icon-container" onclick="toggleCart()">
                        <svg class="cart-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span class="cart-badge" id="cartCount">0</span>
                    </div>
                </div>
                <div class="nav-toggle" id="mobile-menu">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </div>
            </div>
        </nav>
    </header>

    <div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>

    <div class="cart-sidebar" id="cartSidebar">
        <div class="cart-header">
            <h2>Shopping Cart</h2>
            <button class="cart-close" onclick="closeCart()">&times;</button>
        </div>
        
        <div class="cart-body">
            <div class="cart-empty" id="cartEmpty">
                <div class="cart-empty-icon">🛍️</div>
                <p>Your cart is empty</p>
                <button class="cta-button" onclick="closeCart()">Continue Shopping</button>
            </div>

            <div class="cart-content" id="cartContent">
                <div class="cart-items" id="cartItems">
                </div>
            </div>
        </div>

        <div class="cart-footer">
            <div class="cart-total">
                <span class="cart-total-label">Total:</span>
                <span class="cart-total-amount" id="cartTotal">$0.00</span>
            </div>
            <button class="cart-checkout-btn" onclick="proceedToCheckout()">Proceed to Checkout</button>
            <button class="cart-continue" onclick="closeCart()">Continue Shopping</button>
        </div>
    </div>
    `

  // Insert navigation at the beginning of body
  document.body.insertAdjacentHTML("afterbegin", navHTML)
})
