// Nav scroll state
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// Landing portal: overlay on top of the page. Enter / first scroll / swipe
// dismisses it in place (no navigation) revealing the content beneath.
const portal = document.getElementById('portal');
const enterBtn = document.querySelector('.enter-btn');
if (portal) {
  document.body.classList.add('portal-open');
  let triggered = false;

  const enter = () => {
    if (triggered) return;
    triggered = true;
    portal.classList.add('portal--hidden');
    document.body.classList.remove('portal-open');
    // Remove from the DOM once the fade finishes so it can't intercept input.
    portal.addEventListener('transitionend', () => portal.remove(), { once: true });
  };

  if (enterBtn) {
    enterBtn.addEventListener('click', e => { e.preventDefault(); enter(); });
  }

  // Desktop: mouse wheel / trackpad scroll down
  window.addEventListener('wheel', e => {
    if (e.deltaY > 0) enter();
  }, { passive: true });

  // Desktop: keyboard (down arrow, page down, space, enter)
  window.addEventListener('keydown', e => {
    if (['ArrowDown', 'PageDown', ' ', 'Spacebar', 'Enter'].includes(e.key)) enter();
  });

  // Mobile: swipe up (scrolling down) past a small threshold
  let touchStartY = null;
  window.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  window.addEventListener('touchmove', e => {
    if (touchStartY === null) return;
    if (touchStartY - e.touches[0].clientY > 30) enter();
  }, { passive: true });
}

// Reveal on scroll
const io = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Carousel
const track = document.querySelector('.carousel-track');
const prev = document.querySelector('.carousel-btn.prev');
const next = document.querySelector('.carousel-btn.next');
if (track && prev && next) {
  const step = () => {
    const slide = track.querySelector('.carousel-slide');
    if (!slide) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide.getBoundingClientRect().width + gap;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

// Booking form (demo)
const form = document.querySelector('.book-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Request Sent';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = original; btn.disabled = false; form.reset(); }, 2400);
  });
}
