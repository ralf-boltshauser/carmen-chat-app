import { prisma } from "@/lib/client";
import Link from "next/link";
import { DownloadChatsButton } from "./DownloadChatsButton";

export const dynamic = "force-dynamic";

export default async function Chats() {
  const chats = await prisma.chat.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Alle Chats</h1>
      <DownloadChatsButton />
      <ul className="space-y-2">
        {chats.map((chat) => (
          <li key={chat.id}>
            <Link
              href={`/chats/${chat.id}`}
              className="block p-4 border rounded hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <div className="font-mono text-sm">{chat.id}</div>
              <div className="text-xs text-gray-500">
                Erstellt: {chat.createdAt.toLocaleString()}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
