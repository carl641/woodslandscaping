// ===== Shared Components =====
// Each page sets <body data-base=""> or <body data-base="../"> etc.
const base = document.body.dataset.base || '';

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  header.innerHTML = `
  <nav class="navbar" id="navbar">
    <div class="container nav-container">
      <a href="${base}" class="nav-logo"><img src="${base}images/woodslogo.png" alt="Woods Landscaping &amp; Dirt Work LLC" class="nav-logo-img"></a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">
        <li class="dropdown">
          <a href="${base}services/" class="dropdown-toggle">Services <span class="caret">&#9662;</span></a>
          <ul class="dropdown-menu">
            <li><a href="${base}services/dirt-grading">Dirt &amp; Grading</a></li>
            <li><a href="${base}services/land-clearing">Land Clearing</a></li>
            <li><a href="${base}services/construction-support">Construction Support</a></li>
            <li><a href="${base}services/underground-utilities">Underground &amp; Utilities</a></li>
            <li><a href="${base}services/surface-materials">Surface Materials</a></li>
            <li><a href="${base}services/lawn-landscaping">Lawn &amp; Landscaping</a></li>
          </ul>
        </li>
        <li class="dropdown">
          <a href="#" class="dropdown-toggle">Service Areas <span class="caret">&#9662;</span></a>
          <ul class="dropdown-menu">
            <li><a href="${base}service-areas/limestone-county">Limestone County</a></li>
            <li><a href="${base}service-areas/limestone-county/athens">&nbsp;&nbsp;Athens, AL</a></li>
            <li><a href="${base}service-areas/morgan-county">Morgan County</a></li>
            <li><a href="${base}service-areas/morgan-county/decatur">&nbsp;&nbsp;Decatur, AL</a></li>
          </ul>
        </li>
        <li><a href="${base}recent-work">Recent Work</a></li>
        <li><a href="${base}blog">Blog</a></li>
        <li><a href="${base}gallery">Gallery</a></li>
        <li><a href="${base}contact" class="btn btn-nav">Get a Quote</a></li>
      </ul>
    </div>
  </nav>`;

  // Mobile toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('open');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a:not(.dropdown-toggle)').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('open');
    });
  });

  // Mobile dropdown toggles
  if (window.innerWidth <= 768) {
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        toggle.parentElement.classList.toggle('open');
      });
    });
  }

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
      document.getElementById('navbar').classList.add('scrolled');
    } else {
      document.getElementById('navbar').classList.remove('scrolled');
    }
  });
}

