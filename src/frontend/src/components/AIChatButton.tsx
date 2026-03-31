import { Bot, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  role: "user" | "ai";
  text: string;
}

const aiResponses: { keywords: string[]; response: string }[] = [
  {
    keywords: ["filter", "low pass", "high pass", "band pass", "cutoff"],
    response:
      "Filters are circuits that pass certain frequencies while blocking others. A Low Pass Filter (LPF) allows frequencies below the cutoff frequency (fc = 1/2πRC) to pass through. They're used in audio equalizers, noise reduction, and signal smoothing.",
  },
  {
    keywords: [
      "amplifier",
      "gain",
      "transistor",
      "bjt",
      "mosfet",
      "common emitter",
    ],
    response:
      "An amplifier increases the amplitude of a signal. The Common Emitter configuration gives voltage gain = -Rc/re. Transistors (BJT/MOSFET) act as controlled switches. Biasing sets the Q-point for linear operation. Gain is measured in dB: 20·log₁₀(Vout/Vin).",
  },
  {
    keywords: ["capacitor", "capacitance", "farad"],
    response:
      "A capacitor stores electrical energy in an electric field. Its capacitance (C, in Farads) determines how much charge it holds per volt: Q = CV. In AC circuits, capacitors block DC while passing AC — their impedance is Xc = 1/(2πfC).",
  },
  {
    keywords: ["resistor", "resistance", "ohm"],
    response:
      "A resistor limits current flow. Ohm's Law: V = IR. In series, resistances add: R_total = R1 + R2. In parallel: 1/R_total = 1/R1 + 1/R2. Power dissipated: P = I²R = V²/R.",
  },
  {
    keywords: ["oscillator", "phase shift"],
    response:
      "An RC Phase Shift Oscillator uses 3 RC stages, each contributing 60° phase shift (total 180°) plus the 180° from the inverting amplifier — making 360° for positive feedback. Oscillation frequency: f = 1/(2π√6·RC).",
  },
  {
    keywords: [
      "modulation",
      "am",
      "fm",
      "amplitude modulation",
      "frequency modulation",
    ],
    response:
      "Modulation encodes information onto a carrier wave. AM varies the carrier amplitude — simple but noise-prone. FM varies the carrier frequency — better noise immunity, used in FM radio (88–108 MHz).",
  },
  {
    keywords: ["diode", "rectifier", "pn junction"],
    response:
      "A diode allows current in one direction only (forward bias). The PN junction has a ~0.7V barrier for silicon. Diodes are used in rectifiers (AC→DC), clippers, clampers, and logic gates.",
  },
  {
    keywords: ["time constant", "tau", "rc circuit"],
    response:
      "The time constant τ = RC determines how fast a capacitor charges/discharges. After 1τ: 63.2% charged; after 5τ: ~99.3% (fully charged). Used in timing circuits, filters, and oscillators.",
  },
];

const FALLBACK =
  "Great question! ECE topics include circuits (RC, RL, RLC), active devices (transistors, op-amps), and signal processing (filters, amplifiers, oscillators, modulation). Try asking about a specific topic like 'filter', 'amplifier', 'capacitor', or 'oscillator'.";

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  for (const entry of aiResponses) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return entry.response;
    }
  }
  return FALLBACK;
}

let msgId = 0;

export function AIChatButton() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: msgId++,
      role: "ai",
      text: "Hi! I'm your ECE Doubt Solver 🤖 Ask me anything about circuits, filters, amplifiers, or any ECE topic!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) {
      setTimeout(
        () => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
    }
  }, [open]);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: msgId++, role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: msgId++, role: "ai", text: getAIResponse(text) },
      ]);
    }, 1200);
  }

  function closeModal() {
    setOpen(false);
  }

  return (
    <>
      <div
        className="absolute bottom-24 right-4 z-50"
        style={{ pointerEvents: "none" }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          data-ocid="ai_chat.open_modal_button"
          className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-card-hover transition-transform hover:scale-105 active:scale-95"
          style={{ pointerEvents: "auto" }}
          aria-label="Open AI Doubt Solver"
        >
          <Bot size={22} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute inset-0 z-50 flex flex-col"
            style={{ background: "rgba(0,0,0,0.4)" }}
            data-ocid="ai_chat.modal"
          >
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop dismiss */}
            <div className="flex-1" role="presentation" onClick={closeModal} />
            <div
              className="bg-card rounded-t-3xl flex flex-col"
              style={{ height: "70%" }}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      ECE Doubt Solver
                    </p>
                    <p className="text-xs text-muted-foreground">
                      AI-powered assistant
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  data-ocid="ai_chat.close_button"
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : "bg-muted text-foreground rounded-tl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-dot-bounce"
                          style={{ animationDelay: `${i * 0.16}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              <div className="px-4 pb-4 pt-2 flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Ask about filters, amplifiers..."
                  data-ocid="ai_chat.input"
                  className="flex-1 bg-muted rounded-xl px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={sendMessage}
                  data-ocid="ai_chat.submit_button"
                  className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0"
                  aria-label="Send"
                >
                  <Send size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
