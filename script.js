// --- 1. SAMPLE DATA (Simulating a Database) ---
const products = [
    {
        id: 1,
        title: "Calculus: Early Transcendentals",
        category: "Mathematics",
        price: "$45.00",
        imageIcon: "sigma" // Lucide icon name
    },
    {
        id: 2,
        title: "Organic Chemistry Notes",
        category: "Science",
        price: "$15.99",
        imageIcon: "flask-conical"
    },
    {
        id: 3,
        title: "Introduction to Algorithms",
        category: "Computer Science",
        price: "$62.50",
        imageIcon: "binary"
    },
    {
        id: 4,
        title: "Macroeconomics Vol. 2",
        category: "Economics",
        price: "$38.00",
        imageIcon: "trending-up"
    }
];

// --- 2. RENDER PRODUCTS ---
const productGrid = document.getElementById('productGrid');

function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card reveal">
            <div class="card-image-placeholder">
                <i data-lucide="${product.imageIcon}" size="64"></i>
            </div>
            <div class="card-content">
                <span class="card-category">${product.category}</span>
                <h3 class="card-title">${product.title}</h3>
                <div class="card-footer">
                    <span class="card-price">${product.price}</span>
                    <button class="btn-add" onclick="addToCart()">
                        <i data-lucide="plus" size="18"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Important: Re-initialize icons for the new HTML we just added
    lucide.createIcons();
    
    // Re-attach observers to new elements
    observeElements();
}

// --- 3. SCROLL REVEAL ANIMATION ---
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 }); // Trigger when 10% of element is visible

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// --- 4. HERO PARALLAX EFFECT (Mouse Movement) ---
const hero = document.querySelector('.hero');
const cards = document.querySelectorAll('.floating-card');

hero.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth - e.pageX * 2) / 90;
    const y = (window.innerHeight - e.pageY * 2) / 90;

    cards.forEach(card => {
        // Adds a slight shift opposite to mouse movement for depth
        card.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// --- 5. CART INTERACTION ---
let cartCount = 0;
const badge = document.querySelector('.cart-badge');

function addToCart() {
    cartCount++;
    badge.innerText = cartCount;
    
    // Small "bump" animation for the badge
    badge.style.transform = "scale(1.5)";
    setTimeout(() => {
        badge.style.transform = "scale(1)";
    }, 200);
}

// --- INITIALIZE ---
window.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    observeElements();
});