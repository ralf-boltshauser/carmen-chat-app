import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SessionState {
  chatId: string;
  setChatId: (id: string) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      chatId:
        typeof window !== "undefined" && localStorage.getItem("chatId")
          ? localStorage.getItem("chatId")!
          : typeof window !== "undefined"
          ? window.crypto.randomUUID()
          : "",
      setChatId: (id: string) => set({ chatId: id }),
    }),
    {
      name: "chat-session",
    }
  )
);
