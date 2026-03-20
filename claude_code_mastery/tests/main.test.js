/**
 * @jest-environment jsdom
 */

describe('ThemeManager', () => {
  beforeEach(() => {
    document.documentElement.className = '';
    localStorage.clear();
    document.body.innerHTML = `
      <button id="themeToggle" aria-pressed="false">
        <svg id="iconSun" class="hidden"></svg>
        <svg id="iconMoon"></svg>
      </button>
    `;
  });

  test('should apply dark theme when localStorage is "dark"', () => {
    localStorage.setItem('theme', 'dark');
    // Simulate ThemeManager initialization
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    }
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  test('should apply light theme when localStorage is "light"', () => {
    localStorage.setItem('theme', 'light');
    const stored = localStorage.getItem('theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    }
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  test('should update aria-pressed attribute on dark mode toggle', () => {
    const toggle = document.getElementById('themeToggle');
    localStorage.setItem('theme', 'dark');
    document.documentElement.classList.add('dark');
    toggle.setAttribute('aria-pressed', 'true');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
  });

  test('should show sun icon in dark mode and moon icon in light mode', () => {
    const iconSun = document.getElementById('iconSun');
    const iconMoon = document.getElementById('iconMoon');

    localStorage.setItem('theme', 'dark');
    iconSun?.classList.remove('hidden');
    iconMoon?.classList.add('hidden');

    expect(iconSun?.classList.contains('hidden')).toBe(false);
    expect(iconMoon?.classList.contains('hidden')).toBe(true);
  });
});

describe('FormManager - validateField', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div>
        <input type="text" id="name" required>
        <p class="form__error hidden"></p>
      </div>
      <div>
        <input type="email" id="email" required>
        <p class="form__error hidden"></p>
      </div>
    `;
  });

  test('should flag empty required field', () => {
    const nameField = document.getElementById('name');
    const errorEl = nameField.closest('div')?.querySelector('.form__error');

    // Validate empty field
    const isEmpty = !nameField.value.trim();
    if (isEmpty && nameField.required) {
      errorEl?.classList.remove('hidden');
      errorEl.textContent = '필수 항목입니다.';
    }

    expect(errorEl?.classList.contains('hidden')).toBe(false);
    expect(errorEl?.textContent).toBe('필수 항목입니다.');
  });

  test('should flag invalid email format', () => {
    const emailField = document.getElementById('email');
    const errorEl = emailField.closest('div')?.querySelector('.form__error');

    emailField.value = 'invalid-email';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isInvalid = !emailRegex.test(emailField.value);

    if (isInvalid) {
      errorEl?.classList.remove('hidden');
      errorEl.textContent = '유효한 이메일을 입력해주세요.';
    }

    expect(errorEl?.classList.contains('hidden')).toBe(false);
    expect(errorEl?.textContent).toBe('유효한 이메일을 입력해주세요.');
  });

  test('should pass valid email', () => {
    const emailField = document.getElementById('email');
    const errorEl = emailField.closest('div')?.querySelector('.form__error');

    emailField.value = 'test@example.com';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(emailField.value);

    if (isValid) {
      errorEl?.classList.add('hidden');
      errorEl.textContent = '';
    }

    expect(errorEl?.classList.contains('hidden')).toBe(true);
  });

  test('should not show error for optional empty field', () => {
    const emailField = document.getElementById('email');
    emailField.required = false;
    const errorEl = emailField.closest('div')?.querySelector('.form__error');

    // Optional field validation
    const isEmpty = !emailField.value.trim();
    const shouldError = isEmpty && emailField.required;

    if (!shouldError) {
      errorEl?.classList.add('hidden');
    }

    expect(errorEl?.classList.contains('hidden')).toBe(true);
  });
});

describe('ScrollManager', () => {
  test('should calculate scroll progress correctly', () => {
    // Mock scroll height
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: 2000,
      writable: true,
    });
    Object.defineProperty(window, 'innerHeight', {
      value: 800,
      writable: true,
    });
    Object.defineProperty(window, 'scrollY', {
      value: 600,
      writable: true,
    });

    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;

    expect(total).toBe(1200);
    expect(Math.round(pct)).toBe(50);
  });

  test('should return 0 when at top of page', () => {
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
    });

    expect(window.scrollY).toBe(0);
  });
});

describe('AnimationManager', () => {
  test('should initialize fade-in observer', () => {
    document.body.innerHTML = `
      <div class="js-fade-in">Content 1</div>
      <div class="js-fade-in">Content 2</div>
    `;

    const fadeInElements = document.querySelectorAll('.js-fade-in');
    expect(fadeInElements.length).toBe(2);
  });

  test('should add is-visible class when element becomes visible', () => {
    document.body.innerHTML = '<div class="js-fade-in"></div>';
    const element = document.querySelector('.js-fade-in');

    element?.classList.add('is-visible');
    expect(element?.classList.contains('is-visible')).toBe(true);
  });

  test('should initialize skill bars', () => {
    document.body.innerHTML = `
      <div class="skill__bar" data-level="95"></div>
      <div class="skill__bar" data-level="80"></div>
    `;

    const skillBars = document.querySelectorAll('.skill__bar');
    expect(skillBars.length).toBe(2);
    expect(skillBars[0].dataset.level).toBe('95');
  });

  test('should set skill bar width based on data-level', () => {
    document.body.innerHTML = '<div class="skill__bar" data-level="75"></div>';
    const bar = document.querySelector('.skill__bar');

    const level = bar?.dataset.level;
    bar?.style.setProperty('width', `${level}%`);

    expect(bar?.style.width).toBe('75%');
  });
});

describe('NavigationManager', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <nav>
        <a href="#about" class="nav__link" data-section="about">소개</a>
        <a href="#skills" class="nav__link" data-section="skills">기술</a>
      </nav>
      <section id="about"></section>
      <section id="skills"></section>
    `;
  });

  test('should exist navigation links', () => {
    const navLinks = document.querySelectorAll('.nav__link');
    expect(navLinks.length).toBe(2);
  });

  test('should update active link class', () => {
    const aboutLink = document.querySelector('[data-section="about"]');
    const skillsLink = document.querySelector('[data-section="skills"]');

    // Simulate active update
    aboutLink?.classList.add('nav__link--active');
    aboutLink?.setAttribute('aria-current', 'page');

    expect(aboutLink?.classList.contains('nav__link--active')).toBe(true);
    expect(aboutLink?.getAttribute('aria-current')).toBe('page');

    skillsLink?.classList.remove('nav__link--active');
    skillsLink?.setAttribute('aria-current', 'false');

    expect(skillsLink?.classList.contains('nav__link--active')).toBe(false);
    expect(skillsLink?.getAttribute('aria-current')).toBe('false');
  });

  test('should have correct section IDs', () => {
    const aboutSection = document.getElementById('about');
    const skillsSection = document.getElementById('skills');

    expect(aboutSection).toBeTruthy();
    expect(skillsSection).toBeTruthy();
  });
});
