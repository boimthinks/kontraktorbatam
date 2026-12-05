# Blueprint Struktur Section & Distribusi Keyword Halaman Layanan (`kontraktorbatam.web.id`)

Dokumen ini menjadi acuan standar untuk membangun **6 Halaman Layanan Utama (*Money Pages*)** pada framework AstroJS. Seluruh halaman menggunakan satu pola *layout* yang konsisten (`ServiceLayout.astro`), namun memiliki diferensiasi materi teknis dan distribusi kata kunci agar tidak terjadi kanibalisasi antar-halaman.

---

## Bagian 1: Anatomi Section Ideal untuk Halaman Single Layanan

Setiap halaman layanan sebaiknya memiliki **9 section berurutan** yang dirancang untuk menjawab kebutuhan teknis *Facility Manager* pabrik, *Purchasing*, maupun pemilik properti komersial di Batam:

### 1. Hero Section & Breadcrumb
* **Breadcrumb:** `Beranda > Layanan > [Nama Layanan]` (memperkuat struktur hierarki dan *Rich Snippet* Google).
* **H1 (Headline Utama):** Memuat *exact-match keyword* layanan + lokasi Batam.
* **Sub-headline:** Penjelasan singkat cakupan kerja, standar kualitas, dan target tipe properti (pabrik, gedung, mall, ruko, dll.).
* **CTA Utama:** Tombol "Konsultasi Teknis & Survei Lokasi" + tombol "Minta Penawaran / RAB".

### 2. Ringkasan Cakupan & Masalah yang Diselesaikan (*Pain Point & Solution*)
* **Tujuan:** Menunjukkan pemahaman mendalam terhadap masalah riil di Batam (misalnya: korosi udara laut, kelembapan tinggi, beban listrik 3 phase pabrik, atau aturan kerja jam malam di mall).
* **Format:** 2 paragraf pengantar padat + 3–4 poin keunggulan eksekusi tim Anda pada divisi tersebut.

### 3. Daftar Sub-Layanan & Spesifikasi Teknis (*Core Scope of Work*)
* **Tujuan:** Menangkap kata kunci turunan (*long-tail commercial keywords*) melalui tag `H2` dan `H3`.
* **Format:** Grid kartu atau daftar terstruktur yang merinci tiap jenis pekerjaan, material standar yang digunakan, serta kapasitas pengerjaan (skala komersial hingga industri).

### 4. Kesiapan Standar Kerja, Material & K3 (*Compliance & Quality Control*)
* **Tujuan:** Menjawab keraguan tim *Purchasing* dan *HSE* perusahaan/pabrik di Batam.
* **Elemen:**
  * Standar penggunaan material (SNI, standar industri, ketahanan korosi pesisir).
  * Kepatuhan K3 (*Safety Induction*, APD lengkap, izin kerja ketinggian/panas bila relevan).
  * Proses *Testing & Commissioning* (uji tekan pipa, *megger test* kabel, *balancing* udara ducting, dll.) sebelum serah terima.

### 5. Penerapan Layanan Berdasarkan Sektor Properti (*Cross-Linking ke Halaman Sektor*)
* **Tujuan:** Mengalirkan *internal link* kontekstual ke 6 halaman `/sektor/...` sekaligus memperluas variasi keyword.
* **Format:** 6 kartu ringkas yang menjelaskan bagaimana layanan ini diterapkan pada:
  * Pabrik & Kawasan Industri (`/sektor/pabrik-kawasan-industri`)
  * Gedung Perkantoran (`/sektor/gedung-perkantoran`)
  * Mall & Pusat Perbelanjaan (`/sektor/mall-pusat-perbelanjaan`)
  * Apartemen & Hunian Bertingkat (`/sektor/apartemen-hunian-bertingkat`)
  * Ruko & Toko Komersial (`/sektor/ruko-toko-komersial`)
  * Hotel, Resort & Villa (`/sektor/hotel-resort-villa`)

### 6. Alur Pengerjaan Proyek (*Step-by-Step Workflow*)
* **Tujuan:** Memberikan kepastian alur kerja dari survei hingga garansi pemeliharaan.
* **Tahapan:** Survei & Pengukuran Lapangan $\rightarrow$ Penyusunan BoQ/RAB & Gambar Kerja $\rightarrow$ Mobilisasi & Eksekusi Terjadwal $\rightarrow$ *Testing & Commissioning* $\rightarrow$ Serah Terima & Garansi Retensi.

### 7. Studi Kasus / Portfolio Terkait (*Filtered Projects*)
* **Tujuan:** Menampilkan bukti nyata proyek yang relevan dengan layanan tersebut (diambil otomatis dari *Content Collection* `portfolio` berdasarkan tag layanan).

