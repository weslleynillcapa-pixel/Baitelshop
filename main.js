/* ===================================
   BAITELSHOP - CSS Principal
   Tons Pastéis: Bege e Salmão
   =================================== */

/* Variáveis CSS */
:root {
    /* Paleta de Cores Pastel */
    --color-primary: #F4A6A3;        /* Salmão pastel */
    --color-primary-dark: #E88D89;   /* Salmão mais escuro */
    --color-primary-light: #FFD4D2;  /* Salmão claro */
    --color-secondary: #F5E6D3;      /* Bege pastel */
    --color-beige: #EFE0CA;          /* Bege médio */
    --color-beige-dark: #D4C4AE;     /* Bege escuro */
    --color-beige-light: #FAF6EF;    /* Bege clarinho */
    
    /* Cores Neutras */
    --color-white: #FFFFFF;
    --color-off-white: #FFFBF7;
    --color-gray-light: #F8F4EF;
    --color-gray: #C9B8A4;
    --color-gray-dark: #8B7D6B;
    --color-text: #5C4E3F;
    --color-text-light: #8B7D6B;
    
    /* Cores de Estado */
    --color-success: #A8D8B9;
    --color-warning: #FFD4A3;
    --color-error: #E8A4A0;
    
    /* Tipografia */
    --font-primary: 'Poppins', sans-serif;
    --font-display: 'Playfair Display', serif;
    
    /* Espaçamentos */
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    --spacing-xl: 3rem;
    --spacing-2xl: 4rem;
    
    /* Sombras */
    --shadow-sm: 0 2px 8px rgba(244, 166, 163, 0.08);
    --shadow-md: 0 4px 16px rgba(244, 166, 163, 0.12);
    --shadow-lg: 0 8px 24px rgba(244, 166, 163, 0.16);
    --shadow-xl: 0 12px 32px rgba(244, 166, 163, 0.2);
    
    /* Border Radius */
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 24px;
    --radius-full: 9999px;
    
    /* Transições */
    --transition-fast: 0.2s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
}

/* Reset e Base */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    font-size: 16px;
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-primary);
    color: var(--color-text);
    background-color: var(--color-off-white);
    line-height: 1.6;
    overflow-x: hidden;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

a {
    text-decoration: none;
    color: inherit;
    transition: var(--transition-fast);
}

button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
    transition: var(--transition-fast);
}

ul {
    list-style: none;
}

/* Container */
.container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 var(--spacing-md);
}

/* ===================================
   HEADER
   =================================== */

.header {
    background: linear-gradient(135deg, var(--color-white) 0%, var(--color-secondary) 100%);
    padding: var(--spacing-md) 0;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: var(--shadow-md);
    border-bottom: 2px solid var(--color-primary-light);
}

.header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-lg);
}

.logo h1 {
    font-family: var(--font-display);
    font-size: 1.8rem;
    color: var(--color-primary);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.logo .tagline {
    font-size: 0.75rem;
    color: var(--color-text-light);
    font-weight: 300;
    margin-top: -0.3rem;
}

.main-nav ul {
    display: flex;
    gap: var(--spacing-lg);
}

.main-nav a {
    font-weight: 500;
    color: var(--color-text);
    padding: 0.5rem 1rem;
    border-radius: var(--radius-full);
    transition: var(--transition-normal);
}

.main-nav a:hover,
.main-nav a.active {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
}

.header-actions button {
    width: 45px;
    height: 45px;
    border-radius: var(--radius-full);
    background-color: var(--color-white);
    color: var(--color-primary);
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sm);
    position: relative;
}

.header-actions button:hover {
    background-color: var(--color-primary);
    color: var(--color-white);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
}

.cart-count {
    position: absolute;
    top: -5px;
    right: -5px;
    background: var(--color-primary-dark);
    color: var(--color-white);
    font-size: 0.7rem;
    font-weight: 600;
    width: 20px;
    height: 20px;
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
}

