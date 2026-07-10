/* ═══════════════════════════════════════════════════════════
   SYLVIA IBENEME — Portfolio App
   Full CMS via localStorage. Admin mode via passphrase.
   Components: Drag-scroll carousel + Morph transition
   Palette: Black & White
   ═══════════════════════════════════════════════════════════ */
'use strict';

/* ─── CONFIG ─── */
const ADMIN_PASS  = 'sylvia2025';
const STORAGE_KEY = 'sylvia_portfolio_v1';

/* ─── STATE ─── */
let state = {
  isAdmin: false,
  activeCatFilter: 'all',
  data: null,
};

/* ─── DEFAULT DATA ─── */
const DEFAULT_DATA = {
  categories: [
    { id: 'art',     name: 'Visual Art',    desc: 'Paintings, mixed media, and visual explorations.',        emoji: '🎨', order: 0 },
    { id: 'books',   name: 'Books',         desc: 'Novels, novellas, and published long-form writing.',      emoji: '📖', order: 1 },
    { id: 'writing', name: 'Writing',       desc: 'Essays, short stories, poetry, and literary journalism.', emoji: '✍️', order: 2 },
  ],
  works: [
    { id: 'w1', catId: 'art',     title: 'What Water Remembers',   type: 'Oil on Canvas', year: '2023', desc: 'A large-scale oil painting exploring the memory of rivers and the bodies they carry. Exhibited at Terra Kulture, Lagos.', link: '', imgData: '', ratio: 'portrait' },
    { id: 'w2', catId: 'art',     title: 'The Weight of Blue',     type: 'Acrylic on Board', year: '2022', desc: 'A meditation on grief and the specific colour of absence. Part of the "Interior Weather" series.', link: '', imgData: '', ratio: '' },
    { id: 'w3', catId: 'art',     title: 'Market Day, Onitsha',    type: 'Mixed Media', year: '2021', desc: 'Collage and oil on canvas capturing the kinetic energy of a market morning.', link: '', imgData: '', ratio: 'wide' },
    { id: 'w4', catId: 'books',   title: 'Between Two Rains',      type: 'Novel', year: '2023', desc: 'A debut novel about three women navigating love, inheritance, and belonging across two continents. Longlisted for the NLNG Literary Prize.', link: 'https://example.com', imgData: '', ratio: 'portrait' },
    { id: 'w5', catId: 'books',   title: 'The Quiet Cartography',  type: 'Short Story Collection', year: '2021', desc: 'Eleven stories charting the interior geography of women who leave and women who stay.', link: 'https://example.com', imgData: '', ratio: 'portrait' },
    { id: 'w6', catId: 'books',   title: 'Night Market Liturgies', type: 'Poetry Collection', year: '2020', desc: 'Poems rooted in sound, smell, and the sacred ordinary of Nigerian street life.', link: 'https://example.com', imgData: '', ratio: 'portrait' },
    { id: 'w7', catId: 'writing', title: 'On Belonging Nowhere and Everywhere', type: 'Personal Essay', year: '2024', desc: 'Published in Lolwe Magazine. A meditation on dual identities and the particular exhaustion of always explaining yourself.', link: 'https://lolwe.org', imgData: '', ratio: '' },
    { id: 'w8', catId: 'writing', title: 'The Politics of the Lagos Danfo',     type: 'Literary Journalism', year: '2023', desc: 'Published in The Republic. How public transit reveals everything about power, class, and who a city is actually built for.', link: 'https://republic.com.ng', imgData: '', ratio: 'wide' },
    { id: 'w9', catId: 'writing', title: 'Mothers Who Leave',                   type: 'Short Story', year: '2022', desc: 'Published in Ake Review. A story about a daughter who cannot forgive and a mother who stopped asking for forgiveness.', link: '', imgData: '', ratio: '' },
  ],
  workExp: [
    { id: 'e1', role: 'Artist-in-Residence', org: 'Terra Kulture Arena, Lagos', year: '2022 – 2023', desc: 'Produced a body of work exploring water memory and postcolonial domesticity. Culminated in a solo exhibition.' },
    { id: 'e2', role: 'Contributing Editor', org: 'Ake Review', year: '2021 – Present', desc: 'Commissioning and editing literary fiction and essays from writers across sub-Saharan Africa.' },
    { id: 'e3', role: 'Creative Writing Facilitator', org: 'Farafina Workshop, Lagos', year: '2019 – 2022', desc: 'Led annual workshops in fiction and personal essay for emerging Nigerian writers.' },
    { id: 'e4', role: 'Staff Writer', org: 'The Republic Magazine', year: '2018 – 2020', desc: 'Longform feature writing on culture, politics, and urban life in Nigeria.' },
  ],
  eduExp: [
    { id: 'ed1', role: 'MFA Creative Writing', org: 'University of East Anglia, UK', year: '2016 – 2018', desc: 'Specialisation in literary fiction. Thesis novel awarded distinction.' },
    { id: 'ed2', role: 'BA Fine Art & English', org: 'University of Lagos', year: '2011 – 2015', desc: 'Double honours. Graduated top of cohort. Recipient of the Vice-Chancellor\'s Prize for Creative Achievement.' },
    { id: 'ed3', role: 'Secondary School Certificate', org: 'Queens College, Lagos', year: '2005 – 2011', desc: 'Art, Literature, and Languages. School prefect and editor of the school magazine.' },
  ],
  hobbies: [
    { id: 'h1', emoji: '📷', name: 'Film Photography', desc: 'Shooting Lagos street life on 35mm — the grain is the truth.' },
    { id: 'h2', emoji: '🎵', name: 'Vinyl Collection', desc: 'Afrobeat, highlife, and old-school R&B. The ritual of choosing the record is half the point.' },
    { id: 'h3', emoji: '🍳', name: 'Cooking', desc: 'Experimenting with Nigerian ingredients in non-traditional formats. Food as creative writing.' },
    { id: 'h4', emoji: '🌿', name: 'Urban Gardening', desc: 'A small rooftop garden in Lekki. Growing herbs and refusing to accept that Lagos doesn\'t have seasons.' },
    { id: 'h5', emoji: '📚', name: 'Reading', desc: 'Averaging three books a month. The library is her truest room.' },
    { id: 'h6', emoji: '🚶', name: 'Walking the City', desc: 'Long, purposeful walks through different Lagos neighbourhoods. Research disguised as rest.' },
    { id: 'h7', emoji: '✏️', name: 'Sketching', desc: 'Pocket sketchbooks everywhere. Fast drawings of hands, faces, and windows.' },
    { id: 'h8', emoji: '🎬', name: 'Cinema', desc: 'Nollywood, European arthouse, and anything that takes its time. The slow burn wins every time.' },
  ],
  about: {
    p1: 'Sylvia Ibeneme is a Lagos-based artist, author, and writer whose work moves freely between the visual and the literary. She paints with the precision of a poet and writes with the textures of an artist — her creative practice is one continuous act of translation.',
    quote: '"The canvas and the page are the same surface. I am always painting with words, writing with colour."',
    p2: 'Her books explore identity, belonging, and the interior lives of African women navigating modernity. Her visual art — oil, acrylic, and mixed media — has been exhibited across Lagos and internationally. Her essays and fiction have appeared in literary journals and anthologies across the continent.',
  },
  profileImg: '',
};

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
function init() {
  loadData();
  checkAdminURL();
  setupScrollEffects();
  setupNavigation();
  setupInkStrokes();
  renderAll();
  setupEventListeners();
  setupCarouselDrag();
}

