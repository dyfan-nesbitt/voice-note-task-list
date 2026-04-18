import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

type TaskItem = {
    task: string;
    time?: string;
};

export async function extractTasks(transcript: string): Promise<TaskItem[]> {
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0,
        messages: [
            {
                role: "system",
                content: "Extract actionable tasks from the user's transcript. Return only JSON. Keep tasks concise.",
            },
            {
                role: "user",
                content: `
                Return a JSON array.

                Rules:
                - Only include actionable tasks
                - Keep wording concise
                - If timing is mentioned, include "time"
                - If no tasks exist, return []

                Transcript:
                ${transcript}
                `,
            },
        ],
    });

    const content = response.choices[0]?.message?.content ?? "[]";

    try {
        return JSON.parse(content);
    } catch (error) {
        console.error("Failed to parse extracted tasks:", content);
        throw new Error("Invalid task extraction response");
    }
}