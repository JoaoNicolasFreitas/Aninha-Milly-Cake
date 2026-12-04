import {
  STORE_INFO,
  CATEGORIES,
  MENU_ITEMS,
  SIGNATURE_HIGHLIGHTS,
  DELIVERY_ZONES,
  ORDER_OPTIONS,
} from './catalog.js';
import {
  formatBRL,
  filterMenuItems,
  getStoreStatus,
  buildCustomOrderMessage,
  buildWhatsAppUrl,
} from './order.js';

const state = {
  category: 'todos',
  query: '',
};

function createPlaceholderNode(label) {
  const el = document.createElement('div');
  el.className = 'menu-thumb-placeholder';
  el.textContent = label;
  return el;
}

function attachSafeImage(img, fallbackLabel) {
  img.addEventListener('error', () => {
    const parent = img.parentElement;
    if (!parent) return;
    img.replaceWith(createPlaceholderNode(fallbackLabel));
  });
}

function renderStoreStatus() {
  const status = getStoreStatus(new Date());
  const pill = document.getElementById('store-status-pill');
  const text = document.getElementById('store-status-text');
  const heroHeadline = document.getElementById('hero-status-headline');
  const heroSub = document.getElementById('hero-status-sub');

  if (pill && text) {
    pill.classList.toggle('is-open', status.isOpen);
    text.textContent = status.isOpen ? 'Aberto até 19h' : status.detail;
  }
  if (heroHeadline && heroSub) {
    heroHeadline.textContent = `${status.label} — ${status.detail}`;
    heroSub.textContent = 'Ter–Sáb 13h às 19h, Dom 12h às 19h (Seg fechado)';
  }
}

function renderHighlights() {
  const container = document.getElementById('highlights-container');
  if (!container) return;

  const [featured, ...secondary] = SIGNATURE_HIGHLIGHTS;

  const createHighlightButton = (item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary btn-sm';
    btn.textContent = item.actionLabel;
    btn.addEventListener('click', () => {
      prefillOrderComposer(item.presetOrder);
    });
    return btn;
  };

  // Left dominant editorial card
  const featureEl = document.createElement('article');
  featureEl.className = 'highlight-feature';
  featureEl.innerHTML = `
    <div class="highlight-feature-media">
      <img src="${featured.image}" alt="${featured.title}" loading="lazy" />
    </div>
    <div class="highlight-body">
      <p class="highlight-subtitle">${featured.subtitle}</p>
      <h3>${featured.title}</h3>
      <p>${featured.description}</p>
    </div>
  `;
  const featureImg = featureEl.querySelector('img');
  attachSafeImage(featureImg, featured.title);
  featureImg.addEventListener('click', () =>
    openPreviewModal({
      title: featured.title,
      subtitle: featured.subtitle,
      description: featured.description,
      image: featured.image,
      ctaLabel: 'Encomendar no WhatsApp',
      ctaHref: buildWhatsAppUrl(
        STORE_INFO.whatsappPhone,
        buildCustomOrderMessage(featured.presetOrder)
      ),
    })
  );
  featureEl.querySelector('.highlight-body').append(createHighlightButton(featured));

  // Right stacked editorial stories
  const stackEl = document.createElement('div');
  stackEl.className = 'highlight-stack';

  for (const story of secondary) {
    const storyEl = document.createElement('article');
    storyEl.className = 'highlight-story';
    storyEl.innerHTML = `
      <div class="highlight-story-media">
        <img src="${story.image}" alt="${story.title}" loading="lazy" />
      </div>
      <div class="highlight-body">
        <p class="highlight-subtitle">${story.subtitle}</p>
        <h3>${story.title}</h3>
        <p>${story.description}</p>
      </div>
    `;
    const storyImg = storyEl.querySelector('img');
    attachSafeImage(storyImg, story.title);
    storyImg.addEventListener('click', () =>
      openPreviewModal({
        title: story.title,
        subtitle: story.subtitle,
        description: story.description,
        image: story.image,
        ctaLabel: 'Consultar no WhatsApp',
        ctaHref: buildWhatsAppUrl(
          STORE_INFO.whatsappPhone,
          buildCustomOrderMessage(story.presetOrder)
        ),
      })
    );
    storyEl.querySelector('.highlight-body').append(createHighlightButton(story));
    stackEl.append(storyEl);
  }

  container.replaceChildren(featureEl, stackEl);
}

