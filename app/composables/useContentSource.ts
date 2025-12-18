import { useAsyncData } from "nuxt/app";
import type { Collections, BlogCollectionItem, NewsCollectionItem } from "@nuxt/content";
import { unified } from "unified";
import rehypeStringify from "rehype-stringify";

// Feature flag: switch between Nuxt Content y un CMS externo
const USE_EXTERNAL_CMS = false; // Cambia a true para usar el CMS externo

// Simulación de fetch externo (reemplaza por tu lógica real)
async function fetchFromExternalCMS(type: string, opts: any = {}) {
    // Aquí iría la llamada real a tu CMS externo
    // Por ejemplo: return await $fetch(`/api/cms/${type}`)
    return opts.slug ? null : [];
}

const cleanPath = (path: string, locale: string) => {
    return path.replace(new RegExp(`\\.${locale}$`), "");
};

const cleanSlug = (slug: string) => {
    return slug.replace("/", "");
};

function minimarkToHtml(ast: any, parentTag = "") {
    if (!ast || !ast.value) return "";

    return ast.value
        .map((node: any) => {
            const [tag, attrs = {}, content] = node;

            const attrString = Object.entries(attrs)
                .map(([key, val]) => `${key}="${val}"`)
                .join(" ");
            const openTag = attrString ? `<${tag} ${attrString}>` : `<${tag}>`;
            const closeTag = tag === "img" || tag === "br" ? "" : `</${tag}>`;

            let innerHtml = "";
            if (Array.isArray(content)) {
                innerHtml = content.map((child: any) => minimarkToHtml({ value: [child] }, tag)).join("");
            } else if (content !== undefined && content !== null) {
                innerHtml = String(content)
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;");
            }

            if (tag === "img" && attrs.src && !innerHtml) {
                return `<img ${attrString} />`;
            }

            return `${openTag}${innerHtml}${closeTag}`;
        })
        .join("\n");
}

// const parseMarkdownToHtml = async (markdownContent: any) => {
//     const result = await unified()
//         .use(remarkParse)
//         .use(remarkMdc)
//         .use(rehypeStringify)
//         .process(markdownContent);

//     return String(result);
// };

/**
 * Abstracción para obtener contenido de Nuxt Content o CMS externo.
 * @param type - Colección (ej: 'blog', 'news')
 * @param opts - { sort, where, slug }
 *   - slug: si se pasa, busca un solo item
 *   - sort, where: para listados
 */
export function useContentSource() {
    return {
        fetchBySlug(postType: keyof Collections, lang: Ref<string>, slug: string) {
            slug = cleanSlug(slug);

            return useAsyncData(
                `${postType}-${slug}-${unref(lang)}`,
                async () => {
                    const data = await queryCollection(postType)
                        .path(`/${postType}/${slug}.${unref(lang)}`)
                        .first();

                    // return {
                    //     ...data,
                    //     body: await parseMarkdownToHtml(data?.rawbody || ""),
                    // };
                    if (data?.body) {
                        // @ts-ignore
                        // @ts-ignore
                        // data.content = minimarkToHtml(data.body);
                    }

                    return {
                        ...data,
                        // content: minimarkToHtml(data?.body),
                    } as (NewsCollectionItem | BlogCollectionItem) & { content: string };
                },
                {
                    watch: [lang],
                }
            );
        },
        fetchAll(postType: keyof Collections, lang: Ref<string>, limit?: number) {
            return useAsyncData(
                `${postType}-list-${unref(lang)}`,
                async () => {
                    let query = queryCollection(postType).where("lang", "=", unref(lang));
                    if (limit) {
                        query = query.limit(limit);
                    }

                    const data = await query
                        .select("id", "path", "title", "author", "date", "description", "slug", "tags")
                        .all();

                    return data.map((a) => {
                        const slug = a.path.replace(/\/$/, "").split("/").pop() || "";

                        return {
                            ...a,
                            slug: cleanPath(slug, unref(lang)),
                        };
                    });
                },
                {
                    watch: [lang],
                }
            );
        },
    };
}
