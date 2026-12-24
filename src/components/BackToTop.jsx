import { useState } from "react";
import { AnimatePresence, motion as Motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

/** Floating arrow that appears after the first screen. Its ring shows how far down the page you are. */
export default function BackToTop() {
    const { scrollY, scrollYProgress } = useScroll();
    const [show, setShow] = useState(false);
    const reduce = useReducedMotion();
    useMotionValueEvent(scrollY, "change", (y) => setShow(y > window.innerHeight * 0.8));

    const toTop = () => {
        document.getElementById("main").focus({ preventScroll: true });
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo(0, 0);
    };

    return (
        <AnimatePresence>
            {show && (
                <Motion.button
                    type="button"
                    className="back-to-top"
                    aria-label="Back to top"
                    title="Back to top"
                    onClick={toTop}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : 16 }}
                    transition={{ duration: 0.25 }}
                >
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <Motion.circle cx="24" cy="24" r="22.5" style={{ pathLength: scrollYProgress }} />
                    </svg>
                    <i className="fas fa-arrow-up" />
                </Motion.button>
            )}
        </AnimatePresence>
    );
}
