// ========== Splash Screen ==========
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    var splash = document.getElementById('splash');
    if (splash) {
      splash.classList.add('hidden');
      setTimeout(function () { splash.style.display = 'none'; }, 500);
    }
  }, 2000);

  initCarousel();
  renderHighlights();
  renderTracks();
});

// ========== Mobile Menu ==========
function toggleMobileMenu() {
  var menu = document.getElementById('mobileMenu');
  var menuIcon = document.getElementById('menuIcon');
  var closeIcon = document.getElementById('closeIcon');
  var isOpen = menu.classList.contains('open');
  menu.classList.toggle('open');
  menuIcon.style.display = isOpen ? 'block' : 'none';
  closeIcon.style.display = isOpen ? 'none' : 'block';
}

// ========== Scroll to Section ==========
function scrollToSection(sectionId) {
  var el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  // Close mobile menu
  var menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.remove('open');
  var menuIcon = document.getElementById('menuIcon');
  var closeIcon = document.getElementById('closeIcon');
  if (menuIcon) menuIcon.style.display = 'block';
  if (closeIcon) closeIcon.style.display = 'none';
  // Update active nav
  var btns = document.querySelectorAll('.nav-btn');
  btns.forEach(function (btn) {
    btn.classList.remove('active');
    if (btn.textContent.trim() === sectionId.toUpperCase() ||
        (btn.getAttribute('onclick') && btn.getAttribute('onclick').indexOf(sectionId) > -1)) {
      btn.classList.add('active');
    }
  });
}

// ========== Image Carousel ==========
var currentImageIndex = 0;
var carouselInterval;

function initCarousel() {
  var images = document.querySelectorAll('#heroCarousel .carousel-img');
  if (!images.length) return;
  var indicators = document.getElementById('carouselIndicators');
  if (indicators) {
    for (var i = 0; i < images.length; i++) {
      var dot = document.createElement('button');
      dot.className = 'indicator' + (i === 0 ? ' active' : '');
      dot.setAttribute('data-index', i);
      dot.setAttribute('aria-label', 'Go to image ' + (i + 1));
      dot.addEventListener('click', function () {
        goToImage(parseInt(this.getAttribute('data-index')));
      });
      indicators.appendChild(dot);
    }
  }
  startCarousel();
}

function startCarousel() {
  carouselInterval = setInterval(function () { nextImage(); }, 4000);
}

function goToImage(index) {
  var images = document.querySelectorAll('#heroCarousel .carousel-img');
  var indicators = document.querySelectorAll('.indicator');
  images.forEach(function (img) { img.classList.remove('active'); });
  indicators.forEach(function (ind) { ind.classList.remove('active'); });
  currentImageIndex = index;
  images[currentImageIndex].classList.add('active');
  if (indicators[currentImageIndex]) indicators[currentImageIndex].classList.add('active');
  clearInterval(carouselInterval);
  startCarousel();
}

function nextImage() {
  var images = document.querySelectorAll('#heroCarousel .carousel-img');
  goToImage(currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1);
}

function prevImage() {
  var images = document.querySelectorAll('#heroCarousel .carousel-img');
  goToImage(currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1);
}

// ========== Key Highlights ==========
function renderHighlights() {
  var grid = document.getElementById('highlightsGrid');
  if (!grid) return;
  var highlights = [
    'Pre-conference Workshops', 'Doctoral Colloquium', 'Poster Presentations',
    'Meet the Editor Session', 'Discipline Specific Tracks', 'Panel Discussions',
    'Best Paper Award in each Track*', 'Best Overall Paper Award*',
    'Best Colloquium Paper Award*', 'Best Poster Paper Award*',
    'Publication Opportunities', 'Gala Networking Dinner'
  ];
  highlights.forEach(function (h) {
    var card = document.createElement('div');
    card.className = 'highlight-card';
    card.innerHTML = '<div class="highlight-inner"><div class="dot-marker"></div><p>' + h + '</p></div>';
    grid.appendChild(card);
  });
}

