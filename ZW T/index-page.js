(() => {
    const frame = document.getElementById('frame');
    const target = document.getElementById('work');
    document.querySelectorAll('a[href="#work"]').forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        frame.scrollTop = 0;
        const offset = document.querySelector('.mobile-nav').getBoundingClientRect().height + 20;
        const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
        window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }));
})();

(() => {
    const cards = [...document.querySelectorAll('.home-work-card')];
    const touch = matchMedia('(hover: none), (pointer: coarse)');
    cards.forEach(card => card.addEventListener('click', event => {
        if (!touch.matches || card.matches('.work-card-2, .work-card-3')) return;
        if (!card.classList.contains('is-open')) {
            event.preventDefault();
            cards.forEach(other => other.classList.remove('is-open'));
            card.classList.add('is-open');
        }
    }));
    document.addEventListener('click', event => {
        if (!event.target.closest('.home-work-card')) cards.forEach(card => card.classList.remove('is-open'));
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') cards.forEach(card => card.classList.remove('is-open'));
    });
})();
