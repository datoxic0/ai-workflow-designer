export const quizData = [
    // RAG
    {
        question: "What is the primary purpose of 'Context Injection' in a RAG workflow?",
        options: [
            "To make the prompt longer.",
            "To bridge the gap between retrieval and generation by formatting data for the LLM.",
            "To store data in a vector database.",
            "To speed up the internet connection."
        ],
        answer: 1,
        explanation: "Context injection formats and summarizes retrieved data so the LLM can effectively use it to answer the query."
    },
    {
        question: "Which technique helps fit large amounts of retrieved data into a limited Context Window?",
        options: [
            "Ignoring the data.",
            "Summarization and Ranking.",
            "Increasing the temperature.",
            "Using a Flash model."
        ],
        answer: 1,
        explanation: "Summarization compresses the data, and Ranking ensures only the most relevant chunks are prioritized."
    },
    
    // ZERO-SHOT
    {
        question: "What characterizes Zero-Shot Learning?",
        options: [
            "Training on millions of examples.",
            "The ability to perform a task without seeing specific examples during training.",
            "Using zero computing power.",
            "A model that never makes mistakes."
        ],
        answer: 1,
        explanation: "Zero-shot relies on the model's semantic understanding to handle unseen categories or tasks without specific examples."
    },

    // CONSTITUTIONAL AI
    {
        question: "In Constitutional AI, what replaces the traditional human-labeled data for alignment?",
        options: [
            "Random noise.",
            "A set of high-level principles or rules (a constitution).",
            "More unlabelled data.",
            "Code compilation checks."
        ],
        answer: 1,
        explanation: "The 'constitution' guides the model's self-critique and revision process, automating the alignment feedback loop."
    },

    // TEMPERATURE
    {
        question: "What is the effect of setting a high 'Temperature' (e.g., 1.5) in an LLM?",
        options: [
            "The model runs hotter on the server.",
            "The output becomes more deterministic and repetitive.",
            "The output becomes more random, diverse, and creative.",
            "The model stops generating text."
        ],
        answer: 2,
        explanation: "High temperature flattens the probability distribution, allowing the model to choose less probable (more 'creative' or random) tokens."
    },
    {
        question: "For a task requiring strict factual accuracy and code generation, what temperature range is ideal?",
        options: [
            "Low (0.0 - 0.3)",
            "Medium (0.7)",
            "High (1.2)",
            "Max (2.0)"
        ],
        answer: 0,
        explanation: "Lower temperatures reduce randomness, ensuring the model sticks to the most likely (and usually correct/factual) tokens."
    },

    // CONTEXT WINDOW
    {
        question: "What is the 'Lost in the Middle' phenomenon?",
        options: [
            "The AI forgetting its own name.",
            "LLMs tending to overlook information placed in the middle of a long context window.",
            "Data packets getting lost in the network.",
            "Users losing interest halfway through a chat."
        ],
        answer: 1,
        explanation: "Research shows LLMs pay more attention to the beginning and end of the context, often missing details buried in the middle."
    },

    // HITL
    {
        question: "What is the primary benefit of a Human-in-the-Loop (HITL) system?",
        options: [
            "It makes the process fully autonomous.",
            "It ensures safety, alignment, and handles edge cases via human oversight.",
            "It reduces the cost of operations to zero.",
            "It speeds up the model's processing time."
        ],
        answer: 1,
        explanation: "HITL acts as a safety valve, leveraging human judgment for critical decisions or ambiguous situations."
    },

    // SELF-REFLEXION
    {
        question: "The Self-Reflexion loop consists of which three main phases?",
        options: [
            "Input, Output, Sleep.",
            "Generation, Critique, Revision.",
            "Training, Testing, Validation.",
            "Coding, compiling, Running."
        ],
        answer: 1,
        explanation: "The model Generates a draft, Critiques it against criteria, and then Revises it based on the critique."
    },

    // CoT
    {
        question: "What is the purpose of Chain of Thought (CoT) prompting?",
        options: [
            "To generate art.",
            "To force the model to articulate intermediate reasoning steps before answering.",
            "To confuse the user.",
            "To translate languages faster."
        ],
        answer: 1,
        explanation: "CoT elicits reasoning, which significantly improves performance on logic, math, and complex inference tasks."
    },

    // FORKING
    {
        question: "Which forking pattern would you use to generate 3 distinct creative options simultaneously?",
        options: [
            "Exclusive Choice (XOR-Split).",
            "Parallel Split (AND-Split).",
            "Sequential Loop.",
            "While Loop."
        ],
        answer: 1,
        explanation: "A Parallel Split allows multiple branches (ideas) to be executed and developed at the same time."
    },

    // PERSONAS
    {
        question: "Why assign a specific 'Persona' to an agent?",
        options: [
            "To make it sound funny.",
            "To prime the model with specialized domain knowledge and specific behavioral patterns.",
            "To reduce the token count.",
            "To bypass security filters."
        ],
        answer: 1,
        explanation: "Personas act as context priming, steering the model to access relevant latent knowledge and adopt appropriate communication styles."
    },

    // MULTI-STAGE
    {
        question: "What is a key advantage of Multi-Stage Workflows over single prompts?",
        options: [
            "They use fewer API calls.",
            "They allow for intermediate validation and error isolation at each step.",
            "They are always faster.",
            "They require no planning."
        ],
        answer: 1,
        explanation: "Breaking a task down allows you to check the quality of each step (e.g., check the outline before writing the essay)."
    },

    // HALLUCINATION
    {
        question: "What is AI 'Hallucination'?",
        options: [
            "The AI seeing ghosts.",
            "The AI generating confident but factually incorrect or fabricated information.",
            "The AI refusing to answer a question.",
            "The AI system crashing."
        ],
        answer: 1,
        explanation: "Hallucination refers to the generation of plausible-sounding but false content, a common failure mode of LLMs."
    },

    // ERROR PROPAGATION
    {
        question: "How does 'Modular Decomposition' help mitigate Error Propagation?",
        options: [
            "It makes the code one giant file.",
            "It isolates functionality, preventing errors in one module from easily corrupting others.",
            "It removes all validation steps.",
            "It increases the coupling between components."
        ],
        answer: 1,
        explanation: "By decoupling components, modules act as bulkheads, containing errors and making them easier to trace and fix."
    },

    // FLASH VS PRO
    {
        question: "When should you prioritize a 'Flash' model over a 'Pro' model?",
        options: [
            "For complex legal reasoning.",
            "For high-volume, simple extraction tasks where cost and speed are critical.",
            "When writing a novel.",
            "Never."
        ],
        answer: 1,
        explanation: "Flash models are optimized for speed and cost-efficiency, making them ideal for scaling simple tasks."
    },

    // FEW-SHOT
    {
        question: "What is 'Few-Shot' prompting?",
        options: [
            "Prompting the AI only once a week.",
            "Providing a few examples of inputs and desired outputs within the prompt context.",
            "Using a model with very few parameters.",
            "Giving the AI zero instructions."
        ],
        answer: 1,
        explanation: "Few-Shot prompting leverages in-context learning by showing the model specific examples of the desired behavior."
    },

    // 16. TOKENIZATION
    {
        question: "What is a 'Token' in the context of LLMs?",
        options: [
            "A digital coin used to pay for API calls.",
            "The basic unit of text (part of a word) that the model processes.",
            "A security key for authentication.",
            "A character in a video game."
        ],
        answer: 1,
        explanation: "LLMs process text in chunks called tokens. Roughly, 1000 tokens ≈ 750 words in English."
    },

    // 17. EMBEDDINGS
    {
        question: "What is a 'Vector Embedding'?",
        options: [
            "A 3D graphic design.",
            "A numerical list (vector) representing the semantic meaning of text.",
            "A type of computer virus.",
            "A plugin for a web browser."
        ],
        answer: 1,
        explanation: "Embeddings convert text into numbers so that concepts with similar meanings are mathematically close to each other."
    },

    // 18. FUNCTION CALLING
    {
        question: "What is the purpose of 'Function Calling' or 'Tool Use' in Agents?",
        options: [
            "To make phone calls.",
            "To allow the LLM to execute external code or APIs to perform actions (e.g., get weather, query DB).",
            "To debug the model's internal weights.",
            "To formatting text as code blocks."
        ],
        answer: 1,
        explanation: "Function calling bridges the gap between the LLM's text generation and real-world actions or data retrieval."
    },

    // 19. REACT PATTERN
    {
        question: "What does the 'ReAct' prompting framework stand for?",
        options: [
            "Reactionary Actions.",
            "Reasoning and Acting.",
            "Read and Acknowledge.",
            "Repeat and Act."
        ],
        answer: 1,
        explanation: "ReAct interleaves Reasoning traces (thinking) with Actions (tool use) to solve complex tasks step-by-step."
    },

    // 20. PROMPT INJECTION
    {
        question: "What is 'Prompt Injection'?",
        options: [
            "Injecting knowledge into the model's weights.",
            "A security vulnerability where user input overrides the system's instructions.",
            "Speeding up the prompt processing.",
            "Using a needle to fix the server."
        ],
        answer: 1,
        explanation: "Prompt injection occurs when untrusted user input hijacks the model's original instructions, potentially causing it to act maliciously."
    },

    // 21. SYSTEM PROMPTS
    {
        question: "What is the primary role of the 'System Prompt'?",
        options: [
            "To tell the user the system is online.",
            "To define the AI's persona, constraints, and high-level instructions globally.",
            "To format the output as HTML.",
            "To shut down the computer."
        ],
        answer: 1,
        explanation: "The system prompt sets the stage, defining 'who' the AI is and the rules it must follow throughout the interaction."
    },

    // 22. FINE-TUNING
    {
        question: "How does 'Fine-Tuning' differ from RAG?",
        options: [
            "Fine-Tuning updates the model's internal weights; RAG provides external context at runtime.",
            "Fine-Tuning is faster than RAG.",
            "RAG changes the model's weights; Fine-Tuning does not.",
            "They are exactly the same."
        ],
        answer: 0,
        explanation: "Fine-tuning teaches the model a new task or style permanently, whereas RAG provides temporary factual knowledge."
    },

    // 23. TOP-P (NUCLEUS SAMPLING)
    {
        question: "What does the 'Top-P' (Nucleus Sampling) parameter control?",
        options: [
            "The volume of the audio output.",
            "It limits token selection to the smallest set of tokens whose cumulative probability exceeds P.",
            "It picks the top P words alphabetically.",
            "It controls the price of the request."
        ],
        answer: 1,
        explanation: "Top-P allows for dynamic vocabulary sizes. A Top-P of 0.9 considers only the top tokens that make up 90% of the probability mass."
    },

    // 24. MULTIMODAL
    {
        question: "What is a 'Multimodal' LLM?",
        options: [
            "A model that speaks multiple languages.",
            "A model that can process and generate different types of data (Text, Images, Audio) simultaneously.",
            "A model with multiple modes of transportation.",
            "A model that runs on multiple servers."
        ],
        answer: 1,
        explanation: "Multimodal models (like GPT-4o or Gemini) understand text, images, and audio natively."
    },

    // 25. VECTOR DATABASE
    {
        question: "Why is a Vector Database essential for RAG?",
        options: [
            "It looks cool.",
            "It allows for efficient semantic search (finding related concepts) rather than just keyword matching.",
            "It is the only database that stores text.",
            "It compresses images."
        ],
        answer: 1,
        explanation: "Vector DBs store embeddings, allowing the system to find text chunks that match the 'meaning' of the user's query."
    },

    // 26. DELIMITERS
    {
        question: "Why use Delimiters (e.g., ###, ---, \"\"\") in prompts?",
        options: [
            "To make the prompt look pretty.",
            "To clearly separate distinct sections of the input (e.g., instructions vs. data) preventing confusion.",
            "To comment out code.",
            "To increase token count."
        ],
        answer: 1,
        explanation: "Delimiters help the model structure its understanding of the input, distinguishing instructions from the content to be processed."
    },

    // 27. OUTPUT PARSING
    {
        question: "Why is asking for JSON output (Structured Output) useful in Agentic Workflows?",
        options: [
            "JSON is easier for humans to read.",
            "It allows the output to be reliably parsed and used programmatically by other software components.",
            "It uses fewer tokens.",
            "It is the native language of AI."
        ],
        answer: 1,
        explanation: "Structured output (JSON) enables reliable chaining of steps, where the output of one agent becomes the precise input for a function."
    },

    // 28. BIAS
    {
        question: "Where does AI 'Bias' primarily come from?",
        options: [
            "The computer chip being overheated.",
            "The training data, which reflects the biases, stereotypes, and viewpoints present in the internet text it was trained on.",
            "The developers manually coding it in.",
            "Solar flares."
        ],
        answer: 1,
        explanation: "LLMs are mirrors of their training data. If the internet contains bias, the model will likely exhibit it unless aligned otherwise."
    },

    // 29. LATENCY
    {
        question: "What is 'Time to First Token' (TTFT)?",
        options: [
            "The time it takes to buy a crypto token.",
            "The latency between sending a request and seeing the first character of the response.",
            "The time it takes to train the model.",
            "The time the user spends typing."
        ],
        answer: 1,
        explanation: "TTFT is a critical metric for user experience (perceived speed) in real-time chat applications."
    },

    // 30. AGENT LOOPS
    {
        question: "What is a potential risk of an autonomous Agent Loop?",
        options: [
            "It might get bored.",
            "It could enter an infinite loop, consuming credits or performing repetitive actions without reaching a goal.",
            "It might turn off the internet.",
            "It might delete its own code."
        ],
        answer: 1,
        explanation: "Without proper stop conditions or 'Maximum Iterations' limits, agents can loop indefinitely, wasting resources."
    }
];

export const rankSystem = {
    0: { title: "Civilian", desc: "Unverified. Complete training to access systems.", color: "#94a3b8" },
    40: { title: "Cadet", desc: "Basic competency established. Continued study recommended.", color: "#f59e0b" },
    70: { title: "Operator", desc: "Field-ready. Demonstrated solid understanding of protocols.", color: "#3b82f6" },
    90: { title: "Architect", desc: "Mastery level. Authorized for advanced protocol design.", color: "#10b981" }
};