/* Keep normal browser navigation; suppress the CSS fallback when a native crossfade runs. */
window.addEventListener('pagereveal', event => {
    const transition = event.viewTransition;
    if (!transition)
        return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        transition.skipTransition();
        return;
    }
    document.documentElement.classList.add('z-native-transition');
});
(() => {
    const header = document.getElementById('z-sticky'), menu = document.getElementById('z-menu'), root = document.getElementById('z-mobile'), mq = matchMedia('(max-width:1000px)');
    if (!header || !root)
        return;
    const update = () => {
        const show = mq.matches || scrollY > 115;
        header.classList.toggle('is-visible', show);
        header.inert = !show;
    };
    function close() {
        header.classList.remove('menu-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', 'Open navigation');
    }
    menu.addEventListener('click', () => {
        const open = header.classList.toggle('menu-open');
        menu.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && header.classList.contains('menu-open')) {
            close();
            menu.focus();
        }
    });
    document.addEventListener('click', e => {
        if (!header.contains(e.target))
            close();
    });
    function mode() {
        root.inert = !mq.matches;
        const frame = document.getElementById('frame');
        if (frame)
            frame.inert = mq.matches;
        close();
        update();
        if (mq.matches)
            root.querySelectorAll('iframe[data-src]').forEach(f => {
                if (!f.src)
                    f.src = f.dataset.src;
            });
        if (mq.matches)
            select(location.hash.slice(1));
    }
    const tabs = [...root.querySelectorAll('.z-tabs button')];
    function select(key) {
        if (!tabs.some(t => t.dataset.key === key))
            return;
        for (const t of tabs) {
            const active = t.dataset.key === key;
            t.setAttribute('aria-selected', String(active));
            t.tabIndex = active ? 0 : -1;
        }
        root.querySelectorAll('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== key);
    }
    tabs.forEach((t, i) => {
        t.onclick = () => {
            select(t.dataset.key);
            history.replaceState(null, '', '#' + t.dataset.key);
        };
        t.onkeydown = e => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key))
                return;
            e.preventDefault();
            const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            tabs[n].click();
            tabs[n].focus();
        };
    });
    root.querySelectorAll('[data-mobile-product]').forEach(a => a.addEventListener('click', () => {
        root.querySelector('select[name="Product"]').value = a.dataset.mobileProduct;
    }));
    // Toggle each client accordion independently and keep its summary in view.
    root.querySelectorAll('.z-client-list').forEach(list => list.addEventListener('click', e => {
        const s = e.target.closest('summary');
        if (!s)
            return;
        const d = s.parentElement;
        const opening = !d.open;
        e.preventDefault();
        d.open = opening;
        if (opening && s.getBoundingClientRect().top < 88)
            s.scrollIntoView({ block: 'start', behavior: 'instant' });
        if (opening && s.getBoundingClientRect().bottom > innerHeight)
            s.scrollIntoView({ block: 'center', behavior: 'instant' });
        s.focus({ preventScroll: true });
    }));
    root.querySelectorAll('.z-project-list').forEach(list => list.addEventListener('toggle', e => {
        if (e.target.tagName === 'DETAILS' && e.target.open)
            list.querySelectorAll('details').forEach(d => {
                if (d !== e.target)
                    d.open = false;
            });
    }, true));
    addEventListener('scroll', update, { passive: true });
    addEventListener('pageshow', update);
    mq.addEventListener('change', mode);
    mode();
})();
