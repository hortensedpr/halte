"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Scene } from "@/components/scene";

/* Accueil : on peut commencer à respirer tout de suite, sans rien choisir (5 s / 5 s). */
export function HomeBreath() {
  const [on, setOn] = useState(false);
  const [up, setUp] = useState(true);

  useEffect(() => {
    if (!on) return;
    const t = window.setInterval(() => setUp((u) => !u), 5000);
    return () => window.clearInterval(t);
  }, [on]);

  const word = !on ? "Respirez" : up ? "Inspirez" : "Expirez";
  return (
    <div className="accueil">
      <Scene word={word} high={!on || up} secs={on ? 5 : 1.2} />
      <section className="accueil-texte">
        <h1 className="rise font-serif text-4xl sm:text-5xl leading-[1.05]">Posez-vous un instant.</h1>
        <p className="sr-only" aria-live="polite">{on ? word : ""}</p>
        <button
          onClick={() => { setUp(!on ? false : true); setOn(!on); }}
          className="mt-6 w-full min-h-16 rounded-full bg-sage-deep text-paper text-lg font-bold"
        >
          {on ? "Arrêter" : "Respirer maintenant"}
        </button>
        <p className="mt-3 text-center text-ink-soft">
          Inspirez 5 secondes, expirez 5 secondes. <Link href="/respirer" className="underline underline-offset-4">Autres exercices</Link>
        </p>
        <h2 className="font-serif text-3xl mt-10">Envie d&apos;en parler ?</h2>
        <p className="mt-2 text-lg text-ink-soft leading-relaxed">
          Halte est un compagnon de bien-être fondé sur l&apos;IA. Il vous écoute et vous aide à mettre des mots sur ce que vous ressentez, à toute heure.
        </p>
        <Link href="/parler" className="mt-4 flex items-center min-h-16 rounded-full bg-mist px-6 text-lg hover:bg-line transition-colors">Aujourd&apos;hui, je me sens…</Link>
      </section>
    </div>
  );
}
