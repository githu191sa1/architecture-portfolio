const PROJECTS_PER_PAGE = 3;
const galleries = []; // one per panel that lists projects (設計作品, AI Project)

// ==================== Sound (muted by default) ====================
// Nothing is downloaded or played until the visitor turns sound on with the
// corner toggle. Every visit starts muted, so the page never makes noise by surprise.
let soundEnabled = false;
let audioCache = null;           // { click, dong } created on first enable
const hoverPool = [];            // overlapping hover chimes
const HOVER_POOL_SIZE = 6;
let nextHoverIndex = 0;

function ensureAudioLoaded() {
  if (audioCache) return;
  audioCache = {
    click: new Audio('./assets/audio/click.mp3'),
    dong: new Audio('./assets/audio/dong.mp3')
  };
  for (let i = 0; i < HOVER_POOL_SIZE; i++) {
    hoverPool.push(new Audio('./assets/audio/ling-ling.mp3'));
  }
  [...Object.values(audioCache), ...hoverPool].forEach(a => {
    a.preload = 'auto';
    a.load();
  });
}

function playSfx(name, volume = 1.0) {
  if (!soundEnabled || !audioCache) return;
  const sound = audioCache[name];
  sound.currentTime = 0;
  sound.volume = volume;
  sound.play().catch(() => {});
}

function playHover() {
  if (!soundEnabled || !hoverPool.length) return;
  const sound = hoverPool[nextHoverIndex];
  sound.currentTime = 0;
  sound.volume = 0.25;
  sound.play().catch(() => {});
  nextHoverIndex = (nextHoverIndex + 1) % HOVER_POOL_SIZE;
}

document.addEventListener('DOMContentLoaded', () => {
  // The project grid is rendered when the visitor leaves the landing page
  // (see initLandingSelector), so its cover images don't slow down the first screen.
  initGalleries();
  initLandingSelector();
  initNavigation();
  initAudio();
  initSoundToggle();
  initLightbox();

  // Trigger side images slide-in animation
  setTimeout(() => {
    document.querySelectorAll('.landing-side-img').forEach(img => {
      img.classList.add('active');
    });
  }, 100);
});

/**
 * Sets up every project list on the site. The 設計作品 and AI Project panels
 * share the same grid + detail-page code; only their data differs.
 */
function initGalleries() {
  const sources = [
    { panel: 'panel-projects', items: typeof projects !== 'undefined' ? projects : null },
    { panel: 'panel-ai', items: typeof aiProjects !== 'undefined' ? aiProjects : null },
    { panel: 'panel-internship', items: typeof internships !== 'undefined' ? internships : null }
  ];
  sources.forEach(({ panel, items }) => {
    const root = document.getElementById(panel);
    if (root) galleries.push(initGallery(root, items));
  });
}

/** Renders every project grid (called when the visitor leaves the landing page). */
function renderProjects() {
  galleries.forEach(g => g.render());
}

/**
 * Initializes the Landing Selector screen cards and smooth transitions.
 */
function initLandingSelector() {
  const landingSelector = document.getElementById('landing-selector');
  const mainContent = document.getElementById('main-content');
  const cards = document.querySelectorAll('.landing-card');

  if (!landingSelector || !mainContent) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      playSfx('click');

      // Ignore transition logic for disabled cards
      if (card.classList.contains('disabled')) return;

      // Clear any pending background music loop timeout when leaving the landing page
      if (loopTimeout) clearTimeout(loopTimeout);

      const target = card.getAttribute('data-target');

      // Fade out side images
      document.querySelectorAll('.landing-side-img').forEach(img => {
        img.classList.add('fade-out');
      });

      // Fade out landing quote
      const quote = document.querySelector('.landing-quote');
      if (quote) {
        quote.classList.add('fade-out');
      }

      // 1. Fade out other cards
      cards.forEach(c => {
        if (c !== card) {
          c.classList.add('fade-out');
        }
      });

      // 2. Zoom the clicked card
      card.classList.add('active-zoom');

      // 3. After the zoom, enter the main site: "建築作品集" opens Home, "AI Project" opens the AI Project panel
      setTimeout(() => {
        landingSelector.classList.add('hidden');
        renderProjects();
        // Each landing card is its own entrance: the nav shows only that side's section,
        // and the site opens on it (the portfolio side opens on Home)
        const entrance = {
          'portfolio': { mode: 'portfolio', panel: 'panel-home' },
          'ai-project': { mode: 'ai', panel: 'panel-ai' },
          'internship': { mode: 'internship', panel: 'panel-internship' }
        }[target] || { mode: 'portfolio', panel: 'panel-home' };
        mainContent.dataset.mode = entrance.mode;
        mainContent.classList.remove('hidden');
        switchPanel(entrance.panel, true);

        // Dispatch resize event to let the background canvas recalculate
        window.dispatchEvent(new Event('resize'));
      }, 950);
    });
  });
}

