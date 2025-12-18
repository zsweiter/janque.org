<script setup lang="ts">
const { locale } = useI18n();
const path = computed(() => `/history/main.${locale.value}`);
</script>

<template>
    <div>
        <AppSection>
            <!-- <ContentDoc :path="path" v-slot="{ doc }">
                <article
                    class="prose prose-lg prose-gray mx-auto prose-headings:font-serif prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-4xl"
                >
                    <div class="text-center mb-12">
                        <h1 class="text-4xl md:text-5xl font-serif text-primary-900 mb-4">{{ doc.title }}</h1>
                        <p class="text-xl text-gray-600 italic">{{ doc.description }}</p>
                         <img v-if="doc.image" :src="doc.image" class="w-full h-96 object-cover rounded-xl shadow-lg mt-8" :alt="doc.title" />
                    </div>

                    <ContentRenderer :value="doc" />
                </article>
            </ContentDoc> -->
        </AppSection>
    </div>
</template>