"use client";

export function DownloadChatsButton() {
  async function downloadChats() {
    const res = await fetch("/api/chat/export");
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chats.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      type="button"
      onClick={downloadChats}
    >
      Download als JSON
    </button>
  );
}
