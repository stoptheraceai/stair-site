// Homepage behavior, ported from the old site's inline scripts. Changes: J goes wherever the floating
// Join button points, and carousel credits come from each slide's data-credit.

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Floating CTA: show after scrolling past hero, hide once the signup block is in view
const floatingCta = document.getElementById('floating-cta');
const heroSection = document.querySelector('.hero');
const endSection = document.querySelector('.signup');

const floatObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.target === heroSection) {
      if (!entry.isIntersecting) {
        floatingCta.classList.add('visible');
        floatingCta.classList.remove('hide');
      } else {
        floatingCta.classList.remove('visible');
      }
    }
    if (entry.target === endSection) {
      if (entry.isIntersecting) {
        floatingCta.classList.add('hide');
      } else if (!heroSection.getBoundingClientRect().bottom > 0) {
        floatingCta.classList.remove('hide');
      }
    }
  });
}, { threshold: 0.1 });

floatObserver.observe(heroSection);
if (endSection) floatObserver.observe(endSection);

// Keyboard shortcut: press J to join the movement
document.addEventListener('keydown', (e) => {
  if (e.key === 'j' || e.key === 'J') {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    window.location.href = document.querySelector('.floating-cta-btn').href;
  }
});



// Media Kit Carousel
(function() {
  const track = document.getElementById('carousel-track');
  const slides = track.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const creditEl = document.getElementById('carousel-credit');
  let current = 0;
  const total = slides.length;

  function getCredit(index) {
    return slides[index].dataset.credit || '';
  }

  // Create dots
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function goTo(index) {
    current = ((index % total) + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    creditEl.textContent = getCredit(current);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  creditEl.textContent = getCredit(0);

  // Swipe support
  let startX = 0;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; });
  track.addEventListener('touchend', (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
  });
})();




// Press coverage: one horizontally scrollable row per coverage type
document.querySelectorAll('.pc-row').forEach(function (row) {
  var track = row.querySelector('.pc-track');
  var nav = row.querySelector('.pc-nav');
  var arrows = row.querySelectorAll('.pc-arrow');
  if (!track || !nav) return;

  function step() {
    var card = track.querySelector('.pc-card');
    return card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
  }
  function sync() {
    var overflow = track.scrollWidth - track.clientWidth;
    nav.hidden = overflow < 4;
    arrows[0].disabled = track.scrollLeft < 4;
    arrows[1].disabled = track.scrollLeft > overflow - 4;
  }
  arrows.forEach(function (btn) {
    btn.addEventListener('click', function () {
      track.scrollBy({ left: Number(btn.dataset.dir) * step(), behavior: 'smooth' });
    });
  });
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
});
