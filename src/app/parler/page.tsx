"use client";

import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { detectCrisis } from "@/lib/crisis";
import { RichText } from "@/components/rich-text";
import { sendFeedback } from "@/lib/feedback";
import { SessionRating } from "@/components/session-rating";

const SESSION_KEY = "halte:chat";

const STARTERS = [
  "Je me sens stressé·e en ce moment",
  "J'ai du mal à dormir",
  "Je tourne en rond dans ma tête",
  "J'ai juste besoin de vider mon sac",
];

function loadMessages(): UIMessage[] {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as UIMessage[]) : [];
  } catch {
    return [];
  }
}

export default function ParlerPage() {
  const [input, setInput] = useState("");
  const [crisis, setCrisis] = useState(false);
  const [votes, setVotes] = useState<Record<string, "up" | "down">>({});
  const [ending, setEnding] = useState(false);
  const hydrated = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error, stop, regenerate, setMessages, clearError } = useChat();

  useEffect(() => {
    const saved = loadMessages();
    if (saved.length) setMessages(saved);
    hydrated.current = true;
  }, [setMessages]);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    } catch {
      /* stockage indisponible */
    }
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const busy = status === "submitted" || status === "streaming";

  function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    if (detectCrisis(t)) setCrisis(true);
    sendMessage({ text: t });
    setInput("");
  }

  function clearAll() {
    stop();
    setMessages([]);
    setCrisis(false);
    setVotes({});
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* rien */
    }
  }

  function vote(id: string, v: "up" | "down") {
    if (votes[id]) return;
    setVotes((prev) => ({ ...prev, [id]: v }));
    sendFeedback({ kind: "message", rating: v });
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 flex-1 flex flex-col">
      <div className="flex items-center justify-between pt-8 pb-4">
        <div>
          <h1 className="font-serif text-3xl">Parler</h1>
          <p className="text-sm text-ink-soft mt-1">Un espace pour poser ce qui pèse. Halte est une IA.</p>
        </div>
        {messages.length > 0 && (
          <div className="flex gap-2">
            <button onClick={() => setEnding(true)} className="text-sm px-3.5 py-1.5 rounded-full border border-line hover:bg-mist">
              Terminer
            </button>
            <button onClick={clearAll} className="text-sm px-3.5 py-1.5 rounded-full text-ink-soft hover:bg-mist" title="Efface la conversation de cet onglet">
              Effacer
            </button>
          </div>
        )}
      </div>

      {crisis && (
        <div role="alert" className="rise sticky top-[4.5rem] z-20 mb-4 rounded-2xl bg-clay-soft border border-clay/40 p-4 text-[15px] shadow-sm">
          <p className="font-medium">Vous n&apos;êtes pas seul·e. Une personne peut vous écouter maintenant.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href="tel:3114" className="rounded-full bg-clay text-paper px-4 py-2 font-medium">Appeler le 3114</a>
            <a href="tel:15" className="rounded-full bg-paper border border-clay/50 px-4 py-2">15 · SAMU</a>
            <a href="tel:112" className="rounded-full bg-paper border border-clay/50 px-4 py-2">112</a>
            <a href="sms:114" className="rounded-full bg-paper border border-clay/50 px-4 py-2">114 par SMS</a>
          </div>
        </div>
      )}

      <section aria-live="polite" className="flex-1 space-y-5 pb-6">
        <Bubble role="assistant">
          Bonjour. Je suis Halte, une IA d&apos;écoute. Qu&apos;est-ce qui vous amène aujourd&apos;hui ? Vous pouvez écrire comme ça vient, il n&apos;y a pas de bonne façon de commencer.
        </Bubble>

        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pl-1">
            {STARTERS.map((s) => (
              <button key={s} onClick={() => send(s)} className="text-sm px-3.5 py-2 rounded-full bg-paper border border-line hover:border-sage hover:bg-mist transition-colors">
                {s}
              </button>
            ))}
          </div>
        )}

        {messages.map((m) => {
          const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
          if (!text) return null;
          return (
            <div key={m.id}>
              <Bubble role={m.role === "user" ? "user" : "assistant"}>
                <RichText text={text} />
              </Bubble>
              {m.role === "assistant" && !(busy && m.id === messages[messages.length - 1]?.id) && (
                <div className="flex gap-1 mt-1.5 pl-2 text-xs text-ink-soft">
                  {votes[m.id] ? (
                    <span>Merci pour votre retour.</span>
                  ) : (
                    <>
                      <span className="mr-1 self-center">Cette réponse vous aide ?</span>
                      <button onClick={() => vote(m.id, "up")} className="px-2 py-0.5 rounded-full hover:bg-mist" aria-label="Oui, utile">Oui</button>
                      <button onClick={() => vote(m.id, "down")} className="px-2 py-0.5 rounded-full hover:bg-mist" aria-label="Non, pas utile">Pas vraiment</button>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {status === "submitted" && (
          <div className="flex gap-1.5 pl-4 py-2" aria-label="Halte écrit">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2 rounded-full bg-sage animate-pulse" style={{ animationDelay: `${i * 180}ms` }} />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl bg-paper border border-line p-4 text-sm">
            La réponse n&apos;a pas pu arriver. Ce n&apos;est pas de votre fait.
            <button onClick={() => { clearError(); regenerate(); }} className="ml-2 underline">Réessayer</button>
          </div>
        )}
        <div ref={endRef} />
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="sticky bottom-0 pb-5 pt-3 bg-gradient-to-t from-sand via-sand to-sand/0"
      >
        <div className="flex items-end gap-2 rounded-3xl bg-paper border border-line shadow-sm p-2 focus-within:border-sage">
          <label htmlFor="msg" className="sr-only">Votre message</label>
          <textarea
            id="msg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            maxLength={4000}
            placeholder="Écrivez ici…"
            className="flex-1 resize-none bg-transparent px-3 py-2.5 outline-none max-h-40 field-sizing-content"
          />
          {busy ? (
            <button type="button" onClick={stop} className="rounded-full px-4 py-2.5 border border-line text-sm">
              Arrêter
            </button>
          ) : (
            <button type="submit" disabled={!input.trim()} className="rounded-full px-5 py-2.5 bg-sage-deep text-paper text-sm font-medium disabled:opacity-40">
              Envoyer
            </button>
          )}
        </div>
        <p className="text-[11px] text-ink-soft mt-2 text-center">
          IA · ne remplace pas un professionnel · <Link href="/urgence" className="underline">besoin d&apos;aide urgente</Link>
        </p>
      </form>

      {ending && <SessionRating onClose={() => setEnding(false)} />}
    </div>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  const mine = role === "user";
  return (
    <div className={`rise flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-5 py-3.5 leading-relaxed text-[15.5px] ${
          mine ? "bg-ink text-paper rounded-br-lg" : "bg-paper border border-line rounded-bl-lg"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
