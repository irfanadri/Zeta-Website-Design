(() => {
    const dialog = document.getElementById('portfolio-lightbox');
    if (!dialog || typeof dialog.showModal !== 'function')
        return;
    const findInDialog = selector => dialog.querySelector(selector);
    const picture = findInDialog('.lightbox-image');
    const original = findInDialog('.lightbox-original');
    const close = findInDialog('.lightbox-close');
    const visual = findInDialog('.project-modal-visual');
    const empty = findInDialog('.project-modal-empty');
    let opener = null;
    function showProject(card, trigger) {
        const project = projectData[card.dataset.project];
        if (!project || dialog.open)
            return;
        opener = trigger;
        findInDialog('#portfolio-lightbox-title').textContent = project.title;
        findInDialog('.project-modal-category').textContent = project.category;
        findInDialog('.project-modal-client').textContent = project.client;
        findInDialog('.project-modal-overview').textContent = project.overview;
        findInDialog('.project-modal-scope-text').textContent = project.scope;
        const list = findInDialog('.project-modal-functions');
        list.replaceChildren();
        for (const item of project.functions) {
            const li = document.createElement('li');
            li.textContent = item;
            list.append(li);
        }
        visual.dataset.kind = project.kind;
        findInDialog('.project-modal-image-label').textContent = project.kind === 'logo' ? 'Client logo' : project.kind === 'none' ? 'Project visual' : 'System preview';
        picture.hidden = !project.image;
        empty.hidden = !!project.image;
        original.hidden = project.kind !== 'screenshot';
        if (project.image) {
            picture.src = project.image;
            picture.alt = project.kind === 'logo' ? project.client + ' logo' : project.title + ' screenshot';
        }
        else {
            picture.removeAttribute('src');
            picture.alt = '';
        }
        if (project.kind === 'screenshot') {
            original.href = project.image;
        }
        else {
            original.removeAttribute('href');
        }
        dialog.showModal();
        document.documentElement.classList.add('portfolio-dialog-open');
        dialog.scrollTop = 0;
        close.focus({ preventScroll: true });
    }
    document.addEventListener('click', event => {
        const trigger = event.target.closest('.project-view-details, a.system-preview.has-screenshot');
        if (!trigger || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)
            return;
        const card = trigger.closest('.system-card[data-project]');
        if (!card)
            return;
        event.preventDefault();
        showProject(card, trigger);
    });
    close.addEventListener('click', () => dialog.close());
    findInDialog('.project-modal-done').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            const r = dialog.getBoundingClientRect();
            if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
                dialog.close();
        }
    });
    dialog.addEventListener('close', () => {
        document.documentElement.classList.remove('portfolio-dialog-open');
        picture.removeAttribute('src');
        if (opener?.isConnected)
            opener.focus({ preventScroll: true });
        opener = null;
    });
})();
