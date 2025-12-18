<script setup lang="ts">
import { Calendar, ArrowRight } from "lucide-vue-next";

defineProps<{
    title: string;
    description: string;
    date: string;
    path: string;
    author?: string;
    tag?: string;
}>();

const { locale } = useI18n();
</script>

<template>
    <article class="flex flex-col items-start justify-between group">
        <div class="flex items-center gap-x-4 text-xs">
            <span
                v-if="tag"
                class="relative z-10 rounded-full bg-primary-200 px-3 py-1.5 font-medium text-primary-800 hover:bg-primary-300"
            >
                {{ tag }}
            </span>
            <time :datetime="date" class="text-gray-500">{{ formatRelativeDate(date, locale) }}</time>
        </div>
        <div class="group relative">
            <h3
                class="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-primary transition-colors"
            >
                <NuxtLinkLocale :to="path">
                    <span class="absolute inset-0" />
                    {{ title }}
                </NuxtLinkLocale>
            </h3>
            <p class="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{{ description }}</p>
        </div>
        <div class="relative mt-8 flex items-center gap-x-4">
            <div v-if="author" class="text-sm leading-6">
                <p class="font-semibold text-gray-900">
                    <span class="absolute inset-0" />
                    {{ author }}
                </p>
            </div>
            <NuxtLinkLocale
                v-else
                class="flex items-center gap-1 text-sm font-semibold text-primary group-hover:text-primary-600 transition-colors"
                :to="path"
            >
                Leer más <ArrowRight class="h-4 w-4" />
            </NuxtLinkLocale>
        </div>
    </article>
</template>
