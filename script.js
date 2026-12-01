let currentPage = 1;
const PROJECTS_PER_PAGE = 3;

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
  // (see enterMainContent), so its cover images don't slow down the first screen.
  initProjectsPagination();
  initLandingSelector();
  initNavigation();
  initAudio();
  initSoundToggle();
  initProjectDetails();
  initLightbox();

  // Trigger side images slide-in animation
  setTimeout(() => {
    document.querySelectorAll('.landing-side-img').forEach(img => {
      img.classList.add('active');
    });
  }, 100);
});

/**
 * Renders the projects list into the projects grid container with pagination support.
 */
function renderProjects() {
  const container = document.getElementById('projects-container');
  const indicator = document.getElementById('pagination-indicator');
  const prevBtn = document.getElementById('pagination-prev');
  const nextBtn = document.getElementById('pagination-next');
  
  if (!container) return;

  if (typeof projects === 'undefined' || !Array.isArray(projects)) {
    container.innerHTML = '<p>Project data is missing or failed to load.</p>';
    return;
  }

  // Calculate pages
  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  // Update indicators and button states
  if (indicator) {
    indicator.textContent = `Page ${currentPage} / ${totalPages}`;
  }
  if (prevBtn) {
    prevBtn.disabled = (currentPage === 1);
  }
  if (nextBtn) {
    nextBtn.disabled = (currentPage === totalPages);
  }

  container.innerHTML = ''; // Clear skeleton placeholders if any

  // Slice projects for current page
  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const end = start + PROJECTS_PER_PAGE;
  const pageProjects = projects.slice(start, end);

  pageProjects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-id', project.id);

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
        <span class="media-placeholder__fallback" style="display: none;">封面圖待補</span>`
      : `<span class="media-placeholder__fallback">封面圖待補</span>`;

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

/**
 * Initializes click event listeners for the projects pagination buttons.
 */
function initProjectsPagination() {
  const prevBtn = document.getElementById('pagination-prev');
  const nextBtn = document.getElementById('pagination-next');

  if (!prevBtn || !nextBtn) return;

  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      changeProjectsPage(currentPage - 1);
    }
  });

  nextBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
    if (currentPage < totalPages) {
      changeProjectsPage(currentPage + 1);
    }
  });
}

/**
 * Changes the active projects grid page with a smooth fade out/in transition.
 * @param {number} newPage - The page number to switch to.
 */
function changeProjectsPage(newPage) {
  const container = document.getElementById('projects-container');
  if (!container) return;

  // 1. Smoothly fade out container
  container.style.opacity = '0';

  setTimeout(() => {
    // 2. Update page index and re-render
    currentPage = newPage;
    renderProjects();

    // 3. Smoothly fade in container
    container.style.opacity = '1';
  }, 200);
}


/**
 * Initializes the Landing Selector screen cards and smooth transitions.
 */
function initLandingSelector() {
  const landingSelector = document.getElementById('landing-selector');
  const mainContent = document.getElementById('main-content');
  const aiPlaceholder = document.getElementById('ai-project-placeholder');
  const backToLandingBtn = document.getElementById('back-to-landing');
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

      if (target === 'portfolio') {
        // 2. Zoom the clicked card
        card.classList.add('active-zoom');

        // 3. Smooth transition to portfolio main content after zoom (1.0s)
        setTimeout(() => {
          landingSelector.classList.add('hidden');
          renderProjects();
          mainContent.classList.remove('hidden');

          // Switch to home panel immediately upon entering the portfolio
          switchPanel('panel-home');

          // Dispatch resize event to let the background canvas recalculate
          window.dispatchEvent(new Event('resize'));
        }, 950);
      } 
      else if (target === 'ai-project') {
        // 2. Smooth transition to AI placeholder (800ms to allow slide-out)
        setTimeout(() => {
          landingSelector.classList.add('hidden');
          if (aiPlaceholder) {
            aiPlaceholder.classList.remove('hidden');
          }
        }, 800);
      }
    });
  });

  // Back button on AI Placeholder screen
  if (backToLandingBtn && aiPlaceholder) {
    backToLandingBtn.addEventListener('click', () => {
      aiPlaceholder.classList.add('hidden');
      // Reset side images fade-out state
      document.querySelectorAll('.landing-side-img').forEach(img => {
        img.classList.remove('fade-out');
        img.classList.add('active'); // Re-trigger slide-in
      });
      // Reset quote fade-out state
      const quote = document.querySelector('.landing-quote');
      if (quote) {
        quote.classList.remove('fade-out');
      }

      // Reset all cards transition state to fix the bug where cards disappeared
      cards.forEach(c => {
        c.classList.remove('fade-out', 'active-zoom');
      });

      landingSelector.classList.remove('hidden');

      // Reset panels to home panel for future entry
      switchPanel('panel-home');

      // Background music only resumes if the visitor has turned sound on
      if (soundEnabled) {
        if (openingAudio.currentTime === 0 && openingAudio.paused) {
          openingAudio.play().catch(() => {});
        } else {
          scheduleLandingLoop();
        }
      }
    });
  }
}

function initNavigation() {
  const navItems = document.querySelectorAll('.hero-nav__item');
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      const target = item.getAttribute('data-target');
      if (target) {
        switchPanel(`panel-${target}`);
      }
    });

    item.addEventListener('mouseenter', playHover);
  });
}

/**
 * Switches the active panel using a horizontal slide transition.
 * @param {string} targetPanelId - The ID of the panel to switch to.
 */
function switchPanel(targetPanelId) {
  const targetPanel = document.getElementById(targetPanelId);
  if (!targetPanel) return;

  const currentActive = document.querySelector('.panel.active');

  // If the target panel is already active, do nothing
  if (currentActive === targetPanel) return;

  // 1. Handle exiting panel animation
  if (currentActive) {
    currentActive.classList.remove('active');
    currentActive.classList.add('exit');
  }

  // 2. Reset other panels to right offscreen (remove .active and .exit)
  const panels = document.querySelectorAll('.panel');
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

/**
 * Initializes the Project Detail View functionality (opening/closing and category sub-nav)
 */
function initProjectDetails() {
  const container = document.getElementById('projects-container');
  const detailView = document.getElementById('project-detail');
  const gridView = document.getElementById('projects-grid-view');
  const backBtn = document.getElementById('project-detail-back');
  const subnavContainer = document.querySelector('.detail-subnav');
  const contentDisplay = document.getElementById('detail-content-display');

  if (!container || !detailView || !gridView || !backBtn || !subnavContainer) return;

  let currentProject = null;

  // 1. Open project detail
  container.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;

    playSfx('dong');

    const projId = card.getAttribute('data-id');
    currentProject = projects.find(p => p.id === projId);
    if (!currentProject) return;

    // Set detail cover image and title
    const coverImage = document.getElementById('detail-cover-image');
    const projectTitle = document.getElementById('detail-project-title');
    const coverPlaceholder = document.getElementById('detail-cover-placeholder');
    const coverSrc = currentProject.detailImage || currentProject.coverImage;
    if (coverPlaceholder) coverPlaceholder.hidden = Boolean(coverSrc);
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
    if (projectTitle) {
      projectTitle.textContent = currentProject.title;
    }

    // Render subnav buttons dynamically
    renderSubnav(currentProject);

    // Render default overview text
    renderCategory('overview');

    // Fade out grid and fade in detail view
    gridView.classList.add('fade-out');
    
    // Wait for grid fade out to complete before showing detail side content animation
    setTimeout(() => {
      detailView.classList.remove('hidden');
      detailView.offsetHeight; // force reflow
      detailView.classList.add('active');
    }, 200);
  });

  // Dynamically renders the category navigation tabs based on project details
  function renderSubnav(project) {
    subnavContainer.innerHTML = '';
    
    const categories = [
      { key: 'overview', title: '設計說明' },
      { key: 'plans', title: '平面圖' },
      { key: 'sections', title: '剖面圖' },
      { key: 'elevations', title: '立面圖' },
      { key: 'renders', title: '渲染圖' }
    ];
    
    const projData = project.details || project.content;
    
    categories.forEach(cat => {
      let show = false;
      if (cat.key === 'overview') {
        show = true;
      } else if (projData && projData[cat.key]) {
        const catData = projData[cat.key];
        if (catData.images && Array.isArray(catData.images) && catData.images.length > 0) {
          show = true;
        }
      }
      
      if (show) {
        const btn = document.createElement('button');
        btn.setAttribute('data-category', cat.key);
        btn.textContent = cat.title;
        if (cat.key === 'overview') {
          btn.className = 'active';
        }
        
        btn.addEventListener('click', () => {
          const buttons = subnavContainer.querySelectorAll('button');
          buttons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderCategory(cat.key);
        });
        
        subnavContainer.appendChild(btn);
      }
    });
  }

  // 3. Render content category
  function renderCategory(category) {
    if (!currentProject || !contentDisplay) return;

    // Fade out old content
    contentDisplay.style.opacity = '0';

    setTimeout(() => {
      contentDisplay.innerHTML = '';
      
      const details = currentProject.details || currentProject.content;
      if (!details || !details[category]) {
        contentDisplay.innerHTML = '<p>無可用資料。</p>';
        contentDisplay.style.opacity = '1';
        return;
      }

      if (category === 'overview') {
        const p = document.createElement('p');
        p.className = 'detail-overview-text';
        p.textContent = details.overview.text;
        contentDisplay.appendChild(p);

        // 如果 details.overview.images 存在且有圖片，則在文字下方渲染圖片
        if (details.overview.images && Array.isArray(details.overview.images) && details.overview.images.length > 0) {
          p.style.marginBottom = 'var(--space-md)';
          
          const gridContainer = document.createElement('div');
          gridContainer.className = 'overview-images-grid';
          
          details.overview.images.forEach(imgSrc => {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'overview-image-item';
            
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = 'Overview diagram';
            img.loading = 'lazy';
            img.style.cursor = 'pointer';
            
            img.addEventListener('click', () => {
              if (window.openLightboxImage) {
                window.openLightboxImage(img.src);
              }
            });
            
            imgContainer.appendChild(img);
            gridContainer.appendChild(imgContainer);
          });
          
          contentDisplay.appendChild(gridContainer);
        }
      } else {
        // plans, sections, elevations, or renders: display images
        const categoryData = details[category];
        const images = (categoryData && categoryData.images) ? categoryData.images : [];

        if (images.length === 0) {
          const emptyMsg = document.createElement('p');
          emptyMsg.className = 'detail-empty-text';
          emptyMsg.textContent = '尚無內容';
          contentDisplay.appendChild(emptyMsg);
        } else {
          const galleryContainer = document.createElement('div');
          galleryContainer.className = 'detail-gallery';
          
          images.forEach(imgSrc => {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'detail-image-item';
            
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = category;
            img.loading = 'lazy';
            img.style.cursor = 'pointer';
            
            img.addEventListener('click', () => {
              if (window.openLightboxImage) {
                window.openLightboxImage(img.src);
              }
            });
            
            imgContainer.appendChild(img);
            
            // 僅在 plans 或 sections 類別顯示檔名
            if (category === 'plans' || category === 'sections') {
              const filename = imgSrc.split('/').pop().replace(/\.(webp|jpg|jpeg|png)$/i, '');
              const span = document.createElement('span');
              span.className = 'image-filename';
              span.textContent = filename;
              imgContainer.appendChild(span);
            }
            
            galleryContainer.appendChild(imgContainer);
          });
          
          contentDisplay.appendChild(galleryContainer);
        }
      }

      // Fade in new content
      contentDisplay.style.opacity = '1';
    }, 150);
  }

  // 4. Back button click
  backBtn.addEventListener('click', () => {
    detailView.classList.remove('active');
    detailView.classList.add('hidden');
    gridView.classList.remove('fade-out');

    // Reset zoom state of cover image
    const coverImage = document.getElementById('detail-cover-image');
    if (coverImage) {
      coverImage.classList.remove('zoomed-in');
    }
  });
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

