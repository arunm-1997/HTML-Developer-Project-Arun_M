document.addEventListener('DOMContentLoaded', () => {
    const headers = document.querySelectorAll('.oc-entry-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const currentItem = header.parentElement;
            const content = header.nextElementSibling;
            
            // Check if this item is currently open
            const isOpen = currentItem.classList.contains('is-expanded');

            // 1. Close all other items (Accordion behavior)
            document.querySelectorAll('.oc-list-entry').forEach(item => {
                if (item !== currentItem) {
                    item.classList.remove('is-expanded');
                    item.querySelector('.oc-entry-content').style.maxHeight = null;
                }
            });

            // 2. Toggle the clicked item
            if (!isOpen) {
                // If it was closed, open it
                currentItem.classList.add('is-expanded');
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                // If it was open, close it
                currentItem.classList.remove('is-expanded');
                content.style.maxHeight = null;
            }
        });
    });
});