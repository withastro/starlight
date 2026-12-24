---
title: Referensi Frontmatter
description: Ikhtisar dari kolom frontmatter bawaan yang didukung Starlight.
---

Anda bisa menyesuaikan halaman Markdown dan MDX individu di Starlight dengan mengatur nilai di _frontmatter_ mereka. Contohnya, halaman reguler mungkin mengatur kolom `title` dan `description`:

```md {3-4}
---
# src/content/docs/example.md
title: Tentang proyek ini
description: Pelajari lebih lanjut tentang proyek yang saya kerjakan.
---

Selamat datang di halaman tentang!
```

## Kolom _frontmatter_

### `title` (diperlukan)

**tipe:** `string`

Anda harus menyediakan judul untuk setiap halaman. Ini akan ditampilkan di bagian atas halaman, di tab peramban, dan di metadata halaman.

### `description`

**tipe:** `string`

Deskripsi halaman digunakan untuk metadata halaman dan akan diambil oleh mesin pencarian dan di pratinjau media sosial.

### `slug`

**tipe**: `string`

Timpa slug halaman. Lihat [“Mendefinisikan ID kustom”](https://docs.astro.build/en/guides/content-collections/#defining-custom-ids) di dokumentasi Astro untuk rincian lebih lanjut.

### `editUrl`

**tipe:** `string | boolean`

Menimpa [konfigurasi `editLink` global](/id/reference/configuration/#editlink). Atur ke `false` untuk menonaktifkan tautan “Sunting halaman” untuk halaman tertentu atau sediakan URL alternatif di mana konten halaman ini bisa disunting.

### `head`

**tipe:** [`HeadConfig[]`](/id/reference/configuration/#headconfig)

Anda bisa menambahkan tag tambahan ke `<head>` halaman Anda menggunakan kolom _frontmatter_ `head`. Ini artinya Anda bisa menambahkan gaya kustom, metadata atau tag lain ke halaman tunggal. Sama dengan [opsi `head` global](/id/reference/configuration/#head).

```md
---
# src/content/docs/example.md
title: Tentang kami
head:
  # Gunakan tag <title> kustom
  - tag: title
    content: Title tentang kustom
---
```

### `tableOfContents`

**tipe:** `false | { minHeadingLevel?: number; maxHeadingLevel?: number; }`

Menimpa [konfigurasi `tableOfContents` global](/id/reference/configuration/#tableofcontents).
Sesuaikan tingkat judul untuk disertakan atau atur ke `false` untuk menyembunyikan daftar isi pada halaman ini.

```md
---
# src/content/docs/example.md
title: Halaman dengan hanya H2 di daftar isi
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---
```

```md
---
# src/content/docs/example.md
title: Halaman tanpa daftar isi
tableOfContents: false
---
```

### `template`

**tipe:** `'doc' | 'splash'`  
**bawaan:** `'doc'`

Atur templat tata letak untuk halaman ini.
Halaman menggunakan tata letak `'doc'` secara bawaan.
Atur ke `'splash'` untuk menggunakan tata letak yang lebih lebar tanpa sidebar yang didesain untuk halaman utama.

### `hero`

**tipe:** [`HeroConfig`](#heroconfig)

Tambahkan komponen hero ke atas halaman ini. Bekerja lebih baik dengan `template: splash`.

Contohnya, konfigurasi ini menampilkan beberapa opsi umum, termasuk memuat gambar dari repositori Anda.

```md
---
# src/content/docs/example.md
title: Halaman Beranda Saya
template: splash
hero:
  title: 'Proyek Saya: Stellar Stuff Sooner'
  tagline: Bawa barang Anda ke bulan dan kembali dalam sekejap.
  image:
    alt: Logo berwarna yang berkilauan dan cerah
    file: ~/assets/logo.png
  actions:
    - text: Beritahu saya lebih lanjut
      link: /getting-started/
      icon: right-arrow
    - text: Lihat di GitHub
      link: https://github.com/astronaut/my-project
      icon: external
      variant: minimal
      attrs:
        rel: me
---
```

Anda bisa menampilkan versi dari gambar hero yang berbeda dalam mode terang dan gelap.

```md
---
# src/content/docs/example.md
hero:
  image:
    alt: Logo berwarna yang berkilauan dan cerah
    dark: ~/assets/logo-dark.png
    light: ~/assets/logo-light.png
---
```

#### `HeroConfig`

```ts
interface HeroConfig {
  title?: string;
  tagline?: string;
  image?:
    | {
        // Jalur relatif ke gambar di repositori Anda.
        file: string;
        // Teks alt untuk membuat gambar bisa diakses ke teknologi bantuan.
        alt?: string;
      }
    | {
        // Jalur relatif ke gambar di repositori Anda yang digunakan untuk mode gelap.
        dark: string;
        // Jalur relatif ke gambar di repositori Anda yang digunakan untuk mode terang.
        light: string;
        // Teks alt untuk membuat gambar bisa diakses ke teknologi bantuan.
        alt?: string;
      }
    | {
        // HTML mentah yang digunakan di slot gambar.
        // Bisa berupa tag `<img>` kustom atau `<svg>` inline.
        html: string;
      };
  actions?: Array<{
    text: string;
    link: string;
    variant?: 'primary' | 'secondary' | 'minimal';
    icon?: string;
    attrs?: Record<string, string | number | boolean>;
  }>;
}
```

### `banner`

**tipe:** `{ content: string }`

Menampilkan spanduk pengumuman di atas halaman ini.

Nilai `content` bisa menyertakan HTML untuk tautan atau konten lain.
Contohnya, halaman ini menampilkan spanduk yang menyertakan tautan ke `example.com`.

```md
---
# src/content/docs/example.md
title: Halaman dengan spanduk
banner:
  content: |
    Barusan kami luncurkan sesuatu yang keren!
    <a href="https://example.com">Cek yuk</a>
---
```

### `lastUpdated`

**tipe:** `Date | boolean`

Menimpa [opsi `lastUpdated` global](/id/reference/configuration/#lastupdated). Jika tanggal ditentukan, itu harus berupa [timestamp YAML](https://yaml.org/type/timestamp.html) yang valid dan akan menimpa tanggal yang disimpan di riwayat Git untuk halaman ini.

```md
---
# src/content/docs/example.md
title: Halaman dengan tanggal terakhir diperbarui kustom
lastUpdated: 2022-08-09
---
```

### `prev`

**tipe:** `boolean | string | { link?: string; label?: string }`

Menimpa [opsi `pagination` global](/id/reference/configuration/#pagination). Jika string ditentukan, teks tautan yang dihasilkan akan digantikan dan jika objek ditentukan, kedua tautan dan teks akan ditimpa.

```md
---
# src/content/docs/example.md
# Sembunyikan tautan halaman sebelumnya
prev: false
---
```

```md
---
# src/content/docs/example.md
# Timpa teks tautan halaman sebelumnya
prev: Lanjutkan tutorial
---
```

```md
---
# src/content/docs/example.md
# Timpa kedua tautan dan teks halaman sebelumnya
prev:
  link: /halaman-tidak-terkait/
  label: Cek halaman lain ini
---
```

### `next`

**tipe:** `boolean | string | { link?: string; label?: string }`

Sama seperti [`prev`](#prev) tetapi untuk tautan halaman selanjutnya.

```md
---
# src/content/docs/example.md
# Sembunyikan tautan halaman selanjutnya
next: false
---
```

### `pagefind`

**tipe:** `boolean`  
**bawaan:** `true`

Atur apakah halaman ini harus disertakan di indeks pencarian [Pagefind](https://pagefind.app/). Atur ke `false` untuk mengecualikan halaman dari hasil pencarian:

```md
---
# src/content/docs/example.md
# Sembunyikan halaman ini dari indeks pencarian
pagefind: false
---
```

### `draft`

**tipe:** `boolean`  
**bawaan:** `false`

Atur apakah halaman ini harus dipertimbangkan draf dan tidak disertakan di [build produksi](https://docs.astro.build/en/reference/cli-reference/#astro-build). Atur ke `true` untuk menandai halaman sebagai draf dan buat itu hanya terlihat selama pengembangan.

```md
---
# src/content/docs/example.md
# Kecualikan halaman ini dari build produksi
draft: true
---
```

Karena halaman draf tidak disertakan di luaran build, Anda tidak bisa menambahkan halaman draf secara langsung ke konfigurasi sidebar situs Anda menggunakan [slug](/id/guides/sidebar/#internal-links).
Halaman draf di direktori digunakan untuk [tautan sidebar yang dihasilkan otomatis](/id/guides/sidebar/#autogenerated-links) secara otomatis dikecualikan di build produksi.

### `sidebar`

**tipe:** [`SidebarConfig`](#sidebarconfig)

Kontrol bagaimana halaman ini ditampilkan di [sidebar](/id/reference/configuration/#sidebar), ketika menggunakan grup tautan yang dihasilkan otomatis.

#### `SidebarConfig`

```ts
interface SidebarConfig {
  label?: string;
  order?: number;
  hidden?: boolean;
  badge?: string | BadgeConfig;
  attrs?: Record<string, string | number | boolean | undefined>;
}
```

#### `label`

**tipe:** `string`  
**bawaan:** [`title`](#title-diperlukan) halaman

Atur label untuk halaman ini di sidebar ketika ditampilkan dalam grup tautan yang dihasilkan otomatis.

```md
---
# src/content/docs/example.md
title: Tentang proyek ini
sidebar:
  label: Tentang
---
```

#### `order`

**tipe:** `number`

Kontrol urutan halaman ini ketika menyortir grup tautan yang dihasilkan otomatis.
Angka yang lebih rendah akan ditampilkan lebih tinggi di grup tautan.

```md
---
# src/content/docs/example.md
title: Halaman yang ditampilkan lebih dahulu
sidebar:
  order: 1
---
```

#### `hidden`

**tipe:** `boolean`  
**bawaan:** `false`

Mencegah halaman ini yang disertakan di grup sidebar yang dihasilkan otomatis.

```md
---
# src/content/docs/example.md
title: Halaman yang tersembunyi dari sidebar yang dihasilkan otomatis
sidebar:
  hidden: true
---
```

#### `badge`

**tipe:** <code>string | <a href="/id/reference/configuration/#badgeconfig">BadgeConfig</a></code>

Tambahkan lencana ke halaman di sidebar ketika ditampilkan dalam grup tautan yang dihasilkan otomatis.
Ketika menggunakan string, lencana akan ditampilkan dengan warna aksen bawaan.
Secara opsional, teruskan [objek `BadgeConfig`](/id/reference/configuration/#badgeconfig) dengan kolom `text`, `variant`, dan `class` untuk menyesuaikan lencana.

```md
---
# src/content/docs/example.md
title: Halaman dengan lencana
sidebar:
  # Menggunakan varian bawaan yang cocok dengan warna aksen situs
  badge: New
---
```

```md
---
# src/content/docs/example.md
title: Halaman dengan lencana
sidebar:
  badge:
    text: Eksperimental
    variant: caution
---
```

#### `attrs`

**tipe:** `Record<string, string | number | boolean | undefined>`

Atribut HTML yang ditambahkan ke tautan halaman di sidebar ketika ditampilkan dalam grup tautan yang dihasilkan otomatis.
Jika [`autogenerate.attrs`](/id/guides/sidebar/#custom-html-attributes-for-autogenerated-links) diatur di grup yang dihasilkan otomatis yang termasuk ke halaman ini, atribut _frontmatter_ akan digabungkan dengan atribut grup.

```md
---
# src/content/docs/example.md
title: Halaman yang membuka di tab baru
sidebar:
  # Membuka halaman di tab baru
  attrs:
    target: _blank
---
```

## Sesuaikan skema _frontmatter_

Skema _frontmatter_ untuk koleksi konten `docs` Starlight dikonfigurasikan di `src/content.config.ts` menggunakan pembantu `docsSchema()`:

```ts {4,7}
// src/content.config.ts
import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};
```

Pelajari lebih lanjut tentang skema koleksi konten di [“Mendefinisikan skema koleksi”](https://docs.astro.build/en/guides/content-collections/#defining-the-collection-schema) di dokumentasi Astro.

`docsSchema()` menerima opsi berikut:

### `extend`

**tipe:** Skema atau fungsi Zod yang mengembalikan skema Zod  
**bawaan:** `z.object({})`

Luaskan skema Starlight dengan kolom tambahan dengan mengatur `extend` di opsi `docsSchema()`.
Nilai harus berupa [skema Zod](https://docs.astro.build/en/guides/content-collections/#defining-datatypes-with-zod).

Pada contoh berikut, kami menyediakan tipe yang lebih ketat untuk `description` untuk membuatnya diperlukan dan menambahkan kolom `category` opsional baru:

```ts {11-16}
// src/content.config.ts
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Buat kolom bawaan diperlukan, bukan opsional.
        description: z.string(),
        // Tambahkan kolom baru ke skema.
        category: z.enum(['tutorial', 'guide', 'reference']).optional(),
      }),
    }),
  }),
};
```

Untuk mengambil manfaat dari [pembantu `image()` Astro](https://docs.astro.build/en/guides/images/#images-in-content-collections), gunakan fungsi yang mengembalikan ekstensi skema Anda:

```ts {11-16}
// src/content.config.ts
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: ({ image }) => {
        return z.object({
          // Tambahkan kolom yang harus diselesaikan menjadi gambar lokal.
          cover: image(),
        });
      },
    }),
  }),
};
```
