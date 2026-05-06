window.addEventListener("load", function() {
        const loader = document.getElementById("loader-wrapper");
        // تأخير الإخفاء لمدة 2000 مللي ثانية (2 ثانية)
    setTimeout(function() {
        if (loader) {
            loader.classList.add("loader-hidden");
        }
    }, 1000);

    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // إضافة كلاس show للعنصر عند ظهوره
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.2 }); // سيبدأ التفعيل عندما يظهر 20% من القسم
    
    // تحديد كل العناصر التي نريد تحريكها
    const animatedElements = document.querySelectorAll('.service-wrapper');
    animatedElements.forEach((el) => observer.observe(el));
    // 1. تحديد جميع أزرار الفلترة وكروت الأعمال
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // أ. إزالة كلاس active من الزر القديم وإضافته للزر الحالي
            document.querySelector('.filter-btn.active').classList.remove('active');
            button.classList.add('active');

            // ب. الحصول على قيمة الفلتر من الزر (all, design, development, etc.)
            const filterValue = button.getAttribute('data-filter');

            // ج. المرور على كل الكروت لإظهارها أو إخفائها
            workCards.forEach(card => {
                if (filterValue === 'all') {
                    // إذا اخترنا "All" نظهر كل شيء
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else if (card.classList.contains(filterValue)) {
                    // إذا كان الكرت يحتوي على كلاس الفلتر المختار
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    // إخفاء الكروت التي لا تنتمي للقسم المختار
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 400); // إخفاء بعد انتهاء تأثير التلاشي
                }
            });
        });
    });
    const planObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // إضافة كلاس show للحاوية الكبيرة لتفعيل الـ CSS Delay للكروت
                entry.target.classList.add('show');
                
                // التوقف عن المراقبة بعد أن تظهر الكروت مرة واحدة
                planObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 }); // يبدأ التأثير عندما يظهر 20% من القسم

    // تفعيل المراقب على حاوية الأسعار
    const targetContainer = document.querySelector('.p-flex-container');
    if (targetContainer) {
        planObserver.observe(targetContainer);
    }
    function moveToView(index) {
        const track = document.getElementById('opinionTrack');
        const dots = document.querySelectorAll('.nav-point');

        // تحريك المسار: 
        // إذا index = 0 يذهب للموقع 0%
        // إذا index = 1 يذهب للموقع -50% (لأن كل صفحة عرضها 50% من الـ 200%)
        track.style.transform = `translateX(-${index * 50}%)`;

        // تحديث شكل النقاط (Dots)
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }
    const scrollBtn = document.getElementById("scrollToTop");

    // إظهار الزر فقط عند النزول للأسفل بمسافة معينة
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollBtn.style.display = "flex";
        } else {
            scrollBtn.style.display = "none";
        }
    };

    // الوظيفة التي ترفع الصفحة للأعلى عند الضغط
    scrollBtn.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth" // حركة ناعمة
        });
    };