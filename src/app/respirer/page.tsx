"use client";

import { useEffect, useRef, useState } from "react";
import { sendFeedback } from "@/lib/feedback";

type Phase = { label: string; secs: number; scale: number };
type Breath = { id: string; name: string; desc: string; phases: Phase[]; minutes: number };

const BREATHS: Breath[] = [
  {
    id: "coherence",
    name: "Cohérence cardiaque",
    desc: "6 respirations par minute. Calme le système nerveux en quelques minutes.",
    minutes: 5,
    phases: [
      { label: "Inspirez", secs: 5, scale: 1 },
      { label: "Expirez", secs: 5, scale: 0.55 },
    ],
  },
  {
    id: "478",
    name: "Respiration 4-7-8",
    desc: "Une expiration longue pour relâcher les tensions, utile avant de dormir.",
    minutes: 2,
    phases: [
      { label: "Inspirez par le nez", secs: 4, scale: 1 },
      { label: "Retenez", secs: 7, scale: 1 },
      { label: "Expirez par la bouche", secs: 8, scale: 0.55 },
    ],
  },
  {
    id: "carree",
    name: "Respiration carrée",
    desc: "Quatre temps égaux pour retrouver de la stabilité quand tout s'accélère.",
    minutes: 3,
    phases: [
      { label: "Inspirez", secs: 4, scale: 1 },
      { label: "Retenez", secs: 4, scale: 1 },
      { label: "Expirez", secs: 4, scale: 0.55 },
      { label: "Retenez", secs: 4, scale: 0.55 },
    ],
  },
];

const GROUNDING = [
  { n: 5, sense: "choses que vous voyez", hint: "Une couleur, un objet, une lumière…" },
  { n: 4, sense: "choses que vous pouvez toucher", hint: "Le tissu de vos vêtements, le sol sous vos pieds…" },
  { n: 3, sense: "sons que vous entendez", hint: "Proches ou lointains, même très faibles." },
  { n: 2, sense: "odeurs que vous sentez", hint: "Ou deux odeurs que vous aimez, en souvenir." },
  { n: 1, sense: "chose que vous goûtez", hint: "Ou une chose gentille que vous pouvez vous dire." },
];

