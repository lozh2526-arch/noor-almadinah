(function (global) {
  'use strict';

  global.NoorApp = global.NoorApp || {};
  global.NoorApp.views = global.NoorApp.views || {};

  function renderHomeView(container, options = {}) {
    const landmarks = global.NoorApp.data.getLandmarks();
    const museums = global.NoorApp.data.getMuseums();
    const favorites = options.favoriteIds || [];

    container.innerHTML = `
      <header class="home-header">
        <div class="home-logo" aria-label="نور المدينة">
          <span class="home-logo-noor">نــــور</span>
          <span class="home-logo-city">المدينة</span>
        </div>
        <p class="home-tagline">أنا المدينة، من في الكون يجهلني؟</p>
        <div class="ornamental-divider" aria-hidden="true"></div>
        <div class="home-search">
          <input
            type="search"
            class="home-search-input"
            placeholder="ابحث عن معلم أو متحف..."
            aria-label="ابحث عن معلم أو متحف"
            autocomplete="off"
          >
        </div>
      </header>

      <section class="landmarks-section">
        <h2 class="places-heading">معالم المدينة المنورة</h2>
        <div class="places-list"></div>
        <p class="search-empty" hidden>غير متوفر</p>
      </section>
    `;

    const list = container.querySelector('.places-list');
    const searchInput = container.querySelector('.home-search-input');
    const heading = container.querySelector('.places-heading');
    const emptyMessage = container.querySelector('.search-empty');

    function renderPlaces(places) {
      list.innerHTML = '';

      places.forEach(place => {
        const card = global.NoorApp.components.placeCard.create(place, {
          isFavorite: favorites.includes(place.id),
          onSelect: options.onSelect,
          onFavorite: options.onFavorite
        });

        list.appendChild(card);
      });
    }

    renderPlaces(landmarks);

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLocaleLowerCase('ar');

      if (!query) {
        heading.textContent = 'معالم المدينة المنورة';
        emptyMessage.hidden = true;
        list.hidden = false;
        renderPlaces(landmarks);
        return;
      }

      const results = [...landmarks, ...museums].filter(place =>
        place.name.toLocaleLowerCase('ar').includes(query)
      );

      heading.textContent = 'نتائج البحث';
      renderPlaces(results);
      list.hidden = results.length === 0;
      emptyMessage.hidden = results.length !== 0;
    });
  }

  global.NoorApp.views.renderHomeView = renderHomeView;

})(window);
