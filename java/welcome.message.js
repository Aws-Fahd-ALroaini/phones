// welcome-message.js

// دالة للحصول على التحية المناسبة حسب الوقت
function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 15) {
        return "صباح الخير";
    } else if (hour >= 12 && hour < 18) {
        return "مساء الخير";
    } else {
        return "مساء الخير";
    }
}

// دالة للتحقق إذا كان المستخدم قد زار الموقع من قبل
function isFirstVisit() {
    return !localStorage.getItem('hasVisitedBefore');
}

// دالة لتسجيل زيارة المستخدم
function markAsVisited() {
    localStorage.setItem('hasVisitedBefore', 'true');
}

// دالة لإنشاء وعرض الرسالة الترحيبية
function showWelcomeMessage() {
    // إنشاء عناصر DOM للرسالة الترحيبية
    const overlay = document.createElement('div');
    overlay.className = 'welcome-overlay';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'welcome-message';
    
    const closeBtn = document.createElement('div');
    closeBtn.className = 'welcome-close';
    closeBtn.innerHTML = '×';
    
    const heading = document.createElement('h2');
    heading.textContent = `${getTimeBasedGreeting()}! أهلاً وسهلاً بك في متجرنا`;
    
    const message = document.createElement('p');
    message.textContent = 'نحن سعداء بزيارتك لمتجرنا الإلكتروني. اكتشف أحدث الهواتف والعروض الحصرية. استمتع بتجربة تسوق فريدة!';
    
    const actionBtn = document.createElement('button');
    actionBtn.className = 'welcome-btn';
    actionBtn.textContent = 'استكشف المنتجات';
    
    // بناء هيكل الرسالة
    messageDiv.appendChild(closeBtn);
    messageDiv.appendChild(heading);
    messageDiv.appendChild(message);
    messageDiv.appendChild(actionBtn);
    overlay.appendChild(messageDiv);
    
    // إضافة الرسالة إلى body الصفحة
    document.body.appendChild(overlay);
    
    // عرض الرساءة بعد تأخير بسيط
    setTimeout(() => {
        overlay.classList.add('active');
    }, 500);
    
    // إضافة event listeners للأزرار
    closeBtn.addEventListener('click', function() {
        hideWelcomeMessage(overlay);
    });
    
    actionBtn.addEventListener('click', function() {
        hideWelcomeMessage(overlay);
        // توجيه المستخدم إلى صفحة المنتجات
        window.location.href = 'products.html';
    });
    
    // إغلاق الرسالة عند النقر خارجها
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            hideWelcomeMessage(overlay);
        }
    });
}

// دالة لإخفاء الرسالة الترحيبية
function hideWelcomeMessage(overlay) {
    overlay.classList.remove('active');
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
    }, 500);
    markAsVisited();
}

// تهيئة الرسالة الترحيبية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // عرض الرسالة الترحيبية فقط للمرة الأولى أو بعد فترة طويلة
    if (isFirstVisit()) {
        // انتظر حتى تحميل كل المحتوى
        setTimeout(showWelcomeMessage, 1000);
    }
    
    // يمكنك أيضاً عرض الرسالة في كل زيارة بإزالة الشرط أعلاه
    // setTimeout(showWelcomeMessage, 1000);
});

// دالة إضافية يمكن استدعاؤها من أي مكان لعرض الرسالة الترحيبية
function showWelcome() {
    showWelcomeMessage();
}