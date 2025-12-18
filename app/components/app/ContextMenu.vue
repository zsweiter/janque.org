<script setup lang="ts">
import { ref, type PropType } from "vue";

defineProps({
    label: {
        type: String,
        required: true,
    },
    items: {
        type: Array as PropType<any[]>,
        required: true,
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
    },
});

const emit = defineEmits(["select"]);

const open = ref(false);

const selectItem = (item: any) => {
    emit("select", item);
    open.value = false;
};
</script>

<template>
    <div class="relative">
        <button
            class="cursor-pointer group flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-primary-600 text-white border border-primary-600 transition-all duration-200 hover:scale-105 active:scale-95"
            @click="open = !open"
        >
            <component v-if="leftIcon" :is="leftIcon" :class="['size-4', iconClass]" />

            <span>{{ label }}</span>

            <component
                v-if="rightIcon"
                :is="rightIcon"
                :class="['size-4 transition-transform duration-200', iconClass, { 'rotate-180': open }]"
            />
        </button>

        <Transition name="dropdown">
            <div
                v-if="open"
                class="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-lg z-50 origin-top-right"
            >
                <ul>
                    <li v-for="item in items" :key="item.code">
                        <button
                            class="w-full px-4 py-2 text-left text-sm text-primary-700 transition-colors hover:bg-primary-100"
                            @click="selectItem(item)"
                        >
                            {{ item.name }}
                        </button>
                    </li>
                </ul>
            </div>
        </Transition>
    </div>
</template>

<style>
.dropdown-enter-active,
.dropdown-leave-active {
    transition: all 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
    opacity: 0;
    transform: translateY(-6px) scale(0.95);
}
</style>
