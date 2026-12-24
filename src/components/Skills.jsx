const SKILLS = [
    { icon: "fa-code", title: "Languages", items: ["Java", "TypeScript", "JavaScript", "Kotlin", "SQL", "PHP"] },
    { icon: "fa-server", title: "Backend", items: ["Spring Boot", "Quarkus", "Node.js", "REST APIs", "Microservices", "JavaFX"] },
    { icon: "fa-laptop-code", title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite", "MUI"] },
    { icon: "fa-mobile-screen", title: "Mobile", items: ["Android", "Jetpack Compose", "Media3", "OCR / PDF"] },
    { icon: "fa-database", title: "Databases", items: ["PostgreSQL", "Supabase", "Prisma", "MySQL", "Oracle", "MongoDB", "Redis"] },
    { icon: "fa-exchange-alt", title: "Messaging", items: ["Kafka", "RabbitMQ", "ActiveMQ", "MQTT"] },
    { icon: "fa-cloud", title: "DevOps & Cloud", items: ["Docker", "AWS", "Vercel", "Cloudflare", "CI/CD", "Git"] },
    { icon: "fa-robot", title: "AI Tooling", items: ["Claude Code", "AI agents", "Prompt tooling", "Automation"] },
];

import { SectionHeader, TiltCard } from "./Motion";
import SkillSphere from "./SkillSphere";

const ALL_TAGS = SKILLS.flatMap((s) => s.items);

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="container">
                <SectionHeader index={4} label="Skills" title="The tools I build with" subtitle="From JVM backends and message brokers to React frontends and native Android." />
                <SkillSphere tags={ALL_TAGS} />
                <p className="sphere-hint"><i className="fas fa-hand-pointer"></i> Drag the globe to spin it</p>
                <div className="skills-grid">
                    {SKILLS.map((s, i) => (
                        <TiltCard className="skill-category" key={s.title} index={i}>
                            <h3>
                                <i className={`fas ${s.icon}`}></i> {s.title}
                            </h3>
                            <ul className="skill-chips">
                                {s.items.map((i) => <li key={i}>{i}</li>)}
                            </ul>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
