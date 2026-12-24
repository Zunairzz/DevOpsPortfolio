import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { EASE } from "./ease";

const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Card that eases up into place as it scrolls in, then leans gently toward the
 * mouse. Only transform and opacity animate, so it stays smooth.
 */
export function TiltCard({ as = "div", className = "", children, index = 0, max = 5, ...rest }) {
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const srx = useSpring(rx, { stiffness: 150, damping: 20, mass: 0.6 });
    const sry = useSpring(ry, { stiffness: 150, damping: 20, mass: 0.6 });
    const Comp = motion[as];

    const onMove = (e) => {
        if (reduce || !canHover) return;
        const r = ref.current.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
        ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onLeave = () => {
        rx.set(0);
        ry.set(0);
    };

    return (
        <Comp
            ref={ref}
            className={`tilt-card ${className}`}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            style={reduce ? undefined : { rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: (index % 3) * 0.04, ease: EASE }}
            {...rest}
        >
            {children}
        </Comp>
    );
}

/**
 * Eyebrow + title + optional subtitle, revealed together. `model` reserves a
 * slot beside the text where the 3D scene draws that model (see three/models.js).
 */
export function SectionHeader({ index, label, title, subtitle, align = "center", model, modelSide = "right" }) {
    const reduce = useReducedMotion();
    const item = {
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
    };
    const header = (
        <motion.header
            className={`section-header ${align}`}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.06 }}
        >
            <motion.span className="eyebrow" variants={item}>
                <span className="eyebrow-num">{String(index).padStart(2, "0")}</span>
                {label}
            </motion.span>
            <motion.h2 className="section-title" variants={item}>{title}</motion.h2>
            {subtitle && <motion.p className="section-subtitle" variants={item}>{subtitle}</motion.p>}
        </motion.header>
    );
    if (!model) return header;
    return (
        <div className={`header-row model-${modelSide}`}>
            {header}
            <div className="model-slot" data-model={model} data-side={modelSide} aria-hidden="true" />
        </div>
    );
}

/** Generic fade-up wrapper. */
export function Reveal({ children, delay = 0, className, as = "div", y = 28, ...rest }) {
    const reduce = useReducedMotion();
    const Comp = motion[as];
    return (
        <Comp
            {...rest}
            className={className}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay, ease: EASE }}
        >
            {children}
        </Comp>
    );
}

/** Number that counts up when it comes into view. */
export function CountUp({ to, suffix = "" }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.8 });
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!inView) return;
        const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
        return () => c.stop();
    }, [inView, to]);
    return <span ref={ref}>{val.toLocaleString("en-US")}{suffix}</span>;
}

/** Thin gradient bar at the top showing how far down the page you are. */
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
    return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

/** Moves children at a different speed than the page while on screen. */
export function Parallax({ children, speed = 40, className }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
    return (
        <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
            {children}
        </motion.div>
    );
}
