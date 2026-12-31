// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinksList = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksList.classList.remove('open');
    const icon = navToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});

// Navbar background on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Scrollspy: highlight active nav link based on section in view
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -54% 0px' });

sections.forEach(section => observer.observe(section));

// Contact form: sends straight to email through FormSubmit
const contactForm = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = contactForm.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(contactForm));
  data._subject = `Portfolio inquiry from ${data.name}`;
  button.disabled = true;
  statusEl.textContent = 'Sending…';
  try {
    const res = await fetch('https://formsubmit.co/ajax/angelico.labrador@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!res.ok || String(result.success) !== 'true') throw new Error(result.message);
    contactForm.reset();
    statusEl.textContent = 'Message sent. Thank you!';
  } catch (err) {
    const reason = String(err.message || '');
    if (/activat/i.test(reason)) {
      statusEl.textContent = 'Almost there: this form needs a one-time activation. Check the inbox of angelico.labrador@gmail.com.';
    } else if (location.protocol === 'file:') {
      statusEl.textContent = 'Sending only works on the live website, not from a file on your computer.';
    } else {
      const link = document.createElement('a');
      link.href = 'mailto:angelico.labrador@gmail.com?subject=' + encodeURIComponent(data._subject) +
        '&body=' + encodeURIComponent(data.message + '\n\nFrom: ' + data.name + ' (' + data.email + ')');
      link.textContent = 'Send it with your email app instead';
      statusEl.replaceChildren('Message not sent. ', link);
    }
  } finally {
    button.disabled = false;
  }
});

// Copy buttons for email and phone
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const icon = btn.querySelector('i');
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      icon.className = 'fa-solid fa-check';
      setTimeout(() => (icon.className = 'fa-regular fa-copy'), 1500);
    } catch (err) {
      window.prompt('Copy this:', btn.dataset.copy);
    }
  });
});

// Back to top button
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600));
