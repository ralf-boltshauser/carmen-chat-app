"use client";

import { useSessionStore } from "@/lib/session-store";
import { useChat } from "@ai-sdk/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Chat() {
  const { chatId, setChatId } = useSessionStore();
  const searchParams = useSearchParams();
  const chatIdFromUrl = searchParams.get("chatId");
  const chatIdToUse = chatIdFromUrl || chatId;
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [prompt, setPrompt] = useState("");

  const paramsPrompt = searchParams.get("prompt");

  useEffect(() => {
    if (chatIdFromUrl) {
      setChatId(chatIdFromUrl);
    }
  }, [chatIdFromUrl, setChatId]);

  const { messages, input, handleInputChange, handleSubmit } = useChat({
    id: chatIdToUse,
    initialMessages: [
      {
        id: "1",
        role: "system",
        content: paramsPrompt ? paramsPrompt : "Bitte gebe eine prompt ein",
      },
      {
        id: "2",
        role: "assistant",
        content: "Hallo, bist du bereit?",
      },
    ],
  });

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {paramsPrompt ? (
        <>
          {mounted && chatIdToUse && (
            <div
              className="absolute right-8 top-8 text-3xl text-gray-300 select-all font-bold tracking-tight"
              style={{ zIndex: 10 }}
            >
              {chatIdToUse}
            </div>
          )}
          <div className="flex flex-col gap-4 pb-24">
            {messages
              .filter((message) => message.role !== "system")
              .map((message) => (
                <div
                  key={message.id}
                  className={`p-4 rounded-lg ${
                    message.role === "user"
                      ? "bg-blue-50 dark:bg-blue-900/20 ml-8"
                      : "bg-gray-50 dark:bg-gray-900/20 mr-8"
                  }`}
                >
                  <div className="text-sm font-medium mb-1 text-gray-500 dark:text-gray-400">
                    {message.role === "user" ? "Du" : "Lernassistent"}
                  </div>
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <div
                            key={`${message.id}-${i}`}
                            className="text-gray-800 dark:text-gray-200"
                          >
                            <ReactMarkdown>{part.text}</ReactMarkdown>
                          </div>
                        );
                    }
                  })}
                </div>
              ))}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              handleSubmit(e, { body: { chatId } });
            }}
            className="fixed bottom-0 w-full max-w-md"
          >
            <div className="relative">
              <input
                className="w-full p-4 pr-12 rounded-full border border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-900 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                value={input}
                placeholder="Schreibe deine Antwort..."
                onChange={handleInputChange}
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => router.push("/probe")}
                className="absolute right-14 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                  />
                </svg>
              </button>
            </div>
          </form>
        </>
      ) : (
        <div>
          <h1>Probe</h1>
          <p>Bitte gebe eine prompt ein</p>
          <textarea
            className="border border-gray-200 rounded-md p-2"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button onClick={() => router.push(`/probe?prompt=${prompt}`)}>
            Submit
          </button>
        </div>
      )}
    </div>
  );
}
