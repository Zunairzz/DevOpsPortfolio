import { useEffect, useState } from "react";
import { ThemeContext } from "./theme";

// index.html sets data-theme before the first paint, so there is no flash.
const initial = () => document.documentElement.getAttribute("data-theme") || localStorage.getItem("theme") || "dark";

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(initial);

    useEffect(() => {
        const root = document.documentElement;
        root.classList.add("theme-switching");
        root.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        const id = setTimeout(() => root.classList.remove("theme-switching"), 400);
        return () => clearTimeout(id);
    }, [theme]);

    const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

    return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
