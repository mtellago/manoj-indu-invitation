const langBtn = document.getElementById('langBtn');
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang === 'te' ? 'te' : 'en';

  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(lang === 'en' ? 'data-en' : 'data-te');
    if (text && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
      el.innerHTML = text;
    }
  });

  langBtn.textContent = lang === 'en' ? 'EN | తెలుగు' : 'తెలుగు | EN';
}

langBtn.addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'te' : 'en');
});

setLanguage(currentLang);

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Falling petals
const petalsContainer = document.getElementById('petals');
function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (8 + Math.random() * 10) + 's';
  petal.style.animationDelay = Math.random() * 5 + 's';
  petal.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
  petalsContainer.appendChild(petal);
  setTimeout(() => petal.remove(), 20000);
}
for (let i = 0; i < 25; i++) createPetal();
setInterval(createPetal, 800);
