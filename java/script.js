// 📁 js/script.js

document.addEventListener('DOMContentLoaded', function() {
    // تهيئة جميع المكونات بعد تحميل الصفحة
    initNavigation();
    initForms();
    initProductInteractions();
    initImageEffects();
    initMobileMenu();
});

// 🔹 تهيئة قائمة التنقل
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // إضافة تأثير نشط عند النقر
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // إذا كان الرابط يشير إلى صفحة خارجية، ننتظر قليلاً قبل الانتقال
            if (this.getAttribute('href').startsWith('http')) {
                e.preventDefault();
                setTimeout(() => {
                    window.location.href = this.href;
                }, 300);
            }
        });
    });
}

// 🔹 تهيئة وتحقق من النماذج
function initForms() {
    const loginForm = document.querySelector('form[action="products.html"]');
    const registerForm = document.querySelector('form[action="products.html "]');
    const contactForm = document.querySelector('#contact form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            if (!validateLoginForm()) {
                e.preventDefault();
                showNotification('يرجى ملء جميع الحقول بشكل صحيح', 'error');
            } else {
                showNotification('تم تسجيل الدخول بنجاح!', 'success');
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            if (!validateRegisterForm()) {
                e.preventDefault();
                showNotification('يرجى التأكد من صحة البيانات المدخلة', 'error');
            } else {
                showNotification('تم إنشاء الحساب بنجاح!', 'success');
            }
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            if (!validateContactForm()) {
                e.preventDefault();
                showNotification('يرجى ملء جميع الحقول بشكل صحيح', 'error');
            } else {
                showNotification('تم إرسال رسالتك بنجاح!', 'success');
            }
        });
    }
}

// 🔹 التحقق من نموذج تسجيل الدخول
function validateLoginForm() {
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    
    if (!email.value || !isValidEmail(email.value)) {
        highlightField(email, true);
        return false;
    } else {
        highlightField(email, false);
    }
    
    if (!password.value || password.value.length < 6) {
        highlightField(password, true);
        return false;
    } else {
        highlightField(password, false);
    }
    
    return true;
}

// 🔹 التحقق من نموذج التسجيل
function validateRegisterForm() {
    const fullname = document.getElementById('fullname');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password');
    
    if (!fullname.value || fullname.value.length < 3) {
        highlightField(fullname, true);
        return false;
    } else {
        highlightField(fullname, false);
    }
    
    if (!email.value || !isValidEmail(email.value)) {
        highlightField(email, true);
        return false;
    } else {
        highlightField(email, false);
    }
    
    if (!password.value || password.value.length < 6) {
        highlightField(password, true);
        return false;
    } else {
        highlightField(password, false);
    }
    
    if (password.value !== confirmPassword.value) {
        highlightField(confirmPassword, true);
        showNotification('كلمات المرور غير متطابقة', 'error');
        return false;
    } else {
        highlightField(confirmPassword, false);
    }
    
    return true;
}

// 🔹 التحقق من نموذج الاتصال
function validateContactForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    if (!name.value || name.value.length < 3) {
        highlightField(name, true);
        isValid = false;
    } else {
        highlightField(name, false);
    }
    
    if (!email.value || !isValidEmail(email.value)) {
        highlightField(email, true);
        isValid = false;
    } else {
        highlightField(email, false);
    }
    
    if (!message.value || message.value.length < 10) {
        highlightField(message, true);
        isValid = false;
    } else {
        highlightField(message, false);
    }
    
    return isValid;
}

// 🔹 التحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// 🔹 تمييز الحقل عند الخطأ
function highlightField(field, isError) {
    if (isError) {
        field.style.borderColor = 'var(--danger)';
        field.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.2)';
    } else {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    }
}