/* ─── Data persistence ─── */
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    state.data = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch (e) {
    state.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data)); }
  catch(e) { toast('Storage full — some images may not save.', 'error'); }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/* ─── Admin auth ─── */
function checkAdminURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('admin') === 'true') {
    if (sessionStorage.getItem('sylvia_admin') === '1') {
      activateAdmin();
    } else {
      setTimeout(() => openModal('login-modal'), 400);
    }
  }
}

function attemptLogin() {
  const val = document.getElementById('admin-pass').value;
  if (val === ADMIN_PASS) {
    sessionStorage.setItem('sylvia_admin', '1');
    closeModal('login-modal');
    activateAdmin();
    toast('Admin mode activated. Welcome, Sylvia.', 'success');
  } else {
    document.getElementById('login-error').classList.add('visible');
    document.getElementById('admin-pass').value = '';
    document.getElementById('admin-pass').focus();
    setTimeout(() => document.getElementById('login-error').classList.remove('visible'), 3000);
  }
}

function activateAdmin() {
  state.isAdmin = true;
  document.body.classList.add('admin-mode');
  document.querySelectorAll('.admin-about-edit, .admin-exp-controls, .admin-hobbies-controls, .admin-upload-row, .admin-carousel-controls').forEach(el => el.style.display = 'flex');
  renderCarousel();
}

function adminLogout() {
  sessionStorage.removeItem('sylvia_admin');
  state.isAdmin = false;
  document.body.classList.remove('admin-mode');
  document.querySelectorAll('.admin-about-edit, .admin-exp-controls, .admin-hobbies-controls, .admin-upload-row, .admin-carousel-controls').forEach(el => el.style.display = 'none');
  const url = new URL(window.location.href);
  url.searchParams.delete('admin');
  window.history.replaceState({}, '', url);
  toast('Exited admin mode.', '');
  renderCarousel();
}

/* ═══════════════════════════════════════
   RENDER
═══════════════════════════════════════ */
function renderAll() {
  renderAbout();
  renderHeroTags();
  renderCarouselCatTabs();
  renderCarousel();
  renderExperience();
  renderHobbies();
  renderProfileImg();
}

/* ─── About ─── */
function renderAbout() {
  const a = state.data.about;
  document.getElementById('about-body').innerHTML = `
    <p>${a.p1}</p>
    <blockquote class="about-quote" id="about-quote">${a.quote}</blockquote>
    <p>${a.p2}</p>`;
}

