// =========================================================
// DAPOdesign - script.js
// Menu mobilne, animacje scroll i formularz kontaktowy
// =========================================================

const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const contactForm = document.getElementById('contactForm');

// Cień navbaru po przewinięciu strony
window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Menu mobilne
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuBtn.textContent = navLinks.classList.contains('open') ? '×' : '☰';
  });
}

// Płynne przewijanie do sekcji
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (navLinks && menuBtn) {
      navLinks.classList.remove('open');
      menuBtn.textContent = '☰';
    }
  });
});

// Animacje pojawiania się elementów
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

// Formularz kontaktowy - wysyłka bez przechodzenia na inną stronę
if (contactForm) {
  const formModal = document.getElementById('formModal');
  const closeFormModal = document.getElementById('closeFormModal');

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    try {
      const response = await fetch('send-mail.php', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        contactForm.reset();
        formModal.classList.add('active');
        document.body.classList.add('modal-open');
      } else {
        alert(result.message || 'Nie udało się wysłać wiadomości.');
      }
    } catch (error) {
      alert('Wystąpił błąd. Spróbuj ponownie później.');
    }
  });

  if (closeFormModal && formModal) {
    closeFormModal.addEventListener('click', () => {
      formModal.classList.remove('active');
      document.body.classList.remove('modal-open');
    });
  }
}