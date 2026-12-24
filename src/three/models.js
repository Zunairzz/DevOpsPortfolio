import {
    BoxGeometry, BufferGeometry, CapsuleGeometry, CatmullRomCurve3, CylinderGeometry, DoubleSide,
    Float32BufferAttribute, Group, MathUtils, Mesh, MeshStandardMaterial, SphereGeometry,
    TorusGeometry, TubeGeometry, Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/*
 * Small procedural models, one per section. Nothing is downloaded: every shape
 * is built here from a few primitives. Each builder returns { group, update },
 * where update(p, time) gets p = 0..1 as the section scrolls into place.
 * Models fit roughly inside a sphere of radius 1.
 */

const PALETTE = {
    dark: { body: "#465169", trim: "#141923", accent: "#6ea8ff", accent2: "#a78bfa", ok: "#4ade80", metal: 0.35, rough: 0.36, glow: 0.22 },
    light: { body: "#eef1f7", trim: "#c3cad8", accent: "#2563eb", accent2: "#7c3aed", ok: "#16a34a", metal: 0.05, rough: 0.42, glow: 0.12 },
};

export function createMaterials() {
    const m = {
        body: new MeshStandardMaterial(),
        trim: new MeshStandardMaterial({ roughness: 0.6 }),
        accent: new MeshStandardMaterial({ roughness: 0.35 }),
        accent2: new MeshStandardMaterial({ roughness: 0.35 }),
        ok: new MeshStandardMaterial({ roughness: 0.4 }),
        paper: new MeshStandardMaterial({ side: DoubleSide, flatShading: true, roughness: 0.6 }),
    };
    m.setTheme = (theme) => {
        const c = PALETTE[theme] ?? PALETTE.dark;
        m.body.color.set(c.body);
        m.body.metalness = c.metal;
        m.body.roughness = c.rough;
        m.trim.color.set(c.trim);
        m.paper.color.set(theme === "light" ? "#ffffff" : "#c9d4ea");
        for (const k of ["accent", "accent2", "ok"]) {
            m[k].color.set(c[k]);
            m[k].emissive.set(c[k]);
            m[k].emissiveIntensity = c.glow;
        }
    };
    return m;
}

const { clamp, lerp } = MathUtils;
/** Eased 0..1 between a and b. */
const step = (v, a, b) => MathUtils.smootherstep(v, a, b);

function add(parent, geometry, material, x = 0, y = 0, z = 0) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
}

/** Rounded box sliced flat at height `cut`; keeps the part below or above it. */
function slicedBox(w, h, d, r, cut, keepBelow) {
    const g = new RoundedBoxGeometry(w, h, d, 8, r);
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (keepBelow ? y <= cut : y >= cut) continue;
        pos.setY(i, cut);
        if (Math.abs(nor.getY(i)) > 0.01) nor.setXYZ(i, 0, keepBelow ? 1 : -1, 0);
    }
    return g;
}

/** Impact: an earbuds case that opens and lifts the buds out. */
function earbuds(m) {
    const group = new Group();
    const cut = 0.12;
    const [w, h, d, r] = [1.6, 1.3, 0.8, 0.38];
    const box = new Group();
    box.position.y = -0.35;
    group.add(box);
    add(box, slicedBox(w, h, d, r, cut, true), m.body);

    const lid = new Group();
    lid.position.set(0, cut, -d / 2);
    box.add(lid);
    add(lid, slicedBox(w, h, d, r, cut, false), m.body, 0, -cut, d / 2);
    add(box, new SphereGeometry(0.035, 12, 12), m.ok, 0, -0.1, d / 2);

    const head = new SphereGeometry(0.2, 24, 18);
    const stem = new CapsuleGeometry(0.075, 0.4, 6, 14);
    const tip = new SphereGeometry(0.11, 16, 12);
    const ring = new TorusGeometry(0.076, 0.012, 8, 20);
    const buds = [-1, 1].map((side) => {
        const bud = new Group();
        bud.position.x = side * 0.36;
        add(bud, head, m.body, 0, 0.18, 0).scale.set(1, 0.92, 0.85);
        add(bud, stem, m.body, side * 0.06, -0.14, 0);
        add(bud, tip, m.trim, -side * 0.15, 0.2, 0.06);
        add(bud, ring, m.accent, side * 0.06, -0.28, 0).rotation.x = Math.PI / 2;
        box.add(bud);
        return { bud, side };
    });

    return {
        group,
        update(p, time) {
            lid.rotation.x = -step(p, 0.05, 0.6) * 1.85;
            const up = step(p, 0.35, 1);
            buds.forEach(({ bud, side }) => {
                bud.position.y = lerp(-0.25, 0.78, up) + Math.sin(time * 1.3 + side) * 0.03 * up;
                bud.rotation.y = side * up * 0.7;
                bud.rotation.z = -side * up * 0.14;
            });
        },
    };
}

