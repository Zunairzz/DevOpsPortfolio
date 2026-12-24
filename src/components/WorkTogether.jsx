import { useState } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { FAQ, PROCESS } from "../data/career";
import { EMAIL_LINK } from "../data/contact";
import { EASE } from "./ease";
import { Reveal, SectionHeader } from "./Motion";

const WorkTogether = () => {
    const [open, setOpen] = useState(0);
    return (
        <section id="process" className="section">
            <div className="container">
                <SectionHeader index={8} label="Working together" title="How a project with me runs" subtitle="No surprises: you always know what is being built, what it costs and when you will see it." />

                <ol className="process">
                    {PROCESS.map((s, i) => (
                        <Reveal as="li" key={s.title} delay={i * 0.06} className="process-step">
                            <span className="process-num">{String(i + 1).padStart(2, "0")}</span>
                            <span className="process-icon"><i className={`fas ${s.icon}`} /></span>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </Reveal>
                    ))}
                </ol>

                <div className="faq-wrap">
                    <div className="faq-intro">
                        <h3>Questions clients ask</h3>
                        <p>Something else on your mind? Ask me directly.</p>
                        <a {...EMAIL_LINK} className="btn btn-ghost">Ask a question <i className="far fa-envelope" /></a>
                    </div>
                    <ul className="faq">
                        {FAQ.map((f, i) => {
                            const isOpen = open === i;
                            return (
                                <li key={f.q} className={isOpen ? "open" : ""}>
                                    <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                                        <span>{f.q}</span>
                                        <i className="fas fa-plus" />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <Motion.div
                                                className="faq-a"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: EASE }}
                                            >
                                                <p>{f.a}</p>
                                            </Motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default WorkTogether;
