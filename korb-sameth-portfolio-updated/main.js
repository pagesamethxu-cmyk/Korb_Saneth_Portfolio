// main.js
import PORTFOLIO_CONFIG from './config.js';

document.documentElement.classList.add('js-motion');

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioData();
  initAmbientParticles();
  initHeaderScroll();
  initScrollProgress();
  initMobileMenu();
  initTypingEffect();
  initClipboardCopy();
  initScrollSpy();
  initScrollReveals();
  initCardInteractiveEffects();
  initTapRipple();
  initContactForm();
});

// ---------------------------------------------------------------------------
// INITIALIZE PORTFOLIO DATA FROM CONFIG.JS
// ---------------------------------------------------------------------------
function initPortfolioData() {
  const { profile, skills, projects } = PORTFOLIO_CONFIG;

  // 1. Profile information
  document.getElementById('hero-about-text').textContent = profile.aboutMe;
  document.getElementById('about-detailed-text').textContent = profile.aboutMe;

  const statsContainer = document.getElementById('about-stats-container');
  if (statsContainer && Array.isArray(profile.experienceStats)) {
    statsContainer.innerHTML = '';
    profile.experienceStats.forEach(stat => {
      const card = document.createElement('div');
      card.className = `stat-card card-glass ${stat.glow || 'glow-indigo'}`;
      card.innerHTML = `
        <div class="stat-icon-wrapper">
          <i class="${stat.icon}"></i>
        </div>
        <div class="stat-content">
          <span class="stat-number" id="${stat.id}">${stat.value}</span>
          <span class="stat-label">${stat.label}</span>
        </div>
      `;
      statsContainer.appendChild(card);
    });
  } else {
    const expBot = document.getElementById('exp-bot');
    const expFrontend = document.getElementById('exp-frontend');
    if (expBot) expBot.textContent = profile.experience.telegramBot;
    if (expFrontend) expFrontend.textContent = profile.experience.frontend;
  }

  document.getElementById('contact-email').textContent = profile.email;
  document.getElementById('contact-phone').textContent = profile.phone;

  const aboutLocation = document.getElementById('about-location');
  if (aboutLocation && profile.location) aboutLocation.textContent = profile.location;
  const aboutEducation = document.getElementById('about-education');
  if (aboutEducation && profile.education) aboutEducation.textContent = profile.education;
  const aboutEmail = document.getElementById('about-email');
  if (aboutEmail) aboutEmail.textContent = profile.email;

  // Update social github links
  const githubLink = document.getElementById('footer-github');
  if (githubLink) githubLink.href = profile.githubProfile;

  // 2. Skills list population
  populateSkills('skills-frontend-list', skills.frontend);
  populateSkills('skills-backend-list', skills.backendAndBot);
  populateSkills('skills-database-list', skills.databaseAndAnalysis);
  populateSkills('skills-tools-list', skills.tools);

  // 3. Projects dynamic cards population
  const projectsContainer = document.getElementById('projects-container');
  if (projectsContainer) {
    projectsContainer.innerHTML = '';
    projects.forEach((project, index) => {
      const card = createProjectCard(project, index);
      projectsContainer.appendChild(card);
    });
  }
}

function populateSkills(elementId, skillArray) {
  const container = document.getElementById(elementId);
  if (!container || !Array.isArray(skillArray)) return;

  container.innerHTML = '';
  skillArray.forEach((skill, index) => {
    const isObj = typeof skill === 'object' && skill !== null;
    const label = isObj ? skill.name : skill;
    const expBadge = isObj && skill.exp ? `<span class="skill-exp-tag">${skill.exp}</span>` : '';

    const li = document.createElement('li');
    li.className = 'skill-item';
    li.style.setProperty('--item-index', index);
    li.innerHTML = `<span class="skill-bullet"></span><span>${label}</span>${expBadge}`;
    container.appendChild(li);
  });
}

