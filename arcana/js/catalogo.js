document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.querySelector('#catalog-grid');
  if (!grid) return;
  const search = document.querySelector('#catalog-search');
  const count = document.querySelector('#catalog-count');
  const panel = document.querySelector('#filter-panel');
  const filterToggle = document.querySelector('#filter-toggle');
  const category = document.querySelector('#category-filter');
  const rarity = document.querySelector('#rarity-filter');
  const element = document.querySelector('#element-filter');
  const sort = document.querySelector('#sort-filter');
  const clear = document.querySelector('#clear-filters');
  const pagination = document.querySelector('#catalog-pagination');
  const perPage = 6;
  let cards = [];
  let categories = [];
  let page = 1;
  const params = new URLSearchParams(location.search);

  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  const art = card => `<div class="card-art ${card.imagem ? 'has-image' : ''}" style="--card-accent:${card.cor || 'vermelho'}">${card.imagem ? `<img src="${escapeHtml(card.imagem)}" alt="" loading="lazy">` : ''}<span class="art-number">${escapeHtml(card.numero)}</span><span class="card-symbol">${escapeHtml(card.simbolo || '✦')}</span><span class="art-caption">ARCANA · ${escapeHtml(card.elemento)}</span></div>`;
  const isFavorite = id => JSON.parse(localStorage.getItem('arcana-favoritos') || '[]').includes(id);
  const toggleFavorite = id => { const saved = JSON.parse(localStorage.getItem('arcana-favoritos') || '[]'); const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]; localStorage.setItem('arcana-favoritos', JSON.stringify(next)); return next.includes(id); };

  try {
    [cards, categories] = await Promise.all([fetch('data/cartas.json').then(response => response.json()), fetch('data/categorias.json').then(response => response.json())]);
  } catch (error) { grid.innerHTML = '<div class="empty-state">Não foi possível abrir o arquivo do grimório.</div>'; return; }

  const categoryMap = Object.fromEntries(categories.map(item => [item.id, item.nome]));
  const fillSelect = (select, values, labels = {}) => values.sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(value => { const option = document.createElement('option'); option.value = value; option.textContent = labels[value] || value; select.appendChild(option); });
  fillSelect(category, [...new Set(cards.map(card => card.categoria))], categoryMap);
  fillSelect(rarity, [...new Set(cards.map(card => card.raridade))]);
  fillSelect(element, [...new Set(cards.map(card => card.elemento))]);
  category.value = params.get('categoria') || 'all';

  const visibleCards = () => {
    const query = (search.value || '').toLocaleLowerCase('pt-BR').trim();
    const filtered = cards.filter(card => {
      const haystack = [card.nome, card.titulo, card.categoria, categoryMap[card.categoria], card.raridade, card.elemento, ...(card.palavrasChave || [])].join(' ').toLocaleLowerCase('pt-BR');
      return (!query || haystack.includes(query)) && (category.value === 'all' || card.categoria === category.value) && (rarity.value === 'all' || card.raridade === rarity.value) && (element.value === 'all' || card.elemento === element.value);
    });
    return filtered.sort((a, b) => sort.value === 'nome' ? a.nome.localeCompare(b.nome, 'pt-BR') : sort.value === 'raridade' ? a.raridade.localeCompare(b.raridade, 'pt-BR') : Number(b.numero.replace(/\D/g, '')) - Number(a.numero.replace(/\D/g, '')));
  };

  function render() {
    const filtered = visibleCards(); const totalPages = Math.max(1, Math.ceil(filtered.length / perPage)); page = Math.min(page, totalPages); const visible = filtered.slice((page - 1) * perPage, page * perPage);
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'registro' : 'registros'} · página ${page} de ${totalPages}`;
    grid.innerHTML = visible.length ? visible.map(card => `<article class="catalog-card"><a class="card-link" href="carta.html?id=${encodeURIComponent(card.id)}">${art(card)}<div class="catalog-card-copy"><p class="card-card-category">${escapeHtml(categoryMap[card.categoria] || card.categoria)} · ${escapeHtml(card.raridade)}</p><h3>${escapeHtml(card.nome)}</h3><p>${escapeHtml(card.titulo)}</p></div></a><button class="favorite-button ${isFavorite(card.id) ? 'is-favorite' : ''}" data-favorite="${escapeHtml(card.id)}" aria-label="${isFavorite(card.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">♡</button></article>`).join('') : '<div class="empty-state">Nenhuma carta corresponde aos filtros atuais.</div>';
    pagination.innerHTML = totalPages > 1 ? `<button class="page-button" data-page="prev" ${page === 1 ? 'disabled' : ''}>← Anterior</button><span>${page} / ${totalPages}</span><button class="page-button" data-page="next" ${page === totalPages ? 'disabled' : ''}>Próxima →</button>` : '';
    grid.querySelectorAll('[data-favorite]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); const active = toggleFavorite(button.dataset.favorite); button.classList.toggle('is-favorite', active); button.setAttribute('aria-label', active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'); window.dispatchEvent(new Event('arcana:favorites-changed')); }));
    pagination.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => { page += button.dataset.page === 'next' ? 1 : -1; render(); window.scrollTo({ top: document.querySelector('.catalog-section').offsetTop - 30, behavior: 'smooth' }); }));
  }

  filterToggle?.addEventListener('click', () => { panel.hidden = !panel.hidden; filterToggle.setAttribute('aria-expanded', String(!panel.hidden)); });
  [search, category, rarity, element, sort].forEach(control => control?.addEventListener(control === search ? 'input' : 'change', () => { page = 1; render(); }));
  clear?.addEventListener('click', () => { search.value = ''; category.value = 'all'; rarity.value = 'all'; element.value = 'all'; sort.value = 'recentes'; page = 1; render(); });
  window.addEventListener('arcana:favorites-changed', render);
  render();
});