// ========== Conference Tracks ==========
var trackDetails = [
  { num: 1, title: 'Finance', subthemes: ['Alternative and Responsible Investment','Behavioural Finance and investor psychology','Managerial Finance','Financial Instruments, Institutions & Regulation','Capital markets','Fintech and financial innovation','Corporate finance and capital structures','Sustainable finance and ESG investing','International finance and exchange rate dynamics'] },
  { num: 2, title: 'Marketing', subthemes: ['Marketing Innovation in Emerging and Developing Economies','Marketing Communications and strategy','Experiential Marketing and Immersive Brand Engagement','Social Media Strategy and Content Marketing','Sustainable Branding and Green Consumerism','Luxury, Lifestyle, and Aspirational Branding','Consumer behaviour in a globalized world','Marketing analytics, AI & technology','Ethics and Responsible Marketing Practices'] },
  { num: 3, title: 'General Strategy and Management', subthemes: ['Organisation and management theory & practice','Organisational behaviour','Human resource management','HRM analytics; strategies and practices','Technology adoption in organisations and gender','Corporate strategy and diversification','Business model innovation and strategic transformation','Cross-cultural management and international negotiations','International HRM, CSR, Business Ethics, Global leadership'] },
  { num: 4, title: 'Global Trade', subthemes: ['International trade and geopolitical dynamics','Sanctions, export control and national security','Trade wars and tariff shocks','Green trade policy','FTAs and developing economies','Digitalisation in Global Trade and SMEs','Emerging market dynamics','Strategic responses to national volatilities'] },
  { num: 5, title: 'Operations and Supply Chain Management', subthemes: ['Supply Chain Analytics & Decision Intelligence','Global Supply Chains and Emerging Markets','Digital Transformation and AI-driven operations','Supply Chain Resilience and Risk Management','Sustainable and Green Supply Chain','Logistics, Transportation and Distribution','Innovation, Agility and Flexibility'] },
  { num: 6, title: 'Information Technology', subthemes: ['Digital Transformation Strategies','Managing Digital Disruption','Technology Adoption and Organisational Change','Artificial Intelligence for Management Applications','Innovation and Knowledge Management','IT Solutions for Sustainable Business','Cybersecurity and Ethical Challenges of AI'] },
  { num: 7, title: 'Public Policy and Governance', subthemes: ['Corporate Governance and ethical leadership','Sustainable Development Goals and Responsible Business','Social Justice and Inclusive Governance','Economic and Fiscal Governance','Corporate Social Responsibility','Innovation and Policy','Social entrepreneurship'] }
];

function renderTracks() {
  var grid = document.getElementById('tracksGrid');
  if (!grid) return;
  trackDetails.forEach(function (track) {
    var card = document.createElement('div');
    card.className = 'track-card';
    card.innerHTML = '<div class="track-card-header"><span class="track-card-num">Track ' + track.num + '</span><h3 class="track-card-title">' + track.title + '</h3></div><div class="track-card-footer"><button class="track-card-link" onclick="openTrackModal(' + track.num + ')">View Subthemes <span>+</span></button></div>';
    grid.appendChild(card);
  });
}

function openTrackModal(num) {
  var track = trackDetails.find(function (t) { return t.num === num; });
  if (!track) return;
  document.getElementById('modalTrackNum').textContent = 'TRACK ' + track.num;
  document.getElementById('modalTrackTitle').textContent = track.title;
  var list = document.getElementById('modalSubthemes');
  list.innerHTML = '';
  track.subthemes.forEach(function (s) {
    var li = document.createElement('li');
    li.innerHTML = '<span class="bullet orange">•</span><span>' + s + '</span>';
    list.appendChild(li);
  });
  document.getElementById('trackModal').classList.add('open');
}

function closeTrackModal(e) {
  if (e && e.target !== document.getElementById('trackModal')) return;
  document.getElementById('trackModal').classList.remove('open');
}
