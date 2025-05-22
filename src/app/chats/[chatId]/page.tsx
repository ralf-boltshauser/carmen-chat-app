import { prisma } from "@/lib/client";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

interface ChatDetailProps {
  params: Promise<{ chatId: string }>;
}

export default async function ChatDetail({ params }: ChatDetailProps) {
  const { chatId } = await params;
  const messages = await prisma.message.findMany({
    where: { chatId },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="max-w-xl mx-auto py-8">
      <Link
        href="/chats"
        className="inline-block mb-4 text-blue-600 hover:underline"
      >
        &larr; Zurück zu allen Chats
      </Link>
      <h1 className="text-2xl font-bold mb-4">Chat: {chatId}</h1>
      <ul className="space-y-4">
        {messages.map((msg) => (
          <li
            key={msg.id}
            className={`p-4 rounded border ${
              msg.role === "USER"
                ? "bg-blue-50 dark:bg-blue-900/20"
                : "bg-gray-50 dark:bg-gray-900/20"
            }`}
          >
            <div className="text-xs text-gray-500 mb-1">
              {msg.role === "USER" ? "Du" : "Lernassistent"} &middot;{" "}
              {msg.createdAt.toLocaleString()}
            </div>
            <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200">
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
