import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSolveDoubt } from "../hooks/useQueries";

interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
}

const WELCOME: Message = {
  id: "welcome",
  role: "ai",
  text: "Hi! I'm your ECE tutor. Ask me anything about circuits, signals, or electronics! 🎓",
};

const SUGGESTED = [
  "What is a capacitor?",
  "Explain RC time constant",
  "How does FM radio work?",
  "What is an Op-Amp?",
];

const DOT_DELAYS = [0, 0.15, 0.3];

export function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const { mutateAsync: solveDoubt, isPending } = useSolveDoubt();

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message/pending change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  async function handleSend(text?: string) {
    const q = (text ?? input).trim();
    if (!q) return;
    setInput("");

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: q,
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const answer = await solveDoubt(q);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        text:
          answer || "I'm not sure about that. Try rephrasing your question!",
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        text: "Sorry, I couldn't process that right now. Please try again in a moment.",
      };
      setMessages((prev) => [...prev, errMsg]);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-foreground">AI Doubt Solver</h1>
        <p className="text-muted-foreground text-xs mt-0.5">
          Powered by ECE AI Tutor
        </p>
      </div>

      <div className="px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {SUGGESTED.map((q) => (
            <button
              type="button"
              key={q}
              onClick={() => handleSend(q)}
              className="shrink-0 text-xs bg-accent text-accent-foreground rounded-full px-3 py-1.5 font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              disabled={isPending}
              data-ocid="chat.suggestion.button"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-card shadow-card text-foreground rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}

        {isPending && (
          <motion.div
            className="flex justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="chat.loading_state"
          >
            <div className="bg-card shadow-card rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
              {DOT_DELAYS.map((delay) => (
                <span
                  key={delay}
                  className="w-2 h-2 rounded-full bg-muted-foreground animate-dot-bounce"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-4 py-3 border-t border-border bg-card flex gap-2 items-center">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
          placeholder="Ask about circuits, signals..."
          className="flex-1 rounded-xl bg-background"
          disabled={isPending}
          data-ocid="chat.input"
        />
        <Button
          size="icon"
          className="rounded-xl shrink-0"
          onClick={() => handleSend()}
          disabled={isPending || !input.trim()}
          data-ocid="chat.submit_button"
        >
          <Send size={16} />
        </Button>
      </div>
    </div>
  );
}
