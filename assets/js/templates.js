export const taskTemplates = {
    social_media: [
        { goal: 'Brainstorm Themes', prompt: 'Generate 15 creative themes & angles for a social media campaign for Product X, a new productivity app.', model: 'flash', hitl: true },
        { goal: 'Define Pillars', prompt: 'For the theme "Effortless Organization," create 3 content pillars (e.g., "Time-Saving Tips", "User Stories").', model: 'flash', hitl: true },
        { goal: 'Generate Post Ideas', prompt: 'For the "Time-Saving Tips" pillar, generate 10 specific post ideas (e.g., "5 keyboard shortcuts...").', model: 'flash', hitl: false },
        { goal: 'Draft Post Copy', prompt: 'Write the final copy for 3 Facebook posts based on the top ideas. Include a Call-To-Action.', model: 'pro', hitl: true },
        { goal: 'Create Calendar', prompt: 'Take the approved post copy and pillars and structure them into a 1-week sample content calendar in a Markdown table.', model: 'flash', hitl: true },
    ],
    project_proposal: [
        { goal: 'Problem Definition', prompt: 'Clearly define the problem our new internal software tool will solve. Describe the current pain points.', model: 'pro', hitl: true },
        { goal: 'Solution Outline', prompt: 'Outline the key features and functionalities of the proposed software tool.', model: 'flash', hitl: true },
        { goal: 'Benefit Analysis', prompt: 'List the top 5 benefits this tool will bring to the company, such as time saved, increased efficiency, etc.', model: 'pro', hitl: false },
        { goal: 'Resource Estimate', prompt: 'Provide a high-level estimate of the resources (personnel, time) required to build a prototype.', model: 'flash', hitl: true },
    ],
    training_session: [
        { goal: 'Learning Objectives', prompt: 'Define 3-5 clear learning objectives for a 30-minute training session for new employees on company culture.', model: 'pro', hitl: true },
        { goal: 'Content Outline', prompt: 'Create a structured outline for the training session, allocating time to each section (introduction, core values, Q&A, etc.).', model: 'flash', hitl: true },
        { goal: 'Interactive Activity Idea', prompt: 'Brainstorm one engaging interactive activity to help new employees understand our core values.', model: 'flash', hitl: false },
        { goal: 'Generate Script Snippet', prompt: 'Write a 150-word opening script for the trainer to welcome the new employees and introduce the session.', model: 'pro', hitl: true },
    ],
    custom: []
};