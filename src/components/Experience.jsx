import { EDUCATION, JOBS, RESUME_URL } from "../data/career";
import { Reveal, SectionHeader } from "./Motion";

const Experience = () => (
    <section id="experience" className="section">
        <div className="container">
            <SectionHeader model="rack" modelSide="left" index={3} label="Experience" title="Where I've built things" subtitle="Java and Spring Boot in production since 2021: device diagnostics, fintech reporting and e-commerce." />

            <ol className="timeline">
                {JOBS.map((j) => (
                    <Reveal as="li" key={j.company} className={`job ${j.current ? "is-current" : ""}`}>
                        <div className="job-when">
                            <span className="job-dot" />
                            <span className="job-period">{j.period}</span>
                            {j.current && <span className="job-now"><span className="dot" /> Now</span>}
                        </div>
                        <div className="job-body">
                            <h3>{j.role}</h3>
                            <p className="job-company">{j.company}</p>
                            <ul className="job-points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                            <div className="job-tech">{j.tech.map((t) => <span key={t}>{t}</span>)}</div>
                        </div>
                    </Reveal>
                ))}
            </ol>

            <Reveal className="career-foot">
                <div className="edu">
                    <i className="fas fa-graduation-cap" />
                    <span><b>{EDUCATION.degree}</b> · {EDUCATION.school} · {EDUCATION.year}</span>
                </div>
                <a className="btn btn-primary" href={RESUME_URL} download>
                    Download CV <i className="fas fa-download" />
                </a>
            </Reveal>
        </div>
    </section>
);

export default Experience;
