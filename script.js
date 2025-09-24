// Fade and slide up animation trigger on page load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('main').style.opacity = 1;
  document.querySelector('main').style.transform = 'translateY(0)';
});

// Theme toggle logic
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
} else {
  themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    themeToggle.textContent = '☀️';
  } else {
    localStorage.setItem('theme', 'light');
    themeToggle.textContent = '🌙';
  }
});

// Contact form submission feedback
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const messageEl = document.getElementById('form-message');
    messageEl.textContent = "Thanks for reaching out! I'll get back to you soon.";
    contactForm.reset();
  });
}