function renderFooter() {
  // Service-area pages carry their own area map, so they skip the shared one
  const footerMap = 'areaMap' in document.body.dataset ? '' : `
      <div class="footer-map">
        <h4>Serving Athens, Decatur, Madison &amp; Huntsville</h4>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d296633.01129190304!2d-86.96320109237948!3d34.77164306275398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xeff3bb61aec9ef%3A0x6a2d4e199e7b49f5!2sWoods%20Landscaping%20And%20Dirt%20Work!5e0!3m2!1sen!2sus!4v1789049858082!5m2!1sen!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="Woods Landscaping &amp; Dirt Work LLC service area map"></iframe>
      </div>`;
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.innerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>Woods Landscaping &amp; Dirt Work LLC</h3>
          <p>Serving Athens, Decatur, Madison &amp; Huntsville</p>
          <a href="tel:+12567143490">(256) 714-3490</a>
          <p class="footer-payment">Cash &bull; Check &bull; Venmo</p>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <a href="${base}services/dirt-grading">Dirt &amp; Grading</a>
          <a href="${base}services/land-clearing">Land Clearing</a>
          <a href="${base}services/construction-support">Construction Support</a>
          <a href="${base}services/underground-utilities">Underground &amp; Utilities</a>
          <a href="${base}services/surface-materials">Surface Materials</a>
          <a href="${base}services/lawn-landscaping">Lawn &amp; Landscaping</a>
        </div>
        <div class="footer-col">
          <h4>Service Areas</h4>
          <a href="${base}service-areas/limestone-county">Limestone County</a>
          <a href="${base}service-areas/limestone-county/athens">Athens, AL</a>
          <a href="${base}service-areas/morgan-county">Morgan County</a>
          <a href="${base}service-areas/morgan-county/decatur">Decatur, AL</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="${base}recent-work">Recent Work</a>
          <a href="${base}blog">Blog</a>
          <a href="${base}gallery">Gallery</a>
          <a href="${base}contact">Contact</a>
          <a href="tel:+12567143490">Call Patrick</a>
        </div>
      </div>
      ${footerMap}
      <div class="footer-bottom">
        <p>&copy; 2026 Woods Landscaping &amp; Dirt Work LLC. All rights reserved. Fully Licensed &amp; Insured.</p>
      </div>
    </div>
  </footer>`;
}

// ===== Gallery Filter (gallery page) =====
function initGalleryFilters() {
  const filterButtons = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!filterButtons.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// ===== Contact Form (contact page) =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    form.innerHTML = `
      <div style="text-align: center; padding: 40px 20px;">
        <div style="font-size: 3rem; margin-bottom: 16px;"><i class="fa-solid fa-circle-check" style="color: var(--color-primary);"></i></div>
        <h3 style="margin-bottom: 12px;">Thanks, ${name || 'friend'}!</h3>
        <p style="opacity: 0.9;">We received your quote request. Patrick will get back to you soon!</p>
        <p style="margin-top: 16px; opacity: 0.8;">Need it sooner? Call or text <a href="tel:+12567143490" style="color: #f57c00; font-weight: 700;">(256) 714-3490</a></p>
      </div>`;
  });
}

// ===== Hero Image Slider (lazy loaded) =====
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let current = 0;
  let loaded = 0;

  function loadSlide(index) {
    const slide = slides[index];
    if (slide.style.backgroundImage) return;
    const src = slide.dataset.src;
    if (!src) return;
    const img = new Image();
    img.onload = function () {
      slide.style.backgroundImage = 'url(' + src + ')';
      loaded++;
      if (loaded === 1) startRotation();
    };
    img.src = src;
  }

  function startRotation() {
    setInterval(function () {
      slides[current].classList.remove('active');
      slides[current].setAttribute('aria-hidden', 'true');
      current = (current + 1) % slides.length;
      loadSlide((current + 1) % slides.length);
      slides[current].classList.add('active');
      slides[current].setAttribute('aria-hidden', 'false');
    }, 5000);
  }

  // Defer loading until after the page is interactive
  if ('requestIdleCallback' in window) {
    requestIdleCallback(function () {
      loadSlide(0);
      loadSlide(1);
    });
  } else {
    setTimeout(function () {
      loadSlide(0);
      loadSlide(1);
    }, 200);
  }
}

// ===== Lightbox (gallery page) =====
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const img = document.getElementById('lightboxImg');
  const items = document.querySelectorAll('.gallery-item img');
  if (!items.length) return;

  let current = 0;

  function open(index) {
    current = index;
    img.src = items[current].src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function prev() {
    current = (current - 1 + items.length) % items.length;
    img.src = items[current].src;
  }

  function next() {
    current = (current + 1) % items.length;
    img.src = items[current].src;
  }

  items.forEach(function (item, i) {
    item.closest('.gallery-item').addEventListener('click', function () {
      open(i);
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', close);
  document.getElementById('lightboxPrev').addEventListener('click', prev);
  document.getElementById('lightboxNext').addEventListener('click', next);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initGalleryFilters();
  initContactForm();
  initHeroSlider();
  initLightbox();
});

// About photo slider
(function () {
  const slider = document.querySelector('.about-slider');
  if (!slider) return;
  const track = slider.querySelector('.about-slider-track');
  const slides = slider.querySelectorAll('.about-slide');
  const dotsWrap = slider.querySelector('.about-slider-dots');
  let index = 0;
  let timer;

  slides.forEach((slide, i) => {
    const img = slide.querySelector('img');
    if (img) slide.style.setProperty('--slide-bg', 'url("' + img.getAttribute('src') + '")');
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Show photo ' + (i + 1));
    dot.addEventListener('click', () => { go(i); restart(); });
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('button');

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + index * 100 + '%)';
    dots.forEach((d, j) => d.classList.toggle('active', j === index));
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 5000);
  }

  slider.querySelector('.prev').addEventListener('click', () => { go(index - 1); restart(); });
  slider.querySelector('.next').addEventListener('click', () => { go(index + 1); restart(); });
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', restart);

  let startX = 0;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
  });

  go(0);
  restart();
})();
