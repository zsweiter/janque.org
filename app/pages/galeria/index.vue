<script setup lang="ts">
import { X, ChevronLeft, ChevronRight } from "lucide-vue-next";

const { t } = useI18n();

useSeoMeta({
    title: t("menu.gallery") + " | Janque",
    description: "Galería de imágenes de Janque: paisajes, gente y costumbres.",
});

const images = [
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEixKe5l212sUDjANIDCAmjq2K4uarYjvAdhWuFl5mgdzGZh91hcUYkwNm7FAZHcUn4JaT0UyjovYqvaLypEYiVF3bg2GF-9REKvyob2Nr-faAbaMDYzzOdbyeJLAEh6NxIyQ0agXrQt1IQ/s1600-h/103.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEixKe5l212sUDjANIDCAmjq2K4uarYjvAdhWuFl5mgdzGZh91hcUYkwNm7FAZHcUn4JaT0UyjovYqvaLypEYiVF3bg2GF-9REKvyob2Nr-faAbaMDYzzOdbyeJLAEh6NxIyQ0agXrQt1IQ/s320/103.jpg",
        alt: "Estudiantes en Janque",
    },
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5Pq-6SF6twMlXydTvtn5N-7Wc68m-aDr2l8S6vN3q08KOoCcnrfw4x-Kftmw2-vCnuYZA_DNzFr26e-pk8Uw2kZ3tmrBmFGtn-uvFFOIOEv-xyNwqimJuoolvd0wYX26BPRKKl1ryDEU/s1600-h/104.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5Pq-6SF6twMlXydTvtn5N-7Wc68m-aDr2l8S6vN3q08KOoCcnrfw4x-Kftmw2-vCnuYZA_DNzFr26e-pk8Uw2kZ3tmrBmFGtn-uvFFOIOEv-xyNwqimJuoolvd0wYX26BPRKKl1ryDEU/s320/104.jpg",
        alt: "Actividades escolares",
    },
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhgEis6IGUS2cypLcWP7fdBeBmtbrRruk5uqsvkobEVOjhemvRTGpV06ydkchyO5JCeonz0PWMvc6rUHfbX_0jjo9NW62Mmik21T-SenGKmtajHFKHbqWVFZpo_3wwj9waYiHJkaLVbGQg/s1600-h/105.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhgEis6IGUS2cypLcWP7fdBeBmtbrRruk5uqsvkobEVOjhemvRTGpV06ydkchyO5JCeonz0PWMvc6rUHfbX_0jjo9NW62Mmik21T-SenGKmtajHFKHbqWVFZpo_3wwj9waYiHJkaLVbGQg/s320/105.jpg",
        alt: "Paisaje de Janque",
    },
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtCHMaL7gnQ42nOCf-n80vZAgX9cv07gswvsdZwlvv_yyYglbSfMqJswzylju1YJdOUFat-GsD7MwQ_BpLrW2gTqe7AcNLP7aVoor9gma4HlxLi69uVqX_yqEPICAXh7IXlkzjEBZzUVY/s1600-h/106.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtCHMaL7gnQ42nOCf-n80vZAgX9cv07gswvsdZwlvv_yyYglbSfMqJswzylju1YJdOUFat-GsD7MwQ_BpLrW2gTqe7AcNLP7aVoor9gma4HlxLi69uVqX_yqEPICAXh7IXlkzjEBZzUVY/s320/106.jpg",
        alt: "Vista panorámica",
    },
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiS1eIaVG0UfSmVMAhJ9vLiG97nv5kLzXyoG5Wu9TGl5-W4X55nqxgoTOTZTLjiaMiK8OKyu80Ict3KlV3uqwfjm8vECAAhzaFNYr-NHzwsKLwMyBabx-AHRNKL0mf19qy0wQNloZPhvYU/s1600-h/107.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiS1eIaVG0UfSmVMAhJ9vLiG97nv5kLzXyoG5Wu9TGl5-W4X55nqxgoTOTZTLjiaMiK8OKyu80Ict3KlV3uqwfjm8vECAAhzaFNYr-NHzwsKLwMyBabx-AHRNKL0mf19qy0wQNloZPhvYU/s320/107.jpg",
        alt: "Comunidad de Janque",
    },
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEipYj8lrdcpAQRC-Iinf6vOJ9ObCceifAs_SE6Hy0eM3PW4NCzhr-kd4G-gc5qoXaCNhmWKtvmVb8l6S0D_bnLyOXgHg3xWN1Bg0sbHE_uuxWdJhWo24dx6KFmkr-rRpNpt-2Fwpc92nCQ/s1600-h/108.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEipYj8lrdcpAQRC-Iinf6vOJ9ObCceifAs_SE6Hy0eM3PW4NCzhr-kd4G-gc5qoXaCNhmWKtvmVb8l6S0D_bnLyOXgHg3xWN1Bg0sbHE_uuxWdJhWo24dx6KFmkr-rRpNpt-2Fwpc92nCQ/s320/108.jpg",
        alt: "Cerros y nubes",
    },
    {
        src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDtj5jjEP-prs-RRAsc5ORjUKCLWNehYZ9JVwZD8MIO2E-iCm0MUzYV3OPWvcFX2YOg3pbX-Q32pSpv2UpFG76usHGQdHWtg7BWeULqUwJ7PJjmj5k-9ZtG4pNMkptdffjw9nvi7LQsaQ/s1600-h/109.jpg",
        thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDtj5jjEP-prs-RRAsc5ORjUKCLWNehYZ9JVwZD8MIO2E-iCm0MUzYV3OPWvcFX2YOg3pbX-Q32pSpv2UpFG76usHGQdHWtg7BWeULqUwJ7PJjmj5k-9ZtG4pNMkptdffjw9nvi7LQsaQ/s320/109.jpg",
        alt: "Naturaleza en Janque",
    },
];

