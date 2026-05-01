import { openai } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { getAssistantErrorMessage } from "@/lib/assistant-errors";
import { careerAssistantSystemPrompt } from "@/lib/assistant";

export async function POST(request: Request) {
  const { messages }: { messages: UIMessage[] } = await request.json();

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      {
        error:
          "Missing OPENAI_API_KEY. Add it to your environment before using the assistant.",
      },
      { status: 500 },
    );
  }

  const result = streamText({
    model: openai(process.env.OPENAI_MODEL ?? "gpt-4.1-mini"),
    system: careerAssistantSystemPrompt,
    messages: await convertToModelMessages(messages),
    temperature: 0.7,
  });

  return result.toUIMessageStreamResponse({
    onError(error) {
      console.error("Chat route error:", error);
      return getAssistantErrorMessage(error);
    },
  });
}
