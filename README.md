# Halte

**Démo :** https://halte-hortensedpr.vercel.app

Compagnon de bien-être fondé sur l'IA (Next.js 16, AI SDK 7, Vercel AI Gateway).
Halte est une IA, pas un·e psychologue : elle écoute, propose des exercices et oriente vers une aide humaine.

- /parler : chat en streaming (modèle Claude via Vercel AI Gateway, réglable avec HALTE_MODEL), conversation gardée dans l'onglet uniquement
- /respirer : cohérence cardiaque, 4-7-8, respiration carrée, ancrage 5-4-3-2-1
- /humeur : journal d'humeur en local
- /urgence : numéros d'aide

Garde-fous : src/lib/crisis.ts (détection déterministe, réponse fixe sans appel au modèle), src/lib/prompt.ts. Aucune conversation stockée côté serveur ; seuls des retours anonymes sont journalisés (event: feedback).


## Lancer en local
```
npm install && npm run dev
```
Variable d'environnement facultative : `HALTE_MODEL`. En cas de détresse, appelez le 3114 (France) ou le 112.

---
*AI wellbeing companion (Next.js 16, AI SDK, Vercel AI Gateway) with deterministic crisis detection that bypasses the model, breathing exercises and a local mood journal. Not a substitute for a professional.*
