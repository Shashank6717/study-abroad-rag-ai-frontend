"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiRequest } from "@/lib/api";
import Sidebar from "@/app/components/SideBar";
import { Home, Loader2, MessageSquarePlus, Send, Mic, MicOff, Menu } from "lucide-react";

function ChatContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q");
  const [chats, setChats] = useState<any[]>([]);
  const [chatsLoading, setChatsLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [question, setQuestion] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const startListening = () => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuestion((prev) => (prev ? prev + " " + transcript : transcript));
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert("Your browser does not support voice input. Please try Chrome or Edge.");
    }
  };

  useEffect(() => {
    async function init() {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      // Load chats for sidebar
      try {
        setChatsLoading(true);
        const res = await apiRequest("/api/chat/list");
        setChats(res.chats || []);
      } catch (error) {
        console.error("Failed to load chats:", error);
      } finally {
        setChatsLoading(false);
      }

      // If query is present, create a new chat and redirect
      if (q) {
        setCreating(true);
        try {
          const res = await apiRequest("/api/chat/create", { method: "POST" });
          if (res.chat_id) {
            // Redirect to the new chat with the query param preserved
            router.push(`/chat/${res.chat_id}?autoSend=${encodeURIComponent(q)}`);
          }
        } catch (error) {
          console.error("Failed to create chat:", error);
          setCreating(false);
        }
      }
    }
    init();
  }, [q, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setCreating(true);
    try {
      const res = await apiRequest("/api/chat/create", { method: "POST" });
      if (res.chat_id) {
        // Redirect to the new chat with the user's question
        router.push(`/chat/${res.chat_id}?autoSend=${encodeURIComponent(question)}`);
      }
    } catch (error) {
      console.error("Failed to create chat:", error);
      setCreating(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#0b0b0b] text-white">
      <Sidebar
        chats={chats}
        currentChatId={null}
        setChats={setChats}
        loading={chatsLoading}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />

      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center relative">
        {/* Mobile Menu Button */}
        <div className="absolute top-4 left-4 md:hidden z-10">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>

        <button
          className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70 hover:text-white hover:border-white/20 transition-colors"
          onClick={() => router.push("/")}
        >
          <Home size={14} />
          Home
        </button>

        {creating ? (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p>Creating your conversation...</p>
          </div>
        ) : (
          <>
            <div className="w-full max-w-3xl">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 shadow-[0_40px_80px_-60px_rgba(0,0,0,0.9)]">
                <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <MessageSquarePlus className="h-6 w-6 text-primary" />
                </div>
                <h1 className="text-2xl md:text-3xl font-semibold">How can I help you today?</h1>
                <p className="mt-2 text-sm md:text-base text-white/60">
                  Ask about universities, visas, scholarships, or timelines. We will guide you with verified sources.
                </p>

                <form onSubmit={handleSubmit} className="relative mt-8">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask anything about studying abroad..."
                    className="w-full bg-black/60 border border-white/10 rounded-2xl py-4 pl-6 pr-32 text-base md:text-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    autoFocus
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={startListening}
                      className={`p-2 rounded-lg transition-colors ${
                        isListening
                          ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                          : "bg-white/10 hover:bg-white/20 text-white/80"
                      }`}
                      title="Voice Input"
                    >
                      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                    </button>
                    <button
                      type="submit"
                      disabled={!question.trim() || creating}
                      className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm text-white/90 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Send <Send size={16} />
                    </button>
                  </div>
                </form>

                <div className="mt-6 flex flex-wrap gap-2 text-sm text-white/60 justify-center">
                  <button
                    className="px-3 py-1.5 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
                    onClick={() => setQuestion("Top universities in USA for CS")}
                  >
                    USA CS programs
                  </button>
                  <button
                    className="px-3 py-1.5 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
                    onClick={() => setQuestion("Cost of living in London")}
                  >
                    London living cost
                  </button>
                  <button
                    className="px-3 py-1.5 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
                    onClick={() => setQuestion("Scholarships in Canada")}
                  >
                    Canada scholarships
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ChatIndexPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-[#0b0b0b] text-white">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      }
    >
      <ChatContent />
    </Suspense>
  );
}
