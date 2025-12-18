<script setup lang="ts">
import { useContentSource } from "~/composables/useContentSource";

const { locale, t } = useI18n();
const { fetchAll } = useContentSource();
const { data: articles } = await fetchAll("news", locale);

useSeoMeta({
    title: () => t("news.seo.title"),
    description: () => t("news.seo.description"),
});
</script>

<template>
    <div>
        <AppSection
            gray
            title="Noticias"
            subtitle="Información actual y relevante para los vecinos."
            :top-padding="true"
        >
        </AppSection>

        <AppSection>
            <div class="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3 sm:grid-cols-2">
                <ArticleCard
                    v-for="article in articles"
                    :key="article.path"
                    :title="article.title || ''"
                    :description="article.description || ''"
                    :date="article.date || ''"
                    :path="`/noticias/${article.slug}`"
                    :tag="article.tags?.[0]"
                />
            </div>
            <div v-if="!articles?.length" class="text-center text-gray-500 py-12">
                No hay noticias publicadas aún.
            </div>
        </AppSection>
    </div>
</template>
