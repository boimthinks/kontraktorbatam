# Kontraktor Batam (kontraktorbatam.web.id) — Agent Instructions

## Aturan Komunikasi
- **Bahasa**: Selalu gunakan Bahasa Indonesia dalam semua respon, pesan, dan percakapan tanpa terkecuali.

## Akses Data
- **SUMBER-PENGETAHUAN.md** (root project) wajib dibaca untuk data brand, layanan, NAP, area layanan, brand voice, dan arsitektur URL. Ini sumber kebenaran tunggal untuk konten.
- `panduan_struktur_seo_halaman_single.md`: blueprint 9 section halaman layanan + distribusi keyword.
- `rencana_30_artikel_gelombang_1.md`: antrean artikel + aturan internal link.
- Sumber kebenaran teknis: `src/content/` (collections `services`, `sectors`, `portfolio`, `blog`) dan `src/config/site.ts`.

## Skill Penulisan
- Gunakan skill **`penulis-ahli`** untuk menulis atau mengedit artikel blog. Skill ini menangani humanizer, SEO/GEO, lalu otomatis membaca SUMBER-PENGETAHUAN.md.

## Tech Stack
- **Framework**: Astro 7.x (output static, `build.format: 'directory'`)
- **Styling**: CSS custom properties di `src/styles/tokens.css` + `global.css` (tanpa Tailwind)
- **Content**: Astro Content Collections + loader `glob`
- **Interaktif**: three.js (hanya homepage, dynamic import), Lenis, IntersectionObserver reveal
- **Font**: `@fontsource-variable/plus-jakarta-sans` (display) dan `@fontsource-variable/inter` (body)

## Key Commands
- `npm run dev`: dev server (port 4351 via `_workflow/dev.py`)
- `npm run build`: build statis ke `dist/`
- `npm run check`: `astro check` (typecheck)
- `npm run deploy`: build + upload `dist/` ke cPanel DomaiNesia

## Deployment Target

- **Platform:** DomaiNesia (cPanel Addon Domain)
- **Target Path:** `/home/apitowpc/kontraktorbatam.web.id/`
- **Catatan & Metode:** Gunakan skill `cpanel-domainesia`. Perintah cepat: `npm run deploy` (tambahkan `--skip-build` jika `dist/` sudah terbaru, atau `--dry-run` untuk cek target tanpa upload).

### Aturan `.htaccess`

- Sumber kebenaran `.htaccess` ada di `public/.htaccess`, ikut ter-build ke `dist/` dan terunggah setiap deploy.
- Paksaan HTTPS memakai `%{HTTP:X-Forwarded-Proto}` karena server di balik proxy. Jangan memakai `%{HTTPS}` dan jangan memakai menu **Redirects** cPanel untuk domain ini: keduanya pernah memicu redirect loop di root.
- Daftar redirect di cPanel (`Mime::list_redirects`) harus kosong untuk domain ini. cPanel menulis dan menghapus baris `.htaccess` miliknya sendiri, sehingga bisa menghapus aturan non-www kita.
- Cache halaman DomaiNesia menampilkan header `x-dynamic-cache: STALE`; kalau setelah deploy root masih menyajikan redirect lama, minta pemilik membersihkan cache dari panel DomaiNesia. Modul purge tidak tersedia lewat API cPanel di akun ini.

## Project Structure
- `src/pages/`: rute. Halaman layanan ada di root (`/sipil-konstruksi`), sektor di `/sektor/[slug]`, blog di `/blog`.
- `src/content/{services,sectors,portfolio,blog}`: konten markdown.
- `src/layouts/`: `BaseLayout`, `ServiceLayout`, `SectorLayout`, `PageLayout`, `ArticleLayout`.
- `src/components/`: Header, Footer, SEO, JsonLd, ThreeHero, kartu, FAQ, CTA.
- `src/lib/`: `schema.ts` (JSON-LD), `articles.ts` (filter draft), `links.ts`.
- `src/scripts/scroll.ts`: Lenis, reveal, navigasi, dropdown.
- `public/images/{layanan,sektor,portfolio,blog,og}`: gambar.

## Konvensi Project
- **Warna**: primary `#1D4ED8`, navy `#0B1B3A`, sky `#38BDF8`, bg `#F6F8FC`.
- **Slug layanan** memakai `id` koleksi (`sipil-konstruksi`, `mekanikal-plumbing`, `hvac-air-conditioning`, `elektrikal`, `elektronik-security-system`, `fabrikasi-ducting`).
- **Portfolio** tidak memakai nama klien. Selalu "Lingkup Pekerjaan", filter memakai slug layanan.
- **Title** 50-60 karakter, **description** 110-160 karakter. Wajib dicek setelah build.
- Halaman blog memakai `getPublishedArticles()` dari `src/lib/articles.ts` agar `draft: true` tidak terbit.
- Artikel draft disimpan dengan `draft: true` dan `pubDate`; jangan hapus flag tanpa instruksi.
- Larangan bahasa: tanpa kata perantara/calo/broker, tanpa em dash, tanpa klaim angka proyek palsu.
- Hormati `prefers-reduced-motion` untuk semua efek scroll dan three.js.

