export const formatRelativeDate = (date: Date | string | number, lang = "es") => {
    const datetime = typeof date === "string" ? new Date(date.replaceAll("-", "/")) : new Date(date);

    const now = new Date();
    const diff = datetime.getTime() - now.getTime();

    const seconds = Math.round(diff / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);
    const weeks = Math.round(days / 7);
    const months = Math.round(days / 30);
    const years = Math.round(days / 365);

    if (lang === "qu" || lang === "que") {
        if (Math.abs(seconds) < 60) return "kunanlla";
        if (Math.abs(minutes) < 60) return `${Math.abs(minutes)} minutu ñawpaq`;
        if (Math.abs(hours) < 24) return `${Math.abs(hours)} hora ñawpaq`;
        if (Math.abs(days) < 7) return `${Math.abs(days)} p’unchaw ñawpaq`;
        if (Math.abs(weeks) < 5) return `${Math.abs(weeks)} semana ñawpaq`;
        if (Math.abs(months) < 12) return `${Math.abs(months)} killa ñawpaq`;
        return `${Math.abs(years)} wata ñawpaq`;
    }

    const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });

    if (Math.abs(seconds) < 60) return rtf.format(seconds, "second");
    if (Math.abs(minutes) < 60) return rtf.format(minutes, "minute");
    if (Math.abs(hours) < 24) return rtf.format(hours, "hour");
    if (Math.abs(days) < 7) return rtf.format(days, "day");
    if (Math.abs(weeks) < 5) return rtf.format(weeks, "week");
    if (Math.abs(months) < 12) return rtf.format(months, "month");

    return rtf.format(years, "year");
};

export const formatDate = (date: Date | string | number, lang = "es") => {
    const datetime = typeof date === "string" ? new Date(date.replaceAll("-", "/")) : new Date(date);
    return new Intl.DateTimeFormat(lang, {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(datetime);
};