/* ─── Hero tags ─── */
function renderHeroTags() {
  const tagsEl = document.getElementById('hero-tags');
  tagsEl.innerHTML = '<span class="hero-tag" data-filter="all">All Work</span>';
  state.data.categories.forEach(c => {
    const t = document.createElement('span');
    t.className = 'hero-tag'; t.dataset.filter = c.id;
    t.textContent = `${c.emoji || ''} ${c.name}`.trim();
    t.onclick = () => {
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => filterCarousel(c.id), 600);
    };
    tagsEl.appendChild(t);
  });
  const cats = state.data.categories.map(c => c.name);
  const items = [...cats, 'Lagos, Nigeria', 'Visual Art', 'Literature', 'Storytelling', ...cats, 'Lagos, Nigeria', 'Visual Art', 'Literature', 'Storytelling'];
  ['marquee-items-1', 'marquee-items-2'].forEach(id => {
    document.getElementById(id).innerHTML = items.map(t => `<span>${t}</span>`).join('');
  });
}

/* ─── Carousel category tabs ─── */
function renderCarouselCatTabs() {
  const tabs = document.getElementById('carousel-cat-tabs');
  tabs.querySelectorAll('.carousel-cat-tab:not([data-cat="all"])').forEach(t => t.remove());
  const addBtn = tabs.querySelector('.carousel-cat-add');

  state.data.categories.sort((a,b) => a.order - b.order).forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'carousel-cat-tab';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('data-cat', cat.id);
    btn.setAttribute('aria-selected', state.activeCatFilter === cat.id ? 'true' : 'false');
    btn.textContent = `${cat.emoji || ''} ${cat.name}`.trim();
    btn.onclick = () => filterCarousel(cat.id);
    if (state.activeCatFilter === cat.id) btn.classList.add('active');
    tabs.insertBefore(btn, addBtn);
  });

  const allTab = tabs.querySelector('[data-cat="all"]');
  if (allTab) {
    allTab.classList.toggle('active', state.activeCatFilter === 'all');
    allTab.setAttribute('aria-selected', state.activeCatFilter === 'all' ? 'true' : 'false');
  }

  if (!addBtn) {
    const newAddBtn = document.createElement('button');
    newAddBtn.className = 'carousel-cat-add';
    newAddBtn.title = 'Add new category';
    newAddBtn.setAttribute('aria-label', 'Add category');
    newAddBtn.textContent = '＋';
    newAddBtn.onclick = openAddCategory;
    tabs.appendChild(newAddBtn);
  }
}

function filterCarousel(catId) {
  state.activeCatFilter = catId;
  document.querySelectorAll('.carousel-cat-tab').forEach(tab => {
    const isActive = tab.dataset.cat === catId;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  resetMorphState();
  renderCarousel();
}

/* ═══════════════════════════════════════
   DRAG-SCROLL CAROUSEL
═══════════════════════════════════════ */
function getFilteredWorks() {
  if (state.activeCatFilter === 'all') return [...state.data.works];
  return state.data.works.filter(w => w.catId === state.activeCatFilter);
}

function getCatForWork(work) {
  return state.data.categories.find(c => c.id === work.catId);
}

function renderCarousel() {
  const container = document.getElementById('carouselContainer');
  if (!container) return;

  container.innerHTML = '';
  const works = getFilteredWorks();

  if (works.length === 0) {
    container.innerHTML = '<div class="carousel-empty">No works in this category yet.</div>';
    container.style.cursor = 'default';
    return;
  }

  container.style.cursor = 'grab';

  works.forEach((w) => {
    const cat = getCatForWork(w);
    const card = document.createElement('div');
    card.className = 'carousel-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View: ${w.title}`);
    card.dataset.workId = w.id;

    const imgHtml = w.imgData
      ? `<img src="${w.imgData}" alt="${w.title}" loading="lazy">`
      : `<div class="card-img-placeholder">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
           <span>${w.type || 'Artwork'}</span>
         </div>`;

    card.innerHTML = `
      <div class="card-img-wrap">${imgHtml}</div>
      <div class="card-overlay">
        <div class="card-type">${cat ? cat.name : w.type || ''}</div>
        <div class="card-title">${w.title}</div>
        <div class="card-meta">${w.year || ''}</div>
      </div>
      <div class="card-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
      </div>
      <div class="card-admin-overlay">
        <button class="card-admin-btn edit" title="Edit" data-action="edit" data-work-id="${w.id}" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
        <button class="card-admin-btn del" title="Delete" data-action="delete" data-work-id="${w.id}" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
        </button>
      </div>`;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-admin-btn')) return;
      if (card.dataset.wasDragged === 'true') {
        card.dataset.wasDragged = 'false';
        return;
      }
      openMorphDetail(w, card);
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('.card-admin-btn')) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMorphDetail(w, card); }
    });

    card.querySelector('[data-action="edit"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditWork(w.id);
    });
    card.querySelector('[data-action="delete"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      confirmDeleteWork(w.id);
    });

    container.appendChild(card);
  });

  setTimeout(() => {
    if (container.scrollLeft < 50 && works.length > 1) {
      container.scrollBy({ left: 200, behavior: 'smooth' });
    }
  }, 1200);
}

