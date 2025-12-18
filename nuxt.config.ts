import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    modules: ["@nuxt/content", "@nuxt/fonts", "@nuxtjs/i18n"],
    app: {
        pageTransition: {
            mode: "out-in",
            name: "page",
        },
        head: {
            link: [
                {
                    rel: 'icon',
                    type: 'image/png',
                    href: '/favicon.png'
                }
            ]
        }
    },
    // devtools: { enabled: true },
    css: ["./app/assets/css/main.css"],
    i18n: {
        locales: [
            { code: "es", name: "Español", language: "es-PE", dir: "ltr", iso: "es-PE", file: "es.json" },
            { code: "en", name: "English", language: "en-US", dir: "ltr", iso: "en-US", file: "en.json" },
            { code: "que", name: "Quichua", language: "qu-PE", dir: "ltr", iso: "qu-PE", file: "que.json" },
        ],
        strategy: "prefix_except_default",
        defaultLocale: "es",
    },
    runtimeConfig: {
        public: {
            siteUrl: import.meta.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
        },
    },
    future: {
        compatibilityVersion: 4,
    },
    compatibilityDate: "2024-04-03",
    vite: {
        plugins: [tailwindcss()],
    },
});
