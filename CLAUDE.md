# Pronoming

Plateforme de pronostics e-sport (Valorant, League of Legends, CS2, Rocket League) avec une économie de points virtuels — aucune vraie monnaie. L'app est entièrement **en français** (textes UI, messages d'erreur, commits).

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Supabase** : Postgres + Auth + RLS + Realtime (chat de club)
- **Framer Motion** pour les animations
- Déploiement **Vercel** (auto-deploy sur push `main`)

## Organisation des dossiers

- `app/(main)/` — pages connectées avec nav du bas : accueil (`page.tsx`), `match/[id]` (page de mise), `predictions`, `clubs`, `leaderboard`, `profile` (+ `profile/[id]` public, `stats`, `succes`, `personnalisation`), `shop`, `friends`
- `app/admin/` — résolution des matchs, clôture de saison (réservé aux admins)
- `app/login`, `app/onboarding`, `app/reset-password` — hors nav principale
- `lib/` — logique partagée : `economy.ts` (mise max), `rank.ts` (rangs/PR), `odds.ts` (cotes communautaires), `games.ts` (jeux/couleurs), `boost-styles.ts`, `title-styles.ts`, `avatars.ts`, `club-colors.ts`, `supabase.ts` (client)
- `components/` — composants partagés (`profile-provider.tsx` = contexte profil, `toast-provider.tsx`, skeletons de chargement par page)
- `supabase/` — fichiers SQL, tous mirorés dans `supabase/security.sql` (fichier maître). **Toute mutation sensible passe par des fonctions `SECURITY DEFINER`** (`place_prediction`, `resolve_match`, `cancel_match`, `close_season`, `equip_title`, etc.), jamais par des updates directs côté client.

## Règles métier

### Matchs
- Uniquement les matchs S-tier (Champions/Masters, Worlds/MSI, Majors, RLCS Worlds).
- Les pronos ferment à l'heure prévue du match, même si le match commence en retard. Une phrase sous l'heure le précise à l'utilisateur.
- Le résultat est saisi manuellement par l'admin.

### Points et mise
- Plafond de mise par prono : `min(15% + 2% tous les 5 niveaux de saison, 25%)` du solde de points (`lib/economy.ts`, dupliqué côté serveur dans `place_prediction`).
- Cotes **fixes** (définies par l'admin) ou **communautaires** (`matches.odds_mode`) : `pool = 200×2 + mise_équipe_A + mise_équipe_B`, `cote = clamp(pool / (200 + mise_sur_ce_côté), 1.05, 10)`. Calculée côté serveur au moment du pari (jamais confiance au client).
- Gain si correct : `mise × cote` (+20% avec le boost de gains).
- La mise est débitée au moment du pari. Si le prono est perdu, rien d'autre n'est retiré.
- Filet de sécurité : si un joueur passe sous 50 points, afficher un modal "Invite un ami pour recevoir 200 pts" (lien de parrainage).

### XP et niveaux
- Deux compteurs séparés : `level`/`xp` (all-time, jamais reset, visible sur `/profile`) et `season_level`/`season_xp` (reset chaque saison, pilote le plafond de mise, affiché partout ailleurs).
- Seuil de niveau : `xp_requis(niveau) = niveau × (niveau + 1) × 100 / 2`.
- XP gagné : `round(gain / 10)` si gagné (+30% avec Boost XP), `5` fixe si perdu.

### PR (points de classement / rang)
- Multiplicateur de gain selon le rating actuel (plus haut rating = PR plus dur à gagner) : ×1.0 (<1800), ×0.85 (≥1800), ×0.7 (≥2200), ×0.55 (≥2600), ×0.4 (≥3000), ×0.3 (≥3500).
- Gain si correct : `round(10 × cote × (mise / mise_max)) × multiplicateur` (doublé avec le boost Quitte ou Double).
- Perte si incorrect : fixe selon rating — `20 PR` si ≥1800, `5 PR` si ≥1400, `0` sinon (doublée avec Quitte ou Double). Jamais sous 0.
- Rangs (seuils de rating) : Bronze (0) → Silver (1000) → Gold (1400) → Platinum (1800) → Diamond (2200) → Master (2600) → Grandmaster (3000) → Legend (3500).

### Boosts (`profile_boosts`, achetés en boutique)
- **Boost XP** (750 pts, 3 usages) : +30% XP sur les 3 prochains pronos résolus.
- **Assurance mise** (1000 pts, 1 usage) : rembourse 50% de la mise si perdu.
- **Boost de gains** (1250 pts, 1 usage) : +20% sur le gain si gagné.
- **Quitte ou Double / PR Gamble** (2500 pts, 1 usage) : double le gain PR si gagné, double la perte PR si perdu.
- Un seul boost de chaque type consommé par prono ; l'ID du boost consommé est stocké sur la prédiction pour pouvoir le rembourser si le match est annulé.

### Annulation de match
- `cancel_match()` (admin) rembourse la mise complète et **remet les boosts consommés** à l'état `pending`.

### Fin de saison (`close_season()`, admin)
- `points` → **1000 pile** pour tout le monde.
- `rating` → `900 + round((rating - 900) × 0.5)` (rapproche tout le monde du milieu).
- `season_level`/`season_xp` → remis à 1/0.
- `level`/`xp` (all-time) → **inchangés**.
- Un titre `"<Rang> Saison <N>"` est débloqué pour chacun selon son rang final.

### Parrainage
- Lien `/login?ref=<uuid>` → capturé au signup → trigger `handle_new_user()` crédite **+200 points** au parrain dès l'inscription de l'ami (pas d'attente de fin d'onboarding — abus possible connu, accepté par design).

### Classement
- Onglets : Semaine / Global / Par rang / Amis.
- Cliquer sur un joueur ouvre son profil public.

### Boutique
- Les avatars de départ restent gratuits. Les nouveaux avatars sont vendus en boutique.

## Mascotte : Oracle
- Personnage casque + hoodie, présent sur les états vides et les écrans d'encouragement.
- Ses phrases sont courtes, en tutoiement, avec un ton un peu provocateur et gaming. Ex : « Oracle n'a rien à lire ici. Place ton premier prono. »

## À ne jamais faire
- Ne jamais commiter de clés Supabase ou de fichier `.env`.
- Ne jamais modifier points/PR/XP par un update direct côté client : toujours passer par une fonction `SECURITY DEFINER`.

## Style

- Fond sombre (quasi noir), **dégradé violet → rouge** (`#c084fc` → `#dc2626`) comme couleur de marque sur titres, boutons de confirmation, cotes, barres de progression.
- Titres en **capitales**.
- Police **Inter**.
- Couleur par jeu (utilisée partout où le jeu est affiché, `lib/games.ts`) : Valorant `#FF4655`, League of Legends `#C89B3C`, CS2 `#E4622A`, Rocket League `#0066FF`.
- Rangs Master/Grandmaster/Legend ont une aura et un contour spécifiques ; Legend seul a un dégradé or tournant sur le contour et le nom du rang (`.rank-gradient-border` / `.rank-gradient-text` dans `globals.css`).
