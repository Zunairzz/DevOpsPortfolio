// Every contact link on the site comes from here. Set a value to null to hide it.
export const EMAIL = "zunairsarwar1@gmail.com";

export const SOCIALS = [
    { id: "github", label: "GitHub", handle: "Zunairzz", url: "https://github.com/Zunairzz", icon: "fab fa-github" },
    { id: "linkedin", label: "LinkedIn", handle: "zunair-sarwar", url: "https://www.linkedin.com/in/zunair-sarwar-401323221", icon: "fab fa-linkedin-in" },
    // Fill in the Instagram username and it shows up everywhere.
    { id: "instagram", label: "Instagram", handle: null, url: null, icon: "fab fa-instagram" },
].filter((s) => s.url);

const DEFAULT_SUBJECT = "Project inquiry from your portfolio";
const DEFAULT_BODY = "Hi Zunair,\n\nI saw your portfolio and would like to talk about a project.\n\nProject:\nTimeline:\nBudget:\n\nThanks,\n";

/** Gmail's "new message" page, already addressed to me, with subject and body filled in. */
export function gmailCompose(subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) {
    const q = new URLSearchParams({ view: "cm", fs: "1", to: EMAIL, su: subject, body });
    return `https://mail.google.com/mail/?${q.toString()}`;
}

/** Same message for people who use Outlook, Apple Mail or a phone mail app. */
export function mailto(subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) {
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const EMAIL_LINK = { href: gmailCompose(), target: "_blank", rel: "noopener noreferrer" };
