// بيانات وهمية للفعاليات 
const eventsData = [{
        id: 1,
        title: "العزف على آلة العود",
        date: "2025-10-15",
        time: "19:00",
        location: "مسرح المدينة",
        category: "موسيقى",
        image: "IMG/10.jpeg",
        description: "عرض حي للموسيقي عبدالرحمن محمد وهو يعزف على آلة العود الاستماع الى الالحان الجميلة مع العائلة في جو هادئ.",
        featured: true
    },
    {
        id: 2,
        title: "حفلة موسيقية ",
        date: "2025-10-20",
        time: "08:00",
        location: "مسرح المدينة",
        category: "موسيقى",
        image: "IMG/9.jpg",
        description: "هذه الحفلة تجمع بين أفضل الفرق الموسيقية المحلية في أجواء ممتعة مناسبة لجميع الأعمار. استمتع بأمسيات موسيقية رائعة ومفاجآت خاصة.",
        featured: true
    },
    {
        id: 3,
        title: "معرض الفن الحديث",
        date: "2025-10-25",
        time: "10:00",
        location: "مركز المعارض",
        category: "ثقافة",
        image: "IMG/art.jpg",
        description: " لمحبين الفن والرسومات العصرية,الاستمتاع بجمال الخطوط والالوان في مكان واحد يجمع مختلف الاذواق الفنية الجميلة و المميزة.",
        featured: true
    },
    {
        id: 4,
        title: " السباحة للاطفال",
        date: "2025-10-18",
        time: "16:00",
        location: " مسبح المدينة",
        category: "رياضة",
        image: "IMG/swim.jpg",
        description: " مكان سباحة مخصص للاطفال و مزود بأنشطة آمنة للترفيه والاستمتاع زحليطة و نوافير والعاب مائية متنوعة للانتعاش .",
        featured: false
    },
    {
        id: 5,
        title: "بطولة كرة قدم",
        date: "2025-10-22",
        time: "20:00",
        location: "الملعب الوطني",
        category: "رياضة",
        image: "IMG/football.jpg",
        description: "تنافس الفرق المحلية للفوز بالكأس ضمن اجواء حماسية لمن ستكون البطولة هذا العام .نحن امام منافسة قوية بانتظاركم.",
        featured: false
    },
    {
        id: 6,
        title: "منافسات الشطرنج",
        date: "2025-10-21",
        time: "13:00",
        location: " ",
        category: "ترفيهي",
        image: "IMG/chess.jpg",
        description: "هذه المنافسات تهدف الى تجميع كل محبي الشطرنج وعمل منافساتوبطولات بينهم وفق القواعد والانظمة.",
        featured: false
    },
     {
        id: 7,
        title: "مهرجان التسوق",
        date: "2025-10-9",
        time: "14:00",
        location: " ",
        category: "عائلي",
        image: "IMG/shopping.jpg",
        description: " لمحبين التسوق والاستمتاع جهزنا لكم مهرجان التسوق الذي يضم الكثير من الاسواق الشرقية و الغربية بمختلف المنتجات الميزة وبأسعار وحسومات رائعة.",
        featured: false
    },
        {
        id: 8,
        title: "بطولة كرة السلة ",
        date: "2025-10-30",
        time: "12:00",
        location: " ",
        category: "رياضة",
        image: "IMG/basketball.jpg",
        description: " لمحبين التسوق والاستمتاع جهزنا لكم مهرجان التسوق الذي يضم الكثير من الاسواق الشرقية و الغربية بمختلف المنتجات الميزة وبأسعار وحسومات رائعةانضمو الى الاثارة بطولة كرة السلة الكبرى التي تجمع الفرق الشبابية و الشابات من مختلف الاعمار في اجواء من التنافس و الود والمرح وهنالك جوائز للفائزين.",
        featured: false
    }
];

