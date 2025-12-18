<script setup lang="ts">
defineProps({
    label: {
        type: String,
        required: true,
    },
    variant: {
        type: String,
        default: "primary", // primary | outline
    },
    isHome: {
        type: Boolean,
        default: false,
    },
    leftIcon: {
        type: [Object, Function],
        default: null,
    },
    rightIcon: {
        type: [Object, Function],
        default: null,
    },
    iconClass: {
        type: String,
        default: null,
    }
});
</script>

<template>
    <button
        class="group flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border cursor-pointer transition-all duration-200 ease-out hover:scale-105 active:scale-95"
        :class="[
            variant === 'outline'
                ? isHome
                    ? 'border-white text-white hover:bg-white/10'
                    : 'border-primary-600 text-primary-600 hover:bg-primary-50'
                : 'bg-primary-600 text-white border-primary-600 hover:bg-primary-700',
        ]"
    >
        <component
            v-if="leftIcon"
            :is="leftIcon"
            :class="['size-4 transition-transform duration-200 group-hover:-translate-x-0.5', iconClass]"
        />

        <span>{{ label }}</span>

        <component
            v-if="rightIcon"
            :is="rightIcon"
            :class="['size-4 transition-transform duration-200 group-hover:translate-x-0.5', iconClass]"
        />
    </button>
</template>
