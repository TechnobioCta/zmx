// SCROLL SUAVE
function scrollToSection() {
  document.getElementById('historia').scrollIntoView({
    behavior: 'smooth'
  });
}

// CURSOR PERSONALIZADO
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
  cursor.style.top = e.clientY + 'px';
  cursor.style.left = e.clientX + 'px';
});

// EFEITO HOVER NO CURSOR
document.querySelectorAll('a, button, .card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
  });

  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

// ANIMAÇÃO AO SCROLL
const faders = document.querySelectorAll('.fade');

const revealOnScroll = () => {
  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);

// ATIVAR AO CARREGAR
revealOnScroll();

// EXPANDIR CARDS
function expand(el) {
  el.classList.toggle('active');
}

// DARK MODE
const btn = document.getElementById('themeToggle');

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  // troca ícone
  if (document.body.classList.contains('dark')) {
    btn.innerHTML = '☀️';
  } else {
    btn.innerHTML = '🌙';
  }
});

// PARALLAX MAIS FORTE (EFEITO CINEMA)
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const header = document.querySelector('.parallax');

  header.style.backgroundPositionY = scrollY * 0.5 + 'px';
});

// EFEITO TEXTO APARECENDO
const reveals = document.querySelectorAll('.reveal');

const revealText = () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 50) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
};

window.addEventListener('scroll', revealText);
revealText();