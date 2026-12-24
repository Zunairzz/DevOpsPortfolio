import { useEffect, useRef } from "react";
import { createScene } from "./scene";

/** React shell for the page-wide 3D scene. The scene itself is plain three.js. */
export default function ParticleField({ theme = "dark", mobile = false }) {
    const host = useRef(null);
    const scene = useRef(null);
    const themeRef = useRef(theme);

    useEffect(() => {
        // A fresh canvas each time: a disposed WebGL context cannot be reused.
        const canvas = document.createElement("canvas");
        host.current.append(canvas);
        scene.current = createScene(canvas, { theme: themeRef.current, mobile });
        return () => {
            scene.current.destroy();
            scene.current = null;
            canvas.remove();
        };
    }, [mobile]);

    useEffect(() => {
        themeRef.current = theme;
        scene.current?.setTheme(theme);
    }, [theme]);

    return <div className="particle-field" ref={host} />;
}
