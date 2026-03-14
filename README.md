// ===================================
// BAITELSHOP - JavaScript Principal
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // SIDEBAR NAVIGATION
    // ===================================
    
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const overlay = document.getElementById('overlay');
    
    // Abrir sidebar
    function openSidebar() {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Fechar sidebar
    function closeSidebar() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Event listeners
    sidebarToggle.addEventListener('click', openSidebar);
    sidebarClose.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);
    
    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });
    
    // ===================================
    // CATEGORY FILTERING
    // ===================================
    
    const categoryItems = document.querySelectorAll('.category-item');
    const productCards = document.querySelectorAll('.product-card');
    let activeCategory = 'all';
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Remove active state from all categories
            categoryItems.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            filterProducts(category);
            activeCategory = category;
            
            // Show notification
            showNotification(`Filtrando por: ${this.querySelector('h4').textContent}`);
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });
    
    function filterProducts(category) {
        productCards.forEach(card => {
            if (category === 'all' || category === 'promocoes') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                const productCategory = card.getAttribute('data-category');
                if (productCategory === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            }
        });
    }
    
    // ===================================
    // QUICK FILTERS
    // ===================================
    
    const filterChips = document.querySelectorAll('.filter-chip');
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            // Toggle active state
            const wasActive = this.classList.contains('active');
            filterChips.forEach(c => c.classList.remove('active'));
            
            if (!wasActive) {
                this.classList.add('active');
                const filterType = this.getAttribute('data-filter');
                applyQuickFilter(filterType);
            } else {
                resetFilters();
            }
        });
    });
    
    function applyQuickFilter(filterType) {
        const productsArray = Array.from(productCards);
        
        switch(filterType) {
            case 'menor-preco':
                sortByPrice(productsArray, 'asc');
                showNotification('Ordenando por menor preço');
                break;
            case 'mais-vendidos':
                // Simulating best sellers based on rating count
                sortByPopularity(productsArray);
                showNotification('Mostrando mais vendidos');
                break;
            case 'lancamentos':
                // Filter by "new" badge
                filterByBadge(productsArray, 'new');
                showNotification('Mostrando lançamentos');
                break;
        }
        
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    }
    
    function sortByPrice(products, order) {
        const container = document.getElementById('productsGrid');
        
        products.sort((a, b) => {
            const priceA = parseFloat(a.querySelector('.price-current').textContent.replace('R$', '').replace(',', '.').trim());
            const priceB = parseFloat(b.querySelector('.price-current').textContent.replace('R$', '').replace(',', '.').trim());
            return order === 'asc' ? priceA - priceB : priceB - priceA;
        });
        
        // Re-append in new order
        products.forEach(product => container.appendChild(product));
    }
    
    function sortByPopularity(products) {
        const container = document.getElementById('productsGrid');
        
        products.sort((a, b) => {
            const ratingA = parseInt(a.querySelector('.rating-count').textContent.match(/\d+/)[0]);
            const ratingB = parseInt(b.querySelector('.rating-count').textContent.match(/\d+/)[0]);
            return ratingB - ratingA;
        });
        
        products.forEach(product => container.appendChild(product));
    }
    
    function filterByBadge(products, badgeType) {
        products.forEach(product => {
            const badge = product.querySelector(`.product-badge.${badgeType}`);
            if (badge) {
                product.style.display = 'block';
                product.style.opacity = '1';
            } else {
                product.style.opacity = '0';
                setTimeout(() => {
                    product.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // ===================================
    // PRICE RANGE FILTER
    // ===================================
    
    const priceButtons = document.querySelectorAll('.price-btn');
    
    priceButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Toggle active state
            const wasActive = this.classList.contains('active');
            priceButtons.forEach(b => b.classList.remove('active'));
            
            if (!wasActive) {
                this.classList.add('active');
                const range = this.getAttribute('data-range');
                filterByPriceRange(range);
            } else {
                resetFilters();
            }
        });
    });
    
    function filterByPriceRange(range) {
        let min, max;
        
        if (range === '0-30') {
            min = 0; max = 30;
        } else if (range === '30-60') {
            min = 30; max = 60;
        } else if (range === '60-100') {
            min = 60; max = 100;
        } else if (range === '100+') {
            min = 100; max = Infinity;
        }
        
        productCards.forEach(card => {
            const priceText = card.querySelector('.price-current').textContent;
            const price = parseFloat(priceText.replace('R$', '').replace(',', '.').trim());
            
            if (price >= min && price <= max) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
        
        showNotification(`Filtrando: R$ ${min} - ${max === Infinity ? '+' : 'R$ ' + max}`);
        
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    }
    
    // ===================================
    // CLEAR FILTERS
    // ===================================
    
    const clearFiltersBtn = document.querySelector('.btn-clear-filters');
    
    clearFiltersBtn.addEventListener('click', function() {
        resetFilters();
        showNotification('Filtros limpos');
    });
    
    function resetFilters() {
        // Remove all active states
        categoryItems.forEach(item => item.classList.remove('active'));
        filterChips.forEach(chip => chip.classList.remove('active'));
        priceButtons.forEach(btn => btn.classList.remove('active'));
        
        // Show all products
        productCards.forEach(card => {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        });
        
        activeCategory = 'all';
    }
    
    // ===================================
    // SHOPPING CART
    // ===================================
    
    let cart = [];
    const cartCountElement = document.querySelector('.cart-count');
    
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    
    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            const productPrice = productCard.querySelector('.price-current').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            
            // Add to cart array
            const cartItem = {
                id: Date.now(),
                title: productTitle,
                price: productPrice,
                image: productImage,
                quantity: 1
            };
            
            cart.push(cartItem);
            updateCartCount();
            
            // Animate button
            this.innerHTML = '<i class="fas fa-check"></i> Adicionado!';
            this.style.backgroundColor = '#A8D8B9';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho';
                this.style.backgroundColor = '';
            }, 2000);
            
            showNotification(`${productTitle} adicionado ao carrinho!`);
        });
    });
    
    function updateCartCount() {
        cartCountElement.textContent = cart.length;
        
        // Animate cart icon
        const cartBtn = document.querySelector('.cart-btn');
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);
    }
    
    // ===================================
    // QUICK VIEW
    // ===================================
    
    const quickViewButtons = document.querySelectorAll('.btn-quick-view');
    
    quickViewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            
            showNotification(`Visualizando: ${productTitle}`);
            
            // Here you could open a modal with product details
            console.log('Quick view:', productTitle);
        });
    });
    
    // ===================================
    // SEARCH FUNCTIONALITY
    // ===================================
    
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', function() {
        const searchTerm = prompt('Buscar produtos:');
        
        if (searchTerm && searchTerm.trim() !== '') {
            searchProducts(searchTerm.toLowerCase());
        }
    });
    
    function searchProducts(term) {
        let foundCount = 0;
        
        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            const description = card.querySelector('.product-description').textContent.toLowerCase();
            const category = card.querySelector('.product-category').textContent.toLowerCase();
            
            if (title.includes(term) || description.includes(term) || category.includes(term)) {
                card.style.display = 'block';
                card.style.opacity = '1';
                foundCount++;
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
        
        if (foundCount === 0) {
            showNotification('Nenhum produto encontrado');
        } else {
            showNotification(`${foundCount} produto(s) encontrado(s)`);
        }
    }
    
    // ===================================
    // NEWSLETTER FORM
    // ===================================
    
    const newsletterForm = document.querySelector('.newsletter-form');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (email) {
            showNotification('Obrigado por se inscrever! 🎉');
            emailInput.value = '';
        }
    });
    
    // ===================================
    // MOBILE MENU
    // ===================================
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    mobileMenuBtn.addEventListener('click', function() {
        openSidebar();
    });
    
    // ===================================
    // SMOOTH SCROLL
    // ===================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for placeholder links
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ===================================
    // LOAD MORE PRODUCTS
    // ===================================
    
    const loadMoreBtn = document.querySelector('.load-more .btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
            
            // Simulate loading
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Todos os produtos carregados!';
                this.disabled = true;
                showNotification('Você já viu todos os produtos disponíveis');
            }, 1500);
        });
    }
    
    // ===================================
    // NOTIFICATION SYSTEM
    // ===================================
    
    function showNotification(message) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #F4A6A3 0%, #E88D89 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(244, 166, 163, 0.3);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 0.8rem;
            font-weight: 600;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ===================================
    // PROMO COUPON
    // ===================================
    
    const promoCouponBtn = document.querySelector('.promo-banner .btn-primary');
    
    if (promoCouponBtn) {
        promoCouponBtn.addEventListener('click', function() {
            const couponCode = 'BEMVINDA20';
            
            // Copy to clipboard
            navigator.clipboard.writeText(couponCode).then(() => {
                showNotification(`Cupom ${couponCode} copiado! Cole no checkout.`);
            }).catch(() => {
                showNotification(`Use o cupom: ${couponCode}`);
            });
        });
    }
    
    // ===================================
    // SCROLL ANIMATIONS
    // ===================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.product-card, .testimonial-card, .section-header').forEach(el => {
        observer.observe(el);
    });
    
    // Add fade in animation
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(fadeStyle);
    
    // ===================================
    // INITIAL SETUP
    // ===================================
    
    // Update cart count on load
    updateCartCount();
    
    // Log welcome message
    console.log('%c🎀 Baitelshop - Cílios & Sobrancelhas Premium 🎀', 
                'color: #F4A6A3; font-size: 16px; font-weight: bold;');
    console.log('%cSite desenvolvido com amor para realçar sua beleza! ✨', 
                'color: #8B7D6B; font-size: 12px;');
    
});

// ===================================
// SERVICE WORKER (Optional PWA)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to register service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(err => console.log('SW registration failed'));
    });
}