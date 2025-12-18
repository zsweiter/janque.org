<script setup lang="ts">
import { useContentSource } from "~/composables/useContentSource";

const { locale, t } = useI18n();

const { fetchAll } = useContentSource();
const { data: posts } = await fetchAll("blog", locale);

useSeoMeta({
    title: () => t("blog.seo.title"),
    description: () => t("blog.seo.description"),
});
</script>

<template>
    <div>
        <AppSection
            gray
            title="Blog Cultural"
            subtitle="Espacio para la reflexión, la crónica y el rescate de nuestras tradiciones."
        >
        </AppSection>

        <AppSection>
            <div class="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
                <div v-for="post in posts" :key="post.path" class="flex flex-col gap-4">
                    <NuxtLinkLocale :to="`/blog/${post.slug}`" class="group block">
                        <h3
                            class="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors"
                        >
                            {{ post.title }}
                        </h3>
                        <div class="mt-2 text-sm text-gray-500 flex gap-4">
                            <span>{{ post.author }}</span>
                            <span>•</span>
                            <time>{{ formatRelativeDate(post.date, locale) }}</time>
                        </div>
                        <p class="mt-4 text-lg text-gray-600 line-clamp-3">
                            {{ post.description }}
                        </p>
                        <div
                            class="mt-4 flex items-center text-primary font-medium group-hover:text-primary-700 transition-colors"
                        >
                            Leer artículo completo &rarr;
                        </div>
                    </NuxtLinkLocale>
                    <hr class="border-gray-100 mt-6" />
                </div>
            </div>
            <div v-if="!posts?.length" class="text-center text-gray-500 py-12">
                No hay artículos en el blog aún.
            </div>
        </AppSection>
    </div>
</template>
