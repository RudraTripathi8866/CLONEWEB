/**
 * SAFLIX - Modern Streaming Web Application Logic
 * Stories That Stay With You.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // State Store
  // ==========================================
  const state = {
    movies: moviesData || [],
    heroMovie: null,
    myList: JSON.parse(localStorage.getItem('saflix_mylist')) || [101, 102, 106, 110], // Pre-populate some favorites for demo
    watchHistory: JSON.parse(localStorage.getItem('saflix_history')) || [101, 107],
    ratings: JSON.parse(localStorage.getItem('saflix_ratings')) || {},
    currentTheme: localStorage.getItem('saflix_theme') || 'cyan',
    currentFilter: 'all',
    searchQuery: '',
    userProfile: JSON.parse(localStorage.getItem('saflix_user')) || {
      username: 'Alex Sterling',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      memberSince: '2024'
    },
    activeModalMovie: null,
    activePlayerMovie: null,
    heroAutoRotateTimer: null,
    heroIndex: 0
  };

  // DOM Elements
  const header = document.querySelector('.saflix-header');
  const heroSection = document.getElementById('heroSection');
  const heroBackdrop = document.getElementById('heroBackdrop');
  const heroTitle = document.getElementById('heroTitle');
  const heroRating = document.getElementById('heroRating');
  const heroYear = document.getElementById('heroYear');
  const heroDuration = document.getElementById('heroDuration');
  const heroGenres = document.getElementById('heroGenres');
  const heroDescription = document.getElementById('heroDescription');
  const heroWatchBtn = document.getElementById('heroWatchBtn');
  const heroInfoBtn = document.getElementById('heroInfoBtn');
  const heroListBtn = document.getElementById('heroListBtn');
  const heroSelector = document.getElementById('heroSelector');
  const categoryTabs = document.getElementById('categoryTabs');
  const rowsContainer = document.getElementById('rowsContainer');
  const searchGridContainer = document.getElementById('searchGridContainer');
  const searchResultsGrid = document.getElementById('searchResultsGrid');
  const searchResultsTitle = document.getElementById('searchResultsTitle');
  const searchInput = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const myListBadge = document.getElementById('myListBadge');

  // Modals
  const detailsModal = document.getElementById('detailsModal');
  const detailsModalClose = document.getElementById('detailsModalClose');
  const playerModal = document.getElementById('playerModal');
  const playerCloseBtn = document.getElementById('playerCloseBtn');
  const mainVideo = document.getElementById('mainVideo');
  const playerMovieTitle = document.getElementById('playerMovieTitle');
  const centerPlayBtn = document.getElementById('centerPlayBtn');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const rewindBtn = document.getElementById('rewindBtn');
  const forwardBtn = document.getElementById('forwardBtn');
  const scrubberContainer = document.getElementById('scrubberContainer');
  const scrubberProgress = document.getElementById('scrubberProgress');
  const scrubberTooltip = document.getElementById('scrubberTooltip');
  const timeDisplay = document.getElementById('timeDisplay');
  const volumeBtn = document.getElementById('volumeBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  const speedSelect = document.getElementById('speedSelect');
  const pipBtn = document.getElementById('pipBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const playerControlsOverlay = document.getElementById('playerControlsOverlay');

  // Profile Modal
  const profilePill = document.getElementById('profilePill');
  const profileModal = document.getElementById('profileModal');
  const profileModalClose = document.getElementById('profileModalClose');
  const profileAvatarImg = document.getElementById('profileAvatarImg');
  const profileNameText = document.getElementById('profileNameText');
  const statSavedCount = document.getElementById('statSavedCount');
  const statHistoryCount = document.getElementById('statHistoryCount');
  const statFavGenre = document.getElementById('statFavGenre');
  const clearStorageBtn = document.getElementById('clearStorageBtn');

  // Toast Container
  const toastContainer = document.getElementById('toastContainer');

  // ==========================================
  // Initialization
  // ==========================================
  function init() {
    applyTheme(state.currentTheme);
    setupHeaderScroll();
    setupUserProfile();
    updateMyListBadge();
    
    // Select Hero Movie (featured movie or default first)
    const featuredMovies = state.movies.filter(m => m.featured);
    state.heroMovie = featuredMovies.length > 0 ? featuredMovies[0] : state.movies[0];
    renderHero(state.heroMovie);
    const heroFeaturedList = featuredMovies.slice(0, 4);
    renderHeroSelector(heroFeaturedList);
    startHeroAutoRotate(heroFeaturedList);

    // Render Category Tabs & Content Rows
    renderCategoryTabs();
    renderContentRows();

    // Event Listeners & Modals Setup
    setupModalTabs();
    setupPlayerInteractions();
    setupEventListeners();
  }

  // ==========================================
  // Color Theme Manager
  // ==========================================
  function applyTheme(themeName) {
    state.currentTheme = themeName;
    localStorage.setItem('saflix_theme', themeName);
    document.body.classList.remove('theme-cyan', 'theme-violet', 'theme-gold', 'theme-crimson');
    if (themeName !== 'cyan') {
      document.body.classList.add(`theme-${themeName}`);
    }
    document.querySelectorAll('.theme-swatch').forEach(sw => {
      sw.classList.toggle('active', sw.dataset.theme === themeName);
    });
  }

  // ==========================================
  // Header & Scroll
  // ==========================================
  function setupHeaderScroll() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  function setupUserProfile() {
    if (profileAvatarImg) profileAvatarImg.src = state.userProfile.avatar;
    if (profileNameText) profileNameText.textContent = state.userProfile.username;
    const navProfileImg = document.querySelector('.profile-pill .profile-avatar');
    if (navProfileImg) navProfileImg.src = state.userProfile.avatar;
    const navProfileName = document.querySelector('.profile-pill .profile-name');
    if (navProfileName) navProfileName.textContent = state.userProfile.username;
  }

  function updateMyListBadge() {
    if (myListBadge) {
      myListBadge.textContent = state.myList.length;
    }
  }

  // ==========================================
  // Hero Spotlight & Auto-Rotate
  // ==========================================
  function renderHero(movie) {
    if (!movie) return;
    state.heroMovie = movie;

    if (heroBackdrop) heroBackdrop.src = movie.backdrop;
    if (heroTitle) heroTitle.textContent = movie.title;
    if (heroRating) heroRating.innerHTML = `★ ${movie.rating}`;
    if (heroYear) heroYear.textContent = movie.year;
    if (heroDuration) heroDuration.textContent = movie.duration;
    if (heroDescription) heroDescription.textContent = movie.description;

    if (heroGenres) {
      heroGenres.innerHTML = movie.genres.map(g => `<span class="badge badge-age">${g}</span>`).join('');
    }

    const isSaved = state.myList.includes(movie.id);

    if (heroWatchBtn) {
      heroWatchBtn.onclick = () => openVideoPlayer(movie);
    }
    if (heroInfoBtn) {
      heroInfoBtn.onclick = () => openDetailsModal(movie.id);
    }
    if (heroListBtn) {
      heroListBtn.innerHTML = `<span class="btn-icon">${isSaved ? '✓' : '+'}</span> ${isSaved ? 'Saved' : 'My List'}`;
      heroListBtn.onclick = () => {
        toggleMyList(movie.id);
        const updated = state.myList.includes(movie.id);
        heroListBtn.innerHTML = `<span class="btn-icon">${updated ? '✓' : '+'}</span> ${updated ? 'Saved' : 'My List'}`;
      };
    }
  }

  function renderHeroSelector(featuredList) {
    if (!heroSelector) return;
    heroSelector.innerHTML = featuredList.map(m => `
      <div class="hero-thumb ${m.id === state.heroMovie.id ? 'active' : ''}" data-id="${m.id}">
        <img src="${m.poster}" alt="${m.title}" loading="lazy" />
        <div class="hero-thumb-progress"></div>
      </div>
    `).join('');

    heroSelector.querySelectorAll('.hero-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const id = parseInt(thumb.dataset.id);
        const selected = state.movies.find(m => m.id === id);
        if (selected) {
          state.heroIndex = featuredList.findIndex(m => m.id === id);
          heroSelector.querySelectorAll('.hero-thumb').forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
          renderHero(selected);
        }
      });
    });
  }

  function startHeroAutoRotate(featuredList) {
    if (!featuredList || featuredList.length <= 1) return;
    clearInterval(state.heroAutoRotateTimer);

    state.heroAutoRotateTimer = setInterval(() => {
      state.heroIndex = (state.heroIndex + 1) % featuredList.length;
      const nextMovie = featuredList[state.heroIndex];
      renderHero(nextMovie);
      renderHeroSelector(featuredList);
    }, 8000);

    // Pause on hover
    if (heroSection) {
      heroSection.onmouseenter = () => clearInterval(state.heroAutoRotateTimer);
      heroSection.onmouseleave = () => startHeroAutoRotate(featuredList);
    }
  }

  // ==========================================
  // Category Tabs & Filtering
  // ==========================================
  const TAB_CATEGORIES = [
    { id: 'all', label: 'All Titles' },
    { id: 'trending', label: '🔥 Trending' },
    { id: 'movies', label: 'Movies' },
    { id: 'tv', label: 'TV Shows' },
    { id: 'mylist', label: 'My List' },
    { id: 'toprated', label: 'Top Rated' },
    { id: 'scifi', label: 'Sci-Fi' },
    { id: 'action', label: 'Action' },
    { id: 'animation', label: 'Animation' }
  ];

  function renderCategoryTabs() {
    if (!categoryTabs) return;
    categoryTabs.innerHTML = TAB_CATEGORIES.map(tab => `
      <button class="tab-btn ${tab.id === state.currentFilter ? 'active' : ''}" data-filter="${tab.id}">
        ${tab.label} ${tab.id === 'mylist' ? `<span class="nav-badge">${state.myList.length}</span>` : ''}
      </button>
    `).join('');

    categoryTabs.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        categoryTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentFilter = btn.dataset.filter;
        renderFilteredView();
      });
    });
  }

  // ==========================================
  // Content Rows & Grid Rendering
  // ==========================================
  const ROW_CONFIGS = [
    { title: 'Trending Now', filter: m => m.trending },
    { title: 'Popular on SAFLIX', filter: m => m.rating >= 8.5 },
    { title: 'Top Rated Movies', filter: m => m.topRated && m.type === 'movie' },
    { title: 'Action & Adventure', filter: m => m.genres.includes('Action') || m.genres.includes('Adventure') },
    { title: 'Sci-Fi & Cyberpunk', filter: m => m.genres.includes('Sci-Fi') || m.genres.includes('Cyberpunk') },
    { title: 'Drama & Thrillers', filter: m => m.genres.includes('Drama') || m.genres.includes('Thriller') },
    { title: 'Horror & Mystery', filter: m => m.genres.includes('Horror') || m.genres.includes('Mystery') },
    { title: 'Animation & Anime', filter: m => m.genres.includes('Animation') },
    { title: 'TV Shows & Mini-Series', filter: m => m.type === 'tv' },
    { title: 'Recently Added', filter: m => m.recentlyAdded }
  ];

  function renderContentRows() {
    if (!rowsContainer) return;
    searchGridContainer.style.display = 'none';
    rowsContainer.style.display = 'block';

    let html = '';

    // My List Row (if any items exist)
    const myListMovies = state.movies.filter(m => state.myList.includes(m.id));
    if (myListMovies.length > 0) {
      html += createRowHTML('My List', myListMovies, 'mylist-row');
    }

    // Default Rows
    ROW_CONFIGS.forEach((config, idx) => {
      const rowMovies = state.movies.filter(config.filter);
      if (rowMovies.length > 0) {
        html += createRowHTML(config.title, rowMovies, `row-${idx}`);
      }
    });

    rowsContainer.innerHTML = html;
    attachCardEvents();
    setupRowScrollButtons();
  }

  function createRowHTML(title, moviesList, rowId) {
    return `
      <section class="content-section" id="${rowId}">
        <div class="section-header">
          <div class="section-title-group">
            <div class="section-indicator"></div>
            <h2 class="section-title">${title}</h2>
          </div>
          <div class="row-controls">
            <button class="scroll-btn scroll-left" data-target="${rowId}"><i class="fa-solid fa-chevron-left"></i> ‹</button>
            <button class="scroll-btn scroll-right" data-target="${rowId}"><i class="fa-solid fa-chevron-right"></i> ›</button>
          </div>
        </div>
        <div class="cards-row" id="container-${rowId}">
          ${moviesList.map(m => createCardHTML(m)).join('')}
        </div>
      </section>
    `;
  }

  function createCardHTML(movie) {
    const isSaved = state.myList.includes(movie.id);
    return `
      <div class="movie-card" data-id="${movie.id}">
        <div class="card-poster-wrapper">
          <span class="card-quality-tag">${movie.quality || '4K'}</span>
          <img class="card-poster" src="${movie.poster}" alt="${movie.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80'" />
          <div class="card-overlay">
            <button class="card-play-btn" title="Watch Now">▶</button>
            <div class="card-info">
              <h3 class="card-title">${movie.title}</h3>
              <div class="card-meta-row">
                <span class="card-rating">★ ${movie.rating}</span>
                <span>${movie.year}</span>
                <span>${movie.duration}</span>
              </div>
              <div class="card-actions-row">
                <button class="card-btn-action card-btn-info">ⓘ Info</button>
                <button class="card-btn-action card-btn-list ${isSaved ? 'added' : ''}" data-id="${movie.id}">
                  ${isSaved ? '✓ Saved' : '+ List'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachCardEvents() {
    document.querySelectorAll('.movie-card').forEach(card => {
      const id = parseInt(card.dataset.id);
      const movie = state.movies.find(m => m.id === id);
      if (!movie) return;

      const playBtn = card.querySelector('.card-play-btn');
      const infoBtn = card.querySelector('.card-btn-info');
      const listBtn = card.querySelector('.card-btn-list');

      if (playBtn) {
        playBtn.onclick = (e) => {
          e.stopPropagation();
          openVideoPlayer(movie);
        };
      }

      if (infoBtn) {
        infoBtn.onclick = (e) => {
          e.stopPropagation();
          openDetailsModal(id);
        };
      }

      if (listBtn) {
        listBtn.onclick = (e) => {
          e.stopPropagation();
          toggleMyList(id);
        };
      }

      card.onclick = () => openDetailsModal(id);
    });
  }

  function setupRowScrollButtons() {
    document.querySelectorAll('.scroll-btn').forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.dataset.target;
        const container = document.getElementById(`container-${targetId}`);
        if (!container) return;
        const scrollAmount = container.clientWidth * 0.75;
        if (btn.classList.contains('scroll-left')) {
          container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      };
    });
  }

  // ==========================================
  // Filtered Tab & Search Handling
  // ==========================================
  function renderFilteredView() {
    const filter = state.currentFilter;
    if (filter === 'all' && !state.searchQuery) {
      renderContentRows();
      return;
    }

    let filtered = [...state.movies];

    if (filter === 'trending') {
      filtered = filtered.filter(m => m.trending);
    } else if (filter === 'movies') {
      filtered = filtered.filter(m => m.type === 'movie');
    } else if (filter === 'tv') {
      filtered = filtered.filter(m => m.type === 'tv');
    } else if (filter === 'mylist') {
      filtered = filtered.filter(m => state.myList.includes(m.id));
    } else if (filter === 'toprated') {
      filtered = filtered.filter(m => m.topRated);
    } else if (filter === 'scifi') {
      filtered = filtered.filter(m => m.genres.includes('Sci-Fi'));
    } else if (filter === 'action') {
      filtered = filtered.filter(m => m.genres.includes('Action'));
    } else if (filter === 'animation') {
      filtered = filtered.filter(m => m.genres.includes('Animation'));
    }

    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      filtered = filtered.filter(m => 
        m.title.toLowerCase().includes(q) ||
        m.genres.some(g => g.toLowerCase().includes(q)) ||
        m.cast.some(c => c.toLowerCase().includes(q)) ||
        m.director.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    }

    renderGridResults(filtered);
  }

  function renderGridResults(moviesList) {
    if (!rowsContainer || !searchGridContainer || !searchResultsGrid) return;
    rowsContainer.style.display = 'none';
    searchGridContainer.style.display = 'block';

    const titleText = state.searchQuery 
      ? `Results for "${state.searchQuery}" (${moviesList.length} titles found)`
      : `${getCategoryLabel(state.currentFilter)} (${moviesList.length} titles)`;

    if (searchResultsTitle) searchResultsTitle.textContent = titleText;

    if (moviesList.length === 0) {
      searchResultsGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3 class="empty-title">No titles found</h3>
          <p class="empty-desc">We couldn't find any movies or TV shows matching your search criteria.</p>
          <button class="btn btn-primary" id="resetSearchBtn">Clear Filter & Search</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetSearchBtn');
      if (resetBtn) {
        resetBtn.onclick = () => {
          state.searchQuery = '';
          state.currentFilter = 'all';
          if (searchInput) searchInput.value = '';
          renderCategoryTabs();
          renderContentRows();
        };
      }
    } else {
      searchResultsGrid.innerHTML = moviesList.map(m => createCardHTML(m)).join('');
      attachCardEvents();
    }
  }

  function getCategoryLabel(filterKey) {
    const found = TAB_CATEGORIES.find(c => c.id === filterKey);
    return found ? found.label : 'Titles';
  }

  // ==========================================
  // Search Input Listener
  // ==========================================
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      if (state.searchQuery) {
        if (searchClearBtn) searchClearBtn.classList.add('visible');
      } else {
        if (searchClearBtn) searchClearBtn.classList.remove('visible');
      }
      renderFilteredView();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.onclick = () => {
      state.searchQuery = '';
      if (searchInput) searchInput.value = '';
      searchClearBtn.classList.remove('visible');
      renderFilteredView();
    };
  }

  // Nav Links Header Filter Binding
  document.querySelectorAll('.nav-link[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const targetNav = link.dataset.nav;
      state.currentFilter = targetNav;
      state.searchQuery = '';
      if (searchInput) searchInput.value = '';
      renderCategoryTabs();
      renderFilteredView();
      window.scrollTo({ top: heroSection.offsetHeight - 80, behavior: 'smooth' });
    });
  });

  // Mobile Bottom Nav Binding
  document.querySelectorAll('.mobile-nav-btn[data-mobilenav]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const navKey = btn.dataset.mobilenav;
      if (navKey === 'search') {
        if (searchInput) searchInput.focus();
        window.scrollTo({ top: heroSection.offsetHeight - 80, behavior: 'smooth' });
      } else {
        state.currentFilter = navKey;
        renderCategoryTabs();
        renderFilteredView();
      }
    });
  });

  // ==========================================
  // Movie Details Modal & Tab Navigation
  // ==========================================
  const MOCK_CAST_AVATARS = [
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80'
  ];

  function setupModalTabs() {
    const modalTabs = document.getElementById('modalTabs');
    if (!modalTabs) return;
    modalTabs.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.onclick = () => {
        modalTabs.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const targetTab = btn.dataset.modaltab;

        const secOverview = document.getElementById('tabSectionOverview');
        const secCast = document.getElementById('tabSectionCast');
        const secTrailer = document.getElementById('tabSectionTrailer');
        const secSimilar = document.getElementById('tabSectionSimilar');

        if (secOverview) secOverview.style.display = targetTab === 'overview' ? 'block' : 'none';
        if (secCast) secCast.style.display = targetTab === 'cast' ? 'block' : 'none';
        if (secTrailer) secTrailer.style.display = targetTab === 'trailer' ? 'block' : 'none';
        if (secSimilar) secSimilar.style.display = targetTab === 'similar' ? 'block' : 'none';

        const modalTrailerVideo = document.getElementById('modalTrailerVideo');
        if (targetTab !== 'trailer' && modalTrailerVideo) {
          modalTrailerVideo.pause();
        }
      };
    });
  }

  function renderCastGrid(movie) {
    const container = document.getElementById('modalCastGrid');
    if (!container || !movie) return;

    const castMembers = movie.cast.map((actor, idx) => ({
      name: actor,
      role: idx === 0 ? 'Lead Protagonist' : (idx === 1 ? 'Co-Star' : 'Supporting Role'),
      avatar: MOCK_CAST_AVATARS[idx % MOCK_CAST_AVATARS.length]
    }));

    castMembers.unshift({
      name: movie.director,
      role: 'Director & Visionary',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80'
    });

    container.innerHTML = castMembers.map(c => `
      <div class="cast-card">
        <img src="${c.avatar}" alt="${c.name}" class="cast-avatar" loading="lazy" />
        <span class="cast-name">${c.name}</span>
        <span class="cast-role">${c.role}</span>
      </div>
    `).join('');
  }

  function setupStarRating(movieId) {
    const widget = document.getElementById('userStarRating');
    const statusText = document.getElementById('ratingStatusText');
    if (!widget) return;

    const currentRating = state.ratings[movieId] || 0;
    updateStarsUI(currentRating);

    widget.querySelectorAll('.star-btn').forEach(star => {
      star.onclick = () => {
        const val = parseInt(star.dataset.star);
        state.ratings[movieId] = val;
        localStorage.setItem('saflix_ratings', JSON.stringify(state.ratings));
        updateStarsUI(val);
        showToast(`You rated "${state.activeModalMovie?.title}" ${val}/5 Stars!`);
      };
    });

    function updateStarsUI(ratingVal) {
      widget.querySelectorAll('.star-btn').forEach(star => {
        const starVal = parseInt(star.dataset.star);
        star.classList.toggle('active', starVal <= ratingVal);
      });
      if (statusText) {
        statusText.textContent = ratingVal > 0 ? `${ratingVal}/5 Stars` : 'Tap to rate';
      }
    }
  }

  function openDetailsModal(movieId) {
    const movie = state.movies.find(m => m.id === movieId);
    if (!movie || !detailsModal) return;

    state.activeModalMovie = movie;
    const isSaved = state.myList.includes(movie.id);

    const bannerImg = detailsModal.querySelector('.modal-banner-img');
    const posterImg = detailsModal.querySelector('.modal-poster');
    const titleEl = detailsModal.querySelector('.modal-title');
    const synopsisEl = detailsModal.querySelector('.modal-synopsis');
    const pillsRow = detailsModal.querySelector('.modal-pills-row');
    const creditsGrid = detailsModal.querySelector('.modal-credits');
    const actionWatchBtn = detailsModal.querySelector('#modalWatchBtn');
    const actionListBtn = detailsModal.querySelector('#modalListBtn');
    const similarContainer = detailsModal.querySelector('#modalSimilarRow');
    const modalTrailerVideo = detailsModal.querySelector('#modalTrailerVideo');

    if (bannerImg) bannerImg.src = movie.backdrop;
    if (posterImg) posterImg.src = movie.poster;
    if (titleEl) titleEl.textContent = movie.title;
    if (synopsisEl) synopsisEl.textContent = movie.description;
    if (modalTrailerVideo) modalTrailerVideo.src = movie.videoUrl;

    if (pillsRow) {
      pillsRow.innerHTML = `
        <span class="badge badge-brand">${movie.quality}</span>
        <span class="badge badge-rating">★ ${movie.rating}</span>
        <span class="badge badge-age">${movie.ageRating}</span>
        <span class="badge badge-age">${movie.year}</span>
        <span class="badge badge-age">${movie.duration}</span>
        ${movie.genres.map(g => `<span class="badge badge-quality">${g}</span>`).join('')}
      `;
    }

    if (creditsGrid) {
      creditsGrid.innerHTML = `
        <div class="credit-item">
          <h5>Director</h5>
          <p>${movie.director}</p>
        </div>
        <div class="credit-item">
          <h5>Starring Cast</h5>
          <p>${movie.cast.join(', ')}</p>
        </div>
        <div class="credit-item">
          <h5>Content Rating</h5>
          <p>${movie.ageRating} (Suitable for ${movie.ageRating})</p>
        </div>
      `;
    }

    renderCastGrid(movie);
    setupStarRating(movie.id);

    // Reset to Overview tab
    const firstTabBtn = detailsModal.querySelector('.modal-tab-btn[data-modaltab="overview"]');
    if (firstTabBtn) firstTabBtn.click();

    if (actionWatchBtn) {
      actionWatchBtn.onclick = () => {
        closeDetailsModal();
        openVideoPlayer(movie);
      };
    }

    if (actionListBtn) {
      actionListBtn.textContent = isSaved ? '✓ Saved to My List' : '+ Add to My List';
      actionListBtn.onclick = () => {
        toggleMyList(movie.id);
        const updatedSaved = state.myList.includes(movie.id);
        actionListBtn.textContent = updatedSaved ? '✓ Saved to My List' : '+ Add to My List';
      };
    }

    // Similar Movies
    if (similarContainer) {
      const similar = state.movies
        .filter(m => m.id !== movie.id && m.genres.some(g => movie.genres.includes(g)))
        .slice(0, 5);

      similarContainer.innerHTML = similar.map(m => createCardHTML(m)).join('');
      attachCardEvents();
    }

    detailsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailsModal() {
    if (detailsModal) {
      detailsModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  if (detailsModalClose) {
    detailsModalClose.onclick = closeDetailsModal;
  }
  if (detailsModal) {
    detailsModal.onclick = (e) => {
      if (e.target === detailsModal) closeDetailsModal();
    };
  }

  // ==========================================
  // Custom Video Player Modal
  // ==========================================
  function openVideoPlayer(movie) {
    if (!movie || !playerModal || !mainVideo) return;
    state.activePlayerMovie = movie;

    if (playerMovieTitle) playerMovieTitle.textContent = movie.title;
    mainVideo.src = movie.videoUrl;
    
    // Add to Watch History
    if (!state.watchHistory.includes(movie.id)) {
      state.watchHistory.push(movie.id);
      localStorage.setItem('saflix_history', JSON.stringify(state.watchHistory));
    }

    playerModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Auto Play with graceful fallback for browser media restrictions
    const playPromise = mainVideo.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        updatePlayPauseIcons(true);
      }).catch(err => {
        console.log("Video playback waiting for user action or codec support:", err.message);
        updatePlayPauseIcons(false);
      });
    }

    setupControlsAutohide();
  }

  function closeVideoPlayer() {
    if (!playerModal || !mainVideo) return;
    mainVideo.pause();
    mainVideo.src = '';
    playerModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  if (playerCloseBtn) playerCloseBtn.onclick = closeVideoPlayer;

  function updatePlayPauseIcons(isPlaying) {
    if (playPauseBtn) playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
    if (centerPlayBtn) centerPlayBtn.style.display = isPlaying ? 'none' : 'flex';
  }

  if (playPauseBtn) {
    playPauseBtn.onclick = () => {
      if (mainVideo.paused) {
        mainVideo.play();
        updatePlayPauseIcons(true);
      } else {
        mainVideo.pause();
        updatePlayPauseIcons(false);
      }
    };
  }

  if (centerPlayBtn) {
    centerPlayBtn.onclick = () => {
      mainVideo.play();
      updatePlayPauseIcons(true);
    };
  }

  if (rewindBtn) {
    rewindBtn.onclick = () => mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10);
  }
  if (forwardBtn) {
    forwardBtn.onclick = () => mainVideo.currentTime = Math.min(mainVideo.duration, mainVideo.currentTime + 10);
  }

  if (mainVideo) {
    mainVideo.addEventListener('timeupdate', () => {
      if (!mainVideo.duration) return;
      const pct = (mainVideo.currentTime / mainVideo.duration) * 100;
      if (scrubberProgress) scrubberProgress.style.width = `${pct}%`;
      if (timeDisplay) {
        timeDisplay.textContent = `${formatTime(mainVideo.currentTime)} / ${formatTime(mainVideo.duration)}`;
      }
    });

    mainVideo.addEventListener('ended', () => {
      updatePlayPauseIcons(false);
      showToast(`Finished watching "${state.activePlayerMovie?.title}"`);
    });
  }

  if (scrubberContainer) {
    scrubberContainer.onclick = (e) => {
      const rect = scrubberContainer.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const pct = clickX / rect.width;
      if (mainVideo.duration) {
        mainVideo.currentTime = pct * mainVideo.duration;
      }
    };
  }

  if (volumeSlider) {
    volumeSlider.oninput = (e) => {
      const val = parseFloat(e.target.value);
      mainVideo.volume = val;
      if (volumeBtn) volumeBtn.textContent = val === 0 ? '🔇' : (val < 0.5 ? '🔉' : '🔊');
    };
  }

  if (volumeBtn) {
    volumeBtn.onclick = () => {
      if (mainVideo.volume > 0) {
        mainVideo.volume = 0;
        if (volumeSlider) volumeSlider.value = 0;
        volumeBtn.textContent = '🔇';
      } else {
        mainVideo.volume = 1;
        if (volumeSlider) volumeSlider.value = 1;
        volumeBtn.textContent = '🔊';
      }
    };
  }

  if (speedSelect) {
    speedSelect.onchange = (e) => {
      mainVideo.playbackRate = parseFloat(e.target.value);
    };
  }

  if (pipBtn) {
    pipBtn.onclick = async () => {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await mainVideo.requestPictureInPicture();
        }
      } catch (err) {
        showToast("Picture-in-Picture not supported on this browser.");
      }
    };
  }

  if (fullscreenBtn) {
    fullscreenBtn.onclick = () => {
      const container = document.querySelector('.video-container');
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) container.requestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
      }
    };
  }

  let controlsTimeout;
  function setupControlsAutohide() {
    const container = document.querySelector('.video-container');
    if (!container || !playerControlsOverlay) return;

    const showControls = () => {
      playerControlsOverlay.classList.remove('hidden');
      clearTimeout(controlsTimeout);
      controlsTimeout = setTimeout(() => {
        if (!mainVideo.paused) {
          playerControlsOverlay.classList.add('hidden');
        }
      }, 3500);
    };

    container.onmousemove = showControls;
    container.onclick = showControls;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  // ==========================================
  // My List Management & Storage
  // ==========================================
  function toggleMyList(movieId) {
    const movie = state.movies.find(m => m.id === movieId);
    if (!movie) return;

    const idx = state.myList.indexOf(movieId);
    if (idx > -1) {
      state.myList.splice(idx, 1);
      showToast(`Removed "${movie.title}" from My List`);
    } else {
      state.myList.push(movieId);
      showToast(`Added "${movie.title}" to My List`);
    }

    localStorage.setItem('saflix_mylist', JSON.stringify(state.myList));
    updateMyListBadge();
    renderCategoryTabs();
    
    if (state.currentFilter === 'mylist') {
      renderFilteredView();
    } else if (rowsContainer.style.display !== 'none') {
      renderContentRows();
    }
  }

  // ==========================================
  // User Profile Modal
  // ==========================================
  if (profilePill) {
    profilePill.onclick = () => {
      openProfileModal();
    };
  }

  function openProfileModal() {
    if (!profileModal) return;
    if (statSavedCount) statSavedCount.textContent = state.myList.length;
    if (statHistoryCount) statHistoryCount.textContent = state.watchHistory.length;
    
    // Fav Genre calculation
    if (statFavGenre) {
      const genresCount = {};
      state.movies.filter(m => state.myList.includes(m.id)).forEach(m => {
        m.genres.forEach(g => genresCount[g] = (genresCount[g] || 0) + 1);
      });
      const topGenre = Object.keys(genresCount).sort((a, b) => genresCount[b] - genresCount[a])[0] || 'Sci-Fi';
      statFavGenre.textContent = topGenre;
    }

    profileModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (profileModalClose) {
    profileModalClose.onclick = () => {
      profileModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    };
  }

  // Avatar Selector Options
  document.querySelectorAll('.avatar-opt').forEach(opt => {
    opt.onclick = () => {
      document.querySelectorAll('.avatar-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      state.userProfile.avatar = opt.src;
      localStorage.setItem('saflix_user', JSON.stringify(state.userProfile));
      setupUserProfile();
      showToast("Updated profile avatar");
    };
  });

  if (clearStorageBtn) {
    clearStorageBtn.onclick = () => {
      if (confirm("Are you sure you want to clear your saved list and watch history?")) {
        state.myList = [];
        state.watchHistory = [];
        localStorage.removeItem('saflix_mylist');
        localStorage.removeItem('saflix_history');
        updateMyListBadge();
        renderCategoryTabs();
        renderFilteredView();
        showToast("Storage cleared successfully.");
        profileModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    };
  }

  // ==========================================
  // Toast Notification System
  // ==========================================
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✨</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  function setupPlayerInteractions() {
    const scrubber = document.getElementById('scrubberContainer');
    const tooltip = document.getElementById('scrubberTooltip');
    if (scrubber && tooltip) {
      scrubber.onmousemove = (e) => {
        const rect = scrubber.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pct = Math.max(0, Math.min(1, clickX / rect.width));
        if (mainVideo && mainVideo.duration) {
          const targetSec = pct * mainVideo.duration;
          tooltip.textContent = formatTime(targetSec);
          tooltip.style.left = `${clickX}px`;
        }
      };
    }

    // Double Click / Double Tap Gesture seek ripples
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer && mainVideo) {
      videoContainer.ondblclick = (e) => {
        const rect = videoContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const halfWidth = rect.width / 2;
        
        if (clickX < halfWidth) {
          mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10);
          triggerSeekRipple('left');
        } else {
          mainVideo.currentTime = Math.min(mainVideo.duration, mainVideo.currentTime + 10);
          triggerSeekRipple('right');
        }
      };
    }
  }

  function triggerSeekRipple(direction) {
    const ripple = document.getElementById(direction === 'left' ? 'seekRippleLeft' : 'seekRippleRight');
    if (!ripple) return;
    ripple.classList.remove('animate');
    void ripple.offsetWidth; // Force reflow
    ripple.classList.add('animate');
    setTimeout(() => ripple.classList.remove('animate'), 600);
  }

  // Theme Toggle Button & Swatches Binding
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.onclick = () => {
      const themes = ['cyan', 'violet', 'gold', 'crimson'];
      const nextIdx = (themes.indexOf(state.currentTheme) + 1) % themes.length;
      applyTheme(themes[nextIdx]);
      showToast(`Accent theme: ${themes[nextIdx].toUpperCase()}`);
    };
  }

  const themePickerGrid = document.getElementById('themePickerGrid');
  if (themePickerGrid) {
    themePickerGrid.querySelectorAll('.theme-swatch').forEach(sw => {
      sw.onclick = () => {
        const theme = sw.dataset.theme;
        applyTheme(theme);
        showToast(`Theme: ${theme.toUpperCase()}`);
      };
    });
  }

  // ==========================================
  // Global Event Listeners & Shortcuts
  // ==========================================
  function setupEventListeners() {
    window.addEventListener('keydown', (e) => {
      // Ctrl+K or / search focus shortcut
      if ((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && document.activeElement !== searchInput) {
        e.preventDefault();
        if (searchInput) searchInput.focus();
      }

      // Escape key to close any modal
      if (e.key === 'Escape') {
        closeDetailsModal();
        closeVideoPlayer();
        if (profileModal) profileModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }

      // Video player shortcuts when player is active
      if (playerModal && playerModal.classList.contains('active') && mainVideo) {
        if (e.key === ' ' || e.code === 'Space') {
          e.preventDefault();
          if (playPauseBtn) playPauseBtn.click();
        } else if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          if (fullscreenBtn) fullscreenBtn.click();
        } else if (e.key.toLowerCase() === 'm') {
          e.preventDefault();
          if (volumeBtn) volumeBtn.click();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10);
          triggerSeekRipple('left');
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          mainVideo.currentTime = Math.min(mainVideo.duration, mainVideo.currentTime + 10);
          triggerSeekRipple('right');
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          mainVideo.volume = Math.min(1, mainVideo.volume + 0.1);
          if (volumeSlider) volumeSlider.value = mainVideo.volume;
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          mainVideo.volume = Math.max(0, mainVideo.volume - 0.1);
          if (volumeSlider) volumeSlider.value = mainVideo.volume;
        }
      }
    });
  }

  // Boot Application
  init();
});
