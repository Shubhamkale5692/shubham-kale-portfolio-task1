/* ==========================================================================
   Shubham Kale — Personal Portfolio Interactions (Vanilla JavaScript)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // DOM References
  // ------------------------------------------------------------------------
  const htmlEl = document.documentElement;
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop');
  const toast = document.getElementById('toast');
  const currentYearEl = document.getElementById('currentYear');

  // Set dynamic footer year
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // ------------------------------------------------------------------------
  // Toast Notification Helper
  // ------------------------------------------------------------------------
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // ------------------------------------------------------------------------
  // Light / Dark Theme Toggle (Persisted in localStorage)
  // ------------------------------------------------------------------------
  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem('portfolio-theme');
    } catch {
      return null;
    }
  })();

  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      showToast(`Switched to ${nextTheme} mode`);
    });
  }

  // ------------------------------------------------------------------------
  // Mobile Navigation Menu
  // ------------------------------------------------------------------------
  function setMenuOpen(isOpen) {
    if (!menuToggle || !navMenu || !navBackdrop) return;
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    navMenu.classList.toggle('open', isOpen);
    navBackdrop.classList.toggle('visible', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = navMenu.classList.contains('open');
      setMenuOpen(!isCurrentlyOpen);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => setMenuOpen(false));
  }

  // Close mobile menu when clicking a navigation link or CTA
  document.querySelectorAll('#navMenu a').forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  });

  // Reset mobile menu if window resizes to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  // ------------------------------------------------------------------------
  // Header Scroll Effect, Scroll Progress Bar & Back-to-Top Visibility
  // ------------------------------------------------------------------------
  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 16);
    }
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 420);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // ------------------------------------------------------------------------
  // Active Navigation Link Highlighting on Scroll
  // ------------------------------------------------------------------------
  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', matches);
            });
          }
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ------------------------------------------------------------------------
  // Scroll Reveal Animations
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // ------------------------------------------------------------------------
  // Hero Role Typing Animation (Uses only truthful profile phrases)
  // ------------------------------------------------------------------------
  const typedRoleEl = document.getElementById('typedRole');
  const roles = [
    'Blockchain Technology Student',
    'Third Year B.Sc. Blockchain Technology',
    'Web Development Intern at Navodita Infotech'
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function tickRole() {
      const current = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedRoleEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tickRole, 350);
          return;
        }
        setTimeout(tickRole, 28);
      } else {
        charIndex += 1;
        typedRoleEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(tickRole, 2600);
          return;
        }
        setTimeout(tickRole, 50);
      }
    }

    setTimeout(tickRole, 2600);
  }

  // ------------------------------------------------------------------------
  // Technical Skills Category Filter
  // ------------------------------------------------------------------------
  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('#skillsGrid .skill-card');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter');

      skillFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-skill-category') || '';
        const shouldShow = filter === 'all' || category.split(' ').includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // ------------------------------------------------------------------------
  // Projects Category Filter
  // ------------------------------------------------------------------------
  const projectFilterBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-project-filter');

      projectFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-project-category') || '';
        const shouldShow = filter === 'all' || category.split(' ').includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // ------------------------------------------------------------------------
  // Project Details Modal
  // ------------------------------------------------------------------------
  const projectDetails = {
    donorchain: {
      category: 'Blockchain Project',
      title: 'DonorChain',
      description:
        'A blockchain-based donation platform designed to enable transparent, secure and traceable donations between donors and recipient organizations.',
      highlights: [
        'Blockchain-based Donation Management Platform.',
        'Focused on transparent, secure, and traceable donations between donors and recipient organizations.',
        'Built with Solidity, React, Web3.js, MetaMask, and MongoDB.'
      ],
      tech: ['Solidity', 'React', 'Web3.js', 'MetaMask', 'MongoDB']
    },
    'food-donation': {
      category: 'Web Development Project',
      title: 'Food Donation Platform',
      description:
        'A platform connecting food donors, restaurants and charitable organizations with people in need.',
      highlights: [
        'Includes food donation listings and donor details.',
        'Supports food request forms, donation management, and status tracking.',
        'Built with Python, JavaScript, HTML, CSS, and SQL.'
      ],
      tech: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL']
    },
    portfolio: {
      category: 'Web Development · Navodita Infotech Task 1',
      title: 'Personal Portfolio Website',
      description:
        'A responsive portfolio showcasing my introduction, technical skills, education and projects.',
      highlights: [
        'Built as Task 1 for the Web Development Internship at Navodita Infotech.',
        'Responsive design for mobile, tablet, and desktop screens.',
        'Includes smooth navigation, light/dark theme, interactive filters, and project details modal.'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript']
    },
    'pulse-fitness': {
      category: 'Fitness Website · Web Development',
      title: 'Pulse Fitness',
      description:
        'A modern fitness website designed to provide an engaging platform for fitness enthusiasts.',
      highlights: [
        'Category: Fitness Website',
        'Project Type: Web Development',
        'Objective: To create a user-friendly website with an attractive design and responsive layout.'
      ],
      tech: []
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalDismiss = document.getElementById('modalDismiss');
  const modalCta = document.getElementById('modalCta');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTechSection = document.getElementById('modalTechSection');
  const modalTech = document.getElementById('modalTech');
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = projectDetails[projectId];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = '';
    if (Array.isArray(data.tech) && data.tech.length > 0) {
      if (modalTechSection) modalTechSection.hidden = false;
      data.tech.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        modalTech.appendChild(li);
      });
    } else if (modalTechSection) {
      modalTechSection.hidden = true;
    }

    modal.hidden = false;
    // Force reflow so CSS transition plays smoothly
    void modal.offsetWidth;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modal.hidden = true;
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }, 200);
  }

  document.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project-id'), btn);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeProjectModal);
  if (modalCta) modalCta.addEventListener('click', closeProjectModal);

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  // Global ESC key closes mobile menu or modal
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeProjectModal();
      } else if (navMenu && navMenu.classList.contains('open')) {
        setMenuOpen(false);
      }
    }
  });

  // ------------------------------------------------------------------------
  // Copy Email Button
  // ------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailAddressEl = document.getElementById('emailAddress');

  if (copyEmailBtn && emailAddressEl) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailAddressEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
        showToast(`Copied: ${email}`);
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        // Fallback for non-HTTPS file:// contexts
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        copyEmailBtn.textContent = 'Copied!';
        showToast(`Copied: ${email}`);
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      }
    });
  }

  // ------------------------------------------------------------------------
  // Contact Form Validation & Client-Side Feedback
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const subjectInput = document.getElementById('subjectInput');
  const messageInput = document.getElementById('messageInput');
  const charCount = document.getElementById('charCount');
  const formStatus = document.getElementById('formStatus');

  const errorEls = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    subject: document.getElementById('subjectError'),
    message: document.getElementById('messageError')
  };

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (messageInput && charCount) {
    messageInput.addEventListener('input', () => {
      charCount.textContent = `${messageInput.value.length} / 500`;
      if (messageInput.value.trim().length >= 10) {
        setFieldError(messageInput, errorEls.message, '');
      }
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length >= 2) {
        setFieldError(nameInput, errorEls.name, '');
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      if (isValidEmail(emailInput.value.trim())) {
        setFieldError(emailInput, errorEls.email, '');
      }
    });
  }

  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      if (subjectInput.value.trim().length >= 3) {
        setFieldError(subjectInput, errorEls.subject, '');
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formStatus) {
        formStatus.className = 'form-status';
        formStatus.textContent = '';
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      let isValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorEls.name, 'Please enter your name (at least 2 characters).');
        isValid = false;
      } else {
        setFieldError(nameInput, errorEls.name, '');
      }

      if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, errorEls.email, 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError(emailInput, errorEls.email, '');
      }

      if (subjectVal.length < 3) {
        setFieldError(subjectInput, errorEls.subject, 'Please enter a brief subject.');
        isValid = false;
      } else {
        setFieldError(subjectInput, errorEls.subject, '');
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorEls.message, 'Please write a message (at least 10 characters).');
        isValid = false;
      } else {
        setFieldError(messageInput, errorEls.message, '');
      }

      if (!isValid) {
        showToast('Please fix the highlighted fields.');
        return;
      }

      if (formStatus) {
        formStatus.className = 'form-status info';
        formStatus.textContent = '';

        formStatus.appendChild(
          document.createTextNode(
            'Your inputs are valid, but this form is not yet connected to Formspree or a backend email service, so your message was '
          )
        );

        const strongEl = document.createElement('strong');
        strongEl.textContent = 'not sent';
        formStatus.appendChild(strongEl);

        formStatus.appendChild(document.createTextNode('. Please email directly at '));

        const emailLink = document.createElement('a');
        emailLink.href = 'mailto:shubham.v.kale3355@gmail.com';
        emailLink.textContent = 'shubham.v.kale3355@gmail.com';
        formStatus.appendChild(emailLink);

        formStatus.appendChild(document.createTextNode('.'));
      }

      showToast('Form is not connected to an email service yet.');
    });
  }
})();
