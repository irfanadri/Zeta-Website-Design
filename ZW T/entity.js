document.querySelectorAll('.copy-phone').forEach(button => button.addEventListener('click', async () => {
    const number = button.textContent.trim(), status = button.closest('.entity-card').querySelector('.copy-status');
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(number);
        }
        else {
            const field = document.createElement('textarea');
            field.value = number;
            field.style.cssText = 'position:fixed;left:-9999px';
            document.body.append(field);
            field.select();
            const ok = document.execCommand('copy');
            field.remove();
            if (!ok)
                throw Error('copy failed');
        }
        status.textContent = 'Copied!';
    }
    catch {
        status.textContent = 'Copy unavailable';
        window.prompt('Copy phone number:', number);
    }
    setTimeout(() => status.textContent = '', 2500);
}));
