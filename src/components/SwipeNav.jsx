import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

/** Counter and previous/next buttons for a row that scrolls sideways on small screens. */
export default function SwipeNav({ listRef, count, label }) {
    const [active, setActive] = useState(0);

    const leftOf = (i) => {
        const cards = listRef.current.children;
        return cards[i].offsetLeft - cards[0].offsetLeft;
    };

    useEffect(() => {
        const list = listRef.current;
        const onScroll = () => {
            const cards = [...list.children];
            const atEnd = list.scrollLeft >= list.scrollWidth - list.clientWidth - 4;
            const distance = (c) => Math.abs(c.offsetLeft - cards[0].offsetLeft - list.scrollLeft);
            const nearest = cards.reduce((best, c, i) => (distance(c) < distance(cards[best]) ? i : best), 0);
            setActive(atEnd && list.scrollLeft > 0 ? count - 1 : nearest);
        };
        list.addEventListener("scroll", onScroll, { passive: true });
        return () => list.removeEventListener("scroll", onScroll);
    }, [listRef, count]);

    const go = (i) => {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        listRef.current.scrollTo({ left: leftOf(i), behavior: calm ? "auto" : "smooth" });
    };

    return (
        <div className="swipe-nav" role="group" aria-label={label}>
            <span className="swipe-count"><b>{pad(active + 1)}</b> / {pad(count)}</span>
            <span className="swipe-bar" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / count})` }} /></span>
            <button type="button" aria-label="Previous" disabled={active === 0} onClick={() => go(active - 1)}>
                <i className="fas fa-arrow-right is-back" />
            </button>
            <button type="button" aria-label="Next" disabled={active === count - 1} onClick={() => go(active + 1)}>
                <i className="fas fa-arrow-right" />
            </button>
        </div>
    );
}
