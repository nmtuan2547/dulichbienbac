/**
 * VĂN HOÁ & DU LỊCH BIỂN VIỆT NAM (BẮC – TRUNG – NAM)
 * 4-Page Interactive Experience + 3 Major Regions Explorer (46 Beaches) + Bottom-Right Floating AI Chatbot
 * Pure Vanilla JavaScript — Zero build step
 */
(function () {
  const DATA = window.SONG_BAC_DATA;
  if (!DATA) return;

  function formatVND(val) {
    return new Intl.NumberFormat('vi-VN').format(Math.round(val)) + ' VNĐ';
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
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
          <p style="margin-top:0">Dự án <strong>Văn Hoá &amp; Du Lịch Biển Việt Nam (Bắc – Trung – Nam)</strong> được xây dựng hoàn toàn bằng <strong>HTML5, CSS3 3D &amp; JavaScript thuần</strong> gồm 4 chuyên trang cốt lõi và Trợ lý Chatbot nổi ở góc dưới bên phải.</p>
          <p><strong>1. Cấu trúc nội dung 3 miền (46 bãi biển &amp; đảo chi tiết):</strong> Phần I Biển Miền Bắc (5 tỉnh/thành – 15 bãi biển), Phần II Biển Miền Trung (3 tiểu vùng – 24 bãi biển/vịnh/đảo), Phần III Biển Miền Nam (7 bãi biển lớn nổi tiếng).</p>
          <p><strong>2. Minh bạch công cụ AI &amp; nguồn ảnh:</strong> AI Coding hỗ trợ thiết kế giao diện, hiệu ứng 3D CSS, thanh kéo Xưa &amp; Nay, bộ tính chi phí 2026 và chatbot góc dưới phải; kết hợp ảnh bìa Vịnh Hạ Long do nhóm cung cấp cùng ảnh cảnh quan minh họa tạo bởi AI.</p>
          <p><strong>3. Nguồn tư liệu nghiên cứu 2025–2026:</strong> Cục Du lịch Quốc gia Việt Nam, Báo Quảng Ninh, Báo Hải Phòng, Báo Dân Việt, Báo Thanh Hóa, VnExpress, Traveloka, Forbes, UNESCO &amp; Wikimedia Commons.</p>
          <div class="x-modal-tip"><strong>🔒 Cam kết quyền riêng tư:</strong> Trợ lý Chatbot và Bộ dự toán chi phí xử lý 100% tại trình duyệt người dùng, không thu thập hay lưu trữ dữ liệu cá nhân.</div>
        `
      );
    };

    const navBtn = document.getElementById('open-ai-modal-nav');
    const footBtn = document.getElementById('open-ai-modal-footer');
    if (navBtn) navBtn.addEventListener('click', openTransparency);
    if (footBtn) footBtn.addEventListener('click', openTransparency);
  }

  /* ========================================================================
     FLOATING AI CHATBOT AT BOTTOM-RIGHT CORNER (ALL 4 PAGES)
     ======================================================================== */
  function initFloatingChatbot() {
    if (document.getElementById('x-bot-widget')) return;

    const wrap = document.createElement('div');
    wrap.className = 'x-bot-widget';
    wrap.id = 'x-bot-widget';
    wrap.innerHTML = `
      <div class="x-bot-panel" id="x-bot-panel" hidden role="dialog" aria-label="Trợ lý AI Biển Việt Nam">
        <div class="x-bot-head">
          <div>
            <strong>Trợ lý AI Biển Việt Nam</strong>
            <small>Tra cứu nhanh 46 bãi biển Bắc – Trung – Nam &amp; giá 2026</small>
          </div>
          <button type="button" class="x-bot-close" id="x-bot-close" aria-label="Đóng chatbot">×</button>
        </div>
        <div class="x-bot-msgs" id="x-bot-msgs" aria-live="polite"></div>
        <div class="x-bot-chips" id="x-bot-chips">
          <button type="button" class="x-bot-chip" data-q="Biển Miền Bắc có những bãi nào?">Biển Miền Bắc</button>
          <button type="button" class="x-bot-chip" data-q="Biển Miền Trung có những bãi nào?">Biển Miền Trung</button>
          <button type="button" class="x-bot-chip" data-q="Biển Miền Nam có những bãi nào?">Biển Miền Nam</button>
          <button type="button" class="x-bot-chip" data-q="Ghềnh Đá Đĩa Phú Yên có gì?">Ghềnh Đá Đĩa</button>
          <button type="button" class="x-bot-chip" data-q="Bãi Đầm Trầu Côn Đảo giá bao nhiêu?">Đầm Trầu Côn Đảo</button>
          <button type="button" class="x-bot-chip" data-q="Mặt bằng chi phí đi biển 2026?">Chi phí 2026</button>
        </div>
        <form class="x-bot-form" id="x-bot-form">
          <input type="text" id="x-bot-input" placeholder="Gõ tên bãi biển: Trà Cổ, Mỹ Khê, Kỳ Co, Bãi Trường..." autocomplete="off" />
          <button type="submit" aria-label="Gửi tin nhắn">↑</button>
        </form>
      </div>
      <button type="button" class="x-bot-fab" id="x-bot-fab" aria-expanded="false" aria-controls="x-bot-panel">
        <span class="x-bot-fab-dot" aria-hidden="true"></span>
        <span>Hỏi AI Biển Việt</span>
      </button>
    `;

    document.body.appendChild(wrap);

    const fab = document.getElementById('x-bot-fab');
    const panel = document.getElementById('x-bot-panel');
    const closeBtn = document.getElementById('x-bot-close');
    const msgs = document.getElementById('x-bot-msgs');
    const chips = document.getElementById('x-bot-chips');
    const form = document.getElementById('x-bot-form');
    const input = document.getElementById('x-bot-input');

    function addMsg(text, who) {
      const d = document.createElement('div');
      d.className = `x-bot-msg ${who}`;
      d.textContent = text;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
    }

    addMsg(
      'Xin chào! Mình là Trợ lý AI Biển Việt Nam 🌊.\nBạn có thể hỏi chi tiết về bất kỳ bãi biển nào trong 3 miền Bắc – Trung – Nam (VD: Trà Cổ, Cát Bà, Cửa Lò, Lăng Cô, Mỹ Khê, Lý Sơn, Kỳ Co, Vĩnh Hy, Mũi Né, Bãi Trường, Vũng Tàu, Đầm Trầu, Ba Động)!',
      'bot'
    );

    function toggle(openState) {
      const next = typeof openState === 'boolean' ? openState : panel.hidden;
      panel.hidden = !next;
      fab.setAttribute('aria-expanded', String(next));
      if (next && input) setTimeout(() => input.focus(), 80);
    }

    fab.addEventListener('click', () => toggle());
    closeBtn.addEventListener('click', () => toggle(false));

    function ask(q) {
      const text = (q || '').trim();
      if (!text) return;
      addMsg(text, 'user');
      const typing = document.createElement('div');
      typing.className = 'x-bot-msg bot';
      typing.textContent = 'Đang tra cứu hồ sơ 3 miền...';
      msgs.appendChild(typing);
      msgs.scrollTop = msgs.scrollHeight;

      setTimeout(() => {
        typing.remove();
        addMsg(DATA.generateBotReply(text), 'bot');
      }, 260);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ask(input.value);
      input.value = '';
    });

    chips.querySelectorAll('.x-bot-chip').forEach((btn) => {
      btn.addEventListener('click', () => ask(btn.dataset.q));
    });
  }

  /* ========================================================================
     HOME: HERO 3D SCATTERED DEPTH-OF-FIELD CARDS
     ======================================================================== */
  function initHeroScatter() {
    const scatter = document.getElementById('x-hero-scatter');
    const hero = document.getElementById('top');
    if (!scatter || !hero) return;

    const cards = [
      { img: 'images/haiphong_nay.jpg', style: 'top:54%;left:4%;width:144px;height:98px;', dof: 'dof-sharp', rot: -8, f: 22, hide: false },
      { img: 'images/danang_mykhe.jpg', style: 'top:52%;right:4%;width:146px;height:100px;', dof: 'dof-sharp', rot: 7, f: -22, hide: false },
      { img: 'images/phuyen_ghenhdadia.jpg', style: 'bottom:22%;left:15%;width:128px;height:86px;', dof: 'dof-soft', rot: 5, f: 16, hide: true },
      { img: 'images/phuquoc_condao.jpg', style: 'bottom:23%;right:15%;width:130px;height:88px;', dof: 'dof-soft', rot: -6, f: -16, hide: true }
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
     HOME: 3D CYLINDRICAL RING -> ISOMETRIC WALL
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
     HOME: CENTER IPHONE SCROLLABLE PREVIEW (3 REGIONS)
     ======================================================================== */
  function initPhoneFeed() {
    const feed = document.getElementById('x-phone-feed');
    if (!feed) return;

    const highlights = [
      DATA.ALL_BEACHES.find((b) => b.id === 'bai-chay-tuan-chau'),
      DATA.ALL_BEACHES.find((b) => b.id === 'cat-ba'),
      DATA.ALL_BEACHES.find((b) => b.id === 'dong-chau'),
      DATA.ALL_BEACHES.find((b) => b.id === 'my-khe'),
      DATA.ALL_BEACHES.find((b) => b.id === 'ky-co'),
      DATA.ALL_BEACHES.find((b) => b.id === 'ghenh-da-dia'),
      DATA.ALL_BEACHES.find((b) => b.id === 'mn-mui-ne'),
      DATA.ALL_BEACHES.find((b) => b.id === 'bai-truong-phu-quoc'),
      DATA.ALL_BEACHES.find((b) => b.id === 'dam-trau-con-dao'),
      DATA.ALL_BEACHES.find((b) => b.id === 'ba-dong')
    ].filter(Boolean);

    feed.innerHTML = highlights
      .map(
        (b) => `
      <div class="x-pf-card">
        <img src="${b.image}" alt="${b.name}" loading="lazy" />
        <div class="x-pf-body">
          <small>${b.regionTitle} • ${b.province}</small>
          <strong>${b.name}</strong>
          <p>${b.budgetRange}</p>
        </div>
      </div>
    `
      )
      .join('');
  }

  /* ========================================================================
     PAGE VUNG-BIEN.HTML: 3 BIG REGIONAL SECTIONS (MIỀN BẮC • TRUNG • NAM)
     ======================================================================== */
  function openBeachDossierModal(beachId) {
    const b = DATA.ALL_BEACHES.find((x) => x.id === beachId);
    if (!b) return;
    const hc = b.historyCompare;
    Modal.open(
      `${b.regionTitle} • ${b.province}`,
      b.name,
      `
        <img src="${b.image}" alt="${b.name}" class="x-modal-img" />
        ${b.warning ? `<div class="x-warn-note" style="margin:0 0 12px">⚠️ ${b.warning}</div>` : ''}

        <div class="x-dossier-section">
          <h4>🌊 1. Nét đẹp của biển</h4>
          <p>${b.beauty}</p>
        </div>

        <div class="x-dossier-section">
          <h4>🏮 2. Văn hóa truyền thống &amp; Lễ hội</h4>
          <p>${b.culture}</p>
        </div>

        <div class="x-dossier-section">
          <h4>🦞 3. Ẩm thực đặc sản nổi bật</h4>
          <p>${b.cuisine}</p>
        </div>

        <div class="x-dossier-section">
          <h4>⏳ 4. Hình ảnh &amp; Dấu ấn Xưa – Nay (${hc.oldEra})</h4>
          <div class="x-dossier-ba">
            <div class="x-dossier-ba-card">
              <img src="${hc.oldImage}" alt="${b.name} xưa" class="x-vintage-sepia" />
              <div class="x-dossier-ba-cap">
                <strong>Biển Xưa</strong>
                ${hc.oldNote}
              </div>
            </div>
            <div class="x-dossier-ba-card">
              <img src="${hc.newImage}" alt="${b.name} nay" />
              <div class="x-dossier-ba-cap">
                <strong>Biển Nay (2026)</strong>
                ${hc.newNote}
              </div>
            </div>
          </div>
        </div>

        <div class="x-dossier-section" style="margin-bottom:0">
          <h4>💳 5. Chi phí dịch vụ du lịch tham khảo (2025–2026)</h4>
          <p><strong>Dự trù phổ biến:</strong> ${b.budgetRange}</p>
          <ul class="x-dossier-costs">
            ${b.serviceCosts.map((c) => `<li>${c}</li>`).join('')}
          </ul>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
            <a href="chi-phi.html#bo-tinh" class="x-pill x-pill-dark x-pill-sm">Mở bộ tính chi phí chi tiết →</a>
            <a href="xua-nay.html" class="x-pill x-pill-light x-pill-sm">Mở Studio Xưa &amp; Nay</a>
          </div>
        </div>
      `
    );
  }

  function initThreeRegionsExplorer() {
    const container = document.getElementById('x-three-regions-root');
    const searchInput = document.getElementById('x-beach-search');
    if (!container) return;

    function renderAllRegions(filterText) {
      const q = normalizeText((filterText || '').trim());

      const html = DATA.REGIONS_3_PARTS.map((reg) => {
        const groupsHtml = reg.groups
          .map((grp) => {
            const matchedBeaches = grp.beaches.filter((b) => {
              if (!q) return true;
              const hay = normalizeText(`${b.name} ${b.province} ${b.shortTag} ${b.beauty} ${b.culture} ${b.cuisine} ${grp.title} ${reg.title}`);
              return hay.includes(q);
            });
            if (!matchedBeaches.length) return '';

            return `
              <div class="x-grp-block" id="${grp.id}">
                <div class="x-grp-head">
                  <div>
                    <h3>${grp.title}</h3>
                    <p>${grp.summary}</p>
                  </div>
                  <span class="x-grp-badge">${grp.badge}</span>
                </div>

                <div class="x-beach-grid">
                  ${matchedBeaches
                    .map(
                      (b) => `
                    <article class="x-beach-card" data-beach-id="${b.id}">
                      <div class="x-beach-media">
                        <img src="${b.image}" alt="${b.name}" loading="lazy" />
                        <span class="x-beach-prov">${b.province}</span>
                        <span class="x-beach-era-pill">${b.historyCompare.oldEra}</span>
                      </div>
                      <div class="x-beach-body">
                        <h4 class="x-beach-title">${b.name}</h4>
                        <p class="x-beach-short">${b.shortTag}</p>
                        <p class="x-beach-desc">${b.beauty}</p>
                        ${b.warning ? `<div class="x-warn-note" style="margin:0">⚠️ Có ghềnh đá — lưu ý khi tắm</div>` : ''}
                        <div class="x-beach-mini-meta">
                          <div><strong>Văn hóa:</strong> ${b.culture.slice(0, 74)}...</div>
                          <div><strong>Đặc sản:</strong> ${b.cuisine.slice(0, 70)}...</div>
                        </div>
                        <div class="x-beach-footer">
                          <span class="x-beach-price">${b.budgetRange.split('(')[0].trim()}</span>
                          <button type="button" class="x-beach-detail-btn" data-open-beach="${b.id}">Xem chi tiết →</button>
                        </div>
                      </div>
                    </article>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `;
          })
          .join('');

        if (!groupsHtml) return '';

        return `
          <section class="x-region-section" id="${reg.id}">
            <div class="x-container">
              <div class="x-reg-banner">
                <img src="${reg.heroImage}" alt="${reg.title}" class="x-reg-banner-img" loading="lazy" />
                <div class="x-reg-banner-scrim" aria-hidden="true"></div>
                <div class="x-reg-banner-content">
                  <span class="x-reg-part-tag">${reg.partLabel}</span>
                  <h2>${reg.title}</h2>
                  <div class="x-reg-banner-sub">${reg.subtitle}</div>
                  <p>${reg.intro}</p>
                </div>
              </div>
              ${groupsHtml}
            </div>
          </section>
        `;
      }).join('');

      container.innerHTML =
        html ||
        `<div class="x-container" style="padding:60px 24px;text-align:center"><p style="color:var(--ink-soft)">Không tìm thấy bãi biển phù hợp với từ khóa "<strong>${filterText}</strong>". Hãy thử nhập: Trà Cổ, Cát Bà, Cửa Lò, Mỹ Khê, Kỳ Co, Vĩnh Hy, Mũi Né, Phú Quốc, Ba Động...</p></div>`;

      container.querySelectorAll('[data-open-beach]').forEach((btn) => {
        btn.addEventListener('click', () => openBeachDossierModal(btn.dataset.openBeach));
      });
    }

    renderAllRegions('');

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        renderAllRegions(searchInput.value);
      });
    }
  }

  /* ========================================================================
     HERITAGE FAN & CULTURE HUB (VUNG-BIEN.HTML)
     ======================================================================== */
  function openCultureModal(id) {
    const item = DATA.CULTURE_BENTO_ITEMS.find((x) => x.id === id);
    if (!item) return;
    Modal.open(
      `${item.categoryLabel} • ${item.province} • ${item.timing}`,
      item.title,
      `
        <img src="${item.image}" alt="${item.title}" class="x-modal-img" />
        <p style="margin:0 0 12px;color:#0A2540">${item.fullStory}</p>
        <div class="x-modal-tip"><strong>Gợi ý trải nghiệm:</strong> ${item.tip}</div>
        <p style="margin:12px 0 0;font-size:11.5px;color:#64748B">Nguồn: ${item.credit}</p>
      `
    );
  }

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
     PAGE XUA-NAY.HTML: LIVE STUDIO BUILDER "XƯA & NAY" (8 STORIES)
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
     PAGE CHI-PHI.HTML: 3-COLUMN PRICING + SMART BUDGET CALCULATOR (12 ROUTES)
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

    let routeId = DATA.CALCULATOR_ROUTES[5].id; // Default Duyên hải Trung Bộ
    let days = 3;
    let style = 'trung-binh';
    let guests = 2;
    let checked = new Set(DATA.CALCULATOR_ROUTES[5].defaultAddons);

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
    initFloatingChatbot();
    initHeroScatter();
    initRingAndIsometric();
    initPhoneFeed();
    initThreeRegionsExplorer();
    initHeritageFan();
    initCultureHub();
    initStudioBeforeAfter();
    initPricingAndCalculator();
  });
})();
