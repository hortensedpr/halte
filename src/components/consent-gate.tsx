"use client";

import { useEffect, useState } from "react";
import { safeGet, safeSet } from "@/lib/storage";

const KEY = "halte:consent:v1";

export function ConsentGate() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (safeGet(KEY) !== "ok") setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-[#4a3518]/60 backdrop-blur-sm"
    >
      <div className="rise max-h-[calc(100dvh-2rem)] overflow-y-auto w-full max-w-lg rounded-3xl bg-paper p-7 shadow-xl border border-line">
        <h2 id="consent-title" className="font-serif text-2xl mb-3">
          Avant de commencer
        </h2>
        <ul className="space-y-3 text-[15px] leading-relaxed text-ink-soft">
          <li>
            <strong className="text-ink">Vous parlez à une IA.</strong> Halte écoute et propose des exercices, mais n&apos;est ni psychologue ni médecin, et ne pose aucun diagnostic.
          </li>
          <li>
            <strong className="text-ink">Vos conversations ne sont pas enregistrées</strong> sur nos serveurs. Elles restent dans cet onglet et disparaissent quand vous le fermez. Le journal d&apos;humeur reste sur votre appareil.
          </li>
          <li>
            <strong className="text-ink">En cas de détresse ou d&apos;idées suicidaires</strong>, appelez le 3114 (gratuit, 24 h/24). Danger immédiat : 15 ou 112.
          </li>
        </ul>
        <p className="mt-4 text-sm text-ink-soft">
          Pour répondre, vos messages sont transmis à un modèle d&apos;IA (Anthropic, via Vercel AI Gateway), sans votre nom ni vos coordonnées. Service réservé aux personnes de 18 ans et plus.
        </p>
        <button
          onClick={() => {
            safeSet(KEY, "ok");
            setOpen(false);
          }}
          className="mt-6 w-full rounded-full bg-sage-deep text-paper py-3 font-medium hover:bg-ink transition-colors"
        >
          J&apos;ai compris, continuer
        </button>
        <button type="button" data-guide="" className="mt-3 w-full py-2 text-sm font-medium text-ink underline underline-offset-4">
          À quoi ça sert, comment l&apos;installer
        </button>
      </div>
    </div>
  );
}