.mobile-menu-btn {
    display: none;
}

/* ===================================
   SIDEBAR ESTILO CHAT
   =================================== */

.sidebar {
    position: fixed;
    left: -350px;
    top: 0;
    width: 350px;
    height: 100vh;
    background: linear-gradient(180deg, var(--color-white) 0%, var(--color-beige-light) 100%);
    box-shadow: var(--shadow-xl);
    z-index: 1000;
    transition: var(--transition-normal);
    overflow-y: auto;
    border-right: 3px solid var(--color-primary-light);
}

.sidebar.active {
    left: 0;
}

.sidebar-header {
    padding: var(--spacing-lg);
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    color: var(--color-white);
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 10;
}

.sidebar-header h3 {
    font-size: 1.3rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.sidebar-close {
    width: 35px;
    height: 35px;
    border-radius: var(--radius-full);
    background-color: rgba(255, 255, 255, 0.2);
    color: var(--color-white);
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition-fast);
}

.sidebar-close:hover {
    background-color: rgba(255, 255, 255, 0.3);
    transform: rotate(90deg);
}

.sidebar-content {
    padding: var(--spacing-lg);
}

.sidebar-section {
    margin-bottom: var(--spacing-lg);
}

.category-item {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
    background-color: var(--color-white);
    border-radius: var(--radius-md);
    margin-bottom: var(--spacing-sm);
    cursor: pointer;
    transition: var(--transition-normal);
    border: 2px solid transparent;
}

.category-item:hover {
    background-color: var(--color-primary-light);
    border-color: var(--color-primary);
    transform: translateX(5px);
    box-shadow: var(--shadow-md);
}

.category-icon {
    width: 50px;
    height: 50px;
    border-radius: var(--radius-md);
    background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-primary) 100%);
    color: var(--color-white);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    flex-shrink: 0;
}

.category-icon.promo {
    background: linear-gradient(135deg, #FFD4A3 0%, #E88D89 100%);
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.category-info h4 {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: 0.2rem;
}

.category-info p {
    font-size: 0.85rem;
    color: var(--color-text-light);
}

.category-badge {
    margin-left: auto;
    padding: 0.3rem 0.8rem;
    background-color: var(--color-beige-dark);
    color: var(--color-white);
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: var(--radius-full);
}

.category-badge.promo {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    animation: bounce 1s infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
}

.sidebar-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, var(--color-gray) 50%, transparent 100%);
    margin: var(--spacing-lg) 0;
}

.section-title {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: var(--spacing-sm);
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.quick-filters {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
}

.filter-chip {
    padding: var(--spacing-sm);
    background-color: var(--color-white);
    border: 2px solid var(--color-beige);
    border-radius: var(--radius-md);
    color: var(--color-text);
    font-size: 0.9rem;
    font-weight: 500;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: var(--transition-fast);
}

.filter-chip:hover,
.filter-chip.active {
    background-color: var(--color-primary);
    color: var(--color-white);
    border-color: var(--color-primary-dark);
    transform: translateX(3px);
}

.filter-chip i {
    font-size: 1rem;
}

.price-range {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
}

.price-btn {
    padding: var(--spacing-sm);
    background-color: var(--color-white);
    border: 2px solid var(--color-beige);
    border-radius: var(--radius-md);
    color: var(--color-text);
    font-size: 0.9rem;
    font-weight: 500;
    text-align: left;
    transition: var(--transition-fast);
}

.price-btn:hover,
.price-btn.active {
    background-color: var(--color-primary-light);
    border-color: var(--color-primary);
    color: var(--color-primary-dark);
}

.sidebar-footer {
    padding: var(--spacing-lg);
    background-color: var(--color-gray-light);
    border-top: 2px solid var(--color-beige);
    position: sticky;
    bottom: 0;
}

.btn-clear-filters {
    width: 100%;
    padding: var(--spacing-sm);
    background-color: var(--color-white);
    border: 2px solid var(--color-primary);
    border-radius: var(--radius-md);
    color: var(--color-primary);
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: var(--transition-fast);
}

.btn-clear-filters:hover {
    background-color: var(--color-primary);
    color: var(--color-white);
}

/* Overlay */
.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-color: rgba(92, 78, 63, 0.5);
    backdrop-filter: blur(4px);
    z-index: 999;
    opacity: 0;
    pointer-events: none;
    transition: var(--transition-normal);
}

