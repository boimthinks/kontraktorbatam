# SUMBER PENGETAHUAN MASTER (`SUMBER-PENGETAHUAN.md`)
**Proyek:** `kontraktorbatam.web.id`
**Tujuan Dokumen:** Panduan konteks bisnis, arsitektur situs, spesifikasi teknis, *brand voice*, dan aturan SEO bagi AI Agent pengembang serta penulis konten.

---

## 1. Identitas & Informasi Kontak Resmi

Gunakan data identitas berikut secara konsisten di seluruh komponen website (Header, Footer, Halaman Kontak, halaman Layanan, serta JSON-LD Schema Markup):

* **Nama Brand:** Kontraktor Batam (`kontraktorbatam.web.id`)
* **Domain Utama:** `https://kontraktorbatam.web.id`
* **Alamat Kantor Operasional:** Jln. Jend. Sudirman, Komp. Ruko Mega Legenda 2 Blok B2 No. 7, Baloi Permai, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29431
* **Nomor WhatsApp & Telepon Proyek:** `+62 813-7370-3639` (Format tautan WA: `https://wa.me/6281373703639`)
* **Area Layanan Utama:** Seluruh wilayah Kota Batam & Kepulauan Riau (Batam Center, Muka Kuning / Batamindo, Kabil, Batu Ampar, Nagoya, Jodoh, Sekupang, Tanjung Uncang, Nongsa, Tiban, Batu Aji).

---

## 2. DNA Bisnis & *Positioning* (Aturan Komunikasi Kritis)

### Model Operasional Nyata vs Komunikasi Publik
* **Realitas Operasional:** `kontraktorbatam.web.id` bertindak sebagai pusat manajemen proyek satu pintu (*Single-Point Project Delivery*). Admin menerima kebutuhan klien, lalu mengoordinasikan survei dan eksekusi bersama jaringan mitra kontraktor spesialis yang telah teruji di Batam.
* **Aturan Komunikasi untuk AI Agent:**
  * **DILARANG** menggunakan kata-kata seperti *"perantara"*, *"calo"*, *"broker"*, *"agen"*, *"subkon cabutan"*, atau *"vendor luar"*.
  * **WAJIB** memosisikan brand sebagai **Mitra Manajemen Proyek & Kontraktor Terpadu (*Integrated Project Management & Multi-Discipline Contractor*)**.
  * Sebut tim pelaksana di lapangan sebagai **"Tim Spesialis Divisi"**, **"Tim Engineering & Lapangan"**, atau **"Tim Teknis Terpadu"**.

### Nilai Jual Utama (*Core Value Propositions*)
1. **Satu Pintu Koordinasi (*Single-Point Accountability*):** Klien tidak perlu repot mengoordinasikan berbagai vendor berbeda (sipil, listrik, pipa, AC, ducting) yang sering saling lempar tanggung jawab di lapangan.
2. **Pendekatan Multi-Disiplin Tersinkronisasi:** Jadwal kerja antar-divisi diatur secara berurutan agar tidak terjadi bongkar-pasang ulang.
3. **Kesiapan Standar Kerja Komersial & Industri Batam:** Terbiasa menangani regulasi kawasan industri (K3/HSE, *safety induction*, penggunaan APD lengkap) serta fleksibilitas jadwal kerja (termasuk *shift* malam atau akhir pekan untuk pabrik dan mall yang sedang beroperasi).
4. **Transparansi Teknis & RAB:** Penawaran disusun berdasarkan survei lapangan dan rincian volume kerja (*Bill of Quantities* / RAB) yang terukur.

---

## 3. Spesifikasi Teknologi & Deployment

* **Framework:** AstroJS (Static Site Generation / SSG) versi terbaru (npm create astro@latest)
* **Target Hosting:** Shared Hosting DomaiNesia (hasil *build* berupa file statis HTML, CSS, JS, dan aset gambar teroptimasi).
* **Prinsip Pengembangan Teknis:**
  * Gunakan **Astro Content Collections** untuk mengelola konten `layanan`, `sektor`, `portfolio`, dan `blog` secara terstruktur.
  * Prioritaskan performa *Core Web Vitals* (LCP < 1.5s, CLS = 0, minim JavaScript di sisi klien).
  * Gunakan format gambar modern (.webp) dengan atribut `alt` deskriptif berbasis lokasi dan pekerjaan teknis.
  * Implementasikan JSON-LD Schema Markup (`GeneralContractor`, `Service`, `BreadcrumbList`, dan `FAQPage`) secara otomatis pada layout terkait.

---

## 4. Arsitektur Situs & Peta URL Final

AI Agent wajib mematuhi struktur URL berikut tanpa mengubah *slug* tanpa instruksi eksplisit:

### A. Halaman Utama
* `/` — Homepage (Hub otoritas utama: *Kontraktor Sipil, Konstruksi & MEP Terpadu di Batam*).

