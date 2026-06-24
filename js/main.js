/* ================================
   MAIN.JS — NUSSA CAFE
================================ */


/* ---
   NAVBAR: Scroll Effect
   Tambahkan class "scrolled" ke navbar
   saat user mulai scroll ke bawah
--- */

const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll);


/* ---
   NAVBAR: Hamburger Menu Toggle
   Buka/tutup mobile menu
   saat hamburger button diklik
--- */

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

function toggleMobileMenu() {
  const isActive = navMenu.classList.contains('active');

  // Toggle class
  navMenu.classList.toggle('active');
  hamburgerBtn.classList.toggle('active');

  // Update aria-expanded untuk accessibility
  hamburgerBtn.setAttribute('aria-expanded', !isActive);
}

hamburgerBtn.addEventListener('click', toggleMobileMenu);


/* ---
   NAVBAR: Tutup mobile menu
   saat user klik salah satu nav link
--- */

const navLinks = document.querySelectorAll('.navbar__nav-link');

navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    navMenu.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---
   MENU FILTER
   Tampilkan / sembunyikan card
   berdasarkan kategori yang dipilih
--- */

const filterBtns = document.querySelectorAll('.menu__filter-btn');
const menuCards = document.querySelectorAll('.menu__card');

filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {

    // 1. Hapus class active dari semua button
    filterBtns.forEach(function(b) {
      b.classList.remove('active');
    });

    // 2. Tambah class active ke button yang diklik
    btn.classList.add('active');

    // 3. Ambil nilai filter dari data-filter
    const filter = btn.getAttribute('data-filter');

    // 4. Tampilkan / sembunyikan card
    menuCards.forEach(function(card) {
      const category = card.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });

  });
});

/* ---
   PROMO FORM — Validation & Submit
--- */

const promoForm   = document.getElementById('promoForm');
const submitBtn   = document.getElementById('submitBtn');
const formCard    = document.getElementById('formCard');
const promoSuccess = document.getElementById('promoSuccess');

const inputName   = document.getElementById('inputName');
const inputEmail  = document.getElementById('inputEmail');
const inputAgree  = document.getElementById('inputAgree');

const errorName   = document.getElementById('errorName');
const errorEmail  = document.getElementById('errorEmail');
const errorAgree  = document.getElementById('errorAgree');


/* Fungsi validasi email */
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}


/* Fungsi tampilkan error */
function showError(input, errorEl, message) {
  input.classList.add('error');
  errorEl.textContent = message;
}


/* Fungsi hapus error */
function clearError(input, errorEl) {
  input.classList.remove('error');
  errorEl.textContent = '';
}


/* Hapus error saat user mulai mengetik */
inputName.addEventListener('input', function() {
  clearError(inputName, errorName);
});

inputEmail.addEventListener('input', function() {
  clearError(inputEmail, errorEmail);
});

inputAgree.addEventListener('change', function() {
  errorAgree.textContent = '';
});


/* Handle Submit */
submitBtn.addEventListener('click', function() {

  /* Reset semua error dulu */
  clearError(inputName, errorName);
  clearError(inputEmail, errorEmail);
  errorAgree.textContent = '';

  /* Validasi */
  let isValid = true;

  /* Cek nama */
  if (inputName.value.trim() === '') {
    showError(inputName, errorName, 'Nama tidak boleh kosong');
    isValid = false;
  } else if (inputName.value.trim().length < 3) {
    showError(inputName, errorName, 'Nama minimal 3 karakter');
    isValid = false;
  }

  /* Cek email */
  if (inputEmail.value.trim() === '') {
    showError(inputEmail, errorEmail, 'Email tidak boleh kosong');
    isValid = false;
  } else if (!isValidEmail(inputEmail.value.trim())) {
    showError(inputEmail, errorEmail, 'Format email tidak valid');
    isValid = false;
  }

  /* Cek checkbox */
  if (!inputAgree.checked) {
    errorAgree.textContent = 'Kamu harus menyetujui pernyataan di atas';
    isValid = false;
  }

  /* Kalau semua valid → tampilkan success */
  if (isValid) {
    formCard.style.display = 'none';
    promoSuccess.classList.add('visible');

    /* Scroll ke success message */
    promoSuccess.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }

});