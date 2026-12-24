import { useEffect, useState } from "react";

const hasWebGL = () => {
    try {
        const c = document.createElement("canvas");
        return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
        return false;
    }
};

/** 3D runs only with WebGL and when the visitor has not asked for reduced motion. */
export function use3D() {
    const [state] = useState(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        return { enabled: !reduce && hasWebGL(), mobile: window.matchMedia("(max-width: 768px)").matches };
    });
    const [mobile, setMobile] = useState(state.mobile);
    useEffect(() => {
        const mq = window.matchMedia("(max-width: 768px)");
        const on = () => setMobile(mq.matches);
        mq.addEventListener("change", on);
        return () => mq.removeEventListener("change", on);
    }, []);
    return { enabled: state.enabled, mobile };
}
