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

  const word = !on ? "Posez-vous un instant." : up ? "Inspirez" : "Expirez";
  return (
    <section className="accueil">
      <h1 className="sr-only">Posez-vous un instant.</h1>
      <Scene word={word} high={up} secs={on ? 5 : 1.6} on={on} />
      <p className="sr-only" aria-live="polite">{on ? word : ""}</p>
      <button
        onClick={() => { setUp(true); setOn(!on); }}
        className="accueil-bouton min-h-16 rounded-full bg-sage-deep text-paper text-lg font-semibold"
      >
        {on ? "Arrêter" : "Respirer avec la lumière"}
      </button>
      <p className="efface mt-3 text-center">
        <Link href="/respirer" className="inline-flex min-h-11 items-center underline underline-offset-4">Choisir un exercice</Link>
      </p>
    </section>
  );
}