.overlay.active {
    opacity: 1;
    pointer-events: all;
}

/* Botão Toggle Sidebar */
.sidebar-toggle {
    position: fixed;
    left: var(--spacing-md);
    bottom: var(--spacing-lg);
    width: 60px;
    height: 60px;
    border-radius: var(--radius-full);
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    color: var(--color-white);
    font-size: 1.2rem;
    box-shadow: var(--shadow-lg);
    z-index: 100;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.2rem;
    transition: var(--transition-normal);
}

.sidebar-toggle:hover {
    transform: scale(1.1);
    box-shadow: var(--shadow-xl);
}

.sidebar-toggle span {
    font-size: 0.65rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* ===================================
   HERO SECTION
   =================================== */

.hero {
    padding: var(--spacing-2xl) 0;
    background: linear-gradient(135deg, var(--color-beige-light) 0%, var(--color-primary-light) 50%, var(--color-secondary) 100%);
    position: relative;
    overflow: hidden;
}

.hero::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(244, 166, 163, 0.2) 0%, transparent 70%);
    border-radius: 50%;
}

.hero-content {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
    position: relative;
    z-index: 1;
}

.hero-badge {
    display: inline-block;
    padding: 0.5rem 1.5rem;
    background-color: var(--color-white);
    color: var(--color-primary);
    border-radius: var(--radius-full);
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: var(--spacing-md);
    box-shadow: var(--shadow-sm);
}

.hero-title {
    font-family: var(--font-display);
    font-size: 3rem;
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: var(--spacing-md);
    line-height: 1.2;
}

.hero-subtitle {
    font-size: 1.2rem;
    color: var(--color-text-light);
    margin-bottom: var(--spacing-xl);
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.hero-cta {
    display: flex;
    gap: var(--spacing-md);
    justify-content: center;
    margin-bottom: var(--spacing-xl);
    flex-wrap: wrap;
}

.hero-features {
    display: flex;
    gap: var(--spacing-xl);
    justify-content: center;
    flex-wrap: wrap;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.5rem;
    background-color: var(--color-white);
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-sm);
    font-weight: 500;
    color: var(--color-text);
}

.feature-item i {
    color: var(--color-primary);
    font-size: 1.2rem;
}

/* ===================================
   BUTTONS
   =================================== */

.btn {
    padding: 1rem 2rem;
    border-radius: var(--radius-md);
    font-weight: 600;
    font-size: 1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: var(--transition-normal);
    cursor: pointer;
}

.btn-primary {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    color: var(--color-white);
    box-shadow: var(--shadow-md);
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
}

.btn-secondary {
    background-color: var(--color-white);
    color: var(--color-primary);
    border: 2px solid var(--color-primary);
    box-shadow: var(--shadow-sm);
}

.btn-secondary:hover {
    background-color: var(--color-primary-light);
    transform: translateY(-3px);
}

.btn-outline {
    background-color: transparent;
    color: var(--color-text);
    border: 2px solid var(--color-beige-dark);
}

.btn-outline:hover {
    background-color: var(--color-beige-light);
    border-color: var(--color-primary);
    color: var(--color-primary);
}

/* ===================================
   PRODUCTS SECTION
   =================================== */

.products-section {
    padding: var(--spacing-2xl) 0;
}

.section-header {
    text-align: center;
    margin-bottom: var(--spacing-xl);
}

.section-title {
    font-family: var(--font-display);
    font-size: 2.5rem;
    color: var(--color-text);
    margin-bottom: var(--spacing-sm);
}

