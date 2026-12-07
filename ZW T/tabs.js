(() => {
    const page = location.pathname.split('/').pop().replace('.html', '');
    const configs = {
        services: [['software', 'Software Development'], ['ai', 'Artificial Intelligence'], ['migration', 'Data Migration'], ['maintenance', 'Maintenance Services']],
        products: [['ep', 'e-Procurement'], ['erp', 'ERP'], ['ar', 'Ar-Rahnu'], ['smk', 'Sistem Maklumat Koperasi']],
        projects: [['cat0', 'Software Development'], ['cat1', 'Maintenance'], ['cat2', 'Integration and Data Migration']],
        company: [['about', 'About Company'], ['why', 'Why Choose Us'], ['expertise', 'Expertise'], ['clients', 'Our Clients']]
    };
    const opts = configs[page];
    if (!opts)
        return;
    const d = document.querySelector('#design'), originalHeight = parseFloat(d.style.height), oldArt = d.querySelector('.art'), oldTabs = d.querySelector('.service-tabs'), company = page === 'company';
    const tabY = { services: 540, products: 455, projects: 540, company: 560 }[page], start = tabY + 76;
    const elements = [...d.querySelectorAll(':scope > .hot,:scope > .client-cloud,:scope > span[id],:scope > form .field')].map(e => ({ e, y: parseFloat(e.style.top) })).filter(x => Number.isFinite(x.y));
    const projectDetails = [...d.querySelectorAll('.accordion')];
    const list = d.querySelector('.client-list');
    const serviceBody = d.querySelector('.service-body');
    const tabIds = new Set(opts.map(x => x[0]));
    // Tab hashes are state, not native scroll targets.
    const initialTab = location.hash.slice(1);
    if (tabIds.has(initialTab)) {
        history.scrollRestoration = 'manual';
    }
    if (serviceBody) {
        serviceBody.querySelectorAll('article[id]').forEach(e => {
            e.dataset.serviceId = e.id;
            e.removeAttribute('id');
        });
    }
    for (const { e, y } of elements)
        if (e.matches('a') && (tabIds.has(e.hash.slice(1)) || e.hash === '#all') && y >= tabY - 10 && y < start)
            e.remove();
    oldTabs?.remove();
    oldArt?.remove();
    d.querySelectorAll('.company-top,.company-bottom').forEach(e => e.remove());
    const layer = document.createElement('div');
    layer.className = 'band-layer';
    d.prepend(layer);
    const nav = document.createElement('nav');
    nav.className = 'dynamic-tabs';
    nav.style.top = tabY + 'px';
    nav.setAttribute('role', 'tablist');
    d.append(nav);
    const panel = document.createElement('div');
    panel.className = 'dynamic-panel';
    panel.id = 'active-content';
    panel.setAttribute('role', 'tabpanel');
    d.append(panel);
    if (serviceBody)
        panel.append(serviceBody);
    if (list)
        panel.append(list);
    const aboutGrid = d.querySelector(".company-about-grid");
    if (aboutGrid)
        panel.append(aboutGrid);
    const whyGrid = d.querySelector(".company-why-grid");
    if (whyGrid)
        panel.append(whyGrid);
    const expertise = d.querySelector(".company-expertise");
    if (expertise) panel.append(expertise);
    const projectBox = document.createElement('section');
    projectBox.className = 'project-box';
    if (page === 'projects') {
        panel.append(projectBox);
        const heading = document.createElement('h2');
        heading.textContent = 'Project portfolio';
        projectBox.append(heading);
        projectDetails.forEach((e, i) => {
            e.className = 'project-detail';
            e.removeAttribute('style');
            const summary = e.querySelector('summary');
            const label = document.createElement('span');
            label.className = 'project-category-label';
            label.textContent = opts[i][1];
            summary.replaceChildren(label);
            projectBox.append(e);
        });
    }
    const contactBanner = document.createElement('section');
    contactBanner.className = 'desktop-contact-banner';
    if (['services', 'projects'].includes(page)) {
        const product = page === 'products';
        contactBanner.innerHTML = `<article class="contact-banner"><h2>${page === 'projects' ? 'Have an upcoming project?' : product ? 'Find the right solution for your business' : 'Have additional questions?'}</h2><p>${page === 'projects' ? 'Discuss your project, tender or modernisation requirements with our technical team.' : product ? 'Speak with our team to learn more about our products and arrange a demo.' : 'Call us or send an enquiry and our team will get back to you.'}</p><a href="contact.html">Contact us</a></article>`;
        d.append(contactBanner);
    }
    let active = opts[0][0];
    let busy = false;
    let companyListHeight = 0;
    let firstSelection = true;
    function layout() {
        if (busy || matchMedia('(max-width:1000px)').matches)
            return;
        busy = true;
        layer.replaceChildren();
        let cursor = 0;
        const bands = [];
        function band(src, a, b, at = cursor) {
            const el = document.createElement('div');
            el.className = 'art-band';
            const coveredHero = company && a === 0 && src === 'company-top' && !!d.querySelector('.sharp-company');
            el.style.cssText = `top:${at}px;height:${b - a}px;${coveredHero ? 'background-color:#102d39' : `background-image:url(assets/${src}.webp);background-position:0 -${a}px`}`;
            layer.append(el);
            bands.push({ a, b, at, src });
            cursor = at + b - a;
        }
        function space(h) {
            cursor += h;
        }
        const compact = page === 'services' || page === 'products';
        const scale = Math.max(innerWidth, 900) / 1920;
        const heroH = tabY;
        band(company ? 'company-top' : page, 0, tabY);
        nav.style.top = heroH + 'px';
        space(76);
        panel.style.top = cursor + 'px';
        panel.style.height = '0px';
        if (compact) {
            const available = Math.max(390, innerHeight / scale - cursor - 12);
            if (page === 'services') {
                serviceBody.querySelectorAll('article').forEach(e => e.hidden = e.dataset.serviceId !== active);
                serviceBody.classList.add('single-service');
                serviceBody.querySelector('.service-summary').hidden = true;
                serviceBody.querySelector(':scope > small').hidden = true;
                serviceBody.querySelector(':scope > h2').hidden = true;
                serviceBody.style.minHeight = available + 'px';
                space(Math.max(available, serviceBody.offsetHeight));
                contactBanner.style.top = cursor + 'px';
                space(360);
                band(page, 4044, originalHeight);
            }
            else {
                const products = {
                    ep: ['e-Procurement System', 'Manage the entire procurement cycle in one place, from vendor registration and RFQ/RFP handling to evaluation, contracts and reporting.', ['Vendor registration', 'RFQ/RFP management', 'Evaluation workflow', 'Contract management & reporting']],
                    erp: ['ERP System', 'One platform to manage customers, vendors, RFx and procurement, with accounting, inventory, warehouse and billing built in.', ['Customer management', 'Vendor management', 'RFx processing', 'Procurement', 'Accounting', 'Reporting', 'Inventory', 'Asset movement', 'Warehouse', 'Billing management']],
                    ar: ['Ar-Rahnu System', 'A complete Islamic pawn broking system that handles everything from customer records and gold valuation to financing, redemption and reporting.', ["Counter / Front-Office & Eligibility Module", "New Pawn & Overlap (Re-Pawning) Module", "Payment & Redemption Module", "Auction Module", "Finance, Vault & Reporting Module"]],
                    smk: ['Sistem Maklumat Koperasi', 'Run your cooperative from one system, from membership, financing and contributions to welfare, accounting and reporting.', ['Membership', 'Fee and saving', 'Welfare', 'Loan management', 'Accounting', 'Digital voucher']]
                };
                const [title, desc, features] = products[active];
                const dark = ['erp', 'smk'].includes(active);
                panel.querySelector('.product-stage')?.remove();
                const stage = document.createElement('section');
                stage.className = 'product-stage' + (dark ? ' dark' : '');
                stage.style.minHeight = available + 'px';
                const info = document.createElement('div');
                info.className = 'product-info';
                info.innerHTML = `<h2>${title}</h2><p>${desc}</p><div class="product-features">${features.map(f => `<div>${f}</div>`).join('')}</div>`;
                const demo = document.createElement('a');
                demo.className = 'product-demo';
                demo.href = 'contact.html';
                demo.textContent = 'Contact us';
                info.append(demo);
                const clients = document.createElement('div');
                clients.className = 'product-clients';
                clients.innerHTML = `<h3>Clients using ${opts.find(x => x[0] === active)[1]}</h3>`;
                const cloud = elements.filter(x => x.e.matches('.client-cloud'))[({ ep: 0, erp: 1, ar: 2, smk: 3 })[active]]?.e;
                if (cloud) {
                    const clone = cloud.cloneNode(true);
                    clone.removeAttribute('style');
                    clients.append(clone);
                }
                else {
                    const empty = document.createElement('p');
                    empty.className = 'product-empty';
                    empty.textContent = 'Client list not available yet';
                    clients.append(empty);
                }
                stage.append(info, clients);
                panel.append(stage);
                space(stage.offsetHeight);
                band(page, 4792, originalHeight);
            }
        }
        if (page === 'projects') {
            if (active === 'all')
                band(page, 610, 2060);
            projectBox.style.top = (cursor - start) + 'px';
            projectDetails.forEach((e, i) => {
                e.hidden = active !== 'all' && active !== opts[i][0];
            });
            space(projectBox.offsetHeight + 90);
            contactBanner.style.top = cursor + 'px';
            space(360);
            band(page, 3972, originalHeight);
        }
        if (company) {
            if (expertise) {
                expertise.hidden = active !== "expertise";
                if (active === "expertise") space(expertise.offsetHeight);
            }
            if (aboutGrid)
                aboutGrid.hidden = active !== 'about';
            if (whyGrid)
                whyGrid.hidden = active !== 'why';
            if (active === 'about') {
                if (aboutGrid)
                    space(aboutGrid.offsetHeight);
                else
                    band('company-top', 630, 1526);
            }
            if (active === 'why')
                band('company-top', 1526, 2120);
            if (active === 'clients') {
                band('company-top', 2120, 2335);
                list.hidden = false;
                list.style.top = (cursor - start) + 'px';
                companyListHeight = list.offsetHeight;
                space(companyListHeight);
            }
            else
                list.hidden = true;
            band('company-bottom', 780, 1711);
        }
        for (const { e, y } of elements) {
            if (!e.isConnected)
                continue;
            let match;
            if (company && y >= 2700) {
                match = bands.find(b => b.src === 'company-bottom' && y - 2700 >= b.a && y - 2700 < b.b);
                if (match)
                    e.style.top = match.at + y - 2700 - match.a + 'px';
            }
            else {
                match = bands.find(b => b.src === (company ? 'company-top' : page) && y >= b.a && y < b.b);
                if (match) {
                    const r = match.ratio || 1;
                    e.style.top = match.at + (y - match.a) * r + 'px';
                    if (match.ratio) {
                        e.style.transformOrigin = 'top left';
                        e.style.transform = `scale(${r})`;
                        if (!e.dataset.origLeft)
                            e.dataset.origLeft = getComputedStyle(e).left;
                        e.style.left = 960 + (parseFloat(e.dataset.origLeft) - 960) * r + 'px';
                    }
                    else if (compact && y < tabY) {
                        e.style.top = y * heroH / tabY + 'px';
                    }
                }
            }
            e.style.display = match ? '' : 'none';
        }
        d.style.height = cursor + 'px';
        resize();
        busy = false;
    }
    function select(id, scroll = false) {
        if (!tabIds.has(id))
            return;
        active = id;
        nav.querySelectorAll('button').forEach(b => {
            b.setAttribute('aria-selected', String(b.dataset.id === id));
            b.tabIndex = b.dataset.id === id ? 0 : -1;
        });
        if (page === 'projects')
            projectDetails.forEach((e, i) => e.open = id !== 'all' && id === opts[i][0]);
        layout();
        if (!company || !firstSelection) {
            panel.classList.remove('enter');
            void panel.offsetWidth;
            panel.classList.add('enter');
        }
        firstSelection = false;
        if (scroll) {
            document.getElementById('frame').scrollTop = 0;
            window.scrollTo({ top: Math.max(0, window.scrollY + nav.getBoundingClientRect().top - (document.getElementById('z-sticky')?.offsetHeight || 72)), behavior: 'smooth' });
        }
    }
    opts.forEach(([id, label]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.id = id;
        b.textContent = label;
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-controls', 'active-content');
        b.onclick = () => {
            history.replaceState(null, '', '#' + id);
            select(id);
        };
        nav.append(b);
    });
    nav.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key))
            return;
        e.preventDefault();
        let i = opts.findIndex(x => x[0] === active);
        i = e.key === 'Home' ? 0 : e.key === 'End' ? opts.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + opts.length) % opts.length;
        nav.children[i].click();
        nav.children[i].focus();
    });
    d.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]');
        if (a && tabIds.has(a.hash.slice(1))) {
            e.preventDefault();
            history.replaceState(null, '', a.hash);
            select(a.hash.slice(1), true);
        }
    });
    // A client accordion can shrink the entire scaled page when its previous
    // section closes. Complete the toggle and resize before restoring the viewport.
    if (list) {
        document.documentElement.style.overflowAnchor = 'none';
        list.addEventListener('click', event => {
            const summary = event.target.closest('summary');
            if (!summary || !list.contains(summary))
                return;
            const details = summary.parentElement;
            if (details.tagName !== 'DETAILS')
                return;
            event.preventDefault();
            const opening = !details.open;
            const previousTop = summary.getBoundingClientRect().top;
            details.open = opening;
            layout();
            summary.focus({ preventScroll: true });
            const mobileNav = document.querySelector('#z-sticky.is-visible');
            const inset = (mobileNav && getComputedStyle(mobileNav).display !== 'none' ? mobileNav.getBoundingClientRect().height : 0) + 24;
            const rect = summary.getBoundingClientRect();
            const desiredTop = opening ? inset : Math.max(inset, Math.min(previousTop, innerHeight - rect.height - 24));
            document.getElementById('frame').scrollTop = 0;
            window.scrollTo({ top: Math.max(0, window.scrollY + summary.getBoundingClientRect().top - desiredTop), behavior: 'instant' });
        });
    }
    addEventListener('resize', layout);
    matchMedia('(max-width:1000px)').addEventListener('change', e => {
        if (!e.matches) {
            const id = location.hash.slice(1);
            select(tabIds.has(id) ? id : active);
        }
    });
    if (list)
        new ResizeObserver(() => {
            if (!company) {
                layout();
                return;
            }
            if (active === 'clients' && !list.hidden && !matchMedia('(max-width:1000px)').matches && list.offsetHeight !== companyListHeight)
                layout();
        }).observe(list);
    if (page === 'projects')
        new ResizeObserver(layout).observe(projectBox);
    select(tabIds.has(initialTab) ? initialTab : active);
    if (tabIds.has(initialTab)) {
        const reset = () => {
            document.getElementById('frame').scrollTop = 0;
            window.scrollTo(0, 0);
        };
        reset();
        if (!company) {
            if (document.readyState === 'complete')
                requestAnimationFrame(reset);
            else
                addEventListener('load', () => requestAnimationFrame(reset), { once: true });
        }
    }
})();
