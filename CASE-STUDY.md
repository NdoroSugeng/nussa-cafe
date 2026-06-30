# 📋 Case Study — Nussa Cafe & Eatery Landing Page

## Project Overview

| Item | Detail |
|------|--------|
| **Project** | Nussa Cafe & Eatery — Landing Page |
| **Type** | Business Landing Page |
| **Stack** | HTML5, CSS3, Vanilla JavaScript |
| **Durasi** | 2–3 minggu (part-time) |
| **Status** | ✅ Completed & Live |

---

## 🎯 Problem Statement

Bisnis cafe & kuliner lokal di Indonesia umumnya menghadapi tantangan:

1. **Tidak punya kehadiran online** yang profesional
2. **Bergantung 100% pada Instagram** untuk promosi
3. **Tidak ada sistem lead capture** untuk kumpulkan database pelanggan
4. **Website yang ada terlihat amatir** — tidak meyakinkan calon pelanggan
5. **Tidak mobile-friendly** padahal 90% traffic dari HP

Nussa Cafe membutuhkan landing page yang bisa:
- Menarik pelanggan baru secara online
- Mengumpulkan leads (email) untuk keperluan marketing
- Menampilkan menu dan promo secara visual
- Memberikan informasi lokasi yang mudah ditemukan

---

## 💡 Solusi

Landing page satu halaman yang dirancang khusus untuk:

### Target Audience
Anak muda usia **20–35 tahun** — pelajar dan pekerja muda yang:
- Mobile-first dalam browsing
- Membuat keputusan dalam 3 detik pertama
- Tertarik dengan estetika visual yang menarik
- Responsif terhadap social proof & promo

### Pendekatan Design
**Light & Fresh** — Warm brown + sage green + off-white cream

```
Filosofi:
Bayangkan cafe dengan dinding putih bersih,
meja kayu natural, tanaman hijau, dan cahaya matahari.
Itulah yang harus TERASA saat user membuka website.
```

### Business Goals
| Goal | Implementasi |
|------|-------------|
| Jual produk | Menu section dengan foto & harga jelas |
| Capture leads | Form subscribe dengan benefit yang kuat |
| Bangun kepercayaan | Testimonials + stats + social proof |
| Mudah ditemukan | Google Maps embed + info lengkap |

---

## 🔨 Proses Development

### Phase 1 — Discovery & Planning
- Analisis target audience (20–35 tahun)
- Penentuan mood & visual direction
- Penamaan brand: Nussa Cafe & Eatery
- Penyusunan site structure & development roadmap

### Phase 2 — Design System
- CSS Variables untuk color palette, typography, spacing
- Mobile-first breakpoints
- BEM naming convention
- Google Fonts: Playfair Display + Inter

### Phase 3 — Development (11 Mini Projects)

```
MP 1  → Project Setup & Design System
MP 2  → Navbar (sticky + hamburger)
MP 3  → Hero Section (floating elements)
MP 4  → About Section (image stack effect)
MP 5  → Menu Highlight (JS category filter)
MP 6  → Why Choose Us (stats + features)
MP 7  → Promo & Lead Capture (form validation)
MP 8  → Testimonials (social proof)
MP 9  → CTA Final + Location (Maps embed)
MP 10 → Footer (dark brown 4-column)
MP 11 → Bilingual Feature (ID/EN toggle)
```

### Phase 4 — Review & Deploy
- Code review & bug fixes
- GitHub Pages deployment
- Cross-browser testing

---

## ⚙️ Technical Highlights

### 1. Design System dengan CSS Variables
```css
/* Satu sumber kebenaran untuk seluruh design */
:root {
  --color-primary: #6F4E37;
  --font-heading:  'Playfair Display', serif;
  --space-4:       1rem;
}
```
**Dampak:** Perubahan warna brand = ubah 1 baris. Bukan 50 baris.

---

### 2. Category Filter tanpa Library
```javascript
/* Pure vanilla JS — tidak butuh jQuery atau framework */
menuCards.forEach(card => {
  const match = filter === 'all' ||
                card.getAttribute('data-category') === filter;
  card.classList.toggle('hidden', !match);
});
```
**Dampak:** Website lebih ringan, tidak ada dependency eksternal.