function initNavigation() {
  const navItems = document.querySelectorAll('.hero-nav__item');
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      const target = item.getAttribute('data-target');
      if (target === 'landing') {
        returnToLanding();
      } else if (target) {
        switchPanel(`panel-${target}`);
      }
    });

    item.addEventListener('mouseenter', playHover);
  });
}

/**
 * "← 入口": leave the main site and show the landing page again,
 * so the visitor can pick the other side (建築作品集 / AI Project).
 */
function returnToLanding() {
  const landingSelector = document.getElementById('landing-selector');
  const mainContent = document.getElementById('main-content');
  if (!landingSelector || !mainContent) return;

  // Close any open project detail so the next visit starts at the grid
  document.querySelectorAll('.project-detail:not(.hidden) .detail-back-btn').forEach(btn => btn.click());

  mainContent.classList.add('hidden');

  // Undo the landing exit animation
  document.querySelectorAll('.landing-side-img').forEach(img => {
    img.classList.remove('fade-out');
    img.classList.add('active');
  });
  const quote = document.querySelector('.landing-quote');
  if (quote) quote.classList.remove('fade-out');
  document.querySelectorAll('.landing-card').forEach(c => c.classList.remove('fade-out', 'active-zoom'));

  landingSelector.classList.remove('hidden');
  switchPanel('panel-home', true);

  // Background music resumes only if the visitor turned sound on
  if (soundEnabled && openingAudio) {
    if (openingAudio.currentTime === 0 && openingAudio.paused) {
      openingAudio.play().catch(() => {});
    } else {
      scheduleLandingLoop();
    }
  }
}

/**
 * Switches the active panel using a horizontal slide transition.
 * @param {string} targetPanelId - The ID of the panel to switch to.
 * @param {boolean} instant - no slide: used when entering from the landing page, so the
 *   previously active panel (Home) is never seen sliding out
 */
