import { MessageRole } from "@/generated/prisma";
import { prisma } from "./client";

export const saveMessageToDB = async ({
  chatId,
  role,
  content,
}: {
  chatId: string;
  role: MessageRole;
  content: string;
}) => {
  // Ensure the chat exists
  await prisma.chat.upsert({
    where: { id: chatId },
    update: {},
    create: { id: chatId },
  });

  // Now save the message
  await prisma.message.create({
    data: {
      chatId,
      role,
      content,
    },
  });
};