const selectedImageIndex = ref<number | null>(null);

const openLightbox = (index: number) => {
    selectedImageIndex.value = index;
    document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
    selectedImageIndex.value = null;
    document.body.style.overflow = "";
};

const nextImage = () => {
    if (selectedImageIndex.value !== null) {
        selectedImageIndex.value = (selectedImageIndex.value + 1) % images.length;
    }
};

const prevImage = () => {
    if (selectedImageIndex.value !== null) {
        selectedImageIndex.value = (selectedImageIndex.value - 1 + images.length) % images.length;
    }
};

const onKeydown = (e: KeyboardEvent) => {
    if (selectedImageIndex.value === null) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
};

onMounted(() => {
    window.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
    window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
    <div class="bg-earth-50 min-h-screen pt-24 pb-12">
        <div class="container mx-auto px-6">
            <h1 class="text-4xl md:text-5xl font-serif text-primary-900 mb-8 text-center">
                {{ $t("menu.gallery") }}
            </h1>
            <p class="text-gray-600 text-center max-w-2xl mx-auto mb-12">
                Descubre la belleza de Janque a través de nuestra colección de imágenes históricas y actuales.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div
                    v-for="(image, index) in images"
                    :key="index"
                    class="group relative aspect-square overflow-hidden rounded-xl shadow-md cursor-pointer bg-gray-200"
                    @click="openLightbox(index)"
                >
                    <img
                        :src="image.thumb"
                        :alt="image.alt"
                        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                    <div
                        class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                        <span class="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                            Ver
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <Teleport to="body">
            <Transition
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0"
                enter-to-class="opacity-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100"
                leave-to-class="opacity-0"
            >
                <div
                    v-if="selectedImageIndex !== null"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
                    @click.self="closeLightbox"
                >
                    <button
                        @click="closeLightbox"
                        class="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-50"
                        aria-label="Cerrar"
                    >
                        <X class="w-8 h-8" />
                    </button>

                    <button
                        @click.stop="prevImage"
                        class="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
                        aria-label="Anterior"
                    >
                        <ChevronLeft class="w-10 h-10" />
                    </button>

                    <button
                        @click.stop="nextImage"
                        class="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
                        aria-label="Siguiente"
                    >
                        <ChevronRight class="w-10 h-10" />
                    </button>

                    <div class="relative max-w-[90vw] max-h-[90vh]">
                        <img
                            :src="images[selectedImageIndex as any]?.thumb"
                            :alt="images[selectedImageIndex as any]?.alt"
                            class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        />
                        <p class="text-white/80 text-center mt-4 font-medium">
                            {{ images[selectedImageIndex as any]?.alt }}
                        </p>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </div>
</template>