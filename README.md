# Portfolio — Nestor COMPAORE

Portfolio **100 % frontend** (aucun backend) en **Next.js 15 (App Router) + TypeScript**, animé avec **Three.js** (`@react-three/fiber`, `@react-three/drei`) et **Framer Motion**.

> **6 modèles complets** (layout, style, scène 3D et animations propres à chacun) entre lesquels on bascule via un bouton animé avec transition cinématique. **FR / EN** et **3 thèmes** (sombre, clair, bleu) pour chaque modèle.

## Fonctionnalités

| | |
|---|---|
| Modèles | **Aurora** (pro, orange/marine), **Glass** (verre futuriste), **Neon** (galaxie de particules), **Bento** (grille éditoriale noir/jaune), **Terminal** (code + shell interactif + globe 3D), **Soft** (link-in-bio doux) |
| Changement de modèle | Bouton flottant en bas (cube 3D animé) : clic = modèle suivant, flèches, grille de choix, `Shift + ←/→`. Transition en cercle expansif + titre animé |
| Langues | Français / English, bascule instantanée (détection de la langue du navigateur) |
| Thèmes | Sombre, Clair, Bleu — transition circulaire (View Transitions API) depuis le clic |
| Souris | Curseur suiveur, projecteur lumineux, cartes 3D (tilt), boutons magnétiques, scènes Three.js qui réagissent au pointeur |
| 3D | Sphère distordue + anneaux, formes verre, galaxie de 16 000 particules, nœud torique, globe de points, orbes brillants |
| SEO | Metadata, Open Graph, JSON-LD `Person`, `sitemap.xml`, `robots.txt` |
| Accessibilité | `prefers-reduced-motion`, navigation clavier, `aria-*` |
| Préférences | Modèle / langue / thème mémorisés (`localStorage`) et pilotables par URL : `/?t=terminal&theme=blue&lang=en` |

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Variable optionnelle (URL publique pour OG / sitemap) : `NEXT_PUBLIC_SITE_URL=https://votre-domaine.com`.

## Modifier le contenu

Tout le contenu (FR + EN) est dans **`src/lib/data.ts`** : profil, expériences, formations, compétences, **réalisations** (`content.fr.projects` / `content.en.projects`), FAQ, textes d'interface.
Pour ajouter une réalisation, ajoutez un objet `{ title, tag, desc, stack, link? }` dans les deux langues.

La photo est `public/images/profile.jpg` (remplacez-la par une image carrée).

## Structure

```
src/
  app/            layout (SEO, polices), page, sitemap, robots, globals.css (palettes modèle × thème)
  components/
    Shell.tsx     barre langue/thème, bouton de modèles, transition, curseur
    scenes.tsx    scènes Three.js (une par modèle)
    ui.tsx        Reveal, Tilt, Magnetic, Counter, Typewriter, SplitText…
    templates/    Aurora, Glass, Neon, Bento, Terminal, Soft
  lib/            data.ts (contenu), store.tsx (état + persistance)
```

### Ajouter un 7ᵉ modèle
1. Créer `src/components/templates/MonModele.tsx`.
2. Ajouter son `id` dans `templates` et `TemplateId` (`src/lib/data.ts`).
3. Ajouter ses 3 palettes dans `globals.css` (`[data-tpl="mon"][data-theme="dark|light|blue"]`).
4. Le brancher dans `src/app/page.tsx`.

## Déploiement

Compatible Vercel (importer le dépôt, aucune configuration). Next.js **15.5.31** (correctif CVE-2025-66478).

## Licence

© Nestor COMPAORE — tous droits réservés.

## Mise à jour — navigation, réalisations, contact

- **Navbar** par modèle avec section active (scroll-spy), survols animés, menu mobile plein écran (hamburger).
- **Langue / Thème** : menus déroulants (desktop : barre en haut à droite ; mobile : dans le menu).
- **Photo** détourée (`public/images/profile-cutout.webp`).
- **Contact** : 2 numéros (`lib/data.ts` → `profile.phones`), WhatsApp, formulaire (WhatsApp ou e-mail). L'e-mail s'ouvre dans un **nouvel onglet** (Gmail) sur ordinateur, dans l'app mail sur mobile.
- **Réalisations** : clic → fiche détaillée (description, stack, lien *live*, lien GitHub, ≥ 3 écrans). Dans `lib/data.ts`, champs `github`, `live`, `screens` ; déposez vos captures dans `public/projects/<slug>/` et listez-les dans `screens` (sinon des aperçus illustratifs sont affichés).
- **Boutons flottants** : WhatsApp + téléchargement du CV (FR/EN, fichiers dans `public/cv/`).
- **Palette de commandes** : `Ctrl/Cmd + K` ou `/`.
- **Terminal** : shell interactif (`help`, `open 1`, `theme blue`, `lang en`, `template 6`, `cv`, `mail`, `sudo hire me`, historique ↑/↓, Tab).
- **Soft** : refonte colorée (mesh animé, orbes 3D vitrifiés, dégradés arc-en-ciel).
- Expérience affichée : **2+ ans**.

## Modèles
3 modèles : **Terminal** (par défaut), **Aurora**, **Glass**. Photo : `public/images/profile-full.webp` (corps entier, fond transparent). Navbar toujours fixe (le wrapper de transition n'applique plus de `filter` après l'animation).
