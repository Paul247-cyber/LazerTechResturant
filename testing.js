/* LazerTechs - main JS for slider, interactions, lightbox and simple demo cart */
document.addEventListener('DOMContentLoaded', () => {
  /* --- HERO SLIDER --- */
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const prevBtn = document.getElementById('hero-prev') || document.getElementById('hero-prev-old');
  const nextBtn = document.getElementById('hero-next') || document.getElementById('hero-next-old');
  const dotsWrap = document.querySelector('.hero-dots');
  const autoplay = document.querySelector('.hero-slides')?.dataset?.autoplay === 'true';
  const intervalMs = parseInt(document.querySelector('.hero-slides')?.dataset?.interval || 5000, 10);
  let current = 0, timer = null;

  // build dots
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    if (i === 0) b.classList.add('active');
    b.setAttribute('aria-label', `Go to slide ${i+1}`);
    b.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.children);

  function show(i) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i].classList.add('active');
  }
  function goTo(i) {
    current = (i + slides.length) % slides.length;
    show(current);
    resetTimer();
  }
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  function startTimer() { if (autoplay) timer = setInterval(next, intervalMs); }
  function stopTimer() { if (timer) clearInterval(timer); }
  function resetTimer(){ stopTimer(); startTimer(); }

  document.querySelector('.hero')?.addEventListener('mouseenter', stopTimer);
  document.querySelector('.hero')?.addEventListener('mouseleave', startTimer);

  // keyboard
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  // touch: basic swipe
  (function swipeSupport(){
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let startX = 0;
    hero.addEventListener('touchstart', e => startX = e.touches[0].clientX);
    hero.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) (dx < 0 ? next() : prev());
    });
  })();

  startTimer();

  /* --- REVIEWS (simple auto rotate) --- */
  const reviews = Array.from(document.querySelectorAll('.review'));
  let rIndex = 0;
  setInterval(() => {
    reviews.forEach(r => r.classList.remove('active'));
    reviews[rIndex % reviews.length].classList.add('active');
    rIndex++;
  }, 6000);

  /* --- LIGHTBOX (gallery) --- */
  const lightbox = document.getElementById('lightbox');
  const lightImages = Array.from(document.querySelectorAll('.lightbox'));
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxClose = document.getElementById('lightbox-close');
  lightImages.forEach(img => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightbox.classList.add('show');
      lightbox.setAttribute('aria-hidden','false');
    });
  });
  lightboxClose?.addEventListener('click', () => {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden','true');
  });
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) { lightbox.classList.remove('show'); lightbox.setAttribute('aria-hidden','true'); }
  });

  /* --- CONTACT FORM (demo) --- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks — message received (demo). Replace with a backend endpoint to send for real.');
      form.reset();
    });
  }

  /* --- ORDER BUTTONS (demo cart) --- */
  const orderButtons = Array.from(document.querySelectorAll('.order-btn'));
  orderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item;
      const price = btn.dataset.price;
      alert(`Added to cart (demo): ${item} — ₦${price}`);
      // TODO: integrate with real cart / checkout
    });
  });

  /* --- hamburger menu toggle (small screens) --- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.querySelector('.main-nav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      const visible = getComputedStyle(mainNav).display !== 'none';
      if (visible) { mainNav.style.display = 'none'; } else { mainNav.style.display = 'flex'; mainNav.style.flexDirection = 'column'; mainNav.style.background = 'rgba(10,10,10,0.98)'; mainNav.style.position='absolute'; mainNav.style.right='18px'; mainNav.style.top='64px'; mainNav.style.padding='12px'; mainNav.style.borderRadius='8px'; }
    });
  }

});