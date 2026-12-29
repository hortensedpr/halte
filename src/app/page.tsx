import Link from "next/link";
import { HomeBreath } from "@/components/home-breath";

export default function Home() {
  return (
    <>
      <HomeBreath />
      <div className="efface mx-auto w-full max-w-4xl px-4 grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-5">
        <section className="voile p-6 sm:p-8">
          <h2 className="font-serif text-[1.7rem] sm:text-3xl">Quelque chose vous pèse ?</h2>
          <p className="mt-2 text-lg leading-relaxed">Écrivez-le comme ça vient. Halte, un compagnon fondé sur l&apos;IA, vous écoute à toute heure.</p>
          <Link href="/parler" className="mt-4 flex items-center min-h-14 rounded-full bg-paper px-6 text-lg text-ink-soft hover:text-ink transition-colors">Aujourd&apos;hui, je me sens…</Link>
        </section>
        <section className="voile p-6 sm:p-8">
          <h2 className="font-serif text-[1.7rem] sm:text-3xl">Mon humeur</h2>
          <p className="mt-2 text-lg leading-relaxed">Dix secondes, gardées sur votre appareil.</p>
          <Link href="/humeur" className="mt-4 inline-flex items-center min-h-14 rounded-full bg-[#E6C9B3] px-7 text-lg font-semibold">Noter mon humeur</Link>
        </section>
      </div>
      <section className="efface mx-auto w-full max-w-4xl px-7 mt-12 grid gap-8 md:grid-cols-3 text-lg leading-relaxed">
        <div>
          <h3 className="font-serif text-2xl">Une IA, clairement</h3>
          <p className="mt-1">Halte ne se fait jamais passer pour un humain ni pour un·e psychologue, et ne pose aucun diagnostic.</p>
        </div>
        <div>
          <h3 className="font-serif text-2xl">Rien n&apos;est conservé</h3>
          <p className="mt-1">Pas de compte, pas d&apos;historique sur nos serveurs. Vos conversations restent dans votre onglet.</p>
        </div>
        <div>
          <h3 className="font-serif text-2xl">Vers l&apos;humain si besoin</h3>
          <p className="mt-1">Au moindre signe de détresse, Halte vous oriente vers le <a href="tel:3114" className="font-bold underline underline-offset-4">3114</a>, un proche ou un professionnel.</p>
        </div>
      </section>
    </>
  );
}
