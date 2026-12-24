import { CountUp, Parallax, Reveal, SectionHeader } from "./Motion";
import { EMAIL_LINK } from "../data/contact";

const STATS = [
    { to: 3, suffix: "+", label: "Years experience" },
    { to: 15, suffix: "+", label: "Projects completed" },
    { to: 5, suffix: "+", label: "Happy clients" },
];

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container about-wrapper">
                <div className="about-content">
                    <SectionHeader index={1} label="About" title="Backend at heart, full stack by trade." align="left" />
                    <Reveal as="p" className="about-text-lg">
                        I'm a <span className="highlight">Full Stack Developer</span> focused on backend engineering
                        and system architecture. I build scalable, secure and reliable applications.
                    </Reveal>
                    <Reveal as="p" className="about-text" delay={0.08}>
                        I've built enterprise diagnostic systems, e-commerce platforms and financial reporting tools.
                        I enjoy clean APIs and event-driven architecture, with performance, security and
                        maintainability built in from day one.
                    </Reveal>

                    <Reveal className="about-stats" delay={0.12}>
                        {STATS.map((s) => (
                            <div className="stat-item" key={s.label}>
                                <span className="stat-number"><CountUp to={s.to} suffix={s.suffix} /></span>
                                <span className="stat-label">{s.label}</span>
                            </div>
                        ))}
                    </Reveal>

                    <Reveal className="about-cta" delay={0.16}>
                        <a {...EMAIL_LINK} className="btn btn-primary">Let's talk <i className="far fa-envelope"></i></a>
                        <a href="#projects" className="btn btn-ghost">See projects</a>
                    </Reveal>
                </div>

                <Parallax className="about-visual" speed={36}>
                    <div className="terminal-window">
                        <div className="terminal-header">
                            <span className="terminal-dot red"></span>
                            <span className="terminal-dot yellow"></span>
                            <span className="terminal-dot green"></span>
                            <span className="terminal-title">~/zunair · about.json</span>
                        </div>
                        <pre className="terminal-body"><code>
<span className="prompt">$</span> <span className="cmd">cat</span> about.json{"\n"}
{"{"}{"\n"}
{"  "}<span className="key">"role"</span>: <span className="string">"Full Stack Developer"</span>,{"\n"}
{"  "}<span className="key">"focus"</span>: <span className="string">"Scalable backends"</span>,{"\n"}
{"  "}<span className="key">"stack"</span>: [{"\n"}
{"    "}<span className="string">"Java"</span>, <span className="string">"Spring Boot"</span>, <span className="string">"Kafka"</span>,{"\n"}
{"    "}<span className="string">"React"</span>, <span className="string">"Next.js"</span>, <span className="string">"Kotlin"</span>{"\n"}
{"  "}],{"\n"}
{"  "}<span className="key">"open_to"</span>: <span className="string">"freelance + full-time"</span>{"\n"}
{"}"}{"\n"}
<span className="prompt">$</span> <span className="cursor" />
                        </code></pre>
                    </div>
                </Parallax>
            </div>
        </section>
    );
};

export default About;
