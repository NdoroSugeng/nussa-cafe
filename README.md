# ☕ Nussa Cafe & Eatery — Landing Page

![Project Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![HTML](https://img.shields.io/badge/HTML5-Semantic-orange)
![CSS](https://img.shields.io/badge/CSS3-Responsive-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![Bilingual](https://img.shields.io/badge/Bilingual-ID%2FEN-purple)

> Landing page profesional untuk Nussa Cafe & Eatery — sebuah cafe modern yang menargetkan anak muda usia 20–35 tahun. Dibangun dengan HTML, CSS, dan Vanilla JavaScript murni tanpa framework.

---

## 🌐 Live Demo

**[→ Lihat Website Live](https://NdoroSugeng.github.io/nussa-cafe)**

> Ganti link di atas dengan URL GitHub Pages kamu yang sebenarnya.

---

## 📸 Preview

| Desktop | Mobile |
|---------|--------|
| ![Desktop Preview](https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80) | ![Mobile Preview](https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&q=80) |

---

## ✨ Fitur Utama

- **Responsive Design** — Mobile-first, tampil sempurna di semua ukuran layar
- **Sticky Navbar** — Scroll effect dengan transisi smooth
- **Hamburger Menu** — Animasi hamburger → X di mobile
- **Menu Filter** — Filter produk by kategori (Kopi / Non-Kopi / Roti & Pastry)
- **Lead Capture Form** — Form validasi lengkap dengan success state
- **Bilingual (ID/EN)** — Toggle Bahasa Indonesia & English dengan localStorage
- **Google Maps Embed** — Lokasi cafe langsung di halaman
- **Floating Elements** — Review card & promo badge di Hero Section
- **Image Stack Effect** — Foto bertumpuk di About Section
- **Smooth Scroll** — Navigasi antar section yang halus

---

## 🛠️ Tech Stack

| Teknologi | Penggunaan |
|-----------|------------|
| **HTML5** | Semantic markup, SEO meta tags, Open Graph |
| **CSS3** | CSS Variables, Flexbox, Grid, Animations |
| **Vanilla JavaScript** | DOM manipulation, localStorage, Form validation |
| **Google Fonts** | Playfair Display + Inter |
| **Google Maps** | Embed iframe lokasi |

**Tidak ada framework atau library eksternal.**
Semua dibangun dari nol dengan teknologi web standar.

---

## 📁 Struktur Project

```
nussa-cafe/
│
├── index.html          ← Struktur halaman utama
├── css/
│   ├── reset.css       ← CSS reset untuk konsistensi browser
│   └── style.css       ← Design system + semua styling
├── js/
│   └── main.js         ← Semua interaksi & bilingual feature
├── images/
│   └── (aset gambar)
└── README.md
```

---

## 📄 Sections

| # | Section | Deskripsi |
|---|---------|-----------|
| 1 | **Navbar** | Sticky navbar dengan scroll effect & hamburger menu |
| 2 | **Hero** | Headline + CTA + stats + floating elements |
| 3 | **About** | Brand story + image stack effect + brand values |
| 4 | **Menu Highlight** | Product cards dengan category filter |
| 5 | **Why Choose Us** | Stats row + 6 feature cards |
| 6 | **Promo & Lead Capture** | Benefit list + form validasi |
| 7 | **Testimonials** | 6 review cards + overall rating |
| 8 | **CTA Final** | Call to action banner + WhatsApp button |
| 9 | **Location** | Info detail + Google Maps embed |
| 10 | **Footer** | 4-column footer dengan sosial media |

---

## 🌏 Fitur Bilingual

Website mendukung **Bahasa Indonesia** dan **English**.

Implementasi menggunakan:
- `data-i18n` attribute pada setiap elemen teks
- Translation object di JavaScript
- `localStorage` untuk menyimpan pilihan bahasa user

```javascript
// Contoh implementasi
function setLanguage(lang) {
  localStorage.setItem('nussaLang', lang);
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const [section, item] = el.getAttribute('data-i18n').split('.');
    el.textContent = translations[lang][section][item];
  });
}
```

---

## 🎨 Design System

```css
:root {
  /* Brand Colors */
  --color-primary:     #6F4E37;   /* Warm Brown */
  --color-accent:      #8FAF8F;   /* Sage Green */
  --color-bg:          #FAFAF7;   /* Off-white */

  /* Typography */
  --font-heading: 'Playfair Display', serif;
  --font-body:    'Inter', sans-serif;
}
```

---

## 🚀 Cara Menjalankan

```bash
# 1. Clone repository
git clone https://github.com/NdoroSugeng/nussa-cafe.git

# 2. Buka di VS Code
cd nussa-cafe
code .

# 3. Jalankan dengan Live Server
# Klik kanan index.html → Open with Live Server
```

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ |
| Firefox | ✅ |
| Safari | ✅ |
| Edge | ✅ |
| Mobile Chrome | ✅ |
| Mobile Safari | ✅ |

---

## 👨‍💻 Developer

Dibangun sebagai **portfolio project** untuk mendemonstrasikan kemampuan:
- Frontend development dengan HTML/CSS/JS murni
- Responsive & mobile-first design
- UI/UX implementation
- Bilingual web application

---

## 📄 License

Project ini dibuat untuk tujuan portfolio dan pembelajaran.
