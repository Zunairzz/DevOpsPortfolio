import { useEffect, useRef, useState } from "react";
import {
    AnimatePresence,
    motion as Motion,
    useMotionValue,
    useMotionValueEvent,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";
import { CATEGORIES, GITHUB_USER, PROJECTS } from "../data/projects";
import { EASE } from "./ease";
import Mockup from "./Mockup";
import { SectionHeader } from "./Motion";
import SwipeNav from "./SwipeNav";

const LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));
const pad = (n) => String(n).padStart(2, "0");
const codeUrl = (p) => (p.repo && !p.private ? `https://github.com/${GITHUB_USER}/${p.repo}` : null);

const FEATURED = PROJECTS.filter((p) => p.featured);
const OTHERS = PROJECTS.filter((p) => !p.featured);
const WIDE_QUERY = "(min-width: 881px) and (prefers-reduced-motion: no-preference)";

/* ---------- Featured: vertical scroll drives a horizontal gallery ---------- */

function useWide() {
    const [wide, setWide] = useState(() => window.matchMedia(WIDE_QUERY).matches);
    useEffect(() => {
        const m = window.matchMedia(WIDE_QUERY);
        const on = () => setWide(m.matches);
        m.addEventListener("change", on);
        return () => m.removeEventListener("change", on);
    }, []);
    return wide;
}

function Panel({ p, i }) {
    const code = codeUrl(p);
    return (
        <article className={`panel cat-${p.category}`}>
            <div className="panel-visual">
                <Mockup p={p} />
            </div>
            <div className="panel-info">
                <div className="panel-meta">
                    <span className="panel-num">{pad(i + 1)}</span>
                    <span>{LABEL[p.category]}</span>
                    {p.live && <span className="panel-live"><span className="dot" />Live</span>}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="panel-foot">
                    <ul className="panel-tech">{p.tech.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>
                    <div className="panel-links">
                        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="round-link" aria-label={`Open ${p.title} live`}><i className="fas fa-arrow-right diag" /></a>}
                        {code && <a href={code} target="_blank" rel="noopener noreferrer" className="round-link" aria-label={`${p.title} source code`}><i className="fab fa-github" /></a>}
                        {p.private && !p.live && <span className="panel-private"><i className="fas fa-lock" /> {p.privateLabel ?? "Private code"}</span>}
                    </div>
                </div>
            </div>
        </article>
    );
}

function FeaturedGallery() {
    const wide = useWide();
    const wrap = useRef(null);
    const track = useRef(null);
    const [dist, setDist] = useState(0);
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (!wide) return;
        const measure = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(track.current);
        window.addEventListener("resize", measure);
        return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
    }, [wide]);

    const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
    const x = useTransform(scrollYProgress, (v) => -v * dist);
    const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
    useMotionValueEvent(scrollYProgress, "change", (v) =>
        setActive(Math.min(FEATURED.length - 1, Math.round(v * (FEATURED.length - 1)))),
    );

    // Tabbing to a project scrolls the page until that project is centred.
    const onFocus = (e) => {
        const panel = e.target.closest(".panel");
        if (!panel || !e.target.matches(":focus-visible")) return;
        const offset = Math.min(dist, Math.max(0, panel.offsetLeft - (window.innerWidth - panel.offsetWidth) / 2));
        const top = wrap.current.getBoundingClientRect().top + window.scrollY + offset;
        if (window.__lenis) window.__lenis.scrollTo(top);
        else window.scrollTo(0, top);
    };

    if (!wide) {
        return (
            <>
                <div className="container">
                    <SwipeNav listRef={track} count={FEATURED.length} label="Featured projects" />
                </div>
                <div className="gallery-native" ref={track}>
                    {FEATURED.map((p, i) => <Panel key={p.title} p={p} i={i} />)}
                </div>
            </>
        );
    }

    return (
        <div className="gallery" ref={wrap} style={{ height: `calc(100vh + ${dist}px)` }}>
            <div className="gallery-sticky">
                <div className="container gallery-head">
                    <span className="gallery-count">
                        <b>{pad(active + 1)}</b> / {pad(FEATURED.length)}
                    </span>
                    <span className="gallery-title">{FEATURED[active].title}</span>
                    <span className="gallery-hint">Keep scrolling <i className="fas fa-arrow-right" /></span>
                </div>
                <Motion.div className="gallery-track" ref={track} style={{ x }} onFocus={onFocus}>
                    {FEATURED.map((p, i) => <Panel key={p.title} p={p} i={i} />)}
                </Motion.div>
                <div className="container">
                    <div className="gallery-progress"><Motion.span style={{ scaleX: bar }} /></div>
                </div>
            </div>
        </div>
    );
}

