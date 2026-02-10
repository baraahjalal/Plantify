/**
 * نظام تصفية النباتات حسب التصنيف
 * يقوم هذا السكريبت بالتحكم في إظهار وإخفاء بطاقات النباتات بناءً على الفئة المختارة
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. جلب جميع روابط التصفية الموجودة في القائمة المنسدلة
    const filterLinks = document.querySelectorAll('.filter-link');
    
    // 2. جلب جميع بطاقات النباتات الموجودة في المعرض
    const plantCards = document.querySelectorAll('.plant-card');

    // 3. إضافة مستمع للأحداث (Event Listener) لكل رابط عند النقر عليه
    filterLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            
            // جلب قيمة الفئة المطلوبة من سمة 'data-filter' (مثل: internal, succulents...)
            const category = this.getAttribute('data-filter');

            // 4. المرور على جميع البطاقات لتحديد ما يجب إظهاره أو إخفاؤه
            plantCards.forEach(card => {
                
                // جلب تصنيف البطاقة الحالية من سمة 'data-category'
                const cardCategory = card.getAttribute('data-category');

                // الحالة الأولى: إذا تم اختيار "الكل" (all)
                if (category === 'all') {
                    // إظهار جميع البطاقات
                    card.style.display = 'block'; 
                } 
                // الحالة الثانية: التحقق من مطابقة فئة البطاقة للفئة المختارة
                else {
                    if (cardCategory === category) {
                        // إظهار البطاقة إذا كانت مطابقة للتصنيف
                        card.style.display = 'block'; 
                    } else {
                        // إخفاء البطاقة إذا كانت غير مطابقة
                        card.style.display = 'none';  
                    }
                }
            });
        });
    });
});