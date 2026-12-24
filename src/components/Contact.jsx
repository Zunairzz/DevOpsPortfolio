import { useState } from "react";
import { EMAIL, EMAIL_LINK, SOCIALS, gmailCompose, mailto } from "../data/contact";
import { Reveal, SectionHeader } from "./Motion";

/** Turns the form into a ready-to-send email: subject, message and the sender's details. */
function draft(form) {
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const from = String(f.get("email") || "").trim();
    const subject = String(f.get("subject") || "").trim() || `Project inquiry from ${name}`;
    const body = `Hi Zunair,\n\n${String(f.get("message") || "").trim()}\n\nThanks,\n${name}\n${from}`;
    return { subject, body };
}

const Contact = () => {
    const [sent, setSent] = useState(null); // the draft that was opened in Gmail
    const [copied, setCopied] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        const d = draft(e.currentTarget);
        // Opened straight from the click, so pop-up blockers allow it.
        window.open(gmailCompose(d.subject, d.body), "_blank", "noopener,noreferrer");
        setSent(d);
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            /* clipboard blocked: the address is visible anyway */
        }
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <SectionHeader model="plane" modelSide="left" index={9} label="Contact" title="Have a project in mind?" subtitle="Open to freelance projects, full-time roles and long-term collaborations. I usually reply within 24 hours." />

                <div className="contact-wrapper">
                    <Reveal className="contact-info">
                        <div className="contact-link contact-email">
                            <a {...EMAIL_LINK} className="contact-email-main">
                                <span className="icon-box-small"><i className="far fa-envelope"></i></span>
                                <span><small>Email · opens Gmail</small>{EMAIL}</span>
                            </a>
                            <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address" title="Copy email">
                                <i className={copied ? "fas fa-check" : "far fa-copy"}></i>
                            </button>
                        </div>
                        {SOCIALS.map((s) => (
                            <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="contact-link">
                                <span className="icon-box-small"><i className={s.icon}></i></span>
                                <span><small>{s.label}</small>{s.handle}</span>
                                <i className="fas fa-arrow-right contact-arrow"></i>
                            </a>
                        ))}
                    </Reveal>

                    <Reveal className="contact-form-wrap" delay={0.1}>
                        {sent ? (
                            <div className="form-success" role="status">
                                <span className="success-icon"><i className="fas fa-paper-plane"></i></span>
                                <h3>Your email is ready in Gmail</h3>
                                <p>Check the new tab and press <b>Send</b>. Your message is already filled in.</p>
                                <div className="success-actions">
                                    <a className="btn btn-primary" href={gmailCompose(sent.subject, sent.body)} target="_blank" rel="noopener noreferrer">
                                        Open Gmail again <i className="fas fa-arrow-right"></i>
                                    </a>
                                    <a className="btn btn-ghost" href={mailto(sent.subject, sent.body)}>Use another mail app</a>
                                </div>
                                <button className="link-btn" onClick={() => setSent(null)}>Write a new message</button>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Name</label>
                                        <input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" required />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Your email</label>
                                        <input type="email" id="email" name="email" placeholder="you@company.com" autoComplete="email" required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input type="text" id="subject" name="subject" placeholder="Project or opportunity" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea id="message" name="message" rows="5" placeholder="Tell me about your project, timeline and budget…" required></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary btn-block">
                                    Send with Gmail <i className="fas fa-paper-plane"></i>
                                </button>
                                <p className="form-note">Opens Gmail with your message filled in. Just press Send.</p>
                            </form>
                        )}
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Contact;
