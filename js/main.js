/* ================================
   MAIN.JS — NUSSA CAFE
   Versi Final — Semua Fitur
   ================================
   1. Navbar Scroll Effect
   2. Hamburger Menu Toggle
   3. Close Menu on Nav Link Click
   4. Menu Filter (Kategori)
   5. Promo Form Validation
   6. Bilingual Feature (ID/EN)
================================ */


/* ================================
   1. NAVBAR — SCROLL EFFECT
   Tambahkan class "scrolled" saat
   user scroll ke bawah lebih dari 50px
================================ */

const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll);


/* ================================
   2. NAVBAR — HAMBURGER MENU TOGGLE
   Buka / tutup mobile menu
   saat hamburger button diklik
================================ */

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu      = document.getElementById('navMenu');

function toggleMobileMenu() {
  const isActive = navMenu.classList.contains('active');

  navMenu.classList.toggle('active');
  hamburgerBtn.classList.toggle('active');

  hamburgerBtn.setAttribute('aria-expanded', !isActive);
}

hamburgerBtn.addEventListener('click', toggleMobileMenu);


/* ================================
   3. NAVBAR — TUTUP MENU
   Tutup mobile menu saat salah satu
   nav link diklik
================================ */

const navLinks = document.querySelectorAll('.navbar__nav-link');

navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    navMenu.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});


/* ================================
   4. MENU FILTER
   Tampilkan / sembunyikan card
   berdasarkan kategori yang dipilih
================================ */

const filterBtns = document.querySelectorAll('.menu__filter-btn');
const menuCards  = document.querySelectorAll('.menu__card');

filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {

    /* Hapus active dari semua button */
    filterBtns.forEach(function(b) {
      b.classList.remove('active');
    });

    /* Tambah active ke button yang diklik */
    btn.classList.add('active');

    /* Ambil nilai filter */
    const filter = btn.getAttribute('data-filter');

    /* Tampilkan / sembunyikan card */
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


/* ================================
   5. PROMO FORM — VALIDATION
   Validasi input sebelum submit
   Tampilkan success state jika valid
================================ */

const promoForm    = document.getElementById('promoForm');
const submitBtn    = document.getElementById('submitBtn');
const formCard     = document.getElementById('formCard');
const promoSuccess = document.getElementById('promoSuccess');

const inputName  = document.getElementById('inputName');
const inputEmail = document.getElementById('inputEmail');
const inputAgree = document.getElementById('inputAgree');

const errorName  = document.getElementById('errorName');
const errorEmail = document.getElementById('errorEmail');
const errorAgree = document.getElementById('errorAgree');


/* Fungsi validasi format email */
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

/* Fungsi tampilkan pesan error */
function showError(input, errorEl, message) {
  input.classList.add('error');
  errorEl.textContent = message;
}

/* Fungsi hapus pesan error */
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

  /* Reset semua error */
  clearError(inputName, errorName);
  clearError(inputEmail, errorEmail);
  errorAgree.textContent = '';

  const currentLang = localStorage.getItem('nussaLang') || 'id';
  let isValid = true;

  /* Pesan error sesuai bahasa aktif */
  const errorMessages = {
    id: {
      nameEmpty:   'Nama tidak boleh kosong',
      nameShort:   'Nama minimal 3 karakter',
      emailEmpty:  'Email tidak boleh kosong',
      emailInvalid: 'Format email tidak valid',
      agreeUnchecked: 'Kamu harus menyetujui pernyataan di atas'
    },
    en: {
      nameEmpty:   'Name cannot be empty',
      nameShort:   'Name must be at least 3 characters',
      emailEmpty:  'Email cannot be empty',
      emailInvalid: 'Invalid email format',
      agreeUnchecked: 'You must agree to the statement above'
    }
  };

  const msg = errorMessages[currentLang];

  /* Validasi nama */
  if (inputName.value.trim() === '') {
    showError(inputName, errorName, msg.nameEmpty);
    isValid = false;
  } else if (inputName.value.trim().length < 3) {
    showError(inputName, errorName, msg.nameShort);
    isValid = false;
  }

  /* Validasi email */
  if (inputEmail.value.trim() === '') {
    showError(inputEmail, errorEmail, msg.emailEmpty);
    isValid = false;
  } else if (!isValidEmail(inputEmail.value.trim())) {
    showError(inputEmail, errorEmail, msg.emailInvalid);
    isValid = false;
  }

  /* Validasi checkbox */
  if (!inputAgree.checked) {
    errorAgree.textContent = msg.agreeUnchecked;
    isValid = false;
  }

  /* Kalau semua valid → tampilkan success */
  if (isValid) {
    formCard.style.display = 'none';
    promoSuccess.classList.add('visible');

    promoSuccess.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }

});


