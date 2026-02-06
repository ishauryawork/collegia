import { NextResponse } from 'next/server';
import { generateSummary } from '@/lib/ai/service';

export async function POST(request: Request) {
    try {
        const { text, type } = await request.json();

        if (!text) {
            return NextResponse.json({ error: 'Text is required' }, { status: 400 });
        }

        // Simulate AI processing delay for realism
        await new Promise(resolve => setTimeout(resolve, 800));

        const summary = await generateSummary(text, type);

        // Auto-extract deadlines (Regex based for Hackathon reliability)
        const deadlineRegex = /(\d{1,2}(?:st|nd|rd|th)?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*)/i;
        const match = text.match(deadlineRegex);
        const deadline = match ? match[0] : null;

        return NextResponse.json({
            summary,
            deadline,
            priority: deadline ? 'High' : 'Normal'
        });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
