<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted } from "vue";

interface Props {
    modelValue?: boolean;
    appendTo?: string;
    absolute?: boolean;
    modalClass?: string | string[];
    contentClass?: string | string[];
    dismissible?: boolean;
    disabled?: boolean;
    outside?: boolean;
    closePosition?: "top-right" | "top-left";
}

const props = withDefaults(defineProps<Props>(), {
    modelValue: false,
    appendTo: "body",
    absolute: false,
    modalClass: "",
    contentClass: "",
    dismissible: true,
    disabled: false,
    outside: true,
    closePosition: "top-right",
});

const emit = defineEmits<{
    (e: "update:modelValue", value: boolean): void;
    (e: "show"): void;
    (e: "hide"): void;
}>();

const canDismiss = computed(() => props.dismissible && !props.disabled);

const isVisible = computed({
    get: () => props.modelValue,
    set: (value) => toggle(value),
});

function lockScroll(lock: boolean) {
    const body = document.body;

    if (lock) {
        const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollBarWidth) {
            body.style.paddingRight = `${scrollBarWidth}px`;
        }
        body.style.overflow = "hidden";
    } else {
        body.style.paddingRight = "";
        body.style.overflow = "";
    }
}

function toggle(value: boolean) {
    if (props.disabled || value === props.modelValue) return;

    lockScroll(value);

    emit("update:modelValue", value);
    emit(value ? "show" : ("hide" as any));
}

function hide() {
    if (canDismiss.value) {
        toggle(false);
    }
}

function onOutsideClick() {
    if (props.outside && canDismiss.value) {
        hide();
    }
}

watch(
    () => props.modelValue,
    (value) => lockScroll(value)
);

onUnmounted(() => {
    lockScroll(false);
});
</script>

<template>
    <Teleport :to="appendTo">
        <Transition :duration="550" name="modal-nested">
            <section
                v-if="isVisible"
                class="g-modal fixed inset-0 z-10 flex abs-center"
                :class="[modalClass, { absolute }]"
                v-bind="$attrs"
            >
                <slot
                    v-if="$slots.content"
                    name="content"
                    :hide="hide"
                    classNames="g-modal--inner p-modal--content"
                ></slot>
                <div
                    v-else
                    class="g-modal--inner p-modal--content"
                    :class="contentClass"
                    @click.self="onOutsideClick"
                >
                    <button
                        v-if="canDismiss"
                        @click="hide"
                        class="g-modal__closer"
                        :class="`g-modal__closer--${closePosition}`"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18">
                            <path
                                d="M1.2 18C.6 18 0 17.5 0 16.8c0-.4.1-.6.4-.8l7-7-7-7c-.3-.2-.4-.5-.4-.8C0 .5.6 0 1.2 0c.3 0 .6.1.8.3l7 7 7-7c.2-.2.5-.3.8-.3.6 0 1.2.5 1.2 1.2 0 .3-.1.6-.4.8l-7 7 7 7c.2.2.4.5.4.8 0 .7-.6 1.2-1.2 1.2-.3 0-.6-.1-.8-.3l-7-7-7 7c-.2.1-.5.3-.8.3z"
                            />
                        </svg>
                    </button>
                    <slot></slot>
                </div>
            </section>
        </Transition>
    </Teleport>
</template>

<style lang="postcss">
.g-modal {
    background: rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(10px);
    transition: 250ms ease-in-out;
    transition-property: transform, opacity;
    will-change: transform, opacity;
    padding: 0 var(--m-spacing);
    z-index: 10;

    &--inner {
        background-color: var(--theme-bg-card);
        border-radius: 12px;
        z-index: 2;
        padding: 1.25rem;
        position: relative;
    }

    &__closer {
        position: absolute;
        padding: 13px;
        border-radius: 50%;
        background-color: rgb(232, 240, 254) !important;
        line-height: 0;
        z-index: 3;

        &--top-right {
            top: 1.25rem;
            right: 1.25rem;
        }

        &--top-left {
            top: 1.25rem;
            left: 1.25rem;
        }

        svg {
            width: 16px;
            height: 16px;
        }
    }

    @media screen and (min-width: 62em) {
        &--inner {
            padding: 3.125rem;
        }

        &__closer {
            &--top-right {
                top: 1.5rem;
                right: 1.5rem;
            }

            &--top-left {
                top: 1.5rem;
                left: 1.5rem;
            }
        }
    }
}

.modal-nested-leave-active {
    transition-delay: 100ms;
}

.modal-nested-enter-from,
.modal-nested-leave-to {
    opacity: 0;
}

.modal-nested-enter-active .p-modal--content,
.modal-nested-enter-active .g-modal--inner,
.modal-nested-leave-active .p-modal--content,
.modal-nested-leave-active .g-modal--inner {
    transition: 400ms cubic-bezier(0.15, 0.885, 0.32, 1.275);
    transition-property: transform, opacity;
}

.modal-nested-enter-active .p-modal--content,
.modal-nested-enter-active .g-modal--inner {
    transition-delay: 200ms;
}

.modal-nested-enter-from .p-modal--content,
.modal-nested-enter-from .g-modal--inner,
.modal-nested-leave-to .p-modal--content,
.modal-nested-leave-to .g-modal--inner {
    transform: translateY(2rem);
    opacity: 0.001;
}
</style>
