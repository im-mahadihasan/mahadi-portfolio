/* ==========================================================================
   Mahadi Hasan — Portfolio Interactions
   Pure vanilla ES6 JavaScript | Zero external dependencies
   ========================================================================== */

(() => {
  'use strict';

  const OWNER_EMAIL = 'personalinfo.mahdihasan@gmail.com';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Current Year ----------
  const yearEl = $('#currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- Theme Toggle (Dark / Light) ----------
  const themeToggle = $('#themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const html = document.documentElement;
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      try {
        localStorage.setItem('mh-theme', next);
      } catch (e) {
        // ignore storage errors in restricted contexts
      }
      const metaTheme = $('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', next === 'light' ? '#f8fafc' : '#090d16');
      }
    });
  }

  // ---------- Mobile Navigation Drawer ----------
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');

  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    $$('a', navLinks).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  // ---------- Scroll Effects: Sticky Header, Progress Bar, Back-to-Top ----------
  const header = $('#siteHeader');
  const progressBar = $('#scrollProgress');
  const backToTop = $('#backToTop');
  const navItems = $$('#navLinks a[href^="#"]');
  const trackedSections = navItems
    .map((a) => $(a.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  const updateScrollUI = () => {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (header) header.classList.toggle('scrolled', y > 18);
    if (progressBar) progressBar.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
    if (backToTop) backToTop.classList.toggle('show', y > 420);

    // Active section highlight
    let currentId = '';
    const offset = 150;
    for (const sec of trackedSections) {
      if (sec.offsetTop - offset <= y) currentId = sec.id;
    }
    navItems.forEach((a) => {
      const target = a.getAttribute('href').slice(1);
      a.classList.toggle('active', target === currentId);
    });

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // ---------- Vanilla JS Typing Effect (replaces Typed.js + jQuery) ----------
  const typedEl = $('#typedText');
  if (typedEl && !prefersReducedMotion) {
    const roles = [
      'Web Developer',
      'Python Programmer',
      'AI Automation Builder',
      'Firebase & WordPress Developer',
      'Visual & Content Creator'
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx += 1;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 68);
      } else {
        charIdx -= 1;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 36);
      }
    };

    window.setTimeout(tick, 1600);
  }

  // ---------- Intersection Observer for Reveal & Skill Bars ----------
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // ---------- Filter Bars (Skills & Projects) ----------
  const setupFilter = (btnSelector, cardSelector, attrName) => {
    const buttons = $$(btnSelector);
    const cards = $$(cardSelector);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute(attrName);

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        cards.forEach((card) => {
          const categories = (card.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || categories.includes('all') || categories.includes(filter);
          card.classList.toggle('hidden', !show);
          if (show) card.classList.add('in-view');
        });
      });
    });
  };

  setupFilter('[data-skill-filter]', '#skillsGrid .skill-card', 'data-skill-filter');
  setupFilter('[data-project-filter]', '#projectsGrid .project-card', 'data-project-filter');

  // ---------- Project Details Modal ----------
  const PROJECT_DETAILS = {
    'student-result': {
      title: 'Student Result Management System',
      category: 'Web App',
      image: 'assets/images/project-student-results.webp',
      alt: 'Student Result Management System interface illustration',
      mediaClass: '',
      description: 'Built a lightweight, responsive web application powered by Firebase to help educational institutions store student records, calculate marks, and publish clean, searchable results online without manual spreadsheets.',
      highlights: [
        'Real-time cloud database integration powered by Firebase',
        'Fast student lookup and automated result sheet formatting',
        'Clean, mobile-friendly interface usable by both teachers and students'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Responsive UI']
    },
    'ai-agent': {
      title: 'AI Agent for Task Automation',
      category: 'AI Automation',
      image: 'assets/images/project-ai-agent.webp',
      alt: 'AI Agent for Task Automation illustration',
      mediaClass: 'media-contain media-light',
      description: 'Designed intelligent automation pipelines using n8n and ChatGPT APIs to eliminate repetitive digital work — connecting triggers, AI processing, and automated responses into one seamless workflow.',
      highlights: [
        'Visual node-based automation workflows built in n8n',
        'LLM-powered text processing, summarization, and smart routing',
        'Reduced manual effort and improved day-to-day turnaround speed'
      ],
      tech: ['n8n', 'ChatGPT / LLMs', 'Python', 'Webhooks', 'REST APIs']
    },
    'institute-site': {
      title: 'Institute Management Website',
      category: 'CMS Portal',
      image: 'assets/images/project-institute.webp',
      alt: 'Institute Management Website digital education concept',
      mediaClass: '',
      description: 'Created a dynamic WordPress-based management portal tailored for educational institutes, combining public notices and academic info with protected teacher dashboards and student result search features.',
      highlights: [
        'Secure teacher login workflow for easier updates and management',
        'Dedicated student result lookup experience across mobile and desktop',
        'Customized WordPress theme styling for clarity and quick navigation'
      ],
      tech: ['WordPress', 'Custom CSS', 'JavaScript', 'CMS Management']
    },
    'ai-video': {
      title: 'AI-Based Video Creation',
      category: 'Generative AI',
      image: 'assets/images/project-ai-video.webp',
      alt: 'AI-based video creation workstation',
      mediaClass: '',
      description: 'Developed a repeatable content creation pipeline using generative AI platforms to produce custom visuals, script ideas, and short-form videos suited for social media and educational storytelling.',
      highlights: [
        'Structured prompt engineering for consistent visual quality',
        'Faster ideation-to-publish turnaround for short-form video content',
        'Polished post-production finishing with clean graphics and pacing'
      ],
      tech: ['Generative AI', 'Prompt Engineering', 'AI Video Tools', 'Canva', 'Photoshop']
    },
    'wiseverse': {
      title: 'Wiseverse YouTube Channel',
      category: 'Brand & Channel',
      image: 'assets/images/project-wiseverse.webp',
      alt: 'Wiseverse holistic health and wellness logo',
      mediaClass: 'media-contain media-wiseverse',
      description: 'Launched and branded Wiseverse, a holistic health and wellness YouTube channel combining thoughtful visual design, clear educational scripts, and AI-assisted media production for engaging viewer experiences.',
      highlights: [
        'Custom brand identity, logo direction, and cohesive visual system',
        'Educational holistic health & wellness storytelling format',
        'AI-supported research, visual creation, and video publishing workflow'
      ],
      tech: ['Brand Design', 'AI Content Pipeline', 'YouTube', 'Digital Marketing']
    }
  };

  const modal = $('#projectModal');
  const modalMedia = $('#modalMedia');
  const modalImage = $('#modalImage');
  const modalCategory = $('#modalCategory');
  const modalTitle = $('#modalTitle');
  const modalDesc = $('#modalDesc');
  const modalHighlights = $('#modalHighlights');
  const modalTech = $('#modalTech');
  const modalClose = $('#modalClose');
  const modalDone = $('#modalDone');
  const modalDiscuss = $('#modalDiscuss');

  const closeModal = () => {
    if (!modal) return;
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  };

  $$('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-open-modal');
      const data = PROJECT_DETAILS[id];
      if (!data || !modal) return;

      modalMedia.className = `modal-media ${data.mediaClass}`.trim();
      modalImage.src = data.image;
      modalImage.alt = data.alt;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;

      modalHighlights.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
      });

      modalTech.innerHTML = '';
      data.tech.forEach((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        modalTech.appendChild(li);
      });

      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', '');
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDone) modalDone.addEventListener('click', closeModal);
  if (modalDiscuss) modalDiscuss.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  // ---------- Copy Email Button ----------
  const copyBtn = $('#copyEmailBtn');
  const copyLabel = $('#copyEmailLabel');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(OWNER_EMAIL);
      } catch (e) {
        const temp = document.createElement('textarea');
        temp.value = OWNER_EMAIL;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      copyLabel.textContent = 'Copied!';
      window.setTimeout(() => {
        copyLabel.textContent = 'Copy';
      }, 2000);
    });
  }

  // ---------- Contact Form Validation & Honest Submission ----------
  const contactForm = $('#contactForm');
  const messageInput = $('#message');
  const charCount = $('#charCount');
  const formStatus = $('#formStatus');

  if (messageInput && charCount) {
    messageInput.addEventListener('input', () => {
      charCount.textContent = `${messageInput.value.length} / 1000`;
    });
  }

  const setFieldError = (input, errorEl, message) => {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = $('#name');
      const emailInput = $('#email');
      const subjectInput = $('#subject');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let valid = true;

      if (name.length < 2) {
        setFieldError(nameInput, $('#nameError'), 'Please enter your name.');
        valid = false;
      } else {
        setFieldError(nameInput, $('#nameError'), '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setFieldError(emailInput, $('#emailError'), 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, $('#emailError'), '');
      }

      if (subject.length < 3) {
        setFieldError(subjectInput, $('#subjectError'), 'Please add a short subject.');
        valid = false;
      } else {
        setFieldError(subjectInput, $('#subjectError'), '');
      }

      if (message.length < 10) {
        setFieldError(messageInput, $('#messageError'), 'Please write at least 10 characters.');
        valid = false;
      } else {
        setFieldError(messageInput, $('#messageError'), '');
      }

      if (!valid) {
        formStatus.hidden = true;
        return;
      }

      const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailBody = encodeURIComponent(
        `Assalamu Alaikum Mahadi,\n\n${message}\n\n— ${name}\nReply to: ${email}`
      );
      const mailtoHref = `mailto:${OWNER_EMAIL}?subject=${mailSubject}&body=${mailBody}`;

      formStatus.innerHTML =
        `<strong>Message ready!</strong> Because this is a static portfolio site with no backend connected yet, ` +
        `click <a href="${mailtoHref}">Open in Email App</a> to send it directly to <strong>${OWNER_EMAIL}</strong>.`;
      formStatus.hidden = false;

      // Also offer automatic launch in default email app
      window.location.href = mailtoHref;
    });
  }
})();
