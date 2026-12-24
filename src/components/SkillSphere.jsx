import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * A globe of skill tags in real 3D (CSS transforms). It spins on its own,
 * follows a drag or the mouse, and tags facing you are brighter and bigger.
 */
export default function SkillSphere({ tags, radius = 190 }) {
    const reduce = useReducedMotion();
    const wrap = useRef(null);
    const items = useRef([]);

    // Spread tags evenly over the sphere (Fibonacci lattice).
    const points = useMemo(() => {
        const n = tags.length;
        const golden = Math.PI * (3 - Math.sqrt(5));
        return tags.map((_, i) => {
            const y = 1 - (i / (n - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const t = golden * i;
            return [Math.cos(t) * r, y, Math.sin(t) * r];
        });
    }, [tags]);

    useEffect(() => {
        let ax = 0.25, ay = 0;            // current rotation (radians)
        let vx = 0.0012, vy = 0.004;      // spin speed
        let dragging = false, lx = 0, ly = 0, raf;
        const el = wrap.current;
        const R = Math.min(radius, (el.clientWidth / 2) * 0.82);

        const render = () => {
            const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
            points.forEach(([x, y, z], i) => {
                // rotate around Y then X
                const x1 = x * cy + z * sy;
                const z1 = -x * sy + z * cy;
                const y2 = y * cx - z1 * sx;
                const z2 = y * sx + z1 * cx;
                const depth = (z2 + 1) / 2; // 0 back .. 1 front
                const node = items.current[i];
                if (!node) return;
                node.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, ${z2 * R}px) scale(${0.65 + depth * 0.55})`;
                node.style.opacity = String(0.8 + depth * 0.2);
                node.style.zIndex = String(Math.round(depth * 100));
                node.classList.toggle("front", depth > 0.8);
            });
        };

        const tick = () => {
            if (!dragging) {
                ay += vy;
                ax += vx;
                vy += (0.004 - vy) * 0.02; // ease back to idle spin
                vx += (0.0012 - vx) * 0.02;
            }
            render();
            raf = requestAnimationFrame(tick);
        };

        const down = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); };
        const move = (e) => {
            if (!dragging) return;
            const dx = e.clientX - lx, dy = e.clientY - ly;
            lx = e.clientX; ly = e.clientY;
            ay += dx * 0.008; ax -= dy * 0.008;
            vy = dx * 0.002; vx = -dy * 0.002;
            render();
        };
        const up = () => { dragging = false; };

        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        // Only spin while the globe is on screen.
        let running = false;
        const io = new IntersectionObserver(([e]) => {
            if (reduce) return render();
            if (e.isIntersecting && !running) { running = true; tick(); }
            if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
        });
        io.observe(el);
        render();
        return () => {
            io.disconnect();
            cancelAnimationFrame(raf);
            el.removeEventListener("pointerdown", down);
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerup", up);
            el.removeEventListener("pointercancel", up);
        };
    }, [points, radius, reduce]);

    return (
        <div className="skill-sphere" ref={wrap} aria-label="Skills globe, drag to spin" role="img">
            <div className="sphere-glow" />
            {tags.map((t, i) => (
                <span key={t} ref={(n) => (items.current[i] = n)} className="sphere-tag">
                    {t}
                </span>
            ))}
        </div>
    );
}
