cat > js/components/placeCard.js <<'EOF'
(function (global) {
  'use strict';

  global.NoorApp = global.NoorApp || {};
  global.NoorApp.components = global.NoorApp.components || {};

  function create(place, options = {}) {
    const card = document.createElement('article');
    card.className = 'place-card';
    card.setAttribute('data-place-id', place.id);

    const image = place.image || place.imageUrl || '';

    card.innerHTML = `
      <div class="place-card-image">
        ${image
          ? `<img src="${image}" alt="${place.name}" loading="lazy" onerror="this.style.display='none'; this.parentElement.classList.add('image-unavailable');">`
          : `<div class="image-placeholder" aria-hidden="true"></div>`
        }

        <button class="favorite-btn"
          type="button"
          aria-label="إضافة إلى المفضلة">
          ${options.isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div class="place-card-info">
        <h3>${place.name}</h3>
      </div>
    `;

    const favoriteButton = card.querySelector('.favorite-btn');

    favoriteButton.addEventListener('click', (event) => {
      event.stopPropagation();

      if (options.onFavorite) {
        options.onFavorite(place.id);
      }

      favoriteButton.textContent =
        favoriteButton.textContent === '♡' ? '♥' : '♡';
    });

    card.addEventListener('click', () => {
      if (options.onSelect) {
        options.onSelect(place);
      }
    });

    return card;
  }

  global.NoorApp.components.placeCard = { create };

})(window);
EOF