import Link from "next/link";
import { HomeBreath } from "@/components/home-breath";

export default function Home() {
  return (
    <>
      <HomeBreath />
      <div className="mx-auto w-full max-w-6xl px-5 mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <section>
          <h2 className="font-serif text-3xl">Mon humeur</h2>
          <p className="mt-2 text-lg text-ink-soft leading-relaxed">Noter comment vous allez en dix secondes et voir l&apos;évolution, sur votre appareil uniquement.</p>
          <Link href="/humeur" className="mt-4 inline-flex items-center min-h-14 rounded-full border border-ink px-6 text-lg hover:bg-mist transition-colors">Noter mon humeur</Link>
        </section>
        <section className="text-base text-ink-soft">
          <div className="border-t border-line py-4">
            <h3 className="text-lg font-bold text-ink">Une IA, clairement</h3>
            <p className="mt-1">Halte ne se fait jamais passer pour un humain ni pour un·e psychologue, et ne pose aucun diagnostic.</p>
          </div>
          <div className="border-t border-line py-4">
            <h3 className="text-lg font-bold text-ink">Rien n&apos;est conservé</h3>
            <p className="mt-1">Pas de compte, pas d&apos;historique sur nos serveurs. Vos conversations restent dans votre onglet.</p>
          </div>
          <div className="border-t border-line py-4">
            <h3 className="text-lg font-bold text-ink">Vers l&apos;humain si besoin</h3>
            <p className="mt-1">Au moindre signe de détresse, Halte vous oriente vers le <a href="tel:3114" className="font-bold text-ink underline underline-offset-4">3114</a>, un proche ou un professionnel.</p>
          </div>
        </section>
      </div>
    </>
  );
}
