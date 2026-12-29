"use client";

import { useState } from "react";
import { sendFeedback } from "@/lib/feedback";

const LABELS = ["Pas du tout", "Un peu", "Moyennement", "Plutôt", "Beaucoup"];

export function SessionRating({ onClose }: { onClose: () => void }) {
  const [score, setScore] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rating-title"
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="rise w-full max-w-md rounded-3xl bg-paper p-7 border border-line shadow-xl">
        {done ? (
          <>
            <h2 id="rating-title" className="font-serif text-2xl">Merci</h2>
            <p className="mt-2 text-ink-soft">Prenez soin de vous. Halte reste là si besoin.</p>
            <button onClick={onClose} className="mt-6 w-full rounded-full bg-sage-deep text-paper py-3 font-medium">Fermer</button>
          </>
        ) : (
          <>
            <h2 id="rating-title" className="font-serif text-2xl">Cet échange vous a-t-il aidé ?</h2>
            <div className="mt-5 grid grid-cols-5 gap-2" role="radiogroup" aria-label="Note de 1 à 5">
              {LABELS.map((label, i) => (
                <button
                  key={label}
                  role="radio"
                  aria-checked={score === i + 1}
                  onClick={() => setScore(i + 1)}
                  className={`rounded-2xl border py-3 text-sm transition-colors ${
                    score === i + 1 ? "bg-sage-deep text-paper border-sage-deep" : "border-line hover:bg-mist"
                  }`}
                >
                  <span className="block font-serif text-lg">{i + 1}</span>
                  {label}
                </button>
              ))}
            </div>
            <label className="block mt-5 text-sm text-ink-soft" htmlFor="rating-comment">
              Une idée pour améliorer Halte ? (facultatif, n&apos;écrivez rien de personnel)
            </label>
            <textarea
              id="rating-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={500}
              rows={3}
              className="mt-2 w-full rounded-2xl border border-line bg-sand/40 p-3 text-sm outline-none focus:border-sage"
            />
            <div className="mt-5 flex gap-2">
              <button onClick={onClose} className="flex-1 rounded-full border border-line py-3 text-sm">Plus tard</button>
              <button
                disabled={!score}
                onClick={() => {
                  if (!score) return;
                  sendFeedback({ kind: "session", score, comment: comment.trim() || undefined });
                  setDone(true);
                }}
                className="flex-1 rounded-full bg-sage-deep text-paper py-3 text-sm font-medium disabled:opacity-40"
              >
                Envoyer
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
