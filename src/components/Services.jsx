import { useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "motion/react";
import { Reveal, SectionHeader } from "./Motion";

const SERVICES = [
    { icon: "fa-server", title: "Backend & APIs", text: "Secure, scalable backends with Spring Boot or Node.js: REST APIs, microservices, Kafka and MQTT messaging." },
    { icon: "fa-laptop-code", title: "Full Stack Web Apps", text: "Dashboards, SaaS tools and online stores with React and Next.js, from database to deployment." },
    { icon: "fa-mobile-screen", title: "Android Apps", text: "Native Android apps in Kotlin and Jetpack Compose, with offline storage, media and document features." },
    { icon: "fa-project-diagram", title: "Integrations", text: "Payment gateways, courier APIs, Jira and other third-party platforms wired into your system." },
    { icon: "fa-rocket", title: "DevOps & Deployment", text: "Docker, CI/CD pipelines and deployments on AWS, Vercel or Cloudflare, so releases are fast and safe." },
    { icon: "fa-robot", title: "AI Automation", text: "AI-powered tools and workflows that remove repetitive work, built on modern coding agents." },
];

const GLIDE = { type: "spring", stiffness: 380, damping: 36 };

/** Service rows sharing one highlight that glides to whichever row the mouse is on. */
function ServiceList() {
    const wrap = useRef(null);
    const reduce = useReducedMotion();
    // jump: the highlight was hidden, so it appears in place instead of flying in.
    const [spot, setSpot] = useState({ on: false, y: 0, height: 0, jump: true });

    const enter = (e) => {
        if (e.pointerType !== "mouse") return;
        const { offsetTop: y, offsetHeight: height } = e.currentTarget;
        setSpot((s) => ({ on: true, y, height, jump: !s.on }));
    };
    const move = (e) => {
        const row = e.target.closest(".service-row");
        if (!row) return;
        const r = row.getBoundingClientRect();
        wrap.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        wrap.current.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const glide = spot.jump || reduce ? { duration: 0 } : GLIDE;

    return (
        <div className="service-wrap" ref={wrap} onPointerMove={move} onPointerLeave={() => setSpot((s) => ({ ...s, on: false }))}>
            <Motion.div
                className="service-spot"
                aria-hidden="true"
                initial={false}
                animate={{ y: spot.y, height: spot.height, opacity: spot.on ? 1 : 0 }}
                transition={{ y: glide, height: glide, opacity: { duration: 0.25 } }}
            />
            <ol className="service-list">
                {SERVICES.map((s, i) => (
                    <Reveal as="li" key={s.title} delay={i * 0.04} className="service-row" onPointerEnter={enter}>
                        <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                        <h3><span>{s.title}</span></h3>
                        <p>{s.text}</p>
                        <span className="service-icon"><i className={`fas ${s.icon}`} /></span>
                    </Reveal>
                ))}
            </ol>
        </div>
    );
}

const Services = () => (
    <section id="services" className="section">
        <div className="container">
            <SectionHeader model="database" index={5} label="Services" title="What I can do for you" subtitle="End to end: from the database and APIs to the screen your users touch." />
            <ServiceList />
        </div>
    </section>
);

export default Services;
