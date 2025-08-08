"use client";
import { useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      const maxHeight = window.innerHeight * 0.5;
      textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;

      if (textarea.scrollHeight > maxHeight) {
        textarea.style.overflowY = "auto";
      } else {
        textarea.style.overflowY = "hidden";
      }
    }
  };

  const askTheAI = async () => {
    const textarea = textareaRef.current;
    if (textarea && textarea.value.trim() !== "") {
      const userMessage = textarea.value.trim();

      // Add user's message immediately
      setMessages((prev) => [
        ...prev,
        { role: "user", content: userMessage },
      ]);

      // Clear input
      textarea.value = "";
      handleInput();

      try {
        const response = await fetch('/api/openai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: userMessage }),
        });

        const data = await response.json();

        // Add assistant's reply
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.response },
        ]);
      } catch (error: any) {
        // Error Handling - Append error message
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `Error: ${error.message}` },
        ]);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askTheAI();
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4 text-xl font-semibold shadow">
        Ask the AI
      </header>

      <div className="flex h-screen overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col overflow-y-auto">
        <div className="p-4 text-lg font-semibold border-b border-gray-700">Chats</div>
        <div className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button className="w-full text-left bg-gray-700 hover:bg-gray-600 p-2 rounded">
            New Chat
          </button>
          {/* Add more sidebar items here */}
        </div>
      </aside>

      {/* Right Pane */}
      <div className="flex flex-col flex-1">
        {/* Chat Messages Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-100">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-3 rounded-lg shadow-md max-w-xl ${
                  msg.role === "user" ? "bg-blue-500 text-white" : "bg-white text-gray-800"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Fixed Input Bar */}
        <div className="p-4 bg-white border-t border-gray-300">
          <div className="max-w-4xl mx-auto flex items-end space-x-2">
            <textarea
              ref={textareaRef}
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className="flex-grow p-3 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm max-h-[50vh] overflow-hidden"
              rows={1}
              placeholder="Send a message..."
            ></textarea>
            <button
              onClick={askTheAI}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
            >
              Ask the AI
            </button>
          </div>
        </div>
      </div>
    </div>


    </div>
  );
}