function switchPanel(targetPanelId, instant = false) {
  const targetPanel = document.getElementById(targetPanelId);
  if (!targetPanel) return;

  const currentActive = document.querySelector('.panel.active');
  const panels = document.querySelectorAll('.panel');

  // If the target panel is already active, do nothing
  if (currentActive === targetPanel && !instant) return;

  if (instant) {
    panels.forEach(p => {
      p.style.transition = 'none';
      p.classList.remove('active', 'exit');
    });
    targetPanel.classList.add('active');
    targetPanel.offsetHeight; // apply the new state before transitions come back
    panels.forEach(p => { p.style.transition = ''; });
  } else {
    // 1. Handle exiting panel animation
    if (currentActive) {
      currentActive.classList.remove('active');
      currentActive.classList.add('exit');
    }

    // 2. Reset other panels to right offscreen (remove .active and .exit)
    panels.forEach(p => {
      if (p !== currentActive && p !== targetPanel) {
        p.classList.remove('exit', 'active');
      }
    });

    // 3. Slide in target panel from the right
    targetPanel.classList.remove('exit');
    // Trigger layout reflow to ensure it registers at translateX(100%) before animating
    targetPanel.offsetHeight;
    targetPanel.classList.add('active');
  }

  // 4. Update nav items active highlight state
  const navItems = document.querySelectorAll('.hero-nav__item');
  const targetName = targetPanelId.replace('panel-', '');
  navItems.forEach(item => {
    if (item.getAttribute('data-target') === targetName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

let openingAudio;
let loopTimeout;

/**
 * Schedules the background music replay after a 60-second silence gap.
 * It will only trigger if we are on the landing selector page, the audio is not muted, and it is not already playing.
 */
function scheduleLandingLoop() {
  if (loopTimeout) clearTimeout(loopTimeout);
  
  const landingSelector = document.getElementById('landing-selector');
  const isOnLanding = landingSelector && !landingSelector.classList.contains('hidden');

  if (isOnLanding && soundEnabled && openingAudio.paused) {
    loopTimeout = setTimeout(() => {
      const currentIsOnLanding = landingSelector && !landingSelector.classList.contains('hidden');
      if (currentIsOnLanding && soundEnabled) {
        openingAudio.play().catch(() => {});
      }
    }, 60000); // 60 seconds silence gap
  }
}

/**
 * Sets up the opening background music. It never autoplays:
 * it only starts when the visitor turns sound on (see initSoundToggle).
 */
function initAudio() {
  openingAudio = document.getElementById('bg-music');
  if (!openingAudio) return;

  openingAudio.loop = false; // Disable default looping to allow silence gap
  openingAudio.volume = 1.0;

  // After the track ends, wait 60 seconds before playing again (landing page only)
  openingAudio.addEventListener('ended', scheduleLandingLoop);
}

/**
 * Corner button that turns all sound on/off. Starts OFF on every visit.
 */
function initSoundToggle() {
  const btn = document.getElementById('sound-toggle');
  if (!btn) return;

  const render = () => {
    btn.setAttribute('aria-pressed', String(soundEnabled));
    btn.setAttribute('aria-label', soundEnabled ? '關閉音效' : '開啟音效');
    btn.querySelector('.sound-toggle__label').textContent = soundEnabled ? '音效 開' : '音效 關';
    btn.classList.toggle('is-on', soundEnabled);
  };

  btn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
      ensureAudioLoaded();
      const landing = document.getElementById('landing-selector');
      const onLanding = landing && !landing.classList.contains('hidden');
      if (openingAudio && onLanding) {
        openingAudio.preload = 'auto';
        openingAudio.play().catch(() => {});
      }
    } else {
      if (loopTimeout) clearTimeout(loopTimeout);
      if (openingAudio) openingAudio.pause();
      [...Object.values(audioCache || {}), ...hoverPool].forEach(a => a.pause());
    }
    render();
  });

  render();
}

/**
 * Fades out an audio element smoothly.
 */
function fadeOutAudio(audio, duration = 1500) {
  if (!audio) return;
  const startVolume = audio.volume;
  const steps = 30;
  const intervalTime = duration / steps;
  const volumeStep = startVolume / steps;
  
  let currentStep = 0;
  const fadeInterval = setInterval(() => {
    currentStep++;
    if (audio.volume - volumeStep > 0) {
      audio.volume -= volumeStep;
    } else {
      audio.volume = 0;
    }
    
    if (currentStep >= steps) {
      clearInterval(fadeInterval);
      audio.pause();
      audio.volume = startVolume; // Reset volume for next play
    }
  }, intervalTime);
}

// Tab names used when a project's details entry has no title of its own
const DEFAULT_TAB_TITLES = {
  overview: '設計說明',
  plans: '平面圖',
  sections: '剖面圖',
  elevations: '立面圖',
  renders: '渲染圖'
};

// An image entry like "圖待補：面積表輸出畫面" is drawn as a labelled placeholder box
const isImagePlaceholder = src => typeof src === 'string' && src.startsWith('圖待補');

/**
 * One project list: a paginated card grid, and a detail view with dynamic tabs.
 * All elements are looked up inside `root`, so several panels can use it.
 * @param {HTMLElement} root - the panel element containing the grid and detail markup
 * @param {Array} items - project objects (same shape as projects.js)
 */
function initGallery(root, items) {
  const q = selector => root.querySelector(selector);
  const container = q('.projects-grid');
  const gridView = q('.projects-grid-view');
  const indicator = q('.pagination-indicator');
  const prevBtn = q('.pagination-prev');
  const nextBtn = q('.pagination-next');
  const detailView = q('.project-detail');
  const backBtn = q('.detail-back-btn');
  const coverImage = q('.detail-cover-image');
  const coverPlaceholder = q('.detail-cover-placeholder');
  const projectTitle = q('.detail-project-title');
  const subnavContainer = q('.detail-subnav');
  const contentDisplay = q('.detail-content-display');

  let currentPage = 1;
  let currentProject = null;

  function totalPages() {
    return Math.max(1, Math.ceil(items.length / PROJECTS_PER_PAGE));
  }

  // ---------- Grid ----------
  function render() {
    if (!container) return;

    if (!Array.isArray(items)) {
      container.innerHTML = '<p>Project data is missing or failed to load.</p>';
      return;
    }

    const pages = totalPages();
    if (currentPage > pages) currentPage = pages;
    if (currentPage < 1) currentPage = 1;

    if (indicator) indicator.textContent = `Page ${currentPage} / ${pages}`;
    if (prevBtn) prevBtn.disabled = (currentPage === 1);
    if (nextBtn) nextBtn.disabled = (currentPage === pages);

    container.innerHTML = '';

    const start = (currentPage - 1) * PROJECTS_PER_PAGE;
    items.slice(start, start + PROJECTS_PER_PAGE).forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('data-id', project.id);

      const coverNote = project.coverNote || '封面圖待補';
      const coverHtml = project.coverImage
        ? `<img
            src="${project.coverImage.replace(/"/g, "'")}"
            alt="${project.title}"
            class="media-placeholder__img"
            loading="lazy"
            decoding="async"
            onload="this.style.opacity='1';"
            onerror="this.style.opacity='0'; this.nextElementSibling.style.display='block';"
            style="opacity: 0; transition: opacity var(--transition-normal);"
          >
          <span class="media-placeholder__fallback" style="display: none;">${coverNote}</span>`
        : `<span class="media-placeholder__fallback">${coverNote}</span>`;

      card.innerHTML = `
        <div class="media-placeholder">
          ${coverHtml}
        </div>
        <div class="project-card__info">
          <h3 class="project-card__title">${project.title}</h3>
          <span class="project-card__meta">${project.type} · ${project.year}</span>
        </div>
      `;

      container.appendChild(card);
    });
  }

  // Page change with a short fade
  function changePage(newPage) {
    container.style.opacity = '0';
    setTimeout(() => {
      currentPage = newPage;
      render();
      container.style.opacity = '1';
    }, 200);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) changePage(currentPage - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentPage < totalPages()) changePage(currentPage + 1);
    });
  }

  // ---------- Detail view ----------
  if (container && detailView && gridView && backBtn && subnavContainer) {
    container.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if (!card) return;

      playSfx('dong');

      currentProject = items.find(p => p.id === card.getAttribute('data-id'));
      if (!currentProject) return;

      // Cover image, or a labelled placeholder when there is none yet
      const coverSrc = currentProject.detailImage || currentProject.coverImage;
      if (coverPlaceholder) {
        coverPlaceholder.hidden = Boolean(coverSrc);
        coverPlaceholder.textContent = currentProject.coverNote || '封面圖待補';
      }
      if (coverImage) {
        coverImage.hidden = !coverSrc;
        if (coverSrc) coverImage.src = coverSrc;
        else coverImage.removeAttribute('src');
        coverImage.alt = currentProject.title;
        // Force instant scale down first, then offset to trigger smooth animate zoom
        coverImage.classList.remove('zoomed-in');
        coverImage.offsetHeight; // force reflow
        coverImage.classList.add('zoomed-in');
      }
      if (projectTitle) projectTitle.textContent = currentProject.title;

      const firstTab = renderSubnav(currentProject);
      renderCategory(firstTab);

      gridView.classList.add('fade-out');
      setTimeout(() => {
        detailView.classList.remove('hidden');
        detailView.offsetHeight; // force reflow
        detailView.classList.add('active');
      }, 200);
    });

    backBtn.addEventListener('click', () => {
      detailView.classList.remove('active');
      detailView.classList.add('hidden');
      gridView.classList.remove('fade-out');
      if (coverImage) coverImage.classList.remove('zoomed-in');
    });
  }

  // A tab is shown only when it has something to show
  function tabHasContent(tab) {
    if (!tab) return false;
    const hasImages = Array.isArray(tab.images) && tab.images.length > 0;
    const hasSections = Array.isArray(tab.sections) && tab.sections.length > 0;
    return Boolean(tab.text) || hasSections || hasImages;
  }

  // Builds the tab buttons from the project's details, in the order they are written.
  // Returns the key of the first tab.
  function renderSubnav(project) {
    subnavContainer.innerHTML = '';
    const details = project.details || project.content || {};
    const keys = Object.keys(details).filter(key => tabHasContent(details[key]));

    keys.forEach((key, i) => {
      const btn = document.createElement('button');
      btn.setAttribute('data-category', key);
      btn.textContent = details[key].title || DEFAULT_TAB_TITLES[key] || key;
      if (i === 0) btn.className = 'active';

      btn.addEventListener('click', () => {
        subnavContainer.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCategory(key);
      });

      subnavContainer.appendChild(btn);
    });

    return keys[0] || 'overview';
  }

  // An entry is an image path / "圖待補：…" string, or { src, caption } to put a line of explanation under it
  function makeImageItem(entry, className, category) {
    const src = typeof entry === 'string' ? entry : entry.src;
    const caption = typeof entry === 'string' ? '' : (entry.caption || '');
    const item = document.createElement('div');
    item.className = className;

    if (isImagePlaceholder(src)) {
      const ph = document.createElement('div');
      ph.className = 'img-ph';
      ph.setAttribute('role', 'img');
      ph.setAttribute('aria-label', src);
      ph.textContent = src;
      item.appendChild(ph);
    } else {
      const img = document.createElement('img');
      img.src = src;
      img.alt = caption || category;
      img.loading = 'lazy';
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        if (window.openLightboxImage) window.openLightboxImage(img.src);
      });
      item.appendChild(img);

      // 僅在 plans 或 sections 類別顯示檔名
      if (category === 'plans' || category === 'sections') {
        const span = document.createElement('span');
        span.className = 'image-filename';
        span.textContent = src.split('/').pop().replace(/\.(webp|jpg|jpeg|png)$/i, '');
        item.appendChild(span);
      }
    }

    if (caption) {
      const p = document.createElement('p');
      p.className = 'image-caption';
      p.textContent = caption;
      item.appendChild(p);
    }
    return item;
  }

  // Renders one tab: text, then titled paragraphs, then images
  function renderCategory(category) {
    if (!currentProject || !contentDisplay) return;

    contentDisplay.style.opacity = '0';

    setTimeout(() => {
      contentDisplay.innerHTML = '';
      contentDisplay.scrollTop = 0;

      const details = currentProject.details || currentProject.content;
      const tab = details && details[category];
      if (!tabHasContent(tab)) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'detail-empty-text';
        emptyMsg.textContent = '尚無內容';
        contentDisplay.appendChild(emptyMsg);
        contentDisplay.style.opacity = '1';
        return;
      }

      let lastText = null;
      if (tab.text) {
        const p = document.createElement('p');
        p.className = 'detail-overview-text';
        p.textContent = tab.text;
        contentDisplay.appendChild(p);
        lastText = p;
      }

      (tab.sections || []).forEach(section => {
        const h = document.createElement('h4');
        h.className = 'detail-section-heading';
        h.textContent = section.heading;
        const p = document.createElement('p');
        p.className = 'detail-overview-text';
        p.textContent = section.text;
        contentDisplay.append(h, p);
        lastText = p;
      });

      const images = Array.isArray(tab.images) ? tab.images : [];
      if (images.length > 0) {
        if (lastText) lastText.style.marginBottom = 'var(--space-md)';
        // Overview images sit in a small grid; drawing tabs show each image full width
        const isOverview = category === 'overview';
        const wrap = document.createElement('div');
        wrap.className = isOverview
          ? 'overview-images-grid' + (tab.wide ? ' overview-images-grid--wide' : '')
          : 'detail-gallery';
        images.forEach(src => {
          wrap.appendChild(makeImageItem(src, isOverview ? 'overview-image-item' : 'detail-image-item', category));
        });
        contentDisplay.appendChild(wrap);
      }

      contentDisplay.style.opacity = '1';
    }, 150);
  }

  return { render };
}

/**
 * Initializes the Lightbox feature for image viewing.
 */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');

  if (!lightbox || !lightboxImg || !closeBtn) return;

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightboxImg.src = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // 將openLightbox暴露給外部使用(供圖片渲染時綁定點擊事件)
  window.openLightboxImage = openLightbox;
}

