// Real results only. Every line here comes from shipped work (release notes, tickets, live apps).
// If a number changes, change it here; nothing else on the site hardcodes it.

export const METRICS = [
    { to: 7, suffix: "", label: "SDK releases and hotfixes shipped in 6 months" },
    { to: 30000, suffix: "", label: "AirPods tests a month run on software I lead" },
    { to: 40, suffix: "%", label: "less manual testing work at partner service centers" },
    { to: 11, suffix: "", label: "languages in the diagnostics app I maintain" },
];

// Problem → what I did → what changed for the business or its users.
export const CASES = [
    {
        icon: "fa-lock",
        tag: "Fraud prevention",
        title: "Catching iCloud-locked AirPods before resale",
        problem: "Some AirPods still linked to the owner's iCloud passed the device check as clean, so resellers bought and sold units that buyers could not use.",
        work: "Added an online iCloud check that runs when the local check says OFF, switched on and off from the cloud settings so each customer can choose.",
        result: "Locked units are flagged during testing, not after a customer complains. Shipped in release 1.1.13.",
    },
    {
        icon: "fa-earth-europe",
        tag: "New market",
        title: "Opening AirPods testing to European customers",
        problem: "The diagnostics SDK only talked to the US cloud, so EU customers could not run AirPods tests at all.",
        work: "Added EU cloud support in the SDK and had the desktop app pass the right cloud address at start-up, so one build works in both regions.",
        result: "EU customers went live on the same release as everyone else, with no separate build to maintain.",
    },
    {
        icon: "fa-battery-three-quarters",
        tag: "More value per device",
        title: "New tests that raise what a refurbished unit is worth",
        problem: "Graders could not prove MagSafe charging, noise-cancelling, battery drain or per-part charge, so buyers had to guess the condition.",
        work: "Built MagSafe charging, noise-cancelling mode and battery-drain tests, case / left / right charge levels on the label, and support for AirPods 5 and AirPods Max.",
        result: "Every unit leaves with a fuller condition report, and newer models no longer need manual checks.",
    },
    {
        icon: "fa-magnifying-glass-chart",
        tag: "Faster support",
        title: "From 'please send us your logs' to answers in minutes",
        problem: "When a customer reported a problem, support had to ask for log files and wait days before anyone could investigate.",
        work: "Added structured Datadog logging across the SDK and moved it onto the company's shared logging service.",
        result: "Support and developers now look up a customer's session directly, so investigations start the same day.",
    },
    {
        icon: "fa-robot",
        tag: "Team productivity",
        title: "AI agents that take the busywork off my team",
        problem: "Picking the next ticket, keeping Jira due dates inside SLA and writing daily updates took hours every week.",
        work: "Built AI agents that pick the highest-priority ticket, fix it in its own branch and open the merge request, plus guards for SLA dates and end-of-day updates.",
        result: "Routine tracking runs on its own; the team spends its time on reviews and real fixes.",
    },
];

export const EXTRAS = [
    { icon: "fa-users", text: "Lead developer of a 3-person AirPods team: code reviews, releases and client support." },
    { icon: "fa-store", text: "Smart Inventory & POS is live: stock, sales and profit for a small shop in one place." },
    { icon: "fa-mobile-screen", text: "Shipped Android apps of my own: Parda, Varq and Hisaab, in English and Urdu." },
];
