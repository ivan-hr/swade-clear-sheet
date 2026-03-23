/**
 * SWADE Clear Sheet
 */

Hooks.once('ready', () => {
    console.log("SWADE Clear Sheet | Module loaded. Monitoring sheet updates...");

    /**
     * Finds item links and removes the '(x1)' text if present.
     * @param {HTMLElement} parent - The area of the sheet to scan for items.
     */
    const hideSingleQuantity = (parent) => {
        const itemLinks = parent.querySelectorAll('a.item-name, .item-name');
        
        itemLinks.forEach(link => {
            link.childNodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.includes('(x1)')) {                  
                    node.textContent = node.textContent.replace('(x1)', '').trim();
                }
            });
        });
    };

    // MutationObserver watches the entire Foundry window.
    // When a sheet is opened or a tab is switched, it triggers our logic.
    const sheetObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    hideSingleQuantity(node);
                }
            }
        }
    });

    // Start watching the body for any changes to the UI
    sheetObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
});