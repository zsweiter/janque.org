<script setup lang="ts">
import { ArrowLeft, Calendar, Tag, Share2 } from "lucide-vue-next";
import { withLeadingSlash } from "ufo";
import { useContentSource } from "~/composables/useContentSource";

const route = useRoute();
const i18n = useI18n();
const slug = computed(() => withLeadingSlash(String(route.params.slug)));

const { fetchBySlug } = useContentSource();
const { data: article } = await fetchBySlug("news", i18n.locale, slug.value);

useSeoMeta({
    title: () =>
        article.value?.title ? `${article.value.title} | Noticias Janque` : "Noticia no encontrada",
    description: () => article.value?.description || "Detalle de la noticia.",
});
</script>

<template>
    <div v-if="article">
        <AppSection gray :top-padding="true">
            <div class="h-24"></div>
            <div class="mx-auto max-w-6xl">
                <NuxtLinkLocale
                    to="/noticias"
                    class="mb-8 inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-primary transition-colors"
                >
                    <ArrowLeft class="h-4 w-4" /> Volver a noticias
                </NuxtLinkLocale>
                <div class="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <div class="flex items-center gap-1"><Calendar class="h-4 w-4" /> {{ article.date }}</div>
                    <div v-if="article.tags?.length" class="flex items-center gap-1">
                        <Tag class="h-4 w-4" /> {{ article.tags[0] }}
                    </div>
                </div>

                <h1 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:leading-tight">
                    {{ article.title }}
                </h1>
                <p class="mt-6 text-xl leading-8 text-gray-600">
                    {{ article.description }}
                </p>

                <div class="mt-8 flex items-center justify-between border-t border-gray-200 pt-8">
                    <div class="flex items-center gap-x-3">
                        <div
                            class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold"
                        >
                            {{ article.author?.[0] || "R" }}
                        </div>
                        <div class="text-sm leading-6">
                            <p class="font-semibold text-gray-900">
                                {{ article.author }}
                            </p>
                            <p class="text-gray-500">Redacción</p>
                        </div>
                    </div>
                    <button class="text-gray-400 hover:text-gray-600">
                        <Share2 class="h-5 w-5" />
                    </button>
                </div>
            </div>
        </AppSection>

        <AppSection>
            <article
                class="prose prose-slate mx-auto prose-headings:font-sans prose-headings:font-bold prose-img:rounded-xl prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
            >
                <ContentRenderer :value="article" />
            </article>
        </AppSection>
    </div>
    <div v-else class="py-24 text-center">
        <h1 class="text-2xl font-bold text-gray-900">Noticia no encontrada</h1>
        <NuxtLink to="/noticias" class="mt-4 inline-block text-primary hover:underline"
            >Volver al listado</NuxtLink
        >
    </div>
</template>