// 🔹 إشعارات للمستخدم
function showNotification(message, type) {
    // إنصراف إذا كانت هناك إشعارات موجودة مسبقاً
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: all 0.3s ease;
        transform: translateX(100%);
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
    } else {
        notification.style.background = 'linear-gradient(45deg, var(--danger), var(--dark-danger))';
    }
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار بتحريكه
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // إخفاء الإشعار بعد 3 ثوان
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 🔹 تفاعلات المنتجات
function initProductInteractions() {
    const buyButtons = document.querySelectorAll('a[href="login.html"] h3, a[href="login.html"] h3');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إذا لم يكن المستخدم مسجلاً، نطلب منه التسجيل أولاً
            if (!isUserLoggedIn()) {
                showNotification('يرجى تسجيل الدخول أولاً لإكمال عملية الشراء', 'error');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                // إضافة المنتج إلى سلة التسوق
                const product = this.closest('article') || this.closest('section');
                const productName = product.querySelector('h2').textContent;
                
                addToCart(productName);
                showNotification(`تم إضافة ${productName} إلى سلة التسوق`, 'success');
            }
        });
    });
}

// 🔹 محاكاة حالة تسجيل الدخول (في تطبيق حقيقي، نتحقق من الجلسة أو التخزين المحلي)
function isUserLoggedIn() {
    return localStorage.getItem('userLoggedIn') === 'true';
}

