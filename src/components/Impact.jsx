import { useRef, useSyncExternalStore } from "react";
import { CASES, EXTRAS, METRICS } from "../data/impact";
import { CountUp, Reveal, SectionHeader } from "./Motion";
import SwipeNav from "./SwipeNav";

const pad = (n) => String(n).padStart(2, "0");

// Below this width the case studies are a swipeable row (see .case-list in index.css).
const narrow = window.matchMedia("(max-width: 880px)");
const watchNarrow = (cb) => {
    narrow.addEventListener("change", cb);
    return () => narrow.removeEventListener("change", cb);
};

const StepArrow = () => (
    <span className="case-arrow" aria-hidden="true"><i className="fas fa-arrow-right" /></span>
);

const Impact = () => {
    const list = useRef(null);
    const swipeable = useSyncExternalStore(watchNarrow, () => narrow.matches);

    return (
    <section id="impact" className="section impact-section">
        <div className="container">
            <SectionHeader model="earbuds"
                index={2}
                label="Impact"
                title="What my work changed"
                subtitle="Not a list of tools. Real problems at work and in my own products, what I built, and what got better for the business and its users."
            />

            <div className="impact-metrics">
                {METRICS.map((m, i) => (
                    <Reveal key={m.label} delay={i * 0.06} className="impact-metric">
                        <span className="impact-num"><CountUp to={m.to} suffix={m.suffix} /></span>
                        <span className="impact-label">{m.label}</span>
                    </Reveal>
                ))}
            </div>

            <SwipeNav listRef={list} count={CASES.length} label="Case studies" />
            {/* focusable while it scrolls, so the arrow keys can move it */}
            <ol ref={list} className="case-list" aria-label="Case studies" tabIndex={swipeable ? 0 : undefined}>
                {CASES.map((c, i) => (
                    <Reveal as="li" key={c.title} className="case">
                        <div className="case-head">
                            <span className="case-num">{pad(i + 1)}</span>
                            <span className="case-tag"><i className={`fas ${c.icon}`} /> {c.tag}</span>
                            <h3>{c.title}</h3>
                        </div>
                        <div className="case-steps">
                            <div className="case-step">
                                <small>Problem</small>
                                <p>{c.problem}</p>
                            </div>
                            <div className="case-step">
                                <StepArrow />
                                <small>What I did</small>
                                <p>{c.work}</p>
                            </div>
                            <div className="case-step is-result">
                                <StepArrow />
                                <small><i className="fas fa-arrow-trend-up" /> Result</small>
                                <p>{c.result}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </ol>

            <ul className="impact-extras">
                {EXTRAS.map((e, i) => (
                    <Reveal as="li" key={e.text} delay={i * 0.05}>
                        <i className={`fas ${e.icon}`} />
                        <span>{e.text}</span>
                    </Reveal>
                ))}
            </ul>
        </div>
    </section>
    );
};

export default Impact;