/* ================================
   6. BILINGUAL FEATURE
   Toggle Bahasa Indonesia ↔ English
   Menggunakan data-i18n attribute
   dan localStorage untuk menyimpan
   pilihan bahasa user
================================ */


/* ---
   TRANSLATION OBJECT
   Semua teks dalam 2 bahasa
--- */

const translations = {

  id: {
    nav: {
      menu:     'Menu',
      about:    'Tentang Kami',
      promo:    'Promo',
      location: 'Lokasi',
      cta:      'Pesan Sekarang'
    },
    hero: {
      badge:       'Cafe & Eatery',
      title1:      'Setiap Tegukan',
      title2:      'Membawa',
      title3:      'Kehangatan',
      subtitle:    'Nikmati kopi pilihan dan roti segar di tempat yang nyaman. Cocok untuk kerja, belajar, atau sekadar bersantai bersama orang tersayang.',
      cta1:        'Lihat Menu',
      cta2:        'Daftar Promo',
      stat1:       'Pelanggan Setia',
      stat2:       'Pilihan Menu',
      stat3:       '⭐ Rating',
      floatReview: '"Kopi terenak yang pernah aku coba!"',
      floatAuthor: '— Rina, Pelanggan Setia',
      floatBadge:  'Promo Hari Ini!'
    },
    about: {
      label:       'Tentang Kami',
      title:       'Lebih dari Sekadar Secangkir Kopi',
      text1:       'Nussa lahir dari kecintaan kami terhadap kopi dan keinginan untuk menciptakan ruang yang terasa seperti rumah kedua. Tempat di mana kamu bisa bekerja, belajar, atau sekadar menikmati waktu.',
      text2:       'Setiap menu kami dibuat dengan bahan pilihan, diracik dengan penuh perhatian — karena kami percaya bahwa kopi yang baik dimulai dari proses yang baik.',
      value1Title: 'Bahan Segar Pilihan',
      value1Desc:  'Biji kopi dan bahan makanan dipilih langsung dari sumber terpercaya.',
      value2Title: 'Racikan Penuh Cinta',
      value2Desc:  'Setiap minuman dibuat fresh to order oleh barista berpengalaman kami.',
      value3Title: 'Tempat yang Nyaman',
      value3Desc:  'Desain interior hangat dengan WiFi kencang, cocok untuk kerja dan belajar.'
    },
    menu: {
      label:         'Menu Kami',
      title:         'Pilihan Terbaik untuk Harimu',
      subtitle:      'Dibuat fresh setiap hari dengan bahan pilihan. Ada yang baru setiap minggunya!',
      filterAll:     'Semua',
      filterKopi:    '☕ Kopi',
      filterNonKopi: '🧋 Non-Kopi',
      filterRoti:    '🍞 Roti & Pastry',
      badgeBest:     'Best Seller',
      badgeNew:      'Baru',
      orderBtn:      '+ Pesan',
      card1Desc:     'Espresso double shot dengan susu segar, caramel drizzle & taburan sea salt.',
      card2Desc:     'Espresso segar dengan air dingin & es batu. Simpel tapi selalu memuaskan.',
      card3Desc:     'Oat milk creamy dengan brown sugar syrup & espresso yang bold.',
      card4Desc:     'Matcha premium Jepang dengan susu segar. Creamy, earthy & menyegarkan.',
      card5Desc:     'Blend stroberi segar dengan yogurt & madu. Segar & menyehatkan.',
      card6Desc:     'Croissant renyah berlapis mentega premium. Dipanggang fresh setiap pagi.',
      ctaText:       'Masih banyak menu lezat lainnya yang menunggumu!',
      ctaBtn:        'Lihat Menu Lengkap'
    },
    why: {
      label:      'Kenapa Nussa?',
      title:      'Bukan Sekadar Tempat Ngopi',
      subtitle:   'Kami hadir untuk memberikan pengalaman terbaik — dari kualitas minuman hingga kenyamanan tempat.',
      stat1:      'Pelanggan Setia',
      stat2:      'Pilihan Menu',
      stat3:      'Tahun Berdiri',
      stat4:      'Rating Google',
      card1Title: 'Order Cepat & Mudah',
      card1Desc:  'Pesan langsung di tempat atau via WhatsApp. Minumanmu siap dalam hitungan menit tanpa perlu antri lama.',
      card2Title: 'Bahan Premium Pilihan',
      card2Desc:  'Biji kopi single origin, susu segar lokal, dan bahan makanan berkualitas tinggi. Rasa tidak pernah kami kompromikan.',
      card3Title: 'Free WiFi Super Kencang',
      card3Desc:  'Koneksi 100 Mbps dedicated khusus pelanggan. Cocok untuk kerja remote, meeting online, atau sekadar streaming.',
      card4Title: 'Program Loyalty Nussa',
      card4Desc:  'Setiap pembelian kamu mendapat poin. Kumpulkan poin untuk dapat minuman gratis dan diskon eksklusif member.',
      card5Title: 'Buka Setiap Hari',
      card5Desc:  'Kami buka dari pagi hingga malam, 7 hari seminggu. Karena kamu butuh kopi kapanpun, kami selalu ada.',
      card6Title: 'Ruang Nyaman & Estetik',
      card6Desc:  'Interior hangat dengan pencahayaan yang pas. Tersedia area cozy untuk sendiri maupun meja besar untuk grup.'
    },
    promo: {
      label:          'Promo Eksklusif',
      title:          'Jadi Member Nussa, Dapat Banyak Keuntungan!',
      desc:           'Daftarkan emailmu sekarang dan jadilah yang pertama tahu promo terbaru Nussa Cafe. Gratis, tanpa syarat tersembunyi.',
      benefit1Title:  'Diskon 20% untuk Member Baru',
      benefit1Desc:   'Langsung bisa dipakai di kunjungan pertama',
      benefit2Title:  'Info Promo Lebih Awal',
      benefit2Desc:   'Dapat notifikasi sebelum diumumkan ke publik',
      benefit3Title:  'Surprise di Hari Ulang Tahun',
      benefit3Desc:   'Hadiah spesial dari kami khusus di hari istimewamu',
      benefit4Title:  'Poin Double Setiap Weekend',
      benefit4Desc:   'Kumpulkan poin 2x lebih cepat setiap Sabtu & Minggu',
      formTitle:      'Daftar Sekarang',
      nameLabel:      'Nama Lengkap',
      emailLabel:     'Alamat Email',
      checkboxText:   'Saya setuju menerima info promo & penawaran dari Nussa Cafe',
      submitBtn:      'Daftar Gratis Sekarang 🎉',
      privacy:        '🔒 Data kamu aman. Tidak akan kami bagikan ke pihak manapun.',
      successTitle:   'Yeay! Kamu Resmi Jadi Member Nussa!',
      successDesc:    'Cek emailmu untuk mendapatkan voucher diskon 20% pertamamu.',
      successBadge:   'Selamat Datang di Keluarga Nussa ☕'
    },
    testimonials: {
      label:       'Testimoni',
      title:       'Kata Mereka tentang Nussa',
      subtitle:    'Lebih dari 500 pelanggan sudah merasakan pengalaman terbaik di Nussa Cafe.',
      overallText: 'Berdasarkan 200+ ulasan di Google',
      review1:     '"Nussa jadi tempat favorit buat ngerjain tugas. WiFi-nya kencang banget, kopinya enak, dan tempatnya nyaman. Bisa betah berjam-jam di sini tanpa merasa diusir!"',
      review2:     '"Nussa Signature Latte-nya beda dari kafe lain. Ada rasa caramel dan sea salt yang bikin nagih. Udah langganan tiap pagi sebelum kerja!"',
      review3:     '"Croissant-nya fresh banget, dipanggang tiap pagi. Dipaduin sama matcha latte = kombinasi sempurna buat sarapan. Harganya juga ramah di kantong!"',
      review4:     '"Sering banget meeting online di sini. Suasananya kondusif, tidak terlalu berisik, dan stafnya ramah. Highly recommended buat para remote worker!"',
      review5:     '"Dapet voucher ulang tahun dari Nussa, langsung dicoba dan pelayanannya super ramah! Program loyalty-nya juga worth it banget, poin cepat terkumpul."',
      review6:     '"Buka dari pagi sampai malam, jadi bisa mampir kapanpun. Brown Sugar Oat Latte-nya jadi menu favorit saya. Konsisten enak dari pertama kali coba sampai sekarang!"',
      role1:       'Mahasiswa UI',
      role2:       'Software Engineer',
      role3:       'Graphic Designer',
      role4:       'Digital Marketer',
      role5:       'Pelajar SMA',
      role6:       'Freelance Writer'
    },
    cta: {
      label:    'Tunggu Apa Lagi?',
      title:    'Kopi Terbaikmu Sudah Menunggu',
      subtitle: 'Kunjungi Nussa Cafe hari ini dan rasakan sendiri pengalaman ngopi yang berbeda. Tunjukkan halaman ini untuk dapat diskon 10% di kunjungan pertama!',
      btn1:     '📍 Kunjungi Kami Sekarang',
      btn2:     '💬 Chat via WhatsApp'
    },
    location: {
      label:        'Lokasi Kami',
      title:        'Temukan Nussa Cafe',
      addressLabel: 'Alamat',
      addressText:  'Jl. Merdeka No. 88, Kelurahan Bahagia, Kecamatan Sejahtera, Kota Nussa 12345',
      hoursLabel:   'Jam Operasional',
      hours1Day:    'Senin – Jumat',
      hours2Day:    'Sabtu – Minggu',
      hours3Day:    'Hari Libur Nasional',
      contactLabel: 'Hubungi Kami',
      status:       'Buka Sekarang'
    },
    footer: {
      tagline:          'Tempat di mana setiap tegukan membawa kehangatan dan setiap momen terasa lebih bermakna.',
      nav:              'Navigasi',
      popularMenu:      'Menu Populer',
      contact:          'Hubungi Kami',
      linkHome:         'Beranda',
      linkAbout:        'Tentang Kami',
      linkMenu:         'Menu',
      linkPromo:        'Promo',
      linkTestimonials: 'Testimoni',
      linkLocation:     'Lokasi',
      address:          'Jl. Merdeka No. 88, Kota Nussa 12345',
      hours:            'Senin – Jumat: 07.00 – 22.00 | Sabtu – Minggu: 08.00 – 23.00',
      copyright:        '© 2026 Nussa Cafe & Eatery. All rights reserved.',
      credit:           'Made with ❤️ for coffee lovers everywhere'
    }
  },

  en: {
    nav: {
      menu:     'Menu',
      about:    'About Us',
      promo:    'Promo',
      location: 'Location',
      cta:      'Order Now'
    },
    hero: {
      badge:       'Cafe & Eatery',
      title1:      'Every Sip',
      title2:      'Brings',
      title3:      'Warmth',
      subtitle:    'Enjoy our premium coffee and fresh pastries in a cozy place. Perfect for work, study, or simply relaxing with loved ones.',
      cta1:        'View Menu',
      cta2:        'Join Promo',
      stat1:       'Loyal Customers',
      stat2:       'Menu Choices',
      stat3:       '⭐ Rating',
      floatReview: '"The best coffee I\'ve ever had!"',
      floatAuthor: '— Rina, Loyal Customer',
      floatBadge:  'Today\'s Promo!'
    },
    about: {
      label:       'About Us',
      title:       'More Than Just a Cup of Coffee',
      text1:       'Nussa was born from our love of coffee and the desire to create a space that feels like a second home. A place where you can work, study, or simply enjoy your time.',
      text2:       'Every item on our menu is made with carefully selected ingredients — because we believe great coffee starts with a great process.',
      value1Title: 'Fresh Premium Ingredients',
      value1Desc:  'Coffee beans and food ingredients are sourced directly from trusted suppliers.',
      value2Title: 'Crafted with Love',
      value2Desc:  'Every drink is made fresh to order by our experienced baristas.',
      value3Title: 'A Comfortable Space',
      value3Desc:  'Warm interior design with fast WiFi, perfect for working and studying.'
    },
    menu: {
      label:         'Our Menu',
      title:         'The Best Choices for Your Day',
      subtitle:      'Made fresh every day with premium ingredients. Something new every week!',
      filterAll:     'All',
      filterKopi:    '☕ Coffee',
      filterNonKopi: '🧋 Non-Coffee',
      filterRoti:    '🍞 Bread & Pastry',
      badgeBest:     'Best Seller',
      badgeNew:      'New',
      orderBtn:      '+ Order',
      card1Desc:     'Double shot espresso with fresh milk, caramel drizzle & sea salt topping.',
      card2Desc:     'Fresh espresso with cold water & ice. Simple but always satisfying.',
      card3Desc:     'Creamy oat milk with brown sugar syrup & bold espresso.',
      card4Desc:     'Premium Japanese matcha with fresh milk. Creamy, earthy & refreshing.',
      card5Desc:     'Blended fresh strawberries with yogurt & honey. Fresh & healthy.',
      card6Desc:     'Crispy croissant layered with premium butter. Baked fresh every morning.',
      ctaText:       'There are many more delicious items waiting for you!',
      ctaBtn:        'View Full Menu'
    },
    why: {
      label:      'Why Nussa?',
      title:      'More Than Just a Coffee Place',
      subtitle:   'We are here to provide the best experience — from drink quality to the comfort of our space.',
      stat1:      'Loyal Customers',
      stat2:      'Menu Choices',
      stat3:      'Years Running',
      stat4:      'Google Rating',
      card1Title: 'Fast & Easy Ordering',
      card1Desc:  'Order in-store or via WhatsApp. Your drink is ready in minutes without the long wait.',
      card2Title: 'Premium Ingredients',
      card2Desc:  'Single origin coffee beans, fresh local milk, and high quality food ingredients. We never compromise on taste.',
      card3Title: 'Super Fast Free WiFi',
      card3Desc:  '100 Mbps dedicated connection for customers. Perfect for remote work, online meetings, or streaming.',
      card4Title: 'Nussa Loyalty Program',
      card4Desc:  'Every purchase earns you points. Collect points for free drinks and exclusive member discounts.',
      card5Title: 'Open Every Day',
      card5Desc:  'We are open from morning to night, 7 days a week. Whenever you need coffee, we are here.',
      card6Title: 'Cozy & Aesthetic Space',
      card6Desc:  'Warm interior with the perfect lighting. Cozy spots for solo visits and large tables for groups.'
    },
    promo: {
      label:          'Exclusive Promos',
      title:          'Become a Nussa Member & Enjoy the Benefits!',
      desc:           'Register your email now and be the first to know about the latest Nussa Cafe promos. Free, no hidden conditions.',
      benefit1Title:  '20% Discount for New Members',
      benefit1Desc:   'Can be used immediately on your first visit',
      benefit2Title:  'Early Promo Access',
      benefit2Desc:   'Get notified before public announcement',
      benefit3Title:  'Birthday Surprise',
      benefit3Desc:   'A special gift from us on your special day',
      benefit4Title:  'Double Points Every Weekend',
      benefit4Desc:   'Earn points 2x faster every Saturday & Sunday',
      formTitle:      'Register Now',
      nameLabel:      'Full Name',
      emailLabel:     'Email Address',
      checkboxText:   'I agree to receive promo info & offers from Nussa Cafe',
      submitBtn:      'Register for Free 🎉',
      privacy:        '🔒 Your data is safe. We will never share it with anyone.',
      successTitle:   'Woohoo! You Are Now an Official Nussa Member!',
      successDesc:    'Check your email to get your first 20% discount voucher.',
      successBadge:   'Welcome to the Nussa Family ☕'
    },
    testimonials: {
      label:       'Testimonials',
      title:       'What They Say About Nussa',
      subtitle:    'More than 500 customers have experienced the best at Nussa Cafe.',
      overallText: 'Based on 200+ Google reviews',
      review1:     '"Nussa has become my favorite place to do assignments. The WiFi is super fast, the coffee is great, and the place is comfortable. I can stay for hours without feeling rushed!"',
      review2:     '"The Nussa Signature Latte is unlike any other cafe. The caramel and sea salt combination is addictive. I\'ve been a regular every morning before work!"',
      review3:     '"The croissant is so fresh, baked every morning. Paired with a matcha latte = the perfect breakfast combo. The price is also very wallet-friendly!"',
      review4:     '"I have online meetings here all the time. The atmosphere is great, not too noisy, and the staff is friendly. Highly recommended for remote workers!"',
      review5:     '"Got a birthday voucher from Nussa, used it right away and the service was amazing! The loyalty program is totally worth it, points add up fast."',
      review6:     '"Open from morning to night, so I can drop by anytime. The Brown Sugar Oat Latte has become my favorite menu. Consistently delicious from the first try until now!"',
      role1:       'University Student',
      role2:       'Software Engineer',
      role3:       'Graphic Designer',
      role4:       'Digital Marketer',
      role5:       'High School Student',
      role6:       'Freelance Writer'
    },
    cta: {
      label:    'What Are You Waiting For?',
      title:    'Your Best Coffee is Waiting',
      subtitle: 'Visit Nussa Cafe today and experience the difference. Show this page to get a 10% discount on your first visit!',
      btn1:     '📍 Visit Us Now',
      btn2:     '💬 Chat via WhatsApp'
    },
    location: {
      label:        'Our Location',
      title:        'Find Nussa Cafe',
      addressLabel: 'Address',
      addressText:  'Jl. Merdeka No. 88, Kelurahan Bahagia, Kecamatan Sejahtera, Kota Nussa 12345',
      hoursLabel:   'Operating Hours',
      hours1Day:    'Monday – Friday',
      hours2Day:    'Saturday – Sunday',
      hours3Day:    'National Holidays',
      contactLabel: 'Contact Us',
      status:       'Open Now'
    },
    footer: {
      tagline:          'A place where every sip brings warmth and every moment feels more meaningful.',
      nav:              'Navigation',
      popularMenu:      'Popular Menu',
      contact:          'Contact Us',
      linkHome:         'Home',
      linkAbout:        'About Us',
      linkMenu:         'Menu',
      linkPromo:        'Promo',
      linkTestimonials: 'Testimonials',
      linkLocation:     'Location',
      address:          'Jl. Merdeka No. 88, Kota Nussa 12345',
      hours:            'Mon – Fri: 07.00 – 22.00 | Sat – Sun: 08.00 – 23.00',
      copyright:        '© 2026 Nussa Cafe & Eatery. All rights reserved.',
      credit:           'Made with ❤️ for coffee lovers everywhere'
    }
  }

};


