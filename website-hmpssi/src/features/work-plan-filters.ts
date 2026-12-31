export function initializeWorkPlanFilters(): void {
    const divisionFilter = document.getElementById('fd');
    const statusFilter = document.getElementById('fs');
    const emptyMessage = document.getElementById('kosong');

    if (!(divisionFilter instanceof HTMLSelectElement)
        || !(statusFilter instanceof HTMLSelectElement)
        || !(emptyMessage instanceof HTMLElement)) {
        throw new Error('Elemen filter rencana kerja tidak lengkap.');
    }

    const cards = document.querySelectorAll<HTMLElement>('.proker');
    const applyFilters = (): void => {
        let visibleCount = 0;

        for (const card of cards) {
            const matchesDivision = !divisionFilter.value || card.dataset.divisi === divisionFilter.value;
            const matchesStatus = !statusFilter.value || card.dataset.status === statusFilter.value;
            const isVisible = matchesDivision && matchesStatus;
            card.hidden = !isVisible;
            if (isVisible) {
                visibleCount += 1;
            }
        }

        emptyMessage.hidden = visibleCount > 0;
    };

    divisionFilter.addEventListener('change', applyFilters);
    statusFilter.addEventListener('change', applyFilters);
    applyFilters();
}
