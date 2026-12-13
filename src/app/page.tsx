import Link from "next/link";

const CARDS = [
  { href: "/parler", title: "Parler", text: "Déposer ce qui pèse, à votre rythme. Une écoute sans jugement, à toute heure.", tone: "bg-paper" },
  { href: "/respirer", title: "Respirer", text: "Cohérence cardiaque, 4-7-8, respiration carrée, ancrage 5-4-3-2-1. Deux à cinq minutes.", tone: "bg-mist" },
  { href: "/humeur", title: "Humeur", text: "Noter comment vous allez en dix secondes et voir l'évolution, sur votre appareil uniquement.", tone: "bg-clay-soft" },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5">
      <section className="pt-16 sm:pt-24 pb-14 max-w-2xl">
        <p className="rise text-sm tracking-wide uppercase text-sage-deep">Un endroit où souffler</p>
        <h1 className="rise font-serif text-5xl sm:text-6xl leading-[1.05] mt-4" style={{ animationDelay: "60ms" }}>
          Posez-vous un instant.
        </h1>
        <p className="rise text-lg text-ink-soft mt-6 leading-relaxed" style={{ animationDelay: "120ms" }}>
          Halte est un compagnon de bien-être fondé sur l&apos;IA. Il vous écoute, vous aide à mettre des mots sur ce que vous ressentez et vous propose des exercices simples pour retrouver un peu de calme.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
          <Link href="/parler" className="rounded-full bg-sage-deep text-paper px-6 py-3 font-medium hover:bg-ink transition-colors">
            Commencer à parler
          </Link>
          <Link href="/respirer" className="rounded-full border border-line bg-paper px-6 py-3 hover:bg-mist transition-colors">
            Juste respirer
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {CARDS.map((c, i) => (
          <Link
            key={c.href}
            href={c.href}
            className={`rise group rounded-3xl ${c.tone} border border-line p-6 hover:-translate-y-0.5 hover:shadow-md transition-all`}
            style={{ animationDelay: `${240 + i * 70}ms` }}
          >
            <h2 className="font-serif text-2xl">{c.title}</h2>
            <p className="mt-2 text-[15px] text-ink-soft leading-relaxed">{c.text}</p>
            <span className="inline-block mt-4 text-sm text-sage-deep group-hover:translate-x-1 transition-transform">Ouvrir →</span>
          </Link>
        ))}
      </section>

      <section className="mt-14 grid gap-6 sm:grid-cols-3 text-[15px] text-ink-soft">
        <div>
          <h3 className="font-serif text-lg text-ink">Une IA, clairement</h3>
          <p className="mt-1.5">Halte ne se fait jamais passer pour un humain ni pour un·e psychologue, et ne pose aucun diagnostic.</p>
        </div>
        <div>
          <h3 className="font-serif text-lg text-ink">Rien n&apos;est conservé</h3>
          <p className="mt-1.5">Pas de compte, pas d&apos;historique sur nos serveurs. Vos conversations restent dans votre onglet.</p>
        </div>
        <div>
          <h3 className="font-serif text-lg text-ink">Vers l&apos;humain si besoin</h3>
          <p className="mt-1.5">Au moindre signe de détresse, Halte vous oriente vers le 3114, un proche ou un professionnel.</p>
        </div>
      </section>
    </div>
  );
}
