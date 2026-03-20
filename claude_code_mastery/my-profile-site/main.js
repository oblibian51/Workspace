// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  html.classList.add('dark');
}

// Theme toggle handler
const toggleTheme = () => {
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    html.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
};

// Attach theme toggle listeners
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}
if (themeToggleMobile) {
  themeToggleMobile.addEventListener('click', toggleTheme);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Close mobile menu when clicking a link
const mobileMenuLinks = mobileMenu?.querySelectorAll('a');
mobileMenuLinks?.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Intersection Observer for Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-fade-in', 'animate-slide-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .glass-card').forEach((el) => {
  observer.observe(el);
});

// Contact Form Validation and Submission
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    const errors = [];

    if (!name) {
      errors.push('Name is required');
    }

    if (!email || !isValidEmail(email)) {
      errors.push('Valid email is required');
    }

    if (!message || message.length < 10) {
      errors.push('Message must be at least 10 characters');
    }

    // Show errors or success
    if (errors.length > 0) {
      formMessage.textContent = `❌ ${errors.join('. ')}`;
      formMessage.className = 'text-center text-sm mt-4 text-red-600 dark:text-red-400';
      formMessage.classList.remove('hidden');
    } else {
      // Success message
      formMessage.textContent = '✅ Thank you! I will get back to you soon.';
      formMessage.className = 'text-center text-sm mt-4 text-green-600 dark:text-green-400';
      formMessage.classList.remove('hidden');

      // Reset form
      contactForm.reset();

      // Hide message after 5 seconds
      setTimeout(() => {
        formMessage.classList.add('hidden');
      }, 5000);
    }
  });
}

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});

// Add fade-out effect to hero section on scroll
const hero = document.getElementById('hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const heroHeight = hero.offsetHeight;
    const opacity = Math.max(0, 1 - window.scrollY / (heroHeight * 0.6));
    hero.style.opacity = opacity;
  });
}

// Initialize animations on page load
window.addEventListener('load', () => {
  document.querySelectorAll('[class*="animate-"]').forEach((el) => {
    el.style.opacity = '1';
  });
});
