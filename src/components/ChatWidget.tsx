import { useEffect, useRef, useState } from "react";
import { X, Send, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import brownieAvatar from "@/assets/brownie-avatar.png.asset.json";
import { Link } from "react-router-dom";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const GREETING =
  "Hi, I'm Brownie, an AI assistant for Sandrah's portfolio. Ask me about Sandrah's projects or the roles she is looking for. I can make mistakes, so check anything important with her directly.";

const SUGGESTIONS = [
  "Which case study should I read first?",
  "What did she do on the Petroglyph Analyzer?",
  "What roles is she looking for?",
];

const FALLBACK = "I cannot answer right now. Please use the [contact form](/contact).";

const CHAT_URL = `https://${import.meta.env.VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/portfolio-chat`;

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else {
      buttonRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const userMessage: ChatMessage = { role: "user", content: trimmed.slice(0, 500) };
    const history = [...messages, userMessage].slice(-10);
    setMessages((prev) => [...prev, userMessage, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) throw new Error(`Chat request failed: ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const snapshot = acc;
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: snapshot };
          return next;
        });
      }
      if (!acc.trim()) {
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: FALLBACK };
          return next;
        });
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", content: FALLBACK };
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  const showSuggestions = messages.length === 1 && !loading;

  return (
    <>
      <Button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Ask about my work"}
        aria-expanded={open}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-[60] rounded-full border-2 [border-color:hsl(var(--chat-outline))] shadow-lg h-12 w-12 p-0 sm:w-auto sm:h-13 sm:px-5 gap-2"
      >
        <img src={brownieAvatar.url} alt="" aria-hidden="true" className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-background sm:-ml-2" />
        <span className="sr-only sm:not-sr-only text-sm font-semibold">Ask about my work</span>
      </Button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Brownie, ask about Sandrah's work"
          className="fixed z-[60] inset-x-0 bottom-0 h-[min(60dvh,480px)] max-h-[calc(100dvh-5rem)] [@media(max-height:500px)]:max-h-[calc(100dvh-4rem)] pb-[env(safe-area-inset-bottom)] sm:pb-0 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[clamp(320px,26vw,400px)] sm:max-w-[calc(100vw-2rem)] sm:h-[min(520px,calc(100dvh-7.5rem))] sm:min-h-[320px] sm:[@media(max-height:500px)]:min-h-0 sm:max-h-none bg-card border sm:rounded-xl rounded-t-xl shadow-2xl flex flex-col overflow-hidden motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:fade-in motion-reduce:transition-none"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/50">
            <div className="flex items-center gap-2">
              <img src={brownieAvatar.url} alt="" aria-hidden="true" className="w-9 h-9 rounded-full bg-background" />
              <div>
                <h2 className="text-sm font-semibold">Brownie</h2>
                <p className="text-xs text-muted-foreground">Ask about Sandrah's work</p>
              </div>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="h-11 w-11"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-end gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && <img src={brownieAvatar.url} alt="" aria-hidden="true" className="w-7 h-7 rounded-full bg-background shrink-0" />}
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.role === "assistant" ? (
                    m.content ? (
                      <div className="prose prose-sm dark:prose-invert max-w-none [&_p]:m-0">
                        <ReactMarkdown components={{
                          a: ({ href, children }) => {
                            const className = "text-primary underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
                            if (href?.startsWith("/") && !href.startsWith("//")) {
                              return <Link to={href} className={className}>{children}</Link>;
                            }
                            return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
                          },
                        }}>{m.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-muted-foreground" aria-label="Typing">
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.3s]" />
                      </span>
                    )
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}

            {showSuggestions && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="text-xs border rounded-full px-3 py-1.5 text-primary hover:bg-primary/10 transition-colors motion-reduce:transition-none"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="border-t p-3 flex items-center gap-2 shrink-0"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question"
              aria-label="Type your question"
              maxLength={500}
              className="flex-1 bg-background border rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
            <Button
              type="submit"
              size="icon"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="rounded-full h-11 w-11 shrink-0"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
