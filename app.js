const products = [
    {
        id: 1,
        title: "Classic White T-Shirt",
        price: 25,
        category: "clothes",
        rating: 4.5,
        description: "Comfortable cotton t-shirt perfect for everyday wear.",
        emoji: "👕"
    },
    {
        id: 2,
        title: "Diamond Earrings",
        price: 450,
        category: "jewelry",
        rating: 5,
        description: "Elegant diamond earrings that sparkle with every movement.",
        emoji: "💎"
    },
    {
        id: 3,
        title: "Wireless Headphones",
        price: 199,
        category: "tech",
        rating: 4.2,
        description: "High-quality wireless headphones with noise cancellation.",
        emoji: "🎧"
    },
    {
        id: 4,
        title: "Blue Jeans",
        price: 89,
        category: "clothes",
        rating: 4.3,
        description: "Classic blue jeans with perfect fit and comfort.",
        emoji: "👖"
    },
    {
        id: 5,
        title: "Gold Necklace",
        price: 320,
        category: "jewelry",
        rating: 4.8,
        description: "Beautiful gold necklace with delicate chain design.",
        emoji: "📿"
    },
    {
        id: 6,
        title: "Smart Watch",
        price: 299,
        category: "tech",
        rating: 4.6,
        description: "Feature-rich smartwatch with health tracking capabilities.",
        emoji: "⌚"
    },
    {
        id: 7,
        title: "Summer Dress",
        price: 65,
        category: "clothes",
        rating: 4.1,
        description: "Light and airy summer dress perfect for warm weather.",
        emoji: "👗"
    },
    {
        id: 8,
        title: "Silver Bracelet",
        price: 85,
        category: "jewelry",
        rating: 4.4,
        description: "Elegant silver bracelet with modern design.",
        emoji: "💍"
    },
    {
        id: 9,
        title: "Laptop",
        price: 899,
        category: "tech",
        rating: 4.7,
        description: "Powerful laptop for work and entertainment.",
        emoji: "💻"
    },
    {
        id: 10,
        title: "Leather Jacket",
        price: 180,
        category: "clothes",
        rating: 4.9,
        description: "Stylish leather jacket with premium quality material.",
        emoji: "🧥"
    },
    {
        id: 11,
        title: "Pearl Earrings",
        price: 120,
        category: "jewelry",
        rating: 4.3,
        description: "Classic pearl earrings for elegant occasions.",
        emoji: "🦪"
    },
    {
        id: 12,
        title: "Wireless Speaker",
        price: 149,
        category: "tech",
        rating: 4.5,
        description: "Portable wireless speaker with excellent sound quality.",
        emoji: "🔊"
    },
    {
        id: 13,
        title: "Running Shoes",
        price: 120,
        category: "clothes",
        rating: 4.6,
        description: "Comfortable running shoes designed for performance.",
        emoji: "👟"
    },
    {
        id: 14,
        title: "Watch",
        price: 250,
        category: "jewelry",
        rating: 4.2,
        description: "Elegant wristwatch with leather strap.",
        emoji: "⌚"
    },
    {
        id: 15,
        title: "Tablet",
        price: 399,
        category: "tech",
        rating: 4.4,
        description: "Versatile tablet perfect for work and entertainment.",
        emoji: "📱"
    },
    {
        id: 16,
        title: "Winter Coat",
        price: 220,
        category: "clothes",
        rating: 4.7,
        description: "Warm winter coat to keep you cozy in cold weather.",
        emoji: "🧥"
    },
    {
        id: 17,
        title: "Ring",
        price: 180,
        category: "jewelry",
        rating: 4.8,
        description: "Beautiful ring with gemstone accent.",
        emoji: "💍"
    },
    {
        id: 18,
        title: "Gaming Mouse",
        price: 79,
        category: "tech",
        rating: 4.3,
        description: "High-precision gaming mouse with RGB lighting.",
        emoji: "🖱️"
    },
    {
        id: 19,
        title: "Sunglasses",
        price: 95,
        category: "clothes",
        rating: 4.1,
        description: "Stylish sunglasses with UV protection.",
        emoji: "🕶️"
    },
    {
        id: 20,
        title: "Pendant",
        price: 65,
        category: "jewelry",
        rating: 4.5,
        description: "Delicate pendant necklace with heart design.",
        emoji: "❤️"
    }
];

const productsGrid = document.getElementById('productsGrid');
const categoryCheckboxes = document.querySelectorAll('input[value="clothes"], input[value="jewelry"], input[value="tech"]');
const ratingCheckboxes = document.querySelectorAll('input[value="4"], input[value="3"], input[value="2"]');
const minPriceSlider = document.getElementById('minPrice');
const maxPriceSlider = document.getElementById('maxPrice');
const minPriceValue = document.getElementById('minPriceValue');
const maxPriceValue = document.getElementById('maxPriceValue');
const filterToggle = document.getElementById('filterToggle');
const sidebar = document.getElementById('sidebar');

function init() {
    displayProducts(products);
    setupEventListeners();
}

function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found</div>';
        return;
    }

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">$${product.price}</div>
                <div class="product-description">${product.description}</div>
                <div style="margin-top: 0.5rem; color: #ffa500;">
                    ${'⭐'.repeat(Math.floor(product.rating))} ${product.rating}/5
                </div>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}

function filterProducts() {
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);

    const selectedRatings = Array.from(ratingCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => parseInt(checkbox.value));

    const minPrice = parseInt(minPriceSlider.value);
    const maxPrice = parseInt(maxPriceSlider.value);

    const filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategories.includes(product.category);
        const priceMatch = product.price >= minPrice && product.price <= maxPrice;
        const ratingMatch = selectedRatings.some(rating => product.rating >= rating);

        return categoryMatch && priceMatch && ratingMatch;
    });

    displayProducts(filteredProducts);
}

function setupEventListeners() {
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });

    ratingCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });

    minPriceSlider.addEventListener('input', function() {
        minPriceValue.textContent = this.value;
        filterProducts();
    });

    maxPriceSlider.addEventListener('input', function() {
        maxPriceValue.textContent = this.value;
        filterProducts();
    });

    filterToggle.addEventListener('click', function() {
        sidebar.classList.toggle('show');
        this.textContent = sidebar.classList.contains('show') ? 'Hide Filters' : 'Show Filters';
    });
}

document.addEventListener('DOMContentLoaded', init);


