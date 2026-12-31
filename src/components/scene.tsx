"use client";

import { useEffect, useRef } from "react";

/* Le mot qui respire : le mot « souffle », répété, forme un cercle qui s'ouvre à l'inspiration et se resserre à l'expiration.
   Pendant l'exercice, tout ce qui ne sert pas s'efface (voir html[data-souffle] dans globals.css). */
export function Scene({ word, high, secs, on, big = true }: { word: string; high: boolean; secs: number; on: boolean; big?: boolean }) {
  const box = useRef<HTMLDivElement>(null), mot = useRef<HTMLParagraphElement>(null), vif = useRef({ high, secs, on });
  useEffect(() => { vif.current = { high, secs, on }; });
  useEffect(() => {
    if (on) document.documentElement.dataset.souffle = "1";
    else delete document.documentElement.dataset.souffle;
    return () => { delete document.documentElement.dataset.souffle; };
  }, [on]);

  useEffect(() => {
    const el = box.current!, calme = matchMedia("(prefers-reduced-motion: reduce)");
    const bor = (x: number) => Math.max(0, Math.min(1, x)), lis = (a: number) => a * a * (3 - 2 * a);
    let mots: { e: HTMLSpanElement; x: number; y: number; z: number }[] = [], W = 0, H = 0, raf = 0, vu = true, t0 = 0, cle = "", de = .35, dep = 0, am = .35;
    const poser = () => {
      W = el.clientWidth; H = el.clientHeight; if (!W || !H) return;
      const px = W < 760 ? 88 : 118, py = W < 760 ? 46 : 52, C = Math.ceil(W / px) + 1, R = Math.ceil(H / py) + 1;
      el.textContent = ""; mots = [];
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const x = (c + (r % 2 ? .5 : 0) - C / 2 + .25) * px, y = (r - (R - 1) / 2) * py, e = document.createElement("span");
        e.textContent = "souffle"; el.append(e); mots.push({ e, x, y, z: bor((H / 2 - Math.abs(y)) / 46) });
      }
      un(0);
    };
    const un = (t: number) => {
      const P = W < 760, tail = Math.min(P ? 1 : 1.25, H / (P ? 420 : 460)), R = ((P ? 120 : 190) + am * (P ? 100 : 170)) * tail, l = (P ? 56 : 84) * tail, trou = (P ? 104 : 150) * tail;
      for (const m of mots) {
        const d = Math.hypot(m.x * (P ? .82 : .74), m.y * (P ? 1 : 1.15)), g = Math.exp(-Math.pow((d - R) / l, 2)), o = (.14 + g * .86) * bor((d - trou) / 46) * m.z;
        m.e.style.opacity = o.toFixed(3); m.e.style.transform = `translate(-50%,-50%) translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px) scale(${(calme.matches ? 1 : .72 + g * .62).toFixed(3)})`;
      }
      if (mot.current && !calme.matches) mot.current.style.transform = `scale(${(.92 + am * .16).toFixed(3)})`;
      void t;
    };
    const pas = (t: number) => {
      raf = 0; if (!vu || document.hidden) return; raf = requestAnimationFrame(pas);
      const v = vif.current, c = `${v.on}${v.high}${v.secs}`; if (c !== cle) { cle = c; de = am; dep = t; } if (!t0) t0 = t;
      if (v.on) am = de + ((v.high ? 1 : 0) - de) * lis(bor((t - dep) / (v.secs * 1000)));
      else { const rep = .35 + (calme.matches ? 0 : .08 * Math.sin(t / 1900)); am = de + (rep - de) * lis(bor((t - dep) / 1600)); }
      un(t);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(pas); };
    const io = new IntersectionObserver(([e]) => { vu = e.isIntersecting; if (vu) go(); }), ro = new ResizeObserver(poser);
    poser(); go(); io.observe(el); ro.observe(el); document.addEventListener("visibilitychange", go);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", go); };
  }, []);

  return (
    <div className="scene" data-etat={on ? (high ? "haut" : "bas") : "repos"} aria-hidden>
      <div className="mots" ref={box} />
      <p ref={mot} className={`scene-mot font-serif ${big ? "" : "petit"}`}>{word}</p>
    </div>
  );
}
