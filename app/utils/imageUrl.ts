export function useImageUrl(path: string | undefined | null) {
    if (!path) return "";
    if (path.startsWith("http") || path.startsWith("//")) {
        return path;
    }
    const config = useRuntimeConfig();
    const siteUrl = config.public.siteUrl;
    // Remove leading slash if present to avoid double slashes if siteUrl has one
    const cleanPath = path.startsWith("/") ? path.substring(1) : path;
    const cleanSiteUrl = siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`;

    return `${cleanSiteUrl}${cleanPath}`;
}
