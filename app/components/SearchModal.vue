<script setup lang="ts">
import { ref, watch } from "vue";
import { useSearchableContent } from "~/composables/useSearchableContent";
import { useRecents } from "~/composables/useRecents";
import { Search, Clock, XCircle, TextSearch } from "lucide-vue-next";

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
});
const emit = defineEmits(["close"]);

const router = useRouter();
const currentRoute = useRoute();
const localeRoute = useLocaleRoute();
const { t } = useI18n();

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlight = (text: string, query: string) => {
    if (!query) return text;

    const words = query.split(" ").filter(Boolean).map(escapeRegExp);
    if (!words.length) return text;

    return text.replace(new RegExp(`(${words.join("|")})`, "gi"), `<mark class="search-highlight">$1</mark>`);
};

const search = ref("");
const { locale } = useI18n();
const { items: rawItems, loading } = useSearchableContent(search, locale.value);
const { recents: rawRecents, addRecents, clearRecents } = useRecents();

const items = computed(() => rawItems.value.filter((item) => item.locale === locale.value));
const recents = computed(() => rawRecents.value.filter((item) => item.locale === locale.value));

const close = () => {
    search.value = "";
    emit("close");
};

const formatLink = (route: any) => {
    return { path: `/${route.type}/${route.slug}`, hash: route.hash };
};

const selectItem = (item: any) => {
    const route = localeRoute(formatLink(item));
    const related = rawItems.value.filter((i) => i.slug === item.slug);

    addRecents(related);

    if (route || route.fullPath !== currentRoute.fullPath) {
        router.push(route.fullPath);
    }

    close();
};

watch(
    () => props.open,
    (v) => {
        if (v) {
            blockScroll("right");
        }
        if (!v) {
            search.value = "";
            unblockScroll();
        }
    }
);
</script>