.section-subtitle {
    font-size: 1.1rem;
    color: var(--color-text-light);
    max-width: 600px;
    margin: 0 auto;
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
}

/* ===================================
   PRODUCT CARD - Preços em Destaque
   =================================== */

.product-card {
    background-color: var(--color-white);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
    transition: var(--transition-normal);
    position: relative;
    border: 2px solid transparent;
}

.product-card:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-8px);
    border-color: var(--color-primary-light);
}

.product-badge {
    position: absolute;
    top: var(--spacing-md);
    right: var(--spacing-md);
    padding: 0.5rem 1rem;
    border-radius: var(--radius-full);
    font-size: 0.85rem;
    font-weight: 700;
    z-index: 10;
    box-shadow: var(--shadow-md);
}

.product-badge.promo {
    background: linear-gradient(135deg, #FF6B6B 0%, #E74C3C 100%);
    color: var(--color-white);
    animation: pulse 2s infinite;
}

.product-badge.new {
    background: linear-gradient(135deg, #A8D8B9 0%, #5FCC8B 100%);
    color: var(--color-white);
}

.product-badge.bestseller {
    background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
    color: var(--color-white);
}

.product-image {
    position: relative;
    width: 100%;
    height: 300px;
    overflow: hidden;
    background-color: var(--color-gray-light);
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: var(--transition-slow);
}

.product-card:hover .product-image img {
    transform: scale(1.1);
}

.product-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, transparent 0%, rgba(244, 166, 163, 0.9) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: var(--transition-normal);
}

.product-card:hover .product-overlay {
    opacity: 1;
}

.btn-quick-view {
    padding: 0.8rem 1.5rem;
    background-color: var(--color-white);
    color: var(--color-primary);
    border-radius: var(--radius-md);
    font-weight: 600;
    box-shadow: var(--shadow-md);
    transform: translateY(20px);
    transition: var(--transition-normal);
}

.product-card:hover .btn-quick-view {
    transform: translateY(0);
}

.btn-quick-view:hover {
    background-color: var(--color-primary);
    color: var(--color-white);
}

.product-info {
    padding: var(--spacing-lg);
}

.product-category {
    display: inline-block;
    padding: 0.3rem 0.8rem;
    background-color: var(--color-beige-light);
    color: var(--color-primary);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-radius: var(--radius-sm);
    margin-bottom: var(--spacing-sm);
}

.product-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: var(--spacing-xs);
    line-height: 1.4;
    min-height: 2.8em;
}

.product-description {
    font-size: 0.9rem;
    color: var(--color-text-light);
    margin-bottom: var(--spacing-sm);
}

.product-rating {
    display: flex;
    align-items: center;
    gap: 0.2rem;
    margin-bottom: var(--spacing-md);
}

.product-rating i {
    color: #FFD700;
    font-size: 0.9rem;
}

.rating-count {
    font-size: 0.85rem;
    color: var(--color-text-light);
    margin-left: 0.3rem;
}

/* PRICING - Em Destaque */
.product-pricing {
    background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-beige-light) 100%);
    padding: var(--spacing-md);
    border-radius: var(--radius-md);
    margin-bottom: var(--spacing-md);
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    border: 2px solid var(--color-primary);
    box-shadow: var(--shadow-sm);
}

.price-old {
    font-size: 0.9rem;
    color: var(--color-gray-dark);
    text-decoration: line-through;
    font-weight: 400;
}

.price-current {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-primary-dark);
    font-family: var(--font-display);
    line-height: 1;
}

.price-installment {
    font-size: 0.85rem;
    color: var(--color-text);
    font-weight: 500;
}

.btn-add-cart {
    width: 100%;
    padding: 1rem;
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    color: var(--color-white);
    border-radius: var(--radius-md);
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: var(--transition-normal);
    box-shadow: var(--shadow-sm);
}

.btn-add-cart:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
}