// 🔹 محاكاة سلة التسوق
function addToCart(productName) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({
        name: productName,
        id: Date.now(),
        price: 0 // في التطبيق الحقيقي، نأخذ السعر من المنتج
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

// 🔹 تحديث عداد سلة التسوق
function updateCartCounter() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let counter = document.querySelector('.cart-counter');
    
    if (!counter) {
        const nav = document.querySelector('nav ul');
        if (nav) {
            const cartItem = document.createElement('li');
            cartItem.innerHTML = '<a href="#" class="cart-link">سلة التسوق <span class="cart-counter">0</span></a>';
            nav.appendChild(cartItem);
            
            // إضافة حدث النقر على سلة التسوق
            cartItem.querySelector('.cart-link').addEventListener('click', function(e) {
                e.preventDefault();
                showCartPreview();
            });
            
            counter = document.querySelector('.cart-counter');
        }
    }
    
    if (counter) {
        counter.textContent = cart.length;
    }
}

// 🔹 معاينة سلة التسوق
function showCartPreview() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        showNotification('سلة التسوق فارغة', 'error');
        return;
    }
    
    const preview = document.createElement('div');
    preview.className = 'cart-preview';
    preview.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-radius: 10px;
        padding: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        z-index: 1000;
        min-width: 300px;
        max-height: 400px;
        overflow-y: auto;
    `;
    
    preview.innerHTML = `<h3 style="margin-bottom: 15px; color: var(--primary);">سلة التسوق</h3>`;
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.style.cssText = `
            padding: 10px;
            border-bottom: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;
        `;
        itemElement.innerHTML = `
            <span>${item.name}</span>
            <button class="remove-item" data-id="${item.id}">×</button>
        `;
        preview.appendChild(itemElement);
    });
    
    const checkoutButton = document.createElement('button');
    checkoutButton.textContent = 'إتمام الشراء';
    checkoutButton.style.cssText = `
        margin-top: 15px;
        width: 100%;
        padding: 12px;
        background: linear-gradient(45deg, var(--primary), var(--secondary));
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
    `;
    checkoutButton.addEventListener('click', function() {
        preview.remove();
        showNotification('جاري توجيهك إلى صفحة الدفع', 'success');
        setTimeout(() => {
            window.location.href = 'checkout.html'; // تحتاج إلى إنشاء هذه الصفحة
        }, 1500);
    });
    
    preview.appendChild(checkoutButton);
    
    document.body.appendChild(preview);
    
    // إضافة أحداث إزالة العناصر
    const removeButtons = preview.querySelectorAll('.remove-item');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            removeFromCart(itemId);
            preview.remove();
            showCartPreview(); // إعادة تحميل المعاينة
        });
    });
    
    // إغلاق المعاينة عند النقر خارجها
    setTimeout(() => {
        document.addEventListener('click', function closePreview(e) {
            if (!preview.contains(e.target) && !e.target.classList.contains('cart-link')) {
                preview.remove();
                document.removeEventListener('click', closePreview);
            }
        });
    }, 100);
}

// 🔹 إزالة عنصر من سلة التسوق
function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

// 🔹 تأثيرات الصور
function initImageEffects() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // منع سحب الصور
        img.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });
        
        // تأثير التكبير عند المرور
        img.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease';
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 🔹 قائمة الجوال
function initMobileMenu() {
    const nav = document.querySelector('nav');
    const navList = document.querySelector('nav ul');
    
    if (window.innerWidth <= 768) {
        const menuButton = document.createElement('button');
        menuButton.innerHTML = '☰';
        menuButton.style.cssText = `
            position: absolute;
            top: 20px;
            left: 20px;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 5px;
            padding: 10px 15px;
            font-size: 1.2rem;
            cursor: pointer;
            z-index: 100;
        `;
        
        menuButton.addEventListener('click', function() {
            navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
        });
        
        nav.parentNode.insertBefore(menuButton, nav);
        navList.style.display = 'none';
        navList.style.flexDirection = 'column';
        navList.style.position = 'absolute';
        navList.style.top = '60px';
        navList.style.left = '0';
        navList.style.width = '100%';
        navList.style.background = 'rgba(255,255,255,0.95)';
        navList.style.backdropFilter = 'blur(10px)';
        navList.style.zIndex = '99';
        navList.style.padding = '10px 0';
        
        // إخفاء القائمة عند النقر على رابط
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navList.style.display = 'none';
            });
        });
    }
}

// 🔹 تهيئة عند تحميل الصفحة
function initializeApp() {
    updateCartCounter();
    
    // إذا كان المستخدم في صفحة المنتجات، نضيف خيارات التصفية والترتيب
    if (document.querySelector('main').innerHTML.includes('قائمة المنتجات')) {
        addProductFilters();
    }
}

// 🔹 إضافة خيارات التصفية للمنتجات (لصفحة المنتجات)
function addProductFilters() {
    const main = document.querySelector('main');
    const filterSection = document.createElement('section');
    filterSection.innerHTML = `
        <h3>تصفية المنتجات</h3>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <select id="sort-products">
                <option value="">ترتيب حسب</option>
                <option value="price-asc">السعر: من الأقل إلى الأعلى</option>
                <option value="price-desc">السعر: من الأعلى إلى الأقل</option>
            </select>
            <input type="text" id="search-products" placeholder="بحث عن منتج..." style="padding: 8px; border-radius: 5px; border: 1px solid #ddd;">
        </div>
    `;
    
    filterSection.style.cssText = `
        padding: 15px;
        margin-bottom: 20px;
        background: rgba(255,255,255,0.8);
        border-radius: 10px;
    `;
    
    main.insertBefore(filterSection, main.firstChild);
    
    // إضافة أحداث التصفية
    const sortSelect = document.getElementById('sort-products');
    const searchInput = document.getElementById('search-products');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchProducts(this.value);
        });
    }
}

// 🔹 ترتيب المنتجات
function sortProducts(criteria) {
    const productsContainer = document.querySelector('main');
    const products = Array.from(productsContainer.querySelectorAll('section'));
    
    products.sort((a, b) => {
        if (criteria === 'price-asc') {
            return extractPrice(a) - extractPrice(b);
        } else if (criteria === 'price-desc') {
            return extractPrice(b) - extractPrice(a);
        }
        return 0;
    });
    
    // إعادة ترتيب المنتجات في الصفحة
    products.forEach(product => {
        productsContainer.appendChild(product);
    });
}

// 🔹 استخراج السعر من منتج
function extractPrice(productElement) {
    const priceText = productElement.querySelector('h3 strong').textContent;
    return parseInt(priceText.replace(/\D/g, ''));
}

// 🔹 بحث المنتجات
function searchProducts(query) {
    const products = document.querySelectorAll('main section');
    const normalizedQuery = query.toLowerCase().trim();
    
    products.forEach(product => {
        const productName = product.querySelector('h2').textContent.toLowerCase();
        const productDescription = product.querySelector('p').textContent.toLowerCase();
        
        if (productName.includes(normalizedQuery) || productDescription.includes(normalizedQuery)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initializeApp);