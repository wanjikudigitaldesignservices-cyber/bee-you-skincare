"use client";

import { useState } from "react";
import { Bot, MessageCircle, Sparkles, X } from "lucide-react";

type ChatMessage = {
  role: "bot" | "user";
  content: string;
};

const questions = [
  {
    label: "What is best for dry skin?",
    response:
      "BeeBot recommends Raw Honey Hydrating Cleanser first, then Propolis Glow Moisturizer to keep dry skin soft and cushioned.",
  },
  {
    label: "How do I use the serum?",
    response:
      "Use Bee Venom Anti-Aging Serum after cleansing and before moisturizer. Two to three drops is enough for face and neck.",
  },
  {
    label: "What should I use every morning?",
    response:
      "Start with Raw Honey Hydrating Cleanser, add Propolis Glow Moisturizer, then finish with Royal Jelly Sunscreen SPF 50.",
  },
  {
    label: "What helps dull skin?",
    response:
      "BeeBot would pair Propolis Glow Moisturizer with Bee Venom Anti-Aging Serum for a brighter, smoother glow ritual.",
  },
];

export function BeeBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      content:
        "Hi, I am BeeBot. Choose a skin question and I will match you with a BEE YOU product.",
    },
  ]);

  const handleQuestion = (question: (typeof questions)[number]) => {
    setMessages((current) => [
      ...current,
      { role: "user", content: question.label },
      { role: "bot", content: question.response },
    ]);
  };

  return (
    <div className="fixed bottom-24 right-4 z-40 sm:bottom-6">
      {open ? (
        <section className="mb-3 flex max-h-[72svh] w-[min(calc(100vw-2rem),380px)] flex-col overflow-hidden rounded-lg border border-[#d7c784] bg-[#FFFDF0] shadow-2xl">
          <div className="flex items-center justify-between bg-[#333333] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="grid size-10 place-items-center rounded-full bg-[#FFBF00] text-[#333333]">
                <Bot className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold">BeeBot</h2>
                <p className="text-xs text-white/70">Skincare matchmaker</p>
              </div>
            </div>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full hover:bg-white/10"
              aria-label="Close BeeBot"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <p
                  className={`max-w-[82%] rounded-lg px-3 py-2 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-[#333333] text-white"
                      : "bg-white text-[#333333] shadow-sm"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}
          </div>
          <div className="grid gap-2 border-t border-[#eadb9f] bg-white p-3">
            {questions.map((question) => (
              <button
                key={question.label}
                type="button"
                className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-[#eadb9f] px-3 text-left text-sm font-semibold text-[#333333] transition hover:bg-[#FFFDD0]"
                onClick={() => handleQuestion(question)}
              >
                <span>{question.label}</span>
                <Sparkles
                  className="size-4 shrink-0 text-[#8a6818]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <button
        type="button"
        className="grid size-14 place-items-center rounded-full bg-[#333333] text-white shadow-xl shadow-black/25 transition hover:bg-[#4a4334]"
        aria-label={open ? "Close BeeBot" : "Open BeeBot"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="size-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