export default function RespirerPage() {
  const [mode, setMode] = useState<string>("coherence");
  const breath = BREATHS.find((b) => b.id === mode);

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pt-10">
      <h1 className="font-serif text-4xl">Respirer</h1>
      <p className="mt-2 text-ink-soft">Choisissez un exercice. Asseyez-vous confortablement, épaules relâchées.</p>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Exercices">
        {[...BREATHS.map((b) => ({ id: b.id, name: b.name })), { id: "ancrage", name: "Ancrage 5-4-3-2-1" }].map((b) => (
          <button
            key={b.id}
            role="tab"
            aria-selected={mode === b.id}
            onClick={() => setMode(b.id)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
              mode === b.id ? "bg-ink text-paper border-ink" : "bg-paper border-line hover:bg-mist"
            }`}
          >
            {b.name}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-[2rem] bg-paper border border-line p-6 sm:p-10">
        {breath ? <BreathPlayer key={breath.id} breath={breath} /> : <Grounding />}
      </div>
    </div>
  );
}

function StressScale({ label, value, onChange }: { label: string; value: number | null; onChange: (v: number) => void }) {
  return (
    <div>
      <p className="text-sm text-ink-soft mb-2">{label}</p>
      <div className="flex gap-2" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((v) => (
          <button
            key={v}
            role="radio"
            aria-checked={value === v}
            onClick={() => onChange(v)}
            className={`size-10 rounded-full border text-sm transition-colors ${
              value === v ? "bg-sage-deep text-paper border-sage-deep" : "border-line hover:bg-mist"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <p className="text-[11px] text-ink-soft mt-1">1 = détendu·e · 5 = très tendu·e</p>
    </div>
  );
}

function BreathPlayer({ breath }: { breath: Breath }) {
  const initial = { phaseIdx: 0, left: breath.phases[0].secs, elapsed: 0 };
  const [running, setRunning] = useState(false);
  const [clock, setClock] = useState(initial);
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const total = breath.minutes * 60;
  const tick = useRef<number | null>(null);
  const { phaseIdx, left, elapsed } = clock;
  const finished = elapsed >= total;

  useEffect(() => {
    if (!running || finished) return;
    tick.current = window.setInterval(() => {
      setClock((c) => {
        const elapsed = c.elapsed + 1;
        if (c.left > 1) return { ...c, left: c.left - 1, elapsed };
        const next = (c.phaseIdx + 1) % breath.phases.length;
        return { phaseIdx: next, left: breath.phases[next].secs, elapsed };
      });
    }, 1000);
    return () => {
      if (tick.current) window.clearInterval(tick.current);
    };
  }, [running, finished, breath]);

  const phase = breath.phases[phaseIdx];
  const scale = running && !finished ? phase.scale : 0.7;

  function reset() {
    setRunning(false);
    setClock(initial);
  }

  return (
    <div className="grid gap-10 sm:grid-cols-[1fr_1.1fr] items-center">
      <div>
        <h2 className="font-serif text-3xl">{breath.name}</h2>
        <p className="mt-2 text-ink-soft leading-relaxed">{breath.desc}</p>
        <p className="mt-1 text-sm text-ink-soft">
          {breath.phases.map((p) => `${p.label.split(" ")[0]} ${p.secs} s`).join(" · ")} — {breath.minutes} min
        </p>

        {!running && !finished && elapsed === 0 && (
          <div className="mt-6">
            <StressScale label="Avant de commencer, quel est votre niveau de tension ?" value={before} onChange={setBefore} />
          </div>
        )}

        <div className="mt-6 flex gap-2">
          {!finished && (
            <button onClick={() => setRunning((r) => !r)} className="rounded-full bg-sage-deep text-paper px-6 py-3 font-medium hover:bg-ink transition-colors">
              {running ? "Pause" : elapsed > 0 ? "Reprendre" : "Commencer"}
            </button>
          )}
          {(elapsed > 0 || finished) && (
            <button onClick={reset} className="rounded-full border border-line px-5 py-3 hover:bg-mist">
              Recommencer
            </button>
          )}
        </div>

        {finished && (
          <div className="rise mt-6 space-y-4">
            <p className="font-serif text-xl">Bien joué. Prenez un moment avant de reprendre.</p>
            {!sent ? (
              <>
                <StressScale label="Et maintenant, votre niveau de tension ?" value={after} onChange={setAfter} />
                <button
                  disabled={!after}
                  onClick={() => {
                    if (after && before) sendFeedback({ kind: "exercise", exercise: breath.id, before, after });
                    setSent(true);
                  }}
                  className="rounded-full border border-line px-5 py-2.5 text-sm disabled:opacity-40 hover:bg-mist"
                >
                  Enregistrer
                </button>
              </>
            ) : (
              before && after && (
                <p className="text-ink-soft">
                  Tension : {before} → {after}
                  {after < before ? ". Votre corps a répondu." : ". C'est normal que ça varie ; la régularité compte plus que chaque séance."}
                </p>
              )
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="relative size-64 sm:size-72 flex items-center justify-center" aria-hidden>
          <div className="absolute inset-0 rounded-full bg-mist" />
          <div
            className="absolute inset-6 rounded-full bg-sage/70"
            style={{ transform: `scale(${scale})`, transition: `transform ${running ? phase.secs : 0.6}s ease-in-out` }}
          />
          <div
            className="absolute inset-16 rounded-full bg-paper/60"
            style={{ transform: `scale(${scale})`, transition: `transform ${running ? phase.secs : 0.6}s ease-in-out` }}
          />
        </div>
        <p className="mt-6 font-serif text-2xl h-8" aria-live="polite">
          {finished ? "Terminé" : running ? phase.label : elapsed > 0 ? "En pause" : "Prêt·e ?"}
        </p>
        <p className="text-sm text-ink-soft h-5">
          {running && !finished && `${left} s · ${Math.max(0, Math.ceil((total - elapsed) / 60))} min restante${total - elapsed > 60 ? "s" : ""}`}
        </p>
        <div className="mt-3 h-1 w-48 rounded-full bg-mist overflow-hidden">
          <div className="h-full bg-sage-deep transition-all" style={{ width: `${Math.min(100, (elapsed / total) * 100)}%` }} />
        </div>
      </div>
    </div>
  );
}

function Grounding() {
  const [step, setStep] = useState(0);
  const done = step >= GROUNDING.length;
  const cur = GROUNDING[Math.min(step, GROUNDING.length - 1)];

  return (
    <div className="max-w-xl mx-auto text-center py-4">
      <h2 className="font-serif text-3xl">Ancrage 5-4-3-2-1</h2>
      <p className="mt-2 text-ink-soft">Pour revenir dans l&apos;instant présent quand l&apos;angoisse monte. Prenez votre temps à chaque étape.</p>

      <div className="mt-10 flex justify-center gap-2" aria-hidden>
        {GROUNDING.map((g, i) => (
          <span key={g.n} className={`size-3 rounded-full transition-colors ${i < step ? "bg-sage-deep" : i === step ? "bg-sage" : "bg-mist"}`} />
        ))}
      </div>

      <div key={step} className="rise mt-8 min-h-40" aria-live="polite">
        {done ? (
          <>
            <p className="font-serif text-4xl">Vous êtes ici.</p>
            <p className="mt-3 text-ink-soft">Remarquez votre respiration, sans la changer. Vous pouvez recommencer autant de fois que nécessaire.</p>
          </>
        ) : (
          <>
            <p className="font-serif text-7xl text-sage-deep">{cur.n}</p>
            <p className="mt-2 font-serif text-2xl">{cur.sense}</p>
            <p className="mt-2 text-ink-soft">{cur.hint}</p>
          </>
        )}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {step > 0 && !done && (
          <button onClick={() => setStep((s) => s - 1)} className="rounded-full border border-line px-5 py-3 hover:bg-mist">
            Précédent
          </button>
        )}
        <button onClick={() => setStep((s) => (done ? 0 : s + 1))} className="rounded-full bg-sage-deep text-paper px-6 py-3 font-medium hover:bg-ink transition-colors">
          {done ? "Recommencer" : step === GROUNDING.length - 1 ? "Terminer" : "Suivant"}
        </button>
      </div>
    </div>
  );
}
