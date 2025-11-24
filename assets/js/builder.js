import { taskTemplates } from './data/templates.js';
import { generateProtocolFromPrompt } from './ai_service.js';

export function initBuilder(stagesContainer, addStageBtn, taskSelector, exportBtn, importBtn, importFile, aiControls) {
    let stageCounter = 0;
    let saveTimeout;

    // --- PERSISTENCE LAYER ---
    function saveState() {
        const stages = [];
        stagesContainer.querySelectorAll('.stage').forEach(stage => {
            stages.push({
                goal: stage.querySelector('input[type="text"]').value,
                prompt: stage.querySelector('textarea').value,
                model: stage.querySelector('.model-toggle').checked ? 'pro' : 'flash',
                hitl: stage.querySelector('.hitl-toggle').checked
            });
        });
        
        const state = {
            stages: stages,
            selectedTask: taskSelector.value,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('gridlock_state_v1', JSON.stringify(state));
        return state;
    }

    function triggerSave() {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(saveState, 1000); // Debounce 1s
    }

    // --- BUILDER LOGIC ---

    function createStageElement(stageData = {}) {
        const stageId = `stage-${stageCounter++}`;
        const { goal = '', prompt = '', model = 'flash', hitl = false } = stageData;

        const stageDiv = document.createElement('div');
        stageDiv.className = 'stage';
        stageDiv.id = stageId;
        stageDiv.dataset.id = stageId;

        // Use SVG for remove button
        const removeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;

        stageDiv.innerHTML = `
            <div class="stage-header">
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <span class="stage-handle" title="Drag to reorder"></span>
                    <h3>Stage</h3>
                </div>
                <button class="remove-stage-btn" title="Remove stage">${removeIcon}</button>
            </div>
            <div class="stage-content">
                <div class="form-group">
                    <label for="${stageId}-goal">Operational Objective</label>
                    <input type="text" id="${stageId}-goal" value="${goal}" placeholder="Define specific outcome (e.g. 'Generate Data', 'Format Report')">
                </div>
                <div class="form-group">
                    <label for="${stageId}-prompt">System Instructions / Prompt</label>
                    <textarea id="${stageId}-prompt" placeholder="Detailed instructions for the AI agent...">${prompt}</textarea>
                </div>
                <div class="stage-toggles">
                    <label class="toggle-switch">
                        <span>Capability:</span>
                        <span>Fast</span>
                        <div class="switch">
                            <input type="checkbox" class="model-toggle pro" ${model === 'pro' ? 'checked' : ''}>
                            <span class="slider"></span>
                        </div>
                        <span>Reasoning</span>
                    </label>
                    <label class="toggle-switch">
                        <span>Human Oversight</span>
                        <div class="switch">
                            <input type="checkbox" class="hitl-toggle hitl" ${hitl ? 'checked' : ''}>
                            <span class="slider hitl"></span>
                        </div>
                    </label>
                </div>
                <div class="stage-output" style="display: none;"></div>
            </div>
        `;
        
        // Event Listeners for Persistence
        const inputs = stageDiv.querySelectorAll('input, textarea');
        inputs.forEach(input => input.addEventListener('input', triggerSave));
        inputs.forEach(input => input.addEventListener('change', triggerSave));

        stageDiv.querySelector('.remove-stage-btn').addEventListener('click', () => {
            stageDiv.remove();
            updateStageTitles();
            triggerSave();
        });

        return stageDiv;
    }
    
    function updateStageTitles() {
        const stages = stagesContainer.querySelectorAll('.stage');
        stages.forEach((stage, index) => {
            stage.querySelector('.stage-header h3').textContent = `Stage ${index + 1}`;
        });
    }

    function loadTemplate(taskKey) {
        stagesContainer.innerHTML = '';
        stageCounter = 0;
        const template = taskTemplates[taskKey] || [];
        
        // Optimize DOM insertion with Fragment
        const fragment = document.createDocumentFragment();
        template.forEach(data => {
            fragment.appendChild(createStageElement(data));
        });
        stagesContainer.appendChild(fragment);
        
        updateStageTitles();
        saveState(); // Initial save of template
    }

    function loadFromJSON(data) {
        if (!data || !data.stages) {
            alert("Invalid Protocol File");
            return;
        }
        
        stagesContainer.innerHTML = '';
        stageCounter = 0;
        const fragment = document.createDocumentFragment();
        
        data.stages.forEach(stageData => {
            fragment.appendChild(createStageElement(stageData));
        });
        
        stagesContainer.appendChild(fragment);
        updateStageTitles();
        if (data.selectedTask) taskSelector.value = data.selectedTask;
        saveState();
    }

    function restoreState() {
        try {
            const saved = localStorage.getItem('gridlock_state_v1');
            if (saved) {
                const data = JSON.parse(saved);
                if (data.selectedTask) {
                    taskSelector.value = data.selectedTask;
                }
                
                stagesContainer.innerHTML = '';
                stageCounter = 0;
                const fragment = document.createDocumentFragment();
                
                if (data.stages && data.stages.length > 0) {
                    data.stages.forEach(stageData => {
                        fragment.appendChild(createStageElement(stageData));
                    });
                }
                
                stagesContainer.appendChild(fragment);
                updateStageTitles();
                return true;
            }
        } catch (e) {
            console.error("Failed to restore state", e);
        }
        return false;
    }

    // --- EXPORT / IMPORT ---
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const state = saveState();
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
            const downloadAnchorNode = document.createElement('a');
            downloadAnchorNode.setAttribute("href", dataStr);
            downloadAnchorNode.setAttribute("download", `gridlock_protocol_${new Date().toISOString().slice(0,10)}.json`);
            document.body.appendChild(downloadAnchorNode);
            downloadAnchorNode.click();
            downloadAnchorNode.remove();
        });
    }

    if (importBtn && importFile) {
        importBtn.addEventListener('click', () => {
            importFile.click();
        });

        importFile.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const json = JSON.parse(e.target.result);
                    if (confirm("Importing a protocol will overwrite your current workspace. Continue?")) {
                        loadFromJSON(json);
                        alert("Protocol Imported Successfully");
                    }
                } catch (error) {
                    alert("Error parsing Protocol JSON: " + error.message);
                }
                // Reset input so same file can be selected again if needed
                importFile.value = ''; 
            };
            reader.readAsText(file);
        });
    }

    // --- AI GENERATOR ---
    if (aiControls && aiControls.triggerBtn) {
        const { triggerBtn, modal, input, cancelBtn, confirmBtn, closeX } = aiControls;

        function closeModal() {
            modal.style.display = 'none';
            input.value = ''; // Clear on close
        }

        function openModal() {
            modal.style.display = 'flex';
            // Short delay to allow display:flex to apply before focusing
            setTimeout(() => input.focus(), 50); 
        }

        triggerBtn.addEventListener('click', openModal);
        
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
        if (closeX) closeX.addEventListener('click', closeModal);
        
        // Click outside to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        if (confirmBtn) {
            confirmBtn.addEventListener('click', async () => {
                const text = input.value.trim();
                if (!text) return;

                const originalText = confirmBtn.innerText;
                confirmBtn.innerHTML = `<span class="spinner-mini"></span> Generating...`;
                confirmBtn.disabled = true;

                try {
                    // Construct Prompt for Schema-Strict JSON
                    const response = await websim.chat.completions.create({
                        messages: [
                            { 
                                role: "system", 
                                content: `You are a military-grade Workflow Architect. 
                                Convert the user's operational objective into a precise, multi-stage Protocol (JSON).
                                
                                SCHEMA:
                                {
                                  "stages": [
                                    {
                                      "goal": "Short, action-oriented objective",
                                      "prompt": "Detailed, second-person system instruction for the AI Agent.",
                                      "model": "flash" (for formatting/simple) or "pro" (for reasoning/writing),
                                      "hitl": boolean (true for review/critical steps)
                                    }
                                  ]
                                }
                                
                                RULES:
                                1. Create logically chained steps.
                                2. Output ONLY valid JSON.
                                3. "model" must be exactly "flash" or "pro".
                                4. "hitl" should be true for drafts, approvals, or critical analysis.` 
                            },
                            { role: "user", content: text }
                        ],
                        json: true
                    });

                    const generatedData = JSON.parse(response.content);
                    
                    if (!generatedData.stages || !Array.isArray(generatedData.stages)) {
                        throw new Error("Invalid structure received from Architect.");
                    }

                    loadFromJSON(generatedData);
                    closeModal();

                } catch (error) {
                    console.error(error);
                    alert("Architect Generation Failed: " + error.message);
                } finally {
                    confirmBtn.innerText = originalText;
                    confirmBtn.disabled = false;
                }
            });
        }
    }

    addStageBtn.addEventListener('click', () => {
        stagesContainer.appendChild(createStageElement());
        updateStageTitles();
        triggerSave();
        // Smooth scroll to new element
        stagesContainer.lastElementChild.scrollIntoView({ behavior: 'smooth' });
    });
    
    if (window.Sortable) {
        new Sortable(stagesContainer, {
            animation: 150,
            handle: '.stage-handle',
            onEnd: () => {
                updateStageTitles();
                triggerSave();
            },
        });
    }
    
    taskSelector.addEventListener('change', (e) => {
        // Confirm if user has custom work
        if (confirm("Load new template? This will overwrite current unsaved modifications.")) {
            loadTemplate(e.target.value);
        } else {
            // Revert selection if cancelled (needs simple tracking, but simple enough here)
            // Ideally we'd track 'previousValue' but for now we just don't load.
        }
    });

    // Initialize: Try restore, else load default
    if (!restoreState()) {
        loadTemplate(taskSelector.value);
    }
}

