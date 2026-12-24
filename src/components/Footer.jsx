import { EMAIL_LINK, SOCIALS } from "../data/contact";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p>© {new Date().getFullYear()} M. Zunair Sarwar · Full Stack Developer</p>
                <div className="footer-social">
                    {SOCIALS.map((s) => (
                        <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}><i className={s.icon}></i></a>
                    ))}
                    <a {...EMAIL_LINK} aria-label="Email me" title="Email me"><i className="far fa-envelope"></i></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
