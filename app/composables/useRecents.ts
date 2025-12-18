import { ref } from "vue";

const RECENTS_KEY = "search_recents";
const MAX_RECENTS = 8;

type RecentItem = {
    path: string;
    locale?: string;
    [key: string]: any;
};

export const useRecents = () => {
    const recents = ref<RecentItem[]>(getRecents());

    function getRecents(): RecentItem[] {
        try {
            return JSON.parse(localStorage.getItem(RECENTS_KEY) || "[]");
        } catch {
            return [];
        }
    }

    function save(items: RecentItem[]) {
        localStorage.setItem(RECENTS_KEY, JSON.stringify(items));
        recents.value = items;
    }

    function addRecent(item: RecentItem) {
        const items = getRecents().filter((i) => !(i.path === item.path && i.locale === item.locale));

        items.unshift(item);

        if (items.length > MAX_RECENTS) {
            items.length = MAX_RECENTS;
        }

        save(items);
    }

    function addRecents(newItems: RecentItem[]) {
        if (!Array.isArray(newItems) || !newItems.length) return;

        const map = new Map<string, RecentItem>();

        // Primero los nuevos (tienen prioridad)
        for (const item of newItems) {
            map.set(`${item.locale || ""}:${item.path}`, item);
        }

        // Luego los existentes
        for (const item of getRecents()) {
            const key = `${item.locale || ""}:${item.path}`;
            if (!map.has(key)) {
                map.set(key, item);
            }
        }

        const merged = Array.from(map.values()).slice(0, MAX_RECENTS);
        save(merged);
    }

    function clearRecents() {
        localStorage.removeItem(RECENTS_KEY);
        recents.value = [];
    }

    return {
        recents,
        addRecent,
        addRecents,
        clearRecents,
    };
};