.load-more {
    text-align: center;
    margin-top: var(--spacing-xl);
}

/* ===================================
   PROMO BANNER
   =================================== */

.promo-banner {
    padding: var(--spacing-2xl) 0;
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 50%, var(--color-secondary) 100%);
    position: relative;
    overflow: hidden;
}

.promo-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-xl);
    position: relative;
    z-index: 1;
}

.promo-text {
    flex: 1;
    color: var(--color-white);
}

.promo-label {
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: var(--radius-full);
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: var(--spacing-sm);
}

.promo-text h2 {
    font-family: var(--font-display);
    font-size: 2.5rem;
    margin-bottom: var(--spacing-sm);
}

.promo-text p {
    font-size: 1.2rem;
    margin-bottom: var(--spacing-lg);
}

.promo-text strong {
    background-color: var(--color-white);
    color: var(--color-primary);
    padding: 0.2rem 0.8rem;
    border-radius: var(--radius-sm);
    font-family: monospace;
    font-size: 1.3rem;
}

.promo-visual {
    position: relative;
    width: 200px;
    height: 200px;
}

.promo-circle {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 200px;
    height: 200px;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    animation: rotate 20s linear infinite;
}

.promo-visual i {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 5rem;
    color: var(--color-white);
    z-index: 2;
}

@keyframes rotate {
    from { transform: translate(-50%, -50%) rotate(0deg); }
    to { transform: translate(-50%, -50%) rotate(360deg); }
}

/* ===================================
   TESTIMONIALS
   =================================== */

.testimonials {
    padding: var(--spacing-2xl) 0;
    background-color: var(--color-beige-light);
}

.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--spacing-lg);
}

.testimonial-card {
    background-color: var(--color-white);
    padding: var(--spacing-lg);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    border: 2px solid var(--color-primary-light);
    transition: var(--transition-normal);
}

.testimonial-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-md);
}

.testimonial-rating {
    display: flex;
    gap: 0.2rem;
    margin-bottom: var(--spacing-sm);
}

.testimonial-rating i {
    color: #FFD700;
    font-size: 1rem;
}

.testimonial-text {
    font-size: 1rem;
    color: var(--color-text);
    line-height: 1.6;
    margin-bottom: var(--spacing-md);
    font-style: italic;
}

.testimonial-author {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
}

.author-avatar {
    width: 50px;
    height: 50px;
    border-radius: var(--radius-full);
    overflow: hidden;
    border: 3px solid var(--color-primary-light);
}

.author-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.author-info h4 {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text);
}

.author-info p {
    font-size: 0.85rem;
    color: var(--color-text-light);
}

/* ===================================
   NEWSLETTER
   =================================== */

.newsletter {
    padding: var(--spacing-2xl) 0;
    background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-primary-light) 100%);
}

.newsletter-content {
    display: flex;
    align-items: center;
    gap: var(--spacing-xl);
    flex-wrap: wrap;
    justify-content: center;
}

.newsletter-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: var(--color-white);
    box-shadow: var(--shadow-md);
}

.newsletter-text h3 {
    font-family: var(--font-display);
    font-size: 1.8rem;
    color: var(--color-text);
    margin-bottom: 0.3rem;
}

.newsletter-text p {
    color: var(--color-text-light);
}

.newsletter-form {
    display: flex;
    gap: var(--spacing-sm);
    flex: 1;
    max-width: 500px;
}

.newsletter-form input {
    flex: 1;
    padding: 1rem 1.5rem;
    border: 2px solid var(--color-beige-dark);
    border-radius: var(--radius-md);
    font-size: 1rem;
    background-color: var(--color-white);
    color: var(--color-text);
}

.newsletter-form input:focus {
    outline: none;
    border-color: var(--color-primary);
}

/* ===================================
   FOOTER
   =================================== */

.footer {
    background: linear-gradient(180deg, var(--color-text) 0%, #3D3025 100%);
    color: var(--color-beige-light);
    padding: var(--spacing-2xl) 0 var(--spacing-lg);
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--spacing-xl);
    margin-bottom: var(--spacing-xl);
}

