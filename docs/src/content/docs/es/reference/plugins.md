---
title: Referencia de los Plugins
description: Una descripción general de la API de plugins de Starlight.
tableOfContents:
  maxHeadingLevel: 4
---

Los plugins de Starlight pueden personalizar la configuración, la UI y el comportamiento, mientras que son fáciles de compartir y reutilizar.
Esta página de referencia documenta la API a la que tienen acceso los plugins.

Aprende más sobre el uso de un plugin de Starlight en la [Referencia de Configuración](/es/reference/configuration/#plugins) o visita la [exhibición de plugins](/es/resources/plugins/#plugins) para ver una lista de los plugins disponibles.

## Referencia rápida de la API

Un plugin de Starlight tiene la siguiente forma.
Consulta a continuación los detalles de las diferentes propiedades y parámetros del hook.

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

**tipo:** `string`

Un plugin debe proporcionar un nombre único que lo describa. El nombre se utiliza cuando se [registran mensajes](#logger) relacionados con este plugin y puede ser utilizado por otros plugins para detectar la presencia de este plugin.

## `hooks`

Los hooks son funciones que Starlight invoca para ejecutar el código de los plugins en momentos concretos.

Para obtener el tipo de los argumentos de un hook, utiliza el tipo de utilidad `HookParameters` y pasa el nombre del hook.
En el siguiente ejemplo, el parámetro `options` se define para que coincida con los argumentos pasados al hook `config:setup`:

```ts
import type { HookParameters } from '@astrojs/starlight/types';

function configSetup(options: HookParameters<'config:setup'>) {
  options.useTranslations('en');
}
```

### `i18n:setup`

Función de configuración de la internacionalización del plugin que se ejecuta al inicializar Starlight.
El hook `i18n:setup` se puede utilizar para insertar cadenas de texto de traducción, de modo que un plugin pueda ser compatible con diferentes configuraciones regionales.
Estas traducciones estarán disponibles a través de [`useTranslations()`](#usetranslations) en el hook `config:setup` y en los componentes de la interfaz de usuario mediante [`Astro.locals.t()`](/es/guides/i18n/#usar-traducciones-de-ui).

El hook `i18n:setup` se invoca con las siguientes opciones:

#### `injectTranslations`

**tipo:** `(translations: Record<string, Record<string, string>>) => void`

Una función callback para añadir o actualizar las cadenas de texto de traducción utilizadas en las [API de localización](/es/guides/i18n/#usar-traducciones-de-ui) de Starlight.

En el siguiente ejemplo, un plugin inyecta traducciones para una cadena de texto de interfaz de usuario personalizada denominada `myPlugin.doThing` para las configuraciones regionales `en` y `fr`:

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

Para utilizar las traducciones inyectadas en la interfaz de usuario de tu plugin, sigue la [guía “Usar traducciones de UI”](/es/guides/i18n/#usar-traducciones-de-ui).
Si necesitas utilizar cadenas de texto de la interfaz de usuario en el contexto del hook [`config:setup`](#configsetup) de tu plugin, puedes utilizar el callback [`useTranslations()`](#usetranslations).

Los tipos de las cadenas de texto de traducción inyectadas por un plugin se generan automáticamente en el proyecto de un usuario, pero todavía no están disponibles cuando se trabaja en el código de tu plugin.
Para tipar el objeto `locals.t` en el contexto de tu plugin, declara los siguientes espacios de nombres globales en un archivo de declaración de TypeScript:

```ts
// env.d.ts
declare namespace App {
  type StarlightLocals = import('@astrojs/starlight').StarlightLocals;
  // Define el objeto `locals.t` en el contexto de un plugin.
  interface Locals extends StarlightLocals {}
}

declare namespace StarlightApp {
  // Define las traducciones adicionales del plugin en la interfaz `I18n`.
  interface I18n {
    'myPlugin.doThing': string;
  }
}
```

También puedes inferir los tipos de la interfaz `StarlightApp.I18n` a partir de un archivo fuente si tienes un objeto que contiene tus traducciones.

Por ejemplo, dado el siguiente archivo fuente:

```ts title="ui-strings.ts"
export const UIStrings = {
  en: { 'myPlugin.doThing': 'Do the thing' },
  fr: { 'myPlugin.doThing': 'Faire le truc' },
};
```

La siguiente declaración inferiría los tipos a partir de las claves en inglés del archivo fuente:

```ts title="env.d.ts"
declare namespace StarlightApp {
  type UIStrings = typeof import('./ui-strings').UIStrings.en;
  interface I18n extends UIStrings {}
}
```

### `config:setup`

Función de configuración del plugin que se invoca cuando se inicializa Starlight (durante el hook de integración [`astro:config:setup`](https://docs.astro.build/es/reference/integrations-reference/#astroconfigsetup)).
El hook `config:setup` se puede utilizar para actualizar la configuración de Starlight o para añadir integraciones de Astro.

Este hook se invoca con las siguientes opciones:

#### `config`

**tipo:** `StarlightUserConfig`

Una copia de solo lectura de la [configuración de Starlight](/es/reference/configuration/) proporcionada por el usuario.
Esta configuración puede haber sido actualizada por otros plugins configurados antes que el actual.

#### `updateConfig`

**tipo:** `(newConfig: StarlightUserConfig) => void`

Una función callback para actualizar la [configuración de Starlight](/es/reference/configuration/) proporcionada por el usuario.
Proporciona las claves de configuración de nivel raíz que quieras sobrescribir.
Para actualizar valores de configuración anidados, debes proporcionar el objeto anidado completo.

Para extender una opción de configuración existente sin sobrescribirla, usa el operador de propagación (spread) con el valor existente dentro de tu nuevo valor.
En el siguiente ejemplo, se añade una nueva cuenta de redes sociales ([`social`](/es/reference/configuration/#social)) a la configuración existente propagando `config.social` dentro del nuevo array `social`:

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

**tipo:** `(integration: AstroIntegration) => void`

Una función callback para añadir una [integración de Astro](https://docs.astro.build/es/reference/integrations-reference/) requerida por el plugin.

En el siguiente ejemplo, el plugin primero comprueba si la [integración de React de Astro](https://docs.astro.build/es/guides/integrations-guide/react/) está configurada y, si no lo está, utiliza `addIntegration()` para añadirla:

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

      // Solo añade la integración de React si no está ya cargada.
      if (!isReactLoaded) {
        addIntegration(react());
      }
    },
  },
};
```

#### `addRouteMiddleware`

**tipo:** `(config: { entrypoint: string; order?: 'pre' | 'post' | 'default' }) => void`

Una función callback para añadir un [manejador de middleware de ruta](/es/guides/route-data/) al sitio.

La propiedad `entrypoint` debe ser un especificador de módulo para el archivo de middleware de tu plugin que exporte un manejador `onRequest`.

En el siguiente ejemplo, un plugin publicado como `@example/starlight-plugin` añade un middleware de ruta utilizando un especificador de módulo de npm:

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

##### Controlar el orden de ejecución

De forma predeterminada, el middleware de los plugins se ejecuta en el orden en que se añaden los plugins.

Utiliza la propiedad opcional `order` si necesitas más control sobre cuándo se ejecuta tu middleware.
Establece `order: "pre"` para que se ejecute antes que el middleware del usuario.
Establece `order: "post"` para que se ejecute después de todos los demás middleware.

Si dos plugins añaden middleware con el mismo valor de `order`, el plugin que se añadió primero se ejecutará primero.

#### `astroConfig`

**tipo:** `AstroConfig`

Una copia de solo lectura de la [configuración de Astro](https://docs.astro.build/es/reference/configuration-reference/) proporcionada por el usuario.

#### `command`

**tipo:** `'dev' | 'build' | 'preview'`

El comando utilizado para ejecutar Starlight:

- `dev` — El proyecto se ejecuta con `astro dev`
- `build` — El proyecto se ejecuta con `astro build`
- `preview` — El proyecto se ejecuta con `astro preview`

#### `isRestart`

**tipo:** `boolean`

`false` cuando se inicia el servidor de desarrollo, `true` cuando se desencadena una recarga.
Entre los motivos habituales de un reinicio está que un usuario edite su `astro.config.mjs` mientras el servidor de desarrollo está en ejecución.

#### `logger`

**tipo:** `AstroIntegrationLogger`

Una instancia del [logger de integraciones de Astro](https://docs.astro.build/es/reference/integrations-reference/#astrointegrationlogger) que puedes utilizar para escribir registros.
Todos los mensajes registrados llevarán como prefijo el nombre del plugin.

```ts {6}
// plugin.ts
export default {
  name: 'long-process-plugin',
  hooks: {
    'config:setup'({ logger }) {
      logger.info('Iniciando un proceso largo…');
      // Algún proceso largo…
    },
  },
};
```

El ejemplo anterior registrará un mensaje que incluye el mensaje informativo proporcionado:

```shell
[long-process-plugin] Starting long process…
```

#### `useTranslations`

**tipo:** `(lang: string) => I18nT`

Llama a `useTranslations()` con una etiqueta de idioma BCP-47 para generar una función de utilidad que proporciona acceso a las cadenas de texto de la interfaz de usuario para ese idioma.
`useTranslations()` devuelve el equivalente de la API `Astro.locals.t()` que está disponible en los componentes de Astro.
Para obtener más información sobre las API disponibles, consulta la guía [“Usar traducciones de UI”](/es/guides/i18n/#usar-traducciones-de-ui).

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

El ejemplo anterior registrará un mensaje que incluye una cadena de texto de interfaz de usuario integrada para el idioma chino simplificado:

```shell
[plugin-use-translations] 基于 Starlight 构建
```

#### `absolutePathToLang`

**tipo:** `(path: string) => string`

Llama a `absolutePathToLang()` con una ruta de archivo absoluta para obtener el idioma de ese archivo.

<!-- TODO: cambiar enlace cuando la página de los docs esté traducida -->

Esto puede ser especialmente útil al añadir [plugins de remark o rehype](https://docs.astro.build/es/guides/markdown-content/#markdown-processor-plugins) para procesar archivos Markdown o MDX.
El [formato de archivo virtual](https://github.com/vfile/vfile) utilizado por estos plugins incluye la [ruta absoluta](https://github.com/vfile/vfile#filepath) del archivo que se está procesando, que se puede utilizar con `absolutePathToLang()` para determinar el idioma del archivo.
El idioma devuelto se puede utilizar con el helper [`useTranslations()`](#usetranslations) para obtener las cadenas de texto de la interfaz de usuario para ese idioma.

Por ejemplo, dada la siguiente configuración de Starlight:

```js
starlight({
  title: 'My Docs',
  defaultLocale: 'en',
  locales: {
    // Documentación en inglés en `src/content/docs/en/`
    en: { label: 'English' },
    // Documentación en francés en `src/content/docs/fr/`
    fr: { label: 'Français', lang: 'fr' },
  },
});
```

Un plugin puede determinar el idioma de un archivo utilizando su ruta absoluta:

```ts {6-8} /fr/
// plugin.ts
export default {
  name: 'plugin-use-translations',
  hooks: {
    'config:setup'({ absolutePathToLang, useTranslations, logger }) {
      const lang = absolutePathToLang(
        '/absolute/path/to/project/src/content/docs/fr/index.mdx'
      );
      const t = useTranslations(lang);
      logger.info(t('aside.tip'));
    },
  },
};
```

El ejemplo anterior registrará un mensaje que incluye una cadena de texto de interfaz de usuario integrada para el idioma francés:

```shell
[plugin-use-translations] Astuce
```
