import { useEffect } from "react";
import Lenis from "lenis";

/** Buttery page scrolling (Lenis). Anchor links glide too. Off with reduced motion. */
export function useSmoothScroll() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({
            // Higher lerp = page keeps up with a fast flick of the wheel, still eased.
            lerp: 0.18,
            wheelMultiplier: 1.15,
            touchMultiplier: 1.4,
            smoothWheel: true,
            anchors: { offset: -72 },
            autoRaf: true,
        });
        window.__lenis = lenis;
        return () => {
            lenis.destroy();
            delete window.__lenis;
        };
    }, []);
}
