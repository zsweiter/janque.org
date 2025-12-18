<template>
    <div ref="container" class="parallax-container">
        <div v-for="(layer, index) in layers" :key="index" class="parallax-layer" :style="getStyle(layer)">
            <slot :name="layer.slot"></slot>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
    layers: {
        type: Array,
        required: true,
        // [{ speed: 0.2, slot: 'back' }, { speed: 0.5, slot: 'front' }]
    },
});

const container = ref(null);
const offsetY = ref(0);

const onScroll = () => {
    if (!container.value) return;
    const rect = container.value.getBoundingClientRect();
    offsetY.value = -rect.top;
};

const getStyle = (layer) => ({
    transform: `translateY(${offsetY.value * layer.speed}px)`,
});

onMounted(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
});

onUnmounted(() => {
    window.removeEventListener("scroll", onScroll);
});
</script>

<style>
.parallax-container {
    position: relative;
    overflow: hidden;
    height: 100vh;
}

.parallax-layer {
    position: absolute;
    inset: 0;
    will-change: transform;
}
</style>
