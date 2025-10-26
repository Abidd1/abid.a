// =========================================================
// GLOBAL FEATURES (Theme Toggle, Navigation, Cart Management)
// =========================================================

// --- Theme Toggle (Split One Enhanced) ---
const themeToggle = document.querySelector('.theme-toggle');

const setInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
};

const toggleTheme = () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
};

if (themeToggle) {
    setInitialTheme();
    themeToggle.addEventListener('click', toggleTheme);
}

// --- Cart Management (Simple State) ---
let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;
const cartCountElement = document.querySelector('.cart-count');

if (cartCountElement) {
    cartCountElement.textContent = cartCount;
}

const updateCartCount = (change) => {
    cartCount += change;
    if (cartCount < 0) cartCount = 0;
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
    localStorage.setItem('cartCount', cartCount);
};

// --- Mobile Menu Toggle ---
const mobileMenuButton = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuButton && navLinks) {
    mobileMenuButton.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuButton.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
}


// =========================================================
// PRODUCT LISTING PAGE FUNCTIONALITY (products.html)
// =========================================================

const productsPage = document.querySelector('.products-page');

if (productsPage) {
    
    // --- Sidebar Filtering UI interaction ---
    const productSidebar = document.querySelector('.products-sidebar');

    if (productSidebar) {
        // 1. Categories Selection
        productSidebar.querySelectorAll('.category-list a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                productSidebar.querySelectorAll('.category-list a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                console.log(`Filtering by category: ${link.textContent}`);
                // NOTE: Add actual product filtering logic here in a real application
            });
        });

        // 2. Price Range Slider
        const priceRangeInput = productSidebar.querySelector('.price-range');
        const priceValueDisplay = productSidebar.querySelector('.price-range-values span:last-child');
        
        if (priceRangeInput && priceValueDisplay) {
            priceRangeInput.addEventListener('input', (e) => {
                const value = e.target.value;
                priceValueDisplay.textContent = `$${value}${value === '500' ? '+' : ''}`;
                // NOTE: Trigger filter update/product recalculation
            });
        }

        // 3. Color Options Selection
        productSidebar.querySelectorAll('.color-option').forEach(color => {
            color.addEventListener('click', () => {
                color.classList.toggle('selected');
                // NOTE: Trigger filter update
            });
        });

        // 4. Size Options Selection
        productSidebar.querySelectorAll('.size-option').forEach(size => {
            size.addEventListener('click', () => {
                // Toggle active state (can be single select or multi-select depending on preference)
                productSidebar.querySelectorAll('.size-option').forEach(s => s.classList.remove('active'));
                size.classList.add('active');
                // NOTE: Trigger filter update
            });
        });
    }


    // --- Product Card Interactions (Add to Cart, Wishlist, Quick View) ---
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        
        const productTitle = card.querySelector('.product-title').textContent;

        // Add to Cart
        const addToCartButton = card.querySelector('.btn-add-to-cart');
        if (addToCartButton) {
            addToCartButton.addEventListener('click', () => {
                updateCartCount(1);
                // Optional: Provide visual feedback instead of alert in production
                console.log(`${productTitle} added to cart! Total items: ${cartCount}`);
            });
        }

        // Add to Wishlist (toggle icon)
        const wishlistButton = card.querySelector('.add-to-wishlist');
        if (wishlistButton) {
            wishlistButton.addEventListener('click', () => {
                const icon = wishlistButton.querySelector('i');
                const isWished = icon.classList.contains('fas');
                
                // Toggle between filled heart (fas) and outline heart (far)
                icon.classList.toggle('fas');
                icon.classList.toggle('far');
                
                const action = isWished ? "removed from" : "added to";
                console.log(`${productTitle} ${action} wishlist.`);
            });
        }

        // Quick View (Placeholder for modal functionality)
        const quickViewButton = card.querySelector('.quick-view');
        if (quickViewButton) {
            quickViewButton.addEventListener('click', () => {
                alert(`Opening Quick View modal for: ${productTitle}`);
            });
        }

        // Image Hover Swap (Using the hover-image class)
        const productImageContainer = card.querySelector('.product-image');
        const mainImage = card.querySelector('.main-image');
        const hoverImage = card.querySelector('.hover-image');

        if (productImageContainer && hoverImage) {
            // Apply class to container for CSS hover effects, or swap src for older browsers/more complex needs
            productImageContainer.addEventListener('mouseenter', () => {
                // Pure CSS can handle this, but if JS swap is needed:
                // mainImage.style.opacity = 0;
                // hoverImage.style.opacity = 1; 
            });
            productImageContainer.addEventListener('mouseleave', () => {
                // mainImage.style.opacity = 1;
                // hoverImage.style.opacity = 0;
            });
        }
    });

    // --- View Options (Grid/List Toggle) ---
    const viewOptions = document.querySelectorAll('.view-option');
    const productsGrid = document.querySelector('.products-grid');

    if (viewOptions.length > 0 && productsGrid) {
        viewOptions.forEach(option => {
            option.addEventListener('click', () => {
                viewOptions.forEach(v => v.classList.remove('active'));
                option.classList.add('active');

                // Toggle 'list-view' class on the grid container
                if (option.querySelector('.fa-list')) {
                    productsGrid.classList.add('list-view');
                } else {
                    productsGrid.classList.remove('list-view');
                }
            });
        });
    }
}


// =========================================================
// EXISTING CODE FROM OTHER PAGES (Kept for 'whole website' script)
// =========================================================

// --- Split Two: Carousel Logic (Likely for index.html or product detail) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.carousel-indicator');

function showSlide(index) {
    if (slides.length === 0) return; // Prevent errors if elements don't exist
    slides.forEach(slide => slide.style.transform = `translateX(-${index * 100}%)`);
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

if (indicators.length > 0) {
    indicators.forEach((indicator, i) => {
        indicator.addEventListener('click', () => showSlide(i));
    });

    // Auto-advance slides
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}


// --- Split Three: FAQ Accordion Logic (Likely for about.html or faq page) ---
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        item.classList.toggle('active');
    });
});


// --- Split Four: Product Detail Thumbnails (Likely for product-detail.html) ---
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImageContainer = document.querySelector('.main-image'); 
// Check if elements exist before querying children
const mainImage = mainImageContainer ? mainImageContainer.querySelector('img') : null;

thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
        if (!mainImage) return;

        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        
        // This logic assumes the thumbnail image source can be converted to a larger main image source
        // Replace '100x100' dimension with '600x800' for the main image
        mainImage.src = thumb.querySelector('img').src.replace('100x100', '600x800');
    });
});