### 8. FAQ Teknis & Estimasi Biaya (*Schema `FAQPage`*)
* **Tujuan:** Menangkap kueri pertanyaan spesifik (*People Also Ask*) dan memperbesar tampilan hasil pencarian di SERP Google.
* **Isi:** 4–6 pertanyaan seputar variabel penentu harga, estimasi waktu pengerjaan, ketersediaan material di Batam, dan garansi pekerjaan.

### 9. Sinergi Layanan Terkait & Final CTA (*Cross-Service Linking*)
* **Tujuan:** Menghubungkan layanan ini dengan divisi lain (misalnya dari `/hvac-air-conditioning` mengarahkan ke `/fabrikasi-ducting` dan `/elektrikal`), diikuti formulir/tombol kontak cepat.

---

## Bagian 2: Peta Distribusi Kata Kunci untuk 6 Halaman Layanan

Agar tidak saling kanibal, setiap halaman memiliki batas wilayah kata kunci (*keyword boundary*) yang tegas:

### 1. `/sipil-konstruksi`
* **Meta Title:** `Kontraktor Sipil & Konstruksi Batam: Bangun Baru & Renovasi`
* **H1:** `Jasa Kontraktor Sipil & Konstruksi Bangunan di Batam`
* **Primary Keywords:**
  * kontraktor sipil batam
  * jasa konstruksi batam
  * kontraktor bangunan batam
  * jasa renovasi gedung dan pabrik batam
* **Secondary & Sub-Layanan Keywords (`H2`/`H3`):**
  * konstruksi baja WF gudang & pabrik batam
  * jasa cor beton heavy duty & lantai gudang
  * pekerjaan pematangan lahan (*cut and fill*) & pondasi
  * renovasi ruko, kantor & bangunan komersial batam
  * perbaikan struktur bangunan & dak beton bocor
* **Target Internal Link dari Blog:** Artikel tentang biaya cor dak, lantai beton forklift, pondasi tanah bauksit Batam, dan konstruksi gudang baja WF.

---

### 2. `/mekanikal-plumbing`
* **Meta Title:** `Kontraktor Mekanikal & Plumbing Batam (Industri & Komersial)`
* **H1:** `Jasa Kontraktor Mekanikal & Plumbing Terpadu di Batam`
* **Primary Keywords:**
  * kontraktor mekanikal batam
  * jasa plumbing batam
  * kontraktor mep batam (sisi mekanikal & perpipaan)
  * jasa instalasi pipa industri batam
* **Secondary & Sub-Layanan Keywords (`H2`/`H3`):**
  * instalasi pipa air bersih & air kotor gedung (PVC, PPR, HDPE)
  * jasa pemasangan pipa hydrant & sprinkler pemadam kebakaran
  * instalasi pipa angin kompresor (*air compressor piping*) pabrik
  * pemasangan sistem pompa industri & *booster pump*
  * pembuatan *grease trap* komersial & sistem pengolahan limbah (IPAL)
* **Target Internal Link dari Blog:** Artikel tentang tekanan air ABH, *hydrotest* pipa, instalasi *hydrant* pabrik, dan pipa kompresor.

---

### 3. `/hvac-air-conditioning`
* **Meta Title:** `Kontraktor HVAC & Air Conditioning Batam: Chiller, VRV & Exhaust`
* **H1:** `Kontraktor HVAC & Instalasi Air Conditioning di Batam`
* **Primary Keywords:**
  * kontraktor hvac batam
  * jasa instalasi ac komersial batam
  * kontraktor tata udara gedung & pabrik batam
  * jasa maintenance hvac batam
* **Secondary & Sub-Layanan Keywords (`H2`/`H3`):**
  * instalasi & perbaikan sistem AC VRV / VRF gedung dan kantor
  * instalasi sistem *chiller*, AHU (*Air Handling Unit*), dan FCU
  * pemasangan AC *split duct* dan *cassette* untuk mall & ruko
  * sistem ventilasi *exhaust fan* & *fresh air* ruang produksi pabrik
  * jasa *service* berkala & *commissioning* sistem tata udara
* **Target Internal Link dari Blog:** Artikel tentang perbandingan VRV vs Chiller, sistem sirkulasi udara pabrik panas, dan perawatan AHU/FCU.

---

### 4. `/elektrikal`
* **Meta Title:** `Kontraktor Elektrikal Batam: Instalasi Listrik 3 Phase & Panel`
* **H1:** `Jasa Kontraktor Elektrikal & Panel Listrik Industri di Batam`
* **Primary Keywords:**
  * kontraktor elektrikal batam
  * jasa instalasi listrik industri batam
  * kontraktor listrik gedung & ruko batam
  * jasa panel maker batam
