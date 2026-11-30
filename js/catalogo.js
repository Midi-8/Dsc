/**
 * DSC — Domingos Silva & Cunha, Lda.
 * Catálogo de Produtos
 */

const DSC_PRODUCTS = [
  {
    id: 'banho-essencial',
    category: 'banho',
    categoryLabel: 'Toalhas de Banho',
    name: 'Toalhas de Banho Clássicas',
    subtitle: 'Felpo de algodão macio e absorvente para uso diário.',
    description: 'Toalhas de banho confecionadas com bainhas duplas cuidadas e toque equilibrado, preparadas para retalho, lar e coleções de marca própria.',
    image: '../assets/real_toalhas_empilhadas.jpg',
    use: 'Lar, Retalho e Marca Própria',
    finish: 'Bainha dupla · Etiquetagem à medida',
    custom: 'Cores, medidas, bordado e embalagem'
  },
  {
    id: 'banho-hotelaria',
    category: 'banho',
    categoryLabel: 'Toalhas de Banho',
    name: 'Linha Hotelaria',
    subtitle: 'Atoalhado encorpado desenvolvido para lavagens frequentes.',
    description: 'Concebida para responder às exigências de hotelaria e alojamento, unindo conforto no toque com costuras reforçadas e estabilidade dimensional.',
    image: '../assets/real_palete_toalhas.jpg',
    use: 'Hotelaria, Spas e Alojamento',
    finish: 'Costuras reforçadas · Alta durabilidade',
    custom: 'Personalização com logótipo ou etiqueta'
  },
  {
    id: 'banho-leve',
    category: 'banho',
    categoryLabel: 'Toalhas de Banho',
    name: 'Felpo Volumoso',
    subtitle: 'Toque leve e esponjoso com secagem prática.',
    description: 'Atoalhado de elevada suavidade para coleções residenciais e boutiques que privilegiam leveza, volume e apresentação discreta.',
    image: '../assets/real_corte_dsc.jpg',
    use: 'Boutiques e Uso Residencial',
    finish: 'Acabamento macio · Paleta neutra',
    custom: 'Conjuntos de rosto, mão, banho e lençol'
  },
  {
    id: 'roupao-spa',
    category: 'roupoes',
    categoryLabel: 'Roupões',
    name: 'Roupões de Banho',
    subtitle: 'Confeção cuidada em felpo ou ninho de abelha.',
    description: 'Roupões com gola xaile ou quimono, bolsos aplicados e cinto integrado, confecionados com atenção ao cair da peça e ao conforto.',
    image: '../assets/real_inspecao_fabrica.jpg',
    use: 'Lar, Spas e Hotelaria',
    finish: 'Gola xaile ou quimono · Costuras limpas',
    custom: 'Tamanhos S a XXL · Bordado opcional'
  },
  {
    id: 'praia-verao',
    category: 'praia',
    categoryLabel: 'Toalhas de Praia',
    name: 'Toalhas de Praia',
    subtitle: 'Texturas leves e resistentes para exterior e lazer.',
    description: 'Toalhas de praia pensadas para coleções sazonais e resorts, com dimensões generosas, secagem rápida e boa resistência ao uso exterior.',
    image: '../assets/real_carrinhos_toalhas.jpg',
    use: 'Praia, Piscina e Resorts',
    finish: 'Bainhas lisas ou franjas · Texturas caneladas',
    custom: 'Dimensões personalizadas · Marca própria'
  },
  {
    id: 'mesa-derivados',
    category: 'mesa',
    categoryLabel: 'Mesa & Derivados',
    name: 'Toalhas de Mesa & Derivados',
    subtitle: 'Têxteis de mesa e artigos derivados confecionados à medida.',
    description: 'Toalhas de mesa, guardanapos e artigos têxteis derivados com acabamento cuidado nos cantos e bainhas, adaptados a uso doméstico ou restauração.',
    image: '../assets/real_bobines_linhas.jpg',
    use: 'Lar, Decoração e Restauração',
    finish: 'Canto mitrado ou bainha fina',
    custom: 'Medidas especiais por encomenda'
  },
  {
    id: 'tapete-banho',
    category: 'banho',
    categoryLabel: 'Toalhas de Banho',
    name: 'Tapetes de Banho',
    subtitle: 'Complemento denso e estável coordenável com toalhas.',
    description: 'Tapetes de banho confecionados em coordenação com as linhas de banho, oferecendo boa absorção, pisada firme e fácil manutenção.',
    image: '../assets/real_linha_confecao.jpg',
    use: 'Lar e Hotelaria',
    finish: 'Moldura estruturada · Fácil manutenção',
    custom: 'Coordenável com linhas de banho DSC'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const filterBtns = document.querySelectorAll('[data-filter]');
  const modal = document.getElementById('product-modal');
  const modalClose = document.getElementById('modal-close');

  if (!grid) return;

  function renderProducts(category = 'all') {
    const items = category === 'all'
      ? DSC_PRODUCTS
      : DSC_PRODUCTS.filter(p => p.category === category);

    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? 'artigo' : 'artigos'}`;
    }

    grid.innerHTML = items.map(item => `
      <article class="group cursor-pointer" data-product-id="${item.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${item.name}">
        <div class="aspect-[4/5] media-frame mb-4">
          <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover">
        </div>
        <p class="text-[11px] uppercase tracking-[0.14em] text-dsc-muted mb-1">${item.categoryLabel}</p>
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="font-serif text-[26px] text-dsc-ink leading-snug group-hover:text-dsc-earth transition-colors">${item.name}</h2>
          <svg class="w-3.5 h-3.5 text-dsc-muted group-hover:text-dsc-ink group-hover:translate-x-1 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 16 16"><path stroke-linecap="square" stroke-width="1.25" d="M2 8h11m-4-4l4 4-4 4"/></svg>
        </div>
        <p class="text-[13px] text-dsc-muted font-light mt-1 leading-relaxed">${item.subtitle}</p>
      </article>
    `).join('');

    grid.querySelectorAll('[data-product-id]').forEach(card => {
      const open = () => {
        const prod = DSC_PRODUCTS.find(p => p.id === card.dataset.productId);
        if (prod) openModal(prod);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(product) {
    if (!modal) return;
    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-img').alt = product.name;
    document.getElementById('modal-cat').textContent = product.categoryLabel;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-desc').textContent = product.description;
    document.getElementById('modal-use').textContent = product.use;
    document.getElementById('modal-finish').textContent = product.finish;
    document.getElementById('modal-custom').textContent = product.custom;
    document.getElementById('modal-cta').href = `contactos.html?produto=${encodeURIComponent(product.name)}`;

    modal.classList.remove('is-hidden');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('is-hidden');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  function setActiveFilter(cat) {
    filterBtns.forEach(btn => {
      const active = btn.dataset.filter === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderProducts(cat);
  }

  filterBtns.forEach(btn => btn.addEventListener('click', () => setActiveFilter(btn.dataset.filter)));

  const urlCat = new URLSearchParams(window.location.search).get('cat');
  const validCats = ['all', 'banho', 'roupoes', 'praia', 'mesa'];
  setActiveFilter(validCats.includes(urlCat) ? urlCat : 'all');
});
