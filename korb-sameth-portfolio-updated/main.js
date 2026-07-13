// main.js
import PORTFOLIO_CONFIG from './config.js';

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioData();
  initHeaderScroll();
  initMobileMenu();
  initTypingEffect();
  initClipboardCopy();
  initScrollSpy();
});

// ---------------------------------------------------------------------------
// INITIALIZE PORTFOLIO DATA FROM CONFIG.JS
// ---------------------------------------------------------------------------
function initPortfolioData() {
  const { profile, skills, projects } = PORTFOLIO_CONFIG;

  // 1. Profile information
  document.getElementById('hero-about-text').textContent = profile.aboutMe;
  document.getElementById('about-detailed-text').textContent = profile.aboutMe;
  document.getElementById('exp-bot').textContent = profile.experience.telegramBot;
  document.getElementById('exp-frontend').textContent = profile.experience.frontend;
  
  document.getElementById('contact-email').textContent = profile.email;
  document.getElementById('contact-phone').textContent = profile.phone;
  
  // Update social github links
  const githubLink = document.getElementById('footer-github');
  if (githubLink) githubLink.href = profile.githubProfile;

  // 2. Skills list population
  populateSkills('skills-frontend-list', skills.frontend);
  populateSkills('skills-backend-list', skills.backendAndBot);
  populateSkills('skills-tools-list', skills.tools);

  // 3. Projects dynamic cards population
  const projectsContainer = document.getElementById('projects-container');
  if (projectsContainer) {
    projectsContainer.innerHTML = '';
    projects.forEach(project => {
      const card = createProjectCard(project);
      projectsContainer.appendChild(card);
    });
  }
}

function populateSkills(elementId, skillArray) {
  const container = document.getElementById(elementId);
  if (!container) return;
  
  container.innerHTML = '';
  skillArray.forEach(skill => {
    const li = document.createElement('li');
    li.className = 'skill-item';
    li.innerHTML = `<span class="skill-bullet"></span><span>${skill}</span>`;
    container.appendChild(li);
  });
}

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card card-glass';
  
  // Custom badges/tags
  const tagsHtml = project.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join('');
  
  // Live button check (e.g. if it is Telegram bot, label it "Telegram Bot", otherwise "Live Demo")
  const isTgBot = project.links.live.includes('t.me/');
  const liveBtnLabel = isTgBot 
    ? 'Telegram Bot <i class="ri-telegram-line"></i>' 
    : 'Live Demo <i class="ri-external-link-line"></i>';
  
  const liveBtnClass = isTgBot ? 'link-primary' : 'link-secondary';
  
  // Handle empty or placeholder live links
  const hasLiveLink = project.links.live && project.links.live !== '#';
  const liveLinkHtml = hasLiveLink 
    ? `<a href="${project.links.live}" target="_blank" rel="noopener noreferrer" class="project-link-btn ${liveBtnClass}">${liveBtnLabel}</a>`
    : '';

  card.innerHTML = `
    <div class="project-img-wrapper">
      <img src="${project.image}" alt="${project.title}" class="project-img">
      <span class="project-badge">${isTgBot ? 'Bot' : 'Frontend'}</span>
    </div>
    <div class="project-info">
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">${tagsHtml}</div>
      <div class="project-links">
        ${liveLinkHtml}
        <a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="project-link-btn link-secondary">
          GitHub Repo <i class="ri-github-line"></i>
        </a>
      </div>
    </div>
  `;
  
  return card;
}

// ---------------------------------------------------------------------------
// INTERACTIVE TYPING EFFECT
// ---------------------------------------------------------------------------
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = ["Telegram Bots", "Responsive Frontends", "Bakong KHQR Systems", "Automation Workflows"];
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
  });
}

// ---------------------------------------------------------------------------
// MOBILE MENU DRAWER TOGGLE
// ---------------------------------------------------------------------------
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  
  if (!menuToggle || !mobileDrawer) return;

  menuToggle.addEventListener('click', () => {
    mobileDrawer.classList.add('open');
  });

  if (drawerClose) {
    drawerClose.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
    });
  }

  // Close drawer when clicking a drawer nav link
  const drawerLinks = document.querySelectorAll('.drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
    });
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
  });
}
