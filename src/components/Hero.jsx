import { motion as Motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import profileImg from "../assets/profile-680.webp";
import { EASE } from "./ease";
import { EMAIL_LINK, SOCIALS } from "../data/contact";
import { RESUME_URL } from "../data/career";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const rise = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

const Hero = () => {
    const reduce = useReducedMotion();
    const { scrollY } = useScroll();
    // Text drifts up and fades a little as you leave the hero.
    const y = useTransform(scrollY, [0, 600], [0, -80]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0.2]);

    return (
        <header id="hero" className="hero">
            <Motion.div className="container hero-container" style={reduce ? undefined : { y, opacity }}>
                <Motion.div className="hero-text" variants={stagger} initial={reduce ? false : "hidden"} animate="show">
                    <Motion.span variants={rise} className="availability">
                        <span className="dot"></span>Available for freelance projects
                    </Motion.span>
                    <Motion.h1 variants={rise}>
                        Hi, I'm Zunair.
                        <span className="gradient-text">I build software that scales.</span>
                    </Motion.h1>
                    <Motion.p variants={rise} className="hero-lead">
                        Full Stack Developer with 3+ years in Java Spring Boot, REST APIs and modern web apps.
                        I build reliable backends, clean frontends and Android apps that solve real business problems.
                    </Motion.p>
                    <Motion.div variants={rise} className="cta-group">
                        <a href="#projects" className="btn btn-primary">
                            View my work <i className="fas fa-arrow-right"></i>
                        </a>
                        <a {...EMAIL_LINK} className="btn btn-ghost">Hire me <i className="far fa-envelope"></i></a>
                    </Motion.div>
                    <Motion.div variants={rise} className="hero-meta">
                        <div className="hero-social">
                            {SOCIALS.map((s) => (
                                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}><i className={s.icon}></i></a>
                            ))}
                            <a {...EMAIL_LINK} aria-label="Email me" title="Email me"><i className="far fa-envelope"></i></a>
                        </div>
                        <a className="hero-cv" href={RESUME_URL} download><i className="fas fa-download" /> Download CV</a>
                        <span className="hero-stack">Java · Spring Boot · React · Next.js · Kotlin</span>
                    </Motion.div>
                </Motion.div>

                <Motion.div
                    className="hero-portrait"
                    initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.4, delay: 0.25, ease: EASE }}
                >
                    <div className="portrait-ring" aria-hidden="true" />
                    <img src={profileImg} alt="M. Zunair Sarwar" width="340" height="340" fetchPriority="high" />
                    <div className="portrait-badge">
                        <i className="fas fa-code-branch"></i>
                        <span><strong>20+</strong> repos on GitHub</span>
                    </div>
                </Motion.div>
            </Motion.div>

            <a href="#about" className="scroll-cue" aria-label="Scroll to About">
                <span className="mouse"><span className="wheel" /></span>
            </a>
        </header>
    );
};

export default Hero;
