"use client";

import { useEffect } from "react";

/* La lumière sur le mur : la tache de soleil grandit quand on inspire, et la pièce s'assombrit quand on expire.
   Pendant l'exercice, tout ce qui ne sert pas s'efface (voir html[data-souffle] dans globals.css). */
export function Scene({ word, high, secs, on, big = true }: { word: string; high: boolean; secs: number; on: boolean; big?: boolean }) {
  const t = { transitionDuration: `${secs}s` };
  useEffect(() => {
    if (on) document.documentElement.dataset.souffle = "1";
    else delete document.documentElement.dataset.souffle;
    return () => { delete document.documentElement.dataset.souffle; };
  }, [on]);
  return (
    <div className="scene" data-etat={on ? (high ? "haut" : "bas") : "repos"} aria-hidden>
      <div className="nuit" style={t} />
      <div className="soleil" style={t} />
      <div className="soleil b" style={t} />
      <p className={`scene-mot font-serif ${big ? "" : "petit"}`} style={t}>{word}</p>
    </div>
  );
}
