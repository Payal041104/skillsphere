/* ==========================================================================
   SkillSphere — Vanilla JavaScript Application Logic
   Features: Dynamic Catalog, Category & Skill Filters, Real-Time Search,
   Scroll-Linked Manifesto, Color-Shifting Track Carousel, Review Dispenser,
   Bookmarks, Confetti Burst, Floating Dock, & localStorage Dashboard
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'skillsphere_enrollments_v1';
  const BOOKMARKS_KEY = 'skillsphere_bookmarks_v1';

  /* ------------------------------------------------------------------------
     1. Course Catalog Data Array (9 Courses with Bespoke Local Imagery)
     ------------------------------------------------------------------------ */
  const COURSES = [
    {
      id: 'js-dom-architecture',
      title: 'Modern Vanilla JavaScript & DOM Architecture',
      category: 'Web Development',
      level: 'Intermediate',
      instructor: 'Aarav Mehta',
      instructorRole: 'Staff Frontend Architect',
      avatar: 'images/avatar-1.svg',
      thumbnail: 'images/course-js.jpg',
      duration: '6 Weeks • 40 Hours',
      hours: 40,
      rating: 4.9,
      reviews: '12,450 reviews',
      enrolledCount: 48200,
      enrolledLabel: '48,000+ Enrolled',
      skills: ['Vanilla JavaScript', 'DOM Mastery', 'State Management'],
      description: 'Build blazing-fast, zero-dependency web applications with clean event delegation, modular state stores, and rock-solid browser storage patterns.',
      outcomes: [
        'Architect scalable single-page apps in pure ES6+ JS',
        'Master event delegation and real-time DOM updates',
        'Persist user state safely with localStorage APIs',
        'Optimize rendering performance without frameworks'
      ],
      modules: [
        { title: 'ES6+ Modules & Reactive State Patterns', duration: '9 Hours' },
        { title: 'High-Speed DOM Rendering & Event Delegation', duration: '11 Hours' },
        { title: 'Async Data, Search Filtering & Debouncing', duration: '10 Hours' },
        { title: 'Capstone: Interactive Learning Platform', duration: '10 Hours' }
      ]
    },
    {
      id: 'creator-led-growth',
      title: 'Creator-Led Growth & Community Flywheels',
      category: 'Marketing',
      level: 'All Levels',
      instructor: 'Riya Kapoor',
      instructorRole: 'Head of Brand & Creator Strategy',
      avatar: 'images/avatar-2.svg',
      thumbnail: 'images/course-creator.jpg',
      duration: '5 Weeks • 28 Hours',
      hours: 28,
      rating: 4.8,
      reviews: '9,840 reviews',
      enrolledCount: 39400,
      enrolledLabel: '39,000+ Enrolled',
      skills: ['Creator-Led Growth', 'Community Building', 'Content Strategy'],
      description: 'Turn authentic storytelling and creator partnerships into compounding organic acquisition channels with measurable attribution.',
      outcomes: [
        'Design repeatable creator-to-customer content loops',
        'Structure high-converting creator briefs and retainers',
        'Build loyal niche communities that lower CAC',
        'Track organic lift and cohort retention metrics'
      ],
      modules: [
        { title: 'Foundations of Creator-Led Distribution', duration: '6 Hours' },
        { title: 'Short-Form Hooks & Storytelling Frameworks', duration: '8 Hours' },
        { title: 'Community Flywheels & Ambassador Playbooks', duration: '7 Hours' },
        { title: 'Attribution, ROI & Scaling Partnerships', duration: '7 Hours' }
      ]
    },
    {
      id: 'figma-design-systems',
      title: 'Figma Design Systems & Interactive Prototyping',
      category: 'UI/UX',
      level: 'Intermediate',
      instructor: 'Elena Cruz',
      instructorRole: 'Principal Product Designer',
      avatar: 'images/avatar-3.svg',
      thumbnail: 'images/course-figma.jpg',
      duration: '6 Weeks • 36 Hours',
      hours: 36,
      rating: 4.9,
      reviews: '15,120 reviews',
      enrolledCount: 54600,
      enrolledLabel: '54,000+ Enrolled',
      skills: ['Figma', 'Design Systems', 'Prototyping'],
      description: 'Create token-driven component libraries, responsive Auto Layout screens, and lifelike interactive prototypes ready for engineering handoff.',
      outcomes: [
        'Build multi-theme design tokens and variables',
        'Master nested Auto Layout and component variants',
        'Prototype realistic micro-interactions and flows',
        'Document developer-ready specs in Figma'
      ],
      modules: [
        { title: 'Design Tokens, Typography & Color Scales', duration: '8 Hours' },
        { title: 'Auto Layout & Scalable Component Variants', duration: '10 Hours' },
        { title: 'Interactive Flows & Micro-Animations', duration: '9 Hours' },
        { title: 'Design-to-Code Handoff & Governance', duration: '9 Hours' }
      ]
    },
    {
      id: 'technical-seo-mastery',
      title: 'Technical SEO & Organic Search Mastery',
      category: 'Marketing',
      level: 'Intermediate',
      instructor: 'Vikram Nair',
      instructorRole: 'VP of Organic Growth',
      avatar: 'images/avatar-4.svg',
      thumbnail: 'images/course-seo.jpg',
      duration: '4 Weeks • 24 Hours',
      hours: 24,
      rating: 4.8,
      reviews: '8,310 reviews',
      enrolledCount: 31800,
      enrolledLabel: '31,000+ Enrolled',
      skills: ['SEO', 'Core Web Vitals', 'Search Analytics'],
      description: 'Audit crawl architecture, optimize Core Web Vitals, and build topical authority clusters that win durable first-page rankings.',
      outcomes: [
        'Run end-to-end technical crawl and indexation audits',
        'Implement structured schema markup and sitemaps',
        'Design high-intent keyword and topic clusters',
        'Measure organic pipeline in Search Console & GA4'
      ],
      modules: [
        { title: 'Crawlability, Indexation & Site Architecture', duration: '6 Hours' },
        { title: 'Core Web Vitals & Page Speed Engineering', duration: '6 Hours' },
        { title: 'Programmatic SEO & Topic Authority Maps', duration: '6 Hours' },
        { title: 'Search Console Diagnostics & Growth Reporting', duration: '6 Hours' }
      ]
    },
    {
      id: 'digital-business-models',
      title: 'Digital Business Models & Unit Economics',
      category: 'Digital Business',
      level: 'Beginner',
      instructor: 'Sophia Lin',
      instructorRole: 'Startup Operator & Strategy Advisor',
      avatar: 'images/avatar-5.svg',
      thumbnail: 'images/course-business.jpg',
      duration: '5 Weeks • 30 Hours',
      hours: 30,
      rating: 4.9,
      reviews: '11,290 reviews',
      enrolledCount: 42900,
      enrolledLabel: '42,000+ Enrolled',
      skills: ['Product Strategy', 'Unit Economics', 'SaaS Pricing'],
      description: 'Analyze SaaS, marketplace, and D2C business models using real-world LTV/CAC frameworks, pricing experiments, and growth loops.',
      outcomes: [
        'Model LTV, CAC, payback periods, and churn',
        'Design tiered value-based pricing strategies',
        'Evaluate marketplace liquidity and moat durability',
        'Build an investor-ready digital strategy memo'
      ],
      modules: [
        { title: 'Anatomy of High-Margin Digital Businesses', duration: '7 Hours' },
        { title: 'Unit Economics, Cohorts & Retention Curves', duration: '8 Hours' },
        { title: 'Pricing Architecture & Monetization Loops', duration: '8 Hours' },
        { title: 'Case Study: Scaling From 0 to 100K Users', duration: '7 Hours' }
      ]
    },
    {
      id: 'responsive-css-grid-motion',
      title: 'Responsive CSS3 Grid, Flexbox & Motion UI',
      category: 'Web Development',
      level: 'Beginner',
      instructor: 'Dev Patel',
      instructorRole: 'Creative Technologist',
      avatar: 'images/avatar-6.svg',
      thumbnail: 'images/course-css.jpg',
      duration: '4 Weeks • 26 Hours',
      hours: 26,
      rating: 4.9,
      reviews: '10,680 reviews',
      enrolledCount: 45100,
      enrolledLabel: '45,000+ Enrolled',
      skills: ['CSS Grid', 'Flexbox', 'Vanilla JavaScript'],
      description: 'Craft fluid editorial layouts, custom design systems, and GPU-accelerated micro-interactions in pure CSS3—no external libraries needed.',
      outcomes: [
        'Master 2D CSS Grid areas and responsive auto-fit',
        'Combine Flexbox and Grid for resilient components',
        'Create silky keyframe animations and hover states',
        'Architect maintainable CSS custom properties'
      ],
      modules: [
        { title: 'Modern CSS Custom Properties & Cascade Layers', duration: '6 Hours' },
        { title: 'Flexbox Alignment & Adaptive Navigation Bars', duration: '6 Hours' },
        { title: 'CSS Grid Layouts for Dashboards & Catalogs', duration: '7 Hours' },
        { title: 'Micro-Interactions, Transitions & Accessibility', duration: '7 Hours' }
      ]
    },
    {
      id: 'applied-ai-prompt-engineering',
      title: 'Applied AI & Prompt Engineering for Builders',
      category: 'Data & AI',
      level: 'All Levels',
      instructor: 'Nikhil Kulkarni',
      instructorRole: 'Applied AI Lead',
      avatar: 'images/avatar-7.svg',
      thumbnail: 'images/course-ai.jpg',
      duration: '5 Weeks • 32 Hours',
      hours: 32,
      rating: 4.9,
      reviews: '14,020 reviews',
      enrolledCount: 61500,
      enrolledLabel: '61,000+ Enrolled',
      skills: ['Prompt Engineering', 'AI Workflows', 'Product Strategy'],
      description: 'Design structured prompt architectures, evaluation rubrics, and practical AI-assisted workflows for product, research, and engineering teams.',
      outcomes: [
        'Write deterministic, structured system prompts',
        'Design few-shot and chain-of-thought evaluations',
        'Automate research and content QA pipelines',
        'Spot hallucinations and apply grounding guardrails'
      ],
      modules: [
        { title: 'Structured Prompting & Output Schemas', duration: '8 Hours' },
        { title: 'Grounding, Context Windows & Retrieval Patterns', duration: '8 Hours' },
        { title: 'Evaluation Rubrics & Quality Benchmarks', duration: '8 Hours' },
        { title: 'Shipping Practical AI-Powered Workflows', duration: '8 Hours' }
      ]
    },
    {
      id: 'performance-marketing-funnels',
      title: 'Performance Marketing & Conversion Funnels',
      category: 'Marketing',
      level: 'Intermediate',
      instructor: 'Maya Rao',
      instructorRole: 'Director of Growth Marketing',
      avatar: 'images/avatar-8.svg',
      thumbnail: 'images/course-marketing.jpg',
      duration: '5 Weeks • 30 Hours',
      hours: 30,
      rating: 4.8,
      reviews: '7,950 reviews',
      enrolledCount: 29800,
      enrolledLabel: '29,000+ Enrolled',
      skills: ['Performance Marketing', 'CRO', 'SEO'],
      description: 'Build full-funnel paid acquisition campaigns, high-converting landing pages, and disciplined A/B testing programs that scale profitably.',
      outcomes: [
        'Structure high-ROAS search and social ad accounts',
        'Diagnose funnel drop-offs with cohort analytics',
        'Design landing pages that double conversion rates',
        'Run statistically sound creative A/B tests'
      ],
      modules: [
        { title: 'Full-Funnel Acquisition & Channel Economics', duration: '7 Hours' },
        { title: 'Creative Testing & High-Intent Ad Messaging', duration: '8 Hours' },
        { title: 'Landing Page Architecture & CRO Audits', duration: '8 Hours' },
        { title: 'Scaling Budgets Without Losing ROAS', duration: '7 Hours' }
      ]
    },
    {
      id: 'ux-research-usability',
      title: 'UX Research, Wireframing & Usability Testing',
      category: 'UI/UX',
      level: 'Beginner',
      instructor: 'Tara Sharma',
      instructorRole: 'Lead UX Researcher',
      avatar: 'images/avatar-9.svg',
      thumbnail: 'images/course-ux.jpg',
      duration: '4 Weeks • 22 Hours',
      hours: 22,
      rating: 4.9,
      reviews: '6,820 reviews',
      enrolledCount: 26400,
      enrolledLabel: '26,000+ Enrolled',
      skills: ['Figma', 'User Research', 'Accessibility'],
      description: 'Turn qualitative user interviews into clear journey maps, rapid wireframes, and accessible digital interfaces validated by real learners.',
      outcomes: [
        'Conduct unbiased user discovery interviews',
        'Synthesize insights into actionable journey maps',
        'Run moderated and unmoderated usability tests',
        'Apply WCAG accessibility standards to every flow'
      ],
      modules: [
        { title: 'Interview Guides & Behavioral Discovery', duration: '5 Hours' },
        { title: 'Journey Mapping & Information Architecture', duration: '6 Hours' },
        { title: 'Rapid Wireframing & Heuristic Reviews', duration: '6 Hours' },
        { title: 'Usability Testing & Accessible Iteration', duration: '5 Hours' }
      ]
    }
  ];

  const FEATURED_TRACKS = [
    {
      num: '01',
      theme: 'navy',
      category: 'Web Development',
      flagshipId: 'js-dom-architecture',
      headline: 'Build fast interfaces with <em>pure craft.</em>',
      desc: 'Master Vanilla JavaScript DOM architecture, CSS3 Grid layouts, and zero-dependency browser apps designed to run anywhere.',
      image: 'images/featured-banner.jpg',
      chips: ['Vanilla JavaScript', 'CSS3 Grid & Flexbox', '93,000+ Learners']
    },
    {
      num: '02',
      theme: 'emerald',
      category: 'UI/UX',
      flagshipId: 'figma-design-systems',
      headline: 'Design systems that <em>feel effortless.</em>',
      desc: 'Go from raw user research and wireframes to token-driven Figma design libraries and interactive prototypes engineers love.',
      image: 'images/course-figma.jpg',
      chips: ['Figma Tokens', 'Usability Testing', '81,000+ Learners']
    },
    {
      num: '03',
      theme: 'teal-gold',
      category: 'Marketing',
      flagshipId: 'creator-led-growth',
      headline: 'Turn stories into <em>compounding growth.</em>',
      desc: 'Combine creator-led distribution, technical SEO architecture, and conversion-first funnels to scale digital products organically.',
      image: 'images/course-creator.jpg',
      chips: ['Creator-Led Growth', 'Technical SEO', '100,000+ Learners']
    },
    {
      num: '04',
      theme: 'obsidian',
      category: 'Data & AI',
      flagshipId: 'applied-ai-prompt-engineering',
      headline: 'Lead with strategy & <em>applied AI.</em>',
      desc: 'Pair unit-economics thinking with deterministic prompt engineering workflows to build smarter products and high-leverage teams.',
      image: 'images/course-ai.jpg',
      chips: ['Prompt Engineering', 'Unit Economics', '104,000+ Learners']
    }
  ];

  const LEARNER_REVIEWS = [
    {
      quote: '"The Vanilla JS & DOM Architecture track helped me build my entire competition portfolio without touching a single heavy framework. Cleanest learning UI I\'ve ever used."',
      name: 'Kabir Deshmukh',
      role: 'Frontend Developer • Completed JS & CSS Tracks',
      avatar: 'images/learner-1.svg'
    },
    {
      quote: '"Having trending skill filters right above the catalog saved me hours. I enrolled in Figma Design Systems, tracked every module, and landed my product design internship."',
      name: 'Ananya Verma',
      role: 'Product Design Intern • Completed UI/UX Track',
      avatar: 'images/learner-2.svg'
    },
    {
      quote: '"Creator-Led Growth and Technical SEO completely changed how our student startup acquires users. The module checklists keep you genuinely accountable."',
      name: 'Rohan Malhotra',
      role: 'Growth Strategist • Completed Marketing Track',
      avatar: 'images/learner-3.svg'
    }
  ];

  const CATEGORIES = ['All', 'Digital Business', 'Web Development', 'UI/UX', 'Marketing', 'Data & AI', 'Saved'];

  const TRENDING_SKILLS = [
    'Vanilla JavaScript',
    'Creator-Led Growth',
    'Figma',
    'SEO',
    'Product Strategy',
    'CSS Grid',
    'Prompt Engineering',
    'Performance Marketing'
  ];

  /* ------------------------------------------------------------------------
     2. Application State & Safe localStorage Persistence
     ------------------------------------------------------------------------ */
  const state = {
    activeView: 'catalog',
    activeCategory: 'All',
    activeSkill: null,
    searchQuery: '',
    sortBy: 'popular',
    trackIndex: 0,
    reviewIndex: 0,
    enrollments: loadStorage(STORAGE_KEY, {}),
    bookmarks: loadStorage(BOOKMARKS_KEY, [])
  };

  function loadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Safe fallback in restricted contexts
    }
  }

  function isEnrolled(courseId) {
    return Object.prototype.hasOwnProperty.call(state.enrollments, courseId);
  }

  function isBookmarked(courseId) {
    return Array.isArray(state.bookmarks) && state.bookmarks.includes(courseId);
  }

  function getCourseProgress(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    const record = state.enrollments[courseId];
    if (!course || !record) return 0;
    const total = course.modules.length || 1;
    const done = Array.isArray(record.completedModules) ? record.completedModules.length : 0;
    return Math.round((done / total) * 100);
  }

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    cursorDot: document.getElementById('cursor-dot'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    navbar: document.getElementById('navbar'),
    brandLogo: document.getElementById('brand-logo'),
    searchInput: document.getElementById('course-search'),
    searchWrapper: document.querySelector('.search-wrapper'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    navLinksContainer: document.getElementById('nav-links'),
    navLinks: document.querySelectorAll('[data-nav]'),
    navEnrolledCount: document.getElementById('nav-enrolled-count'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),

    mainCatalogView: document.getElementById('main-catalog-view'),
    myLearningView: document.getElementById('my-learning-view'),
    heroExploreCta: document.getElementById('hero-explore-cta'),
    heroLearningCta: document.getElementById('hero-learning-cta'),

    manifestoText: document.getElementById('manifesto-text'),

    tracksShowcase: document.getElementById('tracks-showcase'),
    tracksWatermark: document.getElementById('tracks-watermark'),
    tracksCounter: document.getElementById('tracks-counter'),
    tracksProgressFill: document.getElementById('tracks-progress-fill'),
    trackBadge: document.getElementById('track-badge'),
    trackHeadline: document.getElementById('track-headline'),
    trackDesc: document.getElementById('track-desc'),
    trackMetaPills: document.getElementById('track-meta-pills'),
    trackImage: document.getElementById('track-image'),
    trackFilterCta: document.getElementById('track-filter-cta'),
    trackPreviewCta: document.getElementById('track-preview-cta'),
    trackTabs: document.getElementById('track-tabs'),
    trackPrev: document.getElementById('track-prev'),
    trackNext: document.getElementById('track-next'),

    categoryPills: document.getElementById('category-pills'),
    skillChips: document.getElementById('skill-chips'),
    sortSelect: document.getElementById('sort-select'),
    resultsCount: document.getElementById('results-count'),
    resetFiltersInline: document.getElementById('reset-filters-inline'),
    activeFilterBar: document.getElementById('active-filter-bar'),
    activeFilterText: document.getElementById('active-filter-text'),
    clearAllBtn: document.getElementById('clear-all-btn'),
    courseGrid: document.getElementById('course-grid'),
    catalogEmptyState: document.getElementById('catalog-empty-state'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),

    reviewCounter: document.getElementById('review-counter'),
    reviewTicket: document.getElementById('review-ticket'),
    reviewQuote: document.getElementById('review-quote'),
    reviewAvatar: document.getElementById('review-avatar'),
    reviewName: document.getElementById('review-name'),
    reviewRole: document.getElementById('review-role'),
    nextReviewBtn: document.getElementById('next-review-btn'),

    backToCatalogBtn: document.getElementById('back-to-catalog-btn'),
    dashboardBrowseBtn: document.getElementById('dashboard-browse-btn'),
    enrolledGrid: document.getElementById('enrolled-grid'),
    dashboardEmptyState: document.getElementById('dashboard-empty-state'),
    kpiEnrolled: document.getElementById('kpi-enrolled'),
    kpiModules: document.getElementById('kpi-modules'),
    kpiProgress: document.getElementById('kpi-progress'),
    kpiCerts: document.getElementById('kpi-certs'),

    floatingDock: document.getElementById('floating-dock'),
    dockText: document.getElementById('dock-text'),
    dockOpenBtn: document.getElementById('dock-open-btn'),
    footerTopBtn: document.getElementById('footer-top-btn'),

    courseModal: document.getElementById('course-modal'),
    courseModalBody: document.getElementById('course-modal-body'),
    closeCourseModal: document.getElementById('close-course-modal'),

    progressModal: document.getElementById('progress-modal'),
    progressModalBody: document.getElementById('progress-modal-body'),
    closeProgressModal: document.getElementById('close-progress-modal'),

    certModal: document.getElementById('certificate-modal'),
    certModalBody: document.getElementById('certificate-modal-body'),
    closeCertModal: document.getElementById('close-cert-modal'),

    toastContainer: document.getElementById('toast-container')
  };

  /* ------------------------------------------------------------------------
     4. Scroll-Linked Manifesto & Color-Shifting Track Carousel
     ------------------------------------------------------------------------ */
  let manifestoWords = [];
  function initManifesto() {
    if (!dom.manifestoText) return;
    const words = dom.manifestoText.textContent.trim().split(/\s+/);
    dom.manifestoText.innerHTML = words
      .map(w => `<span class="manifesto-word">${escapeHtml(w)}</span>`)
      .join(' ');
    manifestoWords = Array.from(dom.manifestoText.querySelectorAll('.manifesto-word'));
    updateManifestoHighlight();
  }

  function updateManifestoHighlight() {
    if (!manifestoWords.length || state.activeView !== 'catalog') return;
    const rect = dom.manifestoText.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = Math.min(1, Math.max(0.18, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
    const litCount = Math.ceil(progress * manifestoWords.length);
    manifestoWords.forEach((span, idx) => {
      span.classList.toggle('lit', idx < litCount);
    });
  }

  function renderTrackShowcase(index) {
    const safeIdx = (index + FEATURED_TRACKS.length) % FEATURED_TRACKS.length;
    state.trackIndex = safeIdx;
    const track = FEATURED_TRACKS[safeIdx];

    dom.tracksShowcase.setAttribute('data-theme', track.theme);
    dom.tracksWatermark.textContent = track.num;
    dom.tracksCounter.textContent = `FEATURED TRACKS · ${track.num} / 0${FEATURED_TRACKS.length}`;
    dom.tracksProgressFill.style.width = `${((safeIdx + 1) / FEATURED_TRACKS.length) * 100}%`;
    dom.trackBadge.textContent = track.category;
    dom.trackHeadline.innerHTML = track.headline;
    dom.trackDesc.textContent = track.desc;
    dom.trackImage.src = track.image;
    dom.trackImage.alt = `${track.category} featured visual`;
    dom.trackMetaPills.innerHTML = track.chips
      .map(ch => `<span class="track-meta-chip">${escapeHtml(ch)}</span>`)
      .join('');

    dom.trackTabs.querySelectorAll('.track-tab').forEach(btn => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-track-idx')) === safeIdx);
    });
  }

  function renderReview(index) {
    const safeIdx = (index + LEARNER_REVIEWS.length) % LEARNER_REVIEWS.length;
    state.reviewIndex = safeIdx;
    const item = LEARNER_REVIEWS[safeIdx];

    dom.reviewTicket.classList.add('switching');
    setTimeout(() => {
      dom.reviewCounter.textContent = `0${safeIdx + 1} / 0${LEARNER_REVIEWS.length}`;
      dom.reviewQuote.textContent = item.quote;
      dom.reviewAvatar.src = item.avatar;
      dom.reviewAvatar.alt = item.name;
      dom.reviewName.textContent = item.name;
      dom.reviewRole.textContent = item.role;
      dom.reviewTicket.classList.remove('switching');
    }, 170);
  }

  /* ------------------------------------------------------------------------
     5. Filtering & Sorting Logic
     ------------------------------------------------------------------------ */
  function getFilteredCourses() {
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = COURSES.filter(course => {
      const matchesCategory =
        state.activeCategory === 'All' ||
        (state.activeCategory === 'Saved' ? isBookmarked(course.id) : course.category === state.activeCategory);
      const matchesSkill = !state.activeSkill || course.skills.some(s => s.toLowerCase() === state.activeSkill.toLowerCase());
      const matchesQuery = !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.skills.some(tag => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSkill && matchesQuery;
    });

    const sorted = filtered.slice();
    if (state.sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.enrolledCount - a.enrolledCount);
    } else if (state.sortBy === 'duration') {
      sorted.sort((a, b) => a.hours - b.hours);
    } else {
      sorted.sort((a, b) => b.enrolledCount - a.enrolledCount);
    }
    return sorted;
  }

  /* ------------------------------------------------------------------------
     6. Renderers (Categories, Skills, Catalog Cards, Dashboard, Floating Dock)
     ------------------------------------------------------------------------ */
  function renderCategoryPills() {
    dom.categoryPills.innerHTML = CATEGORIES.map(cat => {
      let count = 0;
      if (cat === 'All') count = COURSES.length;
      else if (cat === 'Saved') count = state.bookmarks.length;
      else count = COURSES.filter(c => c.category === cat).length;

      const isActive = state.activeCategory === cat;
      const label = cat === 'Saved' ? '♥ Saved' : cat;
      return `
        <button
          type="button"
          class="category-pill ${isActive ? 'active' : ''}"
          data-category="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${isActive}"
        >
          <span>${escapeHtml(label)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function renderTrendingSkills() {
    dom.skillChips.innerHTML = TRENDING_SKILLS.map(skill => {
      const isActive = state.activeSkill === skill;
      return `
        <button
          type="button"
          class="skill-chip ${isActive ? 'active' : ''}"
          data-skill="${escapeHtml(skill)}"
          aria-pressed="${isActive}"
        >
          #${escapeHtml(skill)}
        </button>
      `;
    }).join('');
  }

  function renderCatalog() {
    const courses = getFilteredCourses();
    dom.resultsCount.textContent = `Showing ${courses.length} of ${COURSES.length} courses`;

    const hasActiveFilters = state.activeCategory !== 'All' || Boolean(state.activeSkill) || state.searchQuery.trim().length > 0;
    dom.resetFiltersInline.classList.toggle('hidden', !hasActiveFilters);

    if (hasActiveFilters) {
      const parts = [];
      if (state.activeCategory !== 'All') parts.push(`Category: ${state.activeCategory}`);
      if (state.activeSkill) parts.push(`Skill: #${state.activeSkill}`);
      if (state.searchQuery.trim()) parts.push(`Search: "${state.searchQuery.trim()}"`);
      dom.activeFilterText.textContent = `Active filters — ${parts.join(' • ')}`;
      dom.activeFilterBar.classList.remove('hidden');
    } else {
      dom.activeFilterBar.classList.add('hidden');
    }

    if (courses.length === 0) {
      dom.courseGrid.innerHTML = '';
      dom.catalogEmptyState.classList.remove('hidden');
      return;
    }

    dom.catalogEmptyState.classList.add('hidden');

    dom.courseGrid.innerHTML = courses.map(course => {
      const enrolled = isEnrolled(course.id);
      const saved = isBookmarked(course.id);
      return `
        <article class="course-card" data-course-id="${course.id}">
          <div class="card-media">
            <img src="${course.thumbnail}" alt="${escapeHtml(course.title)}" class="card-thumb" loading="lazy">
            <span class="card-category-badge">${escapeHtml(course.category)}</span>
            <span class="card-level-pill">${escapeHtml(course.level)}</span>
            <button
              type="button"
              class="card-bookmark-btn ${saved ? 'saved' : ''}"
              data-action="bookmark"
              data-id="${course.id}"
              aria-label="${saved ? 'Remove from saved courses' : 'Save course for later'}"
              title="${saved ? 'Saved' : 'Save for later'}"
            >
              ${saved ? '♥' : '♡'}
            </button>
          </div>
          <div class="card-body">
            <h3 class="card-title" data-action="preview" data-id="${course.id}">${escapeHtml(course.title)}</h3>
            <div class="card-instructor">
              <img src="${course.avatar}" alt="${escapeHtml(course.instructor)}" class="instructor-avatar">
              <div class="instructor-info">
                <span class="instructor-name">${escapeHtml(course.instructor)}</span>
                <span class="instructor-role">${escapeHtml(course.instructorRole)}</span>
              </div>
            </div>
            <div class="card-tags">
              ${course.skills.map(tag => `<button type="button" class="card-tag" data-action="filter-skill" data-skill="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`).join('')}
            </div>
            <div class="card-meta">
              <div class="meta-row">
                <span>⏱ ${escapeHtml(course.duration)}</span>
                <span class="meta-enrolled">${escapeHtml(course.enrolledLabel)}</span>
              </div>
              <div class="meta-row">
                <span class="meta-rating">⭐ ${course.rating.toFixed(1)} <span class="meta-reviews">(${escapeHtml(course.reviews)})</span></span>
              </div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-ghost btn-pill" data-action="preview" data-id="${course.id}">Preview</button>
              <button
                type="button"
                class="btn btn-pill ${enrolled ? 'btn-enrolled' : 'btn-gold'}"
                data-action="enroll"
                data-id="${course.id}"
                ${enrolled ? 'disabled' : ''}
              >
                ${enrolled ? '✓ Enrolled' : 'Enroll Now'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderDashboard() {
    const enrolledIds = Object.keys(state.enrollments).filter(id => COURSES.some(c => c.id === id));
    const enrolledCourses = enrolledIds.map(id => COURSES.find(c => c.id === id));

    let totalModules = 0;
    let completedModules = 0;
    let certsEarned = 0;

    enrolledCourses.forEach(course => {
      const record = state.enrollments[course.id];
      const modCount = course.modules.length;
      const doneCount = Array.isArray(record.completedModules) ? record.completedModules.length : 0;
      totalModules += modCount;
      completedModules += doneCount;
      if (modCount > 0 && doneCount === modCount) certsEarned += 1;
    });

    const overallPct = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

    dom.kpiEnrolled.textContent = String(enrolledCourses.length);
    dom.kpiModules.textContent = `${completedModules} / ${totalModules}`;
    dom.kpiProgress.textContent = `${overallPct}%`;
    dom.kpiCerts.textContent = String(certsEarned);

    if (enrolledCourses.length === 0) {
      dom.enrolledGrid.innerHTML = '';
      dom.dashboardEmptyState.classList.remove('hidden');
      return;
    }

    dom.dashboardEmptyState.classList.add('hidden');

    dom.enrolledGrid.innerHTML = enrolledCourses.map(course => {
      const pct = getCourseProgress(course.id);
      const isComplete = pct === 100;
      const doneCount = (state.enrollments[course.id].completedModules || []).length;
      return `
        <article class="course-card" data-enrolled-card="${course.id}">
          <div class="card-media">
            <img src="${course.thumbnail}" alt="${escapeHtml(course.title)}" class="card-thumb">
            <span class="card-category-badge">${escapeHtml(course.category)}</span>
            <span class="card-level-pill">${isComplete ? '✓ Completed' : 'In Progress'}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title" data-action="open-progress" data-id="${course.id}">${escapeHtml(course.title)}</h3>
            <div class="card-instructor">
              <img src="${course.avatar}" alt="${escapeHtml(course.instructor)}" class="instructor-avatar">
              <div class="instructor-info">
                <span class="instructor-name">${escapeHtml(course.instructor)}</span>
                <span class="instructor-role">${escapeHtml(course.duration)}</span>
              </div>
            </div>
            <div class="progress-block">
              <div class="progress-header">
                <span class="progress-status ${isComplete ? 'done' : ''}">${pct}% Completed</span>
                <span>${doneCount}/${course.modules.length} Modules</span>
              </div>
              <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(course.title)} completion progress">
                <div class="progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>
            <div class="dashboard-card-actions">
              <button type="button" class="btn btn-primary btn-pill btn-grow" data-action="open-progress" data-id="${course.id}">
                ${pct === 0 ? 'Start Learning' : isComplete ? 'Review Modules' : 'Continue Learning'}
              </button>
              ${isComplete
                ? `<button type="button" class="btn btn-gold btn-pill" data-action="open-cert" data-id="${course.id}">Certificate</button>`
                : ''
              }
              <button type="button" class="btn btn-danger-ghost btn-pill" data-action="unenroll" data-id="${course.id}" title="Remove from My Learning">Remove</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function updateNavBadgeAndDock(animate) {
    const count = Object.keys(state.enrollments).filter(id => COURSES.some(c => c.id === id)).length;
    dom.navEnrolledCount.textContent = String(count);
    if (animate) {
      dom.navEnrolledCount.classList.add('pop');
      setTimeout(() => dom.navEnrolledCount.classList.remove('pop'), 260);
    }

    const showDock = count > 0 && state.activeView === 'catalog';
    dom.floatingDock.classList.toggle('hidden', !showDock);
    dom.dockText.textContent = `${count} ${count === 1 ? 'course' : 'courses'} in My Learning`;
  }

  /* ------------------------------------------------------------------------
     7. Confetti Celebration (Pure Vanilla JS Canvas)
     ------------------------------------------------------------------------ */
  let confettiAnimId = null;
  function launchConfetti() {
    const canvas = dom.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f59e0b', '#fbbf24', '#10b981', '#059669', '#ffffff'];
    const pieces = Array.from({ length: 58 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.55,
      vx: (Math.random() - 0.5) * 11,
      vy: -6 - Math.random() * 9,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    }));

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vrot;
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      });
      if (alive > 0) {
        confettiAnimId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiAnimId = null;
      }
    }
    confettiAnimId = requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     8. Core User Actions
     ------------------------------------------------------------------------ */
  function enrollCourse(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course || isEnrolled(courseId)) return;

    state.enrollments[courseId] = {
      enrolledAt: new Date().toISOString(),
      completedModules: []
    };
    saveStorage(STORAGE_KEY, state.enrollments);
    updateNavBadgeAndDock(true);
    renderCatalog();
    renderDashboard();
    launchConfetti();

    // Exact toast message required by specification
    showToast(`Success! ${course.title} added to My Learning.`);

    const modalBtn = dom.courseModalBody.querySelector('[data-modal-enroll]');
    if (modalBtn && modalBtn.getAttribute('data-id') === courseId) {
      modalBtn.textContent = '✓ Enrolled';
      modalBtn.disabled = true;
      modalBtn.classList.remove('btn-gold');
      modalBtn.classList.add('btn-enrolled');
    }
  }

  function unenrollCourse(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course || !isEnrolled(courseId)) return;

    delete state.enrollments[courseId];
    saveStorage(STORAGE_KEY, state.enrollments);
    updateNavBadgeAndDock(false);
    renderCatalog();
    renderDashboard();
    showToast(`Removed "${course.title}" from My Learning.`, 'gold');
  }

  function toggleBookmark(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;
    if (!Array.isArray(state.bookmarks)) state.bookmarks = [];

    const idx = state.bookmarks.indexOf(courseId);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      showToast(`Removed "${course.title}" from Saved.`, 'gold');
    } else {
      state.bookmarks.push(courseId);
      showToast(`Saved "${course.title}" for later.`);
    }
    saveStorage(BOOKMARKS_KEY, state.bookmarks);
    renderCategoryPills();
    renderCatalog();
  }

  function switchView(viewName, scrollTargetId) {
    state.activeView = viewName;
    const isLearning = viewName === 'learning';

    dom.mainCatalogView.classList.toggle('hidden', isLearning);
    dom.myLearningView.classList.toggle('hidden', !isLearning);

    dom.navLinks.forEach(link => {
      const target = link.getAttribute('data-nav');
      if (isLearning) {
        link.classList.toggle('active', target === 'learning');
      } else {
        const expected = scrollTargetId === 'catalog-section' ? 'explore' : 'home';
        link.classList.toggle('active', target === expected);
      }
    });

    dom.navLinksContainer.classList.remove('open');
    dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    updateNavBadgeAndDock(false);

    if (isLearning) {
      renderDashboard();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function openCourseModal(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;
    const enrolled = isEnrolled(course.id);

    dom.courseModalBody.innerHTML = `
      <img src="${course.thumbnail}" alt="${escapeHtml(course.title)}" class="modal-banner">
      <span class="modal-eyebrow">${escapeHtml(course.category)} • ${escapeHtml(course.level)}</span>
      <h2 class="modal-title" id="modal-course-title">${escapeHtml(course.title)}</h2>
      <p class="modal-desc">${escapeHtml(course.description)}</p>
      <div class="card-instructor">
        <img src="${course.avatar}" alt="${escapeHtml(course.instructor)}" class="instructor-avatar">
        <div class="instructor-info">
          <span class="instructor-name">${escapeHtml(course.instructor)}</span>
          <span class="instructor-role">${escapeHtml(course.instructorRole)} • ⭐ ${course.rating.toFixed(1)} (${escapeHtml(course.reviews)})</span>
        </div>
      </div>
      <h3 class="modal-section-heading">What You'll Master</h3>
      <ul class="outcome-list">
        ${course.outcomes.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
      <h3 class="modal-section-heading">Course Curriculum (${course.modules.length} Modules • ${escapeHtml(course.duration)})</h3>
      <div class="module-list">
        ${course.modules.map((mod, idx) => `
          <div class="module-row">
            <span><strong>Module ${idx + 1}:</strong> ${escapeHtml(mod.title)}</span>
            <span class="module-duration">${escapeHtml(mod.duration)}</span>
          </div>
        `).join('')}
      </div>
      <div class="modal-footer">
        <span class="meta-enrolled">${escapeHtml(course.enrolledLabel)}</span>
        <button
          type="button"
          class="btn btn-pill ${enrolled ? 'btn-enrolled' : 'btn-gold'}"
          data-modal-enroll="true"
          data-action="enroll"
          data-id="${course.id}"
          ${enrolled ? 'disabled' : ''}
        >
          ${enrolled ? '✓ Enrolled' : 'Enroll in Course'}
        </button>
      </div>
    `;
    dom.courseModal.classList.remove('hidden');
  }

  function openProgressModal(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    const record = state.enrollments[courseId];
    if (!course || !record) return;

    const completedSet = new Set(record.completedModules || []);
    const pct = getCourseProgress(courseId);

    dom.progressModalBody.innerHTML = `
      <span class="modal-eyebrow">${escapeHtml(course.category)}</span>
      <h2 class="modal-title" id="progress-modal-title">${escapeHtml(course.title)}</h2>
      <p class="modal-desc">Check off completed modules below. Your progress updates live and stays saved in your browser.</p>
      <div class="progress-block">
        <div class="progress-header">
          <span class="progress-status ${pct === 100 ? 'done' : ''}" id="modal-progress-label">${pct}% Completed</span>
          <span id="modal-modules-label">${completedSet.size}/${course.modules.length} Modules</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="modal-progress-bar" style="width: ${pct}%"></div>
        </div>
      </div>
      <div class="module-list" data-progress-course="${course.id}">
        ${course.modules.map((mod, idx) => {
          const checked = completedSet.has(idx);
          return `
            <div class="module-row ${checked ? 'completed' : ''}">
              <label class="module-check-label">
                <input type="checkbox" class="module-checkbox" data-module-index="${idx}" ${checked ? 'checked' : ''}>
                <span class="module-name"><strong>Module ${idx + 1}:</strong> ${escapeHtml(mod.title)}</span>
              </label>
              <span class="module-duration">${escapeHtml(mod.duration)}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-ghost btn-pill" id="mark-all-complete-btn" data-id="${course.id}">Mark All Complete</button>
        <button type="button" class="btn btn-primary btn-pill" id="done-progress-btn">Save &amp; Close</button>
      </div>
    `;
    dom.progressModal.classList.remove('hidden');
  }

  function openCertificateModal(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;
    const todayStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    dom.certModalBody.innerHTML = `
      <div class="certificate-frame">
        <div class="cert-seal" aria-hidden="true">★</div>
        <div class="cert-label">SkillSphere Certificate of Completion</div>
        <p style="font-size:0.88rem;color:#cbd5e1;">This certifies that</p>
        <div class="cert-recipient" id="cert-recipient-name">SkillSphere Learner</div>
        <p style="font-size:0.88rem;color:#cbd5e1;">has successfully completed all modules of</p>
        <div class="cert-course">${escapeHtml(course.title)}</div>
        <div class="cert-meta">Instructor: ${escapeHtml(course.instructor)} • ${escapeHtml(course.duration)} • Awarded ${todayStr}</div>
      </div>
      <div class="cert-controls">
        <input type="text" id="cert-name-input" class="cert-name-input" placeholder="Enter your full name for the certificate..." value="SkillSphere Learner" aria-label="Your name on certificate">
        <button type="button" class="btn btn-gold btn-pill" id="print-cert-btn">Print / Save PDF</button>
      </div>
    `;
    dom.certModal.classList.remove('hidden');
  }

  function closeAllModals() {
    dom.courseModal.classList.add('hidden');
    dom.progressModal.classList.add('hidden');
    dom.certModal.classList.add('hidden');
  }

  function showToast(message, variant) {
    const toast = document.createElement('div');
    toast.className = `toast ${variant === 'gold' ? 'toast-gold' : ''}`;
    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">✓</span>
      <span class="toast-msg">${escapeHtml(message)}</span>
      <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
    `;

    const dismiss = () => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 250);
    };

    toast.querySelector('.toast-close').addEventListener('click', dismiss);
    dom.toastContainer.appendChild(toast);
    setTimeout(dismiss, 3600);
  }

  function resetAllFilters() {
    state.activeCategory = 'All';
    state.activeSkill = null;
    state.searchQuery = '';
    dom.searchInput.value = '';
    dom.clearSearchBtn.classList.add('hidden');
    dom.searchWrapper.classList.remove('has-value');
    renderCategoryPills();
    renderTrendingSkills();
    renderCatalog();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     9. Event Listeners
     ------------------------------------------------------------------------ */
  function handleSearchChange() {
    state.searchQuery = dom.searchInput.value;
    const hasVal = state.searchQuery.trim().length > 0;
    dom.clearSearchBtn.classList.toggle('hidden', !hasVal);
    dom.searchWrapper.classList.toggle('has-value', hasVal);

    if (state.activeView !== 'catalog' && hasVal) {
      switchView('catalog', 'catalog-section');
    }
    renderCatalog();
  }

  dom.searchInput.addEventListener('keyup', handleSearchChange);
  dom.searchInput.addEventListener('input', handleSearchChange);

  dom.clearSearchBtn.addEventListener('click', () => {
    dom.searchInput.value = '';
    handleSearchChange();
    dom.searchInput.focus();
  });

  dom.brandLogo.addEventListener('click', e => {
    e.preventDefault();
    switchView('catalog', 'home');
  });

  dom.navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const target = link.getAttribute('data-nav');
      if (target === 'learning') {
        e.preventDefault();
        switchView('learning');
      } else if (target === 'explore') {
        e.preventDefault();
        switchView('catalog', 'catalog-section');
      } else if (target === 'home') {
        e.preventDefault();
        switchView('catalog', 'home');
      }
    });
  });

  dom.heroExploreCta.addEventListener('click', e => {
    e.preventDefault();
    switchView('catalog', 'catalog-section');
  });

  dom.heroLearningCta.addEventListener('click', () => switchView('learning'));
  dom.backToCatalogBtn.addEventListener('click', () => switchView('catalog', 'catalog-section'));
  dom.dashboardBrowseBtn.addEventListener('click', () => switchView('catalog', 'catalog-section'));
  dom.dockOpenBtn.addEventListener('click', () => switchView('learning'));
  dom.footerTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  dom.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = dom.navLinksContainer.classList.toggle('open');
    dom.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Track Carousel Controls
  dom.trackTabs.addEventListener('click', e => {
    const tab = e.target.closest('[data-track-idx]');
    if (!tab) return;
    renderTrackShowcase(Number(tab.getAttribute('data-track-idx')));
  });
  dom.trackPrev.addEventListener('click', () => renderTrackShowcase(state.trackIndex - 1));
  dom.trackNext.addEventListener('click', () => renderTrackShowcase(state.trackIndex + 1));

  dom.trackFilterCta.addEventListener('click', () => {
    const track = FEATURED_TRACKS[state.trackIndex];
    state.activeCategory = track.category;
    state.activeSkill = null;
    renderCategoryPills();
    renderTrendingSkills();
    renderCatalog();
    switchView('catalog', 'catalog-section');
  });

  dom.trackPreviewCta.addEventListener('click', () => {
    const track = FEATURED_TRACKS[state.trackIndex];
    openCourseModal(track.flagshipId);
  });

  // Review Dispenser
  dom.nextReviewBtn.addEventListener('click', () => renderReview(state.reviewIndex + 1));

  // Category & Skill Filters
  dom.categoryPills.addEventListener('click', e => {
    const pill = e.target.closest('[data-category]');
    if (!pill) return;
    state.activeCategory = pill.getAttribute('data-category');
    renderCategoryPills();
    renderCatalog();
  });

  dom.skillChips.addEventListener('click', e => {
    const chip = e.target.closest('[data-skill]');
    if (!chip) return;
    const chosen = chip.getAttribute('data-skill');
    state.activeSkill = state.activeSkill === chosen ? null : chosen;
    renderTrendingSkills();
    renderCatalog();
  });

  dom.sortSelect.addEventListener('change', () => {
    state.sortBy = dom.sortSelect.value;
    renderCatalog();
  });

  dom.resetFiltersInline.addEventListener('click', resetAllFilters);
  dom.clearAllBtn.addEventListener('click', resetAllFilters);
  dom.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Delegated clicks inside Course Grid
  dom.courseGrid.addEventListener('click', e => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');
    const id = target.getAttribute('data-id');

    if (action === 'enroll') enrollCourse(id);
    else if (action === 'preview') openCourseModal(id);
    else if (action === 'bookmark') toggleBookmark(id);
    else if (action === 'filter-skill') {
      const skill = target.getAttribute('data-skill');
      state.activeSkill = state.activeSkill === skill ? null : skill;
      renderTrendingSkills();
      renderCatalog();
    }
  });

  // Delegated clicks inside Dashboard Grid
  dom.enrolledGrid.addEventListener('click', e => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');
    const id = target.getAttribute('data-id');

    if (action === 'open-progress') openProgressModal(id);
    else if (action === 'open-cert') openCertificateModal(id);
    else if (action === 'unenroll') unenrollCourse(id);
  });

  dom.courseModalBody.addEventListener('click', e => {
    const btn = e.target.closest('[data-action="enroll"]');
    if (btn) enrollCourse(btn.getAttribute('data-id'));
  });

  dom.progressModalBody.addEventListener('change', e => {
    const checkbox = e.target.closest('.module-checkbox');
    if (!checkbox) return;
    const list = checkbox.closest('[data-progress-course]');
    const courseId = list.getAttribute('data-progress-course');
    const modIdx = Number(checkbox.getAttribute('data-module-index'));
    const record = state.enrollments[courseId];
    if (!record) return;

    const set = new Set(record.completedModules || []);
    if (checkbox.checked) set.add(modIdx);
    else set.delete(modIdx);

    record.completedModules = Array.from(set).sort((a, b) => a - b);
    saveStorage(STORAGE_KEY, state.enrollments);

    checkbox.closest('.module-row').classList.toggle('completed', checkbox.checked);

    const pct = getCourseProgress(courseId);
    const course = COURSES.find(c => c.id === courseId);
    const pctLabel = document.getElementById('modal-progress-label');
    const modLabel = document.getElementById('modal-modules-label');
    const bar = document.getElementById('modal-progress-bar');

    if (pctLabel) {
      pctLabel.textContent = `${pct}% Completed`;
      pctLabel.classList.toggle('done', pct === 100);
    }
    if (modLabel && course) {
      modLabel.textContent = `${record.completedModules.length}/${course.modules.length} Modules`;
    }
    if (bar) bar.style.width = `${pct}%`;

    renderDashboard();

    if (pct === 100 && course) {
      launchConfetti();
      showToast(`Congratulations! You completed ${course.title} — Certificate unlocked!`, 'gold');
    }
  });

  dom.progressModalBody.addEventListener('click', e => {
    const markAll = e.target.closest('#mark-all-complete-btn');
    if (markAll) {
      const courseId = markAll.getAttribute('data-id');
      const course = COURSES.find(c => c.id === courseId);
      if (!course || !state.enrollments[courseId]) return;
      state.enrollments[courseId].completedModules = course.modules.map((_, i) => i);
      saveStorage(STORAGE_KEY, state.enrollments);
      renderDashboard();
      openProgressModal(courseId);
      launchConfetti();
      showToast(`Congratulations! You completed ${course.title} — Certificate unlocked!`, 'gold');
      return;
    }
    if (e.target.closest('#done-progress-btn')) closeAllModals();
  });

  dom.certModalBody.addEventListener('input', e => {
    if (e.target.id === 'cert-name-input') {
      const target = document.getElementById('cert-recipient-name');
      if (target) target.textContent = e.target.value.trim() || 'SkillSphere Learner';
    }
  });

  dom.certModalBody.addEventListener('click', e => {
    if (e.target.closest('#print-cert-btn')) window.print();
  });

  dom.closeCourseModal.addEventListener('click', closeAllModals);
  dom.closeProgressModal.addEventListener('click', closeAllModals);
  dom.closeCertModal.addEventListener('click', closeAllModals);

  [dom.courseModal, dom.progressModal, dom.certModal].forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAllModals();
    } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      dom.searchInput.focus();
    }
  });

  // Scroll effects (Navbar shadow & Manifesto word highlight)
  window.addEventListener('scroll', () => {
    dom.navbar.classList.toggle('scrolled', window.scrollY > 12);
    updateManifestoHighlight();
  }, { passive: true });

  // Custom Pointer Dot Tracking (Desktop only)
  if (dom.cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      dom.cursorDot.style.left = `${e.clientX}px`;
      dom.cursorDot.style.top = `${e.clientY}px`;
      dom.cursorDot.classList.add('active');
      const interactive = e.target.closest('a, button, input, select, .card-title');
      dom.cursorDot.classList.toggle('hovering', Boolean(interactive));
    });
    document.addEventListener('mouseleave', () => dom.cursorDot.classList.remove('active'));
  }

  /* ------------------------------------------------------------------------
     10. Initialize Application
     ------------------------------------------------------------------------ */
  initManifesto();
  renderTrackShowcase(0);
  renderCategoryPills();
  renderTrendingSkills();
  renderCatalog();
  updateNavBadgeAndDock(false);
})();