function setupCarouselDrag() {
  const container = document.getElementById('carouselContainer');
  if (!container) return;

  let isDragging = false;
  let startX, scrollLeft;

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    container.style.cursor = 'grabbing';
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    if (container) container.style.cursor = 'grab';
  });

  container.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 2;
    container.scrollLeft = scrollLeft - walk;
    if (Math.abs(walk) > 5) {
      container.querySelectorAll('.carousel-card').forEach(c => c.dataset.wasDragged = 'true');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (document.getElementById('morphDetail')?.classList.contains('active')) return;
    if (document.querySelector('.modal-overlay.open')) return;
    if (e.key === 'ArrowRight') container.scrollBy({ left: 400, behavior: 'smooth' });
    if (e.key === 'ArrowLeft') container.scrollBy({ left: -400, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════
   MORPH TRANSITION
═══════════════════════════════════════ */
let morphOpenIndex = null;
let morphCloneEl = null;
let morphOpenWork = null;

function openMorphDetail(work, cardEl) {
  if (morphOpenIndex !== null) return;

  const detail = document.getElementById('morphDetail');
  const heroSlot = document.getElementById('morphHeroSlot');
  const backBtn = document.getElementById('morphBack');
  const detailText = document.getElementById('morphDetailText');

  morphOpenWork = work;

  const imgWrap = cardEl.querySelector('.card-img-wrap');
  const startRect = imgWrap.getBoundingClientRect();

  morphCloneEl = document.createElement('div');
  morphCloneEl.className = 'morph-clone';
  morphCloneEl.innerHTML = work.imgData
    ? `<img class="clone-img" src="${work.imgData}" alt="${work.title}">`
    : '';
  morphCloneEl.style.top = startRect.top + 'px';
  morphCloneEl.style.left = startRect.left + 'px';
  morphCloneEl.style.width = startRect.width + 'px';
  morphCloneEl.style.height = startRect.height + 'px';
  if (!work.imgData) {
    morphCloneEl.style.background = 'var(--black-alt)';
  }
  document.body.appendChild(morphCloneEl);

  detail.classList.add('active');
  detail.style.transition = 'opacity 1ms';
  detail.style.opacity = '1';
  document.body.style.overflow = 'hidden';

  heroSlot.style.visibility = 'hidden';

  const cat = getCatForWork(work);
  document.getElementById('morphEyebrow').textContent = `${work.year || ''} — ${cat ? cat.name : work.type || ''}`;
  document.getElementById('morphTitle').textContent = work.title;
  document.getElementById('morphRole').textContent = work.type || '';
  document.getElementById('morphDesc').textContent = work.desc || '';

  const visitLink = document.getElementById('morphVisit');
  if (work.link) {
    visitLink.href = work.link;
    visitLink.style.display = 'inline-flex';
  } else {
    visitLink.style.display = 'none';
  }

  const adminActions = document.getElementById('morphAdminActions');
  if (state.isAdmin) {
    adminActions.style.display = 'flex';
    document.getElementById('morphEditBtn').onclick = () => {
      closeMorphDetail();
      setTimeout(() => openEditWork(work.id), 400);
    };
    document.getElementById('morphDeleteBtn').onclick = () => {
      closeMorphDetail();
      setTimeout(() => confirmDeleteWork(work.id), 400);
    };
  } else {
    adminActions.style.display = 'none';
  }

  requestAnimationFrame(() => {
    const endRect = heroSlot.getBoundingClientRect();
    morphCloneEl.style.transition = `top var(--morph-dur) var(--morph-ease), left var(--morph-dur) var(--morph-ease), width var(--morph-dur) var(--morph-ease), height var(--morph-dur) var(--morph-ease), border-radius var(--morph-dur) var(--morph-ease)`;
    morphCloneEl.style.top = endRect.top + 'px';
    morphCloneEl.style.left = endRect.left + 'px';
    morphCloneEl.style.width = endRect.width + 'px';
    morphCloneEl.style.height = endRect.height + 'px';
  });

  backBtn.style.transition = 'none';
  backBtn.style.opacity = '0';
  backBtn.style.transform = 'translateY(-6px)';
  detailText.style.transition = 'none';
  detailText.style.opacity = '0';
  detailText.style.transform = 'translateY(14px)';

  setTimeout(() => {
    heroSlot.style.visibility = 'visible';
    if (work.imgData) {
      heroSlot.innerHTML = `<img src="${work.imgData}" alt="${work.title}" style="width:100%;height:100%;object-fit:cover;">`;
    } else {
      heroSlot.innerHTML = '';
      heroSlot.style.background = 'var(--black-alt)';
    }

    if (morphCloneEl) { morphCloneEl.remove(); morphCloneEl = null; }

    backBtn.style.transition = 'opacity 380ms ease, color 200ms ease, transform 420ms ease';
    backBtn.style.opacity = '1';
    backBtn.style.transform = 'translateY(0)';

    detailText.style.transition = 'opacity 520ms var(--morph-ease), transform 620ms var(--morph-ease)';
    detailText.style.opacity = '1';
    detailText.style.transform = 'translateY(0)';
  }, 700);
}

function closeMorphDetail() {
  if (!morphOpenWork) return;

  const detail = document.getElementById('morphDetail');
  const backBtn = document.getElementById('morphBack');
  const detailText = document.getElementById('morphDetailText');
  const heroSlot = document.getElementById('morphHeroSlot');
  const work = morphOpenWork;

  const container = document.getElementById('carouselContainer');
  const cardEl = container?.querySelector(`[data-work-id="${work.id}"]`);
  if (!cardEl) { finishClose(); return; }

  const imgWrap = cardEl.querySelector('.card-img-wrap');
  const endRect = imgWrap.getBoundingClientRect();
  const startRect = heroSlot.getBoundingClientRect();

  backBtn.style.opacity = '0';
  backBtn.style.transform = 'translateY(-6px)';
  detailText.style.opacity = '0';
  detailText.style.transform = 'translateY(14px)';
  heroSlot.style.visibility = 'hidden';

  morphCloneEl = document.createElement('div');
  morphCloneEl.className = 'morph-clone';
  morphCloneEl.innerHTML = work.imgData
    ? `<img class="clone-img" src="${work.imgData}" alt="${work.title}">`
    : '';
  morphCloneEl.style.top = startRect.top + 'px';
  morphCloneEl.style.left = startRect.left + 'px';
  morphCloneEl.style.width = startRect.width + 'px';
  morphCloneEl.style.height = startRect.height + 'px';
  if (!work.imgData) {
    morphCloneEl.style.background = 'var(--black-alt)';
  }
  document.body.appendChild(morphCloneEl);

  detail.style.opacity = '0';

  requestAnimationFrame(() => {
    morphCloneEl.style.transition = `top var(--morph-dur) var(--morph-ease), left var(--morph-dur) var(--morph-ease), width var(--morph-dur) var(--morph-ease), height var(--morph-dur) var(--morph-ease)`;
    morphCloneEl.style.top = endRect.top + 'px';
    morphCloneEl.style.left = endRect.left + 'px';
    morphCloneEl.style.width = endRect.width + 'px';
    morphCloneEl.style.height = endRect.height + 'px';
  });

  setTimeout(() => { finishClose(); }, 700);
}

function finishClose() {
  const detail = document.getElementById('morphDetail');
  detail.classList.remove('active');
  detail.style.opacity = '0';
  document.body.style.overflow = '';
  if (morphCloneEl) { morphCloneEl.remove(); morphCloneEl = null; }
  morphOpenIndex = null;
  morphOpenWork = null;
  const heroSlot = document.getElementById('morphHeroSlot');
  if (heroSlot) { heroSlot.style.visibility = 'visible'; heroSlot.style.background = ''; heroSlot.innerHTML = ''; }
}

function resetMorphState() {
  if (morphOpenIndex !== null || morphOpenWork) {
    finishClose();
  }
}

/* ═══════════════════════════════════════
   EXPERIENCE
═══════════════════════════════════════ */
function renderExperience() {
  renderTimeline('work-timeline', state.data.workExp);
  renderTimeline('edu-timeline', state.data.eduExp);
}

function renderTimeline(elId, items) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = '';
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.innerHTML = `
      <div class="timeline-year">${item.year || ''}</div>
      <div class="timeline-role">${item.role}</div>
      <div class="timeline-org">${item.org}</div>
      ${item.desc ? `<div class="timeline-desc">${item.desc}</div>` : ''}
      ${state.isAdmin ? `<div style="display:flex;gap:8px;margin-top:10px;">
        <button class="btn btn-outline btn-sm" onclick="openEditExp('${item.id}','${elId==='work-timeline'?'work':'edu'}')" type="button">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="confirmDeleteExp('${item.id}','${elId==='work-timeline'?'work':'edu'}')" type="button">Delete</button>
      </div>` : ''}`;
    el.appendChild(div);
  });
}

