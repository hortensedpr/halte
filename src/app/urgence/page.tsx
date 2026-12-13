import type { Metadata } from "next";

export const metadata: Metadata = { title: "Besoin d'aide maintenant — Halte" };

const URGENT = [
  { num: "3114", href: "tel:3114", title: "Prévention du suicide", text: "Gratuit, 24 h/24, 7 j/7. Pour vous ou pour un proche." },
  { num: "15", href: "tel:15", title: "SAMU", text: "Urgence médicale ou danger vital." },
  { num: "112", href: "tel:112", title: "Urgences européennes", text: "Depuis n'importe quel pays de l'UE." },
  { num: "114", href: "sms:114", title: "Par SMS", text: "Si vous ne pouvez pas parler ou êtes sourd·e ou malentendant·e." },
];

const LISTEN = [
  { num: "09 72 39 40 50", href: "tel:+33972394050", title: "SOS Amitié", text: "Écoute anonyme pour toute personne en détresse." },
  { num: "0 800 235 236", href: "tel:0800235236", title: "Fil Santé Jeunes", text: "Pour les 12-25 ans, tous les jours de 9 h à 23 h, gratuit." },
];

export default function UrgencePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-10">
      <h1 className="font-serif text-4xl">Besoin d&apos;aide maintenant</h1>
      <p className="mt-3 text-ink-soft text-lg leading-relaxed">
        Si vous pensez à vous faire du mal ou êtes en danger, parlez à une personne dès maintenant. Halte est une IA et ne peut pas appeler à l&apos;aide pour vous.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {URGENT.map((n) => (
          <a key={n.num} href={n.href} className="rounded-3xl bg-clay-soft border border-clay/40 p-5 hover:border-clay transition-colors">
            <span className="font-serif text-4xl text-clay">{n.num}</span>
            <span className="block mt-1 font-medium">{n.title}</span>
            <span className="block text-sm text-ink-soft mt-0.5">{n.text}</span>
          </a>
        ))}
      </div>

      <h2 className="font-serif text-2xl mt-12">Pour parler à quelqu&apos;un</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {LISTEN.map((n) => (
          <a key={n.num} href={n.href} className="rounded-3xl bg-paper border border-line p-5 hover:bg-mist transition-colors">
            <span className="font-serif text-2xl">{n.num}</span>
            <span className="block mt-1 font-medium">{n.title}</span>
            <span className="block text-sm text-ink-soft mt-0.5">{n.text}</span>
          </a>
        ))}
      </div>

      <h2 className="font-serif text-2xl mt-12">Consulter un professionnel</h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Votre médecin traitant peut être un premier pas. Avec le dispositif <strong className="text-ink">Mon soutien psy</strong> de l&apos;Assurance Maladie, jusqu&apos;à 12 séances par an chez un psychologue partenaire sont remboursées. Les étudiant·es ont aussi accès à <strong className="text-ink">Santé Psy Étudiant</strong>.
      </p>
      <p className="mt-3">
        <a href="https://www.sante.fr/trouver-aide-sante-mentale" className="text-sage-deep underline" target="_blank" rel="noreferrer">
          Trouver de l&apos;aide près de chez vous sur sante.fr
        </a>
      </p>
    </div>
  );
}