### B. Halaman Layanan Kontraktor (*Money Pages* — Level Root)
1. `/sipil-konstruksi` — Pekerjaan sipil, struktur beton, konstruksi baja WF, renovasi bangunan, dan pematangan lahan.
2. `/mekanikal-plumbing` — Instalasi mekanikal industri, pipa air bersih/kotor (PVC, PPR, HDPE), pompa industri, *hydrant & sprinkler*, pipa kompresor, dan *grease trap* / IPAL.
3. `/hvac-air-conditioning` — Instalasi, perbaikan, dan *maintenance* sistem tata udara (Chiller, VRV/VRF, Split Duct, Cassette, AHU/FCU, Exhaust & Fresh Air).
4. `/elektrikal` — Instalasi listrik 1 phase & 3 phase, perakitan panel (LVMDP, Sub-Panel, MCC, Capacitor Bank), *grounding system*, penangkal petir, dan *cable tray*.
5. `/elektronik-security-system` — *Fire alarm system* (*addressable* & *conventional*), CCTV IP Camera, *access control*, *barrier gate*, jaringan data/fiber optic, dan *public address / sound system*.
6. `/fabrikasi-ducting` — Fabrikasi & instalasi *ducting* BJLS dan *Polyurethane* (PU), *kitchen exhaust hood* dapur komersial, serta *insulation & cladding*.

### C. Halaman Sektor (*Industry Verticals* — Subfolder `/sektor/`)
1. `/sektor/pabrik-kawasan-industri`
2. `/sektor/gedung-perkantoran`
3. `/sektor/mall-pusat-perbelanjaan`
4. `/sektor/apartemen-hunian-bertingkat`
5. `/sektor/ruko-toko-komersial`
6. `/sektor/hotel-resort-villa`

### D. Halaman Blog & Artikel Teknis (`/blog/`)
* `/blog/` — Indeks artikel teknis.
* `/blog/[slug-artikel]` — Halaman artikel tunggal.

### E. Halaman Pendukung
* `/portfolio` — Studi kasus dan dokumentasi proyek lapangan di Batam.
* `/tentang-kami` — Profil koordinasi proyek, standar mutu, dan kesiapan K3.
* `/kontak` — Alamat kantor Mega Legenda 2, integrasi tombol WhatsApp, dan formulir permintaan survei/RAB.

---

## 5. Strategi SEO, Distribusi Keyword & Internal Linking

### A. Batas Wilayah Keyword (Anti-Kanibalisasi)
* **Homepage (`/`):** Target *umbrella keywords* luas (`kontraktor batam`, `jasa kontraktor batam`, `kontraktor sipil dan mep batam`, `general contractor batam`).
* **Halaman Layanan (`/nama-layanan`):** Fokus menjawab **APA pekerjaannya & BAGAIMANA standar teknisnya** (`kontraktor hvac batam`, `jasa fabrikasi ducting batam`, `kontraktor elektrikal batam`, dll.).
* **Halaman Sektor (`/sektor/nama-sektor`):** Fokus menjawab **MENGAPA tipe bangunan tersebut membutuhkan kombinasi layanan terpadu** (`kontraktor pabrik batam`, `kontraktor renovasi mall batam`, `kontraktor ruko batam`, dll.).
* **Halaman Blog (`/blog/judul-artikel`):** Menangkap *long-tail keywords* berbasis masalah teknis, perbandingan material, dan estimasi biaya spesifik di Batam.

### B. Aturan Wajib Internal Linking pada Setiap Artikel Blog
Setiap artikel di `/blog/[slug]` **wajib** memiliki *contextual internal link* (bukan sekadar daftar link di footer) menuju:
1. **Minimal 1 Halaman Pilar Layanan Utama** yang relevan dengan topik artikel.
2. **Minimal 1–2 Halaman Pilar Sektor** yang paling sesuai dengan jenis bangunan yang dibahas.

---

## 6. Standar Penulisan Konten (E-E-A-T & Non-Commodity Content)

1. **Hindari Konten Komoditas Umum:** Jangan menulis definisi generik tingkat dasar yang mudah dijawab langsung oleh AI (misalnya: *"Apa kepanjangan dari HVAC?"*). Langsung masuk ke konteks teknis, studi kasus lapangan, dan variabel biaya/eksekusi di Batam.
2. **Suntikkan Konteks Lokal Batam (*Information Gain*):**
   * **Iklim & Geografis:** Udara pesisir berkadar garam tinggi (memicu korosi cepat pada rangka besi, ACP, dan unit *outdoor* AC), kelembapan tinggi (risiko kondensasi ducting dan jamur plafon), serta kontur tanah timbunan/bauksit.
   * **Ekosistem Lokal:** Kawasan industri (Batamindo, Kabil, Batu Ampar, Tanjung Uncang), suplai air ABH (*Air Batam Hilir*), jaringan listrik *bright* PLN Batam, serta aturan renovasi pengelola ruko dan mall di Batam.
3. **Gaya Bahasa (*Tone of Voice*):**
   * Profesional, lugas, teknis namun mudah dipahami oleh *Purchasing*, *Facility Manager*, maupun pemilik usaha.
   * Hindari klaim berlebihan tanpa dasar; gunakan parameter teknis (mutu beton K-300, plat BJLS, pipa PPR/HDPE, uji tekan *hydrotest*, *megger test*, *air balancing*) untuk membangun kredibilitas alami.
