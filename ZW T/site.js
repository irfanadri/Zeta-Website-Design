const frame = document.querySelector('#frame');
const design = document.querySelector('#design');

// The desktop artwork uses a 1920px coordinate system.
function resize() {
    const scale = Math.max(innerWidth, 900) / 1920;
    const footerHeight = Number(design.dataset.footerTail || 0);
    design.style.transform = `scale(${scale})`;
    frame.style.height = Math.max(0, design.offsetHeight - footerHeight) * scale + 'px';
    frame.style.minWidth = '0';
}

resize();
window.addEventListener('resize', resize);

// Preselect a product or position when a related link is clicked.
document.querySelectorAll('[data-product],[data-position]').forEach(link => {
    link.addEventListener('click', () => {
        const fieldName = link.dataset.product ? 'Product' : 'Position';
        const select = document.querySelector(`select[name="${fieldName}"]`);
        if (select) select.value = link.dataset.product || link.dataset.position;
    });
});

document.querySelectorAll('input[type=file]').forEach(input => {
    input.addEventListener('change', () => {
        const exceedsLimit = input.files[0]?.size > 25 * 1024 * 1024;
        input.setCustomValidity(exceedsLimit ? 'File must be under 25 MB' : '');
    });
});

document.querySelectorAll('details').forEach(details => {
    details.addEventListener('toggle', () => {
        if (!details.open || details.closest('#z-mobile, .client-list')) return;
        document.querySelectorAll('#design details').forEach(other => {
            if (other !== details && !other.closest('.client-list')) other.open = false;
        });
    });
});

function setupBackToTop() {
    const button = document.createElement('button');
    button.id = 'back-to-top';
    button.type = 'button';
    button.setAttribute('aria-label', 'Back to top');
    button.title = 'Back to top';
    button.tabIndex = -1;
    button.setAttribute('aria-hidden', 'true');
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.append(button);

    function updateVisibility() {
        const visible = window.scrollY > 320 || (frame?.scrollTop || 0) > 0;
        button.classList.toggle('is-visible', visible);
        button.tabIndex = visible ? 0 : -1;
        button.setAttribute('aria-hidden', String(!visible));
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    frame?.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    window.addEventListener('pageshow', updateVisibility);
    updateVisibility();

    button.addEventListener('click', () => {
        const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        if (frame) frame.scrollTop = 0;
        window.scrollTo({ top: 0, behavior });
    });
}

setupBackToTop();
