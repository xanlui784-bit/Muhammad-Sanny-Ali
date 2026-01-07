// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }, 800);
});

// ============================================
// TYPING EFFECT (Improved)
// ============================================
const typingText = document.getElementById('typingText');
const words = ['Sistem Informasi', 'Mahasiswa Aktif', 'Pecinta Teknologi', 'Aktif Berorganisasi'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isPaused = false;

function typeEffect() {
  if (isPaused) return;

  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      isPaused = true;
      setTimeout(() => {
        isPaused = false;
        setTimeout(typeEffect, 1000);
      }, 1500);
      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 40 : 80);
}

// Start typing effect after page load
setTimeout(typeEffect, 1200);

// ============================================
// HEADER SCROLL EFFECT
// ============================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('bg-white/95', 'dark:bg-slate-900/95', 'shadow-md');
  } else {
    header.classList.remove('bg-white/95', 'dark:bg-slate-900/95', 'shadow-md');
  }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerSpans = hamburger.querySelectorAll('span');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';

  // Hamburger animation
  if (mobileMenu.classList.contains('open')) {
    hamburgerSpans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
    hamburgerSpans[1].style.opacity = '0';
    hamburgerSpans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
  } else {
    hamburgerSpans[0].style.transform = 'none';
    hamburgerSpans[1].style.opacity = '1';
    hamburgerSpans[2].style.transform = 'none';
  }
});

// Close menu when clicking links
document.querySelectorAll('#mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburgerSpans[0].style.transform = 'none';
    hamburgerSpans[1].style.opacity = '1';
    hamburgerSpans[2].style.transform = 'none';
  });
});

// ============================================
// DARK MODE TOGGLE - UTAMAKAN TERANG, UBAH SEMUA
// ============================================
const darkToggle = document.getElementById('dark-toggle');
const mobileDarkToggle = document.getElementById('mobile-dark-toggle');
const html = document.documentElement;

// Function to apply theme - UTAMAKAN MODE TERANG
function applyTheme(theme) {
  if (theme === 'dark') {
    html.classList.add('dark');
    localStorage.setItem('theme', 'dark');

    // Update icons
    if (darkToggle) {
      darkToggle.querySelector('#icon-sun').classList.remove('hidden');
      darkToggle.querySelector('#icon-moon').classList.add('hidden');
    }

    if (mobileDarkToggle) {
      mobileDarkToggle.querySelector('span').style.transform = 'translateX(28px)';
    }
  } else {
    html.classList.remove('dark');
    localStorage.setItem('theme', 'light');

    // Update icons
    if (darkToggle) {
      darkToggle.querySelector('#icon-sun').classList.add('hidden');
      darkToggle.querySelector('#icon-moon').classList.remove('hidden');
    }

    if (mobileDarkToggle) {
      mobileDarkToggle.querySelector('span').style.transform = 'translateX(0)';
    }
  }

  // Apply to all sections with custom CSS variables
  updateAllSections();
}

// Function to update all sections for dark mode
function updateAllSections() {
  const isDark = html.classList.contains('dark');

  // Update all background sections
  document.querySelectorAll('section').forEach((section) => {
    if (section.id !== 'gallery' && section.id !== 'contact') {
      if (isDark) {
        section.classList.add('dark:bg-slate-900/50');
      } else {
        section.classList.remove('dark:bg-slate-900/50');
      }
    }
  });

  // Update all cards
  document.querySelectorAll('.card-hover').forEach((card) => {
    if (isDark) {
      card.classList.add('dark:bg-slate-800');
      card.classList.remove('bg-white');
    } else {
      card.classList.remove('dark:bg-slate-800');
      card.classList.add('bg-white');
    }
  });
}

// Function to get current theme - UTAMAKAN TERANG
function getCurrentTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    return savedTheme;
  }

  // Default: Mode Terang
  return 'light';
}

// Initialize theme on page load - UTAMAKAN TERANG
function initTheme() {
  const currentTheme = getCurrentTheme();
  applyTheme(currentTheme);
}

// Toggle theme function
function toggleTheme() {
  const isDark = html.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
}

// Event listeners for dark mode toggles
if (darkToggle) {
  darkToggle.addEventListener('click', toggleTheme);
}

if (mobileDarkToggle) {
  mobileDarkToggle.addEventListener('click', toggleTheme);
}

// Listen for system theme changes (optional)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    // Jika user belum memilih, ikuti sistem
    applyTheme(e.matches ? 'dark' : 'light');
  }
});

// Initialize theme when page loads
document.addEventListener('DOMContentLoaded', initTheme);

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.style.opacity = '1';
    backToTop.style.transform = 'translateY(0)';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.transform = 'translateY(4px)';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    if (this.getAttribute('href') === '#') return;

    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });

      // Close mobile menu if open
      if (window.innerWidth < 1024) {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        hamburgerSpans[0].style.transform = 'none';
        hamburgerSpans[1].style.opacity = '1';
        hamburgerSpans[2].style.transform = 'none';
      }
    }
  });
});

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = {
      name: this.querySelector('#name').value,
      email: this.querySelector('#email').value,
      subject: this.querySelector('#subject').value,
      message: this.querySelector('#message').value,
    };

    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      showNotification('Harap lengkapi semua field yang wajib diisi!', 'error');
      return;
    }

    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <i class="fas fa-spinner fa-spin mr-2"></i>
      Mengirim...
    `;
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      submitBtn.innerHTML = `
        <i class="fas fa-check mr-2"></i>
        Terkirim!
      `;

      // Reset form
      this.reset();

      // Show success notification
      showNotification('Pesan berhasil dikirim! Saya akan membalas segera.', 'success');

      // Reset button
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2000);
    }, 1500);
  });
}

// ============================================
// NOTIFICATION FUNCTION
// ============================================
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 ${type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`;
  notification.textContent = message;
  notification.style.transform = 'translateX(100%)';

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 10);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// ============================================
// ANIMATION ON SCROLL
// ============================================
function animateOnScroll() {
  const elements = document.querySelectorAll('.card-hover, .fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right');

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card-hover, .fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right').forEach((element) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Initial check
  animateOnScroll();
});

window.addEventListener('scroll', animateOnScroll);
