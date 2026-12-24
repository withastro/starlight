---
title: Referensi Penimpaan
description: Ikhtisar dari komponen dan prop komponen yang didukung oleh penimpaan Starlight.
tableOfContents:
  maxHeadingLevel: 4
---

Anda bisa menimpa komponen bawaan Starlight dengan menyediakan jalur untuk mengganti komponen di opsi konfigurasi [`components`](/id/reference/configuration/#components) Starlight.
Halaman ini mencantumkan semua komponen yang tersedia untuk menimpa dan menautkan ke implementasi bawaan mereka di GitHub.

Pelajari lebih lanjut di [Panduan untuk Menimpa Komponen](/id/guides/overriding-components/).

## Komponen

### Head

Komponen ini dirender di dalam elemen `<head>` setiap halaman.
Mereka seharusnya hanya menyertakan [elemen yang diizinkan di dalam `<head>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/head#see_also).

#### `Head`

**Komponen bawaan:** [`Head.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Head.astro)

Komponen dirender di dalam setiap `<head>` halaman.

Timpa komponen ini sebagai langkah terakhir.
Rujuk [opsi konfigurasi `head`](/id/reference/configuration/#head), [kolom _frontmatter_ `head`](/id/reference/frontmatter/#head), atau [middleware data rute](/id/guides/route-data/#customizing-route-data) untuk menyesuaikan data rute yang dirender oleh komponen bawaan jika memungkinkan.

#### `ThemeProvider`

**Komponen bawaan:** [`ThemeProvider.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/ThemeProvider.astro)

Komponen dirender di dalam `<head>` yang menyiapkan dukungan tema gelap/terang.
Implementasi bawaan menyertakan skrip sebaris yang menyiapkan tema ketika halaman dimuat.

---

### Aksesibilitas

#### `SkipLink`

**Komponen bawaan:** [`SkipLink.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/SkipLink.astro)

Komponen dirender sebagai elemen pertama di dalam `<body>` yang menautkan ke konten halaman utama untuk aksesibilitas.
Implementasi bawaan disembunyikan hingga pengguna fokus padanya dengan mengetik dengan papan ketik mereka.

---

### Tata letak

Komponen ini bertanggung jawab untuk menyusun komponen Starlight dan mengelola tampilan di berbagai titik patah.
Menimpa ini datang dengan kompleksitas yang signifikan.
Ketika memungkinkan, timpa komponen tingkat yang lebih rendah.

#### `PageFrame`

**Komponen bawaan:** [`PageFrame.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/PageFrame.astro)  
**Slot bernama:** `header`, `sidebar`

Komponen tata letak dikelilingi di sebagian besar konten halaman.
Implementasi bawaan menyiapkan tata letak header-sidebar-main dan menyertakan slot bernama `header` dan `sidebar` bersama dengan slot bawaan untuk konten utama.
Itu juga merender [`<MobileMenuToggle />`](#mobilemenutoggle) untuk mendukung pengalihan navigasi sidebar pada viewport kecil (seluler).

#### `MobileMenuToggle`

**Komponen bawaan:** [`MobileMenuToggle.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MobileMenuToggle.astro)

Komponen dirender di dalam [`<PageFrame>`](#pageframe) yang bertanggung jawab untuk mengalihkan navigasi sidebar pada viewport kecil (seluler).

#### `TwoColumnContent`

**Komponen bawaan:** [`TwoColumnContent.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/TwoColumnContent.astro)  
**Slot bernama:** `right-sidebar`

Komponen tata letak dikelilingi di sekitar kolom konten utama dan sidebar kanan (daftar isi).
Implementasi bawaan menangani pengalihan antara tata letak satu kolom, viewport kecil dan tata letak dua kolom, viewport besar.

---

### Header

Komponen ini merender bar navigasi atas Starlight.

#### `Header`

**Komponen bawaan:** [`Header.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Header.astro)

Komponen header ditampilkan di atas setiap halaman.
Implementasi bawaan menampilkan [`<SiteTitle />`](#sitetitle), [`<Search />`](#search), [`<SocialIcons />`](#socialicons), [`<ThemeSelect />`](#themeselect), dan [`<LanguageSelect />`](#languageselect).

#### `SiteTitle`

**Komponen bawaan:** [`SiteTitle.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/SiteTitle.astro)

Komponen dirender pada awal header situs untuk merender judul situs.
Implementasi bawaan menyertakan logika untuk merender logo yang didefinisikan di konfigurasi Starlight.

#### `Search`

**Komponen bawaan:** [`Search.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Search.astro)

Komponen digunakan untuk merender UI pencarian Starlight.
Implementasi bawaan menyertakan tombol di header dan kode untuk menampilkan modal pencarian ketika diklik dan memuat [UI Pagefind](https://pagefind.app/).

Ketika [`pagefind`](/id/reference/configuration/#pagefind) dinonaktifkan, komponen pencarian bawaan tidak akan dirender.
Namun, jika Anda menimpa `Search`, komponen kustom Anda akan selalu dirender meskipun opsi konfigurasi `pagefind` adalah `false`.
Ini mengizinkan Anda untuk menambahkan UI untuk penyedia pencarian alternatif ketika menonaktifkan Pagefind.

#### `SocialIcons`

**Komponen bawaan:** [`SocialIcons.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/SocialIcons.astro)

Komponen dirender di header situs termasuk tautan ikon sosial.
Implementasi bawaan menggunakan opsi [`social`](/id/reference/configuration/#social) di konfigurasi Starlight untuk merender ikon dan tautan.

#### `ThemeSelect`

**Komponen bawaan:** [`ThemeSelect.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/ThemeSelect.astro)

Komponen dirender di header situs yang mengizinkan pengguna untuk memilih skema warna favorit mereka.

#### `LanguageSelect`

**Komponen bawaan:** [`LanguageSelect.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/LanguageSelect.astro)

Komponen dirender di header situs yang mengizinkan pengguna untuk beralih ke bahasa yang berbeda.

---

### Sidebar Global

Sidebar global Starlight menyertakan navigasi situs utama.
Pada viewport kecil ini disembunyikan di belakang menu tarik turun.

#### `Sidebar`

**Komponen bawaan:** [`Sidebar.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Sidebar.astro)

Komponen dirender sebelum konten halaman yang berisi navigasi global.
Implementasi bawaan menampilkan sebagai sidebar pada viewport yang cukup besar dan di dalam menu tarik turun pada viewport kecil (seluler).
Itu juga merender [`<MobileMenuFooter />`](#mobilemenufooter) untuk menampilkan item tambahan di dalam menu seluler.

#### `MobileMenuFooter`

**Komponen bawaan:** [`MobileMenuFooter.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MobileMenuFooter.astro)

Komponen dirender di bawah menu tarik turun seluler.
Implementasi bawaan merender [`<ThemeSelect />`](#themeselect) dan [`<LanguageSelect />`](#languageselect).

---

### Sidebar Halaman

Sidebar halaman Starlight bertanggung jawab untuk menampilkan daftar isi yang menguraikan subjudul halaman saat ini.
Pada viewport kecil ini diciutkan menjadi menu tarik turun yang menempel.

#### `PageSidebar`

**Komponen bawaan:** [`PageSidebar.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/PageSidebar.astro)

Komponen dirender sebelum konten halaman utama untuk menampilkan daftar isi.
Implementasi bawaan merender [`<TableOfContents />`](#tableofcontents) dan [`<MobileTableOfContents />`](#mobiletableofcontents).

#### `TableOfContents`

**Komponen bawaan:** [`TableOfContents.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/TableOfContents.astro)

Komponen yang merender daftar isi halaman saat ini pada viewport yang lebih lebar.

#### `MobileTableOfContents`

**Komponen bawaan:** [`MobileTableOfContents.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MobileTableOfContents.astro)

Komponen yang merender daftar isi halaman saat ini pada viewport kecil (seluler).

---

### Konten

Komponen ini dirender di kolom utama konten halaman.

#### `Banner`

**Komponen bawaan:** [`Banner.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Banner.astro)

Komponen spanduk dirender di atas setiap halaman.
Implementasi bawaan menggunakan nilai _frontmatter_ [`banner`](/id/reference/frontmatter/#banner) untuk memutuskan apakah akan dirender atau tidak.

#### `ContentPanel`

**Komponen bawaan:** [`ContentPanel.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/ContentPanel.astro)

Komponen tata letak digunakan untuk membungkus bagian kolom konten utama.

#### `PageTitle`

**Komponen bawaan:** [`PageTitle.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/PageTitle.astro)

Komponen berisi elemen `<h1>` untuk halaman saat ini.

Implementasi harus memastikan mereka mengatur `id="_top"` pada elemen `<h1>` seperti di implementasi bawaan.

#### `DraftContentNotice`

**Komponen bawaan:** [`DraftContentNotice.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/DraftContentNotice.astro)

Pemberitahuan ditampilkan ke pengguna selama pengembangan ketika halaman saat ini ditandai sebagai draf.

#### `FallbackContentNotice`

**Komponen bawaan:** [`FallbackContentNotice.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/FallbackContentNotice.astro)

Pemberitahuan ditampilkan ke pengguna pada halaman di mana terjemahan untuk bahasa saat ini tidak tersedia.
Hanya digunakan pada situs multibahasa.

#### `Hero`

**Komponen bawaan:** [`Hero.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Hero.astro)

Komponen dirender di atas halaman ketika [`hero`](/id/reference/frontmatter/#hero) diatur di _frontmatter_.
Implementasi bawaan menampilkan judul besar, tagline, dan tautan panggilan tindakan bersama gambar opsional.

#### `MarkdownContent`

**Komponen bawaan:** [`MarkdownContent.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MarkdownContent.astro)

Komponen dirender di sekitar setiap konten utama halaman.
Implementasi bawaan menyiapkan gaya dasar untuk diterapkan ke konten Markdown.

Gaya konten Markdown juga dipaparkan di `@astrojs/starlight/style/markdown.css` dan dicakup ke kelas CSS `.sl-markdown-content`.

---

### Footer

Komponen ini dirender di bawah kolom utama konten halaman.

#### `Footer`

**Komponen bawaan:** [`Footer.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Footer.astro)

Komponen footer ditampilkan di bawah setiap halaman.
Implementasi bawaan menampilkan [`<LastUpdated />`](#lastupdated), [`<Pagination />`](#pagination), dan [`<EditLink />`](#editlink).

#### `LastUpdated`

**Komponen bawaan:** [`LastUpdated.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/LastUpdated.astro)

Komponen dirender di footer halaman untuk menampilkan tanggal terakhir diperbarui.

#### `EditLink`

**Komponen bawaan:** [`EditLink.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/EditLink.astro)

Komponen dirender di footer halaman untuk menampilkan tautan ke mana halaman bisa disunting.

#### `Pagination`

**Komponen bawaan:** [`Pagination.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Pagination.astro)

Komponen dirender di footer halaman untuk menampilkan panah navigasi antara halaman sebelumnya/selanjutnya.
