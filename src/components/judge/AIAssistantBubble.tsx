import { Bot, X, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Msg {
  role: "user" | "ai";
  text: string;
}

const SAMPLE_REPLIES = [
  "Adaobi Nnamdi has shown the most consistent improvement across the three rounds. Her Round 03 submission introduces a novel adaptive grid model and her panel notes from Dr. Voss and Prof. Larsen both flag her as Champion-tier.",
  "Marcus Okafor's similarity flag relates to two paragraphs in his methodology that closely mirror a 2024 publication by his lab director. Worth a clarification request before final scoring.",
  "Three judges have left private notes on Renya Tanaka — all positive, with strong agreement on Best Research. Her empirical results are reproducible based on the attached notebook.",
  "Across all contestants, the strongest qualitative signals so far point to: Adaobi (originality + leadership), Renya (methodology), Priya (improvement trajectory).",
];

export function AIAssistantBubble() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "I can summarise contestants, surface judges' notes, and answer questions about any submission. Ask me anything.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const reply = SAMPLE_REPLIES[Math.floor(Math.random() * SAMPLE_REPLIES.length)];
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: reply }]);
    setInput("");
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 border border-foreground bg-foreground px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-background shadow-lg hover:bg-foreground/90"
        >
          <Bot className="size-4" strokeWidth={1.5} />
          AI Assistant
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-40 flex h-[560px] w-[400px] flex-col border border-border bg-card shadow-2xl">
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium leading-tight">AXIS Assistant</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Reads notes · submissions · profiles
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="border border-border p-1 hover:bg-muted"
              aria-label="Close"
            >
              <X className="size-3.5" strokeWidth={1.5} />
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-8" : "mr-8"}>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {m.role === "user" ? "You" : "Assistant"}
                </p>
                <div
                  className={
                    m.role === "user"
                      ? "border border-foreground bg-foreground px-3 py-2 text-sm text-background"
                      : "border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground/90"
                  }
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border bg-background p-3">
            <div className="mb-2 flex flex-wrap gap-1">
              {["Summarise Adaobi Nnamdi", "Compare top 3 contestants", "Show flagged submissions"].map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="border border-border bg-card px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex items-stretch gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about a contestant, note, or submission…"
                className="flex-1 border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
              <button
                onClick={send}
                className="border border-foreground bg-foreground px-3 text-background hover:bg-foreground/90"
                aria-label="Send"
              >
                <Send className="size-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
