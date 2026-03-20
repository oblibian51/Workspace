(function() {
  'use strict';

  /* ==================== THEME MANAGER ==================== */
  const ThemeManager = (() => {
    const STORAGE_KEY = 'theme';
    const htmlEl = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const iconSun = document.getElementById('iconSun');
    const iconMoon = document.getElementById('iconMoon');

    const applyTheme = (isDark) => {
      htmlEl.classList.toggle('dark', isDark);
      toggleBtn?.setAttribute('aria-pressed', String(isDark));
      iconSun?.classList.toggle('hidden', !isDark);
      iconMoon?.classList.toggle('hidden', isDark);
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    };

    const init = () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(stored ? stored === 'dark' : prefersDark);

      toggleBtn?.addEventListener('click', () => {
        applyTheme(!htmlEl.classList.contains('dark'));
      });
    };

    return { init, applyTheme };
  })();

  /* ==================== NAVIGATION MANAGER ==================== */
  const NavigationManager = (() => {
    const SECTIONS = ['hero', 'about', 'experience', 'skills', 'projects', 'social', 'contact'];

    const updateActiveLink = (id) => {
      document.querySelectorAll('.nav__link').forEach((link) => {
        const isActive = link.dataset.section === id;
        link.classList.toggle('nav__link--active', isActive);
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
      });
    };

    const initSectionObserver = () => {
      const options = {
        rootMargin: '-64px 0px -60% 0px',
        threshold: 0,
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActiveLink(entry.target.id);
          }
        });
      }, options);

      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    const init = () => {
      // Smooth scroll for anchor links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          e.preventDefault();
          const target = document.querySelector(anchor.getAttribute('href'));
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
          // Close mobile menu if open
          const mobileMenu = document.getElementById('mobileMenu');
          mobileMenu?.classList.add('hidden');
          const toggleBtn = document.getElementById('mobileMenuToggle');
          toggleBtn?.setAttribute('aria-expanded', 'false');
          toggleBtn?.setAttribute('aria-label', '메뉴 열기');
        });
      });

      // Mobile menu toggle
      const mobileMenuToggle = document.getElementById('mobileMenuToggle');
      mobileMenuToggle?.addEventListener('click', () => {
        const menu = document.getElementById('mobileMenu');
        const isOpen = !menu?.classList.contains('hidden');
        menu?.classList.toggle('hidden');
        mobileMenuToggle.setAttribute('aria-expanded', String(!isOpen));
        mobileMenuToggle.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
      });

      initSectionObserver();
    };

    return { init, updateActiveLink };
  })();

  /* ==================== SCROLL MANAGER ==================== */
  const ScrollManager = (() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const el = document.getElementById('scrollProgress');
      if (!el) return;

      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
      el.style.width = `${pct}%`;
      el.setAttribute('aria-valuenow', Math.round(pct));
    };

    const init = () => {
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            requestAnimationFrame(() => {
              updateScrollProgress();
              ticking = false;
            });
            ticking = true;
          }
        },
        { passive: true }
      );
    };

    return { init };
  })();

  /* ==================== ANIMATION MANAGER ==================== */
  const AnimationManager = (() => {
    const initFadeInObserver = () => {
      const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, options);

      document.querySelectorAll('.js-fade-in').forEach((el) => {
        observer.observe(el);
      });
    };

    const initSkillBars = () => {
      const options = { threshold: 0.5 };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const level = entry.target.dataset.level;
            entry.target.style.width = `${level}%`;
            observer.unobserve(entry.target);
          }
        });
      }, options);

      document.querySelectorAll('.skill__bar').forEach((el) => {
        observer.observe(el);
      });
    };

    const init = () => {
      initFadeInObserver();
      initSkillBars();
    };

    return { init };
  })();

  /* ==================== FORM MANAGER ==================== */
  const FormManager = (() => {
    const validateField = (field) => {
      const container = field.closest('div');
      const errorEl = container?.querySelector('.form__error');
      let msg = '';

      if (field.required && !field.value.trim()) {
        msg = '필수 항목입니다.';
      } else if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
          msg = '유효한 이메일을 입력해주세요.';
        }
      }

      if (errorEl) {
        errorEl.classList.toggle('hidden', !msg);
        errorEl.textContent = msg;
      }

      return !msg;
    };

    const init = () => {
      const form = document.getElementById('contactForm');
      if (!form) return;

      // Submit handler
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const fields = [...form.querySelectorAll('input, textarea')];
        const allValid = fields.every(validateField);

        if (!allValid) return;

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;

        btn.textContent = '전송 중...';
        btn.disabled = true;

        // Simulate network request
        setTimeout(() => {
          const successMsg = document.getElementById('formSuccess');
          successMsg?.classList.remove('hidden');
          form.reset();
          btn.textContent = originalText;
          btn.disabled = false;

          // Hide success message after 5 seconds
          setTimeout(() => {
            successMsg?.classList.add('hidden');
          }, 5000);
        }, 1000);
      });

      // Field blur validation
      form.querySelectorAll('input, textarea').forEach((field) => {
        field.addEventListener('blur', () => {
          validateField(field);
        });
      });
    };

    return { init, validateField };
  })();

  /* ==================== INITIALIZATION ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    NavigationManager.init();
    ScrollManager.init();
    AnimationManager.init();
    FormManager.init();
  });

  /* ==================== EXPORTS FOR TESTING ==================== */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      ThemeManager,
      NavigationManager,
      ScrollManager,
      AnimationManager,
      FormManager,
    };
  }
})();