/* ---
   FUNGSI SET LANGUAGE
   Ganti semua teks sesuai bahasa dipilih
--- */

function setLanguage(lang) {

  /* Simpan pilihan ke localStorage */
  localStorage.setItem('nussaLang', lang);

  /* Update attribute lang di <html> tag */
  document.documentElement.lang = lang === 'id' ? 'id' : 'en';

  /* Ambil semua elemen dengan attribute data-i18n */
  const elements = document.querySelectorAll('[data-i18n]');

  elements.forEach(function(el) {

    /* Ambil key, contoh: "hero.title1" */
    const key   = el.getAttribute('data-i18n');

    /* Pecah key jadi array: ["hero", "title1"] */
    const parts   = key.split('.');
    const section = parts[0];
    const item    = parts[1];

    /* Ambil teks dari translations object */
    if (
      translations[lang] &&
      translations[lang][section] &&
      translations[lang][section][item] !== undefined
    ) {
      el.textContent = translations[lang][section][item];
    }

  });

  /* Update tampilan tombol toggle */
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    if (lang === 'en') {
      toggleBtn.textContent = '🌐 ID';
      toggleBtn.classList.add('active-en');
    } else {
      toggleBtn.textContent = '🌐 EN';
      toggleBtn.classList.remove('active-en');
    }
  }

}


/* ---
   TOGGLE HANDLER
   Klik tombol → ganti bahasa
--- */

const langToggleBtn = document.getElementById('langToggle');

if (langToggleBtn) {
  langToggleBtn.addEventListener('click', function() {

    /* Cek bahasa yang sedang aktif */
    const currentLang = localStorage.getItem('nussaLang') || 'id';

    /* Ganti ke bahasa sebaliknya */
    const newLang = currentLang === 'id' ? 'en' : 'id';

    /* Terapkan bahasa baru */
    setLanguage(newLang);

  });
}


/* ---
   INIT — AUTO LOAD BAHASA TERSIMPAN
   Dijalankan otomatis saat halaman dibuka
   Cek localStorage → terapkan bahasa tersimpan
--- */

(function initLanguage() {
  const savedLang = localStorage.getItem('nussaLang') || 'id';
  setLanguage(savedLang);
})();