function createProjectCard(project, index) {
  const card = document.createElement('div');
  card.className = 'project-card card-glass';
  if (project.featured) {
    card.classList.add('project-card--featured');
  }
  card.style.setProperty('--reveal-delay', `${index * 110}ms`);

  // Custom badges/tags
  const tagsHtml = project.tags
    .map((tag, tagIdx) => `<span class="tag-badge" style="--tag-index: ${tagIdx}">${tag}</span>`)
    .join('');

  const liveUrl = project.links?.live || '';
  const githubUrl = project.links?.github || '';
  const isTgBot = liveUrl.includes('t.me/');
  const hasLiveLink = Boolean(liveUrl && liveUrl !== '#');
  const hasGithubLink = Boolean(githubUrl && githubUrl !== '#');

  const liveBtnLabel = isTgBot
    ? 'Telegram Bot <i class="ri-telegram-line"></i>'
    : 'Visit Live Site <i class="ri-external-link-line"></i>';

  const liveLinkHtml = hasLiveLink
    ? `<a href="${liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn link-primary">${liveBtnLabel}</a>`
    : '';

  const githubLinkHtml = hasGithubLink
    ? `<a href="${githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn link-secondary">
        GitHub Repo <i class="ri-github-line"></i>
      </a>`
    : '';

  const badgeLabel = project.badge || (isTgBot ? 'Bot' : 'Frontend');
  const liveDotHtml = hasLiveLink ? '<span class="badge-live-dot" aria-hidden="true"></span>' : '';

  card.innerHTML = `
    <div class="project-img-wrapper">
      <img src="${project.image}" alt="${project.title}" class="project-img" loading="lazy">
      <span class="project-badge ${hasLiveLink ? 'is-live' : ''}">${liveDotHtml}${badgeLabel}</span>
    </div>
    <div class="project-info">
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">${tagsHtml}</div>
      <div class="project-links">
        ${liveLinkHtml}
        ${githubLinkHtml}
      </div>
    </div>
  `;

  return card;
}

