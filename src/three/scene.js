import {
    ACESFilmicToneMapping, AdditiveBlending, BufferAttribute, BufferGeometry, DirectionalLight, Group, MathUtils,
    NormalBlending, PerspectiveCamera, PMREMGenerator, Points, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BUILDERS, createMaterials } from "./models";

/*
 * One WebGL scene behind the whole page.
 * 1. Dots: a soft wave under the hero that gathers into a globe as you scroll.
 *    Everything moves in the vertex shader: one draw call.
 * 2. Models: every `.model-slot[data-model]` in the page gets its own small
 *    model, placed exactly over that slot. Only slots on screen are drawn.
 */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixel;
  uniform vec2 uMouse;
  attribute vec3 aSphere;
  attribute float aRand;
  varying float vAlpha;
  varying float vMix;

  void main() {
    // Wave plane
    vec3 p = position;
    float w = sin(p.x * 0.55 + uTime * 0.55) * 0.32 + cos(p.z * 0.7 + uTime * 0.45) * 0.28;
    float d = distance(p.xz, uMouse * vec2(7.0, 3.0));
    w += exp(-d * d * 0.35) * 0.55 * sin(uTime * 2.0 - d * 2.5);
    p.y += w;

    // Globe, turning slowly
    float a = uTime * 0.08;
    vec3 s = aSphere;
    s = vec3(s.x * cos(a) - s.z * sin(a), s.y, s.x * sin(a) + s.z * cos(a));
    s *= 1.0 + sin(uTime * 0.8 + aRand * 6.28) * 0.015;

    // Each dot leaves the wave at a slightly different time, so the change flows.
    float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.4 - aRand * 0.4, 0.0, 1.0));
    vec3 pos = mix(p, s, m);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * (0.6 + aRand * 0.7) / -mv.z;

    float edge = (1.0 - smoothstep(2.0, 6.5, abs(position.z + 1.0))) * (1.0 - smoothstep(6.0, 11.0, abs(position.x)));
    float fade = mix(edge, 1.0, m);
    vAlpha = fade * (0.35 + aRand * 0.65);
    vMix = mix(w * 0.8 + 0.5, (s.y + 2.4) / 4.8, m);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vMix;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.1, r);
    gl_FragColor = vec4(mix(uColorA, uColorB, clamp(vMix, 0.0, 1.0)), soft * vAlpha * uOpacity);
  }