/** Experience: one server unit slides into the rack per job. */
function rack(m) {
    const group = new Group();
    const unit = new RoundedBoxGeometry(1.7, 0.44, 1.1, 4, 0.08);
    const vent = new BoxGeometry(0.62, 0.025, 0.02);
    const led = new SphereGeometry(0.035, 10, 10);
    const units = [0, 1, 2].map((i) => {
        const u = new Group();
        u.position.y = (i - 1) * 0.54;
        add(u, unit, m.body);
        for (let v = 0; v < 3; v++) add(u, vent, m.trim, -0.42, 0.09 - v * 0.09, 0.55);
        const leds = [m.ok, m.accent, m.accent2].map((mat, k) => add(u, led, mat, 0.38 + k * 0.14, 0, 0.55));
        group.add(u);
        return { u, leds };
    });
    return {
        group,
        update(p, time) {
            units.forEach(({ u, leds }, i) => {
                const t = step(p, i * 0.2, 0.55 + i * 0.2);
                u.position.x = (1 - t) * (i % 2 ? -0.75 : 0.75);
                u.rotation.y = (1 - t) * (i % 2 ? 0.5 : -0.5);
                leds.forEach((l, k) => l.scale.setScalar(0.75 + 0.45 * Math.max(0, Math.sin(time * (2 + k) + i * 2.1 + k))));
            });
        },
    };
}

/** Services: database layers that separate, with requests circling them. */
function database(m) {
    const group = new Group();
    const disc = new CylinderGeometry(0.68, 0.68, 0.36, 48);
    const band = new TorusGeometry(0.685, 0.016, 8, 64);
    const layers = [0, 1, 2].map((i) => {
        const g = new Group();
        add(g, disc, m.body);
        add(g, band, i === 1 ? m.accent2 : m.accent, 0, 0.1, 0).rotation.x = Math.PI / 2;
        group.add(g);
        return g;
    });
    const orbit = new Group();
    orbit.rotation.set(0.35, 0, 0.25);
    group.add(orbit);
    add(orbit, new TorusGeometry(1.1, 0.006, 6, 96), m.trim).rotation.x = Math.PI / 2;
    const node = new SphereGeometry(0.07, 16, 12);
    const nodes = [m.accent, m.ok, m.accent2].map((mat) => add(orbit, node, mat));
    return {
        group,
        update(p, time) {
            const gap = lerp(0.38, 0.58, step(p, 0.1, 0.9));
            layers.forEach((g, i) => { g.position.y = (i - 1) * gap; });
            nodes.forEach((n, i) => {
                const a = time * 0.7 + p * 3 + (i * Math.PI * 2) / 3;
                n.position.set(Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1);
            });
        },
    };
}

/** Projects: a laptop opens, its chart grows, and a phone joins it. */
function devices(m) {
    const group = new Group();
    const laptop = new Group();
    laptop.position.set(-0.12, -0.5, 0);
    group.add(laptop);
    add(laptop, new RoundedBoxGeometry(1.9, 0.08, 1.25, 4, 0.04), m.body);
    add(laptop, new BoxGeometry(1.6, 0.012, 0.55), m.trim, 0, 0.042, -0.2);
    add(laptop, new BoxGeometry(0.5, 0.012, 0.28), m.trim, 0, 0.042, 0.38);

    const lid = new Group();
    lid.position.set(0, 0.05, -0.6);
    laptop.add(lid);
    add(lid, new RoundedBoxGeometry(1.9, 1.2, 0.06, 4, 0.03), m.body, 0, 0.6, 0);
    add(lid, new BoxGeometry(1.76, 1.06, 0.01), m.trim, 0, 0.6, 0.032);
    const bar = new BoxGeometry(0.13, 1, 0.02);
    bar.translate(0, 0.5, 0);
    const bars = [0.3, 0.46, 0.38, 0.62, 0.54, 0.78].map((v, i) => ({
        v, mesh: add(lid, bar, i === 5 ? m.accent2 : m.accent, -0.6 + i * 0.24, 0.17, 0.045),
    }));

    const phone = new Group();
    group.add(phone);
    add(phone, new RoundedBoxGeometry(0.46, 0.92, 0.07, 4, 0.035), m.body);
    add(phone, new BoxGeometry(0.4, 0.84, 0.01), m.trim, 0, 0, 0.036);
    add(phone, new BoxGeometry(0.3, 0.2, 0.01), m.accent2, 0, 0.24, 0.044);
    for (let i = 0; i < 3; i++) add(phone, new BoxGeometry(0.3, 0.06, 0.01), m.accent, 0, 0.02 - i * 0.12, 0.044);

    return {
        group,
        update(p, time) {
            lid.rotation.x = lerp(Math.PI / 2 - 0.02, -0.28, step(p, 0, 0.65));
            bars.forEach(({ v, mesh }, i) => { mesh.scale.y = Math.max(0.02, v * step(p, 0.35 + i * 0.05, 0.75 + i * 0.05)); });
            const t = step(p, 0.4, 1);
            phone.position.set(lerp(1.5, 0.85, t), lerp(-0.9, 0.02, t) + Math.sin(time * 1.2) * 0.025, 0.72);
            phone.rotation.set(-0.08, lerp(-1.4, -0.25, t), 0.05);
            phone.scale.setScalar(Math.max(0.001, t));
        },
    };
}

