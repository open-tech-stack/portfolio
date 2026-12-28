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
