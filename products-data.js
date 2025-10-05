// Product database for detailed product pages
const productsDatabase = {
  // Men's Timepieces
  "swiss-chronograph": {
    id: "swiss-chronograph",
    name: "Swiss Automatic Chronograph",
    category: "Timepieces",
    gender: "For Him",
    originalPrice: 2500,
    ourPrice: 750,
    savings: 1750,
    savingsPercent: 70,
    mainImage: "images/swiss-chronograph-main.jpg",
    thumbnails: [
      "images/swiss-chronograph-main.jpg",
      "images/timeless-watches.png",
      "images/skeleton-chronograph.jpg",
      "images/professional-diver-new.jpg",
    ],
    description:
      "Experience the pinnacle of Swiss watchmaking with this automatic chronograph. Featuring a premium stainless steel case, sapphire crystal, and Swiss-made movement, this timepiece delivers luxury performance without the brand markup.",
    features: [
      "Swiss automatic movement",
      "Sapphire crystal glass",
      "316L stainless steel case",
      "Water resistant to 100m",
      "Genuine leather strap",
      "2-year warranty included",
    ],
    sizes: ["42mm", "44mm"],
    rating: 4.8,
    reviews: 127,
  },

  "automatic-masterpiece": {
    id: "automatic-masterpiece",
    name: "Automatic Masterpiece",
    category: "Timepieces",
    gender: "For Him",
    originalPrice: 3200,
    ourPrice: 960,
    savings: 2240,
    savingsPercent: 70,
    mainImage: "images/automatic-masterpiece-main.jpg",
    thumbnails: [
      "images/automatic-masterpiece-main.jpg",
      "images/skeleton-chronograph.jpg",
      "images/skeleton-tourbillon.jpg",
      "images/timeless-watches.png",
    ],
    description:
      "A masterpiece of horological engineering featuring a stunning skeleton dial that showcases the intricate automatic movement. This watch combines technical excellence with aesthetic beauty, offering luxury watch enthusiasts an exceptional timepiece at an unbeatable value.",
    features: [
      "Skeleton automatic movement",
      "Exhibition case back",
      "Rose gold PVD coating",
      "Sapphire crystal front and back",
      "Italian leather strap",
      "Water resistant to 50m",
      "3-year warranty",
    ],
    sizes: ["42mm", "44mm"],
    rating: 4.9,
    reviews: 89,
  },

  "professional-diver": {
    id: "professional-diver",
    name: "Professional Diver Watch",
    category: "Timepieces",
    gender: "For Him",
    originalPrice: 1800,
    ourPrice: 540,
    savings: 1260,
    savingsPercent: 70,
    mainImage: "images/professional-diver-main.jpg",
    thumbnails: [
      "images/professional-diver-main.jpg",
      "images/professional-diver-new.jpg",
      "images/professional-diver.jpg",
      "images/timeless-watches.png",
    ],
    description:
      "Built for the depths, styled for the surface. This professional dive watch features a unidirectional rotating bezel, luminous markers, and exceptional water resistance. Perfect for diving enthusiasts and those who appreciate robust, functional timepieces.",
    features: [
      "Automatic diving movement",
      "Unidirectional rotating bezel",
      "Ceramic bezel insert",
      "Super-LumiNova markers",
      "Screw-down crown",
      "Water resistant to 300m",
      "Stainless steel bracelet",
      "2-year warranty",
    ],
    sizes: ["42mm", "44mm"],
    rating: 4.7,
    reviews: 156,
  },

  "classic-dress-watch": {
    id: "classic-dress-watch",
    name: "Classic Dress Watch",
    category: "Timepieces",
    gender: "For Him",
    originalPrice: 1500,
    ourPrice: 450,
    savings: 1050,
    savingsPercent: 70,
    mainImage: "images/classic-dress-watch-main.jpg",
    thumbnails: [
      "images/classic-dress-watch-main.jpg",
      "images/classic-dress-watch-new.jpg",
      "images/classic-dress-watch.jpg",
      "images/timeless-watches.png",
    ],
    description:
      "Timeless elegance meets modern precision. This classic dress watch features a slim profile, minimalist dial, and refined details that make it perfect for formal occasions and everyday sophistication.",
    features: [
      "Swiss quartz movement",
      "Rose gold case",
      "Sapphire crystal",
      "Genuine alligator leather strap",
      "Date display",
      "Water resistant to 30m",
      "2-year warranty",
    ],
    sizes: ["38mm", "40mm"],
    rating: 4.6,
    reviews: 203,
  },

  // Women's Jewelry
  "diamond-necklace": {
    id: "diamond-necklace",
    name: "Diamond Tennis Necklace",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 5000,
    ourPrice: 1500,
    savings: 3500,
    savingsPercent: 70,
    mainImage: "images/diamond-tennis-necklace.jpg",
    thumbnails: [
      "images/diamond-tennis-necklace.jpg",
      "images/diamond-necklace-new.jpg",
      "images/diamond-necklace.jpg",
      "images/jewelry-womens.jpg",
    ],
    description:
      "A stunning tennis necklace featuring brilliant-cut diamonds set in platinum. Each stone is carefully selected for its clarity and brilliance, creating a timeless piece that exudes elegance and sophistication.",
    features: [
      "Platinum setting",
      "Round brilliant-cut diamonds",
      "Total carat weight: 5.0ct",
      "VS1-VS2 clarity",
      "G-H color grade",
      "Secure box clasp",
      "Certificate of authenticity",
      "Lifetime warranty",
    ],
    sizes: ["16 inches", "18 inches"],
    rating: 5.0,
    reviews: 78,
  },

  "solitaire-ring": {
    id: "solitaire-ring",
    name: "Diamond Solitaire Ring",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 4500,
    ourPrice: 1350,
    savings: 3150,
    savingsPercent: 70,
    mainImage: "images/diamond-solitaire-ring.jpg",
    thumbnails: [
      "images/diamond-solitaire-ring.jpg",
      "images/solitaire-ring-new.jpg",
      "images/solitaire-ring.jpg",
      "images/diamond-tennis-necklace.jpg",
    ],
    description:
      "The ultimate symbol of love and commitment. This exquisite solitaire ring features a brilliant-cut diamond in a classic six-prong platinum setting, designed to maximize brilliance and fire.",
    features: [
      "Platinum band",
      "Round brilliant-cut diamond",
      "1.5 carat center stone",
      "VVS1 clarity",
      "D color grade",
      "Six-prong setting",
      "GIA certified",
      "Lifetime warranty",
    ],
    sizes: ["5", "6", "7", "8"],
    rating: 5.0,
    reviews: 142,
  },

  "gold-bracelet": {
    id: "gold-bracelet",
    name: "18K Gold Chain Bracelet",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 1200,
    ourPrice: 360,
    savings: 840,
    savingsPercent: 70,
    mainImage: "images/rose-gold-bracelet.jpg",
    thumbnails: [
      "images/rose-gold-bracelet.jpg",
      "images/gold-bracelet-new.jpg",
      "images/gold-bracelet.jpg",
      "images/jewelry-womens.jpg",
    ],
    description:
      "A luxurious 18K rose gold chain bracelet featuring a sophisticated link design. Perfect for everyday elegance or special occasions, this versatile piece complements any style.",
    features: [
      "18K rose gold",
      "Italian craftsmanship",
      "Secure lobster clasp",
      "7.5 inches length",
      "Adjustable sizing",
      "Hypoallergenic",
      "2-year warranty",
    ],
    sizes: ["7 inches", "7.5 inches", "8 inches"],
    rating: 4.8,
    reviews: 95,
  },

  "pearl-earrings": {
    id: "pearl-earrings",
    name: "South Sea Pearl Earrings",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 2000,
    ourPrice: 600,
    savings: 1400,
    savingsPercent: 70,
    mainImage: "images/south-sea-pearl-earrings.jpg",
    thumbnails: [
      "images/south-sea-pearl-earrings.jpg",
      "images/pearl-earrings-new.jpg",
      "images/pearl-earrings.jpg",
      "images/jewelry-womens.jpg",
    ],
    description:
      "Exquisite South Sea pearl drop earrings featuring lustrous white pearls accented with diamond halos. These elegant earrings add a touch of sophistication to any ensemble.",
    features: [
      "South Sea cultured pearls",
      "10-11mm pearl size",
      "White gold setting",
      "Diamond halo accents",
      "0.25ct total diamond weight",
      "Secure post backs",
      "Certificate of authenticity",
      "2-year warranty",
    ],
    sizes: ["One Size"],
    rating: 4.9,
    reviews: 67,
  },

  "emerald-pendant": {
    id: "emerald-pendant",
    name: "Emerald Pendant Necklace",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 3500,
    ourPrice: 1050,
    savings: 2450,
    savingsPercent: 70,
    mainImage: "images/emerald-pendant-main.jpg",
    thumbnails: [
      "images/emerald-pendant-main.jpg",
      "images/emerald-pendant-new.jpg",
      "images/emerald-pendant.jpg",
      "images/jewelry-womens.jpg",
    ],
    description:
      "A breathtaking emerald pendant featuring a natural Colombian emerald surrounded by brilliant diamonds. This stunning piece combines vibrant color with timeless elegance.",
    features: [
      "Natural Colombian emerald",
      "2.5 carat emerald",
      "Rose gold setting",
      "Diamond halo",
      "0.50ct total diamond weight",
      "18-inch gold chain included",
      "Certificate of authenticity",
      "Lifetime warranty",
    ],
    sizes: ["16 inches", "18 inches"],
    rating: 5.0,
    reviews: 54,
  },

  "sapphire-brooch": {
    id: "sapphire-brooch",
    name: "Sapphire & Diamond Brooch",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 2800,
    ourPrice: 840,
    savings: 1960,
    savingsPercent: 70,
    mainImage: "images/sapphire-diamond-brooch.jpg",
    thumbnails: [
      "images/sapphire-diamond-brooch.jpg",
      "images/sapphire-brooch-new.jpg",
      "images/sapphire-brooch.jpg",
      "images/jewelry-womens.jpg",
    ],
    description:
      "An elegant vintage-inspired brooch featuring blue sapphires and diamonds in an intricate floral design. Perfect for adding a touch of classic glamour to any outfit.",
    features: [
      "Natural blue sapphires",
      "Rose gold setting",
      "Diamond accents",
      "1.5ct total sapphire weight",
      "0.75ct total diamond weight",
      "Secure pin clasp",
      "Vintage-inspired design",
      "2-year warranty",
    ],
    sizes: ["One Size"],
    rating: 4.7,
    reviews: 43,
  },

  "gold-chain-bracelet": {
    id: "gold-chain-bracelet",
    name: "Gold Chain Bracelet",
    category: "Jewelry",
    gender: "For Her",
    originalPrice: 2400,
    ourPrice: 720,
    savings: 1680,
    savingsPercent: 70,
    mainImage: "images/jewelry-womens.jpg",
    thumbnails: [
      "images/jewelry-womens.jpg",
      "images/gold-bracelet-new.jpg",
      "images/diamond-necklace-new.jpg",
      "images/pearl-earrings-new.jpg",
    ],
    description:
      "An elegant gold chain bracelet featuring a delicate link design. Crafted from 14K yellow gold, this versatile piece adds a touch of sophistication to any outfit, perfect for layering or wearing alone.",
    features: [
      "14K yellow gold",
      "Delicate chain link design",
      "Secure lobster clasp",
      "7.5 inches length",
      "Adjustable sizing available",
      "Hypoallergenic",
      "2-year warranty",
    ],
    sizes: ["7 inches", "7.5 inches", "8 inches"],
    rating: 4.8,
    reviews: 76,
  },

  // Handbags
  "luxury-tote": {
    id: "luxury-tote",
    name: "Luxury Leather Tote Bag",
    category: "Handbags",
    gender: "For Her",
    originalPrice: 2500,
    ourPrice: 750,
    savings: 1750,
    savingsPercent: 70,
    mainImage: "images/luxury-leather-tote.jpg",
    thumbnails: [
      "images/luxury-leather-tote.jpg",
      "images/luxury-handbags-hero.png",
      "images/luxury-bags.png",
      "images/luxury-handbags-hero.png",
    ],
    description:
      "A sophisticated leather tote crafted from premium Italian leather. Spacious yet elegant, this versatile bag transitions seamlessly from office to evening, featuring multiple compartments and luxurious hardware.",
    features: [
      "Italian full-grain leather",
      "Gold-tone hardware",
      "Multiple interior compartments",
      "Detachable shoulder strap",
      "Protective metal feet",
      "Dust bag included",
      'Dimensions: 15" x 12" x 6"',
      "2-year warranty",
    ],
    sizes: ["One Size"],
    rating: 4.9,
    reviews: 112,
  },

  "evening-clutch": {
    id: "evening-clutch",
    name: "Designer Evening Clutch",
    category: "Handbags",
    gender: "For Her",
    originalPrice: 1200,
    ourPrice: 360,
    savings: 840,
    savingsPercent: 70,
    mainImage: "images/designer-evening-clutch.jpg",
    thumbnails: [
      "images/designer-evening-clutch.jpg",
      "images/luxury-bags.png",
      "images/luxury-handbags-hero.png",
      "images/luxury-bags.png",
    ],
    description:
      "An exquisite evening clutch featuring a sleek silhouette and elegant chain strap. Perfect for formal events and special occasions, this clutch adds a touch of glamour to any ensemble.",
    features: [
      "Premium satin finish",
      "Detachable chain strap",
      "Magnetic closure",
      "Interior card slots",
      "Compact mirror included",
      "Dust bag included",
      'Dimensions: 9" x 5" x 2"',
      "1-year warranty",
    ],
    sizes: ["One Size"],
    rating: 4.8,
    reviews: 87,
  },

  // Accessories
  "leather-belt": {
    id: "leather-belt",
    name: "Italian Leather Belt",
    category: "Accessories",
    gender: "For Him",
    originalPrice: 400,
    ourPrice: 120,
    savings: 280,
    savingsPercent: 70,
    mainImage: "images/italian-leather-belt.jpg",
    thumbnails: [
      "images/italian-leather-belt.jpg",
      "images/luxury-accessories.png",
      "images/bags-mens.jpg",
      "images/luxury-accessories.png",
    ],
    description:
      "A premium Italian leather belt featuring a sophisticated buckle design. Crafted from full-grain leather, this belt combines durability with timeless style.",
    features: [
      "Italian full-grain leather",
      "Reversible design",
      "Polished metal buckle",
      "Available in black and brown",
      "Width: 1.5 inches",
      "Adjustable sizing",
      "2-year warranty",
    ],
    sizes: ["32", "34", "36", "38", "40"],
    rating: 4.7,
    reviews: 134,
  },

  "skeleton-movement": {
    id: "skeleton-movement",
    name: "Skeleton Movement",
    category: "Timepieces",
    gender: "For Him",
    originalPrice: 22000,
    ourPrice: 6600,
    savings: 15400,
    savingsPercent: 70,
    mainImage: "images/skeleton-tourbillon-main.jpg",
    thumbnails: [
      "images/skeleton-tourbillon-main.jpg",
      "images/skeleton-tourbillon.jpg",
      "images/skeleton-chronograph.jpg",
      "images/timeless-watches.png",
    ],
    description:
      "A horological masterpiece featuring an exposed skeleton movement with visible gears and mechanisms. This exceptional timepiece showcases the art of watchmaking with its intricate tourbillon complication and stunning exhibition case.",
    features: [
      "Skeleton tourbillon movement",
      "Exhibition case front and back",
      "Hand-finished components",
      "Sapphire crystal",
      "Stainless steel case",
      "Genuine leather strap",
      "Water resistant to 50m",
      "3-year warranty",
    ],
    sizes: ["42mm", "44mm"],
    rating: 5.0,
    reviews: 34,
  },
}

