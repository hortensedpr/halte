"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { safeGet, safeSet, safeRemove } from "@/lib/storage";

type Entry = { id: string; at: string; mood: number; tags: string[]; note: string };

const KEY = "halte:mood:v1";
const MOODS = [
  { v: 1, label: "Très bas", color: "#c4876a" },
  { v: 2, label: "Bas", color: "#d9ae93" },
  { v: 3, label: "Neutre", color: "#c9c3b6" },
  { v: 4, label: "Bien", color: "#9db8a5" },
  { v: 5, label: "Très bien", color: "#4d6f5b" },
];
const TAGS = ["Travail", "Sommeil", "Famille", "Amis", "Couple", "Santé", "Argent", "Solitude", "Sport", "Fatigue"];

function load(): Entry[] {
  try {
    const raw = safeGet(KEY);
    return raw ? (JSON.parse(raw) as Entry[]) : [];
  } catch {
    return [];
  }
}

function dayKey(d: Date) {
  return d.toLocaleDateString("sv-SE");
}

export default function HumeurPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [now, setNow] = useState<number | null>(null);
  const [mood, setMood] = useState<number | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setEntries(load());
    setNow(Date.now());
  }, []);

  function persist(next: Entry[]) {
    setEntries(next);
    safeSet(KEY, JSON.stringify(next));
  }

  function save() {
    if (!mood) return;
    const e: Entry = { id: crypto.randomUUID(), at: new Date().toISOString(), mood, tags, note: note.trim() };
    persist([e, ...entries].slice(0, 500));
    setMood(null);
    setTags([]);
    setNote("");
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  const days = Array.from({ length: now ? 14 : 0 }, (_, i) => {
    const d = new Date(now ?? 0);
    d.setDate(d.getDate() - (13 - i));
    const k = dayKey(d);
    const list = entries.filter((e) => dayKey(new Date(e.at)) === k);
    const avg = list.length ? list.reduce((s, e) => s + e.mood, 0) / list.length : null;
    return { k, d, avg };
  });

  const lowStreak = days.slice(-5).filter((d) => d.avg !== null && d.avg <= 2).length >= 4;

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pt-10">
      <h1 className="font-serif text-4xl">Humeur</h1>
      <p className="mt-2 text-ink-soft">Dix secondes pour noter comment vous allez. Tout reste sur cet appareil.</p>

      <div className="mt-6 rounded-[2rem] bg-paper border border-line p-6 sm:p-8">
        <h2 className="font-serif text-2xl">Comment vous sentez-vous ?</h2>
        <div className="mt-4 grid grid-cols-5 gap-2" role="radiogroup" aria-label="Humeur">
          {MOODS.map((m) => (
            <button
              key={m.v}
              role="radio"
              aria-checked={mood === m.v}
              onClick={() => setMood(m.v)}
              className={`rounded-2xl border py-4 transition-all ${mood === m.v ? "border-ink shadow-sm -translate-y-0.5" : "border-line hover:bg-mist"}`}
            >
              <span className="mx-auto block size-6 rounded-full" style={{ background: m.color }} />
              <span className="block mt-2 text-xs sm:text-sm">{m.label}</span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-ink-soft">Qu&apos;est-ce qui joue ? (facultatif)</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {TAGS.map((t) => {
            const on = tags.includes(t);
            return (
              <button
                key={t}
                aria-pressed={on}
                onClick={() => setTags(on ? tags.filter((x) => x !== t) : [...tags, t])}
                className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${on ? "bg-mist border-sage" : "border-line hover:bg-mist"}`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <label htmlFor="note" className="block mt-6 text-sm text-ink-soft">Une note pour vous (facultatif)</label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          maxLength={1000}
          className="mt-2 w-full rounded-2xl border border-line bg-sand/40 p-3 outline-none focus:border-sage"
        />

        <div className="mt-5 flex items-center gap-3">
          <button onClick={save} disabled={!mood} className="rounded-full bg-sage-deep text-paper px-6 py-3 font-medium disabled:opacity-40 hover:bg-ink transition-colors">
            Enregistrer
          </button>
          {saved && <span className="rise text-sm text-sage-deep" role="status">C&apos;est noté.</span>}
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Vos 14 derniers jours</h2>
        <div className="mt-4 rounded-3xl bg-paper border border-line p-5">
          <div className="flex items-end gap-1.5 h-32" role="img" aria-label="Humeur moyenne par jour sur 14 jours">
            {days.map((d) => (
              <div key={d.k} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                <div
                  className="w-full max-w-7 rounded-t-lg rounded-b-sm"
                  style={{
                    height: d.avg ? `${(d.avg / 5) * 100}%` : "4px",
                    background: d.avg ? MOODS[Math.round(d.avg) - 1].color : "var(--mist)",
                  }}
                  title={d.avg ? `${d.d.toLocaleDateString("fr-FR")} : ${d.avg.toFixed(1)}/5` : "Pas de note"}
                />
                <span className="text-[10px] text-ink-soft">{d.d.toLocaleDateString("fr-FR", { weekday: "narrow" })}</span>
              </div>
            ))}
          </div>
        </div>

        {lowStreak && (
          <div className="rise mt-4 rounded-2xl bg-clay-soft border border-clay/30 p-4 text-[15px]">
            Vos derniers jours ont l&apos;air difficiles. Ce n&apos;est pas un diagnostic, juste une observation : en parler à un proche ou à un professionnel peut aider.{" "}
            <Link href="/urgence" className="underline">Voir les ressources</Link>
          </div>
        )}
      </section>

      {entries.length > 0 && (
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl">Historique</h2>
            <button
              onClick={() => {
                if (window.confirm("Effacer tout votre journal d'humeur de cet appareil ?")) {
                  safeRemove(KEY);
                  setEntries([]);
                }
              }}
              className="text-sm text-ink-soft hover:text-clay"
            >
              Tout effacer
            </button>
          </div>
          <ul className="mt-3 divide-y divide-line rounded-3xl bg-paper border border-line">
            {entries.slice(0, 30).map((e) => (
              <li key={e.id} className="p-4 flex gap-4 items-start">
                <span className="mt-1 size-4 rounded-full shrink-0" style={{ background: MOODS[e.mood - 1].color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{MOODS[e.mood - 1].label}</span>
                    <span className="text-ink-soft"> · {new Date(e.at).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</span>
                  </p>
                  {e.tags.length > 0 && <p className="text-xs text-ink-soft mt-0.5">{e.tags.join(" · ")}</p>}
                  {e.note && <p className="text-sm mt-1.5 break-words">{e.note}</p>}
                </div>
                <button onClick={() => persist(entries.filter((x) => x.id !== e.id))} className="text-xs text-ink-soft hover:text-clay" aria-label="Supprimer cette entrée">
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
