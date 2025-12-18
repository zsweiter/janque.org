import MiniSearch from "minisearch";

const normalizeQuery = (q: string) => q.trim();
type ParsedId = {
    slug: string | null;
    locale: string | null;
    hash: string | null;
};

const PARSE_ID_RE = /\/([^\/\.#]+)\.([a-z]{2,3})(?:#(.+))?$/i;
const parseId = (id: string): ParsedId => {
    if (typeof id !== "string") {
        return { slug: null, locale: null, hash: null };
    }

    const match = id.match(PARSE_ID_RE);

    if (!match) {
        return { slug: null, locale: null, hash: null };
    }

    const [, slug, locale, hash] = match;

    return {
        slug: slug || null,
        locale: locale?.toLowerCase() || null,
        hash: hash ? `#${hash}` : null,
    };
};

const mapResults = (items: any[], type: string, locale: string) => {
    return items
        .map((item) => {
            const path = String(item.id.replace(/\/$/, "").split("/").pop() || "");
            const { slug, locale: parsedLocale, hash } = parseId(item.id);
            return {
                ...item,
                path: `${type}/${path.replace(new RegExp(`\\.${locale}$`), "")}`,
                type,
                slug,
                locale: parsedLocale,
                hash: hash,
            };
        })
        .filter((a) => a.locale && a.slug);
};

export const useSearchableContent = (
    query: globalThis.Ref<string>,
    locale: string,
    options?: {
        debounceMs?: number;
        apiDelayMs?: number;
        minChars?: number;
    }
) => {
    const { debounceMs = 300, apiDelayMs = 500, minChars = 2 } = options || {};

    const miniSearch = ref<MiniSearch | null>(null);
    const loading = ref(false);
    const results = ref<any[]>([]);

    let debounceTimeout: ReturnType<typeof setTimeout> | null = null;
    let abortController: AbortController | null = null;

    if (!miniSearch.value) {
        miniSearch.value = new MiniSearch({
            fields: ["title", "content", "type", "path", "slug", "locale", "hash"],
            storeFields: ["title", "content", "type", "path", "slug", "locale", "hash"],
            searchOptions: {
                prefix: true,
                fuzzy: 0.2,
            },
        });

        useAsyncData("search-index", async () => {
            const [notices, posts] = await Promise.all([
                queryCollectionSearchSections("news", { ignoredTags: ["code"] }),
                queryCollectionSearchSections("blog", { ignoredTags: ["code"] }),
            ]);

            return [...mapResults(notices, "noticias", locale), ...mapResults(posts, "blog", locale)];
        }).then(({ data }) => {
            if (data.value) {
                miniSearch.value!.addAll(data.value as any[]);
            }
        });
    }

    watch(
        query,
        (newQuery) => {
            if (!miniSearch.value) return;

            const q = normalizeQuery(newQuery);

            if (debounceTimeout) clearTimeout(debounceTimeout);

            if (abortController) abortController.abort();
            abortController = new AbortController();

            if (q.length < minChars) {
                results.value = [];
                loading.value = false;
                return;
            }

            loading.value = true;

            debounceTimeout = setTimeout(async () => {
                try {
                    await new Promise((resolve, reject) => {
                        const t = setTimeout(resolve, apiDelayMs);
                        abortController?.signal.addEventListener("abort", () => {
                            clearTimeout(t);
                            reject();
                        });
                    });

                    if (abortController?.signal.aborted) return;

                    results.value = miniSearch.value!.search(q, {
                        prefix: true,
                        fuzzy: 0.2,
                    });

                    console.log({ results: results.value });
                } catch {
                    // búsqueda cancelada (esperado)
                } finally {
                    if (!abortController?.signal.aborted) {
                        loading.value = false;
                    }
                }
            }, debounceMs);
        },
        { immediate: true }
    );

    return {
        items: readonly(results),
        loading: readonly(loading),
        minChars,
    };
};
