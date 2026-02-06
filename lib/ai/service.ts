export async function generateSummary(text: string, type: 'mail' | 'general' = 'mail'): Promise<string> {
    // In a real production app, this would call OpenAI or Gemini API.
    // We check for an API key in environment variables.

    const apiKey = process.env.AI_API_KEY;

    if (!apiKey) {
        console.warn("No AI_API_KEY found. Using mock AI response.");
        return mockSummarize(text);
    }

    try {
        // Placeholder for actual API call
        // const response = await fetch('https://api.openai.com/v1/chat/completions', { ... });
        // return response.choices[0].message.content;

        // For this demo/hackathon mode without guaranteed keys, we return a smart mock 
        // or you can uncomment the real implementation if keys are provided.
        return mockSummarize(text);
    } catch (error) {
        console.error("AI Service Error:", error);
        return "Failed to generate summary.";
    }
}

function mockSummarize(text: string): string {
    // Simple heuristic summarization for demo purposes if AI is offline
    const sentences = text.split('. ');
    const urgentKeywords = ['urgent', 'deadline', 'exam', 'immediately', 'important'];

    const priorities = sentences.filter(s => urgentKeywords.some(k => s.toLowerCase().includes(k)));

    if (priorities.length > 0) {
        return `URGENT: ${priorities[0]}...`;
    }

    return sentences[0] || "No content to summarize.";
}