### Aturan Trailing Slash (WAJIB, jangan dilanggar)
Situs ini memakai **trailing slash** di semua URL halaman. Ini sering menjadi
sumber kesalahan tautan internal, jadi perhatikan dengan ketat:

- URL benar: `/portfolio/`, `/blog/`, `/blog/<slug>/`, `/sektor/<slug>/`, `/sipil-konstruksi/`, `/kontak/`, `/tentang-kami/`.
- URL salah: `/portfolio`, `/blog`, `/sipil-konstruksi` (tanpa slash di akhir).
- Pengecualian: beranda `/`, anchor `/#layanan`, dan berkas statis (`/images/x.webp`, `/favicon.svg`, `/sitemap-index.xml`).
- Penyebab: `build.format: 'directory'`, `.htaccess` melakukan 301 dari `/path` ke `/path/`, dan canonical berakhiran `/`. Tautan tanpa slash menambah satu lompatan 301 dan membuat isi situs tidak konsisten.

Cara menulis yang benar, jangan pernah menulis `href="/path"` langsung:
- Komponen Astro: pakai helper dari `src/lib/links.ts` (`serviceHref()`, `sectorHref()`, `articleHref()`, `HREF.*`, atau `denganPath()` untuk path lain).
- Data menu di `src/config/site.ts` (`NAV`) sudah memakai slash, jaga saat menambah item.
- JSON-LD, canonical, breadcrumb, dan `url` schema juga wajib memakai slash.
- Tautan markdown di artikel: tulis `[teks](/sektor/pabrik-kawasan-industri/)`, bukan tanpa slash.
- Setelah build, wajib menjalankan `python3 _workflow/cek_trailing_slash.py`. Skrip ini gagal (exit 1) bila ada satu saja tautan internal tanpa slash. Akibatnya semua URL harus lolos sebelum deploy.

## Recent Updates & Progress
- [x] Scaffold Astro, config, tokens, komponen, layout, script scroll.
- [x] 6 halaman layanan, 6 halaman sektor, homepage, portfolio, tentang-kami, kontak, blog index, 404.
- [x] Aset publik: favicon (svg/ico/png), webmanifest, OG image, placeholder blueprint.
- [x] `npm run build` lulus (17 halaman), `astro check` 0 error, audit tautan bersih.
- [x] Terdaftar di `_workflow/situs.py` sebagai ID 16, port 4351.
- [x] DNS domain diarahkan ke `ns1/ns2.domainesia.net`, doc root `/home/apitowpc/kontraktorbatam.web.id` aktif, SSL Let's Encrypt terpasang.
- [x] `target="domainesia"` + `target_dir="kontraktorbatam.web.id"` di `_workflow/situs.py`.
- [x] Optimasi PageSpeed: CSS di-inline (`inlineStylesheets: 'always'`), font subset latin saja + `preload`, three.js ditunda ke idle dan hanya untuk layar >= 768px, loop three/scroll dihentikan saat tidak terlihat, reflow per frame dihapus.
- [ ] Terbitkan artikel gelombang 1 (1 draft sudah ada di `src/content/blog`).

---

## Standar Wajib Artikel dan Draft (rujukan AGENTS.md induk)

Berlaku untuk semua artikel dan draft di project ini. Rujukan lengkap:
`AGENTS.md` induk bagian `Standar Wajib Artikel dan Draft`.

- Draft baru wajib `draft: true`; jangan ubah manual, terbitkan lewat
  `python3 _workflow/terbit.py terbit --site kontraktorbatam.web.id`.
- Judul SEO 50-60 karakter, description/meta 110-160 karakter, tanpa em dash,
  en dash, emoji, atau pola AI. Semua fakta dari `SUMBER-PENGETAHUAN.md`.
- Gambar lokal `.webp` dengan nama file = slug artikel; `imgPrompt` bahasa
  Inggris satu paragraf.
- Artikel pilar (>=600 kata, intent komersial) wajib punya minimal satu tabel
  komparasi markdown (3-4 kolom, baris `|---|`) dan blok FAQ minimal 3
  pertanyaan (disarankan 4-6) sejak tahap draft, bukan menunggu terbit.
- FAQ project ini: FAQ teks badan koleksi `blog` (schema `blog` tidak punya
  field `faq`), dengan heading `## Pertanyaan yang Sering Diajukan Seputar
  <topik>` lalu tiap pertanyaan `### <pertanyaan>` dan paragraf jawaban.
  `FAQPage` JSON-LD DILARANG ditambahkan.
- Audit wajib sebelum draft dianggap selesai (dari folder induk):
  `python3 _workflow/audit_pilar.py --draft --site kontraktorbatam.web.id --rinci`,
  `python3 _workflow/audit_teknis.py --site kontraktorbatam.web.id --rinci`,
  `python3 _workflow/cek_tautan.py --site kontraktorbatam.web.id`,
  `python3 _workflow/status.py --stok`. Wajib 0 kurang tabel/FAQ, 0 judul
  kembar, 0 judul/description di luar rentang, 0 tautan internal rusak.
  Gambar yang belum ada dicatat menunggu Fase B.
- Wajib lolos enam butir Gerbang Kepatuhan Spam Google di `AGENTS.md` induk.