// دالة لعرض الفعاليات البارزة
function displayFeaturedEvents() {
    const featuredEventsContainer = document.getElementById('featuredEvents');
    const featuredEvents = eventsData.filter(event => event.featured);

    featuredEventsContainer.innerHTML = '';

    featuredEvents.forEach(event => {
        const eventCard = `
            <div class="col-md-3 mb-4">
                <div class="card h-100 event-card" data-id="${event.id}">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-danger navbar mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date} | <i class="far fa-clock me-1"></i> ${event.time}</small>
                        <br>
                        <small class="text-muted"><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</small>
                    </div>
                </div>
            </div>
        `;
        featuredEventsContainer.innerHTML += eventCard;
    });

    // إضافة حدث النقر لفتح صفحة التفاصيل
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => {
            const eventId = card.getAttribute('data-id');
            window.location.href = `event.html?id=${eventId}`;
        });
    });
}

// دالة لعرض أحدث الفعاليات
function displayLatestEvents() {
    const latestEventsContainer = document.getElementById('latestEvents');
    // نعرض فقط الفعاليات غير البارزة
    const latestEvents = eventsData.filter(event => !event.featured);

    latestEventsContainer.innerHTML = '';

    latestEvents.forEach(event => {
        const eventCard = `
            <div class="col-md-3 mb-4">
                <div class="card h-100 event-card" data-id="${event.id}">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-danger navbar mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date} | <i class="far fa-clock me-1"></i> ${event.time}</small>
                        <br>
                        <small class="text-muted"><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</small>
                    </div>
                </div>
            </div>
        `;
        latestEventsContainer.innerHTML += eventCard;
    });

    // إضافة حدث النقر لفتح صفحة التفاصيل
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => {
            const eventId = card.getAttribute('data-id');
            window.location.href = `event.html?id=${eventId}`;
        });
    });
}

// دالة لتصفية الفعاليات حسب التصنيف
function setupCategoryFilters() {
    document.querySelectorAll('.category-filter').forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');
            filterEvents(category);
        });
    });
}

function filterEvents(category) {
    const events = document.querySelectorAll('.event-card');

    events.forEach(event => {
        const eventCategory = event.querySelector('.badge').textContent;

        if (category === 'all' || eventCategory === category) {
            event.parentElement.style.display = 'block';
        } else {
            event.parentElement.style.display = 'none';
        }
    });
}

// دالة للتحقق من صحة النموذج في صفحة اتصل بنا

document.getElementById('contactForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;
    let alertBox = document.getElementById('alertBox');

    if (name && email.includes('@') && message) {
        alertBox.innerHTML = '<div class="alert alert-success">تم إرسال رسالتك بنجاح ✅</div>';
    } else {
        alertBox.innerHTML = '<div class="alert alert-danger">الرجاء ملء جميع الحقول بشكل صحيح ❌</div>';
    }
});
const form = document.getElementById('contactForm');


// تهيئة جميع المكونات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة الصفحة الرئيسية
    if (document.getElementById('featuredEvents')) {
        displayFeaturedEvents();
        displayLatestEvents();
        setupCategoryFilters();
    }

    // تهيئة صفحة تفاصيل الفعالية
    if (document.getElementById('eventDetails')) {
        displayEventDetails();
    }

    // تهيئة صفحة جميع الفعاليات
    if (document.getElementById('allEvents')) {
        displayAllEvents();
        setupEventFilters();
    }
});

