/* Join Us: renders current positions from the CMS data file and keeps job-portal links in careers-data.js. */
(() => {
    const data = window.ZETA_CAREERS;
    const design = document.getElementById('design');
    const desktopRoot = document.getElementById('careers-desktop');
    const mobileRoot = document.getElementById('careers-mobile');
    if (!data || !desktopRoot || !mobileRoot) return;

    const svg = path => '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
    const ICONS = [
        svg('<circle cx="24" cy="16" r="8"/><path d="M8 42c0-9 7-15 16-15s16 6 16 15"/>'),
        svg('<rect x="6" y="15" width="36" height="25" rx="3"/><path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M6 26h36M21 26v4h6v-4"/>'),
        svg('<circle cx="22" cy="24" r="16"/><path d="m14 24 6 6 10-12"/><path d="m32 30 12 6-6 2-2 6z"/>')
    ];
    const LINKEDIN = '<svg viewBox="0 0 24 24" role="img" aria-label="LinkedIn" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    const DESKTOP_TOP = 650, BOTTOM_GAP = 100;
    function fit() {
        const tail = Number(design.dataset.footerTail || 0);
        design.style.height = DESKTOP_TOP + desktopRoot.offsetHeight + BOTTOM_GAP + tail + 'px';
        if (typeof resize === 'function') resize();
    }
    function mount(root) {
        root.replaceChildren();
        root.append(el('p', 'careers-eyebrow', 'Apply now // Active positions'));
        const title = el('h2', 'careers-title', 'Current ');
        title.append(el('em', '', 'job openings'));
        root.append(title);
        root.append(el('p', 'careers-channels', 'All current vacancies are posted on the job portals below and updated regularly. Choose a portal to view our latest openings, and get in touch if you would like to join our team.'));
        const positions = el('section', 'careers-positions');
        positions.append(el('h3', '', 'Available Positions'));
        const list = el('ul', 'positions-list');
        (data.positions || []).forEach(role => list.append(el('li', '', role)));
        positions.append(list);
        root.append(positions);
        const grid = el('div', 'portal-grid');
        (data.channels || []).forEach((c, i) => {
            const card = el('a', 'portal-card portal-' + (i % 3 + 1));
            card.href = c.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.setAttribute('aria-label', c.name + ' (opens in a new tab)');
            const icon = el('span', 'portal-logo');
            const fallback = () => { icon.className = 'portal-icon'; icon.innerHTML = ICONS[i % ICONS.length]; };
            if (c.logo === 'linkedin') icon.innerHTML = LINKEDIN;
            else if (c.logo) {
                const img = new Image();
                img.alt = c.name + ' logo';
                img.onerror = fallback;
                img.src = c.logo;
                icon.append(img);
            } else fallback();
            card.append(icon, el('strong', '', c.name), el('small', '', c.note || 'View openings'));
            grid.append(card);
        });
        root.append(grid);
    }
    async function init() {
        try {
            const response = await fetch('careers/positions.json', { cache: 'no-store' });
            if (response.ok) {
                const cmsData = await response.json();
                if (cmsData && Array.isArray(cmsData.positions)) {
                    data.positions = cmsData.positions.filter(role => typeof role === 'string' && role.trim());
                }
            }
        } catch (error) {
            console.warn('Could not load CMS careers data; using fallback positions.', error);
        }
        mount(desktopRoot);
        mount(mobileRoot);
        fit();
        addEventListener('resize', fit);
    }
    init();
})();
