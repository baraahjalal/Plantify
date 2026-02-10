document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    
    // وظيفة تطبيق الوضع وتغيير الإيموجي
    const applyTheme = (mode) => {
        if (mode === 'dark') {
            document.body.classList.add('dark-mode');
            if(themeIcon) themeIcon.textContent = '☀️'; // شمس للوضع الليلي
        } else {
            document.body.classList.remove('dark-mode');
            if(themeIcon) themeIcon.textContent = '🌙'; // قمر للوضع النهاري
        }
    }

    // التحقق من الوضع المحفوظ عند تحميل الصفحة
    const savedMode = localStorage.getItem('mode') || 'light';
    applyTheme(savedMode);

    // حدث النقر على الزر
    if(themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isDark = document.body.classList.contains('dark-mode');
            const newMode = isDark ? 'light' : 'dark';
            
            // حفظ الاختيار
            localStorage.setItem('mode', newMode);
            
            // تطبيق التغيير
            applyTheme(newMode);
        });
    }
});