.footer-logo h3 {
    font-family: var(--font-display);
    font-size: 1.5rem;
    color: var(--color-primary-light);
    margin-bottom: 0.5rem;
}

.footer-logo p {
    color: var(--color-beige);
    margin-bottom: var(--spacing-md);
}

.footer-social {
    display: flex;
    gap: var(--spacing-sm);
}

.footer-social a {
    width: 40px;
    height: 40px;
    background-color: rgba(244, 166, 163, 0.2);
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-primary-light);
    font-size: 1.2rem;
    transition: var(--transition-fast);
}

.footer-social a:hover {
    background-color: var(--color-primary);
    color: var(--color-white);
    transform: translateY(-3px);
}

.footer-col h4 {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-white);
    margin-bottom: var(--spacing-md);
}

.footer-col ul li {
    margin-bottom: var(--spacing-xs);
}

.footer-col ul li a {
    color: var(--color-beige);
    transition: var(--transition-fast);
}

.footer-col ul li a:hover {
    color: var(--color-primary-light);
    padding-left: 5px;
}

.payment-methods {
    display: flex;
    gap: var(--spacing-sm);
    flex-wrap: wrap;
    margin-bottom: var(--spacing-sm);
}

.payment-methods i {
    font-size: 2rem;
    color: var(--color-beige);
}

.security-badges {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-success);
    font-size: 0.9rem;
}

.footer-bottom {
    padding-top: var(--spacing-lg);
    border-top: 1px solid rgba(239, 224, 202, 0.2);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-md);
}

.footer-bottom p {
    color: var(--color-beige);
    font-size: 0.9rem;
}

.footer-links {
    display: flex;
    gap: var(--spacing-md);
}

.footer-links a {
    color: var(--color-beige);
    font-size: 0.9rem;
    transition: var(--transition-fast);
}

.footer-links a:hover {
    color: var(--color-primary-light);
}

/* ===================================
   RESPONSIVIDADE
   =================================== */

@media (max-width: 1024px) {
    .hero-title {
        font-size: 2.5rem;
    }
    
    .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    }
}

@media (max-width: 768px) {
    .main-nav {
        display: none;
    }
    
    .mobile-menu-btn {
        display: flex;
    }
    
    .sidebar {
        width: 100%;
        left: -100%;
    }
    
    .sidebar.active {
        left: 0;
    }
    
    .hero-title {
        font-size: 2rem;
    }
    
    .hero-subtitle {
        font-size: 1rem;
    }
    
    .hero-cta {
        flex-direction: column;
    }
    
    .section-title {
        font-size: 2rem;
    }
    
    .products-grid {
        grid-template-columns: 1fr;
    }
    
    .promo-content {
        flex-direction: column;
        text-align: center;
    }
    
    .promo-text h2 {
        font-size: 2rem;
    }
    
    .newsletter-content {
        flex-direction: column;
        text-align: center;
    }
    
    .newsletter-form {
        flex-direction: column;
        width: 100%;
    }
    
    .footer-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
    
    .footer-bottom {
        flex-direction: column;
        text-align: center;
    }
    
    .sidebar-toggle {
        width: 50px;
        height: 50px;
        font-size: 1rem;
        left: var(--spacing-sm);
        bottom: var(--spacing-md);
    }
    
    .sidebar-toggle span {
        font-size: 0.6rem;
    }
}

@media (max-width: 480px) {
    .logo h1 {
        font-size: 1.4rem;
    }
    
    .header-actions button {
        width: 40px;
        height: 40px;
        font-size: 1rem;
    }
    
    .hero {
        padding: var(--spacing-xl) 0;
    }
    
    .hero-title {
        font-size: 1.75rem;
    }
    
    .product-image {
        height: 250px;
    }
    
    .price-current {
        font-size: 1.7rem;
    }
}