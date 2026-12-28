---
title: Referensi Pengaya
description: Ikhtisar dari API pengaya Starlight.
tableOfContents:
  maxHeadingLevel: 4
---

Pengaya Starlight bisa menyesuaikan konfigurasi, UI, dan perilaku Starlight, dan sangat mudah juga untuk dibagikan dan digunakan kembali.
Halaman referensi ini mendokumentasikan API yang telah diakses pengaya.

Pelajari lebih lanjut tentang menggunakan pengaya Starlight di [Referensi Konfigurasi](/id/reference/configuration/#plugins) atau kunjungi [pameran pengaya](/id/resources/plugins/#pengaya) untuk melihat cantuman pengaya yang tersedia.

## Referensi API Cepat

Pengaya Starlight memiliki bentuk berikut.
Lihat di bawah untuk rincian dari properti dan parameter hook berbeda.

<!-- prettier-ignore-start -->
```ts
interface StarlightPlugin {
  name: string;
  hooks: {
    'i18n:setup'?: (options: {
      injectTranslations: (
        translations: Record<string, Record<string, string>>
      ) => void;
    }) => void | Promise<void>;
    'config:setup': (options: {
      config: StarlightUserConfig;
      updateConfig: (newConfig: StarlightUserConfig) => void;
      addIntegration: (integration: AstroIntegration) => void;
      addRouteMiddleware: (config: { entrypoint: string; order?: 'pre' | 'post' | 'default' }) => void;
      astroConfig: AstroConfig;
      command: 'dev' | 'build' | 'preview';
      isRestart: boolean;
      logger: AstroIntegrationLogger;
      useTranslations: (lang: string) => I18nT;
      absolutePathToLang: (path: string) => string;
    }) => void | Promise<void>;
  };
}
```
<!-- prettier-ignore-end -->

## `name`

**tipe:** `string`

Pengaya harus menyediakan nama unik yang menjelaskannya. Nama digunakan ketika [mencatat pesan](#logger) yang terkait dengan pengaya ini dan mungkin digunakan oleh pengaya lain untuk mendeteksi keberadaan pengaya ini.

## `hooks`

Hook adalah fungsi yang dipanggil Starlight untuk menjalankan kode pengaya pada waktu tertentu.

Untuk mendapatkan tipe argumen hook, gunakan tipe utilitas `HookParameters` dan teruskan nama hook.
Dalam contoh berikut, parameter `options` diketik untuk mencocokkan dengan argumen yang diteruskan ke hook `config:setup`:

```ts
import type { HookParameters } from '@astrojs/starlight/types';

function configSetup(options: HookParameters<'config:setup'>) {
  options.useTranslations('en');
}
```

### `i18n:setup`

Fungsi penyiapan internasionalisasi pengaya dipanggil ketika Starlight diinisialisasi.
Hook `i18n:setup` bisa digunakan untuk menginjeksi string terjemahan sehingga pengaya bisa mendukung bahasa yang berbeda.
Terjemahan ini akan tersedia melalui [`useTranslations()`](#usetranslations) di hook `config:setup` dan di komponen UI melalui [`Astro.locals.t()`](/id/guides/i18n/#using-ui-translations).

Hook `i18n:setup` dipanggil dengan opsi berikut:

#### `injectTranslations`

**tipe:** `(translations: Record<string, Record<string, string>>) => void`

Fungsi _callback_ untuk menambahkan atau memperbarui string terjemahan yang digunakan di [API lokalisasi](/id/guides/i18n/#using-ui-translations) Starlight.

Dalam contoh berikut, pengaya menginjeksi `myPlugin.doThing` untuk bahasa `en` dan `fr`:

```ts {6-13} /(injectTranslations)[^(]/
// plugin.ts
export default {
  name: 'plugin-with-translations',
  hooks: {
    'i18n:setup'({ injectTranslations }) {
      injectTranslations({
        en: {
          'myPlugin.doThing': 'Do the thing',
        },
        fr: {
          'myPlugin.doThing': 'Faire le truc',
        },
      });
    },
  },
};
```

Untuk menggunakan terjemahan terinjeksi di UI pengaya Anda, ikuti [panduan “Menggunakan terjemahan UI”](/id/guides/i18n/#using-ui-translations).
Jika Anda perlu menggunakan string UI dalam konteks hook [`config:setup`](#configsetup) dari pengaya Anda, Anda bisa menggunakan _callback_ [`useTranslations()`](#usetranslations).

Tipe untuk string terjemahan terinjeksi pengaya dihasilkan secara otomatis di proyek pengguna, tetapi belum tersedia ketika bekerja di basis kode pengaya Anda.
Untuk mengetik objek `locals.t` dalam konteks dari pengaya Anda, deklarasikan ruang nama global berikut di berkas deklarasi TypeScript:

```ts
// env.d.ts
declare namespace App {
  type StarlightLocals = import('@astrojs/starlight').StarlightLocals;
  // Definisikan objek `locals.t` dalam konteks pengaya.
  interface Locals extends StarlightLocals {}
}

declare namespace StarlightApp {
  // Definisikan terjemahan pengaya tambahan di antarmuka `I18n`.
  interface I18n {
    'myPlugin.doThing': string;
  }
}
```

Anda juga bisa mengimplementasikan antarmuka `StarlightApp.I18n` dari berkas sumber jika Anda memiliki objek yang berisi terjemahan Anda.

Contohnya, diberikan berkas sumber berikut:

```ts title="ui-strings.ts"
export const UIStrings = {
  en: { 'myPlugin.doThing': 'Do the thing' },
  fr: { 'myPlugin.doThing': 'Faire le truc' },
};
```

Deklarasi berikut akan mengimplementasikan tipe dari kunci bahasa Inggris di berkas sumber:

```ts title="env.d.ts"
declare namespace StarlightApp {
  type UIStrings = typeof import('./ui-strings').UIStrings.en;
  interface I18n extends UIStrings {}
}
```

### `config:setup`

Fungsi penyiapan konfigurasi pengaya dipanggil ketika Starlight diinisialisasi (selama hook integrasi [`astro:config:setup`](https://docs.astro.build/en/reference/integrations-reference/#astroconfigsetup)).
Hook `config:setup` bisa digunakan untuk memperbarui konfigurasi Starlight atau menambahkan integrasi Astro.

Hook ini dipanggil dengan opsi berikut:

#### `config`

**tipe:** `StarlightUserConfig`

Salinan hanya baca dari [konfigurasi Starlight](/id/reference/configuration/) yang diberikan oleh pengguna.
Konfigurasi ini mungkin telah diperbarui oleh pengaya lain yang dikonfigurasikan sebelum yang saat ini.

#### `updateConfig`

**tipe:** `(newConfig: StarlightUserConfig) => void`

Fungsi _callback_ untuk memperbarui [konfigurasi Starlight](/id/reference/configuration/) yang diberikan oleh pengguna.
Sediakan kunci konfigurasi tingkat root yang Anda inginkan untuk menimpa.
Untuk memperbarui nilai konfigurasi bersarang, Anda harus menyediakan seluruh objek bersarang.

Untuk meluaskan opsi konfigurasi yang ada tanpa menimpanya, sebarkan nilai yang ada ke dalam nilai baru Anda.
Dalam contoh berikut, akun media [`social`](/id/reference/configuration/#social) baru ditambahkan ke konfigurasi yang ada dengan menyebarkan `config.social` ke dalam array `social`:

```ts {6-15}
// plugin.ts
export default {
  name: 'add-twitter-plugin',
  hooks: {
    'config:setup'({ config, updateConfig }) {
      updateConfig({
        social: [
          ...(config.social ?? []),
          {
            icon: 'twitter',
            label: 'Twitter',
            href: 'https://twitter.com/astrodotbuild',
          },
        ],
      });
    },
  },
};
```

#### `addIntegration`

**tipe:** `(integration: AstroIntegration) => void`

Fungsi _callback_ untuk menambahkan [integrasi Astro](https://docs.astro.build/en/reference/integrations-reference/) yang diperlukan oleh pengaya.

Dalam contoh berikut, pertama, pengaya memeriksa jika [integrasi React Astro](https://docs.astro.build/en/guides/integrations-guide/react/) dikonfigurasikan dan, jika tidak, menggunakan `addIntegration()` untuk menambahkannya:

```ts {14} "addIntegration,"
// plugin.ts
import react from '@astrojs/react';

export default {
  name: 'plugin-using-react',
  hooks: {
    'config:setup'({ addIntegration, astroConfig }) {
      const isReactLoaded = astroConfig.integrations.find(
        ({ name }) => name === '@astrojs/react'
      );

      // Hanya tambahkan integrasi React jika belum dimuat.
      if (!isReactLoaded) {
        addIntegration(react());
      }
    },
  },
};
```

#### `addRouteMiddleware`

**tipe:** `(config: { entrypoint: string; order?: 'pre' | 'post' | 'default' }) => void`

Fungsi _callback_ untuk menambahkan [penanganan middleware route](/id/guides/route-data/) ke situs.

Properti `entrypoint` harus berupa penentu modul untuk berkas middleware pengaya Anda yang mengekspor penanganan `onRequest`.

Dalam contoh berikut, pengaya yang dipublikasikan sebagai `@example/starlight-plugin` menambahkan middleware rute menggunakan penentu modul npm:

```js {6-9}
// plugin.ts
export default {
  name: '@example/starlight-plugin',
  hooks: {
    'config:setup'({ addRouteMiddleware }) {
      addRouteMiddleware({
        entrypoint: '@example/starlight-plugin/route-middleware',
      });
    },
  },
};
```

##### Mengontrol urutan eksekusi

Secara bawaan, middleware pengaya berjalan sesuai urutan pengaya yang ditambahkan.

Gunakan properti `order` opsional jika Anda memerlukan lebih kontrol ketika middleware Anda berjalan.
Atur `order: "pre"` untuk menjalankan sebelum middleware pengguna.
Atur `order: "post"` untuk menjalankan setelah semua middleware lain.

Jika dua pengaya menambahkan middleware dengan nilai `order` yang sama, pengaya pertama yang ditambahkan akan dijalankan terlebih dahulu.

#### `astroConfig`

**tipe:** `AstroConfig`

Salinan hanya baca dari [konfigurasi Astro](https://docs.astro.build/en/reference/configuration-reference/) yang diberikan oleh pengguna.

#### `command`

**tipe:** `'dev' | 'build' | 'preview'`

Perintah yang digunakan untuk menjalankan Starlight:

- `dev` — Proyek dieksekusikan dengan `astro dev`
- `build` — Proyek dieksekusikan dengan `astro build`
- `preview` — Proyek dieksekusikan dengan `astro preview`

#### `isRestart`

**tipe:** `boolean`

`false` ketika server dev dimulai, `true` ketika muatan ulang dipicu.
Alasan umum untuk pemulaian ulang menyertakan pengguna yang menyunting `astro.config.mjs` mereka ketika server dev berjalan.

#### `logger`

**tipe:** `AstroIntegrationLogger`

Instansi dari [pencatat integrasi Astro](https://docs.astro.build/en/reference/integrations-reference/#astrointegrationlogger) yang bisa Anda gunakan untuk menulis log.
Semua pesan yang dicatat akan diawali dengan nama pengaya.

```ts {6}
// plugin.ts
export default {
  name: 'long-process-plugin',
  hooks: {
    'config:setup'({ logger }) {
      logger.info('Memulai proses yang panjang…');
      // Proses yang panjang…
    },
  },
};
```

Contoh di atas akan mencatat pesan yang menyertakan pesan info yang disediakan:

```shell
[long-process-plugin] Memulai proses yang panjang…
```

#### `useTranslations`

**tipe:** `(lang: string) => I18nT`

Panggil `useTranslations()` dengan tag bahasa BCP-47 untuk menghasilkan fungsi utilitas yang menyediakan akses ke string UI untuk bahasa itu.
`useTranslations()` mengembalikan yang setara dengan API `Astro.locals.t()` yang tersedia di komponen Astro.
Untuk mempelajari lebih lanjut tentang API yang tersedia, lihat panduan [“Menggunakan terjemahan UI”](/id/guides/i18n/#using-ui-translations).

```ts {6}
// plugin.ts
export default {
  name: 'plugin-use-translations',
  hooks: {
    'config:setup'({ useTranslations, logger }) {
      const t = useTranslations('zh-CN');
      logger.info(t('builtWithStarlight.label'));
    },
  },
};
```

Contoh di atas akan mencatat pesan yang menyertakan string UI bawaan untuk bahasa Tiongkok Sederhana:

```shell
[plugin-use-translations] 基于 Starlight 构建
```

#### `absolutePathToLang`

**tipe:** `(path: string) => string`

Panggil `absolutePathToLang()` dengan jalur berkas absolut untuk mendapatkan bahasa untuk berkas itu.

Ini bisa sangat berguna ketika menambahkan [pengaya remark atau rehype](https://docs.astro.build/en/guides/markdown-content/#markdown-processor-plugins) untuk memproses berkas Markdown atau MDX.
[Format berkas virtual](https://github.com/vfile/vfile) yang digunakan oleh pengaya ini menyertakan [jalur absolut](https://github.com/vfile/vfile#filepath) dari berkas yang sedang diproses, yang bisa digunakan dengan `absolutePathToLang()` untuk menentukan bahasa dari berkas.
Bahasa yang dikembalikan bisa digunakan dengan pembantu [`useTranslations()`](#usetranslations) untuk mendapatkan string UI untuk bahasa itu.

Contohnya, diberikan konfigurasi Starlight berikut:

```js
starlight({
  title: 'My Docs',
  defaultLocale: 'en',
  locales: {
    // Dokumen bahasa Inggris di `src/content/docs/en/`
    en: { label: 'English' },
    // Dokumen bahasa Prancis di `src/content/docs/fr/`
    fr: { label: 'Français', lang: 'fr' },
  },
});
```

Pengaya bisa menentukan bahasa dari berkas menggunakan jalur absolut:

```ts {6-8} /fr/
// plugin.ts
export default {
  name: 'plugin-use-translations',
  hooks: {
    'config:setup'({ absolutePathToLang, useTranslations, logger }) {
      const lang = absolutePathToLang(
        '/jalur/absolut/ke/proyek/src/content/docs/fr/index.mdx'
      );
      const t = useTranslations(lang);
      logger.info(t('aside.tip'));
    },
  },
};
```

Contoh di atas akan mencatat pesan yang menyertakan string UI bawaan untuk bahasa Prancis:

```shell
[plugin-use-translations] Astuce
```
