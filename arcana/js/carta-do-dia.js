const ARCANA = {
  cards: null,
  categories: null,
  async load() {
    if (this.cards) return this.cards;
    const response = await fetch('data/cartas.json');
    if (!response.ok) throw new Error('Não foi possível carregar as cartas.');
    this.cards = await response.json();
    return this.cards;
  },
  async loadCategories() {
    if (this.categories) return this.categories;
    const response = await fetch('data/categorias.json');
    if (!response.ok) throw new Error('Não foi possível carregar as categorias.');
    this.categories = Object.fromEntries((await response.json()).map(category => [category.id, category.nome]));
    return this.categories;
  },
  dayKey() {
    const now = new Date();
    const brasilia = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
    if (brasilia.getHours() < 8) brasilia.setDate(brasilia.getDate() - 1);
    return `${brasilia.getFullYear()}-${String(brasilia.getMonth() + 1).padStart(2, '0')}-${String(brasilia.getDate()).padStart(2, '0')}`;
  },
  pick(cards) {
    let hash = 0;
    for (const char of this.dayKey()) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return cards[hash % cards.length];
  },
  dateLabel() {
    const now = new Date();
    const brasilia = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
    if (brasilia.getHours() < 8) brasilia.setDate(brasilia.getDate() - 1);
    return brasilia.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', timeZone: 'America/Sao_Paulo' });
  },
  isFavorite(id) { return JSON.parse(localStorage.getItem('arcana-favoritos') || '[]').includes(id); },
  toggleFavorite(id) {
    const saved = JSON.parse(localStorage.getItem('arcana-favoritos') || '[]');
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    localStorage.setItem('arcana-favoritos', JSON.stringify(next));
    return next.includes(id);
  },
  art(card) {
    return `<div class="card-art ${card.imagem ? 'has-image' : ''}" style="--card-accent:${card.cor || 'vermelho'}">${card.imagem ? `<img src="${card.imagem}" alt="Ilustração simbólica de ${card.nome}">` : ''}<span class="art-number">${card.numero}</span><span class="card-symbol">${card.simbolo || '✦'}</span><span class="art-caption">ARCANA · ${card.elemento}</span></div>`;
  },
  home(card, categoryNames) {
    const mount = document.querySelector('[data-daily-card]');
    if (!mount) return;
    mount.innerHTML = `<span class="daily-label">Atualizada às <span>08:00 BRT</span></span><div class="daily-card">${this.art(card)}<div class="card-info"><p class="card-kicker">${categoryNames[card.categoria] || card.categoria} · ${card.raridade}</p><h3>${card.nome}</h3><p>${card.titulo}</p></div></div>`;
  },
  detail(card, categoryNames, isRequested) {
    const mount = document.querySelector('#card-detail-content');
    if (!mount) return;
    document.querySelector('#daily-date').textContent = this.dateLabel();
    const favorite = this.isFavorite(card.id);
    const context = document.querySelector('#detail-context');
    if (context) context.textContent = isRequested ? 'Detalhe da carta' : 'Carta do dia';
    mount.innerHTML = `<div class="detail-layout">${this.art(card)}<div class="detail-copy"><p class="card-kicker">${categoryNames[card.categoria] || card.categoria} · ${card.raridade}</p><h1>${card.nome}</h1><p class="detail-title">${card.titulo}</p><button class="detail-favorite ${favorite ? 'is-favorite' : ''}" id="detail-favorite" aria-pressed="${favorite}">♡ <span>${favorite ? 'Guardada nos favoritos' : 'Guardar nos favoritos'}</span></button><div class="metadata-row"><span>Elemento<strong>${card.elemento}</strong></span><span>Registro<strong>Arcana ${card.numero}</strong></span></div><p class="detail-description">${card.descricao}</p><div class="detail-block"><h3>Significado</h3><p>${card.significado}</p></div><div class="detail-block"><h3>Origem</h3><p>${card.origem}</p></div><div class="detail-block"><h3>Atributos</h3><div class="tag-list">${card.atributos.map(item => `<span class="tag">${item}</span>`).join('')}</div></div><div class="detail-block"><h3>Palavras-chave</h3><div class="tag-list">${card.palavrasChave.map(item => `<span class="tag">#${item}</span>`).join('')}</div></div></div></div>`;
    document.querySelector('#detail-favorite').addEventListener('click', () => { const active = this.toggleFavorite(card.id); const button = document.querySelector('#detail-favorite'); button.classList.toggle('is-favorite', active); button.setAttribute('aria-pressed', String(active)); button.querySelector('span').textContent = active ? 'Guardada nos favoritos' : 'Guardar nos favoritos'; window.dispatchEvent(new Event('arcana:favorites-changed')); });
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const [cards, categoryNames] = await Promise.all([ARCANA.load(), ARCANA.loadCategories()]);
    const requestedId = new URLSearchParams(location.search).get('id');
    const card = cards.find(item => item.id === requestedId) || ARCANA.pick(cards);
    ARCANA.home(card, categoryNames);
    ARCANA.detail(card, categoryNames, Boolean(requestedId && cards.some(item => item.id === requestedId)));
  } catch (error) { console.error(error); }
});
