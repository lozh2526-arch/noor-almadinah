(function (global) {
  'use strict';

  global.NoorApp = global.NoorApp || {};
  global.NoorApp.components = global.NoorApp.components || {};

  const tabs = [
    { id: 'home', label: 'الرئيسية', icon: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5v9H14v-6h-4v6H3z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
    { id: 'favorites', label: 'المفضلة', icon: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>' },
    { id: 'museums', label: 'المتاحف', icon: '<svg viewBox="0 0 24 24"><path d="M3 9h18M4 20h16M5 9v11m4-11v11m6-11v11m4-11v11M3 7l9-4 9 4v2H3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' },
    { id: 'map', label: 'الخريطة', icon: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' },
    { id: 'more', label: 'المزيد', icon: '⋯' }
  ];

  let navElement = null;

  function render(container, activeTab = 'home', onNavigate) {
    navElement = container;
    navElement.innerHTML = '';

    tabs.forEach(tab => {
      const button = document.createElement('button');

      button.type = 'button';
      button.className =
        `nav-item ${tab.id === activeTab ? 'active' : ''}`;

      button.dataset.tab = tab.id;
      button.innerHTML = `
        <span class="nav-icon">${tab.id === "more" ? tab.icon : tab.icon}</span>
        <span>${tab.label}</span>
      `;

      button.addEventListener('click', () => {
        setActive(tab.id);

        if (typeof onNavigate === 'function') {
          onNavigate(tab.id);
        }
      });

      navElement.appendChild(button);
    });
  }

  function setActive(tabId) {
    if (!navElement) return;

    navElement.querySelectorAll('.nav-item').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.tab === tabId
      );
    });
  }

  global.NoorApp.components.bottomNav = {
    render,
    setActive
  };

})(window);