* **Secondary & Sub-Layanan Keywords (`H2`/`H3`):**
  * instalasi listrik 1 phase & 3 phase pabrik, gudang, dan mall
  * perakitan & pemasangan panel LVMDP, Sub-Panel, dan MCC
  * pemasangan *capacitor bank* untuk efisiensi daya industri
  * instalasi *grounding system* & penangkal petir bangunan bertingkat
  * pemasangan *cable tray*, *cable ladder*, dan *rewiring* gedung lama
* **Target Internal Link dari Blog:** Artikel tentang denda KVARH, pembagian grup MCB ruko, standar *grounding* pabrik, dan *thermography* panel.

---

### 5. `/elektronik-security-system`
* **Meta Title:** `Kontraktor Security System & Fire Alarm Batam (CCTV & Access Control)`
* **H1:** `Kontraktor Sistem Elektronik, Fire Alarm & Security System di Batam`
* **Primary Keywords:**
  * kontraktor security system batam
  * jasa instalasi fire alarm batam
  * kontraktor sistem keamanan gedung & pabrik batam
  * jasa pasang cctv & access control industri batam
* **Secondary & Sub-Layanan Keywords (`H2`/`H3`):**
  * instalasi *fire alarm system* (*addressable* & *conventional*)
  * pemasangan sistem CCTV IP Camera & ruang kontrol keamanan
  * instalasi *access control* pintu, *turnstile*, dan *barrier gate* kawasan
  * penarikan jaringan kabel data terstruktur, LAN & *fiber optic*
  * instalasi *public address* (*sound system* gedung) & PABX
* **Target Internal Link dari Blog:** Artikel tentang standar *fire alarm* gedung/mall, sistem *access control* kawasan industri, dan penataan kabel *fiber optic*.

---

### 6. `/fabrikasi-ducting`
* **Meta Title:** `Jasa Fabrikasi & Pemasangan Ducting AC / Exhaust di Batam`
* **H1:** `Jasa Fabrikasi & Instalasi Ducting AC serta Exhaust di Batam`
* **Primary Keywords:**
  * jasa fabrikasi ducting batam
  * kontraktor ducting ac batam
  * jasa pasang ducting exhaust batam
  * pembuatan ducting bjls & pu batam
* **Secondary & Sub-Layanan Keywords (`H2`/`H3`):**
  * fabrikasi & instalasi *ducting* BJLS (*Baja Lapis Seng*) dan *Polyurethane* (PU)
  * pembuatan *kitchen exhaust hood* & *ducting* dapur restoran/mall
  * pemasangan *ducting* ventilasi & pembuangan debu/asap pabrik
  * pekerjaan *insulation* (isolasi termal) & *cladding* aluminium/zincalume
  * perbaikan, modifikasi jalur, dan *cleaning* saluran *ducting* lama
* **Target Internal Link dari Blog:** Artikel tentang perbandingan ducting BJLS vs PU, standar *exhaust hood* dapur komersial mall, dan insulasi ducting anti kondensasi.

---

## Bagian 3: Aturan Teknis SEO di AstroJS untuk Halaman Layanan

1. **Penempatan Keyword dalam HTML:**
   * **Title Tag:** Maksimal 60 karakter, kata kunci utama di depan.
   * **Tag `H1`:** Hanya 1 per halaman, mengandung kata kunci utama + "Batam".
   * **Paragraf Pertama (100 kata awal):** Wajib memuat kata kunci utama dan 1–2 kata kunci turunan secara alami.
   * **Tag `H2`:** Gunakan untuk membagi sub-layanan utama (memuat variasi kata kunci spesifik).
   * **Alt Text Gambar:** Deskripsikan pekerjaan teknis dan lokasi (contoh: `instalasi-ducting-bjls-pabrik-batam.webp`).
2. **Schema Markup (JSON-LD):**
   * Gunakan tipe `Service` dengan properti `areaServed: "Batam"`, `provider` terhubung ke entitas `GeneralContractor` organisasi Anda, serta `FAQPage` pada section tanya jawab.
3. **Pemisahan Jelas dengan Halaman Sektor:**
   * Halaman Layanan fokus menjawab **"APA yang dikerjakan & BAGAIMANA standar teknisnya"**.
   * Halaman Sektor (`/sektor/...`) fokus menjawab **"MENGAPA properti tipe X membutuhkan kombinasi layanan tersebut"**.