"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! 👋 I'm Rahul's AI assistant. Ask me anything about his projects, skills, or experience!",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // FAQ responses - customize these with your answers
  const faqDatabase: Record<string, string> = {
    hello: "Hey there! 👋 What would you like to know about me?",
    hi: "Hey there! 👋 What would you like to know about me?",
    "who are you":
      "I'm an AI assistant here to tell you about Rahul Hazarika's work, skills, and projects.",
    about:
      "I'm Rahul Hazarika, a passionate web developer and student focused on building amazing web experiences and data-driven projects.",
    skills:
      "Rahul's main skills include: React, Next.js, Node.js, TypeScript, Tailwind CSS, PostgreSQL, MongoDB, and more! Check the skills section on the portfolio.",
    projects:
      "Rahul has built several projects including portfolio sites, full-stack apps, and data-driven solutions. Visit the projects page to see them all!",
    experience:
      "Rahul is a student passionate about web development with hands-on experience in full-stack development.",
    contact:
      "You can reach Rahul through the contact form on this site, or via: GitHub, LinkedIn, or email. Check the Connect With Me section!",
    github: "GitHub: https://github.com/Rahul123hazarika",
    linkedin:
      "LinkedIn: https://www.linkedin.com/in/rahul-hazarika-101586230/",
    email: "Email: rahul_hazarika@thbs.com",
    technologies:
      "Tech stack: React, Next.js, TypeScript, Node.js, Tailwind CSS, PostgreSQL, MongoDB, Docker, and more!",
    "web development":
      "Rahul specializes in modern web development using React and Next.js with focus on responsive, accessible, and performant UIs.",
    help: "You can ask me about: projects, skills, experience, contact info, or anything else! Try asking 'what can you do?'",
    "what can you do":
      "I can tell you about Rahul's projects, skills, experience, and contact info. Just ask!",
  };

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Find best match in FAQ
  const findAnswer = (userText: string): string => {
    const lowerText = userText.toLowerCase().trim();

    // Exact match
    if (faqDatabase[lowerText]) {
      return faqDatabase[lowerText];
    }

    // Partial match (check if any key is substring of user text)
    for (const [key, value] of Object.entries(faqDatabase)) {
      if (lowerText.includes(key)) {
        return value;
      }
    }

    // Default response
    return "I'm not sure about that. Try asking me about projects, skills, experience, or contact info!";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate bot thinking (500ms delay)
    setTimeout(() => {
      const botResponse = findAnswer(input);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white p-4 rounded-full shadow-lg transition-all transform hover:scale-110 active:scale-95 animate-bounce-slow hover:animate-none z-[110] flex items-center justify-center"
        aria-label="Chat with me"
      >''
        {isOpen ? "✕" : "💬"}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] h-96 max-h-[70vh] bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-lg shadow-2xl flex flex-col z-[100] border border-border ring-1 ring-black/5">
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 rounded-t-lg">
            <h3 className="font-bold text-lg">Chat with Rahul</h3>
            <p className="text-sm opacity-90">Ask me anything! 🚀</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg break-words ${msg.sender === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-secondary text-foreground rounded-bl-none"
                    }`}
                >
                  <p className="text-sm sm:text-base">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-secondary px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-3 bg-transparent rounded-b-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                disabled={isLoading}
                className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground text-sm sm:text-base"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition text-sm sm:text-base"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}