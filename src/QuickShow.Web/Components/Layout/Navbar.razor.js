// Delegated from document so it keeps working after enhanced navigation patches the DOM.
(() => {
    const closeAll = () => document.querySelectorAll('dialog.qs-dialog[open]').forEach(d => d.close());

    // Capture phase: dialogs must close before enhanced navigation handles a link click.
    document.addEventListener('click', event => {
        const opener = event.target.closest('[data-dialog-open]');
        if (opener) {
            document.getElementById(opener.dataset.dialogOpen)?.showModal();
            return;
        }

        const dialog = event.target.closest('dialog.qs-dialog');
        if (!dialog) {
            return;
        }

        // A click whose target is the dialog itself landed on the backdrop.
        if (event.target === dialog || event.target.closest('[data-dialog-close], a')) {
            dialog.close();
        }
    }, true);

    // Back and forward buttons.
    window.addEventListener('popstate', closeAll, true);

    matchMedia('(max-width: 63.75em)').addEventListener('change', event => {
        if (!event.matches) {
            document.getElementById('nav-menu')?.close();
        }
    });
})();