// Function to get product by ID
function getProductById(productId) {
  return productsDatabase[productId] || null
}

// Function to load product data into the page
function loadProductDetails(productId) {
  const product = getProductById(productId)

  if (!product) {
    console.error("[v0] Product not found:", productId)
    return
  }

  // Update page title
  document.title = `${product.name} | Kuraj Fashion`

  // Update product name
  document.getElementById("productName").textContent = product.name

  // Update category breadcrumb
  document.getElementById("productCategory").textContent = product.category

  // Update prices
  document.getElementById("originalPrice").textContent = `$${product.originalPrice.toLocaleString()}`
  document.getElementById("ourPrice").textContent = `$${product.ourPrice.toLocaleString()}`
  document.getElementById("savingsBadge").textContent =
    `You Save $${product.savings.toLocaleString()} (${product.savingsPercent}%)`

  // Update description
  document.getElementById("productDescription").textContent = product.description

  // Update features
  const featuresList = document.getElementById("productFeatures")
  featuresList.innerHTML = ""
  product.features.forEach((feature) => {
    const li = document.createElement("li")
    li.textContent = feature
    featuresList.appendChild(li)
  })

  // Update main image
  document.getElementById("mainProductImage").src = product.mainImage
  document.getElementById("mainProductImage").alt = product.name

  // Update thumbnails
  const thumbnailContainer = document.querySelector(".thumbnail-images")
  thumbnailContainer.innerHTML = ""
  product.thumbnails.forEach((thumb, index) => {
    const img = document.createElement("img")
    img.src = thumb
    img.alt = `${product.name} View ${index + 1}`
    img.className = index === 0 ? "thumbnail active" : "thumbnail"
    img.onclick = function () {
      this.classList.toggle("active")
      document.getElementById("mainProductImage").src = this.src
    }
    thumbnailContainer.appendChild(img)
  })

  // Update size options
  const sizeContainer = document.querySelector(".size-options")
  sizeContainer.innerHTML = ""
  product.sizes.forEach((size, index) => {
    const button = document.createElement("button")
    button.className = index === 0 ? "size-btn active" : "size-btn"
    button.textContent = size
    button.onclick = function () {
      document.querySelectorAll(".size-btn").forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")
    }
    sizeContainer.appendChild(button)
  })

  // Update rating
  const stars = "★".repeat(Math.floor(product.rating)) + "☆".repeat(5 - Math.floor(product.rating))
  document.querySelector(".stars").textContent = stars
  document.querySelector(".rating-count").textContent = `(${product.reviews} reviews)`
}

// Export for use in other scripts
if (typeof module !== "undefined" && module.exports) {
  module.exports = { productsDatabase, getProductById, loadProductDetails }
}

window.productsDatabase = productsDatabase
window.getProductById = getProductById
window.loadProductDetails = loadProductDetails
