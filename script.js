const phrases = [
  'Software Developer (Fresher) — Backend & Full-Stack',
  'Java (Spring Boot) • MERN Stack • Python (Django / Flask)',
  'Immediately Available for Internships & SDE Roles'
];

const typedEl = document.getElementById('typedText');
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    setTimeout(typeLoop, 38);
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeLoop, 300);
      return;
    }
    setTimeout(typeLoop, 20);
  }
}

typeLoop();

// Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyToast = document.getElementById('copyToast');

if (copyEmailBtn && copyToast) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('adithmenon12b@gmail.com');
      copyToast.textContent = 'Email copied: adithmenon12b@gmail.com';
    } catch {
      copyToast.textContent = 'Email: adithmenon12b@gmail.com';
    }
    setTimeout(() => {
      copyToast.textContent = '';
    }, 2500);
  });
}

// Simple scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Active navbar link on scroll
const sections = document.querySelectorAll('main section[id]');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach((sec) => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    const inView = scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight;
    link.classList.toggle('active', inView);
  });
});

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
