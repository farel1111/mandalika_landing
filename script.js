// Animasi fade-up saat scroll
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-up");

  function showOnScroll() {
    const triggerBottom = window.innerHeight * 0.9;

    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", showOnScroll);
  showOnScroll();
});

// Validasi Form Contact
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert(`Terima kasih ${name}, pesan Anda sudah terkirim!`);
    this.reset();
  } else {
    alert("Mohon isi semua field!");
  }
});

// 🔍 Search Produk (Real-time)
const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();

  productCards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    if (name.includes(searchText)) {
      card.style.display = ""; // gunakan default grid
    } else {
      card.style.display = "none";
    }
  });
});
