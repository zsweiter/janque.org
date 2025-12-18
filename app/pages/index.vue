<script setup lang="ts">
import { ArrowLeft, ArrowRight } from "lucide-vue-next";

const { t, tm, rt } = useI18n();
const heroImage =
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop";
const forestImage =
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1948&auto=format&fit=crop";
const valleyImage =
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2074&auto=format&fit=crop";

onMounted(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove("opacity-0", "translate-y-8");
                    entry.target.classList.add("opacity-100", "translate-y-0");
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
});

const xperiences = computed(() => tm("home.experiences") as Array<{
    id: string;
    title: string;
    description: string;
    poster: string;
}>);

const heroSlides = computed(() => tm("home.hero.slides") as Array<{
    line1: string;
    line2: string;
}>);

useSeoMeta({
    title: () => t("home.seo.title"),
    description: () => t("home.seo.description"),
});
</script>

<template>
    <div class="bg-earth-50 min-h-screen">
        <UiParallax :image="heroImage" height="100vh">
            <div
                class="text-center px-6 relative z-10 max-w-4xl mx-auto reveal-on-scroll opacity-0 translate-y-8"
            >
                <h1
                    class="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-lg"
                >
                    <template v-if="heroSlides.length">
                        {{ rt(heroSlides[0]?.line1 as any) }} <br />
                        <span class="text-primary-300 font-italic">{{ rt(heroSlides[0]?.line2 as any) }}</span>
                    </template>
                </h1>
                <p class="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                    {{ $t('home.seo.description') }}
                </p>
            </div>
        </UiParallax>

        <section class="py-24 px-6 container mx-auto" data-contrast="dark">
            <div class="grid md:grid-cols-2 gap-16 items-center">
                <div class="reveal-on-scroll opacity-0 translate-y-8">
                    <span class="text-primary-600 font-bold tracking-widest uppercase text-sm mb-2 block"
                        >{{ $t('home.history.label') }}</span
                    >
                    <h2 class="text-4xl md:text-5xl font-serif text-primary-900 mb-6">
                        {{ $t('home.history.title') }}
                    </h2>
                    <p class="text-lg text-gray-600 leading-relaxed mb-6">
                        {{ $t('home.history.description') }}
                    </p>
                    <NuxtLink
                        to="/historia"
                        class="text-primary-700 font-semibold border-b-2 border-primary-700 pb-1 hover:text-primary-900 transition-colors"
                    >
                        {{ $t('home.history.cta') }}
                    </NuxtLink>
                </div>
                <div class="relative reveal-on-scroll opacity-0 translate-y-8 delay-200">
                    <div class="aspect-4/5 rounded-lg overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=1888&auto=format&fit=crop"
                            alt="Cerro Landscape"
                            class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <!-- Decorative element -->
                    <div
                        class="absolute -bottom-6 -right-6 w-32 h-32 bg-earth-200 -z-10 rounded-full opacity-50"
                    ></div>
                </div>
            </div>
        </section>

        <UiParallax :image="forestImage" height="60vh">
            <div class="text-center text-white px-4 reveal-on-scroll opacity-0 translate-y-8">
                <h3 class="text-4xl md:text-5xl font-serif mb-4">{{ $t('home.ecosystems.title') }}</h3>
                <p class="text-xl max-w-xl mx-auto opacity-90">
                    {{ $t('home.ecosystems.description') }}
                </p>
            </div>
        </UiParallax>

        <section class="py-24 px-6 bg-white" data-contrast="dark">
            <div class="container mx-auto">
                <div class="text-center mb-16 reveal-on-scroll opacity-0 translate-y-8">
                    <h2 class="text-3xl md:text-4xl font-serif text-primary-900 mb-4">
                        Experiencias Inolvidables
                    </h2>
                    <p class="text-gray-600 max-w-2xl mx-auto">
                        Desde caminatas serenas hasta descubrimientos arqueológicos, Janque ofrece algo para
                        cada explorador.
                    </p>
                </div>

                <div class="grid md:grid-cols-3 gap-8">
                    <div
                        v-for="(item, i) in xperiences"
                        :key="item.id"
                        class="group reveal-on-scroll opacity-0 translate-y-8"
                        :style="{ transitionDelay: `${i * 100}ms` }"
                    >
                        <div class="h-80 overflow-hidden rounded-xl mb-6 relative">
                            <img
                                :src="rt(item.poster)"
                                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                alt="Activity"
                            />
                            <div
                                class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"
                            ></div>
                        </div>
                        <h3 class="text-2xl font-serif text-primary-700 mb-2 font-semibold">
                            {{ rt(item.title) }}
                        </h3>
                        <p class="text-gray-600 mb-4">
                            {{ rt(item.description) }}
                        </p>
                        <a
                            href="#"
                            class="text-primary-600 font-medium hover:underline flex items-center gap-2"
                        >
                            Ver más <span><ArrowRight class="size-4" /></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <Parrallax
            :layers="[
                { speed: 0.25, slot: 'back' },
                { speed: 0.5, slot: 'front' },
            ]"
        >
            <template #back>
                <img :src="valleyImage" class="w-full h-full" />
            </template>
            <template #front>
                <div class="w-full h-full flex justify-center items-center">
                    <div
                        class="bg-primary-900/80 backdrop-blur-sm p-12 rounded-xl max-w-2xl mx-4 text-center border border-primary-700/50 reveal-on-scroll opacity-0 translate-y-8"
                    >
                        <h2 class="text-3xl md:text-5xl font-serif text-earth-100 mb-6">
                            {{ $t('home.newsletter.title') }}
                        </h2>
                        <p class="text-earth-400 text-lg mb-8">
                            {{ $t('home.newsletter.description') }}
                        </p>
                        <div class="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                :placeholder="$t('home.newsletter.placeholder')"
                                class="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-400"
                            />
                            <button
                                class="px-8 py-3 rounded-full bg-earth-400 hover:bg-earth-300 text-earth-900 font-bold transition-colors cursor-pointer"
                            >
                                {{ $t('home.newsletter.button') }}
                            </button>
                        </div>
                    </div>
                </div>
            </template>
        </Parrallax>
    </div>
</template>

<style>
.char-wrapper {
    overflow: hidden;
    display: inline-block;
}

.char {
    display: inline-block;
}

@keyframes reveal-char {
    0% {
        transform: translateY(120%);
        opacity: 0;
    }
    100% {
        transform: translateY(0);
        opacity: 1;
    }
}

.animate-reveal-char {
    animation: reveal-char 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    opacity: 0;
}

/* =========================
   HERO IMAGE DISPERSION
========================= */

.hero-image {
    transition: opacity 1.5s ease, transform 2s ease, filter 1.5s ease;
    will-change: opacity, transform, filter;
    opacity: 0;
}

.hero-image.is-active {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
    z-index: 1;
}

.hero-image.is-leaving {
    opacity: 0;
    transform: scale(1.08);
    filter: blur(6px);
    z-index: 0;
}
</style>