<template>
    <Teleport to="body">
        <Transition name="fade-blur">
            <div v-if="open" class="p-search-modal fixed inset-0 z-50 flex items-start justify-center">
                <div
                    class="p-search-modal__overlay absolute inset-0 bg-black/20 backdrop-blur-md"
                    @click="close"
                />

                <div
                    class="p-search-modal__content relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-gray-100 flex flex-col mt-28"
                >
                    <div class="px-6 pt-6">
                        <div
                            class="border-b flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:outline-none focus:ring-2 focus:ring-primary-400"
                        >
                            <Search class="text-gray-400 w-5 h-5" />
                            <input
                                v-model="search"
                                type="text"
                                :placeholder="t('search.placeholder')"
                                class="text-lg w-full outline-none bg-transparent"
                                autofocus
                                @keydown.esc="close"
                            />
                            <button
                                v-if="search"
                                @click="search = ''"
                                class="ml-2 text-gray-400 hover:text-primary-500"
                            >
                                <XCircle class="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                    <div class="px-6 pb-6">
                        <div v-if="recents.length" class="mt-6">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center gap-2 text-sm text-gray-400">
                                    <Clock class="w-4 h-4" /> <span>{{ t("search.recent") }}</span>
                                </div>
                                <button
                                    @click="clearRecents"
                                    class="text-xs text-gray-400 hover:text-primary-500"
                                >
                                    {{ t("search.clear") }}
                                </button>
                            </div>
                            <ul class="space-y-2">
                                <li v-for="(item, i) in recents" :key="String(`${item.path}`)">
                                    <NuxtLinkLocale
                                        :to="formatLink(item)"
                                        class="flex gap-3 items-center bg-primary-50 cursor-pointer hover:bg-primary-100 rounded-xl px-3 py-3"
                                        @click="close"
                                    >
                                        <span
                                            class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-200 text-primary-700"
                                        >
                                            <Clock class="w-4 h-4" />
                                        </span>
                                        <span class="flex-1 truncate">{{ item.title }}</span>
                                        <span class="text-xs text-gray-400">{{ item.type }}</span>
                                    </NuxtLinkLocale>
                                </li>
                            </ul>
                        </div>
                        <div v-if="loading" class="mt-6 space-y-3">
                            <div
                                v-for="i in 3"
                                :key="String(i)"
                                class="animate-pulse flex gap-4 rounded-xl border border-gray-100 p-4 bg-gray-50"
                            >
                                <div class="flex-1">
                                    <div class="mb-1 flex items-center gap-2">
                                        <span
                                            class="rounded-full px-2 py-0.5 text-xs font-semibold bg-gray-200 text-gray-400 w-16 h-5"
                                        ></span>
                                        <div class="h-5 bg-gray-200 rounded w-32"></div>
                                    </div>
                                    <div class="h-4 bg-gray-100 rounded w-full mt-2"></div>
                                    <div class="h-4 bg-gray-100 rounded w-2/3 mt-2"></div>
                                </div>
                            </div>
                        </div>

                        <div v-if="!loading && search">
                            <div class="pt-6 flex items-center gap-2 text-sm text-gray-400">
                                <TextSearch class="w-4 h-4" /> <span>{{ t("search.results") }}</span>
                            </div>
                            <TransitionGroup
                                name="list"
                                tag="ul"
                                class="mt-4 space-y-3 max-h-[50vh] overflow-auto"
                            >
                                <li
                                    v-for="(item, i) in items"
                                    :key="item.id"
                                    :style="{ '--i': i }"
                                    class="flex gap-4 rounded-xl border border-gray-100 p-4 bg-white hover:bg-primary-50 transition-colors cursor-pointer"
                                    @click="selectItem(item)"
                                >
                                    <div class="flex-1">
                                        <div class="mb-1 flex flex-col items-start gap-2">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold bg-primary-100 text-primary-700"
                                            >
                                                {{ item.type }}
                                            </span>
                                            <h3
                                                class="font-medium text-primary-700"
                                                v-html="highlight(item.title, search)"
                                            ></h3>
                                        </div>
                                        <p
                                            class="text-sm text-gray-500 line-clamp-2"
                                            v-html="highlight(item.content, search)"
                                        ></p>
                                    </div>
                                </li>
                            </TransitionGroup>
                        </div>

                        <div
                            v-if="!loading && search && items.length === 0"
                            class="text-sm text-gray-400 text-center py-6"
                        >
                            {{ t("search.no-results") }}
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style>
.p-search-modal__overlay {
    transition: opacity 0.25s ease-in-out, backdrop-filter 0.25s ease-in-out;
}
.p-search-modal__content {
    transition: opacity 0.25s ease-in-out, transform 0.25s ease-in-out;
}

.fade-blur-enter-active .p-search-modal__content {
    transition-delay: 100ms;
}

/* ---------- ENTER ---------- */
.fade-blur-enter-from .p-search-modal__overlay {
    opacity: 0;
}

.fade-blur-enter-from .p-search-modal__content {
    opacity: 0;
    transform: scale(0.9);
}

/* ---------- LEAVE ---------- */
.fade-blur-leave-from .p-search-modal__overlay {
    opacity: 1;
}

.fade-blur-leave-to .p-search-modal__overlay {
    opacity: 0;
}

.fade-blur-leave-from .p-search-modal__content {
    opacity: 1;
    transform: scale(1);
}

.fade-blur-leave-to .p-search-modal__content {
    opacity: 0;
    transform: scale(0.9);
}

.list-enter-active {
    transition: opacity 0.35s ease, transform 0.35s ease;
}
.list-enter-from {
    opacity: 0;
    transform: translateY(6px);
}
.list-move {
    transition: transform 0.35s ease, opacity 0.35s ease;
}

.list-enter-active {
    transition-delay: calc(var(--i) * 60ms);
}

.search-highlight {
    background: rgba(99, 102, 241, 0.15);
    color: #4338ca;
    padding: 0 0.15em;
    border-radius: 4px;
    font-weight: 500;
}
</style>
