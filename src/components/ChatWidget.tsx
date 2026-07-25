"use client";

import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const ChatMessageContent = dynamic(() => import("./ChatMessageContent"), {
  ssr: false,
  loading: () => <span className="text-sm text-gray-400">...</span>,
});

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const quickActions = [
  "Tell me about your projects",
  "What are your skills?",
  "How can I connect with you?",
  "What's your experience?",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm Hammad's AI assistant. I can help you learn about his projects, experience, skills, and how to connect with him. What would you like to know?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputValue.trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response,
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleQuickAction = (action: string) => {
    sendMessage(action);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Chat with AI assistant"
        className={`fixed bottom-6 right-6 z-50 group flex items-center justify-center w-14 h-14 rounded-full bg-[#0c0a1f]/90 backdrop-blur-xl border border-white/10 text-cyan-400 shadow-lg shadow-black/40 hover:border-cyan-500/40 hover:text-cyan-300 hover:shadow-cyan-500/10 transition-all duration-300 ${
          mounted
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-5 scale-90"
        }`}
        style={{ transitionDelay: mounted ? "0ms" : "1000ms" }}
      >
        <MessageCircle size={22} />

        {/* Online indicator */}
        <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#0c0a1f]" />

        {/* Hover text tooltip */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0c0a1f]/95 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none border border-white/10 transition-opacity duration-200">
          Ask my AI assistant
        </span>
      </button>

      {/* Chat Widget Overlay */}
      <div
        className={`fixed inset-0 z-50 flex items-end justify-end p-4 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Chat Window */}
        <div
          className={`relative bg-[#0c0a1f]/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/40 w-full max-w-md h-[80vh] md:h-[500px] flex flex-col border border-white/10 transition-all duration-300 ease-out ${
            isOpen
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-90 translate-y-5"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center">
                <Bot size={18} className="text-cyan-400" />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#0c0a1f]" />
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Hammad&apos;s AI Assistant
                </h3>
                <p className="text-xs text-gray-400">Ask me anything</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="p-2 hover:bg-white/[0.06] rounded-full transition-colors duration-200 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex animate-fade-in-up motion-reduce:animate-none ${
                  message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-cyan-500/15 border border-cyan-500/20 text-white rounded-br-md"
                      : "bg-white/[0.05] border border-white/[0.07] text-gray-200 rounded-bl-md"
                  }`}
                >
                  <div className="text-sm leading-relaxed prose prose-invert max-w-none">
                    <ChatMessageContent text={message.text} />
                  </div>
                  <p className="text-[10px] mt-2 text-gray-600">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start animate-fade-in motion-reduce:animate-none">
                <div className="bg-white/[0.05] border border-white/[0.07] text-gray-200 p-3 rounded-2xl rounded-bl-md">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length === 1 && !isLoading && (
            <div className="p-4 border-t border-white/10">
              <p className="text-xs text-gray-400 mb-3 font-medium">
                Quick actions:
              </p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action)}
                    className="px-3 py-2 text-xs bg-white/[0.04] border border-white/10 text-gray-300 hover:border-cyan-500/30 hover:text-white rounded-full transition-colors duration-200"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-white/10 rounded-b-2xl">
            <div className="flex gap-3">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 bg-white/[0.04] border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/40 text-sm text-white placeholder-gray-400 transition-colors duration-200"
                disabled={isLoading}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!inputValue.trim() || isLoading}
                aria-label="Send message"
                className="p-3 bg-gradient-to-r from-cyan-700 to-violet-600 text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
