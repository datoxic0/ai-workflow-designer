/**
 * AI Service Module
 * Handles all interactions with the LLM API (WebSim Chat).
 * extracted from builder.js for better maintainability.
 */

// Simple in-memory cache to optimize redundant calls
const protocolCache = new Map();

export async function generateProtocolFromPrompt(userPrompt) {
    try {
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
                { role: "user", content: userPrompt }
            ],
            json: true
        });

        const generatedData = JSON.parse(response.content);
        
        if (!generatedData.stages || !Array.isArray(generatedData.stages)) {
            throw new Error("Invalid structure received from Architect.");
        }

        return generatedData;

    } catch (error) {
        console.error("AI Service Error:", error);
        throw error;
    }
}

export async function executeStage(stageConfig, context) {
    const { stepIndex, goal, promptText, isPro, previousOutput, globalContext } = context;

    // Construct Prompt
    const modelPersona = isPro 
        ? "You are a senior expert consultant. Provide deep, detailed, and highly structured analysis." 
        : "You are an efficient operations agent. Provide concise, direct, and formatted output.";
    
    let system_prompt = `${modelPersona}\nYou are executing Stage ${stepIndex} of a multi-stage workflow.\nYOUR GOAL: ${goal}\nCONSTRAINT: Return only the requested content. No conversational filler.`;

    if (globalContext) {
        system_prompt += `\n\nMISSION CONTEXT (Apply to all tasks): ${globalContext}`;
    }

    let user_content = `## CURRENT TASK INSTRUCTION\n${promptText}`;

    if (previousOutput) {
        user_content += `\n\n## INPUT DATA (From Previous Stage)\nUse this output from the previous stage as your primary source material:\n---\n${previousOutput}\n---`;
    }

    // API Call
    const completion = await websim.chat.completions.create({
        messages: [
            { role: "system", content: system_prompt },
            { role: "user", content: user_content },
        ],
    });

    if (!completion || !completion.content) throw new Error("Neural Core empty response");
    return completion.content;
}