// دالة لعرض تفاصيل الفعالية (لصفحة event.html)
function displayEventDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('id');

    if (!eventId) {
        document.getElementById('eventDetails').innerHTML = `
            <div class="alert alert-danger" role="alert">
                لم يتم العثور على الفعالية المطلوبة.
            </div>
        `;
        return;
    }

    const event = eventsData.find(e => e.id == eventId);

    if (!event) {
        document.getElementById('eventDetails').innerHTML = `
            <div class="alert alert-danger" role="alert">
                لم يتم العثور على الفعالية المطلوبة.
            </div>
        `;
        return;
    }

    document.getElementById('eventDetails').innerHTML = `
        <div class="row">
            <div class="col-md-8">
                <img src="${event.image}" class="img-fluid rounded mb-4" alt="${event.title}">
                <h1>${event.title}</h1>
                <div class="d-flex align-items-center mb-3">
                    <span class="badge bg-danger me-2">${event.category}</span>
                    <span class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date}</span>
                    <span class="text-muted ms-3"><i class="far fa-clock me-1"></i> ${event.time}</span>
                    <span class="text-muted ms-3"><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</span>
                </div>
                <p>${event.description}</p>
                
                <div class="d-flex mt-4">
                    <button class="btn btn-danger me-2" id="addToCalendar"><i class="far fa-calendar-plus me-1"></i> أضف إلى التقويم</button>
                    <button class="btn btn-outline-danger" id="shareEvent"><i class="fas fa-share-alt me-1"></i> مشاركة</button>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-header">
                        <h5 class="card-title mb-0">معلومات الفعالية</h5>
                    </div>
                    <div class="card-body">
                        <p><strong>التاريخ:</strong> ${event.date}</p>
                        <p><strong>الوقت:</strong> ${event.time}</p>
                        <p><strong>المكان:</strong> ${event.location}</p>
                        <p><strong>التصنيف:</strong> ${event.category}</p>
                    </div>
                </div>
                
                <div class="card mt-4">
                    <div class="card-header">
                        <h5 class="card-title mb-0">فعاليات ذات صلة</h5>
                    </div>
                    <div class="card-body">
                        <div class="list-group list-group-flush">
                            ${getRelatedEvents(event.id, event.category).map(relatedEvent => `
                                <a href="event.html?id=${relatedEvent.id}" class="list-group-item list-group-item-action">
                                    <div class="d-flex w-100 justify-content-between">
                                        <h6 class="mb-1">${relatedEvent.title}</h6>
                                        <small>${relatedEvent.date}</small>
                                    </div>
                                    <small class="text-muted">${relatedEvent.location}</small>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إضافة أحداث للأزرار
    document.getElementById('addToCalendar')?.addEventListener('click', function() {
        alert('تمت إضافة الفعالية إلى تقويمك');
    });
    
    document.getElementById('shareEvent')?.addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: event.title,
                text: event.description,
                url: window.location.href
            })
            .catch(error => {
                console.log('Error sharing:', error);
            });
        } else {
            alert('مشاركة الرابط: ' + window.location.href);
        }
    });
}

// دالة للحصول على فعاليات ذات صلة
function getRelatedEvents(currentEventId, category) {
    return eventsData
        .filter(event => event.id != currentEventId && event.category === category)
        .slice(0, 3);
}

// دالة لعرض جميع الفعاليات (لصفحة events.html)
function displayAllEvents() {
    const eventsContainer = document.getElementById('allEvents');
    
    eventsData.forEach(event => {
        const eventCard = `
            <div class="col-md-6 col-lg-3 mb-4" data-category="${event.category}">
                <div class="card h-100 event-card" data-id="${event.id}">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-danger mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date}</small>
                            <a href="event.html?id=${event.id}" class="btn btn-sm btn-danger">التفاصيل</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        eventsContainer.innerHTML += eventCard;
    });
}



// دالة لإعداد فلاتر الفعاليات في صفحة events.html
function setupEventFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const searchInput = document.getElementById('searchInput');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterAllEvents);
    }
    
    if (dateFilter) {
        dateFilter.addEventListener('change', filterAllEvents);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keyup', filterAllEvents);
    }
}

function filterAllEvents() {
    const categoryValue = document.getElementById('categoryFilter')?.value || 'all';
    const dateValue = document.getElementById('dateFilter')?.value || '';
    const searchValue = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    const eventCards = document.querySelectorAll('#allEvents > div');
    
    eventCards.forEach(card => {
        const eventCategory = card.getAttribute('data-category');
        const eventDate = card.querySelector('.card-footer small')?.textContent.split(' ')[1] || '';
        const eventTitle = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const eventDescription = card.querySelector('.card-text')?.textContent.toLowerCase() || '';
        
        const categoryMatch = categoryValue === 'all' || eventCategory === categoryValue;
        const dateMatch = !dateValue || eventDate === dateValue;
        const searchMatch = !searchValue || 
                           eventTitle.includes(searchValue) || 
                           eventDescription.includes(searchValue);
        
        if (categoryMatch && dateMatch && searchMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
function checkFade() {
  const fadeElements = document.querySelectorAll('.fade-in');
  
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
}


// تحديث عند التمرير والتحميل
window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);

// تأثيرات للشريط العلوي عند التمرير
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
});