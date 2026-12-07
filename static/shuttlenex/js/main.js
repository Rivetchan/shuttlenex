// Navbar scroll
const navbar = document.getElementById('navbar');
if (navbar) {
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile menu
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    })
  );
}

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }
}

// Counter animation
const counters = document.querySelectorAll('.counter');
if (counters.length && 'IntersectionObserver' in window) {
  const animate = (el) => {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(step);
  };
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        cio.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => cio.observe(c));
}

// Portfolio loader
const grid = document.getElementById('portfolio-grid');
if (grid) {
  fetch('/shuttlenex/api/projects')
    .then(r => r.json())
    .then(data => {
      grid.innerHTML = data.map((p, i) => `
        <a class="portfolio-item reveal" href="${p.url}" target="_blank" rel="noopener" style="transition-delay:${(i % 6) * 60}ms">
          <div class="portfolio-thumb-wrap">
            <img class="portfolio-thumb" src="${p.image}" alt="${p.title}" loading="lazy" />
            <span class="portfolio-tag">${p.tag}</span>
          </div>
          <div class="portfolio-info">
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <div class="portfolio-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
            <span class="portfolio-link">Kunjungi Website</span>
          </div>
        </a>
      `).join('');

      const io2 = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      grid.querySelectorAll('.reveal').forEach(el => io2.observe(el));
    })
    .catch(err => {
      grid.innerHTML = '<p class="loading">Gagal memuat portfolio. Coba refresh.</p>';
      console.error(err);
    });
}