// ---------------------------------------------------------------------------
// AMBIENT FLOATING PARTICLES
// ---------------------------------------------------------------------------
function initAmbientParticles() {
  const container = document.getElementById('ambientParticles');
  if (!container) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const count = window.innerWidth < 640 ? 12 : 20;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'particle';
    const size = 2 + (i % 4);
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${(i * 19 + 7) % 98}%`;
    dot.style.top = `${(i * 29 + 11) % 95}%`;
    dot.style.setProperty('--p-duration', `${12 + (i % 7) * 3}s`);
    dot.style.setProperty('--p-delay', `${-(i % 6) * 2.5}s`);
    dot.style.setProperty('--p-drift', `${((i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 8))}px`);
    fragment.appendChild(dot);
  }

  container.appendChild(fragment);
}

// ---------------------------------------------------------------------------
// SCROLL PROGRESS BAR
// ---------------------------------------------------------------------------
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    bar.style.transform = `scaleX(${progress})`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();
}

// ---------------------------------------------------------------------------
// SCROLL-TRIGGERED REVEAL ANIMATIONS
// ---------------------------------------------------------------------------
function initScrollReveals() {
  const revealGroups = [
    { selector: '.section-header', variant: 'reveal-up', stagger: 0 },
    { selector: '.about-info', variant: 'reveal-left', stagger: 0 },
    { selector: '.stat-card', variant: 'reveal-right', stagger: 120 },
    { selector: '.skills-card', variant: 'reveal-up', stagger: 110 },
    { selector: '.project-card', variant: 'reveal-scale', stagger: 110 },
    { selector: '.repo-card', variant: 'reveal-up', stagger: 60 },
    { selector: '.contact-card', variant: 'reveal-left', stagger: 90 },
    { selector: '.contact-form-container', variant: 'reveal-right', stagger: 120 }
  ];

  const allTargets = [];

  revealGroups.forEach(({ selector, variant, stagger }) => {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((el, index) => {
      el.classList.add('reveal', variant);
      if (stagger > 0 && !el.style.getPropertyValue('--reveal-delay')) {
        el.style.setProperty('--reveal-delay', `${index * stagger}ms`);
      }
      allTargets.push(el);
    });
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    allTargets.forEach(el => {
      el.classList.add('is-visible', 'hover-ready');
    });
    return;
  }

  const animateStatCounter = statCard => {
    const numEl = statCard.querySelector('.stat-number');
    if (!numEl || numEl.dataset.counted === 'true') return;
    const raw = numEl.textContent.trim();
    const match = raw.match(/^(\d+)\s+(.*)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2];
    numEl.dataset.counted = 'true';

    const duration = 900;
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.max(t > 0.15 ? 1 : 0, Math.round(target * eased));
      numEl.textContent = `${current} ${suffix}`;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        numEl.textContent = raw;
      }
    };
    window.requestAnimationFrame(step);
  };

  const markVisible = el => {
    el.classList.add('is-visible');
    if (el.classList.contains('stat-card')) {
      animateStatCounter(el);
    }
    const delayMs = parseInt(el.style.getPropertyValue('--reveal-delay') || '0', 10) || 0;
    setTimeout(() => {
      el.classList.add('hover-ready');
    }, delayMs + 850);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        markVisible(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.04,
    rootMargin: '0px 0px 40px 0px'
  });

  allTargets.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      markVisible(el);
    } else {
      observer.observe(el);
    }
  });
}

// ---------------------------------------------------------------------------
// INTERACTIVE TAP / CLICK RIPPLE EFFECT
// ---------------------------------------------------------------------------
function initTapRipple() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const selector = '.btn, .project-link-btn, .repo-card, .stat-card';
  document.addEventListener('pointerdown', event => {
    const target = event.target.closest(selector);
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.4;
    const ripple = document.createElement('span');
    ripple.className = 'tap-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

// ---------------------------------------------------------------------------
// INTERACTIVE CARD SPOTLIGHT & 3D TILT
// ---------------------------------------------------------------------------
function initCardInteractiveEffects() {
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || prefersReducedMotion) return;

  const cards = document.querySelectorAll('.card-glass');
  cards.forEach(card => {
    const enableTilt = card.classList.contains('project-card') || card.classList.contains('stat-card');

    card.addEventListener('mousemove', event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      if (enableTilt && rect.width > 0 && rect.height > 0) {
        const rx = (((y / rect.height) - 0.5) * -5).toFixed(2);
        const ry = (((x / rect.width) - 0.5) * 5).toFixed(2);
        card.style.setProperty('--tilt-x', `${rx}deg`);
        card.style.setProperty('--tilt-y', `${ry}deg`);
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

// ---------------------------------------------------------------------------
// INTERACTIVE TYPING EFFECT
// ---------------------------------------------------------------------------
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    "Telegram Bots",
    "Full-Stack Spring Apps",
    "Responsive Frontends",
    "Digital Marketplaces",
    "Video Edits & Animations"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster delete
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // normal typing
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start the typing animation loop
  setTimeout(type, 1000);
}

// ---------------------------------------------------------------------------
// COPY-TO-CLIPBOARD FUNCTIONALITY WITH USER FEEDBACK
// ---------------------------------------------------------------------------
function initClipboardCopy() {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const textToCopy = button.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);

        // Add success class for styling feedback tooltip
        button.classList.add('copied');

        // Change icon temporarily
        const icon = button.querySelector('i');
        if (icon) {
          icon.className = 'ri-check-line';
          icon.style.color = '#10b981';
        }

        setTimeout(() => {
          button.classList.remove('copied');
          if (icon) {
            icon.className = 'ri-file-copy-line';
            icon.style.color = '';
          }
        }, 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    });
  });
}

// ---------------------------------------------------------------------------
// CONTACT FORM FEEDBACK
// ---------------------------------------------------------------------------
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (status) {
      status.textContent = 'Thanks for reaching out! Korb Sameth will respond soon.';
      status.classList.add('visible');
      setTimeout(() => {
        status.classList.remove('visible');
      }, 4500);
    }
    form.reset();
  });
}

// ---------------------------------------------------------------------------
// HEADER SCROLL TRANSITION EFFECT
// ---------------------------------------------------------------------------
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ---------------------------------------------------------------------------
// MOBILE MENU DRAWER TOGGLE
// ---------------------------------------------------------------------------
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  if (!menuToggle || !mobileDrawer) return;

  const drawerLinks = document.querySelectorAll('.drawer-link');
  drawerLinks.forEach((link, idx) => {
    link.style.setProperty('--drawer-index', idx);
  });

  mobileDrawer.inert = true;

  const setDrawerOpen = (open, returnFocus = false) => {
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.inert = !open;
    if (drawerBackdrop) drawerBackdrop.classList.toggle('open', open);
    document.body.classList.toggle('drawer-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));

    if (open && drawerClose) {
      setTimeout(() => drawerClose.focus(), 50);
    } else if (!open && returnFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener('click', () => setDrawerOpen(true));

  if (drawerClose) {
    drawerClose.addEventListener('click', () => setDrawerOpen(false, true));
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false, true));
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      setDrawerOpen(false, true);
    }
  });

  // Close drawer when clicking a drawer nav link
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });
}

// ---------------------------------------------------------------------------
// SCROLLSPY ACTIVE NAV HIGHLIGHT
// ---------------------------------------------------------------------------
function initScrollSpy() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-btn)');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // Scroll offset padding
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').substring(1) === currentSectionId) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}
