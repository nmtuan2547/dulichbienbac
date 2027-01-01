/**
 * VĂN HOÁ & DU LỊCH VÙNG BIỂN BẮC
 * 10-Scene Scroll-Driven 3D Choreography (Reverse-engineered from reference video)
 * Pure Vanilla JavaScript — Zero build step, 60fps requestAnimationFrame
 */
(function () {
  const DATA = window.SONG_BAC_DATA;
  if (!DATA) return;

  function formatVND(val) {
    return new Intl.NumberFormat('vi-VN').format(Math.round(val)) + ' VNĐ';
  }

  /* ========================================================================
     SHARED EDITORIAL MODAL
     ======================================================================== */
  const Modal = (function () {
    const overlay = document.getElementById('x-modal');
    const kicker = document.getElementById('x-modal-kicker');
    const title = document.getElementById('x-modal-title');
    const body = document.getElementById('x-modal-body');
    const closeBtn = document.getElementById('x-modal-close');

    function open(k, t, html) {
      if (!overlay) return;
      kicker.textContent = k;
      title.textContent = t;
      body.innerHTML = html;
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function close() {
      if (!overlay) return;
      overlay.hidden = true;
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay && !overlay.hidden) close();
    });

    return { open, close };
  })();

  /* ========================================================================
     NAVBAR MOBILE DRAWER + AI TRANSPARENCY MODAL
     ======================================================================== */
  function initNavAndTransparency() {
    const burger = document.getElementById('x-burger');
    const drawer = document.getElementById('x-mobile-drawer');
    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const next = drawer.hidden;
        drawer.hidden = !next;
        burger.setAttribute('aria-expanded', String(next));
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drawer.hidden = true;
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const openTransparency = () => {
      Modal.open(
        'EAUT Web Creative Challenge 2027 • Chủ đề 04',
        'Minh Bạch Sử Dụng AI & Nguồn Tư Liệu',
        `
          <p style="margin-top:0">Dự án <strong>Văn Hoá &amp; Du Lịch vùng biển Bắc</strong> được xây dựng hoàn toàn bằng <strong>HTML5, CSS3 3D &amp; JavaScript thuần</strong> với bố cục biên đạo chuyển động 3D phân tích từ video tham chiếu.</p>
          <p><strong>1. Minh bạch công cụ AI:</strong> AI Coding hỗ trợ dựng kiến trúc 10 phân cảnh 3D (<code>preserve-3d</code>, vòng xoay trụ, studio đổi màu, hiệu ứng quang học SVG và dự toán 2026); bộ ảnh minh họa Xưa &amp; Nay trong thư mục <code>images/</code> được gắn nhãn rõ ràng kèm liên kết đối chiếu tới báo chí chính thống.</p>
          <p><strong>2. Nguồn tư liệu nghiên cứu 5 tỉnh (2025–2026):</strong> Báo Quảng Ninh (tư liệu 1991, 1994), VnExpress (ảnh lật Đồ Sơn &amp; Sầm Sơn 100 năm, biển vô cực Quang Lang), Báo Nhân Dân, Báo Dân Việt (Nhà thờ đổ Hải Lý 2026), Báo Lao Động, Báo Thanh Hóa, Báo Hải Phòng, Cục Du lịch Quốc gia &amp; Wikimedia Commons.</p>
          <div class="x-modal-tip"><strong>🔒 Cam kết quyền riêng tư:</strong> Toàn bộ Trợ lý AI và Bộ tính chi phí xử lý 100% tại trình duyệt người dùng, không thu thập hay lưu trữ dữ liệu cá nhân.</div>
        `
      );
    };

    const navBtn = document.getElementById('open-ai-modal-nav');
    const footBtn = document.getElementById('open-ai-modal-footer');
    if (navBtn) navBtn.addEventListener('click', openTransparency);
    if (footBtn) footBtn.addEventListener('click', openTransparency);
  }

  /* ========================================================================
     SCENE 1 (00:00–00:01): HERO 3D SCATTERED DEPTH-OF-FIELD CARDS
     ======================================================================== */
  function initHeroScatter() {
    const scatter = document.getElementById('x-hero-scatter');
    const hero = document.getElementById('top');
    if (!scatter || !hero) return;

    const cards = [
      { img: 'images/quangninh_nay.jpg', style: 'top:54%;left:4%;width:144px;height:98px;', dof: 'dof-sharp', rot: -8, f: 22, hide: false },
      { img: 'images/haiphong_nay.jpg', style: 'top:52%;right:4%;width:146px;height:100px;', dof: 'dof-sharp', rot: 7, f: -22, hide: false },
      { img: 'images/hungyen_nay.jpg', style: 'bottom:22%;left:15%;width:128px;height:86px;', dof: 'dof-soft', rot: 5, f: 16, hide: true },
      { img: 'images/ninhbinh_nay.jpg', style: 'bottom:23%;right:15%;width:130px;height:88px;', dof: 'dof-soft', rot: -6, f: -16, hide: true }
    ];

    scatter.innerHTML = cards
      .map(
        (c) => `
        <div class="x-scatter-card ${c.dof} ${c.hide ? 'hide-sm' : ''}" style="${c.style}">
          <img src="${c.img}" alt="" />
        </div>
      `
      )
      .join('');

    const els = Array.from(scatter.querySelectorAll('.x-scatter-card'));
    let tx = 0, ty = 0, cx = 0, cy = 0;

    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    });
    hero.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

    function loop() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const scrollShift = Math.min(180, window.scrollY * 0.18);
      els.forEach((el, i) => {
        const c = cards[i];
        const dx = (cx * c.f).toFixed(2);
        const dy = (cy * c.f * 0.7 - scrollShift * (c.f > 0 ? 0.35 : -0.2)).toFixed(2);
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${c.rot}deg)`;
      });
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ========================================================================
     SCENE 2 (00:02–00:06): 3D CYLINDRICAL RING -> ISOMETRIC WALL
     ======================================================================== */
  function initRingAndIsometric() {
    const stage = document.getElementById('x-ring-stage');
    const cylinder = document.getElementById('x-ring-cylinder');
    const isoWall = document.getElementById('x-iso-wall');
    const prevBtn = document.getElementById('ring-prev');
    const pauseBtn = document.getElementById('ring-pause');
    const nextBtn = document.getElementById('ring-next');

    if (stage && cylinder) {
      const items = DATA.RING_GALLERY;
      const step = 360 / items.length;

      function buildRing() {
        const radius = Math.min(390, Math.max(210, window.innerWidth * 0.31));
        cylinder.innerHTML = items
          .map(
            (card, i) => `
            <div class="x-cyl-card" style="transform: rotateY(${i * step}deg) translateZ(${radius}px);">
              <img src="${card.image}" alt="${card.title}" loading="lazy" />
              <div class="x-cyl-caption">
                <strong>${card.title}</strong>
                <span>${card.region}</span>
              </div>
            </div>
          `
          )
          .join('');
      }
      buildRing();
      window.addEventListener('resize', buildRing);

      let angle = 0;
      let hoverPause = false;
      let userPause = false;
      let dragging = false;
      let startX = 0;
      let startA = 0;
      let lastT = performance.now();

      function tick(now) {
        const dt = (now - lastT) / 1000;
        lastT = now;
        if (!hoverPause && !userPause && !dragging) angle -= dt * 13;
        cylinder.style.transform = `rotateX(-8deg) rotateY(${angle}deg)`;
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);

      stage.addEventListener('mouseenter', () => { hoverPause = true; });
      stage.addEventListener('mouseleave', () => { hoverPause = false; });
      stage.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        startA = angle;
        stage.setPointerCapture(e.pointerId);
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        angle = startA + (e.clientX - startX) * 0.32;
      });
      stage.addEventListener('pointerup', () => { dragging = false; });
      stage.addEventListener('pointercancel', () => { dragging = false; });

      if (prevBtn) prevBtn.addEventListener('click', () => { angle += step; });
      if (nextBtn) nextBtn.addEventListener('click', () => { angle -= step; });
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          userPause = !userPause;
          pauseBtn.textContent = userPause ? '▶' : '❚❚';
        });
      }
    }

    if (isoWall) {
      isoWall.innerHTML = DATA.RING_GALLERY.slice(0, 9)
        .map(
          (card) => `
          <div class="x-iso-card">
            <img src="${card.image}" alt="${card.title}" loading="lazy" />
            <span>${card.region}</span>
          </div>
        `
        )
        .join('');
    }
  }

  /* ========================================================================
     SCENE 3 (00:08–00:14): VERTICAL TYPOGRAPHIC STEPPER + DYNAMIC STAGE
     ======================================================================== */
  function initProvinceStepper() {
    const listEl = document.getElementById('x-stepper-list');
    const stageEl = document.getElementById('x-stage-frame');
    if (!listEl || !stageEl) return;

    let activeIdx = 0;
    let activeTab = 'beaches';

    const TABS = [
      { id: 'beaches', label: 'Bãi biển' },
      { id: 'culture', label: 'Văn hóa & Lễ hội' },
      { id: 'cuisine', label: 'Ẩm thực' },
      { id: 'cost', label: 'Chi phí 2026' }
    ];

    function renderList() {
      listEl.innerHTML = DATA.PROVINCES.map((p, i) => {
        const active = i === activeIdx;
        return `
          <button type="button"
                  class="x-step-row ${active ? 'is-active' : ''}"
                  role="tab"
                  aria-selected="${active}"
                  data-idx="${i}">
            <span class="x-step-arrow" aria-hidden="true">→</span>
            <span>${p.name}</span>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('.x-step-row').forEach((btn) => {
        const idx = parseInt(btn.dataset.idx, 10);
        btn.addEventListener('click', () => { activeIdx = idx; renderList(); renderStage(); });
        btn.addEventListener('mouseenter', () => {
          if (window.innerWidth > 1024 && idx !== activeIdx) {
            activeIdx = idx;
            renderList();
            renderStage();
          }
        });
      });
    }

    function renderTabContent(p) {
      if (activeTab === 'beaches') {
        return p.beaches
          .map(
            (b) => `
            <div class="x-info-item">
              <div class="x-info-head">
                <h4>${b.name}</h4>
                <span class="x-info-meta">${b.meta}</span>
              </div>
              <p>${b.desc}</p>
              ${b.warning ? `<div class="x-warn-note">⚠️ ${b.warning}</div>` : ''}
            </div>
          `
          )
          .join('');
      }
      if (activeTab === 'culture') {
        return p.culture
          .map(
            (c) => `
            <div class="x-info-item">
              <div class="x-info-head">
                <h4>${c.title}</h4>
                <span class="x-info-meta">${c.badge}</span>
              </div>
              <p>${c.desc}</p>
            </div>
          `
          )
          .join('');
      }
      if (activeTab === 'cuisine') {
        return p.cuisine
          .map(
            (f) => `
            <div class="x-info-item">
              <div class="x-info-head"><h4>${f.name}</h4></div>
              <p>${f.desc}</p>
            </div>
          `
          )
          .join('');
      }
      return `
        <div class="x-cost-strip">
          <div>
            <small>Dự trù 2N1Đ tham khảo 2025–2026</small>
            <strong>${p.costGuide.summary}</strong>
          </div>
          <a href="chi-phi.html#bo-tinh" class="x-pill x-pill-light x-pill-sm">Mở bộ tính →</a>
        </div>
        ${p.costGuide.items.map((l) => `<div class="x-info-item"><p>• ${l}</p></div>`).join('')}
      `;
    }

    function renderStage() {
      const p = DATA.PROVINCES[activeIdx];
      stageEl.innerHTML = `
        <div class="x-stage-visual">
          <img src="${p.heroImage}" alt="${p.name}" />
          <div class="x-stage-scrim"></div>
          <div class="x-stage-badges">
            <span class="x-stage-badge">${p.mergerNote}</span>
          </div>
          <div class="x-orbital-accent">${p.order} / 05<br/>${p.beaches.length} điểm</div>
          <div class="x-stage-title-box">
            <h3>${p.name}</h3>
            <p>${p.tagline}</p>
          </div>
        </div>

        <div class="x-stage-tabs" role="tablist">
          ${TABS.map(
            (t) => `
            <button type="button" class="x-stab ${t.id === activeTab ? 'is-active' : ''}" data-tab="${t.id}">
              ${t.label}
            </button>
          `
          ).join('')}
        </div>

        <div class="x-stage-body">
          ${renderTabContent(p)}
        </div>
      `;

      stageEl.querySelectorAll('.x-stab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.tab;
          renderStage();
        });
      });
    }

    renderList();
    renderStage();
  }

  /* ========================================================================
     SCENE 4 (00:15–00:16): GIANT MARQUEE + CENTER 5-CARD HERITAGE FAN
     ======================================================================== */
  function initHeritageFan() {
    const fan = document.getElementById('x-fan-center');
    if (!fan) return;

    const top5 = DATA.CULTURE_BENTO_ITEMS.slice(0, 5);
    fan.innerHTML = top5
      .map(
        (item, i) => `
        <article class="x-fan-card" data-i="${i}" data-item-id="${item.id}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="x-fan-scrim"></div>
          <div class="x-fan-text">
            <small>${item.province} • ${item.timing}</small>
            <strong>${item.title}</strong>
          </div>
        </article>
      `
      )
      .join('');

    fan.querySelectorAll('.x-fan-card').forEach((card) => {
      card.addEventListener('click', () => openCultureModal(card.dataset.itemId));
    });
  }

  function openCultureModal(id) {
    const item = DATA.CULTURE_BENTO_ITEMS.find((x) => x.id === id);
    if (!item) return;
    Modal.open(
      `${item.categoryLabel} • ${item.province} • ${item.timing}`,
      item.title,
      `
        <img src="${item.image}" alt="${item.title}" class="x-modal-img" />
        <p style="margin:0 0 12px;color:#0A0A0A">${item.fullStory}</p>
        <div class="x-modal-tip"><strong>Gợi ý trải nghiệm:</strong> ${item.tip}</div>
        <p style="margin:12px 0 0;font-size:11.5px;color:#71717A">Nguồn: ${item.credit}</p>
      `
    );
  }

  /* ========================================================================
     SCENE 5 (00:17–00:23): LIVE STUDIO BUILDER "XƯA & NAY" (STEPS 01–04)
     ======================================================================== */
  function initStudioBeforeAfter() {
    const tabsWrap = document.getElementById('x-studio-tabs');
    const stripWrap = document.getElementById('x-studio-strip');
    const swatchWrap = document.getElementById('x-swatch-row');
    const board = document.getElementById('x-studio-board');
    const viewport = document.getElementById('x-ba-viewport');
    const oldLayer = document.getElementById('x-ba-old-layer');
    const handle = document.getElementById('x-ba-handle');
    if (!tabsWrap || !viewport || !oldLayer || !handle) return;

    let activeId = DATA.BEFORE_AFTER_STORIES[0].id;
    let activeColor = DATA.STUDIO_COLORS[0].hex;
    let pct = 50;
    let dragging = false;

    function setSplit(v) {
      pct = Math.max(4, Math.min(96, v));
      oldLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = `${pct}%`;
      handle.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    function movePtr(clientX) {
      const r = viewport.getBoundingClientRect();
      setSplit(((clientX - r.left) / r.width) * 100);
    }

    viewport.addEventListener('pointerdown', (e) => {
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      movePtr(e.clientX);
    });
    viewport.addEventListener('pointermove', (e) => { if (dragging) movePtr(e.clientX); });
    viewport.addEventListener('pointerup', () => { dragging = false; });
    viewport.addEventListener('pointercancel', () => { dragging = false; });
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(pct - 5); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(pct + 5); }
    });

    function renderSwatches() {
      if (board) board.style.backgroundColor = activeColor;
      if (!swatchWrap) return;
      swatchWrap.innerHTML = DATA.STUDIO_COLORS.map(
        (c) => `
        <button type="button"
                class="x-swatch ${c.hex === activeColor ? 'is-active' : ''}"
                style="background:${c.hex}"
                title="${c.label}"
                aria-label="Chọn màu ${c.label}"
                data-hex="${c.hex}"></button>
      `
      ).join('');
      swatchWrap.querySelectorAll('.x-swatch').forEach((b) => {
        b.addEventListener('click', () => { activeColor = b.dataset.hex; renderSwatches(); });
      });
    }

    function renderStory() {
      const s = DATA.BEFORE_AFTER_STORIES.find((x) => x.id === activeId) || DATA.BEFORE_AFTER_STORIES[0];

      tabsWrap.innerHTML = DATA.BEFORE_AFTER_STORIES.map(
        (item) => `
        <button type="button" class="x-st-tab ${item.id === activeId ? 'is-active' : ''}" data-id="${item.id}">
          ${item.shortTitle}
        </button>
      `
      ).join('');
      tabsWrap.querySelectorAll('.x-st-tab').forEach((b) => {
        b.addEventListener('click', () => { activeId = b.dataset.id; setSplit(50); renderStory(); });
      });

      if (stripWrap) {
        stripWrap.innerHTML = DATA.BEFORE_AFTER_STORIES.map(
          (item) => `
          <button type="button" class="x-strip-thumb ${item.id === activeId ? 'is-active' : ''}" data-id="${item.id}" aria-label="${item.shortTitle}">
            <img src="${item.newImage}" alt="${item.shortTitle}" />
          </button>
        `
        ).join('');
        stripWrap.querySelectorAll('.x-strip-thumb').forEach((b) => {
          b.addEventListener('click', () => { activeId = b.dataset.id; setSplit(50); renderStory(); });
        });
      }

      document.getElementById('x-ba-img-old').src = s.oldImage;
      document.getElementById('x-ba-img-new').src = s.newImage;
      document.getElementById('x-ba-label-old').textContent = s.oldLabel;
      document.getElementById('x-ba-label-new').textContent = s.newLabel;
      document.getElementById('x-studio-headline').textContent = `${s.shortTitle} (${s.eraTag})`;
      document.getElementById('x-studio-province').textContent = s.province;
      document.getElementById('x-step-old-summary').textContent = s.oldSummary;
      document.getElementById('x-step-new-summary').textContent = s.newSummary;
      document.getElementById('x-step-credit').textContent = s.credit;
      const link = document.getElementById('x-step-source-link');
      if (link) {
        link.href = s.sourceUrl;
        link.textContent = `${s.sourceText} ↗`;
      }
    }

    renderSwatches();
    renderStory();
    setSplit(50);

    // Populate 5-province comparison timeline grid on xua-nay.html
    const tlGrid = document.getElementById('x-timeline-grid');
    if (tlGrid) {
      tlGrid.innerHTML = DATA.BEFORE_AFTER_STORIES.map(
        (s) => `
        <article class="x-tl-card">
          <div class="x-tl-head">
            <strong>${s.shortTitle} (${s.province})</strong>
            <span>${s.eraTag}</span>
          </div>
          <p><strong>Xưa:</strong> ${s.oldSummary}</p>
          <p><strong>Nay:</strong> ${s.newSummary}</p>
          <a href="${s.sourceUrl}" target="_blank" rel="noopener noreferrer" class="x-source-link">${s.sourceText} ↗</a>
        </article>
      `
      ).join('');
    }
  }

  /* ========================================================================
     SCENE 6 (00:24–00:27): FULL-BLEED DARK "UỐN THEO Ý BẠN" PLAYGROUND
     ======================================================================== */
  function initWarpPlayground() {
    const panorama = document.getElementById('x-warp-panorama');
    const modesWrap = document.getElementById('x-warp-modes');
    const slider = document.getElementById('x-warp-slider');
    const valEl = document.getElementById('x-warp-val');
    const turb = document.getElementById('x-wave-turb');
    const disp = document.getElementById('x-wave-disp');
    if (!panorama || !modesWrap || !slider) return;

    const cardsData = [
      { title: 'Vịnh Hạ Long & Trà Cổ', loc: 'Quảng Ninh', desc: '2.000 đảo đá vôi & bờ cát 17 km cực Đông Bắc', img: 'images/hero_bien_bac.jpg' },
      { title: 'Đảo Ngọc Cát Bà', loc: 'TP. Hải Phòng', desc: 'Cáp treo 3.955 m & Vịnh Lan Hạ xanh lục bảo', img: 'images/haiphong_nay.jpg' },
      { title: 'Biển Vô Cực Đồng Châu', loc: 'Hưng Yên', desc: 'Chòi gỗ canh ngao đón bình minh trên bãi triều', img: 'images/hungyen_nay.jpg' },
      { title: 'Nhà Thờ Đổ & Sầm Sơn', loc: 'Ninh Bình • Thanh Hóa', desc: 'Chứng tích 1797 & Quảng trường biển 15 ha', img: 'images/thanhhoa_nay.jpg' }
    ];

    panorama.innerHTML = cardsData
      .map(
        (c) => `
        <article class="x-warp-card">
          <img src="${c.img}" alt="${c.title}" loading="lazy" />
          <div class="x-warp-prism"></div>
          <div class="x-warp-shade"></div>
          <div class="x-warp-meta">
            <small>${c.loc}</small>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
        </article>
      `
      )
      .join('');

    const cards = Array.from(panorama.querySelectorAll('.x-warp-card'));
    let mode = 'prism';
    let intensity = 39;

    function update() {
      const r = mode === 'off' ? 0 : intensity / 100;
      if (valEl) valEl.textContent = `${mode === 'off' ? 0 : intensity}%`;
      if (turb && disp) {
        turb.setAttribute('baseFrequency', `${(0.008 + r * 0.015).toFixed(4)} ${(0.016 + r * 0.026).toFixed(4)}`);
        disp.setAttribute('scale', String(mode === 'wave' ? Math.round(r * 26) : 0));
      }

      cards.forEach((card, i) => {
        const prism = card.querySelector('.x-warp-prism');
        card.style.filter = 'none';
        card.style.transform = 'none';
        card.style.boxShadow = 'none';
        if (prism) prism.style.opacity = '0';

        if (mode === 'off' || r === 0) return;
        const curveAngle = (i - 1.5) * 14 * r;

        if (mode === 'glow') {
          card.style.filter = `brightness(${(1 + r * 0.4).toFixed(2)}) saturate(${(1 + r * 0.65).toFixed(2)})`;
          card.style.boxShadow = `0 0 ${Math.round(r * 34)}px rgba(255, 255, 255, ${(0.18 + r * 0.28).toFixed(2)})`;
        } else if (mode === 'prism') {
          card.style.filter = `hue-rotate(${Math.round(r * 55 * (i % 2 === 0 ? 1 : -1))}deg) saturate(${(1 + r * 0.95).toFixed(2)})`;
          card.style.transform = `perspective(1100px) rotateY(${curveAngle.toFixed(1)}deg)`;
          if (prism) {
            prism.style.opacity = '1';
            prism.style.background = `linear-gradient(130deg, rgba(56,189,248,${(r * 0.32).toFixed(2)}), transparent 48%, rgba(244,114,182,${(r * 0.32).toFixed(2)}))`;
          }
        } else if (mode === 'wave') {
          card.style.transform = `perspective(1000px) rotateY(${(curveAngle * 1.4).toFixed(1)}deg) scale(${(1 + r * 0.04).toFixed(3)})`;
          card.style.filter = 'url(#x-wave-filter)';
        }
      });
    }

    modesWrap.querySelectorAll('.x-dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        modesWrap.querySelectorAll('.x-dock-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        update();
      });
    });

    slider.addEventListener('input', () => {
      intensity = parseInt(slider.value, 10);
      if (mode === 'off' && intensity > 0) {
        mode = 'prism';
        modesWrap.querySelectorAll('.x-dock-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === 'prism'));
      }
      update();
    });

    update();
  }

  /* ========================================================================
     SCENE 7 (00:28–00:33): "NHẮN MỘT CÂU -> BIỂN BẮC LO"
     ======================================================================== */
  function initConcierge() {
    const msgs = document.getElementById('x-chat-messages');
    const chips = document.getElementById('x-chat-chips');
    const form = document.getElementById('x-chat-form');
    const input = document.getElementById('x-chat-input');
    const liveRing = document.getElementById('x-live-ring');
    const inspector = document.getElementById('x-live-inspector');
    if (!msgs || !form || !inspector) return;

    if (liveRing) {
      const subset = DATA.RING_GALLERY.slice(0, 8);
      const step = 360 / subset.length;
      liveRing.innerHTML = subset
        .map((c, i) => `<div class="x-live-tile" style="transform: rotateY(${i * step}deg) translateZ(145px);"><img src="${c.image}" alt="" /></div>`)
        .join('');
    }

    function addMsg(text, who) {
      const d = document.createElement('div');
      d.className = `x-msg ${who}`;
      d.textContent = text;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function updateInspector(query, reply) {
      inspector.innerHTML = `
        <small>Kết quả đồng bộ trực tiếp</small>
        <h4>${query}</h4>
        <p>${reply.split('\n').slice(0, 3).join('<br/>')}</p>
      `;
    }

    function ask(q) {
      const text = (q || '').trim();
      if (!text) return;
      addMsg(text, 'user');
      setTimeout(() => {
        const ans = DATA.generateBotReply(text);
        addMsg(ans, 'bot');
        updateInspector(text, ans);
      }, 260);
    }

    const intro = 'Xin chào! Mình là Trợ lý AI của Văn Hoá & Du Lịch vùng biển Bắc. Nhắn một câu hỏi hoặc chọn nhanh gợi ý bên dưới để xem ngay lịch trình & bảng giá 2026.';
    addMsg(intro, 'bot');
    updateInspector('Gợi ý lịch trình 2N1Đ Cát Bà dưới 3 triệu?', DATA.generateBotReply('Gợi ý lịch trình 2N1Đ Cát Bà dưới 3 triệu?'));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ask(input.value);
      input.value = '';
    });
    if (chips) {
      chips.querySelectorAll('.x-qchip').forEach((c) => c.addEventListener('click', () => ask(c.dataset.q)));
    }
  }

  /* ========================================================================
     SCENE 8 (00:34–00:36): CENTER IPHONE SCROLLABLE PREVIEW
     ======================================================================== */
  function initPhoneFeed() {
    const feed = document.getElementById('x-phone-feed');
    if (!feed) return;
    feed.innerHTML = DATA.PROVINCES.map(
      (p) => `
      <div class="x-pf-card">
        <img src="${p.heroImage}" alt="${p.name}" loading="lazy" />
        <div class="x-pf-body">
          <small>${p.order} • ${p.mergerNote}</small>
          <strong>${p.name}</strong>
          <p>${p.costGuide.summary}</p>
        </div>
      </div>
    `
    ).join('');
  }

  /* ========================================================================
     SCENE 9 (00:37–00:38): 3D DARK RING + CLICKABLE CULTURAL GRID
     ======================================================================== */
  function initCultureHub() {
    const darkRing = document.getElementById('x-dark-ring');
    const filters = document.getElementById('x-bento-filters');
    const grid = document.getElementById('x-culture-grid');

    if (darkRing) {
      const items = DATA.RING_GALLERY.slice(0, 8);
      const step = 360 / items.length;
      darkRing.innerHTML = items
        .map((c, i) => `<div class="x-live-tile" style="transform: rotateY(${i * step}deg) translateZ(150px);"><img src="${c.image}" alt="" /></div>`)
        .join('');
    }

    if (!grid || !filters) return;
    let cat = 'all';

    function renderGrid() {
      const list = cat === 'all' ? DATA.CULTURE_BENTO_ITEMS : DATA.CULTURE_BENTO_ITEMS.filter((x) => x.category === cat);
      grid.innerHTML = list
        .map(
          (item) => `
          <article class="x-cul-card" data-id="${item.id}" tabindex="0" role="button">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="x-cul-scrim"></div>
            <div class="x-cul-body">
              <small>${item.categoryLabel} • ${item.province}</small>
              <h4>${item.title}</h4>
              <span>Đọc chi tiết →</span>
            </div>
          </article>
        `
        )
        .join('');

      grid.querySelectorAll('.x-cul-card').forEach((card) => {
        card.addEventListener('click', () => openCultureModal(card.dataset.id));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCultureModal(card.dataset.id); }
        });
      });
    }

    filters.querySelectorAll('.x-filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        cat = btn.dataset.cat;
        filters.querySelectorAll('.x-filter-chip').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderGrid();
      });
    });

    renderGrid();
  }

  /* ========================================================================
     SCENE 10 (00:39–00:40): 3-COLUMN PRICING + SMART BUDGET CALCULATOR
     ======================================================================== */
  function initPricingAndCalculator() {
    const pricingGrid = document.getElementById('x-pricing-grid');
    const drawer = document.getElementById('x-calc-drawer');
    const routeSel = document.getElementById('calc-route');
    const durGroup = document.getElementById('calc-duration-group');
    const styleGroup = document.getElementById('calc-style-group');
    const gSlider = document.getElementById('calc-guests-slider');
    const gDisplay = document.getElementById('calc-guests-display');
    const minus = document.getElementById('guest-minus');
    const plus = document.getElementById('guest-plus');
    const addonsWrap = document.getElementById('calc-addons-grid');
    const resultEl = document.getElementById('calc-result');
    if (!pricingGrid || !drawer || !routeSel || !addonsWrap || !resultEl) return;

    let routeId = DATA.CALCULATOR_ROUTES[2].id;
    let days = 2;
    let style = 'trung-binh';
    let guests = 2;
    let checked = new Set(DATA.CALCULATOR_ROUTES[2].defaultAddons);

    pricingGrid.innerHTML = DATA.PRICING_COLUMNS.map(
      (col) => `
      <article class="x-price-col">
        <div>
          <div class="x-price-eyebrow">${col.eyebrow}</div>
          <h3>${col.title}</h3>
          <div class="x-price-val">${col.price}</div>
          <p class="x-price-sub">${col.sub}</p>
          <ul class="x-price-list">
            ${col.points.map((pt) => `<li>• ${pt}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="x-price-btn ${col.darkBtn ? 'is-dark' : ''}" data-open-style="${col.id}">
          ${col.cta}
        </button>
      </article>
    `
    ).join('');

    routeSel.innerHTML = DATA.CALCULATOR_ROUTES.map(
      (r) => `<option value="${r.id}" ${r.id === routeId ? 'selected' : ''}>${r.label}</option>`
    ).join('');

    function renderAddons() {
      addonsWrap.innerHTML = DATA.CALCULATOR_ADDONS.map(
        (ad) => `
        <label class="x-addon-item">
          <input type="checkbox" value="${ad.id}" ${checked.has(ad.id) ? 'checked' : ''} />
          <span>${ad.label}</span>
        </label>
      `
      ).join('');
      addonsWrap.querySelectorAll('input').forEach((cb) => {
        cb.addEventListener('change', () => {
          if (cb.checked) checked.add(cb.value);
          else checked.delete(cb.value);
          calc();
        });
      });
    }

    function calc() {
      const route = DATA.CALCULATOR_ROUTES.find((r) => r.id === routeId) || DATA.CALCULATOR_ROUTES[0];
      const nights = Math.max(0, days - 1);

      let trans = route.transportBase * guests;
      let stay = nights > 0 ? route.stayPerNight[style] * nights * guests : 25000 * guests;
      let food = route.foodPerDay[style] * days * guests;
      let act = 0;

      DATA.CALCULATOR_ADDONS.forEach((ad) => {
        if (!checked.has(ad.id)) return;
        const c = ad.pricePerPerson * guests;
        if (ad.group === 'transport') trans += c;
        else act += c;
      });

      const total = trans + stay + food + act;
      const per = total / guests;
      const pT = Math.round((trans / total) * 100);
      const pS = Math.round((stay / total) * 100);
      const pF = Math.round((food / total) * 100);
      const pA = Math.max(0, 100 - pT - pS - pF);

      if (gDisplay) gDisplay.textContent = `${guests} người`;
      if (gSlider) gSlider.value = String(guests);

      resultEl.innerHTML = `
        <span class="x-res-kicker">${route.label}</span>
        <div class="x-res-total">${formatVND(total)}</div>
        <p class="x-res-sub">Bình quân <strong>${formatVND(per)}</strong> / người (${guests} người • ${days === 1 ? 'Trong ngày' : `${days}N${nights}Đ`})</p>
        <div class="x-prog-list">
          <div>
            <div class="x-prog-head"><span>Di chuyển &amp; Tàu/Cáp (${pT}%)</span><strong>${formatVND(trans)}</strong></div>
            <div class="x-prog-track"><div class="x-prog-bar" style="width:${pT}%;background:#38BDF8"></div></div>
          </div>
          <div>
            <div class="x-prog-head"><span>Lưu trú (${pS}%)</span><strong>${formatVND(stay)}</strong></div>
            <div class="x-prog-track"><div class="x-prog-bar" style="width:${pS}%;background:#FBBF24"></div></div>
          </div>
          <div>
            <div class="x-prog-head"><span>Ăn uống &amp; Hải sản (${pF}%)</span><strong>${formatVND(food)}</strong></div>
            <div class="x-prog-track"><div class="x-prog-bar" style="width:${pF}%;background:#FB923C"></div></div>
          </div>
          <div>
            <div class="x-prog-head"><span>Vé tham quan &amp; Vui chơi (${pA}%)</span><strong>${formatVND(act)}</strong></div>
            <div class="x-prog-track"><div class="x-prog-bar" style="width:${pA}%;background:#34D399"></div></div>
          </div>
        </div>
      `;
    }

    pricingGrid.querySelectorAll('[data-open-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        style = btn.dataset.openStyle;
        if (styleGroup) {
          styleGroup.querySelectorAll('.x-seg-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.style === style));
        }
        drawer.hidden = false;
        calc();
        drawer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    routeSel.addEventListener('change', () => {
      routeId = routeSel.value;
      const r = DATA.CALCULATOR_ROUTES.find((x) => x.id === routeId);
      checked = new Set(r ? r.defaultAddons : []);
      renderAddons();
      calc();
    });

    if (durGroup) {
      durGroup.querySelectorAll('.x-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          days = parseInt(b.dataset.days, 10) || 2;
          durGroup.querySelectorAll('.x-seg-btn').forEach((x) => x.classList.remove('is-active'));
          b.classList.add('is-active');
          calc();
        });
      });
    }
    if (styleGroup) {
      styleGroup.querySelectorAll('.x-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          style = b.dataset.style;
          styleGroup.querySelectorAll('.x-seg-btn').forEach((x) => x.classList.remove('is-active'));
          b.classList.add('is-active');
          calc();
        });
      });
    }
    if (gSlider) gSlider.addEventListener('input', () => { guests = parseInt(gSlider.value, 10) || 2; calc(); });
    if (minus) minus.addEventListener('click', () => { guests = Math.max(1, guests - 1); calc(); });
    if (plus) plus.addEventListener('click', () => { guests = Math.min(20, guests + 1); calc(); });

    renderAddons();
    calc();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavAndTransparency();
    initHeroScatter();
    initRingAndIsometric();
    initProvinceStepper();
    initHeritageFan();
    initStudioBeforeAfter();
    initWarpPlayground();
    initConcierge();
    initPhoneFeed();
    initCultureHub();
    initPricingAndCalculator();
  });
})();
