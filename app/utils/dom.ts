type BlockScrollMode = "right" | "centered";

let scrollBlocked = false;

let originalStyles: {
    overflow?: string;
    paddingLeft?: string;
    paddingRight?: string;
} = {};

const getScrollbarWidth = () => window.innerWidth - document.documentElement.clientWidth;

/**
 * Blocks the body scroll and compensates for the scrollbar width
 */
export const blockScroll = (mode: BlockScrollMode = "right") => {
    if (scrollBlocked) return;

    const body = document.body;
    const scrollbarWidth = getScrollbarWidth();
    const computed = window.getComputedStyle(body);

    const paddingLeft = parseFloat(computed.paddingLeft) || 0;
    const paddingRight = parseFloat(computed.paddingRight) || 0;

    originalStyles = {
        overflow: body.style.overflow,
        paddingLeft: body.style.paddingLeft,
        paddingRight: body.style.paddingRight,
    };

    body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
        if (mode === "centered") {
            const half = scrollbarWidth / 2;
            body.style.paddingLeft = `${paddingLeft + half}px`;
            body.style.paddingRight = `${paddingRight + half}px`;
        } else {
            body.style.paddingRight = `${paddingRight + scrollbarWidth}px`;
        }
    }

    scrollBlocked = true;
};

/** Restores the body scroll to its original state */
export const unblockScroll = () => {
    if (!scrollBlocked) return;

    const body = document.body;

    body.style.overflow = originalStyles.overflow || "";
    body.style.paddingLeft = originalStyles.paddingLeft || "";
    body.style.paddingRight = originalStyles.paddingRight || "";

    scrollBlocked = false;
};
