// Small, code-drawn product shots. Each category gets its own kind of screen,
// so every project looks different without needing screenshots.

const Dashboard = ({ p }) => (
    <div className="mk mk-browser">
        <div className="mk-bar"><span /><span /><span /><em>{p.live ? new URL(p.live).host : "localhost:3000"}</em></div>
        <div className="mk-dash">
            <aside><b><i className={`${p.iconSet ?? "fas"} ${p.icon}`} /></b><span /><span /><span /><span /></aside>
            <div className="mk-main">
                <div className="mk-stats"><div><small /><strong /></div><div><small /><strong /></div><div><small /><strong /></div></div>
                <div className="mk-chart">
                    {[42, 64, 38, 80, 56, 92, 70, 60, 86].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
                </div>
            </div>
        </div>
    </div>
);

const Terminal = ({ p }) => {
    const routes = [["GET", "/api/orders", "200", "12ms"], ["POST", "/api/payments", "201", "38ms"], ["GET", "/api/stock", "200", "9ms"], ["PUB", "orders.created", "ok", "3ms"]];
    return (
        <div className="mk mk-term">
            <div className="mk-bar"><span /><span /><span /><em>{p.tech[0]?.toLowerCase()} · service</em></div>
            <pre>
                <span className="t-dim">$ ./start --profile=prod</span>{"\n"}
                <span className="t-ok">✓</span> {p.tech.slice(0, 3).join(" · ")}{"\n"}
                {routes.map(([m, path, code, ms]) => (
                    <span key={path}><span className="t-m">{m.padEnd(5)}</span>{path.padEnd(16)}<span className="t-ok">{code}</span> <span className="t-dim">{ms}</span>{"\n"}</span>
                ))}
                <span className="t-dim">listening on :8080</span><span className="t-cur" />
            </pre>
        </div>
    );
};

const Phone = ({ p }) => (
    <div className="mk mk-phone">
        <div className="mk-notch" />
        <div className="mk-app">
            <div className="mk-app-head"><i className={`${p.iconSet ?? "fas"} ${p.icon}`} /><b>{p.title.split(":")[0]}</b></div>
            {[0, 1, 2, 3].map((i) => <div key={i} className="mk-row"><span /><div><small /><small /></div></div>)}
            <div className="mk-fab"><i className="fas fa-plus" /></div>
        </div>
    </div>
);

const DEFAULT_CHAT = ["Review this project", "Found 3 issues, 2 auto-fixable.", "Fix them"];

const Chat = ({ p }) => {
    const [ask, answer, followUp] = p.chat ?? DEFAULT_CHAT;
    return (
    <div className="mk mk-chat">
        <div className="mk-bar"><span /><span /><span /><em>{p.title}</em></div>
        <div className="mk-msgs">
            <div className="msg me">{ask}</div>
            <div className="msg bot"><i className="fas fa-wand-magic-sparkles" /> {answer}<span /><span /></div>
            <div className="msg me">{followUp}</div>
            <div className="msg bot typing"><span /><span /><span /></div>
        </div>
    </div>
    );
};

export default function Mockup({ p }) {
    if (p.category === "mobile") return <Phone p={p} />;
    if (p.category === "backend") return <Terminal p={p} />;
    if (p.category === "ai") return <Chat p={p} />;
    return <Dashboard p={p} />;
}
