<script setup lang="ts">
import { Search, Languages } from "lucide-vue-next";

const showSearch = ref(false);
const { locales, locale, setLocale, t } = useI18n();

onMounted(() => {
    const root = document.body;
    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) {
                    root.classList.remove("theme-contrast-dark", "theme-contrast-light");
                    root.classList.add("theme-contrast-unknown");
                    return;
                }

                const contrast = entry.target.getAttribute("data-contrast");
                if (contrast === "dark") {
                    root.classList.remove("theme-contrast-light", "theme-contrast-unknown");
                    root.classList.add("theme-contrast-dark");
                } else if (contrast === "light") {
                    root.classList.remove("theme-contrast-dark", "theme-contrast-unknown");
                    root.classList.add("theme-contrast-light");
                } else {
                    root.classList.remove("theme-contrast-dark", "theme-contrast-light");
                    root.classList.add("theme-contrast-unknown");
                }
            }
        },
        {
            rootMargin: "-30px 0px 0px 0px",
        }
    );

    document.querySelectorAll("[data-contrast]").forEach((el) => observer.observe(el));
});

const isScrolled = ref(false);
const route = useLocalizedRoute();

const checkScroll = () => {
    isScrolled.value = window.scrollY > 50;
};

const isHome = computed(() => route.value.baseName === "index");

onMounted(() => {
    window.addEventListener("scroll", checkScroll);
});

onUnmounted(() => {
    window.removeEventListener("scroll", checkScroll);
});

const menu = computed(() => [
    {
        id: 1,
        label: t("menu.home"),
        path: "/",
    },
    {
        id: 2,
        label: t("menu.news"),
        path: "/noticias",
    },
    {
        id: 3,
        label: t("menu.history"),
        path: "/historia",
    },
    {
        id: 4,
        label: t("menu.about-us"),
        path: "/sobre-nosotros",
    },
    {
        id: 5,
        label: t("menu.blog"),
        path: "/blog",
    },
]);

const currentLocale = computed(() => locales.value.find((l) => l.code === locale.value) || locales.value[0]);

const headerClass = computed(() => [
    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
    isScrolled.value ? "bg-white/20 backdrop-blur py-3" : "bg-transparent py-6",
]);
</script>

<template>
    <header :class="headerClass">
        <div
            class="container mx-auto px-6 flex justify-between items-center"
            :class="[`page-${route.baseName}`]"
        >
            <NuxtLinkLocale to="/" data-splash-target="logo">
                <CommonAlterLogo class="w-38 h-12" />
            </NuxtLinkLocale>

            <nav class="hidden md:flex items-center gap-10">
                <NuxtLinkLocale
                    v-for="item in menu"
                    :key="item.id"
                    :to="item.path"
                    class="a-menu-link font-medium transition-colors hover:text-primary-500"
                    :class="[
                        {
                            'text-primary-600': !isHome,
                            'text-white': isHome,
                        },
                    ]"
                >
                    {{ item.label }}
                </NuxtLinkLocale>
            </nav>

            <div class="flex items-center gap-3">
                <AppButton
                    :label="t('search.button')"
                    :left-icon="Search"
                    iconClass="size-4"
                    :is-home="isHome"
                    variant="outline"
                    @click="showSearch = true"
                />
                <div class="relative ml-2">
                    <AppContextMenu
                        :label="currentLocale?.name as string"
                        :items="locales"
                        :left-icon="Languages"
                        iconClass="size-4"
                        @select="
                            (locale) => {
                                setLocale(locale.code);
                            }
                        "
                    />
                </div>
            </div>
        </div>

        <SearchModal :open="showSearch" @close="showSearch = false" />
    </header>
</template>

<style>
.theme-contrast-dark {
    /* Styles for dark contrast theme */
    .a-menu-link {
        color: black !important;
    }
}
</style>