---

### 3. Form Validation dengan Error per Field
```javascript
/* Validasi spesifik per field dengan pesan yang jelas */
if (!isValidEmail(inputEmail.value.trim())) {
  showError(inputEmail, errorEmail, 'Format email tidak valid');
}
```
**Dampak:** User experience lebih baik, conversion rate lebih tinggi.

---

### 4. Bilingual dengan localStorage
```javascript
/* Pilihan bahasa user tersimpan walau refresh */
localStorage.setItem('nussaLang', lang);
```
**Dampak:** Bisa menjangkau pelanggan lokal & wisatawan asing.

---

## 📊 Hasil & Deliverable

### Yang Dihasilkan
- ✅ Landing page profesional yang live di internet
- ✅ Responsive di semua ukuran layar (320px – 1440px+)
- ✅ Form lead capture dengan validasi
- ✅ Fitur bilingual Indonesia/English
- ✅ Google Maps integration
- ✅ WhatsApp direct contact button
- ✅ SEO-ready dengan meta tags & Open Graph

### Nilai Bisnis untuk Klien
| Fitur | Nilai Bisnis |
|-------|-------------|
| Lead capture form | Bangun database pelanggan untuk email marketing |
| Bilingual | Jangkau wisatawan asing & pelanggan internasional |
| Google Maps | Mudahkan pelanggan menemukan lokasi |
| WhatsApp CTA | Konversi langsung ke penjualan |
| Mobile responsive | Jangkau 90% user yang browsing dari HP |

---

## 📚 Key Learnings

### Technical
- **CSS Variables** adalah fondasi design system yang scalable
- **Mobile-first** lebih efisien daripada desktop-first
- **BEM naming** membuat kode lebih mudah dibaca & dimaintain
- **Vanilla JS** cukup powerful untuk interaksi landing page

### Design
- **Visual hierarchy** menentukan alur perhatian user
- **Social proof** (testimonial + stats) adalah conversion booster terkuat
- **White space** bukan ruang kosong — tapi elemen design aktif
- **Konsistensi warna & font** membangun kepercayaan brand

### Business
- **Lead capture** adalah aset jangka panjang yang paling berharga
- **CTA yang jelas** langsung meningkatkan konversi
- **Multiple touchpoints** (WA + email + maps) mengurangi friction

---

## 💰 Estimasi Nilai Project

Project sejenis ini di pasar freelance Indonesia:

| Level | Harga |
|-------|-------|
| Pemula | Rp 500.000 – Rp 1.500.000 |
| Menengah | Rp 1.500.000 – Rp 5.000.000 |
| **Profesional (target)** | **Rp 3.000.000 – Rp 8.000.000** |

Fitur yang menaikkan nilai jual:
- ✅ Bilingual feature (+nilai)
- ✅ Form validasi (+nilai)
- ✅ Google Maps integration (+nilai)
- ✅ Mobile responsive (+nilai)
- ✅ WhatsApp integration (+nilai)

---

## 🔮 Possible Enhancements

Fitur yang bisa ditambahkan di versi berikutnya:

- [ ] **Dark Mode** — Toggle light/dark theme
- [ ] **Online Ordering** — Integrasi sistem pemesanan
- [ ] **Backend Form** — Simpan leads ke database nyata
- [ ] **Animation on Scroll** — Reveal effect saat section masuk viewport
- [ ] **PWA** — Progressive Web App agar bisa diinstall di HP
- [ ] **CMS Integration** — Menu bisa diupdate tanpa coding

---

## 🔗 Links

- **Live Demo:** [nussa-cafe.github.io](https://NdoroSugeng.github.io/nussa-cafe)
- **Repository:** [github.com/NdoroSugeng/nussa-cafe](https://github.com/NdoroSugeng/nussa-cafe)

---

*Case study ini dibuat sebagai bagian dari portfolio pengembangan karier sebagai Professional Freelance Web Developer.*
