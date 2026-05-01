(function () {
  const gallery = document.getElementById('gallery');
  const filters = document.getElementById('filters');
  const search = document.getElementById('search');
  const stats = document.getElementById('stats');
  const empty = document.getElementById('empty');
  const modal = document.getElementById('modal');

  const state = {
    continent: 'Todos',
    query: ''
  };

  const continents = ['Todos', ...Array.from(new Set(SUNSETS.map(s => s.continent))).sort()];

  function buildFilters() {
    filters.innerHTML = '';
    continents.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (c === state.continent ? ' active' : '');
      btn.textContent = c;
      btn.addEventListener('click', () => {
        state.continent = c;
        render();
      });
      filters.appendChild(btn);
    });
  }

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return SUNSETS
      .filter(s => state.continent === 'Todos' || s.continent === state.continent)
      .filter(s =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.continent.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      )
      .sort((a, b) => b.rating - a.rating);
  }

  function buildCard(sunset) {
    const card = document.createElement('article');
    card.className = 'card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver detalles de ${sunset.name}`);

    card.innerHTML = `
      <div class="card-image" style="background-image: url('${sunset.image}')">
        <span class="card-continent">${sunset.continent}</span>
        <span class="card-rating">${sunset.rating.toFixed(1)}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${sunset.name}</h3>
        <p class="card-location">${sunset.country}</p>
        <p class="card-desc">${sunset.description}</p>
      </div>
    `;

    const open = () => openModal(sunset);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    return card;
  }

  function render() {
    buildFilters();
    const list = filtered();
    gallery.innerHTML = '';
    list.forEach(s => gallery.appendChild(buildCard(s)));
    empty.hidden = list.length !== 0;

    const total = SUNSETS.length;
    const showing = list.length;
    stats.textContent = showing === total
      ? `Mostrando los ${total} mejores atardeceres del mundo`
      : `Mostrando ${showing} de ${total} atardeceres`;
  }

  function openModal(s) {
    document.getElementById('modal-image').style.backgroundImage = `url('${s.image}')`;
    document.getElementById('modal-title').textContent = s.name;
    document.getElementById('modal-location').textContent = `${s.country} · ${s.continent}`;
    document.getElementById('modal-desc').textContent = s.description;
    document.getElementById('modal-season').textContent = s.season;
    document.getElementById('modal-time').textContent = s.time;
    document.getElementById('modal-spot').textContent = s.spot;
    document.getElementById('modal-rating').textContent = `★ ${s.rating.toFixed(1)} / 5`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  modal.addEventListener('click', e => {
    if (e.target.dataset.close !== undefined) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  let searchTimer;
  search.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value;
      render();
    }, 120);
  });

  render();
})();
