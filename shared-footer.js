// Shared Footer - Consistent across all pages
document.addEventListener("DOMContentLoaded", () => {
  const footerHTML = `
    <footer class="footer">
        <div class="container">
             Footer columns at the top 
            <div class="footer-content">
                <div class="footer-section">
                    <h3>KURAJ FASHION</h3>
                    <p>Redefining luxury through exclusive access and unparalleled craftsmanship.</p>
                </div>
                <div class="footer-section">
                    <h4>Collections</h4>
                    <ul>
                        <li><a href="/collections/timepieces">Timepieces</a></li>
                        <li><a href="/collections/jewelry">Jewelry</a></li>
                        <li><a href="/collections/handbags">Handbags</a></li>
                        <li><a href="/collections/accessories">Accessories</a></li>
                        <li><a href="/collections/clothing">Clothing</a></li>
                        <li><a href="/collections/home-decor">Home Décor</a></li>
                        <li><a href="/collections/gifts">Gifts</a></li>
                        <li><a href="/collections/limited-drops">Limited Drops</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Shop</h4>
                    <ul>
                        <li><a href="/for-him">For Him</a></li>
                        <li><a href="/for-her">For Her</a></li>
                        <li><a href="/all-products">All Products</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Membership</h4>
                    <ul>
                        <li><a href="/#vip">Join the Club</a></li>
                        <li><a href="/#vip">VIP Benefits</a></li>
                        <li><a href="/#earn">Referral Program</a></li>
                        <li><a href="/#contact">Member Support</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="/contact">Contact Us</a></li>
                        <li><a href="/legal/authentication">Authentication</a></li>
                        <li><a href="/legal/shipping">Shipping</a></li>
                        <li><a href="/legal/returns">Returns</a></li>
                    </ul>
                </div>
            </div>
             Copyright and legal links at the bottom 
            <div class="footer-bottom">
                <p>&copy; 2025 Kuraj Fashion. All rights reserved.</p>
                <div class="footer-legal">
                    <a href="/legal/privacy-policy">Privacy Policy</a>
                    <a href="/legal/terms-of-service">Terms of Service</a>
                    <a href="/legal/cookies">Cookies</a>
                </div>
            </div>
        </div>
    </footer>
    `

  // Insert footer at the end of body
  document.body.insertAdjacentHTML("beforeend", footerHTML)
})
