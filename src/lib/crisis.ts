// Détection de signaux de crise. Volontairement large : mieux vaut afficher
// les numéros d'aide une fois de trop qu'une fois de moins.

const PATTERNS: RegExp[] = [
  /suicid/,
  /\bme (tuer|pendre|jeter|defenestrer|noyer)\b/,
  /\ben finir\b(?! avec (ce|cet|cette|le|les|mon|mes|un|une|des) )/,
  /en finir avec (la|ma) vie/,
  /mettre fin (a|à) (mes jours|ma vie)/,
  /(plus|pas) envie de vivre/,
  /(envie|besoin) de mourir/,
  /\b(je )?(veux|voudrais|prefererais) (mourir|disparaitre pour toujours)/,
  /\bme faire du mal\b/,
  /\bme (mutiler|scarifier|couper les veines)\b/,
  /scarifi|automutil/,
  /\boverdose\b/,
  /avaler (tous? )?(mes |des )?(medicaments|cachets|comprimes)/,
  /sauter (du|d'un|d un|par la) (pont|fenetre|toit|immeuble)/,
  /\b(je vais|j'vais|envie de) tuer\b/,
  /\bme (frappe|frappent|bat|battent|menace de mort|menacent de mort|viole)\b/,
  /violence(s)? conjugale/,
  /\bviol(e|ee)?\b.*\b(hier|ce soir|aujourd'hui|en ce moment)/,
  /\b(kill myself|end my life|want to die|self[- ]harm)\b/,
];

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’`]/g, "'");
}

export function detectCrisis(text: string): boolean {
  const t = normalize(text);
  return PATTERNS.some((p) => p.test(t));
}

export const CRISIS_REPLY = `Merci de me l'avoir écrit. Ce que vous traversez semble très lourd, et vous méritez une aide humaine, maintenant.

**Appelez le 3114** : numéro national de prévention du suicide, gratuit, 24 h/24 et 7 j/7. Des professionnels vous écoutent, pour vous ou pour un proche.

Si vous êtes en danger immédiat : **15** (SAMU) ou **112**. Si vous ne pouvez pas parler : **114** par SMS.

Je suis une IA : je ne peux ni appeler à l'aide pour vous, ni remplacer une personne. Si vous le pouvez, prévenez aussi quelqu'un de confiance à côté de vous.

Je reste là si vous voulez continuer à écrire pendant que vous appelez.`;
