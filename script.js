
    // تمرير ناعم عند النقر على زر "اعرف أكثر"
    document.querySelector('.btn').addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
    });

    // تحية حسب الوقت
    window.addEventListener('DOMContentLoaded', () => {
      const hero = document.querySelector('.hero-content');
      const now = new Date().getHours();
      let greeting = "مرحباً بكم!";

      if (now >= 5 && now < 12) greeting = "صباح الخير! 🌞";
      else if (now >= 12 && now < 18) greeting = "مساء الخير! ☀️";
      else greeting = "مساء الخير! 🌙";

      const greetingElement = document.createElement('p');
      greetingElement.textContent = greeting;
      greetingElement.style.fontWeight = 'bold';
      greetingElement.style.marginBottom = '10px';
      hero.prepend(greetingElement);
    });

    // ظهور العناصر عند التمرير
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    document.querySelectorAll('.about, .service').forEach(section => {
      observer.observe(section);
    });

    // عرض/إخفاء وصف الخدمة عند النقر على الأيقونة
    document.querySelectorAll('.service-icon').forEach(icon => {
      icon.addEventListener('click', () => {
        const desc = icon.parentElement.querySelector('.service-desc');
        if (desc.style.display === 'none' || desc.style.display === '') {
          desc.style.display = 'block';
        } else {
          desc.style.display = 'none';
        }
      });
    });

    // ==== Section livres avec catégories ====

    const categories = {
      "أدب": [
        "الأدب العربي الحديث",
        "الأدب العالمي المعاصر",
        "قصص قصيرة للأطفال"
      ],
      "تاريخ": [
        "تاريخ المغرب الثقافي",
        "التاريخ الإسلامي"
      ],
      "علوم": [
        "مقدمة في الفلسفة",
        "العلوم والتكنولوجيا",
        "موسوعة العلوم"
      ],
      "تقنية": [
        "تعلم البرمجة بلغة جافاسكريبت",
        "فن الخط العربي"
      ]
    };

    const categoriesList = document.getElementById('categoriesList');
    const booksList = document.getElementById('booksList');
    const searchInput = document.getElementById('searchInput');

    let currentCategory = null;

    function displayCategories() {
      categoriesList.innerHTML = '';
      Object.keys(categories).forEach(cat => {
        const btn = document.createElement('button');
        btn.textContent = cat;
        btn.addEventListener('click', () => {
          currentCategory = cat;
          displayBooks();
          highlightSelectedCategory();
          searchInput.value = '';
        });
        categoriesList.appendChild(btn);
      });
    }

    function highlightSelectedCategory() {
      Array.from(categoriesList.children).forEach(btn => {
        if (btn.textContent === currentCategory) {
          btn.classList.add('selected');
        } else {
          btn.classList.remove('selected');
        }
      });
    }

    function displayBooks() {
      booksList.innerHTML = '';
      if (!currentCategory) {
        booksList.innerHTML = '<li>يرجى اختيار فئة لعرض الكتب</li>';
        return;
      }
      const filter = searchInput.value.trim();
      const filteredBooks = categories[currentCategory].filter(book => book.includes(filter));
      if (filteredBooks.length === 0) {
        booksList.innerHTML = '<li>لا توجد كتب مطابقة</li>';
        return;
      }
      filteredBooks.forEach(book => {
        const li = document.createElement('li');
        li.textContent = "📚 " + book;
        booksList.appendChild(li);
      });
    }

    searchInput.addEventListener('input', () => {
      displayBooks();
    });

    // Initialisation
    displayCategories();
    displayBooks();
      const images = [
      "biblio1.jpg",
      "biblio2.jpg",
      "biblio3.jpg",
      "biblio4.jpg",
      "biblio5.jpg"
    ];
    let currentIndex = 0;

    function changeImage(direction) {
      currentIndex += direction;
      if (currentIndex < 0) currentIndex = images.length - 1;
      if (currentIndex >= images.length) currentIndex = 0;
      document.getElementById("albumImage").style.opacity = 0;
      setTimeout(() => {
        document.getElementById("albumImage").src = images[currentIndex];
        document.getElementById("albumImage").style.opacity = 1;
      }, 300);
    }

  