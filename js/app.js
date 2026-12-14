(function (global) {
  'use strict';

  const app = global.NoorApp;
  const content = document.getElementById('app-content');
  const nav = document.getElementById('app-nav');

  const FAVORITES_KEY = 'noor_almadinah_favorites';
  const RATINGS_KEY = 'noor_almadinah_ratings';

  let activeTab = 'home';
  let selectedPlace = null;

  function readStorage(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  }

  let favoriteIds = readStorage(FAVORITES_KEY, []);
  let ratings = readStorage(RATINGS_KEY, {});

  function saveFavorites() {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }

  function saveRatings() {
    localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
  }

  function toggleFavorite(id) {
    if (favoriteIds.includes(id)) {
      favoriteIds = favoriteIds.filter(item => item !== id);
    } else {
      favoriteIds.push(id);
    }

    saveFavorites();
    render();
  }

  function openDetails(place) {
    selectedPlace = place;
    renderDetails();
  }

  function renderDetails() {
    const place = selectedPlace;
    if (!place) return;

    const rating = ratings[place.id] || 0;

    content.innerHTML = `
      <button class="back-btn" id="back-btn">← رجوع</button>

      <header class="detail-header">
        <h1>${place.name}</h1>
      </header>

      <section class="detail-story">
        <h2>قصة المكان</h2>
        <p>${place.description || 'ستضاف قصة هذا المعلم قريباً.'}</p>
      </section>

      <section class="detail-location">
        <h2>الموقع</h2>
        <p>${place.location || 'سيتم إضافة الموقع قريباً.'}</p>
      </section>

      <section class="detail-rating">
        <h2>قيّم زيارتك</h2>
        <div class="rating-stars" id="rating-stars" dir="ltr">
          ${[1, 2, 3, 4, 5].map(number => `
            <button class="star-btn"
              data-rating="${number}"
              aria-label="تقييم ${number} من 5">
              ${number <= rating ? '★' : '☆'}
            </button>
          `).join('')}
        </div>
        <p id="rating-message">
          ${rating ? `قيّمت هذا المكان بـ ${rating} من 5` : 'ما رأيك بهذا المكان؟'}
        </p>
      </section>
    `;

    document.getElementById('back-btn').addEventListener('click', () => {
      selectedPlace = null;
      render();
    });

    document.querySelectorAll('.star-btn').forEach(button => {
      button.addEventListener('click', () => {
        ratings[place.id] = Number(button.dataset.rating);
        saveRatings();
        renderDetails();
      });
    });
  }

  function renderFavorites() {
    const places = app.data.getLandmarks()
      .filter(place => favoriteIds.includes(place.id));

    content.innerHTML = `
      <h1>المفضلة</h1>
      <div class="places-list"></div>
      ${places.length === 0 ? '<p>لم تضف أي مكان إلى المفضلة بعد.</p>' : ''}
    `;

    const list = content.querySelector('.places-list');

    places.forEach(place => {
      list.appendChild(app.components.placeCard.create(place, {
        isFavorite: true,
        onSelect: openDetails,
        onFavorite: toggleFavorite
      }));
    });
  }

 function renderMuseums() {
  const museums = app.data.getMuseums();

  content.innerHTML = `
    <header class="home-header">
      <h1>المتاحف</h1>
      <p class="home-tagline">اكتشف حكايات متاحف المدينة المنورة</p>
    </header>
    <section class="landmarks-section">
      <div class="places-list"></div>
    </section>
  `;

  const list = content.querySelector('.places-list');

  museums.forEach(museum => {
    list.appendChild(app.components.placeCard.create(museum, {
      isFavorite: favoriteIds.includes(museum.id),
      onSelect: openDetails,
      onFavorite: toggleFavorite
    }));
  });
} 


  function renderMap() {
    content.innerHTML = `
      <h1>خريطة المدينة</h1>
      <p>سيتم إضافة مواقع المعالم والخريطة هنا.</p>
    `;
  }

  function renderMore() {
    content.innerHTML = `
      <h1>المزيد</h1>
      <p>نور المدينة – دليلك لاكتشاف حكايات المدينة المنورة.</p>
    `;
  }

  function render() {
    if (selectedPlace) {
      renderDetails();
      return;
    }

    if (activeTab === 'home') {
      app.views.renderHomeView(content, {
        favoriteIds,
        onSelect: openDetails,
        onFavorite: toggleFavorite
      });
    } else if (activeTab === 'favorites') {
      renderFavorites();
    } else if (activeTab === 'museums') {
      renderMuseums();
    } else if (activeTab === 'map') {
      renderMap();
    } else {
      renderMore();
    }

    app.components.bottomNav.render(nav, activeTab, tab => {
      activeTab = tab;
      selectedPlace = null;
      render();
    });
  }

  function init() {
    render();
  }

  document.addEventListener('DOMContentLoaded', init);

})(window);