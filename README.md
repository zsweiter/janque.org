# Janque - Portal Web Comunitario

![Janque Banner](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyA9vSKHIVTsXzd4Hlr1NReEMslcGnwwNElA&s)

Este proyecto es un portal web moderno y culturalmente enriquecido para el Centro Poblado de **Janque** (Incahuasi, Lambayeque). Desarrollado con las últimas tecnologías web, el sitio busca preservar la historia, promover el turismo y conectar a la comunidad mediante una experiencia trilingüe (Español, Inglés y Quechua).

## 🚀 Tecnologías Principales

El proyecto está construido sobre un stack tecnológico robusto y moderno:

-   **Framework:** [Nuxt 4](https://nuxt.com/) (Vue 3)
-   **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/)
-   **Contenido:** [@nuxt/content](https://content.nuxt.com/) (Gestión basada en archivos Markdown)
-   **Internacionalización:** [@nuxtjs/i18n](https://i18n.nuxtjs.org/)
-   **Iconos:** `lucide-vue-next`

## ✨ Características Destacadas

-   **🌐 Internacionalización Completa (i18n):**
    -   Soporte nativo para **Español (es)**, **Inglés (en)** y **Quechua (qu)**.
    -   Detección automática y rutas prefijadas.
-   **📜 Gestión de Contenido:**
    -   Artículos de Historia, Noticias y Blog gestionados mediante archivos Markdown (`.md`) con Frontmatter.
    -   Soporte para imágenes y metadatos SEO por idioma.
-   **🖼️ Galería Multimedia:**
    -   Galería de imágenes optimizada con carga diferida (lazy loading).
    -   Visualizador (Lightbox) interactivo, accesible y responsive.
-   **🎨 UI/UX Moderna:**
    -   Efectos de Parallax en la página de inicio.
    -   Diseño totalmente responsivo y accesible.
    -   Tipografías optimizadas con `@nuxt/fonts`.

## 🛠️ Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu entorno de desarrollo:

-   **Node.js**: v18.0.0 o superior.
-   **Gestor de paquetes**: Recomendamos `pnpm` (aunque `npm` o `yarn` también funcionan).

## 📦 Instalación y Desarrollo

1.  **Clonar el repositorio:**

    ```bash
    git clone <url-del-repositorio>
    cd janque.org
    ```

2.  **Instalar dependencias:**

    ```bash
    pnpm install
    ```

3.  **Iniciar el servidor de desarrollo:**

    ```bash
    pnpm dev
    ```

    El sitio estará disponible en `http://localhost:3000`.

## 📂 Estructura del Proyecto

```
janque.org/
├── app/                  # Código fuente de la aplicación Nuxt
│   ├── assets/           # Estilos globales (Tailwind) y recursos estáticos
│   ├── components/       # Componentes Vue reutilizables
│   ├── composables/      # Lógica compartida (hooks)
│   ├── layouts/          # Diseños de página (default, etc.)
│   ├── pages/            # Rutas de la aplicación (sistema de archivos)
│   └── utils/            # Funciones de utilidad
├── content/              # Base de datos de contenido (Markdown)
│   ├── blog/             # Artículos del blog (multilingüe)
│   ├── history/          # Sección de historia
│   └── news/             # Noticias y eventos
├── i18n/                 # Configuración de idiomas
│   └── locales/          # Archivos de traducción (es.json, en.json, que.json)
├── public/               # Archivos estáticos públicos (favicon, robots.txt)
└── nuxt.config.ts        # Configuración principal de Nuxt
```

## 📝 Guía de Gestión de Contenido

El contenido se gestiona a través de archivos Markdown en la carpeta `content/`.

### Crear una nueva Noticia o Post

1.  Crea un archivo `.md` en la carpeta correspondiente (`content/news` o `content/blog`).
2.  Usa el siguiente formato para el nombre del archivo: `titulo-del-post.<idioma>.md` (ej. `festival-papa.es.md`).
3.  Incluye el **Frontmatter** necesario al inicio del archivo:

```markdown
---
title: "Título de la Noticia"
description: "Breve descripción para las tarjetas y SEO."
date: "2024-03-20"
image: "/images/mi-imagen.jpg" (Opcional)
tags: ["Cultura", "Eventos"]
lang: "es" (es, en, o qu)
---

# Título Principal

Aquí va el contenido de la noticia en formato Markdown...
```

### Agregar Traducciones de Interfaz

Para textos fijos de la interfaz (menús, botones, footer), edita los archivos JSON en `i18n/locales/`:

-   `es.json` (Español)
-   `en.json` (Inglés)
-   `que.json` (Quechua)

Asegúrate de mantener la misma estructura de claves en los tres archivos.

## 🚀 Despliegue (Producción)

Para generar la versión optimizada para producción:

```bash
pnpm build
```

Para previsualizar la versión de producción localmente:

```bash
pnpm preview
```

El proyecto está listo para ser desplegado en plataformas como **Vercel**, **Netlify** o cualquier servidor compatible con Node.js / Nitro.

## 📄 Licencia

Consulta el archivo LICENSE.md
