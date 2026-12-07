(() => {
    'use strict';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const TAU = 2 * Math.PI;
    const idleSpeed = TAU / 8, maxSpeed = 1.55;
    let cloud = null, box = null, labels = [], points = [], pointer = null, last = 0;
    let yawSpeed = 0, pitchSpeed = 0, cursor = null;
    // Invisible detection zone: 10% of card width and 12% of height beyond each edge.
    // All measurements use viewport coordinates, including the site's responsive scale.
    const reachX = .10, reachY = .12;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    function pointerMove(e) {
        if (e.pointerType === 'touch' && e.type !== 'pointerdown' && !e.buttons)
            return;
        cursor = { x: e.clientX, y: e.clientY };
    }
    function pointerLeave() {
        cursor = null;
        pointer = null;
    }
    function readPointer() {
        if (!box || !cursor)
            return null;
        const r = box.getBoundingClientRect();
        if (!r.width || !r.height)
            return null;
        const mx = r.width * reachX, my = r.height * reachY;
        if (cursor.x < r.left - mx || cursor.x > r.right + mx || cursor.y < r.top - my || cursor.y > r.bottom + my)
            return null;
        return { x: clamp((cursor.x - r.left - r.width / 2) / (r.width / 2 + mx), -1, 1), y: clamp((cursor.y - r.top - r.height / 2) / (r.height / 2 + my), -1, 1) };
    }
    // Track the pointer without adding a blocking overlay or changing card geometry.
    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('pointerdown', pointerMove, { passive: true });
    window.addEventListener('pointerout', e => {
        if (!e.relatedTarget)
            pointerLeave();
    }, { passive: true });
    window.addEventListener('pointercancel', pointerLeave, { passive: true });
    window.addEventListener('pointerup', touchEnd, { passive: true });
    window.addEventListener('blur', pointerLeave);
    function changeCloud(next) {
        cloud = next;
        box = cloud?.closest('.product-clients') || null;
        labels = cloud ? [...cloud.querySelectorAll('span')] : [];
        pointer = null;
        yawSpeed = 0;
        pitchSpeed = 0;
        const n = labels.length;
        // Distribute words on a sphere using equal-area latitudes and staggered longitude.
        points = labels.map((el, i) => {
            const y = -1 + 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5)) + .7;
            const len = el.textContent.trim().length;
            const mobile = !!el.closest('#z-mobile');
            el.style.fontSize = (mobile ? (len > 90 ? 13 : len > 65 ? 14 : len > 40 ? 15 : 18) : (len > 90 ? 19 : len > 65 ? 21 : len > 40 ? 24 : 28)) + 'px';
            el.style.maxWidth = '76%';
            el.style.animation = 'none';
            return { x: r * Math.sin(a), y, z: r * Math.cos(a) };
        });
    }
    function touchEnd(e) {
        if (e.pointerType === 'touch')
            pointerLeave();
    }
    function axis(v) {
        const a = Math.abs(v);
        return a < .10 ? 0 : Math.sign(v) * Math.pow((a - .10) / .90, 1.25);
    }
    function tick(now) {
        const next = matchMedia('(max-width:1000px)').matches ? document.querySelector('#z-mobile [data-panel]:not([hidden]) .client-cloud') : document.querySelector('.product-stage .client-cloud');
        if (next !== cloud)
            changeCloud(next);
        pointer = readPointer();
        const dt = Math.min(.05, Math.max(0, (now - (last || now)) / 1000));
        last = now;
        if (cloud && labels.length && cloud.clientWidth && cloud.clientHeight) {
            const focused = cloud.contains(document.activeElement) && !pointer;
            const paused = reduced.matches || document.hidden || focused;
            // Front-facing words travel toward the cursor; farther from center is faster.
            const targetYaw = paused ? 0 : pointer ? axis(pointer.x) * maxSpeed : idleSpeed;
            const targetPitch = paused ? 0 : pointer ? -axis(pointer.y) * maxSpeed : 0.14;
            const blend = 1 - Math.exp(-dt * 9);
            yawSpeed += (targetYaw - yawSpeed) * blend;
            pitchSpeed += (targetPitch - pitchSpeed) * blend;
            if (paused) {
                yawSpeed = 0;
                pitchSpeed = 0;
            }
            const ay = yawSpeed * dt, ax = pitchSpeed * dt;
            const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
            const w = cloud.clientWidth, h = cloud.clientHeight;
            // Measure before writing transforms to keep every label within the white box.
            const sizes = labels.map(el => [el.offsetWidth, el.offsetHeight]);
            points.forEach((p, i) => {
                const x = p.x * cy + p.z * sy, z = -p.x * sy + p.z * cy;
                const y = p.y;
                p.x = x;
                p.y = y * cx - z * sx;
                p.z = y * sx + z * cx;
                const depth = clamp((p.z + 1) / 2, 0, 1), scale = .65 + .40 * depth;
                const [tw, th] = sizes[i];
                const rx = Math.max(0, Math.min(w * .32, (w - tw * scale) / 2 - 9));
                const ry = Math.max(0, Math.min(h * .39, (h - th * scale) / 2 - 9));
                const el = labels[i];
                el.style.transform = `translate(-50%,-50%) translate(${p.x * rx}px,${p.y * ry}px) scale(${scale})`;
                el.style.opacity = String(.35 + .65 * depth);
                el.style.zIndex = String(Math.round(depth * 100));
            });
        }
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
})();
