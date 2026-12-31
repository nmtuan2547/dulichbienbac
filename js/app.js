/**
 * VÙNG BIỂN BẮC — Main Interactive Controller (Pure Vanilla JavaScript)
 * Powers all 10 Swiss Editorial + 3D Motion Storytelling sections with zero dependencies.
 */
(function () {
  const DATA = window.COASTAL_DATA;
  if (!DATA) return;

  function formatVND(val) {
    return new Intl.NumberFormat('vi-VN').format(Math.round(val)) + 'đ';
  }

  /* ========================================================================
     NAVBAR MOBILE DRAWER
     ======================================================================== */
  function initNavbar() {
    const toggle = document.getElementById('mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     SECTION 1: HERO 3D SCATTERED CARDS + SMOOTH SPRING PARALLAX
     ======================================================================== */
  function initHero3D() {
    const layer = document.getElementById('hero-floating-layer');
    const hero = document.getElementById('top');
    if (!layer || !hero) return;

    layer.innerHTML = DATA.HERO_CARDS.map(
      (c, i) => `
      <div class="hero-float-card depth-${c.depth} ${c.hideMobile ? 'hide-mobile' : ''}"
           data-hero-idx="${i}"
           style="${c.style} transform: rotate(${c.rotate}deg);">
        <div class="hero-float-inner">
          <img src="${c.image}" alt="${c.title} - ${c.subtitle}" />
          <div class="hero-float-meta">
            <strong>${c.title}</strong>
            <span>${c.subtitle}</span>
          </div>
        </div>
      </div>
    `
    ).join('');

    const nodes = Array.from(layer.querySelectorAll('.hero-float-card'));
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    hero.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
    });

    function animateParallax() {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      nodes.forEach((el, idx) => {
        const cfg = DATA.HERO_CARDS[idx];
        const dx = (curX * cfg.factor).toFixed(2);
        const dy = (curY * cfg.factor * 0.7).toFixed(2);
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${cfg.rotate}deg)`;
      });
      requestAnimationFrame(animateParallax);
    }

    requestAnimationFrame(animateParallax);
  }

  /* ========================================================================
     SECTION 2: 3D CYLINDRICAL RING + TILTED ISOMETRIC MASONRY GRID
     ======================================================================== */
  function initRingAndIsometric() {
    const spinner = document.getElementById('ring-spinner');
    const viewport = document.getElementById('ring-viewport');
    const isoGrid = document.getElementById('iso-grid');
    const btnPrev = document.getElementById('ring-prev');
    const btnNext = document.getElementById('ring-next');
    const btnToggle = document.getElementById('ring-toggle');

    if (spinner && viewport) {
      const count = DATA.RING_CARDS.length;
      const step = 360 / count;

      function getRadius() {
        return Math.min(410, Math.max(225, window.innerWidth * 0.34));
      }

      function renderRingCards() {
        const radius = getRadius();
        spinner.innerHTML = DATA.RING_CARDS.map(
          (card, idx) => `
          <div class="ring-card" style="transform: rotateY(${idx * step}deg) translateZ(${radius}px);">
            <div class="ring-card-inner">
              <img src="${card.image}" alt="${card.title}" loading="lazy" />
              <span class="ring-card-tag">${card.tag}</span>
              <div class="ring-card-meta">
                <strong>${card.title}</strong>
                <span>${card.region}</span>
              </div>
            </div>
          </div>
        `
        ).join('');
      }

      renderRingCards();
      window.addEventListener('resize', renderRingCards);

      let angle = 0;
      let paused = false;
      let manualPause = false;
      let dragging = false;
      let startX = 0;
      let startAngle = 0;
      let lastTime = performance.now();

      function tick(now) {
        const dt = (now - lastTime) / 1000;
        lastTime = now;
        if (!paused && !manualPause && !dragging) {
          angle -= dt * 11;
        }
        spinner.style.transform = `rotateX(-6deg) rotateY(${angle}deg)`;
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);

      viewport.addEventListener('mouseenter', () => { paused = true; });
      viewport.addEventListener('mouseleave', () => { paused = false; });

      viewport.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        startAngle = angle;
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        angle = startAngle + (e.clientX - startX) * 0.28;
      });

      viewport.addEventListener('pointerup', () => { dragging = false; });
      viewport.addEventListener('pointercancel', () => { dragging = false; });

      if (btnPrev) btnPrev.addEventListener('click', () => { angle += step; });
      if (btnNext) btnNext.addEventListener('click', () => { angle -= step; });
      if (btnToggle) {
        btnToggle.addEventListener('click', () => {
          manualPause = !manualPause;
          btnToggle.textContent = manualPause ? '▶' : '❚❚';
          btnToggle.setAttribute('aria-label', manualPause ? 'Tiếp tục xoay' : 'Tạm dừng xoay');
        });
      }
    }

    if (isoGrid) {
      isoGrid.innerHTML = DATA.RING_CARDS.slice(0, 9)
        .map(
          (card) => `
          <div class="iso-tile">
            <img src="${card.image}" alt="${card.title}" loading="lazy" />
            <div class="iso-tile-caption">
              <strong>${card.title}</strong>
              <span>${card.region}</span>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  /* ========================================================================
     SECTION 3: VERTICAL PROVINCE STEPPER + 4-TAB DYNAMIC STAGE
     ======================================================================== */
  function initProvinceStepper() {
    const listEl = document.getElementById('province-stepper-list');
    const stageEl = document.getElementById('province-stage');
    if (!listEl || !stageEl) return;

    let activeIndex = 0;
    let activeTab = 'beaches';

    const TABS = [
      { id: 'beaches', label: 'Bãi biển' },
      { id: 'culture', label: 'Văn hóa & Lễ hội' },
      { id: 'food', label: 'Ẩm thực đặc sản' },
      { id: 'cost', label: 'Chi phí nhanh' }
    ];

    function renderList() {
      listEl.innerHTML = DATA.PROVINCES.map((p, idx) => {
        const isActive = idx === activeIndex;
        return `
          <button type="button"
                  class="stepper-item ${isActive ? 'is-active' : ''}"
                  role="tab"
                  aria-selected="${isActive}"
                  data-idx="${idx}">
            <span class="stepper-left">
              <span class="stepper-num">${p.order}</span>
              <span class="stepper-name">${isActive ? '→ ' : ''}${p.name}</span>
            </span>
            <span class="stepper-count">${p.beaches.length} bãi biển</span>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('.stepper-item').forEach((btn) => {
        const idx = parseInt(btn.dataset.idx, 10);
        btn.addEventListener('click', () => selectProvince(idx));
        btn.addEventListener('mouseenter', () => {
          if (window.innerWidth > 1024 && idx !== activeIndex) selectProvince(idx);
        });
      });
    }

    function renderTabBody(p) {
      if (activeTab === 'beaches') {
        return `
          <div class="stage-grid-2">
            ${p.beaches
              .map(
                (b) => `
              <div class="stage-mini-card">
                <div class="stage-mini-head">
                  <h4>${b.name}</h4>
                  <span class="stage-mini-tag">${b.vibe}</span>
                </div>
                <p class="stage-mini-loc">${b.location}</p>
                <p class="stage-mini-desc">${b.highlight}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      }

      if (activeTab === 'culture') {
        return `
          <div class="stage-stack">
            ${p.culture
              .map(
                (c) => `
              <div class="stage-mini-card">
                <div class="stage-mini-head">
                  <h4>${c.title}</h4>
                  <span class="stage-mini-tag">${c.timing}</span>
                </div>
                <p class="stage-mini-desc">${c.description}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      }

      if (activeTab === 'food') {
        return `
          <div class="stage-grid-2">
            ${p.food
              .map(
                (f) => `
              <div class="stage-mini-card">
                <div class="stage-mini-head"><h4>${f.name}</h4></div>
                <p class="stage-mini-desc">${f.note}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      }

      return `
        <div>
          <div class="stage-cost-banner">
            <div>
              <small>Ước tính trọn gói (${p.cost.duration})</small>
              <strong>${p.cost.rangeLabel}</strong>
            </div>
            <a href="#du-toan" class="pill-btn pill-btn-light">Tính chi tiết →</a>
          </div>
          <div class="stage-cost-cols">
            <div class="stage-mini-card">
              <div class="stage-mini-head"><h4>Di chuyển</h4></div>
              <p class="stage-mini-desc">${p.cost.transport}</p>
            </div>
            <div class="stage-mini-card">
              <div class="stage-mini-head"><h4>Lưu trú</h4></div>
              <p class="stage-mini-desc">${p.cost.stay}</p>
            </div>
            <div class="stage-mini-card">
              <div class="stage-mini-head"><h4>Ăn uống</h4></div>
              <p class="stage-mini-desc">${p.cost.food}</p>
            </div>
          </div>
        </div>
      `;
    }

    function renderStage() {
      const p = DATA.PROVINCES[activeIndex];
      stageEl.innerHTML = `
        <div class="stage-hero">
          <img src="${p.heroImage}" alt="${p.name}" />
          <div class="stage-hero-overlay"></div>
          <div class="stage-hero-badges">
            <span class="stage-merger-badge">${p.mergerBadge}</span>
            <span class="stage-credit-badge">${p.credit}</span>
          </div>
          <div class="stage-hero-text">
            <h3>${p.name}</h3>
            <p>${p.tagline}</p>
          </div>
        </div>

        <div class="stage-tabs" role="tablist">
          ${TABS.map(
            (t) => `
            <button type="button"
                    class="stage-tab-btn ${t.id === activeTab ? 'is-active' : ''}"
                    role="tab"
                    aria-selected="${t.id === activeTab}"
                    data-tab="${t.id}">
              ${t.label}
            </button>
          `
          ).join('')}
        </div>

        <div class="stage-body">
          ${renderTabBody(p)}
        </div>
      `;

      stageEl.querySelectorAll('.stage-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.tab;
          renderStage();
        });
      });
    }

    function selectProvince(idx) {
      activeIndex = idx;
      renderList();
      renderStage();
    }

    selectProvince(0);
  }

  /* ========================================================================
     SECTION 4: KINETIC MARQUEE & 5-CARD HERITAGE FAN
     ======================================================================== */
  function initHeritageFan() {
    const stage = document.getElementById('heritage-fan-stage');
    if (!stage) return;

    stage.innerHTML = DATA.HERITAGE_FAN.map(
      (card, idx) => `
      <article class="fan-card" data-idx="${idx}">
        <img src="${card.image}" alt="${card.title}" loading="lazy" />
        <div class="fan-card-overlay"></div>
        <div class="fan-card-top">
          <span>${card.province}</span>
          <span>${card.period}</span>
        </div>
        <div class="fan-card-bottom">
          <h3>${card.title}</h3>
          <p>${card.story}</p>
        </div>
      </article>
    `
    ).join('');
  }

  /* ========================================================================
     SECTION 5: INTERACTIVE "XƯA & NAY" STUDIO (STEPS 01–04)
     ======================================================================== */
  function initBeforeAfterStudio() {
    const frame = document.getElementById('compare-frame');
    const oldLayer = document.getElementById('compare-old-layer');
    const divider = document.getElementById('compare-divider');
    const pillsWrap = document.getElementById('studio-spot-pills');
    const swatchesWrap = document.getElementById('mood-swatches');
    const canvasCard = document.getElementById('studio-canvas-card');
    const tintEl = document.getElementById('compare-tint');
    if (!frame || !oldLayer || !divider || !pillsWrap || !swatchesWrap) return;

    let activeSpotId = DATA.COMPARISON_SPOTS[0].id;
    let activeMoodId = DATA.MOOD_SWATCHES[0].id;
    let splitPct = 50;
    let dragging = false;

    function applySplit(pct) {
      splitPct = Math.max(4, Math.min(96, pct));
      oldLayer.style.clipPath = `inset(0 ${100 - splitPct}% 0 0)`;
      divider.style.left = `${splitPct}%`;
      divider.setAttribute('aria-valuenow', String(Math.round(splitPct)));
    }

    function updateFromPointer(clientX) {
      const rect = frame.getBoundingClientRect();
      applySplit(((clientX - rect.left) / rect.width) * 100);
    }

    frame.addEventListener('pointerdown', (e) => {
      dragging = true;
      frame.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    frame.addEventListener('pointermove', (e) => {
      if (dragging) updateFromPointer(e.clientX);
    });
    frame.addEventListener('pointerup', () => { dragging = false; });
    frame.addEventListener('pointercancel', () => { dragging = false; });

    divider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); applySplit(splitPct - 5); }
      if (e.key === 'ArrowRight') { e.preventDefault(); applySplit(splitPct + 5); }
    });

    function renderSpot() {
      const spot = DATA.COMPARISON_SPOTS.find((s) => s.id === activeSpotId) || DATA.COMPARISON_SPOTS[0];
      document.getElementById('studio-spot-title').textContent = `${spot.label} • ${spot.province}`;
      document.getElementById('compare-img-old').src = spot.oldImage;
      document.getElementById('compare-img-new').src = spot.newImage;
      document.getElementById('compare-badge-old').textContent = spot.oldEraBadge;
      document.getElementById('compare-badge-new').textContent = spot.newEraBadge;
      document.getElementById('studio-story-heading').textContent = `Câu chuyện bản địa — ${spot.label}`;
      document.getElementById('studio-story-text').textContent = spot.localStory;
      document.getElementById('studio-credit-old').textContent = spot.oldCredit;
      document.getElementById('studio-credit-new').textContent = spot.newCredit;

      pillsWrap.innerHTML = DATA.COMPARISON_SPOTS.map(
        (s) => `
        <button type="button" class="spot-pill ${s.id === activeSpotId ? 'is-active' : ''}" data-spot="${s.id}">
          ${s.label}
        </button>
      `
      ).join('');

      pillsWrap.querySelectorAll('.spot-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeSpotId = btn.dataset.spot;
          applySplit(50);
          renderSpot();
        });
      });
    }

    function renderMood() {
      const mood = DATA.MOOD_SWATCHES.find((m) => m.id === activeMoodId) || DATA.MOOD_SWATCHES[0];
      if (canvasCard) canvasCard.style.backgroundImage = mood.aura;
      if (tintEl) tintEl.style.backgroundColor = mood.tint;
      document.getElementById('studio-mood-dot').style.backgroundColor = mood.color;
      document.getElementById('studio-mood-name').textContent = mood.label;
      document.getElementById('mood-active-subtitle').textContent = mood.subtitle;

      swatchesWrap.innerHTML = DATA.MOOD_SWATCHES.map(
        (m) => `
        <button type="button" class="swatch-btn ${m.id === activeMoodId ? 'is-active' : ''}" data-mood="${m.id}">
          <span class="swatch-circle" style="background:${m.color}"></span>
          <span class="swatch-label">${m.label}</span>
        </button>
      `
      ).join('');

      swatchesWrap.querySelectorAll('.swatch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeMoodId = btn.dataset.mood;
          renderMood();
        });
      });
    }

    renderSpot();
    renderMood();
    applySplit(50);
  }

  /* ========================================================================
     SECTION 6: VISUAL DISTORTION PLAYGROUND
     ======================================================================== */
  function initDistortionPlayground() {
    const grid = document.getElementById('playground-grid');
    const modesWrap = document.getElementById('dock-modes');
    const slider = document.getElementById('effect-intensity');
    const valLabel = document.getElementById('effect-intensity-val');
    const turbulence = document.getElementById('wave-turbulence');
    const displacement = document.getElementById('wave-displacement');
    if (!grid || !modesWrap || !slider) return;

    grid.innerHTML = DATA.PLAYGROUND_ARTWORKS.map(
      (art, idx) => `
      <article class="art-card" data-art-idx="${idx}">
        <div class="art-media">
          <img src="${art.image}" alt="${art.title}" loading="lazy" />
          <div class="art-prism-overlay"></div>
          <div class="art-shade"></div>
        </div>
        <div class="art-meta">
          <div class="art-meta-top">
            <span>${art.location}</span>
            <span>${art.credit}</span>
          </div>
          <h3>${art.title}</h3>
          <p>${art.caption}</p>
        </div>
      </article>
    `
    ).join('');

    const cards = Array.from(grid.querySelectorAll('.art-card'));
    let mode = 'prism';
    let intensity = 55;

    function applyEffects() {
      const ratio = mode === 'off' ? 0 : intensity / 100;
      if (valLabel) valLabel.textContent = `${mode === 'off' ? 0 : intensity}%`;

      if (turbulence && displacement) {
        turbulence.setAttribute(
          'baseFrequency',
          `${(0.008 + ratio * 0.015).toFixed(4)} ${(0.018 + ratio * 0.025).toFixed(4)}`
        );
        displacement.setAttribute('scale', String(mode === 'wave' ? Math.round(ratio * 24) : 0));
      }

      cards.forEach((card, index) => {
        const prism = card.querySelector('.art-prism-overlay');
        card.style.filter = 'none';
        card.style.transform = 'none';
        card.style.boxShadow = 'none';
        if (prism) prism.style.opacity = '0';

        if (mode === 'off' || ratio === 0) return;

        if (mode === 'glow') {
          card.style.filter = `brightness(${(1 + ratio * 0.35).toFixed(2)}) saturate(${(
            1 + ratio * 0.6
          ).toFixed(2)}) contrast(${(1 + ratio * 0.12).toFixed(2)})`;
          card.style.boxShadow = `0 0 ${Math.round(ratio * 28)}px rgba(125, 211, 252, ${(
            0.2 + ratio * 0.35
          ).toFixed(2)})`;
        } else if (mode === 'prism') {
          const hue = Math.round(ratio * 52 * (index % 2 === 0 ? 1 : -1));
          card.style.filter = `hue-rotate(${hue}deg) saturate(${(1 + ratio * 0.9).toFixed(2)})`;
          card.style.transform = `perspective(1100px) skewX(${(
            ratio * (index % 2 === 0 ? -3.5 : 3.5)
          ).toFixed(2)}deg)`;
          if (prism) {
            prism.style.opacity = '1';
            prism.style.background = `linear-gradient(125deg, rgba(56,189,248,${(
              ratio * 0.28
            ).toFixed(2)}), transparent 48%, rgba(244,114,182,${(ratio * 0.28).toFixed(2)}))`;
          }
        } else if (mode === 'wave') {
          const dir = index % 2 === 0 ? 1 : -1;
          card.style.transform = `perspective(1100px) rotateY(${(ratio * 15 * dir).toFixed(
            2
          )}deg) rotateX(${(ratio * 6 * (index < 2 ? 1 : -1)).toFixed(2)}deg)`;
          card.style.filter = 'url(#coastal-wave-filter)';
        }
      });
    }

    modesWrap.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        modesWrap.querySelectorAll('.dock-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        applyEffects();
      });
    });

    slider.addEventListener('input', () => {
      intensity = parseInt(slider.value, 10);
      if (mode === 'off' && intensity > 0) {
        mode = 'glow';
        modesWrap.querySelectorAll('.dock-btn').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.mode === 'glow');
        });
      }
      applyEffects();
    });

    applyEffects();
  }

  /* ========================================================================
     SECTION 7: INTERACTIVE AI CONCIERGE + LIVE SYNCED PREVIEW
     ======================================================================== */
  function initAIConcierge() {
    const logEl = document.getElementById('chat-log');
    const formEl = document.getElementById('chat-form');
    const inputEl = document.getElementById('chat-input');
    const chipsWrap = document.getElementById('chat-chips');
    const ribbonEl = document.getElementById('ai-ribbon-orbit');
    const previewEl = document.getElementById('ai-itinerary-box');
    if (!logEl || !formEl || !previewEl) return;

    // Populate rotating 3D curved photo ribbon
    if (ribbonEl) {
      const items = DATA.RING_CARDS.slice(0, 6);
      const step = 360 / items.length;
      ribbonEl.innerHTML = items
        .map(
          (card, idx) => `
          <div class="ribbon-tile" style="transform: rotateY(${idx * step}deg) translateZ(165px);">
            <img src="${card.image}" alt="${card.title}" loading="lazy" />
          </div>
        `
        )
        .join('');
    }

    function appendBubble(text, sender) {
      const div = document.createElement('div');
      div.className = `chat-bubble ${sender}`;
      div.textContent = text;
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function renderPreview(preview) {
      previewEl.innerHTML = `
        <div class="itinerary-top">
          <div class="itinerary-thumb"><img src="${preview.heroImage}" alt="${preview.title}" /></div>
          <div>
            <small>Gợi ý đồng bộ theo câu hỏi</small>
            <h4>${preview.title}</h4>
            <p>${preview.region}</p>
          </div>
        </div>
        <div class="itinerary-stats">
          <div class="itinerary-stat">
            <span>Ngân sách 2026</span>
            <strong>${preview.budget}</strong>
          </div>
          <div class="itinerary-stat">
            <span>Thời lượng gợi ý</span>
            <strong>${preview.duration}</strong>
          </div>
        </div>
        <ul class="itinerary-list">
          ${preview.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div class="itinerary-foods">
          ${preview.foods.map((f) => `<span>${f}</span>`).join('')}
        </div>
      `;
    }

    function submitQuery(query) {
      const trimmed = (query || '').trim();
      if (!trimmed) return;
      appendBubble(trimmed, 'user');
      const res = DATA.generateAIResponse(trimmed);
      setTimeout(() => {
        appendBubble(res.reply, 'ai');
        renderPreview(res.preview);
      }, 180);
    }

    // Initial welcome + default preview
    appendBubble(
      'Xin chào! Mình là Trợ lý Vùng Biển Bắc AI. Hãy chọn một gợi ý nhanh bên dưới hoặc nhập câu hỏi về 5 vùng biển miền Bắc, lịch trình và chi phí 2026 nhé.',
      'ai'
    );
    renderPreview(DATA.generateAIResponse('Lịch trình Cô Tô 3N2Đ hết bao nhiêu?').preview);

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      submitQuery(inputEl.value);
      inputEl.value = '';
    });

    if (chipsWrap) {
      chipsWrap.querySelectorAll('.prompt-chip').forEach((chip) => {
        chip.addEventListener('click', () => submitQuery(chip.dataset.query));
      });
    }
  }

  /* ========================================================================
     SECTION 8: CENTER PHONE SCROLLABLE MINI-PREVIEW
     ======================================================================== */
  function initPhoneFeed() {
    const feed = document.getElementById('phone-scroll-feed');
    if (!feed) return;

    feed.innerHTML =
      `
      <div class="phone-feed-hero">
        <small>5 Vùng Biển 2026</small>
        <p>Tra cứu văn hóa &amp; giá ngay tại bãi biển</p>
      </div>
    ` +
      DATA.PROVINCES.map(
        (p) => `
        <div class="phone-feed-card">
          <div class="phone-feed-img">
            <img src="${p.heroImage}" alt="${p.name}" loading="lazy" />
            <span>${p.order} • ${p.shortName}</span>
          </div>
          <div class="phone-feed-body">
            <small>${p.mergerBadge}</small>
            <strong>${p.cost.rangeLabel}</strong>
            <p>${p.food.map((f) => f.name).join(' • ')}</p>
          </div>
        </div>
      `
      ).join('');
  }

  /* ========================================================================
     SECTION 9: 3-COLUMN COST GRID + QUICK CALCULATOR DRAWER
     ======================================================================== */
  function initCostComparison() {
    const grid = document.getElementById('cost-grid');
    const drawer = document.getElementById('calc-drawer');
    const toggleBtn = document.getElementById('toggle-calc-btn');
    const toggleText = document.getElementById('toggle-calc-text');
    const closeBtn = document.getElementById('close-calc-btn');
    const tierBtnsWrap = document.getElementById('calc-tier-btns');
    const peopleInput = document.getElementById('calc-people');
    const peopleVal = document.getElementById('calc-people-val');
    const daysGrid = document.getElementById('calc-days-grid');
    const daysVal = document.getElementById('calc-days-val');
    const summaryEl = document.getElementById('calc-summary');
    if (!grid || !drawer) return;

    let selectedTierId = 'ha-tang-lon';
    let people = 2;
    let days = 2;

    function setDrawer(open) {
      drawer.hidden = !open;
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
      if (toggleText) toggleText.textContent = open ? 'Thu gọn máy tính dự toán' : 'Máy tính dự toán nhanh';
    }

    function renderCalculator() {
      const tier = DATA.COST_TIERS.find((t) => t.id === selectedTierId) || DATA.COST_TIERS[1];
      const nights = Math.max(0, days - 1);
      const transportTotal = tier.transportPerPerson * people;
      const stayTotal = nights > 0 ? tier.stayPerNightPerPerson * nights * people : 20000 * people;
      const foodTotal = tier.baseDailyPerPerson * days * people;
      const grandTotal = transportTotal + stayTotal + foodTotal;
      const perPerson = grandTotal / people;

      if (peopleVal) peopleVal.textContent = `${people} người`;
      if (daysVal) daysVal.textContent = days === 1 ? '1 ngày' : `${days}N${nights}Đ`;

      if (tierBtnsWrap) {
        tierBtnsWrap.innerHTML = DATA.COST_TIERS.map(
          (t) => `
          <button type="button" class="calc-tier-btn ${t.id === selectedTierId ? 'is-active' : ''}" data-tier="${t.id}">
            <small>${t.badge}</small>
            <strong>${t.title}</strong>
          </button>
        `
        ).join('');

        tierBtnsWrap.querySelectorAll('.calc-tier-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedTierId = btn.dataset.tier;
            renderCalculator();
          });
        });
      }

      if (summaryEl) {
        summaryEl.innerHTML = `
          <small>Dự toán • ${tier.title}</small>
          <div class="calc-total">${formatVND(grandTotal)}</div>
          <p class="calc-per">Trung bình <strong>${formatVND(perPerson)}</strong> / người (${people} người • ${
            days === 1 ? '1 ngày' : `${days}N${nights}Đ`
          })</p>
          <div class="calc-breakdown">
            <div><span>Di chuyển / tàu phà</span><strong>${formatVND(transportTotal)}</strong></div>
            <div><span>${nights > 0 ? `Lưu trú (${nights} đêm)` : 'Tắm tráng & gửi xe'}</span><strong>${formatVND(stayTotal)}</strong></div>
            <div><span>Ăn uống hải sản &amp; đi lại tại chỗ</span><strong>${formatVND(foodTotal)}</strong></div>
          </div>
        `;
      }
    }

    grid.innerHTML = DATA.COST_TIERS.map(
      (tier) => `
      <article class="cost-col ${tier.featured ? 'is-featured' : ''}">
        <div>
          <div class="cost-col-top">
            <span class="cost-badge">${tier.badge}</span>
            <span class="cost-ref-code">2026 REF</span>
          </div>
          <h3>${tier.title}</h3>
          <p class="cost-dest">${tier.destinations}</p>
          <div class="cost-price-block">
            <strong>${tier.priceRange}</strong>
            <span>${tier.unitLabel}</span>
          </div>
          <p class="cost-desc">${tier.description}</p>
          <ul class="cost-list">
            ${tier.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="cost-col-btn" data-open-tier="${tier.id}">
          Ước tính nhóm này →
        </button>
      </article>
    `
    ).join('');

    grid.querySelectorAll('[data-open-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTierId = btn.dataset.openTier;
        setDrawer(true);
        renderCalculator();
        drawer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => setDrawer(drawer.hidden));
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => setDrawer(false));
    }
    if (peopleInput) {
      peopleInput.addEventListener('input', () => {
        people = parseInt(peopleInput.value, 10) || 2;
        renderCalculator();
      });
    }
    if (daysGrid) {
      daysGrid.querySelectorAll('.day-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          days = parseInt(btn.dataset.days, 10) || 2;
          daysGrid.querySelectorAll('.day-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          renderCalculator();
        });
      });
    }

    renderCalculator();
  }

  /* ========================================================================
     SECTION 10: TRANSPARENCY MODAL
     ======================================================================== */
  function initTransparencyModal() {
    const modal = document.getElementById('transparency-modal');
    const openBtn = document.getElementById('open-transparency-btn');
    const closeBtn = document.getElementById('close-transparency-btn');
    const confirmBtn = document.getElementById('confirm-transparency-btn');
    const tbody = document.getElementById('modal-credits-body');
    if (!modal) return;

    if (tbody) {
      tbody.innerHTML = DATA.COMPARISON_SPOTS.map(
        (s) => `
        <tr>
          <td><strong>${s.label} (${s.province})</strong></td>
          <td>${s.oldCredit} • ${s.newCredit}</td>
        </tr>
      `
      ).join('');
    }

    const open = () => { modal.hidden = false; };
    const close = () => { modal.hidden = true; };

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (confirmBtn) confirmBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initHero3D();
    initRingAndIsometric();
    initProvinceStepper();
    initHeritageFan();
    initBeforeAfterStudio();
    initDistortionPlayground();
    initAIConcierge();
    initPhoneFeed();
    initCostComparison();
    initTransparencyModal();
  });
})();
