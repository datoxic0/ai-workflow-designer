export const trainingModules = {
    module1: {
        id: "mod_01",
        title: "Agentic Protocol Proficiency: Officer Competency",
        content: `
            <div class="course-intro">
                <h3>Course Overview</h3>
                <p>A comprehensive course designed to prepare officers for the Agentic Protocol Proficiency Exam, covering key concepts and practical applications of AI agents and Large Language Models (LLMs) in real-world scenarios. This curriculum is Military Grade, optimized for tactical application.</p>
            </div>
            
            <hr class="divider">

            <div class="lesson-block">
                <h3>1. RAG and Prompting Foundations</h3>
                <h4>Retrieval Augmented Generation (RAG): Augmenting the Generation Phase</h4>
                <p><strong>The Quest for Knowledgeable AI:</strong> LLMs are only as good as the data they were trained on, and this data is inherently static. RAG workflows enhance LLMs with external knowledge sources, "injecting" relevant information into the prompt before generation.</p>
                
                <div class="concept-box">
                    <h5>The RAG Workflow Recap</h5>
                    <ol>
                        <li><strong>User Query:</strong> The process begins with a user posing a question.</li>
                        <li><strong>Retrieval:</strong> Query a vector database to find relevant documents.</li>
                        <li><strong>Context Injection:</strong> Combine retrieved context with the original query.</li>
                        <li><strong>Generation:</strong> The LLM generates a response based on query + context.</li>
                    </ol>
                </div>

                <h4>Context Injection Strategy</h4>
                <p>Effective context injection involves formatting, summarization, and ranking. It is not just appending text.</p>
                <ul>
                    <li><strong>Formatting:</strong> Use bullet points, tables, or JSON to structure data for the LLM.</li>
                    <li><strong>Summarization:</strong> Compress lengthy retrieval results to fit the context window without losing signal.</li>
                    <li><strong>Ranking:</strong> Prioritize high-relevance chunks. The "Lost in the Middle" phenomenon suggests LLMs focus more on the start and end of context.</li>
                </ul>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>2. Zero-Shot Learning</h3>
                <p><strong>Learning to See the Unseen:</strong> Zero-shot learning (ZSL) allows models to recognize categories or perform tasks they have never seen during training by relying on semantic logic and attribute descriptions.</p>
                <p>Instead of training on labeled examples (Supervised Learning), ZSL uses "side information" (semantic embeddings) to bridge the gap between known and unknown concepts. It is akin to describing a zebra to someone who has only seen a horse ("like a horse, but with stripes").</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>3. Constitutional AI Principles</h3>
                <p><strong>Guiding Behavior with Principles:</strong> Rather than relying solely on human-labeled data which can be biased, Constitutional AI teaches the model to reason about its actions based on a high-level "constitution" of principles.</p>
                <div class="process-flow">
                    <strong>The Self-Critique Loop:</strong>
                    <span>Generation</span> &rarr; <span>Self-Critique (against Constitution)</span> &rarr; <span>Revision</span> &rarr; <span>Final Output</span>
                </div>
                <p>This approach, pioneered by Anthropic, scales safety and alignment without needing a human to label every possible edge case.</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>4. Temperature Parameter Control</h3>
                <p><strong>Balancing Predictability and Creativity:</strong> Temperature controls the randomness of token prediction. It scales the logits before the softmax function.</p>
                <ul>
                    <li><strong>Low Temp (0.0 - 0.3):</strong> Deterministic, focused, factual. Ideal for code, math, and data extraction. The model picks the most likely token almost exclusively.</li>
                    <li><strong>Moderate Temp (0.7):</strong> Balanced. Good for general chat and writing.</li>
                    <li><strong>High Temp (1.0 - 2.0):</strong> Random, creative, potentially hallucinatory. The probability distribution flattens, allowing less likely tokens to be chosen.</li>
                </ul>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>5. Context Window Limitations</h3>
                <p>The <strong>Context Window</strong> is the "short-term memory" of the LLM. It is finite. Once filled, earlier information is dropped or truncated.</p>
                <p><strong>Strategies for Mitigation:</strong></p>
                <ul>
                    <li><strong>RAG:</strong> Retrieve only what is needed.</li>
                    <li><strong>Summarization:</strong> Compress history into concise summaries.</li>
                    <li><strong>Vector Memory:</strong> Store conversation history in a database and retrieve relevant past turns.</li>
                </ul>
                <p><em>Warning: "Lost in the Middle" effect means crucial instructions buried in the middle of a massive context window may be ignored. Put critical directives at the start or end.</em></p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>6. Human-in-the-Loop (HITL)</h3>
                <p><strong>The Safety Valve:</strong> HITL is mandatory for high-stakes agentic workflows. Never delegate critical authority (e.g., financial transfers, infrastructure control) to an autonomous agent without a validation gate.</p>
                <p>HITL ensures alignment, handles edge cases the AI hasn't seen, and maintains strategic quality. It is a symbiotic relationship, not a lack of automation.</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>7. Self-Reflexion Loops</h3>
                <p><strong>Autonomous Improvement:</strong> A pattern where the agent generates an output, then acts as its own critic to evaluate and improve that output before showing it to the user.</p>
                <code>Generate -> Critique -> Revise -> Submit</code>
                <p>This significantly reduces hallucinations and logic errors but doubles the cost/latency (token usage).</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>8. Chain of Thought (CoT) Prompting</h3>
                <p><strong>Unlocking Reasoning:</strong> Standard LLMs struggle with multi-step logic. CoT forces the model to articulate intermediate steps ("Let's think step by step") before giving the final answer.</p>
                <p><strong>Few-Shot CoT:</strong> Providing examples of the reasoning steps significantly boosts performance on math and logic puzzles.</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>9. Forking Workflow Patterns</h3>
                <p><strong>Parallel Processing:</strong> Splitting a single workflow into multiple parallel paths to explore diverse options simultaneously.</p>
                <ul>
                    <li><strong>Parallel Split:</strong> Run multiple agents on the same task with different parameters (e.g., one creative, one conservative).</li>
                    <li><strong>Voting/Selection:</strong> Aggregate the parallel outputs and have a "Judge" agent select the best one.</li>
                </ul>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>10. Team of Agents (Personas)</h3>
                <p><strong>Specialized Roles:</strong> Assigning specific personas (e.g., "Senior Engineer", "Marketing Critic") primes the model with specific domain knowledge and biases useful for the task.</p>
                <p>It mitigates "generic" AI responses by forcing a specific perspective. A "Security Auditor" persona will find vulnerabilities a generic assistant might miss.</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>11. Multi-Stage Prompt Workflows</h3>
                <p><strong>Divide and Conquer:</strong> Breaking a complex task into a sequence of atomic prompts. </p>
                <p><em>Advantage:</em> Allows for intermediate validation and keeps the context window clean for each step. It prevents "instruction drift" where the model forgets earlier instructions in a long prompt.</p>
            </div>

            <hr class="divider">

            <div class="lesson-block">
                <h3>12. Understanding AI Hallucination</h3>
                <p><strong>Confabulation:</strong> When an LLM generates factually incorrect or nonsensical information with high confidence. </p>
                <p><strong>Causes:</strong> Data gaps, overfitting, or simply the probabilistic nature of token prediction (it predicts the next likely word, not the truth).</p>
                <p><strong>Mitigation:</strong> Grounding (RAG), lowering temperature, and Self-Reflexion.</p>
            </div>

             <hr class="divider">

            <div class="lesson-block">
                <h3>13. Mitigating Error Propagation</h3>
                <p><strong>The Butterfly Effect:</strong> In complex agent chains, a small error in Step 1 can compound into a massive failure by Step 5.</p>
                <p><strong>Solution: Modular Decomposition.</strong> Isolate steps. Validate outputs between steps. If Step 1 produces garbage, catch it before feeding it to Step 2.</p>
            </div>

             <hr class="divider">

            <div class="lesson-block">
                <h3>14. Flash vs. Pro Models</h3>
                <p><strong>Resource Allocation:</strong></p>
                <ul>
                    <li><strong>Flash (Turbo/Light):</strong> High speed, low cost. Use for formatting, simple extraction, classification, and high-volume tasks.</li>
                    <li><strong>Pro (GPT-4/Opus):</strong> High reasoning, high cost. Use for complex logic, creative writing, coding, and nuance.</li>
                </ul>
            </div>

            <div class="lesson-block">
                <h3>15. Few-Shot Prompting Techniques</h3>
                <p><strong>Learning by Example:</strong> Providing 2-5 examples (shots) of input->output pairs in the prompt context significantly improves adherence to format and style compared to Zero-Shot (instructions only).</p>
            </div>

            <div class="training-footer">
                <p><em>Study material complete. Proceed to examination when ready.</em></p>
            </div>
        `
    }
};

