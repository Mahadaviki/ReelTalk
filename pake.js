// ================= THEME TOGGLE ================= //
const themeToggle = document.getElementById("theme-toggle");

// cek preferensi awal dari localStorage
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.textContent = "☀️";
} else {
  themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});

// ================= HAMBURGER MENU ================= //
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.navbar nav'); // ✅ Fixed: gunakan navMenu yang konsisten

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active'); // toggle buka/tutup
});

// Tutup menu otomatis kalau klik link (hanya di mobile)
const navLinksMobile = document.querySelectorAll(".navbar nav a");
navLinksMobile.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navMenu.classList.remove("active"); // ✅ Fixed: gunakan navMenu yang konsisten
    }
  });
});

// ================= SCROLL TO TOP ================= //
const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};
scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// ================= SCROLL SPY (navbar aktif sesuai section) ================= //
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120; // sedikit offset biar pas
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// ================= MODALS ================= //
// Breaking Bad
const cardBreakingBad = document.getElementById("cardBreakingBad");
const breakingBadModal = document.getElementById("breakingBadModal");
const closeBreakingBad = document.getElementById("closeBreakingBad");

if (cardBreakingBad) {
  cardBreakingBad.onclick = function (e) {
    if (e.target.classList.contains("read-more")) return;
    breakingBadModal.style.display = "flex";
  };
  closeBreakingBad.onclick = () => (breakingBadModal.style.display = "none");
}

// Better Call Saul
const cardBCS = document.getElementById("cardBCS");
const bcsModal = document.getElementById("bcsModal");
const closeBCS = document.getElementById("closeBCS");

if (cardBCS) {
  cardBCS.onclick = function (e) {
    if (e.target.classList.contains("read-more")) return;
    bcsModal.style.display = "flex";
  };
  closeBCS.onclick = () => (bcsModal.style.display = "none");
}

// El Camino
const cardElCamino = document.getElementById("cardElCamino");
const elCaminoModal = document.getElementById("elCaminoModal");
const closeElCamino = document.getElementById("closeElCamino");

if (cardElCamino) {
  cardElCamino.onclick = function (e) {
    if (e.target.classList.contains("read-more")) return;
    elCaminoModal.style.display = "flex";
  };
  closeElCamino.onclick = () => (elCaminoModal.style.display = "none");
}

// ================= CLICKABLE RECOMMENDATION CARDS ================= //
// Fungsi untuk membuat recommendation cards clickable
function makeRecommendationCardsClickable() {
  // Ambil semua recommendation cards
  const recommendCards = document.querySelectorAll('.recommend-card');
  
  recommendCards.forEach(card => {
    // Cek apakah card sudah memiliki link (tag <a>)
    if (card.tagName.toLowerCase() === 'a') {
      // Jika card sudah berupa link, tambahkan style cursor pointer
      card.style.cursor = 'pointer';
    } else {
      // Jika card bukan link, cari link di dalam card
      const linkElement = card.querySelector('a');
      
      if (linkElement) {
        // Ambil href dari link yang ditemukan
        const href = linkElement.getAttribute('href');
        
        // Tambahkan event listener untuk seluruh card
        card.addEventListener('click', function(e) {
          // Cegah double navigation jika user sudah klik langsung pada link
          if (e.target.tagName.toLowerCase() === 'a') {
            return;
          }
          
          // Navigate ke halaman yang dituju
          if (href) {
            window.location.href = href;
          }
        });
        
        // Tambahkan visual feedback
        card.style.cursor = 'pointer';
        
        // Tambahkan hover effect untuk menunjukkan bahwa card clickable
        card.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(-5px)'; // Kembali ke hover effect default
        });
      }
    }
  });
}

// ================= INITIALIZE WHEN DOM IS LOADED ================= //
// Jalankan fungsi setelah DOM loaded
document.addEventListener('DOMContentLoaded', function() {
  makeRecommendationCardsClickable();
});

// Juga jalankan jika script ini dimuat setelah DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', makeRecommendationCardsClickable);
} else {
  makeRecommendationCardsClickable();
}

// Tutup modal kalau klik luar
window.onclick = function (event) {
  if (event.target === breakingBadModal) breakingBadModal.style.display = "none";
  if (event.target === bcsModal) bcsModal.style.display = "none";
  if (event.target === elCaminoModal) elCaminoModal.style.display = "none";
};