/** Open source: a commit graph that draws itself. */
function branches(m) {
    const group = new Group();
    const path = (pts) => new CatmullRomCurve3(pts.map((q) => new Vector3(...q)));
    const lines = [
        { mat: m.body, from: 0, to: 0.8, r: 0.045, pts: [[0, -1, 0], [0, -0.3, 0], [0, 0.35, 0], [0, 1, 0]] },
        { mat: m.accent, from: 0.2, to: 0.85, r: 0.035, pts: [[0, -0.7, 0], [0.55, -0.4, 0.25], [0.65, 0.1, 0.3], [0, 0.55, 0]] },
        { mat: m.accent2, from: 0.35, to: 1, r: 0.035, pts: [[0, -0.25, 0], [-0.55, 0.05, -0.25], [-0.68, 0.45, -0.3], [-0.68, 0.85, -0.3]] },
    ].map((l) => {
        const geo = new TubeGeometry(path(l.pts), 60, l.r, 10);
        add(group, geo, l.mat);
        return { ...l, geo, total: geo.index.count };
    });
    const ball = new SphereGeometry(0.13, 24, 18);
    const commits = [
        [0, -1, 0, m.body, 0], [0, -0.7, 0, m.accent, 0.12], [0, -0.25, 0, m.accent2, 0.28], [0.63, -0.12, 0.29, m.accent, 0.42],
        [0, 0.55, 0, m.body, 0.7], [-0.68, 0.45, -0.3, m.accent2, 0.62], [-0.68, 0.85, -0.3, m.accent2, 0.78], [0, 1, 0, m.ok, 0.7],
    ].map(([x, y, z, mat, at]) => ({ at, mesh: add(group, ball, mat, x, y, z) }));
    return {
        group,
        update(p) {
            // Index count must stay a multiple of one ring (10 segments x 6 indices).
            lines.forEach((l) => l.geo.setDrawRange(0, Math.round((l.total / 60) * step(p, l.from, l.to)) * 60));
            commits.forEach(({ at, mesh }) => mesh.scale.setScalar(Math.max(0.001, step(p, at, at + 0.2))));
        },
    };
}

/** Contact: a paper plane takes off and leaves a trail. */
function plane(m) {
    const group = new Group();
    const curve = new CatmullRomCurve3([
        new Vector3(-1.2, -0.8, 0), new Vector3(-0.35, -0.75, 0.35), new Vector3(0.3, -0.2, 0.2), new Vector3(0.45, 0.4, 0),
    ]);
    const trail = new TubeGeometry(curve, 80, 0.012, 6);
    const total = trail.index.count;
    add(group, trail, m.accent);

    // Nose points to +z so lookAt() steers it.
    const [nose, left, right, keel, inL, inR] = [[0, 0, 0.75], [-0.6, 0.1, -0.55], [0.6, 0.1, -0.55], [0, -0.26, -0.5], [-0.09, 0.03, -0.55], [0.09, 0.03, -0.55]];
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute([nose, left, inL, nose, inR, right, nose, inL, keel, nose, keel, inR].flat(), 3));
    geo.computeVertexNormals();
    const craft = add(group, geo, m.paper);

    const at = new Vector3();
    const dir = new Vector3();
    return {
        group,
        update(p, time) {
            const t = clamp(step(p, 0, 1), 0.02, 1);
            trail.setDrawRange(0, Math.round(80 * t) * 36);
            if (t >= 1) trail.setDrawRange(0, total);
            curve.getPointAt(t, at);
            curve.getTangentAt(t, dir);
            craft.position.copy(at);
            craft.position.y += Math.sin(time * 1.4) * 0.03 * t;
            craft.rotation.set(-Math.asin(clamp(dir.y, -1, 1)) * 0.75, Math.atan2(dir.x, dir.z) * 0.8, (1 - t) * 0.9 - 0.2, "YXZ");
        },
    };
}

export const BUILDERS = { earbuds, rack, database, devices, branches, plane };
