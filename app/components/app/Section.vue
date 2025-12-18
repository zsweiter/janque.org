<script setup lang="ts">
defineProps<{
    title?: string;
    subtitle?: string;
    gray?: boolean;
    topPadding?: boolean;
}>();
</script>

<template>
    <section :class="['py-16 sm:py-24', gray ? 'bg-gray-50' : 'bg-white']">
        <div class="h-24" v-if="topPadding"></div>
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div v-if="title || subtitle" class="mb-12 max-w-2xl">
                <h2
                    v-if="title"
                    class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl leading-relaxed"
                >
                    {{ title }}
                </h2>
                <p v-if="subtitle" class="mt-4 text-lg leading-8 text-gray-600">{{ subtitle }}</p>
            </div>
            <slot />
        </div>
    </section>
</template>
