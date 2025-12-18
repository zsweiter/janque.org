<script setup lang="ts">
const props = defineProps<{
    image: string;
    height?: string;
    speed?: number;
}>();

const parallaxStyle = computed(() => ({
    backgroundImage: `url(${props.image})`,
    height: props.height || "100vh",
    backgroundAttachment: "fixed",
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
}));
</script>

<template>
    <div class="relative w-full overflow-hidden" :style="{ height: height || '100vh' }">
        <div class="absolute inset-0 w-full h-full parallax-bg" :style="parallaxStyle"></div>
        <div class="relative z-10 w-full h-full flex flex-col justify-center items-center">
            <slot />
        </div>

        <!-- Overlay for better text readability -->
        <div class="absolute inset-0 bg-black/20 z-0"></div>
    </div>
</template>

<style scoped>
.parallax-bg {
    will-change: transform;
    /* Basic CSS parallax fallback */
    background-attachment: fixed;
}
</style>
