import { concepts } from './data/concepts.js';

export function initTabs(tabButtons, tabContentContainer) {
    
    function copyToClipboard(text, btnElement) {
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnElement.innerText;
            btnElement.innerText = "COPIED";
            btnElement.style.borderColor = "#10b981";
            btnElement.style.color = "#10b981";
            setTimeout(() => {
                btnElement.innerText = originalText;
                btnElement.style.borderColor = "";
                btnElement.style.color = "";
            }, 2000);
        }).catch(err => console.error('Copy failed', err));
    }

    function renderConcept(tabId) {
        const concept = concepts[tabId];
        if (!concept) return;

        let stepsHtml = concept.steps.map((step, index) => `
            <div class="viz-step">
                <h4>${step.title}</h4>
                <p>${step.text}</p>
            </div>
            ${index < concept.steps.length - 1 ? '<div class="arrow-down">↓</div>' : ''}
        `).join('');

        // Template Section
        let templateHtml = '';
        if (concept.template) {
            templateHtml = `
                <div class="concept-template">
                    <h5>Utility Template / System Prompt</h5>
                    <button class="copy-btn">COPY STRATEGY</button>
                    <div class="template-code">${concept.template.replace(/</g, '&lt;')}</div>
                </div>
            `;
        }

        tabContentContainer.innerHTML = `
            <h3>${concept.title}</h3>
            <p>${concept.description}</p>
            <div class="concept-viz">
                ${stepsHtml}
                ${templateHtml}
            </div>
        `;

        // Bind Copy Button
        const copyBtn = tabContentContainer.querySelector('.copy-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                copyToClipboard(concept.template, copyBtn);
            });
        }
    }

    function handleTabClick(e) {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        const button = e.currentTarget;
        button.classList.add('active');
        renderConcept(button.dataset.tab);
    }

    tabButtons.forEach(button => button.addEventListener('click', handleTabClick));
    
    // Initialize first tab
    const activeTab = document.querySelector('.tab-button.active');
    if (activeTab) {
        renderConcept(activeTab.dataset.tab);
    } else {
        renderConcept('tab-assembly-line');
    }
}