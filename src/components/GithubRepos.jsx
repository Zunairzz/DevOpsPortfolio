import { useEffect, useState } from "react";
import { GITHUB_USER, HIDDEN_REPOS, PROJECTS } from "../data/projects";
import { SectionHeader, TiltCard } from "./Motion";

// Fall back to the portfolio's own text when a repo has no GitHub description.
const LOCAL_DESC = Object.fromEntries(PROJECTS.filter((p) => p.repo).map((p) => [p.repo.toLowerCase(), p.description]));

const LANG_COLORS = {
    Java: "#b07219", JavaScript: "#f1e05a", TypeScript: "#3178c6", Kotlin: "#A97BFF",
    Python: "#3572A5", PHP: "#4F5D95", HTML: "#e34c26", CSS: "#563d7c",
};

const timeAgo = (iso) => {
    const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
    if (days < 1) return "today";
    if (days < 30) return `${days}d ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
};

const GithubRepos = () => {
    const [repos, setRepos] = useState(null);
    const [error, setError] = useState(false);
    const [showAll, setShowAll] = useState(false);
    const [lang, setLang] = useState("All");

    useEffect(() => {
        const ctrl = new AbortController();
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, { signal: ctrl.signal })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((data) =>
                setRepos(data.filter((r) => !r.fork && !r.archived && !HIDDEN_REPOS.has(r.name.toLowerCase()))),
            )
            .catch((e) => e?.name !== "AbortError" && setError(true));
        return () => ctrl.abort();
    }, []);

    const langs = repos ? ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))] : [];
    const filtered = repos ? repos.filter((r) => lang === "All" || r.language === lang) : [];
    const shown = showAll ? filtered : filtered.slice(0, 9);

    return (
        <section id="github" className="section">
            <div className="container">
                <SectionHeader model="branches" index={7} label="Open source" title="Everything on GitHub" subtitle="Every public repo, pulled live from GitHub. Experiments and learning labs included." />

                {error && (
                    <p className="repos-note">
                        Could not load repos right now.{" "}
                        <a href={`https://github.com/${GITHUB_USER}?tab=repositories`} target="_blank" rel="noopener noreferrer">
                            See them on GitHub <i className="fas fa-arrow-right"></i>
                        </a>
                    </p>
                )}

                {!repos && !error && (
                    <div className="repo-grid" aria-busy="true">
                        {Array.from({ length: 6 }).map((_, i) => <div key={i} className="repo-card skeleton" />)}
                    </div>
                )}

                {repos && (
                    <>
                        <div className="filter-bar small">
                            {langs.map((l) => (
                                <button key={l} className={`filter-btn ${lang === l ? "active" : ""}`} onClick={() => { setLang(l); setShowAll(false); }}>
                                    {l !== "All" && <span className="lang-dot" style={{ background: LANG_COLORS[l] ?? "#8b949e" }} />}
                                    {l}
                                </button>
                            ))}
                        </div>
                        <div className="repo-grid">
                            {shown.map((r, i) => (
                                <TiltCard as="a" key={r.id} index={i} max={1} href={r.html_url} target="_blank" rel="noopener noreferrer" className="repo-card">
                                    <div className="repo-head">
                                        <i className="far fa-folder"></i>
                                        <span className="repo-name">{r.name}</span>
                                        {r.homepage && <span className="badge badge-live"><span className="dot"></span>Live</span>}
                                    </div>
                                    <p className="repo-desc">{r.description || LOCAL_DESC[r.name.toLowerCase()] || "Source code on GitHub."}</p>
                                    <div className="repo-meta">
                                        {r.language && (
                                            <span><span className="lang-dot" style={{ background: LANG_COLORS[r.language] ?? "#8b949e" }} />{r.language}</span>
                                        )}
                                        {r.stargazers_count > 0 && <span><i className="far fa-star"></i> {r.stargazers_count}</span>}
                                        <span>Updated {timeAgo(r.pushed_at)}</span>
                                    </div>
                                </TiltCard>
                            ))}
                        </div>
                        <div className="repos-actions">
                            {filtered.length > 9 && (
                                <button className="btn btn-outline" onClick={() => setShowAll((s) => !s)}>
                                    {showAll ? "Show less" : `Show all ${filtered.length} repos`}
                                </button>
                            )}
                            <a className="btn btn-primary" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-github"></i> Open GitHub profile
                            </a>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default GithubRepos;
