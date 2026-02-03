// بيانات المنتجات
const products = [
    {
        id: 1,
        name: "بسبوسة بالنوتيلا",
        category: "basbousa",
        price: 120,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "بسبوسة شهية مغطاة بطبقة من النوتيلا والمكسرات"
    },
    {
        id: 2,
        name: "بسبوسة بالعسل",
        category: "basbousa",
        price: 100,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "بسبوسة تقليدية مصنوعة بالعسل الطبيعي"
    },
    {
        id: 3,
        name: "بسبوسة بالقشطة",
        category: "basbousa",
        price: 130,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "بسبوسة محشوة بالقشطة الطازجة"
    },
    {
        id: 4,
        name: "كنافة نابلسية",
        category: "kunafa",
        price: 180,
        image: "https://images.unsplash.com/photo-1630776623935-4dbb2c4c4bb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "كنافة نابلسية أصلية بالجبنة والمكسرات"
    },
    {
        id: 5,
        name: "كنافة عادية",
        category: "kunafa",
        price: 150,
        image: "https://images.unsplash.com/photo-1630776623935-4dbb2c4c4bb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "كنافة تقليدية بالقشطة أو الجبنة"
    },
    {
        id: 6,
        name: "كنافة بلح الشام",
        category: "kunafa",
        price: 140,
        image: "https://images.unsplash.com/photo-1630776623935-4dbb2c4c4bb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "كنافة محشوة ببلح الشام والقشطة"
    },
    {
        id: 7,
        name: "بقلاوة بالفستق",
        category: "baklava",
        price: 200,
        image: "https://images.unsplash.com/photo-1607290815886-b6eae17c6b57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "بقلاوة تركية فاخرة محشوة بالفستق الحلبي"
    },
    {
        id: 8,
        name: "بقلاوة بالجوز",
        category: "baklava",
        price: 180,
        image: "https://images.unsplash.com/photo-1607290815886-b6eae17c6b57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "بقلاوة شامية محشوة بالجوز والقطر"
    },
    {
        id: 9,
        name: "بقلاوة مشكلة",
        category: "baklava",
        price: 220,
        image: "https://images.unsplash.com/photo-1607290815886-b6eae17c6b57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "مشكلة بقلاوة بأنواع مختلفة من المكسرات"
    },
    {
        id: 10,
        name: "كيك الشوكولاتة",
        category: "western",
        price: 160,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "كيك شوكولاتة غني وطري مع طبقة من الجاناش"
    },
    {
        id: 11,
        name: "تشيز كيك",
        category: "western",
        price: 170,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "تشيز كيك كريمي مع قاعدة بسكويت"
    },
    {
        id: 12,
        name: "دونات متنوعة",
        category: "western",
        price: 90,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "مجموعة دونات متنوعة النكهات"
    },
    {
        id: 13,
        name: "بسبوسة رمضان",
        category: "seasonal",
        price: 110,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "بسبوسة خاصة بشهر رمضان المبارك"
    },
    {
        id: 14,
        name: "كنافة رمضان",
        category: "seasonal",
        price: 190,
        image: "https://images.unsplash.com/photo-1630776623935-4dbb2c4c4bb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "كنافة خاصة بشهر رمضان المبارك"
    },
    {
        id: 15,
        name: "معمول بالتمر",
        category: "seasonal",
        price: 140,
        image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "معمول تقليدي محشو بالتمر والمكسرات"
    }
];

// متغيرات عامة
let cart = [];
let currentFilter = "all";

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // عرض المنتجات
    displayProducts(products);
    
    // تهيئة أحداث الفلترة
    initFilterButtons();
    
    // تهيئة أحداث القائمة المتنقلة
    initMobileMenu();
    
    // تهيئة أحداث سلة التسوق
    initCart();
    
    // تهيئة شريط العروض
    initOffersSlider();
    
    // تهيئة أحداث النماذج
    initForms();
    
    // تهيئة زر العودة للأعلى
    initScrollTop();
    
    // تحميل سلة التسوق من التخزين المحلي
    loadCartFromStorage();
    
    // تحديث عدد المنتجات في السلة
    updateCartCount();
    
    // إضافة تأثيرات التمرير
    initScrollAnimations();
});

// عرض المنتجات في الشبكة
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // إضافة تأثيرات التلاشي
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
}

