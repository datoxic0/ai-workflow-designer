export const concepts = {
    'rag': {
        title: 'Retrieval Augmented Generation (RAG)',
        description: 'Augmenting LLM generation by retrieving relevant external data and injecting it into the context window.',
        steps: [
            { title: '1. Retrieval', text: 'Query a vector database to find documents relevant to the user prompt.' },
            { title: '2. Ranking & Selection', text: 'Filter and re-rank retrieved chunks to fit the context window and maximize relevance.' },
            { title: '3. Context Injection', text: 'Format and insert the selected data into the system prompt (e.g., "Use ONLY the following context...").' },
            { title: '4. Generation', text: 'The model generates an answer grounded in the retrieved facts, reducing hallucination.' }
        ],
        template: `// SYSTEM PROMPT: RAG
You are a helpful assistant.
CONTEXT DATA:
{RETRIEVED_CHUNKS}
---
Instructions: Answer the user question using ONLY the context above. 
If the answer is not in the context, state "Data not available".`
    },
    'assembly_line': {
        title: 'Assembly Line (Multi-Stage)',
        description: 'Decomposing complex tasks into a sequence of simpler, chained prompts for higher precision.',
        steps: [
            { title: '1. Decompose', text: 'Break the goal into logical sub-steps (e.g., Research -> Outline -> Draft).' },
            { title: '2. Chain', text: 'Pass the output of Step 1 as the input context for Step 2.' },
            { title: '3. Refine', text: 'Use specific prompts for each stage to control quality at a granular level.' }
        ],
        template: `// STAGE 1
Generate an outline for an article about AI.
// STAGE 2
Using this outline: {OUTLINE}, write the introduction section.`
    },
    'team_agents': {
        title: 'Team of Agents (Personas)',
        description: 'Assigning specialized roles/personas to agents to prime them with specific domain knowledge and interaction styles.',
        steps: [
            { title: '1. Role Definition', text: 'Define the identity (e.g., "Senior Engineer", "Empathetic Support").' },
            { title: '2. Task Assignment', text: 'Route tasks to the agent whose persona matches the domain requirements.' },
            { title: '3. Interaction', text: 'Agents interact staying "in character", providing specialized output.' }
        ],
        template: `// PERSONA PROMPT
You are a Senior Security Analyst. 
Your tone is cautious and technical. 
Prioritize system integrity over user convenience in your advice.`
    },
    'forking': {
        title: 'Forking Workflows',
        description: 'Splitting a workflow into parallel paths to explore multiple possibilities or execute independent tasks simultaneously.',
        steps: [
            { title: '1. Parallel Split', text: 'Trigger multiple distinct agent tasks from a single starting point (e.g., generate 3 diverse headlines).' },
            { title: '2. Independent Execution', text: 'Each branch runs with its own parameters (e.g., different temperature or persona).' },
            { title: '3. Join/Selection', text: 'Aggregate results and select the best one via voting or human review.' }
        ],
        template: `// PARALLEL EXECUTION
const [creative, formal, viral] = await Promise.all([
  agent.generate({ style: "creative" }),
  agent.generate({ style: "formal" }),
  agent.generate({ style: "viral" })
]);`
    },
    'cot': {
        title: 'Chain of Thought (CoT)',
        description: 'Prompting the model to "think step-by-step" or articulate its reasoning before providing a final answer.',
        steps: [
            { title: '1. Trigger', text: 'Append "Let\'s think step by step" to the prompt.' },
            { title: '2. Reasoning', text: 'The model generates intermediate logical steps, reducing arithmetic and logic errors.' },
            { title: '3. Conclusion', text: 'The model derives the final answer from the reasoning chain.' }
        ],
        template: `// COT PROMPT
Q: Roger has 5 tennis balls. He buys 2 more cans of tennis balls. Each can has 3 tennis balls. How many does he have now?
A: Let's think step by step.`
    },
    'reflexion': {
        title: 'Self-Reflexion Loop',
        description: 'A recursive pattern where the model critiques its own output and iteratively improves it.',
        steps: [
            { title: '1. Draft', text: 'Generate an initial attempt at the task.' },
            { title: '2. Critique', text: 'Prompt the model to identify flaws, errors, or areas for improvement in the draft.' },
            { title: '3. Refine', text: 'Generate a new version using the critique as specific feedback.' }
        ],
        template: `// REFLEXION PROMPT
Critique the code above for security vulnerabilities and efficiency. 
Then, rewrite the code to address these issues.`
    },
    'few_shot': {
        title: 'Few-Shot Prompting',
        description: 'Providing a few examples (shots) in the prompt to teach the model a pattern or style.',
        steps: [
            { title: '1. Identify Pattern', text: 'Determine the exact input-output mapping needed.' },
            { title: '2. Create Examples', text: 'Write 3-5 diverse, clear examples of the task.' },
            { title: '3. Append Input', text: 'Add the actual user input at the end, following the established pattern.' }
        ],
        template: `// FEW-SHOT PROMPT
Convert to Emoji:
Happy -> 😊
Sad -> 😢
Angry -> 😠
Excited ->`
    },
    'constitutional': {
        title: 'Constitutional AI',
        description: 'Aligning model behavior by providing a high-level set of principles (a "constitution") to guide self-critique and revision.',
        steps: [
            { title: '1. Define Constitution', text: 'Establish core principles (e.g., "Be harmless", "Prioritize privacy").' },
            { title: '2. Critique', text: 'Ask the model to evaluate its own potential response against these specific principles.' },
            { title: '3. Revision', text: 'The model rewrites the response to correct any violations found during the critique.' }
        ],
        template: `// CONSTITUTIONAL PRINCIPLES
1. Be helpful and harmless.
2. Respect privacy.
3. Do not generate financial advice.

Instruction: Review your previous answer. Does it violate any principle? If so, revise it.`
    }
};