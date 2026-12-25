const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();


// Prépare un email avec les informations du formulaire de contact.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    const body = `Nom : ${name}\nEmail : ${email}\n\n${message}`;
    const mailto = `mailto:sitrakasandrozt@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}

// L'accueil montre tout ; les autres boutons montrent une seule page.
const pages = document.querySelectorAll('[data-page]');
const homePages = ['accueil', 'profil', 'experiences', 'systeme', 'cv', 'contact'];
const floating = document.querySelectorAll('.hero-copy, .hero-photo-wrap, .feature-card, [data-page] h2, .skill-card, .profile-intro, .experience-card, .project-card, .system-panel > div, .cv-card, .contact-method, .contact-form, .doc-page');

// Animation « Flottant entrant » : chaque bloc monte en apparaissant quand il arrive à l'écran.
const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
    entry.target.style.animationDelay = `${Math.min(i, 6) * 90}ms`;
    entry.target.classList.add('float-in');
    observer.unobserve(entry.target);
  });
}) : null;

function showPage() {
  let id = location.hash.slice(1);
  if (![...pages].some(page => page.dataset.page === id)) id = 'accueil';
  pages.forEach(page => {
    const visible = id === 'accueil' ? homePages.includes(page.dataset.page) : page.dataset.page === id;
    page.classList.toggle('active', visible);
  });
  document.querySelector('main').dataset.view = id;
  const menuId = id === 'cv-lecture' ? 'cv' : id.startsWith('attestation-') ? 'experiences' : id;
  document.querySelectorAll('.main-nav a').forEach(a => {
    if (a.getAttribute('href') === '#' + menuId) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (observer) {
    observer.disconnect();
    floating.forEach(el => {
      el.classList.remove('float-in');
      el.classList.add('float-wait');
      observer.observe(el);
    });
  }
}
window.addEventListener('hashchange', showPage);
window.addEventListener('load', () => window.scrollTo({ top: 0, behavior: 'instant' }));
showPage();
