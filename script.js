document.addEventListener('DOMContentLoaded', () => {
    const APP_DATA = {
        cartCount: 0,
        cartItems: new Map(), 
        products: [
            { id: 1, name: "Strawberry", price: 20.10, image: "🍓" },
            { id: 2, name: "Cabbage", price: 15.10, image: "🥬" },
            { id: 3, name: "Broccoli", price: 25.10, image: "🥦" },
            { id: 4, name: "Orange", price: 12.10, image: "🍊" },
        ],
        features: [
            {
                icon: "🚚",
                title: "Free Delivery",
                description: "Get free delivery on orders over $50. Fast and reliable shipping to your doorstep."
            },
            {
                icon: "🥬",
                title: "Fresh Products",
                description: "100% fresh and organic products sourced directly from local farms daily."
            },
            {
                icon: "💰",
                title: "Best Prices",
                description: "Competitive prices with regular discounts and special offers for members."
            }
        ],
        testimonials: [
            {
                name: "Sarah Johnson",
                role: "Regular Customer",
                image: "👩",
                rating: 5,
                text: "Amazing service! The products are always fresh and delivery is super fast. I've been shopping here for 2 years now."
            },
            {
                name: "Michael Chen",
                role: "Premium Member",
                image: "👨",
                rating: 5,
                text: "Best grocery shop in town! Love the variety of organic products and the customer service is excellent."
            },
            {
                name: "Emily Davis",
                role: "New Customer",
                image: "👩‍🦰",
                rating: 4,
                text: "Great experience shopping here. The website is easy to use and prices are very reasonable."
            }
        ]
    };

    const header = document.getElementById('header');
    const pageContent = document.getElementById('page-content');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const menuIcon = document.getElementById('menu-icon');
    const xIcon = document.getElementById('x-icon');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const cartCountEl = document.getElementById('cart-count');
    const notificationContainer = document.getElementById('notification-container');
    const cartModal = document.getElementById('cart-modal'); 
    const closeCartModalBtn = document.getElementById('close-cart-modal'); 
    const cartItemsDetail = document.getElementById('cart-items-detail'); 
    const cartTotalPriceEl = document.getElementById('cart-total-price'); 
   
    let currentPage = 'home'; 

    const formatPrice = (price) => `$${price.toFixed(2)}`;

    const calculateCartTotal = () => {
        let total = 0;
        APP_DATA.cartItems.forEach(itemEntry => {
            total += itemEntry.item.price * itemEntry.quantity;
        });
        return total;
    };

    const renderCartModalDetails = () => {
        if (APP_DATA.cartCount === 0) {
            cartItemsDetail.innerHTML = '<p class="text-gray-600 italic">Keranjang kosong. Tambahkan beberapa item!</p>';
            cartTotalPriceEl.textContent = formatPrice(0);
            return;
        }

        let itemsHtml = '';
        APP_DATA.cartItems.forEach(itemEntry => {
            itemsHtml += `
                <div class="flex justify-between items-center border-b last:border-b-0 pb-2">
                    <div class="flex items-center gap-3">
                        <div class="text-2xl">${itemEntry.item.image}</div>
                        <div>
                            <p class="font-semibold text-gray-900">${itemEntry.item.name}</p>
                            <p class="text-sm text-gray-500">${itemEntry.quantity} x ${formatPrice(itemEntry.item.price)}</p>
                        </div>
                    </div>
                    <div class="text-lg font-bold text-green-600">
                        ${formatPrice(itemEntry.item.price * itemEntry.quantity)}
                    </div>
                </div>
            `;
        });
        
        cartItemsDetail.innerHTML = itemsHtml;
        cartTotalPriceEl.textContent = formatPrice(calculateCartTotal());
    };

    const openCartModal = () => {
        renderCartModalDetails();
        cartModal.classList.remove('hidden');
    };

    const closeCartModal = () => {
        cartModal.classList.add('hidden');
    };
    
    const handleHeaderIconClick = (iconName) => {
        let message = '';
        let icon = '🔔';
        switch (iconName) {
            case 'search':
                message = "Fungsionalitas Pencarian sedang disiapkan...";
                icon = '🔍';
                break;
            case 'love':
                message = "Daftar produk disukai sedang dibuka...";
                icon = '❤️';
                break;
            case 'user':
                message = "Halaman Profil Pengguna sedang dibuka...";
                icon = '👤';
                break;
        }
        showNotification({ image: icon, name: iconName.toUpperCase(), price: message }, false);
    };


    const showNotification = (detail, isCartAdd = true) => {
        const notification = document.createElement('div');
        notification.className = 'bg-white p-4 rounded-lg shadow-2xl border border-green-200 transform translate-x-full transition-all duration-500 ease-out flex items-center gap-3 w-80';
        
        const title = isCartAdd ? 'Ditambahkan ke Keranjang!' : detail.name;
        const subtext = isCartAdd ? `${detail.name} (${formatPrice(detail.price)})` : detail.price;
        const bottomtext = isCartAdd ? `Total item di keranjang: ${APP_DATA.cartCount}` : '';

        notification.innerHTML = `
            <div class="text-3xl">${detail.image}</div>
            <div>
                <p class="font-bold text-gray-900">${title}</p>
                <p class="text-sm text-green-600">${subtext}</p>
                <p class="text-xs text-gray-500">${bottomtext}</p>
            </div>
        `;

        notificationContainer.appendChild(notification);

        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 10);

        setTimeout(() => {
            notification.classList.add('opacity-0');
            notification.classList.add('translate-x-full');
            
            setTimeout(() => {
                notification.remove();
            }, 500); 
        }, 3500);
    };
    
    const renderStars = (rating) => {
        let html = '';
        for (let i = 0; i < 5; i++) {
            const color = i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300';
            html += `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 ${color}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
        }
        return html;
    };


    const renderHome = () => {
        const productGrid = APP_DATA.products.map(product => `
            <div class="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
                <div class="text-6xl mb-3">${product.image}</div>
                <h3 class="font-bold text-gray-900 mb-2">${product.name}</h3>
                <div class="text-green-600 font-bold text-xl">${formatPrice(product.price)}</div>
            </div>
        `).join('');

        const popularProducts = APP_DATA.products.map((product) => `
            <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div class="relative p-8 bg-gradient-to-br from-green-50 to-emerald-50">
                    <button class="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors love-btn" data-product-id="${product.id}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-gray-400 hover:text-red-500"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A4.5 4.5 0 0 0 18.5 5c-1.42 0-2.8.5-3.8 1.6-1-.9-2.3-1.6-3.8-1.6A4.5 4.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                    </button>
                    <div class="text-8xl mb-4 transform group-hover:scale-110 transition-transform duration-300">${product.image}</div>
                </div>
                <div class="p-6">
                    <h3 class="font-bold text-xl text-gray-900 mb-2">${product.name}</h3>
                    <p class="text-gray-500 text-sm mb-4">Fresh and organic</p>
                    <div class="flex items-center justify-between">
                        <span class="text-2xl font-bold text-green-600">${formatPrice(product.price)}</span>
                        <button class="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transform hover:scale-110 transition-all duration-300 add-to-cart-btn" data-product-id="${product.id}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.15"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        return `
            <section class="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-20 pb-32 overflow-hidden">
                <div class="absolute inset-0 opacity-10">
                    <div class="absolute top-10 left-10 w-64 h-64 bg-green-300 rounded-full blur-3xl"></div>
                    <div class="absolute bottom-10 right-10 w-96 h-96 bg-emerald-300 rounded-full blur-3xl"></div>
                </div>
                
                <div class="container mx-auto px-4 relative z-10">
                    <div class="grid md:grid-cols-2 gap-12 items-center">
                        <div class="space-y-6 animate-fade-in">
                            <div class="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                                🌱 100% Organic Products
                            </div>
                            <h1 class="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                                Fresh Groceries
                                <span class="block text-green-600">Delivered Daily</span>
                            </h1>
                            <p class="text-xl text-gray-600 leading-relaxed">
                                Shop fresh fruits, vegetables, and groceries from local farms. Get the best quality products at your doorstep.
                            </p>
                            <div class="flex flex-col sm:flex-row gap-4 pt-4">
                                <button id="shop-now-btn" class="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                                    Shop Now 🛒
                                </button>
                                <button id="view-products-btn" class="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 border-2 border-green-600">
                                    View Products
                                </button>
                            </div>
                            <div class="flex gap-8 pt-4">
                                <div>
                                    <div class="text-3xl font-bold text-green-600">5000+</div>
                                    <div class="text-gray-600">Products</div>
                                </div>
                                <div>
                                    <div class="text-3xl font-bold text-green-600">50K+</div>
                                    <div class="text-gray-600">Customers</div>
                                </div>
                                <div>
                                    <div class="text-3xl font-bold text-green-600">4.9★</div>
                                    <div class="text-gray-600">Rating</div>
                                </div>
                            </div>
                        </div>
                        <div class="relative">
                            <div class="grid grid-cols-2 gap-4">
                                ${productGrid}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="py-20 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12">
                        <h2 class="text-4xl font-bold text-gray-900 mb-4">Popular Products</h2>
                        <p class="text-gray-600 text-lg">Discover our most loved items</p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        ${popularProducts}
                    </div>
                </div>
            </section>

            <section class="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
                <div class="container mx-auto px-4 text-center">
                    <h2 class="text-4xl font-bold text-white mb-6">Get 20% Off Your First Order</h2>
                    <p class="text-xl text-green-100 mb-8 max-w-2xl mx-auto">Join thousands of satisfied customers and start shopping fresh today!</p>
                    <button class="bg-white text-green-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-xl">
                        Sign Up Now
                    </button>
                </div>
            </section>
        `;
    };

    const renderFeatures = () => {
        const featureCards = APP_DATA.features.map(feature => `
            <div class="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div class="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">${feature.icon}</div>
                <h3 class="text-2xl font-bold text-gray-900 mb-4">${feature.title}</h3>
                <p class="text-gray-600 leading-relaxed">${feature.description}</p>
            </div>
        `).join('');

        return `
            <section class="py-20 bg-gradient-to-b from-white to-green-50">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
                        <p class="text-xl text-gray-600 max-w-2xl mx-auto">We provide the best shopping experience with premium quality products and services</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8">
                        ${featureCards}
                    </div>
                    
                    <div class="mt-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-white">
                        <div class="grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 class="text-3xl font-bold mb-4">Premium Membership Benefits</h3>
                                <ul class="space-y-3">
                                    <li class="flex items-center gap-3">
                                        <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center text-green-600 font-bold">✓</div>
                                        <span>Free delivery on all orders</span>
                                    </li>
                                    <li class="flex items-center gap-3">
                                        <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center text-green-600 font-bold">✓</div>
                                        <span>Exclusive discounts up to 25%</span>
                                    </li>
                                    <li class="flex items-center gap-3">
                                        <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center text-green-600 font-bold">✓</div>
                                        <span>Early access to new products</span>
                                    </li>
                                    <li class="flex items-center gap-3">
                                        <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center text-green-600 font-bold">✓</div>
                                        <span>Priority customer support</span>
                                    </li>
                                </ul>
                            </div>
                            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                                <div class="text-5xl font-bold mb-2">$9.99</div>
                                <div class="text-xl mb-6">per month</div>
                                <button class="w-full bg-white text-green-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                                    Become a Member
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    };

    const renderTestimonials = () => {
        const testimonialCards = APP_DATA.testimonials.map(testimonial => `
            <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div class="flex items-center gap-4 mb-6">
                    <div class="text-5xl">${testimonial.image}</div>
                    <div>
                        <h4 class="font-bold text-lg text-gray-900">${testimonial.name}</h4>
                        <p class="text-gray-500 text-sm">${testimonial.role}</p>
                    </div>
                </div>
                <div class="flex gap-1 mb-4">
                    ${renderStars(testimonial.rating)}
                </div>
                <p class="text-gray-600 leading-relaxed italic">"${testimonial.text}"</p>
            </div>
        `).join('');

        return `
            <section class="py-20 bg-gradient-to-b from-green-50 to-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Customer Reviews</h2>
                        <p class="text-xl text-gray-600 max-w-2xl mx-auto">See what our happy customers have to say about their experience</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8">
                        ${testimonialCards}
                    </div>
                    
                    <div class="mt-16 text-center">
                        <div class="inline-flex flex-col sm:flex-row items-center gap-8 bg-white rounded-2xl p-8 shadow-lg">
                            <div>
                                <div class="text-4xl font-bold text-green-600">4.9/5.0</div>
                                <div class="text-gray-600 mt-2">Average Rating</div>
                            </div>
                            <div class="w-px h-16 bg-gray-200 hidden sm:block"></div>
                            <div>
                                <div class="text-4xl font-bold text-green-600">12,000+</div>
                                <div class="text-gray-600 mt-2">Happy Customers</div>
                            </div>
                            <div class="w-px h-16 bg-gray-200 hidden sm:block"></div>
                            <div>
                                <div class="text-4xl font-bold text-green-600">98%</div>
                                <div class="text-gray-600 mt-2">Satisfaction Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    };

    const updateCartCount = () => {
        cartCountEl.textContent = APP_DATA.cartCount;
        if (APP_DATA.cartCount > 0) {
            cartCountEl.classList.add('visible');
        } else {
            cartCountEl.classList.remove('visible');
        }
    };

    const handlePageChange = (newPage) => {
        currentPage = newPage;
        renderContent();
        updateNavigationButtons();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const updateNavigationButtons = () => {
        document.querySelectorAll('.nav-link').forEach(btn => {
            const page = btn.getAttribute('data-page');
            btn.classList.remove('text-green-600', 'text-gray-600');
            btn.classList.add(page === currentPage ? 'text-green-600' : 'text-gray-600', 'hover:text-green-600');
        });
        document.querySelectorAll('.mobile-nav-link').forEach(btn => {
            const page = btn.getAttribute('data-page');
            btn.classList.remove('text-green-600', 'text-gray-600');
            btn.classList.add(page === currentPage ? 'text-green-600' : 'text-gray-600');
        });
    };

    const findProductById = (id) => APP_DATA.products.find(p => p.id === parseInt(id));

    const renderContent = () => {
        let content = '';
        switch (currentPage) {
            case 'home':
                content = renderHome();
                break;
            case 'features':
                content = renderFeatures();
                break;
            case 'testimonials':
                content = renderTestimonials();
                break;
            default:
                content = renderHome();
        }
        pageContent.innerHTML = content;
        
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const productId = event.currentTarget.getAttribute('data-product-id');
                const product = findProductById(productId);

                if (!product) return;

                if (APP_DATA.cartItems.has(product.name)) {
                    APP_DATA.cartItems.get(product.name).quantity += 1;
                } else {
                    APP_DATA.cartItems.set(product.name, { item: product, quantity: 1 });
                }

                APP_DATA.cartCount += 1;
                updateCartCount();
                showNotification(product, true); 
            });
        });

        document.querySelectorAll('.love-btn').forEach(button => {
            button.addEventListener('click', () => {
                handleHeaderIconClick('love');
            });
        });
        
        const shopNowBtn = document.getElementById('shop-now-btn');
        const viewProductsBtn = document.getElementById('view-products-btn');

        if (shopNowBtn) {
            shopNowBtn.addEventListener('click', () => {
                handlePageChange('home'); 
            });
        }
        if (viewProductsBtn) {
            viewProductsBtn.addEventListener('click', () => {
                handlePageChange('home'); 
            });
        }
    };

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'bg-white');
            header.classList.remove('bg-white/95', 'backdrop-blur-sm');
        } else {
            header.classList.remove('shadow-lg', 'bg-white');
            header.classList.add('bg-white/95', 'backdrop-blur-sm');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    mobileMenuToggle.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden', isHidden);
        xIcon.classList.toggle('hidden', !isHidden);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const newPage = event.currentTarget.getAttribute('data-page');
            handlePageChange(newPage);
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                xIcon.classList.add('hidden');
            }
        });
    });

    document.querySelectorAll('.h-20 button').forEach(button => {
        const svg = button.querySelector('svg');
        if (svg) {
            let iconType = '';
            if (svg.outerHTML.includes('M19 14c1.49-1.46')) { iconType = 'love'; } 
            else if (svg.outerHTML.includes('M2.05 2.05h2l2.66')) { iconType = 'cart'; } 
            else if (svg.outerHTML.includes('M19 21v-2a4 4 0 0 0')) { iconType = 'user'; } 
            else if (svg.outerHTML.includes('M11 11c8 0')) { iconType = 'search'; }

            if (iconType && iconType !== 'cart') {
                button.addEventListener('click', () => handleHeaderIconClick(iconType));
            } else if (iconType === 'cart') {
                button.addEventListener('click', openCartModal);
            }
        }
    });

    closeCartModalBtn.addEventListener('click', closeCartModal);
    
    const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        closeCartModal(); 
        handlePageChange('home');
        showNotification({ image: '✅', name: 'Checkout', price: 'Home...' }, false);
    });
}
    renderContent();
    updateCartCount();
});