/* ---------- Everything else: an index list with a cursor preview ---------- */

function WorkIndex() {
    const [filter, setFilter] = useState("all");
    const [hover, setHover] = useState(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 });
    const sy = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 });

    const cats = CATEGORIES.filter((c) => c.id === "all" || OTHERS.some((p) => p.category === c.id));
    const list = filter === "all" ? OTHERS : OTHERS.filter((p) => p.category === filter);

    return (
        <div className="work-index" onMouseMove={(e) => { mx.set(Math.min(e.clientX, window.innerWidth - 400)); /* keeps the preview card on screen */ my.set(e.clientY); }}>
            <div className="index-head">
                <h3>More work</h3>
                <div className="index-filters" role="tablist" aria-label="Filter projects">
                    {cats.map((c) => (
                        <button key={c.id} role="tab" aria-selected={filter === c.id} className={filter === c.id ? "active" : ""} onClick={() => setFilter(c.id)}>
                            {c.label}
                            <sup>{c.id === "all" ? OTHERS.length : OTHERS.filter((p) => p.category === c.id).length}</sup>
                        </button>
                    ))}
                </div>
            </div>

            <ul className="index-list" onMouseLeave={() => setHover(null)}>
                <AnimatePresence mode="popLayout" initial={false}>
                    {list.map((p, i) => {
                        const href = p.live || codeUrl(p);
                        const Row = href ? "a" : "div";
                        return (
                            <Motion.li
                                key={p.title}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35, delay: i * 0.025, ease: EASE }}
                                className={`cat-${p.category}`}
                                onMouseEnter={() => setHover(p)}
                            >
                                <Row className="index-row" {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}>
                                    <span className="index-num">{pad(i + 1)}</span>
                                    <span className="index-main">
                                        <span className="index-title">{p.title}</span>
                                        <span className="index-desc">{p.description}</span>
                                    </span>
                                    <span className="index-cat">{LABEL[p.category]}</span>
                                    <span className="index-tech">{p.tech.slice(0, 3).join(" · ")}</span>
                                    <span className="index-go">
                                        {href ? <i className={p.live ? "fas fa-arrow-right diag" : "fab fa-github"} /> : <i className="fas fa-lock" title={p.privateLabel ?? "Private"} />}
                                    </span>
                                </Row>
                            </Motion.li>
                        );
                    })}
                </AnimatePresence>
            </ul>

            <Motion.div
                className={`cursor-preview ${hover ? `cat-${hover.category}` : ""}`}
                style={{ x: sx, y: sy }}
                animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.85 }}
                transition={{ duration: 0.3, ease: EASE }}
                aria-hidden="true"
            >
                {hover && <Mockup p={hover} />}
            </Motion.div>
        </div>
    );
}

const Projects = () => (
    <section id="projects" className="section projects-section">
        <div className="container">
            <SectionHeader model="devices" modelSide="left" index={6} label="Work" title="Selected projects" subtitle="Things I designed, built and shipped. The main ones first, then the full index." />
        </div>
        <FeaturedGallery />
        <div className="container">
            <WorkIndex />
        </div>
    </section>
);

export default Projects;
