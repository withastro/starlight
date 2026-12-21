---
title: Referencia de Personalización de Componentes
description: Una descripción general de los componentes y props de componentes compatibles con los reemplazos de Starlight.
tableOfContents:
  maxHeadingLevel: 4
---

Puedes reemplazar los componentes integrados de Starlight proporcionando rutas a los componentes de reemplazo en la opción de configuración [`components`](/es/reference/configuration/#components) de Starlight.
Esta página enumera todos los componentes disponibles para reemplazar y enlaza a sus implementaciones predeterminadas en GitHub.

Aprende más en la [Guía para Personalizar Componentes](/es/guides/overriding-components/).

## Componentes

### Head

Estos componentes se renderizan dentro del elemento `<head>` de cada página.
Solo deben incluir [elementos permitidos dentro de `<head>`](https://developer.mozilla.org/es/docs/Web/HTML/Element/head#véase_también).

#### `Head`

**Componente por defecto:** [`Head.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Head.astro)

Componente renderizado dentro del elemento `<head>` de cada página.

Reemplaza este componente como último recurso.
Si es posible, prefiere la opción de configuración [`head`](/es/reference/configuration/#head), el campo de frontmatter [`head`](/es/reference/frontmatter/#head) o un [middleware de datos de ruta](/es/guides/route-data/#personalización-de-los-datos-de-ruta) para personalizar los datos de ruta renderizados por el componente por defecto.

#### `ThemeProvider`

**Componente por defecto:** [`ThemeProvider.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/ThemeProvider.astro)

Componente renderizado dentro de `<head>` que configura el soporte de tema claro/oscuro.
La implementación predeterminada incluye un script en línea que establece el tema cuando se carga la página.

---

### Accesibilidad

#### `SkipLink`

**Componente por defecto:** [`SkipLink.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/SkipLink.astro)

Componente renderizado como el primer elemento dentro de `<body>` que enlaza al contenido principal de la página para la accesibilidad.
La implementación predeterminada está oculta hasta que un usuario la enfoca al presionar la tecla de tabulación con su teclado.

---

### Plantilla

Estos componentes son responsables de la ubicación de los componentes de Starlight y de la gestión de las vistas en diferentes tamaños de pantalla.
Reemplazar estos componentes conlleva una complejidad significativa.
Cuando sea posible, es preferible reemplazar un componente de nivel inferior.

#### `PageFrame`

**Componente por defecto:** [`PageFrame.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/PageFrame.astro)  
**Slots con nombre:** `header`, `sidebar`

Componente plantilla que envuelve la mayor parte del contenido de la página.
La implementación predeterminada configura la plantilla header–sidebar–main e incluye los slots con nombre `header` y `sidebar` junto con un slot predeterminado para el contenido principal.
También renderiza [`<MobileMenuToggle />`](#mobilemenutoggle) para alternar la navegación de la barra lateral en pantallas estrechas (móviles).

#### `MobileMenuToggle`

**Componente por defecto:** [`MobileMenuToggle.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MobileMenuToggle.astro)

Componente renderizado dentro de [`<PageFrame>`](#pageframe) que es responsable de alternar la navegación de la barra lateral en pantallas estrechas (móviles).

#### `TwoColumnContent`

**Componente por defecto:** [`TwoColumnContent.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/TwoColumnContent.astro)  
**Slot con nombre:** `right-sidebar`

Componente plantilla que envuelve la columna de contenido principal y la barra lateral derecha (tabla de contenidos).
La implementación predeterminada maneja el cambio entre un diseño de una sola columna en pantallas estrechas y un diseño de dos columnas en pantallas más grandes.

---

### Header

Estos componentes renderizan la barra de navegación superior de Starlight.

#### `Header`

**Componente por defecto:** [`Header.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Header.astro)

Componente de encabezado que se muestra en la parte superior de cada página.
La implementación predeterminada muestra [`<SiteTitle />`](#sitetitle), [`<Search />`](#search), [`<SocialIcons />`](#socialicons), [`<ThemeSelect />`](#themeselect) y [`<LanguageSelect />`](#languageselect).

#### `SiteTitle`

**Componente por defecto:** [`SiteTitle.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/SiteTitle.astro)

Componente renderizado al comienzo del encabezado para renderizar el título del sitio.
La implementación predeterminada incluye lógica para renderizar logotipos definidos en la configuración de Starlight.

#### `Search`

**Componente por defecto:** [`Search.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Search.astro)

Componente utilizado para renderizar la UI de búsqueda de Starlight.
La implementación predeterminada incluye el botón en el encabezado y el código para mostrar un modal de búsqueda cuando se hace clic y cargar la [UI de Pagefind](https://pagefind.app/).

Cuando [`pagefind`](/es/reference/configuration/#pagefind) está deshabilitado, el componente de búsqueda predeterminado no se renderizará.
Sin embargo, si reemplazas `Search`, tu componente personalizado siempre se renderizará incluso si la opción de configuración `pagefind` es `false`.
Esto te permite agregar una interfaz de usuario para proveedores de búsqueda alternativos cuando se deshabilita Pagefind.

#### `SocialIcons`

**Componente por defecto:** [`SocialIcons.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/SocialIcons.astro)

Componente renderizado en el encabezado del sitio que incluye enlaces de iconos sociales.
La implementación predeterminada utiliza la opción [`social`](/es/reference/configuration/#social) en la configuración de Starlight para renderizar iconos y enlaces.

#### `ThemeSelect`

**Componente por defecto:** [`ThemeSelect.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/ThemeSelect.astro)

Componente renderizado en el encabezado del sitio que permite a los usuarios seleccionar su esquema de color preferido.

#### `LanguageSelect`

**Componente por defecto:** [`LanguageSelect.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/LanguageSelect.astro)

Componente renderizado en el encabezado del sitio que permite a los usuarios cambiar a un idioma diferente.

---

### Barra lateral global

La barra lateral global de Starlight incluye la navegación principal del sitio.
En pantallas estrechas esto está oculto detrás de un menú desplegable.

#### `Sidebar`

**Componente por defecto:** [`Sidebar.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Sidebar.astro)

Componente renderizado antes del contenido de la página que contiene la navegación global.
La implementación predeterminada se muestra como una barra lateral en pantallas lo suficientemente anchas y dentro de un menú desplegable en pantallas estrechas (móviles).
También renderiza [`<MobileMenuFooter />`](#mobilemenufooter) para mostrar elementos adicionales dentro del menú móvil.

#### `MobileMenuFooter`

**Componente por defecto:** [`MobileMenuFooter.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MobileMenuFooter.astro)

Componente renderizado en la parte inferior del menú desplegable móvil.
La implementación predeterminada renderiza [`<ThemeSelect />`](#themeselect) y [`<LanguageSelect />`](#languageselect).

---

### Barra lateral de la página

La barra lateral de la página de Starlight es responsable de mostrar una tabla de contenidos que describe los subtítulos de la página actual.
En pantallas estrechas esto se colapsa en un menú desplegable fijado.

#### `PageSidebar`

**Componente por defecto:** [`PageSidebar.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/PageSidebar.astro)

Componente renderizado antes del contenido principal de la página para mostrar una tabla de contenidos.
La implementación predeterminada renderiza [`<TableOfContents />`](#tableofcontents) y [`<MobileTableOfContents />`](#mobiletableofcontents).

#### `TableOfContents`

**Componente por defecto:** [`TableOfContents.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/TableOfContents.astro)

Componente que renderiza la tabla de contenidos de la página actual en pantallas más anchas.

#### `MobileTableOfContents`

**Componente por defecto:** [`MobileTableOfContents.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MobileTableOfContents.astro)

Componente que renderiza la tabla de contenidos de la página actual en pantallas más estrechas (móviles).

---

### Contenido

Estos componentes se renderizan en la columna principal del contenido de la página.

#### `Banner`

**Componente por defecto:** [`Banner.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Banner.astro)

Componente Banner renderizado en la parte superior de cada página.
La implementación predeterminada usa el valor de frontmatter [`banner`](/es/reference/frontmatter/#banner) de la página para decidir si renderizar o no.

#### `ContentPanel`

**Componente por defecto:** [`ContentPanel.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/ContentPanel.astro)

Componente plantilla utilizado para envolver secciones de la columna de contenido principal.

#### `PageTitle`

**Componente por defecto:** [`PageTitle.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/PageTitle.astro)

Componente que contiene el elemento `<h1>` de la página actual.

Las implementaciones deben asegurarse de establecer `id="_top"` en el elemento `<h1>` como en la implementación predeterminada.

#### `DraftContentNotice`

**Componente por defecto:** [`DraftContentNotice.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/DraftContentNotice.astro)

Aviso mostrado a los usuarios durante el desarrollo cuando la página actual está marcada como borrador.

#### `FallbackContentNotice`

**Componente por defecto:** [`FallbackContentNotice.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/FallbackContentNotice.astro)

Aviso mostrado a los usuarios en páginas donde no está disponible una traducción para el idioma actual.
Solo se usa en sitios multilingües.

#### `Hero`

**Componente por defecto:** [`Hero.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Hero.astro)

Componente renderizado en la parte superior de la página cuando [`hero`](/es/reference/frontmatter/#hero) está establecido en frontmatter.
La implementación predeterminada muestra un título grande, un lema y enlaces de llamada a la acción junto con una imagen opcional.

#### `MarkdownContent`

**Componente por defecto:** [`MarkdownContent.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/MarkdownContent.astro)

Componente renderizado alrededor del contenido principal de cada página.
La implementación predeterminada configura estilos básicos para aplicar al contenido de Markdown.

Los estilos de contenido Markdown también están expuestos en `@astrojs/starlight/style/markdown.css` y están limitados al ámbito de la clase CSS `.sl-markdown-content`.

---

### Pie de página

Estos componentes se renderizan en la parte inferior de la columna principal del contenido de la página.

#### `Footer`

**Componente por defecto:** [`Footer.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Footer.astro)

Componente de pie de página que se muestra en la parte inferior de cada página.
La implementación predeterminada muestra [`<LastUpdated />`](#lastupdated), [`<Pagination />`](#pagination) y [`<EditLink />`](#editlink).

#### `LastUpdated`

**Componente por defecto:** [`LastUpdated.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/LastUpdated.astro)

Componente renderizado en el pie de página de la página para mostrar la fecha de la última actualización.

#### `EditLink`

**Componente por defecto:** [`EditLink.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/EditLink.astro)

Componente renderizado en el pie de página de la página para mostrar un enlace a donde se puede editar la página.

#### `Pagination`

**Componente por defecto:** [`Pagination.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Pagination.astro)

Componente renderizado en el pie de página de la página para mostrar flechas de navegación entre páginas anteriores/siguientes.
