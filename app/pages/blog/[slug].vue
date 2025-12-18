<script setup lang="ts">
import { withLeadingSlash } from "ufo";
import { ArrowLeft, User, Clock } from "lucide-vue-next";
import { useContentSource } from "~/composables/useContentSource";

const route = useRoute();
const i18n = useI18n();
const slug = computed(() => withLeadingSlash(String(route.params.slug)));

const { fetchBySlug } = useContentSource();
const { data: post } = await fetchBySlug("blog", i18n.locale, slug.value);

useSeoMeta({
    title: () => (post.value?.title ? `${post.value.title} | Blog Janque` : "Artículo no encontrado"),
    description: () => post.value?.description || "Artículo del blog cultural.",
});
</script>

<template>
    <div v-if="post">
        <header class="bg-gray-50 py-16 sm:py-24">
            <div class="h-24"></div>
            <div class="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                <div
                    class="flex items-center justify-center gap-2 text-sm text-primary font-semibold mb-6 uppercase tracking-wider"
                >
                    Blog Cultural
                </div>
                <h1
                    class="text-4xl font-serif font-medium tracking-tight text-gray-900 sm:text-6xl text-balance leading-tight"
                >
                    {{ post.title }}
                </h1>
                <p class="mt-6 text-xl text-gray-600 leading-8">
                    {{ post.description }}
                </p>
                <div class="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
                    <div class="flex items-center gap-2"><User class="h-4 w-4" /> {{ post.author }}</div>
                    <div class="flex items-center gap-2"><Clock class="h-4 w-4" /> {{ post.date }}</div>
                </div>
            </div>
        </header>

        <AppSection>
            <div class="mb-8">
                <NuxtLinkLocale
                    to="/blog"
                    class="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-primary transition-colors"
                >
                    <ArrowLeft class="h-4 w-4" /> Volver al blog
                </NuxtLinkLocale>
            </div>

            <article
                class="prose prose-lg prose-gray mx-auto prose-headings:font-serif prose-headings:font-normal prose-a:text-primary prose-a:no-underline hover:prose-a:underline first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left"
            >
                <ContentRenderer :value="post" />
            </article>

            <div class="mx-auto max-w-3xl mt-16 border-t border-gray-100 pt-8">
                <p class="text-center text-sm text-gray-500 italic">
                    Las opiniones expresadas en este artículo son responsabilidad exclusiva del autor y no
                    representan necesariamente la opinión de la redacción.
                </p>
            </div>
        </AppSection>
    </div>
    <div v-else class="py-24 text-center">
        <h1 class="text-2xl font-bold text-gray-900">Artículo no encontrado</h1>
        <NuxtLink to="/blog" class="mt-4 inline-block text-primary hover:underline">Volver al blog</NuxtLink>
    </div>
</template>