/* ─── Hobbies ─── */
function renderHobbies() {
  const grid = document.getElementById('hobbies-grid');
  grid.innerHTML = '';
  state.data.hobbies.forEach(h => {
    const card = document.createElement('div');
    card.className = 'hobby-card';
    card.innerHTML = `
      <div class="hobby-icon">${h.emoji || '✨'}</div>
      <div class="hobby-name">${h.name}</div>
      <div class="hobby-desc">${h.desc || ''}</div>
      ${state.isAdmin ? `<div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn btn-outline btn-sm" onclick="openEditHobby('${h.id}')" type="button" style="color:var(--black);border-color:rgba(0,0,0,.2);">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="confirmDeleteHobby('${h.id}')" type="button">Delete</button>
      </div>` : ''}`;
    grid.appendChild(card);
  });
}

/* ─── Profile image ─── */
function renderProfileImg() {
  const img = document.getElementById('hero-img');
  const placeholder = document.getElementById('hero-placeholder');
  if (state.data.profileImg) {
    img.src = state.data.profileImg;
    img.classList.add('loaded');
    placeholder.style.display = 'none';
  }
  const input = document.getElementById('hero-photo-input');
  input?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { toast('Image too large (max 4MB)', 'error'); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      state.data.profileImg = ev.target.result;
      saveData();
      renderProfileImg();
      toast('Profile photo updated!', 'success');
    };
    reader.readAsDataURL(file);
  });
}