function renderCategoryTabs() {
  const tabsEl = document.getElementById('category-tabs');
  if (!tabsEl) return;

  const buttons = CATEGORIES.map((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn';
    btn.textContent = cat.label;
    btn.dataset.category = cat.id;
    btn.setAttribute('aria-pressed', String(state.category === cat.id));
    btn.addEventListener('click', () => {
      state.category = cat.id;
      updateCategoryButtons();
      renderMenuItems();
    });
    return btn;
  });

  tabsEl.replaceChildren(...buttons);
}

function updateCategoryButtons() {
  document.querySelectorAll('#category-tabs .tab-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.category === state.category));
  });
}

function getCategoryLabel(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)?.label || 'Casa Rosa';
}

function renderMenuItems() {
  const grid = document.getElementById('menu-grid');
  const countEl = document.getElementById('menu-count');
  if (!grid || !countEl) return;

  const filtered = filterMenuItems(MENU_ITEMS, state.category, state.query);
  countEl.textContent =
    filtered.length === 1
      ? 'Mostrando 1 item do cardápio'
      : `Mostrando ${filtered.length} itens do cardápio`;

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'menu-empty';
    empty.innerHTML = `
      <p>Nenhum item encontrado para "${state.query}" nessa categoria.</p>
      <button type="button" class="btn btn-secondary btn-sm">Mostrar todo o cardápio</button>
    `;
    empty.querySelector('button').addEventListener('click', () => {
      state.category = 'todos';
      state.query = '';
      const searchInput = document.getElementById('menu-search-input');
      if (searchInput) searchInput.value = '';
      updateCategoryButtons();
      renderMenuItems();
    });
    grid.replaceChildren(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const item of filtered) {
    const row = document.createElement('article');
    row.className = 'menu-row';

    const thumb = document.createElement('div');
    thumb.className = 'menu-thumb';
    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.loading = 'lazy';
      attachSafeImage(img, getCategoryLabel(item.category));
      img.addEventListener('click', () =>
        openPreviewModal({
          title: item.name,
          subtitle: formatBRL(item.price),
          description: item.description,
          image: item.image,
          ctaLabel: 'Pedir no Yooga',
          ctaHref: STORE_INFO.yoogaUrl,
        })
      );
      thumb.append(img);
    } else {
      thumb.append(createPlaceholderNode(getCategoryLabel(item.category)));
    }

    const info = document.createElement('div');
    info.className = 'menu-info';
    info.innerHTML = `
      <div class="menu-info-top">
        <h3>${item.name}</h3>
        <span class="menu-price">${formatBRL(item.price)}</span>
      </div>
      <p class="menu-desc">${item.description}</p>
      <div class="menu-footer">
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
        <a class="menu-link" href="${STORE_INFO.yoogaUrl}" target="_blank" rel="noopener noreferrer">
          Pedir no Yooga
        </a>
      </div>
    `;

    row.append(thumb, info);
    fragment.append(row);
  }

  grid.replaceChildren(fragment);
}

function populateSelect(selectId, options) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.replaceChildren(
    ...options.map((opt) => {
      const el = document.createElement('option');
      el.value = opt;
      el.textContent = opt;
      return el;
    })
  );
}

