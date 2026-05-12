const roles = ['Frontend Developer', 'Frontend Developer', 'Creative Coder'];
const typingElement = document.getElementById('typingText');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const progressBar = document.getElementById('progressBar');
const customCursor = document.getElementById('customCursor');
const projectButtons = document.querySelectorAll('[data-target]');
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const contactForm = document.getElementById('contactForm');
const preloader = document.getElementById('preloader');
let typingIndex = 0;
let charIndex = 0;
let typingForward = true;
let currentRole = 0;
let testimonialIndex = 0;

const heroText = () => {
  const currentText = roles[currentRole];
  if (typingForward) {
    typingElement.textContent = currentText.slice(0, charIndex + 1);
    charIndex += 1;
    if (charIndex === currentText.length) {
      typingForward = false;
      setTimeout(heroText, 1500);
      return;
    }
  } else {
    typingElement.textContent = currentText.slice(0, charIndex - 1);
    charIndex -= 1;
    if (charIndex === 0) {
      typingForward = true;
      currentRole = (currentRole + 1) % roles.length;
    }
  }
  setTimeout(heroText, typingForward ? 120 : 60);
};

const handleTheme = () => {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'light') {
    document.documentElement.style.setProperty('--bg', '#f5f7ff');
    document.documentElement.style.setProperty('--surface', 'rgba(255, 255, 255, 0.82)');
    document.documentElement.style.setProperty('--surface-strong', 'rgba(255,255,255,0.92)');
    document.documentElement.style.setProperty('--text', '#111827');
    document.documentElement.style.setProperty('--muted', '#64748b');
    document.documentElement.style.setProperty('--border', 'rgba(17, 24, 39, 0.08)');
  }
};

const toggleTheme = () => {
  const currentTheme = localStorage.getItem('portfolio-theme');
  if (currentTheme === 'light') {
    localStorage.removeItem('portfolio-theme');
    window.location.reload();
  } else {
    localStorage.setItem('portfolio-theme', 'light');
    window.location.reload();
  }
};

const updateActiveNav = () => {
  const scrollY = window.pageYOffset;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href*='${sectionId}']`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
};

const animateProgressBar = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const width = (scrollTop / docHeight) * 100;
  progressBar.style.setProperty('--progress', `${width}%`);
  progressBar.style.setProperty('--width', `${width}%`);
  progressBar.querySelector('::after');
  progressBar.style.setProperty('--progress-anim', `${width}%`);
  progressBar.style.width = `${width}%`;
};

const handleScroll = () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  animateProgressBar();
};

const handleMenu = () => {
  navMenu.classList.toggle('open');
};

const openProjectModal = (event) => {
  const target = event.currentTarget.dataset.target;
  const title = {
    project1: 'Neon Finance Dash',
    project2: 'Pixel Portfolio',
    project3: 'Studio Landing'
  }[target];
  const description = {
    project1: 'A luxury finance dashboard concept with motion-led KPI cards and premium visual polish.',
    project2: 'An interactive portfolio design focused on parallax rhythm and clean storytelling.',
    project3: 'A cinematic landing page built for creative studios with bold gradients and subtle motion.'
  }[target];
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDescription').textContent = description;
  projectModal.classList.add('active');
  projectModal.setAttribute('aria-hidden', 'false');
};

const closeProjectModal = () => {
  projectModal.classList.remove('active');
  projectModal.setAttribute('aria-hidden', 'true');
};

const cycleTestimonials = () => {
  testimonialCards.forEach((card, index) => {
    card.classList.toggle('active', index === testimonialIndex);
  });
  testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
};

const animateCursor = (event) => {
  customCursor.style.left = `${event.clientX}px`;
  customCursor.style.top = `${event.clientY}px`;
};

const validateContact = (event) => {
  event.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  if (!name.value || !email.value || !subject.value || !message.value) {
    alert('Please complete all fields before sending.');
    return;
  }
  alert('Thanks for reaching out! Your message has been received.');
  contactForm.reset();
};

window.addEventListener('load', () => {
  if (preloader) {
    preloader.classList.add('loaded');
    setTimeout(() => preloader.remove(), 600);
  }
  heroText();
  handleTheme();
  cycleTestimonials();
  setInterval(cycleTestimonials, 5500);
});

window.addEventListener('scroll', handleScroll);
window.addEventListener('mousemove', animateCursor);
menuToggle.addEventListener('click', handleMenu);
themeToggle.addEventListener('click', toggleTheme);
modalClose.addEventListener('click', closeProjectModal);
projectButtons.forEach((btn) => btn.addEventListener('click', openProjectModal));
projectModal.addEventListener('click', (event) => {
  if (event.target === projectModal) closeProjectModal();
});
contactForm.addEventListener('submit', validateContact);
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

handleScroll();