/* ═══════════════════════════════════════
   MODALS
═══════════════════════════════════════ */
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => el.querySelector('input, textarea, button:not(.modal-close)')?.focus(), 60);
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal-overlay.open, .morph-detail.active')) document.body.style.overflow = '';
}

/* ─── Category CRUD ─── */
function openAddCategory() {
  document.getElementById('cat-modal-title').textContent = 'New Category';
  document.getElementById('cat-name-input').value = '';
  document.getElementById('cat-desc-input').value = '';
  document.getElementById('cat-emoji-input').value = '';
  document.getElementById('cat-edit-id').value = '';
  openModal('cat-modal');
}

function openEditCategory(id) {
  const cat = state.data.categories.find(c => c.id === id);
  if (!cat) return;
  document.getElementById('cat-modal-title').textContent = 'Edit Category';
  document.getElementById('cat-name-input').value = cat.name;
  document.getElementById('cat-desc-input').value = cat.desc || '';
  document.getElementById('cat-emoji-input').value = cat.emoji || '';
  document.getElementById('cat-edit-id').value = cat.id;
  openModal('cat-modal');
}

function saveCategory() {
  const name = document.getElementById('cat-name-input').value.trim();
  if (!name) { toast('Category name is required', 'error'); return; }
  const editId = document.getElementById('cat-edit-id').value;
  const cat = {
    name,
    desc: document.getElementById('cat-desc-input').value.trim(),
    emoji: document.getElementById('cat-emoji-input').value.trim(),
  };
  if (editId) {
    const idx = state.data.categories.findIndex(c => c.id === editId);
    if (idx !== -1) Object.assign(state.data.categories[idx], cat);
    toast(`Category "${name}" updated.`, 'success');
  } else {
    const newCat = { id: uid(), order: state.data.categories.length, ...cat };
    state.data.categories.push(newCat);
    toast(`Category "${name}" created.`, 'success');
  }
  saveData();
  closeModal('cat-modal');
  renderHeroTags();
  renderCarouselCatTabs();
  renderCarousel();
}

function confirmDeleteCategory(id) {
  const cat = state.data.categories.find(c => c.id === id);
  document.getElementById('confirm-msg').textContent = `Delete category "${cat?.name}"? All ${state.data.works.filter(w=>w.catId===id).length} works in it will also be deleted.`;
  document.getElementById('confirm-yes-btn').onclick = () => {
    state.data.categories = state.data.categories.filter(c => c.id !== id);
    state.data.works = state.data.works.filter(w => w.catId !== id);
    if (state.activeCatFilter === id) state.activeCatFilter = 'all';
    saveData(); closeModal('confirm-modal');
    resetMorphState();
    renderHeroTags(); renderCarouselCatTabs(); renderCarousel();
    toast('Category deleted.', '');
  };
  openModal('confirm-modal');
}

/* ─── Work CRUD ─── */
function openAddWork(catId) {
  document.getElementById('work-modal-title').textContent = 'Add Work';
  ['work-title-input','work-year-input','work-type-input','work-desc-input','work-link-input'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('work-ratio-input').value = '';
  document.getElementById('work-edit-id').value = '';

  const catSelect = document.getElementById('work-cat-select');
  catSelect.innerHTML = '';
  state.data.categories.sort((a,b)=>a.order-b.order).forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.emoji || ''} ${c.name}`.trim();
    if (c.id === (catId || state.activeCatFilter)) opt.selected = true;
    catSelect.appendChild(opt);
  });
  openModal('work-modal');
}

function openEditWork(id) {
  const w = state.data.works.find(w => w.id === id);
  if (!w) return;
  document.getElementById('work-modal-title').textContent = 'Edit Work';
  document.getElementById('work-title-input').value = w.title;
  document.getElementById('work-year-input').value = w.year || '';
  document.getElementById('work-type-input').value = w.type || '';
  document.getElementById('work-desc-input').value = w.desc || '';
  document.getElementById('work-link-input').value = w.link || '';
  document.getElementById('work-ratio-input').value = w.ratio || '';
  document.getElementById('work-edit-id').value = w.id;

  const catSelect = document.getElementById('work-cat-select');
  catSelect.innerHTML = '';
  state.data.categories.sort((a,b)=>a.order-b.order).forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.emoji || ''} ${c.name}`.trim();
    if (c.id === w.catId) opt.selected = true;
    catSelect.appendChild(opt);
  });
  openModal('work-modal');
}

