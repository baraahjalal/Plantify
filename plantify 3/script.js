/**
 * نظام البحث المباشر في النباتات
 * يقوم هذا السكريبت بمقارنة ما يكتبه المستخدم في حقل البحث مع أسماء النباتات الموجودة
 */

// 1. اختيار حقل إدخال البحث وجميع بطاقات النباتات المتاحة في الصفحة
const searchInput = document.querySelector('.search-input');
const plantCards = document.querySelectorAll('.plant-card');

// 2. إضافة مستمع للحدث (Input Event) يعمل فور البدء في الكتابة
searchInput.addEventListener('input', function () {
    
    // 3. تحويل النص المكتوب إلى حروف صغيرة (Lowercase) لضمان دقة البحث بغض النظر عن حالة الأحرف
    const searchTerm = searchInput.value.toLowerCase();

    // 4. المرور على كل بطاقة نبات بشكل فردي للتحقق من اسمها
    plantCards.forEach(card => {
        
        // 5. استخراج اسم النبتة من داخل البطاقة (عن طريق وسم h3) وتحويله أيضاً لحروف صغيرة
        const plantName = card.querySelector('.plant-name').textContent.toLowerCase();

        // 6. التحقق من وجود "كلمة البحث" ضمن "اسم النبتة"
        if (plantName.includes(searchTerm)) {
            // في حال التطابق: إظهار البطاقة
            card.style.display = "block";
        } else {
            // في حال عدم التطابق: إخفاء البطاقة من واجهة المستخدم
            card.style.display = "none";
        }
    });
});