"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles, Send } from "lucide-react";
/* ------------------------------------------------------------------ */
/*  Creative Custom SVG Animated Bot (Framer Motion)                  */
/* ------------------------------------------------------------------ */
function CreativeBot({ size = 60, state = "idle" }: { size?: number; state?: "idle" | "thinking" | "talking" }) {
  const [blink, setBlink] = useState(false);

  // Periodic blinking effect for the idle state
  useEffect(() => {
    if (state !== "idle") return;
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3800);
    return () => clearInterval(interval);
  }, [state]);

  return (
    <motion.div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      animate={state === "idle" ? {
        y: [0, -3, 0],
      } : {}}
      transition={state === "idle" ? {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      } : {}}
    >
      {/* Dynamic Holographic Outer Ring */}
      <motion.svg
        width={size * 1.25}
        height={size * 1.25}
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <motion.circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="url(#glowGradient)"
          strokeWidth="1.5"
          strokeDasharray="6, 5"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <defs>
          <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
        </defs>
      </motion.svg>

      {/* Main Bot Figure */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ zIndex: 1 }}
      >
        <defs>
          <linearGradient id="bodyGrad" x1="10" y1="20" x2="70" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2e1a47" />
            <stop offset="50%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f0c20" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="20" y1="35" x2="60" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#100b26" />
            <stop offset="100%" stopColor="#090514" />
          </linearGradient>
          <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="neonPurple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <filter id="neonGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Antenna Stem */}
        <path d="M40 25 L40 12" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
        
        {/* Antenna Status LED Orb */}
        <motion.circle
          cx="40"
          cy="9"
          r="4.5"
          fill={state === "thinking" ? "#d946ef" : state === "talking" ? "#22c55e" : "#06b6d4"}
          filter="url(#neonGlow)"
          animate={
            state === "thinking"
              ? { scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }
              : state === "talking"
              ? { scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }
              : { scale: [1, 1.1, 1], opacity: [0.5, 0.9, 0.5] }
          }
          transition={{
            duration: state === "thinking" ? 0.6 : state === "talking" ? 0.35 : 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Side Headphones/Speakers */}
        <rect x="11" y="42" width="6" height="14" rx="3" fill="#8b5cf6" />
        <rect x="63" y="42" width="6" height="14" rx="3" fill="#8b5cf6" />
        <path d="M14 45 C 14 26, 66 26, 66 45" fill="none" stroke="#8b5cf6" strokeWidth="2" />

        {/* Main Head Helmet */}
        <rect x="15" y="25" width="50" height="42" rx="18" fill="url(#bodyGrad)" stroke="#312e81" strokeWidth="2" />

        {/* Digital Screen Face */}
        <rect x="20" y="32" width="40" height="28" rx="10" fill="url(#screenGrad)" stroke="#4338ca" strokeWidth="1.5" />

        {/* Scan lines when thinking */}
        {state === "thinking" && (
          <motion.line
            x1="22"
            y1="34"
            x2="58"
            y2="34"
            stroke="rgba(6, 182, 212, 0.3)"
            strokeWidth="1.5"
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Dynamic Interactive Eyes */}
        <g>
          {state === "idle" && (
            <>
              {/* Left Eye */}
              <motion.ellipse
                cx="33"
                cy="44"
                rx="4"
                ry={blink ? 0.5 : 4}
                fill="url(#neonCyan)"
                filter="url(#neonGlow)"
              />
              {/* Right Eye */}
              <motion.ellipse
                cx="47"
                cy="44"
                rx="4"
                ry={blink ? 0.5 : 4}
                fill="url(#neonCyan)"
                filter="url(#neonGlow)"
              />
            </>
          )}

          {state === "thinking" && (
            <>
              {/* Spinning/pulsing status rings */}
              <motion.circle
                cx="33"
                cy="44"
                r="4.5"
                fill="none"
                stroke="url(#neonPurple)"
                strokeWidth="2"
                strokeDasharray="5, 3"
                filter="url(#neonGlow)"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="47"
                cy="44"
                r="4.5"
                fill="none"
                stroke="url(#neonPurple)"
                strokeWidth="2"
                strokeDasharray="5, 3"
                filter="url(#neonGlow)"
                animate={{ rotate: -360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            </>
          )}

          {state === "talking" && (
            <>
              {/* Smiling Happy Arcs */}
              <motion.path
                d="M29.5 45 Q33 41 36.5 45"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#neonGlow)"
                animate={{ y: [0, -1.2, 0] }}
                transition={{ duration: 0.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M43.5 45 Q47 41 50.5 45"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#neonGlow)"
                animate={{ y: [0, -1.2, 0] }}
                transition={{ duration: 0.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </>
          )}
        </g>

        {/* LED Mouth Bar */}
        <motion.path
          d={state === "talking" 
            ? "M34 52 Q40 56 46 52" 
            : "M34 52 L46 52"
          }
          fill="none"
          stroke={state === "talking" ? "#22c55e" : state === "thinking" ? "#d946ef" : "#06b6d4"}
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#neonGlow)"
          animate={
            state === "talking"
              ? { strokeWidth: [2, 3.2, 2] }
              : state === "thinking"
              ? { opacity: [0.4, 0.9, 0.4] }
              : {}
          }
          transition={{
            duration: 0.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Rotating prompt messages the bot cycles through                    */
/* ------------------------------------------------------------------ */
const BOT_PROMPTS = [
  "Need any help? 👋",
  "Chat with me!",
  "Ask me anything ✨",
  "I'm here to assist!",
  "Let's build something great 🚀",
];

/* ------------------------------------------------------------------ */
/*  Main Component                                                      */
/* ------------------------------------------------------------------ */
export default function AiBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);
  const [showPrompt, setShowPrompt] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<
    { role: "bot" | "user"; text: string }[]
  >([
    {
      role: "bot",
      text: "Hi there! 👋 I'm your AI assistant. How can I help you today?",
    },
  ]);
  const [botState, setBotState] = useState<"idle" | "thinking" | "talking">("idle");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /* -- cycle bot prompts -- */
  useEffect(() => {
    if (isOpen) return;
    const interval = setInterval(() => {
      setShowPrompt(false);
      setTimeout(() => {
        setPromptIndex((i) => (i + 1) % BOT_PROMPTS.length);
        setShowPrompt(true);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, [isOpen]);

  /* -- scroll chat to bottom -- */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInputValue("");
    setBotState("thinking");

    setTimeout(() => {
      const replies = [
        "Great question! I'm here to help you navigate Nebula workspace.",
        "Absolutely! Let me assist you with that.",
        "That's something I can help with. Could you give me more details?",
        "Sure thing! Here's what I know about that topic.",
        "In Nebula, you can use the command palette (⌘K) for quick actions!",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
      setBotState("talking");

      // Return to idle state after speaking
      setTimeout(() => {
        setBotState("idle");
      }, 2000);
    }, 1200);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "12px",
        pointerEvents: "none",
      }}
    >
      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            style={{ pointerEvents: "auto" }}
          >
            <div
              style={{
                width: "clamp(300px, 92vw, 380px)",
                borderRadius: "20px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow:
                  "0 32px 64px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
                background:
                  "linear-gradient(180deg, rgba(15,15,25,0.98) 0%, rgba(10,10,18,0.98) 100%)",
                backdropFilter: "blur(40px)",
                border: "1px solid rgba(139,92,246,0.25)",
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: "16px 20px",
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.12) 100%)",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                {/* Mini lottie in header */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    overflow: "hidden",
                    background:
                      "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))",
                    border: "2px solid rgba(139,92,246,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <CreativeBot size={44} state={botState} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "14px",
                      color: "#f0f0ff",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Nebula AI Assistant
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#a78bfa",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      marginTop: "2px",
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#34d399",
                        display: "inline-block",
                        boxShadow: "0 0 6px #34d399",
                      }}
                    />
                    Online · Ready to help
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "none",
                    borderRadius: "8px",
                    width: 30,
                    height: 30,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#a0a0b8",
                    transition: "background 0.2s",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.12)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.06)")
                  }
                >
                  <X size={14} />
                </button>
              </div>

              {/* Messages */}
              <div
                style={{
                  height: 300,
                  overflowY: "auto",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  scrollbarWidth: "thin",
                  scrollbarColor: "rgba(255,255,255,0.08) transparent",
                }}
              >
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      display: "flex",
                      justifyContent:
                        msg.role === "user" ? "flex-end" : "flex-start",
                    }}
                  >
                    <div
                      style={{
                        maxWidth: "80%",
                        padding: "9px 13px",
                        borderRadius:
                          msg.role === "user"
                            ? "16px 16px 4px 16px"
                            : "16px 16px 16px 4px",
                        background:
                          msg.role === "user"
                            ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                            : "rgba(255,255,255,0.06)",
                        border:
                          msg.role === "bot"
                            ? "1px solid rgba(255,255,255,0.07)"
                            : "none",
                        fontSize: "13px",
                        lineHeight: 1.5,
                        color: msg.role === "user" ? "#ffffff" : "#d4d4e8",
                      }}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div
                style={{
                  padding: "12px 16px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  gap: "8px",
                  alignItems: "center",
                  background: "rgba(0,0,0,0.2)",
                }}
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type a message…"
                  aria-label="Chat message input"
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px",
                    padding: "8px 12px",
                    fontSize: "13px",
                    color: "#e8e8f8",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "rgba(139,92,246,0.5)")
                  }
                  onBlur={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "rgba(255,255,255,0.08)")
                  }
                />
                <button
                  onClick={handleSend}
                  aria-label="Send message"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "10px",
                    border: "none",
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    flexShrink: 0,
                    boxShadow: "0 4px 12px rgba(139,92,246,0.4)",
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.08)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1)")
                  }
                >
                  <Send size={14} />
                </button>
              </div>

              {/* Footer */}
              <div
                style={{
                  padding: "8px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  fontSize: "10px",
                  color: "rgba(160,160,184,0.5)",
                  borderTop: "1px solid rgba(255,255,255,0.03)",
                }}
              >
                <Sparkles size={9} />
                Powered by Nebula AI
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Prompt bubble ── */}
      <AnimatePresence mode="wait">
        {!isOpen && showPrompt && (
          <motion.div
            key={promptIndex}
            initial={{ opacity: 0, x: 12, y: 4 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 8, y: 4 }}
            transition={{ duration: 0.35 }}
            style={{ pointerEvents: "auto" }}
          >
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open chat"
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,15,25,0.95), rgba(20,12,35,0.95))",
                border: "1px solid rgba(139,92,246,0.3)",
                borderRadius: "20px",
                padding: "10px 16px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 500,
                color: "#d4d4f0",
                backdropFilter: "blur(20px)",
                boxShadow:
                  "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(139,92,246,0.1)",
                whiteSpace: "nowrap",
                letterSpacing: "-0.01em",
                transition: "border-color 0.25s, box-shadow 0.25s",
              }}
              onMouseEnter={(e) => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.borderColor = "rgba(139,92,246,0.6)";
                b.style.boxShadow =
                  "0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(139,92,246,0.2)";
              }}
              onMouseLeave={(e) => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.borderColor = "rgba(139,92,246,0.3)";
                b.style.boxShadow =
                  "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(139,92,246,0.1)";
              }}
            >
              {BOT_PROMPTS[promptIndex]}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Bot Button ── */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        style={{
          pointerEvents: "auto",
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.25))",
            border: "2px solid rgba(139,92,246,0.45)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.5), 0 0 40px rgba(139,92,246,0.15)",
            backdropFilter: "blur(20px)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Pulse ring */}
          {!isOpen && (
            <motion.div
              animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              style={{
                position: "absolute",
                inset: -4,
                borderRadius: "50%",
                border: "2px solid rgba(139,92,246,0.4)",
                pointerEvents: "none",
              }}
            />
          )}

          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close-icon"
                initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                style={{ color: "#a78bfa", display: "flex" }}
              >
                <X size={22} />
              </motion.div>
            ) : (
              <motion.div
                key="lottie-btn"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ width: 60, height: 60 }}
              >
                <CreativeBot size={60} state={botState} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.button>
    </div>
  );
}