function saveWork() {
  const title = document.getElementById('work-title-input').value.trim();
  if (!title) { toast('Title is required', 'error'); return; }
  const editId = document.getElementById('work-edit-id').value;
  const catId  = document.getElementById('work-cat-select').value || state.data.categories[0]?.id;
  if (!catId) { toast('Please select a category', 'error'); return; }

  const processImg = (existingData) => new Promise(resolve => {
    const file = document.getElementById('work-img-input').files[0];
    if (!file) { resolve(existingData || ''); return; }
    if (file.size > 4 * 1024 * 1024) { toast('Image too large (max 4MB)', 'error'); resolve(existingData || ''); return; }
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.readAsDataURL(file);
  });

  const existing = editId ? state.data.works.find(w => w.id === editId) : null;
  processImg(existing?.imgData).then(imgData => {
    const work = {
      title,
      year:  document.getElementById('work-year-input').value.trim(),
      type:  document.getElementById('work-type-input').value.trim(),
      desc:  document.getElementById('work-desc-input').value.trim(),
      link:  document.getElementById('work-link-input').value.trim(),
      ratio: document.getElementById('work-ratio-input').value,
      imgData,
      catId,
    };
    if (editId) {
      const idx = state.data.works.findIndex(w => w.id === editId);
      if (idx !== -1) Object.assign(state.data.works[idx], work);
      toast(`"${title}" updated.`, 'success');
    } else {
      state.data.works.push({ id: uid(), ...work });
      toast(`"${title}" added.`, 'success');
    }
    saveData(); closeModal('work-modal');
    resetMorphState();
    renderCarousel();
  });
}

function confirmDeleteWork(id) {
  const w = state.data.works.find(w => w.id === id);
  document.getElementById('confirm-msg').textContent = `Delete "${w?.title}"? This cannot be undone.`;
  document.getElementById('confirm-yes-btn').onclick = () => {
    state.data.works = state.data.works.filter(w => w.id !== id);
    saveData(); closeModal('confirm-modal');
    resetMorphState();
    renderCarousel();
    toast('Work deleted.', '');
  };
  openModal('confirm-modal');
}