// إنشاء بطاقة منتج
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">${product.price} ج.م</span>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> أضف للسلة
                </button>
            </div>
        </div>
    `;
    
    // إضافة حدث النقر على زر الإضافة للسلة
    const addToCartBtn = card.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', () => addToCart(product.id));
    
    return card;
}

// تهيئة أحداث الفلترة
function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إزالة النشاط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة النشاط للزر المحدد
            button.classList.add('active');
            
            // تطبيق الفلترة
            currentFilter = button.getAttribute('data-filter');
            filterProducts(currentFilter);
        });
    });
}

// فلترة المنتجات
function filterProducts(filter) {
    let filteredProducts;
    
    if (filter === 'all') {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(product => product.category === filter);
    }
    
    displayProducts(filteredProducts);
}

// تهيئة القائمة المتنقلة
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // إغلاق القائمة عند النقر على رابط
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    });
}

// تهيئة سلة التسوق
function initCart() {
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    // فتح سلة التسوق
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.add('active');
        renderCartItems();
    });
    
    // إغلاق سلة التسوق
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });
    
    // إغلاق السلة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
            cartSidebar.classList.remove('active');
        }
    });
    
    // زر إتمام الشراء
    checkoutBtn.addEventListener('click', checkout);
}

// إضافة منتج إلى السلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // التحقق إذا كان المنتج موجوداً بالفعل في السلة
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // تحديث واجهة المستخدم
    updateCartCount();
    renderCartItems();
    saveCartToStorage();
    
    // إظهار رسالة تأكيد
    showNotification(`تمت إضافة ${product.name} إلى السلة`);
}

// إزالة منتج من السلة
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    
    // تحديث واجهة المستخدم
    updateCartCount();
    renderCartItems();
    saveCartToStorage();
    
    // إظهار رسالة تأكيد
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`تمت إزالة ${product.name} من السلة`);
    }
}

// تحديث كمية المنتج في السلة
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
    }
    
    // تحديث واجهة المستخدم
    updateCartCount();
    renderCartItems();
    saveCartToStorage();
}

// عرض عناصر السلة
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartMessage = cartItemsContainer.querySelector('.empty-cart-message');
    const cartFooter = document.querySelector('.cart-footer');
    
    if (cart.length === 0) {
        // عرض رسالة السلة الفارغة
        emptyCartMessage.style.display = 'block';
        cartFooter.style.display = 'none';
        
        // إخفاء جميع عناصر السلة
        const cartItemElements = cartItemsContainer.querySelectorAll('.cart-item');
        cartItemElements.forEach(item => item.remove());
        
        // تحديث المجموع الكلي
        updateCartTotal();
        return;
    }
    
    // إخفاء رسالة السلة الفارغة
    emptyCartMessage.style.display = 'none';
    cartFooter.style.display = 'block';
    
    // مسح المحتوى الحالي (باستثناء رسالة السلة الفارغة)
    const cartItemElements = cartItemsContainer.querySelectorAll('.cart-item');
    cartItemElements.forEach(item => item.remove());
    
    // إضافة عناصر السلة
    cart.forEach(item => {
        const cartItemElement = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    // تحديث المجموع الكلي
    updateCartTotal();
}

// إنشاء عنصر سلة تسوق
function createCartItemElement(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.setAttribute('data-id', item.id);
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
            <h4 class="cart-item-title">${item.name}</h4>
            <p class="cart-item-price">${item.price} ج.م</p>
            <div class="cart-item-actions">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    
    // إضافة أحداث للأزرار
    const decreaseBtn = cartItem.querySelector('.decrease');
    const increaseBtn = cartItem.querySelector('.increase');
    const removeBtn = cartItem.querySelector('.remove-item');
    
    decreaseBtn.addEventListener('click', () => {
        updateQuantity(item.id, item.quantity - 1);
    });
    
    increaseBtn.addEventListener('click', () => {
        updateQuantity(item.id, item.quantity + 1);
    });
    
    removeBtn.addEventListener('click', () => {
        removeFromCart(item.id);
    });
    
    return cartItem;
}

// تحديث عدد المنتجات في السلة
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCountElement.textContent = totalItems;
    
    // إخفاء العداد إذا كان الصفر
    if (totalItems === 0) {
        cartCountElement.style.display = 'none';
    } else {
        cartCountElement.style.display = 'flex';
    }
}

// تحديث المجموع الكلي للسلة
function updateCartTotal() {
    const totalPriceElement = document.querySelector('.total-price');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    totalPriceElement.textContent = total.toFixed(2);
}

// حفظ السلة في التخزين المحلي
function saveCartToStorage() {
    localStorage.setItem('goldenBasbousaCart', JSON.stringify(cart));
}

// تحميل السلة من التخزين المحلي
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('goldenBasbousaCart');
    
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('Error parsing cart from localStorage:', e);
            cart = [];
        }
    }
}

// إتمام عملية الشراء
function checkout() {
    if (cart.length === 0) {
        showNotification('السلة فارغة. أضف منتجات قبل إتمام الشراء.', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // في تطبيق حقيقي، هنا سيتم توجيه المستخدم إلى صفحة الدفع
    // ولكن لأغراض العرض، سنظهر رسالة تأكيد
    showNotification(`تمت عملية الشراء بنجاح! المجموع: ${total.toFixed(2)} ج.م`, 'success');
    
    // تفريغ السلة بعد الشراء
    cart = [];
    updateCartCount();
    renderCartItems();
    saveCartToStorage();
}

// تهيئة شريط العروض
function initOffersSlider() {
    const slides = document.querySelectorAll('.offer-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    
    // عرض الشريحة الأولى
    showSlide(currentSlide);
    
    // أحداث الأزرار
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });
    
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });
    
    // أحداث النقاط
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // تشغيل التلقائي للعروض كل 5 ثواني
    let slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
    
    // إيقاف التلقائي عند التمرير فوق الشريحة
    const slider = document.querySelector('.offers-slider');
    slider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    slider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);
    });
    
    // وظيفة عرض شريحة معينة
    function showSlide(index) {
        // إخفاء جميع الشرائح
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // إزالة النشاط من جميع النقاط
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // عرض الشريحة المحددة
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
}

// تهيئة النماذج
function initForms() {
    // نموذج الاتصال
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع بيانات النموذج
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // في تطبيق حقيقي، هنا سيتم إرسال البيانات إلى الخادم
            // ولكن لأغراض العرض، سنظهر رسالة نجاح
            
            // عرض رسالة النجاح
            showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
            
            // إعادة تعيين النموذج
            contactForm.reset();
        });
    }
    
    // نموذج النشرة البريدية
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            // التحقق من صحة البريد الإلكتروني
            if (!isValidEmail(email)) {
                showNotification('يرجى إدخال بريد إلكتروني صحيح.', 'error');
                return;
            }
            
            // في تطبيق حقيقي، هنا سيتم إرسال البريد الإلكتروني إلى الخادم
            // ولكن لأغراض العرض، سنظهر رسالة نجاح
            
            // عرض رسالة النجاح
            showNotification('تم الاشتراك في النشرة البريدية بنجاح!', 'success');
            
            // إعادة تعيين الحقل
            emailInput.value = '';
        });
    }
}

// التحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// تهيئة زر العودة للأعلى
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// تهيئة تأثيرات التمرير
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر لإضافة تأثيرات التمرير
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// عرض الإشعارات
function showNotification(message, type = 'success') {
    // إنصراف عنصر الإشعار إذا كان موجوداً
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // إضافة أيقونة حسب نوع الإشعار
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    notification.prepend(icon);
    
    // إضافة الإشعار إلى الصفحة
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // إخفاء الإشعار بعد 5 ثوانٍ
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
    
    // إضافة CSS للإشعارات
    addNotificationStyles();
}

// إضافة أنماط CSS للإشعارات
function addNotificationStyles() {
    // التحقق إذا كانت الأنماط موجودة بالفعل
    if (document.getElementById('notification-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            left: 20px;
            padding: 15px 20px;
            background-color: #4CAF50;
            color: white;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow);
            z-index: 2000;
            display: flex;
            align-items: center;
            gap: 10px;
            transform: translateX(-120%);
            transition: transform 0.3s ease;
            max-width: 350px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.error {
            background-color: #f44336;
        }
        
        .notification i {
            font-size: 1.2rem;
        }
    `;
    
    document.head.appendChild(style);
}

// عرض معلومات حول حجم الكود
console.log(`حجم ملف HTML: ${document.documentElement.outerHTML.length} حرف`);
console.log(`عدد أسلاك CSS: ${document.styleSheets[0].cssRules.length}`);
console.log(`عدد أسلاك JavaScript: ${document.scripts.length}`);

// إضافة نصائح للمطور عند فتح أدوات المطور
console.log(`
===========================================
موقع محل البسبوسة الذهبية
===========================================
مميزات الموقع:
1. تصميم متجاوب يعمل على جميع الأجهزة
2. سلة تسوق متكاملة مع حفظ محلي
3. نظام فلترة للمنتجات
4. شريط عروض متحرك
5. نماذج اتصال
6. تأثيرات رسومية متحركة
===========================================
`);