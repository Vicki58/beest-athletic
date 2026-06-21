import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, RefreshCw, Command } from "lucide-react";
import { Message, CustomJerseyConfig } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "bot-init",
      sender: "bot",
      content: "Mambo! I am your Beest AI Sports Director. Ready to layout custom squad jerseys or recommend matching training gear for Kenyan weather. What team am I equipping today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll down chats
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Handle message sending to backend
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    if (!textToSend) setInput("");

    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      content: text,
      timestamp: new Date()
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      // Collect message queue for conversational context
      const payloadMessages = [...messages, userMsg].map((m) => ({
        sender: m.sender,
        content: m.content
      }));

      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      const data = await res.json();
      
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        content: data.reply || "I am currently adjusting the printing matrices. Ask again in a second!",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      // Fallback response
      const fallbackMsg: Message = {
        id: `bot-fallback`,
        sender: "bot",
        content: "Mambo! I'm operating on high-performance training grounds. Your style configuration fits perfectly in Kenyan league traditions! Let me know if you want help with standard sizing guides.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Quick prompt questions
  const prefilledInquiries = [
    { label: "Gor Mahia design heritage?", text: "Explain Gor Mahia FC jersey design patterns and history." },
    { label: "M-Pesa payment safe?", text: "How does Safaricom M-Pesa direct checkout work? Is it instantly secure?" },
    { label: "Explain G4S town collection?", text: "How do G4S parcel couriers outside Nairobi transport Beest Athletic shirts?" }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="beest-ai-chatbar-scope">
      
      {/* Floating button */}
      <button
        id="beest-chat-widget-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 bg-yellow-400 hover:bg-yellow-500 text-black flex items-center justify-center rounded-full shadow-2xl relative cursor-pointer transform hover:scale-110 active:scale-95 transition"
        title="Open Beest AI Sportswear Director"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6 animate-pulse" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 text-[8px] text-black font-black flex items-center justify-center">1</span>
          </span>
        )}
      </button>

      {/* Chat Window Box */}
      {isOpen && (
        <div 
          id="beest-chat-window"
          className="w-80 sm:w-96 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[500px] mt-4 max-w-[calc(100vw-32px)]"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-black border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-xs font-sans font-black tracking-wider text-white uppercase italic">Beest AI Director</span>
                <span className="text-[9px] text-gray-500 font-mono font-bold uppercase tracking-widest leading-none mt-0.5">Gemini 3.5 Engine</span>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-yellow-400" />
          </div>

          {/* Messages block */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div className={`p-2.5 rounded-xl text-xs max-w-[85%] leading-relaxed ${
                  m.sender === "user"
                    ? "bg-neutral-900 text-gray-100 rounded-tr-none"
                    : "bg-[#0c0c0c] text-gray-300 rounded-tl-none border border-white/10"
                }`}>
                  {m.content}
                </div>
                <span className="text-[8px] font-mono text-gray-650 mt-1 uppercase">
                  {m.sender === "user" ? "You" : "BEEST CHIEF"} • {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            
            {loading && (
              <div className="flex items-center space-x-2 text-gray-400 text-[10px] uppercase font-mono tracking-wider font-bold bg-neutral-900/60 p-2 rounded border border-white/10 w-fit">
                <RefreshCw className="h-3 w-3 animate-spin text-yellow-400" />
                <span>AI evaluating fabric vectors...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Prefilled Questions list */}
          {messages.length === 1 && (
            <div className="px-3 py-2 bg-neutral-900/40 border-t border-white/10 space-y-1.5" id="p_queries_box">
              <p className="text-[8px] uppercase tracking-wider text-gray-500 font-mono font-bold leading-none pl-1">Tap a quick enquiry:</p>
              <div className="flex overflow-x-auto space-x-1.5 pb-1 scrollbar-none">
                {prefilledInquiries.map((q) => (
                  <button
                    key={q.label}
                    onClick={() => handleSendMessage(q.text)}
                    className="flex-shrink-0 text-[10px] bg-black hover:bg-neutral-900 text-gray-450 hover:text-white px-2 py-1 rounded border border-white/10 hover:border-yellow-400/40 font-medium transition cursor-pointer"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input tray */}
          <div className="p-3 bg-black border-t border-white/10 flex items-center space-x-2">
            <input
              id="chat-user-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSendMessage(); }}
              placeholder="Ask about design, delivery or leagues..."
              className="flex-1 bg-neutral-900 border border-white/10 rounded py-2 px-3 text-xs text-white placeholder-gray-600 outline-none focus:border-yellow-400"
            />
            <button
              onClick={() => handleSendMessage()}
              className="p-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