`;

function buildGeometry(cols, rows) {
    const n = cols * rows;
    const plane = new Float32Array(n * 3);
    const sphere = new Float32Array(n * 3);
    const rand = new Float32Array(n);
    const golden = Math.PI * (3 - Math.sqrt(5));
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < n; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        plane[i * 3] = (c / (cols - 1) - 0.5) * 22;
        plane[i * 3 + 1] = 0;
        plane[i * 3 + 2] = (r / (rows - 1) - 0.5) * 12 - 1;
        const y = 1 - (i / (n - 1)) * 2;
        const rad = Math.sqrt(1 - y * y);
        const t = golden * i;
        sphere[i * 3] = Math.cos(t) * rad * 2.4;
        sphere[i * 3 + 1] = y * 2.4;
        sphere[i * 3 + 2] = Math.sin(t) * rad * 2.4;
        rand[i] = rnd();
    }
    return { plane, sphere, rand };
}

const THEMES = {
    dark: { a: [0.43, 0.66, 1.0], b: [0.61, 0.55, 1.0], opacity: 0.95, blending: AdditiveBlending },
    light: { a: [0.15, 0.39, 0.92], b: [0.49, 0.23, 0.93], opacity: 0.75, blending: NormalBlending },
};


function createDots(mobile, pixelRatio) {
    const { plane, sphere, rand } = mobile ? buildGeometry(80, 44) : buildGeometry(150, 80);
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(plane, 3));
    geometry.setAttribute("aSphere", new BufferAttribute(sphere, 3));
    geometry.setAttribute("aRand", new BufferAttribute(rand, 1));
    const material = new ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        uniforms: {
            uTime: { value: 0 },
            uMorph: { value: 0 },
            uSize: { value: mobile ? 26 : 30 },
            uPixel: { value: pixelRatio },
            uMouse: { value: [0, 0] },
            uColorA: { value: [0, 0, 0] },
            uColorB: { value: [0, 0, 0] },
            uOpacity: { value: 0 },
        },
    });
    const points = new Points(geometry, material);
    points.frustumCulled = false; // the shader moves the dots
    const group = new Group();
    group.add(points);
    return { group, material };
}

/** Starts the scene on `canvas`. Returns { setTheme, destroy }. */
export function createScene(canvas, { theme, mobile }) {
    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.toneMapping = ACESFilmicToneMapping;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

    // Dots get their own scene, drawn first, so they never speckle the models.
    renderer.autoClear = false;
    const backdrop = new Scene();
    const scene = new Scene();
    const camera = new PerspectiveCamera(50, 1, 0.1, 60);
    camera.position.set(0, 0.6, 8);
    camera.lookAt(0, 0, 0);

    const key = new DirectionalLight("#ffffff", 1);
    key.position.set(-3, 5, 6);
    const rim = new DirectionalLight("#7c8cff", 1);
    rim.position.set(5, 1, -3);
    scene.add(key, rim);

    const dots = createDots(mobile, pixelRatio);
    backdrop.add(dots.group);

    const materials = createMaterials();
    const models = [];
    let env = null;

    const lightRoom = () => {
        // Soft studio light, generated once instead of loading an HDR file.
        const pmrem = new PMREMGenerator(renderer);
        const room = new RoomEnvironment();
        env = pmrem.fromScene(room, 0.04);
        scene.environment = env.texture;
        room.dispose();
        pmrem.dispose();
    };
    const buildModel = (el) => {
        const holder = new Group();
        const model = BUILDERS[el.dataset.model](materials);
        holder.add(model.group);
        holder.visible = false;
        scene.add(holder);
        models.push({ el, holder, model, p: 0, side: el.dataset.side === "left" ? 1 : -1 });
        // Compile its shaders now, so it does not hitch the scroll later.
        return renderer.compileAsync(holder, camera, scene);
    };

    // One small job per idle moment, so page load and scrolling stay smooth.
    const later = window.requestIdleCallback
        ? (fn) => window.requestIdleCallback(fn, { timeout: 1000 })
        : (fn) => setTimeout(fn, 60);
    let alive = true;
    const jobs = [
        lightRoom,
        ...[...document.querySelectorAll(".model-slot[data-model]")]
            .filter((el) => BUILDERS[el.dataset.model])
            .map((el) => () => buildModel(el)),
    ];
    const nextJob = async () => {
        if (!alive || !jobs.length) return;
        await jobs.shift()();
        if (alive) later(nextJob);
    };

    let look = THEMES.dark;
    const setTheme = (name) => {
        look = THEMES[name] ?? THEMES.dark;
        dots.material.blending = look.blending;
        dots.material.uniforms.uColorA.value = look.a;
        dots.material.uniforms.uColorB.value = look.b;
        materials.setTheme(name);
        const light = name === "light";
        scene.environmentIntensity = light ? 0.75 : 0.55;
        key.intensity = light ? 1.3 : 1.6;
        rim.intensity = light ? 0.6 : 3;
    };
    setTheme(theme);

    let vw = 1, vh = 1, viewW = 1, viewH = 1;
    const resize = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(vw, vh, false);
        dots.material.uniforms.uPixel.value = pixelRatio;
        camera.aspect = vw / vh;
        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
        viewH = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.length();
        viewW = viewH * camera.aspect;
    };
    resize();
    later(nextJob);

    const pointer = { x: 0, y: 0 };
    const onPointer = (e) => {
        pointer.x = (e.clientX / vw) * 2 - 1;
        pointer.y = -(e.clientY / vh) * 2 + 1;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const ray = new Vector3();
    /** Puts `out` on the z = 0 plane under a point of the screen. */
    const place = (x, y, out) => {
        ray.set((x / vw) * 2 - 1, -(y / vh) * 2 + 1, 0.5).unproject(camera).sub(camera.position);
        out.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z);
    };

    const updateDots = (dt, y) => {
        const u = dots.material.uniforms;
        const { clamp, damp, lerp } = MathUtils;
        u.uTime.value += dt;
        u.uMorph.value = damp(u.uMorph.value, clamp((y - vh * 0.15) / (vh * 0.9), 0, 1), 3.5, dt);
        const m = u.uMorph.value;
        // Fade a little once you are past the hero so text stays readable.
        const deep = clamp((y - vh * 1.2) / vh, 0, 1);
        u.uOpacity.value = damp(u.uOpacity.value, look.opacity * (1 - deep * 0.85), 3, dt);
        u.uMouse.value[0] = damp(u.uMouse.value[0], pointer.x, 2.5, dt);
        u.uMouse.value[1] = damp(u.uMouse.value[1], -pointer.y, 2.5, dt);
        // Globe slides to the side on wide screens and turns with the scroll.
        const g = dots.group;
        g.position.x = lerp(0, mobile ? 0 : Math.min(viewW * 0.26, 3.4), m);
        g.position.y = lerp(-2.9, 0, m);
        g.rotation.x = lerp(0.5, 0.25, m);
        g.rotation.y = damp(g.rotation.y, y * 0.0006 + pointer.x * 0.15 * m, 3, dt);
        g.rotation.z = damp(g.rotation.z, -pointer.y * 0.08 * m, 3, dt);
    };

    const updateModels = (dt, time) => {
        let visible = false;
        for (const it of models) {
            const r = it.el.getBoundingClientRect();
            const on = r.height > 0 && r.bottom > -80 && r.top < vh + 80;
            it.holder.visible = on;
            if (!on) {
                it.p = r.top > 0 ? 0 : 1;
                continue;
            }
            visible = true;
            // 0 as the slot enters from below, 1 once it reaches the upper third.
            const target = MathUtils.clamp((vh - r.top - r.height * 0.35) / (vh * 0.62), 0, 1);
            it.p = MathUtils.damp(it.p, target, 7, dt);
            place(r.left + r.width / 2, r.top + r.height / 2, it.holder.position);
            it.holder.scale.setScalar((Math.min(r.width, r.height) / vh) * viewH * 0.4);
            const travel = (r.top + r.height / 2) / vh - 0.5; // -0.5 top .. 0.5 bottom
            const g = it.model.group.rotation;
            g.y = MathUtils.damp(g.y, it.side * 0.45 + travel * 1.5 + pointer.x * 0.25, 6, dt);
            g.x = MathUtils.damp(g.x, 0.28 - travel * 0.35 - pointer.y * 0.12, 6, dt);
            it.model.update(it.p, time);
        }
        return visible;
    };

    let raf = 0, last = performance.now(), time = 0, frame = 0, lastY = -1, slow = 0;
    const tick = (now) => {
        raf = requestAnimationFrame(tick);
        const y = window.scrollY;
        frame++;
        const gap = now - last;
        // Nothing but faint dots on screen and no scrolling: every other frame is enough.
        const idle = !models.some((it) => it.holder.visible) && y === lastY && y > vh * 2;
        if (idle && frame % 2) return;
        last = now;
        lastY = y;
        const dt = Math.min(gap / 1000, 0.05);
        time += dt;
        updateDots(dt, y);
        const anyModel = updateModels(dt, time);
        renderer.clear();
        renderer.render(backdrop, camera);
        if (anyModel) {
            renderer.clearDepth();
            renderer.render(scene, camera);
        }

        // Slow device: drop to 1x resolution once, instead of dropping frames.
        if (!idle && pixelRatio > 1) {
            slow = gap > 24 && gap < 200 ? slow + 1 : Math.max(0, slow - 2);
            if (slow > 90) {
                pixelRatio = 1;
                resize();
            }
        }
    };
    raf = requestAnimationFrame(tick);

    const destroy = () => {
        alive = false;
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointer);
        for (const s of [backdrop, scene]) s.traverse((o) => o.geometry?.dispose());
        dots.material.dispose();
        Object.values(materials).forEach((m) => m.dispose?.());
        env?.dispose();
        renderer.dispose();
    };
    return { setTheme, destroy };
}
