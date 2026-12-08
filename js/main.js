/**
 * Yuvashree J — Portfolio Interactivity
 * Handles mobile menu, scroll reveal, active nav tracking,
 * project concept modal, email copy, and mailto form composer.
 */

(function () {
  'use strict';

  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const mailtoForm = document.getElementById('mailtoForm');
  const toastEl = document.getElementById('toast');

  // Modal Elements
  const projectModal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalDiscussBtn = document.getElementById('modalDiscussBtn');
  const modalStatus = document.getElementById('modalStatus');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalPoints = document.getElementById('modalPoints');
  const modalTags = document.getElementById('modalTags');

  const PROJECT_CONCEPTS = {
    phishguard: {
      title: 'PhishGuard',
      status: 'Project Concept',
      isWip: false,
      summary:
        'An AI-powered phishing detection project concept designed to help identify suspicious URLs and potential phishing threats before users interact with unsafe links.',
      points: [
        'Inspects URL patterns, domain signals, and structural anomalies using Python-based classification logic.',
        'FastAPI backend service designed to expose clean REST endpoints for rapid URL risk checks.',
        'React.js frontend dashboard concept for clear risk indicators and scan history powered by MySQL.'
      ],
      tags: ['React.js', 'Python', 'FastAPI', 'MySQL']
    },
    applysafe: {
      title: 'ApplySafe',
      status: 'Project Concept',
      isWip: false,
      summary:
        'A smart browser extension concept designed to help users identify suspicious job opportunities and improve online job application safety.',
      points: [
        'Chrome Extension API integration concept to analyze job posting pages directly within the browser.',
        'Highlights potential red flags such as unverified domains, suspicious contact requests, or misleading job details.',
        'Python analysis service and structured database planned to store known safety indicators.'
      ],
      tags: ['JavaScript', 'Chrome Extension API', 'Python', 'Database']
    },
    taskplanner: {
      title: 'Student Task Planner',
      status: 'Work in Progress',
      isWip: true,
      summary:
        'A student productivity web application concept for organizing academic tasks, tracking deadlines and managing daily activities.',
      points: [
        'Clean, responsive task board for organizing coursework, assignments, and exam preparation milestones.',
        'Priority and deadline tracking views tailored to help students balance daily academic schedules.',
        'Built with semantic HTML, CSS, JavaScript, and React.js component architecture.'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'React.js']
    }
  };

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Mobile Navigation Drawer
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('open', !expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('open');
      });
    });
  }

  // Scroll Reveal Animation
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Active Navigation Highlight & Back-to-Top Visibility
  const sections = document.querySelectorAll('main section[id]');
  function handleScroll() {
    const scrollY = window.scrollY;

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 420);
    }

    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      if (scrollY >= top) {
        currentId = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Copy Email Button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'yoshnaj16@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: yoshnaj16@gmail.com');
      } catch {
        showToast('Email: yoshnaj16@gmail.com');
      }
    });
  }

  // Mailto Draft Composer
  if (mailtoForm) {
    mailtoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const subject = document.getElementById('emailSubject').value.trim();
      const message = document.getElementById('emailMessage').value.trim();

      const fullSubject = encodeURIComponent(subject || 'Portfolio Inquiry');
      const fullBody = encodeURIComponent(
        `Hi Yuvashree,\n\n${message}\n\nBest regards,\n${name}`
      );

      window.location.href = `mailto:yoshnaj16@gmail.com?subject=${fullSubject}&body=${fullBody}`;
      showToast('Opening your default email client...');
    });
  }

  // Project Concept Modal
  let lastFocusedTrigger = null;

  function openProjectModal(key, triggerEl) {
    const data = PROJECT_CONCEPTS[key];
    if (!data || !projectModal) return;

    lastFocusedTrigger = triggerEl || null;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalStatus.textContent = data.status;
    modalStatus.classList.toggle('wip', Boolean(data.isWip));

    modalPoints.innerHTML = '';
    data.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalPoints.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.project-modal-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.project, btn);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);
  if (modalDiscussBtn) modalDiscussBtn.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      if (navToggle && primaryNav && primaryNav.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('open');
      }
    }
  });
})();
