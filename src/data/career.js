// Taken from the resume (public/M_Zunair_Sarwar_Resume.pdf). Keep both in sync.
export const RESUME_URL = "/M_Zunair_Sarwar_Resume.pdf";

export const JOBS = [
    {
        role: "Senior Software Engineer",
        company: "Device diagnostics company",
        period: "May 2023 – Present",
        current: true,
        points: [
            "Built MoboCheck in Java, Spring Boot and JavaFX to diagnose Apple and Android phones and tablets, with MQTT and event listeners for real-time reporting.",
            "Added device testing, secure data erasure, label printing and cloud sync for device history and results.",
            "Lead developer of the AirPods diagnostics app: fault detection, secure erase and cloud-synced results.",
        ],
        tech: ["Java", "Spring Boot", "JavaFX", "MQTT", "AWS"],
    },
    {
        role: "Java Software Engineer",
        company: "ABL Asset Management",
        period: "Sep 2022 – Apr 2023",
        points: [
            "Built a Java financial reporting system on Oracle that generates FMR reports and cut down the fund department's monthly reporting work.",
        ],
        tech: ["Java", "Oracle", "JSF"],
    },
    {
        role: "Java Software Engineer",
        company: "XStak",
        period: "Sep 2021 – Aug 2022",
        points: [
            "Built the Omni Channel Engine that connects e-commerce brands with order management, inventory tracking and courier services.",
            "Integrated courier booking and delivery flows, real-time inventory and automated order processing.",
        ],
        tech: ["Java", "Spring Boot", "Microservices"],
    },
];

export const EDUCATION = { degree: "BS Computer Science", school: "Virtual University of Pakistan", year: "2023" };

// How a freelance project runs, step by step. Matches how I actually take work.
export const PROCESS = [
    { icon: "fa-comments", title: "Free 20-min call", text: "You tell me the problem. I ask questions until I understand what success looks like for your business." },
    { icon: "fa-file-signature", title: "Fixed price + milestones", text: "A written scope, a fixed price and small milestones. You only pay for a milestone once you have seen it working." },
    { icon: "fa-code-branch", title: "Build in the open", text: "Code in your GitHub from day one, a live preview link, and a short progress update after every working session." },
    { icon: "fa-rocket", title: "Launch + handover", text: "Deployed on your account, with a README and a walkthrough, plus 2 weeks of free fixes after launch." },
];

export const FAQ = [
    { q: "What kind of projects do you take?", a: "Spring Boot or Node.js backends and APIs, Next.js / React web apps and dashboards, online stores, and integrations such as payments, couriers and Jira. Android apps in Kotlin too." },
    { q: "When are you available?", a: "I have a full-time job, so freelance work happens on weekends and some evenings (Pakistan time, GMT+5). I reply to messages within 24 hours." },
    { q: "How do payments work?", a: "Fixed price per project, split into milestones. Upwork or direct bank transfer, whichever you prefer." },
    { q: "Do I own the code?", a: "Yes. Everything lives in your repository and on your hosting account. Nothing is locked to me." },
    { q: "Can you fix or extend an existing project?", a: "Yes. I start by reading the code and sending you a short list of what I found and what I would change, before any work is charged." },
];