/* ─── Experience CRUD ─── */
function openAddExp(type) {
  document.getElementById('exp-modal-title').textContent = type === 'work' ? 'Add Work Experience' : 'Add Education';
  ['exp-role-input','exp-org-input','exp-year-input','exp-desc-input'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('exp-type-hidden').value = type;
  document.getElementById('exp-edit-id').value = '';
  openModal('exp-modal');
}

function openEditExp(id, type) {
  const arr = type === 'work' ? state.data.workExp : state.data.eduExp;
  const item = arr.find(i => i.id === id);
  if (!item) return;
  document.getElementById('exp-modal-title').textContent = type === 'work' ? 'Edit Work Experience' : 'Edit Education';
  document.getElementById('exp-role-input').value = item.role;
  document.getElementById('exp-org-input').value = item.org;
  document.getElementById('exp-year-input').value = item.year || '';
  document.getElementById('exp-desc-input').value = item.desc || '';
  document.getElementById('exp-type-hidden').value = type;
  document.getElementById('exp-edit-id').value = id;
  openModal('exp-modal');
}

function saveExp() {
  const role = document.getElementById('exp-role-input').value.trim();
  const org  = document.getElementById('exp-org-input').value.trim();
  if (!role || !org) { toast('Role and organisation are required', 'error'); return; }
  const type   = document.getElementById('exp-type-hidden').value;
  const editId = document.getElementById('exp-edit-id').value;
  const arr    = type === 'work' ? state.data.workExp : state.data.eduExp;
  const item = { role, org, year: document.getElementById('exp-year-input').value.trim(), desc: document.getElementById('exp-desc-input').value.trim() };
  if (editId) {
    const idx = arr.findIndex(i => i.id === editId);
    if (idx !== -1) Object.assign(arr[idx], item);
    toast('Updated.', 'success');
  } else {
    arr.unshift({ id: uid(), ...item });
    toast('Added.', 'success');
  }
  saveData(); closeModal('exp-modal'); renderExperience();
}

function confirmDeleteExp(id, type) {
  const arr  = type === 'work' ? state.data.workExp : state.data.eduExp;
  const item = arr.find(i => i.id === id);
  document.getElementById('confirm-msg').textContent = `Delete "${item?.role} at ${item?.org}"?`;
  document.getElementById('confirm-yes-btn').onclick = () => {
    if (type === 'work') state.data.workExp = state.data.workExp.filter(i => i.id !== id);
    else state.data.eduExp = state.data.eduExp.filter(i => i.id !== id);
    saveData(); closeModal('confirm-modal'); renderExperience();
    toast('Deleted.', '');
  };
  openModal('confirm-modal');
}

/* ─── Hobby CRUD ─── */
function openAddHobby() {
  document.getElementById('hobby-modal-title').textContent = 'Add Hobby';
  ['hobby-emoji-input','hobby-name-input','hobby-desc-input'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('hobby-edit-id').value = '';
  openModal('hobby-modal');
}

function openEditHobby(id) {
  const h = state.data.hobbies.find(h => h.id === id);
  if (!h) return;
  document.getElementById('hobby-modal-title').textContent = 'Edit Hobby';
  document.getElementById('hobby-emoji-input').value = h.emoji || '';
  document.getElementById('hobby-name-input').value = h.name;
  document.getElementById('hobby-desc-input').value = h.desc || '';
  document.getElementById('hobby-edit-id').value = id;
  openModal('hobby-modal');
}

function saveHobby() {
  const name = document.getElementById('hobby-name-input').value.trim();
  if (!name) { toast('Name is required', 'error'); return; }
  const editId = document.getElementById('hobby-edit-id').value;
  const item = { emoji: document.getElementById('hobby-emoji-input').value.trim(), name, desc: document.getElementById('hobby-desc-input').value.trim() };
  if (editId) {
    const idx = state.data.hobbies.findIndex(h => h.id === editId);
    if (idx !== -1) Object.assign(state.data.hobbies[idx], item);
    toast('Hobby updated.', 'success');
  } else {
    state.data.hobbies.push({ id: uid(), ...item });
    toast('Hobby added.', 'success');
  }
  saveData(); closeModal('hobby-modal'); renderHobbies();
}

function confirmDeleteHobby(id) {
  const h = state.data.hobbies.find(h => h.id === id);
  document.getElementById('confirm-msg').textContent = `Delete hobby "${h?.name}"?`;
  document.getElementById('confirm-yes-btn').onclick = () => {
    state.data.hobbies = state.data.hobbies.filter(h => h.id !== id);
    saveData(); closeModal('confirm-modal'); renderHobbies();
    toast('Deleted.', '');
  };
  openModal('confirm-modal');
}

/* ─── About CRUD ─── */
function openEditAbout() {
  const a = state.data.about;
  document.getElementById('about-p1-input').value = a.p1;
  document.getElementById('about-quote-input').value = a.quote;
  document.getElementById('about-p2-input').value = a.p2;
  openModal('about-modal');
}

function saveAbout() {
  state.data.about = {
    p1:    document.getElementById('about-p1-input').value.trim(),
    quote: document.getElementById('about-quote-input').value.trim(),
    p2:    document.getElementById('about-p2-input').value.trim(),
  };
  saveData(); closeModal('about-modal'); renderAbout();
  toast('About section updated.', 'success');
}

/* ─── Contact form ─── */
function sendContact() {
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const subject = document.getElementById('c-subject').value;
  const msg = document.getElementById('c-msg').value.trim();
  if (!name || !email || !msg) { toast('Please fill in all required fields', 'error'); return; }
  const sub = encodeURIComponent(`[Portfolio] ${subject || 'Hello'} — ${name}`);
  const body = encodeURIComponent(`From: ${name} <${email}>\nSubject: ${subject}\n\n${msg}`);
  window.location.href = `mailto:hello@sylviaibeneme.com?subject=${sub}&body=${body}`;
  closeModal('contact-modal');
  toast('Opening your email app…', 'success');
}

/* ═══════════════════════════════════════
   UI SETUP
═══════════════════════════════════════ */
function setupEventListeners() {
  document.getElementById('morphBack')?.addEventListener('click', closeMorphDetail);

  document.querySelectorAll('.modal-overlay').forEach(el => {
    el.addEventListener('click', e => { if (e.target === el) closeModal(el.id); });
  });

  document.querySelectorAll('.js-contact-btn').forEach(btn => btn.addEventListener('click', () => openModal('contact-modal')));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (morphOpenWork) closeMorphDetail();
      document.querySelectorAll('.modal-overlay.open').forEach(el => closeModal(el.id));
    }
  });

  document.getElementById('admin-pass')?.addEventListener('keydown', e => { if (e.key === 'Enter') attemptLogin(); });

  if (state.isAdmin) {
    const uploadRow = document.querySelector('.admin-upload-row');
    if (uploadRow) uploadRow.style.display = 'block';
  }
}

function setupScrollEffects() {
  const bar = document.getElementById('progress-bar');
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });

  const hdr = document.getElementById('site-header');
  window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', window.scrollY > 60), { passive: true });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));

  const inkObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('animate'); inkObs.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.ink-stroke').forEach(el => inkObs.observe(el));

  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link:not(.js-drawer-link)');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach(s => secObs.observe(s));
}

function setupNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const drawer = document.getElementById('nav-drawer');
  const closeDrawer = () => {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.classList.toggle('open');
    drawer.classList.toggle('open');
    document.body.style.overflow = open ? '' : 'hidden';
  });
  document.querySelectorAll('.js-drawer-link').forEach(l => l.addEventListener('click', closeDrawer));
}

function setupInkStrokes() {}

/* ─── Toast ─── */
function toast(msg, type) {
  const container = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast' + (type ? ' ' + type : '');
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(() => t.remove(), 350); }, 3200);
}

/* ─── Boot ─── */
document.addEventListener('DOMContentLoaded', init);