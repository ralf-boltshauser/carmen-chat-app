import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { z } from "zod";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o-mini"),
    messages,
    maxSteps: 10,
    tools: {
      askQuestionToChild: {
        description:
          "Stelle dem Kind eine Frage, benutze immer diese Funktion um Fragen zu stellen und nie direkt im Chat!",
        parameters: z.object({
          question: z
            .string()
            .describe(
              "Die Frage die du stellst, zb: Der Kleine / kleine lacht."
            ),
          option1: z.string().describe("Die erste Option, zb: Der Kleine"),
          option2: z.string().describe("Die zweite Option, zb: kleine"),
          correctAnswer: z
            .string()
            .describe("Die richtige Antwort, zb: Der Kleine"),
        }),
        execute: async () => {
          return "ANTWORTE NICHT MEHR AUF DIESE FRAGE, DAS KIND BEANTWORTET DIE FRAGE NUN.";
        },
      },
    },
  });

  return result.toDataStreamResponse();
}