function initOrderComposer() {
  const pillarsEl = document.getElementById('pillars-list');
  if (pillarsEl) {
    pillarsEl.replaceChildren(
      ...STORE_INFO.pillars.map((pillar) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${pillar.title}</strong><span>${pillar.detail}</span>`;
        return li;
      })
    );
  }

  populateSelect('order-type', ORDER_OPTIONS.types);
  populateSelect('order-size', ORDER_OPTIONS.sizes);
  populateSelect('order-flavor', ORDER_OPTIONS.flavors);
  populateSelect('order-delivery', ORDER_OPTIONS.deliveryModes);

  const dateInput = document.getElementById('order-date');
  if (dateInput) {
    const todayIso = new Date().toISOString().slice(0, 10);
    dateInput.min = todayIso;
  }

  const form = document.getElementById('order-composer-form');
  const copyBtn = document.getElementById('copy-message-btn');
  const feedbackEl = document.getElementById('copy-feedback');

  const updatePreview = () => {
    if (!form) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const message = buildCustomOrderMessage(data);
    const previewEl = document.getElementById('order-message-preview');
    const waBtn = document.getElementById('send-whatsapp-btn');

    if (previewEl) previewEl.textContent = message;
    if (waBtn) waBtn.href = buildWhatsAppUrl(STORE_INFO.whatsappPhone, message);
  };

  form?.addEventListener('input', updatePreview);
  form?.addEventListener('change', updatePreview);

  copyBtn?.addEventListener('click', async () => {
    const previewEl = document.getElementById('order-message-preview');
    if (!previewEl) return;
    try {
      await navigator.clipboard.writeText(previewEl.textContent || '');
      if (feedbackEl) feedbackEl.textContent = 'Mensagem copiada. Agora é só colar no WhatsApp.';
      setTimeout(() => {
        if (feedbackEl) feedbackEl.textContent = '';
      }, 3500);
    } catch {
      if (feedbackEl) feedbackEl.textContent = 'Selecione o texto acima ou use o botão do WhatsApp.';
    }
  });

  updatePreview();
}

function prefillOrderComposer(preset = {}) {
  const mapping = {
    'order-type': preset.type,
    'order-size': preset.size,
    'order-flavor': preset.flavor,
  };
  for (const [id, val] of Object.entries(mapping)) {
    const el = document.getElementById(id);
    if (el && val) el.value = val;
  }
  const form = document.getElementById('order-composer-form');
  form?.dispatchEvent(new Event('change', { bubbles: true }));
  document.getElementById('encomendas')?.scrollIntoView({ behavior: 'smooth' });
}

function renderScheduleAndZones() {
  const scheduleBody = document.getElementById('schedule-tbody');
  if (scheduleBody) {
    scheduleBody.replaceChildren(
      ...STORE_INFO.schedule.map((row) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${row.days}</td><td>${row.hours}</td>`;
        return tr;
      })
    );
  }

  const zonesBody = document.getElementById('zones-tbody');
  if (zonesBody) {
    zonesBody.replaceChildren(
      ...DELIVERY_ZONES.map((zone) => {
        const tr = document.createElement('tr');
        const feeText = zone.fee === 0 ? 'Grátis' : formatBRL(zone.fee);
        tr.innerHTML = `<td>${zone.area}<br /><small style="color:var(--taupe)">${zone.note}</small></td><td>${feeText}</td>`;
        return tr;
      })
    );
  }
}

let lastFocusedBeforeModal = null;

function openPreviewModal({ title, subtitle, description, image, ctaLabel, ctaHref }) {
  const modal = document.getElementById('preview-modal');
  if (!modal) return;
  lastFocusedBeforeModal = document.activeElement;

  const imgEl = document.getElementById('modal-image');
  imgEl.src = image;
  imgEl.alt = title;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-price').textContent = subtitle || '';
  document.getElementById('modal-desc').textContent = description || '';

  const ctaEl = document.getElementById('modal-cta');
  ctaEl.textContent = ctaLabel || 'Pedir no Yooga';
  ctaEl.href = ctaHref || STORE_INFO.yoogaUrl;

  modal.hidden = false;
  document.getElementById('modal-close')?.focus();
}

function closePreviewModal() {
  const modal = document.getElementById('preview-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (lastFocusedBeforeModal instanceof HTMLElement) {
    lastFocusedBeforeModal.focus();
  }
}

function initModalAndNav() {
  const modal = document.getElementById('preview-modal');
  document.getElementById('modal-close')?.addEventListener('click', closePreviewModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closePreviewModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePreviewModal();
  });

  const menuToggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  menuToggle?.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const searchInput = document.getElementById('menu-search-input');
  searchInput?.addEventListener('input', (event) => {
    state.query = event.target.value;
    renderMenuItems();
  });
}

// Initialize app
renderStoreStatus();
renderHighlights();
renderCategoryTabs();
renderMenuItems();
initOrderComposer();
renderScheduleAndZones();
initModalAndNav();
