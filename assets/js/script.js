import { initTabs } from './tabs.js';
import { initBuilder } from './builder.js';
import { initSimulation } from './simulation.js';
import { initQuiz } from './quiz.js';

document.addEventListener('DOMContentLoaded', () => {

    // --- NAVIGATION LOGIC ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.view-section');

    function switchView(targetId) {
        // Optimized view switching
        sections.forEach(sec => {
            if (sec.id === targetId) {
                sec.style.display = 'flex';
            } else {
                sec.style.display = 'none';
            }
        });

        // Update active nav state
        navItems.forEach(item => {
            if (item.dataset.target === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            switchView(item.dataset.target);
        });
    });

    // --- MODULE INITIALIZATION ---
    // Defer initialization of heavy modules slightly to prioritize UI paint
    requestAnimationFrame(() => {
        
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabContentContainer = document.getElementById('tab-content');
        const stagesContainer = document.getElementById('workflow-stages');
        const addStageBtn = document.getElementById('add-stage-btn');
        const taskSelector = document.getElementById('task-selector');
        const exportBtn = document.getElementById('export-btn');
        const importBtn = document.getElementById('import-btn');
        const importFile = document.getElementById('import-file');

        // AI Generator Controls
        const aiControls = {
            triggerBtn: document.getElementById('ai-generate-btn'),
            modal: document.getElementById('ai-modal'),
            input: document.getElementById('ai-prompt-input'),
            cancelBtn: document.getElementById('ai-cancel-btn'),
            confirmBtn: document.getElementById('ai-confirm-btn'),
            closeX: document.getElementById('ai-close-x')
        };

        const simulateBtn = document.getElementById('simulate-workflow-btn');
        const spinner = document.getElementById('simulation-spinner');
        const quizContainer = document.getElementById('quiz-container');
        const quizResults = document.getElementById('quiz-results');

        // Init Tabs (Knowledge Base)
        if (tabContentContainer) initTabs(tabButtons, tabContentContainer);
        
        // Init Builder (Main Tool)
        if (stagesContainer) initBuilder(stagesContainer, addStageBtn, taskSelector, exportBtn, importBtn, importFile, aiControls);
        
        // Init Simulation (Execution Engine)
        if (simulateBtn) initSimulation(simulateBtn, spinner, stagesContainer);
        
        // Init Quiz (Training - Low Priority, could even be idleCallback)
        if (quizContainer) initQuiz(quizContainer, quizResults);
    });
});