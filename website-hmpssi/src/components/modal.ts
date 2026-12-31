function createModal(): { dialog: HTMLDialogElement; content: HTMLDivElement } {
    const dialog = document.createElement('dialog');
    dialog.id = 'modal';

    const content = document.createElement('div');
    const closeButton = document.createElement('button');
    closeButton.className = 'btn';
    closeButton.type = 'button';
    closeButton.textContent = 'Tutup';
    closeButton.addEventListener('click', () => dialog.close());
    dialog.append(content, closeButton);
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    document.body.append(dialog);

    return { dialog, content };
}

export function initializeModalButtons(): void {
    const buttons = document.querySelectorAll<HTMLButtonElement>('[data-modal]');
    if (buttons.length === 0) {
        return;
    }

    const { dialog, content } = createModal();
    for (const button of buttons) {
        button.addEventListener('click', () => {
            const template = button.nextElementSibling;
            if (!(template instanceof HTMLTemplateElement)) {
                throw new Error('Konten detail untuk tombol ini tidak ditemukan.');
            }

            content.replaceChildren(template.content.cloneNode(true));
            dialog.showModal();
        });
    }
}
